'use strict';
// 💬 Legătura cu părinții: anunțuri (pentru o clasă sau pentru toată școala), mesaje între familie și învățătorii clasei
// și cereri online (anunț de absență, învoire, o discuție, adeverință de elev, altă cerere).
// Doar adulți: copiii nu văd și nu scriu mesaje (aplicația copilului nu are nimic de aici).
// Familia intră cu linkul pentru părinți (același ca pagina părinților) sau din aplicația pentru familii (zona părintelui).
// Mesajele și cererile către învățător le văd învățătorul clasei și profesorii clasei; directorul doar dacă clasa nu are
// învățător. Cererile pentru secretariat le văd secretariatul și directorul. Totul se șterge după 400 de zile.
const express = require('express');
const { db, one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage, orgRole, ROLURI_PERSONAL } = require('../auth');
const { className } = require('../domain');

db.exec(`
CREATE TABLE IF NOT EXISTS lp_anunturi (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id    INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  titlu       TEXT NOT NULL,
  text        TEXT NOT NULL,
  important   INTEGER NOT NULL DEFAULT 0,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lp_anunturi ON lp_anunturi(org_id, class_id, id);
CREATE TABLE IF NOT EXISTS lp_anunt_citit (
  anunt_id    INTEGER NOT NULL REFERENCES lp_anunturi(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  at          TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (anunt_id, student_id)
);
CREATE TABLE IF NOT EXISTS lp_mesaje (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id    INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  din         TEXT NOT NULL CHECK (din IN ('familie','scoala')),
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  semnatura   TEXT,
  text        TEXT NOT NULL,
  citit_la    TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lp_mesaje ON lp_mesaje(student_id, id);
CREATE INDEX IF NOT EXISTS idx_lp_mesaje_clasa ON lp_mesaje(class_id, din, citit_la);
CREATE TABLE IF NOT EXISTS lp_cereri (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  student_id    INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id      INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  tip           TEXT NOT NULL,
  catre         TEXT NOT NULL CHECK (catre IN ('invatator','secretariat')),
  de            TEXT,
  pana          TEXT,
  text          TEXT NOT NULL,
  semnatura     TEXT,
  stare         TEXT NOT NULL DEFAULT 'noua' CHECK (stare IN ('noua','in_lucru','rezolvata','respinsa')),
  raspuns       TEXT,
  raspuns_de    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  raspuns_la    TEXT,
  vazut_familie INTEGER NOT NULL DEFAULT 1,
  adeverinta_id INTEGER,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lp_cereri_org ON lp_cereri(org_id, catre, stare);
CREATE INDEX IF NOT EXISTS idx_lp_cereri_elev ON lp_cereri(student_id, id);
CREATE INDEX IF NOT EXISTS idx_lp_cereri_clasa ON lp_cereri(class_id, catre, stare);
CREATE TABLE IF NOT EXISTS lp_setari (
  class_id  INTEGER PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
  mesaje    INTEGER NOT NULL DEFAULT 1,
  program   TEXT
);
`);

const PASTRARE_ZILE = 400;
const MAX_MESAJE_ZI = 20;
const MAX_CERERI_ZI = 10;
const MAX_TEXT = 2000;
const MAX_ANUNT = 5000;
const SECRETARIAT = ['superadmin', 'director', 'secretariat'];

/** Tipurile de cereri: cui ajung și ce scrie familia. Nu sunt formulare oficiale: școala hotărăște după regulamentul ei. */
const TIPURI = {
  absenta: { nume: 'Anunț de absență', ic: '🤒', catre: 'invatator', perioada: true, ajutor: 'Copilul lipsește sau a lipsit (boală, o situație în familie). Actul medical, dacă este cazul, se predă învățătorului, după regulamentul școlii.' },
  invoire: { nume: 'Cerere de învoire', ic: '🗓️', catre: 'invatator', perioada: true, ajutor: 'Pentru o absență știută dinainte (o programare, o competiție, un eveniment în familie). Învățătorul o aprobă sau o duce mai departe, după regulamentul școlii.' },
  discutie: { nume: 'O discuție cu învățătorul', ic: '🤝', catre: 'invatator', ajutor: 'Scrieți despre ce ați vrea să vorbiți și când v-ar fi bine. Învățătorul vă propune o zi și o oră.' },
  adeverinta: { nume: 'Adeverință de elev', ic: '📄', catre: 'secretariat', ajutor: 'Scrieți la ce vă trebuie adeverința (de exemplu: la medicul de familie, la un club sportiv). O ridicați de la secretariat, semnată și ștampilată.' },
  alta: { nume: 'Altă cerere', ic: '✉️', catre: 'invatator', ajutor: 'Orice altă cerere către învățător. Dacă ține de secretariat, învățătorul o trimite mai departe.' },
};
const STARI = { noua: 'Nouă', in_lucru: 'În lucru', rezolvata: 'Rezolvată', respinsa: 'Nu se poate' };

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const eData = (d) => /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(d || '')) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`));
/** Text de la oameni: fără caractere de control (rândurile noi rămân), fără spații la capete. */
const curat = (s, max) => String(s ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, max);
const scurt = (s, n = 160) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const numeElev = (s) => `${s.last_name || ''} ${s.first_name}`.trim();

/** Ce s-a scris acum mai mult de 400 de zile se șterge (la pornire și o dată pe zi). */
function curata() {
  const limita = `-${PASTRARE_ZILE} days`;
  run("DELETE FROM lp_mesaje WHERE created_at < datetime('now', ?)", limita);
  run("DELETE FROM lp_anunturi WHERE created_at < datetime('now', ?)", limita);
  run("DELETE FROM lp_cereri WHERE created_at < datetime('now', ?)", limita);
}
curata();
setInterval(() => { try { curata(); } catch (e) { console.error('Legătura cu părinții (curățare):', e.message); } }, 24 * 3600e3).unref();

// ---------- cine vede ce ----------
/** Mesajele și cererile către învățător: învățătorul clasei și profesorii ei; directorul doar dacă clasa nu are învățător. */
function poateMesaje(user, cls) {
  if (!user || !cls) return false;
  const role = orgRole(user, cls.org_id);
  if (!role || ROLURI_PERSONAL.includes(role)) return false;
  if (cls.homeroom_user_id === user.id) return true;
  if (one('SELECT 1 AS x FROM class_teachers WHERE class_id = ? AND user_id = ?', cls.id, user.id)) return true;
  return (role === 'director' || role === 'superadmin') && !cls.homeroom_user_id;
}
const poateManage = (user, cls) => {
  try {
    requireClassManage(user, cls);
    return true;
  } catch {
    return false;
  }
};
const setari = (classId) => one('SELECT mesaje, program FROM lp_setari WHERE class_id = ?', classId) || { mesaje: 1, program: null };
const eSecretariat = (user, orgId) => SECRETARIAT.includes(orgRole(user, orgId));

// ---------- anunțurile ----------
/** Anunțurile pe care le vede familia unui elev: ale clasei și ale școlii (cele mai noi întâi). */
function anunturiElev(s) {
  return all(
    `SELECT a.*, u.name AS autor, c.at AS citit_la FROM lp_anunturi a LEFT JOIN users u ON u.id = a.created_by
       LEFT JOIN lp_anunt_citit c ON c.anunt_id = a.id AND c.student_id = ?
      WHERE a.org_id = ? AND (a.class_id = ? OR a.class_id IS NULL) ORDER BY a.id DESC LIMIT 40`,
    s.id, s.org_id, s.class_id || 0,
  ).map((a) => ({ id: a.id, titlu: a.titlu, text: a.text, important: !!a.important, scoala: a.class_id == null, autor: a.autor || '', created_at: a.created_at, citit: !!a.citit_la }));
}
/** Familiile care primesc anunțul: elevii activi ai clasei sau ai școlii. */
const eleviAnunt = (a) => (a.class_id
  ? all('SELECT * FROM students WHERE class_id = ? AND active = 1', a.class_id)
  : all('SELECT s.* FROM students s JOIN classes c ON c.id = s.class_id WHERE s.org_id = ? AND s.active = 1 AND c.active = 1', a.org_id));
function anuntOut(a) {
  const elevi = eleviAnunt(a);
  const citite = one(`SELECT COUNT(*) AS n FROM lp_anunt_citit WHERE anunt_id = ? AND student_id IN (${elevi.map(() => '?').join(',') || 'NULL'})`, a.id, ...elevi.map((e) => e.id)).n;
  return { id: a.id, titlu: a.titlu, text: a.text, important: !!a.important, scoala: a.class_id == null, autor: a.autor || '', created_by: a.created_by, created_at: a.created_at, citite, total: elevi.length };
}

// ---------- mesajele ----------
const mesajOut = (m) => ({ id: m.id, din: m.din, text: m.text, semnatura: m.semnatura || null, autor: m.autor || null, citit: !!m.citit_la, created_at: m.created_at });
const firul = (studentId) => all('SELECT m.*, u.name AS autor FROM lp_mesaje m LEFT JOIN users u ON u.id = m.user_id WHERE m.student_id = ? ORDER BY m.id DESC LIMIT 200', studentId).reverse().map(mesajOut);

// ---------- cererile ----------
function cerereOut(c) {
  const t = TIPURI[c.tip] || TIPURI.alta;
  return {
    id: c.id, tip: c.tip, tip_nume: t.nume, ic: t.ic, catre: c.catre, de: c.de, pana: c.pana, text: c.text, semnatura: c.semnatura || null,
    stare: c.stare, stare_nume: STARI[c.stare], raspuns: c.raspuns || null, raspuns_autor: c.raspuns_autor || null, raspuns_la: c.raspuns_la,
    adeverinta_id: c.adeverinta_id || null, created_at: c.created_at, vazut_familie: !!c.vazut_familie,
  };
}
const CERERE_SQL = 'SELECT c.*, u.name AS raspuns_autor FROM lp_cereri c LEFT JOIN users u ON u.id = c.raspuns_de';

/** Câte lucruri noi are familia: mesaje necitite de la școală, anunțuri importante neconfirmate, răspunsuri la cereri. */
function noiFamilie(s) {
  if (!s.class_id) return 0;
  const m = one("SELECT COUNT(*) AS n FROM lp_mesaje WHERE student_id = ? AND din = 'scoala' AND citit_la IS NULL", s.id).n;
  const a = one(
    `SELECT COUNT(*) AS n FROM lp_anunturi a WHERE a.org_id = ? AND (a.class_id = ? OR a.class_id IS NULL)
       AND NOT EXISTS (SELECT 1 FROM lp_anunt_citit c WHERE c.anunt_id = a.id AND c.student_id = ?)`,
    s.org_id, s.class_id, s.id,
  ).n;
  const c = one('SELECT COUNT(*) AS n FROM lp_cereri WHERE student_id = ? AND vazut_familie = 0', s.id).n;
  return m + a + c + require('./raport-zilnic').necititeFamilie(s);
}

/** Câte lucruri noi are școala într-o clasă (pentru cine vede mesajele): mesaje necitite și cereri noi. */
function noiClasa(user, cls) {
  if (!poateMesaje(user, cls)) return 0;
  const m = one("SELECT COUNT(*) AS n FROM lp_mesaje m JOIN students s ON s.id = m.student_id WHERE s.class_id = ? AND m.din = 'familie' AND m.citit_la IS NULL", cls.id).n;
  const c = one("SELECT COUNT(*) AS n FROM lp_cereri WHERE class_id = ? AND catre = 'invatator' AND stare = 'noua'", cls.id).n;
  return m + c;
}

// ---------- vestea pentru părinții din aplicația pentru familii ----------
/** Pune vestea la mesajele părinților din aplicație, pe telefon (dacă au notificările pornite) și pe email (dacă nu au ales „niciodată”). */
function anuntaFamilia(studentIds, { title, text, tag, tip = null, cheie = null }) {
  if (!studentIds.length) return 0;
  // 🔔 și pe pagina părinților (linkul fără cont): lista de notificări și, dacă familia a cerut, telefonul
  if (tip && cheie) require('../notificari-familii').laScoala(studentIds, { tip, cheie, title, text });
  const N = require('../notificari');
  const P = require('../push');
  let n = 0;
  const rows = all(
    `SELECT p.*, s.id AS sid, s.parent_token FROM family_children f JOIN parents p ON p.id = f.parent_id JOIN students s ON s.id = f.student_id
      WHERE f.student_id IN (${studentIds.map(() => '?').join(',')}) AND s.active = 1`,
    ...studentIds,
  );
  for (const p of rows) {
    const data = { text: scurt(text, 300) };
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'scoala', ?, ?)", p.id, p.sid, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref !== 'niciodata') N.trimiteAcum(p, id).catch(() => {});
    else run('UPDATE notificari SET emailed = 1 WHERE id = ?', id);
    P.laParinte(p.id, { title, body: scurt(text, 140), url: p.parent_token ? `/parinte/${p.parent_token}` : '/familie', tag: `${tag}-${p.sid}` }).catch(() => {});
    n++;
  }
  return n;
}

// ======================================================================
// Familia (fără cont: linkul pentru părinți)
// ======================================================================
const pub = express.Router();

function familia(req) {
  const token = String(req.params.token || '');
  const s = token.length >= 20 && token.length <= 40 ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', token) : null;
  if (!s) throw new HttpError(404, 'Linkul nu mai este valabil. Cereți un link nou de la învățător.');
  const cls = s.class_id ? one('SELECT * FROM classes WHERE id = ?', s.class_id) : null;
  if (!cls) throw new HttpError(400, 'Copilul nu este într-o clasă.');
  return { s, cls };
}

pub.get('/parinte/:token/scoala', (req, res) => {
  const { s, cls } = familia(req);
  const st = setari(cls.id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  res.json({
    clasa: className(cls),
    invatator: inv?.name || '',
    mesaje_pornite: !!st.mesaje,
    program: st.program || null,
    anunturi: anunturiElev(s),
    mesaje: firul(s.id),
    cereri: all(`${CERERE_SQL} WHERE c.student_id = ? ORDER BY c.id DESC LIMIT 30`, s.id).map(cerereOut),
    tipuri: Object.entries(TIPURI).map(([cheie, t]) => ({ cheie, ...t })),
    rapoarte: require('./raport-zilnic').rapoarteFamilie(s),
    noi: noiFamilie(s),
  });
});

// 📝 raportul zilei: „Am citit”
pub.post('/parinte/:token/rapoarte/:id/citit', (req, res) => {
  const { s } = familia(req);
  require('./raport-zilnic').citeste(s, req.params.id);
  res.json({ ok: true, noi: noiFamilie(s) });
});

pub.post('/parinte/:token/anunturi/:id/citit', (req, res) => {
  const { s } = familia(req);
  const a = one('SELECT * FROM lp_anunturi WHERE id = ? AND org_id = ? AND (class_id = ? OR class_id IS NULL)', Number(req.params.id), s.org_id, s.class_id);
  if (!a) throw new HttpError(404, 'Anunțul nu mai există.');
  run('INSERT OR IGNORE INTO lp_anunt_citit (anunt_id, student_id) VALUES (?, ?)', a.id, s.id);
  res.json({ ok: true, noi: noiFamilie(s) });
});

// 🔔 notificările familiei pe pagina părinților: lista, „marchează citite”, ce vrea să primească și telefoanele
function elevLink(req) {
  const token = String(req.params.token || '');
  const s = token.length >= 20 && token.length <= 40 ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', token) : null;
  if (!s) throw new HttpError(404, 'Linkul nu mai este valabil. Cereți un link nou de la învățător.');
  return require('../notificari-familii').pentruElev(s.id);
}
const NFp = () => require('../notificari-familii');
pub.get('/parinte/:token/notificari', (req, res) => res.json({ notificari: NFp().pentruPagina(elevLink(req)) }));
pub.post('/parinte/:token/notificari/citite', (req, res) => {
  const f = elevLink(req);
  NFp().marcheazaCitite(f, req.body?.ids);
  res.json({ notificari: NFp().pentruPagina(f) });
});
pub.put('/parinte/:token/notificari/preferinte', (req, res) => {
  const f = elevLink(req);
  NFp().salveazaPreferinte(f, req.body?.tipuri);
  res.json({ notificari: NFp().pentruPagina(f) });
});
pub.post('/parinte/:token/notificari/telefon', async (req, res) => {
  const f = elevLink(req);
  const r = await NFp().aboneaza(f, req.body?.abonament);
  if (!r.ok) throw new HttpError(r.motiv === 'indisponibil' ? 404 : 400, r.motiv === 'indisponibil' ? 'Notificările pe telefon nu sunt pornite pe acest server.' : 'Telefonul nu a putut fi abonat. Încercați din nou.');
  res.status(201).json({ notificari: NFp().pentruPagina(f) });
});
pub.post('/parinte/:token/notificari/telefon/stare', (req, res) => res.json({ abonat: NFp().esteAbonat(elevLink(req), req.body?.endpoint) }));
pub.post('/parinte/:token/notificari/telefon/opreste', (req, res) => {
  const f = elevLink(req);
  NFp().dezaboneaza(f, req.body?.endpoint);
  res.json({ notificari: NFp().pentruPagina(f) });
});
// ✉️ pe email (rezumatul zilei, seara)
pub.post('/parinte/:token/notificari/email', async (req, res) => {
  const f = elevLink(req);
  const r = await NFp().emailCere(f, req.body || {});
  if (!r.ok) throw new HttpError(400, r.motiv);
  res.status(201).json({ notificari: NFp().pentruPagina(f), deja: !!r.deja });
});
pub.put('/parinte/:token/notificari/email', (req, res) => {
  const f = elevLink(req);
  if (!NFp().emailMod(f, req.body?.mod)) throw new HttpError(400, 'Scrieți întâi adresa de email.');
  res.json({ notificari: NFp().pentruPagina(f) });
});
pub.delete('/parinte/:token/notificari/email', (req, res) => {
  const f = elevLink(req);
  NFp().emailScoate(f);
  res.json({ notificari: NFp().pentruPagina(f) });
});

/** Familia a deschis mesajele și cererile: mesajele școlii și răspunsurile la cereri devin văzute. */
pub.post('/parinte/:token/scoala/vazut', (req, res) => {
  const { s } = familia(req);
  run("UPDATE lp_mesaje SET citit_la = datetime('now') WHERE student_id = ? AND din = 'scoala' AND citit_la IS NULL", s.id);
  run('UPDATE lp_cereri SET vazut_familie = 1 WHERE student_id = ? AND vazut_familie = 0', s.id);
  res.json({ ok: true, noi: noiFamilie(s) });
});

pub.post('/parinte/:token/mesaje', (req, res) => {
  const { s, cls } = familia(req);
  if (!setari(cls.id).mesaje) throw new HttpError(403, 'Învățătorul a oprit mesajele pentru clasă. Puteți folosi cererile de mai jos sau vorbi cu învățătorul la școală.');
  const text = curat(req.body?.text, MAX_TEXT);
  if (text.length < 2) throw new HttpError(400, 'Scrieți mesajul.');
  const semnatura = curat(req.body?.semnatura, 60).replace(/\n/g, ' ') || null;
  const ultim = one("SELECT created_at FROM lp_mesaje WHERE student_id = ? AND din = 'familie' ORDER BY id DESC LIMIT 1", s.id);
  if (ultim && Date.now() - Date.parse(`${ultim.created_at.replace(' ', 'T')}Z`) < 3000) throw new HttpError(429, 'Mai încet, vă rog: mesajul anterior abia a plecat.');
  if (one("SELECT COUNT(*) AS n FROM lp_mesaje WHERE student_id = ? AND din = 'familie' AND created_at >= datetime('now', '-1 day')", s.id).n >= MAX_MESAJE_ZI) {
    throw new HttpError(429, `Ați trimis azi ${MAX_MESAJE_ZI} de mesaje. Pentru ceva urgent, sunați la școală.`);
  }
  run("INSERT INTO lp_mesaje (student_id, class_id, din, semnatura, text) VALUES (?, ?, 'familie', ?, ?)", s.id, cls.id, semnatura, text);
  res.status(201).json({ mesaje: firul(s.id) });
});

pub.post('/parinte/:token/cereri', (req, res) => {
  const { s, cls } = familia(req);
  const tip = String(req.body?.tip || '');
  const t = TIPURI[tip];
  if (!t) throw new HttpError(400, 'Alegeți ce fel de cerere este.');
  const text = curat(req.body?.text, MAX_TEXT);
  if (text.length < 3) throw new HttpError(400, tip === 'adeverinta' ? 'Scrieți la ce vă trebuie adeverința.' : 'Scrieți pe scurt cererea.');
  let de = null;
  let pana = null;
  if (t.perioada) {
    de = String(req.body?.de || '');
    pana = String(req.body?.pana || de);
    if (!eData(de) || !eData(pana)) throw new HttpError(400, 'Alegeți zilele (de la … până la …).');
    if (pana < de) throw new HttpError(400, 'Ziua de sfârșit este înaintea zilei de început.');
    if ((Date.parse(pana) - Date.parse(de)) / 864e5 > 60) throw new HttpError(400, 'Perioada poate avea cel mult 60 de zile.');
  }
  if (one("SELECT COUNT(*) AS n FROM lp_cereri WHERE student_id = ? AND created_at >= datetime('now', '-1 day')", s.id).n >= MAX_CERERI_ZI) {
    throw new HttpError(429, `Ați trimis azi ${MAX_CERERI_ZI} cereri. Continuați mâine sau sunați la școală.`);
  }
  const semnatura = curat(req.body?.semnatura, 60).replace(/\n/g, ' ') || null;
  run('INSERT INTO lp_cereri (org_id, student_id, class_id, tip, catre, de, pana, text, semnatura) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    s.org_id, s.id, cls.id, tip, t.catre, de, pana, text, semnatura);
  res.status(201).json({ cereri: all(`${CERERE_SQL} WHERE c.student_id = ? ORDER BY c.id DESC LIMIT 30`, s.id).map(cerereOut) });
});

// ======================================================================
// Școala (cu cont)
// ======================================================================
const router = express.Router();
router.use(requireUser);

function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  return cls;
}
function clasaMesaje(req) {
  const cls = clasa(req);
  if (!poateMesaje(req.user, cls)) throw new HttpError(403, 'Mesajele și cererile familiilor le văd învățătorul clasei și profesorii clasei.');
  return cls;
}
function elevulClasei(cls, sid) {
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ?', Number(sid), cls.id);
  if (!s) throw new HttpError(404, 'Elevul nu este în această clasă.');
  return s;
}

router.get('/classes/:id/legatura/noi', (req, res) => {
  const cls = clasa(req);
  res.json({ noi: noiClasa(req.user, cls) });
});

router.get('/classes/:id/legatura', (req, res) => {
  const cls = clasa(req);
  const mesaje = poateMesaje(req.user, cls);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const inAplicatie = new Set(all(`SELECT DISTINCT f.student_id FROM family_children f JOIN students s ON s.id = f.student_id WHERE s.class_id = ?`, cls.id).map((r) => r.student_id));
  const anunturi = all(
    `SELECT a.*, u.name AS autor FROM lp_anunturi a LEFT JOIN users u ON u.id = a.created_by
      WHERE a.org_id = ? AND (a.class_id = ? OR a.class_id IS NULL) ORDER BY a.id DESC LIMIT 40`, cls.org_id, cls.id,
  ).map(anuntOut);
  let conversatii = [];
  let cereri = [];
  if (mesaje) {
    const ultime = new Map(all(
      `SELECT m.* FROM lp_mesaje m JOIN (SELECT student_id, MAX(id) AS mid FROM lp_mesaje WHERE student_id IN (SELECT id FROM students WHERE class_id = ?) GROUP BY student_id) x ON x.mid = m.id`, cls.id,
    ).map((m) => [m.student_id, m]));
    const necitite = new Map(all(
      `SELECT m.student_id, COUNT(*) AS n FROM lp_mesaje m JOIN students s ON s.id = m.student_id WHERE s.class_id = ? AND m.din = 'familie' AND m.citit_la IS NULL GROUP BY m.student_id`, cls.id,
    ).map((r) => [r.student_id, r.n]));
    conversatii = elevi.map((s) => {
      const u = ultime.get(s.id);
      return { student_id: s.id, nume: numeElev(s), gender: s.gender, are_link: !!s.parent_token, in_aplicatie: inAplicatie.has(s.id), necitite: necitite.get(s.id) || 0, ultim: u ? { din: u.din, text: scurt(u.text, 90), created_at: u.created_at } : null };
    }).sort((a, b) => (b.necitite - a.necitite) || String(b.ultim?.created_at || '').localeCompare(String(a.ultim?.created_at || '')) || a.nume.localeCompare(b.nume, 'ro'));
    cereri = all(`${CERERE_SQL} WHERE c.class_id = ? ORDER BY CASE c.stare WHEN 'noua' THEN 0 WHEN 'in_lucru' THEN 1 ELSE 2 END, c.id DESC LIMIT 100`, cls.id)
      .map((c) => ({ ...cerereOut(c), elev: numeElev(one('SELECT first_name, last_name FROM students WHERE id = ?', c.student_id) || { first_name: '' }), student_id: c.student_id }));
  }
  res.json({
    clasa: className(cls),
    poate_anunt: poateManage(req.user, cls),
    poate_mesaje: mesaje,
    setari: setari(cls.id),
    familii: { elevi: elevi.length, cu_link: elevi.filter((s) => s.parent_token).length, in_aplicatie: inAplicatie.size },
    anunturi,
    conversatii,
    cereri,
    tipuri: Object.entries(TIPURI).map(([cheie, t]) => ({ cheie, nume: t.nume, ic: t.ic, catre: t.catre })),
    stari: STARI,
  });
});

router.get('/classes/:id/legatura/elevi/:sid', (req, res) => {
  const cls = clasaMesaje(req);
  const s = elevulClasei(cls, req.params.sid);
  // mesajele familiei devin „citite” doar când le deschide învățătorul/dirigintele (sau, la o clasă fără el, oricine o
  // conduce): un alt profesor al clasei care se uită la fir nu le scoate din „noi” ale învățătoarei
  if (!cls.homeroom_user_id || cls.homeroom_user_id === req.user.id) run("UPDATE lp_mesaje SET citit_la = datetime('now') WHERE student_id = ? AND din = 'familie' AND citit_la IS NULL", s.id);
  res.json({ elev: { id: s.id, nume: numeElev(s), are_link: !!s.parent_token }, mesaje: firul(s.id), cereri: all(`${CERERE_SQL} WHERE c.student_id = ? ORDER BY c.id DESC LIMIT 30`, s.id).map(cerereOut) });
});

router.post('/classes/:id/legatura/elevi/:sid/mesaje', (req, res) => {
  const cls = clasaMesaje(req);
  const s = elevulClasei(cls, req.params.sid);
  const text = curat(req.body?.text, MAX_TEXT);
  if (text.length < 2) throw new HttpError(400, 'Scrieți mesajul.');
  const mid = Number(run("INSERT INTO lp_mesaje (student_id, class_id, din, user_id, text) VALUES (?, ?, 'scoala', ?, ?)", s.id, cls.id, req.user.id, text).lastInsertRowid);
  anuntaFamilia([s.id], { title: `💬 Mesaj de la ${req.user.name} (${className(cls)})`, text, tag: 'lp-mesaj', tip: 'mesaj', cheie: `mesaj:${mid}` });
  res.status(201).json({ mesaje: firul(s.id) });
});

function citesteAnunt(b) {
  const titlu = curat(b?.titlu, 120).replace(/\n/g, ' ');
  if (titlu.length < 3) throw new HttpError(400, 'Scrieți titlul anunțului.');
  const text = curat(b?.text, MAX_ANUNT);
  if (text.length < 3) throw new HttpError(400, 'Scrieți textul anunțului.');
  return { titlu, text, important: b?.important ? 1 : 0 };
}
function publicaAnunt(orgId, classId, v, user) {
  const id = Number(run('INSERT INTO lp_anunturi (org_id, class_id, titlu, text, important, created_by) VALUES (?, ?, ?, ?, ?, ?)', orgId, classId, v.titlu, v.text, v.important, user.id).lastInsertRowid);
  const a = one('SELECT a.*, u.name AS autor FROM lp_anunturi a LEFT JOIN users u ON u.id = a.created_by WHERE a.id = ?', id);
  const elevi = eleviAnunt(a);
  anuntaFamilia(elevi.map((e) => e.id), { title: `${v.important ? '❗' : '📣'} ${v.titlu}`, text: v.text, tag: `lp-anunt-${id}`, tip: 'anunt', cheie: `anunt:s:${id}` });
  log(user.id, orgId, classId ? 'anunț pentru clasă' : 'anunț pentru școală', { titlu: v.titlu, important: !!v.important, familii: elevi.length });
  return anuntOut(a);
}

router.post('/classes/:id/anunturi', (req, res) => {
  const cls = clasa(req);
  requireClassManage(req.user, cls);
  res.status(201).json({ anunt: publicaAnunt(cls.org_id, cls.id, citesteAnunt(req.body), req.user) });
});

router.delete('/classes/:id/anunturi/:aid', (req, res) => {
  const cls = clasa(req);
  const a = one('SELECT * FROM lp_anunturi WHERE id = ? AND class_id = ?', Number(req.params.aid), cls.id);
  if (!a) throw new HttpError(404, 'Anunțul nu există.');
  if (a.created_by !== req.user.id) requireClassManage(req.user, cls);
  run('DELETE FROM lp_anunturi WHERE id = ?', a.id);
  require('../notificari-familii').retrage(`anunt:s:${a.id}:`, { prefix: true });
  res.json({ ok: true });
});

/** Cine a confirmat că a citit un anunț și cine nu (doar pentru elevii clasei). */
router.get('/classes/:id/anunturi/:aid/citiri', (req, res) => {
  const cls = clasa(req);
  const a = one('SELECT * FROM lp_anunturi WHERE id = ? AND org_id = ? AND (class_id = ? OR class_id IS NULL)', Number(req.params.aid), cls.org_id, cls.id);
  if (!a) throw new HttpError(404, 'Anunțul nu există.');
  const citit = new Map(all('SELECT student_id, at FROM lp_anunt_citit WHERE anunt_id = ?', a.id).map((r) => [r.student_id, r.at]));
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  res.json({ elevi: elevi.map((s) => ({ id: s.id, nume: numeElev(s), citit_la: citit.get(s.id) || null, are_link: !!s.parent_token })) });
});

router.put('/classes/:id/legatura/setari', (req, res) => {
  const cls = clasa(req);
  requireClassManage(req.user, cls);
  const mesaje = req.body?.mesaje === false || req.body?.mesaje === 0 ? 0 : 1;
  const program = curat(req.body?.program, 200).replace(/\n/g, ' ') || null;
  run('INSERT INTO lp_setari (class_id, mesaje, program) VALUES (?, ?, ?) ON CONFLICT(class_id) DO UPDATE SET mesaje = excluded.mesaje, program = excluded.program', cls.id, mesaje, program);
  res.json({ setari: setari(cls.id) });
});

/** Răspunsul la o cerere (starea și un rând pentru familie). Familia primește vestea când cererea are un răspuns nou. */
function raspundeCerere(c, b, user) {
  const stare = String(b?.stare || c.stare);
  if (!STARI[stare]) throw new HttpError(400, 'Starea cererii nu este validă.');
  const raspuns = b?.raspuns === undefined ? c.raspuns : (curat(b.raspuns, MAX_TEXT) || null);
  if (stare === 'respinsa' && !raspuns) throw new HttpError(400, 'Scrieți familiei de ce cererea nu se poate rezolva.');
  const nou = raspuns !== c.raspuns || stare !== c.stare;
  if (!nou) return false;
  run("UPDATE lp_cereri SET stare = ?, raspuns = ?, raspuns_de = ?, raspuns_la = datetime('now'), vazut_familie = 0 WHERE id = ?", stare, raspuns, user.id, c.id);
  const t = TIPURI[c.tip] || TIPURI.alta;
  anuntaFamilia([c.student_id], { title: `📝 ${t.nume}: ${STARI[stare].toLowerCase()}`, text: raspuns || `Cererea are acum starea „${STARI[stare]}”.`, tag: `lp-cerere-${c.id}`, tip: 'cerere', cheie: `cerere:s:${c.id}:${stare}` });
  return true;
}

router.put('/classes/:id/cereri/:cid', (req, res) => {
  const cls = clasaMesaje(req);
  const c = one("SELECT * FROM lp_cereri WHERE id = ? AND class_id = ? AND catre = 'invatator'", Number(req.params.cid), cls.id);
  if (!c) throw new HttpError(404, 'Cererea nu există sau a fost trimisă la secretariat.');
  if (req.body?.catre === 'secretariat') {
    const nota = curat(req.body?.nota, 500);
    run("UPDATE lp_cereri SET catre = 'secretariat', stare = 'noua', text = ? WHERE id = ?", nota ? `${c.text}\n\n(Nota învățătorului: ${nota})` : c.text, c.id);
    anuntaFamilia([c.student_id], { title: '📝 Cererea a ajuns la secretariat', text: `Învățătorul a trimis cererea dumneavoastră la secretariatul școlii.${nota ? ` ${nota}` : ''}`, tag: `lp-cerere-${c.id}`, tip: 'cerere', cheie: `cerere:s:${c.id}:secretariat` });
    run('UPDATE lp_cereri SET vazut_familie = 0 WHERE id = ?', c.id);
    return res.json({ ok: true, trimisa: true });
  }
  raspundeCerere(c, req.body, req.user);
  res.json({ cerere: cerereOut(one(`${CERERE_SQL} WHERE c.id = ?`, c.id)) });
});

// ---------- la nivelul școlii: anunțurile directorului și cererile pentru secretariat ----------
function scoala(req) {
  const orgId = Number(req.params.orgId);
  const role = orgRole(req.user, orgId);
  if (!role) throw new HttpError(403, 'Nu faceți parte din această școală.');
  return { orgId, role, director: role === 'director' || role === 'superadmin', secretariat: SECRETARIAT.includes(role) };
}

router.get('/orgs/:orgId/legatura', (req, res) => {
  const { orgId, director, secretariat } = scoala(req);
  if (!director && !secretariat) throw new HttpError(403, 'Pagina o văd directorul și secretariatul.');
  const anunturi = director
    ? all('SELECT a.*, u.name AS autor FROM lp_anunturi a LEFT JOIN users u ON u.id = a.created_by WHERE a.org_id = ? AND a.class_id IS NULL ORDER BY a.id DESC LIMIT 40', orgId).map(anuntOut)
    : [];
  const cereri = all(
    `${CERERE_SQL} WHERE c.org_id = ? AND c.catre = 'secretariat' ORDER BY CASE c.stare WHEN 'noua' THEN 0 WHEN 'in_lucru' THEN 1 ELSE 2 END, c.id DESC LIMIT 200`, orgId,
  ).map((c) => {
    const s = one('SELECT s.first_name, s.last_name, cl.grade, cl.letter FROM students s LEFT JOIN classes cl ON cl.id = s.class_id WHERE s.id = ?', c.student_id);
    return { ...cerereOut(c), student_id: c.student_id, elev: s ? numeElev(s) : '', clasa: s && s.grade != null ? className(s) : '' };
  });
  res.json({ poate_anunt: director, anunturi, cereri, stari: STARI, noi: cereri.filter((c) => c.stare === 'noua').length });
});

router.get('/orgs/:orgId/legatura/noi', (req, res) => {
  const { orgId, secretariat } = scoala(req);
  res.json({ noi: secretariat ? one("SELECT COUNT(*) AS n FROM lp_cereri WHERE org_id = ? AND catre = 'secretariat' AND stare = 'noua'", orgId).n : 0 });
});

router.post('/orgs/:orgId/anunturi', (req, res) => {
  const { orgId, director } = scoala(req);
  if (!director) throw new HttpError(403, 'Anunțurile pentru toată școala le face directorul.');
  res.status(201).json({ anunt: publicaAnunt(orgId, null, citesteAnunt(req.body), req.user) });
});

router.delete('/orgs/:orgId/anunturi/:aid', (req, res) => {
  const { orgId, director } = scoala(req);
  if (!director) throw new HttpError(403, 'Anunțurile pentru toată școala le face directorul.');
  if (!run('DELETE FROM lp_anunturi WHERE id = ? AND org_id = ? AND class_id IS NULL', Number(req.params.aid), orgId).changes) throw new HttpError(404, 'Anunțul nu există.');
  require('../notificari-familii').retrage(`anunt:s:${Number(req.params.aid)}:`, { prefix: true });
  res.json({ ok: true });
});

router.put('/orgs/:orgId/cereri/:cid', (req, res) => {
  const { orgId, secretariat } = scoala(req);
  if (!secretariat) throw new HttpError(403, 'Cererile pentru secretariat le rezolvă secretariatul și directorul.');
  const c = one("SELECT * FROM lp_cereri WHERE id = ? AND org_id = ? AND catre = 'secretariat'", Number(req.params.cid), orgId);
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  if (req.body?.adeverinta_id) {
    const ad = one('SELECT id FROM adev_emise WHERE id = ? AND org_id = ? AND student_id = ?', Number(req.body.adeverinta_id), orgId, c.student_id);
    if (!ad) throw new HttpError(400, 'Adeverința nu este a acestui elev.');
    run('UPDATE lp_cereri SET adeverinta_id = ? WHERE id = ?', ad.id, c.id);
  }
  raspundeCerere(c, req.body, req.user);
  res.json({ cerere: cerereOut(one(`${CERERE_SQL} WHERE c.id = ?`, c.id)) });
});

module.exports = { router, pub, TIPURI, STARI, noiFamilie, noiClasa, poateMesaje, curata, anuntaFamilia, PASTRARE_ZILE };
