'use strict';
// 🌱 Grădina mea: copilul are straturi (4 la început, până la 9) în care pune plantele lunii.
//  - Ce se poate pune depinde de luna din calendar (ora României): iarna în ghivece, în casă; primăvara,
//    vara și toamna în grădină. Datele (plante, luni, reguli de creștere) sunt în public/js/gradina-date.mjs.
//  - Fiecare picătură de apă este o întrebare din materia clasei copilului: răspunsul bun udă planta.
//    După ce are toată apa, planta crește singură în câteva minute; cu „îngrășământ” (alte răspunsuri bune)
//    așteptarea se scurtează. Totul se socotește aici, pe server: telefonul doar arată.
//  - Semințele se cumpără cu 💰 bănuți (singura monedă a copilului): una costă PRET_SAMANTA; prima din zi e în dar,
//    ca grădina să nu se oprească pentru un copil fără bănuți.
//  - La cules, copilul spune ce parte a plantei folosim; răspunsul bun aduce un bănuț în plus.
//  - Planta lunii, culeasă în luna ei, intră în calendarul copilului (abțibilduri pe anotimpuri și pe an).
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const G = require('../public/js/gradina-date.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS gradina_strat (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  loc        INTEGER NOT NULL,
  planta     TEXT NOT NULL,
  etapa      INTEGER NOT NULL DEFAULT 0,
  apa        INTEGER NOT NULL DEFAULT 0,      -- picături primite în etapa de acum
  grabit     INTEGER NOT NULL DEFAULT 0,      -- îngrășământ primit în etapa de acum
  la         INTEGER NOT NULL,                -- ms: când a început etapa de acum
  PRIMARY KEY (student_id, loc)
);
CREATE TABLE IF NOT EXISTS gradina_stare (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  picaturi   INTEGER NOT NULL DEFAULT 0,      -- răspunsuri bune (apă și îngrășământ)
  intrebari  INTEGER NOT NULL DEFAULT 0,
  recolte    INTEGER NOT NULL DEFAULT 0,
  parti      INTEGER NOT NULL DEFAULT 0,      -- de câte ori a spus bine partea plantei
  zi         TEXT,
  intrebari_azi INTEGER NOT NULL DEFAULT 0,
  bani_azi   INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS gradina_ierbar (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  planta     TEXT NOT NULL,
  recoltate  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, planta)
);
CREATE TABLE IF NOT EXISTS gradina_lunar (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  luna       INTEGER NOT NULL,                -- 1..12: planta lunii culeasă în luna ei
  an         INTEGER NOT NULL,
  PRIMARY KEY (student_id, luna)
)`);

if (!db.prepare('PRAGMA table_info(gradina_stare)').all().some((c) => c.name === 'dar_zi')) db.exec('ALTER TABLE gradina_stare ADD COLUMN dar_zi TEXT'); // ziua în care a luat sămânța în dar

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const luna = () => Number(ziRo().slice(5, 7));
const testare = () => require('./cufar').PENTRU_TESTARE;
const acum = () => Date.now();

const INTREBARI_PE_ZI = 150;  // frână: întrebări pe zi în grădină
const BANI_PE_ZI = 10;        // bănuți din recolte, pe zi
const PRET_SAMANTA = 1;       // bănuți pentru o sămânță (prima din zi e în dar)

function stare(id) {
  run('INSERT INTO gradina_stare (student_id) VALUES (?) ON CONFLICT DO NOTHING', id);
  const x = one('SELECT * FROM gradina_stare WHERE student_id = ?', id);
  if (x.zi !== ziRo()) {
    run('UPDATE gradina_stare SET zi = ?, intrebari_azi = 0, bani_azi = 0 WHERE student_id = ?', ziRo(), id);
    return { ...x, zi: ziRo(), intrebari_azi: 0, bani_azi: 0 };
  }
  return x;
}

/** Straturile copilului, crescute până acum (ce a crescut între timp se scrie în baza de date). */
function straturi(id) {
  const l = luna();
  const t = acum();
  return all('SELECT * FROM gradina_strat WHERE student_id = ? ORDER BY loc', id).map((r) => {
    const x = G.creste(r, l, t);
    if (x.etapa !== r.etapa) run('UPDATE gradina_strat SET etapa = ?, apa = ?, grabit = ?, la = ? WHERE student_id = ? AND loc = ?', x.etapa, x.apa, x.grabit, x.la, id, r.loc);
    return x;
  });
}
const stratul = (id, loc) => straturi(id).find((x) => x.loc === loc);

/** Ecranul grădinii. */
function pentruCopil(s) {
  const x = stare(s.id);
  const l = luna();
  const t = acum();
  return {
    luna: l,
    an: Number(ziRo().slice(0, 4)),
    deschise: G.straturi(x.recolte),
    straturi: straturi(s.id).map((r) => {
      const p = G.PLANTA[r.planta];
      return {
        loc: r.loc, planta: r.planta, etapa: r.etapa, apa: r.apa, grabit: r.grabit,
        apa_trebuie: p ? G.apaPentru(p, l) : 0,
        // cât mai are de așteptat după ce a primit toată apa (ms)
        mai_are: p && r.etapa < G.GATA ? Math.max(0, r.la + G.durata(p, r.grabit) - t) : 0,
        ce: G.ceUrmeaza(r, l),
      };
    }),
    recolte: x.recolte,
    picaturi: x.picaturi,
    parti: x.parti,
    ierbar: Object.fromEntries(all('SELECT planta, recoltate FROM gradina_ierbar WHERE student_id = ?', s.id).map((r) => [r.planta, r.recoltate])),
    lunar: all('SELECT luna, an FROM gradina_lunar WHERE student_id = ?', s.id).map((r) => r.luna),
    intrebari_azi: x.intrebari_azi,
    intrebari_pe_zi: INTREBARI_PE_ZI,
    bani_azi: x.bani_azi,
    bani_pe_zi: BANI_PE_ZI,
    pret_samanta: PRET_SAMANTA,
    dar_azi: x.dar_zi !== ziRo(), // prima sămânță de azi e încă în dar
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins || 0,
    ramas: F().ramas(s.id),
    testare: testare(),
  };
}

const locBun = (s, loc) => {
  const n = Math.floor(Number(loc));
  if (!(n >= 0 && n < G.straturi(stare(s.id).recolte))) throw new HttpError(400, 'Stratul acesta nu e deschis încă.');
  return n;
};

/** Pune o plantă a lunii într-un strat gol. */
function planteaza(s, { loc, planta } = {}) {
  const n = locBun(s, loc);
  const p = Object.hasOwn(G.PLANTA, String(planta)) ? G.PLANTA[planta] : null;
  if (!p) throw new HttpError(400, 'Planta nu există.');
  if (!p.luni.includes(luna())) throw new HttpError(400, `${p.nume} nu se pune în luna asta.`);
  if (one('SELECT 1 AS da FROM gradina_strat WHERE student_id = ? AND loc = ?', s.id, n)) throw new HttpError(409, 'Stratul e ocupat.');
  // sămânța: prima din zi în dar, apoi cu bănuți
  if (run('UPDATE gradina_stare SET dar_zi = ? WHERE student_id = ? AND (dar_zi IS NULL OR dar_zi <> ?)', ziRo(), s.id, ziRo()).changes === 0) {
    const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', PRET_SAMANTA, s.id, PRET_SAMANTA);
    if (!u.changes) throw new HttpError(402, `O sămânță costă ${PRET_SAMANTA} ${PRET_SAMANTA === 1 ? 'bănuț' : 'bănuți'}. Răspunde la întrebări ca să strângi bănuți! 💰`);
  }
  run('INSERT INTO gradina_strat (student_id, loc, planta, la) VALUES (?, ?, ?, ?)', s.id, n, p.id, acum());
  return pentruCopil(s);
}

/** Scoate planta dintr-un strat (copilul vrea să pună altceva). */
function scoate(s, { loc } = {}) {
  run('DELETE FROM gradina_strat WHERE student_id = ? AND loc = ?', s.id, locBun(s, loc));
  return pentruCopil(s);
}

// ---------------------------------------------------------------- 💧 întrebările: apă și îngrășământ
const seturi = new Map(); // id → { student, loc, fel, q, creat }
const VIATA = 30 * 60 * 1000;
function curata() {
  const t = acum();
  for (const [k, v] of seturi) if (t - v.creat > VIATA) seturi.delete(k);
}

/** O întrebare pentru un strat: „uda” (îi lipsește apă) sau „ingrasa” (așteaptă, și grăbim creșterea). */
function intrebare(s, { loc } = {}) {
  const n = locBun(s, loc);
  const r = stratul(s.id, n);
  if (!r) throw new HttpError(404, 'Stratul e gol.');
  const fel = G.ceUrmeaza(r, luna());
  if (fel !== 'uda' && fel !== 'ingrasa') throw new HttpError(409, fel === 'culege' ? 'Planta e gata de cules!' : 'Planta are tot ce-i trebuie. Acum crește singură.');
  if (stare(s.id).intrebari_azi >= INTREBARI_PE_ZI) throw new HttpError(429, 'Grădina s-a udat destul azi. Plantele cresc și singure până mâine! 🌙');
  curata();
  const q = require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), 1, require('./nivel-potrivit').pentru(s.id)); // 🎯 nivelul potrivit (F1)
  if (!q.length) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă puțin mai târziu.');
  const id = crypto.randomBytes(9).toString('base64url');
  seturi.set(id, { student: s.id, loc: n, fel, q: q[0], creat: acum() });
  const x = q[0];
  return { set: id, fel, intrebare: { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie } };
}

/** Răspunsul: cel bun udă planta (sau îi dă îngrășământ). */
function raspuns(s, { set, ales } = {}) {
  const t = seturi.get(String(set || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Întrebarea a expirat. Mai udă o dată!');
  seturi.delete(String(set));
  const corect = Number(ales) === t.q.corect;
  require('./nivel-potrivit').dupaIntrebare(s.id, t.q, corect); // 🎯 contează la nivelul potrivit
  run('UPDATE gradina_stare SET intrebari = intrebari + 1, intrebari_azi = intrebari_azi + 1 WHERE student_id = ?', s.id);
  let crescut = false;
  if (corect) {
    run('UPDATE gradina_stare SET picaturi = picaturi + 1 WHERE student_id = ?', s.id);
    const r = stratul(s.id, t.loc);
    // planta poate să fi crescut între timp: apa sau îngrășământul merg la etapa de acum, dacă îi trebuie
    if (r) {
      const fel = G.ceUrmeaza(r, luna());
      const col = fel === 'uda' ? 'apa' : fel === 'ingrasa' ? 'grabit' : null;
      if (col) run(`UPDATE gradina_strat SET ${col} = ${col} + 1 WHERE student_id = ? AND loc = ?`, s.id, t.loc);
      const dupa = stratul(s.id, t.loc);
      crescut = !!dupa && dupa.etapa > r.etapa;
    }
  }
  return { corect, raspuns: t.q.corect, fel: t.fel, crescut, ...pentruCopil(s) };
}

// ---------------------------------------------------------------- 🧺 culesul
/** Culege planta; `parte` = ce parte a plantei a spus copilul că folosim. */
function culege(s, { loc, parte } = {}) {
  const n = locBun(s, loc);
  const r = stratul(s.id, n);
  if (!r) throw new HttpError(404, 'Stratul e gol.');
  if (r.etapa < G.GATA) throw new HttpError(409, 'Planta nu e gata încă.');
  const p = G.PLANTA[r.planta];
  const parteBuna = parte === p.parte;
  const x = stare(s.id);
  const l = luna();
  const deschiseInainte = G.straturi(x.recolte);
  run('DELETE FROM gradina_strat WHERE student_id = ? AND loc = ?', s.id, n);
  const nou = !one('SELECT 1 AS da FROM gradina_ierbar WHERE student_id = ? AND planta = ?', s.id, p.id);
  run(`INSERT INTO gradina_ierbar (student_id, planta, recoltate) VALUES (?, ?, 1)
       ON CONFLICT (student_id, planta) DO UPDATE SET recoltate = recoltate + 1`, s.id, p.id);
  const lunii = G.LUNI[l].planta === p.id;
  const lunaNoua = lunii && !one('SELECT 1 AS da FROM gradina_lunar WHERE student_id = ? AND luna = ?', s.id, l);
  if (lunaNoua) run('INSERT INTO gradina_lunar (student_id, luna, an) VALUES (?, ?, ?)', s.id, l, Number(ziRo().slice(0, 4)));
  const bani = Math.max(0, Math.min(BANI_PE_ZI - x.bani_azi, p.bani + (parteBuna ? 1 : 0)));
  run('UPDATE gradina_stare SET recolte = recolte + 1, parti = parti + ?, bani_azi = bani_azi + ? WHERE student_id = ?', parteBuna ? 1 : 0, bani, s.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  const st = pentruCopil(s);
  return {
    recolta: { planta: p.id, parte: p.parte, parte_buna: parteBuna, bani, nou, planta_lunii: lunii, luna_noua: lunaNoua, strat_nou: st.deschise > deschiseInainte },
    ...st,
  };
}

const _intrebare = (set) => seturi.get(set)?.q; // doar pentru teste
module.exports = { PRET_SAMANTA, pentruCopil, planteaza, scoate, intrebare, raspuns, culege, INTREBARI_PE_ZI, BANI_PE_ZI, _intrebare };
