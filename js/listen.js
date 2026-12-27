/* Listen buttons on every piece of Amharic in the course.
   This file watches the page and adds a small speaker after Amharic text, so new lessons and new
   exercise types get sound without any extra work. Uses Voice from js/speech.js.
   - Press once: normal speed. Press the same one again: slowly.
   - Story, reading and dialogue boxes also get "Listen to all".
   - Nothing is shown when the browser has no Amharic voice (a note explains why).
   To leave something out, give it the class "nosay". */
(function (root) {
  "use strict";
  const ETH = /[ሀ-ፚ፩-፼ᎀ-ᎏⶀ-⷟]/;
  const RUN = /[ሀ-᎟ⶀ-⷟](?:[ሀ-᎟ⶀ-⷟\s]*[ሀ-᎟ⶀ-⷟])?/g;

  // What the voice should read: Amharic only, with a short pause for a gap.
  function clean(text) {
    let t = String(text == null ? "" : text);
    if (/[A-Za-z]/.test(t)) t = t.replace(/\([^)]*[A-Za-z][^)]*\)/g, " ").replace(/[A-Za-zÀ-ɏ0-9’']+/g, " ");
    t = t.replace(/_+|…|\.{3}|[\/=+→·|]/g, "፣ ").replace(/[^ሀ-᎟ⶀ-⷟0-9:.,?!%\s]/g, " ")
      .replace(/:(?!\d)/g, "፣ ").replace(/\s+/g, " ").replace(/\s*[፣,](\s*[፣,])+\s*/g, "፣ ").replace(/\s*፣\s*/g, "፣ ").replace(/([።?!])\s*፣/g, "$1").replace(/^[\s፣።፤፡:.,?!%]+/, "").replace(/[\s፣,:]+$/, "");
    return ETH.test(t) ? t : "";
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = { clean }; return; }

  const AMH = ".am,.eth,.chg,[lang=am]";
  const SKIP = ".speak,.speaker,.who,.brand,.stepbar,.fidel-kb,.kb-row,.tiles,.q-listen,.sayall,.nosay,svg,script,style,textarea,input,select";
  const HUSH = ".speak,.speaker,.who,.review-mark,.en,.en-line,.tr";
  const UNIT = ".dialogue .text,.frame-line,.para";
  const BLOCK = /^(P|DIV|LI|TD|TH|H[1-6]|DD|DT)$/, WRAPS = /^(B|I|EM|STRONG|CODE)$/;
  const GLUE = /^[\s…_\-–+\/፡-፨]*$/;
  const isEl = n => !!n && n.nodeType === 1;

  function textOf(n) {
    if (n.nodeType === 3) return n.nodeValue;
    if (!isEl(n) || n.hidden || n.matches(HUSH)) return "";
    if (n.tagName === "INPUT") return n.dataset.say || n.value || " ፣ ";
    if (n.classList.contains("gapbox") && !ETH.test(n.textContent)) return "፣ ";
    return [...n.childNodes].map(textOf).join("");
  }
  function speakerOf(n) {
    const box = n.closest(".line,.bubble,.tapline"); const s = box && box.querySelector(".speaker,.who");
    return s ? s.textContent.replace(/[:\s]+$/, "") : "";
  }

  // ---------- One speaker ----------
  let last = null, slow = false;
  function speaker(nodes) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "speak"; b.title = "Listen. Press again for slow."; b.setAttribute("aria-label", "Listen");
    b.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const t = clean(nodes.map(textOf).join("")); if (!t) return;
      slow = last === b && !slow; last = b;
      b.classList.add("playing"); b.classList.toggle("slow", slow);
      root.Voice.say(t, { speaker: speakerOf(nodes[0].nodeType === 1 ? nodes[0] : nodes[0].parentNode), rate: slow ? 0.65 : 1, onend: () => b.classList.remove("playing", "slow") });
    });
    b.addEventListener("keydown", e => e.stopPropagation()); // a flashcard would flip on Space
    return b;
  }

  // ---------- Finding the text ----------
  function piece(n) {
    if (!isEl(n) || n.matches(SKIP) || BLOCK.test(n.tagName) || !ETH.test(n.textContent)) return false;
    return n.matches(AMH) || (WRAPS.test(n.tagName) && [...n.childNodes].every(c => c.nodeType === 3 ? GLUE.test(c.nodeValue) : piece(c)));
  }
  const glue = n => !!n && n.nodeType === 3 && GLUE.test(n.nodeValue);
  // A button made by soundButtons() in js/chapter.js already reads this text.
  function hasOwn(n) {
    const box = n.closest(".task,.nw,.bubble,.form,.modelbox"); if (!box) return false;
    const t = clean(textOf(n)); return [...box.querySelectorAll(".sound")].some(s => s.dataset.text === t);
  }
  function onButton(btn) {
    if (btn.parentNode.classList.contains("saywrap") || !clean(textOf(btn))) return;
    const w = document.createElement("span"); w.className = "saywrap" + (btn.classList.contains("chip") ? " chipwrap" : "");
    btn.replaceWith(w); w.append(btn, speaker([btn]));
  }
  function onText(c) {
    const unit = c.closest(UNIT) || c;
    if (unit !== c || BLOCK.test(unit.tagName) || unit.matches(UNIT)) {
      if ([...unit.children].some(x => x.classList.contains("speak")) || !clean(textOf(unit)) || hasOwn(unit)) return;
      unit.appendChild(speaker([unit])); return;
    }
    let n = c; while (WRAPS.test(n.parentNode.tagName) && piece(n.parentNode)) n = n.parentNode;
    let a = n, z = n;
    for (let p = a.previousSibling; p; p = p.previousSibling) { if (piece(p)) a = p; else if (!glue(p)) break; }
    for (let p = z.nextSibling; p; p = p.nextSibling) { if (piece(p)) z = p; else if (!glue(p)) break; }
    if (isEl(z.nextSibling) && z.nextSibling.classList.contains("speak")) return;
    const mark = z.nextSibling; // keep the question mark with its sentence
    if (mark && mark.nodeType === 3 && /^[?!።፤፣]/.test(mark.nodeValue)) { mark.splitText(/^[?!።፤፣]+/.exec(mark.nodeValue)[0].length); z = mark; }
    const nodes = []; for (let p = a; p; p = p.nextSibling) { nodes.push(p); if (p === z) break; }
    if (!clean(nodes.map(textOf).join("")) || (a === z && hasOwn(a))) return;
    z.after(speaker(nodes));
  }
  // Amharic inside English explanations has no mark of its own, so give it one.
  function markRuns() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), found = [];
    while (w.nextNode()) { const t = w.currentNode; if (ETH.test(t.nodeValue) && !t.parentNode.closest(AMH + ",button," + SKIP)) found.push(t); }
    found.forEach(t => {
      const f = document.createDocumentFragment(), s = t.nodeValue; let at = 0;
      s.replace(RUN, (m, i) => { if (!ETH.test(m)) return m; f.append(s.slice(at, i)); const e = document.createElement("span"); e.className = "eth"; e.textContent = m; f.append(e); at = i + m.length; return m; });
      f.append(s.slice(at)); t.replaceWith(f);
    });
  }

  // ---------- A whole story, reading or dialogue ----------
  let playing = null;
  function stopAll() { if (!playing) return; const p = playing; playing = null; p.line && p.line.classList.remove("saying"); p.draw(); root.Voice.stop(); }
  function wholeBox(box) {
    const lines = () => [...box.querySelectorAll(".line")];
    if (box._say || lines().length < 2) return; box._say = true;
    const bar = document.createElement("div"); bar.className = "sayall";
    const start = rate => {
      stopAll(); const list = lines(), me = playing = { line: null, draw }; draw(); let i = -1;
      (function next() {
        if (me.line) me.line.classList.remove("saying");
        i++; if (playing !== me) return;
        if (i >= list.length || !box.isConnected) { playing = null; draw(); return; }
        const l = me.line = list[i], body = l.querySelector(".text") || [...l.children].find(x => x.matches(".am") && !x.matches(".speaker")), t = body ? clean(textOf(body)) : "";
        if (!t) { next(); return; }
        l.classList.add("saying"); if (l.scrollIntoView) l.scrollIntoView({ block: "nearest" });
        root.Voice.say(t, { speaker: speakerOf(body), rate, onend: ok => { if (playing !== me) return; if (!ok) { l.classList.remove("saying"); playing = null; draw(); return; } setTimeout(next, 300); } });
      })();
    };
    function draw() {
      bar.textContent = ""; const on = playing && playing.draw === draw;
      (on ? [["■ Stop", stopAll]] : [["▶ Listen to all", () => start(1)], ["Slowly", () => start(0.7)]]).forEach(([t, fn]) => bar.appendChild(root.UI.button(t, fn, "small secondary")));
    }
    draw(); box.before(bar);
  }

  // ---------- Keeping up with the page ----------
  function pass() {
    document.querySelectorAll(".saywrap").forEach(w => { if (!w.querySelector("button:not(.speak)")) w.remove(); });
    markRuns();
    document.querySelectorAll("button:not(.speak)").forEach(b => { if (ETH.test(b.textContent) && !b.closest(SKIP) && !b.matches(".kb-toggle")) onButton(b); });
    document.querySelectorAll(AMH).forEach(c => {
      if (!ETH.test(c.textContent) || c.closest(SKIP + ",button") || (c.parentNode.closest && c.parentNode.closest(AMH))) return;
      onText(c);
    });
    document.querySelectorAll(".story,.parallel,.dialogue:not(.roleplay)").forEach(wholeBox);
  }
  const note = document.createElement("p"); note.className = "voicebar small nosay"; note.hidden = true;
  let waited = false;
  function status() {
    const on = root.Voice.ready(); document.documentElement.classList.toggle("voice-on", on);
    note.hidden = on ? !root.Voice.failed() : !waited || !!(root.SoundPack && root.SoundPack.need());
    note.textContent = on ? "The online voice did not answer. Check the internet connection." : "No sound yet. Open the course in Microsoft Edge with internet, or make the offline voice files (make-audio.bat).";
  }
  const top = document.querySelector(".topbar"); if (top) top.after(note);
  root.Voice.onchange(status); status(); setTimeout(() => { waited = true; status(); }, 2500);
  const eye = new MutationObserver(() => { pass(); eye.takeRecords(); });
  eye.observe(document.body, { childList: true, subtree: true, characterData: true });
  root.addEventListener("hashchange", () => { stopAll(); root.Voice.stop(); });
  root.Listen = { clean, stop: stopAll };
})(typeof window !== "undefined" ? window : globalThis);
