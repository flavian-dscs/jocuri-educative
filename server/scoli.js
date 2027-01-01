'use strict';
// 🏫 Gratuitatea pentru școli (docs/gratuitate-scoli.md):
//  - lista oficială a școlilor (rețeaua școlară SIIIR: unitățile cu personalitate juridică și cele arondate),
//    pe județ → localitate → școală, din server/date/scoli.json.gz (scripts/scoli-import.mjs);
//  - „Încercați gratuit”: un învățător își face contul și școala primește 45 de zile gratuite (licență „demo”);
//  - fiecare învățător al școlii își poate chema un coleg cu un link de invitație (o singură folosire, 7 zile),
//    până la 6 învățători pe școală (socotiți după codul SIIIR, oricâte conturi gratuite ar avea școala);
//    fiecare învățător aduce 30 de locuri pentru elevi (o clasă): 2 învățători → 60 de elevi, 6 → 180;
//  - pornește la lansare, sau din platformă („Școli înscrise gratuit” → Pornește înscrierea), sau cu SCOLI_GRATUIT=da/nu;
//  - echipa primește un email la fiecare școală nouă și la fiecare învățător nou: școlile care cresc sunt de sunat.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const express = require('express');
const { db, one, all, run, tx, log } = require('./db');
const { HttpError, requireUser, hashPassword, validatePassword, createSession, orgRole, isOrgAdmin, requireOrgMember } = require('./auth');
const { str, email: emailValid } = require('./validate');
const E = require('./email');
const SC = require('./sursa-cont'); // 📣 de unde vin conturile noi (UTM + „De unde ați aflat de noi?”)

const ZILE_GRATUIT = 45;
const MAX_INVATATORI = 6; // pe școală (cod SIIIR), în perioada gratuită
const ELEVI_PE_INVATATOR = 30;
const MAX_ELEVI = 2 * ELEVI_PE_INVATATOR; // la început; crește cu fiecare învățător nou, până la 6 × 30
const DE_SUNAT = 3; // de la câți învățători îi arătăm echipei ca „de sunat”
const ZILE_LINK = 7;
const CONTACT = 'contact@digitalitysmart.ro';

/** Pornit? SCOLI_GRATUIT=da / nu (Render) are întâietate; apoi comutatorul din platformă; altfel, doar după lansare. */
db.exec('CREATE TABLE IF NOT EXISTS setari (cheie TEXT PRIMARY KEY, valoare TEXT NOT NULL)');
function pornit() {
  if (process.env.SCOLI_GRATUIT === 'da') return true;
  if (process.env.SCOLI_GRATUIT === 'nu') return false;
  const v = one("SELECT valoare FROM setari WHERE cheie = 'scoli_gratuit'")?.valoare;
  if (v === 'da' || v === 'nu') return v === 'da';
  return !require('./familie').PERIOADA_DE_TEST;
}

const JUDETE = ['Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani', 'Brăila', 'Brașov', 'București', 'Buzău', 'Călărași', 'Caraș-Severin', 'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu', 'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș', 'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Sălaj', 'Satu Mare', 'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea'];
const FUNCTII = { invatator: 'Învățător / profesor pentru învățământul primar', director: 'Director', profesor: 'Alt cadru didactic' };

const coloane = (t) => all(`PRAGMA table_info(${t})`).map((c) => c.name);
for (const [c, def] of [['siiir', 'TEXT'], ['siiir_pj', 'TEXT'], ['gratuit_la', 'TEXT'], ['de_verificat', 'INTEGER NOT NULL DEFAULT 0'], ['contactat_la', 'TEXT'], ['nota_contact', 'TEXT'], ['cif', 'TEXT'], ['privata', 'INTEGER NOT NULL DEFAULT 0']]) {
  if (!coloane('organizations').includes(c)) db.exec(`ALTER TABLE organizations ADD COLUMN ${c} ${def}`);
}
for (const [c, def] of [['functie', 'TEXT'], ['email_confirmat_la', 'TEXT']]) if (!coloane('users').includes(c)) db.exec(`ALTER TABLE users ADD COLUMN ${c} ${def}`);
db.exec(`CREATE TABLE IF NOT EXISTS invitatii_scoala (
  token_hash  TEXT PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  de_la       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  creata_la   TEXT NOT NULL DEFAULT (datetime('now')),
  expira_la   TEXT NOT NULL,
  folosita_la TEXT,
  folosita_de INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS scoli_mementouri (
  license_id INTEGER NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
  zile       INTEGER NOT NULL,
  PRIMARY KEY (license_id, zile)
);
CREATE INDEX IF NOT EXISTS idx_org_siiir ON organizations(siiir);
-- școlile adăugate de echipă în listă (cele care nu erau în lista oficială: școli noi, private, omise)
CREATE TABLE IF NOT EXISTS scoli_extra (
  c          TEXT PRIMARY KEY,
  n          TEXT NOT NULL,
  j          TEXT NOT NULL,
  l          TEXT NOT NULL,
  f          TEXT,
  pr         INTEGER NOT NULL DEFAULT 0,
  adaugata_la TEXT NOT NULL DEFAULT (datetime('now'))
);`);

// ---------- lista școlilor ----------
// fiecare școală: { c: cod SIIIR, n: denumire, j: județ, l: localitate, s: 'PJ' | 'AR', p: codul PJ-ului, pn: numele PJ-ului,
//   f: CIF-ul unității cu personalitate juridică, pr: 1 la școlile private }; plus școlile adăugate de echipă (scoli_extra)
const FISIER = process.env.SCOLI_FISIER || path.join(__dirname, 'date', 'scoli.json.gz');
let LISTA = null;
const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function lista() {
  if (LISTA) return LISTA;
  LISTA = { scoli: [], dupaCod: new Map(), dupaJudet: new Map() };
  const adauga = (s) => {
    const x = { ...s, cauta: fara(`${s.n} ${s.l} ${s.pn || ''}`) };
    LISTA.scoli.push(x);
    LISTA.dupaCod.set(String(s.c), x);
    if (!LISTA.dupaJudet.has(s.j)) LISTA.dupaJudet.set(s.j, []);
    LISTA.dupaJudet.get(s.j).push(x);
  };
  try {
    const date = JSON.parse(zlib.gunzipSync(fs.readFileSync(FISIER)).toString('utf8'));
    for (const s of date.scoli || []) {
      adauga(s);
    }
    LISTA.actualizata = date.actualizata || null;
  } catch {
    // fără fișier (încă neimportat): înscrierea merge cu numele școlii scris de mână
  }
  for (const e of all('SELECT c, n, j, l, f, pr FROM scoli_extra')) if (!LISTA.dupaCod.has(e.c)) adauga({ ...e, s: 'PJ', f: e.f || undefined, pr: e.pr || undefined });
  return LISTA;
}
const reincarcaLista = () => (LISTA = null);

/** CIF-ul (codul fiscal): doar cifre, 2–10, fără „RO”. `control`: dacă cifra de control se potrivește. */
function cifCurat(v) {
  const c = String(v || '').trim().replace(/^ro/i, '').replace(/[\s.]/g, '');
  if (!/^\d{2,10}$/.test(c) || /^0+$/.test(c)) throw new HttpError(400, 'Scrieți CIF-ul școlii (codul fiscal), doar cifrele, de exemplu 4905584.');
  return c;
}
function cifControlBun(c) {
  const corp = c.slice(0, -1).padStart(9, '0');
  const suma = [...'753217532'].reduce((t, k, i) => t + Number(k) * Number(corp[i]), 0);
  return ((suma * 10) % 11) % 10 === Number(c.at(-1));
}
const publica = (s) => ({ cod: s.c, nume: s.n, judet: s.j, localitate: s.l, statut: s.s, pj: s.s === 'AR' && s.pn ? s.pn : null, privata: !!s.pr });

const pub = express.Router();
pub.get('/scoli/config', (_req, res) => {
  const L = lista();
  res.json({ pornit: pornit(), zile: ZILE_GRATUIT, invatatori: MAX_INVATATORI, elevi: MAX_ELEVI, elevi_pe_invatator: ELEVI_PE_INVATATOR, judete: JUDETE, lista: L.scoli.length > 0, actualizata: L.actualizata, functii: FUNCTII });
});
pub.get('/scoli/localitati', (req, res) => {
  const j = String(req.query.judet || '');
  if (!JUDETE.includes(j)) throw new HttpError(400, 'Alegeți județul.');
  const n = new Map();
  for (const s of lista().dupaJudet.get(j) || []) n.set(s.l, (n.get(s.l) || 0) + 1);
  res.json({ localitati: [...n].map(([nume, scoli]) => ({ nume, scoli })).sort((a, b) => a.nume.localeCompare(b.nume, 'ro')) });
});
pub.get('/scoli', (req, res) => {
  const j = String(req.query.judet || '');
  if (!JUDETE.includes(j)) throw new HttpError(400, 'Alegeți județul.');
  const loc = req.query.localitate ? String(req.query.localitate) : null;
  const q = fara(req.query.q || '').split(/\s+/).filter(Boolean);
  const gasite = (lista().dupaJudet.get(j) || [])
    .filter((s) => (!loc || s.l === loc) && q.every((w) => s.cauta.includes(w)))
    // întâi unitățile cu personalitate juridică, apoi cele arondate, fiecare în ordine alfabetică
    .sort((a, b) => (a.s === b.s ? a.n.localeCompare(b.n, 'ro') : a.s === 'PJ' ? -1 : 1));
  res.json({ scoli: gasite.slice(0, 300).map(publica), total: gasite.length });
});

// ---------- limite simple pe rețea (în memorie) ----------
const incercari = new Map();
function limita(cheie, max, ms, mesaj) {
  const acum = Date.now();
  const l = (incercari.get(cheie) || []).filter((t) => acum - t < ms);
  if (l.length >= max) throw new HttpError(429, mesaj);
  l.push(acum);
  incercari.set(cheie, l);
}

const azi = () => new Date().toISOString().slice(0, 10);
const plusZile = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const adresa = (req) => (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
const amprenta = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');
function telefon(v) {
  const t = String(v || '').replace(/[\s.\-()]/g, '');
  if (!/^(\+?40|0040|0)[237]\d{8}$/.test(t)) throw new HttpError(400, 'Scrieți un număr de telefon românesc valid (de exemplu 0722 123 456).');
  return t.replace(/^(\+40|0040|40)/, '0');
}
const fmt = (d) => new Date(d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

/** Licența gratuită a unei școli: până la 6 învățători, 60 de elevi la început, 45 de zile (azi inclusiv). */
function licentaGratuita(orgId) {
  run(
    `INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, notes) VALUES (?, 'demo', ?, ?, ?, ?, ?)`,
    orgId, MAX_ELEVI, MAX_INVATATORI, azi(), plusZile(ZILE_GRATUIT - 1), `Gratuitate pentru școli: ${ZILE_GRATUIT} de zile.`,
  );
}

/** Linkul de confirmare a emailului (7 zile), trimis în emailul de bun venit. */
const VALABIL_CONFIRMARE = 7 * 864e5;
function linkConfirmare(req, userId) {
  const token = crypto.randomBytes(24).toString('base64url');
  run("DELETE FROM reset_tokens WHERE tip = 'profesor' AND cont_id = ? AND motiv = 'confirmare'", userId);
  run("INSERT INTO reset_tokens (token_hash, tip, cont_id, motiv, expires_at) VALUES (?, 'profesor', ?, 'confirmare', ?)", amprenta(token), userId, new Date(Date.now() + VALABIL_CONFIRMARE).toISOString());
  return `${adresa(req)}/confirma-email?cod=${token}`;
}

async function emailuriInscriere(req, { user, org, lic, scoalaDinLista }) {
  if (!E.configurat()) return;
  const link = linkConfirmare(req, user.id);
  await E.trimite({
    to: user.email,
    subject: `Bun venit pe sKOOLplay: ${ZILE_GRATUIT} de zile gratuite pentru ${org.name}`,
    html: E.sablon('Bun venit pe sKOOLplay!', `<p>Bună ziua, ${E.esc(user.name)}!</p><p>Contul școlii <b>${E.esc(org.name)}</b> (${E.esc(org.city || '')}, ${E.esc(org.county || '')}) este gata. Până pe <b>${fmt(lic.ends_on)}</b> folosiți sKOOLplay gratuit: până la <b>${MAX_INVATATORI} învățători</b> din școală, fiecare cu <b>${ELEVI_PE_INVATATOR} de locuri pentru elevi</b>.</p><p>Vă rugăm să confirmați adresa de email apăsând butonul de mai jos: așa vă putem trimite ajutor și mementouri.</p><p>Colegii intră cu linkul de invitație pe care îl găsiți în aplicație, pe pagina școlii; fiecare își poate chema, la rândul lui, un coleg.</p><p>Pentru orice întrebare, ne scrieți la <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>`, link, 'Confirm adresa de email'),
    text: `Bun venit pe sKOOLplay! Contul școlii ${org.name} este gata, gratuit până pe ${fmt(lic.ends_on)}. Confirmați adresa de email: ${link}`,
  }).catch(() => {});
  // echipa noastră află imediat de școala nouă, cu datele de contact
  const echipa = process.env.EMAIL_ECHIPA || CONTACT;
  await E.trimite({
    to: echipa,
    subject: `${scoalaDinLista ? '' : '⚠️ De adăugat în listă · '}Școală nouă (gratuit ${ZILE_GRATUIT} de zile): ${org.name}, ${org.county}`,
    html: E.sablon('Școală nouă înscrisă', `<p><b>${E.esc(org.name)}</b><br>${E.esc(org.city || '')}, județul ${E.esc(org.county || '')}${org.siiir ? `<br>Cod SIIIR: ${E.esc(org.siiir)}` : ''}${org.cif ? `<br>CIF: ${E.esc(org.cif)}` : ''}${org.privata ? '<br>Școală particulară' : ''}${scoalaDinLista ? '' : `<br><b>Școala nu era în listă: de verificat și de adăugat</b> (în „Școli înscrise gratuit” → „Adaugă în listă”).${org.cif && !cifControlBun(org.cif) ? ' Atenție: cifra de control a CIF-ului nu se potrivește.' : ''}${(() => { const l = lista().scoli.filter((x) => x.f === org.cif); return l.length ? `<br>CIF-ul apare deja în listă la: ${l.slice(0, 3).map((x) => E.esc(`${x.n} (${x.l})`)).join('; ')}.` : ''; })()}`}</p><p>${E.esc(user.name)} (${E.esc(FUNCTII[user.functie] || '')})<br>${E.esc(user.email)} · ${E.esc(user.phone || '')}</p><p>Gratuit până pe ${fmt(lic.ends_on)}.</p>`, `${adresa(req)}/platforma/scoli-gratuite`, 'Vezi școlile înscrise'),
    text: `Școală nouă: ${org.name}, ${org.city}, ${org.county}. ${user.name}, ${user.email}, ${user.phone}. Gratuit până pe ${lic.ends_on}.`,
  }).catch(() => {});
}

/** „Încercați gratuit”: contul învățătorului + școala + licența gratuită. */
pub.post('/inscriere-scoala', async (req, res) => {
  if (!pornit()) throw new HttpError(403, 'Înscrierea gratuită a școlilor pornește în curând. Până atunci, ne puteți scrie la ' + CONTACT + '.');
  const b = req.body || {};
  limita(`inscriere|${req.ip}`, 5, 60 * 60e3, 'Prea multe conturi noi de pe această rețea. Mai încercați peste o oră.');
  const judet = String(b.judet || '');
  if (!JUDETE.includes(judet)) throw new HttpError(400, 'Alegeți județul.');
  let scoala = null;
  if (b.cod) {
    scoala = lista().dupaCod.get(String(b.cod));
    if (!scoala || scoala.j !== judet) throw new HttpError(400, 'Școala aleasă nu se află în județul ales. Alegeți-o din nou.');
  }
  const numeScoala = scoala ? scoala.n : str(b.scoala, 'Numele școlii', { max: 150 });
  const localitate = scoala ? scoala.l : str(b.localitate, 'Localitatea', { max: 80 });
  // școala scrisă de mână („Nu vă găsiți școala?”): CIF-ul ne ajută s-o găsim și s-o adăugăm în listă
  const cif = scoala ? scoala.f || null : cifCurat(b.cif);
  const privata = scoala ? !!scoala.pr : !!b.privata;
  const nume = str(b.nume, 'Numele și prenumele', { max: 100 });
  if (nume.split(/\s+/).length < 2) throw new HttpError(400, 'Scrieți numele și prenumele.');
  const email = emailValid(b.email, 'Email');
  const tel = telefon(b.telefon);
  const functie = Object.hasOwn(FUNCTII, b.functie) ? b.functie : 'invatator';
  validatePassword(b.parola);
  if (!b.acord) throw new HttpError(400, 'Ca să continuați, bifați acordul cu Termenii și Politica de confidențialitate.');
  if (one('SELECT id FROM users WHERE email = ?', email)) throw new HttpError(409, 'Există deja un cont cu acest email. Intrați în cont din pagina de autentificare (sau folosiți „Am uitat parola”).');
  if (scoala) scoalaPlina(scoala.c, { req, nume, email, tel });

  const { userId, orgId } = tx(() => {
    const o = run(
      'INSERT INTO organizations (name, type, city, county, phone, email, notes, siiir, siiir_pj, gratuit_la, de_verificat, cif, privata) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      numeScoala, 'scoala', localitate, judet, tel, email, `Înscriere gratuită (${ZILE_GRATUIT} de zile).`, scoala?.c ?? null, scoala ? (scoala.s === 'AR' ? scoala.p : scoala.c) ?? null : null, azi(), scoala ? 0 : 1, cif, privata ? 1 : 0,
    );
    const orgId = Number(o.lastInsertRowid);
    licentaGratuita(orgId);
    const u = run("INSERT INTO users (email, name, phone, functie, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, ?, ?, 0, datetime('now'))", email, nume, tel, functie, hashPassword(b.parola));
    const userId = Number(u.lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", orgId, userId);
    SC.salveaza('users', userId, b.sursa); // 📣 codul UTM al linkului și „De unde ați aflat de noi?”
    log(userId, orgId, 'școală înscrisă gratuit', { scoala: numeScoala, localitate, judet, 'cod SIIIR': scoala?.c || '(nu e în listă)', CIF: cif || '' });
    return { userId, orgId };
  });
  createSession(res, userId);
  const user = one('SELECT * FROM users WHERE id = ?', userId);
  const org = one('SELECT * FROM organizations WHERE id = ?', orgId);
  const lic = one('SELECT * FROM licenses WHERE org_id = ? ORDER BY id DESC LIMIT 1', orgId);
  emailuriInscriere(req, { user, org, lic, scoalaDinLista: !!scoala }).catch(() => {});
  res.status(201).json({ ok: true, orgId, pana: lic.ends_on });
});

/** Confirmarea emailului (linkul din emailul de bun venit). */
pub.post('/confirma-email', (req, res) => {
  const t = one("SELECT * FROM reset_tokens WHERE token_hash = ? AND tip = 'profesor' AND motiv = 'confirmare'", amprenta(req.body?.cod || ''));
  if (!t || t.expires_at < new Date().toISOString()) throw new HttpError(400, 'Linkul de confirmare nu mai este valabil. Intrați în cont: îl puteți cere din nou din pagina școlii.');
  run("UPDATE users SET email_confirmat_la = COALESCE(email_confirmat_la, datetime('now')) WHERE id = ?", t.cont_id);
  run("UPDATE reset_tokens SET folosit_la = COALESCE(folosit_la, datetime('now')) WHERE token_hash = ?", t.token_hash);
  res.json({ ok: true, email: one('SELECT email FROM users WHERE id = ?', t.cont_id)?.email });
});

// ---------- colegii: linkul de invitație, până la 6 învățători pe școală ----------
const INVITATII_OPRITE = `Înscrierea gratuită a școlilor este oprită acum, așa că linkurile de invitație nu funcționează. Ne puteți scrie la ${CONTACT}.`;
function invitatieValida(token) {
  const i = one('SELECT * FROM invitatii_scoala WHERE token_hash = ?', amprenta(token));
  if (!i) throw new HttpError(404, 'Invitația nu există. Verificați linkul primit.');
  if (i.folosita_la) throw new HttpError(410, 'Invitația a fost deja folosită. Intrați în cont cu emailul și parola alese.');
  if (i.expira_la < new Date().toISOString()) throw new HttpError(410, 'Invitația a expirat. Rugați colegul să vă trimită un link nou din aplicație.');
  // linkurile de invitație se opresc odată cu înscrierea gratuită a școlilor (decizia lui Flavian, 26.12.2026)
  if (!pornit()) throw new HttpError(403, INVITATII_OPRITE);
  return i;
}
/** Școala e (încă) în perioada gratuită: înscrisă gratuit și fără nicio licență plătită. */
const fiPlatita = (orgId) => !!one("SELECT 1 AS x FROM licenses WHERE org_id = ? AND plan != 'demo' AND status = 'activa'", orgId);
function inProba(orgId) {
  const o = one('SELECT gratuit_la FROM organizations WHERE id = ?', orgId);
  return !!o?.gratuit_la && !fiPlatita(orgId);
}
/** Câți învățători are școala (codul SIIIR) în perioada gratuită, în toate conturile ei gratuite (fără orgId). */
function invatatoriLaScoala(siiir, faraOrg = 0) {
  if (!siiir) return 0;
  return one(
    `SELECT COUNT(*) AS n FROM org_members m JOIN organizations o ON o.id = m.org_id
      WHERE m.active = 1 AND m.role IN ('director','profesor') AND o.siiir = ? AND o.id != ? AND o.gratuit_la IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM licenses l WHERE l.org_id = o.id AND l.plan != 'demo' AND l.status = 'activa')`,
    siiir, faraOrg,
  ).n;
}
function locuriInvatatori(orgId) {
  const lic = require('./domain').licenseState(orgId).license;
  const folosite = one("SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('director','profesor')", orgId).n;
  let libere = Math.max(0, (lic?.max_teachers ?? 0) - folosite);
  if (inProba(orgId)) {
    const siiir = one('SELECT siiir FROM organizations WHERE id = ?', orgId)?.siiir;
    libere = Math.max(0, Math.min(libere, MAX_INVATATORI - folosite - invatatoriLaScoala(siiir, orgId)));
  }
  return { max: lic?.max_teachers ?? 0, folosite, libere };
}
/** Înscriere nouă la o școală care are deja 6 învățători în perioada gratuită: oprită, iar echipa află (e un client bun). */
function scoalaPlina(siiir, { req, nume, email, tel }) {
  if (invatatoriLaScoala(siiir) < MAX_INVATATORI) return;
  const sc = lista().dupaCod.get(siiir);
  anuntEchipa(req, `Școală plină: încă un învățător vrea cont la ${sc?.n || siiir}`,
    `<p>La <b>${E.esc(sc?.n || siiir)}</b> (${E.esc(sc?.l || '')}, ${E.esc(sc?.j || '')}) sunt deja ${MAX_INVATATORI} învățători în perioada gratuită, iar încă unul a încercat să se înscrie:</p><p>${E.esc(nume)}<br>${E.esc(email)} · ${E.esc(tel)}</p><p>E un moment bun pentru o ofertă.</p>`);
  throw new HttpError(409, `La această școală sunt deja ${MAX_INVATATORI} învățători în perioada gratuită (numărul maxim). Vă contactăm noi în curând cu o ofertă pentru toată școala; ne puteți scrie și la ${CONTACT}.`);
}
/** Locurile pentru elevi cresc cu fiecare învățător (30 de fiecare), cât ține perioada gratuită. */
function actualizeazaElevi(orgId) {
  if (!inProba(orgId)) return;
  const n = one("SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('director','profesor')", orgId).n;
  run("UPDATE licenses SET max_students = ? WHERE org_id = ? AND plan = 'demo' AND status = 'activa'", Math.min(MAX_INVATATORI, Math.max(2, n)) * ELEVI_PE_INVATATOR, orgId);
}
/** Emailul pentru echipă (EMAIL_ECHIPA, altfel adresa de contact). */
function anuntEchipa(req, subiect, html) {
  if (!E.configurat()) return;
  E.trimite({ to: process.env.EMAIL_ECHIPA || CONTACT, subject: subiect, html: E.sablon(subiect, html, `${adresa(req)}/platforma/scoli-gratuite`, 'Vezi școlile înscrise'), text: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') }).catch(() => {});
}
/** Un învățător nou a intrat cu linkul: echipa află câți sunt acum (de la 3 în sus: „de sunat”). */
function anuntInvatatorNou(req, orgId, userId) {
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', orgId);
  const u = one('SELECT name, email, phone FROM users WHERE id = ?', userId);
  const n = one("SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('director','profesor')", orgId).n;
  const titlu = n >= MAX_INVATATORI ? `🎉 ${org.name}: toți cei ${MAX_INVATATORI} învățători gratuiți` : n >= DE_SUNAT ? `🔥 ${org.name}: ${n} învățători (de sunat)` : `${org.name}: învățător nou (${n} din ${MAX_INVATATORI})`;
  anuntEchipa(req, titlu, `<p>La <b>${E.esc(org.name)}</b> (${E.esc(org.city || '')}, ${E.esc(org.county || '')}) a intrat cu linkul de invitație:</p><p>${E.esc(u.name)}<br>${E.esc(u.email)} · ${E.esc(u.phone || '')}</p><p>Școala are acum <b>${n} din ${MAX_INVATATORI}</b> învățători în perioada gratuită.${n >= DE_SUNAT ? ' Înseamnă că le place: e momentul să-i sunați și să le faceți o ofertă.' : ''}</p>`);
}

const prof = express.Router();
/** Starea perioadei gratuite (pentru cardul din pagina școlii). */
prof.get('/orgs/:orgId/gratuit', requireUser, (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const org = one('SELECT id, name, gratuit_la FROM organizations WHERE id = ?', orgId);
  if (!org?.gratuit_la) return res.json({ gratuit: false });
  const st = require('./domain').licenseState(orgId);
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE org_id = ? AND active = 1', orgId).n;
  const inv = one("SELECT expira_la FROM invitatii_scoala WHERE org_id = ? AND de_la = ? AND folosita_la IS NULL AND expira_la > ? ORDER BY creata_la DESC LIMIT 1", orgId, req.user.id, new Date().toISOString());
  res.json({
    gratuit: true,
    stare: st.status,
    pana: st.license?.ends_on ?? null,
    zile: st.license && st.status !== 'expirata' ? Math.max(0, Math.round((Date.parse(st.license.ends_on) - Date.parse(azi())) / 864e5) + 1) : 0,
    invatatori: { ...locuriInvatatori(orgId), max_scoala: MAX_INVATATORI },
    elevi: { folosite: elevi, max: st.license?.max_students ?? MAX_ELEVI, pe_invatator: ELEVI_PE_INVATATOR },
    platita: fiPlatita(orgId),
    invitatie_activa: inv ? inv.expira_la : null,
    invitatii_pornite: pornit(),
    admin: isOrgAdmin(req.user, orgId),
    email_confirmat: !!req.user.email_confirmat_la,
  });
});

/** Linkul nou de invitație: îl poate face orice învățător al școlii, cât ține perioada gratuită (cel vechi al lui nu mai merge). */
prof.post('/orgs/:orgId/invitatie-coleg', requireUser, (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  if (!inProba(orgId)) throw new HttpError(403, 'Colegii noi îi adaugă administratorul școlii, din pagina Profesori.');
  if (!pornit()) throw new HttpError(403, INVITATII_OPRITE);
  if (locuriInvatatori(orgId).libere < 1) throw new HttpError(409, `Școala are deja ${MAX_INVATATORI} învățători în perioada gratuită (numărul maxim). Pentru mai mulți, scrieți-ne la ${CONTACT}.`);
  limita(`inv-scoala|${orgId}`, 20, 864e5, 'Ați creat prea multe linkuri azi. Mai încercați mâine.');
  const token = crypto.randomBytes(18).toString('base64url');
  run('DELETE FROM invitatii_scoala WHERE org_id = ? AND de_la = ? AND folosita_la IS NULL', orgId, req.user.id);
  const expira = new Date(Date.now() + ZILE_LINK * 864e5).toISOString();
  run('INSERT INTO invitatii_scoala (token_hash, org_id, de_la, expira_la) VALUES (?, ?, ?, ?)', amprenta(token), orgId, req.user.id, expira);
  log(req.user.id, orgId, 'link de invitație pentru un învățător');
  res.status(201).json({ link: `${adresa(req)}/alatura-te/${token}`, expira_la: expira, zile: ZILE_LINK });
});

/** Pagina colegului invitat (fără cont): ce școală și cine îl invită. */
pub.get('/alatura-te/:token', (req, res) => {
  const i = invitatieValida(req.params.token);
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', i.org_id);
  const de = one('SELECT name FROM users WHERE id = ?', i.de_la);
  res.json({ scoala: org.name, localitate: org.city, judet: org.county, de_la: de?.name || 'Un coleg', libere: locuriInvatatori(i.org_id).libere, functii: FUNCTII, eu: req.user ? { name: req.user.name, email: req.user.email } : null });
});

/** Colegul acceptă: își face contul (sau intră cu contul pe care îl are deja) și devine învățător în școală. */
pub.post('/alatura-te/:token', (req, res) => {
  limita(`alatura|${req.ip}`, 10, 60 * 60e3, 'Prea multe încercări de pe această rețea. Mai încercați peste o oră.');
  const i = invitatieValida(req.params.token);
  if (locuriInvatatori(i.org_id).libere < 1) throw new HttpError(409, `Școala are deja ${MAX_INVATATORI} învățători în perioada gratuită (numărul maxim). Pentru mai multe conturi, scrieți-ne la ${CONTACT}.`);
  const b = req.body || {};
  let userId;
  if (b.cu_contul_meu) {
    if (!req.user) throw new HttpError(401, 'Intrați întâi în cont.');
    if (one('SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', i.org_id, req.user.id)) throw new HttpError(409, 'Faceți deja parte din această școală.');
    userId = req.user.id;
    tx(() => {
      run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor') ON CONFLICT(org_id, user_id) DO UPDATE SET active = 1, role = 'profesor'", i.org_id, userId);
      run("UPDATE invitatii_scoala SET folosita_la = datetime('now'), folosita_de = ? WHERE token_hash = ?", userId, i.token_hash);
    });
  } else {
    const nume = str(b.nume, 'Numele și prenumele', { max: 100 });
    if (nume.split(/\s+/).length < 2) throw new HttpError(400, 'Scrieți numele și prenumele.');
    const email = emailValid(b.email, 'Email');
    const tel = telefon(b.telefon);
    const functie = Object.hasOwn(FUNCTII, b.functie) ? b.functie : 'invatator';
    validatePassword(b.parola);
    if (!b.acord) throw new HttpError(400, 'Ca să continuați, bifați acordul cu Termenii și Politica de confidențialitate.');
    if (one('SELECT id FROM users WHERE email = ?', email)) throw new HttpError(409, 'Există deja un cont cu acest email. Intrați în cont, apoi deschideți din nou linkul de invitație.');
    userId = tx(() => {
      const u = run("INSERT INTO users (email, name, phone, functie, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, ?, ?, 0, datetime('now'))", email, nume, tel, functie, hashPassword(b.parola));
      const id = Number(u.lastInsertRowid);
      run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", i.org_id, id);
      run("UPDATE invitatii_scoala SET folosita_la = datetime('now'), folosita_de = ? WHERE token_hash = ?", id, i.token_hash);
      SC.salveaza('users', id, b.sursa, { implicit: 'invitatie' }); // 📣 a venit cu linkul unui coleg
      return id;
    });
    createSession(res, userId);
    if (E.configurat()) {
      const u = one('SELECT * FROM users WHERE id = ?', userId);
      const org = one('SELECT name FROM organizations WHERE id = ?', i.org_id);
      const link = linkConfirmare(req, userId);
      E.trimite({ to: u.email, subject: `Bun venit în ${org.name} pe sKOOLplay`, html: E.sablon('Bun venit!', `<p>Bună ziua, ${E.esc(u.name)}!</p><p>Faceți acum parte din școala <b>${E.esc(org.name)}</b> pe sKOOLplay. Vă rugăm să confirmați adresa de email:</p>`, link, 'Confirm adresa de email'), text: `Bun venit în ${org.name} pe sKOOLplay. Confirmați adresa de email: ${link}` }).catch(() => {});
    }
  }
  log(userId, i.org_id, 'învățător intrat cu linkul de invitație', { 'invitat de': one('SELECT name FROM users WHERE id = ?', i.de_la)?.name || '' });
  actualizeazaElevi(i.org_id);
  anuntInvatatorNou(req, i.org_id, userId);
  res.status(201).json({ ok: true, orgId: i.org_id });
});

/** Emailul de confirmare, trimis din nou (din cardul școlii). */
prof.post('/confirma-email/din-nou', requireUser, async (req, res) => {
  if (req.user.email_confirmat_la) return res.json({ ok: true, deja: true });
  if (!E.configurat()) throw new HttpError(503, 'Trimiterea emailurilor nu este pornită încă.');
  limita(`confirma|${req.user.id}`, 3, 864e5, 'Am trimis deja emailul de 3 ori azi. Verificați și dosarul Spam.');
  const link = linkConfirmare(req, req.user.id);
  await E.trimite({ to: req.user.email, subject: 'Confirmați adresa de email pe sKOOLplay', html: E.sablon('Confirmați adresa de email', `<p>Bună ziua, ${E.esc(req.user.name)}!</p><p>Apăsați butonul ca să confirmați adresa de email.</p>`, link, 'Confirm adresa de email'), text: `Confirmați adresa de email: ${link}` });
  res.json({ ok: true });
});

// ---------- pentru noi (administratorul platformei) ----------
function scoliGratuite() {
  return all(
    `SELECT o.id, o.name, o.city, o.county, o.siiir, o.cif, o.privata, o.gratuit_la, o.de_verificat, o.phone, o.contactat_la, o.nota_contact,
            l.ends_on, l.max_students, l.max_teachers,
            (SELECT COUNT(*) FROM org_members m WHERE m.org_id = o.id AND m.active = 1 AND m.role IN ('director','profesor')) AS invatatori,
            (SELECT COUNT(*) FROM students s WHERE s.org_id = o.id AND s.active = 1) AS elevi
       FROM organizations o
       LEFT JOIN licenses l ON l.id = (SELECT id FROM licenses WHERE org_id = o.id ORDER BY ends_on DESC LIMIT 1)
      WHERE o.gratuit_la IS NOT NULL
      ORDER BY o.gratuit_la DESC, o.id DESC`,
  ).map((o) => ({
    ...o,
    de_verificat: !!o.de_verificat,
    privata: !!o.privata,
    platita: fiPlatita(o.id),
    // de sunat: școala crește (3+ învățători sau o clasă plină de elevi) sau se apropie finalul, și nu i-am sunat încă
    de_sunat: !o.contactat_la && !fiPlatita(o.id) && (o.invatatori >= DE_SUNAT || o.elevi >= ELEVI_PE_INVATATOR || (o.ends_on && o.ends_on <= new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10))),
    zile: o.ends_on ? Math.round((Date.parse(o.ends_on) - Date.parse(azi())) / 864e5) + 1 : null,
    persoane: all("SELECT u.name, u.email, u.phone, u.functie, u.email_confirmat_la, u.last_login_at, m.role FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 ORDER BY m.role = 'director' DESC, m.created_at", o.id)
      .map((p) => ({ ...p, functie: FUNCTII[p.functie] || '', confirmat: !!p.email_confirmat_la })),
  }));
}
const admin = express.Router();
admin.use(requireUser, (req, _res, next) => {
  if (!req.user.is_superadmin) throw new HttpError(403, 'Doar administratorul platformei.');
  next();
});
admin.get('/scoli-gratuite', (_req, res) => res.json({
  scoli: scoliGratuite(), lista: lista().scoli.length, actualizata: lista().actualizata, pornit: pornit(),
  comutator: process.env.SCOLI_GRATUIT === 'da' || process.env.SCOLI_GRATUIT === 'nu' ? 'render' : 'platforma',
  max_invatatori: MAX_INVATATORI, de_sunat_de_la: DE_SUNAT,
}));
/** Pornește / oprește înscrierea gratuită (fără SCOLI_GRATUIT pe Render, care are întâietate). */
admin.post('/scoli-gratuite/pornit', (req, res) => {
  const v = req.body?.pornit ? 'da' : 'nu';
  run("INSERT INTO setari (cheie, valoare) VALUES ('scoli_gratuit', ?) ON CONFLICT(cheie) DO UPDATE SET valoare = excluded.valoare", v);
  log(req.user.id, null, v === 'da' ? 'înscrierea gratuită a școlilor pornită' : 'înscrierea gratuită a școlilor oprită');
  res.json({ pornit: pornit() });
});
/** „Am sunat”: notița echipei despre discuția cu școala (sau ștergerea ei, ca școala să apară din nou „de sunat”). */
admin.post('/scoli-gratuite/:id/contact', (req, res) => {
  const id = Number(req.params.id);
  if (!one('SELECT 1 AS x FROM organizations WHERE id = ? AND gratuit_la IS NOT NULL', id)) throw new HttpError(404, 'Școala nu există.');
  if (req.body?.sterge) run('UPDATE organizations SET contactat_la = NULL, nota_contact = NULL WHERE id = ?', id);
  else run("UPDATE organizations SET contactat_la = datetime('now'), nota_contact = ? WHERE id = ?", str(req.body?.nota, 'Notița', { required: false, max: 500 }) || null, id);
  res.json({ ok: true });
});
/**
 * „Adaugă în listă”: o școală înscrisă de mână (nu era în lista oficială) intră în listă, ca s-o găsească și colegii.
 * Cu codul SIIIR (dacă îl aflăm) se aplică și plafonul de 6 învățători pe școală.
 */
admin.post('/scoli-gratuite/:id/in-lista', (req, res) => {
  const id = Number(req.params.id);
  const o = one('SELECT * FROM organizations WHERE id = ? AND gratuit_la IS NOT NULL', id);
  if (!o) throw new HttpError(404, 'Școala nu există.');
  const b = req.body || {};
  const cod = String(b.cod || '').trim();
  if (cod && !/^\d{6,12}$/.test(cod)) throw new HttpError(400, 'Codul SIIIR are doar cifre (de obicei 10).');
  if (cod && lista().dupaCod.has(cod)) {
    // era deja în listă (de exemplu, învățătorul n-a găsit-o): legăm doar contul de ea
    const x = lista().dupaCod.get(cod);
    run('UPDATE organizations SET siiir = ?, siiir_pj = ?, cif = COALESCE(cif, ?), de_verificat = 0 WHERE id = ?', cod, x.s === 'AR' ? x.p ?? null : cod, x.f ?? null, id);
    return res.json({ ok: true, exista: true });
  }
  const nume = str(b.nume ?? o.name, 'Numele școlii', { max: 150 });
  const loc = str(b.localitate ?? o.city, 'Localitatea', { max: 80 });
  const cif = b.cif || o.cif ? cifCurat(b.cif || o.cif) : null;
  const c = cod || `X${String(id).padStart(6, '0')}`;
  run('INSERT OR REPLACE INTO scoli_extra (c, n, j, l, f, pr) VALUES (?, ?, ?, ?, ?, ?)', c, nume, o.county, loc, cif, b.privata ?? o.privata ? 1 : 0);
  run('UPDATE organizations SET siiir = ?, siiir_pj = ?, cif = ?, de_verificat = 0 WHERE id = ?', c, c, cif, id);
  reincarcaLista();
  log(req.user?.id ?? null, id, 'școală adăugată în listă', { cod: c, scoala: nume, CIF: cif || '' });
  res.json({ ok: true, cod: c });
});
admin.get('/scoli-gratuite.csv', (_req, res) => {
  const { csv } = require('./csv'); // se deschide direct în Excel; celulele cu = + - @ nu devin formule
  const randuri = [];
  for (const o of scoliGratuite()) {
    for (const p of o.persoane.length ? o.persoane : [{}]) {
      randuri.push([o.name, o.city, o.county, o.siiir || '', o.cif || '', o.privata ? 'privată' : '', o.de_verificat ? 'da' : '', o.gratuit_la, o.ends_on || '', o.zile ?? '', o.invatatori, o.elevi, o.de_sunat ? 'da' : '', o.contactat_la || '', o.nota_contact || '', p.name || '', p.functie || '', p.role === 'director' ? 'administrator' : p.role ? 'învățător' : '', p.email || '', p.phone || '', p.confirmat ? 'da' : 'nu']);
    }
  }
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="scoli-gratuite-${azi()}.csv"`);
  res.send(csv([['Școala', 'Localitatea', 'Județul', 'Cod SIIIR', 'CIF', 'Privată', 'De verificat', 'Înscrisă pe', 'Gratuit până pe', 'Zile rămase', 'Învățători', 'Elevi', 'De sunat', 'Sunată pe', 'Notița echipei', 'Persoana', 'Funcția', 'Rolul', 'Email', 'Telefon', 'Email confirmat'], ...randuri]));
});

// ---------- mementourile: cu 3, 2 și 1 zile înainte de final ----------
async function mementouri(acum = Date.now()) {
  const d = new Date(acum).toISOString().slice(0, 10);
  const plus = (n) => new Date(acum + n * 864e5).toISOString().slice(0, 10);
  const lic = all(
    `SELECT l.*, o.name AS org_name FROM licenses l JOIN organizations o ON o.id = l.org_id
      WHERE o.gratuit_la IS NOT NULL AND o.active = 1 AND l.status = 'activa' AND l.plan = 'demo' AND l.ends_on >= ? AND l.ends_on <= ?
        AND NOT EXISTS (SELECT 1 FROM licenses n WHERE n.org_id = l.org_id AND n.status = 'activa' AND n.ends_on > l.ends_on)`,
    d, plus(2),
  );
  const adr = (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');
  let trimise = 0;
  for (const l of lic) {
    const zile = Math.round((Date.parse(l.ends_on) - Date.parse(d)) / 864e5) + 1; // ultima zi inclusă: 3, 2, 1
    if (![3, 2, 1].includes(zile)) continue;
    if (one('SELECT 1 AS x FROM scoli_mementouri WHERE license_id = ? AND zile <= ?', l.id, zile)) continue;
    run('INSERT OR IGNORE INTO scoli_mementouri (license_id, zile) VALUES (?, ?)', l.id, zile);
    if (!E.configurat()) continue;
    const cat = zile === 1 ? 'o zi' : `${zile} zile`;
    for (const u of all('SELECT u.name, u.email FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND u.active = 1', l.org_id)) {
      const ok = await E.trimite({
        to: u.email,
        subject: `Mai aveți ${cat} gratuit pe sKOOLplay`,
        html: E.sablon(`Mai aveți ${cat} gratuit`, `<p>Bună ziua, ${E.esc(u.name)}!</p><p>Perioada gratuită a școlii <b>${E.esc(l.org_name)}</b> pe sKOOLplay se termină pe <b>${fmt(l.ends_on)}</b>${zile === 1 ? ' (azi este ultima zi)' : ''}. După această dată, elevii și învățătorii rămân în aplicație, dar jocurile nu mai pot fi pornite la clasă.</p><p>Ca să continuați, scrieți-ne la <a href="mailto:${CONTACT}">${CONTACT}</a> sau introduceți codul de licență în pagina școlii.</p>`, `${adr}/scoala/${l.org_id}`, 'Deschide pagina școlii'),
        text: `Mai aveți ${cat} gratuit pe sKOOLplay (${l.org_name}), până pe ${fmt(l.ends_on)}. Pentru continuare: ${CONTACT}.`,
      }).catch(() => false);
      if (ok) trimise++;
    }
  }
  return trimise;
}

module.exports = { pub, prof, admin, mementouri, pornit, lista, JUDETE, FUNCTII, ZILE_GRATUIT, MAX_INVATATORI, MAX_ELEVI, ELEVI_PE_INVATATOR, licentaGratuita, scoalaPlina, anuntEchipa, cifCurat, cifControlBun, _reseteazaLista: () => (LISTA = null) };
