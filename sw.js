// App-shell service worker: hashed assets are cached forever, the page is network-first
// (so Lovable-synced updates arrive on the next open) with a cached fallback when offline.
const V = 'hub-mobile-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // never touch Supabase / API calls
  if (url.pathname.includes('/assets/')) {
    e.respondWith(caches.open(V).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) caches.open(V).then((c) => c.put('shell', res.clone()));
      return res;
    }).catch(() => caches.open(V).then((c) => c.match('shell'))));
  }
});
