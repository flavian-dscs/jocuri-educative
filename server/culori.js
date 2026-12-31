'use strict';
// 🎨 Bătălia Culorilor: un joc de ochit fără sânge, în cinci lumi (parc, plajă, zăpadă, oraș, Lună). Copilul stropește cu apă petele de
// noroi, monștrii din baloane, roboțeii și extratereștrii pufoși; stropiți, ei se spală și pleacă fericiți.
//  - Joaca liberă: valuri tot mai mari; runda aduce steluțe (după valurile curățate) și abțibilduri;
//  - Laboratorul lui Labo: seturi de 5 întrebări din toate materiile clasei copilului; fiecare răspuns bun aduce
//    un bănuț 💰 (cel mult BANUTI_PE_ZI pe zi). Răspunsurile corecte stau doar pe server.
//  - Cu bănuții (singura monedă a copilului) se deblochează, pentru totdeauna, stropitori, abilități și costume
//    (public/js/culori-date.mjs). Până în v128 jocul avea cristalele lui; cele strânse au devenit bănuți, 1 la 1.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const D = require('../public/js/culori-date.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS culori_stare (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  cristale    INTEGER NOT NULL DEFAULT 0,     -- vechile cristale (până în v128); acum mereu 0, au trecut la bănuți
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
CREATE TABLE IF NOT EXISTS culori_lumi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lume       TEXT NOT NULL,                  -- 'parc' | 'plaja' | 'iarna' | 'oras' | 'luna'
  stele      INTEGER NOT NULL DEFAULT 0,
  val_max    INTEGER NOT NULL DEFAULT 0,
  sef        INTEGER NOT NULL DEFAULT 0,     -- a spălat șeful lumii (devine prietenul lui)
  PRIMARY KEY (student_id, lume)
);
CREATE TABLE IF NOT EXISTS culori_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  cristale   INTEGER NOT NULL DEFAULT 0,      -- bănuți câștigați azi în Laborator (coloana își păstrează vechiul nume)
  PRIMARY KEY (student_id, zi)
)`);

// coloane adăugate în etapa 3 (costumul ales și arena „Pictează cu Kooli”)
for (const [col, tip] of [['costum', 'TEXT'], ['pict_runde', 'INTEGER NOT NULL DEFAULT 0'], ['pict_castig', 'INTEGER NOT NULL DEFAULT 0'], ['pict_max', 'INTEGER NOT NULL DEFAULT 0'], ['impreuna', 'INTEGER NOT NULL DEFAULT 0']]) {
  try {
    db.exec(`ALTER TABLE culori_stare ADD COLUMN ${col} ${tip}`);
  } catch { /* există deja */ }
}

// o singură monedă: cristalele strânse înainte devin bănuți, 1 la 1 (o singură dată: după asta rămân 0)
function mutaCristale() {
  db.exec(`BEGIN;
UPDATE students SET coins = coins + (SELECT cristale FROM culori_stare WHERE student_id = students.id)
  WHERE id IN (SELECT student_id FROM culori_stare WHERE cristale > 0);
UPDATE culori_stare SET cristale = 0 WHERE cristale > 0;
COMMIT;`);
}
mutaCristale();

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;
// pe perioada testării, colegii pot încerca mai repede toate stropitorile
const peZi = () => (testare() ? D.BANUTI_PE_ZI * 3 : D.BANUTI_PE_ZI);
const bani = (id) => one('SELECT coins FROM students WHERE id = ?', id)?.coins || 0;
const stare = (id) => one('SELECT * FROM culori_stare WHERE student_id = ?', id) || { cristale: 0, arma: 'pistol', abilitate: null, costum: null, runde: 0, curatate: 0, val_max: 0, stele_max: 0, raspunsuri_bune: 0, pict_runde: 0, pict_castig: 0, pict_max: 0 };
const azi = (id) => one('SELECT cristale FROM culori_zi WHERE student_id = ? AND zi = ?', id, ziRo())?.cristale || 0;
const are = (id) => new Set(all('SELECT obiect FROM culori_obiecte WHERE student_id = ?', id).map((r) => r.obiect));
const asigura = (id) => run('INSERT INTO culori_stare (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', id);

/** Lumile copilului: steluțele din fiecare și care sunt deschise (⭐⭐ în lumea dinainte o deschid pe următoarea). */
function lumi(id) {
  const st = stare(id);
  const m = new Map(all('SELECT lume, stele, val_max, sef FROM culori_lumi WHERE student_id = ?', id).map((r) => [r.lume, r]));
  let deschisa = true;
  return D.LUMI.map((l, i) => {
    const r = m.get(l.id) || { stele: 0, val_max: 0, sef: 0 };
    // parcul din etapa 1 (înainte de lumi) a ținut recordul în culori_stare
    const stele = i === 0 ? Math.max(r.stele, st.stele_max) : r.stele;
    const out = { id: l.id, stele, val_max: i === 0 ? Math.max(r.val_max, st.val_max) : r.val_max, sef: !!r.sef, deschisa: deschisa || testare() };
    deschisa = stele >= D.STELE_DESCHIDE;
    return out;
  });
}

/** Ecranul jocului: bănuții, ce are copilul, ce a ales, recordurile. */
function pentruCopil(s) {
  const st = stare(s.id);
  const a = are(s.id);
  const e = (fel, x) => !x.pret || a.has(`${fel}:${x.id}`);
  return {
    bani: bani(s.id),
    bani_azi: azi(s.id),
    pe_zi: peZi(),
    pe_set: D.PE_SET,
    arma: D.ARME.some((x) => x.id === st.arma && e('arma', x)) ? st.arma : 'pistol',
    abilitate: D.ABILITATI.some((x) => x.id === st.abilitate && e('abilitate', x)) ? st.abilitate : null,
    arme: D.ARME.map((x) => ({ id: x.id, are: e('arma', x) })),
    abilitati: D.ABILITATI.map((x) => ({ id: x.id, are: e('abilitate', x) })),
    costum: D.COSTUME.some((x) => x.id === st.costum && e('costum', x)) ? st.costum : null,
    costume: D.COSTUME.map((x) => ({ id: x.id, are: e('costum', x) })),
    pictura: { runde: st.pict_runde, castigate: st.pict_castig, max: st.pict_max },
    lumi: lumi(s.id),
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
  if (azi(s.id) >= peZi()) throw new HttpError(429, `Azi ai strâns toți cei ${peZi()} bănuți din Laborator. Labo te așteaptă mâine cu întrebări noi!`);
  curata();
  // 🎯 la nivelul potrivit al copilului, pe fiecare materie (F1)
  const q = require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), D.PE_SET, require('./nivel-potrivit').pentru(s.id));
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă puțin mai târziu.');
  const id = crypto.randomBytes(9).toString('base64url');
  seturi.set(id, { student: s.id, q, raspunsuri: [], creat: Date.now() });
  return {
    set: id,
    intrebari: q.map((x) => ({ prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie })),
    bani_azi: azi(s.id),
    pe_zi: peZi(),
  };
}

/** Răspunsul la întrebarea i a setului: un bănuț pentru răspunsul bun (până la plafonul zilei). */
function raspuns(s, { set, i, ales } = {}) {
  const t = seturi.get(String(set || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Setul s-a terminat. Începe unul nou!');
  const k = Number(i);
  if (k !== t.raspunsuri.length || !t.q[k]) throw new HttpError(409, 'Întrebarea asta a trecut.');
  const x = t.q[k];
  const corect = Number(ales) === x.corect;
  t.raspunsuri.push(corect);
  require('./nivel-potrivit').dupaIntrebare(s.id, x, corect); // 🎯 contează la nivelul potrivit
  let banut = 0;
  if (corect) {
    asigura(s.id);
    run('UPDATE culori_stare SET raspunsuri_bune = raspunsuri_bune + 1 WHERE student_id = ?', s.id);
    if (azi(s.id) < peZi()) {
      banut = 1;
      run('INSERT INTO culori_zi (student_id, zi, cristale) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET cristale = cristale + 1', s.id, ziRo());
      run('UPDATE students SET coins = coins + 1 WHERE id = ?', s.id);
    }
  }
  const gata = t.raspunsuri.length >= t.q.length;
  if (gata) seturi.delete(String(set));
  return {
    corect, raspuns: x.corect, banut, gata,
    corecte: t.raspunsuri.filter(Boolean).length, din: t.q.length,
    bani: bani(s.id), bani_azi: azi(s.id), pe_zi: peZi(),
  };
}

// ---------------------------------------------------------------- 🎒 echipamentul
/** Deblochează cu bănuți o stropitoare, o abilitate sau un costum (o singură dată, pentru totdeauna). */
function deblocheaza(s, { obiect } = {}) {
  const cheie = String(obiect || '');
  const x = D.OBIECT.get(cheie);
  if (!x) throw new HttpError(404, 'Nu există așa ceva în Laborator.');
  if (!x.pret || are(s.id).has(cheie)) return { ...pentruCopil(s), deblocat: null };
  asigura(s.id);
  // plata e o singură comandă, cu condiția să ajungă (două atingeri rapide nu plătesc de două ori)
  if (!run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', x.pret, s.id, x.pret).changes) throw new HttpError(402, `Îți mai trebuie ${x.pret - bani(s.id)} bănuți. Răspunde la întrebări în Laborator!`);
  if (!run('INSERT OR IGNORE INTO culori_obiecte (student_id, obiect) VALUES (?, ?)', s.id, cheie).changes) {
    run('UPDATE students SET coins = coins + ? WHERE id = ?', x.pret, s.id); // îl avea deja: îi dăm bănuții înapoi
  }
  const [fel, id] = cheie.split(':');
  run(`UPDATE culori_stare SET ${{ arma: 'arma', abilitate: 'abilitate', costum: 'costum' }[fel]} = ? WHERE student_id = ?`, id, s.id);
  return { ...pentruCopil(s), deblocat: cheie };
}

/** Alege stropitoarea sau abilitatea cu care intră în parc (doar dintre cele pe care le are). */
function alege(s, { arma, abilitate, costum } = {}) {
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
  if (costum !== undefined) {
    if (costum === null || costum === '') run('UPDATE culori_stare SET costum = NULL WHERE student_id = ?', s.id);
    else {
      const x = D.COSTUME.find((y) => y.id === costum);
      if (!x || !a.has(`costum:${x.id}`)) throw new HttpError(403, 'Costumul ăsta se deblochează în Laborator.');
      run('UPDATE culori_stare SET costum = ? WHERE student_id = ?', x.id, s.id);
    }
  }
  return pentruCopil(s);
}

// ---------------------------------------------------------------- 📦 Lada-întrebare (în timpul rundei)
/** O întrebare din clasa copilului; răspunsul bun dă „super-apa” în joc (nu bănuți: Laboratorul rămâne locul lor). */
function lada(s) {
  curata();
  const q = require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), 1, require('./nivel-potrivit').pentru(s.id));
  if (!q.length) throw new HttpError(503, 'Lada e goală acum.');
  const id = crypto.randomBytes(9).toString('base64url');
  seturi.set(id, { student: s.id, q, raspunsuri: [], creat: Date.now(), lada: true });
  const x = q[0];
  return { set: id, intrebare: { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie } };
}
function ladaRaspuns(s, { set, ales } = {}) {
  const t = seturi.get(String(set || ''));
  if (!t || !t.lada || t.student !== s.id) throw new HttpError(404, 'Lada s-a închis.');
  seturi.delete(String(set));
  const x = t.q[0];
  const corect = Number(ales) === x.corect;
  require('./nivel-potrivit').dupaIntrebare(s.id, x, corect); // 🎯
  if (corect) {
    asigura(s.id);
    run('UPDATE culori_stare SET raspunsuri_bune = raspunsuri_bune + 1 WHERE student_id = ?', s.id);
  }
  return { corect, raspuns: x.corect, super: corect ? D.SUPER_SEC : 0 };
}

// ---------------------------------------------------------------- 🌳 o rundă într-o lume
/** Câte ținte pot fi curățate, cel mult, până la valul v inclusiv (plus valul început și șeful lumii). */
const maxTinte = (v, sef = false) => Array.from({ length: Math.min(D.VALURI, v + 1) }, (_, i) => D.val(i + 1).length).reduce((a, b) => a + b, 0) + (sef && v + 1 >= D.VALURI ? 1 : 0);

/** Copilul a ieșit din lume: valurile curățate și țintele stropite (numărate de telefon, cu plafoane). */
function runda(s, { valuri, curatate, secunde, lume = 'parc', sef, grup } = {}) {
  const L = D.LUMI.find((x) => x.id === lume);
  if (!L) throw new HttpError(404, 'Lumea asta nu există.');
  // împreună cu prietenii: se joacă în lumea gazdei; dacă e o lume pe care copilul n-a deschis-o încă,
  // runda se numără la recorduri, dar nu deschide lumi și nu aduce prietenia șefului
  const impreuna = !!grup && require('./grup').inCameraCulori(grup, s.id);
  const deschisa = lumi(s.id).find((x) => x.id === L.id).deschisa;
  if (!deschisa && !impreuna) throw new HttpError(403, `Lumea se deschide cu ⭐⭐ în lumea dinainte.`);
  const sec = Math.max(0, Math.min(3600, Math.floor(Number(secunde) || 0)));
  // un val nu se poate curăța în mai puțin de câteva secunde
  const v = Math.max(0, Math.min(D.VALURI, Math.floor(Number(valuri) || 0), Math.floor(sec / 4)));
  const c = Math.max(0, Math.min(maxTinte(v, !!L.sef), Math.floor(Number(curatate) || 0)));
  // șeful vine abia în ultimul val: se poate spăla doar dacă lumea are șef și valurile sunt toate curate
  const prieten = !!(L.sef && sef && v >= D.VALURI);
  const st = D.stele(v);
  asigura(s.id);
  const inainte = lumi(s.id).find((x) => x.id === L.id);
  run(`UPDATE culori_stare SET runde = runde + 1, curatate = curatate + ?, val_max = MAX(val_max, ?), stele_max = MAX(stele_max, ?), impreuna = impreuna + ? WHERE student_id = ?`, c, v, st, impreuna ? 1 : 0, s.id);
  if (!deschisa) return { ...pentruCopil(s), lume: L.id, valuri: v, curatate: c, stele: st, record_nou: v > inainte.val_max, prieten_nou: false, lume_noua: null, impreuna };
  run(`INSERT INTO culori_lumi (student_id, lume, stele, val_max, sef) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (student_id, lume) DO UPDATE SET stele = MAX(stele, excluded.stele), val_max = MAX(val_max, excluded.val_max), sef = MAX(sef, excluded.sef)`, s.id, L.id, st, v, prieten ? 1 : 0);
  const i = D.LUMI.indexOf(L);
  const lumeNoua = st >= D.STELE_DESCHIDE && inainte.stele < D.STELE_DESCHIDE && D.LUMI[i + 1] ? D.LUMI[i + 1].id : null;
  return { ...pentruCopil(s), lume: L.id, valuri: v, curatate: c, stele: st, record_nou: v > inainte.val_max, prieten_nou: prieten && !inainte.sef, lume_noua: lumeNoua, impreuna };
}

// ---------------------------------------------------------------- 🎨 Pictează cu Kooli
/** O rundă de pictat: procentele de teren colorate de copil și de Kooli (numărate pe telefon, cu plafoane). */
function picteaza(s, { eu, kooli, secunde } = {}) {
  const sec = Math.max(0, Math.min(D.PICTEAZA_SEC + 30, Math.floor(Number(secunde) || 0)));
  // în câteva secunde nu se poate colora mult: cel mult ~1,5% pe secundă
  const plaf = Math.min(100, Math.floor(sec * 1.5));
  const e = Math.max(0, Math.min(plaf, Math.round(Number(eu) || 0)));
  const k = Math.max(0, Math.min(100 - e, Math.round(Number(kooli) || 0)));
  const completa = sec >= D.PICTEAZA_SEC - 2;
  const castig = completa && e > k;
  const stele = completa ? D.stelePictura(e, k) : 0;
  asigura(s.id);
  const inainte = stare(s.id);
  run('UPDATE culori_stare SET pict_runde = pict_runde + 1, pict_castig = pict_castig + ?, pict_max = MAX(pict_max, ?) WHERE student_id = ?', castig ? 1 : 0, completa ? e : 0, s.id);
  return { ...pentruCopil(s), eu: e, kooli: k, castig, stele, record_nou: completa && e > inainte.pict_max };
}

module.exports = { mutaCristale, picteaza, pentruCopil, laborator, raspuns, deblocheaza, alege, runda, lada, ladaRaspuns, lumi, maxTinte };
