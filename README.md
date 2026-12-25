# Mirava

Mirava is a booking, client-care and automation workspace for appointment businesses: hair and beauty salons, beauty parlours, spas, boutiques and tailoring studios, makeup and bridal studios, nail studios, barbers and skin clinics. Each business sets its own name, type, service menu, team, hours, offers and colour theme. It works for India (₹, Asia/Kolkata, WhatsApp) and the United States ($, the business’s own time zone, SMS, email or WhatsApp).

## Run the app

Install Node.js 20 or later, open this directory and run `node server.mjs`. Open [Mirava](http://127.0.0.1:5192/). The app has no package dependencies. Run `node --test` to check the core workflows.

Without a data file the app opens the demo salon with fictional clients. To start a real business, see **Go live** below.

## Set up any business

1. In **Settings → Business**, enter the business name, business type, country, time zone and owner number. Choosing a country sets the currency, date format, phone code, message channels and default offers. In **Hours**, set each day separately and mark the weekly off.
2. In **Branding**, upload the business’s logo and choose a colour theme: Beige, brown & charcoal (default), Noir & champagne gold, Emerald & antique gold, Aubergine & rose gold or Midnight navy & champagne.
3. In **Starter service menu**, load the ready-made menu for your business type, then edit prices and durations in **Services**. Tick **Hide my current services** to replace the existing menu; past bookings are kept.
4. Add team members and assign their services. Set the win-back and birthday offer codes and discounts.

## Go live

```bash
cp .env.example .env      # then fill in ADMIN_PASSWORD, BUSINESS_NAME and BUSINESS_TYPE
npm run start:prod        # node --env-file=.env server.mjs
```

Or with Docker:

```bash
docker build -t beautipalor .
docker run -d --name beautipalor -p 5192:5192 -v beautipalor-data:/data \
  -e ADMIN_PASSWORD='choose-a-long-password' -e BUSINESS_NAME='Aura Day Spa' -e BUSINESS_TYPE=spa \
  -e COOKIE_SECURE=1 -e TRUST_PROXY=1 beautipalor
```

| Setting | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Dashboard sign-in, at least 10 characters. Required whenever `HOST` is not `127.0.0.1`. |
| `HOST`, `PORT` | Listening address. The default `127.0.0.1:5192` is reachable only from the same computer. |
| `SESSION_SECRET` | Keeps sign-ins valid across restarts. |
| `COOKIE_SECURE=1` | Use when served over HTTPS. Also sends HSTS. |
| `TRUST_PROXY=1` | Use behind Nginx, Caddy or Cloudflare so sign-in rate limits see the real IP. |
| `SALON_DEMO=0` | Start a real workspace instead of the demo. |
| `BEAUTIPALOR_DATA` | Data file location. Keep it on a persistent disk. |
| `BUSINESS_NAME`, `BUSINESS_TYPE` | Used when a new data file is created. Type loads the starter menu. |
| `BUSINESS_COUNTRY`, `BUSINESS_TIMEZONE` | Optional, for a new data file: `IN` (default) or `US`, and a time zone such as `America/New_York`. |
| `BACKUP_DAYS` | Daily copies kept in `backups/` next to the data file (default 14). |

Put the app behind HTTPS (for example Caddy or Nginx with Let’s Encrypt) before opening it to the internet. **Settings → Backup** downloads a full copy at any time. `GET /healthz` returns `{"ok":true}` for uptime checks.

## Try the core workflows

| Workflow | Where to try it |
| --- | --- |
| Missed call, booking and add-on | In **Automation**, select **Simulate missed call**, then **Book appointment**. Choose **Facial & skincare**, **Signature Facial**, the add-on and an available time. Repeat the missed call with the same number to check the 10-minute deduplication window. |
| Reminders, rescheduling and waitlist | Add a waitlist request for a future date and a matching time. Cancel a future booking at least one hour ahead to make an offer. Use **Accept** on the waitlist. Select **Run checks** in Automation to generate eligible appointment reminders. Requests for past dates expire automatically. |
| Service due and win-back | Select **Run checks** and review the activity log. Due checks use the last completed visit and skip customers with a future booking. |
| Campaigns, birthdays and reviews | Schedule a campaign for today, then run checks. Campaigns honor opt-in and the monthly cap, and show how many clients they will reach. Send `STOP` in the simulator to test opt-out. Mark a booking **Done** to make it eligible for a review request two hours later. |

Simulators are available only in the demo workspace. Automatic customer messages (day-before reminders, due reminders, win-back, birthday and campaigns) are sent between 09:00 and 21:00. Messages that have no destination, such as owner alerts without an owner number, are marked **Skipped**. Deliveries that fail 8 times are marked **Failed**. A queued message that is no longer true, such as a reminder for a visit that is over, is marked **Not sent** and is never delivered, even if messaging is connected later. Each workflow can be switched off in **Automation**.

**Overview** shows bookings, revenue from completed visits, call conversion, add-on rate, sources, top services, waitlist fills and repeat visits. The weekly owner report is queued on Mondays at 10:00 when an owner phone number is configured.

When configured, the Google review link appears in every eligible review request. Ratings of 1–3 also create a private alert for the owner. This follows [Google’s review solicitation policy](https://support.google.com/contributionpolicy/answer/7400114).

## Connect n8n and external providers

Start a fresh data file for live setup. The demo database stays in demo mode, even if a provider URL is supplied.

```powershell
$env:SALON_DEMO = '0'
$env:BEAUTIPALOR_DATA = Join-Path (Get-Location) 'data/live.json'
$env:SALON_WEBHOOK_KEY = '<shared secret>'
$env:N8N_OUTBOX_URL = '<your n8n outbox webhook URL>'
node server.mjs
```

- Webhooks use `SALON_WEBHOOK_KEY` (at least 16 characters), separately from the dashboard password. Where n8n runs on another host, expose the app over HTTPS and route only the required `/hooks/` endpoints.
- Import `automation/n8n-ingress.json` in n8n. Set the app base URL in **Forward to Mirava** and select a Header Auth credential with `x-salon-key` for the incoming and forwarding nodes. Use your telephony provider’s missed-call callback and the WhatsApp integration to normalize provider events into this workflow. The import includes the shared ingress and delivery contract, and provider-specific nodes require your credentials and template configuration.
- Configure the delivery webhook at `N8N_OUTBOX_URL`. Authenticate `x-salon-key`, route calendar events and WhatsApp messages, and acknowledge only after the destination has accepted the operation. Deduplicate delivery attempts by `idempotency-key`. If you use approved WhatsApp templates, map `kind` and button IDs to your templates and pass free-form conversation responses only when your provider permits them.
- In **Settings**, configure team calendars, business hours, owner phone, directions and the Google review link. Assign each service and add-on to qualified staff.
- Keep the app as the booking source of truth. To use Sheets and Looker Studio, mirror the snapshot into separate tabs, upserting or replacing rows by ID. To account for external calendar events, sync busy blocks into the app and exclude the events the app itself created.

### Webhook payloads

All app webhooks require the `x-salon-key` header. Requests with IDs should use the provider's stable event identifier so retries can be deduplicated.

| App endpoint | Payload |
| --- | --- |
| `POST /hooks/missed-call` | `{"phone":"919000000001","callId":"provider-call-id"}`. Exotel-style `CallFrom` and `CallSid` are also accepted. Forward missed-call events only. |
| `POST /hooks/whatsapp` | `{"phone":"919000000001","text":"Hi","messageId":"provider-message-id"}`. For a selection, supply the original option ID as `choice`. |
| `POST /hooks/calendar` | `{"staffId":"sunita","blocks":[{"date":"2026-12-17","start":"12:00","end":"13:00","reason":"Lunch"}]}`. Send the full busy-block list for that staff member on each sync. |
| `GET /hooks/snapshot` | Returns the eight CRM tab arrays. Private staff notes stay in the salon app. |

The outbox posts `id`, `kind`, `channel` (`whatsapp`, `sms` or `email`), `phone`, `email` for email messages, `text`, `marketing`, optional `buttons` and any related appointment metadata to the n8n webhook. Calendar events use `channel: "calendar"`, `kind: "calendar_upsert"` or `"calendar_delete"`, and include `calendarId` and the appointment’s stable `eventId`. Use that ID to update or delete the same event on subsequent requests.

### Consent for offers

Each client is **Not asked**, **Opted in** or **Opted out**. Mirava keeps when and how the answer was given, with a history. For US businesses, offers go only to clients whose consent is in writing (signed form, online form or message reply), as the TCPA requires. Have a lawyer check your consent wording before a US launch.

### Scope

The four core workflows, dashboard, CRM and weekly report are implemented in the app. Live WhatsApp, telephony, Calendar, Sheets and Looker Studio require external setup and credentials. The guide’s additional payment, aftercare, patch-test, Instagram capture, bridal and referral workflows are outside this version.
