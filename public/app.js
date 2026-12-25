const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 4h2m3 0h2m-7 3h2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m19 0v-2a4 4 0 0 0-3-4m-2-11a4 4 0 0 1 0 8"/><circle cx="9.5" cy="8" r="4"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 19 19M8.1 15.9 19 5M12 12l2 2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  megaphone:'<path d="m4 11 13-5v12L4 14v-3Zm0 3 3 6h3l-2-5M20 9l2-1m-2 7 2 1"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-2-2-3-2.6.7-1.4-.8L14 3h-4l-.9 2.9-1.4.8L5 6 3 9l2 2a7 7 0 0 0 0 2l-2 2 2 3 2.7-.7 1.4.8L10 21h4l.9-2.9 1.4-.8 2.7.7 2-3-2-2a7 7 0 0 0 .1-1Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', right:'<path d="m9 6 6 6-6 6"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8m-8 11a2 2 0 0 0 4 0"/>',
  phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
  rupee:'<path d="M6 5h12M6 9h12m-8-4a4 4 0 1 1 0 8H7l9 7"/>',
  sparkle:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  chat:'<path d="M20 11a8 8 0 0 1-8 8H5l1-3a8 8 0 1 1 14-5Z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'
};
const icon = key => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (icons[key] || '') + '</svg>';
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const views = { overview:'Overview', bookings:'Appointments', customers:'Customers', services:'Services', waitlist:'Waitlist', campaigns:'Campaigns', automation:'Automation', settings:'Settings' };
let state;
let period = '7';
let staffFilter = '';
let appointmentFilter = 'All';
let mobileOpen = false;
let toastTimer;
let chatHistory = [];
let chatOptions = [];
const view = () => Object.hasOwn(views, location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const money = amount => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(amount || 0);
const localDate = (value, options = { day:'numeric', month:'short' }) => new Intl.DateTimeFormat('en-IN', { ...options, timeZone:'Asia/Kolkata' }).format(new Date(value + 'T12:00:00+05:30'));
const offsetDate = (value, offset) => new Date(Date.parse(value + 'T12:00:00+05:30') + offset * 86400000).toISOString().slice(0, 10);
const localTime = value => value ? new Date('2000-01-01T' + value + ':00+05:30').toLocaleTimeString('en-IN', { timeZone:'Asia/Kolkata', hour:'numeric', minute:'2-digit', hour12:true }).toUpperCase() : '';
const person = id => state.customers.find(item => item.id === id);
const service = id => state.services.find(item => item.id === id);
const staff = id => state.staff.find(item => item.id === id);
const serviceName = item => [item.serviceId, item.addonId].filter(Boolean).map(id => service(id)?.name).filter(Boolean).join(' + ') || 'Service';
const percent = (a, b) => b ? Math.round(100 * a / b) + '%' : '—';
const initials = value => String(value || '?').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
const palette = ['','sage','peach','gold'];
const kind = () => state.businessTypes?.[state.settings.business] || { label:'Appointment business', place:'studio', team:'Team' };
const teamLabel = () => kind().team;
const SOURCES = ['Walk-in','WhatsApp','Missed call','Phone','Instagram','Website','Waitlist','Due reminder','Win-back','Campaign'];
const THEMES = [{id:'mocha',name:'Beige, brown & charcoal'},{id:'noir',name:'Noir & champagne gold'},{id:'emerald',name:'Emerald & antique gold'},{id:'plum',name:'Aubergine & rose gold'},{id:'midnight',name:'Midnight navy & champagne'}];
const avatar = (name, index = 0) => '<span class="avatar ' + palette[index % 4] + '" aria-hidden="true">' + escape(initials(name)) + '</span>';
const chip = label => '<span class="chip ' + (['Booked','Done','Opted in','Active','Processed','Sent','Confirmed'].includes(label) ? 'green' :
  ['Cancelled','No-show','Inactive','Opted out','Suppressed','Expired','Failed','Skipped'].includes(label) ? 'peach' : ['Waiting','Offered','Scheduled','Queued'].includes(label) ? 'gold' : '') + '">' + escape(label) + '</span>';
const button = (label, action, glyph = '', cls = '', id = '') => '<button type="button" class="button ' + cls + '" data-action="' + action + '" data-id="' + escape(id) + '">' + (glyph ? icon(glyph) : '') + escape(label) + '</button>';
const empty = value => '<p class="empty">' + escape(value) + '</p>';
const selected = (a,b) => a === b ? ' selected' : '';
const options = (items, value = '') => items.map(item => '<option value="' + escape(item.id) + '"' + selected(item.id,value) + '>' + escape(item.name) + '</option>').join('');
const input = (label,name,value = '',type = 'text', attrs = '') => '<label class="field">' + escape(label) + '<input name="' + name + '" type="' + type + '" value="' + escape(value) + '" ' + attrs + '></label>';
const select = (label,name,items,value = '') => '<label class="field">' + escape(label) + '<select name="' + name + '">' + options(items,value) + '</select></label>';
const check = (label,name,yes,value = 'on') => '<label class="check"><input type="checkbox" name="' + name + '" value="' + escape(value) + '"' + (yes ? ' checked' : '') + '>' + escape(label) + '</label>';
const fieldset = fields => '<div class="fields">' + fields + '</div>';
const footer = label => '<p class="error" role="alert"></p><div class="form-footer">' + button('Close','close') + '<button class="button primary" type="submit">' + escape(label) + '</button></div>';
const table = (headers, rows, fallback) => rows.length ? '<div class="table-wrap"><table><thead><tr>' + headers.map(label => '<th scope="col">' + escape(label) + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(cells => '<tr>' + cells.map((cell,i) => '<td data-label="' + escape(headers[i]) + '">' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : empty(fallback);

async function api(path, payload) {
  const response = await fetch(path, payload ? { method:'POST', headers:{ 'content-type':'application/json' }, body:JSON.stringify(payload) } : {});
  const data = await response.json().catch(() => ({}));
  if (response.status === 401 && data.login) { location.replace('/login'); throw new Error('Please sign in again.'); }
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
  return data;
}
async function load() {
  const query = new URLSearchParams();
  if (state) {
    query.set('start', period === 'month' ? state.today.slice(0,7) + '-01' : offsetDate(state.today, 1 - Number(period)));
    query.set('end', state.today);
    query.set('staff', staffFilter);
  }
  state = await api('/api/state?' + query);
  document.documentElement.dataset.theme = state.settings.theme || 'mocha';
  document.title = state.settings.salon + ' · Appointments';
  render();
}
async function save(payload) { return api('/api/action', payload); }
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 4200);
}
function navigate(target) {
  mobileOpen = false;
  if (view() === target) render();
  else location.hash = target;
}
function nav(key,glyph) {
  return '<button class="nav-btn ' + (view() === key ? 'active' : '') + '" data-action="navigate" data-id="' + key + '"' + (view() === key ? ' aria-current="page"' : '') + '>' + icon(glyph) + views[key] + '</button>';
}
function layout(content) {
  const name = escape(state.settings.salon);
  return '<div class="layout"><aside class="sidebar ' + (mobileOpen ? 'open' : '') + '" aria-label="Sidebar"><div class="brand">' + (state.settings.salon === 'Mirava' ? '<img class="brand-logo" src="/logo.svg" alt="">' :
    '<span class="monogram" aria-hidden="true">' + escape(initials(state.settings.salon)) + '</span>') + '<div><b>' + name + '</b><small>' + escape(state.settings.tagline || kind().label) + '</small></div></div><nav aria-label="Workspace"><div class="side-label">Workspace</div>' + nav('overview','grid') + nav('bookings','calendar') +
    nav('customers','users') + nav('services','sparkle') + nav('waitlist','clock') + '</nav><nav aria-label="Growth"><div class="side-label">Growth</div>' + nav('campaigns','megaphone') +
    nav('automation','bolt') + nav('settings','settings') + '</nav><div class="sidebar-bottom"><div class="workspace">' + avatar('Owner') +
    '<div><b>Owner</b><small>' + escape(state.settings.salon) + '</small></div>' + (state.auth ? '<button type="button" class="icon-button ghost" data-action="logout" aria-label="Sign out" title="Sign out">' + icon('logout') + '</button>' : '') +
    '</div><p class="powered">Powered by Mirava</p></div></aside><main class="main"><header class="topbar"><div class="crumb">' +
    '<button class="icon-button mobile-toggle" data-action="menu" aria-label="Toggle navigation" aria-expanded="' + mobileOpen + '">' + icon('menu') + '</button><span>Workspace</span>' + icon('right') +
    '<b>' + views[view()] + '</b></div><div class="top-actions"><span class="demo-state"><i></i>' + (state.settings.demo ? 'Demo workspace' : state.connected ? 'n8n configured' : 'Local workspace') +
    '</span><button type="button" class="icon-button" data-action="activity" aria-label="Recent activity">' + icon('bell') + '</button></div></header><div class="content">' + content + '</div></main></div>';
}
function heading(title, description, actions = '', detail = '') {
  return '<div class="heading"><div>' + (detail ? '<p class="date">' + escape(detail) + '</p>' : '') + '<h1>' + escape(title) + '</h1>' +
    (description ? '<p>' + escape(description) + '</p>' : '') + '</div>' + (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
}
function tile(label,value,sub,glyph,color = '') {
  return '<article class="kpi"><div class="kpi-top"><span class="kpi-icon ' + color + '">' + icon(glyph) + '</span>' + escape(label) + '</div><div class="kpi-value">' + escape(value) + '</div><small>' + escape(sub) + '</small></article>';
}
function header(title, subtitle, action = '') {
  return '<div class="card-header"><div><h2>' + escape(title) + '</h2>' + (subtitle ? '<p>' + escape(subtitle) + '</p>' : '') + '</div>' + action + '</div>';
}
function rowBars(data) {
  if (!data.length) return empty('No activity in this date range.');
  const max = Math.max(1,...data.map(item => item[1]));
  const colors = [1,2,3,4,5,6,7].map(n => 'var(--c' + n + ')');
  return '<div class="source-list">' + data.map(([name,count],i) => '<div class="source-row"><span>' + escape(name) + '</span><div class="track"><i style="width:' + 100 * count / max + '%;--bar-color:' +
    colors[i % colors.length] + '"></i></div><b>' + count + '</b></div>').join('') + '</div>';
}
function overview() {
  const k = state.metrics;
  const today = state.appointments.filter(item => item.date === state.today && ['Booked','Done'].includes(item.status)).sort((a,b) => a.start.localeCompare(b.start));
  const days = Array.from({length:7},(_,i) => offsetDate(state.end,i-6));
  const counts = days.map(date => state.appointments.filter(item => item.date === date && date >= state.start && ['Booked','Done'].includes(item.status) && (!staffFilter || item.staffId === staffFilter)).length);
  const step = Math.max(1,Math.ceil(Math.max(...counts) / 4));
  const chart = '<div class="plot" role="img" aria-label="' + escape(days.map((date,i) => localDate(date) + ': ' + counts[i] + ' bookings').join(', ')) +
    '"><div class="axis">' + [4,3,2,1,0].map(n => '<span>' + n * step + '</span>').join('') + '</div><div class="plot-body"><div class="guide">' +
    '<i></i>'.repeat(5) + '</div><div class="columns">' + days.map((date,i) => '<div class="bar-column" title="' + escape(localDate(date)) + ' · ' + counts[i] +
    ' bookings"><div class="bar" style="height:' + Math.round(102 * counts[i] / (4 * step)) + 'px"></div><small>' +
    escape(localDate(date,{ weekday:'short' })) + '</small></div>').join('') + '</div></div></div>';
  const range = '<label><span hidden>Reporting period</span><select id="period" class="select">' + options([{id:'7',name:'Last 7 days'},{id:'30',name:'Last 30 days'},{id:'month',name:'This month'}],period) +
    '</select></label><label><span hidden>Staff filter</span><select id="staff-filter" class="select">' + options([{id:'',name:'All staff'},...state.staff],staffFilter) + '</select></label>';
  const setup = state.services.some(item => item.active) ? '' : '<section class="card pad onboarding">' + header('Set up your business','Load a ready-made service menu for your type of business, then adjust prices in Services.') +
    '<div class="actions">' + button('Choose business type','navigate','settings','primary','settings') + '</div></section>';
  return heading('Overview','Manage your appointments, clients and automations.',button('New appointment','new-booking','plus','primary'),localDate(state.today,{weekday:'long',day:'numeric',month:'long',year:'numeric'})) + setup +
    '<section class="hero"><div class="hero-content"><h2>' + (today.length ? today.length + (today.length === 1 ? ' appointment today' : ' appointments today') : 'Your day at ' + escape(state.settings.salon)) +
    '</h2><p>' + (today.length ? 'See who’s coming in and manage your schedule.' : 'New bookings will appear in your daily schedule.') + '</p>' +
    button('View schedule','navigate','calendar','hero-button','bookings') + '</div><div class="hero-art" aria-hidden="true"><div class="halo"></div>' +
    [0,30,60,90,120,150].map(turn => '<i class="petal" style="--turn:' + turn + 'deg"></i>').join('') + '<span class="spark">✦</span><span class="spark">✧</span><span class="spark">✧</span></div></section>' +
    '<section><div class="summary"><h2>Performance</h2><div class="filters">' + range + '</div></div><div class="kpis">' +
    tile('Appointments',k.appointments,k.noShow + ' no-shows','calendar') + tile('Revenue',money(k.revenue),'Completed appointments','rupee','sage') +
    tile('Missed calls',k.calls,k.fromCalls + ' bookings from calls','phone','peach') + tile('Add-on rate',percent(k.combo,k.appointments),k.combo + ' combos booked','sparkle','gold') +
    '</div><div class="grid"><article class="card pad">' + header('Booking activity','Appointments over the last 7 days') + chart + '</article><article class="card pad">' +
    header('Booking sources','Where your appointments came from') + rowBars(Object.entries(k.sources).sort((a,b) => b[1] - a[1])) +
    '</article></div></section><section class="card"><div class="wide-head">' + header('Today’s appointments','',button('All appointments','navigate','arrow','clean','bookings')) +
    '</div>' + appointmentTable(today.slice(0,6)) + '</section><div class="grid section-space"><section class="card pad">' + header('Top services','In the selected period') +
    rowBars(Object.entries(k.services).map(([key,count]) => [service(key)?.name || key,count]).sort((a,b) => b[1] - a[1]).slice(0,5)) +
    '</section><section class="card pad">' + header('Client retention','In the selected period') +
    '<ul class="list"><li>Repeat clients<strong>' + percent(k.repeat,k.visited) + '</strong></li><li>Waitlist fills<strong>' + k.waitlist +
    '</strong></li><li>Missed-call conversion<strong>' + percent(k.fromCalls,k.calls) + '</strong></li><li>Average rating<strong>' + escape(k.average) + '</strong></li></ul></section></div>';
}
function appointmentTable(items) {
  return table(['Client','Service','Date & time','Staff','Status','Amount','Actions'],items.map((item,i) => {
    const p = person(item.customerId);
    return ['<div class="person">' + avatar(p?.name,i) + '<strong>' + escape(p?.name || p?.phone) + '</strong></div>',escape(serviceName(item)),
      escape(localDate(item.date) + ' · ' + localTime(item.start)),escape(staff(item.staffId)?.name || '—'),chip(item.status),escape(money(item.amount)),
      button('Manage','appointment','more','',item.id)];
  }),'No appointments to show.');
}
function bookings() {
  const items = state.appointments.filter(item => appointmentFilter === 'All' || (appointmentFilter === 'Today' ? item.date === state.today : item.status === appointmentFilter))
    .sort((a,b) => (a.date >= state.today ? 0 : 1) - (b.date >= state.today ? 0 : 1) || (a.date >= state.today ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)) || a.start.localeCompare(b.start));
  return heading('Appointments','Book, reschedule and track client visits.',button('New appointment','new-booking','plus','primary')) +
    '<section class="card"><div class="wide-head">' + header('Schedule',items.length + ' appointments', '<select id="appointment-filter" class="select" aria-label="Filter appointments">' +
    options(['All','Today','Booked','Done','Cancelled','No-show'].map(name => ({id:name,name})),appointmentFilter) + '</select>') + '</div>' + appointmentTable(items) + '</section>';
}
function customers() {
  return heading('Customers','Manage client profiles, visit history and offer preferences.',button('Add customer','customer','plus','primary')) +
    '<section class="card"><div class="wide-head">' + header('Client directory',state.customers.length + ' customers') + '</div>' +
    table(['Customer','Phone','Completed visits','Total spent','Offers','Actions'],state.customers.map((item,i) => {
      const visits = state.appointments.filter(a => a.customerId === item.id && a.status === 'Done');
      return ['<div class="person">' + avatar(item.name,i) + '<div><strong>' + escape(item.name || 'New caller') + '</strong>' + (item.tags ? '<small>' + escape(item.tags) + '</small>' : '') + '</div></div>',
        '+' + escape(item.phone),String(visits.length),escape(money(visits.reduce((sum,a) => sum + a.amount,0))),chip(item.consent ? 'Opted in' : 'Opted out'),button('Edit','customer','','',item.id)];
    }),'No customers yet.') + '</section>';
}
function services() {
  return heading('Services','Set prices, appointment lengths, repeat reminders and add-ons.',button('Add service','service','plus','primary')) +
    '<section class="services-grid">' + state.services.map((item,i) => '<article class="card pad service-card"><span class="kpi-icon ' + palette[i % 4] + '">' + icon('sparkle') +
      '</span><h2>' + escape(item.name) + '</h2><p class="muted">' + escape(item.category) + ' · ' + item.duration + ' min</p><p class="amount">' + escape(item.price ? money(item.price) : 'Complimentary') +
      '</p><div class="card-footer">' + chip(item.active ? 'Active' : 'Inactive') + button('Edit','service','','clean',item.id) + '</div></article>').join('') + '</section>';
}
function waitlist() {
  return heading('Waitlist','Fill cancelled appointments with matching clients.',button('Add to waitlist','waitlist-entry','plus','primary')) +
    '<section class="card"><div class="wide-head">' + header('Slot requests','Offers go to up to three matching clients at a time.') + '</div>' +
    table(['Customer','Service','Requested date','Time window','Status','Offer'],state.waitlist.map(item => [
      escape(person(item.customerId)?.name || person(item.customerId)?.phone),escape(serviceName(item)),escape(localDate(item.date)),
      escape(localTime(item.from) + ' – ' + localTime(item.to)),chip(item.status),item.status === 'Offered' ?
        '<div class="actions">' + button('Accept','wait-accept','','',item.id) + button('Decline','wait-decline','','',item.id) + '</div>' : '—'
    ]),'No waitlist requests.') + '</section>';
}
function campaigns() {
  return heading('Campaigns','Schedule seasonal offers for customers who opted in.',button('New campaign','campaign','plus','primary')) +
    '<section class="card"><div class="wide-head">' + header('Campaign calendar','Birthday and win-back offers follow your automation settings.') + '</div>' +
    table(['Campaign','Send date','Segment','Offer code','Recipients','Bookings','Status','Actions'],state.campaigns.map(item => [
      escape(item.name),escape(localDate(item.date)),escape(item.segment === 'all' ? 'All opted-in clients' : item.segment),escape(item.code || '—'),escape(item.recipients ?? '—'),
      String(item.code ? state.appointments.filter(a => a.code === item.code && a.source === 'Campaign' && a.status !== 'Cancelled').length : 0),
      chip(item.status),item.status === 'Scheduled' ? button('Cancel','campaign-cancel','','',item.id) : '—'
    ]),'No campaigns yet.') + '</section>';
}
const workflowList = [
  ['phone','Booking & add-ons','Capture missed calls, offer a service combo and confirm a staff appointment.'],
  ['clock','Reminders & waitlist','Send appointment reminders and offer cancelled slots to matching clients.'],
  ['sparkle','Service due & win-back','Follow up after repeat-service intervals and send offers to opted-in clients.'],
  ['megaphone','Campaigns & reviews','Schedule offers, send birthday messages and request post-visit feedback.']
];
function activity(limit = 10) {
  const messages = state.messages.filter(message => !['inbound','chat_reply'].includes(message.kind)).slice().reverse().slice(0,limit);
  return messages.length ? '<ul class="list">' + messages.map(item => '<li><div><p>' + escape(item.text || item.kind.replaceAll('_',' ')) + '</p><small>' + escape(item.kind.replaceAll('_',' ')) +
    ' · ' + new Date(item.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}) + '</small></div>' + chip(item.status) + '</li>').join('') + '</ul>' : empty('No workflow activity yet.');
}
function automation() {
  const tools = state.settings.demo ? button('Simulate missed call','missed-call','phone') + button('Try booking chat','chat','chat','primary') :
    button('Connection settings','navigate','settings','primary','settings');
  return heading('Automation','Review workflow activity and run scheduled checks.',tools) + '<div class="grid"><section class="card pad">' +
    header('Workflows',state.settings.demo ? 'Available in demo mode' : 'Running every minute') + workflowList.map(([glyph,title,description],i) =>
      '<div class="workflow"><span class="kpi-icon ' + palette[i] + '">' + icon(glyph) + '</span><div><h3>' + title + '</h3><p>' + description + '</p></div></div>').join('') +
    '</section><section class="card pad">' + header('Delivery',state.settings.demo ? 'Messages are simulated in this workspace.' : state.connected ? 'Queued events are delivered to your n8n webhook.' : 'Connect an n8n webhook to deliver queued messages.') +
    button('Run checks','run','bolt','primary') + '</section></div><section class="card pad">' + header('Recent activity','Booking, reminder and campaign events') + activity() + '</section>';
}
function settings() {
  const s = state.settings;
  const types = Object.entries(state.businessTypes || {}).map(([id,item]) => ({ id,name:item.label }));
  const swatches = '<div class="swatches" role="radiogroup" aria-label="Colour theme">' + THEMES.map(theme => '<label class="swatch" data-swatch="' + theme.id + '"><input type="radio" name="theme" value="' + theme.id + '"' +
    (s.theme === theme.id ? ' checked' : '') + '><span class="swatch-colors"><i></i><i></i><i></i></span><span>' + escape(theme.name) + '</span></label>').join('') + '</div>';
  return heading('Settings','Configure your business profile, branding, hours, team and customer messaging.') +
    '<div class="grid"><section class="card pad">' + header('Business profile','All schedules use India time (Asia/Kolkata).') + '<form class="form" data-form="settings">' +
    fieldset(input('Business name','salon',s.salon,'text','required maxlength="120"') + select('Business type','business',types,s.business) +
    input('Tagline (optional)','tagline',s.tagline,'text','maxlength="80" placeholder="' + escape(kind().label) + '"') + input('Owner WhatsApp number','owner',s.owner,'tel') +
    input('Opening time','open',s.open,'time','required') + input('Closing time','close',s.close,'time','required') + input('Slot interval in minutes','step',s.step,'number','min="5" max="120" required') +
    input('Monthly offers per client','cap',s.cap,'number','min="0" max="20" required') + input('Google review link','review',s.review,'url') + input('Directions link','maps',s.maps,'url') +
    '<div class="full"><p class="muted">Colour theme</p>' + swatches + '</div>' +
    '<div class="full subhead"><h3>Automatic offers</h3><p class="muted">Sent only to clients who opted in, within the monthly limit.</p></div>' +
    input('Win-back after (days)','winback',s.winback,'number','min="1" max="89" required') + input('Win-back code','winbackCode',s.winbackCode,'text','required pattern="[A-Za-z0-9_\\-]{3,20}"') +
    input('Win-back discount (₹)','winbackDiscount',s.winbackDiscount,'number','min="0" required') + input('Birthday code','birthdayCode',s.birthdayCode,'text','required pattern="[A-Za-z0-9_\\-]{3,20}"') +
    input('Birthday discount (₹)','birthdayDiscount',s.birthdayDiscount,'number','min="0" required')) +
    '<p class="error" role="alert"></p><div><button class="button primary" type="submit">Save settings</button></div></form></section>' +
    '<div class="stack"><section class="card pad">' + header(teamLabel(),'Set services, days off and calendar IDs.',button('Add member','staff','plus')) +
    '<ul class="list">' + state.staff.map((item,i) => '<li><div class="person">' + avatar(item.name,i) + '<div><strong>' + escape(item.name) + '</strong><small>' + item.services.length +
    ' services</small></div></div>' + button('Edit','staff','','',item.id) + '</li>').join('') + '</ul></section>' +
    '<section class="card pad">' + header('Starter service menu','Add a ready-made menu for any business type. Existing services are kept.') +
    '<form class="form" data-form="template">' + select('Business type','business',types,s.business) + check('Hide my current services (past bookings are kept)','replace',false) +
    '<p class="error" role="alert"></p><div><button class="button" type="submit">' + icon('plus') + 'Load services</button></div></form></section>' +
    '<section class="card pad">' + header('Backup','Download a full copy of your data. Daily copies are also kept next to the data file.') +
    '<a class="button" href="/api/export" download>' + icon('download') + 'Download backup</a></section></div></div>' +
    '<section class="card pad">' + header('Busy hours','Block team time for breaks or other commitments.',button('Block time','block','plus')) +
    table(['Team member','Date','Time','Reason','Actions'],state.blocks.map(item => [escape(staff(item.staffId)?.name),escape(localDate(item.date)),escape(localTime(item.start) + ' – ' + localTime(item.end)),
      escape(item.reason || (item.external ? 'Calendar event' : 'Busy')),item.external ? 'Calendar sync' : button('Remove','unblock','','',item.id)]),'No time blocks.') + '</section>';
}
const pages = { overview,bookings,customers,services,waitlist,campaigns,automation,settings };
function render() { app.innerHTML = layout(pages[view()]()); }

function open(title, content) {
  dialog.innerHTML = '<div class="dialog-head"><h2 id="dialog-title">' + escape(title) + '</h2><button type="button" class="icon-button" data-action="close" aria-label="Close">' +
    icon('x') + '</button></div><div class="dialog-body">' + content + '</div>';
  dialog.setAttribute('aria-labelledby','dialog-title');
  if (!dialog.open) dialog.showModal();
}
function formDialog(title, type, fields, submit, id = '') {
  open(title,'<form class="form" data-form="' + type + '" data-id="' + escape(id) + '">' + fields + footer(submit) + '</form>');
}
const serviceChoices = () => [{id:'',name:'Choose a service'},...state.services.filter(item => item.active)];
const customerChoices = () => [{id:'',name:'New customer'},...state.customers.filter(item => item.name).map(item => ({ id:item.id,name:item.name + ' · ' + item.phone.slice(-4) }))];
function bookingForm() {
  formDialog('New appointment','book',fieldset(select('Customer','customerId',customerChoices()) + select('Service','serviceId',serviceChoices()) +
    '<div id="new-client" class="fields full">' + input('Customer name','name','','text','required') + input('WhatsApp number','phone','','tel','required') + '</div>' +
    input('Appointment date','date',state.today,'date','required min="' + state.today + '"') + select('Staff','staffId',[{id:'',name:'Any available staff'},...state.staff]) +
    '<div id="combo-field" class="full"></div><label class="field full">Available time<select name="slot" required><option value="">Choose a service first</option></select></label>' +
    select('Booking source','source',SOURCES.map(name => ({id:name,name})))),
    'Confirm appointment');
}
function appointmentDialog(id) {
  const item = state.appointments.find(item => item.id === id);
  const name = person(item.customerId)?.name || 'Customer';
  const controls = item.status === 'Booked' ? '<div class="actions section-space">' + button('Reschedule','reschedule','calendar','',id) +
    button('Mark done','mark-done','','',id) + button('Mark no-show','mark-no-show','','',id) + button('Cancel booking','cancel-booking','','',id) + '</div>' : '';
  open('Appointment','<p><strong>' + escape(name) + ' · ' + escape(serviceName(item)) + '</strong></p><p class="description">' +
    escape(localDate(item.date) + ' · ' + localTime(item.start) + ' · ' + (staff(item.staffId)?.name || '')) + '</p><p class="description">' + chip(item.status) +
    ' ' + escape(money(item.amount)) + (item.attending ? ' · Attendance confirmed' : '') + '</p>' + controls + '<p class="error" role="alert"></p>');
}
function rescheduleForm(id) {
  const item = state.appointments.find(item => item.id === id);
  formDialog('Reschedule appointment','reschedule',fieldset(input('New date','date',item.date >= state.today ? item.date : state.today,'date','required min="' + state.today + '"') +
    '<label class="field">Available time<select name="slot" required><option value="">Loading times…</option></select></label>'),'Save new time',id);
  void refreshSlots(dialog.querySelector('form'));
}
function customerForm(id) {
  const item = person(id) || {};
  formDialog(id ? 'Edit customer' : 'Add customer','customer',fieldset(input('Full name','name',item.name,'text','required') +
    input('WhatsApp number','phone',item.phone,'tel',id ? 'required readonly' : 'required') + input('Birthday (DD-MM)','birthday',item.birthday,'text','placeholder="DD-MM"') +
    input('Tags (comma separated)','tags',item.tags) + select('Preferred staff','preferredStaff',[{id:'',name:'Any staff member'},...state.staff],item.preferredStaff) +
    '<label class="field full">Client notes<textarea name="notes" rows="3">' + escape(item.notes) + '</textarea></label>' +
    '<div class="full">' + check('Customer has opted in to promotional messages','consent',item.consent) + '</div>'),'Save customer',id);
}
function serviceForm(id) {
  const item = service(id) || {};
  formDialog(id ? 'Edit service' : 'Add service','service',fieldset(input('Service name','name',item.name,'text','required') + input('Category','category',item.category,'text','required') +
    input('Price (₹)','price',item.price ?? 0,'number','min="0" required') + input('Duration in minutes','duration',item.duration ?? 30,'number','min="1" max="719" required') +
    input('Repeat reminder in days','repeat',item.repeat ?? 0,'number','min="0" required') + input('Combo discount (₹)','discount',item.discount ?? 0,'number','min="0" required') +
    select('Optional add-on','addon',[{id:'',name:'None'},...state.services.filter(row => row.id !== id)],item.addon) +
    input('Pre-appointment instructions','prep',item.prep) + '<div class="full"><p class="muted">Qualified staff</p><div class="checks">' +
    state.staff.map(member => check(member.name,'staff',member.services.includes(id),member.id)).join('') + '</div></div>' +
    '<div class="full">' + check('Active service','active',item.active ?? true) + '</div>'),'Save service',id);
}
function staffForm(id) {
  const member = staff(id) || {};
  formDialog(id ? 'Edit staff member' : 'Add staff member','staff',fieldset(input('Full name','name',member.name,'text','required') +
    input('Google Calendar ID','calendarId',member.calendarId) + '<div class="full"><p class="muted">Services</p><div class="checks">' +
    state.services.map(item => check(item.name,'services',member.services?.includes(item.id),item.id)).join('') +
    '</div></div><div class="full"><p class="muted">Days off</p><div class="checks">' +
    ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((name,i) => check(name,'daysOff',member.daysOff?.includes(i),i)).join('') +
    '</div></div>'),'Save staff member',id);
}
function waitlistForm() {
  formDialog('Add to waitlist','waitlist',fieldset(select('Customer','customerId',customerChoices()) + select('Service','serviceId',serviceChoices()) +
    '<div id="new-client" class="fields full">' + input('Customer name','name','','text','required') + input('WhatsApp number','phone','','tel','required') + '</div>' +
    input('Requested date','date',state.today,'date','required min="' + state.today + '"') + input('From','from',state.settings.open,'time','required') +
    input('Until','to',state.settings.close,'time','required') + '<div id="combo-field" class="full"></div>'),'Join waitlist');
}
function campaignForm() {
  formDialog('Schedule campaign','campaign',fieldset(input('Campaign name','name','','text','required') + input('Send date','date',state.today,'date','required min="' +
    state.today + '"') + input('Segment tag','segment','all','text','required') + input('Offer code','code') + input('Discount (₹)','discount',0,'number','min="0" required')),'Schedule campaign');
}
function blockForm() {
  formDialog('Block team time','block',fieldset(select(teamLabel(),'staffId',state.staff) + input('Date','date',state.today,'date','required') +
    input('From','start',state.settings.open,'time','required') + input('Until','end',state.settings.close,'time','required') + input('Reason','reason')),'Block time');
}
let slotRequest = 0;
async function refreshSlots(form) {
  const version = ++slotRequest;
  const date = form.elements.date?.value;
  const time = form.elements.slot;
  const existing = state.appointments.find(item => item.id === form.dataset.id);
  const serviceId = existing?.serviceId || form.elements.serviceId?.value;
  if (!time) return;
  if (!serviceId || !date) { time.innerHTML = '<option value="">Choose a service and date</option>'; return; }
  time.innerHTML = '<option value="">Checking availability…</option>';
  const query = new URLSearchParams({ serviceId,date,combo:String(existing?.combo ?? !!form.elements.combo?.checked),
    staffId:existing?.staffId || form.elements.staffId?.value || '',exclude:existing?.id || '' });
  try {
    const available = await api('/api/slots?' + query);
    if (!form.isConnected || version !== slotRequest) return;
    time.innerHTML = options([{id:'',name:available.length ? 'Select a time' : 'No available times'}], '') +
      available.map(item => '<option value="' + escape(item.start + '|' + item.staffId) + '">' + escape(localTime(item.start) + ' · ' + item.staff) + '</option>').join('');
  } catch (error) {
    if (version === slotRequest) time.innerHTML = '<option value="">' + escape(error.message) + '</option>';
  }
}
function chatDialog() {
  open('WhatsApp booking simulator','<form class="form" data-form="chat-phone">' + input('Customer WhatsApp number','phone','919000000011','tel','required') +
    '<p class="error" role="alert"></p></form><div class="chat section-space" aria-live="polite"></div><div class="chat-options"></div>' +
    '<form class="chat-form" data-form="chat"><input name="text" aria-label="Message" placeholder="Type Hi to start" required><button class="button primary" type="submit">Send</button></form>');
  paintChat();
}
function paintChat() {
  const area = dialog.querySelector('.chat');
  if (!area) return;
  area.innerHTML = chatHistory.length ? chatHistory.map(item => '<p class="bubble ' + (item.out ? 'out' : '') + '">' + escape(item.message) + '</p>').join('') :
    '<p class="muted">Send Hi to try the customer booking flow.</p>';
  area.scrollTop = area.scrollHeight;
  dialog.querySelector('.chat-options').innerHTML = chatOptions.map(item => button(item.label,'chat-choice','','',item.id)).join('');
}
async function sendChat(choice,label = choice) {
  const phoneForm = dialog.querySelector('[data-form="chat-phone"]');
  const error = phoneForm.querySelector('.error');
  error.textContent = '';
  try {
    const response = await save({type:'chat',phone:phoneForm.elements.phone.value,choice});
    chatHistory.push({out:true,message:label},{message:response.message});
    chatOptions = response.options;
    paintChat();
    await load();
  } catch (failure) { error.textContent = failure.message; }
}
async function perform(payload,message,close = true) {
  try {
    const result = await save(payload);
    if (close && dialog.open) dialog.close();
    await load();
    toast(typeof message === 'function' ? message(result) : message);
  } catch (error) {
    const field = dialog.open && dialog.querySelector('.error');
    if (field) field.textContent = error.message;
    else toast(error.message);
  }
}

document.addEventListener('click', async event => {
  const target = event.target.closest('[data-action]');
  if (!target || target.disabled) return;
  const { action,id } = target.dataset;
  switch (action) {
    case 'navigate': navigate(id); break;
    case 'menu': mobileOpen = !mobileOpen; render(); break;
    case 'logout': await fetch('/api/logout',{method:'POST'}); location.replace('/login'); break;
    case 'activity': open('Recent activity',activity()); break;
    case 'close': dialog.close(); break;
    case 'new-booking': bookingForm(); break;
    case 'appointment': appointmentDialog(id); break;
    case 'reschedule': rescheduleForm(id); break;
    case 'customer': customerForm(id); break;
    case 'service': serviceForm(id); break;
    case 'staff': staffForm(id); break;
    case 'waitlist-entry': waitlistForm(); break;
    case 'campaign': campaignForm(); break;
    case 'block': blockForm(); break;
    case 'chat': chatDialog(); break;
    case 'chat-choice': target.disabled = true; await sendChat(id,target.textContent); target.disabled = false; break;
    case 'missed-call': formDialog('Simulate missed call','missed-call',input('Caller WhatsApp number','phone','919000000011','tel','required'),'Simulate call'); break;
    case 'mark-done': await perform({type:'status',id,status:'Done'},'Appointment marked done.'); break;
    case 'mark-no-show': await perform({type:'status',id,status:'No-show'},'Appointment marked no-show.'); break;
    case 'cancel-booking':
      open('Cancel appointment','<p class="description">A matching waitlist customer may receive an offer for this slot.</p><p class="error" role="alert"></p><div class="form-footer">' +
        button('Keep booking','appointment','','',id) + button('Confirm cancellation','confirm-cancel','','primary',id) + '</div>');
      break;
    case 'confirm-cancel': await perform({type:'status',id,status:'Cancelled'},'Appointment cancelled.'); break;
    case 'wait-accept': await perform({type:'waitlist-reply',id,accepted:true},'Waitlist slot booked.'); break;
    case 'wait-decline': await perform({type:'waitlist-reply',id,accepted:false},'Waitlist offer declined.'); break;
    case 'campaign-cancel': await perform({type:'campaign-cancel',id},'Campaign cancelled.'); break;
    case 'unblock': await perform({type:'unblock',id},'Time reopened.'); break;
    case 'run':
      target.disabled = true;
      await perform({type:'run'},result => result.created + (result.created === 1 ? ' activity recorded.' : ' activities recorded.'));
      target.disabled = false;
      break;
  }
});

document.addEventListener('change', event => {
  const element = event.target;
  if (element.id === 'period') { period = element.value; void load().catch(error => toast(error.message)); return; }
  if (element.id === 'staff-filter') { staffFilter = element.value; void load().catch(error => toast(error.message)); return; }
  if (element.id === 'appointment-filter') { appointmentFilter = element.value; render(); return; }
  if (element.name === 'theme' && element.form?.dataset.form === 'settings') { document.documentElement.dataset.theme = element.value; return; }
  const form = element.form;
  if (!form) return;
  if (form.dataset.form === 'chat-phone') {
    chatHistory = [];
    chatOptions = [];
    paintChat();
  }
  if (element.name === 'customerId') {
    const fields = form.querySelector('#new-client');
    fields.hidden = !!element.value;
    fields.style.display = element.value ? 'none' : '';
    for (const input of fields.querySelectorAll('input')) input.required = !element.value;
  }
  if (element.name === 'serviceId') {
    const chosen = service(element.value);
    const addon = service(chosen?.addon);
    form.querySelector('#combo-field').innerHTML = addon?.active ? check('Add ' + addon.name + ' · ' + money(chosen.price + addon.price - (chosen.discount || 0)) +
      ' total · ' + (chosen.duration + addon.duration) + ' min','combo',false) : '';
  }
  if (['date','serviceId','staffId','combo'].includes(element.name) && form.elements.slot) void refreshSlots(form);
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!form.matches('[data-form]')) return;
  event.preventDefault();
  const type = form.dataset.form;
  if (type === 'chat-phone') return;
  const data = new FormData(form);
  const values = Object.fromEntries(data);
  const submit = form.querySelector('[type="submit"]');
  if (submit) submit.disabled = true;
  try {
    if (type === 'chat') {
      await sendChat(values.text);
      form.reset();
      return;
    }
    const error = form.querySelector('.error');
    error.textContent = '';
    const payload = { ...values,type,id:form.dataset.id };
    if (['book','reschedule'].includes(type)) [payload.start,payload.staffId] = (values.slot || '').split('|');
    if (['book','waitlist'].includes(type)) payload.combo = data.has('combo');
    if (type === 'customer') payload.consent = data.has('consent');
    if (type === 'template') payload.replace = data.has('replace');
    if (type === 'service') {
      payload.staff = data.getAll('staff');
      payload.active = data.has('active');
    }
    if (type === 'staff') {
      payload.services = data.getAll('services');
      payload.daysOff = data.getAll('daysOff').map(Number);
    }
    for (const field of ['price','duration','repeat','discount','step','cap','winback','winbackDiscount','birthdayDiscount']) if (data.has(field)) payload[field] = Number(values[field]);
    const result = await save(payload);
    if (dialog.open) dialog.close();
    if (type === 'missed-call') {
      chatHistory = result.duplicate ? [] : [{message:'We missed your call at ' + state.settings.salon + '. Would you like to book an appointment?'}];
      chatOptions = result.duplicate ? [] : [{id:'book',label:'Book appointment'},{id:'callback',label:'Request a callback'}];
      chatDialog();
      dialog.querySelector('[name="phone"]').value = values.phone;
    }
    await load();
    const messages = {book:'Appointment confirmed.',reschedule:'Appointment rescheduled.',customer:'Customer saved.',service:'Service saved.',staff:'Staff member saved.',
      waitlist:'Customer added to the waitlist.',campaign:'Campaign scheduled.',block:'Time blocked.',settings:'Settings saved.',
      template:result.added + ' services added. Review prices in Services.',
      'missed-call':result.duplicate ? 'Duplicate call recorded. No second message.' : 'Missed-call message simulated.'};
    toast(messages[type] || 'Saved.');
  } catch (error) {
    const element = form.querySelector('.error');
    if (element) element.textContent = error.message;
    else toast(error.message);
  } finally { if (submit) submit.disabled = false; }
});

window.addEventListener('hashchange', () => { if (state) { render(); window.scrollTo(0,0); } });
load().catch(error => { app.innerHTML = '<p class="loading" role="alert">' + escape(error.message) + '</p>'; });
