// Funcționare fără internet: paginile, scripturile și jocurile deschise o dată (sau descărcate dinainte) rămân în cache.
// Mereu întâi rețeaua (ca să vină ultima versiune), cache-ul doar când nu e conexiune. API-ul nu se pune în cache.
const CACHE = 'jocuri-v146';
// Imaginile și vocile (fișiere mari, care se schimbă rar) stau într-un cache separat, care NU se șterge la fiecare
// versiune nouă: se arată imediat din cache și se verifică în fundal (dacă s-au schimbat, data viitoare vine cea nouă).
const MEDIA = 'jocuri-media-v1';
const eMedia = (p) => p.startsWith('/audio/') || p.startsWith('/img/') || /\.(webp|png|jpe?g|gif|svg|mp3|woff2?)$/.test(p);
const ESENTIALE = ['/', '/index.html', '/tema.html', '/css/app.css', '/css/accesibil.css', '/js/app.js', '/js/api.js', '/js/ui.js', '/js/asistent.js', '/js/versiune.js', '/js/offline.js', '/js/outbox.js', '/games/shared/joc.css', '/games/shared/joc.js', '/games/shared/raport.js', '/games/shared/vizual.js', '/js/emoji-rezerva.js', '/js/fara-zoom.js', '/familie.html', '/js/familie.js', '/js/raport-anual-tipar.js', '/js/atelier-familie.js', '/js/kooli.js', '/js/tastatura-numere.js', '/js/kooli-replici.mjs', '/img/mascote/kooli-512.webp', '/img/mascote/koolif-512.webp', '/img/mascote/kooli-192.webp', '/img/mascote/koolif-192.webp', '/js/harta.js', '/js/stiai-familie.js', '/js/sclipi.js', '/js/muzeu.js', '/js/timp-offline.mjs', '/js/un-dispozitiv.mjs', '/js/muzeu/bucati/dinozauri-index.json', '/js/muzeu/bucati/dinozauri-1.json', '/img/muzeu/imagini.json', '/js/avatar.js', '/js/mascote.js', '/js/emotii.js', '/js/emotii-replici.mjs', '/img/mascote/emotii/emotii.json', '/familie.webmanifest', '/img/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ESENTIALE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE && x !== MEDIA).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  // clipurile manualului (video, cereri pe bucăți) merg direct la server, fără cache
  if (url.pathname.startsWith('/manual/clipuri/')) return;
  // paginile portalului au toate același index.html; tema și părinții au paginile lor
  const pagina = req.mode === 'navigate';
  // vocile (mp3): tot întâi rețeaua (Safari vrea răspunsuri pe bucăți la sunete), dar copia rămâne peste versiuni
  if (!pagina && url.pathname.endsWith('.mp3')) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic' && res.status === 200) {
            const copie = res.clone();
            caches.open(MEDIA).then((c) => c.put(url.pathname, copie));
          }
          return res;
        })
        .catch(async () => (await caches.match(url.pathname, { cacheName: MEDIA })) || new Response('', { status: 503 })),
    );
    return;
  }
  if (!pagina && eMedia(url.pathname)) {
    e.respondWith(
      caches.open(MEDIA).then(async (c) => {
        const vechi = await c.match(req, { ignoreSearch: true });
        const proaspat = fetch(req, { cache: 'no-cache' })
          .then((res) => {
            if (res.ok && res.type === 'basic' && res.status === 200) c.put(url.pathname, res.clone());
            return res;
          })
          .catch(() => null);
        if (vechi) {
          e.waitUntil(proaspat);
          return vechi;
        }
        return (await proaspat) || new Response('', { status: 503 });
      }),
    );
    return;
  }
  // paginile separate (termeni, verificarea adeverințelor…) își păstrează cheia lor, ca să nu înlocuiască portalul
  const separata = ['/termeni', '/confidentialitate', '/siguranta', '/despre', '/diploma', '/verifica', '/lectie-animata', '/mici', '/gradinita', '/after-school'].find((p) => url.pathname === p || url.pathname.startsWith(p + '/') || url.pathname === p + '.html');
  const cheie = pagina && !url.pathname.startsWith('/games/') ? (separata ? `${separata}.html` : url.pathname.startsWith('/tema') ? '/tema.html' : url.pathname.startsWith('/familie') ? '/familie.html' : url.pathname.startsWith('/parinte/') ? '/parinte.html' : '/index.html') : req;
  // „no-cache”: întrebăm mereu serverul dacă s-a schimbat ceva, ca după o actualizare să vină imediat versiunea nouă
  e.respondWith(
    fetch(req, pagina ? undefined : { cache: 'no-cache' })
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

// „Pregătește pentru fără internet”: descarcă dinainte jocurile, lecțiile și paginile portalului (fără voci: sunt prea multe).
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'pregateste') return;
  const raspunde = (m) => e.source?.postMessage({ type: 'pregatire', ...m });
  e.waitUntil(
    (async () => {
      try {
        const { fisiere } = await (await fetch('/api/offline/fisiere', { cache: 'no-store' })).json();
        const c = await caches.open(CACHE);
        const m = await caches.open(MEDIA);
        let gata = 0;
        for (let i = 0; i < fisiere.length; i += 8) {
          await Promise.all(fisiere.slice(i, i + 8).map(async (u) => {
            try {
              // imaginile deja descărcate nu se mai cer (se verifică singure, când sunt folosite)
              if (eMedia(u) && (await m.match(u))) return;
              const r = await fetch(u, { cache: 'no-cache' });
              if (r.ok) await (eMedia(u) ? m : c).put(u, r);
            } catch {
              /* un fișier lipsă nu oprește pregătirea */
            } finally {
              gata++;
            }
          }));
          raspunde({ gata, total: fisiere.length });
        }
        raspunde({ gata: fisiere.length, total: fisiere.length, terminat: true, versiune: CACHE });
      } catch {
        raspunde({ eroare: true });
      }
    })(),
  );
});

// Notificările pe telefon (aplicația pentru familii și paginile părinților fără cont): mesajul vine de la server, îl arătăm și, la atingere, deschidem aplicația.
self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { body: e.data ? e.data.text() : '' };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'sKOOLplay', {
      body: d.body || '',
      icon: '/img/icon-192.png',
      badge: '/img/icon-192.png',
      tag: d.tag || undefined,
      renotify: !!d.tag,
      data: { url: d.url || '/familie' },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || '/familie', location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
      // pagina părinților (grădinița, after-school-ul, școala): fereastra deschisă pe același link; altfel aplicația pentru familii
      const tinta = new URL(url).pathname;
      const w = ws.find((x) => new URL(x.url).pathname === tinta) || (tinta.startsWith('/familie') ? ws.find((x) => new URL(x.url).pathname.startsWith('/familie')) : null);
      if (w) return w.focus().then(() => w.navigate?.(url).catch(() => {}));
      return self.clients.openWindow(url);
    }),
  );
});
