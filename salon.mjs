import { randomUUID } from 'node:crypto';

const INDIA = 'Asia/Kolkata';
// Choosing a country in Settings sets everything listed here. The first time zone and channel are the defaults.
export const COUNTRIES = {
  IN: { name: 'India', locale: 'en-IN', currency: 'INR', symbol: '₹', decimals: 0, dial: '91', timezones: { [INDIA]: 'India (Kolkata)' }, channels: ['whatsapp'],
    offers: { winbackCode: 'MISSU100', winbackDiscount: 100, birthdayCode: 'BDAY150', birthdayDiscount: 150 } },
  US: { name: 'United States', locale: 'en-US', currency: 'USD', symbol: '$', decimals: 2, dial: '1', timezones: { 'America/New_York': 'Eastern (New York)', 'America/Chicago': 'Central (Chicago)',
    'America/Denver': 'Mountain (Denver)', 'America/Phoenix': 'Arizona (Phoenix)', 'America/Los_Angeles': 'Pacific (Los Angeles)', 'America/Anchorage': 'Alaska (Anchorage)', 'Pacific/Honolulu': 'Hawaii (Honolulu)' },
    channels: ['sms', 'email', 'whatsapp'], offers: { winbackCode: 'MISSU10', winbackDiscount: 10, birthdayCode: 'BDAY15', birthdayDiscount: 15 } }
};
const formatters = new Map();
const clockIn = zone => {
  if (!formatters.has(zone)) formatters.set(zone, new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  return formatters.get(zone);
};
const partsIn = (time, zone) => Object.fromEntries(clockIn(zone).formatToParts(time).map(part => [part.type, part.value]));
const zoneOffset = (time, zone) => {
  const p = partsIn(time, zone);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(time / 1000) * 1000;
};
export const day = (time = Date.now(), zone = INDIA) => {
  const p = partsIn(time, zone);
  return p.year + '-' + p.month + '-' + p.day;
};
export const dateAfter = (date, days) => new Date(Date.parse(date + 'T12:00:00Z') + days * 86400000).toISOString().slice(0, 10);
export const instant = (date, time, zone = INDIA) => {
  const wall = Date.parse(date + 'T' + time + ':00Z');
  if (Number.isNaN(wall)) return NaN;
  // The second pass settles times close to a daylight-saving change.
  return wall - zoneOffset(wall - zoneOffset(wall, zone), zone);
};
const countryOf = state => COUNTRIES[state.settings.country] || COUNTRIES.IN;
const dayIn = (state, time) => day(time, state.settings.timezone);
const instantIn = (state, date, time) => instant(date, time, state.settings.timezone);
const weekdayOf = date => new Date(date + 'T12:00:00Z').getUTCDay();
const round = amount => Math.round(amount * 100) / 100;
export const id = () => randomUUID();
const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const clock = value => [Math.floor(value / 60), value % 60].map(n => String(n).padStart(2, '0')).join(':');
const goodDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') && new Date(date + 'T12:00:00Z').toJSON()?.slice(0, 10) === date;
const goodTime = time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time ?? '');
const require = (condition, message) => { if (!condition) throw new Error(message); };
const PHONES = { IN: /^91[6-9]\d{9}$/, US: /^1[2-9]\d{2}[2-9]\d{6}$/ };
// Ten digits get the workspace's own country code. Numbers from the other country are accepted when written in full.
const phoneOf = (value, country = 'IN') => {
  const digits = String(value ?? '').replace(/\D/g, '').replace(/^0+(?=\d{10}$)/, '');
  const phone = digits.length === 10 ? COUNTRIES[country].dial + digits : digits;
  require(digits.length === 10 ? PHONES[country].test(phone) : Object.values(PHONES).some(pattern => pattern.test(phone)),
    country === 'US' ? 'Enter a valid US phone number.' : 'Enter a valid Indian mobile number.');
  return phone;
};
const text = (value, size = 120) => String(value ?? '').trim().slice(0, size);
const row = (list, key, message) => {
  const item = list.find(item => item.id === key);
  require(item, message);
  return item;
};
const splitChoice = value => {
  const at = value.indexOf(':');
  return at < 0 ? [value, ''] : [value.slice(0, at), value.slice(at + 1)];
};
const hourIn = (state, now) => Number(partsIn(now, state.settings.timezone).hour);
// Client messages that are not time-critical are only sent during these local hours.
const QUIET_END = 9;
const QUIET_START = 21;
export const SOURCES = ['Walk-in', 'WhatsApp', 'Missed call', 'Waitlist', 'Due reminder', 'Win-back', 'Campaign', 'Phone', 'Instagram', 'Website'];
export const THEMES = ['mocha', 'noir', 'emerald', 'plum', 'midnight'];

// Business types the workspace can be set up for, with a starter service catalogue for each.
export const BUSINESS_TYPES = {
  salon: { label: 'Hair & beauty salon', place: 'salon', team: 'Stylists', services: [
    ['Haircut & blow-dry', 'Hair', 600, 45, 35], ['Hair Spa', 'Hair', 1200, 60, 30], ['Global Hair Colour', 'Hair', 3500, 120, 45],
    ['Keratin Treatment', 'Hair', 5500, 150, 90], ['Signature Facial', 'Skin', 1500, 60, 30], ['Eyebrow Threading', 'Threading & waxing', 100, 15, 21],
    ['Full Arms Waxing', 'Threading & waxing', 550, 30, 28], ['Gel Manicure', 'Hands & feet', 950, 45, 28], ['Spa Pedicure', 'Hands & feet', 900, 50, 30] ] },
  parlour: { label: 'Beauty parlour', place: 'parlour', team: 'Beauticians', services: [
    ['Eyebrow Threading', 'Threading & waxing', 60, 15, 21], ['Upper Lip Threading', 'Threading & waxing', 40, 10, 21], ['Full Arms Waxing', 'Threading & waxing', 400, 30, 28],
    ['Fruit Facial', 'Facial & skincare', 700, 60, 30], ['Gold Facial', 'Facial & skincare', 1200, 60, 30], ['D-Tan Pack', 'Facial & skincare', 500, 30, 21],
    ['Haircut', 'Hair', 300, 30, 35], ['Party Makeup', 'Makeup', 2000, 90, 0], ['Mehendi (both hands)', 'Mehendi', 800, 60, 0] ] },
  spa: { label: 'Spa & wellness', place: 'spa', team: 'Therapists', services: [
    ['Swedish Massage', 'Massage', 2500, 60, 30], ['Deep Tissue Massage', 'Massage', 3000, 60, 30], ['Aromatherapy Massage', 'Massage', 2800, 75, 30],
    ['Balinese Massage', 'Massage', 3200, 90, 30], ['Foot Reflexology', 'Massage', 1500, 45, 21], ['Body Scrub & Wrap', 'Body rituals', 3500, 75, 45],
    ['Hydrating Facial', 'Skin', 2200, 60, 30], ['Couple Spa Ritual', 'Packages', 7000, 120, 0], ['Steam & Sauna', 'Wellness', 800, 30, 14] ] },
  boutique: { label: 'Boutique & tailoring', place: 'boutique', team: 'Designers', services: [
    ['Design Consultation', 'Consultation', 0, 30, 0], ['Measurement Session', 'Consultation', 0, 20, 0], ['Blouse Stitching', 'Stitching', 1200, 30, 0],
    ['Salwar Suit Stitching', 'Stitching', 1500, 30, 0], ['Lehenga Stitching', 'Stitching', 6500, 45, 0], ['Trial & Fitting', 'Fittings', 0, 30, 0],
    ['Alterations', 'Alterations', 300, 20, 0], ['Bridal Outfit Consultation', 'Bridal', 0, 60, 0], ['Personal Styling Session', 'Styling', 2500, 60, 0] ] },
  bridal: { label: 'Makeup & bridal studio', place: 'studio', team: 'Artists', services: [
    ['Bridal HD Makeup', 'Bridal', 25000, 180, 0], ['Engagement Makeup', 'Bridal', 12000, 120, 0], ['Party Makeup', 'Makeup', 3500, 90, 0],
    ['Hair Styling', 'Hair', 1500, 45, 0], ['Saree Draping', 'Styling', 800, 30, 0], ['Pre-bridal Facial', 'Skin', 2500, 60, 15],
    ['Makeup Trial', 'Bridal', 3000, 90, 0], ['Mehendi Artist', 'Mehendi', 5000, 180, 0] ] },
  nails: { label: 'Nail studio', place: 'studio', team: 'Nail artists', services: [
    ['Gel Manicure', 'Manicure', 950, 45, 21], ['Gel Pedicure', 'Pedicure', 1100, 50, 21], ['Acrylic Extensions', 'Extensions', 2500, 120, 21],
    ['Gel Extensions', 'Extensions', 2200, 105, 21], ['Nail Art (per set)', 'Nail art', 800, 45, 21], ['Refill', 'Extensions', 1200, 60, 21],
    ['Removal', 'Care', 400, 30, 0] ] },
  barber: { label: 'Barber & men’s grooming', place: 'barbershop', team: 'Barbers', services: [
    ['Haircut', 'Hair', 350, 30, 28], ['Beard Trim & Shape', 'Beard', 200, 20, 14], ['Haircut + Beard', 'Combos', 500, 45, 28],
    ['Hot Towel Shave', 'Beard', 400, 30, 14], ['Hair Colour', 'Hair', 900, 45, 45], ['Head Massage', 'Wellness', 300, 20, 21], ['Charcoal Facial', 'Skin', 900, 45, 30] ] },
  clinic: { label: 'Skin & aesthetics clinic', place: 'clinic', team: 'Specialists', services: [
    ['Skin Consultation', 'Consultation', 800, 30, 0], ['Chemical Peel', 'Treatments', 3500, 45, 30], ['HydraFacial', 'Treatments', 5000, 60, 30],
    ['Laser Hair Reduction (session)', 'Laser', 4000, 45, 42], ['Microneedling', 'Treatments', 6000, 60, 30], ['Follow-up Visit', 'Consultation', 0, 20, 0] ] },
  other: { label: 'Other appointment business', place: 'studio', team: 'Team', services: [
    ['Consultation', 'Consultation', 0, 30, 0], ['Standard Session', 'Sessions', 1000, 60, 30], ['Extended Session', 'Sessions', 1800, 90, 30] ] }
};

// Suggested starting prices in dollars, in the same order as the services above.
const US_PRICES = {
  salon: [65, 60, 120, 250, 85, 15, 45, 45, 55], parlour: [15, 10, 45, 65, 85, 40, 45, 90, 60], spa: [100, 120, 115, 140, 60, 130, 95, 240, 35],
  boutique: [0, 0, 60, 75, 250, 0, 25, 0, 90], bridal: [350, 200, 110, 75, 50, 95, 120, 180], nails: [45, 55, 80, 75, 25, 50, 15],
  barber: [35, 20, 50, 35, 45, 25, 45], clinic: [75, 150, 199, 175, 275, 0], other: [0, 60, 100]
};

const starterPrice = (country, business, index, rupees) => country === 'US' ? US_PRICES[business][index] : rupees;

// Automations the owner can switch on and off, with the message kinds each one sends.
export const WORKFLOWS = {
  booking: ['missed_call', 'booking_confirmed', 'booking_rescheduled', 'booking_cancelled'],
  reminders: ['appt_reminder', 'waitlist_offer', 'waitlist_filled'],
  winback: ['service_due', 'winback'],
  campaigns: ['festival_offer', 'birthday_offer', 'review_request']
};
const enabled = (state, key) => state.settings.workflows?.[key] !== false;

// How a client agreed to offers. US rules (TCPA) need written consent, so spoken consent does not count there.
export const CONSENT_METHODS = { written: 'Signed form', online: 'Online form', message: 'Reply by message', 'in-person': 'Spoken, in person', phone: 'Spoken, on a call' };
const WRITTEN = ['written', 'online', 'message'];
export const canMarket = (state, person) => !!person?.consent && (state.settings.country !== 'US' || WRITTEN.includes(person.consentMethod));

const weekOf = (open, close) => Array.from({ length: 7 }, () => ({ open, close, off: false }));
export const hoursOn = (state, date) => state.settings.hours[weekdayOf(date)];

export function defaultSettings(demo = false) {
  return { salon: demo ? 'Asha Salon' : 'My salon', business: 'salon', theme: 'mocha', tagline: '', logo: '', country: 'IN', timezone: INDIA, channel: 'whatsapp',
    open: '10:00', close: '20:00', step: 30, winback: 60, cap: 2, owner: '', review: '', maps: '', ...COUNTRIES.IN.offers,
    workflows: Object.fromEntries(Object.keys(WORKFLOWS).map(key => [key, true])), demo };
}

// Brings a data file written by an older version up to the current shape without touching existing values.
export function normalize(state) {
  state.settings = { ...defaultSettings(!!state.settings?.demo), ...state.settings };
  // Mirava (earlier Beautipalor) is the software. A workspace still on that default gets a business name of its own.
  if (['Beautipalor', 'Mirava'].includes(state.settings.salon)) state.settings.salon = defaultSettings(state.settings.demo).salon;
  state.settings.hours ??= weekOf(state.settings.open, state.settings.close);
  for (const key of ['services', 'staff', 'customers', 'appointments', 'waitlist', 'calls', 'campaigns', 'messages', 'blocks']) if (!Array.isArray(state[key])) state[key] = [];
  if (!state.sessions || typeof state.sessions !== 'object') state.sessions = {};
  for (const member of state.staff) { member.services ??= []; member.daysOff ??= []; member.calendarId ??= ''; }
  for (const person of state.customers) { person.tags ??= ''; person.notes ??= ''; person.birthday ??= ''; person.preferredStaff ??= ''; person.consent = !!person.consent; person.email ??= ''; person.channel ??= ''; }
  for (const item of state.appointments) item.notes ??= '';
  return state;
}

export function initial(now = Date.now(), demo = true) {
  const today = day(now);
  const services = [
    { id: 'facial', name: 'Signature Facial', category: 'Facial & skincare', price: 1000, duration: 60, repeat: 30, addon: 'brows', discount: 50, prep: 'Please arrive with a clean face.' },
    { id: 'brows', name: 'Eyebrow Threading', category: 'Threading & waxing', price: 100, duration: 15, repeat: 21 },
    { id: 'hair', name: 'Hair Spa', category: 'Hair', price: 1200, duration: 60, repeat: 30 },
    { id: 'makeup', name: 'Party Makeup', category: 'Makeup', price: 2400, duration: 90, repeat: 0, addon: 'style', discount: 100 },
    { id: 'wax', name: 'Full Arms Waxing', category: 'Threading & waxing', price: 550, duration: 30, repeat: 28 },
    { id: 'style', name: 'Hair Styling', category: 'Hair', price: 800, duration: 30, repeat: 0 },
    { id: 'nails', name: 'Gel Manicure', category: 'Nails', price: 950, duration: 45, repeat: 28 }
  ].map(service => ({ ...service, active: true }));
  const staff = [
    { id: 'sunita', name: 'Sunita Sharma', services: ['facial', 'brows', 'wax', 'nails'], daysOff: [], calendarId: '' },
    { id: 'riya', name: 'Riya Mehta', services: ['hair', 'makeup', 'style', 'nails'], daysOff: [], calendarId: '' }
  ];
  const state = { services, staff, customers: [], appointments: [], waitlist: [], calls: [], campaigns: [], messages: [], sessions: {}, blocks: [],
    settings: defaultSettings(demo) };
  state.settings.hours = weekOf(state.settings.open, state.settings.close);
  if (!demo) return state;
  const people = ['Ananya Sharma','Meera Kapoor','Diya Patel','Ishita Rao','Sana Khan','Kavya Singh','Neha Verma','Pooja Shah','Aditi Bose','Tara Gupta'];
  state.customers = people.map((name, i) => ({ id: 'c' + i, name, phone: '9190000000' + String(i + 10), consent: i % 4 !== 3, consentAt: i % 4 !== 3 ? now : undefined, consentMethod: i % 4 !== 3 ? 'written' : '', tags: i % 3 === 0 ? 'regular, bridal' : 'regular', birthday: '', notes: '', preferredStaff: '', whatsappAt: null }));
  const sources = ['WhatsApp','Missed call','Walk-in','Waitlist','Due reminder','Win-back','Campaign'];
  const samples = [['facial','sunita','10:00',true],['hair','riya','11:30',false],['brows','sunita','13:00',false],['makeup','riya','14:30',false],['nails','sunita','16:00',false]];
  for (let offset = -6; offset <= 0; offset++) {
    for (let i = 0; i < (offset === 0 ? 5 : 2 + ((offset + 6) * 3 % 4)); i++) {
      const [serviceId, staffId, start, combo] = samples[i];
      const date = dateAfter(today, offset);
      const service = getService(state, serviceId, combo);
      state.appointments.push({ id: id(), customerId: 'c' + ((i + offset + 10) % 10), serviceId, staffId, date, start,
        end: clock(minutes(start) + service.duration), combo, addonId: service.addonId, duration: service.duration, amount: service.amount,
        source: sources[(i + offset + 7) % sources.length], status: offset < 0 ? 'Done' : 'Booked', completedAt: offset < 0 ? instant(date, start) : null, seeded: true });
    }
  }
  state.appointments.push({ id: id(), customerId: 'c8', serviceId: 'brows', staffId: 'sunita', date: dateAfter(today, -64), start: '10:00', end: '10:15', duration: 15, amount: 100, source: 'Walk-in', status: 'Done', seeded: true });
  state.calls = Array.from({ length: 12 }, (_, i) => ({ id: id(), customerId: 'c' + i % 10, at: instant(dateAfter(today, -(i % 7)), '10:00'), sent: true }));
  state.waitlist = [{ id: id(), customerId: 'c6', serviceId: 'facial', combo: false, date: today, from: '10:00', to: '19:00', status: 'Waiting' }];
  state.campaigns = [{ id: id(), name: 'Bridal season', date: dateAfter(today, 7), segment: 'bridal', template: 'festival_offer', code: 'BRIDAL150', discount: 150, status: 'Scheduled' }];
  note(state, 'booking_confirmed', 'c1', 'Meera’s Hair Spa booking is confirmed.', 'seed:1', now);
  note(state, 'waitlist_joined', 'c6', 'Neha joined the waitlist for a Signature Facial.', 'seed:2', now);
  note(state, 'review_received', 'c0', 'Ananya rated her appointment 5 stars.', 'seed:3', now);
  return state;
}

export function getService(state, key, combo) {
  const service = row(state.services, key, 'Choose a service.');
  require(service.active, 'This service is inactive.');
  const addon = combo && state.services.find(item => item.id === service.addon && item.active);
  require(!combo || addon, 'This add-on is unavailable.');
  return { ...service, addonId: addon?.id || null, label: addon ? service.name + ' + ' + addon.name : service.name,
    duration: service.duration + (addon?.duration || 0), amount: Math.max(0, round(service.price + (addon ? addon.price - (service.discount || 0) : 0))) };
}

export function slots(state, { serviceId, combo, date, staffId, exclude, preferred }, now = Date.now()) {
  require(goodDate(date), 'Choose a valid appointment date.');
  const service = getService(state, serviceId, combo);
  const weekday = weekdayOf(date);
  const hours = hoursOn(state, date);
  if (hours.off) return [];
  const staff = state.staff.filter(member => (!staffId || member.id === staffId) && member.services.includes(serviceId)
    && (!service.addonId || member.services.includes(service.addonId)) && !member.daysOff.includes(weekday));
  staff.sort((a, b) => Number(b.id === preferred) - Number(a.id === preferred));
  const busy = [...state.appointments.filter(item => item.status !== 'Cancelled' && item.id !== exclude), ...state.blocks].filter(item => item.date === date);
  const result = [];
  for (let start = minutes(hours.open); start + service.duration <= minutes(hours.close); start += state.settings.step) {
    const end = start + service.duration;
    if (instantIn(state, date, clock(start)) <= now + 30 * 60000) continue;
    for (const member of staff) {
      if (!busy.some(item => item.staffId === member.id && minutes(item.start) < end && minutes(item.end) > start)) {
        result.push({ start: clock(start), end: clock(end), staffId: member.id, staff: member.name });
      }
    }
  }
  return result;
}

function customer(state, input, now) {
  const phone = phoneOf(input.phone, state.settings.country);
  let person = state.customers.find(item => item.phone === phone);
  if (!person) {
    person = { id: id(), phone, name: '', birthday: '', tags: '', notes: '', preferredStaff: '', email: '', channel: '', consent: false };
    state.customers.push(person);
  }
  for (const field of ['name', 'tags', 'notes', 'preferredStaff']) {
    if (input[field] !== undefined) person[field] = text(input[field], field === 'notes' ? 700 : 120);
  }
  if (input.birthday !== undefined) {
    const value = text(input.birthday, 5);
    require(value === '' || (/^\d\d-\d\d$/.test(value) && goodDate('2000-' + value.split('-').reverse().join('-'))), 'Use DD-MM for birthday.');
    person.birthday = value;
  }
  if (input.email !== undefined) {
    const value = text(input.email);
    require(value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), 'Enter a valid email address.');
    person.email = value;
  }
  if (input.channel !== undefined) {
    require(input.channel === '' || countryOf(state).channels.includes(input.channel), 'Choose how to send messages.');
    require(input.channel !== 'email' || person.email, 'Enter an email address to send messages by email.');
    person.channel = input.channel;
  }
  // consentAt stays empty until a client has been asked, so "not asked" and "said no" can be told apart.
  const method = Object.hasOwn(CONSENT_METHODS, input.consentMethod ?? '') ? input.consentMethod : '';
  if (typeof input.consent === 'boolean' && (input.consent !== person.consent || (!input.consent && !person.consentAt) || (input.consent && method && method !== person.consentMethod))) {
    require(!input.consent || state.settings.country !== 'US' || WRITTEN.includes(method), 'US offers need written consent. Choose how the client agreed in writing.');
    person.consent = input.consent;
    person.consentAt = now;
    person.consentMethod = method;
    person.consentLog = [...(person.consentLog || []), { at: now, consent: input.consent, method }].slice(-20);
    if (!input.consent) {
      delete person.offer;
      for (const message of state.messages) {
        if (message.customerId === person.id && message.marketing && message.status === 'Queued') message.status = 'Suppressed';
      }
    }
  }
  return person;
}

const amountText = (state, amount) => {
  const { locale, currency, decimals } = countryOf(state);
  return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(amount);
};
const dateText = (state, date) => new Intl.DateTimeFormat(countryOf(state).locale, { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date + 'T12:00:00Z'));
const timeText = time => ((Number(time.slice(0, 2)) + 11) % 12 + 1) + time.slice(2) + (time < '12:00' ? ' AM' : ' PM');
const whenText = (state, date, time) => dateText(state, date) + ' at ' + timeText(time);

const STOP = ' Reply STOP to opt out.';
const wording = {
  missed: state => 'Hi! We missed your call at ' + state.settings.salon + '. Would you like to book an appointment?',
  confirmed: (state, name, service, item) => name + ', your ' + service + ' at ' + state.settings.salon + ' is confirmed for ' + whenText(state, item.date, item.start) + '. ' + amountText(state, item.amount) + '.' +
    (state.settings.maps ? ' Directions: ' + state.settings.maps : ''),
  reminder: (state, name, service, item, prep) => name + ', a reminder of your ' + service + ' at ' + state.settings.salon + ' on ' + whenText(state, item.date, item.start) + '.' + (prep ? ' ' + prep : ''),
  waitlist: (state, date, start) => 'A slot opened on ' + whenText(state, date, start) + '. Would you like it?',
  due: (name, service) => name + ', your ' + service + ' is due. Would you like to book?',
  winback: (state, name) => 'We miss you at ' + state.settings.salon + ', ' + name + '! Use ' + state.settings.winbackCode + ' for ' + amountText(state, state.settings.winbackDiscount) + ' off this week.',
  birthday: (state, name) => 'Happy birthday, ' + name + '! ' + state.settings.salon + ' wishes you a lovely year. Enjoy ' + amountText(state, state.settings.birthdayDiscount) + ' off this month with ' + state.settings.birthdayCode + '.',
  campaign: item => (item.message || item.name + '.') + (item.code ? ' Use ' + item.code + ' when booking.' : ''),
  review: state => 'How was your visit? Reply with a rating from 1 to 5.' + (state.settings.review ? ' You can also share a public review: ' + state.settings.review : '')
};

// Sample texts for "Preview message", built from the same wording that is sent.
export function previews(state, now = Date.now()) {
  const service = state.services.find(item => item.active) || { name: 'Haircut', price: 0 };
  const sample = { date: dateAfter(dayIn(state, now), 1), start: '15:00', amount: service.price };
  return {
    booking: [['After a missed call', wording.missed(state)], ['Booking confirmed', wording.confirmed(state, 'Asha', service.name, sample)]],
    reminders: [['Appointment reminder', wording.reminder(state, 'Asha', service.name, sample, service.prep)], ['Waitlist offer', wording.waitlist(state, sample.date, sample.start)]],
    winback: [['Service due', wording.due('Asha', service.name)], ['Win-back offer', wording.winback(state, 'Asha') + STOP]],
    campaigns: [['Campaign', wording.campaign({ message: 'Your campaign message appears here.', code: 'CODE' }) + STOP], ['Birthday offer', wording.birthday(state, 'Asha') + STOP], ['Review request', wording.review(state)]]
  };
}

const marketing = new Set(['winback', 'festival_offer', 'birthday_offer']);
export function note(state, kind, customerId, message, key, now, extra = {}) {
  if (state.messages.some(item => item.key === key)) return false;
  const workflow = Object.keys(WORKFLOWS).find(name => WORKFLOWS[name].includes(kind));
  if (workflow && !enabled(state, workflow)) return false;
  const person = state.customers.find(item => item.id === customerId);
  if (marketing.has(kind) || extra.marketing) {
    if (!canMarket(state, person)) return false;
    const month = dayIn(state, now).slice(0, 7);
    const count = state.messages.filter(item => item.customerId === customerId && item.marketing && !['Suppressed', 'Not sent'].includes(item.status) && dayIn(state, item.at).slice(0, 7) === month).length;
    if (count >= state.settings.cap) return false;
    message += STOP;
  }
  const internal = ['waitlist_joined','review_received','opt_out'].includes(kind);
  const phone = extra.owner ? state.settings.owner : person?.phone;
  const wanted = extra.channel || (!extra.owner && person?.channel) || state.settings.channel;
  const channel = wanted === 'email' && (extra.owner || !person?.email) ? countryOf(state).channels[0] : wanted;
  // Without a destination (for example, no owner number configured) the message is recorded as skipped instead of waiting in the queue forever.
  const status = internal ? 'Recorded' : !phone && channel !== 'calendar' ? 'Skipped' : state.settings.demo ? 'Simulated' : 'Queued';
  state.messages.push({ id: id(), key, kind, customerId, text: message, at: now, phone, ...(channel === 'email' ? { email: person.email } : {}), status,
    marketing: marketing.has(kind) || !!extra.marketing, ...extra, channel });
  return true;
}

// A queued message is only worth sending while it is still true. A reminder for a visit that is over must never go out.
const HOUR = 3600000;
export function outdated(state, message, now) {
  if (message.channel === 'calendar') return false;
  if (message.kind === 'appt_reminder') {
    const [, bookingId, date, hour, minute] = message.key.split(':');
    const item = state.appointments.find(item => item.id === bookingId);
    return item?.status !== 'Booked' || item.date !== date || item.start !== hour + ':' + minute || instantIn(state, item.date, item.start) <= now;
  }
  if (['booking_confirmed', 'booking_rescheduled', 'owner_booking'].includes(message.kind) && message.appointmentId) {
    const item = state.appointments.find(item => item.id === message.appointmentId);
    return !item || item.status === 'Cancelled' || instantIn(state, item.date, item.start) <= now;
  }
  const limit = message.kind === 'waitlist_offer' ? HOUR / 2 : ['chat_reply', 'missed_call'].includes(message.kind) ? 24 * HOUR : 7 * 24 * HOUR;
  return now - message.at >= limit;
}
export function expireMessages(state, now = Date.now()) {
  let changed = 0;
  for (const message of state.messages) if (message.status === 'Queued' && outdated(state, message, now)) { message.status = 'Not sent'; changed++; }
  return changed;
}

const label = (state, item) => [item.serviceId, item.addonId].filter(Boolean).map(key => state.services.find(service => service.id === key)?.name).filter(Boolean).join(' + ');
const conversation = (state, person, message, options = []) => ({ message, options });
const option = (id, label) => ({ id, label });
export function book(state, input, now) {
  const person = input.customerId ? row(state.customers, input.customerId, 'Client not found.') : customer(state, input, now);
  require(person.name, 'Enter the client’s name.');
  const service = getService(state, input.serviceId, input.combo);
  const slot = slots(state, { ...input, preferred: person.preferredStaff }, now).find(item => item.start === input.start);
  require(slot, 'That time is no longer available. Choose another slot.');
  const offer = canMarket(state, person) && person.offer?.expires >= dayIn(state, now) ? person.offer : null;
  const requested = SOURCES.includes(input.source) ? input.source : 'Walk-in';
  const source = offer && ['WhatsApp', 'Missed call', 'Win-back', 'Campaign'].includes(requested) ? offer.source : requested;
  const applied = offer && source === offer.source ? offer : null;
  const appointment = { id: id(), customerId: person.id, serviceId: service.id, combo: !!input.combo, addonId: service.addonId, duration: service.duration,
    amount: Math.max(0, round(service.amount - (applied?.discount || 0))), source, code: applied?.code || '', date: input.date, ...slot, notes: text(input.notes, 500), status: 'Booked' };
  if (applied) delete person.offer;
  state.appointments.push(appointment);
  if (input.source === 'Missed call') {
    const call = [...state.calls].reverse().find(item => item.customerId === person.id && !item.booked && now - item.at < 86400000);
    if (call) call.booked = appointment.id;
  }
  const message = wording.confirmed(state, person.name, service.label, appointment);
  note(state, 'booking_confirmed', person.id, message, 'booking:' + appointment.id, now, { appointmentId: appointment.id });
  note(state, 'owner_booking', person.id, message, 'owner-booking:' + appointment.id, now, { owner: true, appointmentId: appointment.id });
  calendar(state, appointment, 'upsert', now);
  return appointment;
}

function calendar(state, appointment, operation, now) {
  const member = state.staff.find(item => item.id === appointment.staffId);
  if (!member?.calendarId) return;
  const person = state.customers.find(item => item.id === appointment.customerId);
  // Notes can hold private details such as allergies, so they stay in the app.
  const { notes, ...event } = appointment;
  note(state, 'calendar_' + operation, person.id, '', 'calendar:' + id(), now, { channel: 'calendar', calendarId: member.calendarId,
    appointment: { ...event, eventId: appointment.id.replaceAll('-', ''), title: person.name + ' · ' + label(state, appointment), phone: person.phone } });
}

function offerWaitlist(state, appointment, now) {
  if (!enabled(state, 'reminders')) return;
  if (instantIn(state, appointment.date, appointment.start) - now < 3600000) {
    note(state, 'owner_waitlist', appointment.customerId, 'A near-term slot opened at ' + timeText(appointment.start) + '.', 'near:' + appointment.id, now, { owner: true });
    return;
  }
  if (state.waitlist.some(item => item.offer?.appointmentId === appointment.id && item.status === 'Offered')) return;
  const eligible = state.waitlist.filter(item => item.status === 'Waiting' && item.date === appointment.date && item.from <= appointment.start && item.to > appointment.start && !item.tried?.includes(appointment.id))
    .filter(item => state.services.find(service => service.id === item.serviceId)?.active)
    .filter(item => {
      if (item.combo && !state.services.find(service => service.id === state.services.find(main => main.id === item.serviceId)?.addon)?.active) return false;
      const service = getService(state, item.serviceId, item.combo);
      return service.duration <= appointment.duration && minutes(appointment.start) + service.duration <= minutes(item.to)
        && slots(state, { ...item, staffId: appointment.staffId }, now).some(slot => slot.start === appointment.start);
    }).slice(0, 3);
  for (const item of eligible) {
    item.status = 'Offered';
    item.tried = [...(item.tried || []), appointment.id];
    item.offer = { appointmentId: appointment.id, start: appointment.start, staffId: appointment.staffId, expires: now + 30 * 60000 };
    note(state, 'waitlist_offer', item.customerId, wording.waitlist(state, item.date, appointment.start), 'waitlist:' + appointment.id + ':' + item.id, now,
      { buttons: [option('accept:' + item.id, 'Accept slot'), option('decline:' + item.id, 'Decline')] });
  }
}

function joinWaitlist(state, input, now) {
  getService(state, input.serviceId, input.combo);
  require(goodDate(input.date) && input.date >= dayIn(state, now) && goodTime(input.from) && goodTime(input.to) && input.from < input.to, 'Select a valid waitlist date and time range.');
  const person = input.customerId ? row(state.customers, input.customerId, 'Client not found.') : customer(state, input, now);
  require(person.name, 'Enter the client’s name.');
  const existing = state.waitlist.find(item => item.customerId === person.id && item.serviceId === input.serviceId && item.combo === !!input.combo && item.date === input.date && item.from === input.from && item.to === input.to && ['Waiting', 'Offered'].includes(item.status));
  if (existing) return existing;
  const item = { id: id(), customerId: person.id, serviceId: input.serviceId, combo: !!input.combo, date: input.date, from: input.from, to: input.to, status: 'Waiting' };
  state.waitlist.push(item);
  note(state, 'waitlist_joined', person.id, person.name + ' joined the waitlist.', 'joined:' + item.id, now);
  return item;
}

function waitlistReply(state, item, accepted, now) {
  require(item.status === 'Offered' && item.offer?.expires > now, 'This waitlist offer has expired.');
  const { appointmentId, staffId, start } = item.offer;
  const released = row(state.appointments, appointmentId, 'Original appointment not found.');
  if (!accepted) {
    item.status = 'Waiting';
    offerWaitlist(state, released, now);
    return 'Thanks for letting us know. You’re still on the waitlist.';
  }
  const appointment = book(state, { ...item, staffId, start, source: 'Waitlist' }, now);
  item.status = 'Booked';
  for (const other of state.waitlist.filter(other => other.status === 'Offered' && other.offer?.appointmentId === appointmentId)) {
    other.status = 'Waiting';
    note(state, 'waitlist_filled', other.customerId, 'That slot has been taken. You’re still on the waitlist.', 'filled:' + appointmentId + ':' + other.id, now);
  }
  return 'Your appointment is confirmed for ' + whenText(state, appointment.date, appointment.start) + '.';
}

function changeStatus(state, appointment, status, now) {
  require(appointment.status === 'Booked' && ['Done', 'Cancelled', 'No-show'].includes(status), 'This appointment cannot be updated.');
  appointment.status = status;
  // Visits are often marked done days later; the visit itself decides when it ended.
  if (status === 'Done') appointment.completedAt = Math.min(now, instantIn(state, appointment.date, appointment.end));
  if (status === 'Cancelled') {
    calendar(state, appointment, 'delete', now);
    note(state, 'booking_cancelled', appointment.customerId, 'Your booking for ' + whenText(state, appointment.date, appointment.start) + ' was cancelled.', 'cancel:' + appointment.id, now);
    offerWaitlist(state, appointment, now);
  }
  return appointment;
}

function reschedule(state, appointment, input, now) {
  require(appointment.status === 'Booked', 'This appointment cannot be rescheduled.');
  const slot = slots(state, { ...appointment, date: input.date, staffId: appointment.staffId, exclude: appointment.id }, now).find(item => item.start === input.start);
  require(slot, 'That time is no longer available.');
  Object.assign(appointment, slot, { date: input.date, reminded: {}, attending: false });
  calendar(state, appointment, 'upsert', now);
  note(state, 'booking_rescheduled', appointment.customerId, 'Your booking moved to ' + whenText(state, appointment.date, appointment.start) + '.', 'shift:' + id(), now, { appointmentId: appointment.id });
  return appointment;
}

export function metrics(state, start, end = '9999-12-31', staffId = '') {
  const records = state.appointments.filter(item => item.date >= start && item.date <= end && (!staffId || item.staffId === staffId));
  const active = records.filter(item => ['Booked','Done'].includes(item.status));
  const done = active.filter(item => item.status === 'Done');
  const visits = Object.values(done.reduce((result, item) => ({ ...result, [item.customerId]: (result[item.customerId] || 0) + 1 }), {}));
  const calls = state.calls.filter(item => dayIn(state, item.at) >= start && dayIn(state, item.at) <= end);
  const count = (items, key) => items.reduce((result, item) => ({ ...result, [item[key]]: (result[item[key]] || 0) + 1 }), {});
  // The same bookings feed "Booking sources" and the missed-call tile. Bookings entered by hand as "Missed call" have no logged call, so each counts as one.
  const callBookings = active.filter(item => item.source === 'Missed call');
  const logged = new Set(calls.map(call => call.booked).filter(Boolean));
  const unlogged = callBookings.filter(item => !logged.has(item.id)).length;
  const ratings = done.filter(item => item.rating);
  return { appointments: active.length, revenue: done.reduce((sum, item) => sum + item.amount, 0), calls: calls.length + unlogged, fromCalls: callBookings.length,
    combo: active.filter(item => item.combo).length, waitlist: active.filter(item => item.source === 'Waitlist').length, repeat: visits.filter(value => value > 1).length,
    visited: visits.length, noShow: records.filter(item => item.status === 'No-show').length, reviews: ratings.length,
    average: ratings.length ? (ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length).toFixed(1) : '—',
    due: active.filter(item => item.source === 'Due reminder').length, winback: active.filter(item => item.source === 'Win-back').length,
    sources: count(active, 'source'), services: count(active, 'serviceId') };
}

export function run(state, now = Date.now(), manual = false) {
  const today = dayIn(state, now);
  const localHour = hourIn(state, now);
  expireMessages(state, now);
  const awake = manual || (localHour >= QUIET_END && localHour < QUIET_START);
  const created = state.messages.length;
  for (const item of state.waitlist.filter(item => ['Waiting', 'Offered'].includes(item.status) && item.date < today)) item.status = 'Expired';
  for (const item of state.waitlist.filter(item => item.status === 'Offered' && item.offer.expires <= now)) item.status = 'Waiting';
  const releasedIds = new Set(state.waitlist.filter(item => item.offer?.expires <= now).map(item => item.offer.appointmentId));
  for (const appointment of state.appointments.filter(item => item.status === 'Cancelled' && releasedIds.has(item.id) && instantIn(state, item.date, item.start) > now)) offerWaitlist(state, appointment, now);
  for (const appointment of state.appointments) {
    if (appointment.status === 'Booked') {
      const remaining = instantIn(state, appointment.date, appointment.start) - now;
      const window = appointment.date === dateAfter(today, 1) && awake ? 'tomorrow' : remaining > 0 && remaining <= 7200000 ? 'today' : '';
      if (window) {
        const prep = state.services.find(service => service.id === appointment.serviceId)?.prep || '';
        note(state, 'appt_reminder', appointment.customerId, wording.reminder(state, state.customers.find(item => item.id === appointment.customerId)?.name || 'Hi', label(state, appointment), appointment, prep),
          'reminder:' + appointment.id + ':' + appointment.date + ':' + appointment.start + ':' + window, now, { appointmentId: appointment.id, buttons: [
            option('attend:' + appointment.id, 'I’ll be there'), option('move:' + appointment.id, 'Reschedule'), option('cancel:' + appointment.id, 'Cancel') ] });
      }
    }
    if (appointment.status === 'Done' && !appointment.seeded && appointment.completedAt + 7200000 <= now && now - appointment.completedAt < 3 * 86400000 && !appointment.rating) {
      const recent = state.messages.some(item => item.kind === 'review_request' && item.customerId === appointment.customerId && (item.appointmentId === appointment.id || now - item.at < 90 * 86400000));
      if (!recent) {
        note(state, 'review_request', appointment.customerId, wording.review(state),
          'review:' + appointment.id, now, { appointmentId: appointment.id });
      }
    }
  }
  const lastDone = new Map();
  const upcoming = new Set();
  for (const item of state.appointments) {
    if (item.status === 'Done' && (!lastDone.has(item.customerId) || (item.date + item.start).localeCompare(lastDone.get(item.customerId).date + lastDone.get(item.customerId).start) > 0)) lastDone.set(item.customerId, item);
    if (item.status === 'Booked' && instantIn(state, item.date, item.start) > now) upcoming.add(item.customerId);
  }
  const s = state.settings;
  for (const person of state.customers) {
    const last = lastDone.get(person.id);
    const future = upcoming.has(person.id);
    if (last && !future && awake && (manual || localHour >= 11)) {
      const service = state.services.find(item => item.id === last.serviceId);
      if (service?.active && service.repeat && today >= dateAfter(last.date, service.repeat)) {
        note(state, 'service_due', person.id, wording.due(person.name, service.name), 'due:' + last.id, now, { buttons: [option('due-book', 'Book appointment')] });
      }
      const milestone = today >= dateAfter(last.date, 90) ? 90 : today >= dateAfter(last.date, state.settings.winback) ? state.settings.winback : 0;
      if (milestone && today <= dateAfter(last.date, 96)) {
        if (note(state, 'winback', person.id, wording.winback(state, person.name), 'winback:' + last.id + ':' + milestone, now,
          { buttons: [option('winback-book', 'Book appointment')] })) person.offer = { code: s.winbackCode, discount: s.winbackDiscount, expires: dateAfter(today, 7), source: 'Win-back' };
      }
    }
    if (awake && person.birthday === today.slice(5).split('-').reverse().join('-')) {
      if (note(state, 'birthday_offer', person.id, wording.birthday(state, person.name), 'birthday:' + person.id + ':' + today, now,
        { buttons: [option('campaign-book', 'Book appointment')] })) person.offer = { code: s.birthdayCode, discount: s.birthdayDiscount, expires: dateAfter(today, 30), source: 'Campaign' };
    }
  }
  for (const campaign of state.campaigns.filter(item => item.status === 'Scheduled' && item.date <= today && awake)) {
    if (!enabled(state, 'campaigns')) { campaign.status = 'Not sent'; continue; }
    campaign.recipients = 0;
    for (const person of state.customers.filter(person => campaign.segment === 'all' || person.tags.toLowerCase().split(',').some(tag => tag.trim() === campaign.segment))) {
      if (note(state, campaign.template, person.id, wording.campaign(campaign),
        'campaign:' + campaign.id + ':' + person.id, now, { marketing: true, buttons: [option('campaign-book', 'Book appointment')] })) {
        campaign.recipients++;
        if (campaign.code) person.offer = { code: campaign.code, discount: campaign.discount, expires: dateAfter(today, 14), source: 'Campaign' };
      }
    }
    campaign.status = 'Processed';
  }
  if (state.settings.owner && weekdayOf(today) === 1 && localHour >= 10) {
    const report = metrics(state, dateAfter(today, -7), dateAfter(today, -1));
    note(state, 'weekly_report', null, 'Last week: ' + report.calls + ' missed calls, ' + report.fromCalls + ' call bookings, ' + report.appointments + ' appointments, ' +
      amountText(state, report.revenue) + ' revenue, ' + report.combo + ' combos, ' + report.waitlist + ' waitlist fills, ' + report.due + ' due bookings, ' + report.winback +
      ' win-backs, ' + report.noShow + ' no-shows and ' + report.reviews + ' ratings (' + report.average + ').', 'weekly:' + today, now, { owner: true });
  }
  return state.messages.length - created;
}

export function missedCall(state, input, now) {
  const person = customer(state, { phone: input.phone || input.CallFrom }, now);
  const call = { id: id(), customerId: person.id, at: now, sent: false, providerId: text(input.callId || input.CallSid) };
  if (call.providerId && state.calls.some(item => item.providerId === call.providerId)) return { duplicate: true };
  state.calls.push(call);
  if (person.lastMissed && now - person.lastMissed < 600000) return { duplicate: true };
  person.lastMissed = now;
  call.sent = note(state, 'missed_call', person.id, wording.missed(state), 'call:' + call.id, now,
    { buttons: [option('book', 'Book appointment'), option('callback', 'Request a callback')] });
  return { duplicate: false, call };
}

export function chat(state, input, now) {
  const person = customer(state, { phone: input.phone }, now);
  if (input.messageId && state.messages.some(item => item.key === 'in:' + input.messageId)) return { duplicate: true };
  person.whatsappAt = now;
  const choice = text(input.choice || input.text, 700);
  const lower = choice.toLowerCase();
  const sessions = state.sessions;
  let session = sessions[person.id] || {};
  const reply = (message, options = [], deliver = true) => {
    sessions[person.id] = session;
    if (input.messageId) note(state, 'inbound', person.id, choice, 'in:' + input.messageId, now, { status: 'Recorded' });
    if (deliver) note(state, 'chat_reply', person.id, message, 'chat:' + id(), now, { buttons: options, channel: input.channel === 'sms' ? 'sms' : 'whatsapp' });
    return conversation(state, person, message, options);
  };
  if (lower === 'stop') {
    customer(state, { phone: person.phone, consent: false, consentMethod: 'message' }, now);
    note(state, 'opt_out', person.id, 'Marketing opt-out recorded.', 'stop:' + id(), now);
    return reply('You’re unsubscribed from offers. Appointment updates will continue.');
  }
  if (lower === 'start offers') {
    customer(state, { phone: person.phone, consent: true, consentMethod: 'message' }, now);
    return reply('You’re subscribed to offers from ' + state.settings.salon + '. Reply STOP anytime to unsubscribe.');
  }
  if (choice === 'callback') {
    note(state, 'owner_callback', person.id, (person.name || person.phone) + ' requested a callback.', 'callback:' + id(), now, { owner: true });
    return reply('The ' + state.settings.salon + ' team has been notified and will call you back soon.');
  }
  const [action, target] = splitChoice(choice);
  if (['accept','decline'].includes(action)) {
    const item = row(state.waitlist.filter(item => item.customerId === person.id), target, 'Waitlist offer not found.');
    if (item.status !== 'Offered' || item.offer?.expires <= now) return reply('This offer has closed. You can still request another appointment.', [option('book', 'Book appointment')]);
    if (action === 'accept' && !slots(state, { ...item, staffId: item.offer.staffId }, now).some(slot => slot.start === item.offer.start)) {
      item.status = 'Waiting';
      return reply('That slot has already been taken. You’re still on the waitlist.');
    }
    return reply(waitlistReply(state, item, action === 'accept', now), [], action === 'decline');
  }
  if (['attend','move','cancel'].includes(action) && target) {
    const item = row(state.appointments.filter(item => item.customerId === person.id), target, 'Booking not found.');
    if (item.status !== 'Booked') return reply('This appointment is already ' + item.status.toLowerCase() + '.');
    if (action === 'attend') {
      item.attending = true;
      return reply('Thanks, we’ll see you at your appointment!');
    }
    if (action === 'cancel') {
      changeStatus(state, item, 'Cancelled', now);
      return reply('Your appointment was cancelled.', [], false);
    }
    session = { step: 'date', serviceId: item.serviceId, combo: item.combo, appointmentId: item.id, staffId: item.staffId };
    return reply('Choose a new appointment date.', dateOptions(state, now));
  }
  if (/^[1-5]$/.test(choice) && (!session.step || session.step === 'feedback')) {
    const request = [...state.messages].reverse().find(item => item.kind === 'review_request' && item.customerId === person.id && now - item.at < 7 * 86400000 && ['Simulated', 'Sent'].includes(item.status));
    const appointment = state.appointments.find(item => item.id === request?.appointmentId && !item.rating);
    if (appointment) {
      appointment.rating = Number(choice);
      if (appointment.rating >= 4) return reply('Thank you for rating your visit!');
      note(state, 'owner_feedback', person.id, person.name + ' rated their visit ' + choice + '/5.', 'rating:' + appointment.id, now, { owner: true });
      session = { step: 'feedback', appointmentId: appointment.id };
      return reply('Thank you for letting us know. What could we improve?');
    }
  }
  if (['hi','hello','book','due-book','winback-book','campaign-book'].includes(lower)) {
    const source = ({ 'due-book': 'Due reminder', 'winback-book': 'Win-back', 'campaign-book': 'Campaign' })[lower] ||
      (person.lastMissed && now - person.lastMissed < 86400000 ? 'Missed call' : 'WhatsApp');
    session = { step: 'category', source };
    const categories = [...new Set(state.services.filter(service => service.active).map(service => service.category))];
    return reply('Welcome to ' + state.settings.salon + '! Choose a service category.', categories.map(category => option('category:' + category, category)));
  }
  if (session.step === 'feedback') {
    note(state, 'owner_feedback', person.id, person.name + ': ' + choice, 'feedback:' + session.appointmentId, now, { owner: true });
    session = {};
    return reply('Thanks for sharing your feedback.');
  }
  if (session.step === 'category' && action === 'category') {
    session.step = 'service';
    session.category = target;
    return reply('Choose a service.', state.services.filter(item => item.active && item.category === target).map(item => option('service:' + item.id, item.name + ' · ' + amountText(state, item.price))));
  }
  if (session.step === 'service' && action === 'service') {
    const main = getService(state, target, false);
    require(main.category === session.category, 'Choose a service from the selected category.');
    session.serviceId = target;
    session.combo = false;
    if (state.services.some(item => item.id === main.addon && item.active)) {
      const combo = getService(state, target, true);
      session.step = 'combo';
      return reply('Try ' + combo.label + ' for ' + amountText(state, combo.amount) + '. Save ' + amountText(state, main.discount || 0) + '.', [option('combo', 'Yes, add it'), option('single', 'Only ' + main.name)]);
    }
    session.step = 'date';
    return reply('Choose a day.', dateOptions(state, now));
  }
  if (session.step === 'combo' && ['combo','single'].includes(choice)) {
    session.combo = choice === 'combo';
    session.step = 'date';
    return reply('Choose a day.', dateOptions(state, now));
  }
  if (['date','slot'].includes(session.step) && action === 'date') {
    session.date = target;
    const available = slots(state, { ...session, exclude: session.appointmentId, preferred: person.preferredStaff }, now);
    session.step = 'slot';
    const unique = [...new Map(available.map(slot => [slot.start, slot])).keys()].slice(0, 8);
    const options = unique.map(start => option('slot:' + start, timeText(start)));
    if (!session.appointmentId) options.push(option('waitlist', 'Join the waitlist'));
    options.push(option('dates', 'Choose another day'));
    return reply(unique.length ? 'Choose an available time.' : 'There are no available times that day.', options);
  }
  if (session.step === 'slot' && choice === 'dates') {
    session.step = 'date';
    return reply('Choose a day.', dateOptions(state, now));
  }
  if (session.step === 'slot' && (action === 'slot' || choice === 'waitlist')) {
    if (choice === 'waitlist' && session.appointmentId) return reply('Choose a new day.', dateOptions(state, now));
    session.start = choice.slice(5);
    session.waitlist = choice === 'waitlist';
    if (!person.name && !session.appointmentId) {
      session.step = 'name';
      return reply('What name should we use for your booking?');
    }
    return finishChat();
  }
  if (session.step === 'name') {
    if (choice.length < 2) return reply('Please share the name for your booking.');
    customer(state, { phone: person.phone, name: choice }, now);
    return finishChat();
  }
  return reply('Send Hi to start booking, or reply STOP to unsubscribe from offers.', [option('book', 'Book appointment')]);

  function finishChat() {
    if (session.waitlist) {
      joinWaitlist(state, { ...session, customerId: person.id, from: hoursOn(state, session.date).open, to: hoursOn(state, session.date).close }, now);
      session = {};
      return reply('You’re on the waitlist. We’ll let you know when a matching slot opens.');
    }
    const available = slots(state, { ...session, exclude: session.appointmentId, preferred: person.preferredStaff }, now).some(item => item.start === session.start);
    if (!available) {
      session.step = 'date';
      return reply('That time just became unavailable. Please choose another day or time.', dateOptions(state, now));
    }
    const appointment = session.appointmentId
      ? reschedule(state, row(state.appointments, session.appointmentId, 'Booking not found.'), session, now)
      : book(state, { ...session, customerId: person.id }, now);
    session = {};
    return reply('Confirmed for ' + whenText(state, appointment.date, appointment.start) + '. Total ' + amountText(state, appointment.amount) + '.', [], false);
  }
}

function dateOptions(state, now) {
  return ['Today','Tomorrow','Day after tomorrow'].map((name, index) => option('date:' + dateAfter(dayIn(state, now), index), name));
}

export function action(state, input, now = Date.now()) {
  switch (input.type) {
    case 'book': return book(state, input, now);
    case 'status': return changeStatus(state, row(state.appointments, input.id, 'Appointment not found.'), input.status, now);
    case 'reschedule': return reschedule(state, row(state.appointments, input.id, 'Appointment not found.'), input, now);
    case 'customer': return customer(state, input, now);
    case 'waitlist': return joinWaitlist(state, input, now);
    case 'waitlist-reply': return waitlistReply(state, row(state.waitlist, input.id, 'Waitlist entry not found.'), !!input.accepted, now);
    case 'missed-call': return missedCall(state, input, now);
    case 'chat': return chat(state, input, now);
    case 'run': return { created: run(state, now, true) };
    case 'campaign': {
      require(goodDate(input.date) && input.date >= dayIn(state, now) && text(input.name), 'Enter a campaign name and a current or future date.');
      require(Number.isFinite(input.discount) && input.discount >= 0, 'Enter a valid discount.');
      const campaign = { id: id(), name: text(input.name), date: input.date, segment: text(input.segment).toLowerCase() || 'all',
        template: 'festival_offer', message: text(input.message, 300), code: text(input.code, 30).toUpperCase(), discount: input.discount, status: 'Scheduled' };
      state.campaigns.push(campaign);
      return campaign;
    }
    case 'campaign-cancel': {
      const campaign = row(state.campaigns, input.id, 'Campaign not found.');
      require(campaign.status === 'Scheduled', 'Only scheduled campaigns can be cancelled.');
      campaign.status = 'Cancelled';
      return campaign;
    }
    case 'service': {
      require(text(input.name) && text(input.category), 'Enter a service name and category.');
      require([input.price,input.duration,input.repeat,input.discount].every(value => Number.isFinite(value) && value >= 0) && Number.isInteger(input.duration) && input.duration > 0 && input.duration < 720, 'Enter a valid price, duration and repeat interval.');
      let service = input.id ? row(state.services, input.id, 'Service not found.') : null;
      const previousId = service?.id;
      require(!input.addon || (input.addon !== previousId && state.services.some(item => item.id === input.addon)), 'Choose a different add-on.');
      if (!service) {
        service = { id: id() };
        state.services.push(service);
      }
      Object.assign(service, { name: text(input.name), category: text(input.category), price: input.price, duration: input.duration,
        repeat: input.repeat, addon: text(input.addon), discount: input.discount, prep: text(input.prep, 400), active: !!input.active });
      for (const member of state.staff) {
        member.services = member.services.filter(key => key !== service.id);
        if (input.staff?.includes(member.id)) member.services.push(service.id);
      }
      return service;
    }
    case 'staff': {
      require(text(input.name), 'Enter the staff member’s name.');
      const member = input.id ? row(state.staff, input.id, 'Staff member not found.') : { id: id() };
      Object.assign(member, { name: text(input.name), calendarId: text(input.calendarId, 250),
        services: state.services.filter(item => input.services?.includes(item.id)).map(item => item.id),
        daysOff: [...new Set((input.daysOff || []).filter(value => Number.isInteger(value) && value >= 0 && value <= 6))] });
      if (!input.id) state.staff.push(member);
      return member;
    }
    case 'block': {
      row(state.staff, input.staffId, 'Staff member not found.');
      require(goodDate(input.date) && goodTime(input.start) && goodTime(input.end) && input.start < input.end, 'Enter a valid date and time range.');
      const block = { id: id(), staffId: input.staffId, date: input.date, start: input.start, end: input.end, reason: text(input.reason) };
      state.blocks.push(block);
      return block;
    }
    case 'unblock': state.blocks = state.blocks.filter(item => item.id !== input.id); return {};
    case 'template': {
      const kind = BUSINESS_TYPES[input.business];
      require(kind, 'Choose a business type.');
      if (input.replace) for (const service of state.services) service.active = false;
      if (!state.staff.length) state.staff.push({ id: id(), name: 'Owner', services: [], daysOff: [], calendarId: '' });
      let added = 0;
      for (const [index, [name, category, rupees, duration, repeat]] of kind.services.entries()) {
        const price = starterPrice(state.settings.country, input.business, index, rupees);
        let service = state.services.find(item => item.name.toLowerCase() === name.toLowerCase());
        if (!service) {
          service = { id: id(), name, category, price, duration, repeat, addon: '', discount: 0, prep: '' };
          state.services.push(service);
          added++;
        }
        service.active = true;
        for (const member of state.staff) if (!member.services.includes(service.id)) member.services.push(service.id);
      }
      state.settings.business = input.business;
      return { added, total: kind.services.length };
    }
    case 'workflow': {
      require(Object.hasOwn(WORKFLOWS, input.key ?? ''), 'Workflow not found.');
      state.settings.workflows = { ...state.settings.workflows, [input.key]: !!input.on };
      return state.settings.workflows;
    }
    case 'logo': {
      const logo = String(input.logo ?? '');
      require(logo === '' || (logo.length <= 200000 && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(logo)), 'Use a PNG, JPG or WebP image.');
      state.settings.logo = logo;
      return {};
    }
    case 'remove-test-data': {
      const ids = new Set(testClients(state).map(person => person.id));
      state.customers = state.customers.filter(person => !ids.has(person.id));
      for (const key of ['appointments', 'waitlist', 'calls', 'messages']) state[key] = state[key].filter(item => !ids.has(item.customerId));
      for (const key of ids) delete state.sessions[key];
      return { removed: ids.size };
    }
    case 'settings': return updateSettings(state, input);
    default: throw new Error('Unknown action.');
  }
}

export const testClients = state => state.customers.filter(person => person.tags.toLowerCase().split(',').some(tag => ['dummy', 'test'].includes(tag.trim())));

// Each Settings tab sends only its own fields; everything else keeps its current value.
function updateSettings(state, input) {
  const before = state.settings;
  const next = { ...before };
  const country = input.country ?? before.country;
  require(Object.hasOwn(COUNTRIES, country), 'Choose a country.');
  const local = COUNTRIES[country];
  if (country !== before.country) {
    const old = COUNTRIES[before.country].offers;
    Object.assign(next, { country, timezone: Object.keys(local.timezones)[0], channel: local.channels[0] });
    // Offers the owner has edited are kept; untouched defaults switch to the new currency.
    if (Object.keys(old).every(key => before[key] === old[key])) Object.assign(next, local.offers);
    // The same goes for prices: a service still at its starter price moves to the other country's starter price.
    for (const service of state.services) {
      for (const [business, kind] of Object.entries(BUSINESS_TYPES)) {
        const index = kind.services.findIndex(([name, category]) => name === service.name && category === service.category);
        if (index < 0 || service.price !== starterPrice(before.country, business, index, kind.services[index][2])) continue;
        service.price = starterPrice(country, business, index, kind.services[index][2]);
        break;
      }
    }
    for (const person of state.customers) if (!local.channels.includes(person.channel)) person.channel = '';
  }
  if (input.timezone && Object.hasOwn(local.timezones, input.timezone)) next.timezone = input.timezone;
  if (input.channel !== undefined) {
    require(local.channels.includes(input.channel), 'Choose how to send messages.');
    next.channel = input.channel;
  }
  if (input.salon !== undefined) next.salon = text(input.salon);
  require(next.salon, 'Enter a business name.');
  if (input.tagline !== undefined) next.tagline = text(input.tagline, 80);
  if (input.owner !== undefined) next.owner = input.owner ? phoneOf(input.owner, country) : '';
  for (const field of ['review', 'maps']) if (input[field] !== undefined) {
    require(!input[field] || /^https:\/\/[^\s]+$/.test(input[field]), 'Use an HTTPS link.');
    next[field] = text(input[field], 500);
  }
  if (input.business !== undefined) { require(Object.hasOwn(BUSINESS_TYPES, input.business), 'Choose a business type.'); next.business = input.business; }
  if (input.theme !== undefined) { require(THEMES.includes(input.theme), 'Choose a colour theme.'); next.theme = input.theme; }
  if (input.hours !== undefined) {
    require(Array.isArray(input.hours) && input.hours.length === 7, 'Enter hours for each day.');
    next.hours = input.hours.map(item => {
      require(goodTime(item?.open) && goodTime(item?.close) && (item.off || item.open < item.close), 'Closing time must be after opening time on every open day.');
      return { open: item.open, close: item.close, off: !!item.off };
    });
    const openDays = next.hours.filter(item => !item.off);
    require(openDays.length, 'Keep at least one day open.');
    next.open = openDays.map(item => item.open).sort()[0];
    next.close = openDays.map(item => item.close).sort().at(-1);
  }
  const limits = { step: [5, 120], cap: [0, 20], winback: [1, 89], winbackDiscount: [0, 100000], birthdayDiscount: [0, 100000] };
  for (const [field, [min, max]] of Object.entries(limits)) if (input[field] !== undefined) {
    require(Number.isInteger(input[field]) && input[field] >= min && input[field] <= max, 'Check the slot, offer and win-back limits.');
    next[field] = input[field];
  }
  for (const field of ['winbackCode', 'birthdayCode']) if (input[field] !== undefined) {
    require(/^[A-Za-z0-9_-]{3,20}$/.test(input[field]), 'Offer codes use 3–20 letters or numbers.');
    next[field] = input[field].toUpperCase();
  }
  state.settings = next;
  return next;
}
