'use strict';
// Setările de siguranță și de accesibilitate ale unui copil, puse de părinte în zona părintelui (cu PIN).
// Implicit sunt alese după vârstă, ca recomandările din analiza psihologică:
// - (liga săptămânală a fost scoasă pe 29.12.2026: fără clasamente; coloana `liga` rămâne în tabelă, nefolosită);
// - fără cronometru: implicit la pregătitoare și clasa I; părintele îl poate porni pentru orice copil
//   (dislexie, ADHD, anxietate) sau îl poate opri;
// - limita pe zi: aleasă de părinte (și la Premium); la contul gratuit nu poate trece de limita contului;
// - scris pentru dislexie, contrast mare, voce mai lentă: pentru copiii care au nevoie;
// - 🎤 repetarea la microfon (limbile străine): pornită implicit; vocea copilului e ascultată doar pe dispozitiv
//   (nu se înregistrează și nu ajunge la server), iar părintele o poate opri.
const { one, run, db } = require('./db');

db.exec(`CREATE TABLE IF NOT EXISTS setari_copil (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  liga        INTEGER NOT NULL DEFAULT 0, -- veche (liga scoasă), nefolosită
  fara_timp   INTEGER,              -- NULL = după clasă (CP și clasa I fără cronometru); 0/1 = ales de părinte
  limita_min  INTEGER,              -- NULL = implicit (contul gratuit: limita contului; Premium: fără limită); 0 = fără limită
  dislexie    INTEGER NOT NULL DEFAULT 0,
  contrast    INTEGER NOT NULL DEFAULT 0,
  voce_lenta  INTEGER NOT NULL DEFAULT 0,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
)`);

// „Toate jocurile deschise”: părintele poate sări peste deblocarea treptată din Cufărul cu jocuri
{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  if (col.length && !col.includes('toate_jocurile')) db.exec('ALTER TABLE setari_copil ADD COLUMN toate_jocurile INTEGER NOT NULL DEFAULT 0');
}
// 🌙 Ora de culcare: de la ora aleasă până dimineața (ora de trezire), aplicația copilului se închide singură
{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  if (col.length && !col.includes('culcare')) db.exec('ALTER TABLE setari_copil ADD COLUMN culcare TEXT'); // 'HH:MM' sau NULL (oprită)
  if (col.length && !col.includes('trezire')) db.exec('ALTER TABLE setari_copil ADD COLUMN trezire TEXT');
}
// 🎤 Repetarea la microfon („Repetă după mine”, la limbile străine): pornită implicit
{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  if (col.length && !col.includes('microfon')) db.exec('ALTER TABLE setari_copil ADD COLUMN microfon INTEGER NOT NULL DEFAULT 1');
  // 🌐 jocul în direct cu prietenii (camerele din Lumea Cuburilor / Orașul sKOOLplay / Bătălia Culorilor, duelul live, șahul live): pornit implicit
  if (col.length && !col.includes('online')) db.exec('ALTER TABLE setari_copil ADD COLUMN online INTEGER NOT NULL DEFAULT 1');
}
// 🧩 Profilul de sprijin acasă (aceleași comutatoare ca la școală, public/js/sprijin-reguli.mjs), pus de părinte doar
// pentru copilul care NU e legat de o clasă. La copilul legat, le pune învățătorul (server/sprijin.js) și părintele
// doar le vede. „Fără grabă” și „Scris ușor de citit” sunt chiar `fara_timp` și `dislexie` de mai sus.
{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  for (const c of ['timp_prelungit', 'variante_putine', 'citite_kooli', 'tema_usoara'])
    if (col.length && !col.includes(c)) db.exec(`ALTER TABLE setari_copil ADD COLUMN ${c} INTEGER NOT NULL DEFAULT 0`);
}
const SPRIJIN_ACASA = ['timp_prelungit', 'variante_putine', 'citite_kooli', 'tema_usoara'];
// câte povești de noapte bună a ascultat copilul în noaptea asta (după ora de culcare): cel mult POVESTI_NOAPTE
db.exec(`CREATE TABLE IF NOT EXISTS noapte_povesti (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  noapte     TEXT NOT NULL,            -- ziua în care a început noaptea (YYYY-MM-DD)
  n          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, noapte)
)`);
const POVESTI_NOAPTE = 3;
const CULCARE_OPT = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
const TREZIRE_OPT = ['06:00', '06:30', '07:00', '07:30', '08:00'];
const TREZIRE_IMPLICIT = '07:00';
const ORA = /^([01]\d|2[0-3]):[0-5]\d$/;
/** Ora de acum în România, „HH:MM” (ORA_ACUM o fixează în teste). */
const oraRo = (d = new Date()) => process.env.ORA_ACUM || new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d);
/** E ora de somn pentru copil? Întoarce { culcare, trezire } sau null. */
function noapte(studentId, acum = oraRo()) {
  const r = one('SELECT culcare, trezire FROM setari_copil WHERE student_id = ?', studentId);
  if (!r?.culcare) return null;
  const tr = r.trezire || TREZIRE_IMPLICIT;
  // fereastra trece de miezul nopții (20:30 → 07:00); dacă cineva alege culcarea după trezire, tot așa o citim
  const inFereastra = r.culcare > tr ? acum >= r.culcare || acum < tr : acum >= r.culcare && acum < tr;
  if (!inFereastra) return null;
  const cheie = cheieNoapte(acum, tr);
  const n = one('SELECT n FROM noapte_povesti WHERE student_id = ? AND noapte = ?', studentId, cheie)?.n || 0;
  return { culcare: r.culcare, trezire: tr, povesti: n, max_povesti: POVESTI_NOAPTE };
}
/** Noaptea de după 20:30 și dimineața dinainte de trezire sunt aceeași noapte: o numim după ziua în care a început. */
function cheieNoapte(acum, trezire) {
  const zi = require('./familie').ziRo();
  if (acum >= trezire) return zi;
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
/** O poveste de noapte bună terminată: dacă e noaptea copilului, o numărăm. */
function povesteNoapte(studentId) {
  const n = noapte(studentId);
  if (!n) return null;
  run('INSERT INTO noapte_povesti (student_id, noapte, n) VALUES (?, ?, 1) ON CONFLICT (student_id, noapte) DO UPDATE SET n = n + 1', studentId, cheieNoapte(oraRo(), n.trezire));
  return noapte(studentId);
}

// minutele pe care le poate alege părintele; 0 = fără limită (doar cu Premium)
const LIMITE_MIN = [10, 15, 20, 30, 45, 60, 0];
/** Recomandarea pentru timpul pe zi, după clasă (0 = pregătitoare). */
const recomandare = (grade) => (grade <= 1 ? '15–20 de minute' : grade === 2 ? '20–30 de minute' : '30–45 de minute');

const bool = (v) => (v === true || v === 1 || v === '1' ? 1 : v === false || v === 0 || v === '0' ? 0 : undefined);

/** Ce a ales părintele (fără valorile implicite). */
function alese(studentId) {
  const r = one('SELECT * FROM setari_copil WHERE student_id = ?', studentId);
  return {
    fara_timp: r?.fara_timp ?? null,
    limita_min: r?.limita_min ?? null,
    dislexie: r?.dislexie ?? 0,
    contrast: r?.contrast ?? 0,
    voce_lenta: r?.voce_lenta ?? 0,
    toate_jocurile: r?.toate_jocurile ?? 0,
    microfon: r?.microfon ?? 1,
    online: r?.online ?? 1,
    culcare: r?.culcare ?? null,
    trezire: r?.trezire ?? TREZIRE_IMPLICIT,
    timp_prelungit: [15, 20].includes(r?.timp_prelungit) ? r.timp_prelungit : 0,
    variante_putine: r?.variante_putine ?? 0,
    citite_kooli: r?.citite_kooli ?? 0,
    tema_usoara: r?.tema_usoara ?? 0,
  };
}

/**
 * Setările de folosit pentru copil (cu valorile implicite după clasă).
 * grade: clasa copilului (0 = pregătitoare).
 */
function pentru(studentId, grade = 1) {
  const a = alese(studentId);
  const g = Number(grade) || 0;
  // 🧩 copilul legat de o clasă: profilul de sprijin îl pune învățătorul (ce a pornit el rămâne pornit și acasă)
  const Sp = require('./sprijin');
  const { legat, scoala: sc, etichete } = Sp.pentruAcasa(studentId);
  const sp = legat ? sc || Sp.R.curat({}) : { timp_prelungit: a.timp_prelungit, variante_putine: a.variante_putine, citite_kooli: a.citite_kooli, tema_usoara: a.tema_usoara };
  return {
    fara_timp: legat && sc?.fara_graba ? true : a.fara_timp == null ? g <= 1 : !!a.fara_timp,
    fara_timp_ales: a.fara_timp, // null = după clasă
    limita_min: a.limita_min,
    dislexie: !!a.dislexie || !!(legat && sc?.scris_usor),
    timp_prelungit: Sp.R.factorTimp(sp), // 1, 1,5 sau 2: unde rămâne cronometrul
    variante_putine: !!sp.variante_putine,
    citite_kooli: !!sp.citite_kooli,
    tema_usoara: !!sp.tema_usoara,
    // pentru zona părintelui: cine hotărăște profilul de sprijin și ce a pornit învățătorul
    sprijin: { legat, de_la_scoala: etichete, scoala: legat ? sc || null : null },
    contrast: !!a.contrast,
    voce_lenta: !!a.voce_lenta,
    toate_jocurile: !!a.toate_jocurile,
    microfon: !!a.microfon,
    online: !!a.online,
    culcare: a.culcare,
    trezire: a.trezire,
    recomandare: recomandare(g),
  };
}

/** Salvează ce a ales părintele; câmpurile lipsă rămân cum erau. */
function salveaza(studentId, b = {}) {
  run('INSERT INTO setari_copil (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', studentId);
  const sets = [];
  const vals = [];
  for (const c of ['dislexie', 'contrast', 'voce_lenta', 'toate_jocurile', 'microfon', 'online', 'variante_putine', 'citite_kooli', 'tema_usoara']) {
    const v = bool(b[c]);
    if (v !== undefined) { sets.push(`${c} = ?`); vals.push(v); }
  }
  if ('timp_prelungit' in b) {
    const n = b.timp_prelungit == null || b.timp_prelungit === false ? 0 : Number(b.timp_prelungit);
    if ([0, 15, 20].includes(n)) { sets.push('timp_prelungit = ?'); vals.push(n); }
  }
  if ('fara_timp' in b) {
    const v = b.fara_timp === null || b.fara_timp === 'auto' ? null : bool(b.fara_timp);
    if (v !== undefined) { sets.push('fara_timp = ?'); vals.push(v); }
  }
  if ('limita_min' in b) {
    const n = b.limita_min === null || b.limita_min === 'implicit' ? null : Number(b.limita_min);
    if (n === null || LIMITE_MIN.includes(n)) { sets.push('limita_min = ?'); vals.push(n); }
  }
  for (const c of ['culcare', 'trezire']) {
    if (!(c in b)) continue;
    const v = b[c] === null || b[c] === '' || b[c] === 'nu' ? null : String(b[c]);
    // doar orele din listă (aceleași ca în ecranul părintelui); restul se ignoră, ca la limita de timp
    const permise = c === 'culcare' ? CULCARE_OPT : TREZIRE_OPT;
    if (v === null || (ORA.test(v) && permise.includes(v))) { sets.push(`${c} = ?`); vals.push(v); }
  }
  if (sets.length) run(`UPDATE setari_copil SET ${sets.join(', ')}, updated_at = datetime('now') WHERE student_id = ?`, ...vals, studentId);
  return alese(studentId);
}

/** Copilul poate juca în direct cu prietenii? (părintele poate opri; jocurile pe rând și cu familia rămân) */
const poateOnline = (studentId) => (one('SELECT online FROM setari_copil WHERE student_id = ?', studentId)?.online ?? 1) === 1;

module.exports = { SPRIJIN_ACASA, pentru, alese, salveaza, poateOnline, noapte, povesteNoapte, oraRo, POVESTI_NOAPTE, LIMITE_MIN, CULCARE_OPT, TREZIRE_OPT, recomandare };
