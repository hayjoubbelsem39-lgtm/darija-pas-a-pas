// Service worker : garde une copie de l'appli sur le téléphone
// pour qu'elle s'ouvre même sans internet.
// Stratégie : on essaie d'abord internet (pour avoir la dernière version),
// et si ça ne marche pas, on utilise la copie enregistrée.

const CACHE = "darija-v23";
const FICHIERS = ["./", "index.html", "style.css", "verbs.js", "units.js", "units2.js", "expr.js", "audio.js", "app.js", "manifest.json", "icone-192.png", "icone-512.png", "icone-512-maskable.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((cles) =>
      Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then((rep) => {
        const copie = rep.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copie));
        return rep;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
