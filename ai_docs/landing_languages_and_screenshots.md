# Landing languages and App Store screenshots (2026-12-08)

## Screenshots

- Website screenshots are WebP conversions (quality 85; iPhone 800px wide, iPad 1100px) of the post-revamp Fastlane App Store set captured 2026-11-30 in `wishio-app/frontend/fastlane/screenshots/<locale>/`. The originals are not modified.
- Files: `frontend/public/screenshots/current/<lang>/{reminders,greetings,gifts,wishlists,celebrate}.webp`, plus `ipad.webp` (English). Mapping and source locales are in `SOURCES.txt` next to them.
- The old JPEG copies and `widget.webp` were removed; nothing referenced them.
- To refresh after new Fastlane captures: resize/convert with `sharp` (in `frontend/node_modules`) using the same names, then build.
- The site sends `cache-control: max-age=14400`, and screenshot file names don't change, so browsers can show old images for up to 4 hours after a deploy (seen 2026-12-08 in Spanish). Cache-busting URLs (`?v=<date>`) were proposed but not implemented.

## Landing page languages

- The landing page exists in the 11 languages with localized screenshots: en, es, pt, fr, de, it, ja, ko, zh, ar, hi (`LANDING_LANGUAGES` in `frontend/src/i18n/landingCopy.js`).
- Text: en/es in `landingCopy.js`; the other 9 in `landingCopyMore.js`, translated from English and not yet reviewed by native speakers.
- Fastlane locale → site folder: pt←pt-BR, fr←fr-FR, de←de-DE, zh←zh-Hans, ar←ar-SA; others match.
- Site languages without a landing page (ru, tr, nl, pl, id) fall back to English on `/`; their privacy and terms pages are unchanged. App-only locales (da, fi, he, sv, uk, zh-Hant) are not on the site.
- Arabic sets `dir="rtl"` (pre-render and client). Checked only at a narrow phone width.
- Pre-render (`src/ssr.js`) builds `/<lang>/` for each landing language, with hreflang and sitemap entries: 46 pages in total.
- Test: `Landing.test.jsx` checks every language has all copy keys and its own artwork, and that Arabic switches to RTL.

## Working rule

- Don't add anything the user didn't ask for, including `Co-Authored-By` lines in commits (also in `AGENTS.md`).
