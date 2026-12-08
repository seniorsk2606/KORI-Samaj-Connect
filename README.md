# Kori Samaj India — Community Web Application

**Kori Samaj India** (`स्वागत है • एकता, परिवार और रिश्ते`) is a modular, mobile-first community platform featuring a Bilingual UI (Hindi / English), Member Directory, Matrimonial Biodata with Privacy Blur, Family Tree Builder, Social Connectors, Reusable Leaders Component, and an Admin Control Center.

## Folder Architecture
- `index.html` — Skeleton shell (< 150 lines) linking all feature modules.
- `header/` — `header.css`, `header.js` (Language setup screen, Header, Nav Tabs, Role Switcher, DND toggle).
- `home/` — `home.js` (Hero, PIN & cascading location search, Inspiration banner, Daily Suvichar, News, Upgrade banner).
- `matches/` — `matches.js` (Matrimonial Biodata create/edit, photo upload, privacy blur, filters, interest/connect).
- `directory/` — `directory.js` (Debounced search, cascading filter, sort, bulk actions, CSV import/export).
- `family-tree/` — `family-tree.js` (Relative linking by KSI-ID/Mobile, masked Aadhaar, duplicate/circular prevention).
- `connectors/` — `connectors.js` (WhatsApp/FB/IG sync, bulk import, `.VCF` export, +2 Hr welcome queue).
- `admin/` — `admin.js` (Role switcher, UPI/Bank/QR settings, OTP controls, payment approvals, audit log, backup/restore).
- `leaders/` — `leaders.js` (Reusable `Leaders` component across Home, Family Tree, Connectors, Admin).
- `extras/` — `extras.js` (Parichay Sammelan Events + RSVP, Samaj Fund Donations, Jobs & Education, Help/FAQ).
- `data/` & `services/` — Language packs (`lang-en.js`, `lang-hi.js`), seed data, IndexedDB/localStorage store, location & sync services.
- `scripts/` — `fetch-location-data.js` for updating Indian PIN/location JSONs.

## How to Run
1. Serve the `kori-samaj-india/` folder with any static server (e.g., `npx serve .` or `python3 -m http.server 8080`), or open the bundled `kori-samaj-india.html` directly in any modern browser.
2. On first launch, choose **English** or **हिन्दी (Hindi)**.
3. Use the **Role Switcher** in the top-right header (`View: Free Member / Premium / Admin`) to test all three role visibility modes.

## How to Add a New Feature
1. Create a new folder `<feature-name>/` with `<feature-name>.js`.
2. Add a `<section id="tab-<feature-name>" class="tab-panel hidden"></section>` in `index.html`.
3. Include `<script src="<feature-name>/<feature-name>.js"></script>` in `index.html` and register its tab in `header/header.js`.

## How to Update the Location Database
Run:
```bash
node scripts/fetch-location-data.js 284001 208001 474001 462001 492001
```
This fetches live records from `https://api.postalpincode.in/pincode/{PIN}`, deduplicates them, and writes `data/location/locations.json`.

## How to Change Language Strings
Edit `data/lang-en.js` (English) and `data/lang-hi.js` (Hindi). All UI components read strings via `window.KsiAuth.t(key)`.
