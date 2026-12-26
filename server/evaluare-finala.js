'use strict';
// 📝 Evaluarea finală (și, mai târziu, cea inițială) la clasele I–IV, pe materiile cu test scris.
// Pentru fiecare clasă × materie, învățătorul găsește dosarul testului: matricea de specificații (competențele specifice
// din programă × nivelurile cognitive), testul de tipărit, baremul și descriptorii de performanță (FB, B, S, I) pe fiecare
// item. Apoi trece punctajele pe itemi, aplicația propune calificativul fiecărui elev după o regulă fixă (scrisă mai jos),
// învățătorul îl confirmă, iar analiza rezultatelor (calificative, itemi, competențe, măsuri) iese gata de predat comisiei.
// Testele sunt scrise de noi, pe competențele din programele școlare; nu sunt copiate din auxiliare.
// Calificativele de aici nu intră singure în catalog: sunt ale testului, confirmate de învățător.
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, tx, db } = require('./db');
const { HttpError } = require('./auth');

const DIR = path.join(__dirname, '../curriculum/evaluare-finala');
const PROGRAME = path.join(__dirname, '../curriculum/programe');
const COMPETENTE = path.join(__dirname, '../curriculum/competente');

/** Materiile cu test scris, pe clase (perechile din planul modulului: 14). */
const MATERII = {
  1: { romana: 'Comunicare în limba română', matematica: 'Matematică și explorarea mediului' },
  2: { romana: 'Comunicare în limba română', matematica: 'Matematică și explorarea mediului' },
  3: { romana: 'Limba și literatura română', matematica: 'Matematică', stiinte: 'Științe ale naturii', civica: 'Educație civică' },
  4: { romana: 'Limba și literatura română', matematica: 'Matematică', stiinte: 'Științe ale naturii', istorie: 'Istorie', geografie: 'Geografie', civica: 'Educație civică' },
};
/**
 * Evaluarea inițială se dă la începutul anului, din achizițiile anului trecut: la clasa I din clasa pregătitoare, la a II-a din
 * clasa I și așa mai departe. Doar la materiile care au existat și anul trecut (istoria și geografia încep la a IV-a, științele
 * și educația civică la a III-a). Numele materiei e cel din clasa în care se dă testul.
 */
const MATERII_INITIAL = {
  1: { romana: 'Comunicare în limba română', matematica: 'Matematică și explorarea mediului' },
  2: { romana: 'Comunicare în limba română', matematica: 'Matematică și explorarea mediului' },
  3: { romana: 'Limba și literatura română', matematica: 'Matematică' },
  4: { romana: 'Limba și literatura română', matematica: 'Matematică', stiinte: 'Științe ale naturii', civica: 'Educație civică' },
};
const materiiFel = (fel) => (fel === 'initial' ? MATERII_INITIAL : MATERII);
const CLASE = { 1: 'clasa I', 2: 'clasa a II-a', 3: 'clasa a III-a', 4: 'clasa a IV-a' };
const NUME_CLASA = { 0: 'clasa pregătitoare', ...CLASE };
/** Clasa din a cărei programă e testul: cea de anul trecut la evaluarea inițială. */
const dinClasa = (t) => (t.fel === 'initial' ? t.clasa - 1 : t.clasa);
const FELURI = { final: 'Evaluarea finală', initial: 'Evaluarea inițială' };
const TIPURI = ['completare', 'raspuns-scurt', 'raspuns-deschis', 'redactare', 'exercitii', 'adevarat-fals', 'potrivire', 'alegere-multipla'];
const SCRISE = ['completare', 'raspuns-scurt', 'raspuns-deschis', 'redactare', 'exercitii'];
/** Nivelurile cognitive ale matricei de specificații. */
const NIVELURI_COGNITIVE = { cunoastere: 'Cunoaștere', aplicare: 'Aplicare', rationament: 'Raționament' };
const CALIFICATIVE = ['FB', 'B', 'S', 'I'];
const NUME_CALIF = { FB: 'Foarte bine', B: 'Bine', S: 'Suficient', I: 'Insuficient' };
const VALOARE = { FB: 4, B: 3, S: 2, I: 1 };

// ---------- programa: lecțiile și competențele ----------
const cacheProg = new Map();
function programa(grade, materie) {
  const k = `${grade}-${materie}`;
  if (cacheProg.has(k)) return cacheProg.get(k);
  let p = null;
  try {
    p = JSON.parse(fs.readFileSync(path.join(PROGRAME, `${k}.json`), 'utf8'));
  } catch {}
  let c = null;
  try {
    c = JSON.parse(fs.readFileSync(path.join(COMPETENTE, `${k}.json`), 'utf8'));
  } catch {}
  const lectii = new Map();
  for (const u of p?.unitati || []) for (const l of u.lectii || []) lectii.set(l.id, { id: l.id, titlu: l.titlu, unitate: u.titlu, competente: l.competente || [] });
  const coduri = new Set([...lectii.values()].flatMap((l) => l.competente));
  const out = { lectii, coduri, specifice: c?.specifice || {}, generale: c?.generale || {}, disciplina: p?.disciplina || MATERII[grade]?.[materie] || materie, sursa: c?.sursa || p?.sursa || null };
  cacheProg.set(k, out);
  return out;
}

// ---------- verificarea unui test ----------
const text = (v) => typeof v === 'string' && v.trim().length > 0;
/** Lista problemelor unui test (goală = testul e bun). */
function probleme(t, fisier = '') {
  const e = [];
  const loc = (s) => e.push(`${fisier || t?.id}: ${s}`);
  if (!materiiFel(t?.fel)[t?.clasa]?.[t?.materie]) return [`${fisier}: clasa/materia necunoscută pentru evaluarea ${t?.fel === 'initial' ? 'inițială' : 'finală'} (${t?.clasa}/${t?.materie})`];
  if (!FELURI[t.fel]) loc(`„fel” trebuie să fie ${Object.keys(FELURI).join(' sau ')}`);
  if (t.id !== `${t.clasa}-${t.materie}-${t.fel}`) loc(`id greșit (${t.id}); trebuie ${t.clasa}-${t.materie}-${t.fel}`);
  if (fisier && path.basename(fisier, '.json') !== t.id) loc('numele fișierului diferă de id');
  if (!text(t.titlu) || t.titlu.length > 60) loc('titlu lipsă sau mai lung de 60 de caractere');
  if (!Number.isInteger(t.durata) || t.durata < 30 || t.durata > 50) loc('durata (minute) trebuie să fie între 30 și 50');
  const P = programa(dinClasa(t), t.materie);
  const texte = new Map();
  for (const x of t.texte || []) {
    if (!text(x.id) || !text(x.titlu) || !Array.isArray(x.paragrafe) || !x.paragrafe.length || !x.paragrafe.every(text)) loc(`textul ${x.id || '?'} e incomplet`);
    if (texte.has(x.id)) loc(`text dublu ${x.id}`);
    texte.set(x.id, x);
    if (x.tabel) verificaTabel(x.tabel, `textul ${x.id}`, loc);
  }
  if (!Array.isArray(t.itemi) || t.itemi.length < 5 || t.itemi.length > 10) loc('testul trebuie să aibă între 5 și 10 itemi');
  const comp = new Set();
  const niv = new Set();
  (t.itemi || []).forEach((it, i) => {
    const c = `itemul ${i + 1}`;
    if (it.nr !== i + 1) loc(`${c}: nr trebuie să fie ${i + 1}`);
    if (!TIPURI.includes(it.tip)) loc(`${c}: tip necunoscut ${it.tip} (${TIPURI.join(', ')})`);
    if (!text(it.cerinta)) loc(`${c}: lipsește cerința`);
    if (it.text && !texte.has(it.text)) loc(`${c}: textul ${it.text} nu există`);
    if (!NIVELURI_COGNITIVE[it.nivel]) loc(`${c}: „nivel” trebuie să fie ${Object.keys(NIVELURI_COGNITIVE).join(', ')}`);
    else niv.add(it.nivel);
    if (!Number.isInteger(it.max) || it.max < 3 || it.max > 6) loc(`${c}: max trebuie să fie între 3 și 6`);
    if (!Array.isArray(it.competente) || !it.competente.length || !it.competente.every((x) => /^\d\.\d$/.test(x))) loc(`${c}: competențele lipsesc sau nu arată ca „3.1”`);
    for (const x of it.competente || []) {
      comp.add(x);
      const cunoscute = Object.keys(P.specifice).length ? P.specifice : Object.fromEntries([...P.coduri].map((k) => [k, true]));
      if (!cunoscute[x]) loc(`${c}: competența ${x} nu e în programa de ${NUME_CLASA[dinClasa(t)]}`);
    }
    if (!Array.isArray(it.lectii) || !it.lectii.length) loc(`${c}: lipsesc lecțiile`);
    for (const id of it.lectii || []) if (!P.lectii.has(id)) loc(`${c}: lecția ${id} nu există în programa de ${P.disciplina}, ${NUME_CLASA[dinClasa(t)]}`);
    if (SCRISE.includes(it.tip) && (!Number.isInteger(it.spatiu) || it.spatiu < 1 || it.spatiu > 14)) loc(`${c}: „spatiu” (rânduri pentru răspuns) între 1 și 14`);
    if (it.tip === 'alegere-multipla') {
      if (!Array.isArray(it.intrebari) || it.intrebari.length < 3 || !it.intrebari.every((q) => text(q.text) && Array.isArray(q.variante) && q.variante.length >= 3 && q.variante.length <= 4 && q.variante.every(text) && Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length)) loc(`${c}: întrebările lipsesc (text, 3–4 variante, „corect” = indicele variantei bune; cel puțin 3)`);
      else if (it.max !== it.intrebari.length) loc(`${c}: max = numărul întrebărilor (câte un punct)`);
    }
    if (it.tip === 'adevarat-fals') {
      if (!Array.isArray(it.afirmatii) || it.afirmatii.length < 3 || !it.afirmatii.every((a) => text(a.text) && typeof a.corect === 'boolean')) loc(`${c}: afirmațiile lipsesc (text + corect: true/false; cel puțin 3)`);
      else if (it.max !== it.afirmatii.length) loc(`${c}: max = numărul afirmațiilor (câte un punct)`);
    }
    if (it.tip === 'potrivire') {
      if (!Array.isArray(it.perechi) || it.perechi.length < 3 || !it.perechi.every((p) => Array.isArray(p) && p.length === 2 && p.every(text))) loc(`${c}: perechile lipsesc ([stânga, dreapta]; cel puțin 3)`);
      else if (it.max !== it.perechi.length) loc(`${c}: max = numărul perechilor (câte un punct)`);
    }
    if (it.tabel) verificaTabel(it.tabel, c, loc);
    // baremul: câte un rând pentru fiecare punctaj, de la max la 0
    const b = it.barem;
    if (!Array.isArray(b) || !b.every((r) => Number.isInteger(r.puncte) && text(r.descriere))) loc(`${c}: baremul lipsește sau e incomplet`);
    else {
      const asteptat = Array.from({ length: (it.max || 0) + 1 }, (_, k) => it.max - k);
      if (b.map((r) => r.puncte).join() !== asteptat.join()) loc(`${c}: baremul trebuie să aibă punctajele ${asteptat.join(', ')}`);
      if (it.tip === 'adevarat-fals' && Array.isArray(it.afirmatii)) {
        const scris = /^((?:[AF], )*[AF])(?=[:\s(.;]|$)/.exec(b[0].descriere)?.[1];
        const corect = it.afirmatii.map((x) => (x.corect ? 'A' : 'F')).join(', ');
        if (scris && scris !== corect) loc(`${c}: baremul scrie „${scris}”, dar răspunsurile corecte sunt ${corect}`);
      }
    }
    // descriptorii de performanță și pragurile lor (punctajul minim pentru FB, B, S; sub S = I)
    const d = it.descriptori;
    if (!d || !CALIFICATIVE.every((k) => text(d[k]))) loc(`${c}: descriptorii FB, B, S, I lipsesc`);
    const p = it.praguri;
    if (!p || ![p.FB, p.B, p.S].every(Number.isInteger)) loc(`${c}: pragurile FB, B, S lipsesc`);
    else if (!(p.FB === it.max && p.FB > p.B && p.B > p.S && p.S >= 1)) loc(`${c}: pragurile trebuie să fie FB = max > B > S ≥ 1 (are FB ${p.FB}, B ${p.B}, S ${p.S})`);
  });
  if (texte.size && ![...texte.keys()].every((id) => t.itemi?.some((it) => it.text === id))) loc('un text nu e folosit de niciun item');
  if (t.itemi?.length && comp.size < 3) loc('itemii trebuie să acopere cel puțin 3 competențe specifice');
  if (t.itemi?.length && niv.size < 3) loc('itemii trebuie să aibă toate cele trei niveluri: cunoaștere, aplicare, raționament');
  return e;
}
function verificaTabel(tb, unde, loc) {
  if (!Array.isArray(tb.cap) || !tb.cap.length || !Array.isArray(tb.randuri) || !tb.randuri.every((r) => Array.isArray(r) && r.length === tb.cap.length)) loc(`${unde}: tabelul are nevoie de „cap” și „randuri” de aceeași lungime`);
}

// ---------- testele ----------
let TESTE = null;
const fisiere = () => {
  try {
    return fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
  } catch {
    return [];
  }
};
function teste() {
  if (TESTE) return TESTE;
  TESTE = new Map();
  for (const f of fisiere()) {
    const t = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    TESTE.set(t.id, t);
  }
  return TESTE;
}
/** Toate problemele tuturor testelor (pentru teste automate și pentru cine scrie testele). */
function verificaToate() {
  const out = [];
  for (const f of fisiere()) {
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
function testul(id) {
  const t = teste().get(String(id));
  if (!t) throw new HttpError(404, 'Testul nu există.');
  return t;
}

/** Materiile clasei, fiecare cu testul ei (final sau inițial), dacă există. */
function materiiPentru(grade, fel = 'final') {
  return Object.entries(materiiFel(fel)[grade] || {}).map(([materie, nume]) => {
    const t = teste().get(`${grade}-${materie}-${fel}`);
    return { materie, nume, test: t ? { id: t.id, titlu: t.titlu, itemi: t.itemi.length, total: totalTest(t), durata: t.durata } : null };
  });
}

/** Matricea de specificații: competențele testului × nivelurile cognitive, cu itemii, punctele și ponderea fiecărei competențe. */
function matrice(t) {
  const P = programa(dinClasa(t), t.materie);
  const total = totalTest(t);
  const randuri = new Map();
  for (const it of t.itemi) {
    // punctele itemului se împart egal între competențele lui
    const parte = it.max / it.competente.length;
    for (const cod of it.competente) {
      const r = randuri.get(cod) || { cod, text: P.specifice[cod] || '', cunoastere: [], aplicare: [], rationament: [], puncte: 0 };
      if (!r[it.nivel].includes(it.nr)) r[it.nivel].push(it.nr);
      r.puncte += parte;
      randuri.set(cod, r);
    }
  }
  const rows = [...randuri.values()].sort((a, b) => a.cod.localeCompare(b.cod, 'ro', { numeric: true })).map((r) => ({ ...r, puncte: Math.round(r.puncte * 10) / 10, pondere: Math.round((100 * r.puncte) / total) }));
  const coloane = Object.fromEntries(Object.keys(NIVELURI_COGNITIVE).map((k) => {
    const its = t.itemi.filter((it) => it.nivel === k);
    const pct = its.reduce((a, it) => a + it.max, 0);
    return [k, { itemi: its.map((it) => it.nr), puncte: pct, pondere: Math.round((100 * pct) / total) }];
  }));
  return { randuri: rows, coloane, total };
}

/** Testul întreg, pentru dosar (matricea, testul, baremul cu descriptorii), cu titlurile lecțiilor și textele competențelor. */
function testPentruTipar(id) {
  const t = testul(id);
  const P = programa(dinClasa(t), t.materie);
  return {
    ...t, materie_nume: materiiFel(t.fel)[t.clasa][t.materie], clasa_nume: CLASE[t.clasa], fel_nume: FELURI[t.fel], total: totalTest(t),
    din_clasa: dinClasa(t), din_clasa_nume: NUME_CLASA[dinClasa(t)], disciplina_programa: P.disciplina,
    competente_text: Object.fromEntries([...new Set(t.itemi.flatMap((it) => it.competente))].map((c) => [c, P.specifice[c] || ''])),
    generale: P.generale, sursa_programa: P.sursa, matrice: matrice(t), niveluri_cognitive: NIVELURI_COGNITIVE,
    itemi: t.itemi.map((it) => ({ ...it, lectii: it.lectii.map((x) => ({ id: x, titlu: P.lectii.get(x)?.titlu || x })) })),
  };
}

// ---------- calificativele ----------
/** Descriptorul atins la un item, din punctaj și pragurile itemului. */
const nivelItem = (it, puncte) => (puncte == null ? null : puncte >= it.praguri.FB ? 'FB' : puncte >= it.praguri.B ? 'B' : puncte >= it.praguri.S ? 'S' : 'I');
/**
 * Calificativul propus pentru test (regula noastră; învățătorul îl confirmă sau îl schimbă): media descriptorilor atinși
 * la itemi (FB = 4, B = 3, S = 2, I = 1): de la 3,5 FB, de la 2,5 B, de la 1,5 S, sub 1,5 I. Un item fără răspuns e I.
 */
function propune(t, puncte) {
  if (!Array.isArray(puncte) || puncte.every((v) => v == null)) return null;
  const m = t.itemi.reduce((a, it, i) => a + VALOARE[nivelItem(it, puncte[i] ?? 0)], 0) / t.itemi.length;
  return m >= 3.5 ? 'FB' : m >= 2.5 ? 'B' : m >= 1.5 ? 'S' : 'I';
}
const procent = (a, b) => (b ? Math.round((100 * a) / b) : null);
/** Starea unei competențe după procentul punctelor clasei: ca la celelalte rapoarte. */
const nivelComp = (p) => (p == null ? null : p >= 75 ? 'formata' : p >= 50 ? 'in_curs' : 'de_recuperat');
const NIVELURI_COMP = { formata: 'formată', in_curs: 'în curs de formare', de_recuperat: 'de recuperat' };

// ---------- testele date clasei și punctajele ----------
db.exec(`CREATE TABLE IF NOT EXISTS ef_sesiuni (
  id          INTEGER PRIMARY KEY,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  test_id     TEXT NOT NULL,
  zi          TEXT NOT NULL,
  masuri      TEXT,                       -- măsurile scrise (sau rescrise) de învățător pentru analiza rezultatelor
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (class_id, test_id)
);
CREATE TABLE IF NOT EXISTS ef_punctaje (
  sesiune_id  INTEGER NOT NULL REFERENCES ef_sesiuni(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  absent      INTEGER NOT NULL DEFAULT 0,
  puncte      TEXT NOT NULL,              -- JSON: punctajul pe fiecare item; null = fără răspuns
  calificativ TEXT,                       -- confirmat de învățător (FB, B, S, I); null = doar propus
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

/** Testele date clasei (câte unul pe materie și fel), cu câți elevi au punctaje și câte calificative sunt confirmate. */
function sesiuni(classId) {
  return all(
    `SELECT s.id, s.test_id, s.zi, (SELECT COUNT(*) FROM ef_punctaje p WHERE p.sesiune_id = s.id AND p.absent = 0) AS trecuti,
            (SELECT COUNT(*) FROM ef_punctaje p WHERE p.sesiune_id = s.id AND p.absent = 0 AND p.calificativ IS NOT NULL) AS confirmate
     FROM ef_sesiuni s WHERE s.class_id = ? ORDER BY s.zi DESC, s.id DESC`, classId,
  ).map((s) => ({ ...s, materie: teste().get(s.test_id)?.materie || null, fel: teste().get(s.test_id)?.fel || null }));
}
function sesiunea(id, classId) {
  const s = one('SELECT * FROM ef_sesiuni WHERE id = ? AND class_id = ?', Number(id), classId);
  if (!s) throw new HttpError(404, 'Testul dat nu există.');
  return s;
}
/** Testul dat clasei: cel existent sau unul nou (un singur test final pe materie, pe an, pentru o clasă). */
function sesiuneNoua(cls, testId, zi, userId) {
  const t = testul(testId);
  if (t.clasa !== cls.grade) throw new HttpError(400, `Testul e pentru ${CLASE[t.clasa]}.`);
  const s = one('SELECT id FROM ef_sesiuni WHERE class_id = ? AND test_id = ?', cls.id, t.id);
  if (s) return { id: s.id, nou: false };
  const { lastInsertRowid } = run('INSERT INTO ef_sesiuni (class_id, test_id, zi, created_by) VALUES (?, ?, ?, ?)', cls.id, t.id, zi, userId);
  return { id: Number(lastInsertRowid), nou: true };
}

/** Punctajele și calificativele trecute de învățător: [{ student_id, absent, puncte:[…], calificativ }]. */
function salveazaPunctaje(s, lista) {
  const t = testul(s.test_id);
  const eleviClasa = new Set(elevi(s.class_id).map((x) => x.id));
  let salvate = 0;
  tx(() => {
    for (const x of (Array.isArray(lista) ? lista : []).slice(0, 200)) {
      const id = Number(x?.student_id);
      if (!eleviClasa.has(id)) continue;
      if (x.sterge) {
        run('DELETE FROM ef_punctaje WHERE sesiune_id = ? AND student_id = ?', s.id, id);
        continue;
      }
      const absent = x.absent ? 1 : 0;
      const puncte = t.itemi.map((it, i) => {
        const v = x.puncte?.[i];
        if (v === null || v === undefined || v === '') return null;
        const n = Number(v);
        if (!Number.isInteger(n) || n < 0 || n > it.max) throw new HttpError(400, `Itemul ${it.nr}: punctajul e între 0 și ${it.max}.`);
        return n;
      });
      let calificativ = x.calificativ == null || x.calificativ === '' ? null : String(x.calificativ);
      if (calificativ && !CALIFICATIVE.includes(calificativ)) throw new HttpError(400, 'Calificativul e FB, B, S sau I.');
      if (absent) calificativ = null;
      run(
        `INSERT INTO ef_punctaje (sesiune_id, student_id, absent, puncte, calificativ) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (sesiune_id, student_id) DO UPDATE SET absent = excluded.absent, puncte = excluded.puncte, calificativ = excluded.calificativ, updated_at = datetime('now')`,
        s.id, id, absent, JSON.stringify(absent ? t.itemi.map(() => null) : puncte), calificativ,
      );
      salvate++;
    }
  });
  return salvate;
}

/** Confirmă dintr-un clic calificativele propuse (doar la elevii cu punctaje și fără calificativ confirmat). */
function confirmaPropuse(s) {
  const t = testul(s.test_id);
  let n = 0;
  tx(() => {
    for (const r of all('SELECT * FROM ef_punctaje WHERE sesiune_id = ? AND absent = 0 AND calificativ IS NULL', s.id)) {
      const c = propune(t, json(r.puncte, []));
      if (!c) continue;
      run('UPDATE ef_punctaje SET calificativ = ?, updated_at = datetime(\'now\') WHERE sesiune_id = ? AND student_id = ?', c, s.id, r.student_id);
      n++;
    }
  });
  return n;
}

/** Raportul testului dat: pe elevi (punctaje, descriptori, calificativ), pe itemi, pe competențe, distribuția calificativelor. */
function raport(s) {
  const t = testul(s.test_id);
  const P = programa(dinClasa(t), t.materie);
  const randuri = new Map(all('SELECT * FROM ef_punctaje WHERE sesiune_id = ?', s.id).map((r) => [r.student_id, r]));
  const total = totalTest(t);
  const prezenti = [];
  const eleviOut = elevi(s.class_id).map((e) => {
    const r = randuri.get(e.id);
    const baza = { id: e.id, nume: numeElev(e), trecut: !!r, absent: !!r?.absent };
    if (!r || r.absent) return { ...baza, puncte: t.itemi.map(() => null), descriptori: [], propus: null, calificativ: null };
    const puncte = json(r.puncte, []);
    const obt = puncte.reduce((a, v) => a + (v || 0), 0);
    const x = {
      ...baza, puncte, obtinut: obt, total, procent: procent(obt, total),
      descriptori: t.itemi.map((it, i) => nivelItem(it, puncte[i])), propus: propune(t, puncte), calificativ: r.calificativ || null,
    };
    prezenti.push(x);
    return x;
  });
  const n = prezenti.length;
  const itemi = t.itemi.map((it, i) => {
    const v = prezenti.map((x) => x.puncte[i]);
    const niv = Object.fromEntries(CALIFICATIVE.map((k) => [k, 0]));
    for (const p of v) if (p != null) niv[nivelItem(it, p)]++;
    const suma = v.reduce((a, p) => a + (p || 0), 0);
    return {
      nr: it.nr, cerinta: it.cerinta, max: it.max, nivel: it.nivel, competente: it.competente, descriptori: niv, lipsa: v.filter((p) => p == null).length,
      procent: procent(suma, n * it.max), lectii: it.lectii.map((id) => ({ id, titlu: P.lectii.get(id)?.titlu || id })),
    };
  });
  // competențele: punctele clasei pe itemii fiecărei competențe (punctele itemului împărțite egal între competențele lui)
  const comp = new Map();
  for (const [i, it] of t.itemi.entries())
    for (const cod of it.competente) {
      const c = comp.get(cod) || { cod, text: P.specifice[cod] || '', itemi: [], ok: 0, max: 0, lectii: new Set() };
      c.itemi.push(it.nr);
      for (const x of prezenti) c.ok += (x.puncte[i] || 0) / it.competente.length;
      c.max += (n * it.max) / it.competente.length;
      for (const l of it.lectii) c.lectii.add(l);
      comp.set(cod, c);
    }
  const competente = [...comp.values()].sort((a, b) => a.cod.localeCompare(b.cod, 'ro', { numeric: true })).map((c) => {
    const p = n ? procent(c.ok, c.max) : null;
    return { cod: c.cod, text: c.text, itemi: c.itemi, procent: p, nivel: nivelComp(p), lectii: [...c.lectii].slice(0, 5).map((id) => ({ id, titlu: P.lectii.get(id)?.titlu || id })) };
  });
  // competențele generale: aceleași puncte, adunate pe prima cifră a codului (1.2 → 1)
  const gen = new Map();
  for (const c of comp.values()) {
    const k = c.cod.split('.')[0];
    const g = gen.get(k) || { cod: k, text: P.generale[k] || '', ok: 0, max: 0 };
    g.ok += c.ok;
    g.max += c.max;
    gen.set(k, g);
  }
  const generale = [...gen.values()].sort((a, b) => a.cod.localeCompare(b.cod, 'ro', { numeric: true })).map((g) => {
    const p = n ? procent(g.ok, g.max) : null;
    return { cod: g.cod, text: g.text, procent: p, nivel: nivelComp(p) };
  });
  const distributie = (camp) => {
    const d = Object.fromEntries(CALIFICATIVE.map((k) => [k, 0]));
    for (const x of prezenti) if (x[camp]) d[x[camp]]++;
    return d;
  };
  const confirmate = prezenti.filter((x) => x.calificativ).length;
  return {
    sesiune: { id: s.id, zi: s.zi, test_id: t.id },
    test: { id: t.id, titlu: t.titlu, materie: t.materie, materie_nume: materiiFel(t.fel)[t.clasa][t.materie], clasa: CLASE[t.clasa], fel: t.fel, fel_nume: FELURI[t.fel], total, durata: t.durata },
    inscrisi: eleviOut.length, prezenti: n, absenti: eleviOut.filter((x) => x.absent).length, netrecuti: eleviOut.filter((x) => !x.trecut).length,
    media: n ? Math.round(prezenti.reduce((a, x) => a + x.procent, 0) / n) : null,
    propuse: distributie('propus'), confirmate_dist: distributie('calificativ'), confirmate, toate_confirmate: n > 0 && confirmate === n,
    itemi, competente, generale, niveluri_comp: NIVELURI_COMP, elevi: eleviOut,
    din_clasa: NUME_CLASA[dinClasa(t)],
    remediala: t.fel === 'initial' ? remediala(s, t, prezenti) : null,
    masuri: s.masuri || null, ciorna_masuri: ciornaMasuri(t, { prezenti: n, itemi, competente, elevi: prezenti }),
  };
}

const lista = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} și ${xs.at(-1)}`);
/**
 * Ciorna măsurilor pentru analiza rezultatelor, după reguli fixe (învățătorul o rescrie cum dorește):
 * competențele sub 50% → recuperare cu toată clasa; elevii cu I/S → lucru diferențiat; elevii cu FB → aprofundare;
 * itemii sub 50% → reluați la începutul anului următor.
 */
function ciornaMasuri(t, r) {
  if (!r.prezenti) return '';
  const calif = (x) => x.calificativ || x.propus;
  const nI = r.elevi.filter((x) => calif(x) === 'I').length;
  const nS = r.elevi.filter((x) => calif(x) === 'S').length;
  const nFB = r.elevi.filter((x) => calif(x) === 'FB').length;
  const slabe = r.competente.filter((c) => c.nivel === 'de_recuperat');
  const inCurs = r.competente.filter((c) => c.nivel === 'in_curs');
  const itemiSlabi = r.itemi.filter((x) => x.procent != null && x.procent < 50).sort((a, b) => a.procent - b.procent);
  const out = [];
  if (slabe.length)
    out.push(`Recuperare cu toată clasa pentru competențele ${lista(slabe.map((c) => c.cod))}, la care clasa a obținut sub 50% din puncte: reluarea lecțiilor ${lista(slabe.flatMap((c) => c.lectii.slice(0, 2).map((l) => `„${l.titlu}”`)).filter((v, i, a) => a.indexOf(v) === i).slice(0, 5))}, cu exerciții scurte la începutul orelor.`);
  if (inCurs.length) out.push(`Consolidare pentru competențele ${lista(inCurs.map((c) => c.cod))} (între 50% și 74%): fișe de lucru și exerciții în aplicație, câte puțin în fiecare săptămână.`);
  const initial = t.fel === 'initial';
  const ir = initial && ['romana', 'matematica'].includes(t.materie);
  if (nI + nS)
    out.push(initial
      ? `Lucru diferențiat cu ${nI + nS} ${nI + nS === 1 ? 'elev' : 'elevi'} cu calificativul S sau I: recapitularea conținuturilor de anul trecut în primele săptămâni, sarcini pe pași, cu sprijin${ir ? '; elevii cu I sunt propuși pentru grupele de învățare remedială' : ''}; informarea părinților la prima ședință.`
      : `Lucru diferențiat cu ${nI + nS} ${nI + nS === 1 ? 'elev' : 'elevi'} cu calificativul S sau I: sarcini pe pași, cu sprijin, și teme de recuperare personalizate; informarea părinților la ședința de la sfârșitul anului.`);
  if (nFB) out.push(`Aprofundare pentru ${nFB} ${nFB === 1 ? 'elev' : 'elevi'} cu calificativul FB: probleme și texte cu grad mai mare de dificultate, concursuri școlare.`);
  if (itemiSlabi.length)
    out.push(initial
      ? `Itemii ${lista(itemiSlabi.map((x) => String(x.nr)))} au avut cele mai slabe rezultate: conținuturile lor se reiau la începutul unităților de învățare care se sprijină pe ele.`
      : `Itemii ${lista(itemiSlabi.map((x) => String(x.nr)))} au avut cele mai slabe rezultate: conținuturile lor se verifică la evaluarea inițială din anul următor.`);
  if (!out.length) out.push('Rezultatele sunt bune la toate competențele: continuarea activităților obișnuite și sarcini de aprofundare pentru elevii care lucrează mai repede.');
  return out.map((x, i) => `${i + 1}. ${x}`).join('\n');
}

/**
 * Legătura cu învățarea remedială (doar la evaluarea inițială, la română și matematică): elevii cu S sau I și dacă sunt deja
 * într-o grupă ÎR a clasei pentru materia testului. Cei cu I sunt propuși pentru grupe; decizia e a învățătorului.
 */
function remediala(s, t, prezenti) {
  if (!['romana', 'matematica'].includes(t.materie)) return null;
  const inGrupe = new Set();
  for (const g of all("SELECT elevi FROM ir_grupe WHERE class_id = ? AND active = 1 AND materie IN (?, 'ambele')", s.class_id, t.materie))
    for (const id of json(g.elevi, [])) inGrupe.add(Number(id));
  const elevi = prezenti
    .map((x) => ({ id: x.id, nume: x.nume, calificativ: x.calificativ || x.propus, in_grupa: inGrupe.has(x.id) }))
    .filter((x) => x.calificativ === 'I' || x.calificativ === 'S')
    .sort((a, b) => (a.calificativ === b.calificativ ? a.nume.localeCompare(b.nume, 'ro') : a.calificativ === 'I' ? -1 : 1));
  return { materie: t.materie, elevi, propusi: elevi.filter((x) => x.calificativ === 'I').length, in_grupe: elevi.filter((x) => x.in_grupa).length };
}

const norm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
/**
 * Comparația evaluare inițială – evaluare finală pentru o clasă și o materie (același an școlar = aceeași clasă):
 * media, calificativele, câți elevi au urcat / au rămas / au coborât și, când programele de anul trecut și de anul acesta au
 * aceleași competențe generale, procentul pe fiecare competență generală. Null dacă lipsește unul dintre teste.
 */
function comparatie(cls, materie) {
  const rap = (fel) => {
    const s = one('SELECT * FROM ef_sesiuni WHERE class_id = ? AND test_id = ?', cls.id, `${cls.grade}-${materie}-${fel}`);
    if (!s) return null;
    const r = raport(s);
    return r.prezenti ? r : null;
  };
  const ri = rap('initial');
  const rf = rap('final');
  if (!ri || !rf) return null;
  const calif = (x) => x.calificativ || x.propus;
  const ini = new Map(ri.elevi.filter((x) => x.trecut && !x.absent).map((x) => [x.id, calif(x)]));
  const elevi = { comparati: 0, au_urcat: 0, la_fel: 0, au_coborat: 0 };
  for (const x of rf.elevi) {
    if (!x.trecut || x.absent || !ini.has(x.id)) continue;
    const a = VALOARE[ini.get(x.id)];
    const b = VALOARE[calif(x)];
    if (!a || !b) continue;
    elevi.comparati++;
    elevi[b > a ? 'au_urcat' : b < a ? 'au_coborat' : 'la_fel']++;
  }
  const Pi = programa(cls.grade - 1, materie);
  const Pf = programa(cls.grade, materie);
  const aceleasi = Object.keys(Pf.generale).length > 0 && Object.keys(Pf.generale).every((k) => norm(Pf.generale[k]) === norm(Pi.generale[k]));
  const gi = new Map(ri.generale.map((g) => [g.cod, g]));
  const generale = aceleasi
    ? rf.generale.filter((g) => gi.has(g.cod)).map((g) => ({ cod: g.cod, text: g.text, initial: gi.get(g.cod).procent, final: g.procent }))
    : null;
  const parte = (r) => ({ zi: r.sesiune.zi, sesiune_id: r.sesiune.id, prezenti: r.prezenti, media: r.media, distributie: r.toate_confirmate ? r.confirmate_dist : r.propuse, doar_propuse: !r.toate_confirmate });
  return {
    materie, materie_nume: MATERII[cls.grade]?.[materie] || materie, initial: parte(ri), final: parte(rf), elevi, generale,
    nota: aceleasi ? null : `Programa se schimbă între ${NUME_CLASA[cls.grade - 1]} și ${NUME_CLASA[cls.grade]}: comparăm media și calificativele, nu competențele.`,
  };
}

function salveazaMasuri(s, txt) {
  const v = typeof txt === 'string' ? txt.trim().slice(0, 4000) : '';
  run('UPDATE ef_sesiuni SET masuri = ? WHERE id = ?', v || null, s.id);
}

module.exports = {
  MATERII, MATERII_INITIAL, NUME_CLASA, dinClasa, comparatie, CLASE, FELURI, TIPURI, NIVELURI_COGNITIVE, CALIFICATIVE, NUME_CALIF, NIVELURI_COMP,
  programa, probleme, verificaToate, teste, testul, totalTest, materiiPentru, matrice, testPentruTipar,
  nivelItem, propune, sesiuni, sesiunea, sesiuneNoua, salveazaPunctaje, confirmaPropuse, raport, ciornaMasuri, salveazaMasuri,
};
