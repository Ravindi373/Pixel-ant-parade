/* Service worker: caches the app shell so the game works offline.
   Bump VERSION whenever you change any file so players get the update. */
const VERSION = 'v6';
const CACHE = 'pixel-ant-parade-' + VERSION;
const SHELL = [
  './', './index.html', './css/style.css', './js/levels.js', './js/game.js', './js/map.js', './js/version.js', './js/pwa.js',
  './manifest.webmanifest', './assets/logo.svg', './assets/icon-192.png',
  './assets/icon-512.png', './assets/icon-maskable-512.png', './assets/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Pages: network first (fresh updates), fall back to cache when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { caches.open(CACHE).then(c => c.put('./index.html', r.clone())); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Everything else: cache first, then network.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
    }))
  );
});
