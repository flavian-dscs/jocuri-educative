'use strict';
// 📝 Antrenament pentru Evaluarea Națională, acasă (aplicația pentru familii, clasele a II-a și a IV-a).
// Aceleași teste de antrenament ca la școală (curriculum/evaluare-nationala/*.json, scrise de noi, nu teste oficiale),
// lucrate de copil pe telefon sau pe tabletă:
//  - itemii închiși (alegere, adevărat/fals, potrivire) se corectează singuri, la predare;
//  - itemii cu răspuns scris îi corectează părintele, cu baremul, în zona părintelui; un răspuns lăsat gol ia 0;
//  - rezultatul: punctele, procentul, starea pe fiecare arie a probei și lecțiile de reluat (ca la școală);
//  - în planul gratuit: primul test din fiecare probă; cu Premium: toate patru; 💰 bănuți la prima predare a unui test.
// Răspunsurile corecte și baremul nu ajung la copil până nu predă testul (baremul îl vede doar părintele).
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const EN = require('./evaluare-nationala');

const CLASE = [2, 4];
const BANUTI = 15;
const INCHISE = ['alegere', 'adevarat-fals', 'potrivire'];

db.exec(`CREATE TABLE IF NOT EXISTS en_acasa (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  test_id     TEXT NOT NULL,
  raspunsuri  TEXT NOT NULL DEFAULT '[]', -- JSON: răspunsul copilului la fiecare item (în ordinea itemilor)
  puncte      TEXT,                       -- JSON: punctele pe item; null = de corectat de părinte
  stare       TEXT NOT NULL DEFAULT 'in_lucru', -- in_lucru | de_corectat | corectat
  secunde     INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  predat_la   TEXT,
  corectat_la TEXT
)`);
db.exec('CREATE INDEX IF NOT EXISTS en_acasa_copil ON en_acasa (student_id, test_id)');

const F = () => require('./familie');
const json = (v, d) => {
  try {
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};
const procent = (a, b) => (b ? Math.round((100 * a) / b) : null);
const acum = () => new Date().toISOString().slice(0, 19).replace('T', ' ');

/** Clasa copilului, dacă are antrenament (a II-a sau a IV-a); altfel null. */
const clasaEn = (s) => {
  const g = F().gradeOf(s);
  return CLASE.includes(g) ? g : null;
};
const deschis = (t, premium) => premium || t.nr === 1;

/** Ordinea coloanei din dreapta la potrivire: amestecată, dar la fel de fiecare dată (după test și item). */
function amestecat(lista, cheie) {
  let x = [...cheie].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const r = () => ((x = (x * 1103515245 + 12345) >>> 0) / 2 ** 32);
  const v = [...lista];
  for (let i = v.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [v[i], v[j]] = [v[j], v[i]];
  }
  return v;
}

/** Testul pentru copil: textele și cerințele, fără răspunsurile corecte, fără barem. */
function testPentruCopil(t) {
  const P = EN.PROBE[`en${t.clasa}-${t.proba}`];
  return {
    id: t.id, nr: t.nr, titlu: t.titlu, durata: t.durata, proba: P.nume, total: EN.totalTest(t),
    texte: t.texte || [],
    itemi: t.itemi.map((it) => {
      const x = { nr: it.nr, tip: it.tip, cerinta: it.cerinta, max: it.max, text: it.text || null, tabel: it.tabel || null, spatiu: it.spatiu || null, inchis: INCHISE.includes(it.tip) };
      if (it.tip === 'alegere') x.variante = it.variante;
      if (it.tip === 'adevarat-fals') x.afirmatii = it.afirmatii.map((a) => a.text);
      if (it.tip === 'potrivire') {
        x.stanga = it.perechi.map((p) => p[0]);
        x.dreapta = amestecat(it.perechi.map((p) => p[1]), `${t.id}-${it.nr}`);
      }
      return x;
    }),
  };
}

/** Curăță răspunsurile trimise de telefon: câte unul pe item, de forma potrivită tipului. */
function curataRaspunsuri(t, lista) {
  const v = Array.isArray(lista) ? lista : [];
  return t.itemi.map((it, i) => {
    const r = v[i];
    if (it.tip === 'alegere') return Number.isInteger(r) && r >= 0 && r < it.variante.length ? r : null;
    if (it.tip === 'adevarat-fals') return it.afirmatii.map((_, k) => (Array.isArray(r) && typeof r[k] === 'boolean' ? r[k] : null));
    if (it.tip === 'potrivire') {
      const drepte = it.perechi.map((p) => p[1]);
      return it.perechi.map((_, k) => (Array.isArray(r) && drepte.includes(r[k]) ? r[k] : null));
    }
    return typeof r === 'string' ? r.slice(0, 3000) : '';
  });
}

/** Punctele itemilor închiși (și 0 pentru un răspuns scris lăsat gol); null = de corectat de părinte. */
function corecteazaInchise(t, rasp) {
  return t.itemi.map((it, i) => {
    const r = rasp[i];
    if (it.tip === 'alegere') return r === it.corect ? it.max : 0;
    if (it.tip === 'adevarat-fals') return Math.min(it.max, it.afirmatii.filter((a, k) => r?.[k] === a.corect).length);
    if (it.tip === 'potrivire') return Math.min(it.max, it.perechi.filter((p, k) => r?.[k] === p[1]).length);
    return String(r || '').trim() ? null : 0;
  });
}

/** Rezultatul unui test corectat (sau parțial, cu ce s-a corectat până acum): ca rândul unui elev din raportul clasei. */
function rezultat(t, puncte) {
  const P = EN.PROBE[`en${t.clasa}-${t.proba}`];
  const L = EN.lectii();
  const total = EN.totalTest(t);
  const obtinut = puncte.reduce((a, p) => a + (p || 0), 0);
  const pe = {};
  for (const [i, it] of t.itemi.entries()) {
    const a = (pe[it.arie] ||= { ok: 0, max: 0 });
    a.ok += puncte[i] || 0;
    a.max += it.max;
  }
  const p = procent(obtinut, total);
  const gresite = t.itemi.filter((it, i) => puncte[i] != null && puncte[i] < it.max);
  return {
    obtinut, total, procent: p, nivel: EN.nivel(p), niveluri: EN.NIVELURI,
    arii: Object.entries(pe).map(([k, a]) => ({ cheie: k, nume: P.arii[k] || k, ok: a.ok, max: a.max, procent: procent(a.ok, a.max), nivel: EN.nivel(procent(a.ok, a.max)) })),
    puncte_tari: Object.entries(pe).filter(([, a]) => procent(a.ok, a.max) >= 75).map(([k]) => P.arii[k]),
    de_reluat: [...new Set(gresite.flatMap((it) => it.lectii))].slice(0, 6).map((id) => ({ id, titlu: L.get(id)?.titlu || id })),
  };
}

const rand = (id, studentId) => {
  const r = one('SELECT * FROM en_acasa WHERE id = ? AND student_id = ?', Number(id), studentId);
  if (!r) throw new HttpError(404, 'Testul nu există.');
  return r;
};
const ultimul = (studentId, testId) => one('SELECT * FROM en_acasa WHERE student_id = ? AND test_id = ? ORDER BY id DESC LIMIT 1', studentId, testId);

/** Starea unei încercări, pe scurt (pentru liste). */
function pePescurt(r, t) {
  if (!r) return null;
  const puncte = json(r.puncte, null);
  const corectat = r.stare === 'corectat';
  return {
    id: r.id, stare: r.stare, predat_la: r.predat_la, corectat_la: r.corectat_la,
    obtinut: puncte ? puncte.reduce((a, p) => a + (p || 0), 0) : null, total: EN.totalTest(t),
    procent: corectat ? procent(puncte.reduce((a, p) => a + (p || 0), 0), EN.totalTest(t)) : null,
    de_corectat: puncte ? puncte.filter((p) => p == null).length : null,
  };
}

/** Lista probelor și a testelor pentru copil (sau pentru părinte), cu starea fiecăruia. */
function lista(s, { premium = F().premiumCopil(s.id) } = {}) {
  const g = clasaEn(s);
  if (!g) return { disponibil: false };
  return {
    disponibil: true, clasa: g, premium, banuti: BANUTI,
    probe: EN.probePentru(g).map((p) => ({
      cheie: p.cheie, nume: p.nume, durata: p.durata,
      teste: p.teste.map((x) => {
        const t = EN.testul(x.id);
        return { id: x.id, nr: x.nr, titlu: x.titlu, itemi: x.itemi, total: x.total, deschis: deschis(t, premium), ultima: pePescurt(ultimul(s.id, x.id), t) };
      }),
    })),
  };
}

function testulCopilului(s, testId, premium) {
  const g = clasaEn(s);
  if (!g) throw new HttpError(400, 'Antrenamentul pentru Evaluarea Națională este la clasa a II-a și la clasa a IV-a.');
  const t = EN.testul(testId);
  if (t.clasa !== g) throw new HttpError(400, 'Testul este pentru altă clasă.');
  if (!deschis(t, premium)) throw new HttpError(402, 'Celelalte teste de antrenament sunt în Premium. Gratuit: primul test din fiecare probă.');
  return t;
}

/** Copilul deschide un test: continuă încercarea începută sau începe una nouă. */
function porneste(s, testId, { premium = F().premiumCopil(s.id) } = {}) {
  const t = testulCopilului(s, testId, premium);
  let r = ultimul(s.id, t.id);
  if (!r || r.stare !== 'in_lucru') {
    const id = run('INSERT INTO en_acasa (student_id, test_id, raspunsuri) VALUES (?, ?, ?)', s.id, t.id, JSON.stringify(curataRaspunsuri(t, []))).lastInsertRowid;
    r = one('SELECT * FROM en_acasa WHERE id = ?', id);
  }
  return { incercare: { id: r.id, raspunsuri: json(r.raspunsuri, []), secunde: r.secunde }, test: testPentruCopil(t) };
}

/** Salvează răspunsurile pe parcurs (ca să nu se piardă nimic dacă se închide aplicația). */
function salveaza(s, id, raspunsuri, secunde) {
  const r = rand(id, s.id);
  if (r.stare !== 'in_lucru') throw new HttpError(400, 'Testul a fost predat.');
  const t = EN.testul(r.test_id);
  run('UPDATE en_acasa SET raspunsuri = ?, secunde = MAX(secunde, ?) WHERE id = ?', JSON.stringify(curataRaspunsuri(t, raspunsuri)), Math.min(Math.max(Number(secunde) || 0, 0), 4 * 3600), r.id);
  return { ok: true };
}

/** Copilul predă testul: itemii închiși se corectează acum; ceilalți așteaptă părintele. */
function preda(s, id, raspunsuri, secunde) {
  const r = rand(id, s.id);
  if (r.stare !== 'in_lucru') throw new HttpError(400, 'Testul a fost deja predat.');
  const t = EN.testul(r.test_id);
  const rasp = curataRaspunsuri(t, raspunsuri ?? json(r.raspunsuri, []));
  const puncte = corecteazaInchise(t, rasp);
  const stare = puncte.some((p) => p == null) ? 'de_corectat' : 'corectat';
  const prima = !one("SELECT 1 AS x FROM en_acasa WHERE student_id = ? AND test_id = ? AND stare != 'in_lucru'", s.id, t.id);
  run('UPDATE en_acasa SET raspunsuri = ?, puncte = ?, stare = ?, secunde = MAX(secunde, ?), predat_la = ?, corectat_la = ? WHERE id = ?',
    JSON.stringify(rasp), JSON.stringify(puncte), stare, Math.min(Math.max(Number(secunde) || 0, 0), 4 * 3600), acum(), stare === 'corectat' ? acum() : null, r.id);
  if (prima) run('UPDATE students SET coins = coins + ? WHERE id = ?', BANUTI, s.id);
  return { ...pentruCopil(s, r.id), banuti: prima ? BANUTI : 0 };
}

/** Ce vede copilul după predare: la itemii închiși, dacă a răspuns bine și răspunsul corect; la cei scriși, starea. */
function pentruCopil(s, id) {
  const r = rand(id, s.id);
  if (r.stare === 'in_lucru') throw new HttpError(400, 'Testul nu a fost predat.');
  const t = EN.testul(r.test_id);
  const rasp = json(r.raspunsuri, []);
  const puncte = json(r.puncte, []);
  return {
    id: r.id, stare: r.stare, test: testPentruCopil(t),
    itemi: t.itemi.map((it, i) => {
      const x = { nr: it.nr, max: it.max, puncte: puncte[i], raspuns: rasp[i] };
      if (it.tip === 'alegere') x.corect = it.variante[it.corect];
      if (it.tip === 'adevarat-fals') x.corect = it.afirmatii.map((a) => a.corect);
      if (it.tip === 'potrivire') x.corect = it.perechi.map((p) => p[1]);
      return x;
    }),
    rezultat: r.stare === 'corectat' ? rezultat(t, puncte) : null,
    inchise: { obtinut: t.itemi.reduce((a, it, i) => a + (INCHISE.includes(it.tip) ? puncte[i] || 0 : 0), 0), max: t.itemi.reduce((a, it) => a + (INCHISE.includes(it.tip) ? it.max : 0), 0) },
  };
}

// ---------- părintele ----------
/** Încercările predate ale copilului (cele mai noi întâi), pentru zona părintelui. */
function pentruParinte(s) {
  const g = clasaEn(s);
  if (!g) return { disponibil: false, incercari: [] };
  const L = all("SELECT * FROM en_acasa WHERE student_id = ? AND stare != 'in_lucru' ORDER BY predat_la DESC, id DESC LIMIT 60", s.id);
  return {
    disponibil: true, clasa: g,
    incercari: L.map((r) => {
      const t = EN.testul(r.test_id);
      return { ...pePescurt(r, t), test_id: t.id, nr: t.nr, titlu: t.titlu, proba: EN.PROBE[`en${t.clasa}-${t.proba}`].nume, secunde: r.secunde };
    }),
    de_corectat: L.filter((r) => r.stare === 'de_corectat').length,
  };
}
const deCorectat = (studentId) => one("SELECT COUNT(*) AS n FROM en_acasa WHERE student_id = ? AND stare = 'de_corectat'", studentId).n;

/** Testul întreg pentru părinte: cerințele, răspunsurile copilului, punctele de până acum și baremul fiecărui item. */
function corectare(s, id) {
  const r = rand(id, s.id);
  if (r.stare === 'in_lucru') throw new HttpError(400, 'Copilul nu a predat încă testul.');
  const t = EN.testPentruTipar(r.test_id);
  const rasp = json(r.raspunsuri, []);
  const puncte = json(r.puncte, []);
  return {
    id: r.id, stare: r.stare, predat_la: r.predat_la, secunde: r.secunde,
    test: { id: t.id, nr: t.nr, titlu: t.titlu, proba: t.proba_nume, clasa: t.clasa_nume, durata: t.durata, total: t.total, texte: t.texte || [] },
    itemi: t.itemi.map((it, i) => ({ ...it, inchis: INCHISE.includes(it.tip), raspuns: rasp[i], puncte: puncte[i] })),
    rezultat: rezultat(EN.testul(r.test_id), puncte),
  };
}

/** Părintele pune punctele itemilor scriși (după barem); când toți au puncte, testul e corectat. */
function puncteaza(s, id, lista) {
  const r = rand(id, s.id);
  if (r.stare === 'in_lucru') throw new HttpError(400, 'Copilul nu a predat încă testul.');
  const t = EN.testul(r.test_id);
  const puncte = json(r.puncte, []);
  const noi = Array.isArray(lista) ? lista : [];
  for (const [i, it] of t.itemi.entries()) {
    if (INCHISE.includes(it.tip)) continue;
    const v = noi[i];
    if (v === null || v === undefined || v === '') continue;
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > it.max) throw new HttpError(400, `Itemul ${it.nr}: punctajul este între 0 și ${it.max}.`);
    puncte[i] = n;
  }
  const gata = puncte.every((p) => p != null);
  run('UPDATE en_acasa SET puncte = ?, stare = ?, corectat_la = ? WHERE id = ?', JSON.stringify(puncte), gata ? 'corectat' : 'de_corectat', gata ? acum() : null, r.id);
  return corectare(s, r.id);
}

module.exports = { CLASE, BANUTI, INCHISE, clasaEn, testPentruCopil, curataRaspunsuri, corecteazaInchise, rezultat, lista, porneste, salveaza, preda, pentruCopil, pentruParinte, deCorectat, corectare, puncteaza };
