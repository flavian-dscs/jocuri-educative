'use strict';
// Duelul LIVE părinte–copil: fiecare pe telefonul lui, amândoi în ACELAȘI cont de familie.
//  - părintele provoacă din zona părintelui (cu PIN), sau copilul din „Cu cine joci?” → „👪 Mama / Tata…” →
//    „📱 Pe telefoane diferite (live)”; invitația o primește celălalt telefon, oriunde ar fi în aplicație;
//  - același cont pe două telefoane: serverul recunoaște telefonul părintelui după TOKENUL DUELULUI (primit doar
//    de telefonul care trimite invitația din zona părintelui sau care o acceptă pe cea a copilului; în baza de date
//    stă doar amprenta lui). Telefonul copilului joacă ca acel copil (copilul ales pe telefon, ca peste tot);
//  - același joc ca duelul live cu prietenul (duel-live.js: aceleași întrebări deodată, ceasul serverului),
//    cu întrebările de la clasa copilului;
//  - rămâne în familie: nu intră în scorurile, insignele și abțibildurile dintre prieteni (tabel separat),
//    fără chat, fără date noi despre copil. Un singur duel părinte–copil activ o dată în familie.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const DL = require('./duel-live');

const D = () => require('./duel');
const CO = () => require('./comunitate');
const F = () => require('./familie');

// cine joacă, ales de copil dintr-o listă fixă (fără nume scrise de mână); din zona părintelui: „Mama/Tata”
const CINE = { Mama: '👩', Tata: '👨', Bunica: '👵', Bunicul: '👴' };
const eticheta = (d) => (CINE[d.cine] ? d.cine : 'Mama/Tata');
const fata = (d) => CINE[d.cine] || '👪';

const amprenta = (t) => crypto.createHash('sha256').update(String(t || '')).digest('hex');
// în memorie, ca la duelul live: a = copilul, b = părintele (castigator: 'a' / 'b' / null)
const citit = (d) => ({ ...d, a: 'a', b: 'b', intrebari: JSON.parse(d.intrebari), rasp_a: JSON.parse(d.rasp_a || '[]'), rasp_b: JSON.parse(d.rasp_b || '[]') });
const ms = (sqlTime) => Date.parse(`${String(sqlTime).replace(' ', 'T')}Z`);
const { scor, timp } = DL;

function salveaza(d) {
  run(
    'UPDATE dueluri_parinte SET stare = ?, i = ?, deschis_la = ?, rasp_a = ?, rasp_b = ?, scor_a = ?, scor_b = ?, timp_a = ?, timp_b = ?, castigator = ?, terminat_la = ? WHERE id = ?',
    d.stare, d.i, d.deschis_la, JSON.stringify(d.rasp_a), JSON.stringify(d.rasp_b), scor(d.rasp_a), scor(d.rasp_b), timp(d.rasp_a), timp(d.rasp_b), d.castigator ?? null, d.terminat_la ?? null, d.id,
  );
}
const avanseaza = (d, acum = Date.now()) => DL.avanseaza(d, acum, salveaza);

function expira() {
  run(`UPDATE dueluri_parinte SET stare = 'expirat' WHERE stare = 'invitat' AND created_at < datetime('now', ?)`, `-${DL.INVITATIE_SEC} seconds`);
}
/** Duelurile în joc ale familiei înaintează (și se termină, dacă nu mai întreabă nimeni de ele). */
function avanseazaFamilia(parentId) {
  for (const x of all("SELECT * FROM dueluri_parinte WHERE parent_id = ? AND stare = 'joc'", parentId)) avanseaza(citit(x));
}
/** Copilul e încă al acestei familii? */
const alFamiliei = (parentId, studentId) =>
  one('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND f.student_id = ? AND s.active = 1', parentId, studentId);

/** Duelul, văzut de copilul s (al familiei p). */
function alCopilului(p, s, id) {
  const d = one('SELECT * FROM dueluri_parinte WHERE id = ? AND parent_id = ? AND student_id = ?', id, p.id, s.id);
  if (!d || !alFamiliei(p.id, s.id)) throw new HttpError(404, 'Nu am găsit duelul.');
  return citit(d);
}
/** Duelul, văzut de telefonul părintelui: același cont de familie ȘI tokenul duelului. */
function alParintelui(p, id, t) {
  const d = one('SELECT * FROM dueluri_parinte WHERE id = ? AND parent_id = ?', id, p.id);
  if (!d || !alFamiliei(p.id, d.student_id)) throw new HttpError(404, 'Nu am găsit duelul.');
  if (!d.token || !t || !crypto.timingSafeEqual(Buffer.from(d.token), Buffer.from(amprenta(t)))) throw new HttpError(403, 'Duelul se joacă de pe alt telefon.');
  return citit(d);
}

/** Câte dueluri a câștigat fiecare, între copil și părinte (doar în familie). */
function scorTotal(parentId, studentId) {
  const r = one("SELECT SUM(castigator = 'a') AS a, SUM(castigator = 'b') AS b, COUNT(*) AS n FROM dueluri_parinte WHERE parent_id = ? AND student_id = ? AND stare = 'gata'", parentId, studentId);
  return { copil: r.a || 0, parinte: r.b || 0, jucate: r.n || 0 };
}

/** Ce trebuie ca să alegi domeniul: clasa copilului și domeniile ei. */
function info(p, s) {
  const clasa = F().gradeOf(s);
  return { clasa, domenii: D().domenii(clasa), n: DL.N, sec: DL.SEC, scor: scorTotal(p.id, s.id), cine: Object.keys(CINE) };
}

/** Invitația nouă. deLa: 'parinte' (din zona părintelui) sau 'copil'. Întoarce rândul nou. */
function creeaza(p, s, deLa, materie, cine) {
  if (!alFamiliei(p.id, s.id)) throw new HttpError(404, 'Nu am găsit copilul.');
  expira();
  avanseazaFamilia(p.id);
  if (one("SELECT 1 AS x FROM dueluri_parinte WHERE parent_id = ? AND stare IN ('invitat','joc')", p.id))
    throw new HttpError(409, 'E deja un duel cu părintele început în familie. Terminați-l întâi!');
  if (one("SELECT COUNT(*) AS n FROM dueluri_parinte WHERE parent_id = ? AND created_at >= datetime('now', '-1 day')", p.id).n >= DL.PE_ZI)
    throw new HttpError(429, 'Ajunge pentru azi! Mâine vă puteți provoca din nou.');
  const clasa = F().gradeOf(s);
  if (!D().domenii(clasa).some((x) => x.id === materie)) throw new HttpError(400, 'Alege un domeniu din listă.');
  const q = D().intrebari(clasa, materie, crypto.randomInt(1, 2 ** 31));
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit destule întrebări la domeniul ăsta. Alege altul!');
  const { lastInsertRowid } = run(
    "INSERT INTO dueluri_parinte (parent_id, student_id, de_la, cine, clasa, materie, intrebari, stare) VALUES (?, ?, ?, ?, ?, ?, ?, 'invitat')",
    p.id, s.id, deLa, CINE[cine] ? cine : null, clasa, materie, JSON.stringify(q),
  );
  return Number(lastInsertRowid);
}
const tokenNou = () => crypto.randomBytes(24).toString('hex');

/** Părintele (din zona părintelui) îl provoacă pe copil: telefonul lui primește tokenul duelului. */
function parinteInvita(p, studentId, materie) {
  const s = alFamiliei(p.id, studentId);
  if (!s) throw new HttpError(404, 'Nu am găsit copilul.');
  const id = creeaza(p, s, 'parinte', materie, null);
  const t = tokenNou();
  run('UPDATE dueluri_parinte SET token = ? WHERE id = ?', amprenta(t), id);
  return { ...stareParinte(p, id, t), token: t };
}
/** Copilul îl provoacă pe părinte („Mama”, „Tata”, „Bunica”, „Bunicul”). */
function copilInvita(p, s, materie, cine) {
  return stareCopil(p, s, creeaza(p, s, 'copil', materie, cine));
}

const porneste = (id) => run("UPDATE dueluri_parinte SET stare = 'joc', i = 0, deschis_la = ? WHERE id = ? AND stare = 'invitat'", Date.now() + DL.START_MS, id);

/** Copilul acceptă invitația părintelui. */
function copilAccepta(p, s, id) {
  expira();
  const d = alCopilului(p, s, id);
  if (d.de_la !== 'parinte') throw new HttpError(403, 'Doar cel invitat poate accepta.');
  if (d.stare !== 'invitat') throw new HttpError(409, d.stare === 'expirat' ? 'Invitația a expirat.' : 'Invitația nu mai e valabilă.');
  porneste(d.id);
  return stareCopil(p, s, id);
}
/** Telefonul părintelui acceptă invitația copilului (fără PIN: doar ca să joace) și primește tokenul duelului. */
function parinteAccepta(p, id) {
  expira();
  const d = one('SELECT * FROM dueluri_parinte WHERE id = ? AND parent_id = ?', id, p.id);
  if (!d || !alFamiliei(p.id, d.student_id)) throw new HttpError(404, 'Nu am găsit duelul.');
  if (d.de_la !== 'copil') throw new HttpError(403, 'Doar cel invitat poate accepta.');
  if (d.stare !== 'invitat') throw new HttpError(409, d.stare === 'expirat' ? 'Invitația a expirat.' : 'Invitația nu mai e valabilă.');
  const t = tokenNou();
  // primul telefon care acceptă devine „părintele”
  const r = run("UPDATE dueluri_parinte SET token = ?, stare = 'joc', i = 0, deschis_la = ? WHERE id = ? AND stare = 'invitat' AND token IS NULL", amprenta(t), Date.now() + DL.START_MS, id);
  if (!r.changes) throw new HttpError(409, 'Invitația a fost acceptată de pe alt telefon.');
  return { ...stareParinte(p, id, t), token: t };
}

/** „Nu acum” (cel invitat) sau „Renunț” (cel care a provocat). */
function copilRefuza(p, s, id) {
  const d = alCopilului(p, s, id);
  if (d.stare !== 'invitat') throw new HttpError(409, 'Invitația nu mai e valabilă.');
  run('UPDATE dueluri_parinte SET stare = ? WHERE id = ?', d.de_la === 'parinte' ? 'refuzat' : 'anulat', d.id);
  return { ok: true };
}
function parinteRefuza(p, id, t) {
  const d = one('SELECT * FROM dueluri_parinte WHERE id = ? AND parent_id = ?', id, p.id);
  if (!d || !alFamiliei(p.id, d.student_id)) throw new HttpError(404, 'Nu am găsit duelul.');
  if (d.stare !== 'invitat') throw new HttpError(409, 'Invitația nu mai e valabilă.');
  if (d.de_la === 'parinte') alParintelui(p, id, t); // doar telefonul care a trimis invitația o poate retrage
  run('UPDATE dueluri_parinte SET stare = ? WHERE id = ?', d.de_la === 'copil' ? 'refuzat' : 'anulat', d.id);
  return { ok: true };
}

function raspunde(d, latura, i, ales) {
  avanseaza(d);
  if (d.stare !== 'joc') throw new HttpError(409, 'Duelul s-a terminat.');
  const acum = Date.now();
  const r = latura === 'a' ? d.rasp_a : d.rasp_b;
  if (i !== d.i || acum < d.deschis_la || r[i]) throw new HttpError(409, 'Întrebarea asta a trecut.');
  const q = d.intrebari[i];
  r[i] = { ales, corect: ales === q.corect, ms: Math.min(acum - d.deschis_la, DL.SEC * 1000), la: acum };
  salveaza(d);
  avanseaza(d, acum);
}
const copilRaspunde = (p, s, id, i, ales) => (raspunde(alCopilului(p, s, id), 'a', i, ales), stareCopil(p, s, id));
const parinteRaspunde = (p, id, t, i, ales) => (raspunde(alParintelui(p, id, t), 'b', i, ales), stareParinte(p, id, t));

/** Aceeași formă ca starea duelului live cu prietenul (ca telefonul să-l joace la fel), din partea `latura`. */
function vedere(p, d, latura) {
  const euA = latura === 'a';
  const copil = one('SELECT * FROM students WHERE id = ?', d.student_id);
  const parinte = { first_name: eticheta(d), ic: fata(d), parinte: true };
  const eu = euA ? d.rasp_a : d.rasp_b;
  const el = euA ? d.rasp_b : d.rasp_a;
  const acum = Date.now();
  const inchise = d.stare === 'gata' ? d.intrebari.length : d.stare === 'joc' ? d.i : 0;
  const q = d.stare === 'joc' && acum >= d.deschis_la ? d.intrebari[d.i] : null;
  const nm = D().numeLa(d.materie, d.clasa);
  const st = scorTotal(p.id, d.student_id);
  return {
    id: d.id,
    parinte: true,
    stare: d.stare,
    eu_am_provocat: d.de_la === (euA ? 'copil' : 'parinte'),
    eu: euA ? null : parinte,
    cu: euA ? parinte : CO().public_(copil),
    domeniu: { id: d.materie, icon: nm[0], nume: nm[1] },
    clasa: d.clasa,
    n: d.intrebari.length,
    sec: DL.SEC,
    acum,
    expira_la: d.stare === 'invitat' ? ms(d.created_at) + DL.INVITATIE_SEC * 1000 : null,
    i: d.i,
    deschis_la: d.deschis_la,
    intrebare: q ? { prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie } : null,
    ales: q ? eu[d.i]?.ales ?? null : null,
    el_a_raspuns: q ? !!el[d.i] : false,
    istoric: d.intrebari.slice(0, inchise).map((x, k) => ({ prompt: x.prompt, choices: x.choices, corect: x.corect, eu: eu[k]?.ales ?? -1, el: el[k]?.ales ?? -1, eu_ms: eu[k]?.ms ?? null, el_ms: el[k]?.ms ?? null })),
    scor: { eu: scor(eu.slice(0, inchise)), el: scor(el.slice(0, inchise)) },
    rezultat: d.stare === 'gata'
      ? { castigat: d.castigator == null ? 'egal' : d.castigator === latura, timp: { eu: timp(eu), el: timp(el) }, scor_total: euA ? { eu: st.copil, el: st.parinte, jucate: st.jucate } : { eu: st.parinte, el: st.copil, jucate: st.jucate } }
      : null,
  };
}
function stareCopil(p, s, id) {
  expira();
  return vedere(p, avanseaza(alCopilului(p, s, id)), 'a');
}
function stareParinte(p, id, t) {
  expira();
  return vedere(p, avanseaza(alParintelui(p, id, t)), 'b');
}

/**
 * Pentru orice ecran al aplicației familiei (întrebat cam la 4 secunde): invitațiile copiilor către părinte
 * (fără cele ale copilului ales pe telefonul ăsta, care le-a trimis), invitația părintelui către copilul ales aici
 * și duelurile în joc (telefonul care are tokenul își poate relua duelul).
 */
function pentruFamilie(p, copilAici) {
  expira();
  avanseazaFamilia(p.id);
  const aici = copilAici ? alFamiliei(p.id, copilAici) : null;
  const dom = (d) => {
    const nm = D().numeLa(d.materie, d.clasa);
    return { id: d.materie, icon: nm[0], nume: nm[1] };
  };
  const randuri = all("SELECT * FROM dueluri_parinte WHERE parent_id = ? AND stare IN ('invitat','joc') ORDER BY id DESC LIMIT 5", p.id).filter((d) => alFamiliei(p.id, d.student_id));
  const pentru_parinte = randuri
    .filter((d) => d.stare === 'invitat' && d.de_la === 'copil' && !d.token && d.student_id !== aici?.id)
    .map((d) => ({ id: d.id, copil: d.student_id, cu: CO().public_(one('SELECT * FROM students WHERE id = ?', d.student_id)), pentru: eticheta(d), ic: fata(d), domeniu: dom(d), expira_la: ms(d.created_at) + DL.INVITATIE_SEC * 1000 }));
  const pentru_copil = aici
    ? randuri.filter((d) => d.stare === 'invitat' && d.de_la === 'parinte' && d.student_id === aici.id)
      .map((d) => ({ id: d.id, cu: { first_name: eticheta(d), ic: fata(d), parinte: true }, domeniu: dom(d), expira_la: ms(d.created_at) + DL.INVITATIE_SEC * 1000 }))
    : [];
  const copil_in_joc = aici ? randuri.find((d) => d.stare === 'joc' && d.student_id === aici.id)?.id ?? null : null;
  const in_joc = randuri.filter((d) => d.stare === 'joc').map((d) => ({ id: d.id, copil: d.student_id }));
  return { pentru_parinte, pentru_copil, copil_in_joc, in_joc, acum: Date.now() };
}

module.exports = { CINE, info, parinteInvita, copilInvita, copilAccepta, parinteAccepta, copilRefuza, parinteRefuza, copilRaspunde, parinteRaspunde, stareCopil, stareParinte, pentruFamilie, scorTotal, alFamiliei };
