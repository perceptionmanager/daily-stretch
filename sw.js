// Offline cache. Bump VERSION whenever you change any file, so phones pick up the update.
const VERSION = 'v3';
const CACHE = 'daily-stretch-' + VERSION;
const SHELL = [
  '/', '/index.html', '/manifest.webmanifest',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png',
  "/img/cat-cow.jpg",
  "/img/chair-neck-side-tilts.jpg",
  "/img/childs-pose.jpg",
  "/img/chin-retraction-hold.jpg",
  "/img/doorway-stretch.jpg",
  "/img/happy-baby.jpg",
  "/img/knees-to-chest.jpg",
  "/img/legs-up-the-wall.jpg",
  "/img/low-lunge.jpg",
  "/img/lying-butterfly.jpg",
  "/img/lying-quad-stretch.jpg",
  "/img/neck-rolls.jpg",
  "/img/reverse-shoulder-stretch.jpg",
  "/img/shoulder-cross.jpg",
  "/img/single-arm-doorway-stretch.jpg",
  "/img/standing-side-bend.jpg",
  "/img/upward-dog.jpg",
  "/img/upward-salute.jpg",
  "/img/wall-hang.jpg",
  "/img/wide-leg-forward-bend.jpg",
];
// Design system CSS from jsDelivr: cached too, but a hiccup there never blocks the install.
const REMOTE = [
  'https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.12.0/dist/tokens.css',
  'https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.12.0/dist/components.css',
  'https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.12.0/dist/shell.css',
  'https://cdn.jsdelivr.net/gh/perceptionmanager/design-system@v0.12.0/dist/shell.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() =>
    Promise.all(REMOTE.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Cache first, then network; anything new (like Google Fonts files) is cached as it loads.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit ||
    fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('/index.html') : undefined)
  ));
});
