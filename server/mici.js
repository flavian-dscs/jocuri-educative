'use strict';
// 🧸 Acasă 3–6 ani: regulile celor mici (minutele pe zi, setările alese de părinte, povestea de noapte, galeria).
// Sunt separate de cele ale școlarilor (server/familie.js, server/setari-copil.js):
// - timpul e mereu limitat (o sesiune scurtă, cu final liniștit, e parte din pedagogie, nu doar din plan):
//   gratuit 15 minute pe zi (sau 5 ori 10, dacă vrea părintele), cu Premium și 20 (implicit 20);
// - 🌙 povestea de noapte nu intră în minute: cu Premium, una în fiecare seară; în planul gratuit, una pe săptămână,
//   ca părintele să vadă ce primește cu Premium (decizia lui Flavian, 27.12.2026);
// - fără bănuți, magazin, clasamente sau chat; oferta Premium o vede doar părintele (în spatele PIN-ului).
const { db, one, run } = require('./db');
const F = require('./familie');
const Produse = require('./produse');

db.exec(`CREATE TABLE IF NOT EXISTS mici_setari (
  student_id   INTEGER PRIMARY KEY,
  minute       INTEGER,               -- NULL = implicit (15 gratuit, 20 cu Premium)
  joaca_libera INTEGER NOT NULL DEFAULT 1, -- 0 = oprită, 1 = mereu deschisă, 2 = după drumul zilei
  noapte       INTEGER NOT NULL DEFAULT 1,
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
)`);
db.exec(`CREATE TABLE IF NOT EXISTS mici_noapte (
  student_id INTEGER NOT NULL,
  zi         TEXT NOT NULL,           -- ziua (ora României) în care a ascultat povestea
  poveste    TEXT NOT NULL,
  PRIMARY KEY (student_id, zi)
)`);

const MINUTE_GRATUIT = [5, 10, 15];
const MINUTE_PREMIUM = [5, 10, 15, 20];
const IMPLICIT = { gratuit: 15, premium: 20 };
// 🎈 joaca liberă (căsuțele): oprită, mereu deschisă (implicit) sau deschisă după ▶ drumul zilei (cerut de Flavian, 30.12.2026).
// La cei mici nu are minute separate: tot timpul zilei e deja scurt (15–20 de minute).
const JOACA_MOD = ['oprita', 'mereu', 'dupa_drum'];

function setari(studentId) {
  const r = one('SELECT minute, joaca_libera, noapte FROM mici_setari WHERE student_id = ?', studentId);
  const mod = JOACA_MOD[r ? r.joaca_libera : 1] || 'mereu';
  return { minute: r?.minute ?? null, joaca_libera: mod !== 'oprita', joaca_mod: mod, noapte: r ? !!r.noapte : true };
}
/** Minutele de azi: alegerea părintelui, dacă e permisă de plan; altfel cele implicite. */
function minute(studentId, prem = F.premiumCopil(studentId)) {
  const ales = setari(studentId).minute;
  const voie = prem ? MINUTE_PREMIUM : MINUTE_GRATUIT;
  if (ales != null && voie.includes(ales)) return ales;
  return prem ? IMPLICIT.premium : IMPLICIT.gratuit; // de exemplu: a ales 20 cu Premium, iar Premium s-a terminat
}
function ramas(studentId, prem) {
  if (require('./setari-copil').noapte(studentId)) return 0; // 🌙 ora de culcare: rămâne doar povestea de noapte
  return Math.max(0, minute(studentId, prem) * 60 - F.timpAzi(studentId));
}

// ---------- povestea de noapte
/** Luni ca început de săptămână (ora României): „2026-12-28”. */
function luniDin(zi) {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
function noapte(studentId, prem = F.premiumCopil(studentId)) {
  const azi = F.ziRo();
  if (!setari(studentId).noapte) return { pornita: false, poate: false, motiv: 'oprita' };
  const aziAscultata = one('SELECT poveste FROM mici_noapte WHERE student_id = ? AND zi = ?', studentId, azi)?.poveste || null;
  if (prem) return { pornita: true, poate: true, azi: aziAscultata, motiv: 'premium' };
  const sapt = one('SELECT zi, poveste FROM mici_noapte WHERE student_id = ? AND zi >= ? ORDER BY zi LIMIT 1', studentId, luniDin(azi));
  // în planul gratuit: una pe săptămână (aceeași seară o poate relua, dacă a adormit greu)
  return { pornita: true, poate: !sapt || sapt.zi === azi, azi: aziAscultata, motiv: !sapt || sapt.zi === azi ? 'saptamana' : 'folosita' };
}
function ascultaNoapte(studentId, poveste) {
  const n = noapte(studentId);
  if (!n.poate) return n;
  run('INSERT INTO mici_noapte (student_id, zi, poveste) VALUES (?, ?, ?) ON CONFLICT (student_id, zi) DO UPDATE SET poveste = excluded.poveste', studentId, F.ziRo(), String(poveste).slice(0, 40));
  return noapte(studentId);
}
/** Poveștile ascultate (cele mai noi întâi), ca aplicația să nu repete aceeași poveste prea des. */
const ascultate = (studentId) => require('./db').all('SELECT poveste FROM mici_noapte WHERE student_id = ? ORDER BY zi DESC LIMIT 60', studentId).map((r) => r.poveste);

// ---------- ce primește pagina /mici
function stare(s) {
  const prem = F.premiumCopil(s.id);
  return {
    deschis: Produse.pornit('acasa_mici'),
    varsta: s.varsta,
    premium: !!prem,
    minute: minute(s.id, prem),
    ramas: ramas(s.id, prem),
    culcare: !!require('./setari-copil').noapte(s.id),
    setari: setari(s.id),
    noapte: noapte(s.id, prem),
    ascultate: ascultate(s.id),
    minute_voie: prem ? MINUTE_PREMIUM : MINUTE_GRATUIT,
    poienita: { noi: require('./poienita').noi(s.id) }, // 🌼 lucruri noi în poieniță, nevăzute încă (butonul strălucește)
    gradinita: require('./azi-la-gradinita').pentruCopil(s.id), // 🌉 doar tema zilei de la grupa copilului (dacă părintele a legat-o)
    gata_cp: require('./gata-cp').pornit(s.id), // 🎒 drumul „Gata pentru clasa pregătitoare”, pornit de părinte
  };
}

function salveazaSetari(s, b = {}) {
  const prem = F.premiumCopil(s.id);
  const v = setari(s.id);
  // vârsta se verifică înainte de orice scriere: o vârstă greșită nu lasă salvate nici minutele (testarea v139)
  if ('varsta' in b && !Produse.VARSTE.includes(Number(b.varsta))) throw Object.assign(new Error('Vârsta este între 3 și 6 ani.'), { status: 400 });
  if ('minute' in b) {
    const n = b.minute == null ? null : Number(b.minute);
    if (n != null && !MINUTE_PREMIUM.includes(n)) throw Object.assign(new Error('Alegeți 5, 10, 15 sau 20 de minute.'), { status: 400 });
    if (n != null && !prem && !MINUTE_GRATUIT.includes(n)) throw Object.assign(new Error('20 de minute pe zi sunt în Premium.'), { status: 403 });
    v.minute = n;
  }
  let mod = JOACA_MOD.indexOf(v.joaca_mod);
  if ('joaca_mod' in b) {
    mod = JOACA_MOD.indexOf(String(b.joaca_mod));
    if (mod < 0) throw Object.assign(new Error('Alegeți: oprită, mereu deschisă sau după drumul zilei.'), { status: 400 });
  } else if ('joaca_libera' in b) mod = b.joaca_libera ? 1 : 0;
  if ('noapte' in b) v.noapte = !!b.noapte;
  run(`INSERT INTO mici_setari (student_id, minute, joaca_libera, noapte, updated_at) VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT (student_id) DO UPDATE SET minute = excluded.minute, joaca_libera = excluded.joaca_libera, noapte = excluded.noapte, updated_at = excluded.updated_at`,
  s.id, v.minute, mod, v.noapte ? 1 : 0);
  if ('varsta' in b) {
    const n = Number(b.varsta);
    if (!Produse.VARSTE.includes(n)) throw Object.assign(new Error('Vârsta este între 3 și 6 ani.'), { status: 400 });
    if (n !== s.varsta) run('UPDATE students SET varsta = ?, profil_la = ? WHERE id = ?', n, F.ziRo(), s.id); // 🌱 vezi crestere-copil.js
  }
  return setari(s.id);
}

// ---------- 🧱 construcțiile din Atelierul de construit (ca date, nu ca poze: piesele, pozițiile, culorile)
db.exec(`CREATE TABLE IF NOT EXISTS mici_constructii (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  date_json  TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);
db.exec('CREATE INDEX IF NOT EXISTS idx_mici_constructii_copil ON mici_constructii(student_id, id)');
const A = require('../public/js/mici/atelier-date.mjs');
/** Animalele din 📒 Albumul copilului care se pot muta într-o casă construită (id, emoji, numele rostit, sunetul). */
function locatari(studentId) {
  return require('./poienita').poienita(studentId).elemente.filter((e) => A.poateLocui(e))
    .map((e) => ({ id: e.id, emoji: e.emoji, nume: e.nume, sunet: e.sunet, eticheta: e.eticheta }));
}
/** Animalul rămâne doar dacă e al copilului (din album) și construcția e o casă. */
function verificaLocatar(studentId, d, lista = null) {
  if (!d.animal) return null;
  const l = (lista || locatari(studentId)).find((e) => e.id === d.animal);
  if (!l || !A.eCasa(d)) delete d.animal;
  return l && d.animal ? l : null;
}
function constructii(studentId) {
  const randuri = require('./db').all('SELECT id, date_json, created_at FROM mici_constructii WHERE student_id = ? ORDER BY id DESC', studentId);
  const lista = randuri.some((r) => r.date_json.includes('"animal"')) ? locatari(studentId) : [];
  return randuri.map((r) => {
    const date = JSON.parse(r.date_json);
    const locatar = date.animal ? lista.find((e) => e.id === date.animal) || null : null;
    return { id: r.id, date, created_at: r.created_at, ...(locatar ? { locatar } : {}) };
  });
}
/** Păstrează o construcție; galeria ține cele mai noi MAX_SALVATE (cea mai veche iese singură, fără să-l întrebăm pe copil). */
function pastreazaConstructie(studentId, date) {
  const d = A.curataConstructie(date);
  if (!d) throw Object.assign(new Error('Construcția nu a putut fi citită.'), { status: 400 });
  verificaLocatar(studentId, d);
  const json = JSON.stringify(d);
  if (json.length > 12000) throw Object.assign(new Error('Construcția este prea mare.'), { status: 413 });
  const id = Number(run('INSERT INTO mici_constructii (student_id, date_json) VALUES (?, ?)', studentId, json).lastInsertRowid);
  run(`DELETE FROM mici_constructii WHERE student_id = ? AND id NOT IN (SELECT id FROM mici_constructii WHERE student_id = ? ORDER BY id DESC LIMIT ${A.MAX_SALVATE})`, studentId, studentId);
  return id;
}
/** 🐾 Animalul din album se mută în casa construită (animal = null: casa rămâne goală). */
function mutaLocatar(studentId, id, animal) {
  const r = one('SELECT date_json FROM mici_constructii WHERE id = ? AND student_id = ?', Number(id), studentId);
  if (!r) throw Object.assign(new Error('Construcția nu mai există.'), { status: 404 });
  const d = JSON.parse(r.date_json);
  if (!A.eCasa(d)) throw Object.assign(new Error('Construcția nu este încă o casă.'), { status: 400 });
  let locatar = null;
  if (animal == null || animal === '') delete d.animal;
  else {
    locatar = locatari(studentId).find((e) => e.id === String(animal));
    if (!locatar) throw Object.assign(new Error('Animalul nu este în albumul copilului.'), { status: 400 });
    d.animal = locatar.id;
  }
  run('UPDATE mici_constructii SET date_json = ? WHERE id = ? AND student_id = ?', JSON.stringify(d), Number(id), studentId);
  return { id: Number(id), locatar };
}
const stergeConstructie = (studentId, id) => run('DELETE FROM mici_constructii WHERE id = ? AND student_id = ?', Number(id), studentId).changes > 0;

module.exports = { constructii, locatari, pastreazaConstructie, mutaLocatar, stergeConstructie, MINUTE_GRATUIT, MINUTE_PREMIUM, IMPLICIT, setari, minute, ramas, noapte, ascultaNoapte, stare, salveazaSetari, luniDin };
