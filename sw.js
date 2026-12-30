const CACHE_NAME = 'eki-apps-offline-v1';
const ASSETS_TO_CACHE = [
  './kalkulator.html',
  './todolist.html',
  './servis.html',
  './manifest-kalkulator.json',
  './manifest-todolist.json',
  './manifest-servis.json',
  './icon-512.png'
];

// 1. Simpan semua file aplikasi ke memori HP/laptop saat pertama kali dibuka
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. Hapus cache versi lama jika nanti ada pembaruan aplikasi
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 3. Ambil dari memori lokal (offline) jika internet mati
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});