/* Only on the website: puts the course on the home screen, and saves all the sound for use without internet.
   The saved sound is kept as a few large files (audio/packs.json lists them); sw.js plays from them. */
(function (root) {
  "use strict";
  const nav = root.navigator, CACHE = "amharic-sounds", main = document.getElementById("app");
  const bar = document.createElement("div"); bar.className = "soundbar small"; bar.hidden = true; main.parentNode.insertBefore(bar, main);
  const installed = () => root.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
  const canSave = "serviceWorker" in nav && "caches" in root;
  let ask = null, packs = null, saved = false, busy = false, stop = false, message = "", help = false, closed = false, left = 0; // left: bytes of sound still to save

  const mb = n => Math.round(n / 1e6);
  async function missing() {
    if (!packs) packs = (await (await fetch("audio/packs.json")).json()).packs;
    const have = new Set((await (await caches.open(CACHE)).keys()).map(r => r.url));
    const list = packs.filter(p => !have.has(new URL(p.file, document.baseURI).href)); left = list.reduce((a, p) => a + p.size, 0); return list;
  }
  async function look() { try { saved = (await missing()).length === 0; } catch (e) { saved = false; } draw(); }

  async function download() {
    if (busy) return; busy = true; stop = false; help = false; message = "Starting … "; draw();
    let lock = null;
    try {
      if (nav.storage && nav.storage.persist) await nav.storage.persist().catch(() => {});
      try { lock = await nav.wakeLock.request("screen"); } catch (e) { /* the screen may switch off; the download can be continued */ }
      const list = await missing(), all = packs.reduce((a, p) => a + p.size, 0); let got = all - list.reduce((a, p) => a + p.size, 0);
      const cache = await caches.open(CACHE);
      for (const p of list) {
        if (stop) break;
        message = "Saving the sound: " + mb(got) + " of " + mb(all) + " MB. Keep this page open. "; draw();
        const r = await fetch(p.file); if (!r.ok) throw new Error("network");
        const b = await r.blob(); if (b.size !== p.size) throw new Error("network");
        await cache.put(p.file, new Response(b, { headers: { "Content-Type": "application/octet-stream" } })); got += p.size;
      }
      message = stop ? "Paused. What is already saved stays saved. " : "";
    } catch (e) {
      message = e && e.name === "QuotaExceededError" ? "There is not enough free space on this device for the sound. " : "The download stopped. Check the internet connection and press the button again; it continues where it stopped. ";
    }
    if (lock) lock.release().catch(() => {});
    busy = false; look();
  }
  async function remove() { if (!root.confirm("Delete the saved sound from this device? The course then needs the internet for sound. Your progress stays.")) return; await caches.delete(CACHE); message = ""; look(); }

  function draw() {
    const h = root.location.hash.replace(/^#\/?/, ""), settings = h === "settings";
    bar.textContent = "";
    const add = (tag, text, cls, fn) => { const x = document.createElement(tag); x.textContent = text; if (cls) x.className = cls; if (fn) { x.type = "button"; x.onclick = fn; } bar.appendChild(x); return x; };
    const wantInstall = !installed(), wantSound = canSave && !saved;
    bar.hidden = !(settings || (h === "" && (busy || (!closed && (wantInstall || wantSound))))); if (bar.hidden) return;
    if (message) add("span", message);
    else if (help) add("span", /iphone|ipad|macintosh/i.test(nav.userAgent) ? "Press the Share button of the browser, then “Add to Home Screen”. " : "Open the browser's menu (⋮), then “Add to Home screen” or “Install app”. ");
    else add("span", saved ? "All the sound is saved on this device. The course works without internet. " : "Put the course on your home screen, and save the sound to use it without internet. ");
    if (wantInstall && !busy) add("button", "Install the course", "btn small", async () => { if (!ask) { help = true; message = ""; return draw(); } const a = ask; ask = null; a.prompt(); await a.userChoice; draw(); });
    if (busy) add("button", "Pause", "btn secondary small", () => { stop = true; });
    else if (wantSound) add("button", "Save all the sound" + (packs ? " (" + Math.max(1, mb(left)) + " MB)" : ""), "btn small", download);
    else if (settings && saved) add("button", "Delete the saved sound", "btn secondary small", remove);
    if (!settings && !busy) add("button", "Not now", "btn secondary small", () => { closed = true; draw(); });
  }
  root.addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; draw(); });
  root.addEventListener("appinstalled", () => { ask = null; help = false; message = "Installed. Open the course from its icon from now on. "; draw(); });
  root.addEventListener("hashchange", () => { if (!busy) message = ""; help = false; draw(); });
  if (canSave) nav.serviceWorker.register("sw.js").catch(e => console.warn("The course can't be saved for offline use.", e));
  draw(); if (canSave) look();
})(window);
