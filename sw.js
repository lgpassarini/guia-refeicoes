// Busca a versão nova na rede e usa a cópia salva quando não há internet.
const CACHE = 'refeicoes-v2';
const ARQUIVOS = ['./', 'index.html', 'style.css', 'app.js', 'fonte.woff2', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('refeicoes-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const rede = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    rede.catch(() => {});
    const espera = new Promise((_, falha) => setTimeout(falha, 3000));
    try { return await Promise.race([rede, espera]); }
    catch { return (await cache.match(e.request, { ignoreSearch: true })) || rede; }
  })());
});
