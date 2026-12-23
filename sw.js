const CACHE_NAME = "vet-teniente-cruz-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./servicios.html",
  "./equipo.html",
  "./portal.html",
  "./contacto.html",
  "./admin.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/hero-vet.jpg",
  "./assets/cat-consult.jpg",
  "./assets/pet-spa.jpg",
  "./assets/vet-team.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
