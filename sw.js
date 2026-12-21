const CACHE = 'kareem-chemistry-v6';
const MAX_CACHE_ENTRIES = 80;
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './chemistry-icon.svg',
  './assets/kareem-avatar.jpg',
  './assets/js/00-welcome-state.js',
  './assets/js/01-core-app.js',
  './assets/js/02-student-dashboard.js',
  './assets/js/03-calculators.js',
  './assets/js/04-ai-assistant.js',
  './assets/js/05-question-bank.js',
  './assets/js/06-secondary-calculator.js',
  './assets/js/07-account-admin.js',
  './assets/js/08-lab-deep-upgrade.js',
  './assets/js/09-lab-ion-interpretation.js',
  './assets/js/10-balanced-humor.js',
  './assets/js/11-cursor-aura.js',
  './assets/js/12-organic-3d.js',
  './assets/js/13-student-experience.js',
  './assets/js/14-home-particles.js',
  './assets/js/15-mobile-quick-settings.js',
  './assets/js/16-suggestions.js'
];
const CORE_URLS = new Set(CORE.map(path => new URL(path, self.location.href).href));

function isCacheableStaticAsset(request, response) {
  if (!['style', 'script', 'image', 'font', 'manifest'].includes(request.destination)) return false;
  if (response.headers.get('Cache-Control')?.match(/(?:private|no-store)/i)) return false;
  const length = Number(response.headers.get('Content-Length') || 0);
  return !length || length <= 8 * 1024 * 1024;
}

async function trimCache(cache) {
  const keys = await cache.keys();
  const dynamic = keys.filter(request => !CORE_URLS.has(request.url));
  const excess = keys.length - MAX_CACHE_ENTRIES;
  for (const request of dynamic.slice(0, Math.max(0, excess))) await cache.delete(request);
}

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
        if (response.ok && !response.bodyUsed && isCacheableStaticAsset(req, response)) {
          try {
            // Clone before handing the original response back to the browser.
            const cacheCopy = response.clone();

            event.waitUntil(
              caches.open(CACHE)
                .then(async cache => {
                  await cache.put(req, cacheCopy);
                  await trimCache(cache);
                })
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
