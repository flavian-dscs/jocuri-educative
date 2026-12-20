'use strict';
// 🎨 Bătălia Culorilor (etapa 1): un joc de ochit fără sânge, în parc. Copilul stropește cu apă petele de
// noroi, monștrii din baloane, roboțeii și extratereștrii pufoși; stropiți, ei se spală și pleacă fericiți.
//  - Joaca liberă: valuri tot mai mari; runda aduce steluțe (după valurile curățate) și abțibilduri;
//  - Laboratorul lui Labo: seturi de 5 întrebări din toate materiile clasei copilului; fiecare răspuns bun aduce
//    un cristal (cel mult CRISTALE_PE_ZI pe zi). Răspunsurile corecte stau doar pe server.
//  - Cu cristalele se deblochează, pentru totdeauna, stropitori și abilități (public/js/culori-date.mjs).
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const D = require('../public/js/culori-date.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS culori_stare (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  cristale    INTEGER NOT NULL DEFAULT 0,
  arma        TEXT NOT NULL DEFAULT 'pistol',
  abilitate   TEXT,
  runde       INTEGER NOT NULL DEFAULT 0,
  curatate    INTEGER NOT NULL DEFAULT 0,
  val_max     INTEGER NOT NULL DEFAULT 0,
  stele_max   INTEGER NOT NULL DEFAULT 0,
  raspunsuri_bune INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS culori_obiecte (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  obiect     TEXT NOT NULL,                  -- 'arma:dubla' | 'abilitate:role'
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, obiect)
);
CREATE TABLE IF NOT EXISTS culori_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  cristale   INTEGER NOT NULL DEFAULT 0,      -- cristale câștigate azi în Laborator
  PRIMARY KEY (student_id, zi)
)`);

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;
// pe perioada testării, colegii pot încerca mai repede toate stropitorile
const peZi = () => (testare() ? D.CRISTALE_PE_ZI * 3 : D.CRISTALE_PE_ZI);
const stare = (id) => one('SELECT * FROM culori_stare WHERE student_id = ?', id) || { cristale: 0, arma: 'pistol', abilitate: null, runde: 0, curatate: 0, val_max: 0, stele_max: 0, raspunsuri_bune: 0 };
const azi = (id) => one('SELECT cristale FROM culori_zi WHERE student_id = ? AND zi = ?', id, ziRo())?.cristale || 0;
const are = (id) => new Set(all('SELECT obiect FROM culori_obiecte WHERE student_id = ?', id).map((r) => r.obiect));
const asigura = (id) => run('INSERT INTO culori_stare (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', id);

/** Ecranul jocului: cristalele, ce are copilul, ce a ales, recordurile. */
function pentruCopil(s) {
  const st = stare(s.id);
  const a = are(s.id);
  const e = (fel, x) => !x.pret || a.has(`${fel}:${x.id}`);
  return {
    cristale: st.cristale,
    cristale_azi: azi(s.id),
    pe_zi: peZi(),
    pe_set: D.PE_SET,
    arma: D.ARME.some((x) => x.id === st.arma && e('arma', x)) ? st.arma : 'pistol',
    abilitate: D.ABILITATI.some((x) => x.id === st.abilitate && e('abilitate', x)) ? st.abilitate : null,
    arme: D.ARME.map((x) => ({ id: x.id, are: e('arma', x) })),
    abilitati: D.ABILITATI.map((x) => ({ id: x.id, are: e('abilitate', x) })),
    record: { runde: st.runde, curatate: st.curatate, val_max: st.val_max, stele_max: st.stele_max },
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: require('./garderoba').tinutaDe(s) },
    testare: testare(),
    ramas: F().ramas(s.id),
  };
}

// ---------------------------------------------------------------- 🧪 Laboratorul
const seturi = new Map(); // id → { student, q, raspunsuri, creat }
const VIATA_SET = 60 * 60 * 1000;
function curata() {
  const acum = Date.now();
  for (const [k, t] of seturi) if (acum - t.creat > VIATA_SET) seturi.delete(k);
}

/** Un set nou de întrebări din toată materia clasei copilului. */
function laborator(s) {
  if (azi(s.id) >= peZi()) throw new HttpError(429, `Azi ai strâns toate cele ${peZi()} cristale. Labo te așteaptă mâine cu întrebări noi!`);
  curata();
  const q = require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), D.PE_SET);
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă puțin mai târziu.');
  const id = crypto.randomBytes(9).toString('base64url');
  seturi.set(id, { student: s.id, q, raspunsuri: [], creat: Date.now() });
  return {
    set: id,
    intrebari: q.map((x) => ({ prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie })),
    cristale_azi: azi(s.id),
    pe_zi: peZi(),
  };
}

/** Răspunsul la întrebarea i a setului: un cristal pentru răspunsul bun (până la plafonul zilei). */
function raspuns(s, { set, i, ales } = {}) {
  const t = seturi.get(String(set || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Setul s-a terminat. Începe unul nou!');
  const k = Number(i);
  if (k !== t.raspunsuri.length || !t.q[k]) throw new HttpError(409, 'Întrebarea asta a trecut.');
  const x = t.q[k];
  const corect = Number(ales) === x.corect;
  t.raspunsuri.push(corect);
  let cristal = 0;
  if (corect) {
    asigura(s.id);
    run('UPDATE culori_stare SET raspunsuri_bune = raspunsuri_bune + 1 WHERE student_id = ?', s.id);
    if (azi(s.id) < peZi()) {
      cristal = 1;
      run('INSERT INTO culori_zi (student_id, zi, cristale) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET cristale = cristale + 1', s.id, ziRo());
      run('UPDATE culori_stare SET cristale = cristale + 1 WHERE student_id = ?', s.id);
    }
  }
  const gata = t.raspunsuri.length >= t.q.length;
  if (gata) seturi.delete(String(set));
  return {
    corect, raspuns: x.corect, cristal, gata,
    corecte: t.raspunsuri.filter(Boolean).length, din: t.q.length,
    cristale: stare(s.id).cristale, cristale_azi: azi(s.id), pe_zi: peZi(),
  };
}

// ---------------------------------------------------------------- 🎒 echipamentul
/** Deblochează cu cristale o stropitoare sau o abilitate (o singură dată, pentru totdeauna). */
function deblocheaza(s, { obiect } = {}) {
  const cheie = String(obiect || '');
  const x = D.OBIECT.get(cheie);
  if (!x) throw new HttpError(404, 'Nu există așa ceva în Laborator.');
  if (!x.pret || are(s.id).has(cheie)) return { ...pentruCopil(s), deblocat: null };
  asigura(s.id);
  // scăderea cristalelor e o singură comandă, cu condiția să ajungă (două atingeri rapide nu plătesc de două ori)
  if (!run('UPDATE culori_stare SET cristale = cristale - ? WHERE student_id = ? AND cristale >= ?', x.pret, s.id, x.pret).changes) throw new HttpError(402, `Îți mai trebuie ${x.pret - stare(s.id).cristale} cristale. Răspunde la întrebări în Laborator!`);
  if (!run('INSERT OR IGNORE INTO culori_obiecte (student_id, obiect) VALUES (?, ?)', s.id, cheie).changes) {
    run('UPDATE culori_stare SET cristale = cristale + ? WHERE student_id = ?', x.pret, s.id); // îl avea deja: îi dăm cristalele înapoi
  }
  const [fel, id] = cheie.split(':');
  run(`UPDATE culori_stare SET ${fel === 'arma' ? 'arma' : 'abilitate'} = ? WHERE student_id = ?`, id, s.id);
  return { ...pentruCopil(s), deblocat: cheie };
}

/** Alege stropitoarea sau abilitatea cu care intră în parc (doar dintre cele pe care le are). */
function alege(s, { arma, abilitate } = {}) {
  const a = are(s.id);
  asigura(s.id);
  if (arma != null) {
    const x = D.ARME.find((y) => y.id === arma);
    if (!x || (x.pret && !a.has(`arma:${x.id}`))) throw new HttpError(403, 'Stropitoarea asta se deblochează în Laborator.');
    run('UPDATE culori_stare SET arma = ? WHERE student_id = ?', x.id, s.id);
  }
  if (abilitate !== undefined) {
    if (abilitate === null || abilitate === '') run('UPDATE culori_stare SET abilitate = NULL WHERE student_id = ?', s.id);
    else {
      const x = D.ABILITATI.find((y) => y.id === abilitate);
      if (!x || !a.has(`abilitate:${x.id}`)) throw new HttpError(403, 'Abilitatea asta se deblochează în Laborator.');
      run('UPDATE culori_stare SET abilitate = ? WHERE student_id = ?', x.id, s.id);
    }
  }
  return pentruCopil(s);
}

// ---------------------------------------------------------------- 🌳 o rundă în parc
/** Câte ținte pot fi curățate, cel mult, până la valul v inclusiv (plus valul început). */
const maxTinte = (v) => Array.from({ length: Math.min(D.VALURI, v + 1) }, (_, i) => D.val(i + 1).length).reduce((a, b) => a + b, 0);

/** Copilul a ieșit din parc: valurile curățate și țintele stropite (numărate de telefon, cu plafoane). */
function runda(s, { valuri, curatate, secunde } = {}) {
  const sec = Math.max(0, Math.min(3600, Math.floor(Number(secunde) || 0)));
  // un val nu se poate curăța în mai puțin de câteva secunde
  const v = Math.max(0, Math.min(D.VALURI, Math.floor(Number(valuri) || 0), Math.floor(sec / 4)));
  const c = Math.max(0, Math.min(maxTinte(v), Math.floor(Number(curatate) || 0)));
  const st = D.stele(v);
  asigura(s.id);
  const inainte = stare(s.id);
  run(`UPDATE culori_stare SET runde = runde + 1, curatate = curatate + ?, val_max = MAX(val_max, ?), stele_max = MAX(stele_max, ?) WHERE student_id = ?`, c, v, st, s.id);
  return { ...pentruCopil(s), valuri: v, curatate: c, stele: st, record_nou: v > inainte.val_max };
}

module.exports = { pentruCopil, laborator, raspuns, deblocheaza, alege, runda, maxTinte };
