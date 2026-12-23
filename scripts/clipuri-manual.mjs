// ▶️ Clipurile manualului: înregistrează pașii unui articol pe școala demo, cu Playwright.
// Pornește un server de test (școala demo, bază de date temporară), intră cu rolul articolului și, pas cu pas,
// luminează butonul (mecanismul „👉 Arată-mi”, public/js/arata-mi.js), mută un cursor vizibil până la el și îl apasă,
// cu textul pasului scris jos pe ecran. Clipul (webm, 1280×720) ajunge în public/manual/clipuri/<id>.webm,
// iar public/manual/clipuri/index.json ține amprenta pașilor din care s-a făcut (ca să știm când e de refăcut).
//
//   node scripts/clipuri-manual.mjs <id-articol> ...   → face (sau reface) clipurile acestor articole
//   node scripts/clipuri-manual.mjs toate              → toate clipurile din lista CLIPURI de mai jos
//   node scripts/clipuri-manual.mjs verifica           → ce clipuri sunt vechi (pașii s-au schimbat) sau lipsesc
//   node scripts/clipuri-manual.mjs schimbate          → le reface doar pe cele vechi sau lipsă
//   opțiuni: --pastreaza (nu șterge înregistrarea brută), --port <n>, --paralel <n> (câte deodată; implicit 2),
//            --poze <dosar> (câte o poză la fiecare pas, ca să vedeți repede unde cade lumina)
//
// Vocea lui Kooli (mai târziu, după credite): `node scripts/voci-texte.mjs colecteaza clipuri <iesire.json>` dă textele
// pașilor; după ce mp3-urile sunt puse în public/, câmpul „voce” din index.json devine „M” și playerul le redă.
import { spawn, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, rm, stat, readdir, copyFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { textAmprenta } from '../public/js/manual/clipuri.mjs';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const DOSAR = path.join(RADACINA, 'public/manual/clipuri');
const INDEX = path.join(DOSAR, 'index.json');
const LUCRU = process.env.CLIPURI_LUCRU || path.join(os.tmpdir(), 'clipuri-manual');
const LIMITA_OCTETI = 1_500_000; // un clip mai mare se micșorează (calitate mai mică)

// Articolele care au clip și contul cu care se fac (rolul articolului). „nuApasa”: pașii (de la 1) la care
// cursorul doar arată butonul, fără să-l apese (de ex. un „Salvează” care ar trimite un formular gol).
// „tinte”: pentru pasul n, ce buton se luminează în locul celui numit în text ({ nume: [...] } sau { selector }),
// cu „scrie”, ce se scrie în câmpul acela (de ex. numele unui elev nou; \t trece la câmpul următor), iar cu „alege”,
// ce variantă se alege într-o listă. „start”: de unde pornește clipul („clasa”, „scoala”; altfel, pagina articolului).
// „pregatire”: butoanele apăsate înainte de clip (nu se văd în el), ca pagina să aibă ce arăta.
const CLIPURI = {
  // profesor (învățătoarea clasei a II-a A)
  'clasa-deschid-pagina': { rol: 'profesor' },
  'clasa-lectii-animate': { rol: 'profesor', tinte: { 2: { selector: 'a.lectie-card:nth-child(2)' } } },
  'clasa-pornesc-joc': { rol: 'profesor', tinte: { 2: { nume: ['🏟️ Quiz Arena'] } } },
  'clasa-ce-facem-azi': { rol: 'profesor', start: 'clasa', tinte: { 4: { selector: '.modal input[type=text], main input[type=text]', scrie: 'Citim o ghicitoare' } } },
  'clasa-plan-pe-tabla': { rol: 'profesor', pregatire: ['Începem ziua', 'Înviorare', 'Recapitulare rapidă'] },
  'clasa-adaug-elev': { rol: 'profesor', tinte: { 3: { selector: '.modal input[type=text]', scrie: 'Popescu\tMaria' }, 4: { selector: '.modal select', alege: 'Fată' } } },
  'clasa-raport': { rol: 'profesor', start: 'clasa' },
  'clasa-stele': { rol: 'profesor', start: 'clasa' },
  'clasa-roata': { rol: 'profesor', start: 'clasa' },
  'elevi-tema-noua': {
    rol: 'profesor',
    start: 'clasa',
    tinte: { 3: { nume: ['Înmulțirea cu 2, 3, 4, 5'] }, 4: { selector: '.modal input[name=title]' }, 5: { selector: '.modal select[name=count]', alege: '10' } },
  },
  'elevi-tema-rezultate': { rol: 'profesor', start: 'clasa', tinte: { 2: { selector: 'main table tbody tr' }, 4: { selector: '.modal tbody tr' } }, nuApasa: [6] },
  'clasa-povesti': { rol: 'profesor', start: 'clasa', tinte: { 2: { nume: ['Ușor'] }, 3: { selector: 'button.carte-chenar' } } },
  'clasa-cronometru': { rol: 'profesor', start: 'clasa' },
  'elevi-bilet-porneste': { rol: 'profesor', start: 'clasa', tinte: { 3: { nume: ['Înmulțirea cu 2, 3, 4, 5'] }, 4: { selector: '.modal select[name=count]' } } },
  'elevi-fisa-noua': { rol: 'profesor', start: 'clasa', tinte: { 3: { nume: ['Înmulțirea cu 2, 3, 4, 5'] }, 4: { selector: '.modal select[name=tip]', alege: 'amestecate' }, 5: { selector: '.modal select[name=variante]' } }, nuApasa: [8] },
  'elevi-raport-parinti': { rol: 'profesor', start: 'clasa', tinte: { 3: { selector: 'main textarea', scrie: 'Dragi părinți, săptămâna aceasta am lucrat la înmulțire. Mulțumim!' } } },
  'elevi-link-parinti': { rol: 'profesor', start: 'clasa', tinte: { 1: { selector: '.student-card' } } },
  'elevi-pagina-elevului': { rol: 'profesor', start: 'clasa', tinte: { 1: { selector: '.student-card' } } },
  'elevi-test-unitate': { rol: 'profesor', start: 'clasa' },
  'elevi-provocarea-zilei': { rol: 'profesor', start: 'clasa', nuApasa: [4] },
  'scoala-invita-coleg': { rol: 'profesor', start: 'clasa', tinte: { 2: { selector: 'input[name=email]', scrie: 'coleg@exemplu.ro' } } },
  // jocul la tablă: pagina jocului, înainte de pornire („▶ Pornește jocul” doar se arată: clipul rămâne mic)
  'clasa-ce-exersam': {
    rol: 'profesor',
    start: '/clasa/{clasa}/joaca/quiz-arena',
    tinte: { 1: { nume: ['🔵 Normal'] }, 2: { nume: ['📖 Lecția predată azi'] }, 3: { selector: 'label.lectie-opt' }, 4: { nume: ['🔀 Amestec din materii'] }, 5: { selector: 'main select' } },
    nuApasa: [5],
  },
  'clasa-echipe': { rol: 'profesor', start: '/clasa/{clasa}/joaca/quiz-arena', tinte: { 1: { faraTinta: true }, 4: { selector: '.team-col.left .chip' }, 5: { selector: '.team-col.right input', scrie: 'Echipa Stelelor' } }, nuApasa: [6] },
  'clasa-unu-la-unu': { rol: 'profesor', start: '/clasa/{clasa}/joaca/quiz-arena', tinte: { 1: { faraTinta: true }, 3: { selector: '.team-col.left select' } }, nuApasa: [3, 5] },
  'clasa-joc-toata-clasa': { rol: 'profesor', start: '/clasa/{clasa}/joaca/statuile', tinte: { 1: { faraTinta: true }, 2: { selector: '.team-col .chip:nth-child(3)' }, 3: { selector: '.chip.off' } }, nuApasa: [4] },
  'clasa-adaug-lista-elevi': { rol: 'profesor', start: 'clasa', tinte: { 3: { selector: '.modal textarea', scrie: 'Popescu Ana, F\nIonescu Mihai, M\nStan Ioana, F' }, 4: { faraTinta: true }, 5: { faraTinta: true } } },
  'clasa-grupe': { rol: 'profesor', tinte: { 3: { faraTinta: true } } },
  'clasa-stele-tinta': { rol: 'profesor', tinte: { 3: { selector: '.modal input[type=number]', scrie: '60' }, 4: { selector: '.modal input:not([type=number])', scrie: '10 minute de joacă în plus' } } },
  'clasa-mascota': { rol: 'profesor', tinte: { 3: { selector: '.modal input', scrie: 'Pufi' } } },
  'clasa-kooli-fulger': { rol: 'profesor' },
  'clasa-export-elevi': { rol: 'profesor', tinte: { 3: { selector: 'main select' } }, nuApasa: [2, 3, 4] },
  'elevi-recapitulare-am-predat': { rol: 'profesor', tinte: { 1: { selector: '.sidebar a[href$="/recapitulare"]' }, 3: { selector: '.modal label:not(:has(b)) input[type=checkbox]' } } },
  'elevi-diploma-noua': { rol: 'profesor', tinte: { 3: { nume: ['Cel mai bun cititor'] }, 5: { nume: ['Toată clasa'] } }, nuApasa: [4, 6] },
  'elevi-sedinta-fise': { rol: 'profesor', tinte: { 2: { faraTinta: true }, 3: { selector: 'main select' }, 4: { selector: 'main textarea', scrie: 'Dragi părinți, copiii au lucrat foarte frumos în această lună.' } }, nuApasa: [3, 6] },
  'elevi-harta-clasei': { rol: 'profesor', tinte: { 3: { faraTinta: true } } },
  'elevi-provocarea-lectii': { rol: 'profesor', tinte: { 3: { selector: '.modal label:not(:has(b)) input[type=checkbox]' } }, nuApasa: [4] },
  'elevi-modifica-scoate': { rol: 'profesor', start: '/elev/{elev}', tinte: { 1: { faraTinta: true }, 4: { nume: ['Scoate din clasă'] } }, nuApasa: [4] },
  'scoala-jocuri-pornesc': { rol: 'profesor', tinte: { 2: { selector: 'input.joc-cauta', scrie: 'Quiz' }, 3: { selector: '.joc-tile .joc-nume' }, 4: { selector: '.joaca-cu .btn' } }, nuApasa: [4] },
  'scoala-jocuri-favorite': { rol: 'profesor' },
  'scoala-intrebare-noua': {
    rol: 'profesor',
    tinte: { 4: { selector: '.modal textarea[name=prompt]', scrie: 'Cât face 7 + 5?' }, 5: { selector: '.modal input[name=answer_alegere]', scrie: '12\t11\t13' } },
    nuApasa: [3, 6],
  },
  'scoala-contul-meu': { rol: 'profesor', tinte: { 2: { selector: 'input[name=phone]', scrie: '0722 123 456' } } },
  // parola nu se schimbă de-adevăratelea: celelalte clipuri intră cu ea
  'scoala-schimb-parola': { rol: 'profesor', tinte: { 2: { selector: 'input[name=current]', scrie: 'demo1234' }, 3: { selector: 'input[name=password]', scrie: 'parola-noua-1\t\tparola-noua-1' }, 4: { selector: 'form:has(input[name=current]) button[type=submit]' } }, nuApasa: [4] },
  'birou-pco-trec': { rol: 'profesor', tinte: { 2: { selector: 'main input[type=number]' } }, nuApasa: [2, 3, 4] },
  // director
  'scoala-adaug-profesor': {
    rol: 'director',
    start: 'scoala',
    tinte: { 3: { selector: '.modal input[name=name]', scrie: 'Ioana Ilie\tioana.ilie@exemplu.ro' }, 4: { selector: '.modal select[name=role]' } },
  },
  'scoala-clasa-noua': { rol: 'director', start: 'scoala', tinte: { 3: { selector: '.modal select[name=grade]', alege: 'Clasa a III-a' }, 4: { selector: '.modal input[name=school_year]' }, 5: { selector: '.modal select[name=homeroom_user_id]' } } },
  'scoala-locuri-licenta': { rol: 'director', start: 'scoala' },
  'scoala-cod-licenta': { rol: 'director', nuApasa: [4] },
  'scoala-elevi': { rol: 'director', start: 'scoala', tinte: { 2: { selector: 'input[type=search]', scrie: 'Popescu' }, 3: { selector: 'tr.clickable' } } },
  'scoala-setari': { rol: 'director', nuApasa: [3, 4] },
  'scoala-cont-personal': { rol: 'director', tinte: { 3: { selector: '.modal input[name=name]', scrie: 'Ioana Pop\tioana.pop@exemplu.ro' }, 4: { selector: '.modal select', alege: 'Contabilitate' } } },
  // rolul și parola colegilor nu se schimbă de-adevăratelea (celelalte clipuri intră cu ei)
  'scoala-rol-coleg': { rol: 'director', tinte: { 2: { selector: 'table td button.btn-sm' }, 3: { selector: '.modal select[name=role]' } }, nuApasa: [3, 4] },
  'scoala-resetez-parola': { rol: 'director', nuApasa: [3, 4] },
  'clasa-modific': { rol: 'director', start: 'clasa', tinte: { 3: { faraTinta: true } } },
  'clasa-profesori': { rol: 'director', start: 'clasa', tinte: { 3: { selector: '.modal input[name=subject]', scrie: 'Educație muzicală' } }, nuApasa: [5] },
  'birou-pco-aprob': { rol: 'director', tinte: { 3: { nume: ['✔ Aprobă'] } }, nuApasa: [4] },
  // biroul școlii: secretariatul și contabilitatea demo
  'birou-alop-flux': { rol: 'contabilitate', nuApasa: [1, 2, 3, 4, 5, 6] },
  'birou-cab-buget': { rol: 'contabilitate', nuApasa: [1, 2] },
  'birou-opme-lot': { rol: 'contabilitate', nuApasa: [2, 3, 4, 5] },
  'birou-forexebug-calendar': { rol: 'contabilitate', nuApasa: [2, 3] },
  'birou-salarii-variabile': { rol: 'secretariat', nuApasa: [2, 4, 5] },
  'birou-rapoarte-luni': { rol: 'contabilitate', nuApasa: [4] },
  // meniul: grupul 💼 Contabilitate se deschide în jos, apoi un modul; filele de sus doar se descriu
  'birou-meniu-grupuri': { rol: 'contabilitate', tinte: { 3: { selector: '.meniu-file' } }, nuApasa: [3] },
  // pontajul: fiecare își trece orele; directorul semnează (pe serverul de clip, nu pe cel real)
  'birou-pontaj-trec': { rol: 'secretariat', tinte: { 2: { selector: 'input[name=activitate]', scrie: 'Arhivarea dosarelor elevilor' } } },
  'birou-pontaj-toti': { rol: 'contabilitate', nuApasa: [3] },
  'birou-pontaj-semnez': { rol: 'director', tinte: { 2: { selector: 'main tbody tr button.btn-primary', serie: ['✍️ Semnează pontajul', '✍️ Semnează'] }, 3: { nume: ['↩️ Retrage semnătura'] } } },
  // documentele biroului: fișierul nu se alege în clip, așa că „⬆️ Încarcă” doar se arată
  'birou-documente-birou': { rol: 'secretariat', tinte: { 2: { selector: 'main select', alege: 'State de plată' } }, nuApasa: [3] },
  'birou-documente-categorii': { rol: 'secretariat', tinte: { 3: { selector: '.modal input[name=nume]', scrie: 'Inventar' } } },
  // părintele, în aplicația pentru acasă (familia demo a clasei a II-a: Sofia); „familie-nou”: contul se face în clip
  'familie-cont-nou': {
    rol: 'familie-nou',
    tinte: {
      2: { selector: 'input[name=name]', scrie: 'Maria Popescu\tmaria.popescu@exemplu.ro\tparola-buna-1' },
      3: { selector: 'input[name=acord]' },
      5: { selector: 'input[name=pin]', scrie: '2580' },
      7: { selector: 'input[name=first_name]', scrie: 'Ana' },
      8: { selector: 'select[name=grade]', alege: 'Clasa a II-a' },
      9: { nume: ['👧 Fată'] },
    },
  },
  'familie-pin': { rol: 'parinte', pin: false, tinte: { 2: { selector: '.f-taste', serie: ['1', '2', '3', '4'], zona: '.f-taste' }, 3: { selector: 'input[name=pin]', scrie: '2580' } } },
  // „Poate câștiga timp în plus” e deja pornit în familia demo: cursorul doar îl arată
  'familie-timp': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 2: { nume: ['30 minute pe zi'] }, 4: { nume: ['de la 20:30'] }, 5: { nume: ['7:00'] } }, nuApasa: [3] },
  'familie-setari-joc': {
    rol: 'parinte',
    pregatire: ['Părinte'],
    tinte: { 2: { selector: 'section.f-card:nth-last-of-type(2) label.f-comutator' }, 3: { selector: 'section.f-card:last-of-type label.f-comutator' }, 4: { selector: 'section.f-card:nth-last-of-type(3) h2' } },
    nuApasa: [4],
  },
  // Premium: familia demo are deja Premium și plata online nu e pornită („În curând”): butoanele doar se arată
  'familie-premium': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 3: { faraTinta: true }, 4: { selector: '.f-oferta.recomandat .f-btn' }, 5: { faraTinta: true } }, nuApasa: [1, 4] },
  'familie-duel': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 1: { faraTinta: true }, 2: { nume: ['Provoac-o pe Sofia la duel'] }, 3: { selector: 'button.f-domeniu' }, 4: { faraTinta: true }, 5: { faraTinta: true } } },
  'familie-prieteni': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 2: { nume: ['✓ Aprob'] }, 3: { selector: 'input[name=cod]', scrie: 'DAN-4821' } }, nuApasa: [1, 4] },
  // materia cu o unitate galbenă (are „🎯 Exersează asta”)
  'familie-harta': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 2: { selector: '.f-hm-chip:has(b.galben)' }, 3: { selector: '.f-hm-legenda' } }, nuApasa: [3] },
  'familie-raport': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 2: { selector: '.f-sapt' } }, nuApasa: [2, 3] },
  'familie-ajutor': { rol: 'parinte', pregatire: ['Părinte'], tinte: { 1: { nume: ['📘 Ajutor'] }, 2: { selector: '.aj-cauta', scrie: 'PIN' } } },
};
// conturile școlii demo (server/seed-demo.js, SEED_DEMO=1); părintele vine din școala demo pentru prezentări
// (server/demo-scoala.js), în care intră administratorul serverului de test: familia clasei a II-a (Sofia)
const CONTURI = { profesor: 'invatatoare@scoala-demo.ro', director: 'director@scoala-demo.ro', secretariat: 'secretariat@scoala-demo.ro', contabilitate: 'contabil@scoala-demo.ro' };
const PAROLA = 'demo1234';
const ADMIN = { email: 'admin@clipuri.local', parola: `admin-${process.pid}-${Date.now()}` };

const amprenta = (a) => createHash('sha1').update(textAmprenta(a)).digest('hex').slice(0, 16);
const articole = () => new Map(require('../server/manual.js').articole().map((a) => [a.id, a]));
async function citesteIndex() {
  try {
    return JSON.parse(await readFile(INDEX, 'utf8'));
  } catch {
    return { clipuri: {} };
  }
}
const scrieIndex = (idx) =>
  writeFile(INDEX, `${JSON.stringify({ ...idx, clipuri: Object.fromEntries(Object.entries(idx.clipuri).sort(([x], [y]) => x.localeCompare(y))) }, null, 1)}\n`);

/** Starea fiecărui clip: „ok”, „de refăcut” (pașii s-au schimbat), „lipsă” sau „fără articol”. */
async function stare() {
  const A = articole();
  const idx = await citesteIndex();
  const ids = [...new Set([...Object.keys(CLIPURI), ...Object.keys(idx.clipuri)])];
  const out = [];
  for (const id of ids) {
    const c = idx.clipuri[id];
    const a = A.get(id);
    let s = 'ok';
    if (!a) s = 'fără articol';
    else if (!c) s = 'lipsă';
    else if (c.hash !== amprenta(a)) s = 'de refăcut';
    else if (!(await stat(path.join(DOSAR, c.fisier)).catch(() => null))) s = 'lipsă';
    out.push({ id, s });
  }
  return out;
}

// -------------------------------------------------------------------------------- serverul de test
const portLiber = () =>
  new Promise((r) => {
    const s = net.createServer().listen(0, () => {
      const p = s.address().port;
      s.close(() => r(p));
    });
  });

async function pornesteServer(port) {
  await mkdir(LUCRU, { recursive: true });
  const db = path.join(LUCRU, 'clipuri.db');
  for (const f of [db, `${db}-wal`, `${db}-shm`]) await rm(f, { force: true });
  // fără chei: nicio cerere spre AI, voci, plăți sau emailuri adevărate din clipuri
  const env = { ...process.env, PORT: String(port), DB_FILE: db, SEED_DEMO: '1', ADMIN_EMAIL: ADMIN.email, ADMIN_PASSWORD: ADMIN.parola, ANTHROPIC_API_KEY: '', ELEVENLABS_API_KEY: '', STRIPE_SECRET_KEY: '', BREVO_API_KEY: '', VAPID_PRIVATE_KEY: '' };
  const p = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'server/index.js'], { cwd: RADACINA, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let jurnal = '';
  p.stdout.on('data', (d) => (jurnal += d));
  p.stderr.on('data', (d) => (jurnal += d));
  const opreste = () => {
    try {
      p.kill();
    } catch {}
  };
  process.on('exit', opreste);
  for (let i = 0; i < 100; i++) {
    if (p.exitCode != null) throw new Error(`serverul s-a oprit:\n${jurnal}`);
    if (jurnal.includes('Platforma rulează')) return { opreste, jurnal: () => jurnal };
    await new Promise((r) => setTimeout(r, 200));
  }
  opreste();
  throw new Error(`serverul nu a pornit:\n${jurnal}`);
}

// -------------------------------------------------------------------------------- în pagină: cursorul și subtitrarea
// Se pune la fiecare încărcare de pagină (addInitScript).
function pregatestePagina({ userId, orgId, clasaId }) {
  if (!/^https?:$/.test(location.protocol)) return; // paginile de eroare ale browserului
  // fără recunoașterea vocii: în Chromium fără ecran, întrebarea „merge pe acest dispozitiv?” oprește pagina
  for (const k of ['SpeechRecognition', 'webkitSpeechRecognition']) {
    try {
      Object.defineProperty(window, k, { value: undefined, configurable: true });
    } catch {}
  }
  try {
    localStorage.setItem(`je:ghid:${userId}`, '1');
    if (orgId && clasaId) localStorage.setItem(`je:clasa:${orgId}`, String(clasaId));
  } catch {}
  // ce s-ar deschide într-o filă nouă (lecția animată) se deschide aici, ca să intre în clip
  // (dar nu pleacă din aplicație: WhatsApp, emailul și celelalte site-uri nu se deschid în clip)
  const afara = (u) => {
    try {
      return new URL(u, location.href).origin !== location.origin;
    } catch {
      return true;
    }
  };
  window.open = (u) => {
    if (u && !afara(u)) location.href = u;
    return null;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    if (afara(a.href)) e.preventDefault();
    else a.removeAttribute('target');
  }, true);
  const pune = () => {
    if (document.getElementById('clip-cursor')) return;
    const st = document.createElement('style');
    st.textContent = `
      .arata-bula { position: fixed !important; opacity: 0 !important; pointer-events: none !important; }
      .ghid-umbra, .demo-bara { display: none !important; }
      .ghid-lumina { position: fixed; z-index: 2147483640; border-radius: 10px; box-shadow: 0 0 0 4px #ffd54a, 0 0 0 9999px rgba(20, 24, 40, .55);
        pointer-events: none; transition: all .25s ease; }
      #clip-cursor { position: fixed; left: 640px; top: 400px; width: 30px; height: 30px; z-index: 2147483647; pointer-events: none;
        transition: left .75s cubic-bezier(.45,.05,.3,1), top .75s cubic-bezier(.45,.05,.3,1); filter: drop-shadow(0 2px 3px rgba(0,0,0,.45)); }
      #clip-cursor svg { width: 30px; height: 30px; transform-origin: 4px 3px; transition: transform .12s; }
      #clip-cursor.apasa svg { transform: scale(.8); }
      #clip-cursor .cerc { position: absolute; left: -16px; top: -16px; width: 36px; height: 36px; border-radius: 50%;
        border: 3px solid #ff7a1a; opacity: 0; }
      #clip-cursor.apasa .cerc { animation: clip-cerc .55s ease-out; }
      @keyframes clip-cerc { from { opacity: .95; transform: scale(.4); } to { opacity: 0; transform: scale(1.6); } }
      #clip-sub { position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); width: min(1120px, calc(100vw - 40px));
        z-index: 2147483646; pointer-events: none; background: rgba(18, 22, 38, .9); color: #fff; border-radius: 14px;
        padding: 12px 20px 14px; font: 500 21px/1.35 system-ui, sans-serif; box-shadow: 0 6px 24px rgba(0,0,0,.35); }
      #clip-sub .pas { display: block; font-size: 14px; font-weight: 700; color: #ffd54a; letter-spacing: .02em; margin-bottom: 3px; }
      #clip-sub b { color: #ffe27a; }
      #clip-sub.sus { bottom: auto; top: 14px; }
      #clip-sub:empty { display: none; }`;
    const c = document.createElement('div');
    c.id = 'clip-cursor';
    c.innerHTML = '<div class="cerc"></div><svg viewBox="0 0 24 24"><path d="M4 2.5 L4 19.5 L8.6 15.4 L11.6 22 L14.6 20.7 L11.7 14.2 L18 14.2 Z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    const s = document.createElement('div');
    s.id = 'clip-sub';
    document.documentElement.append(st, c, s);
    const vechi = sessionStorage.getItem('clip:cursor');
    if (vechi) Object.assign(c.style, JSON.parse(vechi));
    // după o pagină nouă (lecția animată), textul pasului rămâne pe ecran
    const sub = sessionStorage.getItem('clip:sub');
    if (sub) window.__clip.sub(...JSON.parse(sub));
  };
  window.__clip = {
    sub(titlu, i, n, text) {
      pune();
      sessionStorage.setItem('clip:sub', JSON.stringify([titlu, i, n, text]));
      const s = document.getElementById('clip-sub');
      const p = document.createElement('span');
      p.className = 'pas';
      p.textContent = `${titlu} · pasul ${i + 1} din ${n}`;
      s.replaceChildren(p, ...String(text).split(/\*\*(.+?)\*\*/g).map((x, k) => {
        if (!(k % 2)) return document.createTextNode(x);
        const b = document.createElement('b');
        b.textContent = x;
        return b;
      }));
    },
    muta(x, y) {
      pune();
      const c = document.getElementById('clip-cursor');
      Object.assign(c.style, { left: `${x}px`, top: `${y}px` });
      // butonul e jos, unde stă textul: textul urcă sus cât timp cursorul e acolo
      document.getElementById('clip-sub')?.classList.toggle('sus', y > innerHeight - 170);
      sessionStorage.setItem('clip:cursor', JSON.stringify({ left: c.style.left, top: c.style.top }));
    },
    apasa() {
      const c = document.getElementById('clip-cursor');
      c.classList.remove('apasa');
      void c.offsetWidth;
      c.classList.add('apasa');
      setTimeout(() => c.classList.remove('apasa'), 600);
    },
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pune);
  else pune();
}

// Lumina „Arată-mi” pe butonul unui pas (un tur de un singur pas, cu bula ascunsă): unde e butonul, dacă e.
async function luminaPas(page, titlu, text, tinta = {}) {
  return page.evaluate(
    async ({ titlu, text, tinta }) => {
      const m = await import('/js/arata-mi.js');
      window.__turClip?.inchide();
      window.__turClip = m.pornesteTur([{ titlu, text, ...tinta }], { eticheta: 'Clip' });
      const loc = () => {
        const l = document.querySelector('.arata-lumina');
        if (!l || l.style.display === 'none' || !l.style.width) return null;
        const r = l.getBoundingClientRect();
        return r.width > 4 && r.top < innerHeight && r.bottom > 0 ? { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) } : null;
      };
      // așteptăm butonul, apoi până se oprește din derulat (scrollIntoView lin)
      let vechi = null;
      for (let k = 0; k < 24; k++) {
        await new Promise((r) => setTimeout(r, 120));
        const acum = loc();
        if (acum && vechi && acum.x === vechi.x && acum.y === vechi.y) return acum;
        vechi = acum;
        if (!acum && k >= 12) break;
      }
      return vechi;
      return null;
    },
    { titlu, text, tinta },
  );
}

const asteapta = (ms) => new Promise((r) => setTimeout(r, ms));
const timpCitire = (t) => Math.min(4200, Math.max(2000, 900 + String(t).replace(/\*\*/g, '').length * 26));

async function intraCu(request, baza, cfg) {
  const rol = cfg.rol;
  if (rol === 'familie-nou') return {}; // contul nou se face chiar în clip
  if (rol === 'parinte') return intraParinte(request, baza, cfg);
  const r = await request.post(`${baza}/api/auth/login`, { data: { email: CONTURI[rol], password: PAROLA } });
  if (!r.ok()) throw new Error(`nu pot intra cu ${CONTURI[rol]}: ${r.status()}`);
  const { user, orgs } = await r.json();
  await request.post(`${baza}/api/auth/acord`);
  const orgId = orgs[0]?.id;
  // secretariatul și contabilitatea nu văd clasele: pentru ei rămân doar paginile școlii
  const rc = await request.get(`${baza}/api/orgs/${orgId}/classes`);
  const clase = rc.ok() ? (await rc.json()).classes || [] : [];
  const clasa = clase.find((c) => c.homeroom_user_id === user.id) || clase.find((c) => c.students > 0) || clase[0];
  const detalii = clasa ? await (await request.get(`${baza}/api/classes/${clasa.id}`)).json() : null;
  return { userId: user.id, orgId, clasaId: clasa?.id || null, elevId: detalii?.students?.[0]?.id || null };
}

// Școala demo pentru prezentări se face o singură dată pe server (prima intrare o creează; două deodată ar reface-o)
let demoCreat = null;
async function intraAdmin(request, baza) {
  const r = await request.post(`${baza}/api/auth/login`, { data: { email: ADMIN.email, password: ADMIN.parola } });
  if (!r.ok()) throw new Error(`nu pot intra ca administrator: ${r.status()}`);
  await request.post(`${baza}/api/auth/acord`);
  const d = await request.post(`${baza}/api/demo/intra`);
  if (!d.ok()) throw new Error(`școala demo nu s-a deschis: ${d.status()} ${await d.text()}`);
}
/** Părintele demo al clasei a II-a, în aplicația familiei (cu zona părintelui deschisă, afară de cfg.pin === false). */
async function intraParinte(request, baza, cfg) {
  const { request: pw } = require('playwright');
  demoCreat ||= (async () => {
    const api = await pw.newContext();
    try {
      await intraAdmin(api, baza);
    } finally {
      await api.dispose();
    }
  })();
  await demoCreat;
  await intraAdmin(request, baza);
  const { conturi = [] } = await (await request.get(`${baza}/api/demo/stare`)).json();
  const p = conturi.find((x) => x.tip === 'parinte' && x.grade === (cfg.clasaCopil ?? 2)) || conturi.find((x) => x.tip === 'parinte');
  if (!p) throw new Error('școala demo nu are părinți');
  const r = await request.post(`${baza}/api/demo/schimba`, { data: { tip: 'parinte', id: p.id } });
  if (!r.ok()) throw new Error(`nu pot intra ca părinte: ${r.status()}`);
  if (cfg.pin === false) await request.post(`${baza}/api/familie/pin/inchide`); // clipul arată și PIN-ul
  return { parinte: p.id };
}

/** Adresa de pornire a articolului, cu școala, clasa și elevul contului demo. */
function adresaStart(a, ctx, start) {
  if (ctx.rol === 'parinte' || ctx.rol === 'familie-nou') return start || '/familie';
  // o adresă scrisă de mână: {org}, {clasa}, {elev} se înlocuiesc cu ale contului demo
  if (start?.startsWith('/')) return start.replace('{org}', ctx.orgId).replace('{clasa}', ctx.clasaId).replace('{elev}', ctx.elevId);
  if (start === 'clasa' && ctx.clasaId) return `/clasa/${ctx.clasaId}`;
  if (start === 'scoala') return `/scoala/${ctx.orgId}`;
  for (const p of a.pagini || []) {
    const u = p.replace(':orgId', ctx.orgId).replace(/^\/clasa\/:id/, `/clasa/${ctx.clasaId}`).replace(/^\/elev\/:id/, `/elev/${ctx.elevId}`);
    if (!u.includes(':')) return u;
  }
  return ctx.clasaId && ctx.rol === 'profesor' ? `/clasa/${ctx.clasaId}` : `/scoala/${ctx.orgId}`;
}

async function inregistreaza(browser, baza, a, cfg, poze = null) {
  const { request } = require('playwright');
  const api = await request.newContext();
  const ctx = { ...(await intraCu(api, baza, cfg)), rol: cfg.rol };
  const stare = await api.storageState();
  await api.dispose();
  // fără bara școlii demo (ea se arată doar cu semnul acesta) în clipurile părinților
  stare.cookies = stare.cookies.filter((c) => c.name !== 'je_demo');
  const brut = path.join(LUCRU, `brut-${a.id}`);
  await rm(brut, { recursive: true, force: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: brut, size: { width: 1280, height: 720 } },
    storageState: stare,
    locale: 'ro-RO',
    serviceWorkers: 'block',
    reducedMotion: 'reduce', // fără decorul de sezon (ninsoarea) și fără pulsul luminii: clip mai mic
  });
  await context.addInitScript(pregatestePagina, ctx);
  let pagina = null;
  context.on('page', (p) => pagina && p !== pagina && p.close().catch(() => {})); // filele noi (lecția animată) nu intră în clip
  const erori = [];
  pagina = await context.newPage();
  const t0 = Date.now();
  pagina.on('dialog', (d) => d.dismiss().catch(() => {}));
  pagina.on('pageerror', (e) => erori.push(e.message));
  await pagina.goto(`${baza}${adresaStart(a, ctx, cfg.start)}`, { waitUntil: 'networkidle' }).catch(() => {});
  await pagina.waitForSelector('.sidebar, .f-card', { timeout: 8000 }).catch(() => {});
  // ce trebuie să existe pe pagină înainte de clip (de ex. câțiva pași în planul zilei); nu intră în clip
  for (const t of cfg.pregatire || []) {
    await pagina.getByText(t, { exact: false }).first().click({ timeout: 3000 }).catch(() => console.log(`  (${a.id}: n-am găsit „${t}” la pregătire)`));
    await asteapta(500);
  }
  await asteapta(700);
  const start = (Date.now() - t0) / 1000;
  const pasi = [];
  for (let i = 0; i < a.pasi.length; i++) {
    const text = a.pasi[i];
    const inceput = Date.now();
    pasi.push({ t: Math.max(0, Math.round(((Date.now() - t0) / 1000 - start) * 10) / 10), text });
    await pagina.evaluate(({ titlu, i, n, text }) => window.__clip?.sub(titlu, i, n, text), { titlu: a.titlu, i, n: a.pasi.length, text }).catch(() => {});
    const alta = cfg.tinte?.[i + 1] || {};
    const tinta = alta.faraTinta ? null : await luminaPas(pagina, a.titlu, text, { nume: alta.nume, selector: alta.selector }).catch(() => null);
    if (!tinta && !alta.faraTinta) console.log(`  (${a.id}, pasul ${i + 1}: butonul nu e pe ecran)`);
    if (tinta) {
      await pagina.evaluate(({ x, y }) => window.__clip?.muta(x, y), tinta).catch(() => {});
      await asteapta(950);
      // butonul s-a mai mișcat între timp (derulare, pagina s-a încărcat)? cursorul îl urmează
      const acum = await pagina.evaluate(() => {
        const l = document.querySelector('.arata-lumina');
        if (!l || l.style.display === 'none') return null;
        const r = l.getBoundingClientRect();
        return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
      }).catch(() => null);
      if (acum && (Math.abs(acum.x - tinta.x) > 3 || Math.abs(acum.y - tinta.y) > 3)) {
        Object.assign(tinta, acum);
        await pagina.evaluate(({ x, y }) => window.__clip?.muta(x, y), tinta).catch(() => {});
        await asteapta(800);
      }
      if (poze) await pagina.screenshot({ path: path.join(poze, `${a.id}-${i + 1}.png`) }).catch(() => {});
      if (alta.serie) {
        // mai multe apăsări la rând (de ex. cifrele PIN-ului), fiecare cu cursorul pe butonul ei
        await pagina.evaluate(() => window.__turClip?.inchide()).catch(() => {});
        for (const n of alta.serie) {
          const loc = await pagina.evaluate(({ n, zona }) => {
            const b = [...document.querySelectorAll(`${zona || ''} button`)].find((x) => x.textContent.trim() === n && x.offsetParent);
            const r = b?.getBoundingClientRect();
            return r ? { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) } : null;
          }, { n, zona: alta.zona }).catch(() => null);
          if (!loc) continue;
          await pagina.evaluate(({ x, y }) => window.__clip?.muta(x, y), loc).catch(() => {});
          await asteapta(700);
          await pagina.evaluate(() => window.__clip?.apasa()).catch(() => {});
          await pagina.mouse.click(loc.x, loc.y).catch(() => {});
          await asteapta(250);
        }
        await pagina.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {});
        await asteapta(500);
      } else if (alta.alege != null) {
        await pagina.evaluate(() => window.__clip?.apasa()).catch(() => {});
        await pagina.selectOption(alta.selector, { label: alta.alege }, { timeout: 1500 }).catch(() =>
          pagina.evaluate(({ sel, text }) => {
            const s = [...document.querySelectorAll(sel)].find((x) => x.offsetParent);
            const o = s && [...s.options].find((x) => x.textContent.includes(text));
            if (o) (s.value = o.value), s.dispatchEvent(new Event('change', { bubbles: true }));
          }, { sel: alta.selector, text: alta.alege }).catch(() => {}));
        await asteapta(600);
      } else if (alta.scrie != null) {
        await pagina.evaluate(() => window.__turClip?.inchide()).catch(() => {});
        await pagina.mouse.click(tinta.x, tinta.y).catch(() => {});
        await pagina.keyboard.press('ControlOrMeta+A').catch(() => {}); // ce era scris se înlocuiește
        for (const [k, bucata] of alta.scrie.split('\t').entries()) {
          if (k) await pagina.keyboard.press('Tab').catch(() => {});
          await pagina.keyboard.type(bucata, { delay: 45 }).catch(() => {});
        }
        await asteapta(400);
      } else if (!(cfg.nuApasa || []).includes(i + 1)) {
        await pagina.evaluate(() => window.__clip?.apasa()).catch(() => {});
        await asteapta(160);
        await pagina.evaluate(() => window.__turClip?.inchide()).catch(() => {});
        await pagina.mouse.click(tinta.x, tinta.y).catch(() => {});
        await pagina.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {});
        await asteapta(600);
      }
    } else if (poze) await pagina.screenshot({ path: path.join(poze, `${a.id}-${i + 1}.png`) }).catch(() => {});
    const ramas = timpCitire(text) - (Date.now() - inceput);
    if (ramas > 0) await asteapta(ramas);
    await pagina.evaluate(() => window.__turClip?.inchide()).catch(() => {});
  }
  await asteapta(500);
  if (poze) await pagina.screenshot({ path: path.join(poze, `${a.id}-final.png`) }).catch(() => {});
  const durata = (Date.now() - t0) / 1000 - start;
  const video = pagina.video();
  await context.close();
  const sursa = await video.path();
  return { sursa, start, durata, pasi, erori, brut };
}

/** Webm mic: VP9, 12 cadre pe secundă, fără sunet, de la începutul primului pas. */
const execFileP = promisify(execFile);
function micsoreaza(sursa, dest, start, crf) {
  return execFileP('ffmpeg', ['-y', '-loglevel', 'error', '-ss', start.toFixed(2), '-i', sursa, '-an', '-vf', 'fps=12', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', String(crf),
    '-deadline', 'good', '-cpu-used', '4', '-row-mt', '1', '-g', '120', dest]);
}

// index.json se scrie pe rând (două înregistrări pot termina deodată)
let coadaIndex = Promise.resolve();
const actualizeazaIndex = (f) =>
  (coadaIndex = coadaIndex.then(async () => {
    const idx = await citesteIndex();
    f(idx);
    await scrieIndex(idx);
  }));

/** Rolul cu care se face clipul unui articol fără rând în CLIPURI. */
const rolImplicit = (a) => (a.roluri.includes('profesor') ? 'profesor' : a.roluri.includes('parinte') ? 'parinte' : a.roluri.includes('director') ? 'director' : a.roluri[0]);

async function fa(ids, { pastreaza = false, port = null, paralel = 2, poze = null } = {}) {
  const A = articole();
  for (const id of ids) {
    if (!A.get(id)) throw new Error(`nu există articolul ${id}`);
    if (!A.get(id).pasi.length) throw new Error(`articolul ${id} nu are pași`);
  }
  const { chromium } = require('playwright');
  await mkdir(DOSAR, { recursive: true });
  if (poze) await mkdir(poze, { recursive: true });
  const p = port || (await portLiber());
  const server = await pornesteServer(p);
  const baza = `http://localhost:${p}`;
  const browser = await chromium.launch();
  const rezultat = [];
  const coada = [...ids];
  const unu = async (id) => {
    const a = A.get(id);
    const cfg = CLIPURI[id] || { rol: rolImplicit(a) };
    const r = await inregistreaza(browser, baza, a, cfg, poze);
    const tmp = path.join(LUCRU, `${id}.webm`); // întâi alături, ca un clip neterminat să nu ajungă în public/
    let crf = 44;
    await micsoreaza(r.sursa, tmp, r.start, crf);
    while ((await stat(tmp)).size > LIMITA_OCTETI && crf < 58) await micsoreaza(r.sursa, tmp, r.start, (crf += 6));
    const marime = (await stat(tmp)).size;
    await copyFile(tmp, path.join(DOSAR, `${id}.webm`));
    await rm(tmp, { force: true });
    if (!pastreaza) await rm(r.brut, { recursive: true, force: true });
    await actualizeazaIndex((idx) => {
      idx.clipuri[id] = {
        fisier: `${id}.webm`,
        hash: amprenta(a),
        durata: Math.round(r.durata * 10) / 10,
        marime,
        rol: cfg.rol,
        facut: new Date().toISOString().slice(0, 10),
        voce: '',
        pasi: r.pasi,
      };
    });
    rezultat.push({ id, marime, durata: r.durata, erori: r.erori });
    console.log(`✓ ${id}: ${(marime / 1024).toFixed(0)} KB, ${r.durata.toFixed(1)} s${r.erori.length ? ` · erori în pagină: ${r.erori.join(' | ')}` : ''}`);
  };
  try {
    // câteva înregistrări deodată (fiecare în contextul ei); comprimarea merge în paralel cu următoarea înregistrare
    await Promise.all(Array.from({ length: Math.max(1, paralel) }, async () => {
      while (coada.length) {
        const id = coada.shift();
        try {
          await unu(id);
        } catch (e) {
          console.log(`✗ ${id}: ${e.message}`);
          process.exitCode = 1;
        }
      }
    }));
  } finally {
    await browser.close().catch(() => {});
    server.opreste();
  }
  return rezultat;
}

// -------------------------------------------------------------------------------- comenzile
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv.slice(2);
  const pastreaza = arg.includes('--pastreaza');
  const ip = arg.indexOf('--port');
  const port = ip >= 0 ? Number(arg[ip + 1]) : null;
  const ipar = arg.indexOf('--paralel');
  const paralel = ipar >= 0 ? Number(arg[ipar + 1]) : 2;
  const ipoze = arg.indexOf('--poze');
  const poze = ipoze >= 0 ? path.resolve(arg[ipoze + 1]) : null;
  const cuValoare = new Set(['--port', '--paralel', '--poze']);
  const ids = arg.filter((x, i) => !x.startsWith('--') && !cuValoare.has(arg[i - 1]));
  if (!ids.length) {
    console.log('Comenzi: <id-articol>... | toate | verifica | schimbate   (opțiuni: --pastreaza, --port <n>, --paralel <n>, --poze <dosar>)');
    process.exit(1);
  }
  if (ids[0] === 'verifica') {
    const s = await stare();
    for (const x of s) console.log(`${x.s === 'ok' ? '✓' : '✗'} ${x.id}: ${x.s}`);
    const vechi = s.filter((x) => x.s !== 'ok');
    const total = (await readdir(DOSAR).catch(() => [])).filter((f) => f.endsWith('.webm'));
    let oct = 0;
    for (const f of total) oct += (await stat(path.join(DOSAR, f))).size;
    console.log(`\n${s.length - vechi.length} clipuri la zi, ${vechi.length} de refăcut sau lipsă; ${total.length} fișiere, ${(oct / 1048576).toFixed(1)} MB.`);
    if (vechi.length) console.log('Refacere: node scripts/clipuri-manual.mjs schimbate');
  } else if (ids[0] === 'schimbate') {
    const de = (await stare()).filter((x) => x.s === 'de refăcut' || x.s === 'lipsă').map((x) => x.id);
    if (!de.length) console.log('Toate clipurile sunt la zi.');
    else await fa(de, { pastreaza, port, paralel, poze });
  } else if (ids[0] === 'toate') {
    await fa(Object.keys(CLIPURI), { pastreaza, port, paralel, poze });
  } else {
    await fa(ids, { pastreaza, port, paralel, poze });
  }
}
