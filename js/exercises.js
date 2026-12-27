/* Exercise renderers. Each returns { el, mode, check() } where
   mode = "check" (has a right answer), "self" (learner rates themself), "info" (just read and continue). */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, rich, am, answerInput, button } = root.UI;
  const AM = root.AM;

  function header(item, ctx) {
    const h = el("div.task-head");
    if (item.prompt) h.appendChild(el("p.prompt", rich(item.prompt)));
    if (item.source && ctx && ctx.showSource !== false) h.appendChild(el("span.source", "Source: " + item.source));
    if (item.needsReview) h.appendChild(root.UI.reviewMark(item));
    return h;
  }
  function feedback(ok, text, extra) {
    return el("div.feedback." + (ok ? "ok" : "bad"), el("b", ok ? "Correct" : "Not quite"), text ? el("span", " · ", text) : null, extra ? el("div.explain", extra) : null);
  }
  function explain(item) { return item.explanation ? rich(item.explanation) : null; }

  // Generic typed-answer checker. mode: am | en | tr
  function checkTyped(item, value) {
    const mode = item.mode || (item.type === "translate" ? (item.direction === "am-en" ? "en" : "am") : "am");
    if (mode === "en") return AM.checkEn(value, item.answer, item.accept);
    if (mode === "tr") return AM.checkTr(value, item.answer, item.accept);
    // Amharic: accept fidel, or transliteration if provided
    const hasEthiopic = Array.from(String(value)).some(AM.isEthiopic);
    if (!hasEthiopic && (item.answerTr || (item.acceptTr && item.acceptTr.length))) {
      const r = AM.checkTr(value, item.answerTr, item.acceptTr);
      if (r.correct) return { correct: true, exact: false, note: "Accepted as transliteration. In fidel: " + item.answer };
      return { correct: false };
    }
    return AM.checkAm(value, item.answer, item.accept);
  }
  function typedMode(item) {
    if (item.mode) return item.mode;
    if (item.type === "translate") return item.direction === "am-en" ? "en" : "am";
    return "am";
  }

  // Transliteration of a fidel answer, from the vocabulary lists (for typed blanks without fidel).
  function lookupTr(am) {
    const key = AM.normalizeAm(am);
    for (const L of (root.LESSONS || [])) { const v = (L.vocab || []).find(x => AM.normalizeAm(x.am) === key); if (v && v.tr) return v.tr; }
    const t = (root.GRAMMAR_MANUAL && root.GRAMMAR_MANUAL.tables || []).find(t => t.id === "pronouns-to-be");
    const BE = { "ነኝ": "negn", "ነህ": "neh", "ነሽ": "nesh", "ነው": "new", "ነች": "nech", "ናት": "nat", "ነን": "nen", "ናችሁ": "nach-hu", "ናቸው": "nachew", "ነዎት": "newot", "አይደለሁም": "aydellehum", "አይደለህም": "aydellehim", "አይደለሽም": "aydelleshim", "አይደለም": "aydellem", "አይደለችም": "aydellechim", "አይደለንም": "aydellenim", "አይደላችሁም": "aydellach-hum", "አይደሉም": "aydellum", "እኔ": "inie", "አንተ": "ante", "አንቺ": "anchi", "እሱ": "isu", "እሷ": "iswa", "እኛ": "igna", "እናንተ": "inante", "እነሱ": "inesu", "እርስዎ": "irswo", "እሳቸው": "isachew" };
    return BE[key] || null;
  }

  const R = {};

  R.oddOneOut = function (item) {
    let picked = null;
    const btns = item.options.map((o, i) => el("button.option.am", { type: "button", onclick: () => { picked = i; btns.forEach(b => b.classList.remove("selected")); btns[i].classList.add("selected"); } }, o));
    const box = el("div.task", header(item), el("div.options.grid2", btns));
    return { el: box, mode: "check", check() {
      if (picked == null) return { pending: true, msg: "Pick the odd one out." };
      const ok = picked === item.answer;
      btns.forEach((b, i) => { b.disabled = true; if (i === item.answer) b.classList.add("right"); if (i === picked && !ok) b.classList.add("wrong"); });
      return { correct: ok, el: feedback(ok, ok ? "" : "The odd one is " + item.options[item.answer] + ".", explain(item)) };
    } };
  };

  R.mcq = function (item) {
    let picked = null;
    const btns = item.options.map((o, i) => el("button.option", { type: "button", lang: "am", onclick: () => { picked = i; btns.forEach(b => b.classList.remove("selected")); btns[i].classList.add("selected"); } }, String.fromCharCode(65 + i) + ". ", o));
    const box = el("div.task", header(item), item.line ? el("p.am.big", item.line) : null, el("div.options", btns));
    return { el: box, mode: "check", check() {
      if (picked == null) return { pending: true, msg: "Choose an answer." };
      const ok = picked === item.answer;
      btns.forEach((b, i) => { b.disabled = true; if (i === item.answer) b.classList.add("right"); if (i === picked && !ok) b.classList.add("wrong"); });
      return { correct: ok, el: feedback(ok, ok ? "" : "Answer: " + item.options[item.answer], explain(item)) };
    } };
  };
  R.whoSaid = function (item) { return R.mcq(Object.assign({}, item, { prompt: item.prompt || "Who said it?" })); };

  R.trueFalse = function (item) {
    let picked = null;
    const t = el("button.option", { type: "button", onclick: () => { picked = true; t.classList.add("selected"); f.classList.remove("selected"); } }, "True · እውነት");
    const f = el("button.option", { type: "button", onclick: () => { picked = false; f.classList.add("selected"); t.classList.remove("selected"); } }, "False · ሐሰት");
    const box = el("div.task", header(item), el("p.am.big", item.statement), el("div.options.grid2", t, f));
    return { el: box, mode: "check", check() {
      if (picked == null) return { pending: true, msg: "Choose true or false." };
      const ok = picked === item.answer; t.disabled = f.disabled = true;
      (item.answer ? t : f).classList.add("right"); if (!ok) (picked ? t : f).classList.add("wrong");
      const corr = item.answer === false && item.correction ? el("span", "Correction: ", am(item.correction)) : null;
      return { correct: ok, el: feedback(ok, "", el("div", corr, explain(item))) };
    } };
  };

  // Tap-to-match: tap an item on the left, then its partner on the right.
  R.matching = function (item) {
    const pairs = item.pairs;
    let left = null, errors = 0, matched = 0;
    const status = el("p.muted.small", "Tap an item on the left, then its match on the right.");
    const L = shuffle(pairs.map((p, i) => ({ i, t: p.left })));
    const Rr = shuffle(pairs.map((p, i) => ({ i, t: p.right })));
    L.forEach(o => { o.el = el("button.option.match.am", { type: "button", onclick: () => { if (o.done) return; left = o; L.forEach(x => x.el.classList.remove("selected")); o.el.classList.add("selected"); } }, o.t); });
    Rr.forEach(o => { o.el = el("button.option.match", { type: "button", onclick: () => {
      if (o.done || !left) return;
      if (left.i === o.i || pairs[left.i].right === o.t) { /* two pairs may share an answer */ left.done = o.done = true; left.el.classList.add("right"); left.el.classList.remove("selected"); o.el.classList.add("right"); matched++; left = null; if (matched === pairs.length) status.textContent = "All matched" + (errors ? ", " + errors + " slip" + (errors > 1 ? "s" : "") : ""); }
      else { errors++; o.el.classList.add("wrong"); setTimeout(() => o.el.classList.remove("wrong"), 500); }
    } }, o.t); });
    const box = el("div.task", header(item), el("div.match-grid", el("div.col", L.map(o => o.el)), el("div.col", Rr.map(o => o.el))), status);
    return { el: box, mode: "check", check() {
      if (matched < pairs.length) return { pending: true, msg: "Match all the pairs first." };
      const ok = errors === 0;
      return { correct: errors <= 1, el: feedback(ok, ok ? "No slips." : errors + " slip" + (errors > 1 ? "s" : "") + " on the way.", explain(item)) };
    } };
  };

  // Fill-in with blanks "___". Word bank optional: tap a blank then a bank word, or type.
  function blanksRenderer(item, linesSpec) {
    const inputs = [];
    let active = null;
    function makeBlank() {
      const inp = el("input.blank.am", { type: "text", lang: "am", autocomplete: "off", spellcheck: false, size: 8 });
      inp.addEventListener("focus", () => { active = inp; inputs.forEach(i => i.classList.remove("active")); inp.classList.add("active"); });
      inputs.push(inp); return inp;
    }
    function lineNodes(text) {
      const parts = String(text).split("___");
      const nodes = [];
      parts.forEach((p, i) => { if (p) nodes.push(am(p)); if (i < parts.length - 1) nodes.push(makeBlank()); });
      return nodes;
    }
    const body = el("div.dialogue");
    linesSpec.forEach(l => body.appendChild(el("div.line", l.speaker ? el("span.speaker.am", l.speaker + ":") : null, el("span.text", lineNodes(l.text)))));
    let bank = null;
    if (item.bank && item.bank.length) {
      bank = el("div.bank", shuffle(item.bank).map(w => el("button.chip.am", { type: "button", onclick: () => { const t = active || inputs.find(i => !i.value); if (t) { t.value = w; t.focus(); const n = inputs[inputs.indexOf(t) + 1]; if (n) n.focus(); } } }, w)));
    }
    // On-screen keyboard that types into whichever blank is active
    let kb = null;
    const kbToggle = el("button.btn.small.kb-toggle", { type: "button", onclick: () => { if (kb) { kb.remove(); kb = null; } else { kb = root.UI.fidelKeyboard(() => active || inputs.find(i => !i.value) || inputs[0]); kbWrap.appendChild(kb); } } }, "ፊደል keyboard");
    const kbWrap = el("div", el("div.kb-row", kbToggle, el("span.muted.small", " or type transliteration")));
    const box = el("div.task", header(item), body, bank ? el("div", el("p.muted.small", "Word bank (tap a blank, then a word, or type):"), bank) : null, kbWrap);
    if (inputs[0]) setTimeout(() => inputs[0].focus(), 50);
    if (root.Store && root.Store.setting("kbOpen")) kbToggle.click();
    const answers = item.answer;
    return { el: box, mode: "check", check() {
      if (inputs.some(i => !i.value.trim())) return { pending: true, msg: "Fill every blank first." };
      let allOk = true;
      const details = [];
      inputs.forEach((inp, i) => {
        const exp = answers[i]; const acc = (item.acceptEach && item.acceptEach[i]) || [];
        const hasEth = Array.from(inp.value).some(AM.isEthiopic);
        const trs = (item.answerTrEach && item.answerTrEach[i]) || [];
        let r = AM.checkAm(inp.value, exp, acc);
        if (!r.correct && !hasEth) { const vocabTr = lookupTr(exp); const rt = AM.checkTr(inp.value, vocabTr || trs[0], trs.slice(1)); if (rt.correct) r = { correct: true, exact: false, note: "Accepted as transliteration. In fidel: " + exp }; }
        inp.disabled = true; inp.dataset.say = exp; inp.classList.add(r.correct ? "right" : "wrong");
        if (!r.correct) { allOk = false; details.push(el("div", el("span.wrongtext.am", inp.value), " → ", am(exp))); }
        else if (r.note) details.push(el("div.muted.small", r.note));
      });
      return { correct: allOk, el: feedback(allOk, "", el("div", details, explain(item))) };
    } };
  }
  R.fillDialogue = function (item) { return blanksRenderer(item, item.lines); };
  R.fillBlanks = function (item) { return blanksRenderer(item, [{ text: item.text }]); };

  // Typed answer family
  function typedRenderer(item, extraTop) {
    const mode = typedMode(item);
    let result = null;
    const ai = answerInput({ mode, placeholder: mode === "am" ? "የመልስ ቦታ" : mode === "tr" ? "transliteration" : "English", onEnter: () => { const b = document.querySelector(".task-actions .check"); if (b && !b.disabled) b.click(); } });
    const box = el("div.task", header(item), extraTop || null, item.hint ? el("p.muted.small", "Hint: ", item.hint) : null, ai.el);
    setTimeout(() => ai.focus(), 50);
    return { el: box, mode: "check", check() {
      const v = ai.value().trim();
      if (!v) return { pending: true, msg: "Type an answer first." };
      const r = checkTyped(item, v); ai.disable(); ai.input.classList.add(r.correct ? "right" : "wrong");
      const ans = mode === "en" ? el("span", item.answer) : am(item.answer);
      const fb = r.correct ? (r.note ? el("span.muted", r.note) : null) : el("span", "Answer: ", ans, item.answerTr ? el("span.muted", " (" + item.answerTr + ")") : null);
      return { correct: r.correct, el: feedback(r.correct, "", el("div", fb, explain(item))) };
    } };
  }
  R.type = function (item) { return typedRenderer(item); };
  R.translate = function (item) { return typedRenderer(item, el("p.big", { lang: item.direction === "am-en" ? "am" : "en" }, item.from || "")); };
  R.transform = function (item) { return typedRenderer(item, el("div", el("p.am.big", item.from), item.instruction ? el("p.muted", item.instruction) : null)); };
  R.conjugate = function (item) {
    return typedRenderer(item, el("div", el("p.am.big", item.sentence), el("p", "Change it for: ", el("b.am", item.person), el("span.muted", " (" + (AM.PERSONS_EN[item.person] || "") + ")"))));
  };

  // Put events in order: tap items in the right sequence.
  R.order = function (item) {
    const seq = [];
    const list = el("ol.ordered");
    const objs = [];
    const holder = el("div.options");
    shuffle(item.items.map((t, i) => ({ t, i }))).forEach(o => { o.el = el("button.option.am", { type: "button", onclick: () => { o.el.disabled = true; seq.push(o); list.appendChild(el("li.am", o.t)); } }, o.t); objs.push(o); holder.appendChild(o.el); });
    const undo = button("Undo last", () => { const o = seq.pop(); if (o) { o.el.disabled = false; list.removeChild(list.lastChild); } }, "small");
    const box = el("div.task", header(item), holder, el("div", el("p.muted.small", "Your order:"), list, undo));
    return { el: box, mode: "check", check() {
      if (seq.length < item.items.length) return { pending: true, msg: "Place every item first." };
      const ok = seq.every((o, k) => o.i === k);
      objs.forEach(o => o.el.disabled = true);
      return { correct: ok, el: feedback(ok, "", el("div", ok ? null : el("ol", item.items.map(t => el("li.am", t))), explain(item))) };
    } };
  };

  // Self-rating widget
  function selfRate(id, onRate) {
    const opts = [["got", "Got it"], ["partly", "Partly"], ["notyet", "Not yet"]];
    const cur = root.Store.rating(id);
    const btns = opts.map(([v, l]) => el("button.btn.rate." + v + (cur === v ? ".selected" : ""), { type: "button", onclick: () => { root.Store.rating(id, v); btns.forEach(b => b.classList.remove("selected")); btns[opts.findIndex(o => o[0] === v)].classList.add("selected"); if (onRate) onRate(v); } }, l));
    return el("div.self-rate", el("span.muted", "Rate yourself: "), btns);
  }

  // Open writing task (write-it mode)
  R.open = function (item) {
    const ai = answerInput({ mode: "am", multiline: true, rows: 5, placeholder: "Write your answer here…" });
    const reveal = el("div.model", { hidden: true },
      el("h4", "Model answer"), el("p.am.big", item.modelAnswer), item.modelAnswerEn ? el("p.muted", item.modelAnswerEn) : null,
      item.checklist && item.checklist.length ? el("div", el("h4", "Self-check"), el("ul.checklist", item.checklist.map(c => el("li", el("label", el("input", { type: "checkbox" }), " ", c))))) : null,
      selfRate(item.id, () => { rated = true; }));
    let rated = false;
    const showBtn = button("Show model answer", () => { reveal.hidden = false; showBtn.disabled = true; }, "secondary");
    const box = el("div.task", header(item), ai.el, showBtn, reveal);
    return { el: box, mode: "self", check() { if (reveal.hidden) return { pending: true, msg: "Write something, then show the model answer and rate yourself." }; if (!root.Store.rating(item.id)) return { pending: true, msg: "Rate yourself to continue." }; return { correct: root.Store.rating(item.id) === "got", self: true }; } };
  };

  // Role-play: the app plays the partner.
  R.rolePlay = function (item) {
    const log = el("div.dialogue.roleplay");
    // The other person, turn by turn: item.pics = { node: picture }
    const stage = item.pics ? el("div.scene-stage") : null;
    const look = n => { const id = (item.pics || {})[Object.keys(item.nodes).find(k => item.nodes[k] === n)]; if (id && root.Scenes.has(id)) { stage.replaceChildren(root.Scenes.get(id)); } };
    const choices = el("div.options");
    let node = item.nodes[item.start || "start"];
    let ended = false;
    function say(speaker, text, en, mine) {
      log.appendChild(el("div.line" + (mine ? ".mine" : ""), el("span.speaker.am", speaker + ":"), el("span.text", am(text)), en ? el("span.en.muted", " " + en) : null));
      log.scrollTop = log.scrollHeight;
    }
    function show(n) {
      clear(choices); look(n);
      if (n.partner) say(item.partnerName || "Partner", n.partner, n.partnerEn);
      if (n.end) { ended = true; choices.appendChild(el("p.muted", "End of the conversation. ", n.note || "")); return; }
      if (n.typed) {
        const ai = answerInput({ mode: "am", placeholder: "Type your line…", onEnter: () => go() });
        const go = () => { const v = ai.value().trim(); if (!v) return; say(item.meName || "You", v, "", true); if (n.model) log.appendChild(el("div.muted.small", "Model: ", am(n.model))); show(item.nodes[n.next]); };
        append(choices, ai.el, button("Say it", go));
        setTimeout(() => ai.focus(), 50);
      } else {
        (n.choices || []).forEach(c => choices.appendChild(el("button.option", { type: "button", onclick: () => { say(item.meName || "You", c.text, c.en, true); show(item.nodes[c.next]); } }, am(c.text), c.en ? el("span.muted.small", " — " + c.en) : null)));
      }
    }
    show(node);
    const box = el("div.task", header(item), stage, log, choices, button("Start again", () => { clear(log); ended = false; show(item.nodes[item.start || "start"]); }, "small secondary"));
    return { el: box, mode: "self", check() { if (!ended) return { pending: true, msg: "Finish the conversation first." }; return { correct: true, self: true }; } };
  };

  // Printable tutor card
  R.tutorCard = function (item) {
    const card = el("div.tutor-card",
      el("h3", "Tutor card · ", item.title || ""),
      el("p", rich(item.task)),
      item.phrases && item.phrases.length ? el("div", el("h4", "Useful phrases"), el("ul", item.phrases.map(p => el("li", am(p.am), p.en ? el("span.muted", " — " + p.en) : null)))) : null,
      item.modelAnswers && item.modelAnswers.length ? el("div", el("h4", "Model answers"), el("ul", item.modelAnswers.map(p => el("li", am(typeof p === "string" ? p : p.am), p.en ? el("span.muted", " — " + p.en) : null)))) : null);
    const box = el("div.task", header(item), card, button("Print this card", () => { document.body.classList.add("print-card"); card.classList.add("printing"); window.print(); setTimeout(() => { document.body.classList.remove("print-card"); card.classList.remove("printing"); }, 500); }, "secondary"));
    return { el: box, mode: "info", check() { return { correct: true, info: true }; } };
  };

  // Can-do check: statement + proving task + self-rating
  R.canDo = function (item, ctx) {
    const inner = item.task ? render(Object.assign({ id: item.id + "-task" }, item.task), ctx) : null;
    const rate = selfRate(item.id);
    const box = el("div.task.cando", el("div.cando-head", el("span.badge", "Can-do check"), el("p.am.big", item.statement.am), el("p", item.statement.en)), inner ? inner.el : null, rate);
    let innerChecked = false;
    return { el: box, mode: "self", check() {
      if (inner && inner.mode === "check" && !innerChecked) { const r = inner.check(); if (r.pending) return r; innerChecked = true; if (r.el) inner.el.appendChild(r.el); return { pending: true, msg: "Now rate yourself." }; }
      if (inner && inner.mode === "self") { const r = inner.check(); if (r.pending) return r; }
      if (!root.Store.rating(item.id)) return { pending: true, msg: "Rate yourself to continue." };
      return { correct: root.Store.rating(item.id) === "got", self: true };
    } };
  };

  // Informational card (used for reading passages between tasks)
  R.info = function (item) {
    return { el: el("div.task", header(item), item.am ? el("p.am.big", item.am) : null, item.en ? el("p", rich(item.en)) : null, item.body || null), mode: "info", check() { return { correct: true, info: true }; } };
  };

  function render(item, ctx) {
    const fn = R[item.type];
    if (!fn) return { el: el("div.task", el("p.bad", "Unknown exercise type: " + item.type)), mode: "info", check() { return { correct: true, info: true }; } };
    return fn(item, ctx || {});
  }

  root.Exercises = { render, selfRate, feedback, types: Object.keys(R) };
})(window);
