import { createServer } from 'node:http';
import { readFileSync, writeFileSync, renameSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { timingSafeEqual } from 'node:crypto';
import { initial, action, slots, run, day, dateAfter, metrics, missedCall, chat } from './salon.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const file = resolve(process.env.BEAUTIPALOR_DATA || resolve(root, 'data/salon.json'));
const port = Number(process.env.PORT || 5192);
const bridge = process.env.N8N_OUTBOX_URL;
const secret = process.env.SALON_WEBHOOK_KEY;
if (bridge && !secret) throw new Error('Set SALON_WEBHOOK_KEY before connecting n8n.');

function save(state) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file + '.tmp', JSON.stringify(state, null, 2));
  renameSync(file + '.tmp', file);
}

let state = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : initial(Date.now(), process.env.SALON_DEMO !== '0');
if (!existsSync(file)) save(state);

function mutate(change) {
  const next = structuredClone(state);
  const result = change(next);
  save(next);
  state = next;
  return result;
}

function authorized(value) {
  if (!secret || typeof value !== 'string') return false;
  const expected = Buffer.from(secret);
  const provided = Buffer.from(value);
  return expected.length === provided.length && timingSafeEqual(expected, provided);
}

async function body(request) {
  let buffer = '';
  for await (const chunk of request) {
    buffer += chunk;
    if (buffer.length > 64000) throw new Error('Request is too large.');
  }
  if (request.headers['content-type']?.includes('application/x-www-form-urlencoded')) return Object.fromEntries(new URLSearchParams(buffer));
  return buffer ? JSON.parse(buffer) : {};
}

function json(response, status, value) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  response.end(JSON.stringify(value));
}

const assets = { '/': ['index.html','text/html'], '/app.js': ['app.js','text/javascript'], '/style.css': ['style.css','text/css'], '/logo.svg': ['logo.svg','image/svg+xml'] };
const app = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const path = url.pathname;
    const method = request.method;
    if (method === 'GET' && assets[path]) {
      const [filename, type] = assets[path];
      response.writeHead(200, { 'content-type': type + '; charset=utf-8', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'" });
      return response.end(readFileSync(resolve(root, 'public', filename)));
    }
    if (path.startsWith('/hooks/')) {
      if (!authorized(request.headers['x-salon-key'])) return json(response, 401, { error: 'Invalid webhook key.' });
      if (method === 'GET' && path === '/hooks/snapshot') return json(response, 200, {
        Customers: state.customers.map(({ notes, ...person }) => person), Services: state.services, Staff: state.staff,
        Appointments: state.appointments, Waitlist: state.waitlist, Campaigns: state.campaigns, Calls: state.calls, Settings: [state.settings]
      });
      if (method === 'POST') {
        const input = await body(request);
        if (path === '/hooks/missed-call') return json(response, 200, mutate(data => missedCall(data, input, Date.now())));
        if (path === '/hooks/whatsapp') return json(response, 200, mutate(data => chat(data, input, Date.now())));
        if (path === '/hooks/calendar') {
          const result = mutate(data => {
            if (!data.staff.some(member => member.id === input.staffId) || !Array.isArray(input.blocks)) throw new Error('Invalid calendar feed.');
            data.blocks = data.blocks.filter(item => item.staffId !== input.staffId || !item.external);
            for (const block of input.blocks) {
              const created = action(data, { ...block, staffId: input.staffId, type: 'block' });
              created.external = true;
            }
            return { imported: input.blocks.length };
          });
          return json(response, 200, result);
        }
      }
      return json(response, 404, { error: 'Webhook not found.' });
    }
    if (method === 'GET' && path === '/api/state') {
      const today = day();
      const start = url.searchParams.get('start') || dateAfter(today, -6);
      const end = url.searchParams.get('end') || today;
      const staff = url.searchParams.get('staff') || '';
      return json(response, 200, { ...state, sessions: undefined, today, start, end, metrics: metrics(state, start, end, staff), connected: !!bridge });
    }
    if (method === 'GET' && path === '/api/slots') {
      const input = Object.fromEntries(url.searchParams);
      return json(response, 200, slots(state, { ...input, combo: input.combo === 'true' }));
    }
    if (method === 'POST' && path === '/api/action') {
      if (!request.headers['content-type']?.startsWith('application/json') ||
        (request.headers.origin && new URL(request.headers.origin).host !== request.headers.host)) return json(response, 403, { error: 'Invalid request origin.' });
      const input = await body(request);
      const result = mutate(data => action(data, input));
      return json(response, 200, result);
    }
    return json(response, 404, { error: 'Page not found.' });
  } catch (error) {
    if (error.code) {
      console.error(error);
      return json(response, 500, { error: 'The server could not save or load this request.' });
    }
    return json(response, 400, { error: error.message });
  }
});

let delivering = false;
async function deliver() {
  if (!bridge || delivering || state.settings.demo) return;
  const message = state.messages.find(item => item.status === 'Queued' && (!item.retryAt || item.retryAt <= Date.now()) && (item.channel === 'calendar' || item.phone));
  if (!message) return;
  delivering = true;
  try {
    const response = await fetch(bridge, { method: 'POST', headers: { 'content-type': 'application/json', 'x-salon-key': secret, 'idempotency-key': message.id },
      body: JSON.stringify(message), signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error('n8n returned HTTP ' + response.status);
    mutate(data => {
      const item = data.messages.find(item => item.id === message.id);
      item.status = 'Sent';
      item.sentAt = Date.now();
    });
  } catch (error) {
    console.error('Delivery retry:', error.message);
    mutate(data => {
      const item = data.messages.find(item => item.id === message.id);
      item.attempts = (item.attempts || 0) + 1;
      item.retryAt = Date.now() + Math.min(3600000, 15000 * 2 ** item.attempts);
    });
  } finally {
    delivering = false;
  }
}

setInterval(() => { try { if (!state.settings.demo) mutate(data => run(data)); } catch (error) { console.error(error); } }, 60000).unref();
setInterval(() => { void deliver(); }, 1000).unref();
app.listen(port, '127.0.0.1', () => console.log('Beautipalor is running at http://127.0.0.1:' + port));
