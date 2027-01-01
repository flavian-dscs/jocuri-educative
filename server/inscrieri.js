'use strict';
// 📝 Înscrierile online și lista de așteptare (A6, analiza pieței; after-school P1-8; grădinițele private #11).
// Doar la after-school și la grădinița privată (la grădinița de stat înscrierile se fac prin SIIIR: aici, nu).
//
// - Centrul pornește înscrierile și primește un link public (/after-school/inscriere/<cod> sau /gradinita/inscriere/<cod>)
//   și un afiș de tipărit cu codul QR (desenat pe server, cu biblioteca qrcode; fără niciun serviciu din afară).
// - Formularul arată numele centrului, descrierea scurtă, programele cu prețurile (din „💳 Încasările” / „💰 Situația
//   lunară de plată”) și opționalele (as_cluburi), doar ca informație. Familia trimite strictul necesar: prenumele și numele
//   copilului, vârsta (grădinița; și grupa dorită, dacă vrea) sau clasa și școala (after-school), programul dorit, luna de
//   început, numele părintelui, telefonul și/sau emailul, un mesaj (opțional) și acordul de a fi contactată.
//   NU cerem și NU păstrăm CNP, data nașterii sau adresa (câmpurile în plus se ignoră; un CNP scris în mesaj e refuzat).
// - Spam fără servicii din afară: câmpul-capcană (ascuns pentru oameni), cel puțin 4 secunde între deschiderea formularului
//   și trimitere (un jeton semnat cu ora deschiderii), cel mult 5 cereri pe oră de pe aceeași rețea și 60 pe zi la un centru.
// - Familia primește pe ecran codul cererii; cu el vede pagina stării: doar starea și mesajul centrului, nimic altceva.
// - În portal, „📝 Înscrieri” (directorul / administratorul și secretariatul / recepția): cererile cu starea (nouă →
//   contactată → acceptată / pe lista de așteptare / respinsă; și retrasă), notițele interne, mesajul pentru familie, filtre.
//   Lista de așteptare e în ordinea cererilor; directorul o poate schimba, cu motivul trecut în istoricul cererii.
//   Locurile (opțional): pe grupă și pe program; se văd locurile libere. „✓ Acceptă” face copilul în grupa aleasă (numele,
//   vârsta sau clasa și școala, programul), fără cont pentru familie; linkul familiei e cel de la grupă, ca până acum.
// - Păstrarea (Flavian, 01.01.2027: „se șterg după 6 luni”): cererile închise (acceptate, respinse, retrase) se șterg singure
//   după 6 luni de la închidere, iar cele rămase deschise (nouă, contactată, pe lista de așteptare) după 6 luni de la trimitere.
// - ✉️ Emailuri (prin server/email.js; nu pleacă de la centrele demo și nici fără Brevo configurat): la o cerere nouă, către
//   directorul și secretariatul centrului (doar prenumele copilului, programul și luna, fără datele de contact ale familiei);
//   către familie, dacă a scris o adresă: confirmarea cu codul cererii, apoi la fiecare schimbare a stării sau mesaj nou
//   (doar ce vede și pe pagina stării, cu linkul spre ea).
const crypto = require('node:crypto');
const { db, all, one, run, tx, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const H = require('./gradinita-hrana');
const E = () => require('./email');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_inscriere_setari (
  org_id        INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  pornit        INTEGER NOT NULL DEFAULT 0,
  cod           TEXT NOT NULL UNIQUE,
  descriere     TEXT NOT NULL DEFAULT '',
  contact       TEXT NOT NULL DEFAULT '',
  locuri_json   TEXT NOT NULL DEFAULT '{}',
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS gr_inscrieri (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  cod           TEXT NOT NULL UNIQUE,
  stare         TEXT NOT NULL DEFAULT 'noua' CHECK (stare IN ('noua','contactata','acceptata','asteptare','respinsa','retrasa')),
  prenume       TEXT NOT NULL,
  nume          TEXT NOT NULL DEFAULT '',
  varsta        INTEGER,
  nivel         TEXT NOT NULL DEFAULT '',
  clasa         INTEGER,
  scoala        TEXT NOT NULL DEFAULT '',
  program       TEXT NOT NULL DEFAULT '',
  luna_start    TEXT NOT NULL DEFAULT '',
  parinte       TEXT NOT NULL,
  telefon       TEXT NOT NULL DEFAULT '',
  email         TEXT NOT NULL DEFAULT '',
  mesaj         TEXT NOT NULL DEFAULT '',
  acord_la      TEXT NOT NULL,
  nota          TEXT NOT NULL DEFAULT '',
  mesaj_centru  TEXT NOT NULL DEFAULT '',
  ordine        REAL NOT NULL DEFAULT 0,
  grupa_id      INTEGER REFERENCES gr_grupe(id) ON DELETE SET NULL,
  copil_id      INTEGER REFERENCES gr_copii(id) ON DELETE SET NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  inchis_la     TEXT
);
CREATE INDEX IF NOT EXISTS idx_gr_inscrieri ON gr_inscrieri(org_id, stare, ordine);
CREATE TABLE IF NOT EXISTS gr_inscriere_istoric (
  id           INTEGER PRIMARY KEY,
  inscriere_id INTEGER NOT NULL REFERENCES gr_inscrieri(id) ON DELETE CASCADE,
  ce           TEXT NOT NULL,
  motiv        TEXT NOT NULL DEFAULT '',
  user_id      INTEGER REFERENCES users(id) ON DELETE SET NULL,
  at           TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_inscriere_istoric ON gr_inscriere_istoric(inscriere_id);
`);
// 🪑 locurile grupei (opțional): câți copii încap; gol = nu ținem socoteala
if (!db.prepare('PRAGMA table_info(gr_grupe)').all().some((c) => c.name === 'locuri')) db.exec('ALTER TABLE gr_grupe ADD COLUMN locuri INTEGER');

const STARI = { noua: 'Nouă', contactata: 'Contactată', acceptata: 'Acceptată', asteptare: 'Pe lista de așteptare', respinsa: 'Respinsă', retrasa: 'Retrasă' };
const INCHISE = ['acceptata', 'respinsa', 'retrasa'];
// ce vede familia pe pagina stării (doar atât, plus mesajul centrului)
const STARI_FAMILIE = {
  noua: ['📨 Cererea a ajuns', 'Cererea a ajuns la centru. Vă contactăm în curând, la telefon sau pe email.'],
  contactata: ['💬 În discuție', 'Centrul a vorbit cu dumneavoastră sau vă caută în curând.'],
  acceptata: ['✅ Acceptată', 'Copilul a fost primit. Centrul vă dă linkul paginii familiei.'],
  asteptare: ['⏳ Pe lista de așteptare', 'Acum nu mai sunt locuri. Copilul e pe lista de așteptare: centrul vă anunță când se eliberează un loc.'],
  respinsa: ['Nu putem primi copilul acum', 'Centrul nu poate primi copilul în perioada aleasă.'],
  retrasa: ['Cererea a fost retrasă', 'Cererea nu mai este activă.'],
};
const LUNI_PASTRARE = 6;
/** Ziua în care cererea se șterge singură (SQL): închisă, de la închidere; deschisă, de la trimitere. */
const STERGE_LA = `date(CASE WHEN i.stare IN ('acceptata','respinsa','retrasa') AND i.inchis_la IS NOT NULL THEN i.inchis_la ELSE i.created_at END, '+${LUNI_PASTRARE} months')`;
const MIN_SECUNDE = 4; // de la deschiderea formularului până la trimitere (un om nu completează mai repede)
const MAX_PE_ORA_IP = 5;
const MAX_PE_ZI_CENTRU = 60;
const MAX_MESAJ = 500;
const NIVELURI_DORITE = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare' };

const eAS = (g) => (g.tip || g.type) === 'after_school';
/** La grădiniță, textele pentru familie spun „grădinița”, nu „centrul” (testarea v139). */
const laGradinita = (s) => String(s)
  .replace(/\bCentrului\b/g, 'Grădiniței').replace(/\bCentrul\b/g, 'Grădinița').replace(/\bcentrului\b/g, 'grădiniței')
  .replace(/\bcentrul\b/g, 'grădinița').replace(/\bla centru\b/g, 'la grădiniță').replace(/\bde centru\b/g, 'de grădiniță').replace(/\bcentru\b/g, 'grădiniță');
/** Înscrierile: la after-school și la grădinița privată; la grădinița de stat, nu. */
const are = (g) => eAS(g) || !!g.privat;
function cuInscrieri(g) {
  if (!are(g)) throw new HttpError(404, 'Înscrierile online sunt la grădinițele private și la after-school. La grădinițele de stat, înscrierea se face prin SIIIR.');
}

/** Centrul, cu ce le trebuie emailurilor (numele, tipul, dacă e demo). */
const centruOrg = (g) => ({ id: g.id, name: g.name, tip: g.tip || g.type, privat: !!g.privat, demo: !!g.demo });

// ---------------------------------------------------------------- unelte
const ALFABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // fără 0/O și 1/I, ca să se citească ușor
const codCerere = () => { const b = crypto.randomBytes(8); let s = ''; for (let i = 0; i < 8; i++) s += ALFABET[b[i] % 32]; return `${s.slice(0, 4)}-${s.slice(4)}`; };
const codLink = () => crypto.randomBytes(9).toString('base64url');
const normCod = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^(.{4})(.{4})$/, '$1-$2');
const lunaRo = () => G.azi().slice(0, 7);
function luniInainte(n = 12) {
  const [a, l] = lunaRo().split('-').map(Number);
  return Array.from({ length: n }, (_, i) => new Date(Date.UTC(a, l - 1 + i, 15)).toISOString().slice(0, 7));
}
const telefonValid = (v) => {
  const t = String(v || '').replace(/[\s.\-()/]/g, '');
  if (!t) return '';
  if (!/^\+?\d{9,15}$/.test(t)) throw new HttpError(400, 'Scrieți un număr de telefon valid (de exemplu 0722 123 456).');
  return t;
};
const emailValid = (v) => {
  const e = String(v || '').trim().toLowerCase();
  if (!e) return '';
  if (e.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new HttpError(400, 'Adresa de email nu e validă.');
  return e;
};

// limitele pe rețea și pe centru (în memorie, ca la „Încercați gratuit”)
const incercari = new Map();
function limita(cheie, max, ms, mesaj) {
  const acum = Date.now();
  const l = (incercari.get(cheie) || []).filter((t) => acum - t < ms);
  if (l.length >= max) throw new HttpError(429, mesaj);
  l.push(acum);
  incercari.set(cheie, l);
  if (incercari.size > 5000) for (const [k, v] of incercari) if (!v.some((t) => acum - t < 864e5)) incercari.delete(k);
}

// jetonul formularului: ora deschiderii, semnată (cheia stă în baza de date, ca să meargă și după o repornire)
function cheie() {
  let r = one("SELECT v FROM config WHERE k = 'inscrieri_cheie'");
  if (!r) { run("INSERT OR IGNORE INTO config (k, v) VALUES ('inscrieri_cheie', ?)", crypto.randomBytes(32).toString('hex')); r = one("SELECT v FROM config WHERE k = 'inscrieri_cheie'"); }
  return r.v;
}
const semn = (ts) => crypto.createHmac('sha256', cheie()).update(`inscriere|${ts}`).digest('base64url').slice(0, 22);
const jeton = (ts = Date.now()) => `${ts}.${semn(ts)}`;
function verificaJeton(j) {
  const [ts, s] = String(j || '').split('.');
  const n = Number(ts);
  const bun = Number.isInteger(n) && s && s.length === 22 && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(semn(n)));
  if (!bun || Date.now() - n > 2 * 864e5) throw new HttpError(400, 'Formularul a expirat. Reîncărcați pagina și trimiteți din nou.');
  if (Date.now() - n < MIN_SECUNDE * 1000) throw new HttpError(400, 'Formularul a fost trimis prea repede. Verificați datele și apăsați din nou „Trimite cererea”.');
}

// ---------------------------------------------------------------- setările centrului
function setari(orgId) {
  let s = one('SELECT * FROM gr_inscriere_setari WHERE org_id = ?', orgId);
  if (!s) {
    run('INSERT OR IGNORE INTO gr_inscriere_setari (org_id, cod) VALUES (?, ?)', orgId, codLink());
    s = one('SELECT * FROM gr_inscriere_setari WHERE org_id = ?', orgId);
  }
  let locuri = {};
  try { locuri = JSON.parse(s.locuri_json || '{}') || {}; } catch { locuri = {}; }
  return { pornit: !!s.pornit, cod: s.cod, descriere: s.descriere, contact: s.contact, locuri_program: locuri };
}
const programe = (g) => (eAS(g) ? H.PROGRAME_AS : G.PROGRAME);
const COLOANA_AS = { complet: 'normal', scurt: 'prelungit', teme: 'saptamanal' };
/** Programele cu prețurile (lei), din plata lunii: abonamentul (taxa) și masa pe zi. Fără preț: toate, fără sume. */
function programeCuPret(g) {
  const s = H.setari(g.id);
  const lista = Object.entries(programe(g)).map(([k, nume]) => {
    const col = eAS(g) ? COLOANA_AS[k] : k;
    return { cheie: k, nume, abonament: s[`taxa_${col}`] || 0, masa: s[`tarif_${col}`] || 0 };
  });
  const cuPret = lista.filter((p) => p.abonament || p.masa);
  if (cuPret.length) return cuPret;
  if (!eAS(g)) { // grădinița: programele grupelor ei
    const ale = new Set(all('SELECT DISTINCT program FROM gr_grupe WHERE org_id = ? AND activ = 1', g.id).map((x) => x.program));
    if (ale.size) return lista.filter((p) => ale.has(p.cheie));
  }
  return lista;
}

function salveazaSetari(user, g, b = {}) {
  const s = setari(g.id);
  const descriere = 'descriere' in b ? G.curat(b.descriere, 601) : s.descriere;
  if (descriere.length > 600) throw new HttpError(400, 'Descrierea are cel mult 600 de caractere.');
  const contact = 'contact' in b ? G.nume1(b.contact, 120) : s.contact;
  let locuri = s.locuri_program;
  if (b.locuri_program && typeof b.locuri_program === 'object') {
    locuri = {};
    for (const k of Object.keys(programe(g))) {
      const v = b.locuri_program[k];
      if (v === '' || v == null) continue;
      const n = Number(v);
      if (!Number.isInteger(n) || n < 0 || n > 999) throw new HttpError(400, 'Locurile sunt un număr între 0 și 999 (gol = fără limită).');
      locuri[k] = n;
    }
  }
  const grupe = b.locuri_grupe && typeof b.locuri_grupe === 'object' ? Object.entries(b.locuri_grupe) : [];
  for (const [, v] of grupe) {
    if (v === '' || v == null) continue;
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > 40) throw new HttpError(400, 'Locurile unei grupe sunt între 0 și 40 (gol = fără limită).');
  }
  tx(() => {
    run("UPDATE gr_inscriere_setari SET pornit = ?, descriere = ?, contact = ?, locuri_json = ?, actualizat_de = ?, actualizat_la = datetime('now') WHERE org_id = ?",
      'pornit' in b ? (b.pornit ? 1 : 0) : (s.pornit ? 1 : 0), descriere, contact, JSON.stringify(locuri), user?.id ?? null, g.id);
    for (const [id, v] of grupe) run('UPDATE gr_grupe SET locuri = ? WHERE id = ? AND org_id = ?', v === '' || v == null ? null : Number(v), Number(id), g.id);
  });
  return setari(g.id);
}
function linkNou(g) {
  setari(g.id);
  run('UPDATE gr_inscriere_setari SET cod = ? WHERE org_id = ?', codLink(), g.id);
  return setari(g.id);
}

/** 🪑 Locurile: pe grupă (copiii de acum) și pe program (copiii cu programul acela). Gol = fără limită. */
function locuri(g) {
  const grupe = all(`SELECT g.id, g.nume, g.nivel, g.program, g.locuri, (SELECT COUNT(*) FROM gr_copii c WHERE c.grupa_id = g.id AND c.activ = 1) AS copii FROM gr_grupe g WHERE g.org_id = ? AND g.activ = 1 ORDER BY ${G.ORDINE_GRUPE('g')}`, g.id)
    .map((x) => ({ id: x.id, nume: x.nume, nivel: x.nivel, program: x.program, locuri: x.locuri, copii: x.copii, libere: x.locuri == null ? null : Math.max(0, x.locuri - x.copii) }));
  const implicit = eAS(g) ? "'complet'" : 'gr.program';
  const pe = new Map(all(`SELECT COALESCE(NULLIF(h.program, ''), ${implicit}) AS p, COUNT(*) AS n FROM gr_copii c LEFT JOIN gr_grupe gr ON gr.id = c.grupa_id LEFT JOIN gr_hrana_copil h ON h.copil_id = c.id
                           WHERE c.org_id = ? AND c.activ = 1 AND c.grupa_id IS NOT NULL GROUP BY p`, g.id).map((x) => [x.p, x.n]));
  const lp = setari(g.id).locuri_program;
  const pr = Object.entries(programe(g)).map(([k, nume]) => ({ cheie: k, nume, locuri: lp[k] ?? null, copii: pe.get(k) || 0, libere: lp[k] == null ? null : Math.max(0, lp[k] - (pe.get(k) || 0)) }));
  return { grupe, programe: pr };
}

// ---------------------------------------------------------------- formularul public
function centruDupaCod(cod, tip) {
  const s = one('SELECT s.*, o.id AS oid, o.name, o.city, o.type, o.privat, o.demo, o.active FROM gr_inscriere_setari s JOIN organizations o ON o.id = s.org_id WHERE s.cod = ?', String(cod || '').slice(0, 40));
  if (!s || !s.active || s.type !== G.tipValid(tip) || !are({ tip: s.type, privat: s.privat })) throw new HttpError(404, 'Linkul de înscriere nu este valid. Cereți-l din nou centrului.');
  if (!s.pornit) throw new HttpError(403, 'Înscrierile online sunt închise acum la acest centru. Îl puteți suna direct.');
  return { id: s.oid, name: s.name, city: s.city, tip: s.type, privat: !!s.privat, demo: !!s.demo, descriere: s.descriere, contact: s.contact };
}
function formular(c) {
  const g = { id: c.id, tip: c.tip, privat: c.privat };
  return {
    centru: { name: c.name, city: c.city || '', descriere: c.descriere, contact: c.contact, tip: c.tip, demo: c.demo },
    programe: programeCuPret(g),
    optionale: H.cluburi(c.id).map((x) => ({ nume: x.nume, descriere: x.descriere, orar: x.orar, varsta: x.varsta, pret: x.pret })),
    luni: luniInainte(12),
    ...(eAS(g) ? { clase: G.CLASE } : { niveluri: NIVELURI_DORITE }),
    jeton: jeton(),
  };
}

/**
 * Cererea familiei. Se iau doar câmpurile de mai jos (orice altceva, de exemplu cnp, data_nasterii, adresa, se ignoră).
 * Câmpul-capcană „site_web” e ascuns pentru oameni: dacă e completat, răspundem ca de obicei, dar nu păstrăm nimic.
 */
function trimite(c, b = {}, ip = '') {
  const g = { id: c.id, tip: c.tip, privat: c.privat };
  if (String(b.site_web || '').trim()) return { cod: codCerere(), capcana: true };
  verificaJeton(b.jeton);
  const prenume = G.nume1(b.prenume, 40);
  const nume = G.nume1(b.nume, 40);
  if (!prenume || !nume) throw new HttpError(400, 'Scrieți prenumele și numele copilului.');
  let varsta = null; let nivel = ''; let clasa = null; let scoala = '';
  if (eAS(g)) {
    if (b.clasa === '' || b.clasa == null) throw new HttpError(400, 'Alegeți clasa copilului.');
    clasa = G.clasaValida(b.clasa);
    scoala = G.nume1(b.scoala, 80);
  } else {
    if (b.varsta === '' || b.varsta == null) throw new HttpError(400, 'Alegeți vârsta copilului.');
    varsta = G.varstaValida(b.varsta);
    nivel = NIVELURI_DORITE[b.nivel] ? b.nivel : '';
  }
  const program = b.program ? String(b.program) : '';
  if (program && !programe(g)[program]) throw new HttpError(400, 'Alegeți unul dintre programele din listă.');
  const luna = String(b.luna_start || '');
  if (!luniInainte(13).includes(luna)) throw new HttpError(400, 'Alegeți luna în care ar începe copilul.');
  const parinte = G.nume1(b.parinte, 80);
  if (parinte.length < 3) throw new HttpError(400, 'Scrieți numele dumneavoastră (al părintelui).');
  const telefon = telefonValid(b.telefon);
  const email = emailValid(b.email);
  if (!telefon && !email) throw new HttpError(400, 'Scrieți un telefon sau o adresă de email, ca centrul să vă poată contacta.');
  const mesaj = G.curat(b.mesaj, MAX_MESAJ + 1);
  if (mesaj.length > MAX_MESAJ) throw new HttpError(400, `Mesajul are cel mult ${MAX_MESAJ} de caractere.`);
  if (/(^|\D)[1-9]\d{12}(\D|$)/.test(mesaj.replace(/[\s.-]/g, ''))) throw new HttpError(400, 'Vă rugăm să nu scrieți CNP-ul în mesaj: centrul nu are nevoie de el pentru această cerere.');
  if (b.acord !== true && b.acord !== 'true' && b.acord !== '1' && b.acord !== 'on') throw new HttpError(400, 'Bifați acordul de a fi contactat de centru, ca să trimiteți cererea.');
  // limitele se numără doar pentru cererile bune (o greșeală de scriere nu consumă din ele)
  limita(`inscriere-ip|${ip}`, MAX_PE_ORA_IP, 60 * 60e3, 'Prea multe cereri de pe această rețea. Mai încercați peste o oră sau sunați centrul.');
  limita(`inscriere-centru|${c.id}`, MAX_PE_ZI_CENTRU, 864e5, 'Centrul a primit foarte multe cereri azi. Mai încercați mâine sau sunați direct.');
  let cod;
  do cod = codCerere(); while (one('SELECT 1 AS x FROM gr_inscrieri WHERE cod = ?', cod));
  const id = Number(run(`INSERT INTO gr_inscrieri (org_id, cod, prenume, nume, varsta, nivel, clasa, scoala, program, luna_start, parinte, telefon, email, mesaj, acord_la)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
  c.id, cod, prenume, nume, varsta, nivel, clasa, scoala, program, luna, parinte, telefon, email, mesaj).lastInsertRowid);
  run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', id, id);
  istoric(id, 'cerere trimisă de familie', '', null);
  log(null, c.id, 'înscriere: cerere nouă de la o familie', { id });
  emailCentru(c, { prenume, program, luna_start: luna });
  emailFamilie(c, { cod, prenume, email, stare: 'noua' }, 'confirmare');
  return { cod };
}

/** 🔎 Pagina stării: doar centrul, starea și mesajul centrului (nimic despre copil sau familie). */
function stare(cod, tip, ip = '') {
  limita(`inscriere-stare|${ip}`, 30, 10 * 60e3, 'Prea multe căutări. Mai încercați peste câteva minute.');
  const r = one('SELECT i.stare, i.mesaj_centru, o.name, o.type FROM gr_inscrieri i JOIN organizations o ON o.id = i.org_id WHERE i.cod = ?', normCod(cod));
  if (!r || r.type !== G.tipValid(tip)) {
    limita(`inscriere-stare-gresit|${ip}`, 15, 60 * 60e3, 'Prea multe coduri greșite. Mai încercați peste o oră.');
    throw new HttpError(404, 'Nu găsim o cerere cu acest cod. Verificați codul primit la trimitere (de forma ABCD-EF23).');
  }
  const [titlu, explicatie] = STARI_FAMILIE[r.stare];
  return { centru: r.name, stare: r.stare, titlu, explicatie, mesaj: r.mesaj_centru || '' };
}

// ---------------------------------------------------------------- ✉️ emailurile
const adresaSite = () => (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');
const baza = (tip) => (tip === 'after_school' ? '/after-school' : '/gradinita');
const SUBSOL_FAMILIE = 'Primiți acest email pentru că ați trimis o cerere de înscriere cu această adresă. Dacă nu vă privește, îl puteți ignora.';
/** Emailurile pleacă fără să încetinească răspunsul; o eroare se notează doar în jurnalul serverului. */
const fara = (p) => Promise.resolve(p).catch((e) => console.error('[înscrieri] email:', e.message));
function emailCentru(c, x) {
  if (c.demo) return;
  const oameni = all(`SELECT DISTINCT u.email FROM org_members m JOIN users u ON u.id = m.user_id
                      WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 AND m.role IN ('director', 'secretariat') ORDER BY u.id LIMIT 5`, c.id);
  if (!oameni.length) return;
  const es = E().esc;
  const titlu = '📝 O cerere nouă de înscriere';
  const detalii = [x.program ? programe(c)[x.program] : '', x.luna_start ? `din ${H.numeLunaRo(x.luna_start)}` : ''].filter(Boolean).join(', ');
  const link = `${adresaSite()}${baza(c.tip)}/inscrieri`;
  const corp = `<p>Bună ziua! ${es(c.name)} a primit o cerere nouă de înscriere din formularul online: <b>${es(x.prenume)}</b>${detalii ? ` (${es(detalii)})` : ''}.</p><p>Datele familiei le vedeți în portal, la „📝 Înscrieri”.</p>`;
  for (const o of oameni) {
    fara(E().trimite({ to: o.email, subject: titlu, html: E().sablon(titlu, corp, link, '📝 Deschide Înscrierile', 'Primiți acest email pentru că lucrați cu înscrierile centrului în sKOOLplay.'),
      text: `${titlu}\n\n${c.name}: ${x.prenume}${detalii ? ` (${detalii})` : ''}.\nDatele familiei le vedeți în portal: ${link}` }));
  }
}
/** Către familie: confirmarea (cu codul) sau starea nouă și mesajul centrului, cu linkul spre pagina stării. */
function emailFamilie(c, r, fel) {
  if (c.demo || !r.email) return;
  const es = E().esc;
  const txt = c.tip === 'after_school' ? (v) => v : laGradinita;
  const link = `${adresaSite()}${baza(c.tip)}/inscriere/stare/${encodeURIComponent(r.cod)}`;
  const [titluStare, explicatie] = STARI_FAMILIE[r.stare] || STARI_FAMILIE.noua;
  const titlu = fel === 'confirmare' ? txt(`📨 Cererea a ajuns la ${c.name}`) : txt(`Cererea de înscriere: ${titluStare.replace(/^\P{L}+/u, '')}`);
  const corp = fel === 'confirmare'
    ? `<p>Bună ziua! Cererea de înscriere pentru <b>${es(r.prenume)}</b> a ajuns la ${es(c.name)}.</p><p>Codul cererii: <b style="font-size:18px;letter-spacing:1px">${es(r.cod)}</b>. Cu el vedeți oricând starea cererii și mesajul centrului.</p><p>${es(txt('Centrul vă contactează în curând, la telefon sau pe email.'))}</p>`
    : `<p>Bună ziua! ${es(c.name)} a schimbat cererea de înscriere pentru <b>${es(r.prenume)}</b>.</p><p><b>${es(txt(titluStare))}</b><br>${es(txt(explicatie))}</p>${r.mesaj_centru ? `<p>${es(txt('Mesajul centrului'))}: ${es(r.mesaj_centru)}</p>` : ''}`;
  const text = fel === 'confirmare'
    ? `Cererea pentru ${r.prenume} a ajuns la ${c.name}. Codul cererii: ${r.cod}.\nStarea cererii: ${link}`
    : `${c.name}: ${txt(titluStare)}. ${txt(explicatie)}${r.mesaj_centru ? `\n${txt('Mesajul centrului')}: ${r.mesaj_centru}` : ''}\nStarea cererii: ${link}`;
  fara(E().trimite({ to: r.email, subject: titlu, html: E().sablon(titlu, corp, link, '🔎 Vezi starea cererii', SUBSOL_FAMILIE), text }));
}

// ---------------------------------------------------------------- portalul: lista și schimbările
function istoric(id, ce, motiv, userId) {
  run('INSERT INTO gr_inscriere_istoric (inscriere_id, ce, motiv, user_id) VALUES (?, ?, ?, ?)', id, ce, motiv || '', userId ?? null);
}
function cerereOut(r, g, ist) {
  return {
    id: r.id, cod: r.cod, stare: r.stare, stare_text: STARI[r.stare], prenume: r.prenume, nume: r.nume,
    ...(eAS(g) ? { clasa: r.clasa, clasa_text: G.CLASE[r.clasa] || '', scoala: r.scoala } : { varsta: r.varsta, nivel: r.nivel, nivel_text: NIVELURI_DORITE[r.nivel] || '' }),
    program: r.program, program_text: programe(g)[r.program] || '', luna_start: r.luna_start,
    parinte: r.parinte, telefon: r.telefon, email: r.email, mesaj: r.mesaj, nota: r.nota, mesaj_centru: r.mesaj_centru,
    ordine: r.ordine, grupa_id: r.grupa_id, grupa: r.grupa || '', copil_id: r.copil_id, created_at: r.created_at, inchis_la: r.inchis_la, se_sterge_la: r.se_sterge_la || null,
    istoric: (ist.get(r.id) || []).map((x) => ({ ce: x.ce, motiv: x.motiv, de: x.de || '', at: x.at })),
  };
}
function lista(g) {
  curata();
  const randuri = all(`SELECT i.*, gr.nume AS grupa, ${STERGE_LA} AS se_sterge_la FROM gr_inscrieri i LEFT JOIN gr_grupe gr ON gr.id = i.grupa_id WHERE i.org_id = ?
                       ORDER BY CASE i.stare WHEN 'noua' THEN 0 WHEN 'contactata' THEN 1 WHEN 'asteptare' THEN 2 WHEN 'acceptata' THEN 3 ELSE 4 END, i.ordine, i.id LIMIT 1000`, g.id);
  const ist = new Map();
  if (randuri.length) {
    for (const x of all(`SELECT h.*, u.name AS de FROM gr_inscriere_istoric h JOIN gr_inscrieri i ON i.id = h.inscriere_id LEFT JOIN users u ON u.id = h.user_id WHERE i.org_id = ? ORDER BY h.id`, g.id)) {
      if (!ist.has(x.inscriere_id)) ist.set(x.inscriere_id, []);
      ist.get(x.inscriere_id).push(x);
    }
  }
  const s = setari(g.id);
  const cereri = randuri.map((r) => cerereOut(r, g, ist));
  const asteptare = cereri.filter((c) => c.stare === 'asteptare').sort((a, b) => a.ordine - b.ordine || a.id - b.id);
  asteptare.forEach((c, i) => { c.loc = i + 1; });
  return {
    setari: { pornit: s.pornit, cod: s.cod, descriere: s.descriere, contact: s.contact, locuri_program: s.locuri_program },
    cereri, stari: STARI, programe: programe(g), niveluri: eAS(g) ? null : NIVELURI_DORITE, clase: eAS(g) ? G.CLASE : null,
    locuri: locuri(g), luni_pastrare: LUNI_PASTRARE,
  };
}
function cerere(g, id) {
  const r = one('SELECT * FROM gr_inscrieri WHERE id = ? AND org_id = ?', Number(id), g.id);
  if (!r) throw new HttpError(404, 'Cererea nu există (sau a fost ștearsă).');
  return r;
}
/** Starea, notița internă și mesajul pentru familie. „Acceptată” se pune doar cu „✓ Acceptă” (face copilul în grupă). */
function schimba(user, g, id, b = {}) {
  const r = cerere(g, id);
  let deAnuntat = false; // ✉️ familia primește un email la o stare nouă sau la un mesaj nou
  if ('stare' in b && b.stare !== r.stare) {
    if (!STARI[b.stare]) throw new HttpError(400, 'Starea nu e cunoscută.');
    if (b.stare === 'acceptata') throw new HttpError(400, 'Ca să primiți copilul, apăsați „✓ Acceptă” și alegeți grupa.');
    if (r.stare === 'acceptata') throw new HttpError(409, 'Cererea e acceptată: copilul e deja în grupă. Dacă nu mai vine, îl scoateți din grupă.');
    run("UPDATE gr_inscrieri SET stare = ?, inchis_la = CASE WHEN ? THEN datetime('now') ELSE NULL END, actualizat_la = datetime('now') WHERE id = ?", b.stare, INCHISE.includes(b.stare) ? 1 : 0, r.id);
    // pe lista de așteptare, ordinea e cea a cererilor (data trimiterii): cine intră (sau revine) pe listă nu sare peste ceilalți
    if (b.stare === 'asteptare') reaseazaDupaData(g, r.id);
    istoric(r.id, `starea: ${STARI[b.stare]}`, G.nume1(b.motiv, 200), user.id);
    deAnuntat = true;
  }
  if ('nota' in b) {
    const n = G.curat(b.nota, 1001);
    if (n.length > 1000) throw new HttpError(400, 'Notița are cel mult 1000 de caractere.');
    run("UPDATE gr_inscrieri SET nota = ?, actualizat_la = datetime('now') WHERE id = ?", n, r.id);
  }
  if ('mesaj_centru' in b) {
    const m = G.curat(b.mesaj_centru, 501);
    if (m.length > 500) throw new HttpError(400, 'Mesajul pentru familie are cel mult 500 de caractere.');
    run("UPDATE gr_inscrieri SET mesaj_centru = ?, actualizat_la = datetime('now') WHERE id = ?", m, r.id);
    if (m !== r.mesaj_centru) { istoric(r.id, 'mesaj pentru familie', '', user.id); if (m) deAnuntat = true; }
  }
  log(user.id, g.id, 'înscriere: cerere schimbată', { id: r.id, stare: b.stare || undefined });
  if (deAnuntat) emailFamilie(centruOrg(g), one('SELECT * FROM gr_inscrieri WHERE id = ?', r.id), 'stare');
}
/** O cerere care (re)intră pe listă își ia locul după data trimiterii, între celelalte (nu la coadă, nu în față). */
function reaseazaDupaData(g, id) {
  const r = one('SELECT created_at, id FROM gr_inscrieri WHERE id = ?', id);
  const altele = "org_id = ? AND stare = 'asteptare' AND id != ?";
  const dupa = one(`SELECT MIN(ordine) AS o FROM gr_inscrieri WHERE ${altele} AND (created_at > ? OR (created_at = ? AND id > ?))`, g.id, id, r.created_at, r.created_at, id).o;
  if (dupa == null) {
    const max = one(`SELECT MAX(ordine) AS o FROM gr_inscrieri WHERE ${altele}`, g.id, id).o;
    return run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', (max ?? 0) + 1, id);
  }
  const inainte = one(`SELECT MAX(ordine) AS o FROM gr_inscrieri WHERE ${altele} AND ordine < ?`, g.id, id, dupa).o;
  run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', inainte == null ? dupa - 1 : (inainte + dupa) / 2, id);
}
/** ↕️ Directorul mută o cerere pe lista de așteptare, cu motivul (rămâne în istoricul cererii și în jurnal). */
function muta(user, g, id, b = {}) {
  const r = cerere(g, id);
  if (r.stare !== 'asteptare') throw new HttpError(400, 'Doar cererile de pe lista de așteptare se mută.');
  const motiv = G.nume1(b.motiv, 200);
  if (motiv.length < 3) throw new HttpError(400, 'Scrieți motivul mutării (de exemplu: are un frate în grupă).');
  const sus = b.directie === 'sus';
  const vecin = one(`SELECT id, ordine FROM gr_inscrieri WHERE org_id = ? AND stare = 'asteptare' AND id != ? AND ${sus ? '(ordine < ? OR (ordine = ? AND id < ?))' : '(ordine > ? OR (ordine = ? AND id > ?))'}
                     ORDER BY ordine ${sus ? 'DESC' : 'ASC'}, id ${sus ? 'DESC' : 'ASC'} LIMIT 1`, g.id, r.id, r.ordine, r.ordine, r.id);
  if (!vecin) throw new HttpError(400, sus ? 'Cererea e deja prima pe listă.' : 'Cererea e deja ultima pe listă.');
  tx(() => {
    const [a, c] = vecin.ordine === r.ordine ? [r.ordine + (sus ? -0.5 : 0.5), vecin.ordine] : [vecin.ordine, r.ordine];
    run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', a, r.id);
    run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', c, vecin.id);
  });
  istoric(r.id, sus ? 'mutată mai sus pe lista de așteptare' : 'mutată mai jos pe lista de așteptare', motiv, user.id);
  log(user.id, g.id, 'înscriere: ordinea listei de așteptare schimbată', { id: r.id, directie: sus ? 'sus' : 'jos', motiv });
}
/** ✓ Acceptă: copilul intră în grupa aleasă (nume, vârsta sau clasa și școala, programul). Fără cont pentru familie. */
function accepta(user, g, id, b = {}) {
  const r = cerere(g, id);
  if (r.stare === 'acceptata') throw new HttpError(409, 'Cererea e deja acceptată.');
  const gr = G.grupa(user, g, b.grupa_id);
  if (gr.locuri != null) {
    const n = one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', gr.id).n;
    if (n >= gr.locuri && !b.peste_locuri) throw new HttpError(409, `Grupa „${gr.nume}” are toate locurile ocupate (${n} din ${gr.locuri}). Alegeți altă grupă, măriți numărul de locuri sau treceți cererea pe lista de așteptare.`);
  }
  const copil = tx(() => {
    const c = G.adaugaCopil(g, gr, { prenume: r.prenume, nume: r.nume, varsta: r.varsta, clasa: r.clasa, scoala: r.scoala });
    if (r.program && programe(g)[r.program] && (eAS(g) || r.program !== gr.program)) H.scutire(g, c.id, { program: r.program });
    run("UPDATE gr_inscrieri SET stare = 'acceptata', grupa_id = ?, copil_id = ?, inchis_la = datetime('now'), actualizat_la = datetime('now') WHERE id = ?", gr.id, c.id, r.id);
    if ('mesaj_centru' in b) run('UPDATE gr_inscrieri SET mesaj_centru = ? WHERE id = ?', G.curat(b.mesaj_centru, 500), r.id);
    istoric(r.id, `acceptată: în grupa ${gr.nume}`, '', user.id);
    return c;
  });
  log(user.id, g.id, 'înscriere: cerere acceptată, copil adăugat în grupă', { id: r.id, grupa: gr.nume });
  emailFamilie(centruOrg(g), one('SELECT * FROM gr_inscrieri WHERE id = ?', r.id), 'stare');
  return { copil: G.copilOut(copil, false, g.tip), grupa: { id: gr.id, nume: gr.nume } };
}
function sterge(user, g, id) {
  const r = cerere(g, id);
  run('DELETE FROM gr_inscrieri WHERE id = ?', r.id);
  log(user.id, g.id, 'înscriere: cerere ștearsă', { id: r.id });
}

/**
 * 🧹 Păstrarea (Flavian, 01.01.2027): o cerere închisă (acceptată, respinsă, retrasă) se șterge la 6 luni de la închidere;
 * una rămasă deschisă (nouă, contactată, pe lista de așteptare) la 6 luni de la trimitere. Rulează la 12 ore și la fiecare
 * deschidere a listei. Copiii acceptați rămân în grupă (cererea nu mai trebuie).
 */
function curata() {
  const inchise = run(`DELETE FROM gr_inscrieri WHERE stare IN ('acceptata','respinsa','retrasa') AND inchis_la IS NOT NULL AND inchis_la < datetime('now', '-${LUNI_PASTRARE} months')`).changes;
  const deschise = run(`DELETE FROM gr_inscrieri WHERE stare IN ('noua','contactata','asteptare') AND created_at < datetime('now', '-${LUNI_PASTRARE} months')`).changes;
  return inchise + deschise;
}

/** Câte cereri noi are centrul (prima pagină a portalului). */
const noi = (g) => (are(g) ? one("SELECT COUNT(*) AS n FROM gr_inscrieri WHERE org_id = ? AND stare = 'noua'", g.id).n : 0);

// ---------------------------------------------------------------- 🧪 after-school-ul demo: înscrierile pornite, 6 cereri, lista de așteptare
// Numele sunt inventate. Grupa CP–II e plină (de aceea lista de așteptare); cererea acceptată e a unui copil din grupă.
function demo(org, grupe, acceptat) {
  run('DELETE FROM gr_inscrieri WHERE org_id = ?', org.id);
  run('DELETE FROM gr_inscriere_setari WHERE org_id = ?', org.id);
  run('INSERT INTO gr_inscriere_setari (org_id, pornit, cod, descriere, contact, locuri_json) VALUES (?, 1, ?, ?, ?, ?)', org.id, codLink(),
    'After-school pentru clasele CP–IV, la 5 minute de școlile din cartier: luăm copiii de la școală, prânz cald, teme cu animatorii, apoi joacă și opționale. Program de luni până vineri, 12–18.',
    '0700 000 000 (număr inventat) · luni–vineri, 9–18', JSON.stringify({ complet: 18, scurt: 4 }));
  if (grupe[0]) run('UPDATE gr_grupe SET locuri = 12 WHERE id = ?', grupe[0]);
  if (grupe[1]) run('UPDATE gr_grupe SET locuri = 14 WHERE id = ?', grupe[1]);
  const luni = luniInainte(12);
  const CERERI = [
    { stare: 'noua', prenume: 'Iris', nume: 'Damian', clasa: 1, scoala: 'Școala Gimnazială nr. 3 (demo)', program: 'complet', luna: luni[1], parinte: 'Oana Damian', telefon: '0700000101', email: '', mesaj: 'Ne mutăm în cartier din luna viitoare. Ne-ar trebui și prânzul.', ore: 3 },
    { stare: 'contactata', prenume: 'Ilie', nume: 'Neagu', clasa: 3, scoala: 'Școala Gimnazială „Mihai Eminescu” (demo)', program: 'complet', luna: luni[1], parinte: 'Mihai Neagu', telefon: '0700000102', email: 'mihai.neagu@exemplu.demo', mesaj: '', ore: 5 * 24,
      nota: 'Am vorbit la telefon. Vin joi la 17:00 la o vizită.', mesaj_centru: 'Vă așteptăm joi la ora 17:00 pentru o vizită.' },
    { stare: 'asteptare', prenume: 'Sara', nume: 'Matei', clasa: 2, scoala: 'Școala Gimnazială nr. 3 (demo)', program: 'complet', luna: luni[0], parinte: 'Laura Matei', telefon: '0700000103', email: '', mesaj: 'Are un frate la grădinița din apropiere.', ore: 20 * 24,
      mesaj_centru: 'Grupa CP–II este plină acum. Vă sunăm când se eliberează un loc.' },
    { stare: 'asteptare', prenume: 'Dan', nume: 'Popovici', clasa: 1, scoala: 'Școala Gimnazială nr. 3 (demo)', program: 'scurt', luna: luni[1], parinte: 'Ioana Popovici', telefon: '', email: 'ioana.popovici@exemplu.demo', mesaj: '', ore: 12 * 24 },
    { stare: 'respinsa', prenume: 'Vera', nume: 'Lazăr', clasa: 4, scoala: 'Școala Gimnazială „Mihai Eminescu” (demo)', program: 'teme', luna: luni[0], parinte: 'Paul Lazăr', telefon: '0700000105', email: '', mesaj: 'Căutăm program doar sâmbăta.', ore: 9 * 24,
      nota: 'Sâmbăta nu avem program.', mesaj_centru: 'Din păcate, sâmbăta nu avem program. Vă mulțumim!' },
  ];
  if (acceptat) CERERI.push({ stare: 'acceptata', prenume: acceptat.prenume, nume: acceptat.nume, clasa: acceptat.clasa, scoala: acceptat.scoala, program: 'complet', luna: luni[0], parinte: `Elena ${acceptat.nume}`, telefon: '0700000106', email: '', mesaj: '', ore: 25 * 24,
    mesaj_centru: 'Bine ați venit! Linkul paginii familiei vi-l dăm la recepție.', grupa_id: acceptat.grupa_id, copil_id: acceptat.id });
  for (const c of CERERI) {
    const id = Number(run(`INSERT INTO gr_inscrieri (org_id, cod, stare, prenume, nume, clasa, scoala, program, luna_start, parinte, telefon, email, mesaj, acord_la, nota, mesaj_centru, grupa_id, copil_id, created_at, inchis_la)
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', ?), ?, ?, ?, ?, datetime('now', ?), ${INCHISE.includes(c.stare) ? "datetime('now', ?)" : '?'})`,
    org.id, codCerere(), c.stare, c.prenume, c.nume, c.clasa, c.scoala, c.program, c.luna, c.parinte, c.telefon, c.email, c.mesaj, `-${c.ore} hours`, c.nota || '', c.mesaj_centru || '', c.grupa_id || null, c.copil_id || null,
    `-${c.ore} hours`, INCHISE.includes(c.stare) ? `-${Math.max(1, Math.round(c.ore / 2))} hours` : null).lastInsertRowid);
    run('UPDATE gr_inscrieri SET ordine = ? WHERE id = ?', id, id);
    run("INSERT INTO gr_inscriere_istoric (inscriere_id, ce, at) VALUES (?, 'cerere trimisă de familie', datetime('now', ?))", id, `-${c.ore} hours`);
    if (c.stare !== 'noua') run("INSERT INTO gr_inscriere_istoric (inscriere_id, ce, at) VALUES (?, ?, datetime('now', ?))", id, c.stare === 'acceptata' ? `acceptată: în grupa ${one('SELECT nume FROM gr_grupe WHERE id = ?', c.grupa_id)?.nume || ''}` : `starea: ${STARI[c.stare]}`, `-${Math.max(1, Math.round(c.ore / 2))} hours`);
  }
  return setari(org.id);
}

module.exports = {
  laGradinita, STARI, STARI_FAMILIE, LUNI_PASTRARE, MIN_SECUNDE, NIVELURI_DORITE, are, cuInscrieri, setari, salveazaSetari, linkNou, locuri, programeCuPret,
  centruDupaCod, formular, trimite, stare, lista, schimba, muta, accepta, sterge, curata, noi, demo, jeton, codCerere, normCod, luniInainte,
};
