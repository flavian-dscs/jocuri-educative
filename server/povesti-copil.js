'use strict';
// Poveștile citite acasă (cititorul de povești din aplicația familiei):
//  - „cărți” cu întrebări după: steluțe după răspunsuri (3 = toate corecte, 2 = cel puțin două treimi, 1 = măcar unul);
//    bănuți doar pentru steluțele noi ale unei cărți (o carte dă cel mult 3 × BANUTI_STEA), cel mult BANUTI_ZI pe zi;
//    XP pentru răspunsurile corecte, ca la lecții (și în săptămâna copilului);
//  - „noapte”: poveștile de noapte bună, pornite de părinte; doar se țin minte (fără bănuți, fără întrebări).
// Răspunsurile nu stau pe server (cărțile sunt în aplicație), de aceea răsplata e mică și are plafon pe zi.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

const BANUTI_STEA = 3;
const BANUTI_ZI = 30;

db.exec(`CREATE TABLE IF NOT EXISTS povesti_copil (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  poveste     TEXT NOT NULL,
  fel         TEXT NOT NULL DEFAULT 'carte',   -- 'carte' | 'noapte'
  stele       INTEGER NOT NULL DEFAULT 0,
  corecte     INTEGER NOT NULL DEFAULT 0,
  total       INTEGER NOT NULL DEFAULT 0,
  citiri      INTEGER NOT NULL DEFAULT 0,
  prima_la    TEXT NOT NULL DEFAULT (datetime('now')),
  ultima_la   TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, poveste)
)`);
db.exec(`CREATE TABLE IF NOT EXISTS povesti_zi (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,
  banuti      INTEGER NOT NULL DEFAULT 0,
  citite      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
)`);

const steleDin = (corecte, total) => (!total ? 1 : corecte >= total ? 3 : corecte * 3 >= total * 2 ? 2 : corecte ? 1 : 0);

/** Ce a citit copilul: { carti: { id: { stele, citiri } }, noapte: { id: citiri }, azi: { banuti, citite } }. */
function stare(s) {
  const carti = {};
  const noapte = {};
  for (const r of all('SELECT poveste, fel, stele, citiri FROM povesti_copil WHERE student_id = ?', s.id)) {
    if (r.fel === 'noapte') noapte[r.poveste] = r.citiri;
    else carti[r.poveste] = { stele: r.stele, citiri: r.citiri };
  }
  const azi = one('SELECT banuti, citite FROM povesti_zi WHERE student_id = ? AND zi = ?', s.id, F.ziRo()) || { banuti: 0, citite: 0 };
  return { carti, noapte, azi, banuti_zi: BANUTI_ZI };
}

/** O poveste terminată. body: { poveste, fel, corecte, total }. */
function citita(s, body = {}) {
  const poveste = String(body.poveste || '');
  if (!/^[\w-]{1,40}$/.test(poveste)) throw new HttpError(400, 'Povestea nu e bună.');
  const fel = body.fel === 'noapte' ? 'noapte' : 'carte';
  const total = Math.max(0, Math.min(8, Math.floor(Number(body.total) || 0)));
  const corecte = Math.max(0, Math.min(total, Math.floor(Number(body.corecte) || 0)));
  const zi = F.ziRo();
  const inainte = one('SELECT stele FROM povesti_copil WHERE student_id = ? AND poveste = ?', s.id, poveste)?.stele || 0;
  const stele = fel === 'noapte' ? 0 : steleDin(corecte, total);
  run(
    `INSERT INTO povesti_copil (student_id, poveste, fel, stele, corecte, total, citiri) VALUES (?, ?, ?, ?, ?, ?, 1)
     ON CONFLICT (student_id, poveste) DO UPDATE SET stele = MAX(stele, excluded.stele), corecte = MAX(corecte, excluded.corecte),
       total = excluded.total, citiri = citiri + 1, ultima_la = datetime('now')`,
    s.id, poveste, fel, stele, corecte, total,
  );
  run('INSERT INTO povesti_zi (student_id, zi, citite) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET citite = citite + 1', s.id, zi);
  if (fel === 'noapte') return { stele: 0, stele_noi: 0, banuti: 0, xp: 0, noapte: require('./setari-copil').povesteNoapte(s.id) };
  const azi = one('SELECT banuti FROM povesti_zi WHERE student_id = ? AND zi = ?', s.id, zi).banuti;
  const stele_noi = Math.max(0, stele - inainte);
  const banuti = Math.min(stele_noi * BANUTI_STEA, Math.max(0, BANUTI_ZI - azi));
  if (banuti) {
    run('UPDATE students SET coins = coins + ? WHERE id = ?', banuti, s.id);
    run('UPDATE povesti_zi SET banuti = banuti + ? WHERE student_id = ? AND zi = ?', banuti, s.id, zi);
  }
  const r = corecte ? F.rasplata(s, corecte, false) : { xp: 0, levelUp: false, level: null };
  F.ziActiva?.(s.id);
  return { stele: Math.max(stele, inainte), stele_noi, banuti, xp: r.xp, levelUp: r.levelUp, level: r.level, plafon: banuti < stele_noi * BANUTI_STEA };
}

// ✍️ „Scriem”: o literă scrisă bine (cel puțin 2 steluțe) dă un bănuț prima dată, cel mult SCRIEM_ZI pe zi
const SCRIEM_ZI = 10;
db.exec(`CREATE TABLE IF NOT EXISTS scriem_copil (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  setul       TEXT NOT NULL,
  litera      TEXT NOT NULL,
  stele       INTEGER NOT NULL DEFAULT 0,
  ori         INTEGER NOT NULL DEFAULT 0,
  zi          TEXT,
  PRIMARY KEY (student_id, setul, litera)
)`);
function scris(s, body = {}) {
  const setul = ['mari', 'mici', 'cifre', 'mana', 'cursiv'].includes(body.set) ? body.set : 'mari';
  const litera = String(body.litera || '').slice(0, 3);
  if (!litera || !/^[\p{L}\p{N}]{1,3}$/u.test(litera)) throw new HttpError(400, 'Litera nu e bună.');
  const stele = Math.max(0, Math.min(3, Math.floor(Number(body.scor ?? body.stele) || 0)));
  const zi = F.ziRo();
  const inainte = one('SELECT stele FROM scriem_copil WHERE student_id = ? AND setul = ? AND litera = ?', s.id, setul, litera)?.stele || 0;
  run(
    `INSERT INTO scriem_copil (student_id, setul, litera, stele, ori, zi) VALUES (?, ?, ?, ?, 1, ?)
     ON CONFLICT (student_id, setul, litera) DO UPDATE SET stele = MAX(stele, excluded.stele), ori = ori + 1, zi = excluded.zi`,
    s.id, setul, litera, stele, zi,
  );
  const azi = one("SELECT COUNT(*) AS n FROM scriem_copil WHERE student_id = ? AND zi = ? AND stele >= 2 AND ori >= 1", s.id, zi)?.n || 0;
  const banuti = stele >= 2 && inainte < 2 && azi <= SCRIEM_ZI ? 1 : 0;
  if (banuti) run('UPDATE students SET coins = coins + ? WHERE id = ?', banuti, s.id);
  F.ziActiva(s.id);
  return { stele: Math.max(stele, inainte), banuti };
}

/** Pentru raportul părintelui: câte povești a citit între două zile (inclusiv). */
function pentruParinte(studentId, de, pana) {
  // ultima_la e în UTC: luăm o zi în plus înainte și filtrăm după ziua din România
  const rows = all('SELECT fel, stele, ultima_la FROM povesti_copil WHERE student_id = ? AND date(ultima_la) BETWEEN ? AND ?', studentId, F.plusZile(de, -1), pana)
    .filter((r) => { const z = F.ziRoDin(r.ultima_la); return z >= de && z <= pana; });
  return { citite: rows.length, noapte: rows.filter((r) => r.fel === 'noapte').length, trei_stele: rows.filter((r) => r.fel === 'carte' && r.stele === 3).length };
}

module.exports = { stare, citita, scris, pentruParinte, steleDin, BANUTI_STEA, BANUTI_ZI };
