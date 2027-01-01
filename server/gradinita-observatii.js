'use strict';
// 📓 Jurnalul de observații, 📋 Fișa de apreciere și 📝 Ciorna Raportului descriptiv (grădinița, G3 + G4 + G8 din
// docs/analiza-piata/README.md; sursele în docs/gradinita/A-curriculum-evaluare.md, 3.2 și 3.3).
//
// - Jurnalul: educatoarea scrie de pe telefon, în 10–20 de secunde, ce a văzut la unul sau mai mulți copii: textul (cel
//   mult 500 de caractere), domeniile de dezvoltare A–E (aceleași ca la activități, idei-gradinita.js), opțional activitatea
//   din săptămâna grupei și data. „Golurile” arată, pe copil, domeniile cu puține observații: doar numere, fără clasamente.
// - Fișa de apreciere: indicatorii pe domenii, cu A (atins) / D (în dezvoltare) / Ns (necesită sprijin), în 3 momente
//   (inițială, intermediară, finală). Lângă indicatori stau observațiile copilului la domeniul lor: educatoarea decide
//   fiecare nivel, aplicația nu bifează nimic singură. Progresul se arată doar față de copilul însuși.
//   Indicatorii sunt o STRUCTURĂ PROPUSĂ după Anexa 4 a Curriculumului 2019 (textul oficial nu e în depozit): de verificat
//   cu o educatoare (SARCINI.md).
// - Ciorna Raportului descriptiv (grupa mare): se face fără AI, din nivelurile salvate în fișă și din observațiile alese de
//   educatoare, cu propoziții fixe pe domeniu și nivel. Educatoarea o schimbă cum vrea și o salvează. Nu este documentul
//   oficial (acela se completează cu profesorul consilier școlar, pe formularul CNPEE).
//
// Cine vede: doar educatoarele grupei și directorul (nu secretariatul, nu contabilitatea, nu părinții).
// Cine scrie: doar educatoarele grupei (directorul citește; un director trecut la grupă ca educatoare scrie).
// O observație o schimbă sau o șterge doar cine a scris-o. Când copilul pleacă din grădiniță, ale lui rămân în arhivă până după
// anul școlar următor, apoi se șterg (📦 gradinita-pastrare.js); în jurnalul grupei nu mai apar.
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const I = require('./idei-gradinita');
const P = require('./plan-gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_observatii (
  id              INTEGER PRIMARY KEY,
  org_id          INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id        INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  zi              TEXT NOT NULL,
  text            TEXT NOT NULL,
  domenii         TEXT NOT NULL,
  activitate_id   TEXT,
  activitate_text TEXT NOT NULL DEFAULT '',
  autor_id        INTEGER REFERENCES users(id) ON DELETE SET NULL,
  schimbata       INTEGER NOT NULL DEFAULT 0,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_observatii ON gr_observatii(grupa_id, zi);
CREATE TABLE IF NOT EXISTS gr_observatie_copii (
  observatie_id INTEGER NOT NULL REFERENCES gr_observatii(id) ON DELETE CASCADE,
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  PRIMARY KEY (observatie_id, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_gr_observatie_copii ON gr_observatie_copii(copil_id);
CREATE TABLE IF NOT EXISTS gr_fisa (
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  an            TEXT NOT NULL,
  moment        TEXT NOT NULL CHECK (moment IN ('initiala','intermediara','finala')),
  niveluri      TEXT NOT NULL DEFAULT '{}',
  alt_text      TEXT NOT NULL DEFAULT '',
  concluzii     TEXT NOT NULL DEFAULT '',
  discutat_la   TEXT,
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (copil_id, an, moment)
);
CREATE TABLE IF NOT EXISTS gr_raport_ciorna (
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  an            TEXT NOT NULL,
  sectiuni      TEXT NOT NULL DEFAULT '[]',
  observatii    TEXT NOT NULL DEFAULT '[]',
  sursa         TEXT,
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (copil_id, an)
);
`);

const DOMENII = I.DEZVOLTARE; // A–E, ca la activități
const CHEI = Object.keys(DOMENII);
const SCURT = { A: 'Fizic, sănătate, igienă', B: 'Socio-emoțional', C: 'Atitudini în învățare', D: 'Limbaj și comunicare', E: 'Cognitiv, cunoașterea lumii' };
const MAX_TEXT = 500;
const NIVELURI = { A: 'Atins', D: 'În dezvoltare', Ns: 'Necesită sprijin' };
const MOMENTE = { initiala: 'Apreciere inițială', intermediara: 'Apreciere intermediară (pe parcurs)', finala: 'Apreciere finală' };
const PERIOADE = { luna: 'Luna aceasta', luni3: 'Ultimele 3 luni', an: 'Anul școlar' };
const ETICHETA_PROPUSA = 'Structură propusă, de verificat cu o educatoare: indicatorii urmează domeniile Curriculumului 2019 și Anexa 4 (fișa dinaintea clasei pregătitoare), dar nu sunt textul oficial.';

// 📋 Indicatorii fișei (structură propusă). t: „copilul …” (persoana a III-a), s: „… să …” (pentru ciornă).
// Fără cuvinte cu gen (singur/singură), ca propozițiile să meargă la orice copil.
const INDICATORI = [
  ['A', 'A1', 'Are o postură bună și se mișcă sigur: aleargă, sare, aruncă și prinde mingea', 'are o postură bună și se mișcă sigur (aleargă, sare, aruncă și prinde mingea)', 'să se miște sigur (să alerge, să sară, să arunce și să prindă mingea)'],
  ['A', 'A2', 'Se îmbracă, se încalță și își leagă șireturile fără ajutor', 'se îmbracă, se încalță și își leagă șireturile fără ajutor', 'să se îmbrace, să se încalțe și să-și lege șireturile fără ajutor'],
  ['A', 'A3', 'Își folosește simțurile ca să exploreze ce e în jur', 'își folosește simțurile ca să exploreze ce e în jur', 'să-și folosească simțurile ca să exploreze ce e în jur'],
  ['A', 'A4', 'Se descurcă fără ajutor la igiena personală (spălatul pe mâini, toaleta)', 'se descurcă fără ajutor la igiena personală', 'să se descurce fără ajutor la igiena personală'],
  ['A', 'A5', 'Respectă regulile de siguranță în joc și în jocul de rol', 'respectă regulile de siguranță în joc', 'să respecte regulile de siguranță în joc'],
  ['B', 'B1', 'Urmează indicațiile adulților', 'urmează indicațiile adulților', 'să urmeze indicațiile adulților'],
  ['B', 'B2', 'Intră în joc și în discuții din proprie inițiativă, cu copiii și cu adulții', 'intră în joc și în discuții din proprie inițiativă', 'să intre în joc și în discuții din proprie inițiativă'],
  ['B', 'B3', 'Își adaptează comportamentul la regulile unui loc nou (bibliotecă, muzeu, teatru)', 'își adaptează comportamentul la regulile unui loc nou (bibliotecă, muzeu, teatru)', 'să-și adapteze comportamentul la regulile unui loc nou'],
  ['B', 'B4', 'Își spune numele, prenumele, vârsta, localitatea și țara', 'își spune numele, prenumele, vârsta, localitatea și țara', 'să-și spună numele, prenumele, vârsta, localitatea și țara'],
  ['B', 'B5', 'Își împărtășește emoțiile și le recunoaște la ceilalți', 'își împărtășește emoțiile și le recunoaște la ceilalți', 'să-și împărtășească emoțiile și să le recunoască la ceilalți'],
  ['C', 'C1', 'Pune întrebări despre ce se schimbă în jur', 'pune întrebări despre ce se schimbă în jur', 'să pună întrebări despre ce se schimbă în jur'],
  ['C', 'C2', 'Arată dorința de a afla lucruri noi', 'arată dorința de a afla lucruri noi', 'să arate dorința de a afla lucruri noi'],
  ['C', 'C3', 'Își face planul unei activități în 3–4 pași', 'își face planul unei activități în 3–4 pași', 'să-și facă planul unei activități în 3–4 pași'],
  ['C', 'C4', 'Își păstrează atenția aproximativ 20 de minute la o activitate, fără supraveghere', 'își păstrează atenția aproximativ 20 de minute la o activitate', 'să-și păstreze atenția aproximativ 20 de minute la o activitate'],
  ['C', 'C5', 'Găsește forme noi de a se exprima (desen, joc de rol, muzică)', 'găsește forme noi de a se exprima (desen, joc de rol, muzică)', 'să găsească forme noi de a se exprima'],
  ['C', 'C6', 'Combină materiale și idei în moduri noi', 'combină materiale și idei în moduri noi', 'să combine materiale și idei în moduri noi'],
  ['D', 'D1', 'Povestește o întâmplare respectând succesiunea faptelor', 'povestește o întâmplare respectând succesiunea faptelor', 'să povestească o întâmplare respectând succesiunea faptelor'],
  ['D', 'D2', 'Face acordul de gen, număr, persoană și timp când vorbește', 'face acordul de gen, număr, persoană și timp când vorbește', 'să facă acordul de gen, număr, persoană și timp când vorbește'],
  ['D', 'D3', 'Vorbește în propoziții dezvoltate și în fraze', 'vorbește în propoziții dezvoltate și în fraze', 'să vorbească în propoziții dezvoltate și în fraze'],
  ['D', 'D4', 'Ascultă o poveste citită până la final', 'ascultă o poveste citită până la final', 'să asculte o poveste citită până la final'],
  ['D', 'D5', 'Recunoaște literele mari și mici de tipar și le leagă de sunete', 'recunoaște literele de tipar și le leagă de sunete', 'să recunoască literele de tipar și să le lege de sunete'],
  ['D', 'D6', 'Înțelege la ce folosește scrisul (etichete, felicitări, liste)', 'înțelege la ce folosește scrisul', 'să înțeleagă la ce folosește scrisul'],
  ['E', 'E1', 'Grupează obiecte după două criterii (de exemplu culoare și formă)', 'grupează obiecte după două criterii', 'să grupeze obiecte după două criterii'],
  ['E', 'E2', 'Rezolvă probleme împreună cu alți copii', 'rezolvă probleme împreună cu alți copii', 'să rezolve probleme împreună cu alți copii'],
  ['E', 'E3', 'Numără până la 10 (sau 20) și leagă numărul de cantitate', 'numără până la 10 și leagă numărul de cantitate', 'să numere până la 10 și să lege numărul de cantitate'],
  ['E', 'E4', 'Recunoaște, creează și copiază forme', 'recunoaște, creează și copiază forme', 'să recunoască, să creeze și să copieze forme'],
  ['E', 'E5', 'Descrie de ce au nevoie ființele vii (plante, animale, oameni)', 'descrie de ce au nevoie ființele vii', 'să descrie de ce au nevoie ființele vii'],
  ['E', 'E6', 'Descrie vremea și folosește repere de timp (anotimpurile, zilele săptămânii)', 'descrie vremea și folosește repere de timp (anotimpurile, zilele săptămânii)', 'să descrie vremea și să folosească repere de timp'],
].map(([domeniu, id, text, t, s]) => ({ domeniu, id, text, t, s }));
const INDICATOR = Object.fromEntries(INDICATORI.map((x) => [x.id, x]));

// 📝 Secțiunile ciornei, în ordinea Raportului descriptiv (OME 6.584/2024, Anexa 1): B.1, B.2.1, B.2.2, B.3.1, B.3.2, observații.
const SECTIUNI = [
  { cheie: 'A', titlu: 'Dezvoltarea fizică', nume: 'dezvoltarea fizică' },
  { cheie: 'E', titlu: 'Dezvoltarea cognitivă și cunoașterea lumii', nume: 'dezvoltarea cognitivă și cunoașterea lumii' },
  { cheie: 'D', titlu: 'Limbajul, comunicarea, premisele citirii și scrierii', nume: 'limbaj și comunicare' },
  { cheie: 'B', titlu: 'Dezvoltarea socioemoțională', nume: 'dezvoltarea socioemoțională' },
  { cheie: 'C', titlu: 'Capacități și atitudini în învățare', nume: 'capacitățile și atitudinile în învățare' },
  { cheie: 'final', titlu: 'Observații, aprecieri și recomandări' },
];
const MAX_SECTIUNE = 3000;
const NIVELE_RAPORT = ['mare', 'combinata']; // raportul se face la finalul grupei mari (la o grupă combinată, pentru cei mari)

// ---------------------------------------------------------------- unelte
const curat = G.curat;
const azi = () => G.azi();
/** Anul școlar al unei zile: din septembrie începe anul nou („2026-2027”). */
function anScolar(zi = azi()) {
  const y = Number(zi.slice(0, 4));
  const m = Number(zi.slice(5, 7));
  return m >= 9 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}
const anValid = (an) => (/^\d{4}-\d{4}$/.test(String(an || '')) && Number(an.slice(5)) === Number(an.slice(0, 4)) + 1 ? an : anScolar());
const inceputAn = (an) => `${an.slice(0, 4)}-09-01`;
const sfarsitAn = (an) => `${an.slice(5)}-08-31`;
const json = (s, implicit) => { try { return JSON.parse(s); } catch { return implicit; } };
const lista = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} și ${xs[xs.length - 1]}`);
/** O zi reală (2026-02-30 nu trece). */
const ziBuna = (z) => G.eData(z) && new Date(`${z}T12:00:00Z`).toISOString().slice(0, 10) === z;
const dataRo = (zi) => `${zi.slice(8, 10)}.${zi.slice(5, 7)}.${zi.slice(0, 4)}`;

// ---------------------------------------------------------------- acces
const eEducatoareaGrupei = (user, gr) => !!one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ? AND user_id = ?', gr.id, user.id);
/** Observațiile, fișa și ciorna le văd doar educatoarele grupei și directorul. */
function poateVedea(user, g, gr) {
  if (g.tip !== 'gradinita') return false;
  if (G.eConducere(g)) return true;
  return g.role === 'profesor' && eEducatoareaGrupei(user, gr);
}
/** Le scriu doar educatoarele grupei (și directorul, dacă e trecut la grupă ca educatoare). */
const poateScrie = (user, g, gr) => g.tip === 'gradinita' && ['profesor', 'director'].includes(g.role) && eEducatoareaGrupei(user, gr);
/** Grupa, dacă utilizatorul îi vede observațiile (altfel 403/404). */
function grupaPentru(user, g, gid) {
  const gr = G.grupa(user, g, gid);
  if (!poateVedea(user, g, gr)) throw new HttpError(403, 'Observațiile, fișa de apreciere și ciorna raportului le văd doar educatoarele grupei și directorul.');
  return gr;
}
function verificaScrie(user, g, gr) {
  if (!poateScrie(user, g, gr)) throw new HttpError(403, 'Le scriu educatoarele grupei. Directorul le poate citi.');
}

// ---------------------------------------------------------------- 📓 observațiile
const copiiObs = (ids) => {
  if (!ids.length) return new Map();
  const r = all(`SELECT oc.observatie_id, c.id, c.prenume, c.nume FROM gr_observatie_copii oc JOIN gr_copii c ON c.id = oc.copil_id AND c.activ = 1 WHERE oc.observatie_id IN (${ids.map(() => '?').join(',')}) ORDER BY c.nume, c.prenume`, ...ids);
  const m = new Map();
  for (const x of r) { if (!m.has(x.observatie_id)) m.set(x.observatie_id, []); m.get(x.observatie_id).push({ id: x.id, prenume: x.prenume, nume: x.nume }); }
  return m;
};
function observatiiOut(randuri, user) {
  const copii = copiiObs(randuri.map((r) => r.id));
  const ids = [...new Set(randuri.map((r) => r.autor_id).filter(Boolean))];
  const autori = new Map(ids.length ? all(`SELECT id, name FROM users WHERE id IN (${ids.map(() => '?').join(',')})`, ...ids).map((u) => [u.id, u.name]) : []);
  return randuri.map((r) => ({
    id: r.id, zi: r.zi, text: r.text, domenii: r.domenii.split(',').filter(Boolean), activitate_id: r.activitate_id || null, activitate: r.activitate_text || '',
    copii: copii.get(r.id) || [], autor: autori.get(r.autor_id) || '', a_mea: !!user && r.autor_id === user.id, schimbata: !!r.schimbata,
  }));
}

function valideaza(gr, b) {
  const text = curat(b.text, MAX_TEXT + 1);
  if (text.length < 3) throw new HttpError(400, 'Scrieți pe scurt ce ați observat.');
  if (text.length > MAX_TEXT) throw new HttpError(400, `Observația are cel mult ${MAX_TEXT} de caractere.`);
  const domenii = [...new Set(Array.isArray(b.domenii) ? b.domenii.map(String) : [])].filter((d) => CHEI.includes(d)).sort();
  if (!domenii.length) throw new HttpError(400, 'Alegeți cel puțin un domeniu (A–E).');
  const ids = [...new Set(Array.isArray(b.copii) ? b.copii.map(Number) : [])];
  if (!ids.length) throw new HttpError(400, 'Alegeți cel puțin un copil.');
  const aiGrupei = new Set(G.copiiGrupei(gr.id).map((c) => c.id));
  if (ids.some((id) => !aiGrupei.has(id))) throw new HttpError(400, 'Un copil ales nu este în această grupă.');
  const zi = b.zi == null || b.zi === '' ? azi() : String(b.zi);
  if (!ziBuna(zi)) throw new HttpError(400, 'Data nu este validă.');
  if (zi > azi()) throw new HttpError(400, 'Observația se scrie pentru azi sau pentru o zi trecută.');
  if (zi < G.ziPlus(azi(), -400)) throw new HttpError(400, 'Data este prea veche (cel mult un an în urmă).');
  let activitateId = null;
  let activitateText = '';
  if (b.activitate_id) {
    const a = I.ACTIVITATI.find((x) => x.id === String(b.activitate_id));
    if (!a) throw new HttpError(400, 'Activitatea nu există.');
    activitateId = a.id;
    activitateText = a.titlu;
  } else if (b.activitate_text) activitateText = G.nume1(b.activitate_text, 120); // tema săptămânii sau o activitate a educatoarei
  return { text, domenii, ids, zi, activitateId, activitateText };
}

function adauga(user, g, gr, b) {
  verificaScrie(user, g, gr);
  const v = valideaza(gr, b || {});
  db.exec('BEGIN');
  try {
    const id = Number(run('INSERT INTO gr_observatii (org_id, grupa_id, zi, text, domenii, activitate_id, activitate_text, autor_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      g.id, gr.id, v.zi, v.text, v.domenii.join(','), v.activitateId, v.activitateText, user.id).lastInsertRowid);
    for (const c of v.ids) run('INSERT INTO gr_observatie_copii (observatie_id, copil_id) VALUES (?, ?)', id, c);
    db.exec('COMMIT');
    return observatiiOut([one('SELECT * FROM gr_observatii WHERE id = ?', id)], user)[0];
  } catch (e) { db.exec('ROLLBACK'); throw e; }
}
function aMea(user, gr, id) {
  const o = one('SELECT * FROM gr_observatii WHERE id = ? AND grupa_id = ?', Number(id), gr.id);
  if (!o) throw new HttpError(404, 'Observația nu există.');
  if (o.autor_id !== user.id) throw new HttpError(403, 'O observație o schimbă sau o șterge doar cine a scris-o.');
  return o;
}
function schimba(user, g, gr, id, b) {
  verificaScrie(user, g, gr);
  const o = aMea(user, gr, id);
  const v = valideaza(gr, b || {});
  db.exec('BEGIN');
  try {
    run("UPDATE gr_observatii SET zi = ?, text = ?, domenii = ?, activitate_id = ?, activitate_text = ?, schimbata = 1, updated_at = datetime('now') WHERE id = ?",
      v.zi, v.text, v.domenii.join(','), v.activitateId, v.activitateText, o.id);
    run('DELETE FROM gr_observatie_copii WHERE observatie_id = ?', o.id);
    for (const c of v.ids) run('INSERT INTO gr_observatie_copii (observatie_id, copil_id) VALUES (?, ?)', o.id, c);
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return observatiiOut([one('SELECT * FROM gr_observatii WHERE id = ?', o.id)], user)[0];
}
function sterge(user, g, gr, id) {
  verificaScrie(user, g, gr);
  const o = aMea(user, gr, id);
  run('DELETE FROM gr_observatii WHERE id = ?', o.id);
  return { ok: true };
}

/** Observațiile grupei (sau ale unui copil), cele mai noi întâi; filtru pe domeniu și pe perioadă. */
function observatii(user, gr, q = {}) {
  // 📦 doar observațiile cu măcar un copil încă în grădiniță (ale copiilor plecați stau în arhiva lor, gradinita-pastrare.js)
  const cond = ['o.grupa_id = ?', 'EXISTS (SELECT 1 FROM gr_observatie_copii k JOIN gr_copii c ON c.id = k.copil_id WHERE k.observatie_id = o.id AND c.activ = 1)'];
  const args = [gr.id];
  if (q.copil) { cond.push('o.id IN (SELECT observatie_id FROM gr_observatie_copii WHERE copil_id = ?)'); args.push(Number(q.copil)); }
  if (CHEI.includes(q.domeniu)) { cond.push("(',' || o.domenii || ',') LIKE ?"); args.push(`%,${q.domeniu},%`); }
  if (G.eData(q.de)) { cond.push('o.zi >= ?'); args.push(q.de); }
  if (G.eData(q.pana)) { cond.push('o.zi <= ?'); args.push(q.pana); }
  const lim = Math.min(Math.max(Number(q.limita) || 200, 1), 500);
  return observatiiOut(all(`SELECT o.* FROM gr_observatii o WHERE ${cond.join(' AND ')} ORDER BY o.zi DESC, o.id DESC LIMIT ${lim}`, ...args), user);
}

/** Activitățile săptămânii în curs din „🗓️ Anul grupei” (pentru legătura opțională a observației). */
function saptamanaGrupei(gr) {
  const pl = P.plan(gr);
  const c = pl.sloturi.find((s) => s.slot === pl.curenta)?.saptamana;
  if (!c) return null;
  const p = I.PLANURI[c.id] || {};
  return {
    id: c.id, emoji: c.emoji, titlu: c.titlu,
    activitati: (p.zile || []).flatMap((z) => (z.activitati || []).map((a) => ({ id: a.id, titlu: a.titlu, zi: z.zi, dezvoltare: I.etichetaDezvoltare(a) }))),
  };
}

function inceputPerioada(perioada) {
  const z = azi();
  if (perioada === 'luni3') return G.ziPlus(z, -91);
  if (perioada === 'an') return inceputAn(anScolar(z));
  return `${z.slice(0, 7)}-01`;
}
/**
 * 🕳️ Golurile: pe fiecare copil (în ordinea listei grupei, nu după număr), câte observații are la fiecare domeniu în
 * perioada aleasă. Doar numere, pentru educatoare: „la C nu aveți încă nicio observație luna aceasta”.
 */
function goluri(gr, perioada = 'luna') {
  const p = PERIOADE[perioada] ? perioada : 'luna';
  const de = inceputPerioada(p);
  const randuri = all(`SELECT oc.copil_id, o.domenii FROM gr_observatii o JOIN gr_observatie_copii oc ON oc.observatie_id = o.id
    WHERE o.grupa_id = ? AND o.zi >= ? AND o.zi <= ?`, gr.id, de, azi());
  const pe = new Map();
  for (const r of randuri) {
    if (!pe.has(r.copil_id)) pe.set(r.copil_id, Object.fromEntries(CHEI.map((k) => [k, 0])));
    for (const d of r.domenii.split(',')) if (d in pe.get(r.copil_id)) pe.get(r.copil_id)[d] += 1;
  }
  const copii = G.copiiGrupei(gr.id).map((c) => {
    const n = pe.get(c.id) || Object.fromEntries(CHEI.map((k) => [k, 0]));
    return { id: c.id, prenume: c.prenume, nume: c.nume, numar: n, fara: CHEI.filter((k) => n[k] === 0), una: CHEI.filter((k) => n[k] === 1) };
  });
  return { perioada: p, perioada_text: PERIOADE[p], de, pana: azi(), copii, cu_goluri: copii.filter((c) => c.fara.length).length };
}

function jurnal(user, g, gr, q = {}) {
  return {
    observatii: observatii(user, gr, q), copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume })),
    domenii: DOMENII, scurt: SCURT, max_text: MAX_TEXT, azi: azi(), saptamana: saptamanaGrupei(gr), perioade: PERIOADE,
    goluri: goluri(gr, q.perioada), poate_scrie: poateScrie(user, g, gr), raport: NIVELE_RAPORT.includes(gr.nivel),
  };
}

// ---------------------------------------------------------------- 📋 fișa de apreciere
const fisaOut = (r) => (r ? { niveluri: json(r.niveluri, {}), alt_text: r.alt_text, concluzii: r.concluzii, discutat_la: r.discutat_la, actualizat_la: r.actualizat_la } : null);
const completate = (niv) => INDICATORI.filter((x) => NIVELURI[niv?.[x.id]]).length;
function fiseCopil(copilId, an) {
  const m = Object.fromEntries(Object.keys(MOMENTE).map((k) => [k, null]));
  for (const r of all('SELECT * FROM gr_fisa WHERE copil_id = ? AND an = ?', copilId, an)) m[r.moment] = fisaOut(r);
  return m;
}
const structura = () => ({ indicatori: INDICATORI.map(({ domeniu, id, text }) => ({ domeniu, id, text })), domenii: DOMENII, scurt: SCURT, niveluri: NIVELURI, momente: MOMENTE, eticheta: ETICHETA_PROPUSA });

/** Lista grupei: pe fiecare copil, câți indicatori are completați în fiecare moment (fără niveluri, fără comparații). */
function fisaGrupa(user, g, gr, an) {
  const a = anValid(an);
  return {
    ...structura(), an: a, total: INDICATORI.length, poate_scrie: poateScrie(user, g, gr), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel }, raport: NIVELE_RAPORT.includes(gr.nivel),
    copii: G.copiiGrupei(gr.id).map((c) => {
      const f = fiseCopil(c.id, a);
      return { id: c.id, prenume: c.prenume, nume: c.nume, momente: Object.fromEntries(Object.entries(f).map(([k, x]) => [k, x ? { completate: completate(x.niveluri), discutat_la: x.discutat_la } : null])) };
    }),
  };
}
/** Observațiile copilului din anul școlar, pe domenii (stau lângă indicatori). */
function observatiiPeDomeniu(user, gr, copilId, an) {
  const obs = observatii(user, gr, { copil: copilId, de: inceputAn(an), pana: sfarsitAn(an), limita: 500 });
  return Object.fromEntries(CHEI.map((k) => [k, obs.filter((o) => o.domenii.includes(k))]));
}
function fisaCopil(user, g, gr, cid, an) {
  const c = G.copilDinGrupa(gr, cid);
  const a = anValid(an);
  return {
    ...structura(), an: a, poate_scrie: poateScrie(user, g, gr), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel },
    copil: { id: c.id, prenume: c.prenume, nume: c.nume, varsta: c.varsta }, fise: fiseCopil(c.id, a), observatii: observatiiPeDomeniu(user, gr, c.id, a),
  };
}
function salveazaFisa(user, g, gr, cid, moment, b = {}) {
  verificaScrie(user, g, gr);
  const c = G.copilDinGrupa(gr, cid);
  if (!MOMENTE[moment]) throw new HttpError(400, 'Momentul fișei este inițial, intermediar sau final.');
  const a = anValid(b.an);
  const vechi = one('SELECT * FROM gr_fisa WHERE copil_id = ? AND an = ? AND moment = ?', c.id, a, moment);
  const niv = json(vechi?.niveluri, {});
  if (b.niveluri != null) {
    if (typeof b.niveluri !== 'object' || Array.isArray(b.niveluri)) throw new HttpError(400, 'Nivelurile nu sunt valide.');
    for (const [k, v] of Object.entries(b.niveluri)) {
      if (!INDICATOR[k]) throw new HttpError(400, `Indicatorul ${k} nu există.`);
      if (v === '' || v == null) delete niv[k];
      else if (NIVELURI[v]) niv[k] = v;
      else throw new HttpError(400, 'Nivelul este A, D sau Ns.');
    }
  }
  let discutat = vechi?.discutat_la || null;
  if (b.discutat_la !== undefined) {
    if (b.discutat_la === '' || b.discutat_la === null) discutat = null;
    else if (!ziBuna(String(b.discutat_la)) || b.discutat_la > azi()) throw new HttpError(400, 'Data discuției cu familia nu este validă.');
    else discutat = b.discutat_la;
  }
  const alt = b.alt_text !== undefined ? curat(b.alt_text, 1000) : vechi?.alt_text || '';
  const concluzii = b.concluzii !== undefined ? curat(b.concluzii, 1500) : vechi?.concluzii || '';
  run(`INSERT INTO gr_fisa (copil_id, an, moment, niveluri, alt_text, concluzii, discutat_la, actualizat_de, actualizat_la) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT (copil_id, an, moment) DO UPDATE SET niveluri = excluded.niveluri, alt_text = excluded.alt_text, concluzii = excluded.concluzii,
       discutat_la = excluded.discutat_la, actualizat_de = excluded.actualizat_de, actualizat_la = excluded.actualizat_la`,
  c.id, a, moment, JSON.stringify(niv), alt, concluzii, discutat, user.id);
  return { fise: fiseCopil(c.id, a) };
}
/** Pentru tipărirea fișelor întregii grupe (fiecare copil pe pagina lui). */
function fisaTipar(user, g, gr, an) {
  const a = anValid(an);
  return { ...structura(), an: a, grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel, nivel_text: G.NIVELURI[gr.nivel] }, educatoare: G.grupaOut(gr).educatoare.map((e) => e.name),
    copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, varsta: c.varsta, fise: fiseCopil(c.id, a) })) };
}

// ---------------------------------------------------------------- 📝 ciorna Raportului descriptiv
function verificaRaport(gr) {
  if (!NIVELE_RAPORT.includes(gr.nivel)) throw new HttpError(400, 'Raportul descriptiv se face la finalul grupei mari.');
}
/** Fișa din care se face ciorna: cea finală; dacă nu are încă niveluri, cea mai nouă care are. */
function fisaSursa(copilId, an) {
  const f = fiseCopil(copilId, an);
  for (const m of ['finala', 'intermediara', 'initiala']) if (f[m] && completate(f[m].niveluri)) return { moment: m, fisa: f[m] };
  return null;
}
/**
 * Ciorna, fără AI: propoziții fixe pe domeniu și nivel, din nivelurile salvate în fișă și din observațiile alese
 * (doar ale acestui copil, din grupa lui). Nimic din ce trimite pagina nu intră în afară de alegerea observațiilor.
 */
function construieste(gr, c, an, obsIds = []) {
  const sursa = fisaSursa(c.id, an);
  const niv = sursa?.fisa.niveluri || {};
  const ale = new Set((Array.isArray(obsIds) ? obsIds : []).map(Number));
  const obs = all(`SELECT o.* FROM gr_observatii o JOIN gr_observatie_copii oc ON oc.observatie_id = o.id
    WHERE oc.copil_id = ? AND o.grupa_id = ? AND o.zi >= ? AND o.zi <= ? ORDER BY o.zi, o.id`, c.id, gr.id, inceputAn(an), sfarsitAn(an)).filter((o) => ale.has(o.id));
  const P0 = c.prenume;
  const sectiuni = SECTIUNI.map((s) => {
    if (s.cheie === 'final') {
      const usor = SECTIUNI.filter((x) => x.cheie !== 'final' && INDICATORI.some((i) => i.domeniu === x.cheie && niv[i.id]) && INDICATORI.filter((i) => i.domeniu === x.cheie && niv[i.id]).every((i) => niv[i.id] === 'A'));
      const sprijin = SECTIUNI.filter((x) => x.cheie !== 'final' && INDICATORI.some((i) => i.domeniu === x.cheie && niv[i.id] === 'Ns'));
      const f = [];
      if (usor.length) f.push(`${P0} se descurcă cu ușurință la ${lista(usor.map((x) => x.nume))}.`);
      if (sprijin.length) f.push(`Are de exersat, cu sprijinul familiei și al învățătorului, la ${lista(sprijin.map((x) => x.nume))}.`);
      if (sursa?.fisa.concluzii) f.push(sursa.fisa.concluzii);
      return { cheie: s.cheie, titlu: s.titlu, text: f.join(' ') };
    }
    const ind = INDICATORI.filter((i) => i.domeniu === s.cheie);
    const pe = (n) => ind.filter((i) => niv[i.id] === n);
    const f = [];
    const a = pe('A');
    const d = pe('D');
    const ns = pe('Ns');
    if (a.length) f.push(`${P0} ${lista(a.map((i) => i.t))}.`);
    if (d.length) f.push(`${a.length ? 'Încă învață' : `${P0} încă învață`} ${lista(d.map((i) => i.s))}.`);
    if (ns.length) f.push(`Are nevoie de sprijin ca ${lista(ns.map((i) => i.s))}.`);
    if (!f.length) f.push('Fișa nu are încă aprecieri la acest domeniu.');
    const o = obs.filter((x) => x.domenii.split(',').includes(s.cheie));
    if (o.length) f.push(`Din observațiile educatoarei: ${o.map((x) => `(${dataRo(x.zi)}) ${x.text.replace(/\s+/g, ' ').replace(/([^.!?…”"])$/, '$1.')}`).join(' ')}`);
    return { cheie: s.cheie, titlu: s.titlu, text: f.join(' ') };
  });
  return { sectiuni, observatii: obs.map((o) => o.id), sursa: sursa?.moment || null, sursa_text: sursa ? MOMENTE[sursa.moment] : '' };
}
const ciornaOut = (r) => (r ? { sectiuni: json(r.sectiuni, []), observatii: json(r.observatii, []), sursa: r.sursa, sursa_text: MOMENTE[r.sursa] || '', actualizat_la: r.actualizat_la } : null);
function raportGrupa(user, g, gr, an) {
  verificaRaport(gr);
  const a = anValid(an);
  const salvate = new Map(all(`SELECT copil_id, actualizat_la FROM gr_raport_ciorna WHERE an = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)`, a, gr.id).map((r) => [r.copil_id, r.actualizat_la]));
  return {
    an: a, poate_scrie: poateScrie(user, g, gr), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel },
    copii: G.copiiGrupei(gr.id).map((c) => { const s = fisaSursa(c.id, a); return { id: c.id, prenume: c.prenume, nume: c.nume, salvata_la: salvate.get(c.id) || null, sursa: s?.moment || null, sursa_text: s ? MOMENTE[s.moment] : '' }; }),
  };
}
function raportCopil(user, g, gr, cid, an) {
  verificaRaport(gr);
  const c = G.copilDinGrupa(gr, cid);
  const a = anValid(an);
  const salvata = ciornaOut(one('SELECT * FROM gr_raport_ciorna WHERE copil_id = ? AND an = ?', c.id, a));
  return {
    an: a, poate_scrie: poateScrie(user, g, gr), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel, nivel_text: G.NIVELURI[gr.nivel] }, educatoare: G.grupaOut(gr).educatoare.map((e) => e.name),
    copil: { id: c.id, prenume: c.prenume, nume: c.nume }, domenii: DOMENII, scurt: SCURT,
    salvata, propunere: construieste(gr, c, a, salvata?.observatii || []),
    observatii: observatii(user, gr, { copil: c.id, de: inceputAn(a), pana: sfarsitAn(a), limita: 500 }),
  };
}
function propunere(user, g, gr, cid, b = {}) {
  verificaRaport(gr);
  verificaScrie(user, g, gr);
  const c = G.copilDinGrupa(gr, cid);
  return construieste(gr, c, anValid(b.an), b.observatii);
}
function salveazaRaport(user, g, gr, cid, b = {}) {
  verificaRaport(gr);
  verificaScrie(user, g, gr);
  const c = G.copilDinGrupa(gr, cid);
  const a = anValid(b.an);
  if (!Array.isArray(b.sectiuni)) throw new HttpError(400, 'Trimiteți textul ciornei.');
  const dupa = new Map(b.sectiuni.filter((s) => s && typeof s === 'object').map((s) => [String(s.cheie), s.text]));
  const sectiuni = SECTIUNI.map((s) => {
    const t = curat(dupa.get(s.cheie), MAX_SECTIUNE + 1);
    if (t.length > MAX_SECTIUNE) throw new HttpError(400, `O secțiune are cel mult ${MAX_SECTIUNE} de caractere.`);
    return { cheie: s.cheie, titlu: s.titlu, text: t };
  });
  if (!sectiuni.some((s) => s.text)) throw new HttpError(400, 'Ciorna este goală.');
  const aleCopilului = new Set(all('SELECT o.id FROM gr_observatii o JOIN gr_observatie_copii oc ON oc.observatie_id = o.id WHERE oc.copil_id = ? AND o.grupa_id = ?', c.id, gr.id).map((r) => r.id));
  const obs = [...new Set((Array.isArray(b.observatii) ? b.observatii : []).map(Number))].filter((id) => aleCopilului.has(id));
  const sursa = fisaSursa(c.id, a)?.moment || null;
  run(`INSERT INTO gr_raport_ciorna (copil_id, an, sectiuni, observatii, sursa, actualizat_de, actualizat_la) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT (copil_id, an) DO UPDATE SET sectiuni = excluded.sectiuni, observatii = excluded.observatii, sursa = excluded.sursa, actualizat_de = excluded.actualizat_de, actualizat_la = excluded.actualizat_la`,
  c.id, a, JSON.stringify(sectiuni), JSON.stringify(obs), sursa, user.id);
  return { salvata: ciornaOut(one('SELECT * FROM gr_raport_ciorna WHERE copil_id = ? AND an = ?', c.id, a)) };
}
function stergeRaport(user, g, gr, cid, an) {
  verificaRaport(gr);
  verificaScrie(user, g, gr);
  const c = G.copilDinGrupa(gr, cid);
  run('DELETE FROM gr_raport_ciorna WHERE copil_id = ? AND an = ?', c.id, anValid(an));
  return { ok: true };
}

// ---------------------------------------------------------------- 🎬 grădinița demo (totul inventat)
const OBS_DEMO = [
  ['A construit un turn din 12 cuburi și a numărat cuburile cu voce tare, fără greșeală.', 'C,E', [0]],
  ['A povestit „Mănușa” în ordine: începutul, animalele care au venit pe rând și sfârșitul.', 'D', [0]],
  ['La jocul cu mingea a așteptat să-i vină rândul și i-a dat mingea unui coleg care nu prinsese niciuna.', 'A,B', [0]],
  ['A întrebat de ce se topește zăpada pe pervaz și nu în curte; a pus o mână de zăpadă la geam ca să vadă.', 'C,E', [1]],
  ['A sortat frunzele după culoare și după mărime, apoi a explicat cum le-a grupat.', 'E', [1]],
  ['Și-a pus geaca, căciula și mănușile fără ajutor, înainte de ieșirea în curte.', 'A', [2]],
  ['A recunoscut literele A și M pe etichetele centrelor și a spus cu ce sunet încep.', 'D', [2]],
  ['Au lucrat împreună la podul din cuburi și și-au împărțit piesele fără ceartă.', 'B,E', [3, 4, 5]],
  ['S-a supărat când a pierdut la joc; s-a liniștit după câteva respirații adânci și a revenit la masă.', 'B', [6]],
  ['A desenat familia și a spus cine este fiecare și ce îi place să facă.', 'C,D', [7]],
  ['A sărit într-un picior pe tot traseul și a prins mingea de trei ori din patru.', 'A', [8]],
  ['A ascultat povestea până la capăt și a întrebat ce s-a întâmplat apoi cu iepurașul.', 'C,D', [9]],
];
function demo(org) {
  const gr = one("SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 AND nivel = 'mare' ORDER BY id LIMIT 1", org.id);
  if (!gr) return;
  const ed = one('SELECT user_id AS id FROM gr_grupa_educatoare WHERE grupa_id = ? LIMIT 1', gr.id);
  const copii = G.copiiGrupei(gr.id);
  if (!ed || copii.length < 10) return;
  const zile = [];
  for (let d = G.ziPlus(azi(), -1); zile.length < OBS_DEMO.length; d = G.ziPlus(d, -2)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())) zile.push(d);
  OBS_DEMO.forEach(([text, dom, idx], i) => {
    const id = Number(run('INSERT INTO gr_observatii (org_id, grupa_id, zi, text, domenii, autor_id) VALUES (?, ?, ?, ?, ?, ?)', org.id, gr.id, zile[i], text, dom, ed.id).lastInsertRowid);
    for (const k of idx) run('INSERT INTO gr_observatie_copii (observatie_id, copil_id) VALUES (?, ?)', id, copii[k].id);
  });
  // 📋 fișa inițială, completată la fiecare copil al grupei mari (în octombrie), cu niveluri inventate
  const an = anScolar();
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  copii.forEach((c, ci) => {
    const niv = {};
    for (const x of INDICATORI) { const r = rnd(); niv[x.id] = r < 0.42 ? 'A' : r < 0.9 ? 'D' : 'Ns'; }
    run(`INSERT INTO gr_fisa (copil_id, an, moment, niveluri, concluzii, discutat_la, actualizat_de, actualizat_la) VALUES (?, ?, 'initiala', ?, ?, ?, ?, ?)`,
      c.id, an, JSON.stringify(niv), ci === 0 ? 'Se adaptează ușor la grupă și îi place să construiască.' : '', ci < 4 ? `${an.slice(0, 4)}-10-${String(20 + ci).padStart(2, '0')}` : null, ed.id, `${an.slice(0, 4)}-10-15 10:00:00`);
  });
  // 📝 o ciornă de raport salvată pentru primul copil (din fișa inițială și observațiile lui)
  const c0 = copii[0];
  const obs0 = all('SELECT observatie_id AS id FROM gr_observatie_copii WHERE copil_id = ?', c0.id).map((r) => r.id);
  const p = construieste(gr, c0, an, obs0);
  run('INSERT INTO gr_raport_ciorna (copil_id, an, sectiuni, observatii, sursa, actualizat_de) VALUES (?, ?, ?, ?, ?, ?)', c0.id, an, JSON.stringify(p.sectiuni), JSON.stringify(p.observatii), p.sursa, ed.id);
  // și câteva observații la grupa mijlocie (pentru „golurile” altei grupe)
  const mij = one("SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 AND nivel = 'mijlocie' ORDER BY id LIMIT 1", org.id);
  const edm = mij && one('SELECT user_id AS id FROM gr_grupa_educatoare WHERE grupa_id = ? LIMIT 1', mij.id);
  if (mij && edm) {
    const cm = G.copiiGrupei(mij.id);
    [['A pus masa pentru gustare: câte o farfurie și un pahar pentru fiecare coleg.', 'B,E', [0]], ['A cântat „Iarna pe uliță” cu toată grupa și a bătut ritmul din palme.', 'C,D', [1, 2]]].forEach(([text, dom, idx], i) => {
      const id = Number(run('INSERT INTO gr_observatii (org_id, grupa_id, zi, text, domenii, autor_id) VALUES (?, ?, ?, ?, ?, ?)', org.id, mij.id, zile[i], text, dom, edm.id).lastInsertRowid);
      for (const k of idx) if (cm[k]) run('INSERT INTO gr_observatie_copii (observatie_id, copil_id) VALUES (?, ?)', id, cm[k].id);
    });
  }
}

module.exports = {
  DOMENII, INDICATORI, NIVELURI, MOMENTE, PERIOADE, SECTIUNI, MAX_TEXT, ETICHETA_PROPUSA, anScolar,
  poateVedea, poateScrie, grupaPentru, adauga, schimba, sterge, observatii, goluri, jurnal,
  fisaGrupa, fisaCopil, salveazaFisa, fisaTipar, construieste, raportGrupa, raportCopil, propunere, salveazaRaport, stergeRaport, demo,
};
