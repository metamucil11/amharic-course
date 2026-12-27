/* Amharic utilities: fidel tables, answer normalization, transliteration matching,
   number words and Ethiopian time. Works in the browser (window.AM) and in Node (tests). */
(function (root) {
  "use strict";

  // ---------- Fidel tables ----------
  // Each base consonant with its Unicode code point (1st order) and the labialized/extra forms.
  const CONSONANTS = [
    { base: 0x1200, name: "ሀ", tr: "h" },
    { base: 0x1208, name: "ለ", tr: "l", extra: [0x120F] },
    { base: 0x1210, name: "ሐ", tr: "h", extra: [0x1217] },
    { base: 0x1218, name: "መ", tr: "m", extra: [0x121F] },
    { base: 0x1220, name: "ሠ", tr: "s", extra: [0x1227] },
    { base: 0x1228, name: "ረ", tr: "r", extra: [0x122F] },
    { base: 0x1230, name: "ሰ", tr: "s", extra: [0x1237] },
    { base: 0x1238, name: "ሸ", tr: "sh", extra: [0x123F] },
    { base: 0x1240, name: "ቀ", tr: "k", extra: [0x1248, 0x124A, 0x124B, 0x124C, 0x124D] },
    { base: 0x1260, name: "በ", tr: "b", extra: [0x1267] },
    { base: 0x1268, name: "ቨ", tr: "v", extra: [0x126F] },
    { base: 0x1270, name: "ተ", tr: "t", extra: [0x1277] },
    { base: 0x1278, name: "ቸ", tr: "ch", extra: [0x127F] },
    { base: 0x1280, name: "ኀ", tr: "h", extra: [0x1288, 0x128A, 0x128B, 0x128C, 0x128D] },
    { base: 0x1290, name: "ነ", tr: "n", extra: [0x1297] },
    { base: 0x1298, name: "ኘ", tr: "gn", extra: [0x129F] },
    { base: 0x12A0, name: "አ", tr: "a", extra: [0x12A7] },
    { base: 0x12A8, name: "ከ", tr: "k", extra: [0x12B0, 0x12B2, 0x12B3, 0x12B4, 0x12B5] },
    { base: 0x12B8, name: "ኸ", tr: "kh", extra: [0x12C0, 0x12C2, 0x12C3, 0x12C4, 0x12C5] },
    { base: 0x12C8, name: "ወ", tr: "w" },
    { base: 0x12D0, name: "ዐ", tr: "a" },
    { base: 0x12D8, name: "ዘ", tr: "z", extra: [0x12DF] },
    { base: 0x12E0, name: "ዠ", tr: "zh", extra: [0x12E7] },
    { base: 0x12E8, name: "የ", tr: "y" },
    { base: 0x12F0, name: "ደ", tr: "d", extra: [0x12F7] },
    { base: 0x1300, name: "ጀ", tr: "j", extra: [0x1307] },
    { base: 0x1308, name: "ገ", tr: "g", extra: [0x1310, 0x1312, 0x1313, 0x1314, 0x1315] },
    { base: 0x1320, name: "ጠ", tr: "t", extra: [0x1327] },
    { base: 0x1328, name: "ጨ", tr: "ch", extra: [0x132F] },
    { base: 0x1330, name: "ጰ", tr: "p", extra: [0x1337] },
    { base: 0x1338, name: "ጸ", tr: "ts", extra: [0x133F] },
    { base: 0x1340, name: "ፀ", tr: "ts" },
    { base: 0x1348, name: "ፈ", tr: "f", extra: [0x134F] },
    { base: 0x1350, name: "ፐ", tr: "p", extra: [0x1357] }
  ];
  const VOWELS = ["e", "u", "i", "a", "ie", "(i)", "o"];   // 7 orders, learner's transliteration
  const ORDER_NAMES = ["1st (ግዕዝ)", "2nd (ካዕብ)", "3rd (ሣልስ)", "4th (ራብዕ)", "5th (ኃምስ)", "6th (ሳድስ)", "7th (ሳብዕ)"];
  const PUNCT = [{ ch: "።", name: "full stop" }, { ch: "፣", name: "comma" }, { ch: "፤", name: "semicolon" }, { ch: "?", name: "question" }];
  const ETHIOPIC_DIGITS = null; // not used; Arabic numerals are used in the materials

  function orders(c) {
    const out = [];
    for (let i = 0; i < 7; i++) out.push(String.fromCharCode(c.base + i));
    return out;
  }
  function extras(c) { return (c.extra || []).map(cp => String.fromCharCode(cp)); }

  function fidelTable() {
    return CONSONANTS.map(c => ({ name: c.name, tr: c.tr, orders: orders(c), extras: extras(c) }));
  }

  // ---------- Normalization for answer checking ----------
  // Homophone families: ሐ,ኀ -> ሀ ; ሠ -> ሰ ; ዐ -> አ ; ፀ -> ጸ   (all 7 orders + labialized forms)
  const HOMOPHONE_MAP = (function () {
    const m = {};
    const fam = [
      [0x1210, 0x1200, 7], [0x1280, 0x1200, 7],   // ሐ, ኀ -> ሀ
      [0x1220, 0x1230, 8],                         // ሠ (incl. ሧ) -> ሰ
      [0x12D0, 0x12A0, 7],                         // ዐ -> አ
      [0x1340, 0x1338, 7]                          // ፀ -> ጸ
    ];
    fam.forEach(([from, to, n]) => { for (let i = 0; i < n; i++) m[String.fromCharCode(from + i)] = String.fromCharCode(to + i); });
    // labialized ha-forms: ሗ (1217) and ኈ-family -> ኋ-family kept as ኋ etc.
    m["ሗ"] = "ኋ";
    return m;
  })();

  function homophoneFold(s) {
    let out = "";
    for (const ch of s) out += HOMOPHONE_MAP[ch] || ch;
    return out;
  }

  function normalizeAm(s) {
    if (s == null) return "";
    let t = String(s);
    t = t.replace(/።።|፡፡/g, "።");    // ፡፡ -> ።
    t = t.replace(/፡/g, " ");              // ፡ word separator -> space
    t = t.replace(/[​-‍﻿]/g, ""); // zero-width chars
    t = t.trim();
    t = t.replace(/[።፣፤፥፦፧፨?!.,;:'"“”‘’()\-…]+$/g, "");   // final punctuation
    t = t.replace(/^[።፣፤?!.,;:'"“”‘’()\-…]+/g, "");
    t = t.replace(/\s*([።፣፤፥?!,])\s*/g, "$1 ");            // tidy internal punctuation spacing
    t = t.replace(/\s+/g, " ").trim();
    return t;
  }

  // Returns { correct, exact, note } for a typed Amharic answer against expected + accept list.
  function checkAm(input, expected, accept) {
    const cands = [expected].concat(accept || []).filter(x => x != null && x !== "");
    const inN = normalizeAm(input);
    if (!inN) return { correct: false, exact: false };
    for (const c of cands) {
      if (normalizeAm(c) === inN) return { correct: true, exact: true };
    }
    const inF = homophoneFold(inN);
    for (const c of cands) {
      if (homophoneFold(normalizeAm(c)) === inF) {
        return { correct: true, exact: false, note: "Correct. Your materials spell it: " + c };
      }
    }
    return { correct: false, exact: false };
  }

  // ---------- Transliteration matching ----------
  function trKey(s) {
    if (s == null) return "";
    let t = String(s).toLowerCase();
    t = t.normalize("NFD").replace(/[̀-ͯ]/g, "");  // é -> e, etc.
    t = t.replace(/[\s\-'’`._,()/]/g, "");
    t = t.replace(/ə|ǝ/g, "i");
    t = t.replace(/ee/g, "i").replace(/ie/g, "e").replace(/ai/g, "ay");
    t = t.replace(/gn/g, "ny").replace(/q/g, "k").replace(/x/g, "sh").replace(/ph/g, "f");
    t = t.replace(/(.)\1+/g, "$1");   // single or double consonants treated alike
    t = t.replace(/[^a-z0-9]/g, "");
    return t;
  }
  // Edit distance, used to allow small spelling differences in transliteration.
  function editDistance(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  // Accepts the learner's spelling and reasonable variants: after trKey() folding, small differences are
  // allowed (1 letter for short words, more for long ones) as long as the first letter matches.
  function checkTr(input, expected, acceptTr) {
    const cands = [expected].concat(acceptTr || []).filter(Boolean);
    const k = trKey(input);
    if (!k) return { correct: false };
    for (const c of cands) if (trKey(c) === k) return { correct: true, exact: String(c).toLowerCase().replace(/\s/g, "") === String(input).toLowerCase().replace(/\s/g, "") };
    for (const c of cands) {
      const ck = trKey(c);
      const tol = Math.min(3, Math.max(1, Math.floor(ck.length / 4)));
      if (ck[0] === k[0] && editDistance(ck, k) <= tol) return { correct: true, exact: false, note: "Close enough; your materials write it " + c };
    }
    return { correct: false };
  }

  // English answers: case-insensitive, ignore punctuation and articles, accept alternatives split by "/" or "; ".
  function enKey(s) {
    return String(s || "").toLowerCase().replace(/[‘’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\b(the|a|an|to)\b/g, " ").replace(/\s+/g, " ").trim();
  }
  function checkEn(input, expected, accept) {
    const cands = [];
    [expected].concat(accept || []).forEach(c => { if (c) String(c).split(/\s*[;/]\s*|\s*\bor\b\s*/).forEach(x => cands.push(x)); });
    const k = enKey(input);
    if (!k) return { correct: false };
    return { correct: cands.some(c => enKey(c) === k) };
  }

  // ---------- Numbers ----------
  const ONES = ["", "አንድ", "ሁለት", "ሦስት", "አራት", "አምስት", "ስድስት", "ሰባት", "ስምንት", "ዘጠኝ"];
  const TENS = ["", "አሥር", "ሃያ", "ሠላሳ", "አርባ", "ሃምሳ", "ሥልሳ", "ሰባ", "ሰማንያ", "ዘጠና"];
  const ONES_TR = ["", "and", "hulet", "sost", "arat", "amist", "sidist", "sebat", "simint", "zetegn"];
  const TENS_TR = ["", "asir", "haya", "selasa", "arba", "hamsa", "silsa", "seba", "semanya", "zetena"];

  function numberWords(n) {
    n = Math.floor(Number(n));
    if (isNaN(n) || n < 0) return "";
    if (n === 0) return "ዜሮ";
    const parts = [];
    if (n >= 1000000) { parts.push(numberWords(Math.floor(n / 1000000)) + " ሚሊዮን"); n %= 1000000; }
    if (n >= 1000) { const th = Math.floor(n / 1000); parts.push((th === 1 ? "አንድ" : numberWords(th)) + " ሺ"); n %= 1000; }
    if (n >= 100) { const h = Math.floor(n / 100); parts.push((h === 1 ? "" : numberWords(h) + " ") + "መቶ"); n %= 100; }
    if (n >= 20) { parts.push(TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "")); }
    else if (n >= 11) { parts.push("አሥራ " + ONES[n - 10]); }
    else if (n === 10) { parts.push("አሥር"); }
    else if (n > 0) { parts.push(ONES[n]); }
    return parts.join(" ");
  }
  function numberTr(n) {
    n = Math.floor(Number(n));
    if (n === 0) return "zero";
    const parts = [];
    if (n >= 1000) { const th = Math.floor(n / 1000); parts.push((th === 1 ? "and" : numberTr(th)) + " shi"); n %= 1000; }
    if (n >= 100) { const h = Math.floor(n / 100); parts.push((h === 1 ? "" : numberTr(h) + " ") + "meto"); n %= 100; }
    if (n >= 20) parts.push(TENS_TR[Math.floor(n / 10)] + (n % 10 ? " " + ONES_TR[n % 10] : ""));
    else if (n >= 11) parts.push("asra " + ONES_TR[n - 10]);
    else if (n === 10) parts.push("asir");
    else if (n > 0) parts.push(ONES_TR[n]);
    return parts.join(" ");
  }

  // ---------- Ethiopian time ----------
  // Ethiopian hour = standard hour - 6, on a 12-hour clock (0 -> 12).
  function toEthiopianHour(h) {
    h = Number(h) % 12;
    let e = h - 6;
    if (e <= 0) e += 12;
    return e;
  }
  function toStandardHour(e) {
    e = Number(e) % 12;
    let h = e + 6;
    if (h > 12) h -= 12;
    if (h === 0) h = 12;
    return h;
  }
  function timeOfDayWord(h24) {
    // h24 = standard 0..23. Words as used in the learner's materials and common usage.
    if (h24 >= 6 && h24 < 12) return "ጠዋት";
    if (h24 >= 12 && h24 < 18) return "ከሰዓት";
    if (h24 >= 18 && h24 < 24) return "ማታ";
    return "ሌሊት";
  }
  // Phrase for an Ethiopian clock reading (eh 1..12, m 0..59)
  function ethiopianTimePhrase(eh, m) {
    eh = Number(eh); m = Number(m);
    const next = eh % 12 + 1;
    if (m === 0) return numberWords(eh) + " ሰዓት";
    if (m === 15) return numberWords(eh) + " ሰዓት ከሩብ";
    if (m === 30) return numberWords(eh) + " ሰዓት ተኩል";
    if (m === 45) return "ለ" + numberWords(next) + " ሰዓት ሩብ ጉዳይ";
    if (m < 30) return numberWords(eh) + " ሰዓት ከ" + numberWords(m);
    return "ለ" + numberWords(next) + " ሰዓት " + numberWords(60 - m) + " ጉዳይ";
  }
  // Convert a standard time "HH:MM" (also accepts ፡ as separator) to Ethiopian reading.
  function convertTime(str) {
    const mt = String(str).trim().match(/^(\d{1,2})\s*[:፡.]\s*(\d{1,2})/);
    if (!mt) return null;
    const h = Number(mt[1]), m = Number(mt[2]);
    if (h > 23 || m > 59) return null;
    const eh = toEthiopianHour(h);
    return { standard: pad(h) + ":" + pad(m), ethHour: eh, minute: m, ethiopian: eh + ":" + pad(m), phrase: ethiopianTimePhrase(eh, m), dayPart: timeOfDayWord(h) };
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // ---------- Word analysis ----------
  // Candidate stems of a possibly inflected word. Used by the app's tap-to-gloss and by the
  // vocabulary-containment check in tests/run-tests.js, so both agree on what counts as "known".
  const WORD_SUFFIXES = ["ዎቻችን", "ዎቻችሁ", "ዎቻቸው", "ዎችን", "ዎቹን", "ዎችም", "ዎቹም", "ዎች", "ዎቹ", "ኦችን", "ኦች", "ኦቹ",
    "ቻችን", "ቻችሁ", "ቻቸው", "ያችን", "ያችሁ", "ያቸው", "አችሁ", "አቸው", "አችን", "ችሁም", "ችንም", "ቸውም",
    "ችን", "ችሁ", "ቸው", "ችም", "ቹን", "ቹም", "ዬን", "ዬም", "ውን", "ውም", "ዋን", "ዋም", "ችው", "ትም", "ንም", "ሽም", "ህም",
    "ች", "ቹ", "ዬ", "ህ", "ሽ", "ው", "ዋ", "ቷ", "ን", "ም", "ና", "ስ", "ዎ", "ት", "ኝ"];
  const WORD_PREFIXES = ["እንደማይ", "እንደሚ", "ስለማይ", "ስለሚ", "ከማይ", "ከሚ", "የማይ", "እንደ", "ስለ", "ወደ", "ያለ", "እንዲ",
    "የሚ", "ካል", "በማ", "ለማ", "ከ", "በ", "ለ", "የ", "እ", "ካ", "ባ", "ላ", "ያ", "ና", "ም", "ሳ"];
  // Punctuation, markdown marks and brackets that are not part of a word.
  const WORD_PUNCT = /[፠-፨?!.,;:'"()\[\]{}*_`‘’“”\/·–—…-]/g;

  function wordCandidates(word) {
    const base = normalizeAm(String(word == null ? "" : word).replace(WORD_PUNCT, "")).trim();
    const out = [];
    const push = w => { if (w && w.length > 1 && out.indexOf(w) < 0) out.push(w); };
    if (base) out.push(base);
    function strip(w) {
      WORD_SUFFIXES.forEach(s => { if (w.length > s.length + 1 && w.slice(-s.length) === s) push(w.slice(0, -s.length)); });
      WORD_PREFIXES.forEach(p => { if (w.length > p.length + 1 && w.slice(0, p.length) === p) push(w.slice(p.length)); });
    }
    strip(base);
    out.slice().forEach(strip);            // a second round catches prefix + suffix together
    out.slice().forEach(w => {             // ቤቱ → ቤት : put the last letter back in its 1st or 6th order
      const last = w.slice(-1);
      const cp = last ? last.charCodeAt(0) : 0;
      if (cp < 0x1200 || cp > 0x137F) return;
      const row = cp - (cp % 8);
      [0, 5].forEach(off => push(w.slice(0, -1) + String.fromCharCode(row + off)));
    });
    return out;
  }
  // Split a stretch of Amharic prose into words, dropping punctuation, digits and Latin text.
  function amharicWords(text) {
    return String(text == null ? "" : text).split(/[\s፡-፨·|\/\\0-9]+/)
      .map(t => t.replace(WORD_PUNCT, "").trim())
      .filter(t => t && Array.from(t).some(isEthiopic));
  }

  const PERSONS = ["እኔ", "አንተ", "አንቺ", "እሱ", "እሷ", "እኛ", "እናንተ", "እነሱ", "እርስዎ", "እሳቸው"];
  const PERSONS_EN = { "እኔ": "I", "አንተ": "you (m.)", "አንቺ": "you (f.)", "እሱ": "he", "እሷ": "she", "እኛ": "we", "እናንተ": "you (pl.)", "እነሱ": "they", "እርስዎ": "you (polite)", "እሳቸው": "he/she (polite)" };

  function isEthiopic(ch) { const c = ch.charCodeAt(0); return c >= 0x1200 && c <= 0x137F; }

  const AM = {
    CONSONANTS, VOWELS, ORDER_NAMES, PUNCT, fidelTable, orders, extras,
    HOMOPHONE_MAP, homophoneFold, normalizeAm, checkAm, trKey, checkTr, editDistance, enKey, checkEn,
    wordCandidates, amharicWords, WORD_SUFFIXES, WORD_PREFIXES,
    numberWords, numberTr, ONES, TENS,
    toEthiopianHour, toStandardHour, ethiopianTimePhrase, convertTime, timeOfDayWord,
    PERSONS, PERSONS_EN, isEthiopic
  };
  if (typeof module !== "undefined" && module.exports) module.exports = AM;
  root.AM = AM;
})(typeof window !== "undefined" ? window : globalThis);
