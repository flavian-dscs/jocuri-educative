'use strict';
// 🧸 Grădinița: datele ei (grupe, copii, prezență, comunicare, meniu, alergii). Tabele separate de ale școlii (gr_*):
// nimic din școală (clase, calificative, rapoarte, ligi) nu le folosește, iar grupele nu intră în tabela claselor.
//
// Cine vede ce (rolurile din org_members rămân cele de la școală):
// - „director” (și administratorul platformei): toată grădinița, inclusiv alergiile;
// - „profesor” = educatoarea: grupele la care e trecută; alergiile copiilor din grupele ei;
// - „secretariat”: grupele și copiii (înscrierea, importul, biletele pentru părinți), fără alergii;
// - „contabilitate”: doar tabelul de prezență pe lună (pentru hrană);
// - părintele: doar copilul lui, prin linkul personal (/gradinita/p/<cod>), fără cont.
// Despre copil păstrăm prenumele, numele și vârsta. Nu păstrăm CNP-ul, data nașterii sau adresa (la import, o dată
// a nașterii devine vârstă, iar un CNP e ignorat).
const crypto = require('node:crypto');
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');

const ETICHETA_ROL = { director: 'Director', profesor: 'Educatoare', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
// 🎒 After-school (Flavian, 27.12.2026): același nucleu, alt tip de organizație, alte etichete (rolurile din tabelă rămân).
const TIPURI_ORG = ['gradinita', 'after_school'];
const ETICHETE = {
  gradinita: ETICHETA_ROL,
  after_school: { director: 'Administrator', profesor: 'Animator', secretariat: 'Recepție', contabilitate: 'Contabilitate', proiect: 'Personal' },
};
const BAZA = { gradinita: '/gradinita', after_school: '/after-school' };
// cuvintele after-school-ului, din aceeași listă ca în browser (public/js/centru/cuvinte.js)
const CUVINTE_AS = (() => {
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'public', 'js', 'centru', 'cuvinte.js'), 'utf8');
  return JSON.parse(src.slice(src.indexOf('export default') + 15).trim().replace(/;$/, '').replace(/'/g, '"').replace(/,\s*\]/g, ']'));
})();
const textAS = (t) => CUVINTE_AS.reduce((x, [a, b]) => x.split(a).join(b), String(t ?? ''));
const eticheta = (tip, rol) => (ETICHETE[tip] || ETICHETA_ROL)[rol] || rol;
const tipValid = (tip) => (TIPURI_ORG.includes(tip) ? tip : 'gradinita');
/** Clasa copilului de la after-school: 0 = clasa pregătitoare … 4 = clasa a IV-a. */
const CLASE = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];

db.exec(`
CREATE TABLE IF NOT EXISTS gr_grupe (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  nivel      TEXT NOT NULL DEFAULT 'mijlocie' CHECK (nivel IN ('mica','mijlocie','mare','combinata')),
  program    TEXT NOT NULL DEFAULT 'normal' CHECK (program IN ('normal','prelungit','saptamanal')),
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_grupe ON gr_grupe(org_id, activ);
CREATE TABLE IF NOT EXISTS gr_grupa_ajutor (
  id       INTEGER PRIMARY KEY,
  grupa_id INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  nume     TEXT NOT NULL,
  rol      TEXT NOT NULL DEFAULT 'ingrijitoare' CHECK (rol IN ('ingrijitoare','sprijin','ajutor'))
);
CREATE INDEX IF NOT EXISTS idx_gr_grupa_ajutor ON gr_grupa_ajutor(grupa_id);
CREATE TABLE IF NOT EXISTS gr_grupa_educatoare (
  grupa_id INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (grupa_id, user_id)
);
CREATE TABLE IF NOT EXISTS gr_copii (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id   INTEGER REFERENCES gr_grupe(id) ON DELETE SET NULL,
  prenume    TEXT NOT NULL,
  nume       TEXT NOT NULL DEFAULT '',
  varsta     INTEGER,
  token      TEXT NOT NULL UNIQUE,
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_copii ON gr_copii(grupa_id, activ);
CREATE TABLE IF NOT EXISTS gr_alergii (
  copil_id      INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  alergeni      TEXT NOT NULL DEFAULT '',
  nota          TEXT NOT NULL DEFAULT '',
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS gr_prezenta (
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  prezent  INTEGER NOT NULL,
  motiv    TEXT,
  PRIMARY KEY (copil_id, zi)
);
CREATE TABLE IF NOT EXISTS gr_zi_notata (
  grupa_id INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  notat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  notat_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (grupa_id, zi)
);
CREATE TABLE IF NOT EXISTS gr_anunturi (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id   INTEGER REFERENCES gr_grupe(id) ON DELETE CASCADE,
  titlu      TEXT NOT NULL,
  text       TEXT NOT NULL,
  important  INTEGER NOT NULL DEFAULT 0,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_anunturi ON gr_anunturi(org_id, grupa_id, id);
CREATE TABLE IF NOT EXISTS gr_anunt_citit (
  anunt_id INTEGER NOT NULL REFERENCES gr_anunturi(id) ON DELETE CASCADE,
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  at       TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (anunt_id, copil_id)
);
CREATE TABLE IF NOT EXISTS gr_cereri (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  grupa_id   INTEGER REFERENCES gr_grupe(id) ON DELETE SET NULL,
  tip        TEXT NOT NULL CHECK (tip IN ('absenta','invoire','preluare','alta')),
  de         TEXT,
  pana       TEXT,
  text       TEXT NOT NULL,
  semnatura  TEXT,
  stare      TEXT NOT NULL DEFAULT 'noua' CHECK (stare IN ('noua','vazuta','rezolvata','respinsa')),
  raspuns    TEXT,
  raspuns_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  raspuns_la TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_cereri ON gr_cereri(grupa_id, stare);
CREATE INDEX IF NOT EXISTS idx_gr_cereri_copil ON gr_cereri(copil_id, id);
CREATE TABLE IF NOT EXISTS gr_meniu (
  org_id   INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  masa     TEXT NOT NULL CHECK (masa IN ('mic_dejun','gustare','pranz','gustare_dupa')),
  fel      TEXT NOT NULL,
  alergeni TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (org_id, zi, masa)
);
`);
// 🎒 after-school: clasa (0 = CP … 4) și școala copilului (text liber, nu o legătură cu organizations)
for (const [col, def] of [['clasa', 'INTEGER'], ['scoala', "TEXT NOT NULL DEFAULT ''"]]) {
  if (!db.prepare('PRAGMA table_info(gr_copii)').all().some((c) => c.name === col)) db.exec(`ALTER TABLE gr_copii ADD COLUMN ${col} ${def}`);
}

// 🏡 grădinița privată (organizations.privat = 1): fără biroul bugetar și fără legătura cu o școală; plata lunară cu taxa
if (!db.prepare('PRAGMA table_info(organizations)').all().some((c) => c.name === 'privat')) db.exec('ALTER TABLE organizations ADD COLUMN privat INTEGER NOT NULL DEFAULT 0');

// ---------------------------------------------------------------- liste fixe
const NIVELURI = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare', combinata: 'Grupă combinată' };
const PROGRAME = { normal: 'Program normal', prelungit: 'Program prelungit', saptamanal: 'Program săptămânal' };
/** Cei 14 alergeni care se declară în meniuri (Regulamentul UE 1169/2011, anexa II). */
const ALERGENI = {
  gluten: 'Cereale cu gluten', crustacee: 'Crustacee', oua: 'Ouă', peste: 'Pește', arahide: 'Arahide', soia: 'Soia',
  lapte: 'Lapte (și lactoză)', nuci: 'Fructe cu coajă lemnoasă', telina: 'Țelină', mustar: 'Muștar', susan: 'Susan',
  sulfiti: 'Dioxid de sulf și sulfiți', lupin: 'Lupin', moluste: 'Moluște',
};
const MESE = { mic_dejun: 'Micul dejun', gustare: 'Gustarea de la ora 10', pranz: 'Prânzul', gustare_dupa: 'Gustarea de după-amiază' };
const MOTIVE = { boala: 'Boală', invoire: 'Învoire', familie: 'Motive familiale', altul: 'Alt motiv' };
/** Cererile familiei: nu sunt formulare oficiale; grădinița hotărăște după regulamentul ei. */
const TIPURI = {
  absenta: { nume: 'Anunț de absență', ic: '🤒', perioada: true, ajutor: 'Copilul lipsește (boală, o situație în familie). Dacă lipsește mai mult de 3 zile, la revenire grădinița vă cere avizul epidemiologic de la medicul de familie.' },
  invoire: { nume: 'Cerere de învoire', ic: '🗓️', perioada: true, ajutor: 'Pentru o absență știută dinainte (o programare, o călătorie, un eveniment în familie).' },
  preluare: { nume: 'Cine îl ia azi', ic: '🚸', ajutor: 'Scrieți cine vine după copil, dacă nu e cineva obișnuit, și la ce oră. Educatoarea îl dă doar persoanelor pe care le-ați anunțat.' },
  alta: { nume: 'Alt mesaj pentru educatoare', ic: '✉️', ajutor: 'Orice altceva vreți să știe educatoarea.' },
};
const STARI = { noua: 'Nouă', vazuta: 'Văzută', rezolvata: 'Rezolvată', respinsa: 'Nu se poate' };
const ZILE_AVIZ = 3; // peste 3 zile de absență la rând (zile de grădiniță), la revenire se cere avizul epidemiologic

// ---------------------------------------------------------------- unelte
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const eData = (d) => /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(d || '')) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`));
const curat = (s, max) => String(s ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, max);
// 🛡️ un CNP (13 cifre, și cu spații sau puncte între ele) scris într-un nume nu se păstrează (testarea v139)
const CNP_IN_TEXT = /(?<!\d)[1-9](?:[\s.-]?\d){12}(?!\d)/g;
const faraCnp = (s) => String(s ?? '').replace(CNP_IN_TEXT, ' ');
const nume1 = (s, max = 60) => curat(faraCnp(s), max).replace(/\s+/g, ' ').trim();
const tokenNou = () => crypto.randomBytes(18).toString('base64url');
const ziPlus = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const eWeekend = (zi) => [0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay());
/** Zilele de grădiniță (luni–vineri) dintre două date, inclusiv. */
function zileLucru(de, pana) {
  const z = [];
  for (let d = de; d <= pana && z.length < 400; d = ziPlus(d, 1)) if (!eWeekend(d)) z.push(d);
  return z;
}
const luniDin = (zi) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const listaAlergeni = (s) => String(s || '').split(',').map((x) => x.trim()).filter((x) => ALERGENI[x]);

// ---------------------------------------------------------------- grădinițele și accesul
function gradiniteleMele(user, tip = 'gradinita') {
  const t = tipValid(tip);
  if (user.is_superadmin) return all("SELECT o.id, o.name, o.city, o.county, o.demo, 'director' AS role FROM organizations o WHERE o.type = ? AND o.active = 1 ORDER BY o.name", t);
  return all(
    `SELECT o.id, o.name, o.city, o.county, o.demo, m.role FROM org_members m JOIN organizations o ON o.id = m.org_id
     WHERE m.user_id = ? AND m.active = 1 AND o.active = 1 AND o.type = ? ORDER BY o.name`,
    user.id, t,
  ).concat(t === 'gradinita' ? prinScoala(user) : []);
}
// 🏫 grădinița-structură: directorul, secretariatul și contabilitatea școlii coordonatoare intră din contul lor (server/structuri.js)
function prinScoala(user) {
  const directe = new Set(all('SELECT org_id FROM org_members WHERE user_id = ? AND active = 1', user.id).map((x) => x.org_id));
  return require('./structuri').gradinitePrinScoala(user).filter((o) => !directe.has(o.id));
}

/** Grădinița cu acest id, dacă utilizatorul are acces la ea (altfel 404/403). */
function accesGradinita(user, orgId, tip = 'gradinita') {
  const t = tipValid(tip);
  const o = one('SELECT id, name, city, county, demo, type, privat FROM organizations WHERE id = ? AND type = ? AND active = 1', orgId, t);
  if (!o) throw new HttpError(404, t === 'after_school' ? 'After-school-ul nu există.' : 'Grădinița nu există.');
  if (user.is_superadmin) return { ...o, tip: t, role: 'director' };
  const m = one('SELECT role FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', orgId, user.id);
  const ps = !m && t === 'gradinita' ? require('./structuri').rolPrinScoala(user, orgId) : null;
  if (ps) return { ...o, tip: t, role: ps.role, prin_scoala: { id: ps.scoala_id, name: ps.scoala } };
  if (!m) throw new HttpError(403, t === 'after_school' ? 'Nu aveți acces la acest after-school.' : 'Nu aveți acces la această grădiniță.');
  return { ...o, tip: t, role: m.role };
}

/**
 * Ordinea grupelor (Flavian, 01.01.2027): grupa mică → mijlocie → mare → combinată; la after-school (toate au același nivel),
 * după clasa cea mai mică a copiilor din grupă (CP, I, …); apoi după nume. `a` = numele (sau aliasul) tabelului gr_grupe.
 */
const ORDINE_GRUPE = (a = 'gr_grupe') => `CASE ${a}.nivel WHEN 'mica' THEN 0 WHEN 'mijlocie' THEN 1 WHEN 'mare' THEN 2 ELSE 3 END,
  COALESCE((SELECT MIN(oc.clasa) FROM gr_copii oc WHERE oc.grupa_id = ${a}.id AND oc.activ = 1), 9), ${a}.nume COLLATE NOCASE, ${a}.id`;
const eConducere = (g) => g.role === 'director';
const eAdmin = (g) => ['director', 'secretariat'].includes(g.role);
/** Grupele pe care le vede utilizatorul: directorul și secretariatul pe toate, educatoarea pe ale ei. */
function grupeleVazute(user, g) {
  const toate = all(`SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${ORDINE_GRUPE()}`, g.id);
  if (eAdmin(g)) return toate;
  if (g.role !== 'profesor') return [];
  const ale = new Set(all('SELECT grupa_id FROM gr_grupa_educatoare WHERE user_id = ?', user.id).map((r) => r.grupa_id));
  return toate.filter((x) => ale.has(x.id));
}
/** O grupă a grădiniței, dacă utilizatorul o vede (altfel 404/403). */
function grupa(user, g, id) {
  const x = one('SELECT * FROM gr_grupe WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
  if (!x) throw new HttpError(404, 'Grupa nu există.');
  if (!grupeleVazute(user, g).some((y) => y.id === x.id)) throw new HttpError(403, 'Această grupă nu este a dumneavoastră.');
  return x;
}
/** Alergiile: directorul și educatoarele grupei (date de sănătate, acces restrâns). */
const veziAlergii = (user, g, gr) => eConducere(g) || (g.role === 'profesor' && !!one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ? AND user_id = ?', gr.id, user.id));

function educatoare(grupaId) {
  return all('SELECT u.id, u.name FROM gr_grupa_educatoare e JOIN users u ON u.id = e.user_id WHERE e.grupa_id = ? ORDER BY u.name', grupaId);
}
// 👥 Echipa grupei (Flavian, 28.12): pe lângă educatoare (cu cont), îngrijitoarea (personal didactic auxiliar, Legea 198/2023:
// „îngrijitoare în educația timpurie”), profesorul de sprijin sau alt ajutor. Doar numele și rolul; nu au cont în portal.
const ROLURI_AJUTOR = { ingrijitoare: 'Îngrijitoare', sprijin: 'Profesor de sprijin', ajutor: 'Ajutor la grupă' };
const ajutorGrupei = (grupaId) => all('SELECT nume, rol FROM gr_grupa_ajutor WHERE grupa_id = ? ORDER BY id', grupaId).map((a) => ({ ...a, rol_text: ROLURI_AJUTOR[a.rol] }));
function grupaOut(x, tip = 'gradinita') {
  const n = one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', x.id).n;
  if (tip === 'after_school') return { id: x.id, nume: x.nume, nivel: x.nivel, nivel_text: 'Grupa after-school', program: x.program, program_text: '', copii: n, educatoare: educatoare(x.id), ajutor: ajutorGrupei(x.id) };
  return { id: x.id, nume: x.nume, nivel: x.nivel, nivel_text: NIVELURI[x.nivel], program: x.program, program_text: PROGRAME[x.program], copii: n, educatoare: educatoare(x.id), ajutor: ajutorGrupei(x.id) };
}
function salveazaGrupa(g, b, id = null) {
  const nume = nume1(b.nume, 60);
  if (!nume) throw new HttpError(400, 'Scrieți numele grupei (de exemplu „Grupa Fluturașilor”).');
  const as = g.tip === 'after_school'; // la after-school grupele n-au nivel și program de grădiniță
  const nivel = as ? 'combinata' : NIVELURI[b.nivel] ? b.nivel : 'mijlocie';
  const program = as ? 'normal' : PROGRAME[b.program] ? b.program : 'normal';
  if (id) run('UPDATE gr_grupe SET nume = ?, nivel = ?, program = ? WHERE id = ? AND org_id = ?', nume, nivel, program, id, g.id);
  else id = Number(run('INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, ?, ?, ?)', g.id, nume, nivel, program).lastInsertRowid);
  if (Array.isArray(b.educatoare)) {
    const ok = new Set(all("SELECT user_id FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('profesor','director')", g.id).map((r) => r.user_id));
    run('DELETE FROM gr_grupa_educatoare WHERE grupa_id = ?', id);
    for (const u of b.educatoare.map(Number).filter((u) => ok.has(u)).slice(0, 6)) run('INSERT OR IGNORE INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', id, u);
  }
  if (Array.isArray(b.ajutor)) {
    run('DELETE FROM gr_grupa_ajutor WHERE grupa_id = ?', id);
    for (const a of b.ajutor.slice(0, 6)) {
      const n = nume1(a?.nume, 80);
      if (n) run('INSERT INTO gr_grupa_ajutor (grupa_id, nume, rol) VALUES (?, ?, ?)', id, n, ROLURI_AJUTOR[a.rol] ? a.rol : 'ingrijitoare');
    }
  }
  return grupaOut(one('SELECT * FROM gr_grupe WHERE id = ?', id), g.tip);
}

// ---------------------------------------------------------------- copiii
function copilOut(c, cuAlergii, tip = 'gradinita') {
  const a = cuAlergii ? one('SELECT alergeni, nota FROM gr_alergii WHERE copil_id = ?', c.id) : null;
  return {
    id: c.id, prenume: c.prenume, nume: c.nume, varsta: c.varsta, grupa_id: c.grupa_id, link: `${BAZA[tipValid(tip)]}/p/${c.token}`,
    ...(tip === 'after_school' ? { clasa: c.clasa, clasa_text: CLASE[c.clasa] || '', scoala: c.scoala || '' } : {}),
    ...(cuAlergii ? { alergii: a ? { alergeni: listaAlergeni(a.alergeni), nota: a.nota } : null } : {}),
  };
}
const copiiGrupei = (grupaId) => all('SELECT * FROM gr_copii WHERE grupa_id = ? AND activ = 1 ORDER BY nume, prenume', grupaId);
function copilDinGrupa(gr, id) {
  const c = one('SELECT * FROM gr_copii WHERE id = ? AND grupa_id = ? AND activ = 1', Number(id), gr.id);
  if (!c) throw new HttpError(404, 'Copilul nu este în această grupă.');
  return c;
}
function varstaValida(v) {
  if (v === '' || v == null) return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 2 || n > 7) throw new HttpError(400, 'Vârsta este între 2 și 7 ani.');
  return n;
}
/** „CP”, „pregătitoare”, „a II-a”, „III”, „2” → 0–4 (null dacă nu se înțelege). */
function clasaDinText(t) {
  const x = String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^clasa\s*/, '').replace(/^a\s+/, '').replace(/-a$/, '');
  if (!x) return null;
  if (/^(cp|preg)/.test(x) || x === '0') return 0;
  const r = { i: 1, ii: 2, iii: 3, iv: 4 }[x];
  if (r) return r;
  return /^[1-4]$/.test(x) ? Number(x) : null;
}
function clasaValida(v) {
  if (v === '' || v == null) return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 4) throw new HttpError(400, 'Clasa este între clasa pregătitoare și clasa a IV-a.');
  return n;
}
function adaugaCopil(g, gr, b) {
  const prenume = nume1(b.prenume, 40);
  if (!prenume) throw new HttpError(400, 'Scrieți prenumele copilului.');
  const n = one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', gr.id).n;
  if (n >= 40) throw new HttpError(400, 'O grupă are cel mult 40 de copii.');
  // 🛡️ același copil adăugat de două ori în 2 minute (dublu clic) nu apare de două ori (testarea v139)
  if (one("SELECT 1 AS x FROM gr_copii WHERE grupa_id = ? AND activ = 1 AND prenume = ? AND nume = ? AND created_at >= datetime('now', '-2 minutes')", gr.id, prenume, nume1(b.nume, 40))) throw new HttpError(409, `${prenume} tocmai a fost adăugat în grupă.`);
  const as = g.tip === 'after_school';
  const id = Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, clasa, scoala, token) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    g.id, gr.id, prenume, nume1(b.nume, 40), as ? null : varstaValida(b.varsta), as ? clasaValida(b.clasa) : null, as ? nume1(b.scoala, 80) : '', tokenNou()).lastInsertRowid);
  return one('SELECT * FROM gr_copii WHERE id = ?', id);
}

/**
 * Importul din Excel: textul copiat din foaia de calcul (coloanele despărțite de Tab, „;” sau „,”).
 * Coloane acceptate, în orice ordine dacă există un rând de titlu (Nume, Prenume, Vârsta / Data nașterii):
 * altfel Nume, Prenume, Vârstă. O dată a nașterii devine vârstă (data nu se păstrează); un CNP se ignoră.
 */
function citesteImport(text, tip = 'gradinita') {
  const randuri = String(text || '').replace(/\r\n?/g, '\n').split('\n').map((r) => r.trim()).filter(Boolean).slice(0, 200);
  if (!randuri.length) return { copii: [], erori: [], cnp: 0 };
  const sep = randuri[0].includes('\t') ? '\t' : randuri[0].includes(';') ? ';' : ',';
  let cols = { nume: 0, prenume: 1, varsta: 2, nastere: -1, intreg: -1 };
  const cap = randuri[0].split(sep).map((x) => x.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  let start = 0;
  cols.clasa = -1;
  cols.scoala = -1;
  if (cap.some((x) => /nume|prenume|varsta|nastere|clasa/.test(x))) {
    start = 1;
    const gaseste = (re) => cap.findIndex((x) => re.test(x));
    cols = { prenume: gaseste(/^prenum/), nume: gaseste(/^nume(?! si)|^numele$|^nume de familie/), varsta: gaseste(/varst/), nastere: gaseste(/nast/), intreg: gaseste(/nume (si|și) prenume|numele complet|^copil/), clasa: gaseste(/^clas/), scoala: gaseste(/^scoal/) };
  }
  const copii = [];
  const erori = [];
  let cnp = 0;
  const astazi = azi();
  for (let i = start; i < randuri.length; i++) {
    let c = randuri[i].split(sep).map((x) => x.trim());
    if (c.some((x) => /^\d{13}$/.test(x) || new RegExp(CNP_IN_TEXT.source).test(x))) { cnp++; c = c.map((x) => (/^\d{13}$/.test(x) ? '' : faraCnp(x).replace(/\s+/g, ' ').trim())); }
    let nume = cols.nume >= 0 ? c[cols.nume] || '' : '';
    let prenume = cols.prenume >= 0 ? c[cols.prenume] || '' : '';
    if (cols.intreg >= 0 && c[cols.intreg]) { const p = c[cols.intreg].split(/\s+/); nume = p.shift() || ''; prenume = p.join(' '); }
    if (!prenume && nume.includes(' ')) { const p = nume.split(/\s+/); nume = p.shift(); prenume = p.join(' '); }
    let varsta = null;
    const v = cols.varsta >= 0 ? c[cols.varsta] : '';
    const nast = cols.nastere >= 0 ? c[cols.nastere] : (/[./-]/.test(v || '') ? v : '');
    if (nast) {
      const m = nast.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/) || nast.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      if (m) {
        const [an, luna, zi] = m[1].length === 4 ? [m[1], m[2], m[3]] : [m[3], m[2], m[1]];
        const [ya, la, za] = astazi.split('-').map(Number);
        varsta = ya - Number(an) - ((la < Number(luna) || (la === Number(luna) && za < Number(zi))) ? 1 : 0);
      }
    } else if (v && /^\d{1,2}$/.test(v)) varsta = Number(v);
    if (tip === 'after_school') varsta = null; // la after-school contează clasa, nu vârsta
    if (varsta != null && (varsta < 2 || varsta > 7)) { erori.push(`Rândul ${i + 1}: vârsta ${varsta} nu este între 2 și 7 ani.`); varsta = null; }
    prenume = nume1(prenume, 40);
    nume = nume1(nume, 40);
    if (!prenume) { erori.push(`Rândul ${i + 1}: lipsește prenumele.`); continue; }
    const rand = { nume, prenume, varsta };
    if (cols.clasa >= 0) rand.clasa = clasaDinText(c[cols.clasa]);
    if (cols.scoala >= 0) rand.scoala = nume1(c[cols.scoala] || '', 80);
    copii.push(rand);
  }
  return { copii, erori, cnp };
}

// ---------------------------------------------------------------- prezența
/** Prezența grupei într-o zi: fiecare copil, cu starea notată (sau nenotată) și semnalul de aviz epidemiologic. */
function prezentaZi(gr, zi) {
  const copii = copiiGrupei(gr.id);
  const p = new Map(all('SELECT copil_id, prezent, motiv FROM gr_prezenta WHERE zi = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', zi, gr.id).map((r) => [r.copil_id, r]));
  const notata = one('SELECT z.notat_la, u.name FROM gr_zi_notata z LEFT JOIN users u ON u.id = z.notat_de WHERE z.grupa_id = ? AND z.zi = ?', gr.id, zi);
  // cererile de absență și învoire ale familiilor pentru ziua aceasta
  const anuntate = new Map(all("SELECT copil_id, tip FROM gr_cereri WHERE grupa_id = ? AND tip IN ('absenta','invoire') AND stare != 'respinsa' AND de <= ? AND pana >= ?", gr.id, zi, zi).map((r) => [r.copil_id, r.tip]));
  return {
    zi, weekend: eWeekend(zi), notata: notata ? { la: notata.notat_la, de: notata.name || '' } : null,
    copii: copii.map((c) => {
      const r = p.get(c.id);
      return { id: c.id, prenume: c.prenume, nume: c.nume, prezent: r ? !!r.prezent : null, motiv: r?.motiv || null, anuntat: anuntate.get(c.id) || null, zile_absent: zileAbsentInainte(c.id, zi) };
    }),
  };
}
/** Câte zile de grădiniță la rând a lipsit copilul înainte de ziua dată (pentru avizul epidemiologic la revenire). */
function zileAbsentInainte(copilId, zi) {
  const r = all('SELECT zi, prezent FROM gr_prezenta WHERE copil_id = ? AND zi < ? ORDER BY zi DESC LIMIT 40', copilId, zi);
  let n = 0;
  let asteptat = ziPlus(zi, -1);
  for (const x of r) {
    while (eWeekend(asteptat)) asteptat = ziPlus(asteptat, -1);
    if (x.zi !== asteptat || x.prezent) break; // o zi nenotată sau prezent: șirul se oprește
    n++;
    asteptat = ziPlus(asteptat, -1);
  }
  return n;
}
function noteazaPrezenta(user, gr, zi, lista) {
  if (!eData(zi)) throw new HttpError(400, 'Data nu este validă.');
  if (zi > azi()) throw new HttpError(400, 'Prezența nu se notează dinainte.');
  if (zi < ziPlus(azi(), -60)) throw new HttpError(400, 'Prezența se poate corecta cel mult 60 de zile în urmă.');
  const ids = new Set(copiiGrupei(gr.id).map((c) => c.id));
  for (const x of Array.isArray(lista) ? lista : []) {
    if (!ids.has(Number(x.id))) continue;
    const motiv = x.prezent ? null : MOTIVE[x.motiv] ? x.motiv : null;
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?) ON CONFLICT (copil_id, zi) DO UPDATE SET prezent = excluded.prezent, motiv = excluded.motiv', Number(x.id), zi, x.prezent ? 1 : 0, motiv);
    // 🔔 familia: „e azi la grădiniță” (o dată pe zi; dacă sosirea are oră, rămâne cea cu ora). Trecut absent din greșeală: se retrage.
    if (zi === azi()) {
      const NF = require('./notificari-familii');
      if (x.prezent) NF.sosire(Number(x.id), { zi });
      else if (!one('SELECT 1 AS x FROM as_preluare WHERE copil_id = ? AND zi = ? AND sosit_la IS NOT NULL', Number(x.id), zi)) NF.sosireAnulata(Number(x.id), zi);
    }
  }
  run("INSERT INTO gr_zi_notata (grupa_id, zi, notat_de) VALUES (?, ?, ?) ON CONFLICT (grupa_id, zi) DO UPDATE SET notat_de = excluded.notat_de, notat_la = datetime('now')", gr.id, zi, user.id);
  return prezentaZi(gr, zi);
}
/** Tabelul de lucru pe lună: zilele de grădiniță, P/A pe fiecare copil, totalurile (baza calculului pentru hrană). */
function prezentaLuna(gr, luna) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(luna))) throw new HttpError(400, 'Luna nu este validă.');
  const de = `${luna}-01`;
  const ultima = ziPlus(ziPlus(de, 32).slice(0, 8) + '01', -1);
  const zile = zileLucru(de, ultima);
  const copii = copiiGrupei(gr.id);
  const r = all('SELECT copil_id, zi, prezent, motiv FROM gr_prezenta WHERE zi BETWEEN ? AND ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', de, ultima, gr.id);
  const harta = new Map(r.map((x) => [`${x.copil_id}|${x.zi}`, x]));
  const notate = new Set(all('SELECT zi FROM gr_zi_notata WHERE grupa_id = ? AND zi BETWEEN ? AND ?', gr.id, de, ultima).map((x) => x.zi));
  return {
    luna, zile, notate: zile.filter((z) => notate.has(z)),
    copii: copii.map((c) => {
      const pe = zile.map((z) => { const x = harta.get(`${c.id}|${z}`); return x ? (x.prezent ? 'P' : 'A') : ''; });
      return { id: c.id, prenume: c.prenume, nume: c.nume, zile: pe, prezente: pe.filter((x) => x === 'P').length, absente: pe.filter((x) => x === 'A').length };
    }),
  };
}

// ---------------------------------------------------------------- anunțurile și cererile
function anunturiCopil(c) {
  return all(
    `SELECT a.*, u.name AS autor, ac.at AS citit_la FROM gr_anunturi a LEFT JOIN users u ON u.id = a.created_by
       LEFT JOIN gr_anunt_citit ac ON ac.anunt_id = a.id AND ac.copil_id = ?
      WHERE a.org_id = ? AND (a.grupa_id = ? OR a.grupa_id IS NULL) ORDER BY a.id DESC LIMIT 40`,
    c.id, c.org_id, c.grupa_id || 0,
  ).map((a) => ({ id: a.id, titlu: a.titlu, text: a.text, important: !!a.important, toata: a.grupa_id == null, autor: a.autor || '', created_at: a.created_at, citit: !!a.citit_la }));
}
/** Anunțurile unei grupe pentru educatoare: cu câți au citit și cine nu (la cele importante). */
function anunturiGrupa(g, gr) {
  const copii = copiiGrupei(gr.id);
  return all('SELECT a.*, u.name AS autor FROM gr_anunturi a LEFT JOIN users u ON u.id = a.created_by WHERE a.org_id = ? AND (a.grupa_id = ? OR a.grupa_id IS NULL) ORDER BY a.id DESC LIMIT 40', g.id, gr.id).map((a) => {
    const citit = new Set(all('SELECT copil_id FROM gr_anunt_citit WHERE anunt_id = ?', a.id).map((r) => r.copil_id));
    return { id: a.id, titlu: a.titlu, text: a.text, important: !!a.important, toata: a.grupa_id == null, autor: a.autor || '', created_at: a.created_at, citite: copii.filter((c) => citit.has(c.id)).length, total: copii.length, necitit: copii.filter((c) => !citit.has(c.id)).map((c) => `${c.prenume} ${c.nume}`.trim()) };
  });
}
function anuntNou(user, g, grupaId, b) {
  const titlu = nume1(b.titlu, 120);
  const text = curat(b.text, 5000);
  if (!titlu || !text) throw new HttpError(400, 'Scrieți titlul și textul anunțului.');
  // 🛡️ același anunț trimis de două ori în 2 minute (dublu clic, rețea lentă) nu pleacă a doua oară la familii (testarea v139)
  const dublu = one("SELECT id FROM gr_anunturi WHERE org_id = ? AND grupa_id IS ? AND titlu = ? AND text = ? AND created_at >= datetime('now', '-2 minutes')", g.id, grupaId, titlu, text);
  if (dublu) return dublu.id;
  const id = Number(run('INSERT INTO gr_anunturi (org_id, grupa_id, titlu, text, important, created_by) VALUES (?, ?, ?, ?, ?, ?)', g.id, grupaId, titlu, text, b.important ? 1 : 0, user.id).lastInsertRowid);
  require('./notificari-familii').anuntCentru({ id, org_id: g.id, grupa_id: grupaId, titlu, text, important: !!b.important }); // 🔔 familiile grupei (sau ale centrului)
  return id;
}
function cerereOut(r) {
  const t = TIPURI[r.tip];
  const zile = r.de && r.pana ? zileLucru(r.de, r.pana).length : 0;
  return { id: r.id, copil_id: r.copil_id, copil: r.copil || undefined, tip: r.tip, tip_text: t.nume, ic: t.ic, de: r.de, pana: r.pana, zile, aviz: r.tip === 'absenta' && zile > ZILE_AVIZ, text: r.text, semnatura: r.semnatura || '', stare: r.stare, stare_text: STARI[r.stare], raspuns: r.raspuns || '', raspuns_la: r.raspuns_la, created_at: r.created_at };
}
function cerereNoua(c, b) {
  const tip = TIPURI[b.tip] ? b.tip : null;
  if (!tip) throw new HttpError(400, 'Alegeți ce fel de cerere trimiteți.');
  const n = one("SELECT COUNT(*) AS n FROM gr_cereri WHERE copil_id = ? AND created_at > datetime('now', '-1 day')", c.id).n;
  if (n >= 10) throw new HttpError(429, 'Ați trimis multe cereri azi. Mai încercați mâine sau vorbiți cu educatoarea.');
  let de = null;
  let pana = null;
  if (TIPURI[tip].perioada) {
    de = b.de;
    pana = b.pana || b.de;
    if (!eData(de) || !eData(pana) || pana < de) throw new HttpError(400, 'Alegeți perioada (de la, până la).');
    if (de < ziPlus(azi(), -30) || pana > ziPlus(azi(), 120)) throw new HttpError(400, 'Perioada este prea departe.');
  }
  const text = curat(b.text, 2000);
  if (!text && tip !== 'absenta') throw new HttpError(400, 'Scrieți câteva cuvinte pentru educatoare.');
  // 🛡️ aceeași cerere trimisă de două ori în 2 minute se păstrează o dată (testarea v139)
  const dubla = one("SELECT * FROM gr_cereri WHERE copil_id = ? AND tip = ? AND de IS ? AND pana IS ? AND text = ? AND created_at >= datetime('now', '-2 minutes')", c.id, tip, de, pana, text || TIPURI[tip].nume);
  if (dubla) return cerereOut(dubla);
  const id = Number(run('INSERT INTO gr_cereri (org_id, copil_id, grupa_id, tip, de, pana, text, semnatura) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', c.org_id, c.id, c.grupa_id, tip, de, pana, text || TIPURI[tip].nume, nume1(b.semnatura, 80) || null).lastInsertRowid);
  return cerereOut(one('SELECT * FROM gr_cereri WHERE id = ?', id));
}

// ---------------------------------------------------------------- meniul
/** Meniul săptămânii; la after-school doar prânzul și gustarea (MESE_AS). */
const MESE_AS = { pranz: 'Prânzul', gustare_dupa: 'Gustarea' };
/** Felurile cererilor, cu cuvintele centrului (la after-school: animatorul). */
const tipuriPentru = (tip) => (tip === 'after_school' ? Object.fromEntries(Object.entries(TIPURI).map(([k, x]) => [k, { ...x, nume: textAS(x.nume), ajutor: textAS(x.ajutor.replace(/ Dacă lipsește mai mult de 3 zile[^.]*\./, '')) }])) : TIPURI);
function meniuSaptamana(orgId, zi, tip = 'gradinita') {
  // fără o zi anume: săptămâna de acum, iar în weekend săptămâna care vine
  let z = eData(zi) ? zi : azi();
  if (!eData(zi) && eWeekend(z)) z = ziPlus(z, 2);
  const luni = luniDin(z);
  const zile = [0, 1, 2, 3, 4].map((i) => ziPlus(luni, i));
  const r = all('SELECT zi, masa, fel, alergeni FROM gr_meniu WHERE org_id = ? AND zi BETWEEN ? AND ?', orgId, zile[0], zile[4]);
  const lista = tip === 'after_school' ? MESE_AS : MESE;
  return {
    luni, zile: zile.map((z) => ({ zi: z, mese: Object.keys(lista).map((m) => { const x = r.find((y) => y.zi === z && y.masa === m); return { masa: m, masa_text: lista[m], fel: x?.fel || '', alergeni: listaAlergeni(x?.alergeni) }; }) })),
  };
}
function salveazaMeniu(orgId, b) {
  for (const z of Array.isArray(b.zile) ? b.zile.slice(0, 7) : []) {
    if (!eData(z.zi)) continue;
    for (const m of Array.isArray(z.mese) ? z.mese : []) {
      if (!MESE[m.masa]) continue;
      const fel = curat(m.fel, 300);
      if (!fel) run('DELETE FROM gr_meniu WHERE org_id = ? AND zi = ? AND masa = ?', orgId, z.zi, m.masa);
      else run('INSERT INTO gr_meniu (org_id, zi, masa, fel, alergeni) VALUES (?, ?, ?, ?, ?) ON CONFLICT (org_id, zi, masa) DO UPDATE SET fel = excluded.fel, alergeni = excluded.alergeni', orgId, z.zi, m.masa, fel, listaAlergeni((m.alergeni || []).join(',')).join(','));
    }
  }
  return meniuSaptamana(orgId, b.luni);
}
/** Atenționările zilei: copiii grupei cu alergii la alergenii din meniul zilei (doar pentru cine vede alergiile). */
function atentionari(gr, zi) {
  const meniu = all('SELECT masa, fel, alergeni FROM gr_meniu WHERE org_id = ? AND zi = ?', gr.org_id, zi);
  if (!meniu.length) return [];
  const rez = [];
  for (const c of copiiGrupei(gr.id)) {
    const a = one('SELECT alergeni FROM gr_alergii WHERE copil_id = ?', c.id);
    const ale = new Set(listaAlergeni(a?.alergeni));
    for (const m of meniu) {
      const comune = listaAlergeni(m.alergeni).filter((x) => ale.has(x));
      if (comune.length) rez.push({ copil: `${c.prenume} ${c.nume}`.trim(), masa: MESE[m.masa], fel: m.fel, alergeni: comune.map((x) => ALERGENI[x]) });
    }
  }
  return rez;
}

// ---------------------------------------------------------------- pagina părintelui
function copilDupaToken(t, tip = 'gradinita') {
  const s = String(t || '');
  if (!/^[A-Za-z0-9_-]{20,40}$/.test(s)) return null;
  return one('SELECT c.*, g.nume AS grupa_nume, o.name AS gradinita, o.demo, o.type AS tip FROM gr_copii c LEFT JOIN gr_grupe g ON g.id = c.grupa_id JOIN organizations o ON o.id = c.org_id WHERE c.token = ? AND c.activ = 1 AND o.active = 1 AND o.type = ?', s, tipValid(tip));
}
function paginaParinte(c) {
  const de = ziPlus(azi(), -30);
  const p = all('SELECT zi, prezent FROM gr_prezenta WHERE copil_id = ? AND zi >= ? ORDER BY zi', c.id, de);
  return {
    copil: { prenume: c.prenume, grupa: c.grupa_nume || '', gradinita: c.gradinita },
    saptamana: c.tip === 'gradinita' ? require('./plan-gradinita').pentruParinte(c.grupa_id) : null, // 🗓️ ce face grupa săptămâna aceasta
    echipa: c.grupa_id ? { educatoare: educatoare(c.grupa_id).map((e) => e.name), ajutor: ajutorGrupei(c.grupa_id) } : null, // 👥 cine lucrează cu copilul
    anunturi: anunturiCopil(c),
    cereri: all('SELECT * FROM gr_cereri WHERE copil_id = ? ORDER BY id DESC LIMIT 30', c.id).map(cerereOut),
    meniu: meniuSaptamana(c.org_id, undefined, c.tip),
    prezenta: { de, prezente: p.filter((x) => x.prezent).length, absente: p.filter((x) => !x.prezent).length },
    tipuri: Object.entries(tipuriPentru(c.tip)).map(([id, t]) => ({ id, ...t })),
    alergeni: ALERGENI,
  };
}

module.exports = {
  ETICHETA_ROL, ROLURI_AJUTOR, TIPURI_ORG, ETICHETE, BAZA, CLASE, eticheta, textAS, tipValid, clasaValida, clasaDinText, NIVELURI, PROGRAME, ALERGENI, MESE, MOTIVE, TIPURI, STARI, ZILE_AVIZ,
  azi, eData, ziPlus, luniDin, curat, nume1, tokenNou, listaAlergeni,
  gradiniteleMele, accesGradinita, ORDINE_GRUPE, eConducere, eAdmin, grupeleVazute, grupa, veziAlergii, grupaOut, salveazaGrupa,
  copilOut, copiiGrupei, copilDinGrupa, adaugaCopil, varstaValida, citesteImport,
  prezentaZi, noteazaPrezenta, prezentaLuna, zileAbsentInainte,
  anunturiCopil, anunturiGrupa, anuntNou, cerereOut, cerereNoua,
  meniuSaptamana, salveazaMeniu, atentionari, MESE_AS, tipuriPentru,
  copilDupaToken, paginaParinte,
};
