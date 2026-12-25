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
// Evaluarea Națională propriu-zisă (partea a doua): o „sesiune” de tip „real” cu structura itemilor trecută de învățător
// din Caietul cadrului didactic al școlii (numărul itemilor și punctajul maxim al fiecăruia). Nu ghicim structura oficială.
{
  const col = db.prepare('PRAGMA table_info(en_sesiuni)').all().map((c) => c.name);
  if (!col.includes('tip')) db.exec("ALTER TABLE en_sesiuni ADD COLUMN tip TEXT NOT NULL DEFAULT 'antrenament'");
  if (!col.includes('itemi')) db.exec('ALTER TABLE en_sesiuni ADD COLUMN itemi TEXT');
}
db.exec(`CREATE TABLE IF NOT EXISTS en_pii (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  continut    TEXT NOT NULL,              -- JSON: rezultatele, măsurile pe direcții, observațiile, familia, revizuirea
  stare       TEXT NOT NULL DEFAULT 'ciorna',
  informat_la TEXT,                       -- ziua în care părintele a fost informat (procesul-verbal)
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, class_id)
);
CREATE TABLE IF NOT EXISTS en_raport_scoala (
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an          TEXT NOT NULL,
  continut    TEXT NOT NULL,              -- JSON: textele scrise de director (analiza, planul de acțiune, concluziile)
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, an)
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
  return all("SELECT s.*, (SELECT COUNT(*) FROM en_punctaje p WHERE p.sesiune_id = s.id AND p.absent = 0) AS trecuti FROM en_sesiuni s WHERE s.class_id = ? AND s.tip = 'antrenament' ORDER BY s.zi DESC, s.id DESC", classId).map((s) => {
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
  const t = structura(s);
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
  const t = structura(s);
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
      if (!it.arie) continue;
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
      nr: it.nr, arie: it.arie, arie_nume: P.arii[it.arie] || 'fără arie aleasă', cerinta: it.cerinta, max: it.max, competente: it.competente,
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
    sesiune: { id: s.id, zi: s.zi, test_id: t.id, tip: s.tip || 'antrenament' },
    test: { id: t.id, nr: t.nr, titlu: t.titlu, proba: P.nume, proba_cheie: cheieProba(t), clasa: CLASE[t.clasa], total, durata: t.durata, real: !!t.real },
    prezenti: n, absenti: eleviOut.filter((x) => x.absent).length, netrecuti: eleviOut.filter((x) => !x.trecut).length,
    media, distributie, niveluri: NIVELURI, itemi, arii, elevi: eleviOut, de_lucrat: slabi,
  };
}

// =====================================================================================================================
// Partea a doua: după Evaluarea Națională propriu-zisă (metodologia, art. 23–29).
// Punctajele pe itemi vin din fișele de evaluare ale școlii; structura testului (câți itemi, punctajul maxim al fiecăruia)
// o trece învățătorul din Caietul cadrului didactic. Din ele: raportul clasei, ciorna planului individualizat de învățare
// (PII) pentru fiecare elev, procesul-verbal de informare a părinților și raportul școlii. Ciornele se fac după reguli fixe.
// =====================================================================================================================

/** Lecțiile care exersează o arie a probei: cele legate de itemii acelei arii din testele de antrenament, cele mai dese întâi. */
function lectiiArie(cheie, arie) {
  const n = new Map();
  for (const t of teste().values())
    if (cheieProba(t) === cheie) for (const it of t.itemi) if (it.arie === arie) for (const l of it.lectii) n.set(l, (n.get(l) || 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => id);
}

/** Testul unei sesiuni: testul de antrenament sau structura trecută de învățător pentru proba reală. */
function structura(s) {
  if ((s.tip || 'antrenament') !== 'real') return testul(s.test_id);
  const P = PROBE[s.test_id];
  if (!P) throw new HttpError(404, 'Proba nu există.');
  const itemi = json(s.itemi, []).map((it) => ({
    nr: it.nr, max: it.max, arie: it.arie || null, cerinta: it.descriere || `Itemul ${it.nr}`, competente: [],
    lectii: it.arie ? lectiiArie(s.test_id, it.arie) : [],
  }));
  return { id: s.test_id, real: true, nr: null, titlu: 'Evaluarea Națională', clasa: P.clasa, proba: P.proba, durata: P.durata, itemi };
}

/** Testul unei sesiuni, pentru ecran: cu numele probei, ariile, totalul și titlurile lecțiilor. */
function testSesiune(s) {
  if ((s.tip || 'antrenament') !== 'real') return testPentruTipar(s.test_id);
  const t = structura(s);
  const P = PROBE[s.test_id];
  const L = lectii();
  return { ...t, proba_nume: P.nume, clasa_nume: CLASE[t.clasa], arii: P.arii, total: totalTest(t), itemi: t.itemi.map((it) => ({ ...it, lectii: it.lectii.map((x) => ({ id: x, titlu: L.get(x)?.titlu || x })) })) };
}

/** Verifică structura trecută de învățător: 1–40 de itemi, fiecare cu eticheta lui, punctajul maxim (1–20), aria (dacă e aleasă). */
function curataItemi(cheie, lista) {
  const P = PROBE[cheie];
  if (!Array.isArray(lista) || !lista.length) throw new HttpError(400, 'Treceți cel puțin un item.');
  if (lista.length > 40) throw new HttpError(400, 'Cel mult 40 de itemi.');
  const vazute = new Set();
  return lista.map((it, i) => {
    const nr = String(it?.nr ?? i + 1).trim().slice(0, 8) || String(i + 1);
    if (vazute.has(nr)) throw new HttpError(400, `Eticheta „${nr}” apare de două ori.`);
    vazute.add(nr);
    const max = Number(it?.max);
    if (!Number.isInteger(max) || max < 1 || max > 20) throw new HttpError(400, `Itemul ${nr}: punctajul maxim e un număr întreg între 1 și 20.`);
    const arie = it?.arie ? String(it.arie) : null;
    if (arie && !P.arii[arie]) throw new HttpError(400, `Itemul ${nr}: aria „${arie}” nu există la această probă.`);
    return { nr, max, arie, descriere: String(it?.descriere || '').trim().slice(0, 160) };
  });
}

const reala = (classId, cheie) => one("SELECT * FROM en_sesiuni WHERE class_id = ? AND tip = 'real' AND test_id = ?", classId, cheie);

/** Probele reale ale clasei: pentru fiecare probă a clasei, structura (dacă e trecută) și câți elevi au punctaje. */
function realeClasa(cls) {
  return Object.entries(PROBE).filter(([, P]) => P.clasa === cls.grade).map(([cheie, P]) => {
    const s = reala(cls.id, cheie);
    const n = s ? one('SELECT COUNT(*) AS n, SUM(absent) AS a FROM en_punctaje WHERE sesiune_id = ?', s.id) : null;
    return {
      cheie, nume: P.nume, durata: P.durata, arii: P.arii,
      sesiune: s ? { id: s.id, zi: s.zi, itemi: json(s.itemi, []), trecuti: (n.n || 0) - (n.a || 0), absenti: n.a || 0 } : null,
    };
  });
}

/** Alte clase ale școlii (același an, aceeași clasă) care au trecut deja structura probei: de la ele se poate prelua. */
function structuriAlte(cls, cheie) {
  return all(
    `SELECT c.id, c.grade, c.letter, s.itemi FROM en_sesiuni s JOIN classes c ON c.id = s.class_id
     WHERE s.tip = 'real' AND s.test_id = ? AND c.org_id = ? AND c.grade = ? AND c.school_year = ? AND c.id <> ? AND c.active = 1 ORDER BY c.letter`,
    cheie, cls.org_id, cls.grade, cls.school_year, cls.id,
  ).map((r) => ({ class_id: r.id, clasa: `${CLASE[r.grade]}${r.letter ? ' ' + r.letter : ''}`, itemi: json(r.itemi, []) }));
}

function salveazaReala(cls, cheie, zi, itemi, userId) {
  const P = PROBE[cheie];
  if (!P || P.clasa !== cls.grade) throw new HttpError(400, `Proba nu e pentru ${CLASE[cls.grade] || 'această clasă'}.`);
  const lista = curataItemi(cheie, itemi);
  const s = reala(cls.id, cheie);
  if (!s) {
    const { lastInsertRowid } = run("INSERT INTO en_sesiuni (class_id, test_id, zi, created_by, tip, itemi) VALUES (?, ?, ?, ?, 'real', ?)", cls.id, cheie, zi, userId, JSON.stringify(lista));
    return Number(lastInsertRowid);
  }
  // cu punctaje trecute, structura se poate corecta doar fără să schimbe numărul itemilor și fără să taie punctaje date
  const rand = all('SELECT puncte FROM en_punctaje WHERE sesiune_id = ? AND absent = 0', s.id).map((r) => json(r.puncte, []));
  if (rand.length) {
    const vechi = json(s.itemi, []);
    if (vechi.length !== lista.length) throw new HttpError(409, 'Ați trecut deja punctaje: numărul itemilor nu se mai poate schimba. Ștergeți întâi punctajele, dacă structura a fost greșită.');
    for (const [i, it] of lista.entries()) if (rand.some((p) => (p[i] || 0) > it.max)) throw new HttpError(409, `Itemul ${it.nr}: unii elevi au deja mai mult de ${it.max} puncte.`);
  }
  run('UPDATE en_sesiuni SET zi = ?, itemi = ? WHERE id = ?', zi, JSON.stringify(lista), s.id);
  return s.id;
}

// ---------- ciorna PII ----------
const DIRECTII = {
  remediere: {
    nume: 'Remediere', cand: 'sub 50% din puncte',
    obiectiv: (a) => `Să recupereze ce îi lipsește la „${a}”, pas cu pas.`,
    activitati: 'Secvențe scurte și explicite, exerciții gradate de la ușor la greu, feedback imediat; o verificare scurtă la sfârșitul fiecărei săptămâni.',
  },
  consolidare: {
    nume: 'Consolidare', cand: 'între 50% și 74% din puncte',
    obiectiv: (a) => `Să consolideze „${a}”, ca să lucreze sigur și fără ajutor.`,
    activitati: 'Exersare variată, cu sarcini asemănătoare și diferite, legături între conținuturi și recapitulări la câteva săptămâni.',
  },
  aprofundare: {
    nume: 'Aprofundare', cand: '75% din puncte sau mai mult',
    obiectiv: (a) => `Să aprofundeze „${a}” și să aplice ce știe în situații noi, din viața de zi cu zi.`,
    activitati: 'Probleme care nu sunt de rutină, argumentarea răspunsului, mici proiecte și legături cu alte discipline.',
  },
};
const directie = (p) => (p < 50 ? 'remediere' : p < 75 ? 'consolidare' : 'aprofundare');

/** Rezultatele reale ale unui elev pe probe (din raportul fiecărei probe). */
function rezultateElev(cls, studentId) {
  return realeClasa(cls).map((p) => {
    if (!p.sesiune) return { cheie: p.cheie, nume: p.nume, r: null, e: null };
    const r = raport(sesiunea(p.sesiune.id, cls.id));
    const e = r.elevi.find((x) => x.id === studentId);
    return { cheie: p.cheie, nume: p.nume, r, e };
  });
}

/** Ciorna planului individualizat de învățare, după reguli fixe: o măsură pentru fiecare arie, după procentul elevului. */
function ciornaPii(cls, student, responsabil) {
  const L = lectii();
  const probe = rezultateElev(cls, student.id);
  const rezultate = probe.map(({ cheie, nume, e }) => (e?.obtinut != null
    ? { proba: cheie, nume, obtinut: e.obtinut, total: e.total, procent: e.procent }
    : { proba: cheie, nume, absent: !!e?.absent, fara: !e?.absent }));
  const masuri = [];
  for (const { cheie, e } of probe) {
    if (e?.obtinut == null) continue;
    const P = PROBE[cheie];
    for (const [arie, a] of Object.entries(e.arii || {})) {
      const d = directie(a.procent);
      masuri.push({
        proba: cheie, arie, arie_nume: P.arii[arie], procent: a.procent, directie: d,
        obiectiv: DIRECTII[d].obiectiv(P.arii[arie]), activitati: DIRECTII[d].activitati,
        lectii: lectiiArie(cheie, arie).slice(0, 3).map((id) => ({ id, titlu: L.get(id)?.titlu || id })),
      });
    }
  }
  const ordine = { remediere: 0, consolidare: 1, aprofundare: 2 };
  masuri.sort((x, y) => ordine[x.directie] - ordine[y.directie] || x.procent - y.procent);
  // pe probe, ca să se știe de unde vine fiecare arie (unele arii au nume asemănătoare la scris și la citit)
  const peProbe = (f) => probe.map(({ cheie, nume }) => {
    const a = masuri.filter((m) => m.proba === cheie && f(m)).map((m) => m.arie_nume.toLowerCase());
    return a.length ? `${nume}: ${a.join(', ')}.` : null;
  }).filter(Boolean);
  const tari = peProbe((m) => m.directie === 'aprofundare');
  const lucruP = peProbe((m) => m.directie !== 'aprofundare');
  const lucru = masuri.filter((m) => m.directie !== 'aprofundare').map((m) => m.arie_nume.toLowerCase());
  return {
    rezultate, masuri,
    puncte_tari: tari.join('\n'),
    de_lucrat: lucruP.join('\n'),
    observatii: '',
    familie: lucru.length
      ? `Acasă: 15–20 de minute pe zi de exersare, mai ales la ${lucru.slice(0, 3).join(', ')}, cu lecțiile recomandate. Părintele întreabă copilul ce a lucrat și îl laudă pentru efort.`
      : 'Acasă: citit zilnic și jocuri de logică; părintele îl încurajează să explice cum a gândit.',
    revizuire: '',
    responsabil: responsabil || '',
  };
}

const piiRand = (r) => r && { ...json(r.continut, {}), stare: r.stare, informat_la: r.informat_la, updated_at: r.updated_at };

function listaPii(cls) {
  const pii = new Map(all('SELECT * FROM en_pii WHERE class_id = ?', cls.id).map((r) => [r.student_id, r]));
  return elevi(cls.id).map((e) => {
    const r = pii.get(e.id);
    return { id: e.id, nume: numeElev(e), stare: r ? r.stare : null, informat_la: r?.informat_la || null };
  });
}

function piiElev(cls, studentId) {
  const e = elevi(cls.id).find((x) => x.id === Number(studentId));
  if (!e) throw new HttpError(404, 'Elevul nu e în această clasă.');
  return { elev: { id: e.id, nume: numeElev(e) }, pii: piiRand(one('SELECT * FROM en_pii WHERE student_id = ? AND class_id = ?', e.id, cls.id)) };
}

function scriePii(cls, studentId, continut, stare, userId) {
  run(
    `INSERT INTO en_pii (student_id, class_id, continut, stare, updated_by) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (student_id, class_id) DO UPDATE SET continut = excluded.continut, stare = excluded.stare, updated_by = excluded.updated_by, updated_at = datetime('now')`,
    studentId, cls.id, JSON.stringify(continut), stare, userId,
  );
}

/** Fă ciornele pentru elevii care nu au încă PII (sau refă ciorna unui elev, dacă se cere). */
function faCiorne(cls, userId, responsabil, { student_id: doar = null } = {}) {
  if (!realeClasa(cls).some((p) => p.sesiune?.trecuti)) throw new HttpError(400, 'Treceți întâi punctajele de la cel puțin o probă.');
  const exista = new Set(all('SELECT student_id FROM en_pii WHERE class_id = ?', cls.id).map((r) => r.student_id));
  let n = 0;
  tx(() => {
    for (const e of elevi(cls.id)) {
      if (doar ? e.id !== Number(doar) : exista.has(e.id)) continue;
      scriePii(cls, e.id, ciornaPii(cls, e, responsabil), 'ciorna', userId);
      n++;
    }
  });
  return n;
}

const t = (v, n) => String(v ?? '').trim().slice(0, n);
/** Ce poate schimba învățătorul în PII: textele și măsurile (direcția, obiectivul, activitățile), nu rezultatele. */
function curataPii(vechi, nou) {
  const masuri = (Array.isArray(nou?.masuri) ? nou.masuri : vechi.masuri || []).slice(0, 30).map((m, i) => {
    const v = (vechi.masuri || [])[i] || {};
    return {
      ...v, ...(m.arie_nume && !v.arie_nume ? { arie_nume: t(m.arie_nume, 80) } : {}),
      directie: DIRECTII[m.directie] ? m.directie : v.directie || 'consolidare',
      obiectiv: t(m.obiectiv, 400), activitati: t(m.activitati, 600), lectii: v.lectii || [],
    };
  });
  return {
    ...vechi, masuri,
    puncte_tari: t(nou?.puncte_tari ?? vechi.puncte_tari, 600), de_lucrat: t(nou?.de_lucrat ?? vechi.de_lucrat, 600),
    observatii: t(nou?.observatii ?? vechi.observatii, 2000), familie: t(nou?.familie ?? vechi.familie, 1000),
    revizuire: /^\d{4}-\d{2}-\d{2}$/.test(String(nou?.revizuire || '')) ? nou.revizuire : '', responsabil: t(nou?.responsabil ?? vechi.responsabil, 120),
  };
}

// ---------- raportul școlii (art. 29) ----------
/** Datele raportului școlii pentru clasele a II-a și a IV-a din anul școlar dat: pe probe, pe clase, pe arii, cu PII. */
function raportScoala(orgId, an) {
  const clase = all('SELECT * FROM classes WHERE org_id = ? AND school_year = ? AND active = 1 AND grade IN (2, 4) ORDER BY grade, letter', orgId, an);
  const niveluri = [2, 4].map((g) => {
    const cl = clase.filter((c) => c.grade === g);
    const probe = Object.entries(PROBE).filter(([, P]) => P.clasa === g).map(([cheie, P]) => {
      const pe = cl.map((c) => {
        const s = reala(c.id, cheie);
        const r = s ? raport(s) : null;
        return { class_id: c.id, clasa: `${CLASE[g]}${c.letter ? ' ' + c.letter : ''}`, zi: s?.zi || null, r };
      });
      const cuDate = pe.filter((x) => x.r?.prezenti);
      const elevi = cuDate.flatMap((x) => x.r.elevi.filter((e) => e.obtinut != null));
      const arii = Object.entries(P.arii).map(([k, nume]) => {
        let ok = 0, max = 0;
        for (const e of elevi) if (e.arii[k]) { ok += e.arii[k].ok; max += e.arii[k].max; }
        return max ? { cheie: k, nume, procent: procent(ok, max) } : null;
      }).filter(Boolean);
      const distributie = { formata: 0, in_curs: 0, de_exersat: 0 };
      for (const e of elevi) distributie[e.nivel]++;
      const zile = pe.map((x) => x.zi).filter(Boolean).sort();
      return {
        cheie, nume: P.nume, ultima_zi: zile.at(-1) || null,
        clase: pe.map((x) => ({ class_id: x.class_id, clasa: x.clasa, zi: x.zi, prezenti: x.r?.prezenti || 0, absenti: x.r?.absenti || 0, media: x.r?.media ?? null, distributie: x.r?.distributie || null, slabi: (x.r?.de_lucrat || []).slice(0, 3).map((i) => ({ nr: i.nr, procent: i.procent, arie: i.arie_nume })) })),
        evaluati: elevi.length,
        media: elevi.length ? Math.round(elevi.reduce((a, e) => a + e.procent, 0) / elevi.length) : null,
        peste90: elevi.filter((e) => e.procent >= 90).length,
        distributie, arii,
      };
    });
    const pii = cl.length ? one(`SELECT COUNT(*) AS n, SUM(stare = 'final') AS f, SUM(informat_la IS NOT NULL) AS i FROM en_pii WHERE class_id IN (${cl.map(() => '?').join(',')})`, ...cl.map((c) => c.id)) : { n: 0, f: 0, i: 0 };
    const nrElevi = cl.length ? one(`SELECT COUNT(*) AS n FROM students WHERE active = 1 AND class_id IN (${cl.map(() => '?').join(',')})`, ...cl.map((c) => c.id)).n : 0;
    return { grade: g, nume: CLASE[g], clase: cl.length, elevi: nrElevi, pii: { facute: pii.n || 0, finale: pii.f || 0, informati: pii.i || 0 }, probe };
  }).filter((n) => n.clase);
  return { an, niveluri };
}

/** Ciorna planului de acțiune al școlii, după reguli fixe: o direcție pentru fiecare arie, după rezultatul școlii. */
function ciornaPlanScoala(date) {
  const out = {};
  for (const n of date.niveluri) {
    const rand = [];
    for (const p of n.probe) {
      if (!p.evaluati) continue;
      const pe = { remediere: [], consolidare: [], mentinere: [] };
      for (const a of p.arii) (a.procent < 50 ? pe.remediere : a.procent < 75 ? pe.consolidare : pe.mentinere).push(`${a.nume.charAt(0).toLowerCase() + a.nume.slice(1)} (${a.procent}%)`);
      rand.push(`${p.nume}:`);
      if (pe.remediere.length) rand.push(`• Remediere la ${pe.remediere.join(', ')}: activități scurte, explicite, cu exerciții gradate și verificări săptămânale, în timpul de 25% al disciplinei.`);
      if (pe.consolidare.length) rand.push(`• Consolidare și dezvoltare la ${pe.consolidare.join(', ')}: exersare variată și recapitulări planificate.`);
      if (pe.mentinere.length) rand.push(`• Menținere la ${pe.mentinere.join(', ')}: sarcini de aplicare în situații din viața de zi cu zi.`);
      if (p.peste90) rand.push(`• Accelerare: ${p.peste90} ${p.peste90 === 1 ? 'elev are' : 'elevi au'} 90% sau mai mult; propunem un grup de performanță (ateliere, mici proiecte), fără a reduce sprijinul pentru restul clasei.`);
    }
    if (rand.length) rand.push(`Responsabili: învățătorii claselor; urmărire: comisia EN a școlii. Revizuire: la sfârșitul primului semestru.`);
    out[n.grade] = rand.join('\n');
  }
  // analiza: câte o frază pentru fiecare probă, din cifrele de mai sus
  const mic = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const Mare = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const analiza = [];
  for (const n of date.niveluri)
    for (const p of n.probe) {
      if (!p.evaluati) {
        analiza.push(`${Mare(n.nume)}, ${p.nume}: încă nu sunt trecute punctajele.`);
        continue;
      }
      const sort = [...p.arii].sort((a, b) => b.procent - a.procent);
      const bune = sort.filter((a) => a.procent >= 75).slice(0, 2);
      const slabe = sort.filter((a) => a.procent < 60).reverse().slice(0, 2);
      analiza.push(
        `${Mare(n.nume)}, ${p.nume}: ${p.evaluati} elevi evaluați, media ${p.media}% din puncte; ${p.distributie.formata} elevi cu 75% sau mai mult, ${p.distributie.in_curs} între 50% și 74%, ${p.distributie.de_exersat} sub 50%.` +
          (bune.length ? ` Rezultate bune la ${bune.map((a) => `${mic(a.nume)} (${a.procent}%)`).join(', ')}.` : '') +
          (slabe.length ? ` De lucrat la ${slabe.map((a) => `${mic(a.nume)} (${a.procent}%)`).join(', ')}.` : ''),
      );
    }
  return { analiza: analiza.join('\n'), plan: out };
}

function textRaportScoala(orgId, an) {
  const r = one('SELECT * FROM en_raport_scoala WHERE org_id = ? AND an = ?', orgId, an);
  return r ? { ...json(r.continut, {}), updated_at: r.updated_at } : null;
}
function scrieRaportScoala(orgId, an, c, userId) {
  const plan = Object.fromEntries(Object.entries(c?.plan || {}).filter(([g]) => ['2', '4'].includes(String(g))).map(([g, v]) => [g, t(v, 6000)]));
  const continut = { analiza: t(c?.analiza, 6000), plan, concluzii: t(c?.concluzii, 3000), comisia: t(c?.comisia, 600) };
  run(
    `INSERT INTO en_raport_scoala (org_id, an, continut, updated_by) VALUES (?, ?, ?, ?)
     ON CONFLICT (org_id, an) DO UPDATE SET continut = excluded.continut, updated_by = excluded.updated_by, updated_at = datetime('now')`,
    orgId, an, JSON.stringify(continut), userId,
  );
  return textRaportScoala(orgId, an);
}

module.exports = {
  PROBE, TIPURI, CLASE, NIVELURI, DIRECTII, probleme, verificaToate, teste, probePentru, testul, testPentruTipar, totalTest, sesiuni, sesiunea, sesiuneNoua,
  salveazaPunctaje, raport, nivel, lectii, lectiiArie, structura, testSesiune, curataItemi, realeClasa, structuriAlte, salveazaReala, reala,
  ciornaPii, listaPii, piiElev, scriePii, faCiorne, curataPii, raportScoala, ciornaPlanScoala, textRaportScoala, scrieRaportScoala,
};
