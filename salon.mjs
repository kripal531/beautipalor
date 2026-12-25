import { randomUUID } from 'node:crypto';

export const day = (time = Date.now()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(time);
export const dateAfter = (date, days) => new Date(Date.parse(date + 'T12:00:00+05:30') + days * 86400000).toISOString().slice(0, 10);
export const instant = (date, time) => Date.parse(date + 'T' + time + ':00+05:30');
export const id = () => randomUUID();
const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const clock = value => [Math.floor(value / 60), value % 60].map(n => String(n).padStart(2, '0')).join(':');
const goodDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') && new Date(instant(date, '12:00')).toJSON()?.slice(0, 10) === date;
const goodTime = time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time ?? '');
const require = (condition, message) => { if (!condition) throw new Error(message); };
const phoneOf = value => {
  const digits = String(value ?? '').replace(/\D/g, '').replace(/^0+(?=\d{10}$)/, '');
  const phone = digits.length === 10 ? '91' + digits : digits;
  require(/^91[6-9]\d{9}$/.test(phone), 'Enter a valid Indian mobile number.');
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
const hourIn = now => Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' }).format(now));
// Customer messages that are not time-critical are only sent during these local hours.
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

export function defaultSettings(demo = false) {
  return { salon: 'Mirava', business: 'salon', theme: 'mocha', tagline: '', open: '10:00', close: '20:00', step: 30, winback: 60, cap: 2, owner: '', review: '', maps: '',
    winbackCode: 'MISSU100', winbackDiscount: 100, birthdayCode: 'BDAY150', birthdayDiscount: 150, demo };
}

// Brings a data file written by an older version up to the current shape without touching existing values.
export function normalize(state) {
  state.settings = { ...defaultSettings(!!state.settings?.demo), ...state.settings };
  // The app was called Beautipalor before; workspaces still on that default name follow the rename.
  if (state.settings.salon === 'Beautipalor') state.settings.salon = 'Mirava';
  for (const key of ['services', 'staff', 'customers', 'appointments', 'waitlist', 'calls', 'campaigns', 'messages', 'blocks']) if (!Array.isArray(state[key])) state[key] = [];
  if (!state.sessions || typeof state.sessions !== 'object') state.sessions = {};
  for (const member of state.staff) { member.services ??= []; member.daysOff ??= []; member.calendarId ??= ''; }
  for (const person of state.customers) { person.tags ??= ''; person.notes ??= ''; person.birthday ??= ''; person.preferredStaff ??= ''; person.consent = !!person.consent; }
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
  if (!demo) return state;
  const people = ['Ananya Sharma','Meera Kapoor','Diya Patel','Ishita Rao','Sana Khan','Kavya Singh','Neha Verma','Pooja Shah','Aditi Bose','Tara Gupta'];
  state.customers = people.map((name, i) => ({ id: 'c' + i, name, phone: '9190000000' + String(i + 10), consent: i % 4 !== 3, tags: i % 3 === 0 ? 'regular, bridal' : 'regular', birthday: '', notes: '', preferredStaff: '', whatsappAt: null }));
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
    duration: service.duration + (addon?.duration || 0), amount: Math.max(0, service.price + (addon ? addon.price - (service.discount || 0) : 0)) };
}

export function slots(state, { serviceId, combo, date, staffId, exclude, preferred }, now = Date.now()) {
  require(goodDate(date), 'Choose a valid appointment date.');
  const service = getService(state, serviceId, combo);
  const weekday = new Date(instant(date, '12:00')).getUTCDay();
  const staff = state.staff.filter(member => (!staffId || member.id === staffId) && member.services.includes(serviceId)
    && (!service.addonId || member.services.includes(service.addonId)) && !member.daysOff.includes(weekday));
  staff.sort((a, b) => Number(b.id === preferred) - Number(a.id === preferred));
  const busy = [...state.appointments.filter(item => item.status !== 'Cancelled' && item.id !== exclude), ...state.blocks].filter(item => item.date === date);
  const result = [];
  for (let start = minutes(state.settings.open); start + service.duration <= minutes(state.settings.close); start += state.settings.step) {
    const end = start + service.duration;
    if (instant(date, clock(start)) <= now + 30 * 60000) continue;
    for (const member of staff) {
      if (!busy.some(item => item.staffId === member.id && minutes(item.start) < end && minutes(item.end) > start)) {
        result.push({ start: clock(start), end: clock(end), staffId: member.id, staff: member.name });
      }
    }
  }
  return result;
}

function customer(state, input, now) {
  const phone = phoneOf(input.phone);
  let person = state.customers.find(item => item.phone === phone);
  if (!person) {
    person = { id: id(), phone, name: '', birthday: '', tags: '', notes: '', preferredStaff: '', consent: false };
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
  if (typeof input.consent === 'boolean' && input.consent !== person.consent) {
    person.consent = input.consent;
    person.consentAt = now;
    if (!input.consent) {
      delete person.offer;
      for (const message of state.messages) {
        if (message.customerId === person.id && message.marketing && message.status === 'Queued') message.status = 'Suppressed';
      }
    }
  }
  return person;
}

const marketing = new Set(['winback', 'festival_offer', 'birthday_offer']);
export function note(state, kind, customerId, message, key, now, extra = {}) {
  if (state.messages.some(item => item.key === key)) return false;
  const person = state.customers.find(item => item.id === customerId);
  if (marketing.has(kind) || extra.marketing) {
    if (!person?.consent) return false;
    const count = state.messages.filter(item => item.customerId === customerId && item.marketing && item.status !== 'Suppressed' && day(item.at).slice(0, 7) === day(now).slice(0, 7)).length;
    if (count >= state.settings.cap) return false;
    message += ' Reply STOP to opt out.';
  }
  const internal = ['waitlist_joined','review_received','opt_out'].includes(kind);
  const phone = extra.owner ? state.settings.owner : person?.phone;
  // Without a destination (for example, no owner number configured) the message is recorded as skipped instead of waiting in the queue forever.
  const status = internal ? 'Recorded' : !phone && extra.channel !== 'calendar' ? 'Skipped' : state.settings.demo ? 'Simulated' : 'Queued';
  state.messages.push({ id: id(), key, kind, customerId, text: message, at: now, phone, status,
    marketing: marketing.has(kind) || !!extra.marketing, ...extra });
  return true;
}

const label = (state, item) => [item.serviceId, item.addonId].filter(Boolean).map(key => state.services.find(service => service.id === key)?.name).filter(Boolean).join(' + ');
const conversation = (state, person, message, options = []) => ({ message, options });
const option = (id, label) => ({ id, label });
const amountText = amount => '₹' + new Intl.NumberFormat('en-IN').format(amount);
export function book(state, input, now) {
  const person = input.customerId ? row(state.customers, input.customerId, 'Customer not found.') : customer(state, input, now);
  require(person.name, 'Enter the customer name.');
  const service = getService(state, input.serviceId, input.combo);
  const slot = slots(state, { ...input, preferred: person.preferredStaff }, now).find(item => item.start === input.start);
  require(slot, 'That time is no longer available. Choose another slot.');
  const offer = person.consent && person.offer?.expires >= day(now) ? person.offer : null;
  const requested = SOURCES.includes(input.source) ? input.source : 'Walk-in';
  const source = offer && ['WhatsApp', 'Missed call', 'Win-back', 'Campaign'].includes(requested) ? offer.source : requested;
  const applied = offer && source === offer.source ? offer : null;
  const appointment = { id: id(), customerId: person.id, serviceId: service.id, combo: !!input.combo, addonId: service.addonId, duration: service.duration,
    amount: Math.max(0, service.amount - (applied?.discount || 0)), source, code: applied?.code || '', date: input.date, ...slot, status: 'Booked' };
  if (applied) delete person.offer;
  state.appointments.push(appointment);
  if (input.source === 'Missed call') {
    const call = [...state.calls].reverse().find(item => item.customerId === person.id && !item.booked && now - item.at < 86400000);
    if (call) call.booked = appointment.id;
  }
  const message = person.name + ', your ' + service.label + ' at ' + state.settings.salon + ' is confirmed for ' + appointment.date + ' at ' + appointment.start + '. ' + amountText(appointment.amount) + '.' + (state.settings.maps ? ' Directions: ' + state.settings.maps : '');
  note(state, 'booking_confirmed', person.id, message, 'booking:' + appointment.id, now, { appointmentId: appointment.id });
  note(state, 'owner_booking', person.id, message, 'owner-booking:' + appointment.id, now, { owner: true, appointmentId: appointment.id });
  calendar(state, appointment, 'upsert', now);
  return appointment;
}

function calendar(state, appointment, operation, now) {
  const member = state.staff.find(item => item.id === appointment.staffId);
  if (!member?.calendarId) return;
  const person = state.customers.find(item => item.id === appointment.customerId);
  note(state, 'calendar_' + operation, person.id, '', 'calendar:' + id(), now, { channel: 'calendar', calendarId: member.calendarId,
    appointment: { ...appointment, eventId: appointment.id.replaceAll('-', ''), title: person.name + ' · ' + label(state, appointment), phone: person.phone } });
}

function offerWaitlist(state, appointment, now) {
  if (instant(appointment.date, appointment.start) - now < 3600000) {
    note(state, 'owner_waitlist', appointment.customerId, 'A near-term slot opened at ' + appointment.start + '.', 'near:' + appointment.id, now, { owner: true });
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
    note(state, 'waitlist_offer', item.customerId, 'A slot opened on ' + item.date + ' at ' + appointment.start + '. Would you like it?', 'waitlist:' + appointment.id + ':' + item.id, now,
      { buttons: [option('accept:' + item.id, 'Accept slot'), option('decline:' + item.id, 'Decline')] });
  }
}

function joinWaitlist(state, input, now) {
  getService(state, input.serviceId, input.combo);
  require(goodDate(input.date) && input.date >= day(now) && goodTime(input.from) && goodTime(input.to) && input.from < input.to, 'Select a valid waitlist date and time range.');
  const person = input.customerId ? row(state.customers, input.customerId, 'Customer not found.') : customer(state, input, now);
  require(person.name, 'Enter the customer name.');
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
  return 'Your appointment is confirmed for ' + appointment.date + ' at ' + appointment.start + '.';
}

function changeStatus(state, appointment, status, now) {
  require(appointment.status === 'Booked' && ['Done', 'Cancelled', 'No-show'].includes(status), 'This appointment cannot be updated.');
  appointment.status = status;
  if (status === 'Done') appointment.completedAt = now;
  if (status === 'Cancelled') {
    calendar(state, appointment, 'delete', now);
    note(state, 'booking_cancelled', appointment.customerId, 'Your booking for ' + appointment.date + ' at ' + appointment.start + ' was cancelled.', 'cancel:' + appointment.id, now);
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
  note(state, 'booking_rescheduled', appointment.customerId, 'Your booking moved to ' + appointment.date + ' at ' + appointment.start + '.', 'shift:' + id(), now);
  return appointment;
}

export function metrics(state, start, end = '9999-12-31', staffId = '') {
  const records = state.appointments.filter(item => item.date >= start && item.date <= end && (!staffId || item.staffId === staffId));
  const active = records.filter(item => ['Booked','Done'].includes(item.status));
  const done = active.filter(item => item.status === 'Done');
  const visits = Object.values(done.reduce((result, item) => ({ ...result, [item.customerId]: (result[item.customerId] || 0) + 1 }), {}));
  const calls = state.calls.filter(item => day(item.at) >= start && day(item.at) <= end);
  const count = (items, key) => items.reduce((result, item) => ({ ...result, [item[key]]: (result[item[key]] || 0) + 1 }), {});
  const matchedCalls = calls.filter(call => call.booked && active.some(item => item.id === call.booked)).length;
  const sampleCalls = state.settings.demo ? active.filter(item => item.seeded && item.source === 'Missed call').length : 0;
  const ratings = done.filter(item => item.rating);
  return { appointments: active.length, revenue: done.reduce((sum, item) => sum + item.amount, 0), calls: calls.length, fromCalls: matchedCalls + sampleCalls,
    combo: active.filter(item => item.combo).length, waitlist: active.filter(item => item.source === 'Waitlist').length, repeat: visits.filter(value => value > 1).length,
    visited: visits.length, noShow: records.filter(item => item.status === 'No-show').length, reviews: ratings.length,
    average: ratings.length ? (ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length).toFixed(1) : '—',
    due: active.filter(item => item.source === 'Due reminder').length, winback: active.filter(item => item.source === 'Win-back').length,
    sources: count(active, 'source'), services: count(active, 'serviceId') };
}

export function run(state, now = Date.now(), manual = false) {
  const today = day(now);
  const localHour = hourIn(now);
  const awake = manual || (localHour >= QUIET_END && localHour < QUIET_START);
  const created = state.messages.length;
  for (const item of state.waitlist.filter(item => ['Waiting', 'Offered'].includes(item.status) && item.date < today)) item.status = 'Expired';
  for (const item of state.waitlist.filter(item => item.status === 'Offered' && item.offer.expires <= now)) item.status = 'Waiting';
  const releasedIds = new Set(state.waitlist.filter(item => item.offer?.expires <= now).map(item => item.offer.appointmentId));
  for (const appointment of state.appointments.filter(item => item.status === 'Cancelled' && releasedIds.has(item.id) && instant(item.date, item.start) > now)) offerWaitlist(state, appointment, now);
  for (const appointment of state.appointments) {
    if (appointment.status === 'Booked') {
      const remaining = instant(appointment.date, appointment.start) - now;
      const window = appointment.date === dateAfter(today, 1) && awake ? 'tomorrow' : remaining > 0 && remaining <= 7200000 ? 'today' : '';
      if (window) {
        const prep = state.services.find(service => service.id === appointment.serviceId)?.prep || '';
        note(state, 'appt_reminder', appointment.customerId, 'Appointment on ' + appointment.date + ' at ' + appointment.start + ' for ' + label(state, appointment) + '. ' + prep,
          'reminder:' + appointment.id + ':' + appointment.date + ':' + appointment.start + ':' + window, now, { buttons: [
            option('attend:' + appointment.id, 'I’ll be there'), option('move:' + appointment.id, 'Reschedule'), option('cancel:' + appointment.id, 'Cancel') ] });
      }
    }
    if (appointment.status === 'Done' && !appointment.seeded && appointment.completedAt + 7200000 <= now && !appointment.rating) {
      const recent = state.messages.some(item => item.kind === 'review_request' && item.customerId === appointment.customerId && (item.appointmentId === appointment.id || now - item.at < 90 * 86400000));
      if (!recent) {
        const reviewLink = state.settings.review ? ' You can also share a public review: ' + state.settings.review : '';
        note(state, 'review_request', appointment.customerId, 'How was your visit? Reply with a rating from 1 to 5.' + reviewLink,
          'review:' + appointment.id, now, { appointmentId: appointment.id });
      }
    }
  }
  const lastDone = new Map();
  const upcoming = new Set();
  for (const item of state.appointments) {
    if (item.status === 'Done' && (!lastDone.has(item.customerId) || (item.date + item.start).localeCompare(lastDone.get(item.customerId).date + lastDone.get(item.customerId).start) > 0)) lastDone.set(item.customerId, item);
    if (item.status === 'Booked' && instant(item.date, item.start) > now) upcoming.add(item.customerId);
  }
  const s = state.settings;
  for (const person of state.customers) {
    const last = lastDone.get(person.id);
    const future = upcoming.has(person.id);
    if (last && !future && awake && (manual || localHour >= 11)) {
      const service = state.services.find(item => item.id === last.serviceId);
      if (service?.active && service.repeat && today >= dateAfter(last.date, service.repeat)) {
        note(state, 'service_due', person.id, person.name + ', your ' + service.name + ' is due. Would you like to book?', 'due:' + last.id, now, { buttons: [option('due-book', 'Book appointment')] });
      }
      const milestone = today >= dateAfter(last.date, 90) ? 90 : today >= dateAfter(last.date, state.settings.winback) ? state.settings.winback : 0;
      if (milestone && today <= dateAfter(last.date, 96)) {
        if (note(state, 'winback', person.id, 'We miss you at ' + s.salon + ', ' + person.name + '! Use ' + s.winbackCode + ' for ' + amountText(s.winbackDiscount) + ' off this week.', 'winback:' + last.id + ':' + milestone, now,
          { buttons: [option('winback-book', 'Book appointment')] })) person.offer = { code: s.winbackCode, discount: s.winbackDiscount, expires: dateAfter(today, 7), source: 'Win-back' };
      }
    }
    if (awake && person.birthday === today.slice(5).split('-').reverse().join('-')) {
      if (note(state, 'birthday_offer', person.id, 'Happy birthday, ' + person.name + '! ' + s.salon + ' wishes you a lovely year. Enjoy ' + amountText(s.birthdayDiscount) + ' off this month with ' + s.birthdayCode + '.', 'birthday:' + person.id + ':' + today, now,
        { buttons: [option('campaign-book', 'Book appointment')] })) person.offer = { code: s.birthdayCode, discount: s.birthdayDiscount, expires: dateAfter(today, 30), source: 'Campaign' };
    }
  }
  for (const campaign of state.campaigns.filter(item => item.status === 'Scheduled' && item.date <= today && awake)) {
    campaign.recipients = 0;
    for (const person of state.customers.filter(person => campaign.segment === 'all' || person.tags.toLowerCase().split(',').some(tag => tag.trim() === campaign.segment))) {
      if (note(state, campaign.template, person.id, campaign.name + (campaign.code ? '. Use ' + campaign.code + ' when booking.' : ''),
        'campaign:' + campaign.id + ':' + person.id, now, { marketing: true, buttons: [option('campaign-book', 'Book appointment')] })) {
        campaign.recipients++;
        if (campaign.code) person.offer = { code: campaign.code, discount: campaign.discount, expires: dateAfter(today, 14), source: 'Campaign' };
      }
    }
    campaign.status = 'Processed';
  }
  if (state.settings.owner && new Date(instant(today, '12:00')).getUTCDay() === 1 && localHour >= 10) {
    const report = metrics(state, dateAfter(today, -7), dateAfter(today, -1));
    note(state, 'weekly_report', null, 'Last week: ' + report.calls + ' missed calls, ' + report.fromCalls + ' call bookings, ' + report.appointments + ' appointments, ' +
      amountText(report.revenue) + ' revenue, ' + report.combo + ' combos, ' + report.waitlist + ' waitlist fills, ' + report.due + ' due bookings, ' + report.winback +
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
  call.sent = note(state, 'missed_call', person.id, 'Hi! We missed your call at ' + state.settings.salon + '. Would you like to book an appointment?', 'call:' + call.id, now,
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
    if (deliver) note(state, 'chat_reply', person.id, message, 'chat:' + id(), now, { buttons: options });
    return conversation(state, person, message, options);
  };
  if (lower === 'stop') {
    customer(state, { phone: person.phone, consent: false }, now);
    note(state, 'opt_out', person.id, 'Marketing opt-out recorded.', 'stop:' + id(), now);
    return reply('You’re unsubscribed from offers. Appointment updates will continue.');
  }
  if (lower === 'start offers') {
    customer(state, { phone: person.phone, consent: true }, now);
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
    return reply('Choose a new appointment date.', dateOptions(now));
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
    return reply('Choose a service.', state.services.filter(item => item.active && item.category === target).map(item => option('service:' + item.id, item.name + ' · ' + amountText(item.price))));
  }
  if (session.step === 'service' && action === 'service') {
    const main = getService(state, target, false);
    require(main.category === session.category, 'Choose a service from the selected category.');
    session.serviceId = target;
    session.combo = false;
    if (state.services.some(item => item.id === main.addon && item.active)) {
      const combo = getService(state, target, true);
      session.step = 'combo';
      return reply('Try ' + combo.label + ' for ' + amountText(combo.amount) + '. Save ' + amountText(main.discount || 0) + '.', [option('combo', 'Yes, add it'), option('single', 'Only ' + main.name)]);
    }
    session.step = 'date';
    return reply('Choose a day.', dateOptions(now));
  }
  if (session.step === 'combo' && ['combo','single'].includes(choice)) {
    session.combo = choice === 'combo';
    session.step = 'date';
    return reply('Choose a day.', dateOptions(now));
  }
  if (['date','slot'].includes(session.step) && action === 'date') {
    session.date = target;
    const available = slots(state, { ...session, exclude: session.appointmentId, preferred: person.preferredStaff }, now);
    session.step = 'slot';
    const unique = [...new Map(available.map(slot => [slot.start, slot])).keys()].slice(0, 8);
    const options = unique.map(start => option('slot:' + start, start));
    if (!session.appointmentId) options.push(option('waitlist', 'Join the waitlist'));
    options.push(option('dates', 'Choose another day'));
    return reply(unique.length ? 'Choose an available time.' : 'There are no available times that day.', options);
  }
  if (session.step === 'slot' && choice === 'dates') {
    session.step = 'date';
    return reply('Choose a day.', dateOptions(now));
  }
  if (session.step === 'slot' && (action === 'slot' || choice === 'waitlist')) {
    if (choice === 'waitlist' && session.appointmentId) return reply('Choose a new day.', dateOptions(now));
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
      joinWaitlist(state, { ...session, customerId: person.id, from: state.settings.open, to: state.settings.close }, now);
      session = {};
      return reply('You’re on the waitlist. We’ll let you know when a matching slot opens.');
    }
    const available = slots(state, { ...session, exclude: session.appointmentId, preferred: person.preferredStaff }, now).some(item => item.start === session.start);
    if (!available) {
      session.step = 'date';
      return reply('That time just became unavailable. Please choose another day or time.', dateOptions(now));
    }
    const appointment = session.appointmentId
      ? reschedule(state, row(state.appointments, session.appointmentId, 'Booking not found.'), session, now)
      : book(state, { ...session, customerId: person.id }, now);
    session = {};
    return reply('Confirmed for ' + appointment.date + ' at ' + appointment.start + '. Total ' + amountText(appointment.amount) + '.', [], false);
  }
}

function dateOptions(now) {
  return ['Today','Tomorrow','Day after tomorrow'].map((name, index) => option('date:' + dateAfter(day(now), index), name));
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
      require(goodDate(input.date) && input.date >= day(now) && text(input.name), 'Enter a campaign name and a current or future date.');
      require(Number.isFinite(input.discount) && input.discount >= 0, 'Enter a valid discount.');
      const campaign = { id: id(), name: text(input.name), date: input.date, segment: text(input.segment).toLowerCase() || 'all',
        template: 'festival_offer', code: text(input.code, 30).toUpperCase(), discount: input.discount, status: 'Scheduled' };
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
      for (const [name, category, price, duration, repeat] of kind.services) {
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
    case 'settings': {
      require(text(input.salon) && goodTime(input.open) && goodTime(input.close) && input.open < input.close, 'Enter a business name and valid opening hours.');
      require(!input.business || BUSINESS_TYPES[input.business], 'Choose a business type.');
      require(!input.theme || THEMES.includes(input.theme), 'Choose a colour theme.');
      for (const field of ['winbackDiscount', 'birthdayDiscount']) require(input[field] === undefined || (Number.isInteger(input[field]) && input[field] >= 0 && input[field] <= 100000), 'Enter a valid offer discount.');
      for (const field of ['winbackCode', 'birthdayCode']) require(input[field] === undefined || /^[A-Za-z0-9_-]{3,20}$/.test(input[field]), 'Offer codes use 3–20 letters or numbers.');
      require(Number.isInteger(input.step) && input.step >= 5 && input.step <= 120 && Number.isInteger(input.cap) && input.cap >= 0 && input.cap <= 20 &&
        Number.isInteger(input.winback) && input.winback > 0 && input.winback < 90, 'Check the slot, campaign and win-back limits.');
      for (const field of ['review', 'maps']) require(!input[field] || /^https:\/\/[^\s]+$/.test(input[field]), 'Use an HTTPS link.');
      Object.assign(state.settings, { salon: text(input.salon), open: input.open, close: input.close, step: input.step, cap: input.cap, winback: input.winback,
        owner: input.owner ? phoneOf(input.owner) : '', review: text(input.review, 500), maps: text(input.maps, 500) });
      if (input.business) state.settings.business = input.business;
      if (input.theme) state.settings.theme = input.theme;
      if (input.tagline !== undefined) state.settings.tagline = text(input.tagline, 80);
      for (const field of ['winbackDiscount', 'birthdayDiscount']) if (input[field] !== undefined) state.settings[field] = input[field];
      for (const field of ['winbackCode', 'birthdayCode']) if (input[field] !== undefined) state.settings[field] = input[field].toUpperCase();
      return state.settings;
    }
    default: throw new Error('Unknown action.');
  }
}
