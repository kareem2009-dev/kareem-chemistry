const CACHE = 'kareem-chemistry-v7';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './chemistry-icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key =>
            key.startsWith('kareem-chemistry-') &&
            key !== CACHE
          )
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;

  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  if (url.origin !== self.location.origin) return;

  // Never cache authentication, student, admin, or any API response.
  if (
    url.pathname === '/api' ||
    url.pathname.startsWith('/api/')
  ) return;

  // Navigation responses are network-first and are not dynamically cached.
  // The app shell was already cached during installation.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() =>
        caches.match('./index.html')
      )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;

      return fetch(req).then(response => {
        if (response.ok && !response.bodyUsed) {
          try {
            // Clone before handing the original response back to the browser.
            const cacheCopy = response.clone();

            event.waitUntil(
              caches.open(CACHE)
                .then(cache => cache.put(req, cacheCopy))
                .catch(error => {
                  console.warn('Cache write skipped:', error);
                })
            );
          } catch (error) {
            // A consumed or non-cloneable response must not break the request.
            console.warn('Response clone skipped:', error);
          }
        }

        return response;
      });
    })
  );
});
