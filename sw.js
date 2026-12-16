// MiMa Translator service worker: the app opens without internet.
const CACHE = 'mima-v10';
const SHELL = ['/', '/fa/', '/ps/', '/style.css?v=8', '/app.js?v=8', '/fields.js?v=8', '/icons.js?v=8',
  '/assets/titr.woff2', '/assets/pop-400.woff2', '/assets/pop-500.woff2', '/assets/pop-600.woff2', '/assets/pop-700.woff2', '/assets/laal-community.png',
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
