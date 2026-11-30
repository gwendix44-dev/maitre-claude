/* Mode hors ligne : met l'appli en cache. Change CACHE à chaque mise à jour du contenu. */
const CACHE = "maitre-claude-v1";
const FILES = ["./", "index.html", "css/style.css", "js/app.js", "js/data.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "fonts/titre.woff2", "fonts/texte-400.woff2", "fonts/texte-700.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).catch(() => caches.match("index.html"))));
});
