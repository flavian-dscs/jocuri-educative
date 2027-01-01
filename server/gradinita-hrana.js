'use strict';
// 🍲 Hrana la grădiniță: porțiile pentru mâine, contribuția părinților pe lună (cu reportul zilelor absente) și
// „💰 Cât aveți de plată” pe pagina părintelui.
//
// Toate sunt TABELE DE LUCRU. Regulile le pune grădinița, după hotărârea consiliului de administrație: tariful pe zi
// (pe program), ce absențe se reportează (doar cele anunțate, toate sau niciuna), ora până la care se anunță absența,
// zilele libere și scutirile. Luna o închide contabilul (sau directorul): abia atunci suma ajunge la părinte.
// Noi nu încasăm bani și nu trimitem nimic la primărie. 🧾 Chitanța tipărită (Flavian, 01.01.2027: „da”), doar la grădinița
// privată și la after-school: pentru o plată trecută, aplicația completează chitanța cu datele centrului (denumirea, CUI-ul,
// sediul, din „🧾 Chitanțele”), seria centrului și numărul următor, data plății, de la cine, suma în cifre și în litere,
// pentru ce lună și ce copil, cine a primit banii; centrul o tipărește (două exemplare pe o foaie A4) și o semnează.
// Chitanța păstrează datele de la emitere; o plată ștearsă îi anulează chitanța, iar numărul rămâne folosit (fără goluri ascunse).
//
// Calculul (contribuția se plătește în avans, pe luna care începe):
//   de plată în luna L = zilele de grădiniță din L × tariful − zilele absente din L-1 (după regulă) × tariful lui L-1,
//   apoi scutirea (procent, pusă de grădiniță). Un rezultat negativ rămâne în favoarea familiei.
// 🏡 La grădinița privată (organizations.privat) se adună și taxa lunară a programului: (masa − report + taxa) × (100 − reducere) %.
//   La stat taxa e 0, deci calculul nu se schimbă.
// 🎒 La after-school (tipul after_school) e același calcul, cu „💳 Încasările”: programul e al copilului (complet / scurt /
//   doar teme; aceleași trei coloane de tarif și taxă), plus opționalele (cluburile, cu preț pe lună) și reducerea pentru
//   frați (procent din abonament, la copilul bifat „are frate înscris”):
//   (masa − report + abonament − reducerea pentru frați + opționale) × (100 − reducere) %.
//   Exportul pentru facturare (CSV, un rând pe fiecare poziție de factură) îl importă contabilul în programul de facturare.
// 💵 Plătit în plus (hotărârea lui Flavian, 30.12.2026): ce a plătit o familie peste suma unei luni închise se scade singur
//   din suma lunii următoare, DUPĂ reducerea în procente (sunt bani deja plătiți): rândul „Plătit în plus luna trecută: −X”.
//   Dacă e mai mult decât suma lunii, restul trece mai departe. Socoteala e un registru pe copil, ca nimic să nu se scadă de
//   două ori: disponibil pentru luna L = Σ (plătit − de plată, doar ce e peste) al lunilor închise dinainte de L
//   − Σ ce s-a scăzut deja în celelalte luni închise. La închidere, suma scăzută (credit) și ce rămâne (credit_ramas) se păstrează.
const { all, one, run, tx } = require('./db');
const { db } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const CSV = require('./csv');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_hrana_setari (
  org_id           INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  tarif_normal     INTEGER NOT NULL DEFAULT 0,
  tarif_prelungit  INTEGER NOT NULL DEFAULT 0,
  tarif_saptamanal INTEGER NOT NULL DEFAULT 0,
  report           TEXT NOT NULL DEFAULT 'anuntate' CHECK (report IN ('anuntate','toate','niciuna')),
  ora_limita       TEXT NOT NULL DEFAULT '09:00',
  nota             TEXT NOT NULL DEFAULT '',
  actualizat_de    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS gr_zile_libere (
  org_id INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  zi     TEXT NOT NULL,
  motiv  TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (org_id, zi)
);
CREATE TABLE IF NOT EXISTS gr_hrana_copil (
  copil_id INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  scutire  INTEGER NOT NULL DEFAULT 0 CHECK (scutire BETWEEN 0 AND 100),
  nota     TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS gr_hrana_corectie (
  org_id   INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna     TEXT NOT NULL,
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zile     INTEGER NOT NULL,
  nota     TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (luna, copil_id)
);
CREATE TABLE IF NOT EXISTS gr_hrana_luna (
  org_id    INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna      TEXT NOT NULL,
  nota      TEXT NOT NULL DEFAULT '',
  inchis_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  inchis_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, luna)
);
CREATE TABLE IF NOT EXISTS gr_hrana_plata (
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna        TEXT NOT NULL,
  copil_id    INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  grupa       TEXT NOT NULL DEFAULT '',
  copil       TEXT NOT NULL DEFAULT '',
  zile        INTEGER NOT NULL,
  tarif       INTEGER NOT NULL,
  brut        INTEGER NOT NULL,
  report_zile INTEGER NOT NULL DEFAULT 0,
  report_bani INTEGER NOT NULL DEFAULT 0,
  scutire     INTEGER NOT NULL DEFAULT 0,
  de_plata    INTEGER NOT NULL,
  platit_la   TEXT,
  PRIMARY KEY (luna, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_gr_hrana_plata ON gr_hrana_plata(org_id, luna);
`);

// 🏡 taxa lunară (doar la grădinița privată), pe program, în bani
// 🎒 after-school: reducerea pentru frați, contul pentru plată, programul copilului, opționalele, plătitorul (pe factură)
const coloana = (t, c, tip) => { if (!db.prepare(`PRAGMA table_info(${t})`).all().some((x) => x.name === c)) db.exec(`ALTER TABLE ${t} ADD COLUMN ${c} ${tip}`); };
for (const [t, c] of [['gr_hrana_setari', 'taxa_normal'], ['gr_hrana_setari', 'taxa_prelungit'], ['gr_hrana_setari', 'taxa_saptamanal'], ['gr_hrana_plata', 'taxa'],
  ['gr_hrana_setari', 'reducere_frati'], ['gr_hrana_copil', 'frate'], ['gr_hrana_plata', 'cluburi'], ['gr_hrana_plata', 'frati'],
  ['gr_hrana_plata', 'credit'], ['gr_hrana_plata', 'credit_ramas']]) coloana(t, c, 'INTEGER NOT NULL DEFAULT 0');
for (const [t, c] of [['gr_hrana_setari', 'cont_plata'], ['gr_hrana_copil', 'program'], ['gr_hrana_copil', 'platitor'], ['gr_hrana_plata', 'program'], ['gr_hrana_plata', 'cluburi_text'], ['gr_hrana_plata', 'platitor']]) coloana(t, c, "TEXT NOT NULL DEFAULT ''");
db.exec(`
CREATE TABLE IF NOT EXISTS as_cluburi (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  pret       INTEGER NOT NULL DEFAULT 0,
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_cluburi ON as_cluburi(org_id, activ);
CREATE TABLE IF NOT EXISTS as_club_copil (
  club_id  INTEGER NOT NULL REFERENCES as_cluburi(id) ON DELETE CASCADE,
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  PRIMARY KEY (club_id, copil_id)
);
-- 💵 plățile primite pentru o lună închisă (una sau mai multe pe copil): suma, ziua, cum s-a plătit, numărul documentului
CREATE TABLE IF NOT EXISTS gr_plati (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna       TEXT NOT NULL,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  suma       INTEGER NOT NULL,
  zi         TEXT NOT NULL,
  metoda     TEXT NOT NULL DEFAULT 'numerar',
  document   TEXT NOT NULL DEFAULT '',
  nota       TEXT NOT NULL DEFAULT '',
  creat_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_plati ON gr_plati(org_id, luna, copil_id);
`);
// 🧾 chitanțele: setările centrului (seria, denumirea, CUI, sediul, primul număr) și chitanțele emise, cu datele de la emitere
db.exec(`
CREATE TABLE IF NOT EXISTS gr_chitanta_setari (
  org_id    INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  serie     TEXT NOT NULL DEFAULT '',
  denumire  TEXT NOT NULL DEFAULT '',
  cui       TEXT NOT NULL DEFAULT '',
  sediu     TEXT NOT NULL DEFAULT '',
  start     INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS gr_chitante (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  serie       TEXT NOT NULL,
  nr          INTEGER NOT NULL,
  plata_id    INTEGER REFERENCES gr_plati(id) ON DELETE SET NULL,
  copil_id    INTEGER,
  luna        TEXT NOT NULL,
  zi          TEXT NOT NULL,
  suma        INTEGER NOT NULL,
  metoda      TEXT NOT NULL,
  platitor    TEXT NOT NULL DEFAULT '',
  copil       TEXT NOT NULL DEFAULT '',
  grupa       TEXT NOT NULL DEFAULT '',
  centru      TEXT NOT NULL,
  cui         TEXT NOT NULL DEFAULT '',
  sediu       TEXT NOT NULL DEFAULT '',
  primit_de   TEXT NOT NULL DEFAULT '',
  emisa_de    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  emisa_la    TEXT NOT NULL DEFAULT (datetime('now')),
  anulata_la  TEXT,
  UNIQUE (org_id, serie, nr)
);
CREATE INDEX IF NOT EXISTS idx_gr_chitante_plata ON gr_chitante(plata_id);
`);
// 📚 opționalele: descrierea, orarul, cine îl ține, pentru ce vârstă sau clase; lunile închise păstrează lista cu prețuri (JSON)
for (const c of ['descriere', 'orar', 'profesor', 'varsta']) coloana('as_cluburi', c, "TEXT NOT NULL DEFAULT ''");
coloana('gr_hrana_plata', 'cluburi_json', "TEXT NOT NULL DEFAULT ''");

const REGULI_REPORT = {
  anuntate: 'Se reportează zilele de absență anunțate de familie la timp (cererea de absență sau de învoire).',
  toate: 'Se reportează toate zilele de absență.',
  niciuna: 'Zilele de absență nu se reportează.',
};
const PROGRAM_TARIF = { normal: 'tarif_normal', prelungit: 'tarif_prelungit', saptamanal: 'tarif_saptamanal' };
const PROGRAM_TAXA = { normal: 'taxa_normal', prelungit: 'taxa_prelungit', saptamanal: 'taxa_saptamanal' };
// 🎒 programele after-school-ului, pe aceleași trei coloane (tariful mesei pe zi și abonamentul lunar)
const PROGRAME_AS = { complet: 'Program complet', scurt: 'Program scurt', teme: 'Doar teme' };
const COLOANA_AS = { complet: 'normal', scurt: 'prelungit', teme: 'saptamanal' };
const MAX_CLUBURI = 20;
const eAS = (g) => (g.tip || g.type) === 'after_school';
/** 📚 Opționalele (cu preț pe lună) și programul ales pe copil: la after-school și la grădinița privată (la stat, nu). */
const eOpt = (g) => eAS(g) || !!g.privat;
/** Numele programului: al after-school-ului (complet / scurt / doar teme) sau al grădiniței (normal / prelungit / săptămânal). */
const programText = (p) => PROGRAME_AS[p] || G.PROGRAME[p] || '';
// 💵 cum s-a plătit („nespecificat”: bifa „Plătit” de dinainte de evidența plăților, fără detalii)
const METODE = { numerar: 'Numerar', card: 'Card', transfer: 'Transfer bancar (OP)', nespecificat: 'Fără detalii' };
const STARI_PLATA = { nimic: 'Nimic de plată', neplatit: 'Neplătit', partial: 'Plătit parțial', platit: 'Plătit' };

// ---------------------------------------------------------------- unelte
const eLuna = (l) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || ''));
const lunaDin = (zi) => zi.slice(0, 7);
function lunaPlus(luna, n) {
  const [a, l] = luna.split('-').map(Number);
  const d = new Date(Date.UTC(a, l - 1 + n, 1));
  return d.toISOString().slice(0, 7);
}
const ultimaZi = (luna) => G.ziPlus(`${lunaPlus(luna, 1)}-01`, -1);
const eWeekend = (zi) => [0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay());
/** „2026-12-27 10:15” la ora României, dintr-un datetime SQLite (UTC). */
function oraRo(utc) {
  const d = new Date(`${String(utc).replace(' ', 'T')}Z`);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}
const lei = (bani) => Math.round(Number(bani) || 0);
/** Un preț scris de om („18,50”, „18.5”, „18”) în bani; null dacă nu e un preț. */
function bani(v) {
  const s = String(v ?? '').trim().replace(/\s/g, '').replace(',', '.');
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(s)) return null;
  return Math.round(Number(s) * 100);
}

/** O sumă lunară: „1.800” și „1 800” sunt 1.800 lei (punctul desparte miile), „1800,50” are bani. */
function baniMari(v) {
  const t = String(v ?? '').trim().replace(/\s/g, '');
  return /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t) ? bani(t.replace(/\./g, '')) : bani(t);
}

// ---------------------------------------------------------------- setările
function setari(orgId) {
  const s = one('SELECT * FROM gr_hrana_setari WHERE org_id = ?', orgId);
  return {
    tarif_normal: s?.tarif_normal || 0, tarif_prelungit: s?.tarif_prelungit || 0, tarif_saptamanal: s?.tarif_saptamanal || 0,
    taxa_normal: s?.taxa_normal || 0, taxa_prelungit: s?.taxa_prelungit || 0, taxa_saptamanal: s?.taxa_saptamanal || 0,
    report: s?.report || 'anuntate', ora_limita: s?.ora_limita || '09:00', nota: s?.nota || '', salvate: !!s,
    reducere_frati: s?.reducere_frati || 0, cont_plata: s?.cont_plata || '',
  };
}
function salveazaSetari(user, orgId, b) {
  const v = {};
  for (const k of Object.values(PROGRAM_TARIF)) {
    const x = b[k] === '' || b[k] == null ? 0 : bani(b[k]);
    if (x == null || x > 20000) throw new HttpError(400, 'Scrieți tariful pe zi în lei (de exemplu 18,50).');
    v[k] = x;
  }
  for (const k of Object.values(PROGRAM_TAXA)) { // la stat câmpurile nu apar: rămân 0
    const x = b[k] === '' || b[k] == null ? 0 : baniMari(b[k]);
    if (x == null) throw new HttpError(400, 'Scrieți taxa lunară în lei (de exemplu 1.800 sau 1800).');
    v[k] = x;
  }
  const extra = 'reducere_frati' in b || 'cont_plata' in b; // 🎒 after-school (și grădinița privată: contul)
  const frati = b.reducere_frati === '' || b.reducere_frati == null ? 0 : Number(b.reducere_frati);
  if (extra && (!Number.isInteger(frati) || frati < 0 || frati > 100)) throw new HttpError(400, 'Reducerea pentru frați este un procent între 0 și 100.');
  const report = REGULI_REPORT[b.report] ? b.report : 'anuntate';
  const ora = /^([01]\d|2[0-3]):[0-5]\d$/.test(String(b.ora_limita || '')) ? b.ora_limita : '09:00';
  run(`INSERT INTO gr_hrana_setari (org_id, tarif_normal, tarif_prelungit, tarif_saptamanal, report, ora_limita, nota, actualizat_de, actualizat_la)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT (org_id) DO UPDATE SET tarif_normal = excluded.tarif_normal, tarif_prelungit = excluded.tarif_prelungit,
         tarif_saptamanal = excluded.tarif_saptamanal, report = excluded.report, ora_limita = excluded.ora_limita, nota = excluded.nota,
         actualizat_de = excluded.actualizat_de, actualizat_la = excluded.actualizat_la`,
  orgId, v.tarif_normal, v.tarif_prelungit, v.tarif_saptamanal, report, ora, G.curat(b.nota, 300), user.id);
  run('UPDATE gr_hrana_setari SET taxa_normal = ?, taxa_prelungit = ?, taxa_saptamanal = ? WHERE org_id = ?', v.taxa_normal, v.taxa_prelungit, v.taxa_saptamanal, orgId);
  if (extra) run('UPDATE gr_hrana_setari SET reducere_frati = ?, cont_plata = ? WHERE org_id = ?', frati, G.curat(b.cont_plata, 160), orgId);
  return setari(orgId);
}

// ---------------------------------------------------------------- zilele libere (vacanțe, sărbători, închideri)
const zileLibere = (orgId, de, pana) => new Map(all('SELECT zi, motiv FROM gr_zile_libere WHERE org_id = ? AND zi BETWEEN ? AND ? ORDER BY zi', orgId, de, pana).map((r) => [r.zi, r.motiv]));
function salveazaZiLibera(orgId, b) {
  const de = b.de || b.zi;
  const pana = b.pana || de;
  if (!G.eData(de) || !G.eData(pana) || pana < de) throw new HttpError(400, 'Alegeți ziua (sau perioada).');
  const zile = [];
  for (let d = de; d <= pana && zile.length < 120; d = G.ziPlus(d, 1)) if (!eWeekend(d)) zile.push(d);
  if (b.sterge) for (const z of zile) run('DELETE FROM gr_zile_libere WHERE org_id = ? AND zi = ?', orgId, z);
  else for (const z of zile) run('INSERT INTO gr_zile_libere (org_id, zi, motiv) VALUES (?, ?, ?) ON CONFLICT (org_id, zi) DO UPDATE SET motiv = excluded.motiv', orgId, z, G.nume1(b.motiv, 80));
  return zile.length;
}
/** Zilele de grădiniță din lună: luni–vineri, fără zilele libere puse de grădiniță. */
function zileGradinita(orgId, luna) {
  const de = `${luna}-01`;
  const pana = ultimaZi(luna);
  const libere = zileLibere(orgId, de, pana);
  const z = [];
  for (let d = de; d <= pana; d = G.ziPlus(d, 1)) if (!eWeekend(d) && !libere.has(d)) z.push(d);
  return { zile: z, libere: [...libere].map(([zi, motiv]) => ({ zi, motiv })) };
}
/** Următoarea zi de grădiniță după ziua dată (sare peste weekend și zilele libere). */
function urmatoareaZi(orgId, zi) {
  let d = G.ziPlus(zi, 1);
  for (let i = 0; i < 30; i++, d = G.ziPlus(d, 1)) if (!eWeekend(d) && !one('SELECT 1 AS x FROM gr_zile_libere WHERE org_id = ? AND zi = ?', orgId, d)) return d;
  return d;
}

// ---------------------------------------------------------------- absențele anunțate
/** Cererile de absență/învoire (nerespinse) care acoperă ziua: copil → ora la care a fost trimisă cererea. */
function absenteAnuntate(orgId, zi) {
  const r = all("SELECT copil_id, created_at FROM gr_cereri WHERE org_id = ? AND tip IN ('absenta','invoire') AND stare != 'respinsa' AND de <= ? AND pana >= ? ORDER BY created_at", orgId, zi, zi);
  const m = new Map();
  for (const x of r) if (!m.has(x.copil_id)) m.set(x.copil_id, x.created_at);
  return m;
}

// ---------------------------------------------------------------- 🍲 porțiile pentru mâine
/**
 * Câte porții se gătesc într-o zi: copiii înscriși în fiecare grupă, minus absențele anunțate până acum.
 * Alergiile apar ca numărări („fără lapte: 2”); numele copiilor le vede doar cine are voie să vadă alergiile.
 */
function portii(user, g, zi) {
  const ziua = G.eData(zi) ? zi : urmatoareaZi(g.id, G.azi());
  const libera = one('SELECT motiv FROM gr_zile_libere WHERE org_id = ? AND zi = ?', g.id, ziua);
  const anuntate = absenteAnuntate(g.id, ziua);
  const cuNume = G.eConducere(g);
  const grupe = all(`SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${G.ORDINE_GRUPE()}`, g.id).map((gr) => {
    const copii = G.copiiGrupei(gr.id);
    const lipsesc = copii.filter((c) => anuntate.has(c.id));
    return {
      id: gr.id, nume: gr.nume, program: gr.program, program_text: G.PROGRAME[gr.program],
      inscrisi: copii.length, absenti: lipsesc.length, portii: copii.length - lipsesc.length,
      lipsesc: cuNume || g.role === 'secretariat' ? lipsesc.map((c) => `${c.prenume} ${c.nume}`.trim()) : undefined,
    };
  });
  const meniu = all('SELECT masa, fel, alergeni FROM gr_meniu WHERE org_id = ? AND zi = ?', g.id, ziua);
  const ordine = Object.keys(G.MESE);
  meniu.sort((a, b) => ordine.indexOf(a.masa) - ordine.indexOf(b.masa));
  // alergiile copiilor care vin (fără cei anunțați absenți), comparate cu meniul zilei
  const vin = all('SELECT c.id, c.prenume, c.nume, a.alergeni FROM gr_copii c JOIN gr_alergii a ON a.copil_id = c.id JOIN gr_grupe gr ON gr.id = c.grupa_id WHERE c.org_id = ? AND c.activ = 1 AND gr.activ = 1', g.id).filter((c) => !anuntate.has(c.id));
  const alergii = [];
  for (const m of meniu) {
    for (const a of G.listaAlergeni(m.alergeni)) {
      const copii = vin.filter((c) => G.listaAlergeni(c.alergeni).includes(a));
      if (copii.length) alergii.push({ masa: G.MESE[m.masa], fel: m.fel, alergen: G.ALERGENI[a], numar: copii.length, copii: cuNume ? copii.map((c) => `${c.prenume} ${c.nume}`.trim()) : undefined });
    }
  }
  return {
    zi: ziua, libera: libera ? libera.motiv || 'zi liberă' : null,
    grupe, total: grupe.reduce((t, x) => t + x.portii, 0), inscrisi: grupe.reduce((t, x) => t + x.inscrisi, 0),
    meniu: meniu.map((m) => ({ masa: G.MESE[m.masa], fel: m.fel, alergeni: G.listaAlergeni(m.alergeni).map((a) => G.ALERGENI[a]) })),
    alergii, cu_nume: cuNume,
  };
}

// ---------------------------------------------------------------- 💰 contribuția pe lună
/** Zilele de absență din lună care se reportează, după regula grădiniței, pentru fiecare copil. */
function zileDeReportat(orgId, luna, regula, oraLimita) {
  const rez = new Map();
  if (regula === 'niciuna') return rez;
  const { zile } = zileGradinita(orgId, luna);
  if (!zile.length) return rez;
  const absente = all('SELECT p.copil_id, p.zi FROM gr_prezenta p JOIN gr_copii c ON c.id = p.copil_id WHERE c.org_id = ? AND p.prezent = 0 AND p.zi BETWEEN ? AND ?', orgId, zile[0], zile[zile.length - 1]);
  const lucru = new Set(zile);
  const cereri = regula === 'anuntate'
    ? all("SELECT copil_id, de, pana, created_at FROM gr_cereri WHERE org_id = ? AND tip IN ('absenta','invoire') AND stare != 'respinsa' AND pana >= ? AND de <= ?", orgId, zile[0], zile[zile.length - 1])
    : [];
  for (const a of absente) {
    if (!lucru.has(a.zi)) continue;
    if (regula === 'anuntate') {
      // anunțată la timp: o cerere care acoperă ziua, trimisă înainte de ora-limită a zilei
      const ok = cereri.some((c) => c.copil_id === a.copil_id && c.de <= a.zi && c.pana >= a.zi && oraRo(c.created_at) <= `${a.zi} ${oraLimita}`);
      if (!ok) continue;
    }
    rez.set(a.copil_id, (rez.get(a.copil_id) || 0) + 1);
  }
  return rez;
}
const inchisa = (orgId, luna) => one('SELECT l.*, u.name AS de_cine FROM gr_hrana_luna l LEFT JOIN users u ON u.id = l.inchis_de WHERE l.org_id = ? AND l.luna = ?', orgId, luna);
/** Tariful pe zi al unui copil într-o lună: din luna închisă, dacă există, altfel din setările de acum. */
function tarifulLunii(orgId, luna, copilId, program, s) {
  const x = one('SELECT tarif FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', orgId, luna, copilId);
  return x ? x.tarif : s[PROGRAM_TARIF[program]] || 0;
}
/** 🎒 Opționalele fiecărui copil (doar cluburile active): copil → [{ id, nume, pret }]. */
function cluburiCopii(orgId) {
  const m = new Map();
  for (const r of all('SELECT k.copil_id, c.id, c.nume, c.pret FROM as_club_copil k JOIN as_cluburi c ON c.id = k.club_id WHERE c.org_id = ? AND c.activ = 1 ORDER BY c.nume', orgId)) {
    if (!m.has(r.copil_id)) m.set(r.copil_id, []);
    m.get(r.copil_id).push({ id: r.id, nume: r.nume, pret: r.pret });
  }
  return m;
}
const programAS = (p) => (PROGRAME_AS[p] ? p : 'complet');
/**
 * 📚 În fișa copilului din grupă (fila „👧 Copiii”): programul și opționalele la care e înscris, doar numele (fără prețuri),
 * la after-school și la grădinița privată. Le vede oricine vede grupa (animatorul știe cine merge la Engleză).
 */
function programOptionaleGrupa(g, gr) {
  if (!eOpt(g)) return new Map();
  const cl = cluburiCopii(g.id);
  const m = new Map();
  for (const c of all('SELECT c.id, h.program FROM gr_copii c LEFT JOIN gr_hrana_copil h ON h.copil_id = c.id WHERE c.grupa_id = ? AND c.activ = 1', gr.id)) {
    const program = eAS(g) ? PROGRAME_AS[programAS(c.program)] : c.program && G.PROGRAME[c.program] ? G.PROGRAME[c.program] : '';
    m.set(c.id, { program_text: program, optionale: (cl.get(c.id) || []).map((x) => x.nume) });
  }
  return m;
}
/**
 * 💵 Registrul „plătit în plus”, pe copil (în bani), pentru luna L: cât s-a plătit peste suma lunilor închise dinainte de L
 * (`plus`) și cât s-a scăzut deja din celelalte luni închise (`folosit`). Disponibil pentru L = plus − folosit (cel puțin 0).
 * Luna L nu intră în „folosit”: recalculată sau închisă din nou, dă același rezultat.
 */
function registruCredit(orgId, luna, copilId = null) {
  const m = new Map();
  const rows = all(`SELECT p.copil_id,
                           SUM(CASE WHEN p.luna < ? THEN MAX(0, COALESCE(x.s, 0) - MAX(0, p.de_plata)) ELSE 0 END) AS plus,
                           SUM(CASE WHEN p.luna != ? THEN p.credit ELSE 0 END) AS folosit
                      FROM gr_hrana_plata p
                      LEFT JOIN (SELECT luna, copil_id, SUM(suma) AS s FROM gr_plati WHERE org_id = ? GROUP BY luna, copil_id) x ON x.luna = p.luna AND x.copil_id = p.copil_id
                     WHERE p.org_id = ?${copilId ? ' AND p.copil_id = ?' : ''} GROUP BY p.copil_id`, ...[luna, luna, orgId, orgId, copilId].filter((x) => x != null));
  for (const r of rows) m.set(r.copil_id, { plus: r.plus || 0, folosit: r.folosit || 0, disponibil: Math.max(0, (r.plus || 0) - (r.folosit || 0)) });
  return m;
}
/**
 * 🛡️ După ștergerea unei plăți: dacă plata în plus a fost deja scăzută dintr-o lună închisă, nu o lăsăm să dispară
 * (luna aceea ar rămâne scăzută cu bani pe care familia nu i-a plătit). Se cheamă în tranzacție: aruncă, și ștergerea se anulează.
 */
function verificaCreditul(orgId, copilId) {
  const ult = one('SELECT MAX(luna) AS luna FROM gr_hrana_plata WHERE org_id = ? AND copil_id = ? AND credit > 0', orgId, copilId)?.luna;
  if (!ult) return;
  const r = registruCredit(orgId, ult, copilId).get(copilId);
  const folosit = r.folosit + one('SELECT credit FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', orgId, ult, copilId).credit;
  if (folosit > r.plus) {
    throw new HttpError(409, `Plata în plus a familiei s-a scăzut deja din suma lunii ${numeLunaRo(ult)}. Dacă doar suma e greșită, treceți întâi plata corectă, apoi ștergeți-o pe cea greșită; altfel redeschideți întâi luna ${numeLunaRo(ult)}.`);
  }
}

/** Calculul lunii (tabel de lucru): pentru o lună închisă, ce s-a închis; altfel, calculul de acum. */
function calculLuna(g, luna) {
  if (!eLuna(luna)) throw new HttpError(400, 'Luna nu este validă.');
  const s = setari(g.id);
  const { zile, libere } = zileGradinita(g.id, luna);
  const inch = inchisa(g.id, luna);
  const anterioara = lunaPlus(luna, -1);
  const as = eAS(g);
  const baza = { luna, anterioara, setari: s, privat: !!g.privat || as, as, regula_text: REGULI_REPORT[s.report], zile: zile.length, libere, luna_curenta: G.azi().slice(0, 7),
    ...(as ? { programe: PROGRAME_AS } : g.privat ? { programe: G.PROGRAME } : {}), ...(eOpt(g) ? { cluburi: cluburi(g.id), chitante: chitantaSetari(g) } : {}) };
  if (inch) {
    migreazaBifele(g.id, luna);
    const plati = platiLunii(g.id, luna);
    const randuri = all('SELECT p.*, c.activ FROM gr_hrana_plata p LEFT JOIN gr_copii c ON c.id = p.copil_id WHERE p.org_id = ? AND p.luna = ? ORDER BY p.grupa, p.copil', g.id, luna)
      .map((r) => ({ ...r, ...situatie(r.de_plata, plati.get(r.copil_id) || []) }));
    return { ...baza, inchisa: { la: inch.inchis_la, de: inch.de_cine || '', nota: inch.nota }, randuri: randuri.map(randOut), totaluri: totaluri(randuri) };
  }
  const report = zileDeReportat(g.id, anterioara, s.report, s.ora_limita);
  const copii = all(`SELECT c.id, c.prenume, c.nume, gr.nume AS grupa, gr.program, h.scutire, h.nota AS scutire_nota, k.zile AS zile_corectate, k.nota AS corectie_nota,
                            h.program AS program_copil, h.frate, h.platitor
                       FROM gr_copii c JOIN gr_grupe gr ON gr.id = c.grupa_id
                       LEFT JOIN gr_hrana_copil h ON h.copil_id = c.id
                       LEFT JOIN gr_hrana_corectie k ON k.copil_id = c.id AND k.luna = ?
                      WHERE c.org_id = ? AND c.activ = 1 AND gr.activ = 1 ORDER BY gr.nume, c.prenume, c.nume`, luna, g.id);
  const opt = eOpt(g) ? cluburiCopii(g.id) : new Map();
  const tab = as ? require('./as-tabara').liniiLuna(g.id, luna) : new Map(); // ☀️ săptămânile de tabără care încep în luna aceasta
  const credite = registruCredit(g.id, luna); // 💵 plătit în plus în lunile dinainte
  const randuri = [];
  for (const c of copii) {
    // la grădiniță programul e al grupei (la privată, ales și pe copil); la after-school e al copilului (complet / scurt / doar teme)
    const program = as ? programAS(c.program_copil) : g.privat && G.PROGRAME[c.program_copil] ? c.program_copil : c.program;
    const col = as ? COLOANA_AS[program] : program;
    const tarif = s[PROGRAM_TARIF[col]] || 0;
    const taxa = g.privat || as ? s[PROGRAM_TAXA[col]] || 0 : 0;
    const cl = [...(opt.get(c.id) || []), ...(tab.get(c.id) || [])];
    const cluburiBani = cl.reduce((t, x) => t + x.pret, 0);
    if (!tarif && !taxa && !cluburiBani) continue; // programul nu are nimic de plată
    const z = c.zile_corectate ?? zile.length;
    const rz = report.get(c.id) || 0;
    const tarifAnt = rz ? tarifulLunii(g.id, anterioara, c.id, col, s) : 0;
    const brut = z * tarif;
    const rb = rz * tarifAnt;
    const scutire = c.scutire || 0;
    const frati = as && c.frate ? Math.round((taxa * s.reducere_frati) / 100) : 0; // 🎒 doar din abonament
    const suma = Math.round(((brut - rb + taxa - frati + cluburiBani) * (100 - scutire)) / 100);
    // 💵 plătit în plus: după reducerea în procente (bani deja plătiți); cât nu încape în luna aceasta trece mai departe
    const disponibil = credite.get(c.id)?.disponibil || 0;
    const credit = Math.min(disponibil, Math.max(0, suma));
    randuri.push({
      copil_id: c.id, copil: `${c.prenume} ${c.nume}`.trim(), grupa: c.grupa, zile: z, tarif, brut, report_zile: rz, report_bani: rb, scutire, taxa,
      program: as || g.privat ? program : '', program_grupa: as ? '' : c.program, program_ales: as ? program : g.privat && G.PROGRAME[c.program_copil] ? c.program_copil : '', cluburi: cluburiBani, cluburi_text: cl.map((x) => x.nume).join(', '), cluburi_id: cl.filter((x) => !x.tabara).map((x) => x.id),
      cluburi_lista: cl.map((x) => ({ nume: x.nume, pret: x.pret, ...(x.tabara ? { tabara: true } : {}) })), frati, frate: !!c.frate, platitor: c.platitor || '',
      de_plata: suma - credit, credit, credit_ramas: disponibil - credit, platit_la: null,
      corectat: c.zile_corectate != null, corectie_nota: c.corectie_nota || '', scutire_nota: c.scutire_nota || '',
    });
  }
  const faraTaxa = !(g.privat || as) || (!s.taxa_normal && !s.taxa_prelungit && !s.taxa_saptamanal);
  return { ...baza, inchisa: null, randuri: randuri.map(randOut), totaluri: totaluri(randuri), fara_tarif: !s.tarif_normal && !s.tarif_prelungit && !s.tarif_saptamanal && faraTaxa };
}
/** Opționalele unui rând: lista cu prețuri (calculul de acum sau instantaneul lunii închise); la lunile vechi, doar numele și totalul. */
function listaCluburi(r) {
  if (Array.isArray(r.cluburi_lista)) return r.cluburi_lista;
  try { const l = JSON.parse(r.cluburi_json || ''); if (Array.isArray(l)) return l; } catch {}
  if (!r.cluburi) return [];
  const nume = String(r.cluburi_text || '').split(', ').filter(Boolean);
  return nume.length === 1 ? [{ nume: nume[0], pret: r.cluburi }] : [{ nume: `Opționale (${r.cluburi_text})`, pret: r.cluburi, grup: true }];
}
/** 🏷️ Reducerea (procentul) în bani: ce scade din rândurile lunii până la „De plată” (o vede părintele, lângă procent). */
const reducereBani = (r) => (r.scutire ? Math.max(0, (r.brut || 0) - (r.report_bani || 0) + (r.taxa || 0) - (r.frati || 0) + (r.cluburi || 0) - r.de_plata - (r.credit || 0)) : 0);
function randOut(r) {
  return {
    reducere: lei(reducereBani(r)),
    copil_id: r.copil_id, copil: r.copil, grupa: r.grupa, zile: r.zile, tarif: lei(r.tarif), brut: lei(r.brut), report_zile: r.report_zile, report_bani: lei(r.report_bani),
    scutire: r.scutire, taxa: lei(r.taxa), de_plata: lei(r.de_plata), credit: lei(r.credit), credit_ramas: lei(r.credit_ramas), platit: r.stare ? r.stare === 'platit' : !!r.platit_la, platit_la: r.platit_la || null,
    corectat: !!r.corectat, corectie_nota: r.corectie_nota || '', scutire_nota: r.scutire_nota || '',
    ...(r.program ? { program: r.program, program_text: programText(r.program), program_grupa: r.program_grupa || '', program_ales: r.program_ales || '', cluburi: lei(r.cluburi), cluburi_text: r.cluburi_text || '', cluburi_id: r.cluburi_id || [],
      optionale: listaCluburi(r), frati: lei(r.frati), frate: !!r.frate, platitor: r.platitor || '' } : {}),
    ...(r.stare ? { platit_suma: r.platit_suma, rest: r.rest, plus: r.plus, stare: r.stare, stare_text: STARI_PLATA[r.stare], plati: r.plati } : {}),
  };
}
function totaluri(randuri) {
  const t = {
    copii: randuri.length,
    de_plata: randuri.reduce((s, r) => s + Math.max(0, r.de_plata), 0),
    report: randuri.reduce((s, r) => s + r.report_bani, 0),
    credit: randuri.reduce((s, r) => s + (r.credit || 0), 0), // 💵 plătit în plus în lunile dinainte, scăzut acum
    platite: randuri.filter((r) => (r.stare ? r.stare === 'platit' : r.platit_la)).length,
    incasat: randuri.reduce((s, r) => s + (r.platit_suma || 0), 0),
  };
  if (randuri.some((r) => r.stare)) {
    t.partiale = randuri.filter((r) => r.stare === 'partial').length;
    t.neplatite = randuri.filter((r) => r.stare === 'neplatit').length;
    t.rest = randuri.reduce((s, r) => s + (r.rest || 0), 0);
    t.plus = randuri.reduce((s, r) => s + (r.plus || 0), 0);
  }
  return t;
}

// ---------------------------------------------------------------- 💵 plățile primite (după închiderea lunii)
/** Situația unui copil într-o lună închisă: cât e de plată, cât s-a plătit, restul (sau cât s-a plătit în plus) și starea. */
function situatie(dePlata, plati) {
  const de = Math.max(0, dePlata);
  const p = plati.reduce((t, x) => t + x.suma, 0);
  const stare = !de && !p ? 'nimic' : !p ? 'neplatit' : p < de ? 'partial' : 'platit';
  return { platit_suma: p, rest: Math.max(0, de - p), plus: Math.max(0, p - de), stare, plati };
}
const plataOut = (x) => ({ id: x.id, suma: lei(x.suma), zi: x.zi, metoda: x.metoda, metoda_text: METODE[x.metoda] || x.metoda, document: x.document, nota: x.nota, de: x.de_cine || '',
  ...(x.ch_nr ? { chitanta: { serie: x.ch_serie, nr: x.ch_nr } } : {}) });
/** Plățile lunii, pe copil. */
function platiLunii(orgId, luna, copilId = null) {
  const m = new Map();
  const rows = all(`SELECT p.*, u.name AS de_cine, ch.serie AS ch_serie, ch.nr AS ch_nr FROM gr_plati p LEFT JOIN users u ON u.id = p.creat_de
                    LEFT JOIN gr_chitante ch ON ch.plata_id = p.id AND ch.anulata_la IS NULL
                    WHERE p.org_id = ? AND p.luna = ?${copilId ? ' AND p.copil_id = ?' : ''} ORDER BY p.zi, p.id`, ...[orgId, luna, copilId].filter((x) => x != null));
  for (const x of rows) {
    if (!m.has(x.copil_id)) m.set(x.copil_id, []);
    m.get(x.copil_id).push(plataOut(x));
  }
  return m;
}
/** Bifa „Plătit” de dinainte (platit_la, fără plăți trecute) devine o plată cu toată suma lunii, fără detalii. Se face o singură dată. */
function migreazaBifele(orgId, luna) {
  run(`INSERT INTO gr_plati (org_id, luna, copil_id, suma, zi, metoda, nota)
       SELECT p.org_id, p.luna, p.copil_id, p.de_plata, substr(p.platit_la, 1, 10), 'nespecificat', 'Trecută ca plătită (bifa „Plătit”)'
         FROM gr_hrana_plata p WHERE p.org_id = ? AND p.luna = ? AND p.platit_la IS NOT NULL AND p.de_plata > 0
          AND NOT EXISTS (SELECT 1 FROM gr_plati x WHERE x.org_id = p.org_id AND x.luna = p.luna AND x.copil_id = p.copil_id)`, orgId, luna);
}
/** platit_la rămâne „plătit tot” (ziua ultimei plăți), ca să rămână la fel ce citea bifa de dinainte. */
function sincronizeaza(orgId, luna, copilId) {
  const r = one('SELECT de_plata FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', orgId, luna, copilId);
  const p = one('SELECT COALESCE(SUM(suma), 0) AS s, MAX(zi) AS zi FROM gr_plati WHERE org_id = ? AND luna = ? AND copil_id = ?', orgId, luna, copilId);
  const tot = r.de_plata > 0 && p.s >= r.de_plata;
  run('UPDATE gr_hrana_plata SET platit_la = ? WHERE org_id = ? AND luna = ? AND copil_id = ?', tot ? `${p.zi} 12:00:00` : null, orgId, luna, copilId);
  require('./notificari-familii').plataPrimita(copilId, luna, tot); // 🔔 familia: „✓ Am primit plata” (doar când e plătit tot)
}
function randInchis(g, luna, copilId) {
  if (!eLuna(luna)) throw new HttpError(400, 'Luna nu este validă.');
  const r = one('SELECT * FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', g.id, luna, copilId);
  if (!r) throw new HttpError(404, 'Copilul nu e în luna închisă.');
  migreazaBifele(g.id, luna);
  return r;
}
/** Situația unui copil (după o plată trecută sau ștearsă). */
function situatieCopil(g, luna, copilId) {
  const r = one('SELECT de_plata FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', g.id, luna, copilId);
  const s = situatie(r.de_plata, platiLunii(g.id, luna, copilId).get(copilId) || []);
  return { ...s, de_plata: lei(r.de_plata), stare_text: STARI_PLATA[s.stare] };
}
/** O plată primită: suma, ziua (azi, dacă lipsește), cum (numerar, card, transfer), numărul chitanței sau al facturii, o notă. */
function adaugaPlata(user, g, luna, copilId, b = {}) {
  const r = randInchis(g, luna, copilId);
  const suma = baniMari(b.suma);
  if (suma == null || suma <= 0) throw new HttpError(400, 'Scrieți suma plătită în lei (de exemplu 650 sau 650,50).');
  const zi = b.zi ? String(b.zi) : G.azi();
  if (!G.eData(zi) || zi > G.azi()) throw new HttpError(400, 'Ziua plății nu poate fi în viitor.');
  if (zi < G.ziPlus(`${luna}-01`, -62)) throw new HttpError(400, 'Ziua plății e prea departe de luna aleasă.');
  const metoda = b.metoda || 'numerar';
  if (!METODE[metoda] || metoda === 'nespecificat') throw new HttpError(400, 'Alegeți cum s-a plătit: numerar, card sau transfer bancar.');
  // 🛡️ aceeași plată trimisă de două ori la rând (dublu clic, rețea care retrimite): o refuzăm (testarea v139)
  if (one("SELECT id FROM gr_plati WHERE org_id = ? AND luna = ? AND copil_id = ? AND suma = ? AND zi = ? AND metoda = ? AND document = ? AND created_at >= datetime('now', '-2 minutes')",
    g.id, luna, copilId, suma, zi, metoda, G.curat(b.document, 40).replace(/\s+/g, ' '))) throw new HttpError(409, 'Plata aceasta tocmai a fost trecută. Dacă familia a plătit de două ori aceeași sumă, treceți-o din nou peste două minute sau scrieți numărul chitanței.');
  if (one('SELECT COUNT(*) AS n FROM gr_plati WHERE org_id = ? AND luna = ? AND copil_id = ?', g.id, luna, copilId).n >= 20) throw new HttpError(400, 'Pot fi cel mult 20 de plăți pe lună pentru un copil.');
  const id = Number(run('INSERT INTO gr_plati (org_id, luna, copil_id, suma, zi, metoda, document, nota, creat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    g.id, luna, copilId, suma, zi, metoda, G.curat(b.document, 40).replace(/\s+/g, ' '), G.nume1(b.nota, 200), user?.id || null).lastInsertRowid);
  sincronizeaza(g.id, luna, r.copil_id);
  return { id, suma: lei(suma), zi, metoda, ...situatieCopil(g, luna, copilId) };
}
/** Ștergerea unei plăți trecute greșit (rămâne în jurnal, din rută). */
function stergePlata(g, id) {
  const x = one('SELECT * FROM gr_plati WHERE id = ? AND org_id = ?', id, g.id);
  if (!x) throw new HttpError(404, 'Plata nu există.');
  tx(() => {
    run("UPDATE gr_chitante SET anulata_la = datetime('now'), plata_id = NULL WHERE plata_id = ? AND anulata_la IS NULL", id); // 🧾 numărul rămâne folosit
    run('DELETE FROM gr_plati WHERE id = ?', id);
    verificaCreditul(g.id, x.copil_id);
  });
  sincronizeaza(g.id, x.luna, x.copil_id);
  return { sters: plataOut(x), luna: x.luna, copil_id: x.copil_id, ...situatieCopil(g, x.luna, x.copil_id) };
}
function corecteaza(g, luna, copilId, b) {
  if (!eLuna(luna)) throw new HttpError(400, 'Luna nu este validă.');
  if (inchisa(g.id, luna)) throw new HttpError(409, 'Luna e închisă. Redeschideți-o întâi.');
  const c = one('SELECT id FROM gr_copii WHERE id = ? AND org_id = ?', copilId, g.id);
  if (!c) throw new HttpError(404, 'Copilul nu există.');
  if (b.zile === null || b.zile === '' || b.zile === undefined) {
    run('DELETE FROM gr_hrana_corectie WHERE luna = ? AND copil_id = ?', luna, copilId);
    return;
  }
  const z = Number(b.zile);
  if (!Number.isInteger(z) || z < 0 || z > 23) throw new HttpError(400, 'Zilele trebuie să fie între 0 și 23.');
  run('INSERT INTO gr_hrana_corectie (org_id, luna, copil_id, zile, nota) VALUES (?, ?, ?, ?, ?) ON CONFLICT (luna, copil_id) DO UPDATE SET zile = excluded.zile, nota = excluded.nota', g.id, luna, copilId, z, G.nume1(b.nota, 120));
}
function scutire(g, copilId, b) {
  const c = one('SELECT id FROM gr_copii WHERE id = ? AND org_id = ?', copilId, g.id);
  if (!c) throw new HttpError(404, 'Copilul nu există.');
  if ('scutire' in b) {
    const p = Number(b.scutire);
    if (!Number.isInteger(p) || p < 0 || p > 100) throw new HttpError(400, `${eOpt(g) ? 'Reducerea' : 'Scutirea'} este un procent între 0 și 100.`);
    run('INSERT INTO gr_hrana_copil (copil_id, scutire, nota) VALUES (?, ?, ?) ON CONFLICT (copil_id) DO UPDATE SET scutire = excluded.scutire, nota = excluded.nota', copilId, p, G.nume1(b.nota, 120));
  }
  if (!eOpt(g)) return; // la grădinița de stat: doar scutirea
  // 🎒 after-school și 🏡 grădinița privată: programul copilului, plătitorul (numele de pe factură) și opționalele;
  // „are frate înscris” doar la after-school. La privată, programul gol = programul grupei.
  if ('program' in b) {
    if (eAS(g) && !PROGRAME_AS[b.program]) throw new HttpError(400, 'Alegeți programul: complet, scurt sau doar teme.');
    if (!eAS(g) && b.program && !G.PROGRAME[b.program]) throw new HttpError(400, 'Alegeți programul: normal, prelungit sau săptămânal.');
    run("INSERT INTO gr_hrana_copil (copil_id, program) VALUES (?, ?) ON CONFLICT (copil_id) DO UPDATE SET program = excluded.program", copilId, b.program || '');
  }
  if ('frate' in b && eAS(g)) run('INSERT INTO gr_hrana_copil (copil_id, frate) VALUES (?, ?) ON CONFLICT (copil_id) DO UPDATE SET frate = excluded.frate', copilId, b.frate ? 1 : 0);
  if ('platitor' in b) run('INSERT INTO gr_hrana_copil (copil_id, platitor) VALUES (?, ?) ON CONFLICT (copil_id) DO UPDATE SET platitor = excluded.platitor', copilId, G.nume1(b.platitor, 80));
  if (Array.isArray(b.cluburi)) {
    const ale = new Set(all('SELECT id FROM as_cluburi WHERE org_id = ? AND activ = 1', g.id).map((x) => x.id));
    const ids = [...new Set(b.cluburi.map(Number))];
    if (ids.some((id) => !ale.has(id))) throw new HttpError(400, 'Opționalul nu există.');
    tx(() => {
      run('DELETE FROM as_club_copil WHERE copil_id = ? AND club_id IN (SELECT id FROM as_cluburi WHERE org_id = ?)', copilId, g.id);
      for (const id of ids) run('INSERT INTO as_club_copil (club_id, copil_id) VALUES (?, ?)', id, copilId);
    });
  }
}

// ---------------------------------------------------------------- 📚 opționalele (after-school și grădinița privată), cu preț pe lună
// Numele, descrierea (scurtă), prețul pe lună, orarul („Marți și joi, 16:00–16:45”), cine îl ține (doar numele) și pentru cine e
// (vârsta sau clasele). Copiii se înscriu din rândul lor, la plata lunii (✏️). Nimic nu se bifează singur.
const MAX_DESCRIERE = 300;
const clubOut = (c) => ({ id: c.id, nume: c.nume, pret: lei(c.pret), copii: c.copii || 0, descriere: c.descriere || '', orar: c.orar || '', profesor: c.profesor || '', varsta: c.varsta || '' });
const cluburi = (orgId) => all('SELECT c.*, (SELECT COUNT(*) FROM as_club_copil k JOIN gr_copii x ON x.id = k.copil_id WHERE k.club_id = c.id AND x.activ = 1) AS copii FROM as_cluburi c WHERE c.org_id = ? AND c.activ = 1 ORDER BY c.nume', orgId).map(clubOut);
function salveazaClub(g, id, b = {}) {
  const vechi = id ? one('SELECT * FROM as_cluburi WHERE id = ? AND org_id = ? AND activ = 1', id, g.id) : null;
  if (id && !vechi) throw new HttpError(404, 'Opționalul nu există.');
  const nume = G.nume1(b.nume ?? vechi?.nume, 60);
  if (nume.length < 2) throw new HttpError(400, 'Scrieți numele opționalului (de exemplu Engleză sau Șah).');
  const pret = 'pret' in b || !vechi ? baniMari(b.pret) : vechi.pret;
  if (pret == null || pret > 1000000) throw new HttpError(400, 'Scrieți prețul pe lună în lei (de exemplu 150).');
  const camp = (k, max) => (k in b ? G.curat(b[k], max + 1) : vechi?.[k] || '');
  const descriere = camp('descriere', MAX_DESCRIERE).replace(/\s+/g, ' ');
  if (descriere.length > MAX_DESCRIERE) throw new HttpError(400, `Descrierea are cel mult ${MAX_DESCRIERE} de caractere.`);
  const orar = G.nume1(camp('orar', 80), 80);
  const profesor = G.nume1(camp('profesor', 60), 60);
  const varsta = G.nume1(camp('varsta', 60), 60);
  if (id) run('UPDATE as_cluburi SET nume = ?, pret = ?, descriere = ?, orar = ?, profesor = ?, varsta = ? WHERE id = ?', nume, pret, descriere, orar, profesor, varsta, id);
  else {
    if (one('SELECT COUNT(*) AS n FROM as_cluburi WHERE org_id = ? AND activ = 1', g.id).n >= MAX_CLUBURI) throw new HttpError(400, `Pot fi cel mult ${MAX_CLUBURI} opționale.`);
    run('INSERT INTO as_cluburi (org_id, nume, pret, descriere, orar, profesor, varsta) VALUES (?, ?, ?, ?, ?, ?, ?)', g.id, nume, pret, descriere, orar, profesor, varsta);
  }
  return cluburi(g.id);
}
/** 👥 Grupa unui opțional: copiii înscriși (numele, grupa, programul de plată), de văzut și de tipărit. */
function copiiClub(g, id) {
  const c = one('SELECT c.*, 0 AS copii FROM as_cluburi c WHERE c.id = ? AND c.org_id = ? AND c.activ = 1', id, g.id);
  if (!c) throw new HttpError(404, 'Opționalul nu există.');
  const copii = all(`SELECT x.id, x.prenume, x.nume, x.clasa, gr.nume AS grupa FROM as_club_copil k JOIN gr_copii x ON x.id = k.copil_id LEFT JOIN gr_grupe gr ON gr.id = x.grupa_id
                      WHERE k.club_id = ? AND x.activ = 1 ORDER BY gr.nume, x.prenume, x.nume`, id)
    .map((x) => ({ id: x.id, copil: `${x.prenume} ${x.nume}`.trim(), grupa: x.grupa || '', clasa_text: eAS(g) && x.clasa != null ? G.CLASE[x.clasa] || '' : '' }));
  return { club: { ...clubOut(c), copii: copii.length }, copii };
}
function stergeClub(g, id) {
  if (!one('SELECT id FROM as_cluburi WHERE id = ? AND org_id = ? AND activ = 1', id, g.id)) throw new HttpError(404, 'Opționalul nu există.');
  run('UPDATE as_cluburi SET activ = 0 WHERE id = ? AND org_id = ?', id, g.id); // lunile închise își păstrează textul și suma
  run('DELETE FROM as_club_copil WHERE club_id = ?', id);
  return cluburi(g.id);
}

// ---------------------------------------------------------------- 🧾 exportul pentru facturare (CSV)
// Un rând pe fiecare poziție de factură: abonamentul, masa, reportul (negativ), fiecare opțional, reducerile (negative).
// Coloanele (în ordine): Luna; Client; Copilul; Grupa; Produs; Cantitate; UM; Pret unitar; Valoare; Moneda; Referinta.
// Programul de facturare (SmartBill, Oblio) le potrivește la import; seria, numărul și TVA-ul le pune el, nu noi.
const COLOANE_FACTURARE = ['Luna', 'Client', 'Copilul', 'Grupa', 'Produs', 'Cantitate', 'UM', 'Pret unitar', 'Valoare', 'Moneda', 'Referinta'];
function facturare(g, luna) {
  const c = calculLuna(g, luna);
  const ron = (b) => Number((b / 100).toFixed(2));
  const rows = [COLOANE_FACTURARE];
  const nl = numeLunaRo(luna);
  for (const r of c.randuri) {
    const client = r.platitor || `Familia ${r.copil}`;
    const pozitii = [];
    const rand = (produs, cant, um, pret) => pozitii.push([produs, cant, um, pret, Math.round(cant * pret)]);
    if (r.taxa) rand(c.as ? `Abonament after-school, ${(r.program_text || '').toLowerCase()}, ${nl}` : `Taxa lunară, ${nl}`, 1, 'luna', r.taxa);
    if (r.brut) rand(`Masa, ${nl}`, r.zile, 'zi', r.tarif);
    if (r.report_bani) rand(`Report masă, ${r.report_zile} ${r.report_zile === 1 ? 'zi' : 'zile'} de absență din ${numeLunaRo(c.anterioara)}`, 1, 'buc', -r.report_bani);
    if (r.frati) rand(`Reducere pentru frați (${c.setari.reducere_frati}% din abonament)`, 1, 'buc', -r.frati);
    const ale = r.optionale || [];
    if (ale.length && ale.reduce((t, x) => t + x.pret, 0) === r.cluburi) for (const x of ale) rand(x.tabara ? x.nume.replace(/^☀️ /, 'Tabără: ') : `${x.grup ? x.nume : `Opțional ${x.nume}`}, ${nl}`, 1, x.tabara ? 'buc' : 'luna', x.pret);
    else if (r.cluburi) rand(`Opționale (${r.cluburi_text}), ${nl}`, 1, 'luna', r.cluburi); // lunile închise dinainte: doar suma păstrată
    // reducerea (procent) e diferența până la „De plată”, ca rândurile să dea exact suma din tabel
    const subtotal = pozitii.reduce((t, x) => t + x[4], 0);
    if (r.de_plata + r.credit !== subtotal) rand(`Reducere ${r.scutire}%`, 1, 'buc', r.de_plata + r.credit - subtotal);
    if (r.credit) rand('Plătit în plus luna trecută', 1, 'buc', -r.credit); // 💵 bani deja plătiți: se scad după reducere
    for (const [produs, cant, um, pret, val] of pozitii) rows.push([luna, client, r.copil, r.grupa, produs, cant, um, ron(pret), ron(val), 'RON', `${luna} ${r.copil}`]);
  }
  return { nume: `facturare-${luna}.csv`, text: CSV.csv(rows) };
}
const LUNI_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLunaRo = (l) => `${LUNI_RO[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
/** Închiderea lunii: calculul de acum devine cel oficial al grădiniței și ajunge la părinți. */
function inchide(user, g, luna, nota) {
  const c = calculLuna(g, luna);
  if (c.inchisa) throw new HttpError(409, 'Luna e deja închisă.');
  if (!c.randuri.length) throw new HttpError(400, 'Nu e nimic de închis: puneți întâi tariful pe zi și verificați grupele.');
  tx(() => {
    run('INSERT INTO gr_hrana_luna (org_id, luna, nota, inchis_de) VALUES (?, ?, ?, ?)', g.id, luna, G.curat(nota, 300), user.id);
    for (const r of c.randuri) {
      run(`INSERT INTO gr_hrana_plata (org_id, luna, copil_id, grupa, copil, zile, tarif, brut, report_zile, report_bani, scutire, taxa, de_plata, program, cluburi, cluburi_text, frati, platitor, cluburi_json, credit, credit_ramas)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, g.id, luna, r.copil_id, r.grupa, r.copil, r.zile, r.tarif, r.brut, r.report_zile, r.report_bani, r.scutire, r.taxa, r.de_plata,
      r.program || '', r.cluburi || 0, r.cluburi_text || '', r.frati || 0, r.platitor || '', r.optionale?.length ? JSON.stringify(r.optionale) : '', r.credit || 0, r.credit_ramas || 0);
    }
  });
  require('./notificari-familii').plataLuna(g.id, luna); // 🔔 familiile: suma de plată a lunii
  return calculLuna(g, luna);
}
function redeschide(g, luna) {
  if (!inchisa(g.id, luna)) throw new HttpError(409, 'Luna nu e închisă.');
  migreazaBifele(g.id, luna);
  const n = one('SELECT COUNT(*) AS n FROM gr_plati WHERE org_id = ? AND luna = ?', g.id, luna).n;
  if (n) throw new HttpError(409, `${n} ${n === 1 ? 'plată e trecută' : 'plăți sunt trecute'} ca primite. Ștergeți-le întâi (la 💵 Plățile copilului), apoi redeschideți luna.`);
  require('./notificari-familii').plataLunaRedeschisa(g.id, luna); // suma veche nu mai e valabilă
  tx(() => {
    run('DELETE FROM gr_hrana_plata WHERE org_id = ? AND luna = ?', g.id, luna);
    run('DELETE FROM gr_hrana_luna WHERE org_id = ? AND luna = ?', g.id, luna);
  });
  return calculLuna(g, luna);
}
/** Bifa veche „Plătit” (ruta de dinainte): da = o plată fără detalii cu restul; nu = se șterg plățile lunii copilului. */
function marcheazaPlata(g, luna, copilId, platit) {
  const r = randInchis(g, luna, copilId);
  if (platit) {
    const s = situatie(r.de_plata, platiLunii(g.id, luna, copilId).get(copilId) || []);
    if (s.rest) run("INSERT INTO gr_plati (org_id, luna, copil_id, suma, zi, metoda, nota) VALUES (?, ?, ?, ?, ?, 'nespecificat', 'Trecută ca plătită (bifa „Plătit”)')", g.id, luna, copilId, s.rest, G.azi());
  } else {
    tx(() => {
      run('DELETE FROM gr_plati WHERE org_id = ? AND luna = ? AND copil_id = ?', g.id, luna, copilId);
      verificaCreditul(g.id, copilId);
    });
  }
  sincronizeaza(g.id, luna, copilId);
}

// ---------------------------------------------------------------- 🧾 chitanța tipărită (grădinița privată și after-school)
const LIT = require('./suma-litere');
function cuChitante(g) { if (!eOpt(g)) throw new HttpError(404, 'Chitanțele tipărite sunt la grădinițele private și la after-school.'); }
/** Seria implicită: inițialele numelui centrului (fără diacritice), de exemplu „Kooli After School” → „KAS”. */
const serieImplicita = (nume) => (String(nume || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().match(/[A-Z0-9]+/g) || []).map((w) => w[0]).join('').slice(0, 4) || 'CH';
function chitantaSetari(g) {
  const s = one('SELECT * FROM gr_chitanta_setari WHERE org_id = ?', g.id);
  const serie = s?.serie || serieImplicita(g.name);
  const max = one('SELECT MAX(nr) AS n FROM gr_chitante WHERE org_id = ? AND serie = ?', g.id, serie).n || 0;
  const start = s?.start || 1;
  return { serie, denumire: s?.denumire || '', cui: s?.cui || '', sediu: s?.sediu || '', start, urmator: Math.max(max + 1, start), emise: one('SELECT COUNT(*) AS n FROM gr_chitante WHERE org_id = ?', g.id).n, salvate: !!s };
}
function salveazaChitantaSetari(g, b = {}) {
  cuChitante(g);
  const serie = String(b.serie ?? '').trim().toUpperCase().replace(/\s+/g, '');
  if (!/^[A-Z0-9-]{1,8}$/.test(serie)) throw new HttpError(400, 'Seria are 1–8 litere sau cifre, fără diacritice (de exemplu KAS sau AS-2027).');
  const start = b.start === '' || b.start == null ? 1 : Number(b.start);
  if (!Number.isInteger(start) || start < 1 || start > 9999999) throw new HttpError(400, 'Primul număr al seriei e un număr între 1 și 9.999.999.');
  const cui = String(b.cui ?? '').trim().toUpperCase().replace(/\s+/g, '');
  if (cui && !/^(RO)?\d{2,10}$/.test(cui)) throw new HttpError(400, 'Codul fiscal (CUI) are doar cifre, eventual cu RO în față (de exemplu RO12345678).');
  run(`INSERT INTO gr_chitanta_setari (org_id, serie, denumire, cui, sediu, start) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (org_id) DO UPDATE SET serie = excluded.serie, denumire = excluded.denumire, cui = excluded.cui, sediu = excluded.sediu, start = excluded.start`,
  g.id, serie, G.nume1(b.denumire, 120), cui, G.nume1(b.sediu, 160), start);
  return chitantaSetari(g);
}
function chitantaOut(c) {
  return {
    id: c.id, serie: c.serie, nr: c.nr, zi: c.zi, luna: c.luna, luna_text: numeLunaRo(c.luna), suma: lei(c.suma), suma_litere: LIT.sumaInLitere(c.suma),
    metoda: c.metoda, metoda_text: METODE[c.metoda] || c.metoda, de_la: c.platitor || `familia copilului ${c.copil}`, copil: c.copil, grupa: c.grupa,
    reprezentand: `plata pentru luna ${numeLunaRo(c.luna)}, copilul: ${c.copil}${c.grupa ? ` (${c.grupa})` : ''}`,
    centru: c.centru, cui: c.cui, sediu: c.sediu, primit_de: c.primit_de, emisa_la: c.emisa_la, anulata: !!c.anulata_la,
  };
}
/** Chitanța unei plăți, dacă are una (neanulată). */
function chitantaPlatii(g, plataId) {
  cuChitante(g);
  const c = one('SELECT * FROM gr_chitante WHERE org_id = ? AND plata_id = ? AND anulata_la IS NULL', g.id, plataId);
  if (!c) throw new HttpError(404, 'Plata aceasta nu are încă o chitanță.');
  return chitantaOut(c);
}
/**
 * 🧾 Emite chitanța unei plăți (o singură dată; a doua oară o dă pe aceeași): numărul următor din seria centrului,
 * datele de acum ale centrului, ale copilului (din luna închisă) și cine a primit banii (cine a trecut plata).
 * Dacă plata nu avea „Nr. chitanței”, îl primește („KAS 12”), ca familia să-l vadă pe pagina ei.
 */
function emiteChitanta(user, g, plataId) {
  cuChitante(g);
  const p = one('SELECT p.*, u.name AS de_cine FROM gr_plati p LEFT JOIN users u ON u.id = p.creat_de WHERE p.id = ? AND p.org_id = ?', plataId, g.id);
  if (!p) throw new HttpError(404, 'Plata nu există.');
  const deja = one('SELECT * FROM gr_chitante WHERE plata_id = ? AND anulata_la IS NULL', p.id);
  if (deja) return { ...chitantaOut(deja), deja: true };
  const r = one('SELECT copil, grupa, platitor FROM gr_hrana_plata WHERE org_id = ? AND luna = ? AND copil_id = ?', g.id, p.luna, p.copil_id) || {};
  const copil = r.copil || one("SELECT TRIM(prenume || ' ' || nume) AS n FROM gr_copii WHERE id = ?", p.copil_id)?.n || '';
  const id = tx(() => {
    const s = chitantaSetari(g);
    return Number(run(`INSERT INTO gr_chitante (org_id, serie, nr, plata_id, copil_id, luna, zi, suma, metoda, platitor, copil, grupa, centru, cui, sediu, primit_de, emisa_de)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    g.id, s.serie, s.urmator, p.id, p.copil_id, p.luna, p.zi, p.suma, p.metoda, r.platitor || '', copil, r.grupa || '', s.denumire || g.name, s.cui, s.sediu, p.de_cine || user?.name || '', user?.id || null).lastInsertRowid);
  });
  const c = one('SELECT * FROM gr_chitante WHERE id = ?', id);
  if (!p.document) run('UPDATE gr_plati SET document = ? WHERE id = ?', `${c.serie} ${c.nr}`, p.id);
  return chitantaOut(c);
}

// ---------------------------------------------------------------- pentru părinte
/**
 * Lunile închise ale copilului (ultimele 4): din ce se compune suma, cât e de plată, plățile primite (ziua, suma, cum,
 * numărul documentului), restul și textul pentru detaliile plății. Doar copilul acesta; fără notele interne ale plăților.
 */
function plataParinte(c) {
  const randuri = all(`SELECT p.*, l.nota AS nota_luna FROM gr_hrana_plata p JOIN gr_hrana_luna l ON l.org_id = p.org_id AND l.luna = p.luna
                        WHERE p.copil_id = ? AND p.org_id = ? ORDER BY p.luna DESC LIMIT 4`, c.id, c.org_id);
  if (!randuri.length) return null;
  const s = setari(c.org_id);
  return {
    luni: randuri.map((r) => {
      migreazaBifele(c.org_id, r.luna);
      const x = situatie(r.de_plata, platiLunii(c.org_id, r.luna, c.id).get(c.id) || []);
      return {
        luna: r.luna, zile: r.zile, tarif: lei(r.tarif), brut: lei(r.brut), report_zile: r.report_zile, report_bani: lei(r.report_bani), scutire: r.scutire, reducere: lei(reducereBani(r)), taxa: lei(r.taxa), de_plata: lei(r.de_plata), nota: r.nota_luna || '',
        credit: lei(r.credit), credit_ramas: lei(r.credit_ramas),
        platit: x.stare === 'platit', stare: x.stare, stare_text: STARI_PLATA[x.stare], platit_suma: x.platit_suma, rest: x.rest, plus: x.plus,
        plati: x.plati.map((p) => ({ zi: p.zi, suma: p.suma, metoda_text: p.metoda_text, document: p.document })), referinta: `${r.luna} ${r.copil}`,
        ...(r.program ? { program_text: programText(r.program), cluburi: lei(r.cluburi), cluburi_text: r.cluburi_text, optionale: listaCluburi(r), frati: lei(r.frati) } : {}),
      };
    }),
    regula: REGULI_REPORT[s.report], ora_limita: s.report === 'anuntate' ? s.ora_limita : null, nota: s.nota,
    cont: s.cont_plata, referinta: `${randuri[0].luna} ${randuri[0].copil}`,
  };
}
/**
 * 📚 Opționalele, pe pagina familiei: cele la care e înscris copilul (cu descrierea, orarul și prețul) și, separat, celelalte
 * ale centrului, ca informație. Fără numărul sau numele altor copii. Doar la after-school și la grădinița privată.
 */
function optionaleParinte(c) {
  const o = one('SELECT type, privat FROM organizations WHERE id = ?', c.org_id);
  if (!o || !eOpt({ tip: o.type, privat: o.privat })) return null;
  const toate = cluburi(c.org_id);
  if (!toate.length) return null;
  const ale = new Set(all('SELECT club_id FROM as_club_copil WHERE copil_id = ?', c.id).map((x) => x.club_id));
  const out = (x) => ({ nume: x.nume, descriere: x.descriere, orar: x.orar, profesor: x.profesor, varsta: x.varsta, pret: x.pret });
  return { ale: toate.filter((x) => ale.has(x.id)).map(out), altele: toate.filter((x) => !ale.has(x.id)).map(out) };
}

module.exports = {
  REGULI_REPORT, PROGRAME_AS, COLOANE_FACTURARE, METODE, eLuna, eOpt, numeLunaRo, programOptionaleGrupa, chitantaSetari, salveazaChitantaSetari, chitantaPlatii, emiteChitanta, serieImplicita, lunaPlus, bani, oraRo, cluburi, salveazaClub, stergeClub, copiiClub, facturare,
  setari, salveazaSetari, salveazaZiLibera, zileGradinita, urmatoareaZi,
  portii, calculLuna, zileDeReportat, corecteaza, scutire, inchide, redeschide, marcheazaPlata, adaugaPlata, stergePlata, plataParinte, optionaleParinte,
};
