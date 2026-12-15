# Servizio API (Cloudflare Worker + D1)

## Local

```bash
cd api
npm install
npx wrangler d1 execute servizio --local --file=./schema.sql
npm run dev
```

API: `http://127.0.0.1:8787`

Without Resend, `ALLOW_OTP_IN_RESPONSE=true` returns `devOtp` in the JSON for local testing.

## Production (current)

| Piece | Value |
|-------|--------|
| Worker | `servizio-api` → https://api.servizio.ai.id |
| D1 | `servizio` (APAC), binding `DB` |
| R2 | `servizio-photos` (APAC), binding `PHOTOS` — receipt + service-tag images |
| From | `Servizio <noreply@inovateks.id>` (domain verified in Resend; DNS can live on Hostinger or Cloudflare) |
| Secret | `RESEND_API_KEY` on **`servizio-api` only** |
| OTP | 10 min TTL; HTML + text email; client resend cooldown ~45s; 8/hour per email, 20/hour per IP; 30 verify attempts/hour per IP |
| Email log | D1 `email_logs` — kind `verification` or `service_overdue`, status `sent`, `failed`, or `skipped`. The stored verification subject does not include the code |
| Overdue mail | Cron `0 0 * * *` (07:00 Asia/Jakarta). One email per verified account per day, only if something is overdue, cap 80. Off when the synced blob has `notifyOverdueEmail: false` |
| Media | `PUT /media?kind=receipt\|service_tag&logId=` (max 8MB); `GET /media?key=` (user-scoped). `/health` reports `photos: true` when bound. |

```bash
npx wrangler secret put RESEND_API_KEY   # run from api/ so Worker name is servizio-api
npm run deploy
```

Create D1 (once) with location hint if desired:

```bash
npx wrangler d1 create servizio --location apac
# paste database_id into wrangler.jsonc
npx wrangler d1 execute servizio --remote --file=./schema.sql
```

Re-run that schema command when tables are added. `CREATE TABLE IF NOT EXISTS` leaves existing tables in place and creates `email_logs`.

Region is chosen at **create** time (`--location`), not on `d1 execute`.

Set `ALLOW_OTP_IN_RESPONSE` to `"false"` in production. Keep `ALLOWED_ORIGINS` in sync with the web app origin(s).

## Client

Set `EXPO_PUBLIC_API_URL` to the Worker URL (baked in at `expo export` time for public web).
