'use strict';
// 🩹 Registrul incidentelor și al accidentelor mici și 💊 medicamentele date la centru (grădinița de stat și privată,
// after-school-ul). Propunerea 4 din analiza pieței (docs/analiza-piata/analiza-v139.md, G-N1), aleasă pe 01.01.2027.
//
// 🩹 Incidentele
// - Le scriu educatoarele grupei (animatorii) și directorul, din fila „🩹 Incidente” a grupei: copilul (copiii), ziua și ora,
//   locul, ce s-a întâmplat (alegeri rapide + text), primul ajutor, pe cine a anunțat personalul și când, dacă și cum a fost
//   anunțată familia. Un accident mai serios se bifează „mai serios”: pentru el se tipărește „Procesul-verbal de accident”.
// - Familia fiecărui copil primește o singură notificare, pe loc, pe canalele pe care le folosește deja (lista de pe pagina
//   copilului, telefonul abonat, emailul confirmat; aceleași opriri ca la celelalte notificări). O corectură schimbă textul
//   notificării, dar nu mai sună și nu mai trimite emailuri. Familia apasă „✓ Am luat la cunoștință”.
// - Textul ajunge la familia fiecărui copil bifat: personalul nu scrie numele altor copii (mușcătura „de la alt copil”).
// - Directorul le vede pe toate, adaugă o notă (măsurile luate), tipărește registrul (A4, un incident pe rând, cu loc pentru
//   semnături) și procesul-verbal. Fără diagnostic, fără poze, fără alte date de sănătate.
// 💊 Medicamentele
// - Doar familia cere, de pe pagina copilului: numele medicamentului, doza, orele, de când până când, o notă și bifa „Confirm
//   că medicul a recomandat și autorizez personalul să-l administreze”. Fără diagnostic (GDPR art. 9: minimul necesar).
// - Educatoarea vede „💊 De dat azi” cu orele și bifează „Dat la hh:mm” sau „Nu s-a dat” cu motivul; familia vede pe pagina
//   ei ce s-a dat (și primește notificarea, în rezumatul de seară pe email). Personalul poate refuza o cerere, cu motivul.
// 🗑️ Cât păstrăm (scris și în public/confidentialitate.html; de verificat de un jurist)
// - Medicamentele (cererea și bifele): 6 luni după ultima zi a cererii (sau după refuz / oprire); la plecarea copilului, pe loc.
// - Incidentele: cât copilul e la centru, apoi până la 1 septembrie de după anul școlar următor plecării (ca arhiva copiilor
//   plecați). La grădiniță intră în arhiva .zip a copilului plecat (📦 Copiii plecați); la after-school rămân doar în
//   registrul directorului (cu numele copilului), fără legătura cu familia.
const { db, all, one, run, tx } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_incidente (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id      INTEGER REFERENCES gr_grupe(id) ON DELETE SET NULL,
  grupa         TEXT NOT NULL DEFAULT '',
  zi            TEXT NOT NULL,
  ora           TEXT NOT NULL,
  loc           TEXT NOT NULL DEFAULT '',
  loc_text      TEXT NOT NULL DEFAULT '',
  tipuri        TEXT NOT NULL DEFAULT '',
  descriere     TEXT NOT NULL,
  prim_ajutor   TEXT NOT NULL DEFAULT '',
  informat      TEXT NOT NULL DEFAULT '',
  informat_la   TEXT,
  familie_cum   TEXT NOT NULL DEFAULT 'aplicatie',
  familie_la    TEXT,
  grav          INTEGER NOT NULL DEFAULT 0,
  nota          TEXT NOT NULL DEFAULT '',
  nota_de       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  nota_la       TEXT,
  scris_de      INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT
);
CREATE INDEX IF NOT EXISTS idx_gr_incidente ON gr_incidente(org_id, zi);
CREATE INDEX IF NOT EXISTS idx_gr_incidente_grupa ON gr_incidente(grupa_id, zi);
-- copiii unui incident (numele rămâne scris: după plecarea copilului de la after-school, rândul rămâne în registru fără legătura cu el)
CREATE TABLE IF NOT EXISTS gr_incident_copii (
  id           INTEGER PRIMARY KEY,
  incident_id  INTEGER NOT NULL REFERENCES gr_incidente(id) ON DELETE CASCADE,
  copil_id     INTEGER REFERENCES gr_copii(id) ON DELETE SET NULL,
  prenume      TEXT NOT NULL,
  nume         TEXT NOT NULL DEFAULT '',
  anuntat_la   TEXT,
  vazut_la     TEXT,
  sterge_dupa  TEXT
);
CREATE INDEX IF NOT EXISTS idx_gr_incident_copii ON gr_incident_copii(copil_id);
CREATE INDEX IF NOT EXISTS idx_gr_incident_copii_inc ON gr_incident_copii(incident_id);
CREATE TABLE IF NOT EXISTS gr_medicamente (
  id           INTEGER PRIMARY KEY,
  org_id       INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  copil_id     INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  nume         TEXT NOT NULL,
  doza         TEXT NOT NULL,
  ore          TEXT NOT NULL,
  de           TEXT NOT NULL,
  pana         TEXT NOT NULL,
  nota         TEXT NOT NULL DEFAULT '',
  confirmat_la TEXT NOT NULL,
  stare        TEXT NOT NULL DEFAULT 'activ' CHECK (stare IN ('activ','refuzat','oprit')),
  motiv        TEXT NOT NULL DEFAULT '',
  refuzat_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  schimbat_la  TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  sterge_dupa  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_gr_medicamente ON gr_medicamente(copil_id);
CREATE INDEX IF NOT EXISTS idx_gr_medicamente_sterge ON gr_medicamente(sterge_dupa);
CREATE TABLE IF NOT EXISTS gr_medicament_doze (
  id             INTEGER PRIMARY KEY,
  medicament_id  INTEGER NOT NULL REFERENCES gr_medicamente(id) ON DELETE CASCADE,
  zi             TEXT NOT NULL,
  ora            TEXT NOT NULL,
  dat            INTEGER NOT NULL,
  la             TEXT,
  motiv          TEXT NOT NULL DEFAULT '',
  de             INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (medicament_id, zi, ora)
);
`);

// ---------------------------------------------------------------- liste fixe (fără iconițe cu sânge sau răni)
const TIPURI = {
  zgarietura: 'Zgârietură', cucui: 'Cucui sau lovitură', muscatura: 'Mușcătură de la alt copil', cazatura: 'Căzătură',
  nas: 'Sângerare din nas', intepatura: 'Înțepătură de insectă', altul: 'Altceva',
};
const LOCURI = {
  sala: 'Sala de grupă', curte: 'Curtea, locul de joacă', masa: 'Sala de mese', baie: 'Baia', hol: 'Hol sau scări',
  sport: 'Sala de sport', afara: 'Plimbare sau excursie', altul: 'Alt loc',
};
const CUM = { aplicatie: 'Prin aplicație (notificarea)', telefon: 'La telefon', personal: 'Personal, când a venit după copil', mesaj: 'Mesaj scris (SMS, WhatsApp)' };
const MAX_TEXT = 1000;
const MAX_AJUTOR = 500;
const ZILE_INAPOI = 14; // un incident se poate nota cel mult 14 zile în urmă
const MAX_COPII = 10;
// 💊
const MAX_ORE = 4;
const MAX_ZILE_CERERE = 92; // o cerere ține cel mult un trimestru; apoi familia face una nouă
const MAX_ACTIVE = 5; // cereri active odată, pe copil
const LUNI_PASTRARE = 6;
const ORA_MIN = '06:00';
const ORA_MAX = '20:00';

// ---------------------------------------------------------------- unelte
const eOra = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
const ora = (s) => { const x = String(s || '').trim().replace('.', ':'); const m = x.match(/^(\d{1,2}):(\d{2})$/); return m ? `${m[1].padStart(2, '0')}:${m[2]}` : x; };
/** Ora României acum (HH:MM). */
const acum = () => new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).replace(/^24/, '00');
const dataRo = (z) => `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}`;
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ziLung = (z) => `${Number(z.slice(8, 10))} ${LUNI[Number(z.slice(5, 7)) - 1]}`;
/** `zi` plus `n` luni (aceeași zi a lunii sau ultima zi a lunii scurte). */
function luniPlus(zi, n) {
  const [a, l, z] = zi.split('-').map(Number);
  const ultima = new Date(Date.UTC(a, l - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(a, l - 1 + n, Math.min(z, ultima), 12)).toISOString().slice(0, 10);
}
const stergeDupaPlecare = (zi) => require('./gradinita-pastrare').stergeDupa(zi);
const numeUser = (id) => (id ? one('SELECT name FROM users WHERE id = ?', id)?.name || '' : '');
const NF = () => require('./notificari-familii');
const AS = (g) => (g.tip || g.type) === 'after_school';
const tt = (g, s) => (AS(g) ? G.textAS(s) : s);

// ---------------------------------------------------------------- cine
/** Directorul și educatoarele grupei (ca la alergii: date despre sănătate, acces restrâns). */
const poate = (user, g, gr) => G.veziAlergii(user, g, gr);
function grupaPentru(user, g, gid) {
  const gr = G.grupa(user, g, gid);
  if (!poate(user, g, gr)) throw new HttpError(403, tt(g, 'Incidentele și medicamentele grupei le văd educatoarele grupei și directorul.'));
  return gr;
}

// ================================================================ 🩹 incidentele
const listaTipuri = (s) => String(s || '').split(',').filter((k) => TIPURI[k]);
const textTipuri = (s) => listaTipuri(s).map((k) => TIPURI[k]).join(', ');
const copiiIncident = (id) => all('SELECT * FROM gr_incident_copii WHERE incident_id = ? ORDER BY prenume, nume', id);
const locText = (i) => (i.loc && i.loc !== 'altul' ? LOCURI[i.loc] || '' : '') + (i.loc_text ? `${i.loc && i.loc !== 'altul' ? ': ' : ''}${i.loc_text}` : '');
function incidentOut(i) {
  return {
    id: i.id, grupa_id: i.grupa_id, grupa: i.grupa, zi: i.zi, ora: i.ora, loc: i.loc, loc_text: i.loc_text, loc_tot: locText(i),
    tipuri: listaTipuri(i.tipuri), tipuri_text: textTipuri(i.tipuri), descriere: i.descriere, prim_ajutor: i.prim_ajutor,
    informat: i.informat, informat_la: i.informat_la, familie_cum: i.familie_cum, familie_cum_text: CUM[i.familie_cum] || '', familie_la: i.familie_la,
    grav: !!i.grav, nota: i.nota, nota_de: numeUser(i.nota_de), nota_la: i.nota_la, scris_de: numeUser(i.scris_de), scris_de_id: i.scris_de,
    created_at: i.created_at, updated_at: i.updated_at,
    copii: copiiIncident(i.id).map((k) => ({ id: k.copil_id, prenume: k.prenume, nume: k.nume, anuntat_la: k.anuntat_la, vazut_la: k.vazut_la, plecat: !k.copil_id || !one('SELECT 1 AS x FROM gr_copii WHERE id = ? AND activ = 1', k.copil_id) })),
  };
}
function citesteIncident(g, b, vechi = null) {
  const zi = b.zi ?? vechi?.zi ?? G.azi();
  if (!G.eData(zi) || zi > G.azi()) throw new HttpError(400, 'Alegeți ziua (azi sau o zi din urmă).');
  if (!vechi && zi < G.ziPlus(G.azi(), -ZILE_INAPOI)) throw new HttpError(400, `Un incident se notează cel mult ${ZILE_INAPOI} zile în urmă.`);
  const o = ora(b.ora ?? vechi?.ora ?? acum());
  if (!eOra(o)) throw new HttpError(400, 'Scrieți ora (de exemplu 10:20).');
  const tipuri = [...new Set((Array.isArray(b.tipuri) ? b.tipuri : listaTipuri(vechi?.tipuri)).filter((k) => TIPURI[k]))];
  const descriere = G.curat(b.descriere ?? vechi?.descriere, MAX_TEXT);
  if (!tipuri.length && !descriere) throw new HttpError(400, 'Alegeți ce s-a întâmplat sau scrieți pe scurt.');
  if (descriere.length < 3 && !tipuri.length) throw new HttpError(400, 'Scrieți pe scurt ce s-a întâmplat.');
  const loc = LOCURI[b.loc] ? b.loc : b.loc === undefined && vechi ? vechi.loc : '';
  const opt = (x, max) => (x === undefined ? null : G.curat(x, max));
  const oraOpt = (x, v) => {
    if (x === undefined) return v ?? null;
    if (x === null || x === '') return null;
    const y = ora(x);
    if (!eOra(y)) throw new HttpError(400, 'Ora nu e scrisă bine (de exemplu 10:30).');
    return y;
  };
  return {
    zi, ora: o, tipuri: tipuri.join(','), descriere: descriere || textTipuri(tipuri.join(',')), loc,
    loc_text: opt(b.loc_text, 120) ?? vechi?.loc_text ?? '',
    prim_ajutor: opt(b.prim_ajutor, MAX_AJUTOR) ?? vechi?.prim_ajutor ?? '',
    informat: opt(b.informat, 160) ?? vechi?.informat ?? '',
    informat_la: oraOpt(b.informat_la, vechi?.informat_la),
    familie_cum: CUM[b.familie_cum] ? b.familie_cum : vechi?.familie_cum || 'aplicatie',
    familie_la: oraOpt(b.familie_la, vechi?.familie_la),
    grav: b.grav === undefined ? vechi?.grav || 0 : b.grav ? 1 : 0,
  };
}
/** Textul notificării pentru familie: liniștit, fără numele altor copii (doar ce a scris personalul despre incident). */
function mesajFamilie(i, prenume, tip) {
  const unde = tip === 'after_school' ? 'la after-school' : 'la grădiniță';
  const cand = i.zi === G.azi() ? `Azi, la ${i.ora}` : `Pe ${ziLung(i.zi)}, la ${i.ora}`;
  const titlu = i.grav ? `🩹 ${prenume}: un accident ${unde}, ${i.zi === G.azi() ? 'azi' : `pe ${ziLung(i.zi)}`}` : `🩹 ${prenume}: un mic incident ${unde}`;
  const loc = locText(i);
  const t = [
    `${cand}${loc ? ` (${loc.toLowerCase()})` : ''}: ${i.descriere}`,
    i.prim_ajutor ? `Ce am făcut: ${i.prim_ajutor}` : '',
    i.familie_cum === 'telefon' && i.familie_la ? `V-am sunat la ${i.familie_la}.` : '',
    'Pe pagina copilului vedeți tot și apăsați „✓ Am luat la cunoștință”.',
  ].filter(Boolean).join('\n');
  return { titlu, text: t };
}
const cheieInc = (copilId, incId) => `incident:c${Number(copilId)}:${Number(incId)}`;
/** Notificarea familiei: o singură dată pe copil și incident (o corectură schimbă doar textul, fără sunet și fără email). */
async function anuntaFamiliile(i) {
  const org = one('SELECT type, name, demo FROM organizations WHERE id = ?', i.org_id);
  for (const k of copiiIncident(i.id)) {
    if (!k.copil_id) continue;
    const m = mesajFamilie(i, k.prenume, org?.type);
    const fam = NF().pentruCopil(k.copil_id);
    if (k.anuntat_la) { NF().adauga(fam, 'incident', { cheie: cheieInc(k.copil_id, i.id), ...m, ancora: 'sanatate', actualizeaza: true }); continue; }
    run("UPDATE gr_incident_copii SET anuntat_la = datetime('now') WHERE id = ? AND anuntat_la IS NULL", k.id);
    const r = NF().adauga(fam, 'incident', { cheie: cheieInc(k.copil_id, i.id), ...m, ancora: 'sanatate' });
    if (r?.noua) await Promise.resolve(NF().emailAcum(fam, r.id)).catch(() => false); // ✉️ pe loc (nu doar seara), dacă familia primește emailuri
  }
}

function listaGrupa(user, g, gr, q = {}) {
  const de = G.eData(q.de) ? q.de : G.ziPlus(G.azi(), -90);
  return {
    tipuri: TIPURI, locuri: LOCURI, cum: CUM, azi: G.azi(), acum: acum(), zile_inapoi: ZILE_INAPOI, max_text: MAX_TEXT, max_copii: MAX_COPII,
    director: G.eConducere(g), eu: user.id, de,
    copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume })),
    incidente: all('SELECT * FROM gr_incidente WHERE grupa_id = ? AND zi >= ? ORDER BY zi DESC, ora DESC, id DESC LIMIT 200', gr.id, de).map((i) => incidentOut(i)),
  };
}
async function adauga(user, g, gr, b = {}) {
  const x = citesteIncident(g, b);
  const ids = [...new Set((Array.isArray(b.copii) ? b.copii : []).map(Number).filter(Number.isInteger))];
  if (!ids.length) throw new HttpError(400, 'Bifați copilul (copiii).');
  if (ids.length > MAX_COPII) throw new HttpError(400, `Cel mult ${MAX_COPII} copii la un incident.`);
  const ai = new Map(G.copiiGrupei(gr.id).map((c) => [c.id, c]));
  for (const id of ids) if (!ai.has(id)) throw new HttpError(400, tt(g, 'Un copil bifat nu este în această grupă.'));
  const id = tx(() => {
    const nou = Number(run(`INSERT INTO gr_incidente (org_id, grupa_id, grupa, zi, ora, loc, loc_text, tipuri, descriere, prim_ajutor, informat, informat_la, familie_cum, familie_la, grav, scris_de)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, g.id, gr.id, gr.nume, x.zi, x.ora, x.loc, x.loc_text, x.tipuri, x.descriere, x.prim_ajutor, x.informat, x.informat_la, x.familie_cum, x.familie_la, x.grav, user.id).lastInsertRowid);
    for (const c of ids) run('INSERT INTO gr_incident_copii (incident_id, copil_id, prenume, nume) VALUES (?, ?, ?, ?)', nou, c, ai.get(c).prenume, ai.get(c).nume || '');
    return nou;
  });
  const i = one('SELECT * FROM gr_incidente WHERE id = ?', id);
  await anuntaFamiliile(i);
  return incidentOut(i);
}
function incidentDin(g, id, gr = null) {
  const i = one('SELECT * FROM gr_incidente WHERE id = ? AND org_id = ?', Number(id), g.id);
  if (!i || (gr && i.grupa_id !== gr.id)) throw new HttpError(404, 'Incidentul nu există.');
  return i;
}
/** O corectură: cine l-a scris sau directorul. Familia primește textul nou, fără sunet și fără email. */
async function schimba(user, g, gr, id, b = {}) {
  const v = incidentDin(g, id, gr);
  if (v.scris_de !== user.id && !G.eConducere(g)) throw new HttpError(403, 'Incidentul îl corectează cine l-a scris sau directorul.');
  const x = citesteIncident(g, b, v);
  run(`UPDATE gr_incidente SET zi = ?, ora = ?, loc = ?, loc_text = ?, tipuri = ?, descriere = ?, prim_ajutor = ?, informat = ?, informat_la = ?, familie_cum = ?, familie_la = ?, grav = ?, updated_at = datetime('now') WHERE id = ?`,
    x.zi, x.ora, x.loc, x.loc_text, x.tipuri, x.descriere, x.prim_ajutor, x.informat, x.informat_la, x.familie_cum, x.familie_la, x.grav, v.id);
  const i = one('SELECT * FROM gr_incidente WHERE id = ?', v.id);
  await anuntaFamiliile(i);
  return incidentOut(i);
}
/** Nota directorului (de exemplu măsurile luate). */
function nota(user, g, id, text) {
  if (!G.eConducere(g)) throw new HttpError(403, AS(g) ? 'Nota o scrie administratorul.' : 'Nota o scrie directorul.');
  const i = incidentDin(g, id);
  const t = G.curat(text, MAX_AJUTOR);
  run("UPDATE gr_incidente SET nota = ?, nota_de = ?, nota_la = datetime('now') WHERE id = ?", t, t ? user.id : null, i.id);
  return incidentOut(one('SELECT * FROM gr_incidente WHERE id = ?', i.id));
}
/** Șters (de exemplu scris din greșeală): doar directorul; notificările familiilor se retrag. */
function sterge(g, id) {
  if (!G.eConducere(g)) throw new HttpError(403, AS(g) ? 'Un incident îl șterge doar administratorul.' : 'Un incident îl șterge doar directorul.');
  const i = incidentDin(g, id);
  for (const k of copiiIncident(i.id)) if (k.copil_id) NF().retrage(cheieInc(k.copil_id, i.id));
  run('DELETE FROM gr_incidente WHERE id = ?', i.id);
  return { ok: true };
}
/** Registrul: directorul, toate grupele (sau una); educatoarea, doar grupele ei. Perioada: implicit luna de acum. */
function registru(user, g, q = {}) {
  const azi = G.azi();
  const de = G.eData(q.de) ? q.de : `${azi.slice(0, 7)}-01`;
  const pana = G.eData(q.pana) && q.pana >= de ? q.pana : azi;
  let grupe = G.grupeleVazute(user, g).filter((gr) => poate(user, g, gr)).map((gr) => gr.id);
  if (!G.eConducere(g) && !grupe.length) throw new HttpError(403, tt(g, 'Registrul îl văd educatoarele grupei și directorul.'));
  if (q.grupa) {
    const x = Number(q.grupa);
    if (!grupe.includes(x)) throw new HttpError(403, 'Această grupă nu este a dumneavoastră.');
    grupe = [x];
  }
  const toate = G.eConducere(g) && !q.grupa; // directorul: și incidentele grupelor închise sau ale copiilor plecați
  const sql = toate ? 'SELECT * FROM gr_incidente WHERE org_id = ? AND zi BETWEEN ? AND ? ORDER BY zi, ora, id' : `SELECT * FROM gr_incidente WHERE org_id = ? AND zi BETWEEN ? AND ? AND grupa_id IN (${grupe.map(() => '?').join(',') || 'NULL'}) ORDER BY zi, ora, id`;
  const lista = all(sql, g.id, de, pana, ...(toate ? [] : grupe)).map((i) => incidentOut(i));
  const org = one('SELECT name FROM organizations WHERE id = ?', g.id);
  return {
    centru: org?.name || '', de, pana, director: G.eConducere(g), incidente: lista,
    grupe: G.grupeleVazute(user, g).filter((gr) => poate(user, g, gr)).map((gr) => ({ id: gr.id, nume: gr.nume })),
    neconfirmate: lista.reduce((n, i) => n + i.copii.filter((k) => !k.plecat && !k.vazut_la).length, 0),
  };
}
/** Procesul-verbal al unui accident (pentru tipar): directorul sau educatoarele grupei. */
function procesVerbal(user, g, id) {
  const i = incidentDin(g, id);
  if (!G.eConducere(g)) {
    const gr = i.grupa_id ? one('SELECT * FROM gr_grupe WHERE id = ?', i.grupa_id) : null;
    if (!gr || !poate(user, g, gr)) throw new HttpError(403, 'Procesul-verbal îl tipăresc educatoarele grupei și directorul.');
  }
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', g.id);
  const dir = one("SELECT u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 ORDER BY m.created_at, m.user_id LIMIT 1", g.id);
  return { centru: org?.name || '', localitate: [org?.city, org?.county].filter(Boolean).join(', '), director: dir?.name || '', incident: incidentOut(i) };
}

// ---------------------------------------------------------------- familia
function incidenteFamilie(c) {
  return all(`SELECT i.*, k.id AS k_id, k.vazut_la FROM gr_incident_copii k JOIN gr_incidente i ON i.id = k.incident_id
    WHERE k.copil_id = ? ORDER BY i.zi DESC, i.ora DESC, i.id DESC LIMIT 30`, c.id).map((i) => ({
    id: i.id, zi: i.zi, ora: i.ora, loc: locText(i), tipuri: textTipuri(i.tipuri), descriere: i.descriere, prim_ajutor: i.prim_ajutor,
    familie_cum: CUM[i.familie_cum] || '', familie_la: i.familie_la, grav: !!i.grav, vazut_la: i.vazut_la,
  }));
}
/** „✓ Am luat la cunoștință” (o dată; a doua oară nu schimbă ora). */
function confirma(c, id) {
  const k = one('SELECT k.* FROM gr_incident_copii k JOIN gr_incidente i ON i.id = k.incident_id WHERE k.incident_id = ? AND k.copil_id = ? AND i.org_id = ?', Number(id), c.id, c.org_id);
  if (!k) throw new HttpError(404, 'Incidentul nu există.');
  run("UPDATE gr_incident_copii SET vazut_la = datetime('now') WHERE id = ? AND vazut_la IS NULL", k.id);
  const n = one('SELECT id FROM nf_notificari WHERE cheie = ?', cheieInc(c.id, id));
  if (n) NF().marcheazaCitite(NF().pentruCopil(c.id), [n.id]);
  return { incidente: incidenteFamilie(c) };
}

// ================================================================ 💊 medicamentele
const listaOre = (s) => String(s || '').split(',').filter(eOra);
function medOut(m, zi = G.azi(), { cuDoze = 0 } = {}) {
  const doze = all('SELECT d.*, u.name AS de_nume FROM gr_medicament_doze d LEFT JOIN users u ON u.id = d.de WHERE d.medicament_id = ? ORDER BY d.zi DESC, d.ora DESC LIMIT ?', m.id, cuDoze || 0);
  return {
    id: m.id, copil_id: m.copil_id, nume: m.nume, doza: m.doza, ore: listaOre(m.ore), de: m.de, pana: m.pana, nota: m.nota, stare: m.stare, motiv: m.motiv,
    azi: m.stare === 'activ' && m.de <= zi && zi <= m.pana, terminat: m.pana < zi, created_at: m.created_at, confirmat_la: m.confirmat_la, sterge_dupa: m.sterge_dupa,
    doze: doze.map((d) => ({ zi: d.zi, ora: d.ora, dat: !!d.dat, la: d.la, motiv: d.motiv, de: d.de_nume || '' })),
  };
}
const dozaZi = (medId, zi, o) => one('SELECT d.*, u.name AS de_nume FROM gr_medicament_doze d LEFT JOIN users u ON u.id = d.de WHERE d.medicament_id = ? AND d.zi = ? AND d.ora = ?', medId, zi, o);
/** Fila „💊 Medicamente”: de dat azi (pe ore), cererile în curs și cele refuzate sau terminate de curând. */
function medicamenteGrupa(user, g, gr) {
  const zi = G.azi();
  const copii = new Map(G.copiiGrupei(gr.id).map((c) => [c.id, c]));
  const ids = [...copii.keys()];
  const meds = ids.length ? all(`SELECT * FROM gr_medicamente WHERE copil_id IN (${ids.map(() => '?').join(',')}) AND pana >= ? ORDER BY de, id`, ...ids, G.ziPlus(zi, -30)) : [];
  const deDat = [];
  for (const m of meds) {
    if (!(m.stare === 'activ' && m.de <= zi && zi <= m.pana)) continue;
    const c = copii.get(m.copil_id);
    for (const o of listaOre(m.ore)) {
      const d = dozaZi(m.id, zi, o);
      deDat.push({ medicament_id: m.id, copil: { id: c.id, prenume: c.prenume, nume: c.nume }, nume: m.nume, doza: m.doza, nota: m.nota, ora: o, bifa: d ? { dat: !!d.dat, la: d.la, motiv: d.motiv, de: d.de_nume || '' } : null });
    }
  }
  deDat.sort((a, b) => a.ora.localeCompare(b.ora) || a.copil.prenume.localeCompare(b.copil.prenume, 'ro'));
  const cu = (m) => ({ ...medOut(m, zi, { cuDoze: 20 }), copil: { id: m.copil_id, prenume: copii.get(m.copil_id).prenume, nume: copii.get(m.copil_id).nume } });
  return {
    azi: zi, acum: acum(), de_dat: deDat,
    cereri: meds.filter((m) => m.stare === 'activ' && m.pana >= zi).map(cu),
    altele: meds.filter((m) => m.stare !== 'activ' || m.pana < zi).map(cu),
  };
}
/** Câte doze de azi nu au încă bifa (eticheta filei „💊 Medicamente”). */
function deDatAzi(grupaId, zi = G.azi()) {
  let n = 0;
  for (const m of all("SELECT m.* FROM gr_medicamente m JOIN gr_copii c ON c.id = m.copil_id WHERE c.grupa_id = ? AND c.activ = 1 AND m.stare = 'activ' AND m.de <= ? AND m.pana >= ?", grupaId, zi, zi)) {
    for (const o of listaOre(m.ore)) if (!one('SELECT 1 AS x FROM gr_medicament_doze WHERE medicament_id = ? AND zi = ? AND ora = ?', m.id, zi, o)) n++;
  }
  return n;
}
function medDinGrupa(gr, id) {
  const m = one('SELECT m.* FROM gr_medicamente m JOIN gr_copii c ON c.id = m.copil_id WHERE m.id = ? AND c.grupa_id = ? AND c.activ = 1', Number(id), gr.id);
  if (!m) throw new HttpError(404, 'Cererea nu există.');
  return m;
}
const cheieMed = (m, zi, o) => `medicament:c${m.copil_id}:${m.id}:${zi}:${o}`;
/** „Dat la hh:mm” sau „Nu s-a dat” (cu motivul), doar azi. A doua bifă la aceeași oră o înlocuiește pe prima. */
function bifeaza(user, g, gr, id, b = {}) {
  const m = medDinGrupa(gr, id);
  const zi = G.azi();
  if (m.stare !== 'activ' || m.de > zi || m.pana < zi) throw new HttpError(400, 'Medicamentul nu este de dat azi.');
  const o = ora(b.ora);
  if (!listaOre(m.ore).includes(o)) throw new HttpError(400, 'Alegeți una dintre orele cerute de familie.');
  const dat = b.dat !== false;
  const la = dat ? ora(b.la || acum()) : null;
  if (dat && !eOra(la)) throw new HttpError(400, 'Scrieți ora la care l-ați dat (de exemplu 13:05).');
  const motiv = dat ? '' : G.curat(b.motiv, 200);
  if (!dat && motiv.length < 3) throw new HttpError(400, 'Scrieți de ce nu s-a dat (de exemplu: copilul a dormit, a lipsit, nu a vrut).');
  run(`INSERT INTO gr_medicament_doze (medicament_id, zi, ora, dat, la, motiv, de) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (medicament_id, zi, ora) DO UPDATE SET dat = excluded.dat, la = excluded.la, motiv = excluded.motiv, de = excluded.de, created_at = datetime('now')`, m.id, zi, o, dat ? 1 : 0, la, motiv, user.id);
  const c = one('SELECT prenume FROM gr_copii WHERE id = ?', m.copil_id);
  NF().adauga(NF().pentruCopil(m.copil_id), 'medicament', {
    cheie: cheieMed(m, zi, o), ancora: 'sanatate', actualizeaza: true,
    titlu: dat ? `💊 ${c.prenume} a primit ${m.nume} la ${la}` : `💊 ${c.prenume}: ${m.nume} nu s-a dat (ora ${o})`,
    text: dat ? `Doza: ${m.doza}. Ora cerută: ${o}.` : `Motivul: ${motiv}`,
  });
  return medicamenteGrupa(user, g, gr);
}
/** Bifa de azi, scoasă (apăsată din greșeală): și notificarea familiei pleacă. */
function anuleazaBifa(user, g, gr, id, o) {
  const m = medDinGrupa(gr, id);
  const zi = G.azi();
  run('DELETE FROM gr_medicament_doze WHERE medicament_id = ? AND zi = ? AND ora = ?', m.id, zi, ora(o));
  NF().retrage(cheieMed(m, zi, ora(o)));
  return medicamenteGrupa(user, g, gr);
}
/** Personalul refuză o cerere (de exemplu medicamentul nu a fost adus, doza nu e clară), cu motivul; familia e anunțată. */
function refuza(user, g, gr, id, b = {}) {
  const m = medDinGrupa(gr, id);
  if (m.stare !== 'activ') throw new HttpError(400, 'Cererea nu mai este în curs.');
  const motiv = G.curat(b.motiv, 300);
  if (motiv.length < 3) throw new HttpError(400, 'Scrieți motivul pentru familie.');
  const zi = G.azi();
  run("UPDATE gr_medicamente SET stare = 'refuzat', motiv = ?, refuzat_de = ?, schimbat_la = datetime('now'), sterge_dupa = ? WHERE id = ?", motiv, user.id, luniPlus(m.pana > zi ? m.pana : zi, LUNI_PASTRARE), m.id);
  const c = one('SELECT prenume FROM gr_copii WHERE id = ?', m.copil_id);
  NF().adauga(NF().pentruCopil(m.copil_id), 'medicament', { cheie: `medicament:c${m.copil_id}:${m.id}:refuz`, ancora: 'sanatate', titlu: `💊 Cererea pentru ${m.nume} (${c.prenume}) nu poate fi îndeplinită`, text: `Motivul: ${motiv}` });
  return medicamenteGrupa(user, g, gr);
}

// ---------------------------------------------------------------- familia
function medicamenteFamilie(c) {
  const zi = G.azi();
  return all('SELECT * FROM gr_medicamente WHERE copil_id = ? ORDER BY CASE stare WHEN \'activ\' THEN 0 ELSE 1 END, pana DESC, id DESC LIMIT 20', c.id).map((m) => medOut(m, zi, { cuDoze: 30 }));
}
/** Cererea familiei: numele, doza, orele, de când până când, nota și bifa de confirmare (fără diagnostic). */
function cere(c, b = {}) {
  if (b.confirm !== true) throw new HttpError(400, 'Bifați „Confirm că medicul a recomandat și autorizez personalul să-l administreze”.');
  const nume = G.nume1(b.nume, 80);
  const doza = G.nume1(b.doza, 60);
  if (nume.length < 2) throw new HttpError(400, 'Scrieți numele medicamentului, ca pe cutie.');
  if (!doza) throw new HttpError(400, 'Scrieți doza (de exemplu 5 ml sau 1 comprimat).');
  const ore = [...new Set((Array.isArray(b.ore) ? b.ore : String(b.ore || '').split(',')).map(ora).filter(Boolean))].sort();
  if (!ore.length) throw new HttpError(400, 'Alegeți ora (orele) la care trebuie dat.');
  if (ore.length > MAX_ORE) throw new HttpError(400, `Cel mult ${MAX_ORE} ore pe zi.`);
  for (const o of ore) if (!eOra(o) || o < ORA_MIN || o > ORA_MAX) throw new HttpError(400, `Orele sunt între ${ORA_MIN} și ${ORA_MAX}.`);
  const zi = G.azi();
  const de = b.de || zi;
  const pana = b.pana || de;
  if (!G.eData(de) || !G.eData(pana)) throw new HttpError(400, 'Alegeți de când și până când.');
  if (de < zi) throw new HttpError(400, 'Prima zi este azi sau mai târziu.');
  if (de > G.ziPlus(zi, 60)) throw new HttpError(400, 'Prima zi este cel mult peste 60 de zile.');
  if (pana < de) throw new HttpError(400, 'Ultima zi este după prima zi.');
  if (pana > G.ziPlus(de, MAX_ZILE_CERERE - 1)) throw new HttpError(400, `O cerere ține cel mult ${MAX_ZILE_CERERE} de zile. Pentru mai mult, faceți apoi o cerere nouă.`);
  if (one("SELECT COUNT(*) AS n FROM gr_medicamente WHERE copil_id = ? AND stare = 'activ' AND pana >= ?", c.id, zi).n >= MAX_ACTIVE) throw new HttpError(400, `Sunt deja ${MAX_ACTIVE} cereri în curs. Opriți una care nu mai trebuie.`);
  const nota = G.curat(b.nota, 300);
  const id = Number(run("INSERT INTO gr_medicamente (org_id, copil_id, nume, doza, ore, de, pana, nota, confirmat_la, sterge_dupa) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), ?)",
    c.org_id, c.id, nume, doza, ore.join(','), de, pana, nota, luniPlus(pana, LUNI_PASTRARE)).lastInsertRowid);
  return { medicament: medOut(one('SELECT * FROM gr_medicamente WHERE id = ?', id)), medicamente: medicamenteFamilie(c) };
}
/** „Nu mai e nevoie”: cererea se oprește de azi (ce s-a dat rămâne scris). */
function opreste(c, id) {
  const m = one("SELECT * FROM gr_medicamente WHERE id = ? AND copil_id = ? AND stare = 'activ'", Number(id), c.id);
  if (!m) throw new HttpError(404, 'Cererea nu mai este în curs.');
  const zi = G.azi();
  const pana = m.pana > zi ? (m.de > zi ? m.de : zi) : m.pana;
  run("UPDATE gr_medicamente SET stare = 'oprit', pana = ?, schimbat_la = datetime('now'), sterge_dupa = ? WHERE id = ?", pana, luniPlus(pana, LUNI_PASTRARE), m.id);
  return { medicamente: medicamenteFamilie(c) };
}
/** Tot ce arată cardul „🩹 Sănătate” de pe pagina familiei. */
function pentruFamilie(c) {
  return { incidente: incidenteFamilie(c), medicamente: medicamenteFamilie(c), ore: { min: ORA_MIN, max: ORA_MAX }, max_ore: MAX_ORE, max_zile: MAX_ZILE_CERERE, luni_pastrare: LUNI_PASTRARE, azi: G.azi() };
}

// ================================================================ plecarea și păstrarea
/** Pentru arhiva copilului plecat (grădinița, server/gradinita-pastrare.js). */
function pentruArhiva(copilId, { familie = false } = {}) {
  return all('SELECT i.*, k.vazut_la FROM gr_incident_copii k JOIN gr_incidente i ON i.id = k.incident_id WHERE k.copil_id = ? ORDER BY i.zi, i.ora', copilId).map((i) => ({
    zi: i.zi, ora: i.ora, loc: locText(i), ce: textTipuri(i.tipuri), descriere: i.descriere, prim_ajutor: i.prim_ajutor, accident: !!i.grav,
    familia_anuntata: [CUM[i.familie_cum] || '', i.familie_la ? `la ${i.familie_la}` : ''].filter(Boolean).join(' '), luat_la_cunostinta: i.vazut_la || null,
    ...(familie ? {} : { nota_directorului: i.nota }),
  }));
}
const numarIncidente = (copilId) => one('SELECT COUNT(*) AS n FROM gr_incident_copii WHERE copil_id = ?', copilId).n;
/** After-school (fără arhiva copiilor plecați): rândurile rămân în registru, cu numele, până la 1 septembrie de după anul următor. */
function laPlecare(copilId) {
  run('UPDATE gr_incident_copii SET copil_id = NULL, sterge_dupa = ? WHERE copil_id = ?', stergeDupaPlecare(G.azi()), copilId);
}
/** Copilul se șterge de tot (arhiva ajunsă la termen, „Șterge acum”): incidentele lui pleacă odată cu el. */
function laStergere(copilId) {
  const inc = all('SELECT incident_id FROM gr_incident_copii WHERE copil_id = ?', copilId).map((r) => r.incident_id);
  run('DELETE FROM gr_incident_copii WHERE copil_id = ?', copilId);
  for (const i of inc) if (!one('SELECT 1 AS x FROM gr_incident_copii WHERE incident_id = ?', i)) run('DELETE FROM gr_incidente WHERE id = ?', i);
}
/** O dată pe zi: medicamentele după 6 luni, rândurile copiilor plecați la termen, incidentele rămase fără niciun copil. */
function curata(zi = G.azi()) {
  const med = run('DELETE FROM gr_medicamente WHERE sterge_dupa <= ?', zi).changes;
  // un copil șters pe altă cale (grupa, demo-ul): rândul lui rămâne în registru, cu termenul copiilor plecați
  run('UPDATE gr_incident_copii SET sterge_dupa = ? WHERE copil_id IS NULL AND sterge_dupa IS NULL', stergeDupaPlecare(zi));
  const randuri = run('DELETE FROM gr_incident_copii WHERE copil_id IS NULL AND sterge_dupa IS NOT NULL AND sterge_dupa <= ?', zi).changes;
  const inc = run('DELETE FROM gr_incidente WHERE NOT EXISTS (SELECT 1 FROM gr_incident_copii k WHERE k.incident_id = gr_incidente.id)').changes;
  return { medicamente: med, randuri, incidente: inc };
}
let pornit = false;
function porneste() {
  if (pornit) return;
  pornit = true;
  const fa = () => { try { const r = curata(); if (r.medicamente || r.incidente) console.log(`[sănătate] șterse la termen: ${r.medicamente} cereri de medicamente, ${r.incidente} incidente`); } catch (e) { console.error('[sănătate] curățare:', e.message); } };
  setTimeout(fa, 100e3).unref();
  setInterval(fa, 12 * 3600e3).unref();
}

// ================================================================ 🎬 demo: câteva incidente și un medicament în curs
function demo(org) {
  run('DELETE FROM gr_incidente WHERE org_id = ?', org.id);
  run('DELETE FROM gr_medicamente WHERE org_id = ?', org.id);
  const grupe = all('SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY id', org.id);
  const gr = grupe[0];
  if (!gr) return;
  const ed = one('SELECT user_id AS id FROM gr_grupa_educatoare WHERE grupa_id = ? ORDER BY user_id LIMIT 1', gr.id);
  const copii = G.copiiGrupei(gr.id);
  if (copii.length < 3) return;
  const azi = G.azi();
  const AS_ = one('SELECT type FROM organizations WHERE id = ?', org.id)?.type === 'after_school';
  const INC = [
    { zi: G.ziPlus(azi, -1), ora: '10:20', loc: 'curte', tipuri: 'cazatura,cucui', descriere: 'S-a împiedicat la tobogan și s-a lovit ușor la frunte. A plâns puțin, apoi s-a jucat mai departe.', prim_ajutor: 'Comprese reci 10 minute; l-am urmărit până la plecare, a fost bine.', informat: AS_ ? 'Administratorul' : 'Directoarea', informat_la: '10:30', familie_cum: 'personal', familie_la: '16:10', copii: [copii[0]], vazut: true },
    { zi: G.ziPlus(azi, -8), ora: '12:05', loc: 'masa', tipuri: 'muscatura', descriere: 'Mușcătură ușoară la mână, de la un alt copil, în timp ce se jucau. Pielea nu s-a rupt.', prim_ajutor: 'Am spălat cu apă și săpun și am pus o compresă rece.', informat: 'Colega de grupă', informat_la: '12:10', familie_cum: 'telefon', familie_la: '12:20', copii: [copii[1]], vazut: false },
    { zi: G.ziPlus(azi, -20), ora: '15:40', loc: 'sala', tipuri: 'nas', descriere: 'I-a curs sânge din nas, fără să se fi lovit, în timp ce desena.', prim_ajutor: 'Stat în picioare, capul ușor aplecat în față, am apăsat nasul 10 minute; s-a oprit.', informat: '', informat_la: null, familie_cum: 'aplicatie', familie_la: null, copii: [copii[2]], vazut: true },
  ];
  for (const x of INC) {
    const id = Number(run(`INSERT INTO gr_incidente (org_id, grupa_id, grupa, zi, ora, loc, tipuri, descriere, prim_ajutor, informat, informat_la, familie_cum, familie_la, scris_de, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, org.id, gr.id, gr.nume, x.zi, x.ora, x.loc, x.tipuri, x.descriere, x.prim_ajutor, x.informat, x.informat_la, x.familie_cum, x.familie_la, ed?.id || null, `${x.zi} ${x.ora}:00`).lastInsertRowid);
    for (const c of x.copii) run(`INSERT INTO gr_incident_copii (incident_id, copil_id, prenume, nume, anuntat_la, vazut_la) VALUES (?, ?, ?, ?, ?, ${x.vazut ? '?' : 'NULL'})`, id, c.id, c.prenume, c.nume || '', `${x.zi} ${x.ora}:00`, ...(x.vazut ? [`${x.zi} 17:00:00`] : []));
  }
  // 💊 un sirop cerut de familie (de ieri până peste 3 zile), la 12:30; doza de ieri e bifată
  const c = copii[3] || copii[0];
  const ieri = G.ziPlus(azi, -1);
  const pana = G.ziPlus(azi, 3);
  const m = Number(run("INSERT INTO gr_medicamente (org_id, copil_id, nume, doza, ore, de, pana, nota, confirmat_la, sterge_dupa, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    org.id, c.id, 'Sirop de tuse (cel adus de acasă)', '5 ml', '12:30', ieri, pana, 'După masa de prânz. Sticla e în cutia cu numele lui.', `${ieri} 07:40:00`, luniPlus(pana, LUNI_PASTRARE), `${ieri} 07:40:00`).lastInsertRowid);
  run('INSERT INTO gr_medicament_doze (medicament_id, zi, ora, dat, la, de) VALUES (?, ?, ?, 1, ?, ?)', m, ieri, '12:30', '12:35', ed?.id || null);
}

module.exports = {
  TIPURI, LOCURI, CUM, LUNI_PASTRARE, MAX_ORE, MAX_ZILE_CERERE, ZILE_INAPOI, luniPlus, acum, poate, grupaPentru,
  listaGrupa, adauga, schimba, nota, sterge, registru, procesVerbal, incidenteFamilie, confirma, cheieInc, mesajFamilie,
  medicamenteGrupa, deDatAzi, bifeaza, anuleazaBifa, refuza, medicamenteFamilie, cere, opreste, pentruFamilie,
  pentruArhiva, numarIncidente, laPlecare, laStergere, curata, porneste, demo,
};
