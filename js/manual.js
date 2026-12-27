/* Grammar Manual: reference tables, verb browser, more practice, time and number drills. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, sample, am, rich, button, answerInput } = root.UI;
  const AM = root.AM, Store = root.Store;
  const PERSONS = AM.PERSONS;
  const TENSES = [["perfect", "Perfect (past)"], ["perfectNeg", "Perfect negative"], ["imperfect", "Imperfect (present/future)"], ["imperfectNeg", "Imperfect negative"], ["progressive", "Progressive (እየ…ነው)"], ["gerund", "Simple gerund"], ["compoundGerund", "Compound gerund (present perfect)"], ["jussive", "Jussive"], ["imperative", "Imperative"]];

  function render(container, tab, arg) {
    clear(container);
    const tabs = [["tables", "Reference tables"], ["verbs", "Verb browser"], ["practice", "More practice"], ["time", "Ethiopian time"], ["numbers", "Numbers"]];
    tab = tab || "tables";
    append(container, el("h2", "Grammar Manual · የሰዋስው መመሪያ"),
      el("nav.tabs", tabs.map(([k, l]) => el("a.tab" + (k === tab ? ".active" : ""), { href: "#/manual/" + k }, l))));
    const body = el("div.manual-body"); container.appendChild(body);
    ({ tables: renderTables, verbs: renderVerbs, practice: renderPractice, time: renderTime, numbers: renderNumbers })[tab](body, arg);
  }

  function tableEl(t) {
    return el("div.ref-table", { id: "t-" + t.id },
      el("h3", t.title.en, t.title.am ? el("span.am.muted", " · " + t.title.am) : null, t.needsReview ? root.UI.reviewMark(t) : null),
      t.intro ? el("p", rich(t.intro)) : null,
      el("div.table-wrap", el("table", t.headers ? el("thead", el("tr", t.headers.map(h => el("th", h)))) : null,
        el("tbody", t.rows.map(r => el("tr", r.map((c, i) => el("td" + (i === 0 ? ".key" : ""), { lang: "am" }, c))))))),
      t.notes ? el("p.muted.small", rich(t.notes)) : null,
      t.source ? el("p.source", "Source: " + t.source) : null);
  }
  function renderTables(body, id) {
    const M = root.GRAMMAR_MANUAL || { tables: [] };
    const list = el("ul.toc", M.tables.map(t => el("li", el("a", { href: "#t-" + t.id, onclick: e => { e.preventDefault(); const n = document.getElementById("t-" + t.id); if (n) n.scrollIntoView({ behavior: "smooth" }); } }, t.title.en))));
    append(body, el("details.toc-box", { open: true }, el("summary", "Contents"), list), M.tables.map(tableEl));
  }

  function conjTable(v, tense) {
    const c = v.conjugations && v.conjugations[tense];
    if (!c) return null;
    if (tense === "infinitive") return el("p", el("b", "Infinitive: "), am(c.am), c.tr ? el("span.muted", " " + c.tr) : null);
    const label = (TENSES.find(t => t[0] === tense) || [tense, tense])[1];
    return el("div.ref-table", el("h4", label), el("div.table-wrap", el("table", el("thead", el("tr", el("th", "Person"), el("th", "Form"), el("th", "Transliteration"))),
      el("tbody", PERSONS.map(p => { const f = c[p]; if (!f) return null; return el("tr", el("td.key", { lang: "am" }, p), el("td", { lang: "am" }, f.am, f.needsReview ? root.UI.reviewMark(f) : null), el("td.muted", f.tr || "")); })))));
  }
  function renderVerbs(body, id) {
    const V = root.VERBS || [];
    const search = el("input", { type: "search", placeholder: "Search verb (Amharic, transliteration or English)…", lang: "am" });
    const groupSel = el("select", el("option", { value: "" }, "All groups"), [1, 2, 3, 4, 5, 6, 7].map(g => el("option", { value: g }, "Group " + g)));
    const list = el("div.verb-list");
    const detail = el("div.verb-detail");
    function draw() {
      const q = search.value.trim().toLowerCase(); const g = groupSel.value;
      clear(list);
      V.filter(v => (!g || String(v.group) === g) && (!q || v.am.includes(q) || (v.tr || "").toLowerCase().includes(q) || (v.en || "").toLowerCase().includes(q) || AM.trKey(v.tr || "").includes(AM.trKey(q))))
        .forEach(v => list.appendChild(el("button.verb-row" + (id === v.id ? ".active" : ""), { type: "button", onclick: () => { location.hash = "#/manual/verbs/" + v.id; } },
          el("span.am", v.am), el("span.muted", " " + (v.tr || "")), el("span", " — " + v.en), el("span.badge.small", "G" + v.group), v.needsReview ? el("span.review-mark", "check") : null)));
      if (!list.children.length) list.appendChild(el("p.muted", "No verbs match."));
    }
    search.addEventListener("input", draw); groupSel.addEventListener("change", draw);
    append(body, el("div.verb-tools", search, groupSel), el("div.verb-layout", list, detail));
    draw();
    if (id) {
      const v = V.find(x => x.id === id);
      if (v) {
        append(detail, el("h3", am(v.am), el("span.muted", " " + (v.tr || "")), " — " + v.en, el("span.badge", " Group " + v.group)),
          el("p.source", "Source: " + (v.source || "")), v.notes ? el("p", rich(v.notes)) : null,
          v.conjugations && v.conjugations.infinitive ? conjTable(v, "infinitive") : null,
          TENSES.map(([k]) => conjTable(v, k)));
        detail.scrollIntoView({ block: "nearest" });
      }
    } else detail.appendChild(el("p.muted", "Choose a verb to see its conjugation tables. Groups follow PDF Lesson 5 exercise ሀ.1."));
  }

  // ----- More practice: randomized drills -----
  function renderPractice(body) {
    const M = root.GRAMMAR_MANUAL || { drills: [] };
    const V = root.VERBS || [];
    const topics = Array.from(new Set((M.drills || []).map(d => d.topic))).sort();
    const sel = el("select", el("option", { value: "conj" }, "Verb forms (from the verb tables)"), topics.map(t => el("option", { value: t }, t)));
    const area = el("div");
    let items = [], idx = 0;
    function buildConj() {
      const forms = [];
      V.forEach(v => TENSES.forEach(([k, label]) => { const c = v.conjugations && v.conjugations[k]; if (!c) return; PERSONS.forEach(p => { if (c[p] && !c[p].needsReview) forms.push({ v, k, label, p, f: c[p] }); }); }));
      return sample(forms, 10).map((x, i) => ({ id: "drill-conj-" + i, type: "type", mode: "am", prompt: `Give the **${x.label}** form of **${x.v.am}** (${x.v.en}) for **${x.p}** (${AM.PERSONS_EN[x.p]}).`, answer: x.f.am, answerTr: x.f.tr, accept: x.f.accept || [], explanation: x.v.am + " → " + x.f.am + (x.f.tr ? " (" + x.f.tr + ")" : ""), source: x.v.source }));
    }
    function start() {
      items = sel.value === "conj" ? buildConj() : sample(M.drills.filter(d => d.topic === sel.value), 10);
      idx = 0; show();
    }
    function show() {
      clear(area);
      if (idx >= items.length) { append(area, el("p.ok", "Drill finished."), button("Another set", start, "primary")); return; }
      const it = items[idx];
      const r = root.Exercises.render(it, { showSource: true });
      const foot = el("div.task-actions");
      const msg = el("span.msg.muted");
      const check = button("Check", () => { const res = r.check(); if (res.pending) { msg.textContent = res.msg; return; } check.disabled = true; if (res.el) r.el.appendChild(res.el); next.hidden = false; next.focus(); }, "check primary");
      const next = button("Next ▶", () => { idx++; show(); }, "primary"); next.hidden = r.mode !== "check";
      if (r.mode !== "check") check.hidden = true;
      append(foot, check, next, msg);
      append(area, el("p.muted.small", "Question " + (idx + 1) + " of " + items.length), r.el, foot);
    }
    append(body, el("p", "Extra drills, randomized from the data each time."), el("div.verb-tools", el("label", "Topic ", sel), button("Start", start, "primary")), area);
  }

  // ----- Ethiopian time -----
  const PDF_TIMES = ["02:00", "02:05", "02:10", "02:15", "02:20", "02:21", "02:30", "02:35", "02:45", "02:55", "12:25", "06:40", "03:10", "07:05", "10:55", "01:10", "12:44", "05:50", "11:54", "03:05"];
  function renderTime(body) {
    // converter tool
    const inp = el("input", { type: "text", placeholder: "e.g. 02:35", size: 8 });
    const out = el("div.big");
    const conv = () => { const r = AM.convertTime(inp.value); clear(out); if (!r) { out.textContent = inp.value ? "Enter a time like 02:35" : ""; return; } append(out, el("div", r.standard + " (European) → " + el("b", r.ethiopian).textContent + " (Ethiopian)"), el("div.am", r.phrase), el("div.muted.small", "Rule: Ethiopian hour = European hour − 6 (12-hour clock). Part of the day: " + r.dayPart)); };
    inp.addEventListener("input", conv);
    append(body, el("h3", "Converter"), el("p", "Ethiopian clock hour = European hour minus 6, on a 12-hour clock (7:00 European morning = 1:00 Ethiopian, አንድ ሰዓት)."), el("div.tool", inp, out),
      el("h3", "Drill"), el("p", "Based on PDF Lesson 2 exercise ሸ. Convert the European time and write the Ethiopian time in Amharic words (fidel or transliteration). Numbers like 3:25 are accepted as a first step; words are the goal."));
    const area = el("div"); body.appendChild(area);
    let times = [], idx = 0, score = 0;
    function start(src) { times = src === "pdf" ? PDF_TIMES.slice() : Array.from({ length: 10 }, () => { const h = Math.floor(Math.random() * 12) + 1; const ms = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 21, 44, 54]; return (h < 10 ? "0" : "") + h + ":" + String(ms[Math.floor(Math.random() * ms.length)]).padStart(2, "0"); }); idx = 0; score = 0; show(); }
    function show() {
      clear(area);
      if (idx >= times.length) { append(area, el("p.ok", "Done: " + score + " of " + times.length + " correct."), button("Again (PDF set)", () => start("pdf"), "secondary"), button("Random set", () => start("rand"), "secondary")); return; }
      const t = times[idx]; const r = AM.convertTime(t);
      const ai = answerInput({ mode: "am", placeholder: "e.g. ስምንት ሰዓት ተኩል", onEnter: () => check.click() });
      const fb = el("div");
      const check = button("Check", () => {
        const v = ai.value().trim(); if (!v) return;
        const hasEth = Array.from(v).some(AM.isEthiopic);
        let ok;
        if (/^\d{1,2}[:፡.]\d{2}$/.test(v)) ok = v.replace("፡", ":").replace(".", ":").replace(/^0/, "") === r.ethiopian;
        else if (hasEth) ok = AM.checkAm(v, r.phrase, [r.phrase.replace("አሥር", "አስር").replace("ሥልሳ", "ስልሳ").replace("ሠላሳ", "ሰላሳ")]).correct;
        else ok = AM.checkTr(v, phraseTr(r)).correct;
        if (ok) score++;
        ai.disable(); check.disabled = true; ai.input.classList.add(ok ? "right" : "wrong");
        fb.appendChild(root.Exercises.feedback(ok, "", el("div", el("div", "Ethiopian: " + r.ethiopian), el("div.am.big", r.phrase), el("div.muted", phraseTr(r)))));
        next.hidden = false; next.focus();
      }, "primary");
      const next = button("Next ▶", () => { idx++; show(); }, "primary"); next.hidden = true;
      append(area, el("p.muted.small", (idx + 1) + " of " + times.length), el("p.big", t + " (European time)"), ai.el, el("div.task-actions", check, next), fb);
      setTimeout(() => ai.focus(), 50);
    }
    append(body, el("div.task-actions", button("Start with the 20 PDF times", () => start("pdf"), "primary"), button("Random times", () => start("rand"), "secondary")));
  }
  function phraseTr(r) {
    const eh = r.ethHour, m = r.minute, next = eh % 12 + 1;
    if (m === 0) return AM.numberTr(eh) + " seat";
    if (m === 15) return AM.numberTr(eh) + " seat ke-rub";
    if (m === 30) return AM.numberTr(eh) + " seat tekul";
    if (m === 45) return "le-" + AM.numberTr(next) + " seat rub guday";
    if (m < 30) return AM.numberTr(eh) + " seat ke-" + AM.numberTr(m);
    return "le-" + AM.numberTr(next) + " seat " + AM.numberTr(60 - m) + " guday";
  }

  // ----- Numbers -----
  const PDF_NUMBERS = [22, 9, 91, 94, 9999, 180, 11467, 8, 888, 2345, 2007, 2014, 10001, 40404];
  function renderNumbers(body) {
    const table = el("div.table-wrap", el("table", el("thead", el("tr", el("th", "Number"), el("th", "Amharic"), el("th", "Transliteration"))),
      el("tbody", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 21, 30, 40, 50, 60, 70, 80, 90, 100, 101, 200, 1000, 2000, 10000].map(n => el("tr", el("td", n), el("td.am", AM.numberWords(n)), el("td.muted", AM.numberTr(n)))))));
    append(body, el("h3", "Number words"), el("p.source", "Source: FSI Amharic Basic Course Vol. 1 (public domain); ሥልሳ and ዘጠና as spelled in PDF Lesson 3. Variants አስር/አሥር, ሰላሳ/ሠላሳ, ስልሳ/ስድሳ are accepted."), table,
      el("h3", "Drill"), el("p", "Based on PDF Lesson 2 exercise ሰ. Write the number in Amharic words (fidel or transliteration)."));
    const area = el("div"); body.appendChild(area);
    let nums = [], idx = 0, score = 0;
    function start(src) { nums = src === "pdf" ? PDF_NUMBERS.slice() : Array.from({ length: 10 }, () => { const r = Math.random(); return r < 0.4 ? Math.floor(Math.random() * 100) : r < 0.8 ? Math.floor(Math.random() * 1000) : Math.floor(Math.random() * 100000); }); idx = 0; score = 0; show(); }
    function show() {
      clear(area);
      if (idx >= nums.length) { append(area, el("p.ok", "Done: " + score + " of " + nums.length + " correct."), button("Again (PDF set)", () => start("pdf"), "secondary"), button("Random numbers", () => start("rand"), "secondary")); return; }
      const n = nums[idx]; const w = AM.numberWords(n);
      const ai = answerInput({ mode: "am", placeholder: "Amharic words", onEnter: () => check.click() });
      const fb = el("div");
      const check = button("Check", () => {
        const v = ai.value().trim(); if (!v) return;
        const hasEth = Array.from(v).some(AM.isEthiopic);
        const ok = hasEth ? AM.checkAm(v, w, [w.replace(/አሥር/g, "አስር").replace(/አሥራ/g, "አስራ"), w.replace(/ሥልሳ/g, "ስድሳ"), w.replace(/ሺ/g, "ሺህ")]).correct : AM.checkTr(v, AM.numberTr(n), [AM.numberTr(n).replace(/silsa/g, "sidsa")]).correct;
        if (ok) score++;
        ai.disable(); check.disabled = true; ai.input.classList.add(ok ? "right" : "wrong");
        fb.appendChild(root.Exercises.feedback(ok, "", el("div", el("div.am.big", w), el("div.muted", AM.numberTr(n)))));
        next.hidden = false; next.focus();
      }, "primary");
      const next = button("Next ▶", () => { idx++; show(); }, "primary"); next.hidden = true;
      append(area, el("p.muted.small", (idx + 1) + " of " + nums.length), el("p.big", String(n)), ai.el, el("div.task-actions", check, next), fb);
      setTimeout(() => ai.focus(), 50);
    }
    append(body, el("div.task-actions", button("Start with the 14 PDF numbers", () => start("pdf"), "primary"), button("Random numbers", () => start("rand"), "secondary")));
  }

  root.Manual = { render, conjTable, PDF_TIMES, PDF_NUMBERS };
})(window);
