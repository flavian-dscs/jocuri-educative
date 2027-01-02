'use strict';
const C = require('../calendar');
// Provocarea zilnică acasă: 5 întrebări pe zi (luni–vineri). Copilul vede câte zile a făcut săptămâna aceasta
// (din zilele de școală) și totalul zilelor făcute, care nu scade niciodată (fără „serie” care se pierde).
// Colegii nu își văd unii altora zilele: pagina arată doar obiectivul comun al clasei.
// Elevul intră pe linkul comun al clasei (își alege numele) sau pe linkul lui personal; învățătorul alege.
// Întrebările: lecțiile alese de învățător pentru săptămâna aceasta (altfel, cele de recapitulat și cele
// lucrate de curând), plus până la 2 greșeli ale elevului care încă nu au fost reparate.
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, tx } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { className, licenseState, progress, displayNames, withProgress } = require('../domain');
const { oneOf } = require('../validate');
const { rowOut } = require('../questions');
const answers = require('../answers');
const S = require('../stickers');
const { addStickers } = require('./album');

const LECTIE = /^[1-4]-[a-z]+-[a-z0-9-]{1,60}$/;
const ALFABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const INTREBARI = 5;
const MAX_GRESELI = 2;
const PRAGURI = [5, 10, 20, 30, 50, 100]; // totalul zilelor făcute → un plic cu abțibilduri (o singură dată)
const TINTA_ELEV = 3; // obiectivul comun al clasei: 3 provocări pe săptămână pentru fiecare elev
const recompensa = (correct) => ({ xp: 10 + 2 * Math.max(0, Math.min(INTREBARI, correct)), coins: 2 });

// ---------- zilele (ora României) ----------
// ZI_AZI: doar pentru teste (o zi fixă)
const ziRo = (d = new Date()) => process.env.ZI_AZI || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d);
function plus(zi, n) {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const ziSapt = (zi) => new Date(`${zi}T12:00:00Z`).getUTCDay(); // 0 = duminică
// zilele de școală: luni–vineri, fără vacanțe și zile libere (calendar.js); `lunea` = vacanța mobilă a școlii
const deScoala = (zi, lunea = null) => C.deScoala(zi, lunea);
const lucratoareInainte = (zi, lunea = null) => {
  let z = plus(zi, -1);
  for (let i = 0; i < 120 && !deScoala(z, lunea); i++) z = plus(z, -1);
  return z;
};
const luni = (zi) => plus(zi, -((ziSapt(zi) + 6) % 7));

/** Zilele de școală la rând până azi; azi încă nefăcută nu strică seria, nici vacanțele și zilele libere. */
function serie(facute, azi, lunea = null) {
  let z = deScoala(azi, lunea) && facute.has(azi) ? azi : lucratoareInainte(azi, lunea);
  let n = 0;
  while (facute.has(z)) {
    n++;
    z = lucratoareInainte(z, lunea);
  }
  return n;
}
/** Câte zile de școală din săptămâna aceasta a făcut elevul (și câte zile de școală are săptămâna). */
function saptamanaElev(facute, azi, lunea = null) {
  const zile = [0, 1, 2, 3, 4].map((i) => plus(luni(azi), i)).filter((z) => deScoala(z, lunea));
  return { facute: zile.filter((z) => facute.has(z)).length, din: zile.length };
}
/** Toate zilele în care elevul a făcut provocarea (nu scade niciodată). */
const totalZile = (studentId) => one('SELECT COUNT(*) AS n FROM daily WHERE student_id = ?', studentId).n;
/** Obiectivul comun al clasei: câte provocări a făcut toată clasa săptămâna aceasta, față de o țintă simplă. */
function obiectivClasa(cls, azi = ziRo()) {
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n;
  const facute = one('SELECT COUNT(*) AS n FROM daily d JOIN students s ON s.id = d.student_id WHERE s.class_id = ? AND s.active = 1 AND d.day >= ? AND d.day <= ?', cls.id, luni(azi), azi).n;
  return { facute, tinta: TINTA_ELEV * elevi, elevi };
}
/** De ce nu e azi provocare (weekend, vacanță, zi liberă) – pentru mesajele elevilor. */
function motivPauza(azi, lunea = null) {
  const z = C.zi(azi, lunea);
  if (z.tip === 'vacanta') return `E ${z.nume}! Provocarea zilei revine după vacanță. Până atunci poți doar să exersezi.`;
  if (z.tip === 'libera') return `Azi e zi liberă (${z.nume}). Provocarea zilei revine la următoarea zi de școală.`;
  return 'Provocarea zilei revine luni. În weekend poți doar să exersezi.';
}
/** Zilele făcute de fiecare elev (ultimele luni). */
function zileFacute(ids, azi) {
  const m = new Map(ids.map((id) => [id, new Set()]));
  if (!ids.length) return m;
  for (const r of all(`SELECT student_id, day FROM daily WHERE day >= ? AND student_id IN (${ids.map(() => '?').join(',')})`, plus(azi, -400), ...ids)) m.get(r.student_id)?.add(r.day);
  return m;
}

// ---------- lecțiile ----------
const json = (v, implicit) => {
  try {
    return v ? JSON.parse(v) : implicit;
  } catch {
    return implicit;
  }
};
/** Lecțiile de azi: alese de învățător pentru săptămâna aceasta, altfel automat. */
function lectii(cls, azi = ziRo()) {
  const alese = json(cls.zi_lessons, []);
  if (cls.zi_week === luni(azi) && alese.length) return { lessons: alese, alese: true };
  const auto = all(
    `SELECT lesson FROM recaps WHERE class_id = ? AND ((due_on IS NOT NULL AND due_on <= ?) OR taught_on >= ?)
     ORDER BY CASE WHEN due_on <= ? THEN 0 ELSE 1 END, taught_on DESC LIMIT 12`,
    cls.id,
    plus(azi, 2),
    plus(azi, -7),
    azi,
  ).map((r) => r.lesson);
  return { lessons: auto, alese: false };
}

/** Greșelile încă nereparate ale elevului (ultimele 30 de zile). */
function greseli(studentId) {
  return all(
    `SELECT a.exercise FROM answers a
     WHERE a.student_id = ? AND a.correct = 0 AND a.exercise IS NOT NULL AND a.created_at >= datetime('now', '-30 days')
       AND a.id = (SELECT MAX(b.id) FROM answers b WHERE b.student_id = a.student_id AND b.cheie = a.cheie)
     ORDER BY a.id DESC LIMIT ?`,
    studentId,
    MAX_GRESELI,
  )
    .map((r) => json(r.exercise, null))
    .filter(Boolean);
}

function codClasa(cls) {
  if (cls.zi_code) return cls.zi_code;
  for (;;) {
    const cod = [...crypto.randomBytes(7)].map((b) => ALFABET[b % ALFABET.length]).join('');
    if (!one('SELECT 1 FROM classes WHERE zi_code = ?', cod)) {
      run('UPDATE classes SET zi_code = ? WHERE id = ? AND zi_code IS NULL', cod, cls.id);
      return one('SELECT zi_code FROM classes WHERE id = ?', cls.id).zi_code;
    }
  }
}
function tokenElev(s) {
  if (s.zi_token) return s.zi_token;
  run('UPDATE students SET zi_token = ? WHERE id = ? AND zi_token IS NULL', crypto.randomBytes(12).toString('base64url'), s.id);
  return one('SELECT zi_token FROM students WHERE id = ?', s.id).zi_token;
}
const clasamentOrg = (orgId) => !!one('SELECT zi_clasament FROM organizations WHERE id = ?', orgId)?.zi_clasament;
const licentaOk = (orgId) => ['activa', 'expira_curand'].includes(licenseState(orgId).status);

/** Ce primește pagina elevului (aceeași formă ca tema, ca să refolosim pagina). */
function pagina(cls, elevi, { personal = false } = {}) {
  const azi = ziRo();
  const lunea = C.mobilaScolii(cls.org_id);
  const { lessons } = lectii(cls, azi);
  const nume = displayNames(all('SELECT * FROM students WHERE class_id = ? AND active = 1', cls.id));
  const zile = zileFacute(elevi.map((s) => s.id), azi);
  const clasament = clasamentOrg(cls.org_id);
  const prof = all('SELECT * FROM questions WHERE org_id = ? AND active = 1 AND grade = ?', cls.org_id, cls.grade)
    .map(rowOut)
    .filter((q) => !lessons.length || lessons.includes(q.lesson))
    .concat(require('../pachete-sezon').caProfesor(lessons, cls.grade)); // 🗓️ pachetele de sezon alese ca lecții
  return {
    homework: { kind: 'zi', code: personal ? null : cls.zi_code, title: 'Provocarea zilei', grade: cls.grade, lessons, subjects: [], level: 'normal', count: INTREBARI, closed: !licentaOk(cls.org_id) },
    class: { name: className(cls), school: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name },
    // colegii nu își văd unii altora zilele; pe linkul personal elevul își vede săptămâna și totalul
    students: elevi.map((s) => ({ id: s.id, name: nume.get(s.id), gender: s.gender, level: progress(s.xp).level, done: zile.get(s.id).has(azi), ...(personal ? { sapt: saptamanaElev(zile.get(s.id), azi, lunea), total: totalZile(s.id) } : {}) })),
    questions: prof,
    zi: { azi, deScoala: deScoala(azi, lunea), pauza: deScoala(azi, lunea) ? null : motivPauza(azi, lunea), clasament, obiectiv: clasament ? obiectivClasa(cls, azi) : null, personal, praguri: PRAGURI },
  };
}

function trimite(cls, s, body) {
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  const azi = ziRo();
  const lunea = C.mobilaScolii(cls.org_id);
  if (!deScoala(azi, lunea)) throw new HttpError(400, motivPauza(azi, lunea));
  const lista = (Array.isArray(body?.answers) ? body.answers : []).slice(0, INTREBARI);
  const curate = answers.curata(lista);
  if (curate.length < 3) throw new HttpError(400, 'Răspunde la toate întrebările înainte să trimiți.');
  const correct = curate.filter((a) => a.correct).length;
  const total = curate.length;
  const dejaAzi = one('SELECT * FROM daily WHERE student_id = ? AND day = ?', s.id, azi);
  if (dejaAzi) {
    // a doua oară în aceeași zi: doar exersare (răspunsurile intră totuși în raport)
    answers.salveaza({ orgId: cls.org_id, classId: cls.id, studentId: s.id }, lista);
    return { correct, total, first: false, xp: 0, coins: 0, sapt: saptamanaElev(zileFacute([s.id], azi).get(s.id), azi, lunea), zile: totalZile(s.id) };
  }
  const r = recompensa(correct);
  let plic = null;
  const inainte = one('SELECT COALESCE(MAX(id), 0) AS m FROM diplomas').m;
  const out = tx(() => {
    answers.salveaza({ orgId: cls.org_id, classId: cls.id, studentId: s.id }, lista);
    run('INSERT INTO daily (student_id, day, correct, total, xp, coins) VALUES (?, ?, ?, ?, ?, ?)', s.id, azi, correct, total, r.xp, r.coins);
    run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', r.xp, r.coins, s.id);
    // pragurile merg pe totalul zilelor făcute; cine a primit deja plicul pentru același număr (fosta serie) nu-l mai primește
    const n = totalZile(s.id);
    if (PRAGURI.includes(n) && !one("SELECT 1 AS x FROM sticker_events WHERE student_id = ? AND kind = 'plic' AND detail IN (?, ?)", s.id, `serie-${n}`, `zile-${n}`)) {
      plic = { ...addStickers(s, S.drawPack(require('./album').ownedMap(s.id)), null), prag: n }; // abțibildurile lipsă, în ordine
      run("INSERT INTO sticker_events (student_id, kind, detail) VALUES (?, 'plic', ?)", s.id, `zile-${n}`);
    }
    require('../diplome').verificaSerie(s.id, n);
    return n;
  });
  const diplome = all('SELECT id, emoji, title, text FROM diplomas WHERE student_id = ? AND id > ?', s.id, inainte);
  const before = progress(s.xp);
  const after = progress(s.xp + r.xp);
  return { correct, total, first: true, ...r, coinsTotal: s.coins + r.coins, level: after.level, levelUp: after.level > before.level, sapt: saptamanaElev(zileFacute([s.id], azi).get(s.id), azi, lunea), zile: out, plic, diplome };
}

// =================================================================== fără cont
const pub = express.Router();

function clasaDupaCod(code) {
  const c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const cls = c.length === 7 ? one('SELECT * FROM classes WHERE zi_code = ?', c) : null;
  if (!cls) throw new HttpError(404, 'Nu am găsit provocarea. Verificați linkul primit de la învățător.');
  if (cls.zi_mod === 'personal') throw new HttpError(403, 'Clasa folosește linkuri personale. Deschideți linkul primit pentru copilul dumneavoastră.');
  return cls;
}
function elevDupaToken(token) {
  const t = String(token || '');
  const s = t.length >= 12 && t.length <= 40 ? one('SELECT * FROM students WHERE zi_token = ? AND active = 1', t) : null;
  if (!s || !s.class_id) throw new HttpError(404, 'Linkul nu mai este valabil. Cereți un link nou de la învățător.');
  return { s, cls: getClassOr404(s.class_id) };
}
const elevulClasei = (cls, id) => {
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(id), cls.id);
  if (!s) throw new HttpError(404, 'Elevul nu este în această clasă.');
  return s;
};

pub.get('/zi/p/:token', (req, res) => {
  const { s, cls } = elevDupaToken(req.params.token);
  res.json({ ...pagina(cls, [s], { personal: true }), greseli: greseli(s.id), sprijin: require('../sprijin').adaptariElev(s.id) });
});
pub.post('/zi/p/:token/trimite', (req, res) => {
  const { s, cls } = elevDupaToken(req.params.token);
  const r = trimite(cls, s, req.body);
  res.status(201).json({ ...r, obiectiv: clasamentOrg(cls.org_id) ? obiectivClasa(cls) : null });
});
pub.get('/zi/:code', (req, res) => {
  const cls = clasaDupaCod(req.params.code);
  res.json(pagina(cls, all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY first_name, last_name', cls.id)));
});
pub.get('/zi/:code/elev/:id', (req, res) => {
  const cls = clasaDupaCod(req.params.code);
  const s = elevulClasei(cls, req.params.id);
  const azi = ziRo();
  const zile = zileFacute([s.id], azi).get(s.id);
  res.json({ greseli: greseli(s.id), sapt: saptamanaElev(zile, azi, C.mobilaScolii(cls.org_id)), total: totalZile(s.id), done: zile.has(azi), sprijin: require('../sprijin').adaptariElev(s.id) });
});
pub.post('/zi/:code/trimite', (req, res) => {
  const cls = clasaDupaCod(req.params.code);
  const s = elevulClasei(cls, req.body?.student_id);
  const r = trimite(cls, s, req.body);
  res.status(201).json({ ...r, obiectiv: clasamentOrg(cls.org_id) ? obiectivClasa(cls) : null });
});

// =================================================================== învățătorul
const prof = express.Router();
prof.use(requireUser);

prof.get('/classes/:id/zi', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const code = codClasa(cls);
  const azi = ziRo();
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const zile = zileFacute(elevi.map((s) => s.id), azi);
  const lunea = C.mobilaScolii(cls.org_id);
  // ultimele 5 zile de școală (cea mai veche prima)
  const ultimele = [];
  for (let z = deScoala(azi, lunea) ? azi : lucratoareInainte(azi, lunea); ultimele.length < 5; z = lucratoareInainte(z, lunea)) ultimele.unshift(z);
  const L = lectii(cls, azi);
  res.json({
    code,
    mod: cls.zi_mod,
    azi,
    deScoala: deScoala(azi, lunea),
    pauza: deScoala(azi, lunea) ? null : motivPauza(azi, lunea),
    // pentru învățătoare: de ce nu e provocare azi (weekend, vacanță sau zi liberă), cu numele perioadei
    pauzaZi: deScoala(azi, lunea) ? null : (({ tip, nume }) => ({ tip, nume: nume || null }))(C.zi(azi, lunea)),
    lessons: L.lessons,
    alese: L.alese,
    clasament: clasamentOrg(cls.org_id),
    obiectiv: obiectivClasa(cls, azi),
    zile: ultimele,
    // doar învățătorul vede zilele fiecărui elev (săptămâna, totalul și zilele de școală la rând)
    elevi: elevi.map((s) => ({ ...withProgress(s), serie: serie(zile.get(s.id), azi, lunea), sapt: saptamanaElev(zile.get(s.id), azi, lunea), total: totalZile(s.id), azi: zile.get(s.id).has(azi), ultimele: ultimele.map((z) => zile.get(s.id).has(z)) })),
  });
});

prof.put('/classes/:id/zi', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const b = req.body || {};
  if (b.mod !== undefined) {
    requireClassManage(req.user, cls);
    run('UPDATE classes SET zi_mod = ? WHERE id = ?', oneOf(b.mod, 'Linkul', ['comun', 'personal']), cls.id);
  }
  if (b.lessons !== undefined) {
    const lessons = [...new Set(Array.isArray(b.lessons) ? b.lessons.map(String) : [])];
    if (lessons.length > 12 || lessons.some((l) => !LECTIE.test(l))) throw new HttpError(400, 'Lecțiile alese nu sunt valide (cel mult 12).');
    run('UPDATE classes SET zi_lessons = ?, zi_week = ? WHERE id = ?', JSON.stringify(lessons), lessons.length ? luni(ziRo()) : null, cls.id);
  }
  res.json({ ok: true });
});

/** Linkurile personale ale elevilor (se creează la prima cerere). */
prof.get('/classes/:id/zi/linkuri', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  res.json({ elevi: elevi.map((s) => ({ id: s.id, first_name: s.first_name, last_name: s.last_name, gender: s.gender, token: tokenElev(s) })) });
});

prof.post('/classes/:id/zi/linkuri/:sid/nou', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const s = elevulClasei(cls, req.params.sid);
  run('UPDATE students SET zi_token = ? WHERE id = ?', crypto.randomBytes(12).toString('base64url'), s.id);
  res.json({ token: one('SELECT zi_token FROM students WHERE id = ?', s.id).zi_token });
});

module.exports = { pub, prof, elevDupaToken, clasaDupaCod, elevulClasei, serie, saptamanaElev, totalZile, obiectivClasa, TINTA_ELEV, motivPauza, ziRo, plus, deScoala, luni, lectii, tokenElev, zileFacute, PRAGURI };
