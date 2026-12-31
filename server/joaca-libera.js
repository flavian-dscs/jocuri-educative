'use strict';
// 🎈 Joacă liberă (cerut de Flavian, 30.12.2026): după lecțiile de azi, copilul are și timp de joacă liberă, pus de părinte.
//  - oprită implicit; o pornește și o reglează doar părintele, din zona părintelui (cu PIN), la „⚙️ Setări”;
//  - părintele alege: câte minute pe zi, când se deschide (după N lecții reușite azi, după N minute de învățat azi
//    sau oricând), ce jocuri intră în ea și, dacă vrea, între ce ore; ora de culcare oprește oricum totul;
//  - cât timp e pornită, jocurile alese apar doar pe tabla „🎈 Joacă liberă” (cele nebifate nu apar deloc);
//    lecțiile, poveștile, „Hai la joacă” cu întrebări și jocurile clasei rămân mereu deschise și nu se scad de aici;
//  - minutele se numără aici, pe server, pe zi (ora României): nu se pot lua de la capăt cu o reîncărcare;
//  - deschiderea ține toată ziua: odată deschisă, nu se mai închide la loc până mâine (doar minutele se termină);
//  - minutele de joacă liberă intră și în timpul pe zi al copilului, dacă părintele a pus o limită (ca orice joc).
// Fără serii de zile, fără cutii cu noroc și fără nimic de cumpărat: doar timp de joacă, câștigat învățând.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
require('./setari-copil'); // tabela setari_copil, înainte de coloanele de mai jos

// jocurile mai mult de joacă din aplicația de acasă (id-urile sunt cele din public/js/familie.js)
const JOCURI = [
  { id: 'lume', titlu: 'Lumea Cuburilor', icon: '🏗️', sub: 'Construiește-ți insula' },
  { id: 'oras', titlu: 'Orașul sKOOLplay', icon: '🏙️', sub: 'Condu prin oraș și lucrează' },
  { id: 'culori', titlu: 'Bătălia Culorilor', icon: '💦', sub: 'Stropește și curăță parcul' },
  { id: 'piese', titlu: 'Piese de construit', icon: '🔧', sub: 'Atelierul 3D: construiești liber' },
  { id: 'cartile', titlu: 'Cărțile lui Kooli', icon: '🃏', sub: 'Război, Macao, Șeptică' },
  { id: 'scoala-jocuri', titlu: 'Domino, Sudoku, Moara, Damele și altele', icon: '🎓', sub: 'Școala jocurilor' },
  { id: 'sah', titlu: 'Șah', icon: '♟️', sub: 'Cu Kooli sau cu prietenii' },
  { id: 'gradina', titlu: 'Grădina mea', icon: '🌱', sub: 'Plantează și culege' },
  { id: 'traseu-meu', titlu: 'Traseul meu', icon: '🛠️', sub: 'Fă-ți traseul, joacă-l cu prietenii' },
];
const IDS = JOCURI.map((j) => j.id);
const MINUTE = [10, 15, 20, 30, 45, 60];
const REGULI = ['lectii', 'minute', 'oricand'];
const PRAG = { lectii: [1, 2, 3, 4, 5], minute: [10, 15, 20, 30] };
const DE_LA = ['12:00', '14:00', '15:00', '16:00', '17:00', '18:00']; // null = de dimineață
const PANA_LA = ['17:00', '18:00', '19:00', '20:00', '21:00']; // null = până la ora de culcare
const IMPLICIT = { minute: 20, regula: 'lectii', prag_lectii: 2, prag_minute: 15 };

{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  for (const [c, def] of [
    ['jl', 'INTEGER NOT NULL DEFAULT 0'], // 0 = oprită (implicit)
    ['jl_min', 'INTEGER'],
    ['jl_regula', 'TEXT'],
    ['jl_prag', 'INTEGER'],
    ['jl_jocuri', 'TEXT'], // JSON cu id-urile alese; NULL = toate
    ['jl_de', 'TEXT'],
    ['jl_pana', 'TEXT'],
  ]) if (col.length && !col.includes(c)) db.exec(`ALTER TABLE setari_copil ADD COLUMN ${c} ${def}`);
}
db.exec(`CREATE TABLE IF NOT EXISTS joaca_libera_zi (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,              -- ziua din România (YYYY-MM-DD)
  sec         INTEGER NOT NULL DEFAULT 0, -- secundele de joacă liberă folosite azi
  sec_zi      INTEGER NOT NULL DEFAULT 0, -- din ele, câte au intrat și în timpul pe zi (timp_zi)
  deblocat    INTEGER NOT NULL DEFAULT 0, -- s-a deschis azi (rămâne deschisă până mâine)
  jocuri      TEXT NOT NULL DEFAULT '{}', -- secundele pe fiecare joc
  PRIMARY KEY (student_id, zi)
)`);

const F = () => require('./familie');
const SC = () => require('./setari-copil');

/** Ce a ales părintele (cu valorile implicite). */
function setari(studentId) {
  const r = one('SELECT jl, jl_min, jl_regula, jl_prag, jl_jocuri, jl_de, jl_pana FROM setari_copil WHERE student_id = ?', studentId);
  const regula = REGULI.includes(r?.jl_regula) ? r.jl_regula : IMPLICIT.regula;
  let jocuri = IDS;
  try {
    if (r?.jl_jocuri) jocuri = IDS.filter((id) => JSON.parse(r.jl_jocuri).includes(id));
  } catch {}
  const prag = regula === 'oricand' ? null : PRAG[regula].includes(r?.jl_prag) ? r.jl_prag : regula === 'lectii' ? IMPLICIT.prag_lectii : IMPLICIT.prag_minute;
  return { activ: !!r?.jl, minute: MINUTE.includes(r?.jl_min) ? r.jl_min : IMPLICIT.minute, regula, prag, jocuri, de: r?.jl_de || null, pana: r?.jl_pana || null };
}

/** Opțiunile pentru ecranul părintelui. */
const optiuni = () => ({ jocuri: JOCURI, minute: MINUTE, reguli: REGULI, prag: PRAG, de: DE_LA, pana: PANA_LA });

/**
 * Salvează din body câmpurile jl, jl_min, jl_regula, jl_prag, jl_jocuri, jl_de, jl_pana (cele lipsă rămân cum erau).
 * O valoare care nu e din listă: 400 (ca la timpul câștigat cu întrebări).
 */
function salveaza(studentId, b = {}) {
  const sets = [];
  const vals = [];
  const pune = (c, v) => (sets.push(`${c} = ?`), vals.push(v));
  const nepermis = () => {
    throw new HttpError(400, 'Valoare nepermisă.');
  };
  if ('jl' in b) pune('jl', b.jl === true || b.jl === 1 || b.jl === '1' ? 1 : 0);
  if ('jl_min' in b) {
    const n = Number(b.jl_min);
    if (!MINUTE.includes(n)) nepermis();
    pune('jl_min', n);
  }
  let regula = setari(studentId).regula;
  if ('jl_regula' in b) {
    if (!REGULI.includes(b.jl_regula)) nepermis();
    regula = b.jl_regula;
    pune('jl_regula', regula);
    // pragul vechi era al altei reguli: îl lăsăm pe cel implicit, dacă nu vine unul nou
    if (!('jl_prag' in b)) pune('jl_prag', null);
  }
  if ('jl_prag' in b) {
    const n = Number(b.jl_prag);
    if (regula === 'oricand' || !PRAG[regula].includes(n)) nepermis();
    pune('jl_prag', n);
  }
  if ('jl_jocuri' in b) {
    if (!Array.isArray(b.jl_jocuri) || b.jl_jocuri.length > IDS.length || !b.jl_jocuri.every((x) => IDS.includes(x))) nepermis();
    pune('jl_jocuri', JSON.stringify(IDS.filter((id) => b.jl_jocuri.includes(id))));
  }
  for (const [c, lista] of [['jl_de', DE_LA], ['jl_pana', PANA_LA]]) {
    if (!(c in b)) continue;
    const v = b[c] === null || b[c] === '' ? null : String(b[c]);
    if (v !== null && !lista.includes(v)) nepermis();
    pune(c, v);
  }
  if (!sets.length) return setari(studentId);
  run('INSERT INTO setari_copil (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', studentId);
  run(`UPDATE setari_copil SET ${sets.join(', ')}, updated_at = datetime('now') WHERE student_id = ?`, ...vals, studentId);
  return setari(studentId);
}

const randAzi = (studentId, zi = F().ziRo()) => one('SELECT * FROM joaca_libera_zi WHERE student_id = ? AND zi = ?', studentId, zi);

/** Lecțiile reușite azi: lecțiile din drum și lecțiile animate (fiecare lecție o dată pe zi). */
const lectiiAzi = (studentId) =>
  one("SELECT COUNT(DISTINCT sursa || ':' || ref) AS n FROM stele_copil WHERE student_id = ? AND zi = ? AND sursa IN ('lectie', 'animata')", studentId, F().ziRo())?.n || 0;
/** Minutele de învățat azi: timpul zilei, fără joaca liberă. */
const minuteInvatatAzi = (studentId) => Math.floor(Math.max(0, F().timpAzi(studentId) - (randAzi(studentId)?.sec_zi || 0)) / 60);

/**
 * Starea pentru copil (și pentru părinte): e pornită? s-a deschis? câte minute mai are? ce jocuri?
 * motiv: de ce nu se poate juca acum (null = se poate): 'blocat' | 'noapte' | 'devreme' | 'tarziu' | 'gata' | 'timp_zi'.
 */
function stare(s) {
  const st = setari(s.id);
  const rand = randAzi(s.id);
  const folosit = rand?.sec || 0;
  const total = st.minute * 60;
  const progres = st.regula === 'lectii' ? { fel: 'lectii', facut: lectiiAzi(s.id), trebuie: st.prag }
    : st.regula === 'minute' ? { fel: 'minute', facut: minuteInvatatAzi(s.id), trebuie: st.prag } : { fel: 'oricand', facut: 0, trebuie: 0 };
  let deblocat = !!rand?.deblocat || st.regula === 'oricand' || progres.facut >= progres.trebuie;
  // deschiderea se ține minte pe zi (minutele de învățat nu mai scad, iar lecțiile de azi nu se mai pierd)
  if (st.activ && deblocat && !rand?.deblocat) {
    run('INSERT INTO joaca_libera_zi (student_id, zi, deblocat) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET deblocat = 1', s.id, F().ziRo());
  }
  if (rand?.deblocat) deblocat = true;
  const ramasZi = F().ramas(s.id); // null = fără limită pe zi
  const ramas = Math.max(0, total - folosit);
  const ora = SC().oraRo();
  let motiv = null;
  if (SC().noapte(s.id)) motiv = 'noapte';
  else if (!deblocat) motiv = 'blocat';
  else if (st.de && ora < st.de) motiv = 'devreme';
  else if (st.pana && ora >= st.pana) motiv = 'tarziu';
  else if (ramas === 0) motiv = 'gata';
  else if (ramasZi === 0) motiv = 'timp_zi';
  const jocuri = JOCURI.filter((j) => st.jocuri.includes(j.id));
  return {
    activ: st.activ,
    minute: st.minute,
    regula: st.regula,
    de: st.de,
    pana: st.pana,
    progres,
    deblocat,
    folosit_sec: folosit,
    ramas_sec: ramas,
    ramas_zi: ramasZi,
    motiv,
    deschis: st.activ && motiv === null && jocuri.length > 0,
    jocuri,
    toate: IDS, // jocurile care țin de joaca liberă (cât e pornită, cele nealese nu apar deloc)
  };
}

/** Copilul deschide un joc de pe tabla „🎈 Joacă liberă”: se poate acum? */
function porneste(s, joc) {
  const st = stare(s);
  if (!st.activ) throw new HttpError(403, 'Joaca liberă nu e pornită de părinte.');
  if (!st.jocuri.some((j) => j.id === joc)) throw new HttpError(403, 'Jocul ăsta nu e în joaca liberă.');
  if (!st.deschis) throw new HttpError(st.motiv === 'gata' || st.motiv === 'timp_zi' ? 429 : 403, MESAJ[st.motiv] || MESAJ.blocat);
  return { ...st, joc };
}
const MESAJ = {
  blocat: 'Joaca liberă se deschide după lecțiile de azi.',
  noapte: 'E ora de culcare. Ne jucăm mâine!',
  devreme: 'Joaca liberă se deschide mai târziu azi.',
  tarziu: 'Gata joaca pe azi! Mâine iar.',
  gata: 'Gata joaca pe azi! Mâine iar.',
  timp_zi: 'Timpul de azi s-a terminat.',
};

/**
 * Un „puls” din joc (la 20 de secunde): numărăm secundele de joacă liberă, cel mult cât a ales părintele pe zi.
 * cuTimpZi: secundele intră și în timpul pe zi (contul gratuit sau limită pusă de părinte), ca la orice joc.
 */
function adauga(s, joc, sec, cuTimpZi) {
  if (!IDS.includes(joc)) throw new HttpError(400, 'Jocul nu există.');
  const st = stare(s);
  if (!st.deschis || !st.jocuri.some((j) => j.id === joc)) return st;
  const n = Math.max(0, Math.min(Math.round(Number(sec) || 0), st.ramas_sec));
  if (!n) return st;
  const zi = F().ziRo();
  const rand = randAzi(s.id, zi);
  let pe = {};
  try {
    pe = JSON.parse(rand?.jocuri || '{}');
  } catch {}
  pe[joc] = (pe[joc] || 0) + n;
  run(`INSERT INTO joaca_libera_zi (student_id, zi, sec, sec_zi, deblocat, jocuri) VALUES (?, ?, ?, ?, 1, ?)
       ON CONFLICT (student_id, zi) DO UPDATE SET sec = sec + excluded.sec, sec_zi = sec_zi + excluded.sec_zi, jocuri = excluded.jocuri`,
  s.id, zi, n, cuTimpZi ? n : 0, JSON.stringify(pe));
  F().ziActiva(s.id);
  if (cuTimpZi) F().adaugaTimp(s.id, n);
  return stare(s);
}

/** Pentru părinte: minutele de joacă liberă azi și între două zile (raportul săptămânii), cu jocurile. */
function pentruParinte(studentId, de, pana) {
  const azi = randAzi(studentId)?.sec || 0;
  const randuri = all('SELECT zi, sec, jocuri FROM joaca_libera_zi WHERE student_id = ? AND zi BETWEEN ? AND ?', studentId, de, pana);
  const pe = new Map();
  for (const r of randuri) {
    let j = {};
    try {
      j = JSON.parse(r.jocuri || '{}');
    } catch {}
    for (const [id, sec] of Object.entries(j)) pe.set(id, (pe.get(id) || 0) + sec);
  }
  const sec = randuri.reduce((a, r) => a + r.sec, 0);
  return {
    activ: setari(studentId).activ,
    azi_min: Math.round(azi / 60),
    minute: Math.round(sec / 60),
    zile: randuri.filter((r) => r.sec > 0).length,
    jocuri: [...pe.entries()].sort((a, b) => b[1] - a[1]).map(([id, s]) => ({ ...(JOCURI.find((x) => x.id === id) || { id, titlu: id, icon: '🎈' }), min: Math.round(s / 60) })),
  };
}

module.exports = { JOCURI, IDS, MINUTE, REGULI, PRAG, DE_LA, PANA_LA, setari, optiuni, salveaza, stare, porneste, adauga, pentruParinte, lectiiAzi };
