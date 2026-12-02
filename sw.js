// Tally offline cache. Bump V when you change any file so phones pick up the update.
const V = 'tally-v4';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V && /^(tally|drydays)-/.test(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Serve from cache instantly, refresh the cache in the background.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const key = r.mode === 'navigate' ? new URL('index.html', self.registration.scope).href : r;
  const net = fetch(r).then(async res => {
    if (res.ok) { const copy = res.clone(); const c = await caches.open(V); await c.put(key, copy); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.open(V).then(c => c.match(key)).then(hit => hit || net));
});
