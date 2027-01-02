'use strict';
// Temele pentru acasă (link/cod pentru elevi) și pagina părinților (link secret per elev).
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { className, licenseState, withProgress, progress, displayNames } = require('../domain');
const { str, int, oneOf, date } = require('../validate');
const { SUBJECTS, rowOut } = require('../questions');
const answers = require('../answers');
const { getGame } = require('../games');
const S = require('../stickers');
const QRCode = require('qrcode');
const recap = require('../recap');

// lecțiile din catalog: „2-matematica-…” la clasele I–IV, „cp-…” la clasa pregătitoare
const LECTIE = /^(?:[0-4]-[a-z]+-[a-z0-9-]{1,60}|cp-[a-z0-9-]{1,60})$/;
const MATERII = Object.keys(SUBJECTS);
const MAX_INCERCARI = 20;
// fără litere care se confundă (0/O, 1/I/L)
const ALFABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function codNou() {
  for (;;) {
    const bytes = crypto.randomBytes(7);
    const cod = [...bytes].map((b) => ALFABET[b % ALFABET.length]).join('');
    if (!one('SELECT 1 FROM homework WHERE code = ?', cod)) return cod;
  }
}
const azi = () => new Date().toISOString().slice(0, 10);
const licentaOk = (orgId) => ['activa', 'expira_curand'].includes(licenseState(orgId).status);

/** Biletul de ieșire: puțin XP, doar pentru participare (nu contează câte sunt corecte). */
const RECOMPENSA_BILET = { xp: 10, coins: 1 };
/** Testul de unitate: tot pentru participare (nota o dă învățătorul, nu jocul). */
const RECOMPENSA_TEST = { xp: 25, coins: 3 };
/** Biletul și testul de unitate: aceleași întrebări pentru toți, trimise o singură dată. */
const cuIntrebariFixe = (kind) => kind === 'bilet' || kind === 'test';
const FEEDBACK = ['bine', 'aproape', 'greu'];
const json = (v, implicit) => {
  try {
    return v ? JSON.parse(v) : implicit;
  } catch {
    return implicit;
  }
};

/** Detaliile unei încercări: întrebarea, ce a ales elevul, răspunsul corect (pentru învățător). */
const txt = (v, max) => (v == null ? '' : String(v)).replace(/\s+/g, ' ').trim().slice(0, max);
function detaliiIncercare(lista) {
  return JSON.stringify((Array.isArray(lista) ? lista : []).slice(0, 40).filter((a) => a && typeof a === 'object' && a.prompt).map((a) => ({ p: txt(a.prompt, 300), a: txt(a.answer, 160), ales: a.ales == null ? null : txt(a.ales, 160), ok: a.correct === true || a.correct === 1 })));
}
const salveazaIncercare = (h, s, kind, correct, total, lista) =>
  run('INSERT INTO homework_attempts (homework_id, student_id, kind, correct, total, details) VALUES (?, ?, ?, ?, ?, ?)', h.id, s.id, kind, correct, total, detaliiIncercare(lista));

/** XP și bănuți pentru tema făcută (doar prima dată). */
function recompensaTema(correct) {
  const c = Math.max(0, Math.min(30, Number(correct) || 0));
  return { xp: 15 + 5 * c, coins: 2 + Math.floor(c / 2) };
}

function temaOut(h) {
  const expirat = h.closes_at && h.closes_at < new Date().toISOString();
  return {
    kind: h.kind || 'tema',
    show_answers: !!h.show_answers,
    feedback: !!h.feedback,
    only_students: json(h.only_students, []),
    options: json(h.options, {}),
    recall: !!h.recall,
    closes_at: h.closes_at || null,
    id: h.id,
    code: h.code,
    title: h.title,
    grade: h.grade,
    lessons: JSON.parse(h.lessons),
    subjects: JSON.parse(h.subjects),
    level: h.level,
    count: h.count,
    due_on: h.due_on,
    active: !!h.active,
    created_at: h.created_at,
    closed: !h.active || !!expirat || !!(h.due_on && h.due_on < azi()),
  };
}

/** Fișa cu variante A/B și nume tipărite: varianta fiecărui elev (A, B, A, B… după prenume). */
function variantaElevi(h, elevi) {
  const o = json(h.options, {});
  const doar = new Set(json(h.only_students, []));
  const lista = elevi.filter((s) => !doar.size || doar.has(s.id)).sort((a, b) => a.first_name.localeCompare(b.first_name, 'ro') || a.last_name.localeCompare(b.last_name, 'ro') || a.id - b.id);
  return new Map(lista.map((s, i) => [s.id, o.variante === 2 && i % 2 ? 'B' : 'A']));
}

function getTema(id) {
  const h = one('SELECT * FROM homework WHERE id = ?', Number(id));
  if (!h) throw new HttpError(404, 'Tema nu există.');
  return h;
}

// ---------- pentru profesori ----------
const prof = express.Router();
prof.use(requireUser);

prof.get('/classes/:id/homework', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n;
  const rows = all(
    `SELECT h.*, u.name AS author, (SELECT COUNT(*) FROM homework_results r JOIN students s ON s.id = r.student_id AND s.active = 1 AND s.class_id = h.class_id WHERE r.homework_id = h.id) AS done,
       (SELECT ROUND(AVG(100.0 * r.best_correct / MAX(1, r.total))) FROM homework_results r WHERE r.homework_id = h.id) AS procent
     FROM homework h LEFT JOIN users u ON u.id = h.created_by WHERE h.class_id = ? AND h.kind = 'tema' ORDER BY h.id DESC LIMIT 50`,
    cls.id,
  ).map((h) => ({ ...temaOut(h), author: h.author, done: h.done, procent: h.procent ?? null }));
  // noutăți: cine a refăcut tema sau a reparat greșelile în ultimele 7 zile (ex. „8/10 prima dată, apoi 2/2”)
  const noutati = all(
    `SELECT a.homework_id, a.student_id, h.title, s.first_name, s.last_name, MAX(a.created_at) AS cand,
       json_group_array(json_object('kind', a.kind, 'correct', a.correct, 'total', a.total)) AS lista
     FROM homework_attempts a JOIN homework h ON h.id = a.homework_id JOIN students s ON s.id = a.student_id AND s.active = 1
     WHERE h.class_id = ? AND h.kind = 'tema'
     GROUP BY a.homework_id, a.student_id HAVING COUNT(*) >= 2 AND MAX(a.created_at) >= datetime('now', '-7 days')
     ORDER BY cand DESC LIMIT 12`,
    cls.id,
  ).map((r) => ({ homework_id: r.homework_id, student_id: r.student_id, title: r.title, name: `${r.first_name} ${r.last_name}`.trim(), cand: r.cand, incercari: json(r.lista, []) }));
  res.json({ homework: rows, students: elevi, noutati });
});

/** Învățătorul vede, schimbă, adaugă sau șterge întrebările temei. */
prof.put('/homework/:id/intrebari', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls); // tema altui profesor o schimbă doar învățătorul clasei
  if (h.kind !== 'tema') throw new HttpError(400, 'Doar întrebările temelor se pot schimba aici.');
  const lista = (Array.isArray(req.body?.questions) ? req.body.questions : []).map((q) => answers.exercitiu({ ...q, potrivire: undefined }));
  if (lista.some((x) => !x)) throw new HttpError(400, 'O întrebare nu este completă: are nevoie de enunț, răspunsul corect și cel puțin o variantă greșită.');
  if (lista.length < 1 || lista.length > 30) throw new HttpError(400, 'Tema trebuie să aibă între 1 și 30 de întrebări.');
  const out = lista.map((x) => JSON.parse(x));
  run('UPDATE homework SET fixed = ?, count = ? WHERE id = ?', JSON.stringify(out), out.length, h.id);
  log(req.user.id, cls.org_id, 'temă modificată', { tema: h.title, intrebari: out.length });
  res.json({ questions: out });
});

prof.post('/classes/:id/homework', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  const b = req.body || {};
  const lessons = [...new Set(Array.isArray(b.lessons) ? b.lessons.map(String) : [])];
  if (lessons.length > (b.kind === 'test' ? 40 : 12) || lessons.some((l) => !LECTIE.test(l))) throw new HttpError(400, 'Lecțiile alese nu sunt valide.');
  const subjects = [...new Set(Array.isArray(b.subjects) ? b.subjects.map(String) : [])];
  if (subjects.some((s) => !MATERII.includes(s))) throw new HttpError(400, 'Materiile alese nu sunt valide.');
  if (!lessons.length && !subjects.length && b.kind !== 'test') throw new HttpError(400, 'Alegeți cel puțin o lecție sau o materie.');
  const grade = cls.grade >= 0 && cls.grade <= 4 ? cls.grade : int(b.grade, 'Clasa', { min: 1, max: 4 }); // 0 = clasa pregătitoare
  const kind = oneOf(b.kind || 'tema', 'Tipul', ['tema', 'bilet', 'fisa', 'test']);
  const bilet = kind === 'bilet';
  const fisa = kind === 'fisa';
  const test = kind === 'test';
  // testul de unitate: lecțiile unei unități din catalog, pentru clasa aceasta
  let unitate = null;
  if (test) {
    const C = require('../catalog').catalog();
    unitate = String(b.unitate || '');
    const din = C.unitati.get(unitate) || require('../pachete-sezon').lectiiUnitate(unitate); // și 🗓️ pachetele de sezon
    if (!din || !unitate.startsWith(`${grade}|`)) throw new HttpError(400, 'Alegeți o unitate a clasei.');
    lessons.splice(0, lessons.length, ...din.filter((id) => !lessons.length || lessons.includes(id)));
  }
  // încălzirea de recapitulare = un bilet cu 5 întrebări din lecțiile de reluat
  const eRecap = bilet && b.recap === true;
  if (eRecap && !lessons.length) throw new HttpError(400, 'Alegeți lecțiile de recapitulat.');
  const count = test ? oneOf(Number(b.count) || 10, 'Numărul de întrebări', [10, 15, 20]) : eRecap ? 5 : bilet ? oneOf(Number(b.count) || 3, 'Numărul de întrebări', [3, 5]) : fisa ? oneOf(Number(b.count) || 10, 'Numărul de exerciții', [6, 10, 15, 20]) : oneOf(Number(b.count) || 10, 'Numărul de întrebări', [5, 10, 15, 20]);
  const o = b.options || {};
  const options = fisa
    ? {
        variante: oneOf(Number(o.variante) || 1, 'Numărul de variante', [1, 2]),
        tip: oneOf(o.tip || 'variante', 'Tipul exercițiilor', ['variante', 'scris', 'amestecat']),
        nume: o.nume !== false,
        raspunsuri: o.raspunsuri !== false,
        reflectie: o.reflectie === true,
        // online: fiecare elev își completează fișa (varianta lui) pe tabletă, cu codul fișei; se corectează singură
        online: o.online !== false,
        rezultate: o.rezultate === true || o.online !== false,
      }
    : eRecap
      ? { recap: true }
      : test
        ? { unitate, subject: unitate.split('|')[1] }
        : {};
  const level = oneOf(b.level || 'normal', 'Nivelul', ['normal', 'recapitulare']);
  const due = kind === 'tema' && b.due_on ? date(b.due_on, 'Termen') : null;
  if (due && due < azi()) throw new HttpError(400, 'Termenul nu poate fi în trecut.');
  const title = str(b.title, bilet ? 'Titlul biletului' : fisa ? 'Titlul fișei' : test ? 'Titlul testului' : 'Titlul temei', { max: 80 });
  // după câte minute se închide singur biletul (0 = îl închide învățătorul)
  const minute = bilet ? oneOf(b.close_minutes == null ? 30 : Number(b.close_minutes), 'Închiderea biletului', [0, 10, 15, 20, 30, 45, 60]) : 0;
  // tema doar pentru unii elevi (ex. cei care au greșit la biletul de ieșire)
  const ids = [...new Set((Array.isArray(b.only_students) ? b.only_students : []).map(Number))];
  const doar = ids.length ? all(`SELECT id FROM students WHERE class_id = ? AND active = 1 AND id IN (${ids.map(() => '?').join(',')})`, cls.id, ...ids).map((x) => x.id) : [];
  if (ids.length && doar.length !== ids.length) throw new HttpError(400, 'Unii elevi aleși nu sunt în această clasă.');
  if (kind === 'tema' && one("SELECT COUNT(*) AS n FROM homework WHERE class_id = ? AND active = 1 AND kind = 'tema'", cls.id).n >= 30) throw new HttpError(409, 'Clasa are deja 30 de teme deschise. Închide-le pe cele vechi.');
  // un singur bilet deschis pe clasă (și o singură recapitulare)
  if (bilet) run("UPDATE homework SET active = 0 WHERE class_id = ? AND kind = 'bilet' AND active = 1 AND COALESCE(json_extract(options, '$.recap'), 0) = ?", cls.id, eRecap ? 1 : 0);
  const code = codNou();
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, due_on, kind, show_answers, feedback, only_students, closes_at, options) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    cls.org_id,
    cls.id,
    req.user.id,
    code,
    title,
    grade,
    JSON.stringify(lessons),
    JSON.stringify(subjects),
    level,
    count,
    due,
    kind,
    b.show_answers === false || (test && b.show_answers !== true) ? 0 : 1, // la test, răspunsurile se arată doar dacă vrea învățătorul
    bilet && !eRecap && b.feedback !== false ? 1 : 0,
    JSON.stringify(doar),
    bilet && minute ? new Date(Date.now() + minute * 60_000).toISOString() : null,
    JSON.stringify(options),
  );
  if (!eRecap && !test) recap.porneste(cls.id, lessons);
  log(req.user.id, cls.org_id, eRecap ? 'recapitulare' : bilet ? 'bilet de ieșire' : fisa ? 'fișă de lucru' : test ? 'test de unitate' : 'temă creată', { [kind]: title, clasa: className(cls) });
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

prof.get('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  const rez = new Map(all('SELECT * FROM homework_results WHERE homework_id = ?', h.id).map((r) => [r.student_id, r]));
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id).map(withProgress);
  const grele = all(
    `SELECT prompt, answer, COUNT(*) AS total, SUM(1 - correct) AS gresite FROM answers WHERE homework_id = ?
     GROUP BY cheie HAVING gresite >= 1 ORDER BY gresite DESC, total DESC LIMIT 8`,
    h.id,
  );
  const out = (r) => (r ? { ...r, choices: json(r.choices, null) } : null);
  res.json({
    homework: temaOut(h),
    class: { id: cls.id, name: className(cls), grade: cls.grade },
    students: (() => {
      const v = h.kind === 'fisa' ? variantaElevi(h, elevi) : new Map();
      return elevi.map((s) => ({ ...s, result: out(rez.get(s.id)), varianta: v.get(s.id) }));
    })(),
    grele,
    questions: json(h.fixed, null) ?? undefined,
    incercari: all('SELECT id, student_id, kind, correct, total, details, created_at FROM homework_attempts WHERE homework_id = ? ORDER BY id', h.id).map((a) => ({ ...a, details: json(a.details, []) })),
  });
});

/** Biletele de ieșire ale clasei: rezumatul fiecăruia și elevii care au avut des nevoie de ajutor. */
prof.get('/classes/:id/bilete', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const bilete = all("SELECT * FROM homework WHERE class_id = ? AND kind = 'bilet' AND json_extract(options, '$.recap') IS NULL ORDER BY id DESC LIMIT 30", cls.id);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1', cls.id);
  const activi = new Set(elevi.map((s) => s.id));
  const ajutor = new Map(); // elev -> de câte ori a fost „roșu” în ultimele 5 bilete
  const lista = bilete.map((h, i) => {
    const rez = all('SELECT student_id, correct, total, feedback FROM homework_results WHERE homework_id = ?', h.id).filter((r) => activi.has(r.student_id));
    const grup = { verde: 0, galben: 0, rosu: 0 };
    const fb = { bine: 0, aproape: 0, greu: 0 };
    for (const r of rez) {
      const p = r.total ? r.correct / r.total : 0;
      const g = p >= 1 ? 'verde' : p >= 0.6 ? 'galben' : 'rosu';
      grup[g]++;
      if (r.feedback in fb) fb[r.feedback]++;
      if (g === 'rosu' && i < 5) ajutor.set(r.student_id, (ajutor.get(r.student_id) || 0) + 1);
    }
    const t = temaOut(h);
    return { id: t.id, code: t.code, title: t.title, lessons: t.lessons, subjects: t.subjects, created_at: t.created_at, closed: t.closed, recall: t.recall, count: t.count, raspunsuri: rez.length, grup, feedback: fb };
  });
  const nume = new Map(elevi.map((s) => [s.id, s]));
  const deUrmarit = [...ajutor].filter(([, n]) => n >= 2).map(([id, n]) => ({ ...withProgress(nume.get(id)), ori: n })).sort((a, b) => b.ori - a.ori);
  res.json({ bilete: lista, deUrmarit, elevi: elevi.length });
});

/** Recapitularea: lecțiile de reluat azi, cele care urmează și încălzirea în curs. */
prof.get('/classes/:id/recapitulare', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const zi = recap.azi();
  const toate = recap.lista(cls.id);
  const h = one(
    "SELECT * FROM homework WHERE class_id = ? AND kind = 'bilet' AND json_extract(options, '$.recap') = 1 AND json_extract(options, '$.incheiat') IS NULL AND created_at >= datetime('now', '-3 days') ORDER BY id DESC LIMIT 1",
    cls.id,
  );
  const inCurs = h ? { ...temaOut(h), raspunsuri: one('SELECT COUNT(*) AS n FROM homework_results WHERE homework_id = ?', h.id).n } : null;
  res.json({
    azi: zi,
    deReluat: toate.filter((r) => r.due_on && r.due_on <= zi),
    urmeaza: toate.filter((r) => r.due_on && r.due_on > zi).slice(0, 8),
    invatate: toate.filter((r) => r.step >= recap.GATA).length,
    total: toate.length,
    inCurs,
    intervale: recap.INTERVALE,
  });
});

/** „Am predat azi lecția…”: calendarul lecției începe de azi. */
prof.post('/classes/:id/recapitulare/predat', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const lessons = [...new Set(Array.isArray(req.body?.lessons) ? req.body.lessons.map(String) : [])];
  if (!lessons.length || lessons.length > 20 || lessons.some((l) => !LECTIE.test(l))) throw new HttpError(400, 'Alegeți lecțiile predate azi.');
  res.json({ puse: recap.porneste(cls.id, lessons, { manual: true }) });
});

/** Mâine / sări peste / scoate din calendar. */
prof.post('/classes/:id/recapitulare/amana', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const lesson = String(req.body?.lesson || '');
  const cum = oneOf(req.body?.cum, 'Acțiunea', ['maine', 'sari', 'scoate']);
  const r = one('SELECT * FROM recaps WHERE class_id = ? AND lesson = ?', cls.id, lesson);
  if (!r) throw new HttpError(404, 'Lecția nu este în calendarul de recapitulare.');
  if (cum === 'scoate') run('DELETE FROM recaps WHERE id = ?', r.id);
  else if (cum === 'maine') run('UPDATE recaps SET due_on = ? WHERE id = ?', recap.plus(recap.azi(), 1), r.id);
  else recap.aplica(cls.id, lesson, 'sari');
  res.json({ ok: true });
});

/** Gata încălzirea: din răspunsurile elevilor (tablete) sau din ce spune învățătorul (tablă). */
prof.post('/classes/:id/recapitulare/incheie', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const h = getTema(req.body?.homework_id);
  const t = temaOut(h);
  if (h.class_id !== cls.id || !t.options.recap) throw new HttpError(400, 'Nu este o recapitulare a acestei clase.');
  const dat = req.body?.rezultat == null ? null : oneOf(req.body.rezultat, 'Rezultatul', recap.REZULTATE);
  let general = dat;
  const peLectii = new Map();
  if (!dat) {
    const rez = all('SELECT correct, total FROM homework_results WHERE homework_id = ? AND total > 0', h.id);
    if (!rez.length) throw new HttpError(409, 'Niciun elev nu a răspuns încă. Spuneți dumneavoastră cum a mers.');
    general = recap.rezultatDin(rez.reduce((a, r) => a + r.correct / r.total, 0) / rez.length);
    for (const r of all('SELECT lesson, AVG(correct) AS p, COUNT(*) AS n FROM answers WHERE homework_id = ? AND lesson IS NOT NULL GROUP BY lesson', h.id)) if (r.n >= 3) peLectii.set(r.lesson, recap.rezultatDin(r.p));
  }
  const out = tx(() => {
    const o = t.lessons.map((l) => recap.aplica(cls.id, l, peLectii.get(l) || general)).filter(Boolean);
    run('UPDATE homework SET active = 0, options = ? WHERE id = ?', JSON.stringify({ ...t.options, incheiat: true, rezultat: general }), h.id);
    return o;
  });
  res.json({ rezultat: general, lectii: out });
});

/** Fișele de lucru ale clasei. */
prof.get('/classes/:id/fise', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n;
  const fise = all(
    `SELECT h.*, (SELECT COUNT(*) FROM homework_results r WHERE r.homework_id = h.id) AS trecute,
       (SELECT ROUND(AVG(100.0 * r.correct / MAX(1, r.total))) FROM homework_results r WHERE r.homework_id = h.id) AS procent
     FROM homework h WHERE h.class_id = ? AND h.kind = 'fisa' ORDER BY h.id DESC LIMIT 30`,
    cls.id,
  ).map((h) => ({ ...temaOut(h), trecute: h.trecute, procent: h.procent ?? null }));
  res.json({ fise, elevi });
});

/** Alte exerciții pe fișă (doar cât timp nu s-au trecut rezultate). */
prof.post('/homework/:id/regenereaza', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls);
  if (h.kind !== 'fisa') throw new HttpError(400, 'Doar fișele se pot regenera.');
  if (one('SELECT 1 FROM homework_results WHERE homework_id = ?', h.id)) throw new HttpError(409, 'Ați trecut deja rezultate pe această fișă. Faceți o fișă nouă.');
  run('UPDATE homework SET fixed = NULL WHERE id = ?', h.id);
  res.json({ ok: true });
});

/** Rezultatele de pe fișe: pentru fiecare elev, varianta și ✓ / ✗ la fiecare exercițiu. */
prof.post('/homework/:id/fisa-rezultate', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls);
  if (h.kind !== 'fisa') throw new HttpError(400, 'Nu este o fișă de lucru.');
  const variante = json(h.fixed, null);
  if (!variante) throw new HttpError(409, 'Exercițiile fișei nu sunt pregătite.');
  const lista = Array.isArray(req.body?.rezultate) ? req.body.rezultate.slice(0, 200) : [];
  let salvate = 0;
  tx(() => {
    for (const x of lista) {
      const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(x?.student_id), cls.id);
      if (!s) continue;
      const v = variante[x.varianta] ? x.varianta : 'A';
      const qs = variante[v];
      const corecte = qs.map((_, i) => (x.corecte?.[i] === true ? true : x.corecte?.[i] === false ? false : null));
      const fb = FEEDBACK.includes(x.feedback) ? x.feedback : null;
      run('DELETE FROM answers WHERE homework_id = ? AND student_id = ?', h.id, s.id);
      if (corecte.every((c) => c == null)) {
        run('DELETE FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
        continue;
      }
      const randuri = qs.flatMap((q, i) => (corecte[i] == null ? [] : [{ subject: q.subject, topic: q.topic, lesson: q.lectie, prompt: q.visual ? `${q.visual} · ${q.prompt}` : q.prompt, answer: q.choices[q.correctIndex], correct: corecte[i], ...(corecte[i] ? {} : { ex: q }) }]));
      answers.salveaza({ orgId: h.org_id, classId: h.class_id, studentId: s.id, homeworkId: h.id }, randuri);
      const ok = corecte.filter((c) => c === true).length;
      const total = corecte.filter((c) => c != null).length;
      const vechi = one('SELECT choices FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
      const deLa = json(vechi?.choices, {}) || {};
      // ce a scris / ales elevul online rămâne (învățătorul schimbă doar ✓ / ✗)
      const stare = JSON.stringify({ ...(deLa.online && deLa.varianta === v ? { online: true, raspunsuri: deLa.raspunsuri, reflectie: deLa.reflectie } : {}), varianta: v, corecte });
      if (vechi) {
        run("UPDATE homework_results SET correct = ?, total = ?, best_correct = ?, choices = ?, feedback = ?, last_at = datetime('now') WHERE homework_id = ? AND student_id = ?", ok, total, ok, stare, fb, h.id, s.id);
      } else {
        run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins, choices, feedback) VALUES (?, ?, ?, ?, ?, 1, 0, 0, ?, ?)', h.id, s.id, ok, total, ok, stare, fb);
      }
      salvate++;
    }
  });
  res.json({ ok: true, salvate });
});

/** Varianta pe hârtie: învățătorul trece ce a încercuit fiecare elev pe bilețel. */
prof.post('/homework/:id/hartie', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls);
  if (!cuIntrebariFixe(h.kind)) throw new HttpError(400, 'Doar biletele de ieșire și testele au variantă pe hârtie.');
  const intrebari = json(h.fixed, null);
  if (!intrebari) throw new HttpError(409, 'Întrebările biletului nu sunt încă pregătite. Deschideți bilețelele sau proiecția și încercați din nou.');
  const lista = Array.isArray(req.body?.rezultate) ? req.body.rezultate.slice(0, 200) : [];
  let salvate = 0;
  tx(() => {
    for (const x of lista) {
      const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(x?.student_id), cls.id);
      if (!s) continue;
      const alegeri = intrebari.map((q, i) => {
        const v = x.choices?.[i];
        return Number.isInteger(v) && v >= 0 && v < q.choices.length ? v : null;
      });
      const fb = FEEDBACK.includes(x.feedback) ? x.feedback : null;
      run('DELETE FROM answers WHERE homework_id = ? AND student_id = ?', h.id, s.id);
      if (alegeri.every((v) => v == null)) {
        run('DELETE FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
        continue;
      }
      salveazaBilet(h, s, intrebari, alegeri, fb, { suprascrie: true });
      salvate++;
    }
  });
  res.json({ ok: true, salvate });
});

prof.put('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls); // ca la ștergere
  const b = req.body || {};
  const active = b.active === undefined ? h.active : b.active ? 1 : 0;
  const due = b.due_on === undefined ? h.due_on : b.due_on ? date(b.due_on, 'Termen') : null;
  const recall = b.recall === undefined ? h.recall : b.recall ? 1 : 0;
  // biletul redeschis primește din nou tot atâtea minute câte avea la început
  const expirat = h.closes_at && h.closes_at < new Date().toISOString();
  let closes = h.closes_at;
  if (h.kind === 'bilet' && b.active && (!h.active || expirat) && h.closes_at) {
    const durata = Math.max(5 * 60_000, Date.parse(h.closes_at) - Date.parse(`${h.created_at.replace(' ', 'T')}Z`));
    closes = new Date(Date.now() + durata).toISOString();
  }
  run('UPDATE homework SET active = ?, due_on = ?, recall = ?, closes_at = ? WHERE id = ?', active, due, recall, closes, h.id);
  res.json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', h.id)) });
});

prof.delete('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls);
  tx(() => {
    run('UPDATE answers SET homework_id = NULL WHERE homework_id = ?', h.id);
    run('DELETE FROM homework WHERE id = ?', h.id);
  });
  res.json({ ok: true });
});

/** Linkul pentru părinți: unul per elev, se poate schimba (linkul vechi nu mai merge). */
prof.post('/students/:id/parent-link', (req, res) => {
  const s = one('SELECT * FROM students WHERE id = ? AND active = 1', Number(req.params.id));
  if (!s || !s.class_id) throw new HttpError(404, 'Elevul nu există.');
  const cls = getClassOr404(s.class_id);
  requireClassAccess(req.user, cls);
  // un link nou îl face pe cel vechi să nu mai meargă: doar învățătorul clasei (sau directorul)
  if (req.body?.nou) requireClassManage(req.user, cls);
  let token = s.parent_token;
  if (!token || req.body?.nou) {
    token = crypto.randomBytes(18).toString('base64url');
    run('UPDATE students SET parent_token = ? WHERE id = ?', token, s.id);
    log(req.user.id, cls.org_id, 'link pentru părinți', { elev: `${s.first_name} ${s.last_name}` });
  }
  res.json({ token, url: `/parinte/${token}` });
});

// ---------- public: elevii (tema) și părinții ----------
const pub = express.Router();

// limită pe IP, ca un cod să nu poată fi ghicit încercând la nesfârșit. Se numără doar codurile GREȘITE (404):
// o școală întreagă iese pe internet cu același IP (și, în spatele unui proxy, IP-ul poate fi comun multor școli),
// așa că elevii și părinții cu linkuri bune nu trebuie să se blocheze unii pe alții.
const incercari = new Map();
const GRESELI_PE_MINUT = 60;
pub.use(['/tema', '/parinte'], (req, res, next) => {
  const k = req.ip;
  const now = Date.now();
  let e = incercari.get(k);
  if (!e || now - e.t > 60_000) incercari.set(k, (e = { t: now, n: 0 }));
  if (e.n >= GRESELI_PE_MINUT) throw new HttpError(429, 'Prea multe coduri greșite. Mai încercați peste un minut.');
  res.on('finish', () => { if (res.statusCode === 404) e.n++; });
  // doar intrările expirate se șterg (un clear() ar reseta și limita celor care încearcă acum coduri)
  if (incercari.size > 5000) for (const [ip, x] of incercari) if (now - x.t > 60_000) incercari.delete(ip);
  next();
});

/** Rândurile pentru raport (tabelul answers), din întrebările fixe ale biletului și alegerile elevului. */
function randuriBilet(intrebari, alegeri) {
  return intrebari.flatMap((q, i) => {
    if (alegeri[i] == null) return [];
    const corect = alegeri[i] === q.correctIndex;
    return [{ subject: q.subject, topic: q.topic, lesson: q.lectie, prompt: q.visual ? `${q.visual} · ${q.prompt}` : q.prompt, answer: q.choices[q.correctIndex], correct: corect, ...(corect ? {} : { ex: q }) }];
  });
}

/** Salvează biletul unui elev (de pe tabletă sau trecut de pe hârtie). */
function salveazaBilet(h, s, intrebari, alegeri, feedback, { suprascrie = false } = {}) {
  const correct = alegeri.filter((v, i) => v === intrebari[i].correctIndex).length;
  const total = intrebari.length;
  const vechi = one('SELECT * FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
  const reward = vechi ? { xp: 0, coins: 0 } : h.kind === 'test' ? RECOMPENSA_TEST : RECOMPENSA_BILET;
  answers.salveaza({ orgId: h.org_id, classId: h.class_id, studentId: s.id, homeworkId: h.id }, randuriBilet(intrebari, alegeri));
  if (vechi && suprascrie) {
    run("UPDATE homework_results SET correct = ?, total = ?, best_correct = ?, choices = ?, feedback = ?, last_at = datetime('now') WHERE homework_id = ? AND student_id = ?", correct, total, correct, JSON.stringify(alegeri), feedback, h.id, s.id);
  } else if (!vechi) {
    run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins, choices, feedback) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?)', h.id, s.id, correct, total, correct, reward.xp, reward.coins, JSON.stringify(alegeri), feedback);
    run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, s.id);
  }
  return { correct, total, reward };
}

function temaDupaCod(code) {
  const c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const h = c.length >= 6 && c.length <= 10 ? one('SELECT * FROM homework WHERE code = ?', c) : null;
  if (!h) throw new HttpError(404, 'Nu am găsit tema. Verifică codul primit de la doamna învățătoare / domnul învățător.');
  return h;
}

pub.get('/tema/:code', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const cls = getClassOr404(h.class_id);
  const t = temaOut(h);
  const doar = new Set(t.only_students);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY first_name, last_name', cls.id);
  const nume = displayNames(elevi);
  const varianta = t.kind === 'fisa' ? variantaElevi(h, elevi) : new Map();
  const pentru = (doar.size ? elevi.filter((s) => doar.has(s.id)) : elevi).sort((a, b) => (t.kind === 'fisa' ? a.first_name.localeCompare(b.first_name, 'ro') || a.last_name.localeCompare(b.last_name, 'ro') || a.id - b.id : 0));
  const facut = new Set(all('SELECT student_id FROM homework_results WHERE homework_id = ?', h.id).map((r) => r.student_id));
  // întrebările profesorilor din școală, pentru lecțiile / materiile temei
  const prof = all('SELECT * FROM questions WHERE org_id = ? AND active = 1 AND grade = ?', cls.org_id, h.grade)
    .map(rowOut)
    .filter((q) => (t.lessons.length ? t.lessons.includes(q.lesson) : t.subjects.includes(q.subject)))
    .concat(require('../pachete-sezon').caProfesor(t.lessons, h.grade)); // 🗓️ pachetele de sezon alese ca lecții
  res.json({
    homework: { code: t.code, title: t.title, grade: t.grade, lessons: t.lessons, subjects: t.subjects, level: t.level, count: t.count, due_on: t.due_on, closed: t.closed || !licentaOk(h.org_id), kind: t.kind, show_answers: t.show_answers, feedback: t.feedback, options: t.options },
    class: { name: className(cls), school: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name },
    fixed: cuIntrebariFixe(t.kind) || t.kind === 'fisa' || t.kind === 'tema' ? json(h.fixed, null) : null,
    students: pentru.map((s) => ({ id: s.id, name: nume.get(s.id), varianta: varianta.get(s.id), gender: s.gender, level: progress(s.xp).level, done: facut.has(s.id) })),
    questions: prof,
  });
});

/**
 * 🧩 Adaptările elevului ales (profilul de sprijin pus de învățător): doar comutatoarele, fără cuvântul „profil”,
 * cerute abia după ce elevul își alege numele (lista de nume nu le arată). null = fără adaptări.
 */
pub.get('/tema/:code/elev/:id/sprijin', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const s = one('SELECT id FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(req.params.id), h.class_id);
  if (!s) throw new HttpError(404, 'Alege-ți numele din listă.');
  res.json({ adaptari: require('../sprijin').adaptariElev(s.id) });
});

/**
 * Întrebările biletului de ieșire sunt aceleași pentru toți elevii (și pentru bilețelele tipărite):
 * prima pagină care le generează le fixează, celelalte le primesc pe acestea.
 */
pub.post('/tema/:code/intrebari', (req, res) => {
  const h = temaDupaCod(req.params.code);
  if (h.kind === 'fisa') {
    if (h.fixed) return res.json({ fixed: JSON.parse(h.fixed) });
    const nr = json(h.options, {}).variante === 2 ? ['A', 'B'] : ['A'];
    const v = req.body?.variante || {};
    const out = {};
    for (const k of nr) {
      const l = (Array.isArray(v[k]) ? v[k] : []).map((q) => {
        const x = answers.exercitiu({ ...q, potrivire: undefined });
        return x ? { ...JSON.parse(x), ...(q.scris === true ? { scris: true } : {}) } : null;
      }).filter(Boolean);
      if (l.length !== h.count) throw new HttpError(400, 'Exercițiile fișei nu sunt valide.');
      out[k] = l;
    }
    run('UPDATE homework SET fixed = ? WHERE id = ? AND fixed IS NULL', JSON.stringify(out), h.id);
    return res.json({ fixed: JSON.parse(one('SELECT fixed FROM homework WHERE id = ?', h.id).fixed) });
  }
  if (!cuIntrebariFixe(h.kind) && h.kind !== 'tema') throw new HttpError(400, 'Această temă nu are întrebări fixe.');
  if (h.fixed) return res.json({ fixed: JSON.parse(h.fixed) });
  const lista = (Array.isArray(req.body?.questions) ? req.body.questions : []).map((q) => answers.exercitiu({ ...q, potrivire: undefined })).filter(Boolean).map((x) => JSON.parse(x));
  if (lista.length !== h.count) throw new HttpError(400, 'Întrebările biletului nu sunt valide.');
  if (h.kind === 'bilet' && temaOut(h).options.recap) puneGreseli(h, lista);
  run('UPDATE homework SET fixed = ? WHERE id = ? AND fixed IS NULL', JSON.stringify(lista), h.id);
  res.json({ fixed: JSON.parse(one('SELECT fixed FROM homework WHERE id = ?', h.id).fixed) });
});

/** La recapitulare, până la 2 întrebări sunt cele greșite cel mai des de clasă la lecțiile acelea. */
function puneGreseli(h, lista) {
  const lessons = json(h.lessons, []);
  if (!lessons.length) return;
  const greseli = all(
    `SELECT prompt, MAX(exercise) AS exercise, SUM(1 - correct) AS gresite FROM answers
     WHERE class_id = ? AND lesson IN (${lessons.map(() => '?').join(',')}) AND created_at >= datetime('now', '-90 days')
     GROUP BY prompt HAVING gresite >= 1 AND MAX(exercise) IS NOT NULL ORDER BY gresite DESC LIMIT 6`,
    h.class_id,
    ...lessons,
  );
  const vazute = new Set(lista.map((q) => q.prompt));
  let loc = lista.length - 1;
  for (const g of greseli) {
    if (loc < lista.length - 2 || vazute.has(g.prompt)) continue;
    const x = answers.exercitiu({ ...json(g.exercise, null), potrivire: undefined });
    if (!x) continue;
    lista[loc--] = { ...JSON.parse(x), greseala: true };
    vazute.add(g.prompt);
  }
}

/** Răspunsul scris pe fișa online, comparat fără spații, puncte de mii, majuscule și diacritice (tastatura tabletei). */
const normalFisa = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/(\d)[.\s](?=\d{3}\b)/g, '$1').replace(/[^\p{L}\p{N},/-]/gu, '');

/** Fișa de lucru completată online: varianta elevului, corectată pe loc (exercițiile scrise, după text). */
pub.post('/tema/:code/fisa', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const t = temaOut(h);
  if (t.kind !== 'fisa') throw new HttpError(400, 'Nu este o fișă de lucru.');
  if (!t.options.online) throw new HttpError(400, 'Fișa aceasta se completează pe hârtie.');
  if (t.closed) throw new HttpError(409, 'Fișa s-a închis.');
  if (!licentaOk(h.org_id)) throw new HttpError(402, 'Fișa nu mai poate fi trimisă.');
  const b = req.body || {};
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(b.student_id), h.class_id);
  if (!s || (t.only_students.length && !t.only_students.includes(s.id))) throw new HttpError(400, 'Alege-ți numele din listă.');
  const variante = json(h.fixed, null);
  if (!variante) throw new HttpError(409, 'Fișa nu este pregătită. Reîncarcă pagina.');
  if (one('SELECT 1 FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id)) throw new HttpError(409, 'Fișa ta a fost deja trimisă. Mulțumesc!');
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1', h.class_id);
  const v = variantaElevi(h, elevi).get(s.id) || 'A';
  const qs = variante[v] || variante.A;
  const date = Array.isArray(b.raspunsuri) ? b.raspunsuri.slice(0, qs.length) : [];
  const raspunsuri = qs.map((q, i) => {
    const x = date[i];
    if (q.scris) return typeof x === 'string' && x.trim() ? x.trim().slice(0, 60) : null;
    return Number.isInteger(x) && x >= 0 && x < q.choices.length ? x : null;
  });
  if (raspunsuri.some((x) => x == null)) throw new HttpError(400, 'Completează toate exercițiile înainte să trimiți fișa.');
  const corecte = qs.map((q, i) => (q.scris ? normalFisa(raspunsuri[i]) === normalFisa(q.choices[q.correctIndex]) : raspunsuri[i] === q.correctIndex));
  const fb = FEEDBACK.includes(b.feedback) ? b.feedback : null;
  const reflectie = t.options.reflectie && typeof b.reflectie === 'string' ? b.reflectie.replace(/\s+/g, ' ').trim().slice(0, 300) || null : null;
  const ok = corecte.filter(Boolean).length;
  const reward = recompensaTema(ok);
  tx(() => {
    const randuri = qs.map((q, i) => ({ subject: q.subject, topic: q.topic, lesson: q.lectie, prompt: q.visual ? `${q.visual} · ${q.prompt}` : q.prompt, answer: q.choices[q.correctIndex], correct: corecte[i], ...(corecte[i] ? {} : { ex: q }) }));
    answers.salveaza({ orgId: h.org_id, classId: h.class_id, studentId: s.id, homeworkId: h.id }, randuri);
    const stare = JSON.stringify({ online: true, varianta: v, corecte, raspunsuri, reflectie });
    run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins, choices, feedback) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?)', h.id, s.id, ok, qs.length, ok, reward.xp, reward.coins, stare, fb);
    run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, s.id);
  });
  const before = progress(s.xp);
  const after = progress(s.xp + reward.xp);
  res.status(201).json({ correct: ok, total: qs.length, varianta: v, corecte, ...reward, coinsTotal: s.coins + reward.coins, level: after.level, levelUp: after.level > before.level });
});

/** Codul QR pentru linkul temei / biletului (SVG). */
pub.get('/qr.svg', async (req, res) => {
  const text = String(req.query.text || '').slice(0, 200);
  if (!text) throw new HttpError(400, 'Lipsește textul.');
  res.type('image/svg+xml').set('Cache-Control', 'public, max-age=86400').send(await QRCode.toString(text, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }));
});

pub.post('/tema/:code/trimite', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const t = temaOut(h);
  const bilet = cuIntrebariFixe(t.kind);
  const numeT = t.kind === 'test' ? 'Testul' : bilet ? 'Biletul' : 'Tema';
  if (t.kind === 'fisa') throw new HttpError(400, 'Fișa de lucru se trimite din pagina fișei.');
  if (t.closed) throw new HttpError(409, `${numeT} s-a închis.`);
  if (!licentaOk(h.org_id)) throw new HttpError(402, 'Tema nu mai poate fi trimisă.');
  const b = req.body || {};
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(b.student_id), h.class_id);
  if (!s || (t.only_students.length && !t.only_students.includes(s.id))) throw new HttpError(400, 'Alege-ți numele din listă.');
  if (bilet) {
    const intrebari = json(h.fixed, null);
    if (!intrebari) throw new HttpError(409, `${numeT} nu este pregătit. Reîncarcă pagina.`);
    if (one('SELECT 1 FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id)) throw new HttpError(409, `Ai trimis deja ${numeT.toLowerCase()}. Mulțumesc!`);
    const alegeri = intrebari.map((q, i) => {
      const v = b.choices?.[i];
      return Number.isInteger(v) && v >= 0 && v < q.choices.length ? v : null;
    });
    if (alegeri.some((v) => v == null)) throw new HttpError(400, `Răspunde la toate întrebările înainte să trimiți ${numeT.toLowerCase()}.`);
    const fb = FEEDBACK.includes(b.feedback) ? b.feedback : null;
    const r = tx(() => salveazaBilet(h, s, intrebari, alegeri, fb));
    const before = progress(s.xp);
    const after = progress(s.xp + r.reward.xp);
    return res.status(201).json({ correct: r.correct, total: r.total, first: true, ...r.reward, coinsTotal: s.coins + r.reward.coins, level: after.level, levelUp: after.level > before.level });
  }
  const lista = (Array.isArray(b.answers) ? b.answers : []).slice(0, h.count);
  const curate = answers.curata(lista);
  if (curate.length < Math.min(h.count, 3)) throw new HttpError(400, 'Răspunde la toate întrebările înainte să trimiți tema.');
  const correct = curate.filter((a) => a.correct).length;
  const total = curate.length;
  const vechi = one('SELECT * FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
  if (vechi && vechi.attempts >= MAX_INCERCARI) throw new HttpError(429, 'Ai trimis tema de prea multe ori.');
  const prima = !vechi;
  const reward = prima ? recompensaTema(correct) : { xp: 0, coins: 0 };
  tx(() => {
    answers.salveaza({ orgId: h.org_id, classId: h.class_id, studentId: s.id, homeworkId: h.id }, lista);
    salveazaIncercare(h, s, 'tema', correct, total, lista);
    if (prima) {
      run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins) VALUES (?, ?, ?, ?, ?, 1, ?, ?)', h.id, s.id, correct, total, correct, reward.xp, reward.coins);
      run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, s.id);
    } else {
      run(
        "UPDATE homework_results SET correct = ?, total = ?, best_correct = MAX(best_correct, ?), attempts = attempts + 1, last_at = datetime('now') WHERE homework_id = ? AND student_id = ?",
        correct,
        total,
        correct,
        h.id,
        s.id,
      );
    }
  });
  const before = progress(s.xp);
  const after = progress(s.xp + reward.xp);
  res.status(201).json({ correct, total, first: prima, ...reward, coinsTotal: s.coins + reward.coins, level: after.level, levelUp: after.level > before.level });
});

/** „Repară greșelile”: a doua șansă la întrebările greșite. Nu schimbă nota, dar învățătorul o vede. */
pub.post('/tema/:code/reparare', (req, res) => {
  const h = temaDupaCod(req.params.code);
  if (h.kind !== 'tema') throw new HttpError(400, 'Doar la teme se pot repara greșelile.');
  const b = req.body || {};
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(b.student_id), h.class_id);
  if (!s) throw new HttpError(400, 'Alege-ți numele din listă.');
  if (!one('SELECT 1 FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id)) throw new HttpError(409, 'Trimite întâi tema.');
  if (one('SELECT COUNT(*) AS n FROM homework_attempts WHERE homework_id = ? AND student_id = ?', h.id, s.id).n >= 2 * MAX_INCERCARI) throw new HttpError(429, 'Prea multe încercări.');
  const lista = (Array.isArray(b.answers) ? b.answers : []).slice(0, 30);
  if (!lista.length) throw new HttpError(400, 'Nu ai răspuns la nicio întrebare.');
  const correct = lista.filter((a) => a && (a.correct === true || a.correct === 1)).length;
  salveazaIncercare(h, s, 'reparare', correct, lista.length, lista);
  res.status(201).json({ correct, total: lista.length });
});

pub.get('/parinte/:token', (req, res) => {
  const token = String(req.params.token || '');
  const s = token.length >= 20 && token.length <= 40 ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', token) : null;
  if (!s) throw new HttpError(404, 'Linkul nu mai este valabil. Cereți un link nou de la învățător.');
  const cls = s.class_id ? one('SELECT * FROM classes WHERE id = ?', s.class_id) : null;
  const elev = withProgress(s);
  const jocuri = all(
    `SELECT gs.game_id, gr.correct, gr.won, gr.xp, gr.coins, gr.created_at FROM game_results gr JOIN game_sessions gs ON gs.id = gr.session_id
     WHERE gr.student_id = ? ORDER BY gr.id DESC LIMIT 10`,
    s.id,
  ).map((r) => ({ ...r, game: getGame(r.game_id)?.title || r.game_id, mode: getGame(r.game_id)?.mode }));
  const teme = cls
    ? all(
        `SELECT h.*, r.best_correct, r.total AS r_total, r.first_at FROM homework h LEFT JOIN homework_results r ON r.homework_id = h.id AND r.student_id = ?
         WHERE h.class_id = ? AND h.kind = 'tema' AND (h.only_students IS NULL OR h.only_students = '[]' OR EXISTS (SELECT 1 FROM json_each(h.only_students) WHERE value = ?)) ORDER BY h.id DESC LIMIT 8`,
        s.id,
        cls.id,
        s.id,
      ).map((h) => ({ ...temaOut(h), code: undefined, facuta: !!h.first_at, corecte: h.best_correct, total: h.r_total }))
    : [];
  const lipite = one('SELECT COUNT(*) AS n FROM student_stickers WHERE student_id = ? AND count > 0', s.id).n;
  const Z = require('./zi');
  const ziAzi = Z.ziRo();
  const zile = Z.zileFacute([s.id], ziAzi).get(s.id);
  const raspuns = {
    saptamana: cls ? require('./saptamana').pentruParinti(cls, s) : null,
    diplome: require('./diplome').lista(all('SELECT * FROM diplomas WHERE student_id = ? ORDER BY id DESC', s.id)).map(({ id, emoji, title, text, created_at }) => ({ id, emoji, title, text, created_at })),
    zi: cls ? (() => { const lunea = require('../calendar').mobilaScolii(cls.org_id); return { link: `/zi/p/${Z.tokenElev(s)}`, sapt: Z.saptamanaElev(zile, ziAzi, lunea), total: Z.totalZile(s.id), azi: zile.has(ziAzi), deScoala: Z.deScoala(ziAzi, lunea), facute: zile.size }; })() : null,
    student: { first_name: s.first_name, gender: s.gender, level: elev.level, rank: elev.rank, xp: s.xp, coins: s.coins, levelXp: elev.levelXp, levelSize: elev.levelSize },
    class: cls ? { name: className(cls), school: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name } : null,
    jocuri,
    teme,
    album: { lipite, total: S.ALL.length },
    invatare: answers.profilElev(s.id),
    rapoarte_anuale: require('../raport-cp').pentruParinte(s.id).map((r) => ({ clasa: r.clasa, an: r.an, nume_clasa: r.nume_clasa, trimis_la: r.trimis_la })),
  };
  raspuns.titluri = titluriLectii(raspuns);
  res.json(raspuns);
});

/**
 * Titlurile lecțiilor pomenite în răspuns (câmpurile `lesson` și lista lecțiilor de la școală din săptămână).
 * Pagina părinților le afișează direct, fără să mai descarce tot catalogul (~900 KB) pe telefon.
 */
function titluriLectii(obiect) {
  const C = require('../catalog').catalog();
  const id = new Set();
  (function strange(x) {
    if (Array.isArray(x)) return x.forEach(strange);
    if (!x || typeof x !== 'object') return;
    for (const [k, v] of Object.entries(x)) {
      if (k === 'lesson' && typeof v === 'string') id.add(v);
      else if (k === 'lectii' && Array.isArray(v)) v.forEach((l) => typeof l === 'string' && id.add(l));
      else strange(v);
    }
  })(obiect);
  return Object.fromEntries([...id].map((l) => [l, C.lectie(l)?.titlu]).filter(([, t]) => t));
}

module.exports = { prof, pub, recompensaTema, codNou, temaOut };
