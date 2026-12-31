'use strict';
// ☀️ Tabăra și programul de vacanță (after-school; propunerea 3 / A-N1 din docs/analiza-piata/analiza-v139.md).
// Administratorul sau recepția face un program de vacanță (de iarnă, intersemestrial, de vară): numele, o descriere scurtă,
// programul unei zile (orele și ce se face: primirea, gustarea, atelierul, ieșirea afară…), apoi săptămânile: zilele (cel
// mult 7, de obicei luni–vineri), tema săptămânii, locurile și prețul pe săptămână. La fiecare zi, activitățile din banca
// „💡 Idei după teme” (alese de mână sau completate dintr-o atingere). Programul se tipărește.
// Familiile înscriu copilul de pe pagina lor, pe săptămâni (doar cât programul e „deschis” și săptămâna n-a început);
// când locurile s-au ocupat, copilul intră pe lista de așteptare, iar când se eliberează un loc îl primește primul de pe
// listă (familia primește notificarea „☀️”). Prețul săptămânii intră în situația lunară de plată, în luna în care începe
// săptămâna, ca o linie lângă opționale („☀️ …”): nimic nou de plătit, niciun alt fel de plată.
// Prezența în zilele de tabără e cea obișnuită (gr_prezenta, pe copil și zi): aceeași ca în zilele de after-school.
// Doar copiii after-school-ului (cei din grupe). Fără date noi despre copii: nu se cer adresă, CNP sau altele.
const { db, all, one, run, log, tx } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS as_tabara (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume        TEXT NOT NULL,
  descriere   TEXT NOT NULL DEFAULT '',
  program_zi  TEXT NOT NULL DEFAULT '[]',
  deschisa    INTEGER NOT NULL DEFAULT 0,
  activ       INTEGER NOT NULL DEFAULT 1,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_tabara ON as_tabara(org_id, activ);
CREATE TABLE IF NOT EXISTS as_tabara_sapt (
  id          INTEGER PRIMARY KEY,
  tabara_id   INTEGER NOT NULL REFERENCES as_tabara(id) ON DELETE CASCADE,
  de          TEXT NOT NULL,
  pana        TEXT NOT NULL,
  tema        TEXT NOT NULL DEFAULT '',
  locuri      INTEGER NOT NULL DEFAULT 20,
  pret        INTEGER NOT NULL DEFAULT 0,
  activitati  TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS idx_as_tabara_sapt ON as_tabara_sapt(tabara_id, de);
CREATE TABLE IF NOT EXISTS as_tabara_copil (
  sapt_id     INTEGER NOT NULL REFERENCES as_tabara_sapt(id) ON DELETE CASCADE,
  copil_id    INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  stare       TEXT NOT NULL CHECK (stare IN ('inscris','asteptare')),
  de_familie  INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (sapt_id, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_as_tabara_copil ON as_tabara_copil(copil_id);
`);

const MAX_TABERE = 10; // programe active deodată
const MAX_SAPT = 12; // săptămâni într-un program (toată vara)
const MAX_RANDURI = 16; // rânduri în programul zilei
const MAX_ACTIVITATI = 5; // activități din bancă pe zi
const MAX_LOCURI = 200;
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const PROGRAM_IMPLICIT = [
  { ora: '08:00', ce: 'Primirea copiilor, jocuri liniștite' },
  { ora: '09:00', ce: 'Gustarea de dimineață' },
  { ora: '09:30', ce: 'Activitatea zilei (din tema săptămânii)' },
  { ora: '11:00', ce: 'Joacă afară, jocurile copilăriei' },
  { ora: '12:30', ce: 'Prânzul' },
  { ora: '13:30', ce: 'Odihnă, lectură, jocuri de masă' },
  { ora: '15:00', ce: 'Atelierul zilei' },
  { ora: '16:30', ce: 'Gustarea, apoi plecarea acasă' },
];
// „Completează din idei”: pe fiecare zi, câte o activitate din trei domenii, prin rotație (creație, mișcare, științe…)
const DOMENII_ZI = ['creatie', 'miscare', 'stiinta', 'citim', 'numere', 'impreuna'];
const eOra = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
const json = (s, d) => { try { const v = JSON.parse(s); return v ?? d; } catch { return d; } };
const ziScurt = (z) => { const d = new Date(`${z}T12:00:00Z`); return `${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const ziLung = (z) => { const d = new Date(`${z}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
/** „5–9 iulie”, „28 iulie – 1 august”. */
function interval(de, pana) {
  const a = new Date(`${de}T12:00:00Z`);
  const b = new Date(`${pana}T12:00:00Z`);
  if (de === pana) return ziScurt(de);
  return a.getUTCMonth() === b.getUTCMonth() ? `${a.getUTCDate()}–${b.getUTCDate()} ${LUNI[b.getUTCMonth()]}` : `${ziScurt(de)} – ${ziScurt(pana)}`;
}
const leiText = (b) => `${(Number(b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} lei`;
const IDEI = () => require('./idei-after-school').ACTIVITATI;
const ideiHarta = () => new Map(IDEI().map((a) => [a.id, a]));

function doarAS(g) { if ((g.tip || g.type) !== 'after_school') throw new HttpError(404, 'Tabăra și programul de vacanță sunt doar la after-school.'); }
/** Vede: administratorul, recepția și animatorii. Schimbă programul și înscrie: administratorul și recepția. Prezența: și animatorii. */
function poateVedea(g) { doarAS(g); if (!['director', 'secretariat', 'profesor'].includes(g.role)) throw new HttpError(403, 'Tabăra o văd administratorul, recepția și animatorii.'); }
function poateSchimba(g) { poateVedea(g); if (!G.eAdmin(g)) throw new HttpError(403, 'Programul de vacanță îl fac administratorul și recepția.'); }

/**
 * Zilele de tabără ale unei săptămâni: de la „de” la „pana”, fără sâmbătă și duminică. Zilele libere ale centrului (vacanțele
 * școlare, trecute pentru masă) rămân zile de tabără: tabăra se ține tocmai în vacanță, iar zilele le-a ales administratorul.
 */
function zileSapt(_orgId, s) {
  const z = [];
  for (let d = s.de; d <= s.pana; d = G.ziPlus(d, 1)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())) z.push(d);
  return z;
}
const numarati = (sid) => {
  const r = one("SELECT SUM(CASE WHEN t.stare = 'inscris' THEN 1 ELSE 0 END) AS inscrisi, SUM(CASE WHEN t.stare = 'asteptare' THEN 1 ELSE 0 END) AS asteptare FROM as_tabara_copil t JOIN gr_copii c ON c.id = t.copil_id WHERE t.sapt_id = ? AND c.activ = 1", sid);
  return { inscrisi: r?.inscrisi || 0, asteptare: r?.asteptare || 0 };
};
/** Programul și săptămânile lui (pentru personal: cu numărul copiilor; activitățile cu titlul, minutele și materialele). */
function tabaraOut(t, { cuActivitati = false } = {}) {
  const H = cuActivitati ? ideiHarta() : null;
  const sapt = all('SELECT * FROM as_tabara_sapt WHERE tabara_id = ? ORDER BY de, id', t.id).map((s) => {
    const act = json(s.activitati, {});
    return {
      id: s.id, de: s.de, pana: s.pana, interval: interval(s.de, s.pana), tema: s.tema, locuri: s.locuri, pret: s.pret, pret_text: leiText(s.pret), ...numarati(s.id),
      zile: zileSapt(t.org_id, s).map((z) => ({ zi: z, zi_text: ziLung(z), activitati: (act[z] || []).filter((id) => !H || H.has(id)).map((id) => (H ? activitateOut(H.get(id)) : id)) })),
    };
  });
  return { id: t.id, nume: t.nume, descriere: t.descriere, program_zi: json(t.program_zi, []), deschisa: !!t.deschisa, saptamani: sapt };
}
const activitateOut = (a) => ({ id: a.id, titlu: a.titlu, domeniu: a.domeniu, minute: a.minute, loc: a.loc, materiale: a.materiale, pasi: a.pasi, grupa_mixta: a.grupa_mixta, mai_usor: a.mai_usor, mai_greu: a.mai_greu });

function tabara(g, id) {
  const t = one('SELECT * FROM as_tabara WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
  if (!t) throw new HttpError(404, 'Programul de vacanță nu există.');
  return t;
}
function saptamana(g, tid, sid) {
  const t = tabara(g, tid);
  const s = one('SELECT * FROM as_tabara_sapt WHERE id = ? AND tabara_id = ?', Number(sid), t.id);
  if (!s) throw new HttpError(404, 'Săptămâna nu există.');
  return { t, s };
}

// ---------------------------------------------------------------- personalul: lista, programul, săptămânile
function lista(user, g) {
  poateVedea(g);
  const tabere = all('SELECT * FROM as_tabara WHERE org_id = ? AND activ = 1 ORDER BY id DESC', g.id).map((t) => tabaraOut(t));
  return { tabere, poate: { schimba: G.eAdmin(g) }, program_implicit: PROGRAM_IMPLICIT, azi: G.azi() };
}
function programValid(p) {
  if (!Array.isArray(p)) return PROGRAM_IMPLICIT;
  const r = p.slice(0, MAX_RANDURI).map((x) => ({ ora: eOra(x?.ora) ? x.ora : '', ce: G.nume1(x?.ce, 80) })).filter((x) => x.ce);
  if (r.some((x) => !x.ora)) throw new HttpError(400, 'La fiecare rând din programul zilei scrieți ora ca 09:00.');
  return r.sort((a, b) => a.ora.localeCompare(b.ora));
}
/** Programul de vacanță: numele (3–80), descrierea, programul zilei și dacă familiile se pot înscrie. */
function salveaza(user, g, id, b = {}) {
  poateSchimba(g);
  const vechi = id ? tabara(g, id) : null;
  const nume = 'nume' in b || !vechi ? G.nume1(b.nume, 80) : vechi.nume;
  if (nume.length < 3) throw new HttpError(400, 'Scrieți numele programului (de exemplu „Tabăra de vară 2027”).');
  const descriere = 'descriere' in b || !vechi ? G.curat(b.descriere, 500) : vechi.descriere;
  const program = 'program_zi' in b || !vechi ? JSON.stringify(programValid(b.program_zi)) : vechi.program_zi;
  const deschisa = 'deschisa' in b ? (b.deschisa ? 1 : 0) : vechi ? vechi.deschisa : 0;
  if (vechi) {
    run('UPDATE as_tabara SET nume = ?, descriere = ?, program_zi = ?, deschisa = ? WHERE id = ?', nume, descriere, program, deschisa, vechi.id);
    if (deschisa !== vechi.deschisa) log(user.id, g.id, deschisa ? 'tabăra: înscrierile familiilor deschise' : 'tabăra: înscrierile familiilor închise', { tabara: vechi.id });
    return detalii(user, g, vechi.id);
  }
  if (one('SELECT COUNT(*) AS n FROM as_tabara WHERE org_id = ? AND activ = 1', g.id).n >= MAX_TABERE) throw new HttpError(400, `Pot fi cel mult ${MAX_TABERE} programe de vacanță deodată. Scoateți unul vechi.`);
  const nou = Number(run('INSERT INTO as_tabara (org_id, nume, descriere, program_zi, deschisa, created_by) VALUES (?, ?, ?, ?, ?, ?)', g.id, nume, descriere, program, deschisa, user.id).lastInsertRowid);
  log(user.id, g.id, 'tabăra: program de vacanță nou', { tabara: nou });
  return detalii(user, g, nou);
}
/** Scos (s-a terminat sau a fost făcut din greșeală): lunile deja închise își păstrează suma; înscrierile se șterg. */
function scoate(user, g, id) {
  poateSchimba(g);
  const t = tabara(g, id);
  if (all("SELECT s.de FROM as_tabara_sapt s JOIN as_tabara_copil c ON c.sapt_id = s.id WHERE s.tabara_id = ? AND c.stare = 'inscris' AND s.pana >= ?", t.id, G.azi()).length) {
    throw new HttpError(400, 'Programul are copii înscriși la săptămânile care urmează. Închideți înscrierile și scoateți întâi copiii (sau așteptați să se termine).');
  }
  run('UPDATE as_tabara SET activ = 0, deschisa = 0 WHERE id = ?', t.id);
  log(user.id, g.id, 'tabăra: program de vacanță scos', { tabara: t.id });
  return lista(user, g);
}
function detalii(user, g, id) {
  poateVedea(g);
  const t = tabara(g, id);
  const out = tabaraOut(t, { cuActivitati: true });
  const copii = all(`SELECT t.sapt_id, t.stare, t.de_familie, t.created_at, c.id, c.prenume, c.nume, c.clasa, gr.nume AS grupa FROM as_tabara_copil t
                     JOIN gr_copii c ON c.id = t.copil_id LEFT JOIN gr_grupe gr ON gr.id = c.grupa_id
                     JOIN as_tabara_sapt s ON s.id = t.sapt_id WHERE s.tabara_id = ? AND c.activ = 1 ORDER BY t.created_at, c.prenume`, t.id);
  for (const s of out.saptamani) {
    const ai = copii.filter((c) => c.sapt_id === s.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, clasa_text: G.CLASE[c.clasa] || '', grupa: c.grupa || '', stare: c.stare, de_familie: !!c.de_familie }));
    s.inscrisi_lista = ai.filter((c) => c.stare === 'inscris');
    s.asteptare_lista = ai.filter((c) => c.stare === 'asteptare');
  }
  return {
    tabara: out, poate: { schimba: G.eAdmin(g), prezenta: true }, azi: G.azi(),
    copii: G.eAdmin(g) ? all('SELECT c.id, c.prenume, c.nume, c.clasa, gr.nume AS grupa FROM gr_copii c JOIN gr_grupe gr ON gr.id = c.grupa_id WHERE c.org_id = ? AND c.activ = 1 AND gr.activ = 1 ORDER BY c.prenume, c.nume', g.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, clasa_text: G.CLASE[c.clasa] || '', grupa: c.grupa })) : [],
    domenii: require('./idei-after-school').DOMENII,
    idei: IDEI().map((a) => ({ id: a.id, titlu: a.titlu, domeniu: a.domeniu, minute: a.minute })),
  };
}

/** O săptămână: zilele (de–până, cel mult 7), tema, locurile (1–200) și prețul pe săptămână. */
function salveazaSapt(user, g, tid, sid, b = {}) {
  poateSchimba(g);
  const t = tabara(g, tid);
  const vechi = sid ? saptamana(g, t.id, sid).s : null;
  const de = 'de' in b || !vechi ? String(b.de || '') : vechi.de;
  const pana = 'pana' in b || !vechi ? String(b.pana || '') : vechi.pana;
  if (!G.eData(de) || !G.eData(pana)) throw new HttpError(400, 'Alegeți prima și ultima zi a săptămânii.');
  if (pana < de || pana > G.ziPlus(de, 6)) throw new HttpError(400, 'O săptămână de tabără are cel mult 7 zile, de la prima la ultima.');
  if (!vechi && de < G.azi()) throw new HttpError(400, 'Săptămâna nu poate începe în trecut.');
  const tema = 'tema' in b || !vechi ? G.nume1(b.tema, 80) : vechi.tema;
  const locuri = 'locuri' in b || !vechi ? Number(b.locuri) : vechi.locuri;
  if (!Number.isInteger(locuri) || locuri < 1 || locuri > MAX_LOCURI) throw new HttpError(400, `Locurile: între 1 și ${MAX_LOCURI}.`);
  let pret = vechi ? vechi.pret : 0;
  if ('pret' in b) {
    const H = require('./gradinita-hrana');
    pret = String(b.pret ?? '').trim() === '' ? 0 : H.bani(b.pret);
    if (pret == null) throw new HttpError(400, 'Scrieți prețul pe săptămână în lei (de exemplu 450 sau 450,50).');
  }
  if (vechi) {
    const { inscrisi } = numarati(vechi.id);
    if (locuri < inscrisi) throw new HttpError(400, `Sunt deja ${inscrisi} copii înscriși: locurile nu pot fi mai puține.`);
    run('UPDATE as_tabara_sapt SET de = ?, pana = ?, tema = ?, locuri = ?, pret = ? WHERE id = ?', de, pana, tema, locuri, pret, vechi.id);
    if (locuri > vechi.locuri) promoveaza(g, t, one('SELECT * FROM as_tabara_sapt WHERE id = ?', vechi.id)); // locuri noi: primii de pe listă
  } else {
    if (one('SELECT COUNT(*) AS n FROM as_tabara_sapt WHERE tabara_id = ?', t.id).n >= MAX_SAPT) throw new HttpError(400, `Un program are cel mult ${MAX_SAPT} săptămâni.`);
    run('INSERT INTO as_tabara_sapt (tabara_id, de, pana, tema, locuri, pret) VALUES (?, ?, ?, ?, ?, ?)', t.id, de, pana, tema, locuri, pret);
  }
  return detalii(user, g, t.id);
}
function stergeSapt(user, g, tid, sid) {
  poateSchimba(g);
  const { t, s } = saptamana(g, tid, sid);
  if (numarati(s.id).inscrisi) throw new HttpError(400, 'Săptămâna are copii înscriși. Scoateți-i întâi (familiile văd pe pagina lor).');
  run('DELETE FROM as_tabara_sapt WHERE id = ?', s.id);
  return detalii(user, g, t.id);
}
/** Activitățile unei zile (din „💡 Idei după teme”): cel mult 5, în ordinea aleasă. */
function activitatiZi(user, g, tid, sid, b = {}) {
  poateSchimba(g);
  const { t, s } = saptamana(g, tid, sid);
  if (!zileSapt(g.id, s).includes(String(b.zi))) throw new HttpError(400, 'Ziua nu e o zi de tabără a acestei săptămâni.');
  const H = ideiHarta();
  const ids = [...new Set((Array.isArray(b.ids) ? b.ids : []).map(String))].filter((id) => H.has(id)).slice(0, MAX_ACTIVITATI);
  const act = json(s.activitati, {});
  if (ids.length) act[b.zi] = ids;
  else delete act[b.zi];
  run('UPDATE as_tabara_sapt SET activitati = ? WHERE id = ?', JSON.stringify(act), s.id);
  return detalii(user, g, t.id);
}
/** „✨ Completează din idei”: zilele fără activități primesc câte 3, din domenii diferite, fără să se repete în program. */
function completeaza(user, g, tid, sid) {
  poateSchimba(g);
  const { t, s } = saptamana(g, tid, sid);
  const folosite = new Set(all('SELECT activitati FROM as_tabara_sapt WHERE tabara_id = ?', t.id).flatMap((x) => Object.values(json(x.activitati, {})).flat()));
  const pe = new Map(DOMENII_ZI.map((d) => [d, IDEI().filter((a) => a.domeniu === d)]));
  const act = json(s.activitati, {});
  const zile = zileSapt(g.id, s);
  zile.forEach((z, i) => {
    if (act[z]?.length) return;
    const ale = [];
    for (let k = 0; k < 3; k++) {
      const dom = DOMENII_ZI[(i * 3 + k + s.id) % DOMENII_ZI.length];
      const a = pe.get(dom).find((x) => !folosite.has(x.id)) || pe.get(dom)[(i + s.id) % pe.get(dom).length];
      if (a && !ale.includes(a.id)) { ale.push(a.id); folosite.add(a.id); }
    }
    act[z] = ale;
  });
  run('UPDATE as_tabara_sapt SET activitati = ? WHERE id = ?', JSON.stringify(act), s.id);
  return detalii(user, g, t.id);
}

// ---------------------------------------------------------------- înscrierile (personalul și familia)
/** Primii de pe lista de așteptare primesc locurile libere (și familia lor, notificarea ☀️). */
function promoveaza(g, t, s) {
  let { inscrisi } = numarati(s.id);
  const lista2 = all("SELECT t.copil_id FROM as_tabara_copil t JOIN gr_copii c ON c.id = t.copil_id WHERE t.sapt_id = ? AND t.stare = 'asteptare' AND c.activ = 1 ORDER BY t.created_at, t.rowid", s.id);
  const NF = require('./notificari-familii');
  for (const x of lista2) {
    if (inscrisi >= s.locuri) break;
    run("UPDATE as_tabara_copil SET stare = 'inscris' WHERE sapt_id = ? AND copil_id = ?", s.id, x.copil_id);
    inscrisi++;
    const c = one('SELECT prenume FROM gr_copii WHERE id = ?', x.copil_id);
    NF.adauga(NF.pentruCopil(x.copil_id), 'tabara', { cheie: `tabara:loc:${s.id}:${x.copil_id}`, titlu: `☀️ ${c.prenume} are loc la ${t.nume}`, text: `Săptămâna ${interval(s.de, s.pana)}${s.tema ? ` („${s.tema}”)` : ''}: s-a eliberat un loc și ${c.prenume} a trecut de pe lista de așteptare între cei înscriși.${s.pret ? ` Prețul (${leiText(s.pret)}) intră în suma lunii.` : ''}` });
  }
}
function inscrieCopil(g, t, s, copilId, deFamilie) {
  if (one('SELECT 1 AS x FROM as_tabara_copil WHERE sapt_id = ? AND copil_id = ?', s.id, copilId)) return;
  const { inscrisi } = numarati(s.id);
  const stare = inscrisi < s.locuri ? 'inscris' : 'asteptare';
  run('INSERT INTO as_tabara_copil (sapt_id, copil_id, stare, de_familie) VALUES (?, ?, ?, ?)', s.id, copilId, stare, deFamilie ? 1 : 0);
  return stare;
}
function scoateCopil(g, t, s, copilId) {
  const r = one('SELECT stare FROM as_tabara_copil WHERE sapt_id = ? AND copil_id = ?', s.id, copilId);
  if (!r) return false;
  run('DELETE FROM as_tabara_copil WHERE sapt_id = ? AND copil_id = ?', s.id, copilId);
  require('./notificari-familii').retrage(`tabara:loc:${s.id}:${copilId}`);
  if (r.stare === 'inscris') promoveaza(g, t, s);
  return true;
}
/** Personalul (administratorul, recepția): înscrie sau scoate copii la o săptămână (oricând, și după ce a început). */
function inscrie(user, g, tid, sid, b = {}) {
  poateSchimba(g);
  const { t, s } = saptamana(g, tid, sid);
  const ids = (Array.isArray(b.copii) ? b.copii : [b.copil_id]).map(Number).filter(Number.isInteger).slice(0, MAX_LOCURI);
  tx(() => {
    for (const id of ids) {
      const c = one('SELECT c.id FROM gr_copii c JOIN gr_grupe gr ON gr.id = c.grupa_id WHERE c.id = ? AND c.org_id = ? AND c.activ = 1', id, g.id);
      if (c) inscrieCopil(g, t, s, c.id, false);
    }
  });
  log(user.id, g.id, 'tabăra: copii înscriși de centru', { sapt: s.id, copii: ids.length });
  return detalii(user, g, t.id);
}
function scoateDinSapt(user, g, tid, sid, cid) {
  poateSchimba(g);
  const { t, s } = saptamana(g, tid, sid);
  if (scoateCopil(g, t, s, Number(cid))) log(user.id, g.id, 'tabăra: copil scos de centru', { sapt: s.id, copil: Number(cid) });
  return detalii(user, g, t.id);
}

// ---------------------------------------------------------------- prezența în zilele de tabără (cea obișnuită)
function prezenta(user, g, tid, sid, zi) {
  poateVedea(g);
  const { t, s } = saptamana(g, tid, sid);
  const zile = zileSapt(g.id, s);
  const z = zile.includes(zi) ? zi : zile.find((x) => x >= G.azi()) || zile[0];
  const copii = all("SELECT c.id, c.prenume, c.nume, c.clasa, gr.nume AS grupa FROM as_tabara_copil t JOIN gr_copii c ON c.id = t.copil_id LEFT JOIN gr_grupe gr ON gr.id = c.grupa_id WHERE t.sapt_id = ? AND t.stare = 'inscris' AND c.activ = 1 ORDER BY c.prenume, c.nume", s.id);
  const p = z ? new Map(all(`SELECT copil_id, prezent FROM gr_prezenta WHERE zi = ? AND copil_id IN (${copii.map(() => '?').join(',') || 'NULL'})`, z, ...copii.map((c) => c.id)).map((r) => [r.copil_id, r.prezent])) : new Map();
  return {
    tabara: { id: t.id, nume: t.nume }, saptamana: { id: s.id, interval: interval(s.de, s.pana), tema: s.tema }, zile: zile.map((x) => ({ zi: x, zi_text: ziLung(x) })), zi: z || null, azi: G.azi(),
    copii: copii.map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, clasa_text: G.CLASE[c.clasa] || '', grupa: c.grupa || '', prezent: p.has(c.id) ? !!p.get(c.id) : null })),
  };
}
/** Prezența unei zile de tabără: aceeași ca în zilele obișnuite (familia primește „a ajuns”, ca de obicei). */
function noteazaPrezenta(user, g, tid, sid, b = {}) {
  poateVedea(g);
  if (!['director', 'secretariat', 'profesor'].includes(g.role)) throw new HttpError(403, 'Prezența o notează animatorii.');
  const { s } = saptamana(g, tid, sid);
  const zi = String(b.zi || '');
  if (!zileSapt(g.id, s).includes(zi)) throw new HttpError(400, 'Ziua nu e o zi de tabără a acestei săptămâni.');
  if (zi > G.azi()) throw new HttpError(400, 'Prezența nu se notează dinainte.');
  const inscrisi = new Set(all("SELECT copil_id FROM as_tabara_copil WHERE sapt_id = ? AND stare = 'inscris'", s.id).map((r) => r.copil_id));
  const NF = require('./notificari-familii');
  for (const x of Array.isArray(b.copii) ? b.copii : []) {
    const id = Number(x.id);
    if (!inscrisi.has(id)) continue;
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, NULL) ON CONFLICT (copil_id, zi) DO UPDATE SET prezent = excluded.prezent, motiv = NULL', id, zi, x.prezent ? 1 : 0);
    if (zi === G.azi()) {
      if (x.prezent) NF.sosire(id, { zi });
      else if (!one('SELECT 1 AS x FROM as_preluare WHERE copil_id = ? AND zi = ? AND sosit_la IS NOT NULL', id, zi)) NF.sosireAnulata(id, zi);
    }
  }
  return prezenta(user, g, tid, sid, zi);
}

// ---------------------------------------------------------------- 💰 în situația lunară de plată
/** Liniile lunii: copil → [{ nume, pret, tabara: true }], pentru săptămânile care încep în luna aceea (doar cei înscriși). */
function liniiLuna(orgId, luna) {
  const m = new Map();
  const rows = all(`SELECT c.copil_id, s.de, s.pana, s.pret, s.tema, t.nume FROM as_tabara_copil c JOIN as_tabara_sapt s ON s.id = c.sapt_id JOIN as_tabara t ON t.id = s.tabara_id
                    WHERE t.org_id = ? AND c.stare = 'inscris' AND s.pret > 0 AND substr(s.de, 1, 7) = ? ORDER BY s.de, s.id`, orgId, luna);
  for (const r of rows) {
    if (!m.has(r.copil_id)) m.set(r.copil_id, []);
    m.get(r.copil_id).push({ nume: `☀️ ${r.nume}, ${interval(r.de, r.pana)}`, pret: r.pret, tabara: true });
  }
  return m;
}

// ---------------------------------------------------------------- pagina familiei
/** Programele deschise, cu săptămânile care n-au trecut: locurile libere, prețul, ce e copilul (înscris / pe listă). */
function pentruParinte(c) {
  if (c.tip !== 'after_school' && one('SELECT type FROM organizations WHERE id = ?', c.org_id)?.type !== 'after_school') return null;
  const azi = G.azi();
  const ale = new Map(all('SELECT sapt_id, stare, created_at FROM as_tabara_copil WHERE copil_id = ?', c.id).map((r) => [r.sapt_id, r]));
  const tabere = all('SELECT * FROM as_tabara WHERE org_id = ? AND activ = 1 ORDER BY id', c.org_id).map((t) => {
    const o = tabaraOut(t, { cuActivitati: true });
    const sapt = o.saptamani.filter((s) => s.pana >= azi && (t.deschisa || ale.has(s.id))).map((s) => {
      const a = ale.get(s.id);
      const loc = a?.stare === 'asteptare' ? one("SELECT COUNT(*) AS n FROM as_tabara_copil x JOIN gr_copii k ON k.id = x.copil_id WHERE x.sapt_id = ? AND x.stare = 'asteptare' AND k.activ = 1 AND (x.created_at < ? OR (x.created_at = ? AND x.copil_id <= ?))", s.id, a.created_at, a.created_at, c.id).n : null;
      return {
        id: s.id, interval: s.interval, tema: s.tema, pret_text: s.pret_text, pret: s.pret, libere: Math.max(0, s.locuri - s.inscrisi),
        stare: a?.stare || null, loc_asteptare: loc, poate_inscrie: !!t.deschisa && s.de > azi && !a, poate_renunta: !!a && s.de > azi,
        zile: s.zile.map((z) => ({ zi_text: z.zi_text, activitati: z.activitati.map((x) => ({ titlu: x.titlu, minute: x.minute })) })),
      };
    });
    return sapt.length ? { id: t.id, nume: t.nume, descriere: t.descriere, program_zi: o.program_zi, deschisa: !!t.deschisa, saptamani: sapt } : null;
  }).filter(Boolean);
  return tabere.length ? { tabere } : null;
}
function saptFamilie(c, sid) {
  const s = one('SELECT s.*, t.id AS t_id, t.nume, t.deschisa, t.org_id FROM as_tabara_sapt s JOIN as_tabara t ON t.id = s.tabara_id WHERE s.id = ? AND t.org_id = ? AND t.activ = 1', Number(sid), c.org_id);
  if (!s) throw new HttpError(404, 'Săptămâna nu mai există.');
  return { s, t: { id: s.t_id, nume: s.nume, deschisa: s.deschisa, org_id: s.org_id } };
}
/** Familia înscrie copilul la o săptămână (programul e deschis, săptămâna n-a început). */
function inscrieFamilie(c, sid) {
  const { s, t } = saptFamilie(c, sid);
  if (!t.deschisa) throw new HttpError(400, 'Înscrierile la acest program sunt închise. Întrebați la after-school.');
  if (s.de <= G.azi()) throw new HttpError(400, 'Săptămâna a început: pentru înscriere, întrebați la after-school.');
  if (!one('SELECT 1 AS x FROM gr_copii c JOIN gr_grupe gr ON gr.id = c.grupa_id WHERE c.id = ? AND c.activ = 1', c.id)) throw new HttpError(400, 'Copilul nu e încă într-o grupă a after-school-ului.');
  const stare = inscrieCopil(null, t, s, c.id, true);
  if (stare) log(null, c.org_id, stare === 'inscris' ? 'tabăra: copil înscris de familie' : 'tabăra: copil pe lista de așteptare (familia)', { sapt: s.id, copil: c.id });
  return pentruParinte(c);
}
/** Familia renunță (până în ziua dinaintea săptămânii); locul trece la primul de pe listă. */
function renuntaFamilie(c, sid) {
  const { s, t } = saptFamilie(c, sid);
  if (s.de <= G.azi()) throw new HttpError(400, 'Săptămâna a început: pentru renunțare, vorbiți cu after-school-ul.');
  if (scoateCopil(null, t, s, c.id)) log(null, c.org_id, 'tabăra: familia a renunțat', { sapt: s.id, copil: c.id });
  return pentruParinte(c);
}

// ---------------------------------------------------------------- demo (after-school-ul demo)
/** Un program de vacanță cu două săptămâni (de peste trei săptămâni), deschis, cu câțiva copii înscriși și unul pe listă. */
function demo(org, copiiIds) {
  run('DELETE FROM as_tabara WHERE org_id = ?', org.id); // demo refăcut: programul de vacanță de la capăt
  let de = G.ziPlus(G.azi(), 21);
  while (new Date(`${de}T12:00:00Z`).getUTCDay() !== 1) de = G.ziPlus(de, 1);
  const tid = Number(run('INSERT INTO as_tabara (org_id, nume, descriere, program_zi, deschisa) VALUES (?, ?, ?, ?, 1)', org.id, 'Programul de vacanță (demo)',
    'Două săptămâni cu ateliere, experimente și jocuri afară, de luni până vineri, între 8:00 și 17:00. Gustările și prânzul sunt incluse.', JSON.stringify(PROGRAM_IMPLICIT)).lastInsertRowid);
  const s1 = Number(run('INSERT INTO as_tabara_sapt (tabara_id, de, pana, tema, locuri, pret) VALUES (?, ?, ?, ?, ?, ?)', tid, de, G.ziPlus(de, 4), 'Micii exploratori', 4, 45000).lastInsertRowid);
  run('INSERT INTO as_tabara_sapt (tabara_id, de, pana, tema, locuri, pret) VALUES (?, ?, ?, ?, ?, ?)', tid, G.ziPlus(de, 7), G.ziPlus(de, 11), 'Atelierul de povești', 12, 45000);
  const g = { id: org.id, tip: 'after_school', role: 'director' };
  const u = { id: null };
  for (const s of all('SELECT id FROM as_tabara_sapt WHERE tabara_id = ?', tid)) completeaza(u, g, tid, s.id);
  const s1r = one('SELECT * FROM as_tabara_sapt WHERE id = ?', s1);
  copiiIds.slice(0, 5).forEach((id, i) => { run("INSERT OR IGNORE INTO as_tabara_copil (sapt_id, copil_id, stare, de_familie, created_at) VALUES (?, ?, ?, ?, datetime('now', ?))", s1r.id, id, i < 4 ? 'inscris' : 'asteptare', i % 2, `-${10 - i} hours`); });
}

module.exports = {
  PROGRAM_IMPLICIT, MAX_ACTIVITATI, interval, zileSapt, lista, salveaza, scoate, detalii, salveazaSapt, stergeSapt, activitatiZi, completeaza,
  inscrie, scoateDinSapt, prezenta, noteazaPrezenta, liniiLuna, pentruParinte, inscrieFamilie, renuntaFamilie, demo,
};
