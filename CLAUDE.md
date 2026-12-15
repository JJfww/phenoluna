# PhenoLuna

Phone PWA (React 19 + Vite, no backend) for noticing the natural world: a daily nature journal on a solstice-to-solstice "wheel of the year". Deployed to GitHub Pages from `main` (JJfww/phenoluna) at https://phenoluna.app (domain on Cloudflare, DNS only; jjfww.github.io/phenoluna forwards there). Anyone can use it; each person's data lives only on their own phone.

## Commands

```bash
npm run dev      # Vite on 127.0.0.1:5173
npm test         # vitest, run with TZ=America/Chicago; all must pass before a commit
npm run build
```

## Layout

- `src/astro.js`: every sky fact (wheel days, weekdays, moon quarters and names, seasonal blue moons, sabbats, eclipses, rise/set), computed with astronomy-engine in the phone's time zone. A wheel runs from the local date of the December solstice to the day before the next one. The first wheel is 2026.
- `src/db.js`: IndexedDB stores `entries` (keyed by date), `media` (photo, sketch and voice blobs), `partners` (other people's imported wheels), `settings`.
- `src/backup.js`: backup file = JSON with media as data URLs. Restoring your own backup never deletes and keeps the newer copy of each day. Another person's backup is stored as a partner and replaces their older copy.
- `src/App.jsx` (home wheel, welcome, tabs), `Wheel.jsx`, `DayPage.jsx`, `Wonders.jsx`, `Settings.jsx`, `theme.js` (inks, fonts, stamps, print line), `icons.jsx`, `media.js`.
- Design canvas: https://claude.ai/artifact/Gwj4qLn1HRibnB5LHzyjmH

## Rules that matter

- **The app was renamed from Lunar Wheel to PhenoLuna (Dec 14, 2026).** Keep the IndexedDB name `lunar-wheel` and the backup format `lunar-wheel-backup` forever, or phones lose notes and old backups stop opening. The repo JJfww/lunar-wheel is now only a redirect to https://phenoluna.app.

- **Never add anything that could wipe or overwrite saved data on load.** Data changes for existing phones go in as one-time, additive updates.
- **Calendar accuracy is the point.** Dates, weekdays and moon data come from `astro.js`; keep `astro.test.js` covering them.
- **Bump `CACHE` in `public/sw.js`** on every deploy.
- Each day has a full note and a short print line (`PRINT_LIMIT`) for a printed wheel at year end. Untyped lines come from `autoPrintLine()`: first sentence if it fits, else the stamp words, else the sentence cut at a natural break (no AI; notes never leave the phone). Planned for print time: an optional "Suggest short lines" AI pass the user reviews before printing. The print layouts (24×36 personal, 36×36 shared, firsts-only) and a "year in moons" video are planned, not built.
- **The purpose is observation of the natural world, not just firsts.** A day's stamped highlight is `entry.wonder` `{label, stamp, first}`; `first` marks a first of the year. Older entries stored `entry.first` `{label, stamp}`; always read through `wonderOf()`.
- New stamps go in `STAMPS` in `theme.js` (24×24, stroked) and in exactly one category of `STAMP_GROUPS` (the picker shows one category at a time). Never remove or rename a stamp key: saved days refer to it. To take one out of the picker, move it to `RETIRED_STAMPS` and keep its drawing. Picker words come from `stampLabel()` (e.g. `bird` shows as "songbird").
- Plain, warm UI wording; touch targets at least 44 px.
