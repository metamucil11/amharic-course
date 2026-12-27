/* Main application: routing, menu, lesson flow, settings. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, am, rich, button, progressBar } = root.UI;
  const AM = root.AM, Store = root.Store, Ex = root.Exercises;
  const app = document.getElementById("app");
  const LESSONS = (root.LESSONS || []).slice().sort((a, b) => a.number - b.number);

  // ---------- Vocabulary lookup ----------
  const VOCAB = {}; const VOCAB_BY_AM = {};
  LESSONS.forEach(L => (L.vocab || []).forEach(v => { v.lessonId = L.id; VOCAB[v.id] = v; const k = AM.normalizeAm(v.am); if (!VOCAB_BY_AM[k]) VOCAB_BY_AM[k] = v; }));
  function words(ids) { return (ids || []).map(id => VOCAB[id]).filter(Boolean); }
  function lessonById(id) { return LESSONS.find(L => L.id === id); }
  function allWordsUpTo(lesson) { return LESSONS.filter(L => L.number <= lesson.number).flatMap(L => L.vocab || []); }
  function lookupWord(text, lesson) {
    const gloss = (lesson && lesson.sections.story && lesson.sections.story.episode && lesson.sections.story.episode.glossary) || {};
    const tryKey = k => VOCAB_BY_AM[k] || VOCAB_BY_AM[AM.homophoneFold(k)];
    for (const c of AM.wordCandidates(text)) {
      if (gloss[c]) return { am: c, en: gloss[c], gloss: true };
      const v = tryKey(c);
      if (v) return v;
    }
    return null;
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/").filter(Boolean);
    applySettings();
    closePopover();
    if (root.Chapter) root.Chapter.leave();
    window.scrollTo(0, 0);
    if (!parts.length) return renderMenu();
    if (parts[0] === "lesson") { // #/lesson/<id> opens the lesson; /test and /culture are its two extra pages
      const L = lessonById(parts[1]); if (!L) return renderMenu();
      if (parts[2] === "test") return renderLessonTest(L);
      if (parts[2] === "culture") return renderReading(L);
      return root.Chapter.open(app, L, [], { wordSpans });
    }
    if (parts[0] === "chapter") { // the four sections of a lesson (js/chapter.js, content/chapterNN.js)
      const L = lessonById(parts[1]);
      return L && root.Chapter.open(app, L, parts.slice(2), { wordSpans }) ? undefined : renderMenu();
    }
    if (parts[0] === "manual") { clear(app); const c = el("div"); app.appendChild(c); return root.Manual.render(c, parts[1], parts[2]); }
    if (parts[0] === "review") return renderCumulative();
    if (parts[0] === "later") return renderLater();
    if (parts[0] === "settings") return renderSettings();
    renderMenu();
  }
  function applySettings() {
    const s = Store.get().settings;
    document.documentElement.dataset.theme = s.dark === "dark" ? "dark" : s.dark === "light" ? "light" : "";
    document.documentElement.style.fontSize = (17 * (s.fontSize || 100) / 100) + "px";
  }

  // ---------- Main menu ----------
  const lessonProgress = L => root.Chapter.share(L);
  function renderMenu() {
    clear(app);
    append(app, el("h1", "Lessons · ", am("ትምህርቶች")),
      Store.memoryOnly() ? el("p.warnbox", "Your progress can't be saved here: it is gone when you close this page. Before you close it, go to ", el("a", { href: "#/settings" }, "Settings"), " and press Export progress. Next time, press Import progress there.") : null,
      el("ul.lesson-list", LESSONS.map(L => el("li", el("a.lesson-card", { href: "#/lesson/" + L.id },
        el("div.panel", el("div.title", am(L.titleAm), " · " + L.titleEn + (L.subtitleEn ? " — " + L.subtitleEn : "")),
          el("div.small.muted", (L.vocab || []).length + " words · " + (L.goals || []).length + " goals" + (Store.test(L.id).mastered ? " · vocabulary mastered" : "")),
          L.theme ? el("div.small", el("span.badge", "Theme"), " " + L.theme.en) : null,
          progressBar(lessonProgress(L), "lesson progress")))))),
      el("div.menu-links", el("a.btn", { href: "#/manual" }, "Grammar Manual"), el("a.btn", { href: "#/review" }, "Cumulative Review"), el("a.btn", { href: "#/later" }, "Review Later deck (" + Store.reviewLater().length + ")"), el("a.btn", { href: "#/settings" }, "Settings")));
  }

  // ---------- The two extra pages of a lesson: reading and vocabulary test ----------
  function crumbs(L, here) {
    return el("p.small.crumbs", el("a", { href: "#/" }, "All lessons"), " › ", el("a", { href: "#/lesson/" + L.id }, "Lesson " + L.number), " › " + here);
  }
  function renderReading(L) {
    const key = "culture", sec = L.sections.culture || {}, ws = words(sec.deck);
    const steps = (ws.length ? [{ title: "Words", run: (c, done) => root.Flashcards.run(c, ws, { title: "Words for the reading", onDone: done }) }] : [])
      .concat(sec.reading ? [{ title: "Reading", run: (c, done) => renderCulture(c, L, done) }] : [], (sec.checks || []).map(item => ({ title: "Questions", run: (c, done) => runTask(c, L, key, item, done) })));
    const head = el("div"), body = el("div");
    clear(app); append(app, crumbs(L, "Extra reading"), el("h2", "Extra reading"), head, body);
    if (!steps.length) return append(body, el("p.muted", "There is no extra reading for this lesson."));
    let i = Math.min(Store.position(L.id, key), steps.length - 1);
    if (Store.sectionDone(L.id, key) && i >= steps.length - 1) i = 0;
    const back = (text, kind) => el("a.btn" + (kind || ""), { href: "#/lesson/" + L.id }, text);
    function show() {
      clear(head); clear(body); window.scrollTo(0, 0);
      append(head, el("div.small.muted", "Step " + (i + 1) + " of " + steps.length + " · " + steps[i].title), progressBar(i / steps.length));
      const c = el("div"); body.appendChild(c);
      steps[i].run(c, () => { Store.position(L.id, key, i + 1); if (i + 1 < steps.length) { i++; show(); } else { Store.sectionDone(L.id, key, true); finish(); } });
      if (i > 0) body.appendChild(el("div.task-actions", button("◀ Previous step", () => { i--; show(); }, "secondary small")));
    }
    function finish() {
      clear(head); clear(body);
      append(body, el("div.panel", el("h3", "Reading finished ✓"), el("div.task-actions", back("Back to the lesson", ".primary"), button("Read it again", () => { Store.position(L.id, key, 0); i = 0; show(); }, "secondary"))));
    }
    show();
  }
  function runTask(container, L, key, item, done) {
    const r = Ex.render(item, { lesson: L });
    container.appendChild(r.el);
    const foot = el("div.task-actions"); const msg = el("span.msg.bad.small");
    const checkBtn = button("Check", () => {
      const res = r.check(); if (res.pending) { msg.textContent = res.msg || ""; return; }
      msg.textContent = ""; checkBtn.disabled = true; if (res.el) r.el.appendChild(res.el);
      if (!res.info) Store.recordItem(L.id, key, item.id, !!res.correct);
      nextBtn.hidden = false; nextBtn.focus();
    }, "check primary");
    const nextBtn = button("Next ▶", () => { if (r.mode !== "check" && !checkBtn.disabled) { const res = r.check(); if (res.pending) { msg.textContent = res.msg || ""; return; } if (!res.info) Store.recordItem(L.id, key, item.id, !!res.correct); } done(); }, "primary");
    if (r.mode === "check") nextBtn.hidden = true; else checkBtn.hidden = true;
    append(foot, checkBtn, nextBtn, msg);
    container.appendChild(foot);
  }

  function wordSpans(text, L) {
    const frag = document.createDocumentFragment();
    String(text).split(/(\s+)/).forEach(tok => {
      if (!tok.trim()) { frag.appendChild(document.createTextNode(tok)); return; }
      const sp = el("span.word", { onclick: e => showGloss(e.currentTarget, tok, L) }, tok); frag.appendChild(sp);
    });
    return frag;
  }
  let popover = null;
  function closePopover() { if (popover) { popover.remove(); popover = null; } }
  function showGloss(anchor, tok, L) {
    closePopover();
    const v = lookupWord(tok, L);
    popover = el("div.popover", v ? el("div", el("div.am", v.am), v.tr ? el("div.muted.small", v.tr) : null, el("div", v.en), v.pos ? el("div.muted.small", v.pos) : null) : el("div.muted", "No entry for “" + tok + "”. Try the Grammar Manual."), button("×", closePopover, "small secondary"));
    document.body.appendChild(popover);
    const r = anchor.getBoundingClientRect();
    popover.style.left = Math.max(8, Math.min(window.innerWidth - 310, r.left + window.scrollX)) + "px";
    popover.style.top = (r.bottom + window.scrollY + 6) + "px";
  }
  document.addEventListener("click", e => { if (popover && !popover.contains(e.target) && !e.target.classList.contains("word")) closePopover(); });

  function parallel(p) {
    const box = el("div.parallel" + (Store.setting("showEn") ? "" : ".hide-en"));
    box.appendChild(el("div.task-actions", button("Show / hide English", () => box.classList.toggle("hide-en"), "small secondary")));
    (p.paragraphs || []).forEach(par => box.appendChild(el("div.line", el("p.am", par.am), el("span.en", par.en))));
    return box;
  }
  function renderCulture(c, L, done) {
    const sec = L.sections.culture;
    append(c, el("div.panel", el("h3", am(sec.reading.title.am), el("span.muted", " · " + sec.reading.title.en)), parallel(sec.reading)),
      sec.profile ? el("div.panel", el("h3", "Profile · ", am(sec.profile.title.am), el("span.muted", " · " + sec.profile.title.en)), parallel(sec.profile)) : null,
      sec.sources && sec.sources.length ? el("div.panel", el("h4", "Sources"), el("ul.small", sec.sources.map(s => el("li", s)))) : null,
      el("div.task-actions", button("Continue to the questions ▶", done, "primary")));
  }
  // Whole-lesson test with a choice of length (all words, or a random sample).
  function testWithLength(c, L, opts) {
    const words = L.vocab || [];
    const sizeSel = el("select", el("option", { value: "all" }, "All " + words.length + " words"), el("option", { value: "30" }, "30 random words"), el("option", { value: "15" }, "15 random words"));
    sizeSel.value = Store.setting("testSize") || "all";
    const box = el("div");
    const start = () => { Store.setting("testSize", sizeSel.value); const ws = sizeSel.value === "all" ? words : shuffle(words).slice(0, Number(sizeSel.value)); root.VocabTest.run(box, ws, Object.assign({ lessonId: L.id, allWords: allWordsUpTo(L) }, opts)); };
    append(c, el("p.muted", "Whole-lesson vocabulary test. Mastery mode " + (Store.setting("mastery") !== false ? "on" : "off") + " (change in Settings)."),
      el("div.task-actions", el("label", "Length ", sizeSel), button("Start the test", start, "primary")), box);
  }
  function renderLessonTest(L) {
    clear(app); app.appendChild(crumbs(L, "Vocabulary test"));
    const box = el("div"); app.appendChild(box);
    box.appendChild(el("h2", "Whole-lesson vocabulary test"));
    testWithLength(box, L, { onDone: () => { location.hash = "#/lesson/" + L.id; } });
  }

  // ---------- Cumulative review ----------
  function renderCumulative() {
    clear(app);
    const checks = LESSONS.map(L => el("label", el("input", { type: "checkbox", value: L.id, checked: true }), " ", am(L.titleAm), " · " + L.titleEn + " (" + (L.vocab || []).length + ")"));
    const box = el("div");
    const modeSel = el("select", el("option", { value: "test" }, "Test (mixed questions)"), el("option", { value: "cards" }, "Flashcards"));
    append(app, el("h2", "Cumulative Review"), el("p", "Choose lessons, then start."), el("div.settings", checks), el("div.task-actions", el("label", "Mode ", modeSel),
      button("Start", () => { const ids = checks.filter(l => l.querySelector("input").checked).map(l => l.querySelector("input").value); const ws = LESSONS.filter(L => ids.includes(L.id)).flatMap(L => L.vocab || []); if (modeSel.value === "test") root.VocabTest.run(box, ws, { title: "Cumulative test", allWords: ws }); else root.Flashcards.run(box, ws, { title: "Cumulative deck" }); box.scrollIntoView(); }, "primary")), box);
  }
  function renderLater() {
    clear(app);
    const ws = words(Store.reviewLater());
    append(app, el("h2", "Review Later deck"), el("p.muted", ws.length + " word" + (ws.length === 1 ? "" : "s") + ". Words you send here from decks and tests."));
    const box = el("div");
    append(app, el("div.task-actions", button("Flashcards", () => root.Flashcards.run(box, ws, { title: "Review Later" }), "primary"), button("Test", () => root.VocabTest.run(box, ws, { title: "Review Later test", allWords: LESSONS.flatMap(L => L.vocab || []) }), "primary"),
      button("Clear the deck", () => { if (confirm("Remove all words from Review Later?")) { Store.reviewLater(Store.reviewLater(), true); renderLater(); } }, "secondary")),
      ws.length ? el("ul.wordlist", ws.map(w => el("li", am(w.am), " — " + w.en, " ", button("remove", () => { Store.reviewLater(w.id, true); renderLater(); }, "small secondary")))) : null, box);
  }

  // ---------- Settings ----------
  function renderSettings() {
    clear(app);
    const s = Store.get().settings;
    const chk = (key, label) => el("label", el("input", { type: "checkbox", checked: !!s[key], onchange: e => { Store.setting(key, e.target.checked); applySettings(); } }), label);
    const darkSel = el("select", { onchange: e => { Store.setting("dark", e.target.value); applySettings(); } }, el("option", { value: "auto" }, "Follow system"), el("option", { value: "light" }, "Light"), el("option", { value: "dark" }, "Dark")); darkSel.value = s.dark || "auto";
    const size = el("input", { type: "range", min: 85, max: 150, step: 5, value: s.fontSize || 100, oninput: e => { Store.setting("fontSize", Number(e.target.value)); applySettings(); sizeLabel.textContent = e.target.value + "%"; } });
    const sizeLabel = el("span", (s.fontSize || 100) + "%");
    const file = el("input", { type: "file", accept: ".json,application/json", onchange: e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { try { Store.importJSON(rd.result); status.textContent = "Progress imported."; status.className = "ok"; } catch (err) { status.textContent = "Could not import: " + err.message; status.className = "bad"; } }; rd.readAsText(f); } });
    const status = el("p");
    append(app, el("h2", "Settings"),
      el("div.panel.settings", el("h3", "Display"), chk("showTr", "Show transliteration"), chk("showEn", "Show English"), el("label", "Theme ", darkSel), el("label", "Text size ", size, sizeLabel), chk("kbOpen", "Open the fidel keyboard automatically")),
      el("div.panel.settings", el("h3", "Learning"), chk("mastery", "Mastery mode in vocabulary tests (repeat missed words until one clean pass)")),
      el("div.panel.settings", el("h3", "Progress"), el("p.muted.small", "Progress is saved in this browser only. Export a backup file now and then, and import it on another device or after clearing the browser."),
        el("div.task-actions", button("Export progress", () => { const blob = new Blob([Store.exportJSON()], { type: "application/json" }); const a = el("a", { href: URL.createObjectURL(blob), download: "amharic-progress-" + new Date().toISOString().slice(0, 10) + ".json" }); document.body.appendChild(a); a.click(); a.remove(); status.textContent = "Backup file downloaded."; status.className = "ok"; }, "primary"),
          el("label.btn", "Import progress ", file),
          button("Reset progress", () => { if (confirm("Delete ALL saved progress in this browser? This cannot be undone. Export first if you want a backup.")) { Store.reset(); applySettings(); status.textContent = "Progress reset."; status.className = "ok"; } }, "bad")), status));
  }

  window.addEventListener("hashchange", route);
  route();
  if (Store.memoryOnly()) { const f = document.querySelector(".footer"); if (f) { clear(f); append(f, "Progress is not saved here · ", el("a", { href: "#/settings" }, "export it before you close the page")); } }
})(window);
