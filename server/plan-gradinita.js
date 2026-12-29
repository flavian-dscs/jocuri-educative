// 🗓️ Planificarea anului pentru o grupă de grădiniță (Flavian, 28.12.2026): cele 36 de săptămâni ale anului școlar
// (Ordinul 3.194/2026: 36 de săptămâni de cursuri în 2026–2027, cu „Școala altfel” și „Săptămâna verde” incluse).
// Educatoarea pune săptămânile tematice în ordinea dorită (trage și lasă), bifează săptămâna și activitățile făcute,
// iar părinții grupei văd săptămâna în curs pe pagina lor (aceeași temă ca la „📚 Împreună”, în aplicația de acasă).
// Propunerea noastră: săptămânile în ordinea din program; ordinea o alege grădinița.
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const I = require('./idei-gradinita');

const SLOTURI = 36;

db.exec(`
CREATE TABLE IF NOT EXISTS gr_plan (
  grupa_id     INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  slot         INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 36),
  saptamana_id TEXT,
  facut        INTEGER NOT NULL DEFAULT 0,
  facut_la     TEXT,
  PRIMARY KEY (grupa_id, slot)
);
CREATE TABLE IF NOT EXISTS gr_plan_bife (
  grupa_id      INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  activitate_id TEXT NOT NULL,
  facut_la      TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (grupa_id, activitate_id)
);
`);

const existaSaptamana = (id) => I.SAPTAMANI.some((s) => s.id === id);
const scurta = (id) => {
  const s = I.SAPTAMANI.find((x) => x.id === id);
  if (!s) return null;
  const p = I.PLANURI[id] || {};
  const activitati = (p.zile || []).flatMap((z) => (z.activitati || []).map((a) => a.id));
  return { id, nr: s.nr, emoji: s.emoji, titlu: s.titlu, tema: p.tema, tema_text: I.TEME[p.tema] || '', scop: p.scop || '', activitati };
};

/** Ordinea propusă: cele 36 de săptămâni pe anul școlar (ORDINEA_ANULUI din idei-gradinita.js). */
const ordinePropusa = () => Array.from({ length: SLOTURI }, (_, i) => I.ORDINEA_ANULUI[i] || null); // septembrie–iunie, după anotimpuri

/** Cele 36 de locuri ale grupei (cu ordinea propusă până când educatoarea o schimbă). */
function sloturi(grupaId) {
  const randuri = new Map(all('SELECT * FROM gr_plan WHERE grupa_id = ?', grupaId).map((r) => [r.slot, r]));
  const propusa = ordinePropusa();
  return Array.from({ length: SLOTURI }, (_, i) => {
    const r = randuri.get(i + 1);
    const id = randuri.size ? r?.saptamana_id || null : propusa[i];
    return { slot: i + 1, saptamana: id && existaSaptamana(id) ? scurta(id) : null, facut: !!r?.facut, facut_la: r?.facut_la || null };
  });
}

/** Săptămâna în curs: primul loc cu o săptămână pusă și nebifată (dacă toate sunt bifate, ultima). */
function curenta(lista) {
  const puse = lista.filter((s) => s.saptamana);
  return puse.find((s) => !s.facut) || puse[puse.length - 1] || null;
}

/** Tot anul dintr-o privire: câte activități din săptămânile puse cad pe fiecare temă și domeniu. */
function acoperire(lista) {
  const tabel = Object.fromEntries(Object.keys(I.TEME).map((t) => [t, Object.fromEntries(Object.keys(I.DOMENII).map((d) => [d, 0]))]));
  const saptamaniPeTema = Object.fromEntries(Object.keys(I.TEME).map((t) => [t, 0]));
  const dezvoltare = Object.fromEntries(Object.keys(I.TEME).map((t) => [t, Object.fromEntries(Object.keys(I.DEZVOLTARE).map((d) => [d, 0]))]));
  for (const s of lista) {
    if (!s.saptamana) continue;
    const p = I.PLANURI[s.saptamana.id];
    if (p?.tema in saptamaniPeTema) saptamaniPeTema[p.tema] += 1;
    for (const z of p?.zile || []) for (const a of z.activitati || []) {
      if (tabel[a.tema]?.[a.domeniu] !== undefined) tabel[a.tema][a.domeniu] += 1;
      for (const d of a.dezvoltare || []) if (dezvoltare[a.tema]?.[d] !== undefined) dezvoltare[a.tema][d] += 1;
    }
  }
  return { tabel, saptamani_pe_tema: saptamaniPeTema, dezvoltare };
}

function plan(gr) {
  const lista = sloturi(gr.id);
  const c = curenta(lista);
  return {
    sloturi: lista,
    curenta: c ? c.slot : null,
    saptamani: I.SAPTAMANI.map((s) => scurta(s.id)),
    teme: I.TEME,
    domenii: I.DOMENII,
    dezvoltari: I.DEZVOLTARE,
    acoperire: acoperire(lista),
    bife: all('SELECT activitate_id FROM gr_plan_bife WHERE grupa_id = ?', gr.id).map((r) => r.activitate_id),
    propusa: !one('SELECT 1 AS x FROM gr_plan WHERE grupa_id = ? LIMIT 1', gr.id),
    sarbatori: require('./pachete-sezon').sarbatori(gr.id), // 🌟 zilele de sărbătoare, între săptămâni (G3)
  };
}

/** Cine schimbă planul: educatoarele grupei, directorul și secretariatul. */
function poateSchimba(user, g, gr) {
  if (['director', 'secretariat'].includes(g.role)) return true;
  return g.role === 'profesor' && !!one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ? AND user_id = ?', gr.id, user.id);
}
function verifica(user, g, gr) {
  if (!poateSchimba(user, g, gr)) throw new HttpError(403, 'Planificarea o fac educatoarele grupei și directorul.');
}

/** Ordinea nouă: 36 de locuri, fiecare cu o săptămână sau gol; o săptămână apare o singură dată. Bifele rămân la săptămână. */
function ordine(user, g, gr, lista) {
  verifica(user, g, gr);
  if (!Array.isArray(lista)) throw new HttpError(400, 'Trimiteți ordinea săptămânilor.');
  const vechi = new Map(all('SELECT * FROM gr_plan WHERE grupa_id = ?', gr.id).filter((r) => r.saptamana_id).map((r) => [r.saptamana_id, r]));
  const vazute = new Set();
  const curata = Array.from({ length: SLOTURI }, (_, i) => {
    const id = typeof lista[i] === 'string' && existaSaptamana(lista[i]) && !vazute.has(lista[i]) ? lista[i] : null;
    if (id) vazute.add(id);
    return id;
  });
  db.exec('BEGIN');
  try {
    run('DELETE FROM gr_plan WHERE grupa_id = ?', gr.id);
    curata.forEach((id, i) => {
      const v = id ? vechi.get(id) : null;
      run('INSERT INTO gr_plan (grupa_id, slot, saptamana_id, facut, facut_la) VALUES (?, ?, ?, ?, ?)', gr.id, i + 1, id, v?.facut ? 1 : 0, v?.facut_la || null);
    });
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  return plan(gr);
}

/** Bifează (sau scoate bifa) unei săptămâni din plan. */
function bifeazaSaptamana(user, g, gr, slot, facut) {
  verifica(user, g, gr);
  const n = Number(slot);
  if (!(n >= 1 && n <= SLOTURI)) throw new HttpError(400, 'Săptămâna nu există.');
  if (!one('SELECT 1 AS x FROM gr_plan WHERE grupa_id = ? LIMIT 1', gr.id)) ordine(user, g, gr, ordinePropusa()); // prima schimbare: păstrăm ordinea propusă
  const r = one('SELECT * FROM gr_plan WHERE grupa_id = ? AND slot = ?', gr.id, n);
  if (!r?.saptamana_id) throw new HttpError(400, 'La această săptămână nu e pusă nicio temă.');
  run("UPDATE gr_plan SET facut = ?, facut_la = CASE WHEN ? THEN datetime('now') ELSE NULL END WHERE grupa_id = ? AND slot = ?", facut ? 1 : 0, facut ? 1 : 0, gr.id, n);
  return plan(gr);
}

/** Bifează o activitate făcută cu grupa (din programul săptămânii). */
function bifeazaActivitate(user, g, gr, activitateId, facut) {
  verifica(user, g, gr);
  const id = String(activitateId || '');
  if (!I.ACTIVITATI.some((a) => a.id === id)) throw new HttpError(404, 'Activitatea nu există.');
  if (facut) run('INSERT OR IGNORE INTO gr_plan_bife (grupa_id, activitate_id) VALUES (?, ?)', gr.id, id);
  else run('DELETE FROM gr_plan_bife WHERE grupa_id = ? AND activitate_id = ?', gr.id, id);
  return { bife: all('SELECT activitate_id FROM gr_plan_bife WHERE grupa_id = ?', gr.id).map((r) => r.activitate_id) };
}

/** Pentru pagina părintelui: săptămâna în curs a grupei (tema, ce urmărim, cuvintele, mesajul și ideea de weekend). */
function pentruParinte(grupaId) {
  if (!grupaId) return null;
  const lista = sloturi(grupaId);
  const c = curenta(lista);
  if (!c) return null;
  const p = I.PLANURI[c.saptamana.id] || {};
  return { slot: c.slot, ...c.saptamana, cuvinte: p.cuvinte || [], parinti: p.parinti || '', weekend: p.weekend || '' };
}

/** 🌟 Mută, scoate sau bifează o zi de sărbătoare în anul grupei (pachete-sezon.js). */
function sarbatoare(user, g, gr, pachet, date) {
  verifica(user, g, gr);
  require('./pachete-sezon').seteaza(gr, pachet, date || {});
  return plan(gr);
}

module.exports = { SLOTURI, plan, ordine, bifeazaSaptamana, bifeazaActivitate, sarbatoare, pentruParinte, poateSchimba, ordinePropusa };
