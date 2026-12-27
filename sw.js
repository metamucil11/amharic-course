/* Keeps the course on the device, so that it opens without internet. Written by tools/make-website.js.
   Other courses may live at the same address, so only caches named "amharic-…" are touched. */
"use strict";
const SHELL = "amharic-shell-c64ee8ef0f", SOUNDS = "amharic-sounds";
const FILES = ["index.html","styles.css","content/grammar-manual.js","content/verbs.js","content/lesson01.js","content/lesson02.js","content/lesson03.js","content/lesson04.js","content/lesson05.js","content/lesson06.js","content/lesson07.js","content/lesson08.js","content/lesson09.js","content/lesson10.js","content/lesson11.js","content/lesson12.js","content/chapter-kit.js","content/chapter01.js","content/chapter02.js","content/chapter03.js","content/chapter04.js","content/chapter05.js","content/chapter06.js","content/chapter07.js","content/chapter08.js","content/chapter09.js","content/chapter10.js","content/chapter11.js","content/chapter12.js","content/overviews.js","js/amharic.js","js/store.js","js/ui.js","js/exercises.js","js/flashcards.js","js/vocabtest.js","js/manual.js","audio/index.js","js/audio-key.js","js/speech.js","js/listen.js","pictures/art.js","pictures/base.js","pictures/panels.js","pictures/stories.js","pictures/words.js","js/chapter.js","app.js","webapp.js","fonts/NotoSansEthiopic-Bold.ttf","fonts/NotoSansEthiopic-Regular.ttf","fonts/OFL.txt","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest","audio/packs.json"];
const at = p => new URL(p, self.registration.scope).href;

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(SHELL);
  await c.addAll(FILES.map(f => new Request(at(f), { cache: "reload" })));
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("amharic-shell-") && k !== SHELL) await caches.delete(k);
  const list = await index(), now = new Set(list.packs.map(p => at(p.file))), c = await caches.open(SOUNDS);
  for (const r of await c.keys()) if (!now.has(r.url)) await c.delete(r); // sound files of an older version
  await self.clients.claim();
})()));

let idx = null;
function index() { if (!idx) { idx = caches.open(SHELL).then(c => c.match(at("audio/packs.json"))).then(r => r.json()); idx.catch(() => { idx = null; }); } return idx; }

// A recording out of the saved sound; null if it is not saved on this device.
async function sound(name, range) {
  const l = await index(), e = l.at[name]; if (!e) return null;
  const r = await (await caches.open(SOUNDS)).match(at(l.packs[e[0]].file)); if (!r) return null;
  const b = (await r.blob()).slice(e[1], e[1] + e[2], "audio/mpeg"), h = { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes" };
  const m = /^bytes=(\d+)-(\d*)$/.exec(range || ""); if (!m) return new Response(b, { headers: h });
  const from = +m[1], to = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (from >= b.size) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + b.size } });
  return new Response(b.slice(from, to + 1, "audio/mpeg"), { status: 206, headers: Object.assign(h, { "Content-Range": "bytes " + from + "-" + to + "/" + b.size, "Content-Length": String(to - from + 1) }) });
}

self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url); if (q.method !== "GET" || !q.url.startsWith(self.registration.scope)) return;
  const m = /\/audio\/([a-z0-9]+)\.mp3$/.exec(u.pathname);
  if (m) return e.respondWith(sound(m[1], q.headers.get("range")).catch(() => null).then(r => r || fetch(q)));
  if (/\/audio\/pack-/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(SHELL), r = await c.match(q.mode === "navigate" ? at("index.html") : u.origin + u.pathname);
    return r || fetch(q);
  })());
});
