'use strict';
// ♟️ Școala de șah a lui Kooli (etapa 1): lecțiile treptelor 1–4 cu Poni, centurile (albă, galbenă,
// portocalie, verde), Războiul pionilor cu Kooli și colecția de table și seturi de piese, pe bănuți.
//  - lecțiile se deschid pe rând (pe perioada testării, toate din prima, ca jocurile din cufăr);
//  - copilul trimite răspunsurile tuturor sarcinilor; serverul le verifică cu aceleași reguli ca aplicația
//    (public/js/sah-scoala.mjs) și abia apoi dă steluțele și bănuții;
//  - o treaptă terminată (toate lecțiile ei) aduce centura, cu diplomă;
//  - Războiul pionilor: serverul rejoacă partida (fiecare mutare trebuie să fie voie) și dă bănuți pentru
//    victorie, cu plafon pe zi.
// Etapa 2, problemele zilei: 5 niveluri (se deschid cu centurile), câte 3 probleme pe zi, aceleași pentru toți
// copiii. Fiecare problemă are o singură rezolvare (public/js/sah-probleme.mjs, generat și verificat de
// scripts/sah-probleme.mjs). Steluțe după greșeli și indiciu, bănuți cu plafon pe zi, seria zilelor cu premii.
// Etapa 3, partidele: cu Poni (3 niveluri, se deschid pe rând: o victorie deschide nivelul următor) și cu
// familia, pe același telefon. Serverul rejoacă partida de la început; doar victoriile cu Poni aduc bănuți,
// cu plafon pe zi. Treapta 5 („Primele strategii”) aduce centura albastră.
// Centurile 6–8 (mov: tactici, maro: mat în 2, neagră: finaluri) au lecții de citit și câte un nivel nou de probleme
// (problemele de la 450 la 1.200). La „mat în 2”, copilul trimite prima mutare, serverul răspunde cu apărarea negrului,
// apoi copilul dă matul. 🐣 Șahul mic (5–7 ani): Războiul pionilor și șahul pe tabla de 6×6, cu Kooli, cu Poni sau cu
// familia; victoriile cu Kooli și Poni aduc bănuții Războiului pionilor, cu același plafon pe zi.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const R = require('../public/js/sah-reguli.mjs');
const S = require('../public/js/sah-scoala.mjs');
const P = require('../public/js/sah-probleme.mjs');
const AI = require('../public/js/sah-pioni.mjs');
const T = require('../public/js/sah-tactici.mjs');
const M = require('../public/js/sah-mic.mjs');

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
);
CREATE TABLE IF NOT EXISTS sah_probleme (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  nivel      INTEGER NOT NULL,
  k          INTEGER NOT NULL,                -- a câta problemă a zilei (0, 1, 2)
  gresite    INTEGER NOT NULL DEFAULT 0,
  indiciu    INTEGER NOT NULL DEFAULT 0,
  stele      INTEGER NOT NULL DEFAULT 0,      -- 0 = încă nerezolvată
  bani       INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi, nivel, k)
);
CREATE TABLE IF NOT EXISTS sah_partide (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  cu         TEXT NOT NULL,                   -- 'pioni' | 'familie'
  nivel      INTEGER NOT NULL DEFAULT 0,
  culoare    TEXT NOT NULL DEFAULT 'w',       -- culoarea copilului (la familie: 'w')
  rezultat   TEXT NOT NULL,                   -- 'castig' | 'pierdere' | 'remiza' | 'alb' | 'negru'
  cum        TEXT NOT NULL,                   -- mat | pat | material | repetare | lunga | renunt
  mutari     INTEGER NOT NULL,
  bani       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS sah_partide_copil ON sah_partide (student_id, zi);
CREATE TABLE IF NOT EXISTS sah_serie_premii (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  prag       INTEGER NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, prag)
);
CREATE TABLE IF NOT EXISTS sah_mic (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,                   -- 'pioni' | 'sase'
  cu         TEXT NOT NULL,                   -- 'kooli' | 'poni' | 'familie'
  rezultat   TEXT NOT NULL,                   -- 'castig' | 'pierdere' | 'remiza' | 'alb' | 'negru'
  bani       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS sah_mic_copil ON sah_mic (student_id, zi)`);

const BANI_LECTIE = 5; // prima trecere a unei lecții
const BANI_STEA = 1; // pentru fiecare steluță în plus față de cea mai bună încercare
const BANI_CENTURA = 10;
const BANI_RAZBOI = 3;
const RAZBOI_PE_ZI = 5; // victorii plătite pe zi
const LECTIA_RAZBOI = 'razboiul';
const PROBLEME_PE_ZI = 3; // pe fiecare nivel
const BANI_PROBLEMA = 2;
const PROBLEME_PLATITE = 6; // probleme plătite pe zi (toate nivelurile)
const PRAGURI_SERIE = [[3, 5], [7, 10], [14, 20], [30, 30]]; // zile cu șah (oricare, nu la rând) → bănuți
const BANI_PARTIDA = [3, 5, 8]; // victorie cu Poni, pe niveluri
const PARTIDE_PLATITE = 4; // victorii plătite pe zi
const LECTIA_PARTIDE = 'matul'; // partidele adevărate se deschid după lecția despre mat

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
    id: t.id, centura: t.centura, culoare: t.culoare, margine: t.margine, titlu: t.titlu, tabla: t.tabla, citire: !!t.citire,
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
    probleme: stareProbleme(s, new Set(centuri.keys())),
    partide: starePartide(s.id, p),
    mic: stareMic(s.id),
    prieteni: prieteniPeScurt(s),
    coins: coins(s.id),
    testare: testare(),
    ramas: F().ramas(s.id),
  };
}

/** Copilul a terminat o lecție: verificăm fiecare sarcină, apoi steluțele, bănuții și centura. */
function lectie(s, { lectie: id, raspunsuri, greseli } = {}) {
  const l = Object.hasOwn(S.LECTIE, String(id || '')) ? S.LECTIE[String(id || '')] : null;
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
  const bani = castigat ? plataRazboi(s.id) : 0;
  return { rezultat: { gata, castigat, bani }, ...pentruCopil(s) };
}

/** O victorie la Războiul pionilor sau la Șahul mic: bănuții, cât încape în plafonul zilei (comun). */
function plataRazboi(id) {
  const zi = ziRo();
  run('INSERT INTO sah_zi (student_id, zi, razboi) VALUES (?, ?, 0) ON CONFLICT (student_id, zi) DO NOTHING', id, zi);
  if (!run('UPDATE sah_zi SET razboi = razboi + 1 WHERE student_id = ? AND zi = ? AND razboi < ?', id, zi, RAZBOI_PE_ZI).changes) return 0;
  run('UPDATE students SET coins = coins + ? WHERE id = ?', BANI_RAZBOI, id);
  return BANI_RAZBOI;
}

// ---------------------------------------------------------------- 🐣 Șahul mic (5–7 ani)
function stareMic(id) {
  const r = all('SELECT joc, cu, rezultat, COUNT(*) AS n FROM sah_mic WHERE student_id = ? GROUP BY joc, cu, rezultat', id);
  const n = (joc, f) => r.filter((x) => x.joc === joc && f(x)).reduce((a, x) => a + x.n, 0);
  return {
    jocuri: M.JOCURI_MIC.map((j) => ({ ...j, jucate: n(j.id, () => true), castigate: n(j.id, (x) => x.rezultat === 'castig') })),
    adversari: M.ADVERSARI_MIC.map(({ id, titlu, icon }) => ({ id, titlu, icon })),
    platite_azi: one('SELECT razboi FROM sah_zi WHERE student_id = ? AND zi = ?', id, ziRo())?.razboi || 0,
    pe_zi: RAZBOI_PE_ZI,
    bani: BANI_RAZBOI,
  };
}

/**
 * Un joc din Șahul mic s-a terminat: îl rejucăm de la început (copilul are albele; la familie, pe rând) și vedem cine a
 * câștigat. Fără cronometru și fără clasament; victoriile cu Kooli și Poni aduc bănuți, cu plafonul Războiului pionilor.
 */
function mic(s, { joc, cu, mutari } = {}) {
  if (!M.JOCURI_MIC.some((j) => j.id === joc)) throw new HttpError(400, 'Ce joc ați jucat?');
  if (!['kooli', 'poni', 'familie'].includes(cu)) throw new HttpError(400, 'Cu cine ai jucat?');
  if (!Array.isArray(mutari) || !mutari.length || mutari.length > M.SASE_MAX) throw new HttpError(400, 'Jocul lipsește.');
  let r;
  try {
    r = M.rejoacaMic(joc, mutari);
  } catch (e) {
    throw new HttpError(400, e.message);
  }
  if (!r.gata) throw new HttpError(400, 'Jocul nu s-a terminat.');
  const c = r.gata.castiga;
  const rezultat = cu === 'familie' ? (c === 'w' ? 'alb' : c === 'b' ? 'negru' : 'remiza') : c === 'w' ? 'castig' : c ? 'pierdere' : 'remiza';
  const bani = rezultat === 'castig' ? plataRazboi(s.id) : 0;
  run('INSERT INTO sah_mic (student_id, joc, cu, rezultat, bani, zi) VALUES (?, ?, ?, ?, ?, ?)', s.id, joc, cu, rezultat, bani, ziRo());
  return { rezultat: { rezultat, cum: r.gata.cum, castiga: c, bani }, ...pentruCopil(s) };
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

// ---------------------------------------------------------------- ♟️ partidele cu Poni și cu familia
/** Pe ecranul școlii: câte partide cu prietenii așteaptă mutarea copilului și câte invitații are. */
function prieteniPeScurt(s) {
  const x = require('./sah-prieteni').pentruCopil(s);
  return { randul_meu: x.randul_meu, invitatii: x.invitatii.length, partide: x.partide.length };
}

function starePartide(id, p = progres(id)) {
  const r = all("SELECT cu, nivel, rezultat, COUNT(*) AS n FROM sah_partide WHERE student_id = ? GROUP BY cu, nivel, rezultat", id);
  const n = (cu, nivel, rez) => r.filter((x) => x.cu === cu && (nivel == null || x.nivel === nivel) && (rez == null || x.rezultat === rez)).reduce((a, x) => a + x.n, 0);
  const deschise = p.has(LECTIA_PARTIDE) || testare();
  return {
    deschise,
    lectie: S.LECTIE[LECTIA_PARTIDE]?.titlu || '',
    pioni: AI.NIVELURI_PIONI.map((x) => ({
      ...x,
      bani: BANI_PARTIDA[x.n - 1],
      jucate: n('pioni', x.n),
      castigate: n('pioni', x.n, 'castig'),
      // nivelul se deschide după o victorie la cel de dinainte
      deschis: deschise && (x.n === 1 || testare() || n('pioni', x.n - 1, 'castig') > 0),
    })),
    familie: n('familie'),
    platite_azi: one("SELECT COUNT(*) AS n FROM sah_partide WHERE student_id = ? AND zi = ? AND bani > 0", id, ziRo())?.n || 0,
    pe_zi: PARTIDE_PLATITE,
  };
}

/**
 * O partidă s-a terminat. Rejucăm toate mutările de la început (și pe ale lui Poni: trebuie să fie voie) și
 * vedem cum s-a terminat; `renunt: true` = copilul (sau, la familie, cineva) a încheiat partida înainte.
 */
function partida(s, { cu, nivel, culoare, mutari, renunt } = {}) {
  const st = starePartide(s.id);
  if (!st.deschise) throw new HttpError(403, `Termină întâi lecția „${st.lectie}”.`);
  if (cu !== 'pioni' && cu !== 'familie') throw new HttpError(400, 'Cu cine ai jucat?');
  const n = cu === 'pioni' ? Math.floor(Number(nivel)) : 0;
  if (cu === 'pioni' && !st.pioni[n - 1]) throw new HttpError(400, 'Nivelul nu există.');
  if (cu === 'pioni' && !st.pioni[n - 1].deschis) throw new HttpError(403, 'Câștigă întâi la nivelul de dinainte.');
  const eu = cu === 'pioni' && culoare === 'b' ? 'b' : 'w';
  if (!Array.isArray(mutari) || mutari.length > AI.MAX_MUTARI) throw new HttpError(400, 'Partida lipsește.');
  let poz = AI.startPartida();
  const vazute = new Map([[AI.cheie(poz), 1]]);
  let final = null;
  for (let i = 0; i < mutari.length; i++) {
    if (AI.finalPartida(poz, vazute, i)) throw new HttpError(400, 'Partida s-a terminat deja.');
    const x = mutari[i];
    const m = x && R.gaseste(poz, x.de, x.la, x.promo);
    if (!m) throw new HttpError(400, `Mutarea ${i + 1} nu e voie.`);
    poz = R.muta(poz, m);
    const k = AI.cheie(poz);
    vazute.set(k, (vazute.get(k) || 0) + 1);
  }
  final = AI.finalPartida(poz, vazute, mutari.length);
  if (!final && !renunt) throw new HttpError(400, 'Partida nu s-a terminat.');
  if (!final) {
    // cu Poni, doar copilul poate renunța; la familie, `renunt` spune cine ('w' sau 'b'; altfel, remiză)
    const cine = cu === 'pioni' ? eu : renunt === 'w' || renunt === 'b' ? renunt : null;
    final = { cum: 'renunt', castiga: cine ? (cine === 'w' ? 'b' : 'w') : null };
  }
  const rezultat = cu === 'familie'
    ? final.castiga === 'w' ? 'alb' : final.castiga === 'b' ? 'negru' : 'remiza'
    : final.castiga === eu ? 'castig' : final.castiga ? 'pierdere' : 'remiza';
  const zi = ziRo();
  let bani = 0;
  if (rezultat === 'castig' && st.platite_azi < PARTIDE_PLATITE) bani = BANI_PARTIDA[n - 1];
  run('INSERT INTO sah_partide (student_id, cu, nivel, culoare, rezultat, cum, mutari, bani, zi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    s.id, cu, n, eu, rezultat, final.cum, mutari.length, bani, zi);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  const dupa = starePartide(s.id);
  const nivelNou = rezultat === 'castig' && dupa.pioni[n] && !st.pioni[n].deschis && dupa.pioni[n].deschis ? dupa.pioni[n] : null;
  return { rezultat: { rezultat, cum: final.cum, castiga: final.castiga, bani, nivel_nou: nivelNou }, ...pentruCopil(s) };
}

// ---------------------------------------------------------------- 🧩 problemele zilei
const nrZi = (zi) => Math.floor(Date.parse(`${zi}T00:00:00Z`) / 86400000);
const ziDinNr = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
/** Problema k a zilei pe nivelul n: { fen, tip } (aceeași pentru toți copiii). */
function problema(zi, n, k) {
  const lista = P.PROBLEME[n - 1];
  const [fen, tip] = lista[(nrZi(zi) * PROBLEME_PE_ZI + k) % lista.length];
  return { fen, tip };
}
const textProblema = (n, tip) => {
  const t = P.NIVELURI[n - 1].text;
  return typeof t === 'string' ? t : t[tip];
};
const pp = (x) => ({ tip: x.tip, poz: { fen: x.fen } });
/** Singura mutare bună (pentru indiciu; la „mat în 2”, prima mutare bună). */
function rezolvare(x) {
  const poz = S.pozitie(pp(x));
  if (x.tip === 'mat2') return T.chei(poz)[0];
  return R.legale(poz).find((m) => S.verifica(pp(x), { de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo }));
}
/** Mutările trimise la „mat în 2”: una sau două, fiecare { de, la, promo }. */
const mutariMat2 = (b) => (Array.isArray(b.mutari) && b.mutari.length >= 1 && b.mutari.length <= 2 && b.mutari.every((m) => m && typeof m === 'object') ? b.mutari : null);
const nivelDeschis = (centuri, n) => testare() || centuri.has(P.NIVELURI[n - 1].treapta);

/**
 * Zilele cu șah: câte zile (oricare, nu neapărat la rând) a rezolvat copilul cel puțin o problemă. Fără serie care se
 * pierde: o zi sărită nu șterge nimic (regula „fără presiune”, testarea v139). Pragurile de bănuți merg după aceste zile.
 */
function serie(id) {
  const zile = new Set(all('SELECT DISTINCT zi FROM sah_probleme WHERE student_id = ? AND stele > 0', id).map((r) => nrZi(r.zi)));
  return { zile: zile.size, azi: zile.has(nrZi(ziRo())) };
}

function stareProbleme(s, centuri = null) {
  centuri ||= new Set(all('SELECT centura FROM sah_centuri WHERE student_id = ?', s.id).map((r) => r.centura));
  const zi = ziRo();
  const facute = new Map(all('SELECT nivel, k, stele, gresite, indiciu FROM sah_probleme WHERE student_id = ? AND zi = ?', s.id, zi).map((r) => [`${r.nivel}:${r.k}`, r]));
  const ser = serie(s.id);
  const premii = new Set(all('SELECT prag FROM sah_serie_premii WHERE student_id = ?', s.id).map((r) => r.prag));
  return {
    zi,
    serie: ser.zile,
    serie_azi: ser.azi,
    praguri: PRAGURI_SERIE.map(([z, bani]) => ({ zile: z, bani, luat: premii.has(z) })),
    total: one('SELECT COUNT(*) AS n FROM sah_probleme WHERE student_id = ? AND stele > 0', s.id).n,
    platite_azi: one('SELECT COUNT(*) AS n FROM sah_probleme WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n,
    pe_zi: PROBLEME_PLATITE,
    bani: BANI_PROBLEMA,
    niveluri: P.NIVELURI.map((n) => {
      const deschis = nivelDeschis(centuri, n.id);
      const treapta = S.TREPTE.find((t) => t.id === n.treapta);
      return {
        id: n.id, titlu: n.titlu, icon: n.icon, culoare: n.culoare, deschis,
        cere: treapta ? treapta.centura : null,
        probleme: Array.from({ length: PROBLEME_PE_ZI }, (_, k) => {
          const x = problema(zi, n.id, k);
          const f = facute.get(`${n.id}:${k}`);
          return { k, ...(deschis ? { fen: x.fen, tip: x.tip, text: textProblema(n.id, x.tip) } : {}), stele: f?.stele || 0, gresite: f?.gresite || 0, indiciu: !!f?.indiciu };
        }),
      };
    }),
  };
}

function problemaCeruta(s, { nivel, k } = {}) {
  const n = Number(nivel);
  const kk = Number(k);
  if (!P.NIVELURI[n - 1] || !(kk >= 0 && kk < PROBLEME_PE_ZI)) throw new HttpError(404, 'Problema nu există.');
  const centuri = new Set(all('SELECT centura FROM sah_centuri WHERE student_id = ?', s.id).map((r) => r.centura));
  if (!nivelDeschis(centuri, n)) throw new HttpError(403, 'Nivelul se deschide cu o centură nouă.');
  const zi = ziRo();
  run('INSERT INTO sah_probleme (student_id, zi, nivel, k) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING', s.id, zi, n, kk);
  return { n, k: kk, zi, x: problema(zi, n, kk), rand: one('SELECT * FROM sah_probleme WHERE student_id = ? AND zi = ? AND nivel = ? AND k = ?', s.id, zi, n, kk) };
}

/** 💡 Poni arată piesa care trebuie mutată (problema mai dă cel mult 2 steluțe). */
function indiciu(s, body = {}) {
  const { n, k, zi, x, rand } = problemaCeruta(s, body);
  if (!rand.stele) run('UPDATE sah_probleme SET indiciu = 1 WHERE student_id = ? AND zi = ? AND nivel = ? AND k = ?', s.id, zi, n, k);
  const poz = S.pozitie(pp(x));
  // la „mat în 2”, după o primă mutare bună: piesa care dă matul
  const ms = x.tip === 'mat2' ? mutariMat2(body) : null;
  if (ms?.length === 1) {
    const r = S.mat2(poz, ms);
    if (r.stare === 'cheie') return { de: R.nume(r.dupa, T.maturi(r.dupa)[0].de) };
  }
  const m = rezolvare(x);
  return { de: R.nume(poz, m.de) };
}

/** Copilul a mutat în problema zilei: bine (steluțe, bănuți, seria) sau mai încearcă. */
function rezolva(s, body = {}) {
  const { n, k, zi, x, rand } = problemaCeruta(s, body);
  const poz = S.pozitie(pp(x));
  const gresita = (extra = {}) => {
    run('UPDATE sah_probleme SET gresite = gresite + 1 WHERE student_id = ? AND zi = ? AND nivel = ? AND k = ?', s.id, zi, n, k);
    return { corect: false, ...extra, probleme: stareProbleme(s) };
  };
  if (x.tip === 'mat2') {
    // mat în 2: [prima mutare] → apărarea negrului; [prima, a doua] → mat sau nu
    const ms = mutariMat2(body) || (body.mutare && typeof body.mutare === 'object' ? [body.mutare] : null);
    if (!ms || !R.gaseste(poz, ms[0].de, ms[0].la, ms[0].promo)) throw new HttpError(400, 'Mutarea nu e voie.');
    const r = S.mat2(poz, ms);
    if (ms.length === 2 && r.dupa && !R.gaseste(r.dupa, ms[1].de, ms[1].la, ms[1].promo)) throw new HttpError(400, 'Mutarea nu e voie.');
    if (rand.stele) return { corect: true, deja: true, probleme: stareProbleme(s) };
    const d = R.muta(poz, R.gaseste(poz, ms[0].de, ms[0].la, ms[0].promo));
    if (r.stare === 'cheie') return { corect: true, jumatate: true, raspuns: T.scrie(d, r.aparare), probleme: stareProbleme(s) };
    if (r.stare === 'gresit') return gresita({ respins: r.respins ? T.scrie(d, r.respins) : null, pat: r.pat, mat: r.mat });
    if (r.stare === 'nu-mat') return gresita({ jumatate: true, raspuns: T.scrie(d, r.aparare) });
  } else {
    const m = body.mutare;
    if (!m || typeof m !== 'object' || !R.gaseste(poz, m.de, m.la, m.promo)) throw new HttpError(400, 'Mutarea nu e voie.');
    if (rand.stele) return { corect: true, deja: true, probleme: stareProbleme(s) };
    if (!S.verifica(pp(x), { de: m.de, la: m.la, promo: m.promo })) return gresita();
  }
  const stele = !rand.gresite && !rand.indiciu ? 3 : rand.gresite <= 1 && !(rand.gresite && rand.indiciu) ? 2 : 1;
  const platite = one('SELECT COUNT(*) AS n FROM sah_probleme WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n;
  let bani = platite < PROBLEME_PLATITE ? BANI_PROBLEMA : 0;
  // „stele = 0” în condiție: dacă vin două cereri deodată, doar una o rezolvă
  if (!run('UPDATE sah_probleme SET stele = ?, bani = ? WHERE student_id = ? AND zi = ? AND nivel = ? AND k = ? AND stele = 0', stele, bani, s.id, zi, n, k).changes) {
    return { corect: true, deja: true, probleme: stareProbleme(s) };
  }
  // seria zilelor: premiile pragurilor atinse
  const ser = serie(s.id).zile;
  const premii = [];
  for (const [z, b] of PRAGURI_SERIE) {
    if (ser >= z && run('INSERT OR IGNORE INTO sah_serie_premii (student_id, prag) VALUES (?, ?)', s.id, z).changes) {
      premii.push({ zile: z, bani: b });
      bani += b;
    }
  }
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return { corect: true, stele, bani, premii, serie: ser, coins: coins(s.id), probleme: stareProbleme(s) };
}

module.exports = { pentruCopil, lectie, razboi, mic, colectie, rezolva, indiciu, partida, BANI_PARTIDA, PARTIDE_PLATITE, BANI_LECTIE, BANI_STEA, BANI_CENTURA, BANI_RAZBOI, RAZBOI_PE_ZI, PROBLEME_PE_ZI, BANI_PROBLEMA, PROBLEME_PLATITE, PRAGURI_SERIE, __problema: problema };
