# Silkworm BD — রেশম পোকা ও রেশম চাষ

An offline, bilingual (English / বাংলা) guide to silkworms and sericulture in
Bangladesh: sourced facts, a rearing timeline planner, the three Bengal silk
types, cocoon-yield and filament estimators, a personal batch log, a quiz and
a glossary. No build step, no dependencies, no network requests — open
`index.html` and it works.

Muse Project Factory Ω run #648 (2026-12-16, 09:00 Asia/Dhaka slot).

## Problem

Bangladesh has a centuries-old silk tradition centred on Rajshahi, yet
beginner-friendly, bilingual, offline material on how silkworm rearing
actually works — stages, timing, yields, vocabulary — is scattered. Silkworm
BD puts the essentials in one small app a student or new rearer can use
without internet.

## Features

- **Guide** — 6 sourced fact cards (BSDB in Rajshahi, the 2013 merger,
  5 instars, 300–900 m filament, 60–70 kg per 100 dfls, 3 Bengal silks)
  plus a life-cycle table with typical day ranges.
- **Timeline planner** — enter a hatch date; see each stage's typical date
  window, the harvest-before-emergence date and the moth window.
- **Silk types** — mulberry (*Bombyx mori*), eri (*Samia ricini*) and tassar,
  searchable in English, বাংলা and scientific name.
- **Yield estimators** — cocoon kg from disease-free layings (dfls) and
  total filament km from cocoon count, with the basis stated in-app.
- **Batch log** — add/delete rearing batches (name, start date, dfls, kg),
  totals and kg-per-100-dfls, JSON export / strict import, typed-DELETE
  erase. Future and impossible dates are rejected.
- **Quiz** — 8 questions from the guide facts, per-answer explanations,
  best score persisted.
- **Glossary** — 12 sericulture terms, searchable in both languages.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, 390px mobile
  layout, `localStorage` only, zero network requests.

## Stack

Vanilla HTML/CSS/JavaScript. Pure logic lives at the top of `js/app.js` and
is exported for Node tests; DOM rendering is guarded below it.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/silkworm-bd.git
cd silkworm-bd
# open index.html in a browser, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # unit tests for the pure logic
node tests/smoke.mjs      # headless-Chrome smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Environment

No environment variables, no API keys, no secrets. All data stays in the
browser's `localStorage`.

## Deployment

Static site — GitHub Pages from `main` / root, or any static host.

## Limitations

- All stage durations and yields are **typical ranges**; race, temperature
  and leaf quality shift them. The planner is a guide, not a guarantee.
- No prices anywhere (they vary by season and market), no buyer contacts,
  no disease diagnosis or treatment advice.
- The Rajshahi Silk GI year is deliberately not stated: sources found
  during fact-checking disagreed (2017 vs 2021).

## Sources (checked 2026-12-16)

- Bangladesh Sericulture Development Board history (1977 ordinance, Feb 1978
  start, BSDB Act 13 of 2013 merger, Rajshahi headquarters, hybrid yield
  60–70 kg per 100 dfls vs 20–25 kg older races).
- Banglapedia, "Silk" (three Bengal silks; Ganges silk known in Italy by
  the 13th century).
- *Bombyx mori* life-cycle references (egg 10–14 d, larva 24–30 d / 5
  instars / 4 moults, spinning 2–3 d, pupa 10–14 d, adult 5–10 d,
  filament 300–900 m, 300–500 eggs per female).

## Status

PUBLISHED_AND_VERIFIED (see ledger): public repo, GitHub Pages live,
tests recorded in `TEST_RESULTS.md`.
