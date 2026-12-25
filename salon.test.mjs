import { test } from 'node:test';
import assert from 'node:assert/strict';
import { action, canMarket, day, expireMessages, initial, instant, metrics, normalize, previews, run, slots } from './salon.mjs';

const now = instant('2026-12-16', '09:00');
const date = '2026-12-17';
const client = (name, suffix) => ({ name, phone: '9190000000' + suffix });
const book = (state, input, at = now) => action(state, { type: 'book', ...client('Ananya', '01'), date, start: '11:00', serviceId: 'facial', ...input }, at);
const call = (state, input, at = now) => action(state, { type: 'missed-call', ...input }, at);
const chat = (state, phone, choice, at = now) => action(state, { type: 'chat', phone, choice }, at);

test('a missed call sends one message and the chat books the discounted combo', () => {
  const state = initial(now, false);
  const phone = '919000000001';
  assert.equal(call(state, { CallFrom: '09000000001', CallSid: 'a' }).duplicate, false);
  assert.equal(call(state, { phone, CallSid: 'b' }, now + 1000).duplicate, true);
  assert.equal(state.messages.filter(item => item.kind === 'missed_call').length, 1);
  for (const choice of ['book','category:Facial & skincare','service:facial','combo','date:' + date,'slot:11:00','Ananya']) chat(state, phone, choice);
  const [booking] = state.appointments;
  assert.equal(booking.amount, 1050);
  assert.equal(booking.duration, 75);
  assert.equal(booking.end, '12:15');
  assert.equal(booking.source, 'Missed call');
  assert.equal(state.calls[1].booked, booking.id);
  assert.throws(() => book(state, { ...client('Neha','02'), start:'12:00' }), /no longer available/);
});

test('cancellation offers only the first three clients and only one can claim the slot', () => {
  const state = initial(now, false);
  const original = book(state);
  const entries = [2,3,4,5].map(i => action(state, { type:'waitlist', ...client('Client ' + i,'0' + i),
    serviceId:'facial', date, from:'10:00', to:'14:00' }, now));
  action(state, { type:'status', id:original.id, status:'Cancelled' }, now);
  assert.deepEqual(entries.map(item => item.status), ['Offered','Offered','Offered','Waiting']);
  action(state, { type:'waitlist-reply', id:entries[0].id, accepted:true }, now + 1000);
  assert.throws(() => action(state, { type:'waitlist-reply', id:entries[1].id, accepted:true }, now + 1001), /expired/);
  assert.equal(state.appointments.filter(item => item.status === 'Booked').length, 1);
  assert.equal(state.appointments.at(-1).source, 'Waitlist');
});

test('waitlist offers advance after thirty minutes and imported busy time blocks slots', () => {
  const state = initial(now, false);
  const original = book(state);
  const entries = [2,3,4,5].map(i => action(state, { type:'waitlist', ...client('Client ' + i,'0' + i),
    serviceId:'facial', date, from:'10:00', to:'14:00' }, now));
  action(state, { type:'status', id:original.id, status:'Cancelled' }, now);
  run(state, now + 31 * 60000);
  assert.deepEqual(entries.map(item => item.status), ['Waiting','Waiting','Waiting','Offered']);
  action(state, { type:'block', staffId:'sunita', date, start:'10:00', end:'12:00' }, now);
  assert.equal(slots(state, { serviceId:'facial',date },now).some(item => item.start === '11:00'),false);
});

test('reminders deduplicate, rescheduling changes the time and reviews notify the owner', () => {
  const state = initial(now);
  state.appointments = [];
  state.settings.owner = '919000000099';
  const booking = book(state);
  run(state,now);
  run(state,now + 60000);
  assert.equal(state.messages.filter(item => item.kind === 'appt_reminder').length,1);
  action(state,{ type:'reschedule', id:booking.id, date, start:'13:00' },now);
  assert.equal(booking.start,'13:00');
  const complete = instant(date,'14:00');
  action(state,{ type:'status', id:booking.id, status:'Done' },complete);
  run(state,complete + 7200000);
  const response = chat(state,'919000000001','2',complete + 7200001);
  assert.equal(booking.rating,2);
  assert.match(response.message,/improve/);
  assert.equal(state.messages.filter(item => item.kind === 'owner_feedback').length,1);
});

test('marketing enforces opt-in, monthly cap and STOP while due reminders deduplicate', () => {
  const state = initial(now,false);
  state.settings.cap = 1;
  const a = action(state, { type:'customer', ...client('Neha','02'), consent:true, birthday:'16-12' },now);
  const b = action(state, { type:'customer', ...client('Meera','03'), consent:false, birthday:'16-12' },now);
  state.appointments.push({ id:'history', customerId:a.id, status:'Done', serviceId:'brows', date:'2026-10-12', start:'14:00', completedAt:instant('2026-10-12','15:00'), seeded:true });
  action(state,{ type:'campaign', name:'Festival offer', date:'2026-12-16', segment:'all', code:'SALE', discount:150 },now);
  run(state,now,true);
  run(state,now + 60000,true);
  assert.equal(state.messages.filter(item => item.kind === 'service_due').length,1);
  assert.equal(state.messages.filter(item => item.customerId === a.id && item.marketing).length,1);
  assert.equal(state.messages.filter(item => item.customerId === b.id && item.marketing).length,0);
  chat(state,a.phone,'STOP');
  assert.equal(a.consent,false);
  assert.equal(state.messages.find(item => item.kind === 'winback').status,'Suppressed');
});

test('owner messages without an owner number are skipped instead of staying queued', () => {
  const state = initial(now, false);
  book(state);
  assert.equal(state.messages.find(item => item.kind === 'owner_booking').status, 'Skipped');
  assert.equal(state.messages.find(item => item.kind === 'booking_confirmed').status, 'Queued');
});

test('tomorrow reminders wait for daytime and past waitlist requests expire', () => {
  const state = initial(now, false);
  const late = instant('2026-12-16', '23:30');
  book(state);
  const entry = action(state, { type:'waitlist', ...client('Neha','02'), serviceId:'facial', date:'2026-12-16', from:'10:00', to:'14:00' }, now);
  run(state, late);
  assert.equal(state.messages.filter(item => item.kind === 'appt_reminder').length, 0);
  run(state, instant(date, '00:10'));
  assert.equal(entry.status, 'Expired');
  run(state, instant(date, '09:05'));
  assert.equal(state.messages.filter(item => item.kind === 'appt_reminder').length, 1);
});

test('chat asks again for a short name and supports categories containing a colon', () => {
  const state = initial(now, false);
  state.services[0].category = 'Skin: facials';
  const phone = '919000000007';
  for (const choice of ['hi','category:Skin: facials','service:facial','single','date:' + date,'slot:11:00']) chat(state, phone, choice);
  assert.match(chat(state, phone, 'A').message, /name/);
  assert.match(chat(state, phone, 'Ritu').message, /Confirmed/);
});

test('any business type can load a starter menu and old data files are upgraded', () => {
  const state = initial(now, false);
  const result = action(state, { type:'template', business:'boutique', replace:true }, now);
  assert.equal(result.added, 9);
  assert.equal(state.settings.business, 'boutique');
  assert.equal(state.services.filter(item => item.active).length, 9);
  assert.ok(state.staff.every(member => member.services.length >= 9));
  assert.throws(() => action(state, { type:'template', business:'casino' }, now), /business type/);
  const old = normalize({ settings:{ salon:'Glow Spa', open:'09:00', close:'19:00', step:30, winback:60, cap:2, demo:false }, services:[], staff:[], customers:[{ id:'x', phone:'919000000001', name:'A' }] });
  assert.equal(old.settings.theme, 'mocha');
  assert.equal(old.settings.winbackCode, 'MISSU100');
  assert.deepEqual(old.waitlist, []);
  assert.equal(old.customers[0].tags, '');
});

test('the software name is never used as the business name, custom names stay', () => {
  assert.equal(normalize({ settings:{ salon:'Beautipalor', demo:true } }).settings.salon, 'Asha Salon');
  assert.equal(normalize({ settings:{ salon:'Mirava' } }).settings.salon, 'My salon');
  assert.equal(normalize({ settings:{ salon:'Glow Spa' } }).settings.salon, 'Glow Spa');
});

test('each day has its own hours and a weekly off has no slots', () => {
  const state = initial(now, false);
  const hours = state.settings.hours.map(item => ({ ...item }));
  hours[4] = { open:'12:00', close:'14:00', off:false };
  hours[5].off = true;
  action(state, { type:'settings', hours }, now);
  assert.deepEqual(slots(state, { serviceId:'facial', date }, now).map(item => item.start), ['12:00','12:30','13:00']);
  assert.deepEqual(slots(state, { serviceId:'facial', date:'2026-12-18' }, now), []);
  assert.throws(() => action(state, { type:'settings', hours:hours.map(item => ({ ...item, off:true })) }, now), /at least one day/);
  assert.throws(() => action(state, { type:'settings', hours:hours.map(() => ({ open:'18:00', close:'10:00' })) }, now), /after opening/);
  const old = normalize({ settings:{ salon:'Glow Spa', open:'09:00', close:'19:00' } });
  assert.deepEqual(old.settings.hours[0], { open:'09:00', close:'19:00', off:false });
});

test('choosing the US switches currency, time zone, phone numbers and offers', () => {
  const state = initial(now, false);
  action(state, { type:'settings', country:'US', timezone:'America/Los_Angeles' }, now);
  assert.equal(state.settings.timezone, 'America/Los_Angeles');
  assert.equal(state.settings.channel, 'sms');
  assert.equal(state.settings.winbackDiscount, 10);
  const at = instant('2026-12-16', '09:00', 'America/Los_Angeles');
  assert.equal(new Date(at).toISOString(), '2026-12-16T17:00:00.000Z');
  assert.equal(day(instant('2026-12-16', '23:30', 'America/Los_Angeles'), 'America/Los_Angeles'), '2026-12-16');
  assert.equal(new Date(instant('2026-07-01', '09:00', 'America/New_York')).toISOString(), '2026-07-01T13:00:00.000Z');
  state.services[0].price = 45.5;
  const booking = action(state, { type:'book', name:'Emma', phone:'(415) 555-0123', date, start:'11:00', serviceId:'facial' }, at);
  assert.equal(state.customers[0].phone, '14155550123');
  const message = state.messages.find(item => item.kind === 'booking_confirmed');
  assert.match(message.text, /Dec 17, 2026 at 11:00 AM\. \$45\.50\./);
  assert.equal(message.channel, 'sms');
  assert.equal(booking.amount, 45.5);
  assert.throws(() => action(state, { type:'customer', name:'A', phone:'12345' }, at), /US phone/);
});

test('US offers need written consent, and not asked differs from opted out', () => {
  const state = initial(now, false);
  const person = action(state, { type:'customer', ...client('Neha','02') }, now);
  assert.equal(person.consentAt, undefined);
  action(state, { type:'customer', phone:person.phone, consent:true, consentMethod:'phone' }, now);
  assert.equal(canMarket(state, person), true);
  action(state, { type:'settings', country:'US' }, now);
  assert.equal(canMarket(state, person), false);
  assert.throws(() => action(state, { type:'customer', name:'Emma', phone:'4155550123', consent:true, consentMethod:'in-person' }, now), /written consent/);
  const emma = action(state, { type:'customer', name:'Emma', phone:'4155550123', email:'emma@example.com', channel:'email', consent:true, consentMethod:'written' }, now);
  assert.equal(canMarket(state, emma), true);
  assert.deepEqual(emma.consentLog, [{ at:now, consent:true, method:'written' }]);
  action(state, { type:'book', customerId:emma.id, date, start:'16:00', serviceId:'facial' }, now);
  assert.equal(state.messages.at(-2).email, 'emma@example.com');
  action(state, { type:'customer', phone:emma.phone, consent:false }, now + 1);
  assert.equal(emma.consentLog.length, 2);
});

test('queued reminders for visits that are over become not sent and are never delivered', () => {
  const state = initial(now, false);
  const booking = book(state);
  run(state, now);
  const reminder = state.messages.find(item => item.kind === 'appt_reminder');
  assert.equal(reminder.status, 'Queued');
  assert.match(reminder.text, /17 Dec 2026 at 11:00 AM/);
  expireMessages(state, instant(date, '10:59'));
  assert.equal(reminder.status, 'Queued');
  expireMessages(state, instant(date, '11:00'));
  assert.equal(reminder.status, 'Not sent');
  const second = book(state, { ...client('Meera','03'), start:'14:00' });
  run(state, now);
  action(state, { type:'reschedule', id:second.id, date, start:'16:00' }, now);
  expireMessages(state, now);
  assert.equal(state.messages.find(item => item.key.startsWith('reminder:' + second.id)).status, 'Not sent');
  assert.ok(booking);
});

test('missed-call counts and booking sources use the same bookings', () => {
  const state = initial(now, false);
  book(state, { source:'Missed call' });
  call(state, { phone:'9190000000' + '03', CallSid:'x' });
  book(state, { ...client('Meera','03'), start:'14:00', source:'Missed call' });
  const result = metrics(state, '2026-12-10', date);
  assert.equal(result.sources['Missed call'], 2);
  assert.equal(result.fromCalls, 2);
  assert.equal(result.calls, 2);
});

test('workflows can be switched off and previews use the business name', () => {
  const state = initial(now, false);
  action(state, { type:'workflow', key:'reminders', on:false }, now);
  book(state);
  run(state, now);
  assert.equal(state.messages.some(item => item.kind === 'appt_reminder'), false);
  assert.equal(state.messages.some(item => item.kind === 'booking_confirmed'), true);
  assert.match(previews(state, now).booking[0][1], /My salon/);
  assert.throws(() => action(state, { type:'workflow', key:'constructor', on:true }, now), /not found/);
});

test('booking notes stay out of calendar events, and test data can be removed', () => {
  const state = initial(now, false);
  state.staff[0].calendarId = 'cal';
  const booking = book(state, { notes:'Allergic to latex', tags:'Dummy, bridal' });
  assert.equal(booking.notes, 'Allergic to latex');
  assert.equal(JSON.stringify(state.messages).includes('latex'), false);
  book(state, { ...client('Meera','03'), start:'14:00' });
  assert.equal(action(state, { type:'remove-test-data' }, now).removed, 1);
  assert.equal(state.customers.length, 1);
  assert.equal(state.appointments.length, 1);
  assert.throws(() => action(state, { type:'logo', logo:'data:image/svg+xml;base64,AAAA' }, now), /PNG/);
});

test('switching country moves starter prices and keeps edited ones', () => {
  const state = initial(now, false);
  action(state, { type:'template', business:'salon', replace:true }, now);
  const find = name => state.services.find(item => item.name === name && item.active);
  find('Gel Manicure').price = 999;
  action(state, { type:'settings', country:'US' }, now);
  assert.equal(find('Haircut & blow-dry').price, 65);
  assert.equal(find('Gel Manicure').price, 999);
  action(state, { type:'settings', country:'IN' }, now);
  assert.equal(find('Haircut & blow-dry').price, 600);
  assert.equal(state.settings.timezone, 'Asia/Kolkata');
});
