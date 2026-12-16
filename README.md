# Servizio

Personal asset service tracker for cars, motorcycles, AC, water heaters, and similar gear. One place for **condition**, **next service**, **location**, and **history** — so dates are not scattered across calendar apps.

Built by [Inovateks](https://github.com/albertjohannes-id).

## Run locally

```bash
npm install
npm run web          # http://localhost:8081 — use a real browser, not an IDE preview
npm start            # Expo: iOS / Android / Expo Go
```

Requires Node 20+. Copy `.env.example` to `.env` so the app can reach the local API.

## API (cloud sync)

```bash
cd api
npm install
npm run db:local
npm run dev          # http://127.0.0.1:8787
```

Without Resend, local OTP is returned as `devOtp` in the JSON (`ALLOW_OTP_IN_RESPONSE=true`). PIN never leaves the device.

## What this MVP does

- **Local 6-digit PIN** (hashed on device). Locks after 1 hour idle. PIN is never sent to the server.
- **Email-first setup:** new emails create a local PIN (and an unverified cloud user when online). Existing emails always verify with OTP, then create a PIN on this device and their cloud data loads automatically. **Enter** submits the email and code fields. Account shows verified / unverified (with a blue verified badge) and can verify later.
- **Log out (Account, bottom):** after a confirm that says all data on this device is deleted, it wipes the local PIN, assets, photos and cloud session on this device. The cloud copy is kept; sign in again with the same email to restore it.
- **Cloud sync (1.1):** after OTP, D1 holds the authoritative JSON blob; this device keeps an offline working copy and pushes when dirty. Every add / edit / log triggers a sync shortly after saving (verified accounts only), and a save made during a sync is never lost. Revision conflicts ask Use cloud / Keep mine.
- **Photo sync (1.2):** receipt + service-tag images upload to R2 on sync; history detail sheet can attach / change / remove photos without a new log.
- JSON **export / import** from Account (photo **bytes** not embedded; `r2:` / local URI strings only).
- Assets: kind, name, brand, type/model, manufacture year, purchase year, purchase-at.
- **Condition** (working / needs attention / not working), **schedule** (on track / due soon / overdue), and **location** (home / service center) are separate.
- **Dual schedule** for vehicles: track by **date**, by **km**, or **both** — or **Not yet** (register first, add reminders later via Edit or from the first routine service; default for new assets).
- Home dashboard: status-colored tiles with plain-language maintenance lines, e.g. `Service in 45 days` and `Service in 500 km`. Compact 3-column grid merges both into one line (`In 45 days · 500 km`).
- Account → Appearance chooses **2 or 3** tiles per row (bigger pictures in the 3-column layout).
- Home and Account share a top bar (logo, tappable version, language badge) and a floating bottom bar: Home, Add, Account. The badge shows **EN** or **ID** and switches on each tap. The same badge is on the setup screen.
- **Installable on the web** (https://servizio.ai.id): home-screen icon, offline app shell, and an install prompt. Chrome and Android get the browser install dialog. iPhone and iPad get step-by-step Safari instructions (Share, then Add to Home Screen). Account also has Install app.
- The three status chips above the tiles (Overdue, Due soon, On track) are **filters**: all on by default, so every asset shows, including ones with no schedule. Tap one to show only that group, tap more to add, "Show all" to reset. The asset page uses those same words.
- **Log service** — single manual form: service date, **routine vs one-off** (one-off does not change schedule; a bike is one-off only), next due date with **+1, +3, +6, +12, +18, +24** month shortcuts, optional next km for a car or motorcycle, notes, cost, a receipt as a photo or PDF, and a service tag for a car or motorcycle only.
- **Log km** — separate odometer update for car / motorcycle (works even before km reminders are enabled). Bikes log a one-off service only.
- OTP: Resend from `noreply@inovateks.id`; **Resend code** in-app with cooldown; 10-minute expiry. The code is the subject and the first line of the email. The same layout is used for a morning **Service overdue** email (07:00 Jakarta), which Account can turn off. Every send is stored in D1 `email_logs`. SPF, DKIM and DMARC are set for `inovateks.id`.
- Searchable vendors; service history and change history (field + from + to); tap photos in history for full-screen view; attach / change / remove receipt and service-tag on the history sheet.
- Required fields marked with `*` on submit forms.
- English / Indonesian.
- Offline edits stay on device until the next successful sync.
- **What's new:** a simple per-version changelog modal (shown once after an update, anytime from the version in the top bar, and under Account). Source: `src/data/changelog.ts`.

## Data

Working copy is one JSON blob on the device. After email verification, the same blob is stored in D1 (`sync_state`) with an integer revision.

| Platform | Where |
|---|---|
| Web | `localStorage` key `servizio_v1_state` |
| iOS / Android | AsyncStorage, same key |
| Cloud (verified) | Cloudflare D1 via Worker `servizio-api` |

PIN hash lives in `servizio_v1_auth`. Unlock session in `servizio_v1_unlock`. Cloud tokens in `servizio_v1_cloud_session`. Photos sync via R2 (`servizio-photos`) as `r2:` keys on cloud sync (phase 1.2).

See `api/README.md`, [docs/phase-1.1-cloud-sync.md](docs/phase-1.1-cloud-sync.md), and [docs/phase-1.2-photo-r2.md](docs/phase-1.2-photo-r2.md).

### Model highlights

- `assets.scheduleByDate` — when false, schedule ignores next service date (km-only).
- `logs.serviceKind` — `routine` | `one_time` (one-off visits do not update next due).

## Web host (Cloudflare)

**Live:** https://servizio.ai.id (API: https://api.servizio.ai.id)

```bash
EXPO_PUBLIC_API_URL=https://api.servizio.ai.id npm run export:web
npx wrangler deploy   # uploads dist/ to Worker "servizio"
```

See [docs/hosting.md](docs/hosting.md). Notifications are native-only; web uses in-app Due Soon / Overdue.

## Versions and releases

Semver, tagged in git as `vX.Y.Z` (`v1.0.0` first release, `v1.1.0` cloud sync and photos, `v1.2.0` auto-restore and What's new, `v1.2.7` installable web app, `v1.2.9` top bar and floating tabs, `v1.2.10` PDF receipts and service tags, `v1.2.11` three home filters and alphabetical brands, `v1.2.12` shape and color for every asset picture, `v1.2.13` photo-style shape variants, `v1.2.14` bikes log a one-off service with no kilometers, `v1.2.15` service tags on cars and motorcycles only, and a morning overdue email, `v1.2.16` a shorter PIN screen, a red required mark, an empty cost field, and On track on the asset page). To ship a version: add a top entry to `src/data/changelog.ts` (plain EN + ID bullets), bump `package.json` and `app.json`, run `npm run release:check`, commit, then `git tag -a vX.Y.Z -m "Servizio vX.Y.Z"` and `git push origin main --follow-tags`. Details in [AGENTS.md](AGENTS.md).

## License

MIT. © 2026 Inovateks.
