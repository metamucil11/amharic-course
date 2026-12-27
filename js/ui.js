/* Small DOM helpers and the on-screen fidel keyboard. */
(function (root) {
  "use strict";
  const AM = root.AM;

  // el("div.class#id", {attr: v, onclick: fn}, child, child...)
  function el(spec, attrs, ...children) {
    const m = spec.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i);
    const tag = (m && m[1]) || "div";
    const node = document.createElement(tag);
    if (m && m[2]) m[2].match(/[.#][\w-]+/g).forEach(t => { if (t[0] === ".") node.classList.add(t.slice(1)); else node.id = t.slice(1); });
    if (attrs && typeof attrs === "object" && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      Object.keys(attrs).forEach(k => {
        const v = attrs[k];
        if (v == null) return;
        if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (k === "html") node.innerHTML = v;
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k === "class") node.className = v;
        else if (k in node && k !== "list") { try { node[k] = v; } catch (e) { node.setAttribute(k, v); } }
        else node.setAttribute(k, v);
      });
    } else if (attrs != null) children.unshift(attrs);
    children.flat(Infinity).forEach(c => { if (c == null || c === false) return; node.appendChild(c instanceof Node ? c : document.createTextNode(String(c))); });
    return node;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }
  // Null-safe append: skips null/false, flattens arrays, turns strings into text nodes.
  function append(parent, ...nodes) {
    nodes.flat(Infinity).forEach(n => { if (n == null || n === false) return; parent.appendChild(n instanceof Node ? n : document.createTextNode(String(n))); });
    return parent;
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  // Minimal markdown-ish: **bold**, line breaks, `code`
  function rich(text) {
    const s = String(text == null ? "" : text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\n/g, "<br>");
    return el("span.rich", { html: s });
  }
  function am(text, cls) { return el("span.am" + (cls ? "." + cls : ""), { lang: "am" }, text); }

  // Insert text at the cursor of an input/textarea.
  function insertAtCursor(input, text) {
    const start = input.selectionStart == null ? input.value.length : input.selectionStart;
    const end = input.selectionEnd == null ? start : input.selectionEnd;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    const pos = start + text.length;
    input.setSelectionRange(pos, pos);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function backspace(input) {
    const start = input.selectionStart == null ? input.value.length : input.selectionStart;
    const end = input.selectionEnd == null ? start : input.selectionEnd;
    if (start !== end) { input.value = input.value.slice(0, start) + input.value.slice(end); input.setSelectionRange(start, start); }
    else if (start > 0) {
      // remove one code point
      const before = input.value.slice(0, start); const chars = Array.from(before); chars.pop();
      const nb = chars.join(""); input.value = nb + input.value.slice(start); input.setSelectionRange(nb.length, nb.length);
    }
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // ---------- Fidel keyboard ----------
  // Returns a DOM element bound to `input`. Tapping a base consonant opens its orders.
  // `target` is an input element, or a function returning the input to type into (for several blanks).
  function fidelKeyboard(target) {
    const getInput = typeof target === "function" ? target : () => target;
    const input = { focus() { const i = getInput(); if (i) i.focus(); } };
    const insertAtCursor = (_, text) => { const i = getInput(); if (i) root.UI.insertAtCursor(i, text); };
    const backspace = () => { const i = getInput(); if (i) root.UI.backspace(i); };
    const box = el("div.fidel-kb", { role: "group", "aria-label": "Amharic keyboard" });
    const orders = el("div.fidel-orders");
    const rows = el("div.fidel-rows");
    const table = AM.fidelTable();
    let open = null;
    function showOrders(c, btn) {
      clear(orders);
      if (open === c.name) { open = null; orders.classList.remove("show"); btn.classList.remove("active"); return; }
      open = c.name;
      rows.querySelectorAll(".active").forEach(b => b.classList.remove("active")); btn.classList.add("active");
      const list = c.orders.map((ch, i) => el("button.fidel-key.order", { type: "button", title: c.tr + AM.VOWELS[i], onclick: () => { insertAtCursor(input, ch); input.focus(); } }, ch));
      const ex = c.extras.map(ch => el("button.fidel-key.order.extra", { type: "button", onclick: () => { insertAtCursor(input, ch); input.focus(); } }, ch));
      append(orders, el("div.orders-main", list), ex.length ? el("div.orders-extra", ex) : null);
      orders.classList.add("show");
    }
    table.forEach(c => rows.appendChild(el("button.fidel-key.base", { type: "button", title: c.tr, onclick: (e) => showOrders(c, e.currentTarget) }, c.name)));
    const controls = el("div.fidel-controls",
      AM.PUNCT.map(p => el("button.fidel-key.punct", { type: "button", title: p.name, onclick: () => { insertAtCursor(input, p.ch); input.focus(); } }, p.ch)),
      el("button.fidel-key.space", { type: "button", onclick: () => { insertAtCursor(input, " "); input.focus(); } }, "space"),
      el("button.fidel-key.bksp", { type: "button", "aria-label": "backspace", onclick: () => { backspace(input); input.focus(); } }, "⌫")
    );
    box.append(rows, orders, controls);
    return box;
  }

  // Text input with an optional fidel keyboard toggle. mode: "am" | "en" | "tr"
  function answerInput(opts) {
    opts = opts || {};
    const mode = opts.mode || "am";
    const input = opts.multiline ? el("textarea.answer", { rows: opts.rows || 3, lang: mode === "am" ? "am" : "en", placeholder: opts.placeholder || "" })
      : el("input.answer", { type: "text", lang: mode === "am" ? "am" : "en", placeholder: opts.placeholder || "", autocomplete: "off", autocapitalize: "off", spellcheck: false });
    if (mode === "am") input.classList.add("am");
    const wrap = el("div.answer-wrap");
    wrap.appendChild(input);
    let kb = null;
    if (mode === "am" || opts.keyboard) {
      const toggle = el("button.btn.small.kb-toggle", { type: "button", "aria-pressed": "false" }, "ፊደል keyboard");
      toggle.addEventListener("click", () => {
        if (kb) { kb.remove(); kb = null; toggle.setAttribute("aria-pressed", "false"); }
        else { kb = fidelKeyboard(input); wrap.appendChild(kb); toggle.setAttribute("aria-pressed", "true"); input.focus(); }
      });
      const hint = el("span.muted.small", mode === "am" ? " or type transliteration" : "");
      const hear = mode === "am" ? button("▶ Hear what I wrote", () => { const t = root.Listen ? root.Listen.clean(input.value) : ""; if (t) root.Voice.say(t, {}); else hint.textContent = " write in fidel to hear it"; }, "small secondary voice-only") : null;
      wrap.appendChild(append(el("div.kb-row"), toggle, hear, hint));
      if (root.Store && root.Store.setting("kbOpen")) toggle.click();
    }
    if (!opts.multiline) input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); if (opts.onEnter) opts.onEnter(); } });
    else input.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (opts.onEnter) opts.onEnter(); } });
    return { el: wrap, input, value: () => input.value, focus: () => input.focus(), disable: () => { input.disabled = true; } };
  }

  function button(label, onclick, cls) { return el("button.btn" + (cls ? "." + String(cls).trim().split(/\s+/).join(".") : ""), { type: "button", onclick }, label); }
  function progressBar(frac, label) {
    const p = Math.max(0, Math.min(1, frac || 0));
    return el("div.progress", { role: "progressbar", "aria-valuenow": Math.round(p * 100), "aria-valuemin": 0, "aria-valuemax": 100, title: label || "" }, el("div.progress-fill", { style: { width: (p * 100) + "%" } }));
  }
  function reviewMark(item) { return item && item.needsReview ? el("span.review-mark", { title: "Check with teacher: this form could not be fully verified." }, "check with teacher") : null; }

  root.UI = { el, clear, append, shuffle, sample, rich, am, insertAtCursor, backspace, fidelKeyboard, answerInput, button, progressBar, reviewMark };
})(window);
