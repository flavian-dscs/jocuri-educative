'use strict';
// 🎒 After-school: ce are after-school-ul (pachetul 1, Flavian, 27.12.2026); sosirea și plecarea sunt acum și la grădiniță.
// AS2. Sosirea, plecarea și cine îl ia: la fiecare copil, ora la care a sosit, ora la care a plecat și cine
// l-a luat. Din 28.12.2026 (analiza pieței, propunerea 4) e și la grădiniță (de stat și privată), cu același cod.
// Lista persoanelor care au voie să-l ia o țin directorul (administratorul), secretariatul (recepția) și educatoarele
// (animatorii) grupei; familia adaugă și ea persoane de pe pagina ei și le poate scoate doar pe cele adăugate de ea
// (pe cele trecute de grădiniță le scoate doar grădinița: un părinte nu-l poate scoate pe celălalt). La plecare, dacă
// persoana nu e pe listă și nici familia n-a anunțat-o azi („Cine îl ia azi”), aplicația atenționează: nu oprește nimic,
// omul de la centru verifică actul și sună părintele. Nu se păstrează CNP, dată de naștere sau serie de buletin.
// Părintele vede pe pagina lui orele de azi și lista (numele și legătura; telefonul nu apare pe pagina deschisă prin link).
// 🔐 Codul de predare (P1-3): fiecare persoană de pe listă are un cod de 4 cifre, pe care îl vede doar familia (pe pagina ei);
// părintele îl poate schimba oricând și poate face un „cod de o zi” pentru cineva care vine o singură dată. La plecare,
// animatorul tastează codul: dacă se potrivește, apare numele persoanei; dacă nu, atenționare (nu blocare) și se notează în
// jurnal. Personalul nu vede niciodată codurile (nici în listă, nici în răspunsuri); după 5 coduri greșite pe zi la un copil,
// verificarea se oprește până a doua zi (rămâne numele, actul și telefonul către părinte).
const crypto = require('node:crypto');
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS as_persoane (
  id         INTEGER PRIMARY KEY,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  relatie    TEXT NOT NULL DEFAULT '',
  telefon    TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_persoane ON as_persoane(copil_id);
CREATE TABLE IF NOT EXISTS as_preluare (
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  sosit_la   TEXT,
  plecat_la  TEXT,
  luat_de    TEXT NOT NULL DEFAULT '',
  autorizat  INTEGER,
  notat_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  PRIMARY KEY (copil_id, zi)
);
CREATE TABLE IF NOT EXISTS as_teme (
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi            TEXT NOT NULL,
  materie       TEXT NOT NULL,
  stare         TEXT NOT NULL CHECK (stare IN ('gata','partial','acasa','fara')),
  ajutor        TEXT NOT NULL DEFAULT '' CHECK (ajutor IN ('','putin','mult')),
  nota          TEXT NOT NULL DEFAULT '',
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (copil_id, zi, materie)
);
CREATE TABLE IF NOT EXISTS as_cod_zi (
  id         INTEGER PRIMARY KEY,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  nume       TEXT NOT NULL,
  relatie    TEXT NOT NULL DEFAULT '',
  cod        TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_cod_zi ON as_cod_zi(copil_id, zi);
CREATE TABLE IF NOT EXISTS as_cod_gresit (
  id         INTEGER PRIMARY KEY,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_cod_gresit ON as_cod_gresit(copil_id, zi);
`);
// persoanele adăugate de familie, de pe pagina ei (le poate scoate tot ea)
if (!db.prepare('PRAGMA table_info(as_persoane)').all().some((c) => c.name === 'de_familie')) db.exec('ALTER TABLE as_persoane ADD COLUMN de_familie INTEGER NOT NULL DEFAULT 0');
for (const [t, c] of [['as_persoane', 'cod'], ['as_preluare', 'cod']]) {
  if (!db.prepare(`PRAGMA table_info(${t})`).all().some((x) => x.name === c)) db.exec(`ALTER TABLE ${t} ADD COLUMN ${c} TEXT`); // as_preluare.cod: 'ok' sau 'gresit', nu codul
}

// ⏰ ora obișnuită de sosire (opțională, pe copil): o trec personalul sau familia. Dacă într-o zi de lucru copilul nu e notat
// (nici sosit, nici prezent, nici absent, fără absență anunțată) la 15 minute după ora lui (și până la 3 ore după), personalul vede în portal
// „⏰ nu a ajuns încă”. Decizia (val2e, 31.12.2026): întâi doar personalul, nu familia, automat; omul de la centru hotărăște
// dacă sună familia. La after-school, copiii luați de la școală cu tura (ora turei din ziua aceea) au deja „⏰ întârzie” acolo.
if (!db.prepare('PRAGMA table_info(gr_copii)').all().some((c) => c.name === 'ora_sosire')) db.exec('ALTER TABLE gr_copii ADD COLUMN ora_sosire TEXT');
const MINUTE_INTARZIERE = 15;
const ORE_ALERTA = 3; // după 3 ore de la ora obișnuită, alerta se stinge: rămâne doar „📋 Prezența de azi nu e notată”

const MAX_PERSOANE = 8;
const RELATII = ['mama', 'tata', 'bunica', 'bunicul', 'mătușa', 'unchiul', 'fratele', 'sora', 'bona', 'altcineva'];
const NF = () => require('./notificari-familii'); // 🔔 notificările familiei (pagina părinților)
const ora = () => new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
const eOra = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
const normal = (s) => String(s || '').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();

/** Cine notează sosirea și plecarea și ține lista: administratorul, recepția și animatorii grupei (grupa e deja verificată). */
// (mesajele sunt scrise pentru grădiniță; la after-school ruterul le schimbă cuvintele: educatoarea → animatorul)
function poateNota(g) {
  if (!['director', 'profesor', 'secretariat'].includes(g.role)) throw new HttpError(403, 'Sosirea și plecarea le notează educatoarea sau secretariatul.');
}

// ---------------------------------------------------------------- 🔐 codurile de predare
const MAX_CODURI_ZI = 3; // coduri de o zi, pe copil, pe zi
const MAX_GRESITE = 5; // coduri greșite pe copil, pe zi, după care verificarea se oprește
const eCod = (s) => /^\d{4}$/.test(String(s ?? ''));
/** Un cod de 4 cifre, diferit de celelalte coduri ale copilului (lista și codurile de o zi de azi), fără 0000, 1234 și altele ușor de ghicit. */
function codNou(copilId) {
  const folosite = new Set([...all('SELECT cod FROM as_persoane WHERE copil_id = ? AND cod IS NOT NULL', copilId), ...all('SELECT cod FROM as_cod_zi WHERE copil_id = ? AND zi = ?', copilId, G.azi())].map((x) => x.cod));
  for (;;) {
    const c = String(crypto.randomInt(0, 10000)).padStart(4, '0');
    if (folosite.has(c) || /^(\d)\1{3}$/.test(c) || '0123456789'.includes(c) || '9876543210'.includes(c)) continue;
    return c;
  }
}
/** Persoanele de pe listă fără cod (adăugate înainte de coduri) îl primesc acum. */
function asiguraCoduri(copilId) {
  for (const p of all('SELECT id FROM as_persoane WHERE copil_id = ? AND cod IS NULL', copilId)) run('UPDATE as_persoane SET cod = ? WHERE id = ?', codNou(copilId), p.id);
}

const persoaneOut = (copilId, cuTelefon, cuCod = false) => all('SELECT id, nume, relatie, telefon, de_familie, cod FROM as_persoane WHERE copil_id = ? ORDER BY id', copilId)
  .map((p) => ({ id: p.id, nume: p.nume, relatie: p.relatie, ...(cuTelefon ? { telefon: p.telefon } : {}), ...(p.de_familie ? { de_familie: true } : {}), ...(cuCod ? { cod: p.cod } : { are_cod: !!p.cod }) }));
const coduriZi = (copilId, zi, cuCod = false) => all('SELECT id, nume, relatie, cod FROM as_cod_zi WHERE copil_id = ? AND zi = ? ORDER BY id', copilId, zi)
  .map((x) => ({ id: x.id, nume: x.nume, relatie: x.relatie, ...(cuCod ? { cod: x.cod } : {}) }));

/** Părintele: un cod nou pentru o persoană de pe listă (cel vechi nu mai merge). */
function codNouPersoana(c, pid) {
  const p = one('SELECT id FROM as_persoane WHERE id = ? AND copil_id = ?', Number(pid), c.id);
  if (!p) throw new HttpError(404, 'Persoana nu e pe listă.');
  run('UPDATE as_persoane SET cod = ? WHERE id = ?', codNou(c.id), p.id);
  log(null, c.org_id, 'cod de predare schimbat de familie (after-school)', { copil: c.id });
  return pentruParinte(c);
}
/** Părintele: un cod de o zi (doar azi) pentru cineva care nu e pe listă și vine o singură dată. */
function codZiNou(c, b) {
  const nume = G.nume1(b?.nume, 60);
  if (nume.length < 3 || !nume.includes(' ')) throw new HttpError(400, 'Scrieți numele și prenumele persoanei care vine după copil.');
  const relatie = RELATII.includes(b?.relatie) ? b.relatie : '';
  const zi = G.azi();
  if (one('SELECT COUNT(*) AS n FROM as_cod_zi WHERE copil_id = ? AND zi = ?', c.id, zi).n >= MAX_CODURI_ZI) throw new HttpError(400, `Azi pot fi cel mult ${MAX_CODURI_ZI} coduri de o zi.`);
  const cod = codNou(c.id);
  const r = run('INSERT INTO as_cod_zi (copil_id, zi, nume, relatie, cod) VALUES (?, ?, ?, ?, ?)', c.id, zi, nume, relatie, cod);
  log(null, c.org_id, 'cod de o zi făcut de familie (after-school)', { copil: c.id });
  NF().codZi(c, { id: Number(r.lastInsertRowid), nume, cod, zi }); // 🔔 pe pagina și pe telefoanele familiei (niciodată la personal)
  return pentruParinte(c);
}
function stergeCodZi(c, id) {
  run('DELETE FROM as_cod_zi WHERE id = ? AND copil_id = ?', Number(id), c.id);
  NF().codZiSters(c.id, id, G.azi());
  return pentruParinte(c);
}
/**
 * Codul tastat la plecare: persoana de pe listă sau cea cu codul de o zi de azi. Nu întoarce niciodată codul.
 * Un cod greșit se notează (pentru limită și în jurnal); după MAX_GRESITE pe zi, verificarea se oprește.
 */
function verificaCod(user, copil, zi, cod) {
  if (zi !== G.azi()) throw new HttpError(400, 'Codul se verifică doar în ziua plecării.');
  if (one('SELECT COUNT(*) AS n FROM as_cod_gresit WHERE copil_id = ? AND zi = ?', copil.id, zi).n >= MAX_GRESITE) {
    throw new HttpError(429, `Azi s-au tastat ${MAX_GRESITE} coduri greșite pentru ${copil.prenume}. Verificarea codului e oprită până mâine: verificați actul de identitate și sunați părintele.`);
  }
  const c = String(cod ?? '').trim();
  const p = eCod(c) && (one('SELECT nume, relatie FROM as_persoane WHERE copil_id = ? AND cod = ?', copil.id, c) || one('SELECT nume, relatie, 1 AS zi FROM as_cod_zi WHERE copil_id = ? AND zi = ? AND cod = ?', copil.id, zi, c));
  if (p) return { potrivit: true, nume: p.nume, relatie: p.relatie, de_o_zi: !!p.zi };
  run('INSERT INTO as_cod_gresit (copil_id, zi, user_id) VALUES (?, ?, ?)', copil.id, zi, user.id);
  log(user.id, copil.org_id, 'cod de predare greșit (after-school)', { copil: copil.id });
  const ramase = MAX_GRESITE - one('SELECT COUNT(*) AS n FROM as_cod_gresit WHERE copil_id = ? AND zi = ?', copil.id, zi).n;
  return { potrivit: false, ramase };
}

function pune(copilId, b, userId, deFamilie) {
  const nume = G.nume1(b?.nume, 60);
  if (nume.length < 3 || !/\s/.test(nume)) throw new HttpError(400, 'Scrieți numele și prenumele persoanei.');
  const relatie = RELATII.includes(b?.relatie) ? b.relatie : '';
  const telefon = String(b?.telefon || '').replace(/[^\d+ ]/g, '').trim().slice(0, 20);
  if (one('SELECT COUNT(*) AS n FROM as_persoane WHERE copil_id = ?', copilId).n >= MAX_PERSOANE) throw new HttpError(400, `Pe listă pot fi cel mult ${MAX_PERSOANE} persoane.`);
  const cheie = (x) => normal(x).split(' ').sort().join(' '); // aceeași persoană, oricare ordine a numelor
  if (all('SELECT nume FROM as_persoane WHERE copil_id = ?', copilId).some((p) => cheie(p.nume) === cheie(nume))) throw new HttpError(400, `${nume} este deja pe listă.`);
  run('INSERT INTO as_persoane (copil_id, nume, relatie, telefon, created_by, de_familie, cod) VALUES (?, ?, ?, ?, ?, ?, ?)', copilId, nume, relatie, telefon, userId, deFamilie ? 1 : 0, codNou(copilId));
}
function adaugaPersoana(user, gr, copil, b) {
  pune(copil.id, b, user.id, false);
  return persoaneOut(copil.id, true);
}
function stergePersoana(copil, pid) {
  run('DELETE FROM as_persoane WHERE id = ? AND copil_id = ?', Number(pid), copil.id);
  return persoaneOut(copil.id, true);
}
/** Familia, de pe pagina ei: adaugă o persoană (numele, cine este, telefonul opțional). */
function adaugaDeFamilie(copil, b) {
  pune(copil.id, b, null, true);
  return persoaneOut(copil.id, false);
}
/** Familia scoate doar persoanele adăugate de ea; pe cele trecute de grădiniță le scoate grădinița. */
function stergeDeFamilie(copil, pid) {
  const p = one('SELECT id, de_familie FROM as_persoane WHERE id = ? AND copil_id = ?', Number(pid), copil.id);
  if (!p) throw new HttpError(404, 'Persoana nu mai este pe listă.');
  if (!p.de_familie) throw new HttpError(403, 'Pe această persoană a trecut-o grădinița: pentru a o scoate de pe listă, scrieți-i educatoarei.');
  run('DELETE FROM as_persoane WHERE id = ?', p.id);
  return persoaneOut(copil.id, false);
}

/** Cererile „Cine îl ia azi” ale familiei trimise în ziua dată (ora României), fără cele respinse. */
const ziRo = (utc) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date(`${String(utc).replace(' ', 'T')}Z`));
const anuntatAzi = (copilId, zi) => all("SELECT text, created_at FROM gr_cereri WHERE copil_id = ? AND tip = 'preluare' AND stare != 'respinsa' AND created_at >= datetime(?, '-1 day') AND created_at < datetime(?, '+1 day') ORDER BY id DESC", copilId, zi, zi)
  .filter((r) => ziRo(r.created_at) === zi).map((r) => r.text);

/** E persoana pe listă sau numită de familie azi? Compară numele fără diacritice, oricare ordine a cuvintelor. */
function eAutorizat(copilId, zi, nume) {
  const n = normal(nume);
  if (!n) return false;
  const cuvinte = n.split(' ');
  const potriveste = (alt) => { const a = normal(alt); return a && (a === n || cuvinte.every((w) => w.length > 1 && a.split(' ').includes(w))); };
  if (all('SELECT nume FROM as_persoane WHERE copil_id = ?', copilId).some((p) => potriveste(p.nume))) return true;
  if (all('SELECT nume FROM as_cod_zi WHERE copil_id = ? AND zi = ?', copilId, zi).some((p) => potriveste(p.nume))) return true; // 🔐 numit de familie, cu cod de o zi
  return anuntatAzi(copilId, zi).some((t) => { const a = normal(t); return cuvinte.length >= 2 && cuvinte.every((w) => a.split(' ').includes(w)); });
}

const minute = (o) => Number(o.slice(0, 2)) * 60 + Number(o.slice(3, 5));
/** Ora obișnuită de sosire: „HH:MM” sau gol (fără oră). */
function oraSosireValida(v) {
  const o = String(v ?? '').trim();
  if (!o) return null;
  if (!eOra(o)) throw new HttpError(400, 'Scrieți ora ca 08:00.');
  return o;
}
function salveazaOraSosire(copil, v, user = null) {
  const o = oraSosireValida(v);
  run('UPDATE gr_copii SET ora_sosire = ? WHERE id = ?', o, copil.id);
  log(user?.id ?? null, copil.org_id, user ? 'ora obișnuită de sosire schimbată' : 'ora obișnuită de sosire schimbată de familie', { copil: copil.id });
  return o;
}
/**
 * ⏰ Copiii care nu au ajuns încă: id → { ora, minute } (cât au trecut de la ora lor). Doar azi, luni–vineri, fără zilele libere
 * ale centrului; doar copiii cu ora trecută de cel puțin 15 minute, fără sosire, fără prezență sau absență notată azi, fără absență
 * sau învoire anunțată de familie pentru azi și (la after-school) fără tură de preluare de la școală în ziua aceea.
 */
function nuAuAjuns(copii, zi = G.azi(), acum = ora()) {
  const rez = new Map();
  const cu = copii.filter((c) => c.ora_sosire && eOra(c.ora_sosire) && minute(acum) - minute(c.ora_sosire) >= MINUTE_INTARZIERE && minute(acum) - minute(c.ora_sosire) <= ORE_ALERTA * 60);
  if (!cu.length || zi !== G.azi()) return rez;
  const zs = new Date(`${zi}T12:00:00Z`).getUTCDay();
  if (zs === 0 || zs === 6) return rez;
  try { if (one('SELECT 1 AS x FROM gr_zile_libere WHERE org_id = ? AND zi = ?', cu[0].org_id, zi)) return rez; } catch { /* fără tabela zilelor libere */ }
  const ids = cu.map((c) => c.id);
  const q = ids.map(() => '?').join(',');
  const notati = new Set([
    ...all(`SELECT copil_id FROM as_preluare WHERE zi = ? AND sosit_la IS NOT NULL AND copil_id IN (${q})`, zi, ...ids),
    ...all(`SELECT copil_id FROM gr_prezenta WHERE zi = ? AND copil_id IN (${q})`, zi, ...ids),
    ...all(`SELECT copil_id FROM gr_cereri WHERE tip IN ('absenta','invoire') AND stare != 'respinsa' AND de <= ? AND pana >= ? AND copil_id IN (${q})`, zi, zi, ...ids),
  ].map((r) => r.copil_id));
  let tura = new Set();
  try { tura = new Set(all(`SELECT copil_id FROM as_orar WHERE z${zs} IS NOT NULL AND copil_id IN (${q})`, ...ids).map((r) => r.copil_id)); } catch { /* tabela turei e doar la after-school */ }
  for (const c of cu) if (!notati.has(c.id) && !tura.has(c.id)) rez.set(c.id, { ora: c.ora_sosire, minute: minute(acum) - minute(c.ora_sosire) });
  return rez;
}
/** ⏰ Pe prima pagină a portalului: pe fiecare grupă văzută, copiii care nu au ajuns încă (prenumele, numele, ora lor). */
function nuAuAjunsCentru(user, g) {
  const rez = [];
  for (const gr of G.grupeleVazute(user, g)) {
    const copii = G.copiiGrupei(gr.id);
    const m = nuAuAjuns(copii);
    if (m.size) rez.push({ grupa_id: gr.id, grupa: gr.nume, copii: copii.filter((c) => m.has(c.id)).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, ...m.get(c.id) })) });
  }
  return { ora: ora(), minute: MINUTE_INTARZIERE, grupe: rez };
}

function ziua(gr, zi) {
  const copii = G.copiiGrupei(gr.id);
  const lipsesc = nuAuAjuns(copii, zi);
  const p = new Map(all('SELECT * FROM as_preluare WHERE zi = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', zi, gr.id).map((r) => [r.copil_id, r]));
  return {
    zi, azi: G.azi(), ora: ora(), relatii: RELATII,
    copii: copii.map((c) => {
      const r = p.get(c.id);
      return {
        id: c.id, prenume: c.prenume, nume: c.nume, ora_sosire: c.ora_sosire || null, nu_a_ajuns: lipsesc.get(c.id) || null,
        sosit_la: r?.sosit_la || null, plecat_la: r?.plecat_la || null, luat_de: r?.luat_de || '',
        autorizat: r?.autorizat == null ? null : !!r.autorizat, cod: r?.cod || null,
        persoane: persoaneOut(c.id, true), anuntat: anuntatAzi(c.id, zi), coduri_zi: coduriZi(c.id, zi),
      };
    }),
  };
}

function ziValida(zi) {
  if (!G.eData(zi)) throw new HttpError(400, 'Data nu este validă.');
  if (zi > G.azi()) throw new HttpError(400, 'Sosirea și plecarea nu se notează dinainte.');
  if (zi < G.ziPlus(G.azi(), -7)) throw new HttpError(400, 'Sosirea și plecarea se pot corecta cel mult 7 zile în urmă.');
  return zi;
}

/** Notează sosirea (și îl trece prezent), plecarea (cu cine l-a luat) sau anulează una dintre ele. */
function noteaza(user, gr, copil, b) {
  const zi = ziValida(b?.zi || G.azi());
  const r = one('SELECT * FROM as_preluare WHERE copil_id = ? AND zi = ?', copil.id, zi);
  const la = eOra(b?.la) ? b.la : ora();
  let autorizat = null;
  if (b?.ce === 'sosire') {
    if (r?.plecat_la && la > r.plecat_la) throw new HttpError(400, 'Ora sosirii este după plecare.');
    run(`INSERT INTO as_preluare (copil_id, zi, sosit_la, notat_de) VALUES (?, ?, ?, ?)
      ON CONFLICT (copil_id, zi) DO UPDATE SET sosit_la = excluded.sosit_la, notat_de = excluded.notat_de`, copil.id, zi, la, user.id);
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, 1, NULL) ON CONFLICT (copil_id, zi) DO UPDATE SET prezent = 1, motiv = NULL', copil.id, zi);
    NF().sosire(copil, { zi, la }); // 🔔 familia: „a ajuns”
  } else if (b?.ce === 'plecare') {
    if (!r?.sosit_la) throw new HttpError(400, 'Mai întâi notați sosirea copilului.');
    if (la < r.sosit_la) throw new HttpError(400, 'Ora plecării este înaintea sosirii.');
    // 🔐 cu cod: dacă se potrivește, numele e al persoanei cu codul; dacă nu, plecarea se notează cu numele scris și cu atenționare
    let v = null;
    if (b.cod != null && String(b.cod).trim() !== '') {
      try { v = verificaCod(user, copil, zi, b.cod); } catch (e) { if (e.status !== 429) throw e; v = { potrivit: false, oprit: true, mesaj: e.message }; } // limita nu oprește plecarea
    } else if (b.cod_gresit) v = { potrivit: false }; // codul tastat azi nu s-a potrivit (încercarea e deja notată la verificare)
    const luat = v?.potrivit ? v.nume : G.nume1(b.luat_de, 60);
    if (luat.length < 3) throw new HttpError(400, v ? 'Codul nu se potrivește. Scrieți cine a venit după copil (numele și prenumele).' : 'Scrieți cine a venit după copil (numele și prenumele).');
    autorizat = v?.potrivit || eAutorizat(copil.id, zi, luat);
    run('UPDATE as_preluare SET plecat_la = ?, luat_de = ?, autorizat = ?, cod = ?, notat_de = ? WHERE copil_id = ? AND zi = ?', la, luat, autorizat ? 1 : 0, v ? (v.potrivit ? 'ok' : 'gresit') : null, user.id, copil.id, zi);
    NF().plecare(copil, { zi, la, luat_de: luat }); // 🔔 familia: „a plecat, cu …”
    if (v) return { ...ziua(gr, zi), autorizat, cod: v };
  } else if (b?.ce === 'anuleaza_plecarea') {
    run("UPDATE as_preluare SET plecat_la = NULL, luat_de = '', autorizat = NULL, cod = NULL, notat_de = ? WHERE copil_id = ? AND zi = ?", user.id, copil.id, zi);
    NF().plecareAnulata(copil.id, zi);
  } else if (b?.ce === 'anuleaza_sosirea') {
    if (r?.plecat_la) throw new HttpError(400, 'Anulați întâi plecarea.');
    run('DELETE FROM as_preluare WHERE copil_id = ? AND zi = ?', copil.id, zi);
    NF().sosireAnulata(copil.id, zi);
  } else throw new HttpError(400, 'Nu știu ce să notez.');
  return { ...ziua(gr, zi), autorizat };
}

/** Pe pagina părintelui: orele de azi, lista (fără telefoane), relațiile pentru formular și (la after-school) temele de azi. */
function pentruParinte(c, cuTeme = true) {
  const zi = G.azi();
  const r = one('SELECT sosit_la, plecat_la, luat_de FROM as_preluare WHERE copil_id = ? AND zi = ?', c.id, zi);
  // 🔐 codurile de predare: doar la after-school (cuTeme)
  if (cuTeme) asiguraCoduri(c.id);
  // absent azi (notat de educatoare/animator): părintele nu mai vede „nu a ajuns încă” (testarea v139)
  const absent = !r && !!one('SELECT 1 AS x FROM gr_prezenta WHERE copil_id = ? AND zi = ? AND prezent = 0', c.id, zi);
  return { azi: r ? { sosit_la: r.sosit_la, plecat_la: r.plecat_la, luat_de: r.plecat_la ? r.luat_de : '' } : null, absent_azi: absent, ora_sosire: one('SELECT ora_sosire FROM gr_copii WHERE id = ?', c.id)?.ora_sosire || null, persoane: persoaneOut(c.id, false, cuTeme), coduri_zi: cuTeme ? coduriZi(c.id, zi, true) : [], relatii: RELATII, max: MAX_PERSOANE, teme: cuTeme ? temeCopil(c, zi) : [] };
}

// ---------------------------------------------------------------- AS3. temele pe copil
// Animatorul notează, la fiecare copil, temele de azi: materia, cum a rămas (gata, parțial, rămâne pentru acasă) și cât
// ajutor i-a trebuit. „Nu are teme azi” e un rând cu materia „toate”. Nu e catalog și nu se dau note: e pentru familie.
// Materiile sunt cele din planul-cadru pentru clasele primare; numele diferă la CP–II (de exemplu „Matematică și explorarea mediului”).
const STARI_TEMA = { gata: '✓ Gata', partial: '½ Parțial', acasa: '🏠 Rămâne pentru acasă', fara: '— Nu are temă' };
const AJUTOR = { '': 'Singur', putin: 'Cu puțin ajutor', mult: 'Cu mult ajutor' };
const MATERII = [
  ['romana', (c) => (c >= 3 ? 'Limba și literatura română' : 'Comunicare în limba română')],
  ['matematica', (c) => (c >= 3 ? 'Matematică' : 'Matematică și explorarea mediului')],
  ['stiinte', (c) => (c >= 3 ? 'Științe ale naturii' : null)],
  ['limba_moderna', () => 'Limba modernă'],
  ['istorie', (c) => (c === 4 ? 'Istorie' : null)],
  ['geografie', (c) => (c === 4 ? 'Geografie' : null)],
  ['civica', (c) => (c >= 3 ? 'Educație civică' : null)],
  ['lectura', () => 'Lectură'],
  ['alta', () => 'Altă temă'],
];
/** Materiile pentru clasa copilului (fără clasă: toate, cu numele de la III–IV). */
const materiiPentru = (clasa) => MATERII.map(([id, f]) => ({ id, nume: f(clasa == null ? 3 : clasa) ?? (clasa == null ? f(4) : null) })).filter((m) => m.nume);
const numeMaterie = (id, clasa) => (id === 'toate' ? 'Toate temele' : (MATERII.find((m) => m[0] === id)?.[1](clasa == null ? 3 : clasa) ?? MATERII.find((m) => m[0] === id)?.[1](4) ?? id));
const temaOut = (r, clasa) => ({ materie: r.materie, materie_text: numeMaterie(r.materie, clasa), stare: r.stare, stare_text: STARI_TEMA[r.stare], ajutor: r.ajutor, ajutor_text: AJUTOR[r.ajutor], nota: r.nota });
const temeCopil = (c, zi) => all("SELECT * FROM as_teme WHERE copil_id = ? AND zi = ? ORDER BY CASE materie WHEN 'toate' THEN 0 ELSE 1 END, rowid", c.id, zi).map((r) => temaOut(r, c.clasa));

function teme(gr, zi) {
  return {
    zi, azi: G.azi(), stari: STARI_TEMA, ajutor: AJUTOR,
    copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, clasa: c.clasa, clasa_text: G.CLASE[c.clasa] || '', materii: materiiPentru(c.clasa), teme: temeCopil(c, zi) })),
  };
}
/** Salvează (sau șterge, cu stare = 'sterge') tema unui copil la o materie. „toate” + „fara” = nu are teme azi (șterge restul). */
function salveazaTema(user, gr, copil, b) {
  const zi = ziValida(b?.zi || G.azi());
  const materie = String(b?.materie || '');
  if (b?.stare === 'sterge') {
    run('DELETE FROM as_teme WHERE copil_id = ? AND zi = ? AND materie = ?', copil.id, zi, materie);
    return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
  }
  if (materie === 'toate') {
    run('DELETE FROM as_teme WHERE copil_id = ? AND zi = ?', copil.id, zi);
    run("INSERT INTO as_teme (copil_id, zi, materie, stare, actualizat_de) VALUES (?, ?, 'toate', 'fara', ?)", copil.id, zi, user.id);
    return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
  }
  if (!MATERII.some((m) => m[0] === materie)) throw new HttpError(400, 'Alegeți materia.');
  if (!STARI_TEMA[b?.stare]) throw new HttpError(400, 'Alegeți cum a rămas tema.');
  const ajutor = AJUTOR[b.ajutor] !== undefined ? b.ajutor : '';
  run("DELETE FROM as_teme WHERE copil_id = ? AND zi = ? AND materie = 'toate'", copil.id, zi);
  run(`INSERT INTO as_teme (copil_id, zi, materie, stare, ajutor, nota, actualizat_de) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (copil_id, zi, materie) DO UPDATE SET stare = excluded.stare, ajutor = excluded.ajutor, nota = excluded.nota, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`,
  copil.id, zi, materie, b.stare, ajutor, G.curat(b.nota, 200), user.id);
  return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
}

module.exports = { MINUTE_INTARZIERE, oraSosireValida, salveazaOraSosire, nuAuAjuns, nuAuAjunsCentru, codNou, asiguraCoduri, codNouPersoana, codZiNou, stergeCodZi, verificaCod, MAX_GRESITE, STARI_TEMA, AJUTOR, MATERII, materiiPentru, numeMaterie, teme, temeCopil, salveazaTema, RELATII, MAX_PERSOANE, poateNota, persoaneOut, adaugaPersoana, stergePersoana, adaugaDeFamilie, stergeDeFamilie, eAutorizat, ziua, noteaza, pentruParinte, ora };
