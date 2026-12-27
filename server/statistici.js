'use strict';
// 📊 Statisticile de utilizare pentru panoul platformei (cerut de Flavian, 27.12.2026): ce secțiuni se folosesc cel mai
// mult, în fiecare produs (școala, aplicația de acasă, Acasă 3–6 ani, grădinița), și ofertele Premium pentru fiecare familie
// (când le-a văzut, când a apăsat, dacă a început plata).
// Ce păstrăm: numărări pe zi și secțiune; pentru „utilizatori unici” un cod scurt (hash) al contului, pe zi, fără nume sau
// email; totul mai vechi de 120 de zile se șterge. Ofertele Premium sunt pe contul de părinte (aceleași date pe care
// administratorul le vede deja la „Familii”). Copiii nu sunt urmăriți separat: un copil e numărat prin contul familiei.
const crypto = require('node:crypto');
const { db, all, one, run } = require('./db');

db.exec(`
CREATE TABLE IF NOT EXISTS stat_sectiuni (
  zi         TEXT NOT NULL,
  produs     TEXT NOT NULL,
  sectiune   TEXT NOT NULL,
  deschideri INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (zi, produs, sectiune)
);
CREATE TABLE IF NOT EXISTS stat_unici (
  zi       TEXT NOT NULL,
  produs   TEXT NOT NULL,
  sectiune TEXT NOT NULL,
  cine     TEXT NOT NULL,
  PRIMARY KEY (zi, produs, sectiune, cine)
);
CREATE TABLE IF NOT EXISTS stat_premium (
  parent_id INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  carlig    TEXT NOT NULL,
  zi        TEXT NOT NULL,
  vazut     INTEGER NOT NULL DEFAULT 0,
  apasat    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (parent_id, carlig, zi)
);
CREATE INDEX IF NOT EXISTS idx_stat_premium_zi ON stat_premium(zi);
`);

const PRODUSE = { scoala: '🏫 Școala (portalul profesorilor)', familie: '👪 Aplicația de acasă (CP–IV)', mici: '🧸 Acasă 3–6 ani', gradinita: '🧸 Portalul grădiniței', after_school: '🎒 Portalul after-school-ului' };
/** Locurile unde o familie vede o ofertă Premium (doar părintele: copilului nu i se vinde nimic). */
const CARLIGE = {
  timp_gata: 'Fereastra „Vrei să petreci mai mult timp?” (s-au terminat minutele gratuite)',
  card_plan: 'Cardul „⭐ Planul dumneavoastră” din zona părintelui',
  centru_cod: 'Cod sau link de la un centru (after-school) folosit în aplicația pentru familii',
  mici_setari: 'Cardul Premium din setările celor mici (3–6 ani)',
  mici_noapte: 'Povestea de noapte refuzată (cei mici, fără Premium)',
  plata: 'A început plata (a ales lunar sau anual)',
};
const ZILE_PASTRATE = 120;

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const cod = (s) => crypto.createHash('sha256').update(`${process.env.STAT_SARE || 'skoolplay'}|${s}`).digest('base64url').slice(0, 12);
const SECTIUNE = /^[a-z0-9][a-z0-9/:_-]{0,59}$/;

// aceeași persoană în aceeași secțiune se numără o dată la 10 minute (paginile care se reîncarcă singure nu umflă cifrele)
const vazutRecent = new Map();
const PAUZA = 10 * 60e3;

/** O deschidere a unei secțiuni: produsul, secțiunea (de forma „sah” sau „/clasa/:id/teme”) și cine (u12, p34). */
function sectiune(produs, sectiune, cine) {
  if (!PRODUSE[produs] || !SECTIUNE.test(String(sectiune || '')) || !cine) return false;
  const cheie = `${cine}|${produs}|${sectiune}`;
  const acum = Date.now();
  if (acum - (vazutRecent.get(cheie) || 0) < PAUZA) return false;
  if (vazutRecent.size > 50000) vazutRecent.clear();
  vazutRecent.set(cheie, acum);
  const zi = azi();
  try {
    run('INSERT INTO stat_sectiuni (zi, produs, sectiune, deschideri) VALUES (?, ?, ?, 1) ON CONFLICT (zi, produs, sectiune) DO UPDATE SET deschideri = deschideri + 1', zi, produs, sectiune);
    run('INSERT OR IGNORE INTO stat_unici (zi, produs, sectiune, cine) VALUES (?, ?, ?, ?)', zi, produs, sectiune, cod(cine));
    run("INSERT OR IGNORE INTO stat_unici (zi, produs, sectiune, cine) VALUES (?, ?, '*', ?)", zi, produs, cod(cine)); // cei activi în produs, pe zi
  } catch (e) {
    console.error('Statisticile:', e.message);
  }
  return true;
}

/** O ofertă Premium văzută sau apăsată de o familie. */
function premium(parentId, carlig, ce = 'vazut') {
  if (!parentId || !CARLIGE[carlig] || !['vazut', 'apasat'].includes(ce)) return false;
  run(`INSERT INTO stat_premium (parent_id, carlig, zi, ${ce}) VALUES (?, ?, ?, 1) ON CONFLICT (parent_id, carlig, zi) DO UPDATE SET ${ce} = ${ce} + 1`, parentId, carlig, azi());
  return true;
}

/**
 * Pentru rutele aplicației de acasă și ale grădiniței: după fiecare GET reușit, secțiunea (partea din adresă de după copil,
 * respectiv după grădiniță). Cererile care se repetă singure (timpul, notificările, starea) nu se numără.
 */
const ZGOMOT = /^(eu|timp|timp-bonus|notificari|push|stare|noapte|voce\.mp3|setari|prieteni|chat|google|resetare|p)$/;
function urmareste(produs) {
  return (req, res, next) => {
    if (req.method !== 'GET') return next();
    res.on('finish', () => {
      if (res.statusCode >= 400) return;
      const parti = req.originalUrl.split('?')[0].split('/').filter(Boolean).slice(2); // fără „api/familie”
      let p = produs;
      let s;
      if (produs === 'familie') {
        if (parti[0] === 'copii' && parti[2]) s = parti[2];
        else if (parti[0] !== 'copii') s = parti[0];
        if (s === 'mici') { p = 'mici'; s = 'acasa'; } // ecranul celor mici (starea lui)
      } else if (produs === 'gradinita' || produs === 'after_school') {
        if (!/^\d+$/.test(parti[0] || '')) return; // eu, demo, pagina părintelui
        s = parti[1] === 'grupe' ? (parti[3] || 'grupa') : (parti[1] || 'acasa');
      }
      if (!s || ZGOMOT.test(s)) return;
      const cine = req.user ? `u${req.user.id}` : req.parinte ? `p${req.parinte.id}` : null;
      sectiune(p, s.toLowerCase().slice(0, 40), cine);
    });
    next();
  };
}

function curata() {
  const de = new Date(Date.now() - ZILE_PASTRATE * 864e5).toISOString().slice(0, 10);
  run('DELETE FROM stat_sectiuni WHERE zi < ?', de);
  run('DELETE FROM stat_unici WHERE zi < ?', de);
  run('DELETE FROM stat_premium WHERE zi < ?', de);
}

/** Raportul pentru panoul platformei, pe ultimele `zile` zile. */
function raport(zile = 30) {
  zile = Math.min(120, Math.max(1, Number(zile) || 30));
  const de = new Date(Date.now() - (zile - 1) * 864e5).toISOString().slice(0, 10);
  const produse = Object.entries(PRODUSE).map(([id, nume]) => {
    const sectiuni = all(
      `SELECT s.sectiune, SUM(s.deschideri) AS deschideri,
         (SELECT COUNT(DISTINCT u.cine) FROM stat_unici u WHERE u.produs = s.produs AND u.sectiune = s.sectiune AND u.zi >= ?) AS unici
       FROM stat_sectiuni s WHERE s.produs = ? AND s.zi >= ? GROUP BY s.sectiune ORDER BY deschideri DESC LIMIT 40`,
      de, id, de,
    );
    const pe_zile = all("SELECT zi, COUNT(*) AS activi FROM stat_unici WHERE produs = ? AND sectiune = '*' AND zi >= ? GROUP BY zi ORDER BY zi", id, de);
    const activi = one("SELECT COUNT(DISTINCT cine) AS n FROM stat_unici WHERE produs = ? AND sectiune = '*' AND zi >= ?", id, de).n;
    return { id, nume, activi, deschideri: sectiuni.reduce((n, x) => n + x.deschideri, 0), sectiuni, pe_zile };
  });
  const carlige = Object.entries(CARLIGE).map(([id, nume]) => {
    const r = one('SELECT COALESCE(SUM(vazut), 0) AS vazut, COALESCE(SUM(apasat), 0) AS apasat, COUNT(DISTINCT parent_id) AS familii FROM stat_premium WHERE carlig = ? AND zi >= ?', id, de);
    // familii care au Premium acum, dintre cele care au văzut oferta în perioadă
    const premium_acum = one("SELECT COUNT(DISTINCT s.parent_id) AS n FROM stat_premium s JOIN parents p ON p.id = s.parent_id WHERE s.carlig = ? AND s.zi >= ? AND p.premium_until > datetime('now')", id, de).n;
    return { id, nume, ...r, premium_acum };
  });
  const familii = all(
    `SELECT p.id, p.email, p.name, p.premium_until, MIN(s.zi) AS prima, MAX(s.zi) AS ultima,
       SUM(s.vazut) AS vazut, SUM(s.apasat) AS apasat,
       SUM(CASE WHEN s.carlig = 'plata' THEN s.apasat ELSE 0 END) AS plati,
       GROUP_CONCAT(DISTINCT s.carlig) AS carlige
     FROM stat_premium s JOIN parents p ON p.id = s.parent_id WHERE s.zi >= ?
     GROUP BY p.id ORDER BY (SUM(s.apasat) * 3 + SUM(s.vazut)) DESC LIMIT 100`,
    de,
  ).map((f) => ({ ...f, carlige: String(f.carlige || '').split(',').filter(Boolean), premium: !!(f.premium_until && f.premium_until > new Date().toISOString()) }));
  return { zile, de, produse, carlige, familii, nume_carlige: CARLIGE };
}

module.exports = { PRODUSE, CARLIGE, sectiune, premium, urmareste, raport, curata, cod };
