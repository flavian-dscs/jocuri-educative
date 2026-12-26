'use strict';
// 🗝️ Cufărul cu jocuri: jocurile nu sunt toate deschise din prima, ca un copil mic să nu fie copleșit.
//  - câteva sunt deschise de la început (START);
//  - altele se DESCOPERĂ singure, la etape: după un număr de lecții terminate (DESCOPERIRI);
//  - restul le ALEGE copilul, cu 🔑 chei: o cheie pentru fiecare lecție terminată și două pentru fiecare
//    medalie din Marea provocare a săptămânii. Cheile sunt progres, nu bani (o singură monedă: 💰 bănuții):
//    nu se cheltuie și nu scad niciodată; la fiecare COST chei strânse, copilul alege încă un joc.
// Cheile și descoperirile se socotesc din ce a făcut copilul (lecții, medalii), deci copiii care aveau deja
// progres primesc totul retroactiv. Se ține minte doar ce a ales copilul cu chei și ce descoperiri a văzut.
// Părintele poate deschide tot („Toate jocurile deschise” în setările copilului).
// Lecțiile, poveștile, Scriem, atelierul, albumul, garderoba și întrebările de la „Hai la joacă” sunt mereu deschise.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

const COST = 3; // la câte chei strânse se mai deschide un joc ales de copil
// jocurile aplicației (celelalte vin din catalogul jocurilor clasei)
const APP = {
  animale: ['Animăluțele mele', '🥚'],
  traseu: ['Traseul cu obstacole', '🏃'],
  magazin: ['Magazinul meu', '🏪'],
  lume: ['Lumea Cuburilor', '🏗️'],
  meserii: ['De-a meseriile', '👷'],
  'traseu-meu': ['Traseul meu', '🛠️'],
  oras: ['Orașul sKOOLplay', '🏙️'],
  sah: ['Școala de șah', '♟️'],
  culori: ['Bătălia Culorilor', '💦'],
  cartile: ['Cărțile lui Kooli', '🃏'],
  gradina: ['Grădina mea', '🌱'],
  sporturi: ['Ești arbitru!', '🏅'],
};
const START = ['animale', 'traseu', 'x-si-0', 'sotron'];
// [lecții terminate, joc]
const DESCOPERIRI = [
  [2, 'magazin'],
  [4, 'spanzuratoarea'],
  [6, 'lume'],
  [8, 'sah'],
  [9, 'nu-te-supara-frate'],
  [10, 'oras'],
  [12, 'meserii'],
  [14, 'culori'],
  [16, 'escape-classroom'],
  [18, 'cartile'],
  [20, 'traseu-meu'],
  [22, 'gradina'],
  [24, 'sporturi'],
  [25, 'quiz-arena'],
  [30, 'tara-tara'],
  [40, 'edu-olympics'],
];
const CU_CHEI = ['elasticul', 'pictorii-isteti', 'fazan', 'academia-cuvintelor', 'matematica-aventurilor', 'statuile', 'sarpele', 'ratele-si-vanatorii', 'vapoare', 'atelierul-logicii', 'tari-orase'];

db.exec(`CREATE TABLE IF NOT EXISTS cufar_jocuri (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc         TEXT NOT NULL,
  cum         TEXT NOT NULL,                 -- 'ales' (cu chei) | 'descoperit' (văzut de copil)
  chei        INTEGER NOT NULL DEFAULT 0,
  la          TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, joc)
)`);

/** Titlul și iconița unui joc (al aplicației sau al clasei). */
function info(id) {
  if (Object.hasOwn(APP, String(id))) return { titlu: APP[id][0], icon: APP[id][1], fel: 'app' };
  const g = require('./games').GAMES.find((x) => x.id === id);
  return g ? { titlu: g.title, icon: g.icon, fel: 'clasa' } : null;
}

/** Lecțiile terminate: lecțiile din drum și lecțiile animate (fiecare pas de învățat contează). */
function lectii(studentId) {
  const d = one('SELECT COUNT(*) AS n FROM drum WHERE student_id = ? AND facuta = 1', studentId)?.n || 0;
  let a = 0;
  try {
    a = one('SELECT COUNT(*) AS n FROM animata_nivel WHERE student_id = ?', studentId)?.n || 0;
  } catch {}
  return d + a;
}
function medalii(studentId) {
  try {
    require('./test-saptamana');
    return one('SELECT COUNT(*) AS n FROM trofee_saptamana WHERE student_id = ? AND medalie IS NOT NULL', studentId)?.n || 0;
  } catch {
    return 0;
  }
}
function cheiTeste(studentId) {
  try {
    return require('./test-unitate').chei(studentId);
  } catch {
    return 0;
  }
}
// 🧪 Pe perioada testării (înainte de lansare), toate jocurile sunt deschise pentru toți copiii, din prima.
// La lansare: CUFAR_TREPTAT=1 (sau schimbă valoarea de aici), ca jocurile să se deschidă iar treptat.
const PENTRU_TESTARE = process.env.CUFAR_TREPTAT !== '1';
// La lansare, conturile care existau deja păstrează toate jocurile deschise (decizia lui Flavian, 26.12.2026): la prima
// pornire cu CUFAR_TREPTAT=1 se ține minte cel mai mare id de copil de atunci; doar copiii adăugați după pornesc treptat.
// Se scrie o singură dată (oprirea și repornirea comutatorului nu-l mută).
let PRAG_VECHI = 0;
if (!PENTRU_TESTARE) {
  db.exec('CREATE TABLE IF NOT EXISTS setari (cheie TEXT PRIMARY KEY, valoare TEXT NOT NULL)');
  run("INSERT OR IGNORE INTO setari (cheie, valoare) VALUES ('cufar_treptat_prag', (SELECT CAST(COALESCE(MAX(id), 0) AS TEXT) FROM students))");
  PRAG_VECHI = Number(one("SELECT valoare FROM setari WHERE cheie = 'cufar_treptat_prag'")?.valoare) || 0;
}
const toateDeschise = (studentId) =>
  PENTRU_TESTARE || studentId <= PRAG_VECHI || !!one('SELECT toate_jocurile FROM setari_copil WHERE student_id = ?', studentId)?.toate_jocurile;

/**
 * Starea cufărului: ce e deschis, ce se descoperă și când, ce se poate alege cu chei.
 * nou: descoperirile pe care copilul încă nu le-a văzut (pentru „Ai descoperit un joc nou!”).
 */
function stare(s) {
  const n = lectii(s.id);
  const randuri = new Map(all('SELECT joc, cum, chei FROM cufar_jocuri WHERE student_id = ?', s.id).map((r) => [r.joc, r]));
  const castigate = n + 2 * medalii(s.id) + cheiTeste(s.id); // + cheile de la testele unităților (Bine 1, Foarte bine 2)
  const alese = [...randuri.values()].filter((r) => r.cum === 'ales').length;
  const deAles = Math.max(0, Math.floor(castigate / COST) - alese); // câte jocuri poate alege acum
  const toate = toateDeschise(s.id);
  const jocuri = [];
  const nou = [];
  for (const id of START) jocuri.push({ id, ...info(id), cum: 'start', deschis: true });
  for (const [prag, id] of DESCOPERIRI) {
    const deschis = toate || n >= prag;
    if (n >= prag && !randuri.has(id) && !toate) nou.push(id);
    jocuri.push({ id, ...info(id), cum: 'descoperire', prag, deschis });
  }
  for (const id of CU_CHEI) jocuri.push({ id, ...info(id), cum: 'chei', cost: COST, deschis: toate || randuri.get(id)?.cum === 'ales' });
  const urm = DESCOPERIRI.find(([prag]) => n < prag);
  return {
    lectii: n,
    toate,
    // cheile strânse (nu scad niciodată); la fiecare `cost` chei se mai alege un joc
    chei: { castigate, cost: COST, alese, de_ales: deAles, urmatorul_la: COST * (alese + deAles + 1) },
    jocuri: jocuri.filter((j) => j.titlu),
    deschise: jocuri.filter((j) => j.deschis).map((j) => j.id),
    nou: nou.map((id) => ({ id, ...info(id) })),
    urmatoarea: urm ? { prag: urm[0], lipsa: urm[0] - n } : null,
  };
}

/** Copilul deschide un joc cu chei. */
function deschide(s, joc) {
  if (!CU_CHEI.includes(joc)) throw new HttpError(400, 'Jocul acesta nu se deschide cu chei.');
  const st = stare(s);
  if (st.deschise.includes(joc)) return { ...st, deschis: joc };
  if (st.chei.de_ales < 1) throw new HttpError(402, `Următorul joc se deschide la ${st.chei.urmatorul_la} chei. Mai fă câteva lecții!`);
  run("INSERT INTO cufar_jocuri (student_id, joc, cum, chei) VALUES (?, ?, 'ales', ?)", s.id, joc, COST);
  return { ...stare(s), deschis: joc };
}

/** Descoperirile au fost arătate copilului. */
function vazut(s) {
  for (const x of stare(s).nou) run("INSERT OR IGNORE INTO cufar_jocuri (student_id, joc, cum) VALUES (?, ?, 'descoperit')", s.id, x.id);
  return stare(s);
}

/** Jocul e deschis pentru copil? (jocurile necunoscute cufărului rămân deschise) */
function eDeschis(studentId, joc) {
  const cunoscut = START.includes(joc) || DESCOPERIRI.some(([, id]) => id === joc) || CU_CHEI.includes(joc);
  if (!cunoscut) return true;
  return stare({ id: studentId }).deschise.includes(joc);
}

module.exports = { stare, deschide, vazut, eDeschis, lectii, START, DESCOPERIRI, CU_CHEI, COST, APP, PENTRU_TESTARE };
