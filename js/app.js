"use strict";
/* Silkworm BD — offline bilingual guide to silkworms & sericulture in Bangladesh.
   Pure logic first (exported for node tests), DOM rendering guarded below. */

const FACTS = [
  { big: { en: "Rajshahi", bn: "রাজশাহী" },
    t: { en: "Bangladesh's silk city", bn: "বাংলাদেশের রেশমের শহর" },
    d: { en: "The Bangladesh Sericulture Development Board (BSDB), under the Ministry of Textiles and Jute, is headquartered in Rajshahi — the historic centre of Bengal silk.",
         bn: "বস্ত্র ও পাট মন্ত্রণালয়ের অধীন বাংলাদেশ রেশম উন্নয়ন বোর্ডের (বিরেউবো) সদর দপ্তর রাজশাহীতে — বাংলার রেশমের ঐতিহাসিক কেন্দ্র।" },
    src: "BSDB / Act 13 of 2013" },
  { big: { en: "2013", bn: "২০১৩" },
    t: { en: "One board from three bodies", bn: "তিন প্রতিষ্ঠান মিলে এক বোর্ড" },
    d: { en: "The BSDB Act 2013 (Act No. 13, 7 March 2013) merged the Bangladesh Sericulture Board, the Sericulture Research and Training Institute and the Bangladesh Silk Foundation. The earlier board began in February 1978 under a 1977 ordinance.",
         bn: "বাংলাদেশ রেশম উন্নয়ন বোর্ড আইন, ২০১৩ (আইন নং ১৩, ৭ মার্চ ২০১৩) বাংলাদেশ রেশম বোর্ড, রেশম গবেষণা ও প্রশিক্ষণ ইনস্টিটিউট এবং বাংলাদেশ সিল্ক ফাউন্ডেশনকে একীভূত করে। আগের বোর্ড ১৯৭৭ সালের অধ্যাদেশে ১৯৭৮ সালের ফেব্রুয়ারিতে কাজ শুরু করে।" },
    src: "BSDB history" },
  { big: { en: "5 instars", bn: "৫টি ধাপ" },
    t: { en: "Four moults, one cocoon", bn: "চারবার খোলস বদল, একটি গুটি" },
    d: { en: "A Bombyx mori larva grows through five instars separated by four moults, feeding almost only on mulberry leaves for roughly 24–30 days before spinning.",
         bn: "Bombyx mori-এর শূককীট চারবার খোলস বদলে পাঁচটি ধাপ (ইনস্টার) পার হয়; গুটি বাঁধার আগে প্রায় ২৪–৩০ দিন ধরে প্রায় শুধু তুঁত পাতা খায়।" },
    src: "Life-cycle references, 2026" },
  { big: { en: "300–900 m", bn: "৩০০–৯০০ মি" },
    t: { en: "One unbroken filament", bn: "একটি অবিচ্ছিন্ন সুতো" },
    d: { en: "A single cocoon is spun from one continuous silk filament, commonly 300–900 metres long (race and conditions change it). Several filaments are reeled together into one usable thread.",
         bn: "একটি গুটি একটি অবিচ্ছিন্ন রেশম সুতো দিয়ে বোনা, সাধারণত ৩০০–৯০০ মিটার লম্বা (জাত ও পরিবেশে বদলায়)। কয়েকটি সুতো একসঙ্গে পাকিয়ে ব্যবহারযোগ্য সুতো হয়।" },
    src: "Life-cycle references, 2026" },
  { big: { en: "60–70 kg", bn: "৬০–৭০ কেজি" },
    t: { en: "Cocoons per 100 layings", bn: "প্রতি ১০০ ডিম-পাড়ায় গুটি" },
    d: { en: "Improved hybrid eggs are reported to yield about 60–70 kg of cocoons per 100 disease-free layings (dfls), up from 20–25 kg with older races. Real yields vary with leaf, season and care.",
         bn: "উন্নত হাইব্রিড ডিমে প্রতি ১০০ রোগমুক্ত ডিম-পাড়া (dfl) থেকে প্রায় ৬০–৭০ কেজি গুটি পাওয়া যায় বলে জানা যায়; পুরনো জাতে ছিল ২০–২৫ কেজি। পাতা, ঋতু ও যত্নে প্রকৃত ফলন বদলায়।" },
    src: "BSDB productivity summary" },
  { big: { en: "3 silks", bn: "৩ ধরনের রেশম" },
    t: { en: "Mulberry, eri and tassar", bn: "তুঁত, এন্ডি ও তসর" },
    d: { en: "Banglapedia records three silks long produced in Bengal: mulberry silk (generally the most valuable), endi/eri silk and tassar silk. Ganges silk was known in Italy as early as the 13th century.",
         bn: "বাংলাপিডিয়া অনুযায়ী বাংলায় দীর্ঘদিন তিন ধরনের রেশম তৈরি হতো: তুঁত রেশম (সাধারণত সবচেয়ে মূল্যবান), এন্ডি/এরি রেশম ও তসর রেশম। ত্রয়োদশ শতকেই ইতালিতে ‘গঙ্গা রেশম’ পরিচিত ছিল।" },
    src: "Banglapedia, 'Silk'" }
];

const TYPES = [
  { id: "mulberry", name: { en: "Mulberry silk", bn: "তুঁত রেশম" }, sci: "Bombyx mori",
    food: { en: "Mulberry leaves (Morus spp.)", bn: "তুঁত পাতা (Morus)" },
    home: { en: "Fully domesticated; reared indoors on trays", bn: "সম্পূর্ণ গৃহপালিত; ঘরে ট্রেতে পালন করা হয়" },
    note: { en: "The finest, most valuable Bengal silk; the worm behind Rajshahi silk. Adult moths do not feed and barely fly.",
            bn: "বাংলার সবচেয়ে সূক্ষ্ম ও মূল্যবান রেশম; রাজশাহী রেশমের পোকা। পূর্ণাঙ্গ মথ খায় না, প্রায় উড়তেও পারে না।" } },
  { id: "eri", name: { en: "Eri (endi) silk", bn: "এরি (এন্ডি) রেশম" }, sci: "Samia ricini",
    food: { en: "Castor leaves", bn: "ভেরেণ্ডা (ক্যাস্টর) পাতা" },
    home: { en: "Domesticated; reared at home, cocoon is open-ended", bn: "গৃহপালিত; বাড়িতে পালন, গুটির এক প্রান্ত খোলা" },
    note: { en: "Because the cocoon is open-ended, the moth can emerge and the silk is spun rather than reeled — a warmer, matte yarn.",
            bn: "গুটি খোলা-প্রান্ত বলে মথ বেরিয়ে যেতে পারে; এই রেশম পাকিয়ে (স্পান) সুতো হয়, রিলিং নয় — উষ্ণ ও ম্যাট সুতো।" } },
  { id: "tassar", name: { en: "Tassar silk", bn: "তসর রেশম" }, sci: "Antheraea spp.",
    food: { en: "Forest tree leaves (wild/semi-wild rearing)", bn: "বনের গাছের পাতা (বন্য/অর্ধ-বন্য পালন)" },
    home: { en: "Wild moths, cocoons gathered from trees", bn: "বন্য মথ, গাছ থেকে গুটি সংগ্রহ" },
    note: { en: "A coarser, golden-brown wild silk with a long history in Bengal alongside mulberry and eri.",
            bn: "মোটা, সোনালি-বাদামি বন্য রেশম; তুঁত ও এরির পাশাপাশি বাংলায় এর দীর্ঘ ইতিহাস আছে।" } }
];

/* Typical Bombyx mori ranges (days). Labelled typical in-app: race/temperature shift them. */
const STAGES = [
  { id: "egg",    lo: 10, hi: 14, name: { en: "Egg (incubation)", bn: "ডিম (তা দেওয়া)" },
    d: { en: "Non-diapause eggs hatch in about 10–14 days near 25 °C. A female lays roughly 300–500 eggs.",
         bn: "সুপ্তাবস্থা ছাড়া ডিম প্রায় ২৫ °সে.-এ ১০–১৪ দিনে ফোটে। একটি স্ত্রী মথ প্রায় ৩০০–৫০০ ডিম পাড়ে।" } },
  { id: "larva",  lo: 24, hi: 30, name: { en: "Larva (5 instars)", bn: "শূককীট (৫ ধাপ)" },
    d: { en: "Feeds on mulberry, moults four times, grows from ~3 mm to about 7–8 cm.",
         bn: "তুঁত পাতা খায়, চারবার খোলস বদলায়, ~৩ মিমি থেকে প্রায় ৭–৮ সেমি হয়।" } },
  { id: "spin",   lo: 2,  hi: 3,  name: { en: "Spinning the cocoon", bn: "গুটি বাঁধা" },
    d: { en: "The mature larva stops feeding and spins for about 2–3 days on a frame (chandrika).",
         bn: "পরিপক্ব শূককীট খাওয়া বন্ধ করে কাঠামোতে (চন্দ্রিকা) প্রায় ২–৩ দিন গুটি বাঁধে।" } },
  { id: "pupa",   lo: 10, hi: 14, name: { en: "Pupa inside cocoon", bn: "গুটির ভেতরে পিউপা" },
    d: { en: "If left alone, the moth emerges after roughly 10–14 days — reeling cocoons are harvested before that.",
         bn: "ছেড়ে দিলে প্রায় ১০–১৪ দিনে মথ বের হয় — রিলিংয়ের গুটি তার আগেই সংগ্রহ করা হয়।" } },
  { id: "adult",  lo: 5,  hi: 10, name: { en: "Adult moth", bn: "পূর্ণাঙ্গ মথ" },
    d: { en: "Cream-white, 4–5 cm wingspan, does not feed, lives about 5–10 days — long enough to mate and lay.",
         bn: "ক্রিম-সাদা, ডানা ৪–৫ সেমি, খায় না, বাঁচে প্রায় ৫–১০ দিন — মিলন ও ডিম পাড়ার জন্য যথেষ্ট।" } }
];

const GLOSSARY = [
  ["Sericulture", "রেশম চাষ", "Rearing silkworms for silk.", "রেশমের জন্য রেশম পোকা পালন।"],
  ["Moriculture", "তুঁত চাষ", "Growing mulberry, the silkworm's food plant.", "রেশম পোকার খাবার তুঁত গাছের চাষ।"],
  ["DFL", "রোগমুক্ত ডিম-পাড়া", "Disease-free laying: eggs from one tested moth.", "পরীক্ষিত একটি মথের ডিমের পাড়া।"],
  ["Chawki", "চাকি / কচি পোকা", "Young (early-instar) silkworms, reared with extra care.", "কচি বয়সের রেশম পোকা, বাড়তি যত্নে পালন হয়।"],
  ["Instar", "ইনস্টার (ধাপ)", "A larval growth stage between two moults.", "দুই খোলস-বদলের মাঝের বৃদ্ধির ধাপ।"],
  ["Moult", "খোলস বদল", "Shedding the old skin so the larva can grow.", "বাড়ার জন্য পুরনো খোলস ফেলে দেওয়া।"],
  ["Cocoon", "গুটি", "The silk shell the larva spins around itself.", "শূককীট নিজের চারপাশে বোনা রেশমের খোলস।"],
  ["Fibroin", "ফাইব্রোইন", "The core silk protein of the filament.", "সুতোর মূল রেশম প্রোটিন।"],
  ["Sericin", "সেরিসিন", "The gum coating that glues the filament together.", "সুতো জোড়া লাগিয়ে রাখা আঠালো আবরণ।"],
  ["Reeling", "রিলিং", "Unwinding cocoon filaments into raw silk thread.", "গুটির সুতো খুলে কাঁচা রেশম সুতো করা।"],
  ["Chandrika", "চন্দ্রিকা", "Bamboo frame where mature larvae spin cocoons.", "বাঁশের কাঠামো যেখানে পরিপক্ব পোকা গুটি বাঁধে।"],
  ["BSDB", "বিরেউবো", "Bangladesh Sericulture Development Board, Rajshahi.", "বাংলাদেশ রেশম উন্নয়ন বোর্ড, রাজশাহী।"]
].map(([en, bn, den, dbn]) => ({ term: { en, bn }, d: { en: den, bn: dbn } }));

const QUIZ = [
  { q: { en: "What does a Bombyx mori larva almost only eat?", bn: "Bombyx mori শূককীট প্রায় শুধু কী খায়?" },
    opts: [{ en: "Mulberry leaves", bn: "তুঁত পাতা" }, { en: "Castor leaves", bn: "ভেরেণ্ডা পাতা" }, { en: "Rice leaves", bn: "ধানের পাতা" }], a: 0,
    f: { en: "Mulberry (Morus) leaves — growing them is moriculture.", bn: "তুঁত পাতা — তুঁত চাষকে বলে মরিকালচার।" } },
  { q: { en: "How many instars does the larva pass through?", bn: "শূককীট কয়টি ধাপ (ইনস্টার) পার হয়?" },
    opts: [{ en: "Three", bn: "তিনটি" }, { en: "Five", bn: "পাঁচটি" }, { en: "Seven", bn: "সাতটি" }], a: 1,
    f: { en: "Five instars, separated by four moults.", bn: "পাঁচটি ধাপ, মাঝে চারবার খোলস বদল।" } },
  { q: { en: "Where is the BSDB headquartered?", bn: "বিরেউবোর সদর দপ্তর কোথায়?" },
    opts: [{ en: "Dhaka", bn: "ঢাকা" }, { en: "Khulna", bn: "খুলনা" }, { en: "Rajshahi", bn: "রাজশাহী" }], a: 2,
    f: { en: "Rajshahi, Bangladesh's silk city.", bn: "রাজশাহী — বাংলাদেশের রেশমের শহর।" } },
  { q: { en: "One cocoon filament is commonly how long?", bn: "একটি গুটির সুতো সাধারণত কত লম্বা?" },
    opts: [{ en: "3–9 metres", bn: "৩–৯ মিটার" }, { en: "30–90 metres", bn: "৩০–৯০ মিটার" }, { en: "300–900 metres", bn: "৩০০–৯০০ মিটার" }], a: 2,
    f: { en: "One continuous filament of roughly 300–900 m.", bn: "একটি অবিচ্ছিন্ন সুতো, প্রায় ৩০০–৯০০ মিটার।" } },
  { q: { en: "Eri silkworms feed mainly on…", bn: "এরি রেশম পোকা মূলত কী খায়?" },
    opts: [{ en: "Castor leaves", bn: "ভেরেণ্ডা পাতা" }, { en: "Mulberry leaves", bn: "তুঁত পাতা" }, { en: "Mango leaves", bn: "আম পাতা" }], a: 0,
    f: { en: "Castor leaves; eri cocoons are open-ended.", bn: "ভেরেণ্ডা পাতা; এরি গুটির প্রান্ত খোলা।" } },
  { q: { en: "In which year were the three silk bodies merged into BSDB?", bn: "কোন সালে তিনটি রেশম প্রতিষ্ঠান মিলে বিরেউবো হয়?" },
    opts: [{ en: "1978", bn: "১৯৭৮" }, { en: "2013", bn: "২০১৩" }, { en: "2001", bn: "২০০১" }], a: 1,
    f: { en: "BSDB Act 2013 merged the board, institute and foundation.", bn: "২০১৩ সালের আইনে বোর্ড, ইনস্টিটিউট ও ফাউন্ডেশন এক হয়।" } },
  { q: { en: "The adult silk moth…", bn: "পূর্ণাঙ্গ রেশম মথ…" },
    opts: [{ en: "Eats mulberry daily", bn: "প্রতিদিন তুঁত খায়" }, { en: "Does not feed", bn: "খায় না" }, { en: "Hunts other insects", bn: "অন্য পোকা শিকার করে" }], a: 1,
    f: { en: "It does not feed and lives about 5–10 days.", bn: "খায় না, বাঁচে প্রায় ৫–১০ দিন।" } },
  { q: { en: "Improved hybrid eggs yield about how much per 100 dfls?", bn: "উন্নত হাইব্রিড ডিমে প্রতি ১০০ dfl-এ প্রায় কত গুটি হয়?" },
    opts: [{ en: "6–7 kg", bn: "৬–৭ কেজি" }, { en: "20–25 kg", bn: "২০–২৫ কেজি" }, { en: "60–70 kg", bn: "৬০–৭০ কেজি" }], a: 2,
    f: { en: "About 60–70 kg (older races: 20–25 kg).", bn: "প্রায় ৬০–৭০ কেজি (পুরনো জাতে ২০–২৫ কেজি)।" } }
];

/* ---------- pure logic ---------- */
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function bnNum(v, lang) {
  const s = String(v);
  return lang === "bn" ? s.replace(/[0-9]/g, c => BN_DIGITS[+c]) : s;
}
function parseISODate(s) {
  if (typeof s !== "string") return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
function isoOf(d) { return d.toISOString().slice(0, 10); }
function addDays(iso, n) {
  const d = parseISODate(iso);
  if (!d || !Number.isFinite(n)) return null;
  d.setUTCDate(d.getUTCDate() + n);
  return isoOf(d);
}
/* Timeline from a hatch date: cumulative typical ranges per stage after hatching. */
function planTimeline(hatchISO) {
  if (!parseISODate(hatchISO)) return null;
  let lo = 0, hi = 0;
  const rows = [];
  for (const st of STAGES.slice(1)) {           // larva .. adult
    const startLo = lo, startHi = hi;
    lo += st.lo; hi += st.hi;
    rows.push({ id: st.id, name: st.name, d: st.d,
      start: [addDays(hatchISO, startLo), addDays(hatchISO, startHi)],
      end: [addDays(hatchISO, lo), addDays(hatchISO, hi)] });
  }
  const spin = rows[1], pupa = rows[2];
  return { hatch: hatchISO, rows,
    harvestBy: pupa.end[0],             // harvest reeling cocoons before earliest possible emergence
    mothWindow: pupa.end };
}
function estimateYield(dfls) {
  const n = Number(dfls);
  if (!Number.isFinite(n) || n <= 0 || n > 100000) return null;
  return { dfls: n, kgLo: +(n * 0.60).toFixed(1), kgHi: +(n * 0.70).toFixed(1),
           oldLo: +(n * 0.20).toFixed(1), oldHi: +(n * 0.25).toFixed(1) };
}
function filamentKm(cocoons) {
  const n = Number(cocoons);
  if (!Number.isFinite(n) || n <= 0 || n > 10000000) return null;
  return { loKm: +(n * 300 / 1000).toFixed(1), hiKm: +(n * 900 / 1000).toFixed(1) };
}
function searchTypes(q) {
  const s = String(q || "").trim().toLowerCase();
  if (!s) return TYPES.slice();
  return TYPES.filter(t => [t.name.en, t.name.bn, t.sci, t.food.en, t.food.bn]
    .some(v => v.toLowerCase().includes(s)));
}
function searchGlossary(q) {
  const s = String(q || "").trim().toLowerCase();
  if (!s) return GLOSSARY.slice();
  return GLOSSARY.filter(g => [g.term.en, g.term.bn, g.d.en, g.d.bn]
    .some(v => v.toLowerCase().includes(s)));
}
function validateBatch(b, todayISO) {
  if (!b || typeof b !== "object") return "bad";
  if (!String(b.name || "").trim()) return "name";
  if (!parseISODate(b.start)) return "date";
  if (todayISO && b.start > todayISO) return "future";
  const dfls = Number(b.dfls);
  if (!Number.isFinite(dfls) || dfls <= 0 || dfls > 100000) return "dfls";
  if (b.kg !== "" && b.kg != null && (!Number.isFinite(Number(b.kg)) || Number(b.kg) < 0)) return "kg";
  return null;
}
function batchStats(list) {
  const kg = list.reduce((s, b) => s + (Number(b.kg) || 0), 0);
  const dfls = list.reduce((s, b) => s + (Number(b.dfls) || 0), 0);
  return { count: list.length, dfls, kg: +kg.toFixed(1),
           kgPer100: dfls > 0 ? +(kg / dfls * 100).toFixed(1) : null };
}
function exportJSON(state) { return JSON.stringify({ app: "silkworm-bd", v: 1, batches: state.batches, best: state.best }, null, 2); }
function importJSON(text) {
  let o;
  try { o = JSON.parse(text); } catch { return null; }
  if (!o || o.app !== "silkworm-bd" || !Array.isArray(o.batches)) return null;
  const batches = [];
  for (const b of o.batches) {
    if (validateBatch(b, null)) return null;
    batches.push({ name: String(b.name).trim(), start: b.start, dfls: Number(b.dfls),
                   kg: b.kg === "" || b.kg == null ? "" : Number(b.kg) });
  }
  const best = Number.isFinite(Number(o.best)) ? Math.max(0, Math.min(QUIZ.length, Number(o.best))) : 0;
  return { batches, best };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { FACTS, TYPES, STAGES, GLOSSARY, QUIZ, bnNum, parseISODate, addDays,
    planTimeline, estimateYield, filamentKm, searchTypes, searchGlossary,
    validateBatch, batchStats, exportJSON, importJSON };
}

/* ---------- DOM ---------- */
if (typeof document !== "undefined") {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lang = localStorage.getItem("silkworm-lang") || "en";
  let tab = "guide";
  let state = { batches: [], best: 0 };
  try { const raw = localStorage.getItem("silkworm-state"); if (raw) { const p = importJSON(raw); if (p) state = p; } } catch {}
  const save = () => localStorage.setItem("silkworm-state", exportJSON(state));
  const L = o => o[lang];
  const N = v => bnNum(v, lang);
  const T = {
    kicker: { en: "Bangladesh · Sericulture", bn: "বাংলাদেশ · রেশম চাষ" },
    title: { en: "Silkworm BD", bn: "রেশম পোকা BD" },
    sub: { en: "An offline bilingual guide to silkworms and silk in Bangladesh — life cycle, rearing timeline, silk types, yield and your own batch log.",
           bn: "বাংলাদেশে রেশম পোকা ও রেশমের অফলাইন দ্বিভাষিক গাইড — জীবনচক্র, পালনের সময়সূচি, রেশমের ধরন, ফলন ও নিজের ব্যাচের খাতা।" },
    foot: { en: "Typical ranges only — race, temperature and leaf quality shift every date and yield. No prices are shown (they vary by season and market). Facts checked 16 Dec 2026 against BSDB history, Banglapedia and life-cycle references; sources named on each card. Works fully offline; your data stays in this browser.",
            bn: "শুধু সাধারণ পরিসর — জাত, তাপমাত্রা ও পাতার মানে প্রতিটি তারিখ ও ফলন বদলায়। কোনো দাম দেখানো হয়নি (ঋতু ও বাজারে বদলায়)। তথ্য ১৬ ডিসেম্বর ২০২৬-এ বিরেউবোর ইতিহাস, বাংলাপিডিয়া ও জীবনচক্রের সূত্রে যাচাই করা; প্রতিটি কার্ডে সূত্র দেওয়া। সম্পূর্ণ অফলাইনে চলে; আপনার তথ্য এই ব্রাউজারেই থাকে।" },
    tabs: { guide: { en: "Guide", bn: "গাইড" }, planner: { en: "Timeline", bn: "সময়সূচি" },
      types: { en: "Silk types", bn: "রেশমের ধরন" }, yield: { en: "Yield", bn: "ফলন" },
      batches: { en: "Batch log", bn: "ব্যাচ খাতা" }, quiz: { en: "Quiz", bn: "কুইজ" },
      glossary: { en: "Glossary", bn: "শব্দকোষ" } }
  };

  function renderChrome() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    $("#kicker").textContent = L(T.kicker);
    $("#title").textContent = L(T.title);
    $("#subtitle").textContent = L(T.sub);
    $("#foot").textContent = L(T.foot);
    $("#langBtn").textContent = lang === "en" ? "বাংলা" : "English";
    $("#tabs").innerHTML = Object.keys(T.tabs).map(k =>
      `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${esc(L(T.tabs[k]))}</button>`).join("");
    document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
  }

  function viewGuide() {
    return `<h2>${esc(L(T.tabs.guide))}</h2><div class="grid">` + FACTS.map(f =>
      `<article class="card"><div class="big">${esc(L(f.big))}</div><h3>${esc(L(f.t))}</h3>
       <p class="mut">${esc(L(f.d))}</p><p class="src">${esc(f.src)}</p></article>`).join("") + `</div>
       <div class="card" style="margin-top:14px"><h3>${lang === "bn" ? "জীবনচক্র এক নজরে" : "Life cycle at a glance"}</h3>
       <table><tr><th>${lang === "bn" ? "ধাপ" : "Stage"}</th><th>${lang === "bn" ? "সাধারণ সময়" : "Typical span"}</th><th></th></tr>
       ${STAGES.map(s => `<tr><td><b>${esc(L(s.name))}</b></td><td>${N(s.lo)}–${N(s.hi)} ${lang === "bn" ? "দিন" : "days"}</td><td class="mut">${esc(L(s.d))}</td></tr>`).join("")}
       </table></div>`;
  }

  function viewPlanner() {
    return `<h2>${esc(L(T.tabs.planner))}</h2><div class="card">
      <p class="mut">${lang === "bn" ? "ডিম ফোটার তারিখ দিন — সাধারণ পরিসর ধরে প্রতিটি ধাপের সম্ভাব্য তারিখ দেখাবে।" : "Enter the hatch date — each stage shows its typical date window."}</p>
      <label>${lang === "bn" ? "ফোটার তারিখ" : "Hatch date"}</label>
      <input type="date" id="hatch">
      <button class="btn" id="planBtn">${lang === "bn" ? "সময়সূচি দেখুন" : "Show timeline"}</button>
      <p class="err" id="planErr"></p><div class="out" id="planOut"></div></div>`;
  }
  function bindPlanner() {
    $("#planBtn").onclick = () => {
      const v = $("#hatch").value, plan = planTimeline(v);
      if (!plan) { $("#planErr").textContent = lang === "bn" ? "সঠিক তারিখ দিন।" : "Please enter a valid date."; $("#planOut").innerHTML = ""; return; }
      $("#planErr").textContent = "";
      $("#planOut").innerHTML = `<table><tr><th>${lang === "bn" ? "ধাপ" : "Stage"}</th><th>${lang === "bn" ? "শুরু" : "Starts"}</th><th>${lang === "bn" ? "শেষ" : "Ends"}</th></tr>
        ${plan.rows.map(r => `<tr><td><b>${esc(L(r.name))}</b><div class="mut">${esc(L(r.d))}</div></td>
          <td>${N(r.start[0])} – ${N(r.start[1])}</td><td>${N(r.end[0])} – ${N(r.end[1])}</td></tr>`).join("")}</table>
        <p><span class="tag">${lang === "bn" ? "রিলিংয়ের গুটি সংগ্রহ" : "Harvest reeling cocoons"}: ${lang === "bn" ? "এর আগে" : "before"} ${N(plan.harvestBy)}</span>
        <span class="tag">${lang === "bn" ? "মথ বের হওয়ার সম্ভাব্য সময়" : "Moth emergence window"}: ${N(plan.mothWindow[0])} – ${N(plan.mothWindow[1])}</span></p>`;
    };
  }

  function viewTypes() {
    return `<h2>${esc(L(T.tabs.types))}</h2>
      <input id="typeQ" placeholder="${lang === "bn" ? "খুঁজুন: তুঁত, এরি, Bombyx…" : "Search: mulberry, eri, Bombyx…"}">
      <div class="grid" id="typeGrid" style="margin-top:14px"></div>`;
  }
  function drawTypes() {
    const list = searchTypes($("#typeQ").value);
    $("#typeGrid").innerHTML = list.length ? list.map(t =>
      `<article class="card"><h3>${esc(L(t.name))}</h3><p><i>${esc(t.sci)}</i></p>
       <p class="mut"><b>${lang === "bn" ? "খাবার" : "Food"}:</b> ${esc(L(t.food))}<br>
       <b>${lang === "bn" ? "পালন" : "Rearing"}:</b> ${esc(L(t.home))}</p>
       <p class="mut">${esc(L(t.note))}</p></article>`).join("")
      : `<div class="card empty">${lang === "bn" ? "কিছু পাওয়া যায়নি।" : "No silk type matches."}</div>`;
  }

  function viewYield() {
    return `<h2>${esc(L(T.tabs.yield))}</h2><div class="row">
      <div class="card"><h3>${lang === "bn" ? "গুটির ফলন" : "Cocoon yield"}</h3>
        <label>${lang === "bn" ? "রোগমুক্ত ডিম-পাড়া (dfl)" : "Disease-free layings (dfls)"}</label>
        <input type="number" id="dfls" min="1" placeholder="100">
        <button class="btn" id="yieldBtn">${lang === "bn" ? "হিসাব করুন" : "Estimate"}</button>
        <p class="err" id="yieldErr"></p><div class="out" id="yieldOut"></div></div>
      <div class="card"><h3>${lang === "bn" ? "সুতোর দৈর্ঘ্য" : "Filament length"}</h3>
        <label>${lang === "bn" ? "গুটির সংখ্যা" : "Number of cocoons"}</label>
        <input type="number" id="cocoons" min="1" placeholder="1000">
        <button class="btn" id="filBtn">${lang === "bn" ? "হিসাব করুন" : "Estimate"}</button>
        <p class="err" id="filErr"></p><div class="out" id="filOut"></div></div></div>
      <p class="mut">${lang === "bn" ? "ভিত্তি: উন্নত হাইব্রিডে প্রতি ১০০ dfl-এ ৬০–৭০ কেজি (পুরনো জাত ২০–২৫ কেজি); প্রতি গুটিতে ৩০০–৯০০ মিটার সুতো। প্রকৃত ফলন বদলাতে পারে।"
        : "Basis: improved hybrids at 60–70 kg per 100 dfls (older races 20–25 kg); 300–900 m of filament per cocoon. Real results vary."}</p>`;
  }
  function bindYield() {
    $("#yieldBtn").onclick = () => {
      const r = estimateYield($("#dfls").value);
      if (!r) { $("#yieldErr").textContent = lang === "bn" ? "১ বা তার বেশি সংখ্যা দিন।" : "Enter a number of 1 or more."; $("#yieldOut").innerHTML = ""; return; }
      $("#yieldErr").textContent = "";
      $("#yieldOut").innerHTML = `<div class="big">${N(r.kgLo)}–${N(r.kgHi)} ${lang === "bn" ? "কেজি" : "kg"}</div>
        <p class="mut">${lang === "bn" ? `পুরনো জাতে হতো প্রায় ${N(r.oldLo)}–${N(r.oldHi)} কেজি।` : `Older races would give about ${r.oldLo}–${r.oldHi} kg.`}</p>`;
    };
    $("#filBtn").onclick = () => {
      const r = filamentKm($("#cocoons").value);
      if (!r) { $("#filErr").textContent = lang === "bn" ? "১ বা তার বেশি সংখ্যা দিন।" : "Enter a number of 1 or more."; $("#filOut").innerHTML = ""; return; }
      $("#filErr").textContent = "";
      $("#filOut").innerHTML = `<div class="big">${N(r.loKm)}–${N(r.hiKm)} ${lang === "bn" ? "কিমি" : "km"}</div>
        <p class="mut">${lang === "bn" ? "মোট সুতোর দৈর্ঘ্য (রিলিংয়ে কিছু অংশ নষ্ট হয়)।" : "Total filament length (some is lost in reeling)."}</p>`;
    };
  }

  function viewBatches() {
    const st = batchStats(state.batches);
    return `<h2>${esc(L(T.tabs.batches))}</h2>
      <div class="grid">
        <div class="card"><div class="big">${N(st.count)}</div><p class="mut">${lang === "bn" ? "ব্যাচ" : "batches"}</p></div>
        <div class="card"><div class="big">${N(st.dfls)}</div><p class="mut">dfl</p></div>
        <div class="card"><div class="big">${N(st.kg)} ${lang === "bn" ? "কেজি" : "kg"}</div><p class="mut">${lang === "bn" ? "মোট গুটি" : "total cocoons"}</p></div>
        <div class="card"><div class="big">${st.kgPer100 == null ? "—" : N(st.kgPer100)}</div><p class="mut">${lang === "bn" ? "কেজি / ১০০ dfl" : "kg per 100 dfls"}</p></div>
      </div>
      <div class="card" style="margin-top:14px"><h3>${lang === "bn" ? "নতুন ব্যাচ" : "Add a batch"}</h3>
        <div class="row"><div><label>${lang === "bn" ? "নাম" : "Name"}</label><input id="bName" placeholder="${lang === "bn" ? "যেমন: বসন্ত ব্যাচ" : "e.g. Spring batch"}"></div>
        <div><label>${lang === "bn" ? "শুরুর তারিখ" : "Start date"}</label><input type="date" id="bStart"></div>
        <div><label>dfl</label><input type="number" id="bDfls" min="1" placeholder="100"></div>
        <div><label>${lang === "bn" ? "গুটি (কেজি, ঐচ্ছিক)" : "Cocoons kg (optional)"}</label><input type="number" id="bKg" min="0" step="0.1"></div></div>
        <button class="btn" id="bAdd">${lang === "bn" ? "যোগ করুন" : "Add batch"}</button>
        <p class="err" id="bErr"></p>
        <div id="bList">${state.batches.length ? `<table><tr><th>${lang === "bn" ? "নাম" : "Name"}</th><th>${lang === "bn" ? "শুরু" : "Start"}</th><th>dfl</th><th>${lang === "bn" ? "কেজি" : "kg"}</th><th></th></tr>
          ${state.batches.map((b, i) => `<tr><td>${esc(b.name)}</td><td>${N(b.start)}</td><td>${N(b.dfls)}</td><td>${b.kg === "" ? "—" : N(b.kg)}</td>
            <td><button class="del" data-del="${i}">${lang === "bn" ? "মুছুন" : "Delete"}</button></td></tr>`).join("")}</table>`
          : `<p class="empty">${lang === "bn" ? "এখনো কোনো ব্যাচ নেই।" : "No batches yet — add your first above."}</p>`}</div>
        <button class="btn ghost" id="bExport">${lang === "bn" ? "JSON রপ্তানি" : "Export JSON"}</button>
        <button class="btn ghost" id="bImportBtn">${lang === "bn" ? "JSON আমদানি" : "Import JSON"}</button>
        <input type="file" id="bFile" accept=".json,application/json" hidden>
        <button class="btn danger" id="bErase">${lang === "bn" ? "সব মুছুন" : "Erase all"}</button>
        <p class="err" id="bMsg"></p></div>`;
  }
  function bindBatches() {
    $("#bAdd").onclick = () => {
      const b = { name: $("#bName").value, start: $("#bStart").value,
                  dfls: $("#bDfls").value, kg: $("#bKg").value };
      const today = new Date().toISOString().slice(0, 10);
      const err = validateBatch(b, today);
      if (err) {
        $("#bErr").textContent = { name: lang === "bn" ? "নাম দিন।" : "Give the batch a name.",
          date: lang === "bn" ? "সঠিক তারিখ দিন।" : "Enter a valid start date.",
          future: lang === "bn" ? "শুরুর তারিখ ভবিষ্যতে হতে পারে না।" : "Start date cannot be in the future.",
          dfls: lang === "bn" ? "dfl ১ বা বেশি হতে হবে।" : "dfls must be 1 or more.",
          kg: lang === "bn" ? "কেজি ঋণাত্মক হতে পারে না।" : "kg cannot be negative." }[err] || err;
        return;
      }
      state.batches.push({ name: b.name.trim(), start: b.start, dfls: Number(b.dfls),
                           kg: b.kg === "" ? "" : Number(b.kg) });
      save(); render();
    };
    document.querySelectorAll("[data-del]").forEach(btn => btn.onclick = () => {
      state.batches.splice(+btn.dataset.del, 1); save(); render();
    });
    $("#bExport").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([exportJSON(state)], { type: "application/json" }));
      a.download = "silkworm-bd.json"; a.click(); URL.revokeObjectURL(a.href);
    };
    $("#bImportBtn").onclick = () => $("#bFile").click();
    $("#bFile").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const parsed = importJSON(await f.text());
      if (!parsed) { $("#bMsg").textContent = lang === "bn" ? "এই ফাইলটি সিল্কওয়ার্ম BD-এর নয় বা নষ্ট।" : "That file is not a valid Silkworm BD export."; return; }
      state = parsed; save(); render();
    };
    $("#bErase").onclick = () => {
      const word = prompt(lang === "bn" ? "নিশ্চিত করতে DELETE লিখুন" : "Type DELETE to erase everything");
      if (word === "DELETE") { state = { batches: [], best: 0 }; save(); render(); }
    };
  }

  let quiz = null;
  function viewQuiz() {
    if (!quiz) return `<h2>${esc(L(T.tabs.quiz))}</h2><div class="card">
      <p class="mut">${lang === "bn" ? `${N(QUIZ.length)}টি প্রশ্ন, গাইডের তথ্য থেকে। সেরা স্কোর: ${N(state.best)}/${N(QUIZ.length)}` : `${QUIZ.length} questions from the guide. Best score: ${state.best}/${QUIZ.length}`}</p>
      <button class="btn" id="qStart">${lang === "bn" ? "শুরু করুন" : "Start quiz"}</button></div>`;
    if (quiz.i >= QUIZ.length) return `<h2>${esc(L(T.tabs.quiz))}</h2><div class="card">
      <div class="big">${N(quiz.score)}/${N(QUIZ.length)}</div>
      <p class="mut">${lang === "bn" ? `সেরা স্কোর: ${N(state.best)}/${N(QUIZ.length)}` : `Best score: ${state.best}/${QUIZ.length}`}</p>
      <button class="btn" id="qAgain">${lang === "bn" ? "আবার খেলুন" : "Play again"}</button></div>`;
    const q = QUIZ[quiz.i];
    return `<h2>${esc(L(T.tabs.quiz))}</h2><div class="card">
      <div class="bar"><i style="width:${quiz.i / QUIZ.length * 100}%"></i></div>
      <p class="mut">${lang === "bn" ? "প্রশ্ন" : "Question"} ${N(quiz.i + 1)}/${N(QUIZ.length)} · ${lang === "bn" ? "স্কোর" : "Score"} ${N(quiz.score)}</p>
      <h3>${esc(L(q.q))}</h3>
      ${q.opts.map((o, i) => `<button class="opt ${quiz.picked != null ? (i === q.a ? "right" : i === quiz.picked ? "wrong" : "") : ""}" data-opt="${i}" ${quiz.picked != null ? "disabled" : ""}>${esc(L(o))}</button>`).join("")}
      ${quiz.picked != null ? `<p class="mut">${esc(L(q.f))}</p><button class="btn" id="qNext">${lang === "bn" ? "পরের প্রশ্ন" : "Next"}</button>` : ""}
      </div>`;
  }
  function bindQuiz() {
    const start = $("#qStart") || $("#qAgain");
    if (start) start.onclick = () => { quiz = { i: 0, score: 0, picked: null }; render(); };
    document.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => {
      quiz.picked = +b.dataset.opt;
      if (quiz.picked === QUIZ[quiz.i].a) quiz.score++;
      render();
    });
    const next = $("#qNext");
    if (next) next.onclick = () => {
      quiz.i++; quiz.picked = null;
      if (quiz.i >= QUIZ.length && quiz.score > state.best) { state.best = quiz.score; save(); }
      render();
    };
  }

  function viewGlossary() {
    return `<h2>${esc(L(T.tabs.glossary))}</h2>
      <input id="gQ" placeholder="${lang === "bn" ? "শব্দ খুঁজুন…" : "Search terms…"}">
      <div class="card" style="margin-top:14px" id="gList"></div>`;
  }
  function drawGlossary() {
    const list = searchGlossary($("#gQ").value);
    $("#gList").innerHTML = list.length
      ? `<table>${list.map(g => `<tr><td><b>${esc(L(g.term))}</b></td><td class="mut">${esc(L(g.d))}</td></tr>`).join("")}</table>`
      : `<p class="empty">${lang === "bn" ? "কিছু পাওয়া যায়নি।" : "No term matches."}</p>`;
  }

  function render() {
    renderChrome();
    const app = $("#app");
    if (tab === "guide") app.innerHTML = viewGuide();
    else if (tab === "planner") { app.innerHTML = viewPlanner(); bindPlanner(); }
    else if (tab === "types") { app.innerHTML = viewTypes(); drawTypes(); $("#typeQ").oninput = drawTypes; }
    else if (tab === "yield") { app.innerHTML = viewYield(); bindYield(); }
    else if (tab === "batches") { app.innerHTML = viewBatches(); bindBatches(); }
    else if (tab === "quiz") { app.innerHTML = viewQuiz(); bindQuiz(); }
    else { app.innerHTML = viewGlossary(); drawGlossary(); $("#gQ").oninput = drawGlossary; }
  }
  $("#langBtn").onclick = () => {
    lang = lang === "en" ? "bn" : "en";
    localStorage.setItem("silkworm-lang", lang);
    render();
  };
  render();
}
