'use strict';
// 🚶 Tura de preluare de la școli (after-school, A3 din docs/analiza-piata/after-school.md).
// Fiecare copil are școala lui (din lista școlilor centrului) și, pe fiecare zi de luni până vineri, ora la care e luat de la
// școală (sau „— nu vine” în ziua aceea). Pagina „🚶 Tura de azi” pune copiii pe școli și ore (o „rundă” = o școală la o oră),
// cu animatorul care merge la fiecare rundă și cu ce a anunțat familia azi (absență, învoire, „Cine îl ia azi”, din cererile
// existente). Pe stradă, animatorul bifează „✓ L-am luat” (ora se notează) sau „nu era la școală”: atunci familia primește
// imediat vestea (Flavian, 01.01.2027: pe pagină, pe telefon, pe email; o dată pe zi; corectura, dacă bifa se anulează; în
// server/notificari-familii.js), iar animatorul vede îndemnul să sune familia, cu telefoanele de pe listă.
// Dacă ora unei runde a trecut și sunt copii nebifați, runda iese „⏰ întârzie”. La centru, „✓ A sosit” se completează dintr-o atingere din bifa turei (nu singur).
// Orele și școlile le țin administratorul și recepția; bifele le pun animatorii, recepția și administratorul.
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const A = require('./after-school');
const NF = () => require('./notificari-familii'); // 🔔 „nu a fost la școală” (familia află imediat)

db.exec(`
CREATE TABLE IF NOT EXISTS as_scoli (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_scoli ON as_scoli(org_id, activ);
CREATE TABLE IF NOT EXISTS as_orar (
  copil_id      INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  scoala_id     INTEGER REFERENCES as_scoli(id) ON DELETE SET NULL,
  z1 TEXT, z2 TEXT, z3 TEXT, z4 TEXT, z5 TEXT,
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS as_tura_om (
  org_id    INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  zi        TEXT NOT NULL,
  scoala_id INTEGER NOT NULL REFERENCES as_scoli(id) ON DELETE CASCADE,
  ora       TEXT NOT NULL,
  user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (scoala_id, zi, ora)
);
CREATE TABLE IF NOT EXISTS as_tura_bifa (
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  stare    TEXT NOT NULL CHECK (stare IN ('luat','lipsa')),
  la       TEXT NOT NULL,
  notat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  PRIMARY KEY (copil_id, zi)
);
`);

const MAX_SCOLI = 30;
const ZILE = ['', 'luni', 'marți', 'miercuri', 'joi', 'vineri'];
const ZILE_INAPOI = 7; // tura se vede cel mult 7 zile în urmă
const ZILE_INAINTE = 6; // și o săptămână înainte (pentru cine merge)
const eOra = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
const normal = (s) => String(s || '').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
/** 1 = luni … 5 = vineri; 0 = sâmbătă sau duminică. */
const ziSapt = (zi) => { const d = new Date(`${zi}T12:00:00Z`).getUTCDay(); return d >= 1 && d <= 5 ? d : 0; };

/** Orele și școlile: administratorul și recepția. Bifele: și animatorii. */
function doarBirou(g) { if (!G.eAdmin(g)) throw new HttpError(403, 'Școlile și orele de preluare le țin administratorul și recepția.'); }
function poateBifa(g) { if (!['director', 'secretariat', 'profesor'].includes(g.role)) throw new HttpError(403, 'Tura o bifează animatorii, recepția și administratorul.'); }

// ---------------------------------------------------------------- școlile centrului
const scoli = (orgId) => all('SELECT id, nume FROM as_scoli WHERE org_id = ? AND activ = 1 ORDER BY nume', orgId);
function scoalaA(g, id) {
  const s = one('SELECT * FROM as_scoli WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
  if (!s) throw new HttpError(404, 'Școala nu e pe lista centrului.');
  return s;
}
function numeScoala(g, nume, faraId = 0) {
  const n = G.nume1(nume, 80);
  if (n.length < 3) throw new HttpError(400, 'Scrieți numele școlii (de exemplu Școala Gimnazială nr. 3).');
  if (scoli(g.id).some((s) => s.id !== faraId && normal(s.nume) === normal(n))) throw new HttpError(400, `${n} este deja pe listă.`);
  return n;
}
function adaugaScoala(g, b) {
  doarBirou(g);
  const n = numeScoala(g, b?.nume);
  if (scoli(g.id).length >= MAX_SCOLI) throw new HttpError(400, `Pe listă pot fi cel mult ${MAX_SCOLI} de școli.`);
  run('INSERT INTO as_scoli (org_id, nume) VALUES (?, ?)', g.id, n);
  return scoli(g.id);
}
function redenumesteScoala(g, id, b) {
  doarBirou(g);
  const s = scoalaA(g, id);
  const n = numeScoala(g, b?.nume, s.id);
  run('UPDATE as_scoli SET nume = ? WHERE id = ?', n, s.id);
  run('UPDATE gr_copii SET scoala = ? WHERE id IN (SELECT copil_id FROM as_orar WHERE scoala_id = ?)', n, s.id);
  return scoli(g.id);
}
/** Scoasă de pe listă: copiii ei rămân cu orele, fără școală (nu mai intră în tură până primesc altă școală). */
function stergeScoala(g, id) {
  doarBirou(g);
  const s = scoalaA(g, id);
  run('UPDATE as_scoli SET activ = 0 WHERE id = ?', s.id);
  run('UPDATE as_orar SET scoala_id = NULL WHERE scoala_id = ?', s.id);
  run('DELETE FROM as_tura_om WHERE scoala_id = ? AND zi >= ?', s.id, G.azi());
  return scoli(g.id);
}
/** Lista școlilor din ce e scris deja la copii („Școala” din fișa copilului); copiii primesc școala lor. Fără ore. */
function scoliDinCopii(user, g) {
  doarBirou(g);
  let noi = 0;
  let legati = 0;
  const copii = all("SELECT c.id, c.scoala, o.scoala_id FROM gr_copii c LEFT JOIN as_orar o ON o.copil_id = c.id WHERE c.org_id = ? AND c.activ = 1 AND trim(c.scoala) != ''", g.id);
  for (const c of copii) {
    let s = scoli(g.id).find((x) => normal(x.nume) === normal(c.scoala));
    if (!s) {
      if (scoli(g.id).length >= MAX_SCOLI) continue;
      run('INSERT INTO as_scoli (org_id, nume) VALUES (?, ?)', g.id, G.nume1(c.scoala, 80));
      s = scoli(g.id).find((x) => normal(x.nume) === normal(c.scoala));
      noi += 1;
    }
    if (!c.scoala_id) {
      run(`INSERT INTO as_orar (copil_id, scoala_id, actualizat_de) VALUES (?, ?, ?)
           ON CONFLICT (copil_id) DO UPDATE SET scoala_id = excluded.scoala_id, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`, c.id, s.id, user.id);
      legati += 1;
    }
  }
  return { scoli: scoli(g.id), noi, legati };
}

// ---------------------------------------------------------------- orele copiilor
const oreOut = (o) => Object.fromEntries([1, 2, 3, 4, 5].map((z) => [z, o?.[`z${z}`] || '']));
function orar(user, g) {
  doarBirou(g);
  const copii = all(`SELECT c.id, c.prenume, c.nume, c.clasa, c.scoala, g.nume AS grupa, o.scoala_id, o.z1, o.z2, o.z3, o.z4, o.z5
                     FROM gr_copii c LEFT JOIN gr_grupe g ON g.id = c.grupa_id LEFT JOIN as_orar o ON o.copil_id = c.id
                     WHERE c.org_id = ? AND c.activ = 1 ORDER BY g.nume, c.nume, c.prenume`, g.id);
  return {
    scoli: scoli(g.id), zile: ZILE.slice(1),
    copii: copii.map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, grupa: c.grupa || '', clasa_text: G.CLASE[c.clasa] || '', scoala_text: c.scoala || '', scoala_id: c.scoala_id || null, ore: oreOut(c) })),
  };
}
/** Școala și orele unui copil, pe zile (luni … vineri): „HH:MM” sau gol („— nu vine”). */
function salveazaOrar(user, g, cid, b) {
  doarBirou(g);
  const c = one('SELECT * FROM gr_copii WHERE id = ? AND org_id = ? AND activ = 1', Number(cid), g.id);
  if (!c) throw new HttpError(404, 'Copilul nu este în after-school.');
  const s = b?.scoala_id ? scoalaA(g, b.scoala_id) : null;
  const ore = b?.ore || {};
  const z = [1, 2, 3, 4, 5].map((k) => {
    const v = String(ore[k] ?? ore[String(k)] ?? '').trim();
    if (!v) return null;
    if (!eOra(v) || v < '07:00' || v > '19:00') throw new HttpError(400, `Ora de ${ZILE[k]} nu este bună: scrieți-o ca 12:30, între 07:00 și 19:00, sau lăsați-o goală.`);
    return v;
  });
  if (z.some(Boolean) && !s) throw new HttpError(400, 'Alegeți școala de la care e luat copilul.');
  run(`INSERT INTO as_orar (copil_id, scoala_id, z1, z2, z3, z4, z5, actualizat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (copil_id) DO UPDATE SET scoala_id = excluded.scoala_id, z1 = excluded.z1, z2 = excluded.z2, z3 = excluded.z3, z4 = excluded.z4, z5 = excluded.z5,
       actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`, c.id, s?.id || null, ...z, user.id);
  if (s) run('UPDATE gr_copii SET scoala = ? WHERE id = ?', s.nume, c.id);
  return orar(user, g).copii.find((x) => x.id === c.id);
}

// ---------------------------------------------------------------- tura zilei
const ziValida = (zi) => {
  const azi = G.azi();
  const z = G.eData(zi) ? zi : azi;
  if (z < G.ziPlus(azi, -ZILE_INAPOI) || z > G.ziPlus(azi, ZILE_INAINTE)) throw new HttpError(400, `Tura se vede de la ${ZILE_INAPOI} zile în urmă până la o săptămână înainte.`);
  return z;
};
const ziRo = (utc) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date(`${String(utc).replace(' ', 'T')}Z`));
/** Ce a anunțat familia pentru ziua aceasta: absență sau învoire (cu perioada), „Cine îl ia azi” (trimisă în ziua aceea), absent la prezență. */
function anunt(copilId, zi) {
  const out = [];
  let absent = false;
  for (const r of all("SELECT tip, text FROM gr_cereri WHERE copil_id = ? AND tip IN ('absenta', 'invoire') AND stare != 'respinsa' AND de <= ? AND pana >= ? ORDER BY id DESC", copilId, zi, zi)) {
    absent = true;
    out.push(`${r.tip === 'absenta' ? '🤒 Absent' : '🗓️ Învoit'}: ${r.text}`.slice(0, 200));
  }
  for (const r of all("SELECT text, created_at FROM gr_cereri WHERE copil_id = ? AND tip = 'preluare' AND stare != 'respinsa' AND created_at >= datetime(?, '-1 day') AND created_at < datetime(?, '+1 day') ORDER BY id DESC", copilId, zi, zi)) {
    if (ziRo(r.created_at) === zi) out.push(`🚸 Cine îl ia azi: ${r.text}`.slice(0, 200));
  }
  if (!absent && one('SELECT 1 AS x FROM gr_prezenta WHERE copil_id = ? AND zi = ? AND prezent = 0', copilId, zi)) { absent = true; out.push('📋 Trecut absent la prezență'); }
  return { absent, anunt: out };
}

/**
 * Tura unei zile: rundele (școala și ora), cu animatorul, copiii, bifele și ce a anunțat familia.
 * Animatorul vede rundele la care merge el și pe cele cu copii din grupele lui; administratorul și recepția văd tot.
 */
function tura(user, g, zi0) {
  poateBifa(g);
  const zi = ziValida(zi0);
  const azi = G.azi();
  const acum = A.ora();
  const z = ziSapt(zi);
  const out = { zi, azi, ora: acum, zi_sapt: z, zi_text: ZILE[z] || '', weekend: !z, scoli: scoli(g.id), runde: [], fara_scoala: 0, poate: { orar: G.eAdmin(g), animator: G.eAdmin(g), bifa: zi === azi } };
  out.animatori = all("SELECT u.id, u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 AND m.role IN ('profesor', 'director', 'secretariat') ORDER BY CASE m.role WHEN 'profesor' THEN 0 ELSE 1 END, u.name", g.id);
  if (!z) return out;
  const col = `z${z}`;
  const copii = all(`SELECT c.*, o.scoala_id, o.${col} AS ora_tura, s.nume AS scoala_nume, gr.nume AS grupa_nume FROM gr_copii c JOIN as_orar o ON o.copil_id = c.id
                     LEFT JOIN as_scoli s ON s.id = o.scoala_id AND s.activ = 1 LEFT JOIN gr_grupe gr ON gr.id = c.grupa_id
                     WHERE c.org_id = ? AND c.activ = 1 AND o.${col} IS NOT NULL ORDER BY o.${col}, s.nume, c.prenume, c.nume`, g.id);
  out.fara_scoala = copii.filter((c) => !c.scoala_nume).length;
  const bife = new Map(all('SELECT b.* FROM as_tura_bifa b JOIN gr_copii c ON c.id = b.copil_id WHERE c.org_id = ? AND b.zi = ?', g.id, zi).map((b) => [b.copil_id, b]));
  const sosiri = new Map(all('SELECT p.copil_id, p.sosit_la FROM as_preluare p JOIN gr_copii c ON c.id = p.copil_id WHERE c.org_id = ? AND p.zi = ?', g.id, zi).map((p) => [p.copil_id, p.sosit_la]));
  const oameni = new Map(all('SELECT t.scoala_id, t.ora, u.id, u.name FROM as_tura_om t JOIN users u ON u.id = t.user_id WHERE t.org_id = ? AND t.zi = ?', g.id, zi).map((t) => [`${t.scoala_id}|${t.ora}`, { id: t.id, name: t.name }]));
  const runde = new Map();
  for (const c of copii.filter((x) => x.scoala_nume)) {
    const k = `${c.scoala_id}|${c.ora_tura}`;
    if (!runde.has(k)) runde.set(k, { scoala_id: c.scoala_id, scoala: c.scoala_nume, ora: c.ora_tura, animator: oameni.get(k) || null, copii: [] });
    const b = bife.get(c.id);
    const a = anunt(c.id, zi);
    runde.get(k).copii.push({
      id: c.id, prenume: c.prenume, nume: c.nume, clasa_text: G.CLASE[c.clasa] || '', grupa_id: c.grupa_id, grupa: c.grupa_nume || '',
      ...a, bifa: b ? { stare: b.stare, la: b.la } : null, sosit_la: sosiri.get(c.id) || null,
      // 📞 „nu era la școală”: telefoanele de pe lista celor care pot veni după copil, ca animatorul să sune familia
      ...(b?.stare === 'lipsa' ? { telefoane: A.persoaneOut(c.id, true).filter((p) => p.telefon).map((p) => ({ nume: p.nume, relatie: p.relatie, telefon: p.telefon })), familia: NF().turaStare(c.id, zi) } : {}),
    });
  }
  let lista = [...runde.values()].sort((x, y) => x.ora.localeCompare(y.ora) || x.scoala.localeCompare(y.scoala, 'ro'));
  if (!G.eAdmin(g)) {
    const ale = new Set(all('SELECT grupa_id FROM gr_grupa_educatoare WHERE user_id = ?', user.id).map((r) => r.grupa_id));
    lista = lista.filter((r) => r.animator?.id === user.id || r.copii.some((c) => ale.has(c.grupa_id)));
  }
  for (const r of lista) {
    const ramasi = r.copii.filter((c) => !c.bifa && !c.absent).length;
    r.ramasi = ramasi;
    r.intarzie = zi === azi && ramasi > 0 && acum > r.ora; // ora rundei a trecut și sunt copii nebifați
    r.eu = r.animator?.id === user.id;
  }
  out.runde = lista;
  return out;
}

/** Bifa de pe stradă: „luat” (cu ora de acum), „lipsa” (nu era la școală) sau „anuleaza”. Doar azi. */
function bifeaza(user, g, cid, b) {
  poateBifa(g);
  const azi = G.azi();
  if ((b?.zi || azi) !== azi) throw new HttpError(400, 'Tura se bifează doar în ziua ei.');
  const c = one('SELECT c.* FROM gr_copii c JOIN as_orar o ON o.copil_id = c.id WHERE c.id = ? AND c.org_id = ? AND c.activ = 1', Number(cid), g.id);
  if (!c) throw new HttpError(404, 'Copilul nu este în tura after-school-ului.');
  const inainte = one('SELECT stare FROM as_tura_bifa WHERE copil_id = ? AND zi = ?', c.id, azi)?.stare || null;
  let la = null;
  if (b?.ce === 'anuleaza') {
    run('DELETE FROM as_tura_bifa WHERE copil_id = ? AND zi = ?', c.id, azi);
  } else if (b?.ce === 'luat' || b?.ce === 'lipsa') {
    la = eOra(b.la) ? b.la : A.ora();
    run(`INSERT INTO as_tura_bifa (copil_id, zi, stare, la, notat_de) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (copil_id, zi) DO UPDATE SET stare = excluded.stare, la = excluded.la, notat_de = excluded.notat_de`, c.id, azi, b.ce, la, user.id);
    if (b.ce === 'lipsa') log(user.id, g.id, 'tura: copilul nu era la școală (after-school)', { copil: c.id });
  } else throw new HttpError(400, 'Nu știu ce să bifez.');
  // 🔔 familia: „nu a fost la școală azi” (o dată pe zi) sau corectura, dacă bifa „nu era” s-a anulat ori a devenit „l-am luat”
  try {
    if (b.ce === 'lipsa') NF().lipsaScoala(c.id, { zi: azi, la, scoala: one('SELECT s.nume FROM as_orar o JOIN as_scoli s ON s.id = o.scoala_id WHERE o.copil_id = ?', c.id)?.nume || '' });
    else if (inainte === 'lipsa') NF().lipsaCorectata(c.id, { zi: azi, la });
  } catch (e) { console.error('[tura] notificarea familiei:', e.message); }
  return tura(user, g, azi);
}

/** Cine merge la o rundă (școala și ora) într-o zi. Administratorul și recepția aleg pe oricine; animatorul doar „Merg eu”. */
function alegeOm(user, g, b) {
  poateBifa(g);
  const zi = ziValida(b?.zi);
  if (zi < G.azi()) throw new HttpError(400, 'Pentru o zi trecută nu se mai schimbă cine a mers.');
  const s = scoalaA(g, b?.scoala_id);
  if (!eOra(b?.ora)) throw new HttpError(400, 'Ora rundei nu este bună.');
  const uid = b.user_id == null || b.user_id === '' ? null : Number(b.user_id);
  if (!G.eAdmin(g) && uid !== user.id && !(uid == null && one('SELECT 1 AS x FROM as_tura_om WHERE scoala_id = ? AND zi = ? AND ora = ? AND user_id = ?', s.id, zi, b.ora, user.id))) {
    throw new HttpError(403, 'Animatorul se poate trece doar pe el („🙋 Merg eu”). Pe alții îi trec administratorul și recepția.');
  }
  if (uid == null) run('DELETE FROM as_tura_om WHERE scoala_id = ? AND zi = ? AND ora = ?', s.id, zi, b.ora);
  else {
    if (!one("SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1 AND role IN ('profesor', 'director', 'secretariat')", g.id, uid) && !(user.is_superadmin && uid === user.id)) throw new HttpError(400, 'Persoana nu este în personalul after-school-ului.');
    run(`INSERT INTO as_tura_om (org_id, zi, scoala_id, ora, user_id) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (scoala_id, zi, ora) DO UPDATE SET user_id = excluded.user_id`, g.id, zi, s.id, b.ora, uid);
  }
  return tura(user, g, zi);
}
/** „↺ Ca săptămâna trecută”: cine a mers la fiecare rundă acum 7 zile merge și în ziua aceasta (unde nu e ales nimeni). */
function caSaptamanaTrecuta(user, g, b) {
  doarBirou(g);
  const zi = ziValida(b?.zi);
  if (zi < G.azi()) throw new HttpError(400, 'Pentru o zi trecută nu se mai schimbă cine a mers.');
  const r = run(`INSERT OR IGNORE INTO as_tura_om (org_id, zi, scoala_id, ora, user_id)
                 SELECT t.org_id, ?, t.scoala_id, t.ora, t.user_id FROM as_tura_om t JOIN as_scoli s ON s.id = t.scoala_id AND s.activ = 1
                 JOIN org_members m ON m.org_id = t.org_id AND m.user_id = t.user_id AND m.active = 1 WHERE t.org_id = ? AND t.zi = ?`, zi, g.id, G.ziPlus(zi, -7));
  return { ...tura(user, g, zi), copiate: r.changes };
}

/** „✓ A sosit” la centru, dintr-o atingere, pentru copiii luați de la școală azi (nu se face singur). */
function auSosit(user, g, b) {
  A.poateNota(g);
  const azi = G.azi();
  const ids = [...new Set((Array.isArray(b?.copii) ? b.copii : []).map(Number))].slice(0, 80);
  if (!ids.length) throw new HttpError(400, 'Alegeți copiii care au sosit.');
  let n = 0;
  for (const id of ids) {
    const c = one("SELECT c.* FROM gr_copii c JOIN as_tura_bifa t ON t.copil_id = c.id AND t.zi = ? AND t.stare = 'luat' WHERE c.id = ? AND c.org_id = ? AND c.activ = 1", azi, id, g.id);
    if (!c || one('SELECT 1 AS x FROM as_preluare WHERE copil_id = ? AND zi = ? AND sosit_la IS NOT NULL', c.id, azi)) continue;
    const gr = c.grupa_id ? one('SELECT * FROM gr_grupe WHERE id = ?', c.grupa_id) : null;
    if (!gr) continue;
    A.noteaza(user, gr, c, { ce: 'sosire', zi: azi });
    n += 1;
  }
  return { ...tura(user, g, azi), sositi: n };
}

/** Pentru fila „🚪 Sosire și plecare”: bifa turei de azi a fiecărui copil (ca să se vadă că l-a luat cineva de la școală). */
function cuTura(z) {
  const bife = new Map(all(`SELECT copil_id, stare, la FROM as_tura_bifa WHERE zi = ? AND copil_id IN (${z.copii.map(() => '?').join(',') || 'NULL'})`, z.zi, ...z.copii.map((c) => c.id)).map((b) => [b.copil_id, b]));
  for (const c of z.copii) { const b = bife.get(c.id); if (b) c.tura = { stare: b.stare, la: b.la }; }
  return z;
}

/** Pe pagina familiei: școala și orele de preluare (doar ce privește copilul lor) și bifa de azi. */
function pentruParinte(c) {
  const o = one('SELECT o.*, s.nume AS scoala FROM as_orar o LEFT JOIN as_scoli s ON s.id = o.scoala_id AND s.activ = 1 WHERE o.copil_id = ?', c.id);
  if (!o || !o.scoala) return null;
  const b = one('SELECT stare, la FROM as_tura_bifa WHERE copil_id = ? AND zi = ?', c.id, G.azi());
  return { scoala: o.scoala, ore: ZILE.slice(1).map((z, i) => ({ zi: z, ora: o[`z${i + 1}`] || null })), azi: b && b.stare === 'luat' ? { la: b.la } : null, lipsa: b && b.stare === 'lipsa' ? { la: b.la } : null };
}

module.exports = { MAX_SCOLI, ZILE, ziSapt, scoli, adaugaScoala, redenumesteScoala, stergeScoala, scoliDinCopii, orar, salveazaOrar, tura, bifeaza, alegeOm, caSaptamanaTrecuta, auSosit, cuTura, pentruParinte, anunt };
