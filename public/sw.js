// Funcționare fără internet: paginile, scripturile și jocurile deja deschise o dată rămân în cache.
// Mereu întâi rețeaua (ca să vină ultima versiune), cache-ul doar când nu e conexiune. API-ul nu se pune în cache.
const CACHE = 'jocuri-v1';
const ESENTIALE = ['/', '/index.html', '/tema.html', '/css/app.css', '/js/app.js', '/js/api.js', '/js/ui.js', '/games/shared/joc.css', '/games/shared/joc.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ESENTIALE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  // paginile portalului au toate același index.html; tema și părinții au paginile lor
  const pagina = req.mode === 'navigate';
  const cheie = pagina && !url.pathname.startsWith('/games/') ? (url.pathname.startsWith('/tema') ? '/tema.html' : url.pathname.startsWith('/parinte/') ? '/parinte.html' : '/index.html') : req;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copie = res.clone();
          caches.open(CACHE).then((c) => c.put(cheie, copie));
        }
        return res;
      })
      .catch(async () => (await caches.match(cheie, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true })) || new Response('Fără internet. Pagina nu a fost deschisă până acum pe acest dispozitiv.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })),
  );
});
