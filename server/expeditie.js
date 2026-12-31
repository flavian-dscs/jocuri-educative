'use strict';
// 🗺️ Expediția grupei (after-school) și a clasei (școala): un drum pe hartă, pe tot anul școlar, pe care îl parcurge
// toată grupa împreună (analiza pieței, A5 / P1-7). Fără clasament: progresul e doar al grupei, nu se compară cu alte
// grupe și nu numește niciun copil.
//  - Pașii se calculează din ce e deja în aplicație (ca la mascota clasei: nu se țin puncte separate, deci nu se pot „strica”):
//      after-school: 📋 prezența notată (măcar un copil prezent), 📚 temele (cel puțin jumătate dintre copiii cu teme notate
//      le-au terminat, din cel puțin 3), 🎲 o rundă din „După teme”;
//      școala: 🎲 un joc pe tablă cu clasa, 🎬 o lecție animată predată la clasă, ✍️ jumătate din clasă a lucrat în aplicație
//      în ziua aceea (jocuri, teme, provocarea zilei), 📋 jumătate din clasă a terminat testul săptămânii.
//    Fiecare sursă dă cel mult 1 pas pe zi și ziua are cel mult 3 pași din aplicație: un singur copil nu schimbă nimic.
//  - Animatorul sau învățătorul adaugă de mână cel mult 2 pași pe zi, pentru o activitate făcută fără ecran, cu motivul
//    (fără numele copiilor); se notează cine i-a adăugat și se pot scoate.
//  - La fiecare 12 pași grupa ajunge la o oprire nouă: un ecran de sărbătoare cu informația locului și provocarea opririi.
//  - Harta se alege la începutul anului; la 1 septembrie drumul pornește de la capăt.
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');
const { HARTI, DUPA_ID, TIPURI } = require('./expeditie-harti');

db.exec(`
CREATE TABLE IF NOT EXISTS exp_alegere (
  cheie      TEXT PRIMARY KEY,                 -- 'g:<grupa>' sau 'c:<clasa>'
  grupa_id   INTEGER REFERENCES gr_grupe(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  harta      TEXT NOT NULL,
  start      TEXT NOT NULL,                    -- ziua de la care se numără pașii
  an         TEXT NOT NULL,                    -- începutul anului școlar (AAAA-09-01)
  vazuta     INTEGER NOT NULL DEFAULT 0,       -- ultima oprire sărbătorită pe ecran
  ales_de    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS exp_pasi (
  id         INTEGER PRIMARY KEY,
  cheie      TEXT NOT NULL,
  grupa_id   INTEGER REFERENCES gr_grupe(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  pasi       INTEGER NOT NULL CHECK (pasi BETWEEN 1 AND 2),
  motiv      TEXT NOT NULL,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_exp_pasi ON exp_pasi(cheie, zi);
CREATE TABLE IF NOT EXISTS exp_runde (
  grupa_id INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  n        INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (grupa_id, zi)
);
`);

const PAS_OPRIRE = 12; // pași între două opriri: ~2–3 pe zi de școală → o oprire nouă cam pe săptămână
const MAX_AUTO_ZI = 3;
const MAX_MANUAL_ZI = 2;
const MIN_TEME = 3; // temele contează doar dacă sunt notate la cel puțin 3 copii
const SURSE = {
  prezenta: { ic: '📋', text: 'Prezența grupei notată' },
  teme: { ic: '📚', text: 'Cel puțin jumătate dintre copii și-au terminat temele' },
  runda: { ic: '🎲', text: 'O rundă din „După teme”' },
  joc: { ic: '🎲', text: 'Un joc pe tablă cu clasa' },
  lectie: { ic: '🎬', text: 'O lecție animată predată la clasă' },
  activitate: { ic: '✍️', text: 'Jumătate din clasă a lucrat în aplicație' },
  test: { ic: '📝', text: 'Jumătate din clasă a terminat testul săptămânii' },
};
const SURSE_TIP = { grupa: ['prezenta', 'teme', 'runda'], clasa: ['joc', 'lectie', 'activitate', 'test'] };

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const ziPlus = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
/** Începutul anului școlar al zilei: 1 septembrie (din septembrie până în august). */
const inceputAn = (zi) => (Number(zi.slice(5, 7)) >= 9 ? `${zi.slice(0, 4)}-09-01` : `${Number(zi.slice(0, 4)) - 1}-09-01`);
const fara = (s) => String(s || '').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// ---------------------------------------------------------------- ținta: grupa de after-school sau clasa
const tintaGrupa = (gr) => ({ tip: 'grupa', cheie: `g:${gr.id}`, grupa_id: gr.id, class_id: null, id: gr.id, org_id: gr.org_id });
const tintaClasa = (cls) => ({ tip: 'clasa', cheie: `c:${cls.id}`, grupa_id: null, class_id: cls.id, id: cls.id, org_id: cls.org_id });

/** Prenumele și numele copiilor (ca să nu ajungă în motivele pașilor). */
function numeCopii(t) {
  const r = t.tip === 'grupa'
    ? all('SELECT prenume AS a, nume AS b FROM gr_copii WHERE grupa_id = ? AND activ = 1', t.id)
    : all('SELECT first_name AS a, last_name AS b FROM students WHERE class_id = ? AND active = 1', t.id);
  return [...new Set(r.flatMap((x) => `${x.a} ${x.b || ''}`.split(/[\s-]+/)).map(fara).filter((w) => w.length >= 3))];
}

// ---------------------------------------------------------------- de unde vin pașii, pe zile
/** Map zi → Set de surse, din datele grupei de after-school (zilele sunt deja ale României). */
function surseGrupa(gid, de, pana) {
  const z = new Map();
  const pune = (zi, s) => { if (!z.has(zi)) z.set(zi, new Set()); z.get(zi).add(s); };
  for (const r of all(`SELECT n.zi FROM gr_zi_notata n WHERE n.grupa_id = ? AND n.zi BETWEEN ? AND ?
      AND EXISTS (SELECT 1 FROM gr_prezenta p JOIN gr_copii c ON c.id = p.copil_id WHERE c.grupa_id = n.grupa_id AND p.zi = n.zi AND p.prezent = 1)`, gid, de, pana)) pune(r.zi, 'prezenta');
  // temele: pe copil, rândurile fără „nu are temă”; copilul a terminat dacă toate sunt „gata”
  const teme = all(`SELECT t.zi, t.copil_id, SUM(t.stare = 'gata') AS gata, COUNT(*) AS n FROM as_teme t JOIN gr_copii c ON c.id = t.copil_id
      WHERE c.grupa_id = ? AND c.activ = 1 AND t.zi BETWEEN ? AND ? AND t.stare != 'fara' GROUP BY t.zi, t.copil_id`, gid, de, pana);
  const peZi = new Map();
  for (const r of teme) { const x = peZi.get(r.zi) || { notati: 0, gata: 0 }; x.notati += 1; if (r.gata === r.n) x.gata += 1; peZi.set(r.zi, x); }
  for (const [zi, x] of peZi) if (x.notati >= MIN_TEME && x.gata * 2 >= x.notati) pune(zi, 'teme');
  for (const r of all('SELECT zi FROM exp_runde WHERE grupa_id = ? AND zi BETWEEN ? AND ?', gid, de, pana)) pune(r.zi, 'runda');
  return z;
}

const ZI_RO = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' });
/** Ziua din România a unei înregistrări („2026-12-30 22:30:00”, în UTC, cum scrie SQLite) → „2026-12-31”. */
function ziRoDin(ts) {
  const s = String(ts || '');
  if (!/^\d{4}-\d{2}-\d{2}/.test(s)) return null;
  const t = /[TZ]/.test(s) ? s : `${s.replace(' ', 'T')}${s.length <= 13 ? ':00:00' : ''}Z`;
  const d = new Date(t);
  return Number.isNaN(d.getTime()) ? s.slice(0, 10) : ZI_RO.format(d);
}

/** Map zi → Set de surse, din activitatea clasei în aplicație. Ziua e cea din România (înregistrările sunt în UTC:
 *  un joc terminat la 0:30, ora României, e încă „ieri” în UTC). */
function surseClasa(cid, de, pana) {
  const z = new Map();
  const pune = (zi, s) => { if (zi && zi >= de && zi <= pana) { if (!z.has(zi)) z.set(zi, new Set()); z.get(zi).add(s); } };
  // ziua `de` începe în România la 21:00 sau 22:00 UTC în ziua de dinainte; ziua `pana` se termină înainte de miezul nopții UTC
  const dela = `${ziPlus(de, -1)} 20:00:00`;
  const panaLa = `${ziPlus(pana, 1)} 00:00:00`;
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cid).n;
  for (const r of all(`SELECT DISTINCT strftime('%Y-%m-%d %H', s.started_at) AS ora FROM game_sessions s WHERE s.class_id = ? AND s.ended_at IS NOT NULL AND s.started_at >= ? AND s.started_at < ?
      AND EXISTS (SELECT 1 FROM game_results g WHERE g.session_id = s.id)`, cid, dela, panaLa)) pune(ziRoDin(r.ora), 'joc');
  for (const r of all("SELECT DISTINCT strftime('%Y-%m-%d %H', created_at) AS ora FROM class_lectii_predate WHERE class_id = ? AND created_at >= ? AND created_at < ?", cid, dela, panaLa)) pune(ziRoDin(r.ora), 'lectie');
  if (elevi > 0) {
    // pe ore (fusul României se schimbă doar din oră în oră), apoi pe zilele României: câți copii diferiți au răspuns
    const copiiPeZi = new Map();
    for (const r of all(`SELECT DISTINCT strftime('%Y-%m-%d %H', a.created_at) AS ora, a.student_id FROM answers a JOIN students s ON s.id = a.student_id
        WHERE a.class_id = ? AND a.created_at >= ? AND a.created_at < ? AND s.class_id = a.class_id AND s.active = 1`, cid, dela, panaLa)) {
      const zi = ziRoDin(r.ora);
      if (!copiiPeZi.has(zi)) copiiPeZi.set(zi, new Set());
      copiiPeZi.get(zi).add(r.student_id);
    }
    for (const [zi, copii] of copiiPeZi) if (copii.size * 2 >= elevi) pune(zi, 'activitate');
    // testul săptămânii: ziua în care l-a terminat jumătate din clasă
    const prag = Math.ceil(elevi / 2);
    const peSapt = new Map();
    for (const r of all(`SELECT t.saptamana, t.student_id, MIN(t.terminat_la) AS la FROM test_saptamana t JOIN students s ON s.id = t.student_id
        WHERE s.class_id = ? AND s.active = 1 AND t.terminat_la IS NOT NULL AND t.terminat_la >= ? AND t.terminat_la < ? GROUP BY t.saptamana, t.student_id`, cid, dela, panaLa)) {
      if (!peSapt.has(r.saptamana)) peSapt.set(r.saptamana, []);
      peSapt.get(r.saptamana).push(r.la);
    }
    for (const lista of peSapt.values()) if (lista.length >= prag) pune(ziRoDin(lista.sort()[prag - 1]), 'test');
  }
  return z;
}

/** Zilele cu pași: surse (din aplicație), pașii din aplicație (cel mult 3) și cei adăugați de mână. */
function zile(t, de, pana) {
  const surse = t.tip === 'grupa' ? surseGrupa(t.id, de, pana) : surseClasa(t.id, de, pana);
  const manual = all(`SELECT p.id, p.zi, p.pasi, p.motiv, p.user_id, u.name AS de FROM exp_pasi p LEFT JOIN users u ON u.id = p.user_id
      WHERE p.cheie = ? AND p.zi BETWEEN ? AND ? ORDER BY p.id`, t.cheie, de, pana);
  const toate = new Map();
  const ia = (zi) => { if (!toate.has(zi)) toate.set(zi, { zi, surse: [], auto: 0, manual: [], pasi: 0 }); return toate.get(zi); };
  for (const [zi, s] of surse) { const x = ia(zi); x.surse = SURSE_TIP[t.tip].filter((k) => s.has(k)); x.auto = Math.min(MAX_AUTO_ZI, x.surse.length); }
  for (const m of manual) ia(m.zi).manual.push({ id: m.id, pasi: m.pasi, motiv: m.motiv, de: m.de || '', user_id: m.user_id });
  for (const x of toate.values()) x.pasi = x.auto + Math.min(MAX_MANUAL_ZI, x.manual.reduce((s, m) => s + m.pasi, 0));
  return [...toate.values()].sort((a, b) => (a.zi < b.zi ? -1 : 1));
}

// ---------------------------------------------------------------- starea expediției
function alegerea(t) {
  const r = one('SELECT * FROM exp_alegere WHERE cheie = ?', t.cheie);
  if (!r) return null;
  const an = inceputAn(azi());
  if (r.an !== an) { // an școlar nou: drumul pornește de la capăt, pe aceeași hartă
    run('UPDATE exp_alegere SET an = ?, start = ?, vazuta = 0 WHERE cheie = ?', an, an, t.cheie);
    return { ...r, an, start: an, vazuta: 0 };
  }
  return r;
}

const listaHarti = () => HARTI.map((x) => ({ id: x.id, nume: x.nume, emoji: x.emoji, descriere: x.descriere, opriri: x.opriri.length - 1 })); // opririle de după plecare (ca pe hartă: „Oprirea 10 din 36”)
// textele provocărilor sunt scrise pentru grupă; la școală, aceleași cuvinte cu „clasa”
const LA_CLASA = { grupa: 'clasa', grupei: 'clasei', grupă: 'clasă', grupe: 'clase', Grupa: 'Clasa' };
const pentruClasa = (s) => s.replace(/\b(grupa|grupei|grupă|grupe|Grupa)(?![a-zăâîșț])/g, (w) => LA_CLASA[w]);
const oprireOut = (o, i, tip) => ({ i, id: o.id, nume: o.nume, emoji: o.emoji, x: o.x, y: o.y, fapt: o.fapt,
  provocare: tip === 'clasa' ? { ...o.provocare, text: pentruClasa(o.provocare.text) } : o.provocare });

/** Cât a mers grupa: pașii, oprirea la care a ajuns, cât mai are până la următoarea. */
function progres(t, r) {
  const h = DUPA_ID.get(r.harta) || HARTI[0];
  const z = zile(t, r.start, azi());
  const pasi = z.reduce((s, x) => s + x.pasi, 0);
  const ultima = h.opriri.length - 1;
  const oprire = Math.min(ultima, Math.floor(pasi / PAS_OPRIRE));
  return { h, z, pasi, oprire, ultima };
}

/**
 * Tot ce arată pagina expediției. Opririle la care n-a ajuns grupa vin fără nume și fără informație (surpriză),
 * în afară de următoarea, care are doar numele și imaginea. Nu conține niciun nume de copil.
 */
function stare(t, poate = {}) {
  const r = alegerea(t);
  const reguli = { pas_oprire: PAS_OPRIRE, max_auto: MAX_AUTO_ZI, max_manual: MAX_MANUAL_ZI, surse: SURSE_TIP[t.tip].map((k) => ({ id: k, ...SURSE[k] })) };
  if (!r) return { aleasa: false, harti: listaHarti(), reguli, tipuri: TIPURI, poate };
  const { h, z, pasi, oprire, ultima } = progres(t, r);
  const ziAzi = azi();
  const deAzi = z.find((x) => x.zi === ziAzi);
  const manualAzi = deAzi ? deAzi.manual.reduce((s, m) => s + m.pasi, 0) : 0;
  const urm = oprire < ultima ? h.opriri[oprire + 1] : null;
  const vazuta = Math.min(r.vazuta, oprire);
  return {
    aleasa: true,
    harta: {
      id: h.id, nume: h.nume, emoji: h.emoji, descriere: h.descriere, latime: h.latime, inaltime: h.inaltime, desen: h.desen,
      opriri: h.opriri.map((o, i) => (i <= oprire ? oprireOut(o, i, t.tip) : i === oprire + 1 ? { i, nume: o.nume, emoji: o.emoji, x: o.x, y: o.y, viitoare: true } : { i, x: o.x, y: o.y, viitoare: true })),
    },
    pasi,
    oprire,
    total_opriri: ultima,
    gata: oprire === ultima,
    // pașii de la ultima oprire (grupa merge pe hartă între opriri)
    pe_drum: oprire === ultima ? 0 : pasi - oprire * PAS_OPRIRE,
    urmatoarea: urm ? { i: oprire + 1, nume: urm.nume, emoji: urm.emoji, lipsa: (oprire + 1) * PAS_OPRIRE - pasi } : null,
    noi: oprire > vazuta ? Array.from({ length: oprire - vazuta }, (_, k) => vazuta + 1 + k) : [],
    vazuta,
    start: r.start,
    an: r.an,
    azi: { zi: ziAzi, auto: deAzi?.auto || 0, surse: deAzi?.surse || [], manual: manualAzi, mai_poate: Math.max(0, MAX_MANUAL_ZI - manualAzi) },
    zile: z.slice(-20).reverse().map((x) => ({ ...x, manual: x.manual.map(({ user_id, ...m }) => ({ ...m, al_meu: poate.user_id != null && user_id === poate.user_id })) })),
    reguli,
    tipuri: TIPURI,
    harti: listaHarti(),
    poate: { schimba: !!poate.schimba, pasi: !!poate.pasi, sterge_orice: !!poate.sterge_orice },
  };
}

/** Alege harta (prima dată: drumul se numără de la începutul anului școlar) sau o schimbă (pașii rămân). */
function alege(user, t, b) {
  const harta = String(b?.harta || '');
  if (!DUPA_ID.has(harta)) throw new HttpError(400, 'Alegeți una dintre hărți.');
  const r = alegerea(t);
  const an = inceputAn(azi());
  if (!r) {
    run('INSERT INTO exp_alegere (cheie, grupa_id, class_id, harta, start, an, vazuta, ales_de) VALUES (?, ?, ?, ?, ?, ?, 0, ?)', t.cheie, t.grupa_id, t.class_id, harta, an, an, user.id);
    // ce a făcut deja grupa anul acesta se vede pe hartă; ultima oprire atinsă se sărbătorește o dată
    const { oprire } = progres(t, { harta, start: an });
    run('UPDATE exp_alegere SET vazuta = ? WHERE cheie = ?', Math.max(0, oprire - 1), t.cheie);
  } else if (b?.de_la_capat) {
    run('UPDATE exp_alegere SET harta = ?, start = ?, vazuta = 0, ales_de = ? WHERE cheie = ?', harta, azi(), user.id, t.cheie);
  } else {
    run('UPDATE exp_alegere SET harta = ?, ales_de = ? WHERE cheie = ?', harta, user.id, t.cheie);
  }
  log(user.id, t.org_id, b?.de_la_capat ? 'expediția pornită de la capăt' : r ? 'expediția: altă hartă' : 'expediția aleasă', { [t.tip]: t.id, harta });
}

/** Pași de mână pentru o activitate fără ecran (1 sau 2, cel mult 2 pe zi), cu motivul, fără numele copiilor. */
function adaugaPasi(user, t, b) {
  if (!alegerea(t)) throw new HttpError(400, 'Alegeți întâi harta expediției.');
  const pasi = Number(b?.pasi);
  if (![1, 2].includes(pasi)) throw new HttpError(400, 'Alegeți 1 sau 2 pași.');
  const motiv = String(b?.motiv ?? '').replace(/\s+/g, ' ').trim().slice(0, 120);
  if (motiv.length < 3) throw new HttpError(400, 'Scrieți pe scurt ce a făcut grupa (de exemplu „Am cântat împreună”).');
  const cuvinte = new Set(fara(motiv).split(/[^a-z0-9]+/));
  if (numeCopii(t).some((n) => cuvinte.has(n))) throw new HttpError(400, 'Pașii sunt ai întregii grupe: scrieți ce a făcut grupa, fără numele copiilor.');
  const zi = azi();
  const deja = one('SELECT COALESCE(SUM(pasi), 0) AS n FROM exp_pasi WHERE cheie = ? AND zi = ?', t.cheie, zi).n;
  if (deja + pasi > MAX_MANUAL_ZI) throw new HttpError(400, deja >= MAX_MANUAL_ZI ? `Azi s-au adăugat deja ${MAX_MANUAL_ZI} pași de mână. Mâine mai puteți adăuga.` : `Azi mai puteți adăuga ${MAX_MANUAL_ZI - deja} pas.`);
  run('INSERT INTO exp_pasi (cheie, grupa_id, class_id, zi, pasi, motiv, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)', t.cheie, t.grupa_id, t.class_id, zi, pasi, motiv, user.id);
  log(user.id, t.org_id, 'expediția: pași adăugați de mână', { [t.tip]: t.id, pasi, motiv });
}

/** Scoate pașii adăugați de mână: cine i-a adăugat sau conducerea. */
function stergePasi(user, t, id, orice = false) {
  const p = one('SELECT * FROM exp_pasi WHERE id = ? AND cheie = ?', Number(id), t.cheie);
  if (!p) throw new HttpError(404, 'Pașii nu mai sunt în listă.');
  if (!orice && p.user_id !== user.id) throw new HttpError(403, 'Pașii îi scoate cine i-a adăugat.');
  run('DELETE FROM exp_pasi WHERE id = ?', p.id);
  log(user.id, t.org_id, 'expediția: pași scoși', { [t.tip]: t.id, pasi: p.pasi, motiv: p.motiv, zi: p.zi });
}

/** Sărbătoarea a fost arătată: opririle până la aceasta nu mai apar ca noi. */
function vazut(t, oprire) {
  const r = alegerea(t);
  if (!r) return;
  const { oprire: acum } = progres(t, r);
  const n = Math.min(acum, Math.max(0, Math.floor(Number(oprire) || 0)));
  if (n > r.vazuta) run('UPDATE exp_alegere SET vazuta = ? WHERE cheie = ?', n, t.cheie);
}

/** 🎲 O rundă din „După teme” (cel puțin 3 răspunsuri): se notează doar ziua, nu răspunsurile, steluțele sau copiii. */
function runda(gr, raspunsuri) {
  if (!(Number(raspunsuri) >= 3)) return false;
  run('INSERT INTO exp_runde (grupa_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (grupa_id, zi) DO UPDATE SET n = n + 1', gr.id, azi());
  return true;
}

/** Pentru pagina familiei: un singur rând, doar al grupei (sau al clasei). */
function linie(t) {
  const r = alegerea(t);
  if (!r) return null;
  const { h, oprire, ultima } = progres(t, r);
  const o = h.opriri[oprire];
  return { harta: h.nume, harta_emoji: h.emoji, oprire, total_opriri: ultima, nume: o.nume, emoji: o.emoji, gata: oprire === ultima };
}

// ---------------------------------------------------------------- demo
/**
 * Demo: alege harta pentru grupa sau clasa dată și adaugă câteva activități fără ecran din ultimele săptămâni (cu motivul),
 * ca expediția să fie pe la mijlocul drumului de la începutul anului. Doar pentru organizațiile demo.
 */
function demo(t, harta, activitati, userId) {
  const an = inceputAn(azi());
  run('DELETE FROM exp_alegere WHERE cheie = ?', t.cheie);
  run('DELETE FROM exp_pasi WHERE cheie = ?', t.cheie);
  run('INSERT INTO exp_alegere (cheie, grupa_id, class_id, harta, start, an, vazuta, ales_de) VALUES (?, ?, ?, ?, ?, ?, 0, ?)', t.cheie, t.grupa_id, t.class_id, harta, an, an, userId || null);
  activitati.forEach(([zile, pasi, motiv]) => {
    const zi = ziPlus(azi(), -zile);
    if (zi >= an) run('INSERT INTO exp_pasi (cheie, grupa_id, class_id, zi, pasi, motiv, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)', t.cheie, t.grupa_id, t.class_id, zi, pasi, motiv, userId || null);
  });
  const { oprire } = progres(t, { harta, start: an });
  run('UPDATE exp_alegere SET vazuta = ? WHERE cheie = ?', Math.max(0, oprire - 1), t.cheie); // ultima oprire se sărbătorește la prima deschidere
  return oprire;
}

module.exports = { PAS_OPRIRE, MAX_AUTO_ZI, MAX_MANUAL_ZI, SURSE, inceputAn, tintaGrupa, tintaClasa, zile, stare, alege, adaugaPasi, stergePasi, vazut, runda, linie, demo, numeCopii, ziRoDin };
