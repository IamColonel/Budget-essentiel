/* Budget Essentiel — service worker
   Permet d'ouvrir l'application sans connexion.
   Stratégie « réseau d'abord » : en ligne, vous avez toujours la dernière version du site ;
   hors-ligne, la dernière version enregistrée est utilisée.
   Il ne touche jamais à vos données (elles restent dans le stockage local du navigateur). */
const CACHE = 'budget-essentiel-v1';
const FICHIERS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/source-sans-3-latin.woff2',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(cles => Promise.all(cles.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then(rep => {
        if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
        return rep;
      })
      .catch(() => caches.match(req).then(m => m || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
