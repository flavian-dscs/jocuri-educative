'use strict';
// „Din lecția de azi”: după o lecție animată, copilul se joacă cu întrebările lecției în ce joc vrea:
// întrebări rapide (singur, cu Kooli, cu familia), Mina din Lumea Cuburilor, traseul cu obstacole,
// traseele prietenilor și Magazinul meu. Lecția rămâne „aleasă” câteva ore (sau până alege alt domeniu).
//
// Comoara lecției: fiecare răspuns corect la întrebările lecției, în orice joc, aduce cuburi pentru
// insula din Lumea Cuburilor, ca punctele să nu se piardă, ci să construiască ceva. (Mina dă deja
// cuburi, așa că acolo nu se mai adaugă nimic.)
const { one, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');
const LA = require('./lectii-animate');

const ORE = 3; // cât timp rămâne aleasă lecția după ce a terminat-o
const CUBURI = 2; // cuburi pe răspuns corect
const MAX_ZI = { gratuit: 20, premium: 60 }; // răspunsuri corecte care aduc cuburi, pe zi
LA.incarca();

const randul = (s) => one('SELECT * FROM lectie_joc WHERE student_id = ?', s.id);
const maxZi = (s) => (F.premiumCopil(s.id) ? MAX_ZI.premium : MAX_ZI.gratuit);
const aziDin = (row) => (row?.zi === F.ziRo() ? row.corecte_zi : 0);

/** Lecția aleasă acum (sau null): { id, titlu, icon, materie, nivel }. nivel: 'baza' (doar întrebări simple)
 * sau 'complet' (după varianta Completă: întrebări simple și mai grele, amestecate). */
function focus(s) {
  const row = randul(s);
  if (!row?.lectie || !(row.pana > Date.now())) return null;
  const l = LA.lectie(row.lectie);
  if (!l || !LA.intrebari(l.id).length) return null;
  return { id: l.id, titlu: l.titlu, icon: l.icon || '📘', materie: l.materie, nivel: LA.nivelValid(l.id, row.nivel) };
}

function comoara(s, row = randul(s)) {
  return { azi: aziDin(row), max: maxZi(s), pe_raspuns: CUBURI, cuburi: row?.cuburi_tot || 0 };
}
function stare(s) {
  return { lectie: focus(s), comoara: comoara(s) };
}

async function alege(s, lectieId, nivel = 'baza') {
  await LA.incarca();
  const l = LA.lectie(String(lectieId || ''));
  if (!l || !LA.intrebari(l.id).length) throw new HttpError(404, 'Lecția nu există.');
  run(
    'INSERT INTO lectie_joc (student_id, lectie, pana, nivel) VALUES (?, ?, ?, ?) ON CONFLICT (student_id) DO UPDATE SET lectie = excluded.lectie, pana = excluded.pana, nivel = excluded.nivel',
    s.id, l.id, Date.now() + ORE * 3600e3, LA.nivelValid(l.id, nivel),
  );
  emise.delete(s.id);
  return stare(s);
}
function opreste(s) {
  run('UPDATE lectie_joc SET pana = 0 WHERE student_id = ?', s.id);
  emise.delete(s.id);
  return stare(s);
}

// ---------- întrebările ----------
const amesteca = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
/** O întrebare cu variantele amestecate (răspunsul corect nu stă mereu pe primul loc). */
function amestecata(q) {
  const ord = amesteca(q.choices.map((_, i) => i));
  return { ...q, choices: ord.map((i) => q.choices[i]), corect: ord.indexOf(q.corect) };
}
/** n întrebări din lecția aleasă (se repetă dacă lecția are mai puține), sau null dacă nu e aleasă nicio lecție. */
function intrebari(s, n) {
  const f = focus(s);
  if (!f) return null;
  const tot = LA.intrebari(f.id, f.nivel);
  const out = [];
  while (out.length < n) out.push(...amesteca([...tot]).slice(0, n - out.length));
  return out.map(amestecata);
}
// fiecare joc are coada lui, ca să nu primească aceeași întrebare de două ori la rând
const cozi = new Map(); // `${student}|${joc}` → { lectie, q } (lectie = `${id}|${nivel}`)
function urmatoarea(s, joc) {
  const f = focus(s);
  if (!f) return null;
  const cheie = `${s.id}|${joc}`;
  const lectie = `${f.id}|${f.nivel}`;
  let c = cozi.get(cheie);
  if (!c || c.lectie !== lectie || !c.q.length) {
    c = { lectie, q: amesteca(LA.intrebari(f.id, f.nivel).map(amestecata)) };
    cozi.set(cheie, c);
  }
  return c.q.shift() || null;
}

// jocurile verificate în telefon (întrebările rapide): ținem minte câte întrebări din lecție am dat,
// ca răsplata să nu poată fi mai mare decât atât
const emise = new Map(); // student → câte
function dateInJocAcasa(s, n) {
  emise.set(s.id, Math.min(60, (emise.get(s.id) || 0) + n));
}

/** Cuburi pentru insulă la `corecte` răspunsuri bune (cât mai e loc azi). */
function rasplata(s, corecte) {
  const row = randul(s) || (run('INSERT OR IGNORE INTO lectie_joc (student_id) VALUES (?)', s.id), randul(s));
  const azi = aziDin(row);
  const n = Math.max(0, Math.min(Number(corecte) || 0, maxZi(s) - azi));
  const primite = {};
  if (n) {
    const Lu = require('./lume');
    const lume = Lu.lumea(s);
    const inv = Lu.inventarDe(lume);
    for (let k = 0; k < n; k++) {
      const t = Lu.alegeCub(Math.random, 0);
      inv[t] = (inv[t] || 0) + CUBURI;
      primite[t] = (primite[t] || 0) + CUBURI;
    }
    run('UPDATE lumi SET inventar = ? WHERE student_id = ?', JSON.stringify(inv), s.id);
    run('UPDATE lectie_joc SET zi = ?, corecte_zi = ?, cuburi_tot = cuburi_tot + ? WHERE student_id = ?', F.ziRo(), azi + n, n * CUBURI, s.id);
  }
  const Lu = require('./lume');
  return {
    cuburi: n * CUBURI,
    primite: Object.entries(primite).map(([id, nr]) => ({ id: Number(id), nume: Lu.BLOCURI[id][1], n: nr })),
    comoara: comoara(s),
  };
}
/** Răsplata la sfârșitul unui joc de întrebări rapide (cel mult câte întrebări din lecție s-au dat). */
function rasplataJocAcasa(s, corecte) {
  const max = emise.get(s.id) || 0;
  const n = Math.max(0, Math.min(Math.floor(Number(corecte) || 0), max));
  emise.set(s.id, max - n);
  return rasplata(s, n);
}

module.exports = { ORE, CUBURI, MAX_ZI, focus, stare, alege, opreste, intrebari, urmatoarea, dateInJocAcasa, rasplata, rasplataJocAcasa };
