'use strict';
// Serverul platformei „sKOOLplay”.
const path = require('node:path');
const express = require('express');
const cookieParser = require('cookie-parser');
const { one, run, log } = require('./db');
const { HttpError, loadUser, hashPassword, tempPassword } = require('./auth');

const PUBLIC = path.join(__dirname, '..', 'public');
let fisiereCache = null;
/** Tot ce trebuie pentru jocuri fără internet: paginile, scripturile, stilurile, imaginile și jocurile. */
function fisiereOffline() {
  if (fisiereCache) return fisiereCache;
  const fs = require('node:fs');
  const lista = [];
  const umbla = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) umbla(p);
      else {
        const url = '/' + path.relative(PUBLIC, p).split(path.sep).join('/');
        // fără voci (zeci de mii de mp3-uri, câțiva GB) și fără ce ține doar de aplicația familiei sau de teste
        // nici clipurile manualului (mari): se descarcă doar când omul apasă „▶️ Vezi clipul”
        // nici produsele grădiniței (/mici, /gradinita): școala nu primește nimic de la ele; nici desenele (📺, doar acasă)
        if (url === '/sw.js' || /\.(map|md|txt)$/.test(url) || /^\/(familie|parinte|tema|diploma|mici|gradinita|after-school|css\/mici|css\/gradinita|css\/centru|js\/mici\/|js\/gradinita\/|js\/after-school\/|js\/centru\/|js\/teatru\/|css\/teatru|audio\/|js\/noapte\/|manual\/clipuri\/|_)/.test(url) || url.startsWith('/img/icon-')) continue;
        lista.push(url);
      }
    }
  };
  umbla(PUBLIC);
  return (fisiereCache = lista.sort());
}

// paginile publice (fără cont), pentru sitemap.xml și robots.txt
const PAGINI_PUBLICE = ['/', '/despre', '/familie', '/incercati-gratuit', '/siguranta', '/termeni', '/confidentialitate'];
const PORNIT_LA = new Date().toISOString().slice(0, 10);
const SITE_CANONIC = 'https://www.jocuri.dscs.ro';

function ensureSuperadmin() {
  if (one('SELECT 1 AS x FROM users WHERE is_superadmin = 1')) return;
  const email = (process.env.ADMIN_EMAIL || 'admin@jocuri-educative.ro').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || tempPassword();
  run(
    'INSERT INTO users (email, name, password_hash, is_superadmin, must_change_password) VALUES (?, ?, ?, 1, ?)',
    email,
    'Administrator platformă',
    hashPassword(password),
    process.env.ADMIN_PASSWORD ? 0 : 1,
  );
  log(null, null, 'administrator platformă creat', { email });
  console.log('\n  Primul cont de administrator al platformei a fost creat:');
  console.log(`    email:  ${email}`);
  console.log(`    parolă: ${process.env.ADMIN_PASSWORD ? '(cea din ADMIN_PASSWORD)' : password}`);
  if (!process.env.ADMIN_PASSWORD) console.log('  La prima autentificare vei fi rugat să schimbi parola.');
  console.log('');
}

// Spațiul vocilor pe Cloudflare R2 (skoolplay-voci). VOCI_URL îl poate schimba (de ex. voci.skoolvers.ro) sau opri ('').
const VOCI_URL_IMPLICIT = 'https://pub-e61a2436cced4af48419bf63b0cdcb93.r2.dev';
function vociDoarPeR2() {
  const url = (process.env.VOCI_URL ?? VOCI_URL_IMPLICIT).replace(/\/+$/, '');
  let b = Buffer.alloc(0);
  try {
    b = require('node:fs').readFileSync(path.join(__dirname, 'date', 'voci-r2.bin'));
  } catch {}
  return { url, chei: new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length - (b.length % 4))) };
}
/** căutare binară într-o listă sortată */
function areCheie(v, k) {
  let lo = 0;
  let hi = v.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (v[m] === k) return true;
    if (v[m] < k) lo = m + 1;
    else hi = m - 1;
  }
  return false;
}

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
      'X-Frame-Options': 'SAMEORIGIN',
      // microfonul doar pentru aplicația noastră (citirea cu voce, repetarea la limbi străine); fără locație; camera doar în
      // portalul after-school-ului (📷 scanarea codului QR de predare, la plecare), nicăieri altundeva
      'Permissions-Policy': `camera=${/^\/after-school(\/|$)/.test(req.path) && !req.path.startsWith('/after-school/p/') ? '(self)' : '()'}, geolocation=(), microphone=(self), payment=()`,
    });
    // pe HTTPS (live, în spatele proxy-ului): browserul ține minte să vină doar pe HTTPS
    if ((req.get('x-forwarded-proto') || req.protocol).split(',')[0] === 'https') res.set('Strict-Transport-Security', 'max-age=31536000');
    next();
  });

  // Stripe trimite plățile aici; semnătura se verifică pe corpul exact, deci înainte de express.json
  app.post('/api/plata/webhook', express.raw({ type: '*/*', limit: '1mb' }), async (req, res) => {
    const Pl = require('./plata');
    const corp = req.body instanceof Buffer ? req.body.toString('utf8') : '';
    if (!Pl.semnaturaBuna(corp, req.headers['stripe-signature'])) return res.status(400).json({ error: 'Semnătură greșită.' });
    try {
      await Pl.eveniment(JSON.parse(corp));
      res.json({ ok: true });
    } catch (e) {
      console.error('[stripe webhook]', e.message);
      res.status(500).json({ error: 'Nu am putut procesa plata.' });
    }
  });
  // picturile din atelier sunt imagini: pot trece de limita obișnuită
  app.post('/api/desene', express.json({ limit: '4mb' }));
  app.post(/^\/api\/familie\/copii\/\d+\/desene$/, express.json({ limit: '4mb' }));
  // 📷 o fotografie în albumul grupei (micșorată de telefon, cel mult 600 KB, trimisă în base64)
  app.post(/^\/api\/(gradinita|after-school)\/\d+\/grupe\/\d+\/album$/, express.json({ limit: '1mb' }));
  // PRIMII și biroul școlii: documentele se încarcă așa cum sunt (PDF, Word, Excel), până la 15 MB
  // (și cererile de documente PRIMII: modelul trimis de școală și documentul gata, încărcat de administratori)
  const INCARCARI = /^\/(orgs\/\d+\/(primii|birou)\/documente|orgs\/\d+\/primii\/cereri|platform\/primii\/cereri\/\d+\/rezultat)$/;
  app.post(/^\/api\/(orgs\/\d+\/(primii|birou)\/documente|orgs\/\d+\/primii\/cereri|platform\/primii\/cereri\/\d+\/rezultat)$/, express.raw({ type: 'application/octet-stream', limit: '15mb' }));
  app.use(express.json({ limit: '200kb' }));
  app.use(cookieParser());
  app.use(loadUser);

  // Cererile care modifică date trebuie să fie JSON (protecție simplă împotriva CSRF).
  app.use('/api', (req, _res, next) => {
    const hasBody = Number(req.headers['content-length'] || 0) > 0 || req.headers['transfer-encoding'] !== undefined;
    // excepție: încărcarea documentelor PRIMII și ale biroului (fișierul ca atare), doar cu antetul X-Incarcare: un alt site nu-l poate trimite fără CORS
    const incarcare = req.method === 'POST' && INCARCARI.test(req.path) && req.headers['x-incarcare'] === '1' && req.is('application/octet-stream');
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && hasBody && !req.is('application/json') && !incarcare) {
      throw new HttpError(415, 'Cererea trebuie trimisă ca JSON.');
    }
    _res.set('Cache-Control', 'no-store');
    next();
  });

  app.get('/api/health', (_req, res) => res.json({ ok: true, pornit_de_min: Math.round(process.uptime() / 60) })); // de cât timp merge serverul (după o cădere, Render îl repornește)
  // perioada de testare (CUFAR_TREPTAT nepornit): ce se deschide treptat (de ex. episoadele benzilor) e deschis tot
  app.get('/api/testare', (_req, res) => res.json({ testare: require('./cufar').PENTRU_TESTARE }));
  app.use('/api', require('./auth').blocheazaPersonal); // secretariatul, contabilitatea, personalul de proiect: fără jocuri, lecții, întrebări
  // fișierele portalului și ale jocurilor, ca tabla să le poată descărca dinainte (mod fără internet)
  app.get('/api/offline/fisiere', (_req, res) => res.json({ fisiere: fisiereOffline() }));
  // butonul 🚩 de pe întrebări: oricine poate raporta o întrebare greșită (și fără cont)
  app.post('/api/intrebari/raport', (req, res) => res.json(require('./raport-intrebari').adauga(req.body, { userId: req.user?.id ?? null, ip: req.ip })));
  app.use('/api/auth', require('./routes/auth').router);
  const licente = require('./licente');
  app.use('/api/platform', licente.admin); // pachete, coduri de activare, acordare și prelungire de licențe
  app.use('/api', licente.scoala); // directorul: licența școlii și activarea cu cod
  const dosar = require('./dosar-achizitie');
  app.use('/api', dosar.router); // 📦 dosarul de achiziție al unității (directorul, contabilitatea), completat din cont
  const sezon = require('./sezon');
  app.use('/api', sezon.pub); // ce temă de sezon arată paginile (fără cont)
  app.use('/api/platform', sezon.admin);
  const utilizare = require('./utilizare');
  app.use('/api', utilizare.prof); // timpul activ al profesorilor (doar cât se atinge ecranul)
  app.use('/api/platform', utilizare.admin);
  app.use('/api/platform', require('./routes/primii-cereri').admin); // 🎯 Cereri PRIMII: modelele trimise de școli, documentele gata
  const exemplu = require('./date-exemplu');
  app.use('/api/platform', exemplu.admin); // 📚 datele de exemplu ale contabilității într-o școală (le pune și le șterge administratorul)
  app.use('/api', exemplu.scoala); // are școala date de exemplu? (banda de pe paginile contabilității)
  app.use('/api/platform', require('./routes/platform'));
  app.use('/api/orgs', require('./routes/orgs'));
  // 📊 statisticile de utilizare (server/statistici.js): secțiunile deschise și raportul pentru panoul platformei
  const Stat = require('./statistici');
  app.use('/api/familie', Stat.urmareste('familie'));
  app.use('/api/gradinita', Stat.urmareste('gradinita'));
  app.use('/api/after-school', Stat.urmareste('after_school'));
  const statR = require('./routes/statistici');
  app.use('/api', statR.pub);
  app.use('/api/platform', statR.admin);
  app.use('/api/familie', require('./routes/familie').router); // aplicația pentru familii (cont de părinte)
  app.use('/api/familie', require('./routes/tinutul')); // 🏝️ Ținutul Meșterilor (comutatorul `tinutul`, oprit implicit)
  app.use('/api/gradinita', require('./routes/gradinita')); // 🧸 portalul grădiniței (produs separat de școală)
  app.use('/api/after-school', require('./routes/gradinita').faRuter('after_school')); // 🎒 after-school (același nucleu, alt produs)
  app.use('/api/demo', require('./routes/demo')); // școala demo pentru prezentări (doar administratorul platformei)
  const teme = require('./routes/homework');
  app.use('/api', teme.pub); // fără cont: tema (cu cod) și pagina părinților (cu link secret)
  const zi = require('./routes/zi');
  app.use('/api', zi.pub);
  const diplome = require('./routes/diplome');
  app.use('/api', diplome.pub); // fără cont: provocarea zilnică (codul clasei sau linkul personal)
  const harta = require('./routes/harta');
  app.use('/api', harta.pub);
  const expeditie = require('./routes/expeditie'); // 🗺️ expediția clasei: pentru părinți, un rând (link secret)
  app.use('/api', expeditie.pub);
  app.use('/api', require('./routes/raport-cp').pub); // fără cont: raportul anual trimis părintelui (link secret)
  const adeverinta = require('./adeverinta');
  app.use('/api', adeverinta.pub); // fără cont: verificarea unei adeverințe după cod
  app.use('/api', require('./routes/secretariat').pub); // fără cont: verificarea unei adeverințe de elev după cod (fără date despre elev)
  app.use('/api', require('./routes/legatura').pub); // fără cont (linkul pentru părinți): anunțuri, mesaje și cereri către școală
  app.use('/api', adeverinta.prof);
  const scoli = require('./scoli');
  app.use('/api', scoli.pub); // fără cont: lista școlilor, „Încercați gratuit”, linkul de invitație al colegului
  app.use('/api', scoli.prof);
  app.use('/api/platform', scoli.admin); // școlile înscrise gratuit, cu datele de contact
  const asistent = require('./asistent');
  // 🏷️ versiunea de pe server (din sw.js), ca eticheta din colț să anunțe o actualizare
  const VERSIUNE = Number((require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'public', 'sw.js'), 'utf8').match(/jocuri-v(\d+)/) || [])[1]) || null;
  app.get('/api/versiune', (_req, res) => res.set('Cache-Control', 'no-store').json({ versiune: VERSIUNE }));
  app.use('/api', asistent.pub); // 💬 Kooli, asistentul pentru adulți (fără cont pe pagina de autentificare)
  app.use('/api/platform', asistent.admin); // întrebările din chat, pentru echipă
  const invitatii = require('./invitatii');
  app.use('/api', invitatii.pub); // fără cont: colegul invitat își face contul
  app.use('/api', invitatii.prof);
  app.use('/api', require('./routes/classes'));
  app.use('/api', require('./sprijin').router); // 🧩 profilul de sprijin al elevului (învățătorul clasei, directorul) și fișa de sprijin
  app.use('/api', require('./routes/clasa-extra')); // steluțele clasei și planul zilei
  app.use('/api', require('./routes/evaluare')); // testele de unitate și calificativele
  app.use('/api', require('./routes/remediere')); // învățarea remedială (ÎR): evaluare inițială, grupe, ora remedială, catalog, fișe de progres
  app.use('/api', require('./routes/evaluare-nationala')); // pregătirea Evaluării Naționale II și IV: teste de antrenament, punctaje pe itemi, raport
  app.use('/api', require('./routes/evaluare-finala')); // evaluarea finală I–IV: dosarul testului, punctaje pe itemi, calificative, analiza
  app.use('/api', require('./routes/raport-cp')); // raportul anual de evaluare de la CP și clasa I (Anexele 1 și 2, OME 6.583/2024)
  app.use('/api', require('./routes/literatie').router); // literație: proba de citire fluentă
  app.use('/api', require('./routes/primii').router); // PRIMII: echipa de proiect
  app.use('/api', require('./routes/primii-cereri').router); // PRIMII: cererile de documente (🤖 Documente generate)
  // 🧸 grădinița privată n-are contabilitate bugetară (ALOP, CFP, CAB, OPME, Forexebug, EduSAL, plata cu ora, rapoartele):
  // meniul nu le arată, iar serverul le refuză (biroul ei are doar pontajul)
  const BUGETAR = /^\/orgs\/(\d+)\/(alop|alop-setari|cfp|cfp\.csv|cab|cab\.csv|opme|opme-lot|forexebug|forexebug-csv|salarii|salarii-csv|pco|pco\.csv|rapoarte)(\/|$)/;
  app.use('/api', (req, _res, next) => {
    const m = req.path.match(BUGETAR);
    if (m && one("SELECT 1 AS x FROM organizations WHERE id = ? AND type = 'gradinita' AND privat = 1", Number(m[1]))) {
      throw new HttpError(403, 'Contabilitatea bugetară (ALOP, CAB, OPME, Forexebug, EduSAL, plata cu ora) este pentru grădinițele de stat; la o grădiniță privată biroul are doar pontajul.');
    }
    next();
  });
  app.use('/api', require('./routes/alop').router); // 🧾 ALOP + CFP: angajare, lichidare, ordonanțare, plată, cu viza CFP
  app.use('/api', require('./routes/cab').router); // 📑 Bugetul pe articole și datele din CAB (codul angajamentului, recepții)
  app.use('/api', require('./routes/opme').router); // 💸 Plățile (OPME): loturi din ordonanțările aprobate, verificate înainte de Forexebug
  app.use('/api', require('./routes/forexebug').router); // 📅 Forexebug: calendarul raportărilor și reconcilierea plăților cu execuția raportată
  app.use('/api', require('./routes/edusal').router); // 💶 Salarii (EduSAL): variabilele lunii și verificarea statului primit
  app.use('/api', require('./routes/pco').router); // 🕐 plata cu ora (PCO), cu aprobarea directorului și statul pentru salarizare
  const secretariat = require('./routes/secretariat');
  app.use('/api', secretariat.router); // 📒 registrul de intrări-ieșiri și adeverințele elevilor (director, secretariat)
  app.use('/api', require('./routes/raport-invatare').router); // 📊 raportul învățării pentru director (consiliu și inspectorat)
  app.use('/api', require('./routes/legatura').router); // 💬 legătura cu părinții: anunțuri, mesaje, cereri (învățător, director, secretariat)
  app.use('/api', require('./routes/planificare').router); // 📅 planificarea calendaristică (învățători)
  app.use('/api', require('./routes/calendar-director').router); // 🗓️ calendarul directorului (director, secretariat)
  app.use('/api', require('./routes/raport-zilnic').router); // 📝 raportul zilei pentru părinți (învățători)
  app.use('/api', require('./routes/documente-birou').router); // 🗄️ documentele biroului (state de plată, contracte, decizii…)
  app.use('/api', require('./routes/pontaj').router); // ⏱️ pontajul (profesori, personal de proiect, secretariat, contabilitate)
  app.use('/api', require('./routes/rapoarte').router); // 📊 rapoarte pentru contabilitate: pe luni și pe proiect (CSV, de tipărit)
  app.use('/api', require('./routes/album'));
  app.use('/api', require('./routes/desene').prof);
  app.use('/api', require('./routes/questions'));
  app.use('/api', zi.prof);
  app.use('/api', diplome.prof);
  app.use('/api', harta.prof);
  app.use('/api', expeditie.prof); // 🗺️ expediția clasei (învățători)
  app.use('/api', require('./routes/saptamana').prof);
  app.use('/api', teme.prof);

  app.use('/api', (_req, _res) => {
    throw new HttpError(404, 'Adresă necunoscută.');
  });

  // 🔎 pentru motoarele de căutare: ce pagini sunt publice (aplicația din spatele contului nu se indexează)
  // adresa pe care a venit cererea (pe live: https://www.jocuri.dscs.ro), ca linkurile să fie pe domeniul canonic
  // pe live, oricare ar fi adresa pe care a venit robotul (jocuri.dscs.ro fără www, adresa de la Render),
  // linkurile din robots.txt și sitemap.xml sunt pe adresa canonică, cea din <link rel="canonical"> al paginilor
  const siteUrl = (req) => {
    const gazda = String(req.get('host') || '').toLowerCase().replace(/:\d+$/, '');
    if (gazda === 'jocuri.dscs.ro' || gazda.endsWith('.jocuri.dscs.ro') || gazda.endsWith('.onrender.com')) return SITE_CANONIC;
    return `${(req.get('x-forwarded-proto') || req.protocol).split(',')[0]}://${req.get('host')}`;
  };
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(
      ['User-agent: *', 'Allow: /$', ...PAGINI_PUBLICE.filter((p) => p !== '/').map((p) => `Allow: ${p}$`),
        'Disallow: /api/', 'Disallow: /scoala/', 'Disallow: /platforma/', 'Disallow: /profil', 'Disallow: /clasa/', 'Disallow: /parinte/', 'Disallow: /tema/', 'Disallow: /zi/', 'Disallow: /verifica/', 'Disallow: /gradinita/p/', 'Disallow: /after-school/p/',
        // linkurile personale (invitații, confirmări) și paginile din spatele contului
        'Disallow: /alatura-te/', 'Disallow: /invitatie/', 'Disallow: /confirma-email', 'Disallow: /schimba-parola', 'Disallow: /diploma', 'Disallow: /manual',
        '', `Sitemap: ${siteUrl(req)}/sitemap.xml`, ''].join('\n'),
    );
  });
  app.get('/sitemap.xml', (req, res) => {
    const baza = siteUrl(req);
    res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGINI_PUBLICE.map((p) => `  <url><loc>${baza}${p}</loc><lastmod>${PORNIT_LA}</lastmod><priority>${p === '/' || p === '/despre' ? '1.0' : '0.6'}</priority></url>`).join('\n')}\n</urlset>\n`,
    );
  });
  // pagina „Manualul aplicației” (/manual) e a aplicației; dosarul public/manual/ ține doar clipurile ei
  // (fără regula aceasta, express.static ar trimite /manual spre /manual/)
  app.get('/manual', (_req, res) => res.sendFile(path.join(PUBLIC, 'index.html')));
  app.use(express.static(PUBLIC, { extensions: ['html'], maxAge: '1h' }));
  // 🔊 vocile lui Kooli care nu sunt pe server (bancurile, muzeul, întrebările claselor I–IV) stau pe Cloudflare R2:
  // doar cele din server/date/voci-r2.bin se trimit acolo; restul rămâne 404, ca înainte
  const vociR2 = vociDoarPeR2();
  if (vociR2.url && vociR2.chei.length)
    app.get(/^\/audio\/kooli\/texte\/M\/[0-9a-f]{2}\/[0-9a-f]{20}\.mp3$/, (req, res, next) => {
      const k = parseInt(req.path.slice(-24, -16), 16);
      if (!areCheie(vociR2.chei, k)) return next();
      res.set('Cache-Control', 'public, max-age=86400').redirect(302, vociR2.url + req.path);
    });
  app.use(dosar.pub); // 📦 dosarul de achiziție, varianta publică (pagina „Despre”), fără date de unitate
  app.use(require('./routes/email-familie')); // ✉️ linkurile din emailurile familiilor: confirmă adresa / nu mai primesc
  // paginile fără cont: tema elevului și pagina părinților
  app.get(/^\/verifica\/[A-Za-z0-9-]{4,20}\/?$/, (_req, res) => res.sendFile(path.join(PUBLIC, 'verifica.html')));
  app.get(/^\/tema(\/[A-Za-z0-9-]{0,12})?\/?$/, (_req, res) => res.sendFile(path.join(PUBLIC, 'tema.html')));
  app.get(/^\/zi(\/p)?(\/[A-Za-z0-9_-]{0,40})?\/?$/, (_req, res) => res.sendFile(path.join(PUBLIC, 'tema.html')));
  app.get(/^\/parinte\/[A-Za-z0-9_-]{10,60}\/?$/, (_req, res) => res.sendFile(path.join(PUBLIC, 'parinte.html')));
  // 🧸 produsele grădiniței au paginile lor (nu portalul școlii)
  app.get(/^\/mici(\/.*)?$/, (_req, res) => res.sendFile(path.join(PUBLIC, 'mici.html')));
  // 🔎 pagina părintelui (/p/<cod>) nu se indexează (testarea v139, J08)
  const faraIndex = (req, res) => { if (/^\/(gradinita|after-school)\/p\//.test(req.path)) res.set('X-Robots-Tag', 'noindex, nofollow'); };
  app.get(/^\/gradinita(\/[A-Za-z0-9_/-]*)?$/, (req, res) => { faraIndex(req, res); res.sendFile(path.join(PUBLIC, 'gradinita.html')); });
  app.get(/^\/after-school(\/[A-Za-z0-9_/-]*)?$/, (req, res) => { faraIndex(req, res); res.sendFile(path.join(PUBLIC, 'after-school.html')); });
  // Aplicația web (portalul) se ocupă singură de adrese ca /scoli/3
  // un fișier care nu există (are extensie: .txt, .xml, .php…) primește 404 adevărat, nu pagina aplicației
  app.get(/\.[a-z0-9]{2,5}$/i, (_req, res) => res.status(404).type('text/plain').send('Pagina nu există.'));
  app.get(/^\/(?!games\/|css\/|js\/|img\/|audio\/).*/, (_req, res) => res.sendFile(path.join(PUBLIC, 'index.html')));

  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    if (status >= 500 && !(err instanceof HttpError)) console.error(err);
    // erorile noastre (HttpError) au mesaje scrise pentru oameni; restul rămân ascunse
    const message =
      status >= 500 && !(err instanceof HttpError) && !err.expose
        ? 'A apărut o eroare pe server. Încercați din nou.'
        : err.type === 'entity.parse.failed'
          ? 'Datele trimise nu sunt valide.'
          : err.type === 'entity.too.large' || status === 413
            ? 'Fișierul sau textul trimis e prea mare.'
            : err.message;
    res.status(status).json({ error: message });
  });

  // jocurile în grup, în direct (/ws/grup): se leagă de orice server pornit cu app.listen
  const listen = app.listen.bind(app);
  app.listen = (...args) => {
    const server = listen(...args);
    require('./grup').ataseaza(server);
    return server;
  };
  return app;
}

if (require.main === module) {
  ensureSuperadmin();
  // SEED_DEMO=1: creează automat școala demo (util pentru serverele de test)
  if (process.env.SEED_DEMO === '1') require('./seed-demo').seedDemo();
  // SEED_DEMO=0 (serverul adevărat): școala demo nu are ce căuta acolo, o scoatem dacă a rămas
  if (process.env.SEED_DEMO === '0') require('./seed-demo').stergeDemo();
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => console.log(`Platforma rulează la http://localhost:${port}`));
  // 🩺 memoria serverului în jurnal (Render → Logs), la 15 minute: după o cădere („Exited with status 134”, de obicei memoria
  // plină) se vede cum a crescut înainte. Doar cifre, fără date ale oamenilor.
  const mb = (x) => Math.round(x / 1048576);
  const memorie = (cand) => { const m = process.memoryUsage(); console.log(`[memorie] ${cand}: rss=${mb(m.rss)}MB heap=${mb(m.heapUsed)}/${mb(m.heapTotal)}MB extern=${mb(m.external)}MB`); };
  memorie('la pornire');
  setInterval(() => memorie(`după ${Math.round(process.uptime() / 60)} min`), 15 * 60e3).unref();
  // 📚 catalogul conținutului pentru Kooli: îl numărăm din timp, ca prima întrebare să nu aștepte
  setTimeout(() => require('./catalog-asistent').construieste().catch((e) => console.error('Catalogul lui Kooli:', e.message)), 15_000).unref();
  // rezumatul de seară pentru părinți (aplicația pentru familii): verificăm la fiecare 10 minute
  // mementouri pe email cu 30 și 7 zile înainte să expire licența unei școli (verificăm de câteva ori pe zi)
  const memLic = () => require('./licente').mementouri().catch((e) => console.error('Mementouri licențe:', e.message));
  // 🏫 școlile înscrise gratuit: „mai aveți 3 / 2 / 1 zile” (email către învățătorii școlii)
  setInterval(() => require('./scoli').mementouri().catch((e) => console.error('Mementouri școli:', e.message)), 30 * 60e3).unref();
  setTimeout(memLic, 60e3).unref();
  setInterval(memLic, 6 * 3600e3).unref();
  require('./copii-siguranta').porneste(); // o copie de siguranță a bazei de date în fiecare zi
  require('./gradinita-album').porneste(); // 📷 fotografiile albumelor mai vechi de un an se șterg singure
  require('./gradinita-pastrare').porneste(); // 📦 copiii plecați: anunțul cu 45 de zile înainte, apoi ștergerea arhivei
  require('./gradinita-sanatate').porneste(); // 💊 medicamentele după 6 luni, 🩹 incidentele copiilor plecați la termen
  const N = require('./notificari');
  setInterval(() => N.rezumatSeara().catch((e) => console.error('Rezumat seara:', e.message)), 10 * 60e3).unref();
  // ✉️ familiile fără aplicație (pagina copilului): rezumatul zilei pe email, seara, cel mult unul pe zi
  setInterval(() => require('./notificari-familii').rezumatEmail().catch((e) => console.error('Rezumat email familii:', e.message)), 10 * 60e3).unref();
  // duminică seara: raportul săptămânii pentru părinți (în aplicație, pe email și pe telefon)
  setInterval(() => N.raportSaptamanal().catch((e) => console.error('Raport săptămânal:', e.message)), 10 * 60e3).unref();
  // ⭐ Premium (gratuit sau plătit): mesajele „mai aveți 3 / 2 / 1 zile” (câte o dată fiecare)
  setInterval(() => { try { N.mementouriPremium(); } catch (e) { console.error('Mementouri Premium:', e.message); } }, 30 * 60e3).unref();
  require('./cp-exercitii').incarca(); // întrebările de la pregătitoare (Mina, traseul, concursul)
  require('./lectii-animate').incarca(); // titlurile lecțiilor animate, pentru mesaje și raport
  setInterval(() => { try { require('./statistici').curata(); } catch (e) { console.error('Statistici:', e.message); } }, 12 * 3600e3).unref(); // 📊 mai vechi de 120 de zile
  setInterval(() => require('./comunitate').incheie(), 30 * 60e3).unref(); // provocările dintre prieteni: încheie săptămâna trecută
  setInterval(() => { try { require('./inscrieri').curata(); } catch (e) { console.error('Înscrieri:', e.message); } }, 12 * 3600e3).unref(); // 📝 cererile închise de peste 6 luni
  setInterval(() => { try { require('./reinscrieri').curata(); } catch (e) { console.error('Reînscrieri:', e.message); } }, 12 * 3600e3).unref(); // 🔁 răspunsurile, la 6 luni după termen
  setInterval(() => require('./push').mementouri().catch((e) => console.error('Memento:', e.message)), 10 * 60e3).unref();
}

module.exports = { createApp, ensureSuperadmin };
