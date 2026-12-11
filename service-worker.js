/* =============================================
   Fashion by Hanin – Service Worker (Client Preview Mode)
   ============================================= */

const CACHE_NAME = 'fashion-hanin-preview-v18';

// ===== INSTALL =====
self.addEventListener('install', event => {
  self.skipWaiting();
});

// ===== ACTIVATE =====
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

// ===== FETCH (Network First, Bypass Stale HTTP Cache for Same-Origin) =====
self.addEventListener('fetch', event => {
  const req = event.request;
  const isSameOrigin = req.method === 'GET' && new URL(req.url).origin === self.location.origin;
  const fetchPromise = isSameOrigin
    ? fetch(req, { cache: 'no-cache' })
    : fetch(req);
  event.respondWith(
    fetchPromise.catch(() => caches.match(req))
  );
});
