// T2 — Service Worker de Skydeck
// Guarda los archivos estáticos en cache y permite uso offline con los últimos datos

const CACHE = 'climeando-v1';
const ASSETS = [
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/og-image.png',
];

// Al instalar, guarda los archivos estáticos en cache
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Al activar, elimina caches antiguas
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Estrategia: network-first para APIs, cache-first para estáticos
self.addEventListener('fetch', e => {
  const url = e.request.url;

  const isAPI = url.includes('api.open-meteo.com')
             || url.includes('geocoding-api.open-meteo.com')
             || url.includes('nominatim.openstreetmap.org');

  if (isAPI) {
    // Network first: intenta la red; si falla, usa el cache
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
  } else {
    // Cache first para archivos estáticos
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request))
    );
  }
});
