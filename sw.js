/* Service worker: cache-first untuk akses offline. Naikkan VERSI saat file diubah. */
const VERSI = 'eq-v4-integrated';
const FILES = [
  './', 'index.html', 'css/style.css', 'js/data.js', 'js/app.js', 'js/games.js',
  'manifest.json', 'icon.svg',
  'platformer/index.html', 'platformer/style.css', 'platformer/ui.js',
  'platformer/content.js', 'platformer/content-plus.js', 'platformer/game.js', 'platformer/akun.js'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
