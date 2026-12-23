'use strict';
// ♟️ Șah cu prietenii (Școala de șah, etapa 4): o partidă între doi prieteni, fiecare pe telefonul lui.
//  - „live”: invitația apare oriunde ar fi prietenul în aplicație și ține INVITATIE_LIVE_SEC secunde;
//  - „pe rând”: invitația și partida așteaptă în Școala de șah; fiecare mută când are timp (o partidă fără nicio
//    mutare de PE_RAND_ZILE zile se încheie singură, remiză);
//  - mutările trec prin server, care le verifică (regulile din sah-reguli.mjs) și știe când s-a terminat partida;
//  - fără chat: doar reacții dintr-o listă fixă;
//  - telefonul deschis pe partidă cere „lung” starea (cererea așteaptă până apare ceva nou), ca la jocurile online.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const R = require('../public/js/sah-reguli.mjs');
const AI = require('../public/js/sah-pioni.mjs');

db.exec(`CREATE TABLE IF NOT EXISTS sah_prieteni (
  id          INTEGER PRIMARY KEY,
  alb         INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  negru       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  gazda       INTEGER NOT NULL,                -- cine a invitat
  mod         TEXT NOT NULL,                   -- 'live' | 'rand'
  stare       TEXT NOT NULL DEFAULT 'invitat', -- invitat | joc | gata | refuzat | expirat | anulat
  mutari      TEXT NOT NULL DEFAULT '[]',
  rezultat    TEXT,                            -- 'alb' | 'negru' | 'remiza'
  cum         TEXT,
  reactii     TEXT NOT NULL DEFAULT '[]',      -- ultimele reacții: [{ n, cine, r }]
  ev          INTEGER NOT NULL DEFAULT 0,      -- crește la orice schimbare (pentru cererile „lungi”)
  bani_alb    INTEGER NOT NULL DEFAULT 0,
  bani_negru  INTEGER NOT NULL DEFAULT 0,
  vazut_alb   INTEGER, vazut_negru INTEGER,    -- ms: ultima cerere a fiecăruia (e pe partidă acum?)
  creat_la    INTEGER NOT NULL,
  mutat_la    INTEGER NOT NULL,
  gata_la     INTEGER
);
CREATE INDEX IF NOT EXISTS sah_prieteni_alb ON sah_prieteni (alb, stare);
CREATE INDEX IF NOT EXISTS sah_prieteni_negru ON sah_prieteni (negru, stare);`);

const INVITATIE_LIVE_SEC = 90;
const PE_RAND_ZILE = 14; // fără mutări atâtea zile: partida pe rând se încheie
const INVITATIE_RAND_ZILE = 7;
const ACTIVE_MAX = 8; // partide deschise (și invitații) deodată
const INVITATII_PE_ZI = 20;
const BANI_VICTORIE = 2;
const VICTORII_PLATITE = 3; // pe zi
const ASTEAPTA_MS = 20000;
const CONECTAT_MS = 30000;
const REACTII = ['👋 Salut!', '👍 Bună mutare!', '😮 Uau!', '🤔 Mă gândesc…', '😄 Hai că poți!', '🎉 Bravo!', '🤝 Joc frumos!', '🍀 Baftă!'];

const CO = () => require('./comunitate');
const F = () => require('./familie');
const testare = () => require('./cufar').PENTRU_TESTARE;
const elev = (id) => one('SELECT * FROM students WHERE id = ? AND active = 1', Number(id));
const latura = (p, s) => (p.alb === s.id ? 'w' : p.negru === s.id ? 'b' : null);

/** Partidele cu prieteni se deschid odată cu partidele cu Poni (după lecția despre mat). */
function deschise(s) {
  return testare() || !!one("SELECT 1 AS x FROM sah_lectii WHERE student_id = ? AND lectie = 'matul'", s.id);
}

function expira() {
  const acum = Date.now();
  run("UPDATE sah_prieteni SET stare = 'expirat', ev = ev + 1 WHERE stare = 'invitat' AND mod = 'live' AND creat_la < ?", acum - INVITATIE_LIVE_SEC * 1000);
  run("UPDATE sah_prieteni SET stare = 'expirat', ev = ev + 1 WHERE stare = 'invitat' AND mod = 'rand' AND creat_la < ?", acum - INVITATIE_RAND_ZILE * 86400000);
  // partidele lăsate: live după o oră fără mutări, pe rând după PE_RAND_ZILE zile → remiză
  for (const p of all("SELECT id FROM sah_prieteni WHERE stare = 'joc' AND ((mod = 'live' AND mutat_la < ?) OR (mod = 'rand' AND mutat_la < ?))", acum - 3600000, acum - PE_RAND_ZILE * 86400000)) {
    run("UPDATE sah_prieteni SET stare = 'gata', rezultat = 'remiza', cum = 'parasita', gata_la = ?, ev = ev + 1 WHERE id = ?", acum, p.id);
    trezeste(p.id);
  }
}

const asteptatori = new Map(); // id → Set de funcții
function trezeste(id) {
  for (const f of asteptatori.get(id) || []) f();
}

function aMea(s, id) {
  const p = one('SELECT * FROM sah_prieteni WHERE id = ?', Number(id));
  if (!p || !latura(p, s)) throw new HttpError(404, 'Partida nu există.');
  return p;
}

/** Poziția după mutările partidei (și pozițiile văzute, pentru repetare). */
function rejoaca(mutari) {
  let poz = AI.startPartida();
  const vazute = new Map([[AI.cheie(poz), 1]]);
  for (const x of mutari) {
    poz = R.muta(poz, R.gaseste(poz, x.de, x.la, x.promo));
    const k = AI.cheie(poz);
    vazute.set(k, (vazute.get(k) || 0) + 1);
  }
  return { poz, vazute };
}

function stare(s, p) {
  const eu = latura(p, s);
  const altId = eu === 'w' ? p.negru : p.alb;
  const alt = one('SELECT * FROM students WHERE id = ?', altId);
  const mutari = JSON.parse(p.mutari);
  const vazutAlt = eu === 'w' ? p.vazut_negru : p.vazut_alb;
  const tura = mutari.length % 2 === 0 ? 'w' : 'b';
  return {
    id: p.id,
    mod: p.mod,
    stare: p.stare,
    eu,
    eu_am_invitat: p.gazda === s.id,
    cu: alt ? CO().public_(alt) : null,
    mutari,
    tura,
    randul_meu: p.stare === 'joc' && tura === eu,
    rezultat: p.rezultat,
    cum: p.cum,
    castigat: p.stare === 'gata' ? (p.rezultat === 'remiza' ? null : (p.rezultat === 'alb') === (eu === 'w')) : null,
    bani: eu === 'w' ? p.bani_alb : p.bani_negru,
    reactii: JSON.parse(p.reactii),
    ev: p.ev,
    el_conectat: !!vazutAlt && Date.now() - vazutAlt < CONECTAT_MS,
    expira_la: p.stare === 'invitat' ? p.creat_la + (p.mod === 'live' ? INVITATIE_LIVE_SEC * 1000 : INVITATIE_RAND_ZILE * 86400000) : null,
    mutat_la: p.mutat_la,
    acum: Date.now(),
  };
}

/** Ecranul „Cu prietenii”: prietenii (de invitat), partidele deschise, invitațiile, ultimele partide. */
function pentruCopil(s) {
  expira();
  const mele = all(`SELECT * FROM sah_prieteni WHERE (alb = ? OR negru = ?) AND (stare IN ('invitat', 'joc') OR (stare = 'gata' AND gata_la > ?))
    ORDER BY mutat_la DESC`, s.id, s.id, Date.now() - 7 * 86400000).map((p) => stare(s, p));
  return {
    deschise: deschise(s),
    prieteni: CO().prieteniDe(s.id).map((x) => CO().public_(x)),
    partide: mele.filter((p) => p.stare === 'joc'),
    invitatii: mele.filter((p) => p.stare === 'invitat' && !p.eu_am_invitat),
    trimise: mele.filter((p) => p.stare === 'invitat' && p.eu_am_invitat),
    terminate: mele.filter((p) => p.stare === 'gata').slice(0, 6),
    randul_meu: mele.filter((p) => p.randul_meu).length,
    reactii: REACTII,
    max: ACTIVE_MAX,
  };
}

/** Invitațiile live către copil (pentru fereastra de invitație de oriunde din aplicație). */
function invitatiiLive(s) {
  if (!require('./setari-copil').poateOnline(s.id)) return [];
  expira();
  return all("SELECT * FROM sah_prieteni WHERE (alb = ? OR negru = ?) AND gazda != ? AND stare = 'invitat' AND mod = 'live'", s.id, s.id, s.id).map((p) => stare(s, p));
}

function invita(s, { spre, mod, culoare } = {}) {
  if (!deschise(s)) throw new HttpError(403, 'Termină întâi lecția „Șah mat”.');
  const alt = elev(spre);
  if (!alt || alt.id === s.id || !CO().suntPrieteni(s.id, alt.id)) throw new HttpError(400, 'Poți juca șah doar cu prietenii tăi.');
  const m = mod === 'rand' ? 'rand' : 'live';
  if (m === 'live' && !require('./setari-copil').poateOnline(s.id)) throw new HttpError(403, 'Părinții tăi au oprit jocul în direct cu prietenii. Poți juca pe rând sau cu familia.');
  if (m === 'live' && !require('./setari-copil').poateOnline(alt.id)) throw new HttpError(409, `${alt.first_name} nu poate juca acum în direct. Invită-l la o partidă pe rând!`);
  expira();
  const active = one("SELECT COUNT(*) AS n FROM sah_prieteni WHERE (alb = ? OR negru = ?) AND stare IN ('invitat', 'joc')", s.id, s.id).n;
  if (active >= ACTIVE_MAX) throw new HttpError(409, `Ai deja ${ACTIVE_MAX} partide începute. Termină una, apoi începe alta!`);
  if (one('SELECT COUNT(*) AS n FROM sah_prieteni WHERE gazda = ? AND creat_la > ?', s.id, Date.now() - 86400000).n >= INVITATII_PE_ZI) throw new HttpError(429, 'Ajunge pentru azi! Mâine poți invita din nou.');
  if (one("SELECT 1 AS x FROM sah_prieteni WHERE stare = 'invitat' AND ((alb = ? AND negru = ?) OR (alb = ? AND negru = ?))", s.id, alt.id, alt.id, s.id)) throw new HttpError(409, `Aveți deja o invitație deschisă cu ${alt.first_name}.`);
  const eu = culoare === 'w' || culoare === 'b' ? culoare : Math.random() < 0.5 ? 'w' : 'b';
  const [alb, negru] = eu === 'w' ? [s.id, alt.id] : [alt.id, s.id];
  const acum = Date.now();
  const { lastInsertRowid } = run(`INSERT INTO sah_prieteni (alb, negru, gazda, mod, creat_la, mutat_la, ${eu === 'w' ? 'vazut_alb' : 'vazut_negru'}) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    alb, negru, s.id, m, acum, acum, acum);
  return stare(s, aMea(s, Number(lastInsertRowid)));
}

function accepta(s, id) {
  expira();
  const p = aMea(s, id);
  if (p.gazda === s.id) throw new HttpError(400, 'Așteaptă să accepte prietenul tău.');
  if (p.stare !== 'invitat') throw new HttpError(409, p.stare === 'expirat' ? 'Invitația a expirat.' : 'Invitația nu mai e valabilă.');
  if (!deschise(s)) throw new HttpError(403, 'Termină întâi lecția „Șah mat”, apoi poți juca cu prietenii.');
  if (p.mod === 'live' && !require('./setari-copil').poateOnline(s.id)) throw new HttpError(403, 'Părinții tăi au oprit jocul în direct cu prietenii. Poți juca pe rând sau cu familia.');
  run("UPDATE sah_prieteni SET stare = 'joc', mutat_la = ?, ev = ev + 1 WHERE id = ?", Date.now(), p.id);
  trezeste(p.id);
  return stare(s, aMea(s, id));
}

function refuza(s, id) {
  const p = aMea(s, id);
  if (p.stare !== 'invitat') return stare(s, p);
  run(`UPDATE sah_prieteni SET stare = ?, ev = ev + 1 WHERE id = ?`, p.gazda === s.id ? 'anulat' : 'refuzat', p.id);
  trezeste(p.id);
  return stare(s, aMea(s, id));
}

/** Sfârșitul partidei: rezultatul, bănuții câștigătorului (cu plafon pe zi), abțibildurile. */
function incheie(p, rezultat, cum) {
  const acum = Date.now();
  let baniAlb = 0;
  let baniNegru = 0;
  const castigator = rezultat === 'alb' ? p.alb : rezultat === 'negru' ? p.negru : null;
  if (castigator) {
    const azi = F().ziRo();
    const platite = one(`SELECT COUNT(*) AS n FROM sah_prieteni WHERE stare = 'gata' AND gata_la >= ? AND
      ((alb = ? AND bani_alb > 0) OR (negru = ? AND bani_negru > 0))`, Date.parse(`${azi}T00:00:00Z`), castigator, castigator).n;
    // o victorie prin renunțare după mai puțin de 4 mutări nu aduce bănuți (ca să nu se „dăruiască” victorii)
    const mutari = JSON.parse(p.mutari).length;
    if (platite < VICTORII_PLATITE && !(cum === 'renunt' && mutari < 8)) {
      if (rezultat === 'alb') baniAlb = BANI_VICTORIE;
      else baniNegru = BANI_VICTORIE;
      run('UPDATE students SET coins = coins + ? WHERE id = ?', BANI_VICTORIE, castigator);
    }
  }
  run("UPDATE sah_prieteni SET stare = 'gata', rezultat = ?, cum = ?, gata_la = ?, bani_alb = ?, bani_negru = ?, ev = ev + 1 WHERE id = ?",
    rezultat, cum, acum, baniAlb, baniNegru, p.id);
}

function muta(s, id, { de, la, promo, n } = {}) {
  expira();
  const p = aMea(s, id);
  if (p.stare !== 'joc') throw new HttpError(409, p.stare === 'gata' ? 'Partida s-a terminat.' : 'Partida nu a început.');
  const mutari = JSON.parse(p.mutari);
  if (Number.isInteger(n) && n !== mutari.length) throw new HttpError(409, 'Tabla s-a schimbat între timp.');
  const eu = latura(p, s);
  const { poz, vazute } = rejoaca(mutari);
  if (poz.tura !== eu) throw new HttpError(409, 'Nu e rândul tău.');
  const m = R.gaseste(poz, de, la, promo);
  if (!m) throw new HttpError(400, 'Mutarea nu e voie.');
  const dupa = R.muta(poz, m);
  const k = AI.cheie(dupa);
  vazute.set(k, (vazute.get(k) || 0) + 1);
  mutari.push({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null });
  const acum = Date.now();
  run(`UPDATE sah_prieteni SET mutari = ?, mutat_la = ?, ${eu === 'w' ? 'vazut_alb' : 'vazut_negru'} = ?, ev = ev + 1 WHERE id = ?`, JSON.stringify(mutari), acum, acum, p.id);
  const f = AI.finalPartida(dupa, vazute, mutari.length);
  if (f) incheie(aMea(s, id), f.castiga === 'w' ? 'alb' : f.castiga === 'b' ? 'negru' : 'remiza', f.cum);
  trezeste(p.id);
  return stare(s, aMea(s, id));
}

function renunta(s, id) {
  const p = aMea(s, id);
  if (p.stare === 'invitat') return refuza(s, id);
  if (p.stare !== 'joc') return stare(s, p);
  incheie(p, latura(p, s) === 'w' ? 'negru' : 'alb', 'renunt');
  trezeste(p.id);
  return stare(s, aMea(s, id));
}

const ultimaReactie = new Map(); // student → ms
function reactie(s, id, r) {
  const p = aMea(s, id);
  const i = Number(r);
  if (!Number.isInteger(i) || !REACTII[i]) throw new HttpError(400, 'Reacția nu e în listă.');
  if (Date.now() - (ultimaReactie.get(s.id) || 0) < 2500) throw new HttpError(429, 'Mai încet cu reacțiile!');
  ultimaReactie.set(s.id, Date.now());
  const lista = JSON.parse(p.reactii);
  const n = (lista.at(-1)?.n || 0) + 1;
  lista.push({ n, cine: latura(p, s), r: i });
  run('UPDATE sah_prieteni SET reactii = ?, ev = ev + 1 WHERE id = ?', JSON.stringify(lista.slice(-10)), p.id);
  trezeste(p.id);
  return stare(s, aMea(s, id));
}

/** Starea partidei; cu `dupa` (ev-ul văzut), așteaptă până apare ceva nou (sau ASTEAPTA_MS). */
async function urmareste(s, id, dupa, req = null) {
  expira();
  let p = aMea(s, id);
  run(`UPDATE sah_prieteni SET ${latura(p, s) === 'w' ? 'vazut_alb' : 'vazut_negru'} = ? WHERE id = ?`, Date.now(), p.id);
  const d = Number(dupa);
  if (Number.isInteger(d) && d >= p.ev && ['invitat', 'joc'].includes(p.stare)) {
    await new Promise((gata) => {
      const l = asteptatori.get(p.id) || new Set();
      asteptatori.set(p.id, l);
      let t;
      const f = () => {
        clearTimeout(t);
        l.delete(f);
        if (!l.size) asteptatori.delete(p.id);
        gata();
      };
      l.add(f);
      t = setTimeout(f, ASTEAPTA_MS);
      req?.on?.('close', f);
    });
    p = aMea(s, id);
  }
  return stare(s, p);
}

module.exports = { REACTII, INVITATIE_LIVE_SEC, BANI_VICTORIE, VICTORII_PLATITE, ACTIVE_MAX, pentruCopil, invitatiiLive, invita, accepta, refuza, muta, renunta, reactie, urmareste };
