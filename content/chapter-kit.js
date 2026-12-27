/* Short ways to write a lesson in four sections. Used by content/chapter01.js and the others.
   Kit.chapter({...}) adds the fixed parts (section titles, review), fills in ids and minutes, and
   registers the lesson in window.CHAPTERS. The full format is in docs/data-format.md.
   In Amharic text, [square brackets] mark the letters that change; they are entered by hand. */
window.CHAPTERS = window.CHAPTERS || [];
window.Kit = (function () {
  // ---------- Questions ----------
  const mc = (q, options, answer, why, more) => Object.assign({ q, options, answer, why }, more);           // choose one
  const tf = (line, en, yes, why, more) => Object.assign({ line, en, tf: yes, why }, more);                 // read: true or false
  const tfl = (listen, en, yes, why, more) => Object.assign({ listen, en, tf: yes, why }, more);            // listen: true or false
  const ty = (q, line, answer, tr, hints, why, more) => Object.assign({ type: "type", q, line, answer, tr, hints, why }, more);
  const who = names => (line, en, answer, why) => ({ q: "Who said it?", line, en, options: names, fixed: true, answer, why });
  const odd = (options, answer, why, word) => ({ q: "Which one doesn't belong?", grid: true, options, answer, why, word });
  // ---------- Speaking prompts ----------
  const sp = (w, am, en, model, modelEn) => ({ who: w, am, en, model, modelEn });   // someone says something, you answer
  const ask = (q, model, modelEn) => ({ q, model, modelEn });                       // told in English what to say
  const pic = (id, q, model, modelEn) => ({ pic: id, q, model, modelEn });          // say it from a picture
  // ---------- Steps ----------
  const items = (title, prompt, list, show) => ({ kind: "items", title, prompt, items: list, show });
  const order = (title, prompt, list, why, hint, words) => ({ kind: "order", title, prompt, items: list, why, hint, words });
  const match = (title, prompt, pairs, why) => ({ kind: "match", title, prompt, pairs, why });
  // gaps: [answer, clue, why, hint]
  const gap = (title, prompt, text, gaps, extra, extraWhy, en, speaker) => {
    const g = { kind: "gap", title, prompt, text, answer: gaps.map(x => x[0]), cue: gaps.map(x => x[1]), why: gaps.map(x => x[2]), extra, extraWhy, en, speaker };
    if (gaps[0][3]) g.hint = gaps.map(x => x[3]); return g;
  };
  const tap = (title, prompt, lines, asks) => ({ kind: "tap", title, prompt, lines, asks: asks.map(a => ({ q: a[0], line: a[1], why: a[2] })) });
  // frames: ["p:እ* s:ሄድ", text, sound]. A star marks the tile that is new.
  const anim = (title, frames) => ({ kind: "anim", title, frames: frames.map(f => ({ text: f[1], say: f[2], tiles: f[0].split(" ").map(t => { const m = /^(\w+):([^*]+)(\*?)$/.exec(t); return [m[1], m[2].replace(/_/g, " ")].concat(m[3] ? [1] : []); }) })) });
  const still = (title, fn, rows, more) => Object.assign({ kind: "still", title, fn, rows }, more);
  const table = (title, fn, heads, rows, more) => Object.assign({ kind: "table", title, fn }, Array.isArray(heads) ? { table: { heads, rows } } : { tables: heads.tables }, Array.isArray(heads) ? more : rows);
  const build = (title, prompt, names, cols, asks, why) => ({ kind: "build", title, prompt, names, cols, asks: asks.map(a => ({ q: a[0], a: a[1] })), why });
  const mix = (title, prompt, names, first, pairs, want, model) => ({ kind: "mix", title, prompt, names, first, pairs, want, model: model && model.map(m => ({ am: m[0], en: m[1] })) });
  const aloud = (title, prompt, list) => ({ kind: "aloud", title, prompt, items: list });
  // lines: ["text before {1} text after", "English", [hint, [am, en], ...], ...]
  const frame = (title, prompt, model, modelEn, lines, more) => Object.assign({ kind: "frame", title, prompt, record: true, model: { am: model, en: modelEn }, lines: lines.map(l => ({ en: l[1], parts: l[0].split(/(\{\d\})/).filter(Boolean).map(t => { const m = /^\{(\d)\}$/.exec(t); if (!m) return t; const c = l[1 + Number(m[1])]; return { hint: c[0], own: true, chips: c.slice(1) }; }) })) }, more);
  const write = (title, prompt, model, modelEn, checklist, more) => Object.assign({ kind: "write", title, prompt, model: { am: model, en: modelEn }, checklist }, more);
  const scene = (title, from, to, before, look, check, pause) => ({ kind: "scene", title, from, to, before, ask: look, check, pause: pause && { at: pause[0], q: pause[1], options: pause.slice(2) } });
  const note = (title, paras, list, read) => ({ kind: "note", title, read: read !== false, paras: paras.map(p => ({ am: p[0], en: p[1] })), items: list });

  // ---------- Reviewed exercises that are already in the lesson ----------
  const all = {};
  (window.LESSONS || []).forEach(L => (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === "object") { if (o.id && o.type) all[o.id] = o; Object.keys(o).forEach(k => walk(o[k])); } })(L.sections));
  const tidy = q => String(q || "").replace(/\s*\((PDF|FSI)[^)]*\)/g, ""); // source notes stay in the lesson file
  // A short question of the lesson as a question here.
  function use(id, more) {
    const x = all[id]; if (!x) throw new Error("Kit.use: no exercise " + id);
    const base = { q: tidy(x.prompt), why: x.explanation, needsReview: x.needsReview };
    const out = x.type === "trueFalse" ? { line: x.statement, tf: x.answer, why: (x.correction ? "**" + x.correction + "** " : "") + (x.explanation || "") }
      : x.type === "oddOneOut" ? { options: x.options, answer: x.answer, grid: true }
      : x.type === "whoSaid" ? { line: x.line, options: x.options, answer: x.answer, fixed: true }
      : x.type === "mcq" ? { line: x.line, options: x.options, answer: x.answer } : null;
    if (!out) throw new Error("Kit.use: " + id + " is a " + x.type + "; use Kit.task");
    return Object.assign(base, out, x.type === "trueFalse" ? { q: undefined } : null, more);
  }
  // Any exercise of the lesson, or a new one, as a whole step.
  const task = (title, x, more) => { const it = typeof x === "string" ? all[x] : x; if (!it) throw new Error("Kit.task: no exercise " + x); return Object.assign({ kind: "task", title, item: typeof x === "string" ? Object.assign({}, it, { prompt: tidy(it.prompt) }) : it }, more); };
  // A conversation. nodes: name: [line, English, [choice, English, next] ...] or [line, English, "typed model", next] or [line, English] for the end
  const role = (title, prompt, partner, nodes, more) => {
    const N = {}; Object.keys(nodes).forEach(k => { const n = nodes[k]; N[k] = Object.assign({ partner: n[0], partnerEn: n[1] }, n.length === 2 ? { end: true, note: "Try it again with other answers." } : typeof n[2] === "string" ? { typed: true, model: n[2], next: n[3] } : { choices: n.slice(2).map(c => ({ text: c[0], en: c[1], next: c[2] })) }); });
    return Object.assign({ kind: "task", title, item: { type: "rolePlay", prompt, partnerName: partner, meName: "ሽፍን", start: Object.keys(nodes)[0], nodes: N } }, more);
  };

  // ---------- The lesson ----------
  const MIN = { items: x => x.items.length * 0.35, note: x => 0.6 + x.items.length * 0.35, order: () => 0.7, match: x => x.pairs.length * 0.25, gap: x => 0.5 + x.answer.length * 0.25, tap: x => x.asks.length * 0.4, anim: x => x.frames.length * 0.15, still: () => 0.7, table: () => 1, intro: () => 0.5, scene: x => 0.7 + (x.to - x.from + 1) * 0.14, expr: () => 1, build: x => x.asks.length * 0.45, mix: x => x.want * 0.5, aloud: x => x.items.length * 0.45, frame: x => 0.8 + x.lines.length * 0.4, write: x => 1.5 + (x.plan ? x.plan.length * 0.6 : 1), task: () => 2.5, recall: () => 3, cando: () => 1.5, list: () => 1.5 };
  const round = n => Math.max(0.5, Math.round(n * 10) / 10);
  function chapter(c) {
    const pre = "c" + c.lesson + "-";
    const unit = (id, title, u) => ({ id, title, what: u.what, steps: u.steps });
    const deckGroups = c.vocabulary.decks.map((g, i) => ({ title: "Flashcards: " + g.title, what: i ? undefined : "Start here. These are all the words of the lesson, in small decks. Do a few decks, go on, and come back to the rest.", units: g.decks.map(d => ({ id: "cards-" + d[0], title: d[1], steps: [{ kind: "deck", title: d[1], words: d.slice(2) }] })) }));
    const T = ["Explanation", "Practice", "Communication"];
    const sections = [
      { id: "vocabulary", tag: "words", title: "Vocabulary", am: "ቃላት", what: c.vocabulary.what || "All the words of the lesson, and first practice with them.", contents: "Flashcards · Practice · Your turn",
        groups: deckGroups.concat([{ title: "Practice", units: [unit("practice", "Practice", c.vocabulary.practice)] }, { title: "Your turn", units: [unit("yourturn", "Your turn", c.vocabulary.yourturn)] }]) },
      { id: "story", tag: "tale", title: "Story", am: "ታሪክ", what: c.story.what, contents: "Episode · Comprehension · Going further",
        groups: [{ units: [unit("episode", "Episode", c.story.episode), unit("comprehension", "Comprehension", c.story.comprehension), unit("further", "Going further", c.story.further)] }] },
      { id: "grammar", tag: "pattern", title: "Grammar", am: "ሰዋስው", what: ["", "One point", "Two points", "Three points", "Four points", "Five points", "Six points"][c.grammar.length] + ". Each one is explained, practiced, and then used to say something of your own.", contents: c.grammar.map(g => g.title).join(" · "),
        groups: c.grammar.map((g, i) => ({ number: i + 1, title: g.title, am: g.am, what: g.what, units: [g.explain, g.practice, g.communicate].map((u, k) => unit((i + 1) + "-" + T[k].toLowerCase(), T[k], u)) })) },
      { id: "together", tag: "make", title: "Putting it together", am: "ማጠቃለያ", what: c.together.what, contents: "Speaking · Writing · Review",
        groups: [{ units: [unit("speaking", c.together.speaking.title, c.together.speaking), unit("writing", c.together.writing.title, c.together.writing),
          { id: "review", title: "Review", what: "The words you need most, what you can do now, and the full word list.", steps: [{ kind: "recall", title: "Ten words", count: 10 }, { kind: "cando", title: "What can you do now?" }, { kind: "list", title: "All the words" }] }] }] }
    ];
    sections.forEach(s => s.groups.forEach(g => g.units.forEach(u => u.steps.forEach((x, i) => {
      if (x.kind === "deck") return; const id = x.id || pre + s.id.slice(0, 2) + "-" + u.id + "-" + (x.key || i + 1);
      if (!["recall", "cando", "list", "intro", "expr", "scene", "still", "table"].includes(x.kind)) x.id = id;
      if (x.min == null) x.min = round((MIN[x.kind] || (() => 1))(x));
      (x.kind === "items" || x.kind === "note" ? x.items : []).forEach((q, n) => { if (!q.id) q.id = id + "-" + (n + 1); });
      if (x.check && !x.check.id) x.check.id = id + "-q"; if (x.item && !x.item.id) x.item.id = id + "-t";
    }))));
    window.CHAPTERS.push({ lessonId: "lesson" + String(c.lesson).padStart(2, "0"), title: c.title, finalGoal: c.goal, short: c.short || {}, parts: c.parts || [], teacher: c.teacher || [], sections });
  }
  return { mc, tf, tfl, ty, who, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, mix, aloud, frame, write, scene, note, use, task, role, chapter, intro: (line, sofar, cast, tip) => ({ kind: "intro", title: "The story", line, sofar, cast, tip }), expr: () => ({ kind: "expr", title: "Useful expressions", intro: "Lines from the story you can use yourself, by what they are for." }) };
})();
