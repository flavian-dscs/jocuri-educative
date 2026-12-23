'use strict';
// Duelul LIVE cu prietenul: amândoi joacă în același timp, fiecare pe telefonul / calculatorul lui.
//  - cel care provoacă alege domeniul și îi trimite invitația; prietenul o vede oriunde ar fi în aplicație;
//  - duelul începe DOAR după ce prietenul acceptă (invitația expiră după INVITATIE_SEC secunde);
//  - aceleași N întrebări, în același timp: fiecare întrebare are SEC secunde și se închide când au răspuns
//    amândoi; apoi amândoi văd cine a răspuns corect (REZ_MS), și urmează întrebarea următoare;
//  - câștigă cine are mai multe corecte; la egalitate, cine a fost mai rapid (timpul îl măsoară serverul);
//  - întrebările sunt de la clasa celui mai mic dintre ei (ca la duelul pe rând).
// Fără WebSocket: telefoanele întreabă serverul des (o dată pe secundă), iar duelul înaintează la fiecare
// întrebare a lor („leneș”), după ceasul serverului. Răspunsurile corecte rămân pe server până se închide întrebarea.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

const N = 5;
const SEC = 20; // secunde pe întrebare
const START_MS = 4000; // numărătoarea inversă de la început (3, 2, 1)
const REZ_MS = 3500; // cât timp se vede rezultatul unei întrebări
const INVITATIE_SEC = 90; // cât așteaptă invitația să fie acceptată
const PE_ZI = 30;

const D = () => require('./duel');
const CO = () => require('./comunitate');
const F = () => require('./familie');
const SC = () => require('./setari-copil');

const citit = (d) => ({ ...d, intrebari: JSON.parse(d.intrebari), rasp_a: JSON.parse(d.rasp_a || '[]'), rasp_b: JSON.parse(d.rasp_b || '[]') });
const ms = (sqlTime) => Date.parse(`${String(sqlTime).replace(' ', 'T')}Z`);

function alMeu(s, id) {
  const d = one('SELECT * FROM dueluri_live WHERE id = ? AND (a = ? OR b = ?)', id, s.id, s.id);
  if (!d) throw new HttpError(404, 'Nu am găsit duelul.');
  return citit(d);
}

/** Invitațiile neacceptate la timp expiră. */
function expira() {
  run(`UPDATE dueluri_live SET stare = 'expirat' WHERE stare = 'invitat' AND created_at < datetime('now', ?)`, `-${INVITATIE_SEC} seconds`);
}

/** Duelul înaintează după ceasul serverului: închide întrebările la care au răspuns amândoi sau la care a trecut timpul.
 * `salv` scrie duelul înapoi (duelul cu părintele, din duel-parinte.js, are tabelul lui). */
function avanseaza(d, acum = Date.now(), salv = salveaza) {
  if (d.stare !== 'joc') return d;
  let schimbat = false;
  while (d.stare === 'joc' && acum >= d.deschis_la) {
    const i = d.i;
    const ra = d.rasp_a[i];
    const rb = d.rasp_b[i];
    const sfarsit = d.deschis_la + SEC * 1000;
    if (!(ra && rb) && acum < sfarsit) break;
    // nu a răspuns la timp: „fără răspuns”
    if (!ra) d.rasp_a[i] = { ales: -1, corect: false, ms: SEC * 1000, la: sfarsit };
    if (!rb) d.rasp_b[i] = { ales: -1, corect: false, ms: SEC * 1000, la: sfarsit };
    const inchis = ra && rb ? Math.max(ra.la, rb.la) : sfarsit;
    schimbat = true;
    if (i + 1 >= d.intrebari.length) {
      termina(d, inchis);
      break;
    }
    d.i = i + 1;
    d.deschis_la = inchis + REZ_MS;
  }
  if (schimbat) salv(d);
  return d;
}

const scor = (r) => r.filter((x) => x?.corect).length;
const timp = (r) => r.reduce((t, x) => t + (x?.ms || 0), 0);

function termina(d, la) {
  d.stare = 'gata';
  d.terminat_la = la;
  const [sa, sb, ta, tb] = [scor(d.rasp_a), scor(d.rasp_b), timp(d.rasp_a), timp(d.rasp_b)];
  d.castigator = sa !== sb ? (sa > sb ? d.a : d.b) : ta !== tb ? (ta < tb ? d.a : d.b) : null;
}

function salveaza(d) {
  run(
    'UPDATE dueluri_live SET stare = ?, i = ?, deschis_la = ?, rasp_a = ?, rasp_b = ?, scor_a = ?, scor_b = ?, timp_a = ?, timp_b = ?, castigator = ?, terminat_la = ? WHERE id = ?',
    d.stare, d.i, d.deschis_la, JSON.stringify(d.rasp_a), JSON.stringify(d.rasp_b), scor(d.rasp_a), scor(d.rasp_b), timp(d.rasp_a), timp(d.rasp_b), d.castigator ?? null, d.terminat_la ?? null, d.id,
  );
  if (d.stare === 'gata' && d.castigator) insigna(d.castigator);
}

function insigna(cine) {
  const n = D().castigate(cine);
  if ([1, 5, 10, 25, 50].includes(n) && !one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', cine, `duel-${n}`))
    run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', cine, `duel-${n}`, n === 1 ? '⚔️ Primul duel câștigat' : `⚔️ ${n} dueluri câștigate`);
}

/** Duelul în desfășurare (invitat sau în joc) al copilului, dacă are unul. */
const activ = (id) => one("SELECT * FROM dueluri_live WHERE (a = ? OR b = ?) AND stare IN ('invitat','joc') ORDER BY id DESC LIMIT 1", id, id);

/** Invitația: s îl provoacă pe spreId, în domeniul ales. */
function invita(s, spreId, materie) {
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', spreId);
  if (!alt || !CO().suntPrieteni(s.id, spreId)) throw new HttpError(400, 'Poți provoca la duel doar prietenii.');
  if (!SC().poateOnline(s.id)) throw new HttpError(403, 'Părinții tăi au oprit jocul în direct cu prietenii. Poți juca pe rând sau cu familia.');
  if (!SC().poateOnline(spreId)) throw new HttpError(409, `${alt.first_name} nu poate juca acum în direct. Provoacă-l la un duel pe rând!`);
  expira();
  for (const x of all("SELECT * FROM dueluri_live WHERE stare = 'joc' AND (a IN (?, ?) OR b IN (?, ?))", s.id, spreId, s.id, spreId)) avanseaza(citit(x));
  if (activ(s.id)) throw new HttpError(409, 'Ai deja un duel live început. Termină-l întâi!');
  if (activ(spreId)) throw new HttpError(409, `${alt.first_name} joacă acum alt duel. Încearcă puțin mai târziu!`);
  if (one("SELECT COUNT(*) AS n FROM dueluri_live WHERE a = ? AND created_at >= datetime('now', '-1 day')", s.id).n >= PE_ZI)
    throw new HttpError(429, 'Ajunge pentru azi! Mâine poți provoca din nou.');
  const clasa = Math.min(F().gradeOf(s), F().gradeOf(alt));
  if (!D().domenii(clasa).some((x) => x.id === materie)) throw new HttpError(400, 'Alege un domeniu din listă.');
  const q = D().intrebari(clasa, materie, crypto.randomInt(1, 2 ** 31));
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit destule întrebări la domeniul ăsta. Alege altul!');
  const { lastInsertRowid } = run("INSERT INTO dueluri_live (a, b, clasa, materie, intrebari, stare) VALUES (?, ?, ?, ?, ?, 'invitat')", s.id, spreId, clasa, materie, JSON.stringify(q));
  return stare(s, Number(lastInsertRowid));
}

/** Prietenul acceptă: duelul începe pentru amândoi, după numărătoarea inversă. */
function accepta(s, id) {
  expira();
  const d = alMeu(s, id);
  if (d.b !== s.id) throw new HttpError(403, 'Doar prietenul invitat poate accepta.');
  if (!SC().poateOnline(s.id)) throw new HttpError(403, 'Părinții tăi au oprit jocul în direct cu prietenii. Poți juca pe rând sau cu familia.');
  if (d.stare !== 'invitat') throw new HttpError(409, d.stare === 'expirat' ? 'Invitația a expirat.' : 'Invitația nu mai e valabilă.');
  const alt = one("SELECT 1 AS x FROM dueluri_live WHERE id != ? AND (a = ? OR b = ?) AND stare = 'joc'", d.id, s.id, s.id);
  if (alt) throw new HttpError(409, 'Termină întâi celălalt duel live.');
  run("UPDATE dueluri_live SET stare = 'joc', i = 0, deschis_la = ? WHERE id = ? AND stare = 'invitat'", Date.now() + START_MS, d.id);
  return stare(s, id);
}

function refuza(s, id) {
  const d = alMeu(s, id);
  if (d.stare !== 'invitat') throw new HttpError(409, 'Invitația nu mai e valabilă.');
  // prietenul: „Nu acum”; cel care a provocat: renunță la invitație
  run('UPDATE dueluri_live SET stare = ? WHERE id = ?', d.b === s.id ? 'refuzat' : 'anulat', d.id);
  return { ok: true };
}

/** Un răspuns la întrebarea i (cea deschisă acum). Timpul îl măsoară serverul. */
function raspunde(s, id, i, ales) {
  const d = avanseaza(alMeu(s, id));
  if (d.stare !== 'joc') throw new HttpError(409, 'Duelul s-a terminat.');
  const acum = Date.now();
  const r = d.a === s.id ? d.rasp_a : d.rasp_b;
  if (i !== d.i || acum < d.deschis_la || r[i]) throw new HttpError(409, 'Întrebarea asta a trecut.');
  const q = d.intrebari[i];
  r[i] = { ales, corect: ales === q.corect, ms: Math.min(acum - d.deschis_la, SEC * 1000), la: acum };
  salveaza(d);
  avanseaza(d, acum);
  return stare(s, id);
}

/** Ce vede telefonul copilului s acum (întrebat cam o dată pe secundă). */
function stare(s, id) {
  expira();
  const d = avanseaza(alMeu(s, id));
  const euA = d.a === s.id;
  const alt = one('SELECT * FROM students WHERE id = ?', euA ? d.b : d.a);
  const eu = euA ? d.rasp_a : d.rasp_b;
  const el = euA ? d.rasp_b : d.rasp_a;
  const acum = Date.now();
  const inchise = d.stare === 'gata' ? d.intrebari.length : d.stare === 'joc' ? d.i : 0;
  const q = d.stare === 'joc' && acum >= d.deschis_la ? d.intrebari[d.i] : null;
  const nm = D().numeLa(d.materie, d.clasa);
  return {
    id: d.id,
    stare: d.stare,
    eu_am_provocat: euA,
    cu: CO().public_(alt),
    domeniu: { id: d.materie, icon: nm[0], nume: nm[1] },
    clasa: d.clasa,
    n: d.intrebari.length,
    sec: SEC,
    acum,
    expira_la: d.stare === 'invitat' ? ms(d.created_at) + INVITATIE_SEC * 1000 : null,
    i: d.i,
    deschis_la: d.deschis_la,
    // întrebarea deschisă (fără răspunsul corect)
    intrebare: q ? { prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie } : null,
    ales: q ? eu[d.i]?.ales ?? null : null,
    el_a_raspuns: q ? !!el[d.i] : false,
    // întrebările închise: ce era corect și ce a ales fiecare
    istoric: d.intrebari.slice(0, inchise).map((x, k) => ({ prompt: x.prompt, choices: x.choices, corect: x.corect, eu: eu[k]?.ales ?? -1, el: el[k]?.ales ?? -1, eu_ms: eu[k]?.ms ?? null, el_ms: el[k]?.ms ?? null })),
    scor: { eu: scor(eu.slice(0, inchise)), el: scor(el.slice(0, inchise)) },
    rezultat: d.stare === 'gata'
      ? { castigat: d.castigator == null ? 'egal' : d.castigator === s.id, timp: { eu: timp(eu), el: timp(el) }, scor_total: D().scorTotal(s.id, alt.id) }
      : null,
  };
}

/** Pentru orice ecran al copilului: invitațiile primite și duelul live început (ca să-l poată relua). */
function pentruCopil(s) {
  expira();
  for (const x of all("SELECT * FROM dueluri_live WHERE stare = 'joc' AND (a = ? OR b = ?)", s.id, s.id)) avanseaza(citit(x));
  const invitatii = (SC().poateOnline(s.id) ? all("SELECT * FROM dueluri_live WHERE b = ? AND stare = 'invitat' ORDER BY id DESC LIMIT 3", s.id) : []).map((d) => {
    const alt = one('SELECT * FROM students WHERE id = ?', d.a);
    const nm = D().numeLa(d.materie, d.clasa);
    return alt && { id: d.id, cu: CO().public_(alt), domeniu: { id: d.materie, icon: nm[0], nume: nm[1] }, clasa: d.clasa, expira_la: ms(d.created_at) + INVITATIE_SEC * 1000 };
  }).filter(Boolean);
  const j = one("SELECT id FROM dueluri_live WHERE (a = ? OR b = ?) AND stare = 'joc' ORDER BY id DESC LIMIT 1", s.id, s.id);
  return { invitatii, in_joc: j?.id ?? null, acum: Date.now() };
}

module.exports = { N, SEC, START_MS, REZ_MS, INVITATIE_SEC, PE_ZI, scor, timp, invita, accepta, refuza, raspunde, stare, pentruCopil, avanseaza, activ };
