'use strict';
// 🎒 Trecerea de la cei mici (/mici, Acasă 3–6 ani) la școlari (aplicația 6–10 ani, clasa pregătitoare).
// Flavian, 01.01.2027 (SARCINI.md, deciziile de sus, punctul 11): „la 6 ani copilul trece singur, cu tot ce are,
// fără să-l adauge părintele din nou”.
//
// Regula (fără data nașterii: avem doar vârsta pusă de părinte și ziua în care a pus-o, `profil_la`):
// - un copil de 6 ani de la cei mici începe clasa pregătitoare la începutul anului școlar (15 septembrie) de după
//   ziua în care a ajuns la 6 ani în aplicație (pusă de părinte, răspunsul „Da, are 6 ani” din septembrie sau
//   adăugat direct cu 6 ani); dacă a ajuns la 6 ani după 15 septembrie, începe în anul următor;
// - din 1 iunie dinainte, părintele vede în zona părintelui „Ana începe clasa pregătitoare”, cu „🎒 Treceți acum”
//   (o atingere) și „🧸 Mai rămâne la cei mici un an” (amânarea, singura setare); fără niciun răspuns, pe 15
//   septembrie copilul trece singur (la prima intrare în cont din ziua aceea sau de după);
// - după trecere, părintele vede vestea 30 de zile și poate răspunde „Mai rămâne la cei mici” cât timp e la CP.
//
// Ce rămâne (același rând din `students`, același id, deci tot ce e legat de copil): bănuții și XP-ul, albumul
// (🌼 poienița și 📒 albumul cu descoperiri, arătate și în albumul școlarului), drumul „Gata pentru CP”, poveștile
// ascultate, construcțiile, Premium-ul copilului, ora de culcare (aceeași setare la ambele aplicații) și minutele pe
// zi (cele de la cei mici trec în limita școlarului, dacă părintele nu pusese deja una acolo). Se schimbă doar
// `nivel` (din 'gradinita' în nimic) și clasa (pregătitoare). Fără ștergeri; de câte ori s-ar cere, același rezultat.
const { db, one, all, run, tx } = require('./db');
const { HttpError } = require('./auth');

db.exec(`CREATE TABLE IF NOT EXISTS trecere_cp (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  amanat_an  INTEGER,                -- „Mai rămâne la cei mici”: anul (septembrie) peste care se sare
  trecut_la  TEXT,                   -- ziua trecerii la școlari (AAAA-LL-ZZ); NULL = încă la cei mici
  cum        TEXT,                   -- 'parinte' (a apăsat) sau 'singur' (15 septembrie)
  vazut      INTEGER NOT NULL DEFAULT 0, -- părintele a văzut vestea trecerii
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const F = () => require('./familie');
const ZI_START = '09-15'; // începutul anului școlar
const DIN_VARA = '06-01'; // de când se arată propunerea
const PRIMUL_AN = 2027; // trecerea există din ianuarie 2027: niciun copil nu trece singur pentru un septembrie de dinainte
const ZILE_VESTE = 30;
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
// minutele de la cei mici (5–20) → limita școlarului (10, 15, 20…; 5 nu există acolo, devine 10)
const MINUTE_SCOLAR = { 5: 10, 10: 10, 15: 15, 20: 20 };

const rand = (id) => one('SELECT * FROM trecere_cp WHERE student_id = ?', id);
const dinFamilie = (s) => s.org_id === F().orgFamilii() && !s.class_id;
const mic = (s) => s?.nivel === 'gradinita';
const eligibil = (s) => !!s && mic(s) && dinFamilie(s) && Number(s.varsta) >= 6 && s.active !== 0;
/** Anul (septembrie) în care începe CP cineva care ajunge la 6 ani în ziua `zi`. */
const anPentru = (zi) => (zi.slice(5) <= ZI_START ? Number(zi.slice(0, 4)) : Number(zi.slice(0, 4)) + 1);
const plusZile = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dataText = (zi) => `${Number(zi.slice(8, 10))} ${LUNI[Number(zi.slice(5, 7)) - 1]} ${zi.slice(0, 4)}`;

/** Anul în care copilul începe clasa pregătitoare (cu amânarea). */
function anTermen(s, r = rand(s.id)) {
  const pus = s.profil_la || F().ziRoDin(s.created_at) || F().ziRo();
  let y = Math.max(anPentru(pus), PRIMUL_AN);
  if (r?.amanat_an && r.amanat_an >= y) y = r.amanat_an + 1;
  return y;
}

/** Ce vede părintele (în /eu, la fiecare copil): null sau starea trecerii. */
function stare(s, azi = F().ziRo()) {
  const r = rand(s.id);
  if (mic(s)) {
    if (!eligibil(s)) return null;
    const y = anTermen(s, r);
    const termen = `${y}-${ZI_START}`;
    const amanat = r?.amanat_an && r.amanat_an + 1 === y ? r.amanat_an : null;
    return { fel: 'mic', termen, termen_text: dataText(termen), propune: azi >= `${y}-${DIN_VARA}`, amanat, amanat_pana: amanat ? dataText(termen) : null };
  }
  if (!r?.trecut_la) return null;
  const poateInapoi = dinFamilie(s) && Number(s.grade) === 0;
  return {
    fel: 'trecut', trecut_la: r.trecut_la, trecut_text: dataText(r.trecut_la), cum: r.cum,
    veste: !r.vazut && azi < plusZile(r.trecut_la, ZILE_VESTE), poate_inapoi: poateInapoi,
  };
}

/** Minutele pe zi de la cei mici, pentru limita școlarului (doar dacă acolo nu e aleasă una). */
function pastreazaMinutele(s) {
  require('./setari-copil');
  if (one('SELECT limita_min FROM setari_copil WHERE student_id = ?', s.id)?.limita_min != null) return;
  const min = require('./mici').minute(s.id);
  const lim = MINUTE_SCOLAR[min] ?? null;
  if (lim == null) return;
  run('INSERT INTO setari_copil (student_id, limita_min) VALUES (?, ?) ON CONFLICT (student_id) DO UPDATE SET limita_min = excluded.limita_min, updated_at = datetime(\'now\')', s.id, lim);
}

/** Trece copilul la școlari (clasa pregătitoare). Idempotent: un copil care nu mai e la cei mici rămâne cum e. */
function treceLaScolari(s, cum, azi = F().ziRo()) {
  if (!eligibil(s)) return one('SELECT * FROM students WHERE id = ?', s.id);
  tx(() => {
    const acum = one("SELECT nivel FROM students WHERE id = ? AND nivel = 'gradinita'", s.id);
    if (!acum) return;
    pastreazaMinutele(s);
    // vara dinainte (iunie–14 septembrie): trecerea e pentru anul care începe, deci „a crescut?” din 1 septembrie nu
    // mai întreabă de clasa I; altfel (în timpul anului), clasa e pusă azi
    const y = anPentru(azi);
    const profil = azi >= `${y}-${DIN_VARA}` && azi < `${y}-09-01` ? `${y}-09-01` : azi;
    run("UPDATE students SET nivel = NULL, grade = 0, profil_la = ? WHERE id = ? AND nivel = 'gradinita'", profil, s.id);
    run(`INSERT INTO trecere_cp (student_id, trecut_la, cum, vazut) VALUES (?, ?, ?, ?)
         ON CONFLICT (student_id) DO UPDATE SET trecut_la = excluded.trecut_la, cum = excluded.cum, vazut = excluded.vazut, updated_at = datetime('now')`,
    s.id, azi, cum, cum === 'parinte' ? 1 : 0);
  });
  return one('SELECT * FROM students WHERE id = ?', s.id);
}

/** La fiecare intrare în cont (/eu): copilul de la cei mici al cărui 15 septembrie a venit trece singur. */
function verifica(s, azi = F().ziRo()) {
  if (!eligibil(s)) return s;
  if (azi < `${anTermen(s)}-${ZI_START}`) return s;
  return treceLaScolari(s, 'singur', azi);
}

/** Ce alege părintele: 'acum' (trece acum), 'amana' (mai rămâne un an), 'anuleaza' (fără amânare),
 *  'inapoi' (după trecere, cât e la CP: înapoi la cei mici) sau 'vazut' (a citit vestea). */
function alege(s, ce, azi = F().ziRo(), an = null) {
  if (!dinFamilie(s)) throw new HttpError(400, 'Copilul este legat de școală: clasa o dă școala.');
  if (ce === 'acum') {
    if (!eligibil(s)) throw new HttpError(409, 'Trecerea la clasa pregătitoare este pentru copiii de 6 ani de la cei mici.');
    return treceLaScolari(s, 'parinte', azi);
  }
  if (ce === 'amana' || ce === 'anuleaza') {
    if (!eligibil(s)) throw new HttpError(409, 'Amânarea este pentru copiii de 6 ani de la cei mici.');
    const r = rand(s.id);
    // amânarea e pentru septembrie-ul arătat părintelui (`an`): a doua atingere pe același buton nu mai sare un an
    const sari = ce === 'amana' ? Math.max(Number(an) || anTermen(s, r), r?.amanat_an || 0) : null;
    if (ce === 'amana' && sari > anTermen(s, r)) throw new HttpError(400, 'Anul ales nu este cel de acum.');
    run(`INSERT INTO trecere_cp (student_id, amanat_an) VALUES (?, ?)
         ON CONFLICT (student_id) DO UPDATE SET amanat_an = excluded.amanat_an, updated_at = datetime('now')`, s.id, sari);
    return verifica(s, azi); // fără amânare, după 15 septembrie: trece acum
  }
  const r = rand(s.id);
  if (ce === 'vazut') {
    if (r?.trecut_la) run('UPDATE trecere_cp SET vazut = 1 WHERE student_id = ?', s.id);
    return s;
  }
  if (ce === 'inapoi') {
    if (mic(s)) return s;
    if (!r?.trecut_la || Number(s.grade) !== 0) throw new HttpError(409, 'Înapoi la cei mici se poate doar cât timp copilul e la clasa pregătitoare, după trecere.');
    tx(() => {
      const varsta = Number(s.varsta) >= 6 ? s.varsta : 6;
      run("UPDATE students SET nivel = 'gradinita', varsta = ?, grade = 0, profil_la = ? WHERE id = ?", varsta, azi, s.id);
      // în vara dinainte și până la 15 septembrie: sare peste începutul de anul acesta (altfel ar trece din nou peste câteva zile)
      const y = anPentru(azi);
      const amanat = azi >= `${y}-${DIN_VARA}` ? y : null;
      run('UPDATE trecere_cp SET trecut_la = NULL, cum = NULL, vazut = 0, amanat_an = ?, updated_at = datetime(\'now\') WHERE student_id = ?', amanat, s.id);
    });
    return one('SELECT * FROM students WHERE id = ?', s.id);
  }
  throw new HttpError(400, 'Alegeți: treceți acum, mai rămâne la cei mici sau anulați amânarea.');
}

/** 🧸 Ce a adus copilul de la cei mici (pentru părinte, după trecere): albumul, „Gata pentru CP”, poveștile, construcțiile. */
function deLaMici(s) {
  const D = require('../public/js/mici/gata-cp-date.mjs');
  require('./mici'); // tabelele celor mici (povestea de noapte, construcțiile)
  const gc = require('./gata-cp').stare(s.id);
  const titlu = new Map(D.ACTIVITATI.map((a) => [a.id, a]));
  const album = require('./poienita').poienita(s.id).elemente.map((e) => ({ emoji: e.emoji, nume: e.nume || e.eticheta, data: e.data, cum: e.cum }));
  const povesti = all("SELECT titlu, MAX(zi) AS zi, COUNT(*) AS ori FROM mici_jurnal WHERE student_id = ? AND fel = 'poveste' AND titlu <> '' GROUP BY titlu ORDER BY MAX(zi) DESC LIMIT 60", s.id);
  return {
    trecut: rand(s.id)?.trecut_la || null,
    album,
    gata_cp: {
      pornit: gc.pornit,
      total: gc.total,
      facute: gc.facute.map((id) => ({ id, emoji: titlu.get(id)?.emoji || '✓', titlu: titlu.get(id)?.titlu || id })),
      lista: D.LISTA.filter((l) => gc.lista[l.id]).map((l) => ({ id: l.id, text: l.text, stare: D.STARI[gc.lista[l.id]] })),
    },
    povesti,
    povesti_noapte: one('SELECT COUNT(*) AS n FROM mici_noapte WHERE student_id = ?', s.id).n,
    constructii: one('SELECT COUNT(*) AS n FROM mici_constructii WHERE student_id = ?', s.id).n,
  };
}

module.exports = { stare, verifica, alege, treceLaScolari, deLaMici, anTermen, ZI_START, PRIMUL_AN, MINUTE_SCOLAR };
