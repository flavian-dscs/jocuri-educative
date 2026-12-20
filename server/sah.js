'use strict';
// ♟️ Școala de șah a lui Kooli (etapa 1): lecțiile treptelor 1–4 cu Pioni, centurile (albă, galbenă,
// portocalie, verde), Războiul pionilor cu Kooli și colecția de table și seturi de piese, pe bănuți.
//  - lecțiile se deschid pe rând (pe perioada testării, toate din prima, ca jocurile din cufăr);
//  - copilul trimite răspunsurile tuturor sarcinilor; serverul le verifică cu aceleași reguli ca aplicația
//    (public/js/sah-scoala.mjs) și abia apoi dă steluțele și bănuții;
//  - o treaptă terminată (toate lecțiile ei) aduce centura, cu diplomă;
//  - Războiul pionilor: serverul rejoacă partida (fiecare mutare trebuie să fie voie) și dă bănuți pentru
//    victorie, cu plafon pe zi.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const R = require('../public/js/sah-reguli.mjs');
const S = require('../public/js/sah-scoala.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS sah_lectii (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lectie     TEXT NOT NULL,
  stele      INTEGER NOT NULL DEFAULT 0,
  ori        INTEGER NOT NULL DEFAULT 0,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, lectie)
);
CREATE TABLE IF NOT EXISTS sah_centuri (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  centura    TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, centura)
);
CREATE TABLE IF NOT EXISTS sah_stare (
  student_id   INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  tabla        TEXT NOT NULL DEFAULT 'clasica',
  piese        TEXT NOT NULL DEFAULT 'clasic',
  razboi_jucate INTEGER NOT NULL DEFAULT 0,
  razboi_castigate INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS sah_colectie (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  obiect     TEXT NOT NULL,                  -- 'tabla:lemn' | 'piese:aur'
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, obiect)
);
CREATE TABLE IF NOT EXISTS sah_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  razboi     INTEGER NOT NULL DEFAULT 0,      -- victorii plătite azi la Războiul pionilor
  PRIMARY KEY (student_id, zi)
)`);

const BANI_LECTIE = 5; // prima trecere a unei lecții
const BANI_STEA = 1; // pentru fiecare steluță în plus față de cea mai bună încercare
const BANI_CENTURA = 10;
const BANI_RAZBOI = 3;
const RAZBOI_PE_ZI = 5; // victorii plătite pe zi
const LECTIA_RAZBOI = 'razboiul';

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;
const coins = (id) => one('SELECT coins FROM students WHERE id = ?', id)?.coins ?? 0;
const progres = (id) => new Map(all('SELECT lectie, stele FROM sah_lectii WHERE student_id = ?', id).map((r) => [r.lectie, r.stele]));

function stareColectie(id) {
  const st = one('SELECT tabla, piese FROM sah_stare WHERE student_id = ?', id);
  const are = new Set(all('SELECT obiect FROM sah_colectie WHERE student_id = ?', id).map((r) => r.obiect));
  return {
    tabla: S.TABLE.some((t) => t.id === st?.tabla) ? st.tabla : S.TABLE[0].id,
    piese: S.SETURI.some((t) => t.id === st?.piese) ? st.piese : S.SETURI[0].id,
    table: S.TABLE.map((t) => ({ ...t, are: !t.pret || are.has(`tabla:${t.id}`) })),
    seturi: S.SETURI.map((t) => ({ ...t, are: !t.pret || are.has(`piese:${t.id}`) })),
  };
}

/** Lecția se poate deschide? (pe rând: după ce a terminat lecția de dinainte; la testare, toate) */
function deschisa(p, id) {
  const i = S.LECTII.findIndex((l) => l.id === id);
  return i === 0 || testare() || p.has(S.LECTII[i - 1]?.id);
}

/** Ecranul Școlii de șah: treptele cu lecțiile lor, centurile, Războiul pionilor, colecția, bănuții. */
function pentruCopil(s) {
  const p = progres(s.id);
  const centuri = new Map(all('SELECT centura, la FROM sah_centuri WHERE student_id = ?', s.id).map((r) => [r.centura, r.la]));
  const trepte = S.TREPTE.map((t) => ({
    id: t.id, centura: t.centura, culoare: t.culoare, margine: t.margine, titlu: t.titlu, tabla: t.tabla,
    are: centuri.has(t.id), la: centuri.get(t.id) || null,
    lectii: t.lectii.map((l) => ({ id: l.id, titlu: l.titlu, icon: l.icon, stele: p.get(l.id) || 0, deschisa: deschisa(p, l.id) })),
  }));
  const st = one('SELECT razboi_jucate, razboi_castigate FROM sah_stare WHERE student_id = ?', s.id);
  return {
    trepte,
    viitoare: S.TREPTE_VIITOARE,
    centura: [...trepte].reverse().find((t) => t.are)?.id || null,
    razboi: { deschis: p.has(LECTIA_RAZBOI) || testare(), jucate: st?.razboi_jucate || 0, castigate: st?.razboi_castigate || 0, platite_azi: one('SELECT razboi FROM sah_zi WHERE student_id = ? AND zi = ?', s.id, ziRo())?.razboi || 0, pe_zi: RAZBOI_PE_ZI, bani: BANI_RAZBOI },
    colectie: stareColectie(s.id),
    coins: coins(s.id),
    testare: testare(),
    ramas: F().ramas(s.id),
  };
}

/** Copilul a terminat o lecție: verificăm fiecare sarcină, apoi steluțele, bănuții și centura. */
function lectie(s, { lectie: id, raspunsuri, greseli } = {}) {
  const l = S.LECTIE[String(id || '')];
  if (!l) throw new HttpError(404, 'Lecția nu există.');
  const p = progres(s.id);
  if (!deschisa(p, l.id)) throw new HttpError(403, 'Termină întâi lecția de dinainte.');
  const sarcini = S.pasiCuPozitie(l).filter(S.eSarcina);
  if (!Array.isArray(raspunsuri) || raspunsuri.length !== sarcini.length) throw new HttpError(400, 'Lipsesc răspunsuri.');
  const rele = sarcini.map((pp, i) => (S.verifica(pp, raspunsuri[i]) ? -1 : i)).filter((i) => i >= 0);
  if (rele.length) throw new HttpError(400, `Sarcina ${rele[0] + 1} nu e rezolvată.`);
  const g = Math.max(0, Math.min(99, Math.floor(Number(greseli) || 0)));
  const stele = S.stele(g);
  const inainte = p.get(l.id) || 0;
  let bani = (inainte ? 0 : BANI_LECTIE) + Math.max(0, stele - inainte) * BANI_STEA;
  run(`INSERT INTO sah_lectii (student_id, lectie, stele, ori) VALUES (?, ?, ?, 1)
       ON CONFLICT (student_id, lectie) DO UPDATE SET stele = MAX(stele, excluded.stele), ori = ori + 1, la = datetime('now')`, s.id, l.id, stele);
  // centura: toate lecțiile treptei terminate
  const t = S.TREPTE.find((x) => x.id === l.treapta);
  const acum = progres(s.id);
  let centura = null;
  if (t.lectii.every((x) => acum.has(x.id)) && run('INSERT OR IGNORE INTO sah_centuri (student_id, centura) VALUES (?, ?)', s.id, t.id).changes) {
    centura = { id: t.id, centura: t.centura, culoare: t.culoare, margine: t.margine, titlu: t.titlu };
    bani += BANI_CENTURA;
  }
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  const i = S.LECTII.findIndex((x) => x.id === l.id);
  const urm = S.LECTII[i + 1];
  return {
    rezultat: { stele, record: stele > inainte, prima: !inainte, bani, centura, urmatoarea: urm ? { id: urm.id, titlu: urm.titlu, icon: urm.icon } : null, razboi_nou: l.id === LECTIA_RAZBOI && !inainte },
    ...pentruCopil(s),
  };
}

/** O partidă de Războiul pionilor s-a terminat: o rejucăm (copilul are albele) și vedem cine a câștigat. */
function razboi(s, { mutari } = {}) {
  if (!progres(s.id).has(LECTIA_RAZBOI) && !testare()) throw new HttpError(403, 'Termină întâi lecția „Războiul pionilor”.');
  if (!Array.isArray(mutari) || !mutari.length || mutari.length > 200) throw new HttpError(400, 'Partida lipsește.');
  let poz = R.razboiStart();
  for (const x of mutari) {
    if (R.razboiGata(poz)) throw new HttpError(400, 'Partida s-a terminat deja.');
    const m = x && R.gaseste(poz, x.de, x.la);
    if (!m) throw new HttpError(400, 'O mutare nu e voie.');
    poz = R.muta(poz, m);
  }
  const gata = R.razboiGata(poz);
  if (!gata) throw new HttpError(400, 'Partida nu s-a terminat.');
  const castigat = gata === 'w';
  run(`INSERT INTO sah_stare (student_id, razboi_jucate, razboi_castigate) VALUES (?, 1, ?)
       ON CONFLICT (student_id) DO UPDATE SET razboi_jucate = razboi_jucate + 1, razboi_castigate = razboi_castigate + excluded.razboi_castigate`, s.id, castigat ? 1 : 0);
  let bani = 0;
  if (castigat) {
    const zi = ziRo();
    run('INSERT INTO sah_zi (student_id, zi, razboi) VALUES (?, ?, 0) ON CONFLICT (student_id, zi) DO NOTHING', s.id, zi);
    if (run('UPDATE sah_zi SET razboi = razboi + 1 WHERE student_id = ? AND zi = ? AND razboi < ?', s.id, zi, RAZBOI_PE_ZI).changes) {
      bani = BANI_RAZBOI;
      run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    }
  }
  return { rezultat: { gata, castigat, bani }, ...pentruCopil(s) };
}

/** Colecția: alege o tablă sau un set de piese; dacă nu îl are, îl cumpără cu bănuți. */
function colectie(s, { tabla, piese } = {}) {
  const [fel, id, lista] = tabla ? ['tabla', String(tabla), S.TABLE] : piese ? ['piese', String(piese), S.SETURI] : [];
  const x = lista?.find((y) => y.id === id);
  if (!x) throw new HttpError(404, 'Nu există în colecție.');
  const cheie = `${fel}:${x.id}`;
  let cumparat = false;
  if (x.pret && !one('SELECT 1 AS x FROM sah_colectie WHERE student_id = ? AND obiect = ?', s.id, cheie)) {
    if (!run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', x.pret, s.id, x.pret).changes) throw new HttpError(402, `Îți trebuie ${x.pret} bănuți. Mai fă o lecție! 💰`);
    run('INSERT INTO sah_colectie (student_id, obiect) VALUES (?, ?)', s.id, cheie);
    cumparat = true;
  }
  run(`INSERT INTO sah_stare (student_id, ${fel}) VALUES (?, ?) ON CONFLICT (student_id) DO UPDATE SET ${fel} = excluded.${fel}`, s.id, x.id);
  return { cumparat, colectie: stareColectie(s.id), coins: coins(s.id) };
}

module.exports = { pentruCopil, lectie, razboi, colectie, BANI_LECTIE, BANI_STEA, BANI_CENTURA, BANI_RAZBOI, RAZBOI_PE_ZI };
