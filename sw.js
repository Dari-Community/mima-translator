// MiMa Translator service worker: the app opens without internet.
const CACHE = 'mima-v2';
const SHELL = ['/', '/fa/', '/ps/', '/style.css?v=1', '/app.js?v=1', '/fields.js?v=1', '/icons.js?v=1',
  '/assets/vazirmatn.woff2', '/assets/newsreader.woff2', '/assets/plexmono.woff2', '/assets/dari-community.png',
  '/icons/icon-192.png', '/icons/icon-512.png', '/favicon.ico', '/manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (e.request.mode === 'navigate') {
    // network first for pages, so updates show; cache when offline
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(u.pathname, c)); return r; })
      .catch(() => caches.match(u.pathname).then(r => r || caches.match('/'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return res;
  })));
});
