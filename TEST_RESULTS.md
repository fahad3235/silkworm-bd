# Test results — silkworm-bd (run #648, 2026-12-16)

## Unit tests — `node tests/run-tests.js`

16 passed, 0 failed:

- 6 fact cards bilingual with sources; 3 silk types; 5 stages sane ranges
- Bengali digit conversion; impossible-date rejection; addDays month/year
- Timeline from 2026-01-01: larva ends 2026-01-25–31, spin ends
  2026-01-27–2026-02-03, harvest before 2026-02-06, moth window
  2026-02-06–17
- Yield 100 dfls = 60–70 kg (old races 20–25 kg); invalid inputs rejected
- Filament 1000 cocoons = 300–900 km
- Type search EN/বাংলা/scientific; glossary 12 terms searchable
- Quiz 8 questions, valid answer indexes, bilingual
- Batch validation (name/date/future/dfls/kg), stats, export/import
  round-trip + strict rejection
- No prices or phone numbers in shipped data

## Headless-Chrome smoke — `node tests/smoke.mjs`

40 passed, 0 failed (20 checks × 1280px and 390px, raw CDP,
headless_shell, `file://`): title, 7 tabs, 6 fact cards, planner date +
empty rejection, type search (eri → 1), yield 60–70, filament 900 km,
future batch rejected, valid batch added + persisted to localStorage,
quiz Q1 correct with explanation, 12 glossary rows, বাংলা toggle,
no horizontal overflow, 0 page errors, 0 http(s) network requests.

Repair note: first smoke run raced Chrome startup (target list empty);
harness fixed to wait for a non-empty target list, re-ran green. No app
change. One app fix before testing: harvest-by date corrected to the
earliest possible moth-emergence date.
