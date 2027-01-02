'use strict';
// 🧩 Profilul de sprijin al elevului (școala, CP–IV) și „Fără grabă” (analiza pieței v139: Ș-N1, Ș-Î1; B4).
// Doar comutatoare de adaptare (public/js/sprijin-reguli.mjs): fără diagnostic, fără text liber, fără certificatul CES.
//  - îl modifică învățătorul clasei (dirigintele) și directorul; profesorii clasei îl văd; elevii, ceilalți părinți și
//    celelalte clase nu-l văd niciodată;
//  - îl urmează pe elev: tema, fișa online, biletul de ieșire, testul de unitate, provocarea zilei (tema.html) și,
//    dacă părintele a legat copilul de clasă, aplicația de acasă (doar de citit pentru părinte);
//  - istoricul păstrează doar „activ de la … până la …” și cine l-a pornit sau oprit; totul se șterge cu elevul
//    (sau când elevul e scos din clasă). Un comutator oprit e pur și simplu oprit.
//  - 📄 Fișa de sprijin (A4, pentru dosarul elevului / PII): adaptările și progresul pe o perioadă, fără diagnostic.
const express = require('express');
const { db, one, all, run, tx, log } = require('./db');
const { HttpError, requireUser, classRights, getClassOr404, requireOrgAdmin } = require('./auth');
const { className } = require('./domain');
const R = require('../public/js/sprijin-reguli.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS sprijin_profil (
  student_id      INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  fara_graba      INTEGER NOT NULL DEFAULT 0,
  timp_prelungit  INTEGER NOT NULL DEFAULT 0, -- 0 = oprit; 15 = de 1,5 ori; 20 = de 2 ori
  variante_putine INTEGER NOT NULL DEFAULT 0,
  scris_usor      INTEGER NOT NULL DEFAULT 0,
  citite_kooli    INTEGER NOT NULL DEFAULT 0,
  tema_usoara     INTEGER NOT NULL DEFAULT 0,
  updated_by      INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
-- doar „activ de la … până la …” pe fiecare comutator, cu cine l-a pornit și cine l-a oprit (rândul de audit)
CREATE TABLE IF NOT EXISTS sprijin_istoric (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  cheie      TEXT NOT NULL,
  valoare    INTEGER NOT NULL DEFAULT 1,
  de_la      TEXT NOT NULL DEFAULT (datetime('now')),
  pana_la    TEXT,
  pornit_de  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  oprit_de   INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_sprijin_istoric ON sprijin_istoric(student_id, cheie, pana_la);
`);

/** Profilul pus de școală (toate cheile, 0 = oprit) sau null dacă nu are niciun comutator pornit. */
function profil(studentId) {
  const r = one('SELECT * FROM sprijin_profil WHERE student_id = ?', Number(studentId));
  return r && R.areCeva(r) ? R.curat(r) : null;
}

/** Salvează comutatoarele (doar cele trimise) și ține istoricul: închide intervalul vechi, deschide unul nou. */
function salveaza(studentId, valori, userId, { la = null } = {}) {
  const id = Number(studentId);
  return tx(() => {
    const vechi = R.curat(one('SELECT * FROM sprijin_profil WHERE student_id = ?', id));
    const nou = { ...vechi, ...valori };
    const cand = la || one("SELECT datetime('now') AS t").t;
    for (const k of R.CHEI) {
      if (nou[k] === vechi[k]) continue;
      run('UPDATE sprijin_istoric SET pana_la = ?, oprit_de = ? WHERE student_id = ? AND cheie = ? AND pana_la IS NULL', cand, userId ?? null, id, k);
      if (nou[k]) run('INSERT INTO sprijin_istoric (student_id, cheie, valoare, de_la, pornit_de) VALUES (?, ?, ?, ?, ?)', id, k, nou[k], cand, userId ?? null);
    }
    if (!R.areCeva(nou)) run('DELETE FROM sprijin_profil WHERE student_id = ?', id);
    else
      run(
        `INSERT INTO sprijin_profil (student_id, ${R.CHEI.join(', ')}, updated_by, updated_at) VALUES (?, ${R.CHEI.map(() => '?').join(', ')}, ?, ?)
         ON CONFLICT (student_id) DO UPDATE SET ${R.CHEI.map((k) => `${k} = excluded.${k}`).join(', ')}, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
        id, ...R.CHEI.map((k) => nou[k]), userId ?? null, cand,
      );
    return profil(id);
  });
}

/** Elevul scos din clasă: profilul și istoricul lui se șterg (nu mai e nevoie de ele). */
function sterge(studentId) {
  run('DELETE FROM sprijin_profil WHERE student_id = ?', Number(studentId));
  run('DELETE FROM sprijin_istoric WHERE student_id = ?', Number(studentId));
}

/** Ce primesc ecranele elevului (tema, provocarea): doar adaptările, sau null. */
const adaptariElev = (studentId) => {
  const p = profil(studentId);
  return p ? R.adaptari(p) : null;
};

/** Pe pagina clasei (doar pentru profesorii ei): cine are profil și ce trebuie știut la jocurile de pe tablă. */
function pentruClasa(classId) {
  const m = new Map();
  for (const r of all('SELECT p.* FROM sprijin_profil p JOIN students s ON s.id = p.student_id WHERE s.class_id = ? AND s.active = 1', Number(classId)))
    if (R.areCeva(r)) m.set(r.student_id, { fara_graba: !!r.fara_graba, timp: R.factorTimp(r) });
  return m;
}

/** Copilul e legat de o clasă (contul de acasă a fost unit cu elevul școlii)? */
function legat(studentId) {
  const r = one("SELECT s.class_id, o.type FROM students s JOIN organizations o ON o.id = s.org_id WHERE s.id = ?", Number(studentId));
  return !!r && r.type === 'scoala' && !!r.class_id; // grădinița și after-school-ul nu au profil de sprijin
}

/** Istoricul pe comutatoare (cel mai nou primul), cu numele celor care l-au pornit / oprit. */
function istoric(studentId) {
  return all(
    `SELECT i.*, a.name AS pornit_nume, b.name AS oprit_nume FROM sprijin_istoric i
     LEFT JOIN users a ON a.id = i.pornit_de LEFT JOIN users b ON b.id = i.oprit_de
     WHERE i.student_id = ? ORDER BY i.de_la DESC, i.id DESC LIMIT 60`,
    Number(studentId),
  ).map((r) => ({ cheie: r.cheie, valoare: r.valoare, de_la: r.de_la, pana_la: r.pana_la, pornit_de: r.pornit_nume || null, oprit_de: r.oprit_nume || null }));
}

// ---------- 📄 Fișa de sprijin (A4) ----------
const ZI = /^\d{4}-\d{2}-\d{2}$/;
const ziPlus = (zi, n) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const procent = (ok, n) => (n ? Math.round((100 * ok) / n) : null);
const EXTRA = { stiai: 'Știai că…?', spaniola: 'Limba spaniolă', franceza: 'Limba franceză', germana: 'Limba germană', italiana: 'Limba italiană', 'limba-moderna': 'Limba modernă' };
const numeMaterie = (k) => {
  let n = null;
  try {
    n = require('./catalog').catalog().nume?.[k];
  } catch {}
  return n || EXTRA[k] || k;
};
const SURSE = [
  ['joc', '🎲 Jocurile clasei (pe tablă)'],
  ['tema', '📝 Teme și fișe de lucru'],
  ['bilet', '🎟️ Bilete de ieșire și teste'],
  ['alte', '🔥 Provocarea zilei și aplicația de acasă'],
];

/**
 * Datele fișei: adaptările active în perioadă (de la … până la …) și progresul (răspunsuri, corectitudine,
 * răspunsurile date cu „Fără grabă” pornit față de celelalte), pe surse, pe materii și pe săptămâni.
 * Fără diagnostic: fișa spune doar ce adaptări s-au folosit și cum a lucrat elevul.
 */
function fisa(s, cls, { de, pana } = {}) {
  const azi = one("SELECT date('now') AS z").z;
  pana = ZI.test(String(pana || '')) ? pana : azi;
  de = ZI.test(String(de || '')) ? de : ziPlus(pana, -90);
  if (de > pana) [de, pana] = [pana, de];
  const panaExcl = ziPlus(pana, 1);
  const intervale = all('SELECT * FROM sprijin_istoric WHERE student_id = ? AND de_la < ? AND (pana_la IS NULL OR pana_la >= ?) ORDER BY de_la', s.id, panaExcl, de);
  const adaptari = intervale.map((r) => {
    const c = R.COMUTATOARE.find((x) => x.cheie === r.cheie);
    return { cheie: r.cheie, titlu: c ? `${c.ic} ${c.titlu}${c.valori ? ` (${c.valori.find(([v]) => v === r.valoare)?.[1] || ''})` : ''}` : r.cheie, de_la: r.de_la.slice(0, 10), pana_la: r.pana_la ? r.pana_la.slice(0, 10) : null };
  });
  const raspunsuri = all(
    `SELECT a.correct, a.subject, a.created_at, a.session_id, a.homework_id, h.kind FROM answers a LEFT JOIN homework h ON h.id = a.homework_id
     WHERE a.student_id = ? AND a.created_at >= ? AND a.created_at < ?`,
    s.id, de, panaExcl,
  );
  const faraGraba = intervale.filter((r) => r.cheie === 'fara_graba');
  const inFaraGraba = (t) => faraGraba.some((r) => t >= r.de_la && (!r.pana_la || t < r.pana_la));
  const sursa = (a) => (a.session_id ? 'joc' : a.homework_id ? (['bilet', 'test'].includes(a.kind) ? 'bilet' : 'tema') : 'alte');
  const gr = (f) => {
    const m = new Map();
    for (const a of raspunsuri) {
      const k = f(a);
      const x = m.get(k) || { n: 0, ok: 0 };
      x.n++;
      x.ok += a.correct ? 1 : 0;
      m.set(k, x);
    }
    return m;
  };
  const pe = (m, k) => ({ n: m.get(k)?.n || 0, procent: procent(m.get(k)?.ok || 0, m.get(k)?.n || 0) });
  const surse = gr(sursa);
  const materii = gr((a) => a.subject);
  // săptămâna = luni … duminică (după ziua UTC a răspunsului)
  const luni = (t) => {
    const z = String(t).slice(0, 10);
    const d = new Date(`${z}T12:00:00Z`);
    return ziPlus(z, -((d.getUTCDay() + 6) % 7));
  };
  const sapt = gr((a) => luni(a.created_at));
  const fg = gr((a) => (inFaraGraba(a.created_at) ? 'cu' : 'fara'));
  const total = raspunsuri.length;
  const ok = raspunsuri.filter((a) => a.correct).length;
  const pii = one("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ir_pii'") ? one('SELECT * FROM ir_pii WHERE student_id = ?', s.id) : null;
  const ob = (() => {
    try {
      return pii ? JSON.parse(pii.obiective || '[]') : [];
    } catch {
      return [];
    }
  })();
  return {
    elev: { id: s.id, nume: `${s.first_name} ${s.last_name}`.trim() },
    clasa: cls ? { id: cls.id, name: className(cls), an: cls.school_year } : null,
    scoala: one('SELECT name FROM organizations WHERE id = ?', s.org_id)?.name || '',
    invatator: cls?.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id)?.name || '' : '',
    perioada: { de, pana },
    acum: R.etichete(profil(s.id) || {}),
    adaptari,
    progres: {
      total,
      corecte: ok,
      procent: procent(ok, total),
      fara_graba: faraGraba.length ? { cu: pe(fg, 'cu'), fara: pe(fg, 'fara') } : null,
      surse: SURSE.map(([k, titlu]) => ({ cheie: k, titlu, ...pe(surse, k) })).filter((x) => x.n),
      materii: [...materii.keys()].sort((a, b) => materii.get(b).n - materii.get(a).n).slice(0, 8).map((k) => ({ materie: k, nume: numeMaterie(k), ...pe(materii, k) })),
      saptamani: [...sapt.keys()].sort().slice(-12).map((k) => ({ de_la: k, ...pe(sapt, k) })),
    },
    pii: pii ? { inceput: pii.inceput, revizuire: pii.revizuire, obiective: ob.length, atinse: ob.filter((o) => o.stare === 'atins').length } : null,
  };
}

// ---------- rutele școlii (cu cont) ----------
const router = express.Router();
router.use('/students/:id/sprijin', requireUser);

function elevul(req) {
  const s = one('SELECT * FROM students WHERE id = ?', Number(req.params.id));
  if (!s) throw new HttpError(404, 'Elevul nu există.');
  if (!s.class_id) {
    requireOrgAdmin(req.user, s.org_id);
    throw new HttpError(400, 'Profilul de sprijin se pune elevilor dintr-o clasă.');
  }
  const cls = getClassOr404(s.class_id);
  const drepturi = classRights(req.user, cls);
  if (!drepturi.access) throw new HttpError(403, 'Nu aveți acces la această clasă.');
  return { s, cls, manage: drepturi.manage };
}

router.get('/students/:id/sprijin', (req, res) => {
  const { s, manage } = elevul(req);
  const p = profil(s.id);
  res.json({
    profil: p || R.curat({}),
    activ: !!p,
    poate_modifica: manage,
    comutatoare: R.COMUTATOARE,
    istoric: istoric(s.id),
    pii: !!(one("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ir_pii'") && one('SELECT 1 AS x FROM ir_pii WHERE student_id = ?', s.id)),
    acasa: !!one('SELECT 1 AS x FROM family_children WHERE student_id = ?', s.id), // părintele a legat contul de acasă: profilul se vede acolo (doar de citit)
  });
});

router.put('/students/:id/sprijin', (req, res) => {
  const { s, cls, manage } = elevul(req);
  if (!manage) throw new HttpError(403, 'Profilul de sprijin îl modifică învățătorul clasei sau directorul.');
  if (!s.active) throw new HttpError(400, 'Elevul nu mai este în clasă.');
  const { valori, eroare } = R.normalizeaza(req.body);
  if (eroare) throw new HttpError(400, eroare);
  const p = salveaza(s.id, valori, req.user.id);
  // în jurnalul școlii: doar că s-a schimbat (fără comutatoare, fără motiv)
  log(req.user.id, cls.org_id, 'profil de sprijin', { elev: `${s.first_name} ${s.last_name}`.trim(), clasa: className(cls) });
  res.json({ profil: p || R.curat({}), activ: !!p, istoric: istoric(s.id) });
});

router.get('/students/:id/sprijin/fisa', (req, res) => {
  const { s, cls } = elevul(req);
  res.json(fisa(s, cls, { de: req.query.de, pana: req.query.pana }));
});

/** Acasă: profilul școlii (dacă e legat) și etichetele pentru „Setat de învățător: …”. */
function pentruAcasa(studentId) {
  const l = legat(studentId);
  const p = l ? profil(studentId) : null;
  return { legat: l, scoala: p, etichete: p ? R.etichete(p) : [] };
}

/** Nivelul de pornire al întrebărilor acasă (🎯 nivelul potrivit): „Ușor” cu „Tema pe nivelul lui”. */
function nivelImplicit(studentId) {
  const a = pentruAcasa(studentId);
  if (a.legat) return a.scoala?.tema_usoara ? 'usor' : 'normal';
  require('./setari-copil'); // coloana tema_usoara
  return one('SELECT tema_usoara FROM setari_copil WHERE student_id = ?', Number(studentId))?.tema_usoara ? 'usor' : 'normal';
}

/**
 * 🔢 Acasă, la întrebările corectate de server (marea provocare, testul unității): cu „Mai puține variante”, întrebările
 * se păstrează deja cu cel mult 3 variante (și indexul corect refăcut), deci corectarea rămâne aceeași.
 */
function adaptaIntrebari(studentId, lista) {
  if (!Array.isArray(lista) || !require('./setari-copil').pentru(studentId).variante_putine) return lista;
  return lista.map((q) => {
    const { orig, ...x } = R.maiPutine(q);
    return x;
  });
}

module.exports = { adaptaIntrebari, router, profil, salveaza, sterge, adaptariElev, pentruClasa, pentruAcasa, legat, istoric, fisa, nivelImplicit, R };
