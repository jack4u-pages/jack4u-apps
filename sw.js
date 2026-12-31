const CACHE_NAME = 'jack4u-apps-v2';
const urlsToCache = [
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

// 1. Install & simpan semua file ke cache
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// 2. Hapus cache versi lama saat update
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Strategi Cache-First (Tetap jalan meski di-refresh saat offline)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(response => {
      // Jika ada di cache, langsung tampilkan (meski di-pull-to-refresh)
      if (response) {
        return response;
      }
      // Jika tidak ada di cache, coba ambil dari internet
      return fetch(event.request).catch(() => {
        // Fallback jika offline total
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
