const CACHE_NAME = 'jack4u-apps-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './kalkulator.html',
  './todolist.html',
  './servis.html',
  './nota.html',
  './manifest-kalkulator.json',
  './manifest-todolist.json',
  './manifest-servis.json',
  './manifest-nota.json',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
