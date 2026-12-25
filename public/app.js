const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 4h2m3 0h2m-7 3h2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m19 0v-2a4 4 0 0 0-3-4m-2-11a4 4 0 0 1 0 8"/><circle cx="9.5" cy="8" r="4"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 19 19M8.1 15.9 19 5M12 12l2 2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  megaphone:'<path d="m4 11 13-5v12L4 14v-3Zm0 3 3 6h3l-2-5M20 9l2-1m-2 7 2 1"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-2-2-3-2.6.7-1.4-.8L14 3h-4l-.9 2.9-1.4.8L5 6 3 9l2 2a7 7 0 0 0 0 2l-2 2 2 3 2.7-.7 1.4.8L10 21h4l.9-2.9 1.4-.8 2.7.7 2-3-2-2a7 7 0 0 0 .1-1Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', left:'<path d="m15 6-6 6 6 6"/>', right:'<path d="m9 6 6 6-6 6"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8m-8 11a2 2 0 0 0 4 0"/>',
  phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
  rupee:'<path d="M6 5h12M6 9h12m-8-4a4 4 0 1 1 0 8H7l9 7"/>',
  sparkle:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  chat:'<path d="M20 11a8 8 0 0 1-8 8H5l1-3a8 8 0 1 1 14-5Z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5m0 3h.01"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  dollar:'<path d="M12 2v20m5-16H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  face:'<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01m7 0h.01M8 15c2.5 2 5.5 2 8 0"/>',
  nail:'<path d="M8 21v-9c0-6 1.5-9 4-9s4 3 4 9v9M8 13c2.5-1.5 5.5-1.5 8 0"/>',
  leaf:'<path d="M5 20c0-10 5-16 15-16 0 10-5 15-13 15m-2 1c2-5 5-8 9-10"/>',
  brush:'<path d="m14 10 6-6M8 21c3 0 5-2 5-5l-3-3c-3 0-4 2-4 4s-1 3-3 3c1 1 3 1 5 1Zm2-8 3-4 4 4-4 3"/>',
  hand:'<path d="M4 15c2-3 5-3 8-1h4c2 0 2 3 0 3h-4m-8 3h11l6-6c-1-2-3-1-4 0l-1 1M12 9c-3-2-3-6 0-6s3 4 0 6Z"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'
};
const icon = key => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (icons[key] || '') + '</svg>';
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const views = { overview:'Overview', bookings:'Appointments', customers:'Clients', services:'Services', waitlist:'Waitlist', campaigns:'Campaigns', automation:'Automation', settings:'Settings' };
const settingsTabs = { business:'Business', hours:'Hours', team:'Team', messages:'Messages', branding:'Branding', backup:'Backup' };
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
let state;
let period = '7';
let staffFilter = '';
let bookingMode = 'list';
let calendarDate = '';
let settingsTab = 'business';
let serviceCategory = '';
let serviceLayout = 'cards';
let clientSearch = '';
const noFilters = () => ({ tab:'today', search:'', date:'', staff:'', status:'' });
let filters = noFilters();
let filtersOpen = false;
let mobileOpen = false;
let toastTimer;
let chatHistory = [];
let chatOptions = [];
const view = () => Object.hasOwn(views, location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);

// Dates and times are plain values in the business's own time zone, so they are formatted in UTC and never shift.
const country = () => state.countries[state.settings.country];
const money = amount => new Intl.NumberFormat(country().locale, { style:'currency', currency:country().currency, minimumFractionDigits:country().decimals, maximumFractionDigits:country().decimals }).format(amount || 0);
const localDate = (value, options = { day:'numeric', month:'short' }) => new Intl.DateTimeFormat(country().locale, { ...options, timeZone:'UTC' }).format(new Date(value + 'T12:00:00Z'));
const fullDate = value => localDate(value,{ day:'numeric', month:'short', year:'numeric' });
const offsetDate = (value, offset) => new Date(Date.parse(value + 'T12:00:00Z') + offset * 86400000).toISOString().slice(0, 10);
const weekday = value => new Date(value + 'T12:00:00Z').getUTCDay();
const localTime = value => value ? (Number(value.slice(0,2)) + 11) % 12 + 1 + value.slice(2) + (value < '12:00' ? ' AM' : ' PM') : '';
const dayName = value => value === state.today ? 'Today' : value === offsetDate(state.today,1) ? 'Tomorrow' : value === offsetDate(state.today,-1) ? 'Yesterday' : localDate(value);
const wall = (time = Date.now()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone:state.settings.timezone, hourCycle:'h23', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit' }).formatToParts(time).map(part => [part.type,part.value]));
  return { date:p.year + '-' + p.month + '-' + p.day, time:p.hour + ':' + p.minute };
};
const minutes = time => Number(time.slice(0,2)) * 60 + Number(time.slice(3));
const minutesUntil = (item, now = wall()) => (Date.parse(item.date + 'T' + item.start + 'Z') - Date.parse(now.date + 'T' + now.time + 'Z')) / 60000;
const isOverdue = (item, now = wall()) => item.status === 'Booked' && item.date + item.end <= now.date + now.time;
const overdueItems = () => { const now = wall(); return state.appointments.filter(item => isOverdue(item,now)).sort((a,b) => (b.date + b.start).localeCompare(a.date + a.start)); };

const person = id => state.customers.find(item => item.id === id);
const service = id => state.services.find(item => item.id === id);
const staff = id => state.staff.find(item => item.id === id);
const serviceName = item => [item.serviceId, item.addonId].filter(Boolean).map(id => service(id)?.name).filter(Boolean).join(' + ') || 'Service';
const percent = (a, b) => b ? Math.round(100 * a / b) + '%' : '—';
const count = (number, word) => number + ' ' + word + (number === 1 ? '' : 's');
const initials = value => String(value || '?').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
const digits = value => String(value ?? '').replace(/\D/g,'');
const phoneText = value => {
  const dial = Object.values(state.countries).map(item => item.dial).sort((a,b) => b.length - a.length).find(code => value?.startsWith(code) && value.length === code.length + 10);
  if (!dial) return '+' + (value || '');
  const rest = value.slice(dial.length);
  return '+' + dial + ' ' + (dial === '1' ? rest.slice(0,3) + ' ' + rest.slice(3,6) + ' ' + rest.slice(6) : rest.slice(0,5) + ' ' + rest.slice(5));
};
const matches = (client, query) => {
  const value = query.trim().toLowerCase();
  const number = digits(query).replace(/^0+/,'');
  return !value || (client?.name || '').toLowerCase().includes(value) || (number.length > 1 && !/[a-z]/i.test(value) && (client?.phone || '').includes(number));
};
const palette = ['','sage','peach','gold'];
const kind = () => state.businessTypes?.[state.settings.business] || { label:'Appointment business', place:'studio', team:'Team' };
const isUS = () => state.settings.country === 'US';
const channelNames = { whatsapp:'WhatsApp', sms:'SMS', email:'Email' };
const connectLabel = () => 'Connect ' + (isUS() ? 'messaging' : 'WhatsApp');
const phoneLabel = () => isUS() ? 'Phone number' : 'WhatsApp number';
const SOURCES = ['Walk-in','WhatsApp','Missed call','Phone','Instagram','Website','Waitlist','Due reminder','Win-back','Campaign'];
const THEMES = [{id:'mocha',name:'Beige, brown & charcoal'},{id:'noir',name:'Noir & champagne gold'},{id:'emerald',name:'Emerald & antique gold'},{id:'plum',name:'Aubergine & rose gold'},{id:'midnight',name:'Midnight navy & champagne'}];
const avatar = (name, index = 0) => '<span class="avatar ' + palette[index % 4] + '" aria-hidden="true">' + escape(initials(name)) + '</span>';
const chip = label => '<span class="chip ' + (['Booked','Done','Opted in','Active','Processed','Sent','Confirmed'].includes(label) ? 'green' :
  ['Cancelled','No-show','Inactive','Opted out','Suppressed','Expired','Failed','Skipped','Not sent','Needs update'].includes(label) ? 'peach' : ['Waiting','Offered','Scheduled','Queued'].includes(label) ? 'gold' : '') + '">' + escape(label) + '</span>';
const button = (label, action, glyph = '', cls = '', id = '') => '<button type="button" class="button ' + cls + '" data-action="' + action + '" data-id="' + escape(id) + '">' + (glyph ? icon(glyph) : '') + escape(label) + '</button>';
const iconButton = (label, action, glyph, id = '', cls = '') => '<button type="button" class="icon-button ' + cls + '" data-action="' + action + '" data-id="' + escape(id) + '" aria-label="' + escape(label) + '" title="' + escape(label) + '">' + icon(glyph) + '</button>';
const empty = value => '<p class="empty">' + escape(value) + '</p>';
const emptyAction = (glyph, title, description, action) => '<div class="empty-action"><span class="kpi-icon">' + icon(glyph) + '</span><h3>' + escape(title) + '</h3><p>' + escape(description) + '</p>' + action + '</div>';
const selected = (a,b) => a === b ? ' selected' : '';
const options = (items, value = '') => items.map(item => '<option value="' + escape(item.id) + '"' + selected(item.id,value) + '>' + escape(item.name) + '</option>').join('');
const input = (label,name,value = '',type = 'text', attrs = '') => '<label class="field">' + escape(label) + '<input name="' + name + '" type="' + type + '" value="' + escape(value) + '" ' + attrs + '></label>';
const select = (label,name,items,value = '') => '<label class="field">' + escape(label) + '<select name="' + name + '">' + options(items,value) + '</select></label>';
const check = (label,name,yes,value = 'on') => '<label class="check"><input type="checkbox" name="' + name + '" value="' + escape(value) + '"' + (yes ? ' checked' : '') + '>' + escape(label) + '</label>';
const priceStep = () => 'min="0" step="' + (country().decimals ? '0.01' : '1') + '" required';
// Browsers show dates in their own order (12/25 or 25/12), so the written-out date is laid over the native picker.
const dateBox = (name, value, attrs = '') => '<span class="date-box"><input name="' + name + '" type="date" value="' + escape(value) + '" ' + attrs + '><span class="date-text" aria-hidden="true">' +
  escape(value ? fullDate(value) : 'Choose a date') + '</span>' + icon('calendar') + '</span>';
const dateInput = (label, name, value, attrs = '') => '<label class="field">' + escape(label) + dateBox(name,value,attrs) + '</label>';
const fieldset = fields => '<div class="fields">' + fields + '</div>';
const footer = label => '<p class="error" role="alert"></p><div class="form-footer">' + button('Close','close') + '<button class="button primary" type="submit">' + escape(label) + '</button></div>';
const table = (headers, rows, fallback, cls = '') => rows.length ? '<div class="table-wrap ' + cls + '"><table><thead><tr>' + headers.map(label => '<th scope="col">' + escape(label) + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(cells => '<tr>' + cells.map((cell,i) => '<td data-label="' + escape(headers[i]) + '">' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : fallback.startsWith('<') ? fallback : empty(fallback);
const tabs = (label, action, items, current) => '<div class="tabs" role="group" aria-label="' + escape(label) + '">' + items.map(([id,name,number]) => '<button type="button" class="tab" data-action="' + action + '" data-id="' + escape(id) +
  '" aria-pressed="' + (id === current) + '">' + escape(name) + (number === undefined ? '' : '<span>' + number + '</span>') + '</button>').join('') + '</div>';
const searchBox = (id, label, value) => '<label class="search">' + icon('search') + '<input id="' + id + '" type="search" placeholder="' + escape(label) + '" aria-label="' + escape(label) + '" value="' + escape(value) + '" autocomplete="off"></label>';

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
function bottomNav() {
  const current = mobileOpen ? 'more' : view() === 'customers' ? 'customers' : view() !== 'bookings' ? '' : bookingMode !== 'list' ? 'calendar' : filters.tab === 'today' ? 'today' : '';
  return '<nav class="bottom-nav" aria-label="Quick navigation">' + [['today','Today','clock'],['calendar','Calendar','calendar'],['customers','Clients','users'],['more','More','menu']].map(([id,label,glyph]) =>
    '<button type="button" data-action="quick" data-id="' + id + '"' + (id === current ? ' aria-current="page"' : '') + '>' + icon(glyph) + label + '</button>').join('') + '</nav>';
}
function connectionBadge() {
  if (state.settings.demo) return '<span class="demo-state"><i></i>Demo workspace</span>';
  return '<button type="button" class="demo-state ' + (state.connected ? 'on' : 'off') + '" data-action="settings-tab" data-id="messages"><i></i><span>' + (isUS() ? 'Messages&nbsp;' : 'WhatsApp&nbsp;') + '</span>' + (state.connected ? 'connected' : 'not connected') + '</button>';
}
function layout(content) {
  const name = escape(state.settings.salon);
  return '<div class="layout"><aside class="sidebar ' + (mobileOpen ? 'open' : '') + '" aria-label="Sidebar"><div class="brand">' + (state.settings.logo ? '<img class="brand-logo" src="' + escape(state.settings.logo) + '" alt="">' :
    '<span class="monogram" aria-hidden="true">' + escape(initials(state.settings.salon)) + '</span>') + '<div><b>' + name + '</b><small>' + escape(state.settings.tagline || kind().label) + '</small></div></div><nav aria-label="Workspace"><div class="side-label">Workspace</div>' + nav('overview','grid') + nav('bookings','calendar') +
    nav('customers','users') + nav('services','sparkle') + nav('waitlist','clock') + '</nav><nav aria-label="Growth"><div class="side-label">Growth</div>' + nav('campaigns','megaphone') +
    nav('automation','bolt') + nav('settings','settings') + '</nav><div class="sidebar-bottom"><div class="workspace">' + avatar('Owner') +
    '<div><b>Owner</b><small>' + name + '</small></div>' + (state.auth ? '<button type="button" class="icon-button ghost" data-action="logout" aria-label="Sign out" title="Sign out">' + icon('logout') + '</button>' : '') +
    '</div><p class="powered">Powered by Mirava</p></div></aside>' + (mobileOpen ? '<button type="button" class="scrim" data-action="menu" aria-label="Close menu"></button>' : '') + '<main class="main"><header class="topbar"><div class="crumb">' +
    '<button class="icon-button mobile-toggle" data-action="menu" aria-label="Toggle navigation" aria-expanded="' + mobileOpen + '">' + icon('menu') + '</button><span>Workspace</span>' + icon('right') +
    '<b>' + views[view()] + '</b></div><div class="top-actions">' + connectionBadge() + iconButton('Recent activity','activity','bell') + '</div></header><div class="content">' + content + '</div></main>' + bottomNav() + '</div>';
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
function notice(tone, title, description, action = '', cls = '') {
  return '<section class="notice ' + tone + ' ' + cls + '">' + icon('alert') + '<div><strong>' + escape(title) + '</strong>' + (description ? '<p>' + escape(description) + '</p>' : '') + '</div>' + action + '</section>';
}
function messageNotice() {
  if (state.settings.demo) return '';
  const missed = state.messages.filter(item => item.status === 'Not sent').length;
  const waiting = state.messages.filter(item => item.status === 'Queued').length;
  if (!state.connected) return notice('red','Messages are not being sent',(isUS() ? 'Messaging' : 'WhatsApp') + ' is not connected, so clients get no confirmations or reminders.' +
    (missed || waiting ? ' ' + [missed && missed + ' not sent', waiting && waiting + ' waiting'].filter(Boolean).join(', ') + '.' : ''),button(connectLabel(),'settings-tab','','primary','messages'));
  const failed = state.messages.filter(item => item.status === 'Failed' && Date.now() - item.at < 3 * 86400000).length;
  return failed ? notice('red',count(failed,'message') + ' failed in the last 3 days','Check the messaging connection.',button('View activity','navigate','','','automation')) : '';
}
function overdueNotice() {
  const number = overdueItems().length;
  return number ? notice('gold',count(number,'past appointment') + (number === 1 ? ' needs' : ' need') + ' an update','Mark each one Done or No-show so revenue and client history stay correct.',button('Update now','overdue','check','primary'),'slim') : '';
}
function rowBars(data) {
  if (!data.length) return empty('No activity in this date range.');
  const max = Math.max(1,...data.map(item => item[1]));
  const colors = [1,2,3,4,5,6,7].map(n => 'var(--c' + n + ')');
  return '<div class="source-list">' + data.map(([name,count],i) => '<div class="source-row"><span>' + escape(name) + '</span><div class="track"><i style="width:' + 100 * count / max + '%;--bar-color:' +
    colors[i % colors.length] + '"></i></div><b>' + count + '</b></div>').join('') + '</div>';
}
function untilText(item) {
  const left = minutesUntil(item);
  if (left <= 0) return 'In progress now';
  if (left < 60) return 'In ' + left + ' min';
  if (left < 1440) return 'In ' + Math.floor(left / 60) + ' hr' + (left % 60 ? ' ' + left % 60 + ' min' : '');
  return item.date === offsetDate(state.today,1) ? 'Tomorrow' : 'In ' + count(Math.round((Date.parse(item.date) - Date.parse(state.today)) / 86400000),'day');
}
function nextAppointment() {
  const now = wall();
  return state.appointments.filter(item => item.status === 'Booked' && item.date + item.end > now.date + now.time).sort((a,b) => (a.date + a.start).localeCompare(b.date + b.start))[0];
}
function hero(todayCount) {
  const next = nextAppointment();
  const summary = todayCount ? count(todayCount,'appointment') + ' today' : 'No appointments today';
  const body = next ? '<p class="hero-label">Next appointment · <span id="next-in">' + escape(untilText(next)) + '</span></p><h2>' + escape(person(next.customerId)?.name || 'Client') + '</h2><p>' +
      escape(serviceName(next) + ' · ' + dayName(next.date) + ', ' + localTime(next.start) + ' · ' + (staff(next.staffId)?.name || '')) + '<br>' + escape(summary) + '</p><div class="actions">' +
      button('View details','appointment','','hero-button',next.id) + button('Full schedule','quick','calendar','hero-ghost','calendar') + '</div>' :
    '<h2>No upcoming appointments</h2><p>' + escape(summary) + '. New bookings will appear here.</p>' + button('New appointment','new-booking','plus','hero-button');
  return '<section class="hero"><div class="hero-content">' + body + '</div><div class="hero-art" aria-hidden="true"><div class="halo"></div>' +
    [0,30,60,90,120,150].map(turn => '<i class="petal" style="--turn:' + turn + 'deg"></i>').join('') + '<span class="spark">✦</span><span class="spark">✧</span><span class="spark">✧</span></div></section>';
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
    '<div class="actions">' + button('Choose business type','settings-tab','settings','primary','business') + '</div></section>';
  const retention = k.visited || k.waitlist || k.calls ? '<ul class="list"><li>Repeat clients' + (k.visited ? '<strong>' + percent(k.repeat,k.visited) + '</strong>' : '<small>After visits are marked Done</small>') +
    '</li><li>Waitlist fills<strong>' + k.waitlist + '</strong></li><li>Missed-call conversion' + (k.calls ? '<strong>' + percent(k.fromCalls,k.calls) + '</strong>' : '<small>No missed calls</small>') +
    '</li><li>Average rating' + (k.reviews ? '<strong>' + escape(k.average) + '</strong>' : '<small>No ratings yet</small>') + '</li></ul>' : empty('No data yet. This fills in when you mark appointments Done.');
  return heading('Overview','Manage your appointments, clients and automations.',button('New appointment','new-booking','plus','primary'),localDate(state.today,{weekday:'long',day:'numeric',month:'long',year:'numeric'})) + setup +
    messageNotice() + overdueNotice() + hero(today.length) + '<section><div class="summary"><h2>Performance</h2><div class="filters">' + range + '</div></div><div class="kpis">' +
    tile('Appointments',k.appointments,count(k.noShow,'no-show'),'calendar') + tile('Revenue',money(k.revenue),'Appointments marked Done',isUS() ? 'dollar' : 'rupee','sage') +
    tile('Missed calls',k.calls,k.fromCalls + ' turned into bookings','phone','peach') + tile('Add-on rate',k.appointments ? percent(k.combo,k.appointments) : '0%',count(k.combo,'combo') + ' booked','sparkle','gold') +
    '</div><div class="grid"><article class="card pad">' + header('Booking activity','Appointments over the last 7 days') + chart + '</article><article class="card pad">' +
    header('Booking sources','Where your appointments came from') + rowBars(Object.entries(k.sources).sort((a,b) => b[1] - a[1])) +
    '</article></div></section><section class="card"><div class="wide-head">' + header('Today’s appointments','',button('All appointments','navigate','arrow','clean','bookings')) +
    '</div>' + appointmentTable(today.slice(0,6),'Nothing booked for today.') + '</section><div class="grid section-space"><section class="card pad">' + header('Top services','In the selected period') +
    rowBars(Object.entries(k.services).map(([key,count]) => [service(key)?.name || key,count]).sort((a,b) => b[1] - a[1]).slice(0,5)) +
    '</section><section class="card pad">' + header('Client retention','In the selected period') + retention + '</section></div>';
}
function appointmentTable(items, fallback = 'No appointments to show.') {
  const now = wall();
  return table(['Client','Service','Date & time','Staff','Status','Amount','Actions'],items.map((item,i) => {
    const p = person(item.customerId);
    const late = isOverdue(item,now);
    return ['<div class="person">' + avatar(p?.name,i) + '<strong>' + escape(p?.name || phoneText(p?.phone)) + '</strong></div>',escape(serviceName(item)),
      '<span class="when-date">' + escape(localDate(item.date)) + '<i> · </i></span>' + escape(localTime(item.start)),escape(staff(item.staffId)?.name || '—'),chip(late ? 'Needs update' : item.status),escape(money(item.amount)),
      '<div class="row-actions">' + (late ? button('Done','mark-done','check','small',item.id) : '') + iconButton('Manage ' + (p?.name || 'appointment'),'appointment','more',item.id) + '</div>'];
  }),fallback,'compact');
}
function filteredBookings() {
  return state.appointments.filter(item => matches(person(item.customerId),filters.search) && (!filters.date || item.date === filters.date) && (!filters.staff || item.staffId === filters.staff) &&
    (!filters.status || (filters.status === 'overdue' ? isOverdue(item) : item.status === filters.status)));
}
const bookingTab = item => item.date === state.today ? 'today' : item.date > state.today ? 'upcoming' : 'past';
function bookingResults() {
  if (bookingMode !== 'list') return calendar();
  const items = filteredBookings();
  const number = tab => items.filter(item => bookingTab(item) === tab).length;
  const shown = items.filter(item => bookingTab(item) === filters.tab).sort((a,b) => (filters.tab === 'past' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)) || a.start.localeCompare(b.start));
  const active = filters.search || filters.date || filters.staff || filters.status;
  return '<div class="list-head">' + tabs('Show appointments','booking-tab',[['today','Today',number('today')],['upcoming','Upcoming',number('upcoming')],['past','Past',number('past')]],filters.tab) +
    (active ? button('Clear filters','clear-filters','','clean') : '') + '</div>' + appointmentTable(shown,active ? 'Nothing here matches your filters. Check the other tabs.' :
      ({today:'Nothing booked for today.',upcoming:'No upcoming appointments.',past:'No past appointments.'})[filters.tab]);
}
function bookings() {
  return heading('Appointments','Book, reschedule and track client visits.',button('New appointment','new-booking','plus','primary')) + overdueNotice() +
    '<section class="card schedule ' + bookingMode + '"><div class="toolbar ' + (filtersOpen ? 'open' : '') + '">' + searchBox('booking-search','Search name or phone',filters.search) + iconButton('Filters','toggle-filters','filter','','filter-toggle') + '<div class="filters">' +
    (bookingMode === 'list' ? '<label class="date-filter ' + (filters.date ? '' : 'unset') + '" aria-label="Date">' + dateBox('booking-date',filters.date).replace('Choose a date','Any date') + '</label>' : '') +
    '<select id="booking-staff" class="select" aria-label="Staff">' + options([{id:'',name:'All staff'},...state.staff],filters.staff) + '</select><select id="booking-status" class="select" aria-label="Status">' +
    options([{id:'',name:'Any status'},{id:'overdue',name:'Needs update'},...['Booked','Done','Cancelled','No-show'].map(name => ({id:name,name}))],filters.status) + '</select></div>' +
    tabs('View','booking-mode',[['list','List'],['day','Day'],['week','Week']],bookingMode) + '</div><div id="results">' + bookingResults() + '</div></section>';
}
function calendar() {
  calendarDate ||= state.today;
  const week = bookingMode === 'week';
  const first = week ? offsetDate(calendarDate,isUS() ? -weekday(calendarDate) : -((weekday(calendarDate) + 6) % 7)) : calendarDate;
  const title = week ? localDate(first) + ' – ' + fullDate(offsetDate(first,6)) : localDate(calendarDate,{ weekday:'long', day:'numeric', month:'short', year:'numeric' });
  const items = state.appointments.filter(item => matches(person(item.customerId),filters.search) && (!filters.staff || item.staffId === filters.staff) &&
    (filters.status ? filters.status === 'overdue' ? isOverdue(item) : item.status === filters.status : item.status !== 'Cancelled'));
  return '<div class="list-head"><div class="actions">' + iconButton('Previous ' + bookingMode,'calendar-move','left','-1') + iconButton('Next ' + bookingMode,'calendar-move','right','1') + button('Today','calendar-move','','','0') +
    '</div><h2>' + escape(title) + '</h2></div>' + (week ? weekGrid(first,items) : dayGrid(items.filter(item => item.date === calendarDate)));
}
function dayGrid(items) {
  const members = state.staff.map((member,index) => ({ ...member, index })).filter(member => !filters.staff || member.id === filters.staff);
  const hours = state.settings.hours[weekday(calendarDate)];
  const blocks = state.blocks.filter(item => item.date === calendarDate);
  const all = [...items,...blocks];
  const start = Math.floor(Math.min(minutes(hours.open),...all.map(item => minutes(item.start))) / 60);
  const end = Math.ceil(Math.max(minutes(hours.close),...all.map(item => minutes(item.end))) / 60);
  const place = item => 'top:' + (minutes(item.start) - start * 60) * 1.5 + 'px;height:' + Math.max(22,(minutes(item.end) - minutes(item.start)) * 1.5 - 2) + 'px';
  const now = wall();
  const line = now.date === calendarDate && minutes(now.time) >= start * 60 && minutes(now.time) <= end * 60 ? '<i class="now-line" style="top:' + (minutes(now.time) - start * 60) * 1.5 + 'px"></i>' : '';
  return (hours.off ? '<p class="day-off">Weekly off. No new bookings can be made for this day.</p>' : '') + '<div class="calendar-wrap"><div class="day-grid" style="--staff:' + members.length + ';--height:' + (end - start) * 90 + 'px"><span class="corner"></span>' +
    members.map(member => '<strong>' + escape(member.name) + (member.daysOff.includes(weekday(calendarDate)) ? '<small>Day off</small>' : '') + '</strong>').join('') +
    '<div class="hours">' + Array.from({length:end - start},(_,i) => '<span>' + escape(localTime(String(start + i).padStart(2,'0') + ':00').replace(':00','')) + '</span>').join('') + '</div>' +
    members.map(member => '<div class="lane">' + line + blocks.filter(item => item.staffId === member.id).map(item => '<div class="event blocked" style="' + place(item) + '">' + escape(item.reason || 'Busy') + '</div>').join('') +
      items.filter(item => item.staffId === member.id).map(item => '<button type="button" class="event tone' + member.index % 4 + ' ' + (item.status === 'Booked' ? '' : 'closed') + '" data-action="appointment" data-id="' + escape(item.id) + '" style="' + place(item) + '" title="' +
        escape(localTime(item.start) + ' – ' + localTime(item.end) + ' · ' + item.status) + '"><b>' + escape(person(item.customerId)?.name || 'Client') + '</b> <span>' + escape(localTime(item.start) + ' · ' + serviceName(item)) + '</span></button>').join('') + '</div>').join('') + '</div></div>';
}
function weekGrid(first, items) {
  return '<div class="calendar-wrap"><div class="week-grid">' + Array.from({length:7},(_,i) => {
    const date = offsetDate(first,i);
    const list = items.filter(item => item.date === date).sort((a,b) => a.start.localeCompare(b.start));
    return '<div class="week-day ' + (date === state.today ? 'today' : '') + '"><button type="button" class="week-head" data-action="open-day" data-id="' + date + '"><small>' + escape(localDate(date,{weekday:'short'})) + '</small><b>' + Number(date.slice(8)) + '</b></button>' +
      (list.map(item => '<button type="button" class="event tone' + Math.max(0,state.staff.findIndex(member => member.id === item.staffId)) % 4 + ' ' + (item.status === 'Booked' ? '' : 'closed') + '" data-action="appointment" data-id="' + escape(item.id) + '"><small>' +
        escape(localTime(item.start)) + '</small><b>' + escape(person(item.customerId)?.name || 'Client') + '</b><span>' + escape(serviceName(item)) + '</span><small>' + escape(staff(item.staffId)?.name || '') + '</small></button>').join('') ||
        '<p class="muted">' + (state.settings.hours[weekday(date)].off ? 'Weekly off' : 'Free') + '</p>') + '</div>';
  }).join('') + '</div></div>';
}
const consentLabel = item => item.consent ? 'Opted in' : item.consentAt ? 'Opted out' : 'Not asked';
function clientResults() {
  const found = state.customers.map((item,i) => ({ item,i })).filter(({ item }) => matches(item,clientSearch));
  return table(['Client','Phone','Completed visits','Total spent','Offers','Actions'],found.map(({ item,i }) => {
    const visits = state.appointments.filter(a => a.customerId === item.id && a.status === 'Done');
    return ['<button type="button" class="person link" data-action="client-profile" data-id="' + escape(item.id) + '">' + avatar(item.name,i) + '<span><strong>' + escape(item.name || 'New caller') + '</strong>' + (item.tags ? '<small>' + escape(item.tags) + '</small>' : '') + '</span></button>',
      escape(phoneText(item.phone)),String(visits.length),escape(money(visits.reduce((sum,a) => sum + a.amount,0))),chip(consentLabel(item)),button('Edit','customer','','',item.id)];
  }),clientSearch ? 'No client matches this name or number.' : emptyAction('users','Build your client list','Clients are added when you book them, or you can add them here.',button('Add client','customer','plus','primary')),'clients');
}
function customers() {
  return heading('Clients','Manage client profiles, visit history and offer preferences.',button('Add client','customer','plus','primary')) +
    '<section class="card"><div class="toolbar">' + searchBox('client-search','Search name or phone',clientSearch) + '<p class="muted">' + count(state.customers.length,'client') + '</p></div><div id="results">' + clientResults() + '</div></section>';
}
// The first match wins, so more specific words come before general ones such as "hair".
const serviceIcons = [[/nail|manicure|pedicure|hands|feet/i,'nail'],[/wax|thread|laser/i,'leaf'],[/massage|spa ritual|wellness|body|sauna|reflex/i,'hand'],[/makeup|bridal|mehendi/i,'brush'],[/skin|facial|peel|treatment|consult/i,'face'],
  [/hair|beard|shave|cut|stitch|tailor|alter|fitting/i,'scissors']];
const serviceIcon = item => (serviceIcons.find(([pattern]) => pattern.test(item.category)) || serviceIcons.find(([pattern]) => pattern.test(item.name)))?.[1] || 'sparkle';
function services() {
  const categories = [...new Set(state.services.map(item => item.category))];
  if (!categories.includes(serviceCategory)) serviceCategory = '';
  const items = state.services.filter(item => !serviceCategory || item.category === serviceCategory);
  const price = item => item.price ? money(item.price) : 'Complimentary';
  const extras = item => [item.repeat ? 'Reminder: ' + count(item.repeat,'day') : '', service(item.addon) ? 'Add-on: ' + service(item.addon).name : ''].filter(Boolean);
  const content = !items.length ? '<section class="card">' + emptyAction('sparkle','Add what you offer','Load a ready-made menu for your type of business, or add services one by one.',button('Load a starter menu','settings-tab','plus','primary','business')) + '</section>' :
    serviceLayout === 'list' ? '<section class="card">' + table(['Service','Category','Duration','Price','Reminder and add-on','Status','Actions'],items.map(item => ['<div class="person"><span class="kpi-icon">' + icon(serviceIcon(item)) + '</span><strong>' + escape(item.name) + '</strong></div>',
      escape(item.category),item.duration + ' min',escape(price(item)),escape(extras(item).join(' · ') || '—'),chip(item.active ? 'Active' : 'Inactive'),button('Edit','service','','',item.id)]),'') + '</section>' :
    '<section class="services-grid">' + items.map(item => '<article class="card pad service-card"><span class="kpi-icon ' + palette[categories.indexOf(item.category) % 4] + '">' + icon(serviceIcon(item)) +
      '</span><h2>' + escape(item.name) + '</h2><p class="muted">' + escape(item.category) + ' · ' + item.duration + ' min</p><p class="amount">' + escape(price(item)) + '</p><p class="extras">' + extras(item).map(text => '<span class="chip">' + escape(text) + '</span>').join('') +
      '</p><div class="card-footer">' + chip(item.active ? 'Active' : 'Inactive') + button('Edit','service','','clean',item.id) + '</div></article>').join('') + '</section>';
  return heading('Services','Set prices, appointment lengths, repeat reminders and add-ons.',button('Add service','service','plus','primary')) +
    (state.services.length ? '<div class="page-tools">' + tabs('Category','service-category',[['','All',state.services.length],...categories.map(name => [name,name,state.services.filter(item => item.category === name).length])],serviceCategory) +
    tabs('Layout','service-layout',[['cards','Cards'],['list','List']],serviceLayout) + '</div>' : '') + content;
}
function waitlist() {
  return heading('Waitlist','Fill cancelled appointments with matching clients.',state.waitlist.length ? button('Add to waitlist','waitlist-entry','plus','primary') : '') +
    '<section class="card"><div class="wide-head">' + header('Slot requests','Offers go to up to three matching clients at a time.') + '</div>' +
    table(['Client','Service','Requested date','Time window','Status','Offer'],state.waitlist.map(item => [
      escape(person(item.customerId)?.name || phoneText(person(item.customerId)?.phone)),escape(serviceName(item)),escape(fullDate(item.date)),
      escape(localTime(item.from) + ' – ' + localTime(item.to)),chip(item.status),item.status === 'Offered' ?
        '<div class="actions">' + button('Accept','wait-accept','','',item.id) + button('Decline','wait-decline','','',item.id) + '</div>' : '—'
    ]),emptyAction('clock','Turn cancellations into bookings','When someone cancels, waiting clients are offered the slot automatically.',button('Add to waitlist','waitlist-entry','plus','primary big'))) + '</section>';
}
const campaignTemplates = () => isUS() ? [
  { id:'mothers', name:'Mother’s Day', hint:'Second Sunday in May', code:'MOM15', discount:15, message:'Treat Mom this Mother’s Day at {salon}. Enjoy {discount} off any service.' },
  { id:'friday', name:'Black Friday', hint:'Day after Thanksgiving', code:'BLACK20', discount:20, message:'Black Friday at {salon}: {discount} off your next appointment.' }
] : [
  { id:'diwali', name:'Diwali', hint:'Festive glow offers', code:'DIWALI200', discount:200, message:'Happy Diwali from {salon}! Get festive-ready with {discount} off your next visit.' },
  { id:'karwa', name:'Karwa Chauth', hint:'Mehendi, facial and makeup', code:'KARWA150', discount:150, message:'Get ready for Karwa Chauth at {salon}. Enjoy {discount} off mehendi, facial or makeup.' },
  { id:'bridal', name:'Bridal season', hint:'For clients tagged “bridal”', code:'BRIDAL500', discount:500, segment:'bridal', message:'Wedding season is here! {salon} has {discount} off bridal and pre-bridal services.' }
];
const audience = segment => {
  const tag = String(segment || 'all').trim().toLowerCase();
  const people = state.customers.filter(item => tag === 'all' || item.tags.toLowerCase().split(',').some(value => value.trim() === tag));
  return { total:people.length, reach:people.filter(item => state.reachable.includes(item.id)).length };
};
const consentHelp = () => 'Ask at the next visit, then open the client, choose Edit and record their answer under Offers.' + (isUS() ? ' US rules need written consent: a signed form, an online form or a message reply.' : ' Clients can also send START OFFERS on WhatsApp.');
function audienceText(segment) {
  const { total,reach } = audience(segment);
  return { reach, title:'This offer will go to ' + count(reach,'client'), detail:reach ? 'Only clients who agreed to offers get it' + (reach < total ? '; ' + (total - reach) + ' in this group did not or were not asked.' : '.') : 'No client in this group has agreed to offers. ' + consentHelp() };
}
function campaigns() {
  const reach = audienceText('all');
  return heading('Campaigns','Schedule seasonal offers for clients who agreed to receive them.',button('New campaign','campaign','plus','primary')) +
    (reach.reach ? '' : notice('red','An offer sent now would go to 0 clients',reach.detail,button('Open clients','navigate','','','customers'))) +
    '<section class="card pad templates">' + header('Start from a template','Pick one, then set the date and edit the message.') + '<div class="template-grid">' + campaignTemplates().map(item => '<button type="button" class="template" data-action="campaign" data-id="' + item.id + '"><strong>' + escape(item.name) +
      '</strong><small>' + escape(item.hint) + '</small><span class="chip gold">' + escape(money(item.discount) + ' off') + '</span></button>').join('') + '</div></section>' +
    '<section class="card section-space"><div class="wide-head">' + header('Campaign calendar',reach.reach + ' of ' + count(state.customers.length,'client') + ' agreed to offers. Birthday and win-back offers follow your message settings.') + '</div>' +
    table(['Campaign','Send date','Segment','Offer code','Recipients','Bookings','Status','Actions'],state.campaigns.map(item => [
      escape(item.name),escape(fullDate(item.date)),escape(item.segment === 'all' ? 'All opted-in clients' : item.segment),escape(item.code || '—'),escape(item.recipients ?? audience(item.segment).reach + ' expected'),
      String(item.code ? state.appointments.filter(a => a.code === item.code && a.source === 'Campaign' && a.status !== 'Cancelled').length : 0),
      chip(item.status),item.status === 'Scheduled' ? button('Cancel','campaign-cancel','','',item.id) : '—'
    ]),emptyAction('megaphone','Bring clients back in quiet weeks','Schedule one offer and it reaches every client who agreed to hear from you.',button('New campaign','campaign','plus','primary big'))) + '</section>';
}
const workflowList = [
  ['booking','phone','Booking & add-ons','Reply to missed calls, offer a service combo and confirm appointments.'],
  ['reminders','clock','Reminders & waitlist','Send appointment reminders and offer cancelled slots to matching clients.'],
  ['winback','sparkle','Service due & win-back','Follow up after repeat-service intervals and send offers to opted-in clients.'],
  ['campaigns','megaphone','Campaigns & reviews','Send scheduled offers, birthday messages and post-visit feedback requests.']
];
const kindNames = { appt_reminder:'Appointment reminder', booking_confirmed:'Booking confirmation', booking_rescheduled:'Booking moved', booking_cancelled:'Booking cancelled', owner_booking:'Booking alert to you', owner_callback:'Callback request', owner_feedback:'Client feedback',
  owner_waitlist:'Waitlist alert to you', waitlist_offer:'Waitlist offer', waitlist_joined:'Joined the waitlist', waitlist_filled:'Waitlist slot taken', service_due:'Service due reminder', winback:'Win-back offer', birthday_offer:'Birthday offer', festival_offer:'Campaign',
  review_request:'Review request', review_received:'Review received', missed_call:'Missed call reply', weekly_report:'Weekly report', opt_out:'Stopped offers', calendar_upsert:'Calendar update', calendar_delete:'Calendar update' };
function activityText(message) {
  const about = ['appt_reminder','booking_confirmed','booking_rescheduled','owner_booking'].includes(message.kind);
  const item = state.appointments.find(row => row.id === (message.appointmentId || message.key?.split(':')[1]));
  const day = value => ['Today','Tomorrow','Yesterday'].includes(dayName(value)) ? dayName(value).toLowerCase() : fullDate(value);
  if (about && item) {
    // A reminder's key holds the time it was written for, which can differ from a booking that has since moved.
    const [,,date,hour,minute] = message.kind === 'appt_reminder' ? message.key.split(':') : [];
    return [person(item.customerId)?.name || 'Client',serviceName(item),day(date || item.date) + ' ' + localTime(hour ? hour + ':' + minute : item.start)].join(', ');
  }
  // Older messages were stored with raw dates and 24-hour times.
  return (message.text || kindNames[message.kind] || message.kind.replaceAll('_',' ')).replace(/\b\d{4}-\d\d-\d\d\b/g,fullDate).replace(/\bat ((?:[01]\d|2[0-3]):[0-5]\d)(?! ?[AP]M)/g,(_,time) => 'at ' + localTime(time));
}
function activity(limit = 10) {
  const messages = state.messages.filter(message => !['inbound','chat_reply'].includes(message.kind)).slice().reverse().slice(0,limit);
  return messages.length ? '<ul class="list">' + messages.map(item => { const at = wall(item.at); return '<li><div><p>' + escape(activityText(item)) + '</p><small>' + escape((kindNames[item.kind] || item.kind.replaceAll('_',' ')) +
    (channelNames[item.channel] ? ' by ' + channelNames[item.channel] : '') + ' · ' + dayName(at.date) + ', ' + localTime(at.time)) + '</small></div>' + chip(item.status) + '</li>'; }).join('') + '</ul>' : empty('No workflow activity yet.');
}
function automation() {
  const tools = state.settings.demo ? button('Simulate missed call','missed-call','phone') + button('Try booking chat','chat','chat','primary') : '';
  return heading('Automation','Choose what is sent for you and see what went out.',tools) + messageNotice() + '<div class="grid"><section class="card pad">' +
    header('Workflows',state.settings.demo ? 'Available in demo mode' : 'Checked every minute') + workflowList.map(([key,glyph,title,description],i) => {
      const on = state.settings.workflows[key] !== false;
      return '<div class="workflow"><span class="kpi-icon ' + palette[i] + '">' + icon(glyph) + '</span><div><h3>' + escape(title) + '</h3><p>' + escape(description) + '</p>' + button('Preview message','preview','','clean',key) +
        '</div><button type="button" class="switch" role="switch" aria-checked="' + on + '" aria-label="' + escape(title) + '" data-action="workflow" data-id="' + key + '"><i></i><span>' + (on ? 'On' : 'Off') + '</span></button></div>';
    }).join('') +
    '</section><section class="card pad">' + header('Delivery',state.settings.demo ? 'Messages are simulated in this workspace.' : state.connected ? 'Messages are being delivered.' : connectLabel() + ' to start sending messages.') +
    '<div class="actions">' + (state.settings.demo || state.connected ? '' : button(connectLabel(),'settings-tab','','primary','messages')) + button('Run checks now','run','bolt') + '</div></section></div><section class="card pad">' + header('Recent activity','Booking, reminder and campaign messages') + activity() + '</section>';
}
const settingsForm = (fields, label = 'Save') => '<form class="form" data-form="settings">' + fields + '<p class="error" role="alert"></p><div><button class="button primary" type="submit">' + escape(label) + '</button></div></form>';
const zones = key => Object.entries(state.countries[key].timezones).map(([id,name]) => ({ id,name }));
const settingsPages = {
  business() {
    const s = state.settings;
    const types = Object.entries(state.businessTypes || {}).map(([id,item]) => ({ id,name:item.label }));
    return '<div class="grid"><section class="card pad">' + header('Business profile','Clients see this name in their messages.') + settingsForm(fieldset(input('Business name','salon',s.salon,'text','required maxlength="120"') + select('Business type','business',types,s.business) +
      input('Tagline (optional)','tagline',s.tagline,'text','maxlength="80" placeholder="' + escape(kind().label) + '"') + input('Owner ' + (isUS() ? 'phone number' : 'WhatsApp number'),'owner',s.owner,'tel') +
      select('Country','country',Object.entries(state.countries).map(([id,item]) => ({ id,name:item.name })),s.country) + select('Time zone','timezone',zones(s.country),s.timezone) +
      '<p class="full muted" id="country-note">' + escape(countryNote(s.country)) + '</p>' + input('Google review link','review',s.review,'url') + input('Directions link','maps',s.maps,'url'))) +
      '</section><div class="stack"><section class="card pad">' + header('Starter service menu','Add a ready-made menu for any business type. Existing services are kept.') +
      '<form class="form" data-form="template">' + select('Business type','business',types,s.business) + check('Hide my current services (past bookings are kept)','replace',false) +
      '<p class="error" role="alert"></p><div><button class="button" type="submit">' + icon('plus') + 'Load services</button></div></form></section></div></div>';
  },
  hours() {
    const s = state.settings;
    const order = isUS() ? [0,1,2,3,4,5,6] : [1,2,3,4,5,6,0];
    return '<section class="card pad">' + header('Opening hours','Set each day separately. Clients cannot book on a weekly off.') + settingsForm('<div class="hours-list">' + order.map(i => {
      const item = s.hours[i];
      return '<div class="hours-row ' + (item.off ? 'off' : '') + '"><strong>' + DAYS[i] + '</strong><label class="check"><input type="checkbox" name="open-day" value="' + i + '"' + (item.off ? '' : ' checked') + '><span>' + (item.off ? 'Weekly off' : 'Open') + '</span></label><div class="hours-times"><input type="time" name="open-' + i + '" value="' + item.open +
        '" aria-label="' + DAYS[i] + ' opening time" required><span>to</span><input type="time" name="close-' + i + '" value="' + item.close + '" aria-label="' + DAYS[i] + ' closing time" required></div></div>';
    }).join('') + '</div>' + fieldset(input('Start a new slot every (minutes)','step',s.step,'number','min="5" max="120" required')),'Save hours') + '</section><section class="card section-space"><div class="wide-head">' +
      header('Busy hours','Block team time for breaks or other commitments.',button('Block time','block','plus')) + '</div>' +
      table(['Team member','Date','Time','Reason','Actions'],state.blocks.map(item => [escape(staff(item.staffId)?.name),escape(fullDate(item.date)),escape(localTime(item.start) + ' – ' + localTime(item.end)),
        escape(item.reason || (item.external ? 'Calendar event' : 'Busy')),item.external ? 'Calendar sync' : button('Remove','unblock','','',item.id)]),'No time blocks.') + '</section>';
  },
  team() {
    return '<section class="card pad">' + header('Team','Set services, days off and calendar IDs.',button('Add member','staff','plus')) +
      '<ul class="list">' + state.staff.map((item,i) => '<li><div class="person">' + avatar(item.name,i) + '<div><strong>' + escape(item.name) + '</strong><small>' + escape(count(item.services.length,'service') +
      (item.daysOff.length ? ' · Off: ' + item.daysOff.map(day => DAYS[day].slice(0,3)).join(', ') : '')) + '</small></div></div>' + button('Edit','staff','','',item.id) + '</li>').join('') + '</ul></section>';
  },
  messages() {
    const s = state.settings;
    const channels = country().channels;
    const channelHelp = isUS() ? 'Clients can be reached by SMS, email or WhatsApp.' : 'Clients are reached on WhatsApp.';
    return '<section class="card pad">' + header(state.connected ? 'Messaging is connected' : connectLabel(),s.demo ? 'Messages are simulated in the demo workspace.' : state.connected ? 'Confirmations and reminders are being delivered.' : 'Messages are not being sent yet. ' + channelHelp + ' The person who set up Mirava for you can finish this step.') +
      '<details><summary>Advanced: n8n connection</summary><p>Set these on the server where Mirava runs, then restart it. They are not shown here because they are private.</p><ul class="plain"><li><code>N8N_OUTBOX_URL</code> the n8n webhook that delivers messages</li><li><code>SALON_WEBHOOK_KEY</code> a shared key of at least 16 characters</li></ul>' +
      '<p>Incoming events go to <code>/hooks/missed-call</code>, <code>/hooks/whatsapp</code> and <code>/hooks/calendar</code> with the header <code>x-salon-key</code>.</p></details></section><section class="card pad section-space">' +
      header('Automatic offers','Sent only to clients who agreed, within the monthly limit.') + settingsForm(fieldset((channels.length > 1 ? select('Send messages by','channel',channels.map(id => ({ id,name:channelNames[id] })),s.channel) : '') +
      input('Monthly offers per client','cap',s.cap,'number','min="0" max="20" required') + input('Win-back after (days)','winback',s.winback,'number','min="1" max="89" required') + input('Win-back code','winbackCode',s.winbackCode,'text','required pattern="[A-Za-z0-9_\\-]{3,20}"') +
      input('Win-back discount (' + country().symbol + ')','winbackDiscount',s.winbackDiscount,'number','min="0" required') + input('Birthday code','birthdayCode',s.birthdayCode,'text','required pattern="[A-Za-z0-9_\\-]{3,20}"') +
      input('Birthday discount (' + country().symbol + ')','birthdayDiscount',s.birthdayDiscount,'number','min="0" required'))) +
      (isUS() ? '<p class="muted section-space">US law (TCPA) requires written consent before promotional texts. Mirava records when and how each client agreed. Check your wording with a lawyer before launch.</p>' : '') + '</section>';
  },
  branding() {
    const s = state.settings;
    const swatches = '<div class="swatches" role="radiogroup" aria-label="Colour theme">' + THEMES.map(theme => '<label class="swatch" data-swatch="' + theme.id + '"><input type="radio" name="theme" value="' + theme.id + '"' +
      (s.theme === theme.id ? ' checked' : '') + '><span class="swatch-colors"><i></i><i></i><i></i></span><span>' + escape(theme.name) + '</span></label>').join('') + '</div>';
    return '<div class="grid"><section class="card pad">' + header('Colour theme','Beige, brown & charcoal is the standard look.') + settingsForm(swatches,'Save theme') + '</section><section class="card pad">' +
      header('Your logo','Shown at the top of the menu. PNG, JPG or WebP.') + '<div class="logo-row">' + (s.logo ? '<img src="' + escape(s.logo) + '" alt="Current logo">' : '<span class="monogram" aria-hidden="true">' + escape(initials(s.salon)) + '</span>') +
      '<div class="actions"><label class="button">' + (s.logo ? 'Change logo' : 'Upload logo') + '<input id="logo-file" type="file" accept="image/png,image/jpeg,image/webp"></label>' + (s.logo ? button('Remove','logo-remove') : '') + '</div></div></section></div>';
  },
  backup() {
    return '<section class="card pad">' + header('Backup','Download a full copy of your data. Daily copies are also kept next to the data file.') +
      '<a class="button primary" href="/api/export" download>' + icon('download') + 'Download backup</a></section>' + (state.testClients ? '<section class="card pad section-space">' +
      header('Remove test data',count(state.testClients,'client') + ' tagged “dummy” or “test” can be removed with their bookings and messages before you start with real clients.') + button('Remove test data','test-data','','danger') + '</section>' : '');
  }
};
const countryNote = key => { const c = state.countries[key]; return 'Prices in ' + c.currency + ' (' + c.symbol + '), phone numbers with +' + c.dial + ', messages by ' + c.channels.map(id => channelNames[id]).join(', ') + '.' +
  (key === state.settings.country ? '' : ' Starter prices switch too. Prices you set yourself keep the same number, so review them in Services.'); };
function settings() {
  return heading('Settings','Your business profile, hours, team, messages and branding.') + '<div class="page-tools">' + tabs('Settings','settings-tab',Object.entries(settingsTabs),settingsTab) + '</div>' + settingsPages[settingsTab]();
}
const pages = { overview,bookings,customers,services,waitlist,campaigns,automation,settings };
function render() {
  document.title = 'Mirava · ' + views[view()];
  app.innerHTML = layout(pages[view()]());
  // On a phone the tab row scrolls sideways; keep the chosen tab in sight.
  for (const tab of app.querySelectorAll('.tab[aria-pressed="true"]')) tab.parentElement.scrollLeft = tab.offsetLeft - tab.parentElement.offsetLeft - 40;
}
// Typing in a search box refreshes only the results, so the box keeps its focus and cursor.
function renderResults() { document.querySelector('#results').innerHTML = view() === 'customers' ? clientResults() : bookingResults(); }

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

// Client search used by the booking and waitlist forms: pick a match, or add someone new.
function clientPicker(id = '') { return '<div class="full picker" data-picker>' + pickerContent(id) + '</div>'; }
function pickerContent(id = '', fresh = null) {
  const item = person(id);
  if (item) return '<input type="hidden" name="customerId" value="' + escape(id) + '"><p class="muted">Client</p><div class="picked"><div class="person">' + avatar(item.name) + '<div><strong>' + escape(item.name || 'New caller') + '</strong><small>' + escape(phoneText(item.phone)) +
    '</small></div></div>' + button('Change','pick-reset','','clean') + '</div>';
  if (fresh !== null) {
    const number = digits(fresh).length > 3 && !/[a-z]/i.test(fresh);
    return '<div class="picked-new"><p class="muted">New client</p>' + button('Search instead','pick-reset','','clean') + '</div>' + fieldset(input('Client name','name',number ? '' : fresh.trim(),'text','required') + input(phoneLabel(),'phone',number ? fresh.trim() : '','tel','required'));
  }
  return '<label class="field">Client<input type="search" data-client-query placeholder="Type a name or number" autocomplete="off"></label><div class="pick-list">' + pickerMatches('') + '</div>';
}
function pickerMatches(query) {
  const found = query.trim() ? state.customers.filter(item => item.name && matches(item,query)).slice(0,5) : [];
  return found.map(item => '<button type="button" class="pick" data-action="pick-client" data-id="' + escape(item.id) + '"><strong>' + escape(item.name) + '</strong><small>' + escape(phoneText(item.phone)) + '</small></button>').join('') +
    '<button type="button" class="pick add" data-action="pick-new" data-id="' + escape(query) + '">' + icon('plus') + escape(query.trim() ? 'Add new: ' + query.trim() : 'Add new client') + '</button>';
}
function bookingForm(clientId = '') {
  const date = bookingMode !== 'list' && view() === 'bookings' && calendarDate > state.today ? calendarDate : state.today;
  formDialog('New appointment','book',fieldset(clientPicker(clientId) + select('Service','serviceId',serviceChoices()) + select('Staff','staffId',[{id:'',name:'Any available staff'},...state.staff]) +
    '<div id="combo-field" class="full"></div>' + dateInput('Appointment date','date',date,'required min="' + state.today + '"') + select('Booking source','source',SOURCES.map(name => ({id:name,name}))) +
    '<div class="full"><p class="muted">Available time</p><div class="slots" role="radiogroup" aria-label="Available time"><p class="muted">Choose a service first.</p></div></div>' +
    '<label class="field full">Notes (optional)<textarea name="notes" rows="2" maxlength="500" placeholder="Allergies, preferred colour…"></textarea></label>') + '<div id="booking-summary" class="booking-summary" aria-live="polite" hidden></div>',
    'Confirm appointment');
}
function appointmentDialog(id) {
  const item = state.appointments.find(item => item.id === id);
  const client = person(item.customerId);
  const late = isOverdue(item);
  const controls = item.status === 'Booked' ? '<div class="actions section-space">' + button('Mark done','mark-done','check',late ? 'primary' : '',id) + button('Mark no-show','mark-no-show','','',id) + button('Reschedule','reschedule','calendar','',id) +
    '</div><div class="danger-zone">' + button('Cancel booking','cancel-booking','','danger',id) + '</div>' : '';
  open('Appointment','<p><strong>' + escape(client?.name || 'Client') + ' · ' + escape(serviceName(item)) + '</strong></p><p class="description">' +
    escape(fullDate(item.date) + ' · ' + localTime(item.start) + ' – ' + localTime(item.end) + ' · ' + (staff(item.staffId)?.name || '')) + '</p><p class="description">' + chip(late ? 'Needs update' : item.status) +
    ' ' + escape(money(item.amount)) + (item.attending ? ' · Attendance confirmed' : '') + '</p>' + (item.notes ? '<p class="note"><b>Notes</b> ' + escape(item.notes) + '</p>' : '') +
    (client?.notes ? '<p class="note"><b>About this client</b> ' + escape(client.notes) + '</p>' : '') + controls + '<p class="error" role="alert"></p>');
}
function overdueDialog() {
  const items = overdueItems();
  if (!items.length) { dialog.close(); return; }
  open('Update past appointments','<p class="description">Did these clients come in?</p><ul class="list section-space overdue">' + items.map(item => '<li><div><p><strong>' + escape(person(item.customerId)?.name || 'Client') + '</strong></p><small>' +
    escape(serviceName(item) + ' · ' + dayName(item.date) + ', ' + localTime(item.start) + ' · ' + money(item.amount)) + '</small></div><div class="actions">' + button('Done','overdue-done','check','small',item.id) + button('No-show','overdue-no-show','','small',item.id) + '</div></li>').join('') +
    '</ul><p class="error" role="alert"></p>');
}
function rescheduleForm(id) {
  const item = state.appointments.find(item => item.id === id);
  formDialog('Reschedule appointment','reschedule',fieldset('<div class="full">' + dateInput('New date','date',item.date >= state.today ? item.date : state.today,'required min="' + state.today + '"') + '</div>' +
    '<div class="full"><p class="muted">Available time</p><div class="slots" role="radiogroup" aria-label="Available time"></div></div>'),'Save new time',id);
  void refreshSlots(dialog.querySelector('form'));
}
function clientProfile(id) {
  const item = person(id);
  const now = wall();
  const all = state.appointments.filter(a => a.customerId === id).sort((a,b) => (b.date + b.start).localeCompare(a.date + a.start));
  const done = all.filter(a => a.status === 'Done');
  const next = all.filter(a => a.status === 'Booked' && a.date + a.start > now.date + now.time).at(-1);
  const line = a => escape(serviceName(a) + ' · ' + fullDate(a.date) + ', ' + localTime(a.start));
  const consent = item.consentAt ? consentLabel(item) + ' on ' + fullDate(wall(item.consentAt).date) + (state.consentMethods[item.consentMethod] ? ' · ' + state.consentMethods[item.consentMethod] : '') : item.consent ? 'Opted in. How and when was not recorded.' : 'Not asked yet';
  open(item.name || 'New caller','<p class="description">' + escape([phoneText(item.phone),item.email,item.tags].filter(Boolean).join(' · ')) + '</p><div class="stats"><div><b>' + done.length + '</b><small>Visits</small></div><div><b>' + escape(money(done.reduce((sum,a) => sum + a.amount,0))) +
    '</b><small>Total spent</small></div><div><b>' + all.filter(a => a.status === 'No-show').length + '</b><small>No-shows</small></div></div><dl class="profile"><dt>Next booking</dt><dd>' + (next ? line(next) : 'None') + '</dd><dt>Notes</dt><dd>' + escape(item.notes || 'None') +
    '</dd><dt>Offers</dt><dd>' + escape(consent) + '</dd></dl><h3>Recent appointments</h3>' + (all.length ? '<ul class="list section-space">' + all.slice(0,5).map(a => '<li><div><p>' + line(a) + '</p><small>' + escape(money(a.amount)) + '</small></div>' + chip(isOverdue(a) ? 'Needs update' : a.status) + '</li>').join('') + '</ul>' : empty('No appointments yet.')) +
    '<div class="form-footer">' + button('Edit','customer','','',id) + button('New appointment','book-client','plus','primary',id) + '</div>');
}
function customerForm(id) {
  const item = person(id) || {};
  const [birthDay = '',birthMonth = ''] = (item.birthday || '').split('-');
  const dayField = select('Birthday: day','birthDay',[{id:'',name:'—'},...Array.from({length:31},(_,i) => ({ id:String(i + 1).padStart(2,'0'),name:String(i + 1) }))],birthDay);
  const monthField = select('Birthday: month','birthMonth',[{id:'',name:'—'},...MONTHS.map((name,i) => ({ id:String(i + 1).padStart(2,'0'),name }))],birthMonth);
  const channels = country().channels;
  formDialog(id ? 'Edit client' : 'Add client','customer',fieldset(input('Full name','name',item.name,'text','required') +
    input(phoneLabel(),'phone',item.phone,'tel',id ? 'required readonly' : 'required') + (isUS() ? monthField + dayField : dayField + monthField) +
    (channels.length > 1 ? input('Email','email',item.email,'email') + select('Send messages by','channel',[{id:'',name:'Usual channel (' + channelNames[state.settings.channel] + ')'},...channels.map(key => ({ id:key,name:channelNames[key] }))],item.channel) : '') +
    input('Tags (comma separated)','tags',item.tags) + select('Preferred staff','preferredStaff',[{id:'',name:'Any staff member'},...state.staff],item.preferredStaff) +
    '<label class="field full">Client notes<textarea name="notes" rows="3">' + escape(item.notes) + '</textarea></label>' +
    select('Offers','consentState',[...(item.consentAt || item.consent ? [] : [{id:'',name:'Not asked'}]),{id:'yes',name:'Opted in'},{id:'no',name:'Opted out'}],item.consent ? 'yes' : item.consentAt ? 'no' : '') +
    select('How did they tell you?','consentMethod',[{id:'',name:'Choose'},...Object.entries(state.consentMethods).map(([key,name]) => ({ id:key,name }))],item.consentMethod)),'Save client',id);
}
function serviceForm(id) {
  const item = service(id) || {};
  const symbol = country().symbol;
  formDialog(id ? 'Edit service' : 'Add service','service',fieldset(input('Service name','name',item.name,'text','required') + input('Category','category',item.category,'text','required') +
    input('Price (' + symbol + ')','price',item.price ?? 0,'number',priceStep()) + input('Duration in minutes','duration',item.duration ?? 30,'number','min="1" max="719" required') +
    input('Repeat reminder in days','repeat',item.repeat ?? 0,'number','min="0" required') + input('Combo discount (' + symbol + ')','discount',item.discount ?? 0,'number',priceStep()) +
    select('Optional add-on','addon',[{id:'',name:'None'},...state.services.filter(row => row.id !== id)],item.addon) +
    input('Pre-appointment instructions','prep',item.prep) + '<div class="full"><p class="muted">Qualified staff</p><div class="checks">' +
    state.staff.map(member => check(member.name,'staff',member.services.includes(id),member.id)).join('') + '</div></div>' +
    '<div class="full">' + check('Active service','active',item.active ?? true) + '</div>'),'Save service',id);
}
function staffForm(id) {
  const member = staff(id) || {};
  formDialog(id ? 'Edit team member' : 'Add team member','staff',fieldset(input('Full name','name',member.name,'text','required') +
    input('Google Calendar ID','calendarId',member.calendarId) + '<div class="full"><p class="muted">Services</p><div class="checks">' +
    state.services.map(item => check(item.name,'services',member.services?.includes(item.id),item.id)).join('') +
    '</div></div><div class="full"><p class="muted">Days off</p><div class="checks">' +
    DAYS.map((name,i) => check(name.slice(0,3),'daysOff',member.daysOff?.includes(i),i)).join('') +
    '</div></div>'),'Save team member',id);
}
function waitlistForm() {
  formDialog('Add to waitlist','waitlist',fieldset(clientPicker() + select('Service','serviceId',serviceChoices()) +
    dateInput('Requested date','date',state.today,'required min="' + state.today + '"') + input('From','from',state.settings.open,'time','required') +
    input('Until','to',state.settings.close,'time','required') + '<div id="combo-field" class="full"></div>'),'Join waitlist');
}
function campaignForm(id) {
  const item = campaignTemplates().find(item => item.id === id) || {};
  const message = (item.message || '').replace('{salon}',state.settings.salon).replace('{discount}',money(item.discount));
  formDialog('Schedule campaign','campaign','<div id="audience"></div>' + fieldset(input('Campaign name','name',item.name,'text','required') + dateInput('Send date','date','','required min="' +
    state.today + '"') + input('Client tag, or “all”','segment',item.segment || 'all','text','required') + input('Offer code','code',item.code) + input('Discount (' + country().symbol + ')','discount',item.discount ?? 0,'number',priceStep()) +
    '<label class="field full">Message<textarea name="message" rows="3" maxlength="300" placeholder="Leave empty to send the campaign name.">' + escape(message) + '</textarea></label>'),'Schedule campaign');
  paintAudience();
}
function paintAudience() {
  const { reach,title,detail } = audienceText(dialog.querySelector('[name="segment"]').value);
  dialog.querySelector('#audience').innerHTML = notice(reach ? 'gold' : 'red',title,detail);
}
function previewDialog(key) {
  open('Preview message','<p class="description">Examples with a sample client. Your own business name, prices and offers are used.</p>' + state.previews[key].map(([title,text]) => '<h3 class="section-space">' + escape(title) + '</h3><p class="bubble preview">' + escape(text) + '</p>').join(''));
}
function blockForm() {
  formDialog('Block team time','block',fieldset(select('Team member','staffId',state.staff) + dateInput('Date','date',state.today,'required') +
    input('From','start',state.settings.open,'time','required') + input('Until','end',state.settings.close,'time','required') + input('Reason','reason')),'Block time');
}
let slotRequest = 0;
async function refreshSlots(form) {
  const version = ++slotRequest;
  const area = form.querySelector('.slots');
  if (!area) return;
  const date = form.elements.date?.value;
  const existing = state.appointments.find(item => item.id === form.dataset.id);
  const serviceId = existing?.serviceId || form.elements.serviceId?.value;
  const chosen = new FormData(form).get('slot')?.split('|')[0];
  const show = message => { area.innerHTML = '<p class="muted">' + escape(message) + '</p>'; paintSummary(form); };
  if (!serviceId || !date) return show('Choose a service and date.');
  if (state.settings.hours[weekday(date)].off) return show(DAYS[weekday(date)] + ' is your weekly off. Choose another day.');
  show('Checking availability…');
  const query = new URLSearchParams({ serviceId,date,combo:String(existing?.combo ?? !!form.elements.combo?.checked),
    staffId:existing?.staffId || form.elements.staffId?.value || '',exclude:existing?.id || '' });
  try {
    const available = await api('/api/slots?' + query);
    if (!form.isConnected || version !== slotRequest) return;
    // With "any staff", each time appears once and goes to the client's preferred team member when they are free.
    const preferred = person(form.elements.customerId?.value)?.preferredStaff;
    const times = new Map();
    for (const item of available) if (!times.has(item.start) || item.staffId === preferred) times.set(item.start,item);
    if (!times.size) return show('No free times on this day. Try another date or team member.');
    area.innerHTML = [...times.values()].map(item => '<label class="slot"><input type="radio" name="slot" required value="' + escape(item.start + '|' + item.staffId) + '"' + (item.start === chosen ? ' checked' : '') + '><span>' + escape(localTime(item.start)) + '</span></label>').join('');
    paintSummary(form);
  } catch (error) {
    if (version === slotRequest) show(error.message);
  }
}
function paintSummary(form) {
  const area = form.querySelector('#booking-summary');
  if (!area) return;
  const values = Object.fromEntries(new FormData(form));
  const chosen = service(values.serviceId);
  area.hidden = !chosen;
  if (!chosen) return;
  const addon = values.combo ? service(chosen.addon) : null;
  const total = Math.max(0,chosen.price + (addon ? addon.price - (chosen.discount || 0) : 0));
  const [start,staffId] = (values.slot || '').split('|');
  const client = person(values.customerId);
  const offer = state.reachable.includes(client?.id) && client.offer?.expires >= state.today && ['WhatsApp','Missed call','Win-back','Campaign'].includes(values.source) ? client.offer : null;
  area.innerHTML = '<div><strong>' + escape([chosen.name,addon?.name].filter(Boolean).join(' + ')) + '</strong><small>' + escape([chosen.duration + (addon?.duration || 0) + ' min', start ? 'with ' + (staff(staffId)?.name || '') : '',
    start ? fullDate(values.date) + ', ' + localTime(start) : 'Choose a time'].filter(Boolean).join(' · ')) + (offer ? '<br>' + escape(money(offer.discount) + ' off with ' + offer.code) : '') + '</small></div><b>' + escape(money(Math.max(0,total - (offer?.discount || 0)))) + '</b>';
}
async function uploadLogo(file) {
  try {
    const image = await createImageBitmap(file);
    const size = Math.min(256,Math.max(image.width,image.height));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const scale = size / Math.max(image.width,image.height);
    canvas.getContext('2d').drawImage(image,(size - image.width * scale) / 2,(size - image.height * scale) / 2,image.width * scale,image.height * scale);
    let logo = canvas.toDataURL('image/png');
    if (logo.length > 200000) logo = canvas.toDataURL('image/webp',.85);
    await perform({type:'logo',logo},'Logo updated.');
  } catch { toast('This image could not be opened. Use a PNG, JPG or WebP file.'); }
}
function chatDialog() {
  open('WhatsApp booking simulator','<form class="form" data-form="chat-phone">' + input('Client WhatsApp number','phone','919000000011','tel','required') +
    '<p class="error" role="alert"></p></form><div class="chat section-space" aria-live="polite"></div><div class="chat-options"></div>' +
    '<form class="chat-form" data-form="chat"><input name="text" aria-label="Message" placeholder="Type Hi to start" required><button class="button primary" type="submit">Send</button></form>');
  paintChat();
}
function paintChat() {
  const area = dialog.querySelector('.chat');
  if (!area) return;
  area.innerHTML = chatHistory.length ? chatHistory.map(item => '<p class="bubble ' + (item.out ? 'out' : '') + '">' + escape(item.message) + '</p>').join('') :
    '<p class="muted">Send Hi to try the client booking flow.</p>';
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
    case 'quick':
      if (id === 'more') { mobileOpen = !mobileOpen; render(); break; }
      if (id === 'today') { bookingMode = 'list'; filters = noFilters(); }
      if (id === 'calendar') { bookingMode = 'day'; calendarDate = state.today; }
      navigate(id === 'customers' ? id : 'bookings');
      window.scrollTo(0,0);
      break;
    case 'settings-tab': settingsTab = id; navigate('settings'); break;
    case 'booking-tab': filters.tab = id; render(); break;
    case 'booking-mode': bookingMode = id; render(); break;
    case 'clear-filters': filters = { ...noFilters(), tab:filters.tab }; render(); break;
    case 'toggle-filters': filtersOpen = !filtersOpen; target.closest('.toolbar').classList.toggle('open',filtersOpen); break;
    case 'calendar-move': calendarDate = id === '0' ? state.today : offsetDate(calendarDate,Number(id) * (bookingMode === 'week' ? 7 : 1)); renderResults(); break;
    case 'open-day': calendarDate = id; bookingMode = 'day'; render(); break;
    case 'service-category': serviceCategory = id; render(); break;
    case 'service-layout': serviceLayout = id; render(); break;
    case 'overdue': overdueDialog(); break;
    case 'overdue-done': case 'overdue-no-show':
      target.disabled = true;
      await perform({type:'status',id,status:action === 'overdue-done' ? 'Done' : 'No-show'},action === 'overdue-done' ? 'Marked done.' : 'Marked no-show.',false);
      if (dialog.open && !dialog.querySelector('.error')?.textContent) overdueDialog();
      break;
    case 'client-profile': clientProfile(id); break;
    case 'book-client': bookingForm(id); break;
    case 'pick-client': case 'pick-new': case 'pick-reset': {
      const picker = target.closest('[data-picker]');
      const form = target.form;
      picker.innerHTML = action === 'pick-client' ? pickerContent(id) : pickerContent('',action === 'pick-new' ? id : null);
      picker.querySelector('input:not([type="hidden"])')?.focus();
      if (form.querySelector('.slots') && form.elements.serviceId.value) void refreshSlots(form);
      break;
    }
    case 'preview': previewDialog(id); break;
    case 'workflow': {
      const on = target.getAttribute('aria-checked') !== 'true';
      await perform({type:'workflow',key:id,on},workflowList.find(([key]) => key === id)[2] + (on ? ' turned on.' : ' turned off.'));
      break;
    }
    case 'logo-remove': await perform({type:'logo',logo:''},'Logo removed.'); break;
    case 'test-data':
      open('Remove test data','<p class="description">This removes ' + escape(count(state.testClients,'client')) + ' tagged “dummy” or “test”, with all their bookings, waitlist requests and messages. A copy is saved in the backups folder first.</p><p class="error" role="alert"></p><div class="form-footer">' +
        button('Keep it','close') + button('Remove test data','confirm-test-data','','danger') + '</div>');
      break;
    case 'confirm-test-data': await perform({type:'remove-test-data'},result => count(result.removed,'test client') + ' removed.'); break;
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
    case 'campaign': campaignForm(id); break;
    case 'block': blockForm(); break;
    case 'chat': chatDialog(); break;
    case 'chat-choice': target.disabled = true; await sendChat(id,target.textContent); target.disabled = false; break;
    case 'missed-call': formDialog('Simulate missed call','missed-call',input('Caller WhatsApp number','phone','919000000011','tel','required'),'Simulate call'); break;
    case 'mark-done': await perform({type:'status',id,status:'Done'},'Appointment marked done.'); break;
    case 'mark-no-show': await perform({type:'status',id,status:'No-show'},'Appointment marked no-show.'); break;
    case 'cancel-booking':
      open('Cancel appointment','<p class="description">This cannot be undone. A matching waitlist client may be offered the slot.</p><p class="error" role="alert"></p><div class="form-footer">' +
        button('Keep booking','appointment','','',id) + button('Yes, cancel booking','confirm-cancel','','danger',id) + '</div>');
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
  if (element.type === 'date') {
    const label = element.parentElement.querySelector('.date-text');
    if (label) label.textContent = element.value ? fullDate(element.value) : element.name === 'booking-date' ? 'Any date' : 'Choose a date';
  }
  if (element.name === 'booking-date') {
    filters.date = element.value;
    if (element.value) filters.tab = bookingTab({ date:element.value });
    element.closest('.date-filter').classList.toggle('unset',!element.value);
    renderResults();
    return;
  }
  if (element.id === 'booking-staff') { filters.staff = element.value; renderResults(); return; }
  if (element.id === 'booking-status') { filters.status = element.value; if (element.value === 'overdue' && !filteredBookings().some(item => bookingTab(item) === filters.tab)) filters.tab = 'past'; renderResults(); return; }
  if (element.id === 'logo-file') { if (element.files[0]) void uploadLogo(element.files[0]); return; }
  if (element.name === 'open-day') {
    element.closest('.hours-row').classList.toggle('off',!element.checked);
    element.nextElementSibling.textContent = element.checked ? 'Open' : 'Weekly off';
    return;
  }
  if (element.name === 'country') {
    element.form.elements.timezone.innerHTML = options(zones(element.value),element.value === state.settings.country ? state.settings.timezone : '');
    element.form.querySelector('#country-note').textContent = countryNote(element.value);
    return;
  }
  if (element.name === 'theme' && element.form?.dataset.form === 'settings') { document.documentElement.dataset.theme = element.value; return; }
  const form = element.form;
  if (!form) return;
  if (form.dataset.form === 'chat-phone') {
    chatHistory = [];
    chatOptions = [];
    paintChat();
  }
  if (element.name === 'serviceId') {
    const chosen = service(element.value);
    const addon = service(chosen?.addon);
    form.querySelector('#combo-field').innerHTML = addon?.active ? check('Add ' + addon.name + ' · ' + money(chosen.price + addon.price - (chosen.discount || 0)) +
      ' total · ' + (chosen.duration + addon.duration) + ' min','combo',false) : '';
  }
  if (['date','serviceId','staffId','combo'].includes(element.name) && form.querySelector('.slots')) void refreshSlots(form);
  if (['slot','source'].includes(element.name)) paintSummary(form);
});

document.addEventListener('input', event => {
  const element = event.target;
  if (element.id === 'booking-search') { filters.search = element.value; renderResults(); }
  else if (element.id === 'client-search') { clientSearch = element.value; renderResults(); }
  else if (element.matches('[data-client-query]')) element.closest('[data-picker]').querySelector('.pick-list').innerHTML = pickerMatches(element.value);
  else if (element.name === 'segment') paintAudience();
});
// Enter in the client search picks the first match instead of submitting the form.
document.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || !event.target.matches?.('[data-client-query]')) return;
  event.preventDefault();
  event.target.closest('[data-picker]').querySelector('.pick').click();
});
document.addEventListener('click', event => {
  if (event.target.type === 'date') try { event.target.showPicker(); } catch { /* The browser opens it by itself. */ }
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
    if (['book','waitlist'].includes(type) && !values.customerId && !values.phone) throw new Error('Choose a client, or add a new one.');
    if (type === 'book' && !values.slot) throw new Error('Choose an available time.');
    if (type === 'settings' && form.elements['open-day']) payload.hours = DAYS.map((_,i) => ({ open:values['open-' + i], close:values['close-' + i], off:!data.getAll('open-day').includes(String(i)) }));
    if (['book','reschedule'].includes(type)) [payload.start,payload.staffId] = (values.slot || '').split('|');
    if (['book','waitlist'].includes(type)) payload.combo = data.has('combo');
    if (type === 'customer') {
      if (!values.birthDay !== !values.birthMonth) throw new Error('Choose both the day and month of the birthday.');
      payload.birthday = values.birthDay ? values.birthDay + '-' + values.birthMonth : '';
      if (values.consentState) payload.consent = values.consentState === 'yes';
    }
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
    const messages = {book:'Appointment confirmed.',reschedule:'Appointment rescheduled.',customer:'Client saved.',service:'Service saved.',staff:'Team member saved.',
      waitlist:'Client added to the waitlist.',campaign:'Campaign scheduled.',block:'Time blocked.',settings:'Settings saved.',
      template:result.added + ' services added. Review prices in Services.',
      'missed-call':result.duplicate ? 'Duplicate call recorded. No second message.' : 'Missed-call message simulated.'};
    toast(messages[type] || 'Saved.');
  } catch (error) {
    const element = form.querySelector('.error');
    if (element) element.textContent = error.message;
    else toast(error.message);
  } finally { if (submit) submit.disabled = false; }
});

setInterval(() => {
  const label = document.querySelector('#next-in');
  const next = label && nextAppointment();
  if (next) label.textContent = untilText(next);
}, 30000);
window.addEventListener('hashchange', () => { if (state) { mobileOpen = false; render(); window.scrollTo(0,0); } });
load().catch(error => { app.innerHTML = '<p class="loading" role="alert">' + escape(error.message) + '</p>'; });
