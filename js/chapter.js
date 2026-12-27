/* Lessons in four sections, modelled on Enfoques: Vocabulary, Story, Grammar, Putting it together.
   Content is registered in window.CHAPTERS (see content/chapter06.js): sections > groups > units (parts) > steps.
   Step kinds:
     deck    - flashcards                                      recall - the words that need review most
     items   - short questions, one at a time (a chart, table or recording can stay above them)
     order   - tap in order                                    match  - join pairs
     gap     - one connected paragraph with gaps               build  - one piece from each column, one right answer
     mix     - one piece from each column, the learner's own   week   - the learner's own week
     intro, scene, expr - the story                            tap    - find the line that fits
     anim    - moving grammar                                  still, table - grammar on one screen
     aloud   - speak first, then see a model                   frame  - the learner's own sentences, with help
     write   - a longer text: plan or model, then their own    task   - any exercise from js/exercises.js
     note    - short culture note                              say, cando, list
     overview - the grammar of the story in short (content/overviews.js)
   Scoring: 1 point on the first try, half after a hint, 0 when the answer was shown. What was missed
   comes back at the end of the part. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, am, button, answerInput } = root.UI;
  const AM = root.AM, Store = root.Store;
  const CHAPTERS = root.CHAPTERS || [];
  const ETH = /[ሀ-፿]/;

  // ---------- Saved state ----------
  function saved(lessonId) {
    const d = Store.get(); d.paths = d.paths || {};
    const p = d.paths[lessonId] = d.paths[lessonId] || {};
    p.units = p.units || {}; p.mine = p.mine || {};
    return p;
  }
  function state(lessonId, key) { const p = saved(lessonId); return p.units[key] = p.units[key] || { pos: 0, got: {}, done: 0, best: null, run: null }; }

  // ---------- Text ----------
  // Turns "**bold**", "[changing letters]" and mixed English/Amharic into nodes.
  function mark(text) {
    const out = [];
    const plain = (s, bold) => s.split(/([ሀ-፿][ሀ-፿\s]*[ሀ-፿፡-፨]|[ሀ-፿])/).forEach(t => {
      if (!t) return; const n = ETH.test(t) ? am(t) : document.createTextNode(t);
      out.push(bold ? el("b", n) : n);
    });
    let bold = false;
    String(text).split(/(\*\*|\[[^\]]*\])/).forEach(t => {
      if (t === "**") { bold = !bold; return; }
      if (t[0] === "[") { out.push(el("span.chg.am", { lang: "am" }, t.slice(1, -1))); return; }
      if (t) plain(t, bold);
    });
    return out;
  }
  const strip = t => String(t).replace(/\*\*|\[|\]/g, "");
  function auto(text, cls) { return ETH.test(text) ? am(text, cls) : el("span" + (cls ? "." + cls : ""), text); }

  // ---------- Sound buttons ----------
  function soundButtons(text, o) {
    o = o || {};
    const box = el("span.sound"); box.dataset.text = root.Listen ? root.Listen.clean(text) : text;
    const draw = () => {
      clear(box); if (!root.Voice.ready()) return;
      const mk = (label, rate, name) => { const b = button(label, () => { b.classList.add("playing"); root.Voice.say(text, { speaker: o.speaker, rate, onword: o.onword, onend: () => { b.classList.remove("playing"); if (o.onend) o.onend(); } }); }, "small secondary"); b.setAttribute("aria-label", name); return b; };
      append(box, mk(o.label || "▶ Listen", 1, "Listen"), o.slow === false ? null : mk("Slowly", 0.7, "Listen slowly"));
    };
    draw(); watch(draw);
    return box;
  }
  let watching = [];
  function watch(fn) { watching.push(root.Voice.onchange(fn)); }
  function quiet() { watching.forEach(f => f()); watching = []; root.Voice.stop(); cleanups.forEach(f => f()); cleanups = []; }
  let cleanups = [];

  // ---------- Pictures (pictures/*.js) ----------
  const picture = (id, cls) => id && root.Scenes && root.Scenes.has(id) ? el("div.scene-stage" + (cls ? "." + cls : ""), root.Scenes.get(id)) : null;
  // A small face: beside a name, or beside what somebody says.
  const face = id => id && root.Scenes && root.Scenes.has(id) ? el("span.face", { "aria-hidden": "true" }, root.Scenes.get(id)) : null;
  // Above a rule: the picture, with what it shows.
  const pictured = step => step.pic ? [picture(step.pic, "wide"), el("p.small.muted.pic-cap", root.Scenes.alt(step.pic))] : null;

  // ---------- One question: choose or type ----------
  // done(points) with points 1, 0.5 or 0.
  function question(item, done) {
    if (item.tf !== undefined) item = Object.assign({}, item, { options: ["True", "False"], answer: item.tf ? 0 : 1, fixed: true, q: item.q || "True or false?" });
    const box = el("div.task.q");
    const msg = el("div.q-msg", { "aria-live": "polite" });
    let tries = 0, over = false;
    const heard = !!item.listen && root.Voice.ready() && !root.Voice.failed();
    const lineBox = el("div");
    if (item.listen) {
      const text = am(item.listen, "big"); text.hidden = heard;
      append(lineBox, el("div.q-listen", soundButtons(item.listen, { label: "▶ Play" }), text,
        heard ? button("Show the words", e => { text.hidden = false; e.currentTarget.remove(); }, "small secondary") : el("span.small.muted", "Read it instead. Sound needs Microsoft Edge and internet.")));
      if (heard) { const t = setTimeout(() => root.Voice.say(item.listen, {}), 350); cleanups.push(() => clearTimeout(t)); }
      item.reveal = () => { text.hidden = false; box.querySelectorAll(".q-listen > .btn").forEach(b => b.remove()); };
    }
    let blank = null;
    if (item.line) {
      const p = el("p.am.big", { lang: "am" }); const bits = item.line.split("___");
      append(p, bits[0]); if (bits.length > 1) { blank = el("span.gapbox", " ? "); append(p, blank, bits[1]); }
      lineBox.appendChild(p);
    }
    append(box, el("p.prompt", mark(item.q)), picture(item.pic, "small"), item.needsReview ? root.UI.reviewMark(item) : null, lineBox);
    function finish(points, head) {
      over = true; clear(msg); if (item.reveal) item.reveal();
      if (blank) { blank.textContent = item.type === "type" ? item.answer : item.options[item.answer]; blank.classList.add(points ? "right" : "shown"); }
      append(msg, el("div.feedback." + (points ? "ok" : "bad"), el("b", head), el("div.explain", mark(item.why || ""), item.en ? el("div.muted.small", item.en) : null)));
      const go = button("Continue ▶", () => done(points), "primary go"); msg.appendChild(el("div.task-actions", go)); go.focus();
    }
    const wrong = text => { clear(msg); msg.appendChild(el("div.hint", mark(text))); };
    if (item.type === "type") {
      const ai = answerInput({ mode: "am", placeholder: "fidel, or English letters", onEnter: () => check() });
      const check = () => {
        if (over) return; const v = ai.value().trim(); if (!v) { wrong("Type an answer first."); return; }
        tries++;
        const r = ETH.test(v) ? AM.checkAm(v, item.answer, item.accept) : AM.checkTr(v, item.tr[0], item.tr.slice(1));
        if (r.correct) { ai.disable(); b.disabled = true; finish(tries === 1 ? 1 : 0.5, tries === 1 ? "Right" : "Right, on try " + tries); }
        else if (tries < 3) wrong("**Not yet.** " + item.hints[tries - 1] + (tries === 1 ? " Two tries left." : " One try left."));
        else { ai.disable(); b.disabled = true; finish(0, "The answer is " + item.answer); }
      };
      const b = button("Check", check, "primary"); append(box, ai.el, el("div.task-actions", b)); setTimeout(() => ai.focus(), 60);
    } else {
      const max = item.options.length > 2 ? 2 : 1;
      const btns = (item.fixed ? x => x : shuffle)(item.options.map((t, i) => ({ t, i }))).map(o => {
        const b = el("button.option" + (ETH.test(o.t) ? ".am" : ""), { type: "button", onclick: () => {
          if (over) return; tries++;
          if (o.i === item.answer) { b.classList.add("right"); all(true); finish(tries === 1 ? 1 : 0.5, tries === 1 ? "Right" : "Right, on the second try"); }
          else { b.classList.add("wrong"); b.disabled = true; if (tries < max) wrong(item.listen ? "**Not that one.** Listen again, then choose once more." : "**Not that one.** You have one more try."); else { all(true); finish(0, "Not this time"); } }
        } }, o.t); b.ix = o.i; return b;
      });
      const all = () => btns.forEach(b => { b.disabled = true; if (b.ix === item.answer) b.classList.add("right"); });
      box.appendChild(el("div.options" + (btns.length > 3 || item.grid ? ".grid2" : ""), btns));
    }
    box.appendChild(msg);
    return box;
  }
  // Runs several questions in one place.
  function sequence(c, items, ctx, done) {
    let i = 0; const count = el("div.small.muted"); const hold = el("div"); append(c, count, hold);
    (function show() {
      if (i >= items.length) { done(); return; }
      const item = items[i]; clear(hold); count.textContent = (i + 1) + " of " + items.length;
      hold.appendChild(question(item, pts => { ctx.score(item, pts); root.Voice.stop(); i++; show(); }));
    })();
  }

  // ---------- Words ----------
  function wordOf(L, text) { return L.vocab.find(v => v.am === text) || null; }
  const shortEn = v => (CHAPTERS.filter(p => String(v.id).includes(p.lessonId.replace("lesson", "l") + "-")).map(p => (p.short || {})[v.am]).find(Boolean)) || String(v.en).split(/[;(]|, the | \(/)[0].trim();
  // A question about one word. form 0: what does it mean; 1: hear it; 2: which word means...
  function wordQuestion(v, pool, form) {
    const others = shuffle(pool.filter(x => x.id !== v.id && shortEn(x) !== shortEn(v)));
    const same = others.filter(x => x.pos === v.pos); const pick = same.concat(others.filter(x => x.pos !== v.pos)).slice(0, 3);
    const base = { id: "word:" + v.id, word: v.am, why: "**" + v.am + "** — " + v.en + ".", grid: true, answer: 0 };
    if (form === 2) return Object.assign(base, { q: "Which one means “" + shortEn(v) + "”?", options: [v.am].concat(pick.map(x => x.am)) });
    const o = { options: [shortEn(v)].concat(pick.map(shortEn)) };
    if (form === 1) return Object.assign(base, o, { q: "What did you hear?", listen: v.am });
    return Object.assign(base, o, { q: "What does it mean?", line: v.am });
  }

  // ---------- Steps ----------
  const K = {};

  K.recall = (c, step, ctx) => {
    const L = ctx.L, now = Date.now(), all = decksOf(ctx.ch).flatMap(u => u.steps[0].words).map(x => wordOf(L, x)).filter(Boolean);
    const list = shuffle(all).map(v => ({ v, b: Store.leitner(v.id) })).sort((x, y) => (x.b.due > now) - (y.b.due > now) || y.b.missed - x.b.missed || x.b.box - y.b.box).slice(0, step.count || 10).map(x => x.v);
    c.appendChild(el("p.muted", "From all the decks, the ones you need most."));
    sequence(c, shuffle(list).map((v, i) => wordQuestion(v, L.vocab, i % 3)), ctx, ctx.done);
  };

  K.words = (c, step, ctx) => {
    if (step.intro) c.appendChild(el("p.muted", step.intro));
    if (step.pic) c.appendChild(root.Scenes.get(step.pic));
    c.appendChild(el("div.newwords", step.words.map((t, i) => {
      const v = wordOf(ctx.L, t);
      return el("div.nw", el("div.nw-main", am(v.am, "nw-am"), soundButtons(v.am, { slow: false, label: "▶" }), step.meter ? el("span.meter", { title: step.meter[i] + " days of 7", role: "img", "aria-label": step.meter[i] + " days of 7" }, [...Array(7)].map((_, k) => el("i" + (k < step.meter[i] ? ".on" : "")))) : null),
        Store.setting("showTr") ? el("div.muted.small", v.tr) : null, el("div.nw-en", v.en, root.UI.reviewMark(v)),
        v.example ? el("div.nw-ex", am(v.example.am), el("div.en-line", v.example.en)) : null);
    })));
    ctx.next("Continue ▶");
  };

  K.items = (c, step, ctx) => { append(c, step.prompt ? el("p", mark(step.prompt)) : null, showAbove(step)); const q = el("div"); c.appendChild(q); sequence(q, step.items, ctx, ctx.done); };

  K.order = (c, step, ctx) => {
    let at = 0, slips = 0; const list = el("ol.ordered"); const msg = el("div.q-msg", { "aria-live": "polite" });
    const firstTry = {};
    const btns = shuffle(step.items).map(t => el("button.option.am", { type: "button", onclick: e => {
      const b = e.currentTarget, want = step.items[at];
      if (t !== want) { slips++; firstTry[want] = false; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500); clear(msg); msg.appendChild(el("div.hint", at === 0 && step.hint ? step.hint : "Something else comes before that one.")); return; }
      at++; b.disabled = true; b.classList.add("right"); list.appendChild(el("li.am", t)); clear(msg);
      if (at === step.items.length) {
        append(msg, el("div.feedback.ok", el("b", slips ? "In order" : "Right, with no slips"), el("div.explain", mark(step.why || ""))));
        step.items.forEach(x => { if (step.words) ctx.rate(x, firstTry[x] !== false); });
        ctx.score({ id: step.id }, slips === 0 ? 1 : slips < 3 ? 0.5 : 0); ctx.next("Continue ▶");
      }
    } }, t));
    append(c, el("p", step.prompt), el("div.options.grid2", btns), list, msg);
  };

  K.match = (c, step, ctx) => {
    let left = null, n = 0; const slipped = {}; const msg = el("p.small.muted", { "aria-live": "polite" }, step.prompt || "Tap a word, then its meaning.");
    const right = {}; (step.pairs || step.words.map(t => [t, step.short[t]])).forEach(p => { right[p[0]] = p[1]; }); const keys = Object.keys(right), part = !!step.pairs;
    const A = shuffle(keys).map(t => ({ t })), B = shuffle(keys).map(t => ({ t }));
    A.forEach(o => { o.b = el("button.option.am", { type: "button", onclick: () => { left = o; A.forEach(x => x.b.classList.remove("selected")); o.b.classList.add("selected"); if (root.Voice.ready() && ETH.test(o.t)) root.Voice.say(o.t, {}); } }, o.t); });
    B.forEach(o => { o.b = el("button.option" + (ETH.test(right[o.t]) ? ".am" : ""), { type: "button", onclick: () => {
      if (!left) { msg.textContent = part ? "Tap one on the left first." : "Tap an Amharic word first."; return; }
      if (left.t === o.t) { [left, o].forEach(x => { x.b.disabled = true; x.b.classList.remove("selected"); x.b.classList.add("right"); }); left = null; n++; msg.textContent = n + " of " + keys.length;
        if (n === keys.length) { keys.forEach(t => ctx.score({ id: "match:" + t, word: part ? null : t }, slipped[t] ? 0.5 : 1)); if (step.why) c.appendChild(el("div.feedback.ok", el("b", "All joined. "), mark(step.why))); ctx.next("Continue ▶"); } }
      else { slipped[left.t] = true; o.b.classList.add("wrong"); setTimeout(() => o.b.classList.remove("wrong"), 500); msg.textContent = part ? "Those two don't go together. Try another." : "Not that one. Try another meaning."; }
    } }, right[o.t]); });
    append(c, el("div.match-grid" + (part ? ".pairs" : ""), el("div.col", A.map(o => o.b)), el("div.col", B.map(o => o.b))), msg);
  };

  K.gap = (c, step, ctx) => {
    append(c, showAbove(step));
    const gaps = step.answer.map((a, i) => el("span.gapbox", step.cue[i]));
    const bits = step.text.split("___"); const p = el("p.am.para", { lang: "am" });
    bits.forEach((b, i) => { append(p, b); if (i < gaps.length) p.appendChild(gaps[i]); });
    const msg = el("div.q-msg", { "aria-live": "polite" }); let at = 0, tries = 0;
    const focus = () => gaps.forEach((g, i) => g.classList.toggle("now", i === at));
    const fill = (pts) => {
      const i = at, a = step.answer[i]; gaps[i].textContent = a; gaps[i].classList.add(pts ? "right" : "shown");
      clear(msg); msg.appendChild(el("div.hint" + (pts ? ".good" : ""), mark((pts ? "**Right.** " : "**It is " + a + ".** ") + step.why[i])));
      const distract = shuffle(step.answer.concat(step.extra || []).filter(x => x !== a)).filter((x, k, arr) => arr.indexOf(x) === k).slice(0, 2);
      const sentences = step.text.split(/(?<=።)\s*/); let seen = 0, line = "";
      sentences.forEach(s => { const k = s.split("___").length - 1; if (i >= seen && i < seen + k) line = s; seen += k; });
      ctx.score({ id: step.id + "-" + i, q: "Which one fits? (" + (step.hint ? step.hint[i] : step.cue[i]) + ")", line, options: [a].concat(distract), answer: 0, why: step.why[i], word: step.words ? a : null }, pts);
      at++; tries = 0; focus();
      if (at === gaps.length) { bank.remove(); append(c, el("div.task-actions", soundButtons(step.text.split("___").reduce((s, b, k) => s + b + (step.answer[k] || ""), ""), { speaker: step.speaker })), el("p.en-line", step.en)); ctx.next("Continue ▶"); }
    };
    const bank = el("div.bank", shuffle(step.answer.concat(step.extra || [])).map(w => el("button.chip.am", { type: "button", onclick: e => {
      const b = e.currentTarget;
      if (w === step.answer[at]) { const pts = tries === 0 ? 1 : 0.5; b.remove(); fill(pts); return; }
      tries++;
      if (tries < 2) { clear(msg); msg.appendChild(el("div.hint", mark("**Not here.** " + ((step.extra || []).includes(w) && step.extraWhy ? step.extraWhy : step.hint ? step.hint[at] : "Look at the clue in the gap: " + step.cue[at] + ".") + " One more try."))); }
      else { const right = [...bank.children].find(x => x.textContent === step.answer[at]); if (right) right.remove(); fill(0); }
    } }, w)));
    focus(); append(c, el("p", step.prompt), p, bank, msg);
  };

  K.tap = (c, step, ctx) => {
    const ep = ctx.L.sections.story.episode; let at = 0, tries = 0;
    const q = el("p.prompt"), msg = el("div.q-msg", { "aria-live": "polite" });
    const rows = step.lines.map(n => el("button.tapline", { type: "button", onclick: e => {
      const a = step.asks[at]; if (!a || rows.some(r => r.disabled)) return; const b = e.currentTarget;
      if (n === a.line) { b.classList.add("right"); show(tries === 0 ? 1 : 0.5); }
      else { tries++; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 700); if (tries >= 2) { rows[step.lines.indexOf(a.line)].classList.add("right"); show(0); } else { clear(msg); msg.appendChild(el("div.hint", "Not that line. Look at who is speaking, then try once more.")); } }
    } }, el("b.am.speaker", ep.lines[n].speaker + ":"), " ", am(ep.lines[n].am)));
    const show = pts => {
      const a = step.asks[at]; rows.forEach(r => { r.disabled = true; }); ctx.score({ id: step.id + "-" + at }, pts); clear(msg);
      const go = button("Continue ▶", () => { at++; tries = 0; if (at === step.asks.length) ctx.done(); else ask(); }, "primary go");
      append(msg, el("div.feedback." + (pts ? "ok" : "bad"), el("b", pts ? "That's the line" : "It is the green line"), el("div.explain", mark(a.why))), el("div.task-actions", go)); go.focus();
    };
    const ask = () => { clear(msg); clear(q); append(q, (at + 1) + ". " + step.asks[at].q); rows.forEach(r => { r.disabled = false; r.classList.remove("right"); }); };
    append(c, el("p.muted", step.prompt), q, el("div.taplines", rows), msg); ask();
  };

  K.anim = (c, step, ctx) => {
    const F = step.frames, stage = el("div.tiles"), cap = el("p.cap", { "aria-live": "polite" }), count = el("span.small.muted"), sound = el("span"); let i = 0, timer = null, els = {}, seen = 0;
    const calm = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const f = F[i], old = {}; Object.keys(els).forEach(k => { old[k] = els[k].getBoundingClientRect().left; });
      const now = {}; clear(stage);
      f.tiles.forEach(x => { const t = els[x[0]] || el("span"); t.className = "tile am" + (x[2] ? " c" : ""); t.textContent = x[1]; stage.appendChild(t); now[x[0]] = t; });
      if (!calm) f.tiles.forEach(x => { const t = now[x[0]], k = x[0], d = k in old ? old[k] - t.getBoundingClientRect().left : (k === "p" ? -90 : 90); if (d && t.animate) t.animate([{ transform: "translateX(" + d + "px)", opacity: k in old ? 1 : 0 }, { transform: "none", opacity: 1 }], { duration: 600, easing: "ease-out" }); });
      els = now; clear(cap); append(cap, mark(f.text)); count.textContent = (i + 1) + " of " + F.length; back.disabled = i === 0; fwd.disabled = i === F.length - 1;
      clear(sound); if (f.say) sound.appendChild(soundButtons(f.say, { slow: false }));
      seen = Math.max(seen, i); if (seen === F.length - 1) ctx.next("Continue ▶");
    };
    const stop = () => { clearInterval(timer); timer = null; play.textContent = i === F.length - 1 ? "Play again" : "Play"; };
    const play = button("Play", () => { if (timer) { stop(); return; } if (i === F.length - 1) i = 0; else if (i === 0 && seen === 0) i = 0; draw(); play.textContent = "Pause"; timer = setInterval(() => { i++; draw(); if (i === F.length - 1) stop(); }, 3600); }, "primary");
    const back = button("Back", () => { if (i) i--; stop(); draw(); }, "secondary"), fwd = button("Next", () => { if (i < F.length - 1) i++; stop(); draw(); }, "secondary");
    append(c, pictured(step), el("div.task.anim", stage, cap, sound, el("div.task-actions", play, back, fwd, count))); draw(); cleanups.push(() => clearInterval(timer));
  };

  K.still = (c, step, ctx) => {
    append(c, pictured(step), el("div.task.still", el("p.fn", mark(step.fn)), step.teacher ? root.UI.reviewMark({ needsReview: true }) : null, step.from ? el("div", el("p.small.muted", step.fromLabel || "From the story"), el("p.am.big", { lang: "am" }, mark(step.from.am)), el("div.en-line", step.from.en)) : null,
      el("div.forms", step.rows.map(r => el("div.form", el("span.who", r[0]), el("span.am.big", { lang: "am" }, mark(r[1])), soundButtons(strip(r[1]), { slow: false, label: "▶" })))),
      step.warn ? el("div.watch", el("b", "Watch out. "), mark(step.warn)) : null));
    if (step.more) c.appendChild(moreDetail(ctx.L, step.more));
    ctx.next("Continue ▶");
  };

  K.scene = (c, step, ctx) => {
    const ep = ctx.L.sections.story.episode, pic = el("div.scene-stage"), talk = el("div.bubbles"), ctl = el("div.task-actions"); let i = step.from - 1, shown = null, running = false, paused = false, asked = false;
    append(c, el("p.muted", step.before), el("p.prompt", el("b", "Look for this: "), step.ask), el("div.task.scene", pic, talk, ctl), el("p.small.muted", "Tap a word for its meaning, and “English” under a line if you need it. Tap an earlier line to see its picture again."));
    const setPic = n => { const id = (step.pics || {})[n]; if (id && id !== shown) { shown = id; clear(pic); pic.appendChild(root.Scenes.get(id)); } }; // one picture for every line
    setPic(step.from);
    const add = () => {
      i++; setPic(i); const l = ep.lines[i]; const en = el("div.en-line", { hidden: true }, l.en);
      const line = el("div.bubble" + (l.speaker ? (l.speaker === "ሽፍን" ? ".left" : ".right") : ".narr"), l.speaker ? el("div.who.am", face((step.faces || {})[i]), l.speaker) : null, el("div.am", { lang: "am" }, ctx.wordSpans(l.am)), en,
        el("div.mini", soundButtons(l.am, { speaker: l.speaker, slow: false, label: "▶" }), button("English", e => { en.hidden = !en.hidden; e.currentTarget.setAttribute("aria-pressed", String(!en.hidden)); }, "small secondary")));
      const n = i; line.addEventListener("click", () => setPic(n)); // an earlier line shows its picture again
      talk.appendChild(line); talk.scrollTop = talk.scrollHeight; return line;
    };
    const atEnd = () => i >= step.to;
    const needPause = () => step.pause && !paused && i + 1 === step.pause.at;
    const pauseBox = after => { running = false; clear(ctl); const P = step.pause; append(ctl, el("div.pausebox", el("p.prompt", P.q), P.options.map(o => button(o, () => { paused = true; after(); }, "secondary")))); };
    const controls = () => {
      clear(ctl); if (atEnd()) { append(ctl, el("span.ok", "End of the scene."), root.Voice.ready() ? button("Play it again", () => { clear(talk); i = step.from - 1; playAll(); }, "small secondary") : null); if (!asked) { asked = true; if (step.check) checkItem(c, step.check, ctx, ctx.done); else ctx.next("Continue ▶"); } return; }
      append(ctl, button("Next line", () => { running = false; root.Voice.stop(); if (needPause()) return pauseBox(() => { add(); controls(); }); add(); controls(); }, "primary"), root.Voice.ready() ? button(running ? "Pause" : "Play the scene", () => { if (running) { running = false; root.Voice.stop(); controls(); } else playAll(); }, "secondary") : null);
    };
    function playAll() {
      if (atEnd()) { running = false; controls(); return; }
      if (needPause()) { pauseBox(playAll); return; }
      running = true; const line = add(); controls(); line.classList.add("speaking"); const l = ep.lines[i];
      root.Voice.say(l.am, { speaker: l.speaker, onend: ok => { line.classList.remove("speaking"); if (!running) return; if (!ok) { running = false; controls(); return; } setTimeout(() => { if (running) playAll(); }, 350); } });
    }
    cleanups.push(() => { running = false; }); watch(() => { if (!running && !ctl.querySelector(".pausebox")) controls(); });
    add(); controls();
  };

  K.build = (c, step, ctx) => {
    let at = 0, tries = 0; const q = el("p.prompt"), out = el("p.am.big.built", { lang: "am" }), msg = el("div.q-msg", { "aria-live": "polite" }); let pick = [];
    const cols = step.cols.map((col, k) => el("div.col", el("div.small.muted", step.names[k]), col.map((t, n) => { const b = el("button.option.am", { type: "button", onclick: () => { if (checkB.disabled) return; pick[k] = n; cols[k].querySelectorAll(".option").forEach(x => x.classList.remove("selected", "wrong")); b.classList.add("selected"); line(); } }, t); return b; })));
    const line = () => { out.textContent = step.cols.map((col, k) => pick[k] == null ? "…" : col[pick[k]]).join(" ") + "።"; };
    const checkB = button("Check", () => {
      const a = step.asks[at].a; if (a.some((_, k) => pick[k] == null)) { clear(msg); msg.appendChild(el("div.hint", "Choose one from each column first.")); return; }
      tries++; const bad = a.map((n, k) => n === pick[k] ? -1 : k).filter(k => k >= 0);
      if (!bad.length) return end(tries === 1 ? 1 : 0.5);
      bad.forEach(k => cols[k].querySelectorAll(".option")[pick[k]].classList.add("wrong"));
      if (tries < 3) { clear(msg); msg.appendChild(el("div.hint", mark("**Nearly.** Look again at: " + bad.map(k => step.names[k]).join(" and ") + "."))); } else { pick = a.slice(); line(); end(0); }
    }, "primary");
    const end = pts => {
      const a = step.asks[at]; checkB.disabled = true; ctx.score({ id: step.id + "-" + at, word: a.word }, pts); clear(msg);
      const go = button("Continue ▶", () => { at++; if (at === step.asks.length) ctx.done(); else ask(); }, "primary go");
      append(msg, el("div.feedback." + (pts ? "ok" : "bad"), el("b", pts ? "Right" : "It goes like this"), el("div.explain", am(out.textContent), " ", step.why)), el("div.task-actions", soundButtons(out.textContent), go)); go.focus();
    };
    const ask = () => { tries = 0; pick = []; checkB.disabled = false; clear(msg); clear(q); append(q, (at + 1) + " of " + step.asks.length + ". " + step.asks[at].q); cols.forEach(x => x.querySelectorAll(".option").forEach(b => b.classList.remove("selected", "wrong"))); line(); };
    append(c, el("p.muted", step.prompt), q, el("div.buildcols", cols), out, el("div.task-actions", checkB), msg); ask();
  };

  // Record, hear both, keep the best one.
  function recorder(id, text, info) {
    const box = el("div.recorder"); const R = root.Rec; const note = el("span.small.muted", { "aria-live": "polite" });
    if (!R.supported()) { box.appendChild(el("p.small.muted", "Recording is not available in this browser. Say it aloud instead.")); return box; }
    let live = null, blob = null, url = null, kept = null; const audio = el("audio"); const ctl = el("div.task-actions");
    const playBlob = b => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); audio.src = url; return audio.play(); };
    const draw = () => {
      clear(ctl);
      if (live) { append(ctl, button("■ Stop", () => { const l = live; live = null; l.stop().then(b => { blob = b; note.textContent = "Compare them, then keep it or try again."; draw(); }); }, "primary rec-on")); return; }
      append(ctl, button(blob ? "● Record again" : "● Record yourself", () => { root.Voice.stop(); note.textContent = "Waiting for the microphone…"; R.start().then(l => { live = l; note.textContent = "Recording. Speak now."; draw(); }, () => { note.textContent = "The microphone was not allowed, or none was found. You can say it aloud and continue."; }); }, "secondary"),
        blob ? button("▶ Mine", () => playBlob(blob), "secondary") : null,
        blob && root.Voice.ready() ? button("▶ Model, then mine", () => root.Voice.say(text, { onend: ok => { if (ok) playBlob(blob); } }), "secondary") : null,
        blob && blob !== kept ? button("Keep this one", () => R.save(id, blob, Object.assign({ text }, info)).then(() => { kept = blob; note.textContent = "Saved on this computer."; draw(); }, () => { note.textContent = "It could not be saved in this browser."; }), "secondary") : null);
    };
    cleanups.push(() => { if (live) live.stop(); audio.pause(); if (url) URL.revokeObjectURL(url); });
    draw(); append(box, ctl, note); return box;
  }

  K.say = (c, step, ctx) => {
    append(c, el("div.task", el("p.am.big", { lang: "am" }, step.am), el("div.en-line", step.en), el("div.task-actions", soundButtons(step.am)), el("p", mark(step.tip)), recorder(step.id, step.am, { lesson: ctx.L.id, title: step.title })));
    ctx.next("Continue ▶");
  };

  K.aloud = (c, step, ctx) => {
    let i = 0; const hold = el("div"); append(c, el("p", step.prompt), showAbove(step), hold);
    (function show() {
      if (i >= step.items.length) { ctx.done(); return; }
      const it = step.items[i]; clear(hold); const ans = el("div", { hidden: true }); const voice = root.Voice.ready();
      const look = button("I said it. Show me", () => { ans.hidden = false; look.remove(); if (root.Voice.ready()) root.Voice.say(it.model, {}); ans.querySelector(".go").focus(); }, "primary");
      const rate = ok => { ctx.score({ id: step.id + "-" + i, self: true }, ok ? 1 : 0); i++; show(); };
      append(ans, el("p.am.big", { lang: "am" }, it.model), el("div.en-line", it.modelEn), el("div.task-actions", button("I had it", () => rate(true), "primary go"), button("Not yet", () => rate(false), "secondary")));
      append(hold, el("div.task", el("div.small.muted", (i + 1) + " of " + step.items.length), it.pic ? el("div.scene-stage", root.Scenes.get(it.pic)) : null, it.q ? el("p.prompt", mark(it.q)) : null,
        it.am ? el("div", it.who ? el("div.who.am", it.who) : null, el("p.am.big", { lang: "am" }, it.am), el("div.en-line", it.en), el("div.task-actions", soundButtons(it.am, { slow: false, speaker: it.who }))) : null, look, ans));
      if (voice && it.am) root.Voice.say(it.am, { speaker: it.who }); look.focus({ preventScroll: true });
    })();
  };

  K.frame = (c, step, ctx) => {
    const P = saved(ctx.L.id); const vals = step.lines.map(l => l.parts.map(() => null)); const out = []; const after = el("div");
    append(c, el("p", step.prompt), el("div.modelbox", el("div.small.muted", "Model"), el("p.am", { lang: "am" }, mark(step.model.am)), el("div.en-line", step.model.en)));
    const say = li => step.lines[li].parts.map((p, k) => typeof p === "string" ? p : vals[li][k]).join("");
    const ready = () => step.lines.every((l, li) => vals[li] === "skip" || l.parts.every((p, k) => typeof p === "string" || vals[li][k]));
    step.lines.forEach((l, li) => {
      const row = el("p.am.big.frame-line", { lang: "am" }), tools = el("div.frame-tools");
      const draw = () => { clear(row); if (vals[li] === "skip") { row.appendChild(el("span.small.muted", "Left out.")); return; } l.parts.forEach((p, k) => append(row, typeof p === "string" ? p : el("span.gapbox" + (vals[li][k] ? ".mine" : ""), vals[li][k] || p.hint))); };
      l.parts.forEach((p, k) => {
        if (typeof p === "string") return;
        const set = v => { if (vals[li] === "skip") vals[li] = l.parts.map(() => null); vals[li][k] = v; draw(); update(); };
        append(tools, p.chips.map(([a, e]) => el("button.chip", { type: "button", onclick: () => set(a) }, am(a), el("span.small.muted", " " + e))));
        if (l.drop) tools.appendChild(el("button.chip", { type: "button", onclick: () => { vals[li] = "skip"; draw(); update(); } }, "not true for me"));
        if (p.own) { const ai = answerInput({ mode: "am", placeholder: "or type your own", onEnter: () => { const v = ai.value().trim().replace(/[።\s]+$/, ""); if (v) set(v); } }); const holder = el("details.own", el("summary", "Type your own"), ai.el, button("Use it", () => { const v = ai.value().trim().replace(/[።\s]+$/, ""); if (v) set(v); }, "small secondary")); tools.appendChild(holder); }
      });
      draw(); append(c, el("div.task.frame", row, el("div.en-line", l.en), tools));
    });
    function update() {
      if (!ready()) return; const text = step.lines.map((_, li) => vals[li] === "skip" ? "" : say(li)).filter(Boolean).join(" "); clear(after);
      if (!text) { ctx.next("Continue ▶"); return; }
      P.mine[step.id] = { text, at: Date.now(), title: step.title }; Store.save();
      append(after, el("div.modelbox.yours", el("div.small.muted", "Yours, saved"), el("p.am.big", { lang: "am" }, text), el("div.task-actions", soundButtons(text)), el("p.small", "Read it aloud once. Did you say what you wanted?"), step.record ? recorder(step.id, text, { lesson: ctx.L.id, title: step.title }) : null)); ctx.next("Continue ▶");
    }
    c.appendChild(after);
  };

  // ---------- Steps added for the four sections ----------
  function tableEl(t) {
    return el("div.table-wrap", el("table.forms-table", t.heads ? el("thead", el("tr", t.heads.map(h => el("th", mark(h))))) : null,
      el("tbody", t.rows.map(r => el("tr", r.map((x, i) => el("td" + (i === 0 ? ".key" : ""), mark(x))))))));
  }
  function gridEl(g) {
    return el("div.weekwrap", el("table.week", el("thead", el("tr", el("th"), g.days.map(d => el("th", d)))), el("tbody", g.rows.map(r => el("tr", el("td", mark(r[0])), r[1].split("").map(x => el("td", x === "1" ? r[2] : "")))))), g.key ? el("div.small.muted", g.key) : null);
  }
  function passageEl(p) {
    const voice = root.Voice.ready() && !root.Voice.failed(), text = el("div", { hidden: voice }, el("p.am.big", { lang: "am" }, p.am));
    return el("div.task", el("div.task-actions", soundButtons(p.am, { speaker: p.speaker, label: "▶ Play" }), voice ? button("Show the words", e => { text.hidden = false; e.currentTarget.remove(); }, "small secondary") : el("span.small.muted", "Read it instead. Sound needs Microsoft Edge and internet.")), text);
  }
  // A chart, table or recording that stays above the questions.
  function showAbove(step) {
    const s = step.show; if (!s) return null;
    return s.pic ? picture(s.pic) : s.grid ? gridEl(s.grid) : s.table ? el("div", tableEl(s.table), s.note ? el("p.small.muted", s.note) : null) : s.passage ? passageEl(s.passage) : null;
  }
  function checkItem(c, item, ctx, then) { const box = el("div"); c.appendChild(box); box.appendChild(question(item, pts => { ctx.score(item, pts); root.Voice.stop(); then(); })); }

  K.deck = (c, step, ctx) => root.Flashcards.run(c, step.words.map(t => wordOf(ctx.L, t)).filter(Boolean), { onDone: ctx.done, tag: v => wordTag(ctx.L, v.am) });

  K.intro = (c, step, ctx) => {
    append(c, el("p.big", step.line), step.sofar ? el("p.muted", el("i", "So far in the story… "), step.sofar) : null,
      el("div.task", el("h3", "Who is in it"), el("ul.cast", step.cast.map((x, n) => el("li", (step.faces || [])[n].map(face), am(x[0], "who-am"), " ", x[1])))), step.tip ? el("p.muted", step.tip) : null);
    ctx.next("Start the story ▶");
  };

  K.expr = (c, step, ctx) => {
    const groups = {}; ctx.L.sections.story.expressions.forEach(x => { (groups[x.group] = groups[x.group] || []).push(x); });
    append(c, step.intro ? el("p.muted", step.intro) : null, el("div.exprs", Object.keys(groups).map(g => el("div.task", el("h3", g), groups[g].map(x => el("div.expr", am(x.am), el("div.en-line", x.en)))))));
    ctx.next("Continue ▶");
  };

  K.table = (c, step, ctx) => {
    append(c, pictured(step), el("div.task", step.fn ? el("p.fn", mark(step.fn)) : null, step.teacher ? root.UI.reviewMark({ needsReview: true }) : null, (step.tables || [step.table]).map(t => el("div", t.title ? el("h3", mark(t.title)) : null, tableEl(t))),
      step.examples ? el("div", el("h3", "Examples"), step.examples.map(x => el("div.expr", el("div.am", { lang: "am" }, mark(x.am)), el("div.en-line", x.en)))) : null,
      step.warn ? el("div.watch", el("b", "Watch out. "), mark(step.warn)) : null));
    if (step.more) c.appendChild(moreDetail(ctx.L, step.more));
    ctx.next("Continue ▶");
  };
  function moreDetail(L, id) {
    const p = L.sections.grammar.points.find(x => x.id === id); if (!p) return null;
    return el("details.more", el("summary", "More detail"), root.UI.rich(p.explanation.replace(/\n\n\|[\s\S]*?\|\n\n/g, "\n\n")), el("p.small", el("a", { href: "#/manual/tables" }, "Grammar Manual")));
  }

  // One piece from each column, any true combination: the learner's own sentences.
  K.mix = (c, step, ctx) => {
    const P = saved(ctx.L.id), made = []; const pick = [null, null, null]; const out = el("p.am.big.built", { lang: "am" }), msg = el("div.q-msg", { "aria-live": "polite" }), list = el("div");
    const col = (k, items, name) => el("div.col", el("div.small.muted", name), items.map((t, n) => el("button.option.am", { type: "button", onclick: e => { pick[k] = n; cols[k].querySelectorAll(".option").forEach(b => b.classList.remove("selected", "wrong")); e.currentTarget.classList.add("selected"); line(); } }, t)));
    const verbs = shuffle(step.pairs.map((p, n) => ({ t: p[1], n })));
    const cols = [col(0, step.first, step.names[0]), col(1, step.pairs.map(p => p[0]), step.names[1]), col(2, verbs.map(v => v.t), step.names[2])];
    const text = () => [pick[0] == null ? "…" : step.first[pick[0]], pick[1] == null ? "…" : step.pairs[pick[1]][0], pick[2] == null ? "…" : verbs[pick[2]].t].join(" ") + "።";
    const line = () => { out.textContent = text(); };
    const add = button("Add this sentence", () => {
      clear(msg); if (pick.some(x => x == null)) { msg.appendChild(el("div.hint", "Choose one from each column first.")); return; }
      if (verbs[pick[2]].n !== pick[1]) { msg.appendChild(el("div.hint", mark("**" + step.pairs[pick[1]][0] + "** needs another verb."))); cols[2].querySelectorAll(".option")[pick[2]].classList.add("wrong"); return; }
      const t = text(); if (made.includes(t)) { msg.appendChild(el("div.hint", "You already have that one.")); return; }
      made.push(t); list.appendChild(el("p.am", { lang: "am" }, t)); count.textContent = made.length + " of " + step.want;
      P.mine[step.id] = { text: made.join(" "), at: Date.now(), title: step.title }; Store.save();
      if (made.length >= step.want) { if (!foot.firstChild) append(foot, el("div.feedback.ok", el("b", "Saved. "), "You can add more, or go on."), el("div.task-actions", soundButtons(made.join(" ")))); ctx.next("Continue ▶"); }
    }, "primary");
    const count = el("span.small.muted", "0 of " + step.want), foot = el("div");
    append(c, el("p", step.prompt), step.model ? el("div.modelbox", el("div.small.muted", "Model"), step.model.map(m => el("div", am(m.am), el("div.en-line", m.en)))) : null, el("div.buildcols", cols), out, el("div.task-actions", add, count), msg, list, foot); line();
  };

  // The learner's own week, beside Shifin's.
  K.week = (c, step, ctx) => {
    const P = saved(ctx.L.id), days = step.days, on = step.acts.map(() => days.map(() => false)), choice = step.acts.map(() => null), after = el("div"), picks = el("div");
    const fits = n => n === 7 ? ["በየቀኑ", "ሁልጊዜ"] : n >= 5 ? ["ብዙውን ጊዜ", "አብዛኛውን ጊዜ"] : n >= 2 ? ["አንዳንድ ጊዜ"] : ["አልፎ አልፎ"];
    const count = i => on[i].filter(Boolean).length;
    const table = el("div.weekwrap", el("table.week", el("thead", el("tr", el("th"), days.map(d => el("th", d)))), el("tbody", step.acts.map((a, i) => el("tr", el("td", am(a.am), el("div.en-line", a.en)), days.map((d, k) => el("td", el("button.daybtn", { type: "button", "aria-pressed": "false", "aria-label": a.en + ", day " + (k + 1), onclick: e => { on[i][k] = !on[i][k]; e.currentTarget.setAttribute("aria-pressed", String(on[i][k])); e.currentTarget.textContent = on[i][k] ? "●" : ""; choice[i] = null; draw(); } }, ""))))))));
    const draw = () => {
      clear(picks); clear(after); const used = step.acts.map((a, i) => i).filter(i => count(i));
      if (used.length < 3) { picks.appendChild(el("p.muted", "Mark the days for at least three of them.")); return; }
      append(picks, el("p.prompt", "Now say how often. Choose the words that fit your dots."), used.map(i => {
        const msg = el("div"); const row = el("div.task", el("p", el("b", step.acts[i].en), el("span.muted", " · " + count(i) + " of 7")));
        row.appendChild(el("div.bank", step.words.map(w => el("button.chip.am" + (choice[i] === w ? ".selected" : ""), { type: "button", onclick: () => { clear(msg); if (!fits(count(i)).includes(w)) { msg.appendChild(el("div.hint", mark("Your dots say " + count(i) + " of 7. **" + w + "** is “" + shortEn(wordOf(ctx.L, w)) + "”."))); return; } choice[i] = w; draw(); } }, w))));
        if (choice[i]) row.appendChild(el("p.am.big", { lang: "am" }, choice[i] + " " + step.acts[i].am + "።")); row.appendChild(msg); return row;
      }));
      if (used.every(i => choice[i])) {
        const text = used.map(i => choice[i] + " " + step.acts[i].am + "።").join(" "); P.mine[step.id] = { text, at: Date.now(), title: step.title }; Store.save();
        append(after, el("div.modelbox.yours", el("div.small.muted", "Your week, saved"), el("p.am.big", { lang: "am" }, text), el("div.task-actions", soundButtons(text))),
          el("div.task", el("h3", "You and Shifin"), el("ul", used.map(i => el("li", step.acts[i].en + ": you " + count(i) + " of 7, Shifin " + step.acts[i].shifin + " of 7"))))); ctx.next("Continue ▶");
      }
    };
    append(c, el("p", step.prompt), table, picks, after); draw();
  };

  // Longer writing or speaking: model or plan first, then the learner's own text.
  K.write = (c, step, ctx) => {
    const P = saved(ctx.L.id), old = P.mine[step.id]; const ai = answerInput({ mode: "am", multiline: true, rows: step.rows || 5, placeholder: "Write here…" }), after = el("div"), msg = el("span.small.muted", { "aria-live": "polite" });
    if (old) ai.input.value = old.text;
    const modelBox = el("div.modelbox", el("div.small.muted", "Model"), el("p.am", { lang: "am", style: { whiteSpace: "pre-line" } }, mark(step.model.am)), el("div.en-line", step.model.en));
    const save = () => {
      const t = ai.value().trim(); if (!t) { msg.textContent = "Write something first."; return; } msg.textContent = "Saved on this computer.";
      P.mine[step.id] = { text: t, at: Date.now(), title: step.title }; Store.save(); clear(after); const heard = root.Listen ? root.Listen.clean(t) : t;
      append(after, el("div.task", el("h3", "Check your own text"), el("ul.checklist", step.checklist.map(x => el("li", el("label", el("input", { type: "checkbox" }), " ", x)))),
        step.modelAfter ? el("details.more", el("summary", "Compare with a model"), modelBox) : null, heard ? el("div", el("p", "Listen to it, then read it aloud."), el("div.task-actions", soundButtons(heard)), recorder(step.id, heard, { lesson: ctx.L.id, title: step.title })) : el("p.small.muted", "Write it in fidel to hear it.")));
      ctx.next("Continue ▶");
    };
    const links = step.links ? el("div", el("div.small.muted", "Linking words. Tap to add."), el("div.bank", step.links.map(x => el("button.chip", { type: "button", onclick: () => { ai.focus(); root.UI.insertAtCursor(ai.input, x[0] + " "); } }, am(x[0]), el("span.small.muted", " " + x[1]))))) : null;
    append(c, el("p", mark(step.prompt)), step.plan ? el("div.task", el("h3", "Plan"), el("ol.plan", step.plan.map(x => el("li", mark(x))))) : null, step.modelAfter ? null : modelBox, links, ai.el, el("div.task-actions", button("Save and check", save, "primary"), msg), after);
   
  };

  K.note = (c, step, ctx) => {
    const cu = ctx.L.sections.culture; append(c, el("div.task", step.paras.map(p => el("div", p.am ? el("p.am", { lang: "am" }, mark(p.am)) : null, el("p", mark(p.en))))));
    const hold = el("div"); c.appendChild(hold); sequence(hold, step.items, ctx, () => {
      clear(hold); if (step.read) hold.appendChild(el("details.more", el("summary", "Optional reading: " + cu.reading.title.en), [cu.reading, cu.profile].map(r => el("div.parallel", r.paragraphs.map(p => el("div.line", el("p.am", { lang: "am" }, p.am), el("div.en-line", mark(p.en)))))), el("p.small.muted", "Sources: " + cu.sources.filter(s => /https?:/.test(s)).map(s => s.replace(/https?:\S+/, "").replace(/[:\s]+$/, "")).join("; "))));
      ctx.next("Continue ▶");
    });
  };

  // Any exercise from js/exercises.js, such as a role-play.
  K.task = (c, step, ctx) => {
    const r = root.Exercises.render(step.item, { lesson: ctx.L, showSource: false }), msg = el("span.small.bad");
    let checked = r.mode !== "check";
    const go = button(checked ? "Continue ▶" : "Check", () => {
      if (checked && r.mode === "check") { ctx.done(); return; }
      const res = r.check(); if (res.pending) { msg.textContent = res.msg || ""; return; }
      if (r.mode !== "check") { ctx.done(); return; }
      checked = true; msg.textContent = ""; if (res.el) r.el.appendChild(res.el); ctx.score({ id: step.item.id }, res.correct ? 1 : 0); go.textContent = "Continue ▶"; go.classList.add("go");
    }, "primary check");
    append(c, r.el, el("div.task-actions", go, msg));
  };

  // ---------- New or review ----------
  // A word is new in the first lesson that teaches it. After that it is review.
  const metIn = (L, text) => { const k = AM.normalizeAm(text), x = (root.LESSONS || []).filter(y => y.number < L.number).sort((p, q) => p.number - q.number).find(y => y.vocab.some(v => AM.normalizeAm(v.am) === k)); return x ? x.number : null; };
  const wordTag = (L, text) => { const n = metIn(L, text); return n ? el("span.tag.nosay", "Review · Lesson " + n) : el("span.tag.new.nosay", "New"); };
  const NEW = () => el("span.tag.new", "New"), REVIEW = () => el("span.tag", "Review");

  // ---------- Grammar in short (content/overviews.js) ----------
  const ruleOf = (ch, id) => (ch.ruleOf ? ch.ruleOf(id) : null);
  const example = x => el("div.expr", el("div.am", { lang: "am" }, x.who ? el("b.speaker", x.who + ": ") : null, mark(x.am)), el("div.en-line", x.en));
  const toLesson = r => el("a", { href: "#/chapter/" + r.lessonId + "/overview" }, "Lesson " + r.lesson);
  // Leave out an example that would give away an answer on this screen.
  const bare = t => AM.normalizeAm(String(t).replace(/\*\*|\[|\]/g, "")).replace(/[^\u1200-\u135A_ ]/g, " ").replace(/\s+/g, " ").trim();
  const givesAway = (step, am) => { const x = " " + bare(am) + " "; let hit = false;
    (function walk(o, key) { if (hit || !o) return; if (typeof o === "string") o.split(/[·\n።?!]/).forEach(p => { const q = bare(p.replace(/_{3,}/g, "___")), w = q.replace(/___/g, "").replace(/ /g, ""); if (q.includes("___") ? w.length > 1 && new RegExp(q.split("___").map(z => z.trim()).join(" ?[\\u1200-\\u135A]+ ?")).test(x) : /answer|model|options|accept|right|pairs/i.test(key) && q.includes(" ") && (x.includes(" " + q + " ") || (" " + q + " ").includes(x))) hit = true; }); else if (typeof o === "object") Object.keys(o).forEach(k => walk(o[k], isNaN(k) ? key + "." + k : key)); })(step, "");
    return hit; };
  const ruleBody = (r, step) => el("div", el("p", el("b", "When: "), r.when), el("ul.how.nosay", r.how.map(h => el("li", mark(h)))), r.ex.filter(x => !step || !givesAway(step, x.am)).map(example), r.watch ? el("div.watch.nosay", el("b", "Watch out. "), mark(r.watch)) : null);
  // The points this one is built on: from earlier lessons, or from this one.
  const buildsOn = (ch, r) => { const list = r.builds.map(id => ruleOf(ch, id)).filter(Boolean); return list.length ? el("p.small", REVIEW(), " Builds on ", list.map((b, i) => [i ? " and " : "", el("b.nosay", mark(b.title)), " (", b.lesson === r.lesson ? "Grammar " + b.n : toLesson(b), ")"]), ".") : null; };
  const ruleCard = (ch, r, more) => el("div.task.rule", el("h3.nosay", NEW(), " Grammar " + r.n + ": ", mark(r.title)), el("p.nosay", mark(r.short)), ruleBody(r), buildsOn(ch, r), more || null);
  const reviewCard = (ch, list) => list.length ? el("div.task.known", el("h3", REVIEW(), " You know this already"), list.map(x => { const r = ruleOf(ch, x.id); return el("div.known-row", el("p.nosay", el("b", mark(r.title)), el("span.small.muted", " · ", toLesson(r)), el("br"), mark(r.short)), (x.ex && x.ex.length ? x.ex : r.ex.slice(0, 1)).map(example)); })) : null;
  K.overview = (c, step, ctx) => {
    const R = ctx.ch.rules, absent = R.filter(r => !step.uses.some(u => u.id === r.id));
    append(c, step.uses.map(u => { const r = ruleOf(ctx.ch, u.id); return el("div.task.rule", el("h3.nosay", NEW(), " Grammar " + r.n + ": ", mark(r.title)), el("p.nosay", mark(r.short)), u.ex.map(example)); }), reviewCard(ctx.ch, step.back),
      absent.length ? el("p.small.muted.nosay", "Also new in this lesson, but not in this story: ", absent.map((r, i) => [i ? "; " : "", mark(r.title)]), ".") : null);
    ctx.next("Continue ▶");
  };

  K.cando = (c, step, ctx) => {
    append(c, el("p.muted", "Be honest. This is only for you."), ctx.L.goals.map((g, i) => el("div.task", el("p.big", g.en), am(g.am), root.Exercises.selfRate(ctx.L.id + "-goal-" + i)))); ctx.next("Continue ▶");
  };
  K.list = (c, step, ctx) => {
    decksOf(ctx.ch).forEach(u => append(c, el("h3", u.title), el("div.wordrows", u.steps[0].words.map(t => { const v = wordOf(ctx.L, t); return el("div.wordrow", am(v.am), el("span", v.en, " ", wordTag(ctx.L, v.am))); })))); ctx.next("Finish ▶");
  };

  // ---------- The chapter: sections, groups and parts ----------
  const chapterFor = id => CHAPTERS.find(p => p.lessonId === id) || null;
  const decksOf = ch => unitsOf(ch).map(x => x.u).filter(u => u.steps[0].kind === "deck");
  function unitsOf(ch) { const out = []; ch.sections.forEach((s, si) => s.groups.forEach((g, gi) => g.units.forEach(u => out.push({ s, si, g, gi, u, key: s.id + "/" + u.id })))); return out; }
  const base = L => "#/chapter/" + L.id;
  const linkTo = (L, x, n) => base(L) + "/" + x.s.id + "/" + x.u.id + (n ? "/" + n : "");
  const stepMin = x => x.kind === "deck" ? Math.max(1, Math.round(x.words.length * 0.25)) : x.min || 1;
  const minutes = u => Math.max(1, Math.round(u.steps.reduce((n, x) => n + stepMin(x), 0)));
  const isDone = (L, x) => state(L.id, x.key).done > 0;
  const fraction = (L, x) => isDone(L, x) ? 1 : Object.keys(state(L.id, x.key).got).length / x.u.steps.length;
  const shareDone = (L, list) => list.reduce((n, x) => n + fraction(L, x), 0) / list.length;
  const stepTitle = x => x.title || "Flashcards";
  // Where the learner is, in words: "Grammar 1: I will · Practice".
  const place = x => x.g.number ? x.s.title + " " + x.g.number + ": " + x.g.title + " · " + x.u.title : x.s.title + " · " + (x.u.steps[0].kind === "deck" ? "Flashcards: " : "") + x.u.title;

  // What the learner is working on, and what for. It is on every screen, so any screen can be the first one.
  const usedIn = (ch, s) => { if (s.id !== "story") return ch.rules || []; const st = unitsOf(ch).find(y => y.u.id === "grammar-here"); return st ? st.u.steps[0].uses.map(u => ruleOf(ch, u.id)) : []; };
  const onOf = (ch, x) => !(ch.rules || []).length ? [] : x.g.number ? ch.rules.filter(r => r.n === x.g.number) : x.s.id === "vocabulary" ? [] : usedIn(ch, x.s);
  function aimBar(ch, x, step) {
    const on = onOf(ch, x), deck = step.kind === "deck", goal = deck ? "Learn to recognise these " + step.words.length + " words, then to say them." : step.aim || x.u.what; if (!goal) return null;
    const titles = on.map((r, i) => [i ? " · " : "", mark(r.title)]), work = x.g.number || step.kind === "overview" ? null : x.s.id === "vocabulary" ? "the words of this lesson" : x.s.id === "story" ? titles : x.u.id === "review" ? "everything in this lesson" : titles;
    const help = on.length && (x.g.number ? !/-explanation$/.test(x.u.id) : x.s.id === "together" && x.u.id !== "review");
    return el("div.aim." + x.s.tag, el("p", el("b", "Goal: "), mark(goal)), work && work.length ? el("p.small.muted.nosay", (x.s.id === "story" ? "New grammar in this story: " : "Working on: "), work) : null,
      help ? el("details.more", el("summary", on.length > 1 ? "See the rules in short" : "See the rule in short"), on.map(r => el("div.rule-peek", on.length > 1 ? el("h3.nosay", "Grammar " + r.n + ": ", mark(r.title)) : null, ruleBody(r, step)))) : null);
  }

  function run(app, L, ch, x, startAt, helpers) {
    quiet(); clear(app);
    const all = unitsOf(ch), at = all.findIndex(y => y.key === x.key), after = all[at + 1], st = state(L.id, x.key), steps = x.u.steps, N = steps.length;
    if (startAt != null) st.pos = startAt;
    if (st.pos >= N) { st.pos = 0; st.run = null; }
    if (!st.run || (st.pos === 0 && startAt != null)) st.run = { pts: 0, max: 0, missed: [] };
    P(L).last = { key: x.key }; Store.save();
    const top = el("div.ses-top." + x.s.tag), head = el("div"), body = el("div.ses-body"), foot = el("div.ses-foot"), voiceNote = el("div");
    document.body.classList.add("in-session"); append(app, el("div.session." + x.s.tag, top, voiceNote, head, body, foot));
    const drawVoice = () => { clear(voiceNote); if (root.Voice.ready() && !root.Voice.failed()) return; voiceNote.appendChild(el("p.small.muted.voicenote", root.Voice.ready() ? "The voice did not answer. Check the internet connection. You can carry on by reading." : root.SoundPack && root.SoundPack.need() ? "No sound yet. For sound, go to the main page and choose the course's zip file at the top. Everything else works here." : "No Amharic voice in this browser. For sound, open the course in Microsoft Edge with internet. Everything else works here.")); };
    const bar = n => {
      clear(top); append(top, el("div.ses-row", el("b.place", place(x) + (n < N && N > 1 ? " · " + (n + 1) + " of " + N : "")), el("a.small", { href: base(L) + "/" + x.s.id }, "All of " + x.s.title), el("a.small", { href: base(L) }, "Stop here")), root.UI.progressBar(n / N, "progress in this part"));
    };
    const screen = title => { quiet(); drawVoice(); watch(drawVoice); clear(head); clear(body); clear(foot); if (title) head.appendChild(el("h2", title)); root.scrollTo(0, 0); };
    const rate = (text, knew) => { const v = wordOf(L, text); if (!v) return; const b = Store.leitner(v.id); if (!knew || b.due <= Date.now()) Store.rate(v.id, knew); };
    const makeCtx = redo => ({
      L, ch, rate, wordSpans: t => helpers.wordSpans(t, L),
      score(item, pts) {
        if (redo) return; st.run.max++; st.run.pts += pts; if (item.word) rate(item.word, pts === 1);
        if (pts < 1 && !item.self && item.q) { const keep = {}; ["id", "q", "line", "listen", "options", "answer", "tf", "fixed", "why", "en", "type", "tr", "hints", "word", "grid", "pic"].forEach(k => { if (item[k] !== undefined) keep[k] = item[k]; }); if (!st.run.missed.some(m => m.id === keep.id)) st.run.missed.push(keep); }
        Store.save();
      }
    });
    function show() {
      if (st.pos >= N) return close();
      const step = steps[st.pos], here = st.pos; screen(step.kind === "deck" ? x.u.title : step.title); bar(here); append(head, aimBar(ch, x, step));
      const ctx = makeCtx(false); let moved = false;
      ctx.done = () => { if (moved) return; moved = true; st.got[here] = 1; st.pos = here + 1; Store.save(); show(); };
      const main = el("div.foot-main"), side = el("div.foot-side"); append(foot, main, side);
      ctx.next = label => { if (main.firstChild) return; main.appendChild(button(label, ctx.done, "primary go")); side.querySelectorAll(".skip").forEach(b => b.remove()); };
      append(side, here > 0 ? button("◀ Back", () => { st.pos = here - 1; Store.save(); show(); }, "small secondary") : null, button("Skip ▶", () => { if (moved) return; moved = true; st.pos = here + 1; Store.save(); show(); }, "small secondary skip"));
      const c = el("div"); body.appendChild(c); K[step.kind](c, step, ctx);
    }
    function close() {
      const missed = st.run.missed.slice(0, 5);
      if (missed.length && !st.run.redone) {
        screen("Once more, the ones you missed"); bar(N); const c = el("div"); body.appendChild(c);
        sequence(c, missed.map(m => Object.assign({}, m)), makeCtx(true), () => { st.run.redone = true; Store.save(); close(); }); return;
      }
      screen(""); bar(N);
      if (!st.run.closed) { st.run.closed = true; st.run.score = st.run.max ? Math.round(100 * st.run.pts / st.run.max) : null; if (st.run.score != null) st.best = Math.max(st.best || 0, st.run.score); if (Object.keys(st.got).length) st.done++; Store.save(); }
      append(body, el("div.task", el("h2", (x.g.number ? x.g.title + ": " : "") + x.u.title + ", finished"), st.run.score != null ? el("p", "This time: ", el("b", st.run.score + "%"), st.done > 1 ? ". Your best: " + st.best + "%." : ".") : null,
        st.run.missed.length ? el("div", el("p", "Look at these again:"), el("ul", st.run.missed.slice(0, 6).map(m => el("li", mark(m.why || m.q))))) : st.run.max ? el("p.ok", "You got everything on the first try.") : null));
      if (x.g.number && onOf(ch, x).length) append(body, el("h3", "In short"), onOf(ch, x).map(r => ruleCard(ch, r)));
      if (after) append(body, el("p.muted", "Next: " + place(after) + (after.u.what ? ". " + after.u.what : "")));
      append(foot, after ? el("a.btn.primary", { href: linkTo(L, after) }, "Go on ▶") : el("a.btn.primary", { href: base(L) }, "Back to the lesson ▶"), el("a.btn", { href: base(L) + "/" + x.s.id }, "All of " + x.s.title), button("Do this part again", () => { st.run = null; st.pos = 0; Store.save(); run(app, L, ch, x, 0, helpers); }, "secondary"));
    }
    show();
  }

  // ---------- Lesson page and section pages ----------
  const P = L => saved(L.id);
  function nextUp(L, ch) {
    const all = unitsOf(ch), last = P(L).last, i = last ? all.findIndex(x => x.key === last.key) : -1;
    if (i >= 0 && !isDone(L, all[i])) return all[i];
    return all.slice(i + 1).find(x => !isDone(L, x)) || all.find(x => !isDone(L, x)) || null;
  }
  const inside = (L, x) => { const s = state(L.id, x.key); return s.pos > 0 && s.pos < x.u.steps.length; };
  function crumbs(L, s) { return el("p.small.crumbs", el("a", { href: "#/" }, "All lessons"), " › ", s ? el("a", { href: base(L) }, "Lesson " + L.number) : "Lesson " + L.number, s ? " › " + s.title : null); }
  function tabs(L, ch, s) { return el("nav.chap-tabs", { "aria-label": "Sections" }, ch.sections.map((y, i) => el("a." + y.tag + (y === s ? ".active" : ""), { href: base(L) + "/" + y.id, "aria-current": y === s ? "page" : null }, (i + 1) + ". " + y.title))); }

  function home(app, L, ch) {
    quiet(); clear(app); const up = nextUp(L, ch), started = !!P(L).last;
    append(app, el("div.chapter", crumbs(L), el("h1", am(L.titleAm), " · " + ch.title), el("p.big", ch.finalGoal),
      up ? el("div.task-actions", el("a.btn.primary", { href: linkTo(L, up) }, started ? "Continue ▶" : "Start ▶"), el("span.muted", place(up))) : el("p.ok", "You have finished every part."), newBox(L, ch),
      ch.sections.map((s, i) => {
        const list = unitsOf(ch).filter(x => x.s === s);
        return el("a.sec-card." + s.tag, { href: base(L) + "/" + s.id }, el("div.sec-num", String(i + 1)), el("div.sec-main", el("div.sec-title", s.title, " ", el("span.am.muted.nosay", s.am)), el("div", s.what), el("div.small.muted", s.contents), root.UI.progressBar(shareDone(L, list), s.title + " progress")));
      }),
      el("p.muted", "Go in order the first time. Every part is open, you can stop at any screen, and each screen tells you its goal."),
      el("div.menu-links", el("a.btn", { href: base(L) + "/mine" }, "My sentences and recordings"), el("a.btn", { href: "#/lesson/" + L.id + "/test" }, "Vocabulary test"), L.sections.culture && L.sections.culture.reading ? el("a.btn", { href: "#/lesson/" + L.id + "/culture" }, "Extra reading") : null, el("a.btn", { href: "#/manual" }, "Grammar Manual"))));
  }
  // New words and points, and what comes back from earlier lessons.
  const counts = L => { const old = L.vocab.filter(v => metIn(L, v.am)).length; return { fresh: L.vocab.length - old, old }; };
  const reviewList = (ch, ids) => ids.map(id => ruleOf(ch, id)).filter(Boolean).map((r, i) => [i ? " · " : "", el("span.nosay", mark(r.title)), " (", toLesson(r), ")"]);
  function newBox(L, ch) {
    if (!(ch.rules || []).length) return null; const n = counts(L);
    return el("div.task.newbox", el("h2", "What is new in this lesson"), el("p", NEW(), " " + n.fresh + " words", n.old ? [" · ", REVIEW(), " " + n.old + " words you have met before"] : null),
      ch.rules.map(r => el("div.new-row", el("p.nosay", NEW(), " ", el("a", { href: base(L) + "/grammar/" + r.n + "-explanation" }, el("b", "Grammar " + r.n + ": ", mark(r.title))), el("br"), mark(r.short)))),
      ch.review.length ? el("div.new-row", el("p", REVIEW(), " Grammar that comes back: ", reviewList(ch, ch.review), ".")) : null, el("div.task-actions", el("a.btn", { href: base(L) + "/overview" }, "Grammar overview")));
  }
  function usesBox(L, ch, s) {
    if (!(ch.rules || []).length) return null; const n = counts(L), R = usedIn(ch, s), names = R.map((r, i) => [i ? " · " : "", mark(r.title)]), row = (tag, ...rest) => el("p", tag, " ", rest);
    if (s.id === "vocabulary") return el("div.task.usesbox", el("h3", "In this section"), row(NEW(), n.fresh + " words"), n.old ? row(REVIEW(), n.old + " words from earlier lessons. The cards show which ones.") : null, el("p.small.muted", "Here you work on words. If a sentence has grammar you don't know yet, follow the meaning: section 3 explains it."));
    const back = s.id === "grammar" ? [...new Set(ch.rules.flatMap(r => r.builds))].filter(id => ruleOf(ch, id).lesson !== L.number) : ch.review;
    return el("div.task.usesbox", el("h3", s.id === "grammar" ? "In this section" : "The grammar in this section"), names.length ? row(s.id === "together" ? el("span.tag.new", "This lesson") : NEW(), el("span.nosay", names)) : null, back.length ? row(REVIEW(), reviewList(ch, back)) : null,
      el("p.small.muted", s.id === "story" ? "You don't have to know the new grammar yet. Follow the story first; the last part shows you where the grammar was." : s.id === "grammar" ? "Each point goes from seeing it, to practising it, to using it." : "Here you put the whole lesson to use. The rules are one tap away on every screen."), el("p.small", el("a", { href: base(L) + "/overview" }, "Grammar overview")));
  }
  // All the grammar of the lesson on one page, to read again later or to print.
  function overview(app, L, ch) {
    quiet(); clear(app); const all = unitsOf(ch), where = r => el("p.small", el("b", "Practise it: "), all.filter(x => x.g.number === r.n).map((x, i) => [i ? " · " : "", el("a", { href: linkTo(L, x) }, x.u.title)]));
    append(app, el("div.chapter", el("p.small.crumbs", el("a", { href: "#/" }, "All lessons"), " › ", el("a", { href: base(L) }, "Lesson " + L.number), " › Grammar overview"), el("h1", "Grammar overview: Lesson " + L.number),
      el("p.big", "All the grammar of this lesson on one page. Come back to it whenever you need it."), ch.rules.map(r => ruleCard(ch, r, where(r))), ch.review.length ? el("h2", "Used again in this lesson") : null, reviewCard(ch, ch.review.map(id => ({ id }))),
      el("div.task-actions", el("a.btn", { href: base(L) }, "Back to the lesson"), button("Print this page", () => root.print(), "secondary"), el("a.btn", { href: "#/manual" }, "Grammar Manual"))));
  }
  function sectionPage(app, L, ch, s) {
    quiet(); clear(app); const all = unitsOf(ch).filter(x => x.s === s), i = ch.sections.indexOf(s), nextS = ch.sections[i + 1], early = earlier(L);
    const rule = g => { const r = g.number && (ch.rules || []).find(y => y.n === g.number); return r ? [buildsOn(ch, r), el("details.more", el("summary", "The rule in short"), ruleBody(r))] : null; };
    const row = x => {
      const st = state(L.id, x.key), n = x.u.steps.length;
      return el("div.unit", el("div.unit-top", el("a.btn" + (fraction(L, x) === 0 ? "" : ".secondary"), { href: linkTo(L, x) }, x.u.title), el("span.small.muted", inside(L, x) ? "stopped at " + (st.pos + 1) + " of " + n : st.done ? "done ✓" + (st.best != null ? " best " + st.best + "%" : "") : "about " + minutes(x.u) + " min")),
        x.u.what ? el("div", x.u.what) : null,
        el("ol.acts", x.u.steps.map((y, k) => el("li" + (st.got[k] ? ".got" : ""), el("a", { href: linkTo(L, x, k + 1) }, stepTitle(y)), y.aim ? el("span.why", mark(y.aim)) : null)))); // the goal of each step
    };
    const card = x => { const w = x.u.steps[0].words, fresh = w.filter(t => !early.has(AM.normalizeAm(t))).length, box = w.filter(t => { const v = wordOf(L, t); return v && Store.leitner(v.id).box > 1; }).length; return el("a.deck-card", { href: linkTo(L, x) }, el("b", x.u.title), el("span.small.muted", fresh ? [NEW(), " " + fresh, " "] : null, fresh < w.length ? [REVIEW(), " " + (w.length - fresh), " "] : null, "· " + w.length + " words"), root.UI.progressBar(box / w.length, "words known")); };
    append(app, el("div.chapter", crumbs(L, s), tabs(L, ch, s), el("h1", (i + 1) + ". " + s.title + " ", el("span.am.muted", s.am)), el("p.big", s.what), usesBox(L, ch, s),
      s.groups.map(g => {
        const mine = all.filter(x => x.g === g), cards = g.units[0].steps[0].kind === "deck";
        return el("section.group." + s.tag, g.title ? el("h2", el("span", g.number ? g.number + ". " + g.title : g.title), g.am ? el("span.am.muted", " " + g.am) : null) : null, g.what ? el("p", mark(g.what)) : null, rule(g), cards ? el("div.deck-grid", mine.map(card)) : mine.map(row));
      }),
      el("div.task-actions", nextS ? el("a.btn", { href: base(L) + "/" + nextS.id }, "Next section: " + nextS.title + " ▶") : null, el("a.btn.secondary", { href: base(L) }, "Back to the lesson"))));
  }
  const earlier = L => { const s = new Set(); (root.LESSONS || []).filter(x => x.number < L.number).forEach(x => x.vocab.forEach(v => s.add(AM.normalizeAm(v.am)))); return s; };

  function mine(app, L) {
    quiet(); clear(app); const all = P(L).mine; const list = el("div"); const keys = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
    append(app, el("h1", "My sentences and recordings"), el("p", el("a", { href: base(L) }, "Back to the lesson")),
      keys.length ? keys.map(k => el("div.task", el("div.small.muted", all[k].title + " · " + new Date(all[k].at).toLocaleDateString()), el("p.am.big", { lang: "am" }, all[k].text), el("div.task-actions", soundButtons(all[k].text)))) : el("p.muted", "Nothing yet. What you write in “Your turn” and “Communication” is kept here."), el("h2", "Recordings"), list, el("p.small.muted", "Recordings stay in this browser on this computer. They are not part of the progress file you export."));
    if (!root.Rec.supported()) { list.appendChild(el("p.muted", "Recording is not available in this browser.")); return; }
    const draw = () => root.Rec.list().then(recs => { clear(list); const own = recs.filter(r => r.lesson === L.id).sort((a, b) => b.at - a.at); if (!own.length) list.appendChild(el("p.muted", "None yet.")); own.forEach(r => { const url = URL.createObjectURL(r.blob); cleanups.push(() => URL.revokeObjectURL(url)); list.appendChild(el("div.task", el("div.small.muted", (r.title || "") + " · " + new Date(r.at).toLocaleDateString()), el("p.am", { lang: "am" }, r.text), el("audio", { controls: true, src: url }), el("div.task-actions", button("Delete", () => { if (confirm("Delete this recording?")) root.Rec.remove(r.id).then(draw); }, "small secondary")))); }); }, () => { clear(list); list.appendChild(el("p.muted", "Recordings could not be opened in this browser.")); });
    draw();
  }

  // ---------- For app.js ----------
  // parts: section, part, step number
  function open(app, L, parts, helpers) {
    const ch = chapterFor(L.id); if (!ch) return false;
    if (!parts[0]) { home(app, L, ch); return true; }
    if (parts[0] === "overview" && (ch.rules || []).length) { overview(app, L, ch); return true; }
    if (parts[0] === "mine") { mine(app, L); return true; }
    const s = ch.sections.find(y => y.id === parts[0]); if (!s) { home(app, L, ch); return true; }
    const x = parts[1] && unitsOf(ch).find(y => y.key === s.id + "/" + parts[1]); if (!x) { sectionPage(app, L, ch, s); return true; }
    const n = Number(parts[2]); run(app, L, ch, x, n >= 1 && n <= x.u.steps.length ? n - 1 : null, helpers); return true;
  }
  root.Chapter = { open, has: id => !!chapterFor(id), share: L => { const ch = chapterFor(L.id); return ch ? shareDone(L, unitsOf(ch)) : 0; }, leave() { quiet(); document.body.classList.remove("in-session"); } };
})(window);
