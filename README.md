# Beautipalor

Beautipalor is a salon booking and automation workspace based on the Beauty Parlour Booking Automation Setup Guide. The interface uses aubergine, ivory and muted coral. All appointment times use Asia/Kolkata.

## Run the app

Install Node.js 20 or later, open this directory and run `node server.mjs`. Open [Beautipalor](http://127.0.0.1:5192/). The app has no package dependencies.

The default workspace contains fictional clients and appointments. Changes are saved in `data/salon.json`. Set `PORT` to change the port or `BEAUTIPALOR_DATA` to use a separate data file. Run `node --test` to check the core workflows.

## Try the core workflows

| Workflow | Where to try it |
| --- | --- |
| Missed call, booking and add-on | In **Automation**, select **Simulate missed call**, then **Book appointment**. Choose **Facial & skincare**, **Signature Facial**, the add-on and an available time. Repeat the missed call with the same number to check the 10-minute deduplication window. |
| Reminders, rescheduling and waitlist | Add a waitlist request for a future date and a matching time. Cancel a future booking at least one hour ahead to make an offer. Use **Accept** on the waitlist. Select **Run checks** in Automation to generate eligible appointment reminders. |
| Service due and win-back | Select **Run checks** and review the activity log. Due checks use the last completed visit and skip customers with a future booking. |
| Campaigns, birthdays and reviews | Schedule a campaign for today, then run checks. Campaigns honor opt-in and the monthly cap. Send `STOP` in the simulator to test opt-out. Mark a booking **Done** to make it eligible for a review request two hours later. |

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

- Keep the dashboard on the salon’s machine. It binds to loopback and has no multi-user login. Where n8n runs on another host, route only the required `/hooks/` endpoints through a private connection or authenticated gateway.
- Import `automation/n8n-ingress.json` in n8n. Set the app base URL in **Forward to Beautipalor** and select a Header Auth credential with `x-salon-key` for the incoming and forwarding nodes. Use your telephony provider’s missed-call callback and the WhatsApp integration to normalize provider events into this workflow. The import includes the shared ingress and delivery contract, and provider-specific nodes require your credentials and template configuration.
- Configure the delivery webhook at `N8N_OUTBOX_URL`. Authenticate `x-salon-key`, route calendar events and WhatsApp messages, and acknowledge only after the destination has accepted the operation. Deduplicate delivery attempts by `idempotency-key`. If you use approved WhatsApp templates, map `kind` and button IDs to your templates and pass free-form conversation responses only when your provider permits them.
- In **Settings**, configure staff calendars, salon hours, owner phone, directions and the Google review link. Assign each service and add-on to qualified staff.
- Keep the app as the booking source of truth. To use Sheets and Looker Studio, mirror the snapshot into separate tabs, upserting or replacing rows by ID. To account for external calendar events, sync busy blocks into the app and exclude the events the app itself created.

### Webhook payloads

All app webhooks require the `x-salon-key` header. Requests with IDs should use the provider's stable event identifier so retries can be deduplicated.

| App endpoint | Payload |
| --- | --- |
| `POST /hooks/missed-call` | `{"phone":"919000000001","callId":"provider-call-id"}`. Exotel-style `CallFrom` and `CallSid` are also accepted. Forward missed-call events only. |
| `POST /hooks/whatsapp` | `{"phone":"919000000001","text":"Hi","messageId":"provider-message-id"}`. For a selection, supply the original option ID as `choice`. |
| `POST /hooks/calendar` | `{"staffId":"sunita","blocks":[{"date":"2026-12-17","start":"12:00","end":"13:00","reason":"Lunch"}]}`. Send the full busy-block list for that staff member on each sync. |
| `GET /hooks/snapshot` | Returns the eight CRM tab arrays. Private staff notes stay in the salon app. |

The outbox posts `id`, `kind`, `phone`, `text`, `marketing`, optional `buttons` and any related appointment metadata to the n8n webhook. Calendar events use `channel: "calendar"`, `kind: "calendar_upsert"` or `"calendar_delete"`, and include `calendarId` and the appointment’s stable `eventId`. Use that ID to update or delete the same event on subsequent requests.

### Scope

The four core workflows, dashboard, CRM and weekly report are implemented in the app. Live WhatsApp, telephony, Calendar, Sheets and Looker Studio require external setup and credentials. The guide’s additional payment, aftercare, patch-test, Instagram capture, bridal and referral workflows are outside this version.
