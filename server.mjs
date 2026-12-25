import { createServer } from 'node:http';
import { readFileSync, writeFileSync, renameSync, mkdirSync, existsSync, readdirSync, unlinkSync, copyFileSync } from 'node:fs';
import { resolve, dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { timingSafeEqual, createHmac, randomBytes, scryptSync } from 'node:crypto';
import { initial, normalize, action, slots, run, day, dateAfter, metrics, missedCall, chat, canMarket, expireMessages, outdated, previews, testClients, BUSINESS_TYPES, CONSENT_METHODS, COUNTRIES } from './salon.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const env = process.env;
const file = resolve(env.BEAUTIPALOR_DATA || resolve(root, 'data/salon.json'));
const port = Number(env.PORT || 5192);
const host = env.HOST || '127.0.0.1';
const bridge = env.N8N_OUTBOX_URL;
const secret = env.SALON_WEBHOOK_KEY;
const password = env.ADMIN_PASSWORD || '';
const secureCookie = env.COOKIE_SECURE === '1';
const backups = Number(env.BACKUP_DAYS ?? 14);
const loopback = ['127.0.0.1', '::1', 'localhost'].includes(host);
const MAX_ATTEMPTS = 8;

if (bridge && !secret) throw new Error('Set SALON_WEBHOOK_KEY before connecting n8n.');
if (secret && secret.length < 16) throw new Error('SALON_WEBHOOK_KEY must be at least 16 characters.');
if (!loopback && !password) throw new Error('Set ADMIN_PASSWORD before listening on ' + host + '. Without it anyone on the network could open the dashboard.');
if (password && password.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters.');

// ---------- Storage ----------
function save(value) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file + '.tmp', JSON.stringify(value));
  renameSync(file + '.tmp', file);
  backup();
}

let lastBackup = '';
function backup() {
  if (!backups) return;
  const today = day(Date.now(), state.settings.timezone);
  if (lastBackup === today) return;
  const folder = join(dirname(file), 'backups');
  try {
    mkdirSync(folder, { recursive: true });
    const base = basename(file, '.json');
    const name = base + '-' + today + '.json';
    if (!existsSync(join(folder, name))) copyFileSync(file, join(folder, name));
    const old = readdirSync(folder).filter(item => item.startsWith(base + '-') && /-\d{4}-\d{2}-\d{2}\.json$/.test(item)).sort().slice(0, -backups);
    for (const item of old) unlinkSync(join(folder, item));
    lastBackup = today;
  } catch (error) {
    console.error('Backup failed:', error.message);
  }
}

// Kept outside the daily rotation, so test data can be brought back at any time.
function backupBefore(label) {
  const folder = join(dirname(file), 'backups');
  mkdirSync(folder, { recursive: true });
  copyFileSync(file, join(folder, basename(file, '.json') + '-before-' + label + '-' + Date.now() + '.json'));
}

function load() {
  if (!existsSync(file)) {
    const demo = env.SALON_DEMO !== '0';
    const fresh = initial(Date.now(), demo);
    if (!demo) {
      // A live workspace starts clean: one owner profile and no services until the owner loads a menu in Settings.
      fresh.services = [];
      fresh.staff = [{ id: 'owner', name: 'Owner', services: [], daysOff: [], calendarId: '' }];
      if (env.BUSINESS_NAME) fresh.settings.salon = env.BUSINESS_NAME.slice(0, 120);
      if (COUNTRIES[env.BUSINESS_COUNTRY]) action(fresh, { type: 'settings', country: env.BUSINESS_COUNTRY, timezone: env.BUSINESS_TIMEZONE });
      if (BUSINESS_TYPES[env.BUSINESS_TYPE]) action(fresh, { type: 'template', business: env.BUSINESS_TYPE });
    }
    return normalize(fresh);
  }
  try {
    const saved = normalize(JSON.parse(readFileSync(file, 'utf8')));
    expireMessages(saved);
    return saved;
  } catch (error) {
    console.error('Could not read ' + file + '. Restore the latest copy from the backups folder next to it.');
    throw error;
  }
}

let state = load();
save(state);

function mutate(change) {
  const next = structuredClone(state);
  const result = change(next);
  save(next);
  state = next;
  return result;
}

// ---------- Authentication ----------
const sessionKey = env.SESSION_SECRET ? Buffer.from(env.SESSION_SECRET) : randomBytes(32);
const passwordHash = password ? scryptSync(password, 'beautipalor-admin', 32) : null;
const SESSION_DAYS = 14;
const failures = new Map();

function same(a, b) {
  return a.length === b.length && timingSafeEqual(a, b);
}
function sign(expires) {
  return expires + '.' + createHmac('sha256', sessionKey).update(String(expires)).digest('base64url');
}
function cookies(request) {
  return Object.fromEntries((request.headers.cookie || '').split(';').map(part => part.trim().split('=')).filter(([key]) => key).map(([key, ...rest]) => [key, rest.join('=')]));
}
function signedIn(request) {
  if (!password) return true;
  const token = cookies(request).bp_session || '';
  const [expires] = token.split('.');
  return Number(expires) > Date.now() && same(Buffer.from(token), Buffer.from(sign(expires)));
}
function sessionCookie(value, maxAge) {
  return 'bp_session=' + value + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + maxAge + (secureCookie ? '; Secure' : '');
}
function clientIp(request) {
  return (env.TRUST_PROXY === '1' && String(request.headers['x-forwarded-for'] || '').split(',')[0].trim()) || request.socket.remoteAddress || '';
}

function authorized(value) {
  if (!secret || typeof value !== 'string') return false;
  return same(Buffer.from(secret), Buffer.from(value));
}

// ---------- HTTP helpers ----------
async function body(request, limit = 64000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) throw new Error('Request is too large.');
    chunks.push(chunk);
  }
  const buffer = Buffer.concat(chunks).toString('utf8');
  if (request.headers['content-type']?.includes('application/x-www-form-urlencoded')) return Object.fromEntries(new URLSearchParams(buffer));
  if (!buffer) return {};
  try {
    const value = JSON.parse(buffer);
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error();
    return value;
  } catch {
    throw new Error('Send a JSON object.');
  }
}

const security = {
  'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY', 'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  ...(secureCookie ? { 'strict-transport-security': 'max-age=31536000; includeSubDomains' } : {})
};
function json(response, status, value, headers = {}) {
  response.writeHead(status, { ...security, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers });
  response.end(JSON.stringify(value));
}
function sameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === request.headers.host; } catch { return false; }
}

const assets = {
  '/': ['index.html', 'text/html'], '/login': ['login.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/login.js': ['login.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'], '/logo.svg': ['logo.svg', 'image/svg+xml'], '/logo-full.svg': ['logo-full.svg', 'image/svg+xml'],
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json'], '/apple-touch-icon.png': ['apple-touch-icon.png', 'image/png'],
  '/icon-192.png': ['icon-192.png', 'image/png'], '/icon-512.png': ['icon-512.png', 'image/png']
};
const publicAssets = new Set(['/login', '/login.js', '/style.css', '/logo.svg', '/logo-full.svg', '/manifest.webmanifest', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png']);
const cache = new Map();
function asset(name) {
  if (!cache.has(name) || env.NODE_ENV !== 'production') cache.set(name, readFileSync(resolve(root, 'public', name)));
  return cache.get(name);
}
function redirect(response, location) {
  response.writeHead(302, { location, 'cache-control': 'no-store' });
  response.end();
}

const app = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const path = url.pathname;
    const method = request.method;
    if (method === 'GET' && path === '/healthz') return json(response, 200, { ok: true });
    if (method === 'GET' && assets[path]) {
      if (!publicAssets.has(path) && !signedIn(request)) return redirect(response, '/login');
      if (path === '/login' && (!password || signedIn(request))) return redirect(response, '/');
      const [filename, type] = assets[path];
      response.writeHead(200, { ...security, 'content-type': type + (type === 'image/png' ? '' : '; charset=utf-8'), 'cache-control': 'no-cache' });
      return response.end(asset(filename));
    }
    if (path.startsWith('/hooks/')) {
      if (!authorized(request.headers['x-salon-key'])) return json(response, 401, { error: 'Invalid webhook key.' });
      if (method === 'GET' && path === '/hooks/snapshot') return json(response, 200, {
        Customers: state.customers.map(({ notes, ...person }) => person), Services: state.services, Staff: state.staff,
        Appointments: state.appointments.map(({ notes, ...item }) => item), Waitlist: state.waitlist, Campaigns: state.campaigns, Calls: state.calls, Settings: [{ ...state.settings, logo: undefined }]
      });
      if (method === 'POST') {
        const input = await body(request);
        if (path === '/hooks/missed-call') return json(response, 200, mutate(data => missedCall(data, input, Date.now())));
        if (path === '/hooks/whatsapp') return json(response, 200, mutate(data => chat(data, input, Date.now())));
        if (path === '/hooks/calendar') {
          const result = mutate(data => {
            if (!data.staff.some(member => member.id === input.staffId) || !Array.isArray(input.blocks) || input.blocks.length > 500) throw new Error('Invalid calendar feed.');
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
    if (path === '/api/login' && method === 'POST') {
      if (!sameOrigin(request)) return json(response, 403, { error: 'Invalid request origin.' });
      const ip = clientIp(request);
      const record = failures.get(ip);
      const recent = record && Date.now() - record.at < 15 * 60000;
      if (recent && record.count >= 8) return json(response, 429, { error: 'Too many attempts. Try again in 15 minutes.' });
      const input = await body(request);
      const given = scryptSync(String(input.password ?? ''), 'beautipalor-admin', 32);
      if (!passwordHash || !same(given, passwordHash)) {
        failures.set(ip, { count: (recent ? record.count : 0) + 1, at: Date.now() });
        return json(response, 401, { error: 'Incorrect password.' });
      }
      failures.delete(ip);
      return json(response, 200, { ok: true }, { 'set-cookie': sessionCookie(sign(Date.now() + SESSION_DAYS * 86400000), SESSION_DAYS * 86400) });
    }
    if (path === '/api/logout' && method === 'POST') return json(response, 200, { ok: true }, { 'set-cookie': sessionCookie('', 0) });
    if (path.startsWith('/api/') && !signedIn(request)) return json(response, 401, { error: 'Please sign in again.', login: true });
    if (method === 'GET' && path === '/api/state') {
      const today = day(Date.now(), state.settings.timezone);
      const start = url.searchParams.get('start') || dateAfter(today, -6);
      const end = url.searchParams.get('end') || today;
      const staff = url.searchParams.get('staff') || '';
      return json(response, 200, { ...state, sessions: undefined, messages: state.messages.slice(-300), today, start, end, metrics: metrics(state, start, end, staff),
        connected: !!bridge, auth: !!password, reachable: state.customers.filter(person => canMarket(state, person)).map(person => person.id), previews: previews(state),
        testClients: testClients(state).length, countries: COUNTRIES, consentMethods: CONSENT_METHODS,
        businessTypes: Object.fromEntries(Object.entries(BUSINESS_TYPES).map(([key, item]) => [key, { label: item.label, place: item.place, team: item.team, count: item.services.length }])) });
    }
    if (method === 'GET' && path === '/api/slots') {
      const input = Object.fromEntries(url.searchParams);
      return json(response, 200, slots(state, { ...input, combo: input.combo === 'true' }));
    }
    if (method === 'GET' && path === '/api/export') {
      return json(response, 200, { ...state, sessions: undefined, exportedAt: new Date().toISOString() },
        { 'content-disposition': 'attachment; filename="mirava-backup-' + day(Date.now(), state.settings.timezone) + '.json"' });
    }
    if (method === 'POST' && path === '/api/action') {
      if (!request.headers['content-type']?.startsWith('application/json') || !sameOrigin(request)) return json(response, 403, { error: 'Invalid request origin.' });
      const input = await body(request, 260000);
      if (['missed-call', 'chat'].includes(input.type) && !state.settings.demo) return json(response, 403, { error: 'Simulators are only available in the demo workspace.' });
      if (input.type === 'remove-test-data') backupBefore('cleanup');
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

// ---------- Outbox delivery ----------
let delivering = false;
async function deliver() {
  if (!bridge || delivering || state.settings.demo) return;
  // Checked right before sending, so connecting after a gap never delivers messages about visits that are already over.
  if (state.messages.some(item => item.status === 'Queued' && outdated(state, item, Date.now()))) mutate(data => expireMessages(data));
  const message = state.messages.find(item => item.status === 'Queued' && (!item.retryAt || item.retryAt <= Date.now()) && (item.channel === 'calendar' || item.phone));
  if (!message) return;
  delivering = true;
  try {
    const response = await fetch(bridge, { method: 'POST', headers: { 'content-type': 'application/json', 'x-salon-key': secret, 'idempotency-key': message.id },
      body: JSON.stringify(message), signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error('n8n returned HTTP ' + response.status);
    mutate(data => {
      const item = data.messages.find(item => item.id === message.id);
      if (!item) return;
      item.status = 'Sent';
      item.sentAt = Date.now();
    });
  } catch (error) {
    console.error('Delivery retry:', error.message);
    mutate(data => {
      const item = data.messages.find(item => item.id === message.id);
      if (!item) return;
      item.attempts = (item.attempts || 0) + 1;
      if (item.attempts >= MAX_ATTEMPTS) item.status = 'Failed';
      else item.retryAt = Date.now() + Math.min(3600000, 15000 * 2 ** item.attempts);
    });
  } finally {
    delivering = false;
  }
}

const timers = [
  setInterval(() => { try { if (!state.settings.demo) mutate(data => run(data)); } catch (error) { console.error(error); } }, 60000),
  setInterval(() => { void deliver(); }, 1000)
];
app.headersTimeout = 15000;
app.requestTimeout = 30000;
app.listen(port, host, () => console.log('Mirava is running at http://' + (host.includes(':') ? '[' + host + ']' : host) + ':' + port +
  (password ? ' (sign-in required)' : ' (no sign-in: local use only)') + (state.settings.demo ? ' · demo workspace' : '')));

function shutdown(signal) {
  console.log(signal + ' received, shutting down.');
  for (const timer of timers) clearInterval(timer);
  app.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
