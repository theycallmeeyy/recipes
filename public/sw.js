const CACHE_NAME = 'lasa-ng-pilipinas-v1';
const APP_SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icons.svg', '/favicon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(APP_SHELL.map((asset) => cache.add(asset))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/__')) {
    return;
  }

  const isNavigation = event.request.mode === 'navigate';
  const isCacheableAsset = ['document', 'script', 'style', 'font', 'image', 'manifest'].includes(event.request.destination) || isNavigation;

  if (!isCacheableAsset) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(event.request, networkResponse.clone()).catch(() => {}))
            .catch(() => {});
        }

        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request);

        if (cachedResponse) {
          return cachedResponse;
        }

        if (isNavigation) {
          return caches.match('/index.html') || Response.error();
        }

        return Response.error();
      })
  );
});
