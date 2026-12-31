'use strict';
// 🎒➜🏠 Puntea spre acasă (AS5): after-school-ul dă familiei un cod și linkul copilului.
// - Codul centrului (de exemplu GHIOZDANUL30) dă familiei zile de Premium, o singură dată pe familie, fără card și fără Stripe
//   (merge și cât plata online e oprită). Centrul care a adus familia se ține minte (parents.venit_din_org).
// - Legarea: din aplicația pentru familii, părintele lipește linkul copilului de la centru; contul de acasă primește cardul
//   centrului (raportul de seară, temele de azi, pagina centrului). Nu unim conturi și nu mutăm nimic: centrul nu vede nimic
//   din aplicația de acasă, iar acasă se vede doar ce vede oricum părintele pe pagina centrului.
// - Creditele centrului: o familie adusă de centru care are abonament Premium plătit = un credit. Creditele se scad din
//   abonamentul centrului (CREDITE_PE_LUNA credite = o lună gratuită). Centrul vede doar cifre, fără nume și fără cine plătește.
// Oferta o vede doar părintele: niciodată ecranul copilului, tableta centrului sau textul scris de AI.
const crypto = require('node:crypto');
const { db, one, all, run, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
require('./gradinita-seara'); // tabela rapoartelor de seară (cardul centrului din contul familiei)

db.exec(`
CREATE TABLE IF NOT EXISTS coduri_partener (
  cod        TEXT PRIMARY KEY COLLATE NOCASE,
  org_id     INTEGER NOT NULL UNIQUE REFERENCES organizations(id) ON DELETE CASCADE,
  fel        TEXT NOT NULL DEFAULT 'zile' CHECK (fel IN ('zile')),
  valoare    INTEGER NOT NULL DEFAULT 30,
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS coduri_folosite (
  parent_id INTEGER PRIMARY KEY REFERENCES parents(id) ON DELETE CASCADE,
  cod       TEXT NOT NULL,
  org_id    INTEGER REFERENCES organizations(id) ON DELETE SET NULL,
  zile      INTEGER NOT NULL,
  la        TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS centru_familie (
  centru_copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  student_id      INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  parent_id       INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (centru_copil_id, student_id)
);
CREATE INDEX IF NOT EXISTS idx_centru_familie_student ON centru_familie(student_id);
`);
if (!db.prepare('PRAGMA table_info(parents)').all().some((c) => c.name === 'venit_din_org')) db.exec('ALTER TABLE parents ADD COLUMN venit_din_org INTEGER');

const ZILE_IMPLICIT = 30;
const ZILE_MIN = 7;
const ZILE_MAX = 90;
const CREDITE_PE_LUNA = 10; // de confirmat de Flavian: câte familii cu Premium plătit dau o lună gratuită centrului
const TIPURI = ['after_school']; // deocamdată doar after-school-ul (grădinițele de stat nu vând nimic)

// ---------------------------------------------------------------- codul centrului
const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ZGOMOT = new Set(['AFTER', 'SCHOOL', 'AFTERSCHOOL', 'DEMO', 'CLUBUL', 'CLUB', 'CENTRUL', 'CENTRU', 'SRL', 'ASOCIATIA', 'SCOALA', 'GRADINITA', 'DE', 'LA', 'SI', 'CU']);
/** Un cod ușor de spus la telefon: primul cuvânt cu sens din nume (max. 10 litere) și numărul de zile. */
function codNou(nume, zile, demo = false) {
  const cuvinte = fara(nume).toUpperCase().split(/[^A-Z]+/).filter((w) => w.length >= 3 && !ZGOMOT.has(w));
  const baza = (demo ? 'DEMO' : '') + (cuvinte[0] || 'CENTRU').slice(0, 10); // centrul demo nu ia codul unui centru adevărat
  for (let i = 0; i < 50; i++) {
    const cod = `${baza}${i ? i + 1 : ''}${zile}`;
    if (!one('SELECT 1 AS x FROM coduri_partener WHERE cod = ?', cod)) return cod;
  }
  return `${baza}${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
}
/** Codul centrului; îl face prima dată când e cerut. */
function codulCentrului(org) {
  if (!TIPURI.includes(org.type || org.tip)) return null;
  let c = one('SELECT * FROM coduri_partener WHERE org_id = ?', org.id);
  if (!c) {
    const o = one('SELECT name, demo FROM organizations WHERE id = ?', org.id) || org;
    run('INSERT INTO coduri_partener (cod, org_id, valoare) VALUES (?, ?, ?)', codNou(o.name, ZILE_IMPLICIT, !!o.demo), org.id, ZILE_IMPLICIT);
    c = one('SELECT * FROM coduri_partener WHERE org_id = ?', org.id);
  }
  return c;
}

// ---------------------------------------------------------------- folosirea codului (familia)
function seteazaVenit(parentId, orgId) {
  run('UPDATE parents SET venit_din_org = ? WHERE id = ? AND venit_din_org IS NULL', orgId, parentId);
}
/** Zilele de Premium din codul centrului: o singură dată pe familie; se adaugă la Premium-ul pe care îl are deja. */
function aplica(parent, cod) {
  const text = String(cod || '').trim().replace(/\s+/g, '');
  if (!/^[A-Za-z0-9]{3,24}$/.test(text)) throw new HttpError(400, 'Scrieți codul primit de la centru (doar litere și cifre).');
  const c = one('SELECT k.*, o.type, o.demo, o.name FROM coduri_partener k JOIN organizations o ON o.id = k.org_id WHERE k.cod = ?', text);
  if (!c || !c.activ || !TIPURI.includes(c.type)) throw new HttpError(404, 'Codul nu este valabil. Verificați-l pe pagina centrului.');
  if (c.demo) throw new HttpError(400, 'Acesta este codul centrului demo: arată cum funcționează, dar nu dă zile de Premium.');
  if (one('SELECT 1 AS x FROM coduri_folosite WHERE parent_id = ?', parent.id)) throw new HttpError(409, 'Ați folosit deja un cod de la un centru. Codul se poate folosi o singură dată pe familie.');
  const p = one('SELECT premium_until FROM parents WHERE id = ?', parent.id);
  const acum = Date.now();
  const deLa = p?.premium_until && Date.parse(p.premium_until) > acum ? Date.parse(p.premium_until) : acum;
  const pana = new Date(deLa + c.valoare * 864e5).toISOString();
  run('UPDATE parents SET premium_until = ? WHERE id = ?', pana, parent.id);
  run('INSERT INTO coduri_folosite (parent_id, cod, org_id, zile) VALUES (?, ?, ?, ?)', parent.id, c.cod, c.org_id, c.valoare);
  seteazaVenit(parent.id, c.org_id);
  log(null, c.org_id, 'cod de la centru folosit', { parent: parent.id, zile: c.valoare });
  return { zile: c.valoare, premium_until: pana, centru: c.name };
}

// ---------------------------------------------------------------- legarea copilului de la centru
const TOKEN = /([A-Za-z0-9_-]{20,40})\/?\s*$/;
function copilCentru(link) {
  const m = String(link || '').trim().match(TOKEN);
  const c = m ? one(`SELECT c.*, o.name AS centru, o.type AS org_tip, o.demo, g.nume AS grupa FROM gr_copii c JOIN organizations o ON o.id = c.org_id
                     LEFT JOIN gr_grupe g ON g.id = c.grupa_id WHERE c.token = ? AND c.activ = 1`, m[1]) : null;
  if (!c || !TIPURI.includes(c.org_tip)) throw new HttpError(404, 'Nu am găsit copilul. Lipiți linkul întreg primit de la after-school (cel de pe bilet).');
  return c;
}
/**
 * Leagă copilul de la centru de un copil din contul familiei (sau face unul nou, cu clasa de la centru).
 * La prima legare, dacă familia n-a folosit încă un cod, primește și zilele de Premium ale centrului.
 */
function leaga(parent, studentId, b, copilNou) {
  const c = copilCentru(b.link);
  const cod = codulCentrului({ id: c.org_id, type: c.org_tip, name: c.centru });
  if (b.doar_verifica) {
    return { copil: { prenume: c.prenume, initiala: (c.nume || '').charAt(0), clasa: G.CLASE[c.clasa] || null, grupa: c.grupa, centru: c.centru },
      zile: cod && cod.activ && !c.demo && !one('SELECT 1 AS x FROM coduri_folosite WHERE parent_id = ?', parent.id) ? cod.valoare : 0 };
  }
  let s;
  if (studentId === 'nou') {
    if (!['F', 'M'].includes(b.gender)) throw new HttpError(400, 'Alegeți dacă e fată sau băiat.');
    if (one('SELECT COUNT(*) AS n FROM family_children WHERE parent_id = ?', parent.id).n >= 8) throw new HttpError(400, 'Puteți avea cel mult 8 copii în cont.');
    s = copilNou(parent.id, { first_name: c.prenume, gender: b.gender, grade: c.clasa ?? 0 });
  } else {
    s = one('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.id = ? AND s.active = 1', parent.id, Number(studentId));
    if (!s) throw new HttpError(404, 'Copilul nu este în contul dumneavoastră.');
  }
  if (one('SELECT 1 AS x FROM centru_familie WHERE centru_copil_id = ? AND student_id = ?', c.id, s.id)) throw new HttpError(409, 'Copilul este deja legat de acest after-school.');
  run('INSERT INTO centru_familie (centru_copil_id, student_id, parent_id) VALUES (?, ?, ?)', c.id, s.id, parent.id);
  seteazaVenit(parent.id, c.org_id);
  log(null, c.org_id, 'familie legată de centru', { parent: parent.id });
  let premium = null;
  if (cod && cod.activ && !c.demo && !one('SELECT 1 AS x FROM coduri_folosite WHERE parent_id = ?', parent.id)) premium = aplica(parent, cod.cod);
  return { student_id: s.id, centru: c.centru, premium };
}

/** Cardurile centrelor unui copil din contul familiei: ce vede oricum părintele pe pagina centrului, pe scurt. */
function pentruCopil(studentId) {
  return all(`SELECT c.id, c.token, c.prenume, o.name AS centru, o.type AS tip, g.nume AS grupa FROM centru_familie f JOIN gr_copii c ON c.id = f.centru_copil_id
              JOIN organizations o ON o.id = c.org_id LEFT JOIN gr_grupe g ON g.id = c.grupa_id WHERE f.student_id = ? AND c.activ = 1 ORDER BY f.created_at`, studentId).map((c) => {
    const r = one('SELECT id, zi, trimis_json, citit_la FROM gr_seara WHERE copil_id = ? AND trimis_la IS NOT NULL ORDER BY zi DESC LIMIT 1', c.id);
    let raport = null;
    if (r) {
      try { const t = JSON.parse(r.trimis_json || '{}'); raport = { zi: r.zi, text: t.text || '', joc: t.joc || '', citit: !!r.citit_la }; } catch {}
    }
    const acasa = c.tip === 'after_school' ? continuaAcasa(c.id) : null;
    return { centru: c.centru, grupa: c.grupa, pagina: `/${c.tip === 'after_school' ? 'after-school' : 'gradinita'}/p/${c.token}`, raport, ...(acasa ? { acasa } : {}) };
  });
}

// 📚 „Continuați acasă” (AS5, SARCINI r. 457/570): materiile temelor de la after-school, legate de lecțiile din aplicația de acasă
// (harta copilului pe materia aceea, unde părintele alege „🎯 Exersează asta”). Doar materia și cum a rămas tema, ca pe pagina
// centrului; ce a rămas „pentru acasă” sau „parțial” vine întâi. Temele din ultimele 3 zile, cele mai noi.
const MATERIE_ACASA = { romana: 'romana', lectura: 'romana', matematica: 'matematica', stiinte: 'stiinte', limba_moderna: 'engleza', istorie: 'istorie', geografie: 'geografie', civica: 'civica' };
function continuaAcasa(copilId, zi = G.azi()) {
  const r = all("SELECT zi, materie, stare FROM as_teme WHERE copil_id = ? AND zi BETWEEN ? AND ? AND stare != 'fara' ORDER BY zi DESC, rowid", copilId, G.ziPlus(zi, -3), zi);
  if (!r.length) return null;
  const ultima = r[0].zi;
  const A = require('./after-school');
  const materii = [];
  for (const t of r.filter((x) => x.zi === ultima).sort((a, b) => Number(['acasa', 'partial'].includes(b.stare)) - Number(['acasa', 'partial'].includes(a.stare)))) {
    const subject = MATERIE_ACASA[t.materie];
    if (subject && !materii.some((m) => m.subject === subject)) materii.push({ subject, nume: A.numeMaterie(t.materie, one('SELECT clasa FROM gr_copii WHERE id = ?', copilId)?.clasa), ramas: ['acasa', 'partial'].includes(t.stare) });
  }
  return materii.length ? { zi: ultima, materii: materii.slice(0, 2) } : null;
}

// ---------------------------------------------------------------- cifrele pentru centru și pentru platformă
// creditul centrului vine doar din abonamente plătite: perioada de probă (trialing) nu se numără (testarea v139, ca în manual)
const PLATESTE = "p.abonament IN ('active', 'past_due')";
function cifre(orgId) {
  const conectate = one('SELECT COUNT(DISTINCT parent_id) AS n FROM centru_familie f JOIN gr_copii c ON c.id = f.centru_copil_id WHERE c.org_id = ?', orgId).n;
  const aduse = one('SELECT COUNT(*) AS n FROM parents WHERE venit_din_org = ?', orgId).n;
  const credite = one(`SELECT COUNT(*) AS n FROM parents p WHERE p.venit_din_org = ? AND ${PLATESTE}`, orgId).n;
  const coduri = one('SELECT COUNT(*) AS n FROM coduri_folosite WHERE org_id = ?', orgId).n;
  return { conectate, aduse, coduri, credite, credite_pe_luna: CREDITE_PE_LUNA, luni_gratuite: Math.floor(credite / CREDITE_PE_LUNA) };
}
/** Pentru administratorul centrului: codul, zilele și cifrele (fără nume, fără cine plătește). */
function pentruCentru(org) {
  const c = codulCentrului(org);
  if (!c) return null;
  return { cod: c.cod, zile: c.valoare, activ: !!c.activ, ...cifre(org.id) };
}
/** Codul pentru pagina părintelui de la centru (fără preț, doar invitația la aplicația gratuită). */
function pentruParinte(copil) {
  const org = one('SELECT id, name, type, demo FROM organizations WHERE id = ?', copil.org_id);
  const c = org && codulCentrului(org);
  return c && c.activ ? { cod: c.cod, zile: c.valoare, demo: !!org.demo, link: `/familie?centru=${copil.token}` } : null;
}
function lista() {
  for (const o of all(`SELECT id, name, type FROM organizations WHERE type IN (${TIPURI.map(() => '?').join(',')})`, ...TIPURI)) codulCentrului(o);
  return all('SELECT k.cod, k.valoare AS zile, k.activ, k.org_id, o.name AS centru, o.demo FROM coduri_partener k JOIN organizations o ON o.id = k.org_id ORDER BY o.demo, o.name')
    .map((k) => ({ ...k, activ: !!k.activ, demo: !!k.demo, ...cifre(k.org_id) }));
}
function schimba(cod, b) {
  const c = one('SELECT * FROM coduri_partener WHERE cod = ?', String(cod || ''));
  if (!c) throw new HttpError(404, 'Codul nu există.');
  const zile = b.zile != null ? Number(b.zile) : c.valoare;
  if (!Number.isInteger(zile) || zile < ZILE_MIN || zile > ZILE_MAX) throw new HttpError(400, `Zilele de Premium: între ${ZILE_MIN} și ${ZILE_MAX}.`);
  run('UPDATE coduri_partener SET valoare = ?, activ = ? WHERE cod = ?', zile, b.activ === undefined ? c.activ : (b.activ ? 1 : 0), c.cod);
  return one('SELECT cod, valoare AS zile, activ FROM coduri_partener WHERE cod = ?', c.cod);
}

module.exports = { continuaAcasa, MATERIE_ACASA, ZILE_IMPLICIT, CREDITE_PE_LUNA, codNou, codulCentrului, aplica, leaga, pentruCopil, pentruCentru, pentruParinte, cifre, lista, schimba };
