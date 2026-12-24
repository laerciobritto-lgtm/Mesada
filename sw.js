// Service worker: guarda o app para abrir sem internet.
// Ao publicar uma nova versão, aumente o número abaixo.
const VERSION = 'mesada-v12';
const SHELL = ['./', 'index.html', 'privacidade.html', 'excluir-conta.html', 'config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/icon.svg', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Dados do Firebase (Firestore e login) nunca passam pelo cache: o próprio Firebase guarda offline.
  if (/googleapis\.com$|firebaseapp\.com$|google\.com$/.test(url.hostname) && !url.hostname.startsWith('fonts.')) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('config.js');
  if (isPage && url.origin === location.origin) {
    // Rede primeiro, para pegar a versão nova; sem internet, usa o cache.
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // Ícones, fontes e a biblioteca do Firebase: cache primeiro.
  if (url.origin === location.origin || /gstatic\.com$|fonts\.googleapis\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
