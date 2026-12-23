'use strict';
// Comunitatea din aplicația pentru familii (ca la Duolingo, dar sigur pentru copii):
//  - prieteni doar cu acordul părinților: un părinte trimite cererea cu codul celuilalt copil, celălalt părinte aprobă;
//  - reacții gata scrise (fără text liber), cel mult una pe zi de la un prieten la altul;
//  - liga săptămânală, DOAR dacă a pornit-o un părinte (⚙️ Setări): grupe de până la 20 de copii de aceeași clasă
//    (an de studiu) și aceeași ligă; primii 5 urcă, ultimii 3 coboară (la pregătitoare, clasa I și a II-a nu coboară nimeni);
//  - fără ligă: recordul personal (cea mai bună săptămână) și un obiectiv comun cu prietenii;
//  - provocări între prieteni (Premium): cine face mai multe lecții săptămâna aceasta.
// Copiii apar doar cu prenumele, inițiala numelui și avatarul.
const crypto = require('node:crypto');
const { one, all, run, tx } = require('./db');
const { withProgress } = require('./domain');
const SC = require('./setari-copil');

// lecțiile și XP-ul fiecărui copil pe săptămână (pentru toți copiii din aplicație, cu sau fără ligă):
// recordul personal, obiectivul comun cu prietenii și provocările. La prima pornire se umple din liga de până acum.
const saptNou = !one("SELECT 1 AS x FROM sqlite_master WHERE type = 'table' AND name = 'sapt_copil'");
require('./db').db.exec(`CREATE TABLE IF NOT EXISTS sapt_copil (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana  TEXT NOT NULL,
  xp         INTEGER NOT NULL DEFAULT 0,
  lectii     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, saptamana)
)`);
if (saptNou) run('INSERT OR IGNORE INTO sapt_copil (student_id, saptamana, xp, lectii) SELECT student_id, saptamana, xp, lectii FROM liga_membri WHERE student_id IN (SELECT id FROM students)');

const LIGI = [
  { nume: 'Bronz', icon: '🥉' },
  { nume: 'Argint', icon: '🥈' },
  { nume: 'Aur', icon: '🥇' },
  { nume: 'Diamant', icon: '💎' },
];
const GRUPA = 20;
const URCA = 5;
const COBOARA = 3;
const FARA_COBORARE = 2; // grupele de pregătitoare, clasa I și a II-a: nu coboară nimeni
const TINTA_PRIETENI = 3; // obiectivul comun: 3 lecții pe săptămână pentru fiecare copil din grup
const REACTII = {
  bravo: '👏 Bravo!',
  serie: '🔥 Ești în formă!', // fără cifre: prietenii nu văd seria/zilele celuilalt
  hai: '💪 Hai că poți!',
  stea: '⭐ Ești o stea!',
};

const F = () => require('./familie');
const azi = () => F().ziRo();
const saptamana = (zi = azi()) => F().luniDin(zi);

// ---------- cine e copilul, pentru alți copii ----------
function public_(s) {
  const e = withProgress(s);
  return { id: s.id, nume: `${s.first_name}${s.last_name ? ` ${s.last_name[0]}.` : ''}`, first_name: s.first_name, gender: s.gender, level: e.level, tinuta: require('./garderoba').tinutaDe(s) };
}
const elev = (id) => one('SELECT * FROM students WHERE id = ? AND active = 1', id);
const parintii = (studentId) => all('SELECT p.* FROM family_children f JOIN parents p ON p.id = f.parent_id WHERE f.student_id = ?', studentId);
const inFamilie = (studentId) => !!one('SELECT 1 AS x FROM family_children WHERE student_id = ?', studentId);

/** Codul de prieten: PRENUME-123456, fără diacritice (codurile vechi, PRENUME-1234, merg în continuare). Se creează prima dată când e cerut. */
function codPrieten(s) {
  if (s.cod_prieten) return s.cod_prieten;
  const baza = s.first_name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 8) || 'COPIL';
  for (let i = 0; i < 50; i++) {
    const cod = `${baza}-${crypto.randomInt(100000, 1000000)}`; // 6 cifre: greu de ghicit
    if (!one('SELECT 1 AS x FROM students WHERE cod_prieten = ?', cod)) {
      run('UPDATE students SET cod_prieten = ? WHERE id = ?', cod, s.id);
      return cod;
    }
  }
  throw new Error('Nu am putut crea codul de prieten.');
}
const normalCod = (c) => String(c || '').trim().toUpperCase().replace(/\s+/g, '').replace(/^([A-Z]+)(\d{4}|\d{6})$/, '$1-$2');

// ---------- prieteni ----------
const prieteni = (id) =>
  all(
    `SELECT s.* FROM prietenii p JOIN students s ON s.id = CASE WHEN p.din = ? THEN p.spre ELSE p.din END
     WHERE (p.din = ? OR p.spre = ?) AND p.stare = 'prieteni' AND s.active = 1 ORDER BY s.first_name`,
    id,
    id,
    id,
  );
const suntPrieteni = (a, b) => !!one("SELECT 1 AS x FROM prietenii WHERE stare = 'prieteni' AND ((din = ? AND spre = ?) OR (din = ? AND spre = ?))", a, b, b, a);
const MAX_PRIETENI = 30;

/** Cererea trimisă de părintele copilului `din` către copilul cu codul dat. */
function cerere(din, cod) {
  const spre = one('SELECT * FROM students WHERE cod_prieten = ? AND active = 1', normalCod(cod));
  if (!spre || !inFamilie(spre.id)) return { eroare: 'Nu am găsit niciun copil cu acest cod. Verificați codul cu părintele celuilalt copil.', negasit: true };
  if (spre.id === din.id) return { eroare: 'Acesta este codul copilului dumneavoastră.' };
  if (suntPrieteni(din.id, spre.id)) return { eroare: `${din.first_name} și ${spre.first_name} sunt deja prieteni.` };
  if (prieteni(din.id).length >= MAX_PRIETENI) return { eroare: `Cel mult ${MAX_PRIETENI} de prieteni.` };
  // dacă celălalt părinte trimisese deja o cerere, o acceptăm direct
  const invers = one("SELECT * FROM prietenii WHERE din = ? AND spre = ? AND stare = 'cerere'", spre.id, din.id);
  if (invers) {
    run("UPDATE prietenii SET stare = 'prieteni' WHERE id = ?", invers.id);
    return { prieteni: true, copil: public_(spre) };
  }
  // părinții aceluiași copil (frați): prieteni direct
  const comuni = parintii(din.id).some((p) => parintii(spre.id).some((q) => q.id === p.id));
  run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, ?) ON CONFLICT (din, spre) DO NOTHING", din.id, spre.id, comuni ? 'prieteni' : 'cerere');
  if (!comuni)
    for (const p of parintii(spre.id))
      require('./push').laParinte(p.id, { title: `👫 Cerere de prietenie pentru ${spre.first_name}`, body: `${din.first_name} vrea să fie prieten${din.gender === 'F' ? 'ă' : ''} cu ${spre.first_name} în aplicație. Intrați în zona părintelui ca să aprobați.`, tag: `prieten-${spre.id}` }).catch(() => {});
  // până aprobă celălalt părinte, aflăm doar prenumele (nu nivelul, ținuta sau alte date)
  return { prieteni: comuni, trimisa: !comuni, copil: comuni ? public_(spre) : { first_name: spre.first_name } };
}

/** Ce vede părintele: pentru fiecare copil al lui, codul, prietenii, cererile și colegii de clasă care au aplicația. */
function pentruParinte(parentId) {
  const copii = all('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1 ORDER BY f.created_at', parentId);
  return copii.map((c) => {
    const primite = all("SELECT s.*, p.id AS cerere_id FROM prietenii p JOIN students s ON s.id = p.din WHERE p.spre = ? AND p.stare = 'cerere' AND s.active = 1", c.id);
    const trimise = all("SELECT s.*, p.id AS cerere_id FROM prietenii p JOIN students s ON s.id = p.spre WHERE p.din = ? AND p.stare = 'cerere' AND s.active = 1", c.id);
    const legati = new Set([c.id, ...prieteni(c.id).map((x) => x.id), ...primite.map((x) => x.id), ...trimise.map((x) => x.id)]);
    const colegi = c.class_id
      ? all('SELECT DISTINCT s.* FROM students s JOIN family_children f ON f.student_id = s.id WHERE s.class_id = ? AND s.active = 1', c.class_id).filter((x) => !legati.has(x.id))
      : [];
    return {
      id: c.id,
      first_name: c.first_name,
      gender: c.gender,
      level: withProgress(c).level,
      cod: codPrieten(c),
      prieteni: prieteni(c.id).map(public_),
      primite: primite.map((x) => ({ cerere: x.cerere_id, ...public_(x) })),
      trimise: trimise.map((x) => ({ cerere: x.cerere_id, ...public_(x) })),
      colegi: colegi.map((x) => ({ ...public_(x), cod: codPrieten(x) })),
    };
  });
}
const cereriNoi = (parentId) =>
  one("SELECT COUNT(*) AS n FROM prietenii p JOIN family_children f ON f.student_id = p.spre WHERE f.parent_id = ? AND p.stare = 'cerere'", parentId).n;

function raspunde(parentId, cerereId, accepta) {
  const c = one("SELECT p.* FROM prietenii p JOIN family_children f ON f.student_id = p.spre WHERE p.id = ? AND f.parent_id = ? AND p.stare = 'cerere'", cerereId, parentId);
  if (!c) return false;
  if (accepta) run("UPDATE prietenii SET stare = 'prieteni' WHERE id = ?", c.id);
  else run('DELETE FROM prietenii WHERE id = ?', c.id);
  return true;
}
/** Părintele scoate un prieten sau își retrage cererea. */
function sterge(copilId, altId) {
  run('DELETE FROM prietenii WHERE (din = ? AND spre = ?) OR (din = ? AND spre = ?)', copilId, altId, altId, copilId);
  run("DELETE FROM provocari WHERE stare IN ('propusa','acceptata') AND ((din = ? AND spre = ?) OR (din = ? AND spre = ?))", copilId, altId, altId, copilId);
}

// ---------- reacții ----------
function reactie(din, spreId, tip) {
  if (!Object.hasOwn(REACTII, String(tip))) return { eroare: 'Reacție necunoscută.' };
  if (!suntPrieteni(din.id, spreId)) return { eroare: 'Puteți trimite reacții doar prietenilor.' };
  const r = run('INSERT INTO reactii (din, spre, tip, zi) VALUES (?, ?, ?, ?) ON CONFLICT (din, spre, zi) DO NOTHING', din.id, spreId, tip, azi());
  if (!r.changes) return { eroare: 'Ai trimis deja o reacție azi acestui prieten. Mâine poți trimite alta!' };
  return { ok: true };
}

// ---------- liga săptămânală ----------
function intraInLiga(s) {
  const sapt = saptamana();
  const m = one('SELECT * FROM liga_membri WHERE saptamana = ? AND student_id = ?', sapt, s.id);
  if (m) return m;
  incheie();
  const nivel = one('SELECT liga FROM students WHERE id = ?', s.id).liga;
  const grade = F().gradeOf(s) || 0;
  let g = one(
    'SELECT g.id FROM liga_grupe g WHERE g.saptamana = ? AND g.nivel = ? AND g.grade = ? AND (SELECT COUNT(*) FROM liga_membri m WHERE m.grupa = g.id) < ? ORDER BY g.id LIMIT 1',
    sapt,
    nivel,
    grade,
    GRUPA,
  );
  const grupa = g ? g.id : Number(run('INSERT INTO liga_grupe (saptamana, nivel, grade) VALUES (?, ?, ?)', sapt, nivel, grade).lastInsertRowid);
  run('INSERT OR IGNORE INTO liga_membri (grupa, student_id, saptamana) VALUES (?, ?, ?)', grupa, s.id, sapt);
  return one('SELECT * FROM liga_membri WHERE saptamana = ? AND student_id = ?', sapt, s.id);
}

/**
 * Chemată la fiecare recompensă din aplicația pentru familii: socotește săptămâna copilului (toți copiii din aplicație)
 * și, doar dacă părintele a pornit liga, îl pune în grupa lui.
 */
function adaugaXp(s, xp, { lectie = false } = {}) {
  if (!inFamilie(s.id) || (xp <= 0 && !lectie)) return;
  const x = Math.max(0, xp);
  const l = lectie ? 1 : 0;
  run('INSERT INTO sapt_copil (student_id, saptamana, xp, lectii) VALUES (?, ?, ?, ?) ON CONFLICT (student_id, saptamana) DO UPDATE SET xp = xp + excluded.xp, lectii = lectii + excluded.lectii', s.id, saptamana(), x, l);
  if (!SC.ligaPornita(s.id)) return;
  const m = intraInLiga(s);
  run('UPDATE liga_membri SET xp = xp + ?, lectii = lectii + ? WHERE saptamana = ? AND student_id = ?', x, l, m.saptamana, s.id);
}

/** Clasamentul grupei: doar copiii care au liga pornită de părinte (cine o oprește iese din clasament). */
const clasament = (grupa) =>
  all(
    `SELECT m.*, s.first_name, s.last_name, s.gender, s.xp AS xp_total FROM liga_membri m JOIN students s ON s.id = m.student_id
     JOIN setari_copil sc ON sc.student_id = m.student_id AND sc.liga = 1 WHERE m.grupa = ? ORDER BY m.xp DESC, m.student_id`,
    grupa,
  );
const lectiiSapt = (id, sapt = saptamana()) => one('SELECT lectii, xp FROM sapt_copil WHERE saptamana = ? AND student_id = ?', sapt, id) || { lectii: 0, xp: 0 };

/** Încheie săptămânile trecute: cine urcă, cine coboară, insignele și provocările. Se poate chema oricând. */
function incheie() {
  const sapt = saptamana();
  const grupe = all('SELECT * FROM liga_grupe WHERE incheiata = 0 AND saptamana < ?', sapt);
  const provocari = all("SELECT * FROM provocari WHERE stare IN ('propusa','acceptata') AND saptamana < ?", sapt);
  if (!grupe.length && !provocari.length) return 0;
  tx(() => {
    for (const g of grupe) {
      const lista = clasament(g.id);
      const n = lista.length;
      lista.forEach((m, i) => {
        let rezultat = 'ramane';
        if (i < URCA && m.xp > 0 && g.nivel < LIGI.length - 1 && n > 1) rezultat = 'urca';
        else if (i >= n - COBOARA && n >= URCA + COBOARA && g.nivel > 0 && g.grade > FARA_COBORARE) rezultat = 'coboara';
        const nou = g.nivel + (rezultat === 'urca' ? 1 : rezultat === 'coboara' ? -1 : 0);
        run('UPDATE liga_membri SET loc = ?, rezultat = ? WHERE grupa = ? AND student_id = ?', i + 1, rezultat, g.id, m.student_id);
        run('UPDATE students SET liga = ? WHERE id = ?', nou, m.student_id);
        if (i === 0 && m.xp > 0 && n > 1) run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', m.student_id, 'liga-1', `🏆 Locul 1 în Liga ${LIGI[g.nivel].nume}`);
      });
      run('UPDATE liga_grupe SET incheiata = 1 WHERE id = ?', g.id);
    }
    for (const p of provocari) {
      if (p.stare === 'propusa') {
        run("UPDATE provocari SET stare = 'refuzata' WHERE id = ?", p.id);
        continue;
      }
      const a = lectiiSapt(p.din, p.saptamana).lectii;
      const b = lectiiSapt(p.spre, p.saptamana).lectii;
      const castigator = a === b ? null : a > b ? p.din : p.spre;
      run("UPDATE provocari SET stare = 'incheiata', castigator = ? WHERE id = ?", castigator, p.id);
      if (castigator) {
        const alt = elev(castigator === p.din ? p.spre : p.din);
        run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', castigator, 'provocare', `⚔️ A câștigat provocarea cu ${alt?.first_name || 'un prieten'}`);
      }
    }
  });
  return grupe.length + provocari.length;
}

// ---------- provocări (Premium) ----------
function provoaca(din, spreId) {
  if (!suntPrieteni(din.id, spreId)) return { eroare: 'Poți provoca doar prietenii.' };
  const sapt = saptamana();
  if (one("SELECT 1 AS x FROM provocari WHERE saptamana = ? AND stare IN ('propusa','acceptata') AND ((din = ? AND spre = ?) OR (din = ? AND spre = ?))", sapt, din.id, spreId, spreId, din.id))
    return { eroare: 'Aveți deja o provocare săptămâna aceasta.' };
  run("INSERT INTO provocari (din, spre, saptamana) VALUES (?, ?, ?) ON CONFLICT (din, spre, saptamana) DO UPDATE SET stare = 'propusa'", din.id, spreId, sapt);
  return { ok: true };
}
function raspundeProvocare(s, id, accepta) {
  const p = one("SELECT * FROM provocari WHERE id = ? AND spre = ? AND stare = 'propusa' AND saptamana = ?", id, s.id, saptamana());
  if (!p) return false;
  run('UPDATE provocari SET stare = ? WHERE id = ?', accepta ? 'acceptata' : 'refuzata', id);
  return true;
}

// ---------- ce vede copilul ----------
function pentruCopil(s, { premium }) {
  incheie();
  const sapt = saptamana();
  const zileRamase = 7 - Math.round((Date.parse(`${azi()}T12:00:00Z`) - Date.parse(`${sapt}T12:00:00Z`)) / 864e5);
  const nivel = one('SELECT liga FROM students WHERE id = ?', s.id).liga;
  const pornita = SC.ligaPornita(s.id);
  // rezultatul săptămânii trecute, arătat o singură dată (doar cu liga pornită)
  const trecut = pornita ? one('SELECT m.*, g.nivel FROM liga_membri m JOIN liga_grupe g ON g.id = m.grupa WHERE m.student_id = ? AND m.saptamana < ? AND m.rezultat IS NOT NULL AND m.vazut = 0 ORDER BY m.saptamana DESC LIMIT 1', s.id, sapt) : null;
  if (trecut) run('UPDATE liga_membri SET vazut = 1 WHERE student_id = ? AND saptamana <= ?', s.id, trecut.saptamana);
  const eu = pornita ? one('SELECT m.*, g.grade FROM liga_membri m JOIN liga_grupe g ON g.id = m.grupa WHERE m.saptamana = ? AND m.student_id = ?', sapt, s.id) : null;
  const faraCoborare = (eu ? eu.grade : F().gradeOf(s) || 0) <= FARA_COBORARE;
  const membri = eu
    ? clasament(eu.grupa).map((m, i) => ({ loc: i + 1, xp: m.xp, eu: m.student_id === s.id, ...public_({ id: m.student_id, first_name: m.first_name, last_name: m.last_name, gender: m.gender, xp: m.xp_total }) }))
    : [];
  const lista = prieteni(s.id);
  const noiDe = require('./chat').necititeDe(s.id);
  // fără ligă: recordul personal (cea mai bună săptămână de până acum) și obiectivul comun cu prietenii
  const acum = lectiiSapt(s.id, sapt);
  const best = one('SELECT saptamana, xp, lectii FROM sapt_copil WHERE student_id = ? AND saptamana < ? AND (xp > 0 OR lectii > 0) ORDER BY xp DESC, lectii DESC LIMIT 1', s.id, sapt);
  const record = { cea_mai_buna: best ? { saptamana: best.saptamana, xp: best.xp, lectii: best.lectii } : null, acum: { xp: acum.xp, lectii: acum.lectii } };
  const impreuna = { lectii: acum.lectii + lista.reduce((t, x) => t + lectiiSapt(x.id, sapt).lectii, 0), tinta: TINTA_PRIETENI * (lista.length + 1), copii: lista.length + 1 };
  const trimiseAzi = new Set(all('SELECT spre FROM reactii WHERE din = ? AND zi = ?', s.id, azi()).map((r) => r.spre));
  const primite = all('SELECT r.*, s.first_name, s.last_name, s.gender, s.xp FROM reactii r JOIN students s ON s.id = r.din WHERE r.spre = ? ORDER BY r.id DESC LIMIT 12', s.id);
  const noi = primite.filter((r) => !r.vazuta).length;
  run('UPDATE reactii SET vazuta = 1 WHERE spre = ? AND vazuta = 0', s.id);
  const prov = all(
    `SELECT * FROM provocari WHERE (din = ? OR spre = ?) AND (saptamana = ? OR (stare = 'incheiata' AND saptamana >= ?)) AND stare != 'refuzata' ORDER BY id DESC`,
    s.id,
    s.id,
    sapt,
    F().plusZile(sapt, -7),
  ).map((p) => {
    const alt = elev(p.din === s.id ? p.spre : p.din);
    return {
      id: p.id,
      eu_am_provocat: p.din === s.id,
      stare: p.stare,
      saptamana: p.saptamana,
      cu: alt ? public_(alt) : null,
      eu: p.saptamana === sapt ? lectiiSapt(s.id).lectii : null,
      el: p.saptamana === sapt && alt ? lectiiSapt(alt.id).lectii : null,
      castigat: p.stare === 'incheiata' ? (p.castigator == null ? 'egal' : p.castigator === s.id) : null,
    };
  });
  return {
    cod: codPrieten(s),
    premium,
    liga: {
      pornita,
      nivel,
      ...LIGI[nivel],
      ligi: LIGI,
      inscris: !!eu,
      zile_ramase: zileRamase,
      urca: URCA,
      coboara: faraCoborare ? 0 : COBOARA,
      fara_coborare: faraCoborare,
      membri,
      trecut: trecut ? { rezultat: trecut.rezultat, loc: trecut.loc, din: LIGI[trecut.nivel], acum: LIGI[nivel] } : null,
    },
    saptamana: F().tintaSaptamana(s.id), // doar a copilului: prietenii nu văd zilele lui
    record,
    impreuna,
    mesaje_noi: require('./chat').necitite(s.id),
    prieteni: lista.map((x) => ({ ...public_(x), mesaje_noi: noiDe[x.id] || 0, lectii: lectiiSapt(x.id, sapt).lectii, xp_sapt: lectiiSapt(x.id, sapt).xp, reactie_azi: trimiseAzi.has(x.id) })),
    reactii: REACTII,
    primite: primite.map((r) => ({ tip: r.tip, text: REACTII[r.tip], noua: !r.vazuta, cand: r.created_at, de_la: public_({ id: r.din, first_name: r.first_name, last_name: r.last_name, gender: r.gender, xp: r.xp }) })),
    reactii_noi: noi,
    provocari: prov,
    insigne: all('SELECT cod, titlu, created_at FROM insigne WHERE student_id = ? ORDER BY id DESC LIMIT 20', s.id),
  };
}
const nevazute = (studentId) =>
  require('./chat').necitite(studentId) +
  one('SELECT COUNT(*) AS n FROM reactii WHERE spre = ? AND vazuta = 0', studentId).n +
  one("SELECT COUNT(*) AS n FROM provocari WHERE spre = ? AND stare = 'propusa' AND saptamana = ?", studentId, saptamana()).n +
  require('./duel').deJucat(studentId);

/** Când doi copii se unesc (aplicație + școală), comunitatea trece la contul de la școală. */
function muta(dinId, spreId) {
  run('UPDATE OR IGNORE prietenii SET din = ? WHERE din = ?', spreId, dinId);
  run('UPDATE OR IGNORE prietenii SET spre = ? WHERE spre = ?', spreId, dinId);
  run('DELETE FROM prietenii WHERE din = ? OR spre = ? OR din = spre', dinId, dinId);
  for (const t of ['reactii', 'provocari']) {
    run(`UPDATE OR IGNORE ${t} SET din = ? WHERE din = ?`, spreId, dinId);
    run(`UPDATE OR IGNORE ${t} SET spre = ? WHERE spre = ?`, spreId, dinId);
    run(`DELETE FROM ${t} WHERE din = ? OR spre = ?`, dinId, dinId);
  }
  run('UPDATE OR IGNORE liga_membri SET student_id = ? WHERE student_id = ?', spreId, dinId);
  run('DELETE FROM liga_membri WHERE student_id = ?', dinId);
  run('UPDATE OR IGNORE sapt_copil SET student_id = ? WHERE student_id = ?', spreId, dinId);
  run('DELETE FROM sapt_copil WHERE student_id = ?', dinId);
  run('UPDATE insigne SET student_id = ? WHERE student_id = ?', spreId, dinId);
  run('UPDATE dueluri SET a = ? WHERE a = ?', spreId, dinId);
  run('UPDATE dueluri SET b = ? WHERE b = ?', spreId, dinId);
  run('UPDATE dueluri SET castigator = ? WHERE castigator = ?', spreId, dinId);
  for (const c of ['a', 'b', 'castigator']) run(`UPDATE dueluri_live SET ${c} = ? WHERE ${c} = ?`, spreId, dinId);
  run('UPDATE dueluri_parinte SET student_id = ? WHERE student_id = ?', spreId, dinId);
  for (const t of ['trasee_copii', 'trasee_copii_ture']) run(`UPDATE ${t} SET student_id = ? WHERE student_id = ?`, spreId, dinId);
  run('UPDATE OR IGNORE trasee_copii_stele SET student_id = ? WHERE student_id = ?', spreId, dinId);
  run('DELETE FROM trasee_copii_stele WHERE student_id = ?', dinId);
  run('UPDATE OR IGNORE lectie_joc SET student_id = ? WHERE student_id = ?', spreId, dinId);
  run('DELETE FROM lectie_joc WHERE student_id = ?', dinId);
  run('UPDATE mesaje SET din = ? WHERE din = ?', spreId, dinId);
  run('UPDATE mesaje SET spre = ? WHERE spre = ?', spreId, dinId);
  run('UPDATE raportari SET de_la = ? WHERE de_la = ?', spreId, dinId);
  const d = one('SELECT liga, cod_prieten FROM students WHERE id = ?', dinId);
  run('UPDATE students SET cod_prieten = NULL WHERE id = ?', dinId);
  run('UPDATE students SET liga = MAX(liga, ?), cod_prieten = COALESCE(cod_prieten, ?) WHERE id = ?', d?.liga || 0, d?.cod_prieten || null, spreId);
}

module.exports = { public_, prieteniDe: prieteni, LIGI, REACTII, URCA, COBOARA, FARA_COBORARE, TINTA_PRIETENI, GRUPA, lectiiSapt, codPrieten, cerere, pentruParinte, cereriNoi, raspunde, sterge, reactie, adaugaXp, incheie, provoaca, raspundeProvocare, pentruCopil, nevazute, suntPrieteni, muta, saptamana };
