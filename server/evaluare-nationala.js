'use strict';
// 🎯 Pregătirea pentru Evaluarea Națională de la finalul claselor a II-a și a IV-a.
// Structura probelor urmează metodologia EN II-IV-VI (OME 6.405/2025): la clasa a II-a trei teste de câte 45 de minute
// (scris, citit, matematică și explorarea mediului), la clasa a IV-a două teste de câte 60 de minute (limba română,
// matematică și științe ale naturii). Testele de antrenament sunt scrise de noi, nu sunt testele oficiale.
// Învățătorul tipărește testul (broșura) și baremul, trece punctajul fiecărui elev pe fiecare item, iar aplicația face
// raportul pe itemi, pe arii și pe elevi, cu lecțiile de reluat. Rezultatele nu sunt note și nu intră în catalog.
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, tx, db } = require('./db');
const { HttpError } = require('./auth');

const DIR = path.join(__dirname, '../curriculum/evaluare-nationala');
const PROGRAME = path.join(__dirname, '../curriculum/programe');

/** Probele: cheie, clasa, numele oficial, durata (minute), materiile din care vin lecțiile, ariile raportului. */
const PROBE = {
  'en2-scris': {
    clasa: 2, proba: 'scris', nume: 'Limbă și comunicare: scris', durata: 45, materii: ['romana'],
    arii: { ortografie: 'Scrierea corectă a cuvintelor', punctuatie: 'Semnele de punctuație', propozitie: 'Cuvântul și propoziția', vocabular: 'Sensul cuvintelor', redactare: 'Redactarea unui mesaj' },
  },
  'en2-citit': {
    clasa: 2, proba: 'citit', nume: 'Limbă și comunicare: citit', durata: 45, materii: ['romana'],
    arii: { informatii: 'Găsirea informațiilor din text', intelegere: 'Înțelegerea textului', vocabular: 'Sensul cuvintelor în text', interpretare: 'Păreri și legături cu viața', functional: 'Texte din viața de zi cu zi' },
  },
  'en2-matematica': {
    clasa: 2, proba: 'matematica', nume: 'Matematică și explorarea mediului', durata: 45, materii: ['matematica'],
    arii: { numere: 'Numere', calcul: 'Calcul', probleme: 'Probleme', geometrie: 'Figuri și corpuri geometrice', masurari: 'Măsurări', date: 'Date (tabele)', mediu: 'Explorarea mediului' },
  },
  'en4-romana': {
    clasa: 4, proba: 'romana', nume: 'Limbă și comunicare: limba română', durata: 60, materii: ['romana'],
    arii: { informatii: 'Găsirea informațiilor din text', intelegere: 'Înțelegerea textului', vocabular: 'Vocabular și limbă', interpretare: 'Interpretare și păreri', functional: 'Texte din viața de zi cu zi', redactare: 'Răspunsuri scrise' },
  },
  'en4-matematica': {
    clasa: 4, proba: 'matematica', nume: 'Matematică și științe ale naturii', durata: 60, materii: ['matematica', 'stiinte'],
    arii: { numere: 'Numere', calcul: 'Calcul', fractii: 'Fracții', probleme: 'Probleme', geometrie: 'Geometrie', masurari: 'Măsurări', date: 'Date (tabele, grafice)', stiinte: 'Științe ale naturii' },
  },
};
const TIPURI = ['alegere', 'adevarat-fals', 'potrivire', 'completare', 'raspuns-scurt', 'raspuns-deschis', 'redactare'];
const CLASE = { 2: 'clasa a II-a', 4: 'clasa a IV-a' };

// ---------- lecțiile programei (pentru legătura item → lecții de reluat) ----------
let LECTII = null;
function lectii() {
  if (LECTII) return LECTII;
  LECTII = new Map();
  for (const g of [2, 4])
    for (const m of ['romana', 'matematica', 'stiinte']) {
      let p;
      try {
        p = JSON.parse(fs.readFileSync(path.join(PROGRAME, `${g}-${m}.json`), 'utf8'));
      } catch {
        continue;
      }
      for (const u of p.unitati || []) for (const l of u.lectii || []) LECTII.set(l.id, { id: l.id, titlu: l.titlu, grade: g, materie: m, competente: l.competente || [] });
    }
  return LECTII;
}

// ---------- verificarea unui test ----------
const text = (v) => typeof v === 'string' && v.trim().length > 0;
/** Lista problemelor unui test (goală = testul e bun). */
function probleme(t, fisier = '') {
  const e = [];
  const P = PROBE[`en${t?.clasa}-${t?.proba}`];
  const loc = (s) => e.push(`${fisier || t?.id}: ${s}`);
  if (!P) return [`${fisier}: clasa/proba necunoscută (${t?.clasa}/${t?.proba})`];
  if (!/^en[24]-[a-z]+-\d+$/.test(t.id || '') || t.id !== `en${t.clasa}-${t.proba}-${t.nr}`) loc(`id greșit (${t.id}); trebuie en${t.clasa}-${t.proba}-${t.nr}`);
  if (fisier && path.basename(fisier, '.json') !== t.id) loc('numele fișierului diferă de id');
  if (!text(t.titlu) || t.titlu.length > 60) loc('titlu lipsă sau mai lung de 60 de caractere');
  if (t.durata !== P.durata) loc(`durata trebuie să fie ${P.durata}`);
  const texte = new Map();
  for (const x of t.texte || []) {
    if (!text(x.id) || !text(x.titlu) || !Array.isArray(x.paragrafe) || !x.paragrafe.length || !x.paragrafe.every(text)) loc(`textul ${x.id || '?'} e incomplet`);
    if (texte.has(x.id)) loc(`text dublu ${x.id}`);
    texte.set(x.id, x);
    if (x.tabel) verificaTabel(x.tabel, `textul ${x.id}`, loc);
  }
  if (!Array.isArray(t.itemi) || t.itemi.length < 8 || t.itemi.length > 20) loc('testul trebuie să aibă între 8 și 20 de itemi');
  const arii = new Set();
  const L = lectii();
  (t.itemi || []).forEach((it, i) => {
    const c = `itemul ${i + 1}`;
    if (it.nr !== i + 1) loc(`${c}: nr trebuie să fie ${i + 1}`);
    if (!P.arii[it.arie]) loc(`${c}: aria „${it.arie}” nu există la ${P.nume} (${Object.keys(P.arii).join(', ')})`);
    else arii.add(it.arie);
    if (!TIPURI.includes(it.tip)) loc(`${c}: tip necunoscut ${it.tip}`);
    if (!text(it.cerinta)) loc(`${c}: lipsește cerința`);
    if (it.text && !texte.has(it.text)) loc(`${c}: textul ${it.text} nu există`);
    if (!Number.isInteger(it.max) || it.max < 1 || it.max > 6) loc(`${c}: max trebuie să fie între 1 și 6`);
    if (!Array.isArray(it.competente) || !it.competente.length || !it.competente.every((x) => /^\d\.\d$/.test(x))) loc(`${c}: competențele lipsesc sau nu arată ca „3.1”`);
    if (!Array.isArray(it.lectii) || !it.lectii.length) loc(`${c}: lipsesc lecțiile`);
    for (const id of it.lectii || []) {
      const l = L.get(id);
      if (!l) loc(`${c}: lecția ${id} nu există în programă`);
      else if (l.grade !== t.clasa || !P.materii.includes(l.materie)) loc(`${c}: lecția ${id} nu e la ${P.nume}, ${CLASE[t.clasa]}`);
    }
    if (it.tip === 'alegere') {
      if (!Array.isArray(it.variante) || it.variante.length < 3 || it.variante.length > 4 || !it.variante.every(text)) loc(`${c}: alegerea are nevoie de 3–4 variante`);
      if (!Number.isInteger(it.corect) || it.corect < 0 || it.corect >= (it.variante || []).length) loc(`${c}: „corect” trebuie să fie indicele variantei bune`);
      if (it.max !== 1) loc(`${c}: un item cu alegere valorează 1 punct`);
    }
    if (it.tip === 'adevarat-fals') {
      if (!Array.isArray(it.afirmatii) || it.afirmatii.length < 2 || !it.afirmatii.every((a) => text(a.text) && typeof a.corect === 'boolean')) loc(`${c}: afirmațiile lipsesc (text + corect: true/false)`);
      else if (it.max !== it.afirmatii.length) loc(`${c}: max = numărul afirmațiilor (câte un punct)`);
    }
    if (it.tip === 'potrivire') {
      if (!Array.isArray(it.perechi) || it.perechi.length < 2 || !it.perechi.every((p) => Array.isArray(p) && p.length === 2 && p.every(text))) loc(`${c}: perechile lipsesc ([stânga, dreapta])`);
      else if (it.max !== it.perechi.length) loc(`${c}: max = numărul perechilor (câte un punct)`);
    }
    if (['completare', 'raspuns-scurt', 'raspuns-deschis', 'redactare'].includes(it.tip) && (!Number.isInteger(it.spatiu) || it.spatiu < 1 || it.spatiu > 12)) loc(`${c}: „spatiu” (rânduri pentru răspuns) între 1 și 12`);
    if (it.tabel) verificaTabel(it.tabel, c, loc);
    // baremul: câte un rând pentru fiecare punctaj, de la max la 0
    const b = it.barem;
    if (!Array.isArray(b) || !b.every((r) => Number.isInteger(r.puncte) && text(r.descriere))) loc(`${c}: baremul lipsește sau e incomplet`);
    else {
      const pct = b.map((r) => r.puncte);
      const asteptat = Array.from({ length: it.max + 1 }, (_, k) => it.max - k);
      if (pct.join() !== asteptat.join()) loc(`${c}: baremul trebuie să aibă punctajele ${asteptat.join(', ')} (are ${pct.join(', ')})`);
      // răspunsul scris în barem trebuie să fie chiar răspunsul corect al itemului
      if (it.tip === 'adevarat-fals' && Array.isArray(it.afirmatii)) {
        const scris = /^((?:[AF], )*[AF])(?=[:\s(]|$)/.exec(b[0].descriere)?.[1];
        const corect = it.afirmatii.map((x) => (x.corect ? 'A' : 'F')).join(', ');
        if (scris && scris !== corect) loc(`${c}: baremul scrie „${scris}”, dar răspunsurile corecte sunt ${corect}`);
      }
      if (it.tip === 'alegere' && Array.isArray(it.variante)) {
        const citate = [...b[0].descriere.matchAll(/„([^”]+)”/g)].map((m) => m[1]);
        const gresit = citate.find((q) => it.variante.includes(q) && q !== it.variante[it.corect]);
        if (gresit) loc(`${c}: baremul dă ca răspuns „${gresit}”, dar varianta corectă e „${it.variante[it.corect]}”`);
      }
    }
  });
  if (texte.size && ![...texte.keys()].every((id) => t.itemi?.some((it) => it.text === id))) loc('un text nu e folosit de niciun item');
  if (t.itemi?.length && arii.size < 3) loc('itemii trebuie să acopere cel puțin 3 arii');
  return e;
}
function verificaTabel(tb, unde, loc) {
  if (!Array.isArray(tb.cap) || !tb.cap.length || !Array.isArray(tb.randuri) || !tb.randuri.every((r) => Array.isArray(r) && r.length === tb.cap.length)) loc(`${unde}: tabelul are nevoie de „cap” și „randuri” de aceeași lungime`);
}

// ---------- testele ----------
let TESTE = null;
function teste() {
  if (TESTE) return TESTE;
  TESTE = new Map();
  let fis = [];
  try {
    fis = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
  } catch {}
  for (const f of fis) {
    const t = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    TESTE.set(t.id, t);
  }
  return TESTE;
}
/** Toate problemele tuturor testelor (pentru teste automate și pentru cei care scriu testele). */
function verificaToate() {
  const out = [];
  let fis = [];
  try {
    fis = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
  } catch {}
  for (const f of fis) {
    let t;
    try {
      t = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    } catch (err) {
      out.push(`${f}: JSON invalid (${err.message})`);
      continue;
    }
    out.push(...probleme(t, f));
  }
  return out;
}
const totalTest = (t) => t.itemi.reduce((a, it) => a + it.max, 0);
const cheieProba = (t) => `en${t.clasa}-${t.proba}`;

/** Lista testelor pentru clasa dată (2 sau 4), grupate pe probe. */
function probePentru(grade) {
  return Object.entries(PROBE)
    .filter(([, p]) => p.clasa === grade)
    .map(([cheie, p]) => ({
      cheie, proba: p.proba, nume: p.nume, durata: p.durata, arii: p.arii,
      teste: [...teste().values()].filter((t) => cheieProba(t) === cheie).sort((a, b) => a.nr - b.nr).map((t) => ({ id: t.id, nr: t.nr, titlu: t.titlu, itemi: t.itemi.length, total: totalTest(t) })),
    }));
}
function testul(id) {
  const t = teste().get(String(id));
  if (!t) throw new HttpError(404, 'Testul nu există.');
  return t;
}
/** Testul întreg, pentru tipărire (broșura și baremul), cu titlurile lecțiilor. */
function testPentruTipar(id) {
  const t = testul(id);
  const P = PROBE[cheieProba(t)];
  const L = lectii();
  return { ...t, proba_nume: P.nume, clasa_nume: CLASE[t.clasa], arii: P.arii, total: totalTest(t), itemi: t.itemi.map((it) => ({ ...it, lectii: it.lectii.map((x) => ({ id: x, titlu: L.get(x)?.titlu || x })) })) };
}

// ---------- sesiunile (un test dat unei clase) și punctajele ----------
db.exec(`CREATE TABLE IF NOT EXISTS en_sesiuni (
  id          INTEGER PRIMARY KEY,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  test_id     TEXT NOT NULL,
  zi          TEXT NOT NULL,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS en_sesiuni_clasa ON en_sesiuni (class_id, test_id);
CREATE TABLE IF NOT EXISTS en_punctaje (
  sesiune_id  INTEGER NOT NULL REFERENCES en_sesiuni(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  absent      INTEGER NOT NULL DEFAULT 0,
  puncte      TEXT NOT NULL,              -- JSON: punctajul pe fiecare item; null = fără răspuns
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (sesiune_id, student_id)
);`);

const json = (v, d) => {
  try {
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};
const elevi = (classId) => all('SELECT id, first_name, last_name FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', classId);
const numeElev = (s) => `${s.last_name || ''} ${s.first_name}`.trim();

function sesiuni(classId) {
  return all('SELECT s.*, (SELECT COUNT(*) FROM en_punctaje p WHERE p.sesiune_id = s.id AND p.absent = 0) AS trecuti FROM en_sesiuni s WHERE s.class_id = ? ORDER BY s.zi DESC, s.id DESC', classId).map((s) => {
    const t = teste().get(s.test_id);
    return { id: s.id, test_id: s.test_id, zi: s.zi, trecuti: s.trecuti, titlu: t ? t.titlu : s.test_id, proba: t ? PROBE[cheieProba(t)].nume : '', nr: t?.nr ?? null };
  });
}
function sesiunea(id, classId) {
  const s = one('SELECT * FROM en_sesiuni WHERE id = ? AND class_id = ?', Number(id), classId);
  if (!s) throw new HttpError(404, 'Testul dat nu există.');
  return s;
}
function sesiuneNoua(cls, testId, zi, userId) {
  const t = testul(testId);
  if (t.clasa !== cls.grade) throw new HttpError(400, `Testul e pentru ${CLASE[t.clasa]}.`);
  const { lastInsertRowid } = run('INSERT INTO en_sesiuni (class_id, test_id, zi, created_by) VALUES (?, ?, ?, ?)', cls.id, t.id, zi, userId);
  return Number(lastInsertRowid);
}

/** Punctajele trecute de învățător: [{ student_id, absent, puncte:[…] }]. Valorile ies din barem (0…max) sau null. */
function salveazaPunctaje(s, lista) {
  const t = testul(s.test_id);
  const eleviClasa = new Set(elevi(s.class_id).map((x) => x.id));
  let salvate = 0;
  tx(() => {
    for (const x of (Array.isArray(lista) ? lista : []).slice(0, 200)) {
      const id = Number(x?.student_id);
      if (!eleviClasa.has(id)) continue;
      if (x.sterge) {
        run('DELETE FROM en_punctaje WHERE sesiune_id = ? AND student_id = ?', s.id, id);
        continue;
      }
      const absent = x.absent ? 1 : 0;
      const puncte = t.itemi.map((it, i) => {
        const v = x.puncte?.[i];
        return v === null || v === undefined || v === '' ? null : Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= it.max ? Number(v) : null;
      });
      run(
        `INSERT INTO en_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, ?, ?)
         ON CONFLICT (sesiune_id, student_id) DO UPDATE SET absent = excluded.absent, puncte = excluded.puncte, updated_at = datetime('now')`,
        s.id, id, absent, JSON.stringify(absent ? t.itemi.map(() => null) : puncte),
      );
      salvate++;
    }
  });
  return salvate;
}

const procent = (a, b) => (b ? Math.round((100 * a) / b) : null);
/** Starea unei arii sau a unui elev după procentul punctelor: ca la evaluarea inițială ÎR. */
const nivel = (p) => (p == null ? null : p >= 75 ? 'formata' : p >= 50 ? 'in_curs' : 'de_exersat');
const NIVELURI = { formata: 'formată', in_curs: 'în curs de formare', de_exersat: 'de exersat' };

/** Raportul unui test dat: pe itemi, pe arii, pe elevi (cu lecțiile de reluat). */
function raport(s) {
  const t = testul(s.test_id);
  const P = PROBE[cheieProba(t)];
  const L = lectii();
  const randuri = new Map(all('SELECT * FROM en_punctaje WHERE sesiune_id = ?', s.id).map((r) => [r.student_id, r]));
  const lista = elevi(s.class_id);
  const total = totalTest(t);
  const prezenti = [];
  const eleviOut = lista.map((e) => {
    const r = randuri.get(e.id);
    const puncte = r ? json(r.puncte, []) : null;
    const absent = !!r?.absent;
    if (!r || absent) return { id: e.id, nume: numeElev(e), first_name: e.first_name, last_name: e.last_name, trecut: !!r, absent, puncte: puncte || t.itemi.map(() => null) };
    const obt = puncte.reduce((a, v) => a + (v || 0), 0);
    const pe = {};
    for (const [i, it] of t.itemi.entries()) {
      const a = (pe[it.arie] ||= { ok: 0, max: 0 });
      a.ok += puncte[i] || 0;
      a.max += it.max;
    }
    const gresite = t.itemi.filter((it, i) => (puncte[i] || 0) < it.max);
    const deReluat = [...new Set(gresite.flatMap((it) => it.lectii))].slice(0, 8).map((id) => ({ id, titlu: L.get(id)?.titlu || id }));
    const p = procent(obt, total);
    const x = {
      id: e.id, nume: numeElev(e), first_name: e.first_name, last_name: e.last_name, trecut: true, absent: false, puncte, obtinut: obt, total, procent: p, nivel: nivel(p),
      arii: Object.fromEntries(Object.entries(pe).map(([k, a]) => [k, { ...a, procent: procent(a.ok, a.max), nivel: nivel(procent(a.ok, a.max)) }])),
      itemi_gresiti: gresite.map((it) => it.nr), de_reluat: deReluat,
      puncte_tari: Object.entries(pe).filter(([, a]) => procent(a.ok, a.max) >= 75).map(([k]) => P.arii[k]),
    };
    prezenti.push(x);
    return x;
  });
  const n = prezenti.length;
  const itemi = t.itemi.map((it, i) => {
    const v = prezenti.map((x) => x.puncte[i]);
    const maxim = v.filter((p) => p === it.max).length;
    const zero = v.filter((p) => p === 0).length;
    const lipsa = v.filter((p) => p == null).length;
    const suma = v.reduce((a, p) => a + (p || 0), 0);
    return {
      nr: it.nr, arie: it.arie, arie_nume: P.arii[it.arie], cerinta: it.cerinta, max: it.max, competente: it.competente,
      maxim, partial: n - maxim - zero - lipsa, zero, lipsa, procent: procent(suma, n * it.max),
      lectii: it.lectii.map((id) => ({ id, titlu: L.get(id)?.titlu || id })),
    };
  });
  const arii = Object.entries(P.arii).map(([k, nume]) => {
    const its = itemi.filter((x) => x.arie === k);
    if (!its.length) return null;
    const ok = its.reduce((a, x, j) => a + prezenti.reduce((b, e) => b + (e.puncte[t.itemi.findIndex((y) => y.nr === x.nr)] || 0), 0), 0);
    const max = its.reduce((a, x) => a + x.max * n, 0);
    const p = procent(ok, max);
    return { cheie: k, nume, itemi: its.map((x) => x.nr), procent: p, nivel: nivel(p) };
  }).filter(Boolean);
  const distributie = { formata: 0, in_curs: 0, de_exersat: 0 };
  for (const x of prezenti) distributie[x.nivel]++;
  const media = n ? Math.round(prezenti.reduce((a, x) => a + x.procent, 0) / n) : null;
  // de lucrat cu toată clasa: itemii cu cele mai slabe rezultate (sub 60%)
  const slabi = itemi.filter((x) => x.procent != null && x.procent < 60).sort((a, b) => a.procent - b.procent).slice(0, 5);
  return {
    sesiune: { id: s.id, zi: s.zi, test_id: t.id },
    test: { id: t.id, nr: t.nr, titlu: t.titlu, proba: P.nume, clasa: CLASE[t.clasa], total, durata: t.durata },
    prezenti: n, absenti: eleviOut.filter((x) => x.absent).length, netrecuti: eleviOut.filter((x) => !x.trecut).length,
    media, distributie, niveluri: NIVELURI, itemi, arii, elevi: eleviOut, de_lucrat: slabi,
  };
}

module.exports = { PROBE, TIPURI, CLASE, NIVELURI, probleme, verificaToate, teste, probePentru, testul, testPentruTipar, totalTest, sesiuni, sesiunea, sesiuneNoua, salveazaPunctaje, raport, nivel, lectii };
