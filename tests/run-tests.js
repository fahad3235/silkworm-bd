"use strict";
const assert = require("assert");
const m = require("../js/app.js");
let pass = 0, fail = 0;
function check(name, fn) {
  try { fn(); pass++; console.log("ok", name); }
  catch (e) { fail++; console.log("FAIL", name, "-", e.message); }
}
check("6 fact cards, bilingual", () => {
  assert.strictEqual(m.FACTS.length, 6);
  for (const f of m.FACTS) { assert.ok(f.big.en && f.big.bn && f.d.en && f.d.bn && f.src); }
});
check("3 silk types with scientific names", () => {
  assert.strictEqual(m.TYPES.length, 3);
  assert.strictEqual(m.TYPES[0].sci, "Bombyx mori");
  assert.strictEqual(m.TYPES[1].sci, "Samia ricini");
});
check("5 stages, sane ranges", () => {
  assert.strictEqual(m.STAGES.length, 5);
  for (const s of m.STAGES) assert.ok(s.lo > 0 && s.hi >= s.lo);
});
check("bnNum converts digits only in bn", () => {
  assert.strictEqual(m.bnNum("60-70", "bn"), "৬০-৭০");
  assert.strictEqual(m.bnNum("60-70", "en"), "60-70");
});
check("parseISODate rejects impossible dates", () => {
  assert.ok(m.parseISODate("2026-12-16"));
  assert.strictEqual(m.parseISODate("2026-02-30"), null);
  assert.strictEqual(m.parseISODate("16/12/2026"), null);
  assert.strictEqual(m.parseISODate(""), null);
});
check("addDays crosses month/year", () => {
  assert.strictEqual(m.addDays("2026-12-30", 3), "2027-01-02");
  assert.strictEqual(m.addDays("bad", 3), null);
});
check("timeline from hatch 2026-01-01", () => {
  const p = m.planTimeline("2026-01-01");
  assert.strictEqual(p.rows.length, 4);
  assert.deepStrictEqual(p.rows[0].end, ["2026-01-25", "2026-01-31"]); // larva 24-30d
  assert.deepStrictEqual(p.rows[1].end, ["2026-01-27", "2026-02-03"]); // +spin 2-3d
  assert.strictEqual(p.harvestBy, "2026-02-06");                        // before earliest moth
  assert.deepStrictEqual(p.mothWindow, ["2026-02-06", "2026-02-17"]);
  assert.strictEqual(m.planTimeline("2026-13-01"), null);
});
check("yield estimate 100 dfls = 60-70 kg", () => {
  const r = m.estimateYield(100);
  assert.strictEqual(r.kgLo, 60); assert.strictEqual(r.kgHi, 70);
  assert.strictEqual(r.oldLo, 20); assert.strictEqual(r.oldHi, 25);
  assert.strictEqual(m.estimateYield(0), null);
  assert.strictEqual(m.estimateYield("x"), null);
  assert.strictEqual(m.estimateYield(-5), null);
});
check("filament km for 1000 cocoons", () => {
  const r = m.filamentKm(1000);
  assert.strictEqual(r.loKm, 300); assert.strictEqual(r.hiKm, 900);
  assert.strictEqual(m.filamentKm(0), null);
});
check("type search EN/BN/scientific", () => {
  assert.strictEqual(m.searchTypes("").length, 3);
  assert.strictEqual(m.searchTypes("eri").length, 1);
  assert.strictEqual(m.searchTypes("তুঁত").length, 1);
  assert.strictEqual(m.searchTypes("Bombyx").length, 1);
  assert.strictEqual(m.searchTypes("zzz").length, 0);
});
check("glossary 12 terms, searchable", () => {
  assert.strictEqual(m.GLOSSARY.length, 12);
  assert.strictEqual(m.searchGlossary("reeling").length, 1);
  assert.strictEqual(m.searchGlossary("গুটি").length >= 1, true);
  assert.strictEqual(m.searchGlossary("").length, 12);
});
check("quiz 8 questions, valid answers", () => {
  assert.strictEqual(m.QUIZ.length, 8);
  for (const q of m.QUIZ) {
    assert.ok(q.a >= 0 && q.a < q.opts.length);
    assert.ok(q.q.en && q.q.bn && q.f.en && q.f.bn);
  }
});
check("batch validation", () => {
  const today = "2026-12-16";
  assert.strictEqual(m.validateBatch({ name: "Spring", start: "2026-12-01", dfls: 100, kg: 65 }, today), null);
  assert.strictEqual(m.validateBatch({ name: " ", start: "2026-12-01", dfls: 100 }, today), "name");
  assert.strictEqual(m.validateBatch({ name: "x", start: "2026-02-30", dfls: 100 }, today), "date");
  assert.strictEqual(m.validateBatch({ name: "x", start: "2027-01-01", dfls: 100 }, today), "future");
  assert.strictEqual(m.validateBatch({ name: "x", start: "2026-12-01", dfls: 0 }, today), "dfls");
  assert.strictEqual(m.validateBatch({ name: "x", start: "2026-12-01", dfls: 10, kg: -1 }, today), "kg");
});
check("batch stats", () => {
  const s = m.batchStats([{ dfls: 100, kg: 65 }, { dfls: 50, kg: "" }]);
  assert.strictEqual(s.count, 2); assert.strictEqual(s.dfls, 150);
  assert.strictEqual(s.kg, 65); assert.strictEqual(s.kgPer100, 43.3);
  assert.strictEqual(m.batchStats([]).kgPer100, null);
});
check("export/import round-trip, strict reject", () => {
  const state = { batches: [{ name: "বসন্ত", start: "2026-12-01", dfls: 100, kg: 65 }], best: 7 };
  const back = m.importJSON(m.exportJSON(state));
  assert.deepStrictEqual(back, state);
  assert.strictEqual(m.importJSON("{}"), null);
  assert.strictEqual(m.importJSON("not json"), null);
  assert.strictEqual(m.importJSON(JSON.stringify({ app: "silkworm-bd", batches: [{ name: "", start: "2026-01-01", dfls: 1 }] })), null);
});
check("no prices or phone numbers in data", () => {
  const blob = JSON.stringify([m.FACTS, m.TYPES, m.STAGES, m.QUIZ, m.GLOSSARY]);
  assert.ok(!/taka|BDT|Tk\.?\s?\d|01[3-9]\d{8}/i.test(blob));
});
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
