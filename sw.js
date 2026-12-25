// Ao publicar uma mudança, aumente VERSAO aqui e o ?v= do style.css e do app.js no index.html.
// Assim o aparelho nunca mistura arquivos de versões diferentes.
const VERSAO = 3;
const CACHE = `refeicoes-v${VERSAO}`;
const ARQUIVOS = ['./', `style.css?v=${VERSAO}`, `app.js?v=${VERSAO}`, 'fonte.woff2', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('refeicoes-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Página: sempre confere a rede; sem internet (ou após 3 s), usa a cópia salva.
  if (e.request.mode === 'navigate') {
    const rede = fetch(e.request.url, { cache: 'no-cache' });
    rede.catch(() => {});
    const espera = new Promise((_, falha) => setTimeout(falha, 3000));
    e.respondWith(Promise.race([rede, espera]).catch(async () => (await caches.match('./')) || rede));
    return;
  }
  // Demais arquivos: a cópia salva desta versão ou, se não houver, a rede.
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
