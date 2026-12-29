'use strict';
// Lumea Cuburilor: fiecare copil are o insulă din cuburi (24 × 24, 16 înălțime).
// Cuburile se câștigă la „Mină”, răspunzând corect la întrebări de Mate și Română (verificate pe server),
// într-o ordine fixă, știută dinainte (fără noroc și fără bonus de viteză/serie), sau se cumpără cu bănuți
// în magazinul de cuburi. Bănuții 💰 sunt singura monedă pe care o vede copilul; cuburile sunt material de construcție.
// Când copilul salvează, serverul verifică diferența: nu poți pune mai multe cuburi decât ai.
// 📜 Provocările (60, pe 6 insule) și planurile prietenilor se verifică aici, pe insula salvată, cu regulile din
// `public/js/lume-reguli.mjs` (aceleași ca pe telefon), în locul de construit ales de copil.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');
const P = require('./lume-provocari');
const R = require('../public/js/lume-reguli.mjs');

// 📜 locul de construit al provocării începute (unul pe copil): colțul, mărimea și unde era pământul în fiecare coloană
db.exec(`CREATE TABLE IF NOT EXISTS lume_zona (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  tinta      TEXT NOT NULL,             -- 'p:<provocare>', 'plan:<id>' sau 'nou' (planul meu, în lucru)
  x INTEGER NOT NULL, z INTEGER NOT NULL, w INTEGER NOT NULL, d INTEGER NOT NULL,
  baza       TEXT NOT NULL              -- JSON: primul loc liber din fiecare coloană (w × d)
)`);
// 📜 „Planul meu”: planurile trimise prietenilor aprobați (o construcție mică + o regulă aleasă din listă, fără text)
db.exec(`CREATE TABLE IF NOT EXISTS lume_planuri (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  autor_id   INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  pentru_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  icon       TEXT NOT NULL,
  celule     TEXT NOT NULL,             -- JSON [[x, y, z, cub]]
  reguli     TEXT NOT NULL,             -- JSON, din public/js/lume-reguli.mjs
  zi         TEXT NOT NULL,
  construit  INTEGER NOT NULL DEFAULT 0,
  rasplata_zi TEXT                      -- ziua în care prietenul a primit bănuțul pentru plan
)`);
db.exec('CREATE INDEX IF NOT EXISTS lume_planuri_pentru ON lume_planuri (pentru_id)');
db.exec('CREATE INDEX IF NOT EXISTS lume_planuri_autor ON lume_planuri (autor_id)');

const X = 24;
const Z = 24;
const Y = 16;
const N = X * Y * Z;
// id: [cheie, nume]
const BLOCURI = [
  null,
  ['iarba', 'Iarbă'], ['pamant', 'Pământ'], ['piatra', 'Piatră'], ['nisip', 'Nisip'], ['lemn', 'Trunchi'],
  ['frunze', 'Frunze'], ['scanduri', 'Scânduri'], ['caramida', 'Cărămidă'], ['sticla', 'Sticlă'], ['apa', 'Apă'],
  ['zapada', 'Zăpadă'], ['lana-rosie', 'Lână roșie'], ['lana-galbena', 'Lână galbenă'], ['lana-albastra', 'Lână albastră'],
  ['aur', 'Aur'], ['diamant', 'Diamant'], ['lampa', 'Lampă'],
  // cuburile speciale: trambulina (sari sus), ușa (se deschide singură când treci), florile (pe iarbă)
  ['trambulina', 'Trambulină'], ['usa', 'Ușă'], ['flori', 'Flori'],
];
const MAX_ID = BLOCURI.length - 1;
const AUR = 15;
const DIAMANT = 16;
// ce sapi la mină, în ordine (se reia de la capăt); la fiecare al 10-lea răspuns bun: aur, la al 20-lea: diamant
const ORDINE = [2, 7, 3, 5, 4, 8, 9, 6, 1, 12, 13, 14, 11, 10, 17, 20, 18, 19];
const PE_RASPUNS = 3; // câte cuburi primești la un răspuns corect
const EFORT = 1; // cub în plus când răspunzi bine la o întrebare la care greșiseși mai devreme
// magazinul de cuburi: 1 bănuț = 3 cuburi obișnuite sau 1 cub de aur / diamant
const MAGAZIN = { pret: 1, cuburi: 3, pretioase: 1, max_pachete: 10 };
const MAX_ZI = { gratuit: 15, premium: 80 }; // răspunsuri corecte care aduc cuburi, pe zi
const START = { 2: 10, 7: 12, 9: 6, 12: 4, 13: 4, 14: 4 }; // cuburile unui copil nou (cele 3 culori: steagul, fracțiile)

const idx = (x, y, z) => x + z * X + y * X * Z;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Insula de început: iarbă, pământ, piatră, plajă, apă în jur și un copac. */
function genereaza(seed) {
  const r = rng(seed * 2654435761);
  const b = new Uint8Array(N);
  const cx = X / 2 - 0.5;
  const cz = Z / 2 - 0.5;
  const raza = 8.5;
  const o1 = r() * 6.28;
  const o2 = r() * 6.28;
  for (let x = 0; x < X; x++)
    for (let z = 0; z < Z; z++) {
      const dx = x - cx;
      const dz = z - cz;
      const a = Math.atan2(dz, dx);
      const rr = raza + 1.4 * Math.sin(a * 3 + o1) + 0.8 * Math.sin(a * 5 + o2);
      const d = Math.hypot(dx, dz);
      b[idx(x, 0, z)] = 3;
      if (d > rr) {
        b[idx(x, 1, z)] = 10;
        continue;
      }
      const h = Math.max(2, Math.round(2 + 3 * (1 - d / rr) + 0.6 * Math.sin(x * 0.7 + o1) * Math.cos(z * 0.6 + o2)));
      for (let y = 1; y <= h; y++) b[idx(x, y, z)] = y === h ? (d > rr - 1.6 ? 4 : 1) : y >= h - 2 ? 2 : 3;
    }
  // un copac aproape de mijloc
  const tx = Math.round(cx + 2);
  const tz = Math.round(cz - 2);
  let top = 1;
  while (top < Y - 1 && b[idx(tx, top + 1, tz)]) top++;
  for (let k = 1; k <= 3; k++) b[idx(tx, top + k, tz)] = 5;
  for (let dx = -2; dx <= 2; dx++)
    for (let dz = -2; dz <= 2; dz++)
      for (let dy = 3; dy <= 5; dy++) {
        if (Math.abs(dx) + Math.abs(dz) + (dy - 3) > 3) continue;
        const y = top + dy;
        if (y < Y && !b[idx(tx + dx, y, tz + dz)]) b[idx(tx + dx, y, tz + dz)] = 6;
      }
  return b;
}

const numara = (b) => {
  const c = new Array(MAX_ID + 1).fill(0);
  for (const v of b) c[v]++;
  return c;
};
const inventarDe = (row) => {
  try {
    return JSON.parse(row.inventar || '{}');
  } catch {
    return {};
  }
};

function lumea(s) {
  let row = one('SELECT * FROM lumi WHERE student_id = ?', s.id);
  if (!row) {
    run('INSERT OR IGNORE INTO lumi (student_id, blocuri, inventar) VALUES (?, ?, ?)', s.id, Buffer.from(genereaza(s.id)).toString('base64'), JSON.stringify(START));
    row = one('SELECT * FROM lumi WHERE student_id = ?', s.id);
  }
  return row;
}
const minaAzi = (row) => (row.mina_zi === F.ziRo() ? row.mina_n : 0);
const maxZi = (s) => (F.premiumCopil(s.id) ? MAX_ZI.premium : MAX_ZI.gratuit);

function pentruCopil(s) {
  const row = lumea(s);
  const G = require('./garderoba');
  const C = require('./comunitate');
  const prieteni = C.prieteniDe(s.id).map((p) => ({ ...C.public_(p), are_lume: !!one('SELECT 1 AS x FROM lumi WHERE student_id = ?', p.id) }));
  return {
    marime: { X, Y, Z },
    blocuri: row.blocuri,
    tipuri: BLOCURI.map((b, i) => (b ? { id: i, cheie: b[0], nume: b[1] } : null)).filter(Boolean),
    inventar: inventarDe(row),
    inimi: row.inimi,
    mina: { azi: minaAzi(row), max: maxZi(s), premium_max: MAX_ZI.premium, pe_raspuns: PE_RASPUNS, efort: EFORT, ...urmatorul(row) },
    bani: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins || 0,
    magazin: { pret: MAGAZIN.pret, cuburi: MAGAZIN.cuburi, pretioase: MAGAZIN.pretioase, max_pachete: MAGAZIN.max_pachete },
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: G.tinutaDe(s), animal: require('./animale').companion(s) },
    prieteni,
    provocari: { insule: P.INSULE, lista: P.pentruTelefon(), facute: provocariDe(row), zona: zonaPublica(s.id), planuri: planuriDe(s) },
    comoara: comoaraAzi(s, row),
  };
}

// ---------- 📜 provocările de construcție ----------
const provocariDe = (row) => {
  try {
    return JSON.parse(row.provocari || '{}');
  } catch {
    return {};
  }
};
// Locul de construit: copilul (telefonul) alege colțul, serverul ține minte unde era pământul în fiecare coloană.
// Construcția = tot ce e pus deasupra pământului de atunci, în acel loc; înălțimile se numără de la pământ.
const PLAN_NOU = { w: 6, d: 6, h: 6 }; // locul pentru „Planul meu”
const PLAN_MAX = 40; // cuburi într-un plan
const PLAN_ZI = 10; // planuri trimise pe zi
const PLAN_BANI = 1; // bănuțul pentru planul unui prieten (o dată pe plan)
const PLAN_BANI_ZI = 2; // câte planuri ale prietenilor aduc bănuți pe zi (să nu fie o fabrică de bănuți)

const zonaRow = (id) => one('SELECT * FROM lume_zona WHERE student_id = ?', id);
function zonaPublica(id) {
  const z = zonaRow(id);
  if (!z) return null;
  return { tinta: z.tinta, x: z.x, z: z.z, w: z.w, d: z.d, baza: JSON.parse(z.baza) };
}
/** Cuburile din locul de construit, cu y numărat de la pământul din fiecare coloană. */
function celuleZona(b, z) {
  const baza = typeof z.baza === 'string' ? JSON.parse(z.baza) : z.baza;
  const out = [];
  for (let dz = 0; dz < z.d; dz++)
    for (let dx = 0; dx < z.w; dx++) {
      const jos = baza[dx + dz * z.w];
      for (let y = jos; y < Y; y++) {
        const v = b[idx(z.x + dx, y, z.z + dz)];
        if (v) out.push([dx, y - jos, dz, v]);
      }
    }
  return out;
}
/** Planul unui prieten: doar pentru cel care l-a primit sau l-a făcut, și doar cât sunt prieteni (altfel: 404). */
function planul(s, pid, { doarPrimit = false } = {}) {
  const C = require('./comunitate');
  const p = one('SELECT * FROM lume_planuri WHERE id = ?', Number(pid));
  const eAl = p && (p.pentru_id === s.id || (!doarPrimit && p.autor_id === s.id));
  if (!eAl || !C.suntPrieteni(p.autor_id, p.pentru_id)) throw new HttpError(404, 'Planul nu există.');
  return p;
}
const reguliDin = (p) => JSON.parse(p.reguli);

/** Copilul alege locul de construit pentru o provocare (`id`), pentru planul unui prieten (`plan`) sau pentru planul lui (`nou`). */
function zona(s, { id, plan, nou, x, z, w, d } = {}) {
  let tinta;
  let m;
  if (nou) {
    tinta = 'nou';
    m = PLAN_NOU;
  } else if (plan != null) {
    const p = planul(s, plan, { doarPrimit: true });
    tinta = `plan:${p.id}`;
    m = P.zonaPentru(JSON.parse(p.celule));
  } else {
    const p = P.DEF.get(String(id || ''));
    if (!p) throw new HttpError(400, 'Provocare necunoscută.');
    tinta = `p:${p.id}`;
    m = p.zona;
  }
  const [ax, az] = [x, z].map((n) => Math.floor(Number(n)));
  if (![ax, az].every(Number.isFinite)) throw new HttpError(400, 'Locul lipsește.');
  // locul se poate și roti (lățimea cu adâncimea)
  const [lw, ld] = Number(w) === m.d && Number(d) === m.w ? [m.d, m.w] : [m.w, m.d];
  if (ax < 0 || az < 0 || ax + lw > X || az + ld > Z) throw new HttpError(400, 'Locul iese din insulă.');
  const b = Buffer.from(lumea(s).blocuri, 'base64');
  const baza = [];
  for (let dz = 0; dz < ld; dz++)
    for (let dx = 0; dx < lw; dx++) {
      let y = Y - 1;
      while (y > 0 && !b[idx(ax + dx, y, az + dz)]) y--;
      baza.push(y + 1);
    }
  if (Math.max(...baza) + m.h > Y) throw new HttpError(409, 'Aici nu e destul loc în sus. Alege alt loc! 🔄');
  run('INSERT INTO lume_zona (student_id, tinta, x, z, w, d, baza) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (student_id) DO UPDATE SET tinta = excluded.tinta, x = excluded.x, z = excluded.z, w = excluded.w, d = excluded.d, baza = excluded.baza',
    s.id, tinta, ax, az, lw, ld, JSON.stringify(baza));
  return { zona: zonaPublica(s.id) };
}
function renunta(s) {
  run('DELETE FROM lume_zona WHERE student_id = ?', s.id);
  return { zona: null };
}
const bani = (s) => one('SELECT coins FROM students WHERE id = ?', s.id).coins;
/** Ce lipsește: prima regulă care nu e respectată, ca text pentru copil. */
function ceLipseste(rez) {
  const r = rez.find((x) => !x.ok);
  return `Mai e puțin! Încă nu e: ${r.text}${r.acum != null && r.acum !== '' ? ` (acum: ${r.acum})` : ''}. 🧱`;
}

/** Copilul a terminat: serverul verifică regulile pe insula salvată și dă recompensa (o singură dată pe provocare). */
function provocare(s, { id, plan } = {}) {
  if (plan != null) return planConstruit(s, plan);
  const p = P.DEF.get(String(id || ''));
  if (!p) throw new HttpError(400, 'Provocare necunoscută.');
  const z = zonaRow(s.id);
  if (!z || z.tinta !== `p:${p.id}`) throw new HttpError(409, 'Alege întâi locul de construit pentru provocarea asta. 📜');
  const row = lumea(s);
  const c = celuleZona(Buffer.from(row.blocuri, 'base64'), z);
  const rez = R.verifica(p.reguli, c);
  if (!c.length || !rez.every((x) => x.ok)) throw new HttpError(409, c.length ? ceLipseste(rez) : 'Încă nu ai pus niciun cub în locul de construit. 🧱');
  const facute = provocariDe(row);
  const inv = inventarDe(row);
  const deja = !!facute[p.id];
  // ⭐ a doua stea: aceleași reguli, cu cel mult atâtea cuburi
  const steaAcum = !!p.stea && c.length <= p.stea;
  const steaNoua = steaAcum && !facute[p.id]?.stea;
  facute[p.id] = { ...(facute[p.id] || {}), zi: facute[p.id]?.zi || F.ziRo(), x: z.x, z: z.z, ...(steaAcum || facute[p.id]?.stea ? { stea: 1 } : {}) };
  let baniPrimiti = 0;
  if (!deja) {
    for (const [t, n] of Object.entries(p.premiu.cuburi || {})) inv[t] = (inv[t] || 0) + n;
    baniPrimiti += p.premiu.bani || 0;
  }
  if (steaNoua) baniPrimiti += 1;
  run("UPDATE lumi SET provocari = ?, inventar = ?, updated_at = datetime('now') WHERE student_id = ?", JSON.stringify(facute), JSON.stringify(inv), s.id);
  if (baniPrimiti) run('UPDATE students SET coins = coins + ? WHERE id = ?', baniPrimiti, s.id);
  renunta(s);
  const cuburi = deja ? [] : Object.entries(p.premiu.cuburi || {}).map(([t, n]) => ({ id: Number(t), nume: BLOCURI[t][1], n }));
  return {
    deja,
    n: c.length,
    premiu: deja && !steaNoua ? null : { bani: baniPrimiti, cuburi, animale: deja ? [] : p.animale || [] },
    stea: p.stea ? { max: p.stea, acum: steaAcum, noua: steaNoua, are: !!facute[p.id].stea } : null,
    inventar: inv,
    bani: bani(s),
    facute,
  };
}

// ---------- 📜 „Planul meu”: planuri pentru prietenii aprobați ----------
function planuriDe(s) {
  const C = require('./comunitate');
  const prieteni = new Map(C.prieteniDe(s.id).map((p) => [p.id, p]));
  const primite = all('SELECT * FROM lume_planuri WHERE pentru_id = ? ORDER BY id DESC LIMIT 40', s.id)
    .filter((p) => prieteni.has(p.autor_id))
    .map((p) => ({ id: p.id, icon: p.icon, de_la: C.public_(prieteni.get(p.autor_id)), celule: JSON.parse(p.celule), reguli: reguliDin(p), construit: !!p.construit }));
  // la planurile trimise, copilul vede doar dacă prietenul l-a construit (fără timpi, fără clasament)
  const trimise = all('SELECT * FROM lume_planuri WHERE autor_id = ? ORDER BY id DESC LIMIT 40', s.id)
    .filter((p) => prieteni.has(p.pentru_id))
    .map((p) => ({ id: p.id, icon: p.icon, pentru: C.public_(prieteni.get(p.pentru_id)), celule: JSON.parse(p.celule), reguli: reguliDin(p), construit: !!p.construit }));
  return { primite, trimise };
}
/** Copilul trimite planul lui (ce a construit în locul „Planul meu”) unuia sau mai multor prieteni aprobați. */
function trimitePlan(s, { regula, pentru, icon } = {}) {
  const C = require('./comunitate');
  const z = zonaRow(s.id);
  if (!z || z.tinta !== 'nou') throw new HttpError(409, 'Construiește întâi planul în locul de construit. 📜');
  const c = R.normal(celuleZona(Buffer.from(lumea(s).blocuri, 'base64'), z));
  if (c.length < 2) throw new HttpError(400, 'Planul are nevoie de cel puțin 2 cuburi.');
  if (c.length > PLAN_MAX) throw new HttpError(400, `Un plan are cel mult ${PLAN_MAX} de cuburi. Fă-l mai mic!`);
  const reguli = R.reguliPlan(String(regula || ''), c);
  if (!reguli) throw new HttpError(400, 'Regula asta nu se potrivește cu planul tău. Alege alta.');
  const ids = [...new Set((Array.isArray(pentru) ? pentru : [pentru]).map(Number).filter(Number.isInteger))];
  if (!ids.length || ids.length > 5) throw new HttpError(400, 'Alege de la 1 la 5 prieteni.');
  for (const id of ids) if (id === s.id || !C.suntPrieteni(s.id, id)) throw new HttpError(404, 'Poți trimite planuri doar prietenilor.');
  const azi = one('SELECT COUNT(*) AS n FROM lume_planuri WHERE autor_id = ? AND zi = ?', s.id, F.ziRo()).n;
  if (azi + ids.length > PLAN_ZI) throw new HttpError(409, 'Ai trimis destule planuri azi. Mâine poți trimite altele! 📜');
  const ic = R.ICONURI_PLAN.includes(icon) ? icon : R.ICONURI_PLAN[0];
  for (const id of ids) run('INSERT INTO lume_planuri (autor_id, pentru_id, icon, celule, reguli, zi) VALUES (?, ?, ?, ?, ?, ?)', s.id, id, ic, JSON.stringify(c), JSON.stringify(reguli), F.ziRo());
  renunta(s);
  return { trimise: ids.length, planuri: planuriDe(s) };
}
/** Un plan (pentru cel care l-a primit sau l-a făcut). */
function unPlan(s, pid) {
  const C = require('./comunitate');
  const p = planul(s, pid);
  const alt = one('SELECT * FROM students WHERE id = ?', p.autor_id === s.id ? p.pentru_id : p.autor_id);
  return { id: p.id, icon: p.icon, al_meu: p.autor_id === s.id, cu: C.public_(alt), celule: JSON.parse(p.celule), reguli: reguliDin(p), construit: !!p.construit };
}
/** Prietenul a construit planul: serverul îl verifică; autorul vede doar „a construit planul tău ✓”. */
function planConstruit(s, pid) {
  const p = planul(s, pid, { doarPrimit: true });
  const z = zonaRow(s.id);
  if (!z || z.tinta !== `plan:${p.id}`) throw new HttpError(409, 'Alege întâi locul de construit pentru planul ăsta. 📜');
  const c = celuleZona(Buffer.from(lumea(s).blocuri, 'base64'), z);
  const rez = R.verifica(reguliDin(p), c);
  if (!c.length || !rez.every((x) => x.ok)) throw new HttpError(409, c.length ? ceLipseste(rez) : 'Încă nu ai pus niciun cub în locul de construit. 🧱');
  const deja = !!p.construit;
  let primit = 0;
  if (!deja) {
    const azi = one('SELECT COUNT(*) AS n FROM lume_planuri WHERE pentru_id = ? AND rasplata_zi = ?', s.id, F.ziRo()).n;
    if (azi < PLAN_BANI_ZI) {
      primit = PLAN_BANI;
      run('UPDATE students SET coins = coins + ? WHERE id = ?', primit, s.id);
    }
    run('UPDATE lume_planuri SET construit = 1, rasplata_zi = ? WHERE id = ?', primit ? F.ziRo() : null, p.id);
  }
  renunta(s);
  return { deja, plan: p.id, premiu: deja ? null : { bani: primit, cuburi: [], animale: [] }, bani: bani(s), inventar: inventarDe(lumea(s)), planuri: planuriDe(s) };
}

// ---------- 🗝️ comoara zilei ----------
const comoaraDin = (row) => {
  try {
    return JSON.parse(row.comoara || 'null');
  } catch {
    return null;
  }
};
/** Comoara de azi (o alege serverul dimineața, pe insula de atunci; nu se mută cât construiește copilul). */
function comoaraAzi(s, row) {
  const zi = F.ziRo();
  let c = comoaraDin(row);
  if (!c || c.zi !== zi) {
    const loc = P.locComoara(Buffer.from(row.blocuri, 'base64'), { X, Y, Z }, s.id, zi);
    if (!loc) return null;
    c = { zi, ...loc, gasita: false };
    run('UPDATE lumi SET comoara = ? WHERE student_id = ?', JSON.stringify(c), s.id);
  }
  return { x: c.x, y: c.y, z: c.z, gasita: !!c.gasita, cufar: P.cufarZi(zi) };
}
/** Copilul a săpat (sau a ajuns) la comoară. */
function comoara(s, { x, y, z } = {}) {
  const row = lumea(s);
  const c = comoaraDin(row);
  if (!c || c.zi !== F.ziRo()) throw new HttpError(409, 'Comoara de azi nu e încă ascunsă. Deschide insula din nou.');
  if (c.gasita) throw new HttpError(409, 'Ai găsit deja comoara de azi. Mâine e alta! 🗝️');
  if ([x, y, z].map(Number).join() !== [c.x, c.y, c.z].join()) throw new HttpError(400, 'Aici nu e comoara. Mai caută! 🔍');
  const premiu = P.cufarZi(c.zi);
  const inv = inventarDe(row);
  inv[premiu.id] = (inv[premiu.id] || 0) + premiu.n;
  c.gasita = true;
  run("UPDATE lumi SET comoara = ?, inventar = ?, updated_at = datetime('now') WHERE student_id = ?", JSON.stringify(c), JSON.stringify(inv), s.id);
  return { primit: { id: premiu.id, nume: BLOCURI[premiu.id][1], n: premiu.n }, inventar: inv };
}

function salveaza(s, base64) {
  // insula e deschisă cu prietenii: cuburile se salvează acolo, cub cu cub
  if (require('./grup').insulaDeschisa(s.id)) throw new HttpError(409, 'Insula ta e deschisă cu prietenii. Construiți împreună acolo! 👫');
  const row = lumea(s);
  const nou = Buffer.from(String(base64 || ''), 'base64');
  if (nou.length !== N) throw new HttpError(400, 'Lumea nu are mărimea bună.');
  for (const v of nou) if (v > MAX_ID) throw new HttpError(400, 'Cub necunoscut.');
  // fundul insulei (stratul 0) rămâne pe loc, ca să nu cazi în gol
  for (let i = 0; i < X * Z; i++) if (!nou[i]) throw new HttpError(400, 'Stratul de jos nu se poate săpa.');
  const vechi = numara(Buffer.from(row.blocuri, 'base64'));
  const acum = numara(nou);
  const inv = inventarDe(row);
  let puse = 0; // cuburi așezate acum (pentru abțibildurile „Primul cub”, „100 de cuburi”…)
  for (let t = 1; t <= MAX_ID; t++) {
    puse += Math.max(0, acum[t] - vechi[t]);
    const rest = (inv[t] || 0) - (acum[t] - vechi[t]);
    if (rest < 0) throw new HttpError(400, `Nu ai destule cuburi de ${BLOCURI[t][1].toLowerCase()}.`);
    if (rest) inv[t] = rest;
    else delete inv[t];
  }
  run("UPDATE lumi SET blocuri = ?, inventar = ?, puse = puse + ?, updated_at = datetime('now') WHERE student_id = ?", nou.toString('base64'), JSON.stringify(inv), puse, s.id);
  return { inventar: inv };
}

// ---------- mina: întrebări verificate pe server ----------
const asteapta = new Map(); // studentId -> { q, la, reluata }
const coada = new Map(); // studentId -> întrebări pregătite
const reluare = new Map(); // studentId -> { q, peste }: întrebarea greșită revine după 2 întrebări
function intrebare(s) {
  const row = lumea(s);
  if (minaAzi(row) >= maxZi(s)) return { gata: true, mina: { azi: minaAzi(row), max: maxZi(s) } };
  // efortul: întrebarea greșită revine puțin mai târziu, ca s-o poată repara
  const rel = reluare.get(s.id);
  if (rel && --rel.peste <= 0) {
    reluare.delete(s.id);
    asteapta.set(s.id, { q: rel.q, la: Date.now(), reluata: true });
    const q = rel.q;
    return { prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie, sunet: q.sunet || undefined, reluata: true, ...urmatorul(row) };
  }
  // după o lecție: întrebările lecției
  const LJ = require('./lectie-joc');
  let x = LJ.urmatoarea(s, 'mina');
  if (!x) {
    let q = coada.get(s.id) || [];
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 10, (Date.now() ^ (s.id * 7919)) >>> 0, require('./nivel-potrivit').pentru(s.id));
    x = q.shift();
    coada.set(s.id, q);
  }
  if (!x) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă din nou.');
  asteapta.set(s.id, { q: x, la: Date.now() });
  return { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie, sunet: x.sunet || undefined, lectie: x.lectie ? LJ.focus(s) : undefined, ...urmatorul(row) };
}

/** Cubul de la al n-lea răspuns bun la Mină (n de la 1): ordine fixă; aur la fiecare al 10-lea, diamant la al 20-lea. */
function cubNr(n) {
  if (n % 20 === 0) return DIAMANT;
  if (n % 10 === 0) return AUR;
  return ORDINE[(n - 1) % ORDINE.length];
}
/** Ce sapă copilul la următorul răspuns bun și câte răspunsuri bune mai are până la aur / diamant. */
function urmatorul(row) {
  const tot = row.mina_tot || 0;
  const t = cubNr(tot + 1);
  // câte răspunsuri bune mai trebuie (cu tot cu cel care aduce aurul / diamantul)
  return { urmator: { id: t, nume: BLOCURI[t][1] }, pana_la_aur: 10 - (tot % 10), pana_la_diamant: 20 - (tot % 20) };
}

function raspunde(s, ales) {
  const p = asteapta.get(s.id);
  if (!p) throw new HttpError(409, 'Cere mai întâi o întrebare.');
  asteapta.delete(s.id);
  const row = lumea(s);
  const corect = Number(ales) === p.q.corect;
  let primit = null;
  let efort = 0;
  let azi = minaAzi(row);
  let tot = row.mina_tot || 0;
  const inv = inventarDe(row);
  if (corect && azi < maxZi(s)) {
    tot++;
    const t = cubNr(tot);
    efort = p.reluata ? EFORT : 0; // a reparat o greșeală: un cub în plus
    inv[t] = (inv[t] || 0) + PE_RASPUNS + efort;
    primit = { id: t, nume: BLOCURI[t][1], n: PE_RASPUNS + efort };
    azi++;
  }
  // 🎯 nivelul potrivit (pe materie): 4 bune la rând urcă, 2 greșeli coboară
  require('./nivel-potrivit').dupaIntrebare(s.id, p.q, corect, coada);
  // greșeala nu se pierde: întrebarea revine după alte 2 (o singură dată)
  if (!corect && !p.reluata) reluare.set(s.id, { q: p.q, peste: 3 });
  run('UPDATE lumi SET inventar = ?, mina_zi = ?, mina_n = ?, mina_tot = ? WHERE student_id = ?', JSON.stringify(inv), F.ziRo(), azi, tot, s.id);
  return { corect, corectIndex: p.q.corect, primit, efort, inventar: inv, mina: { azi, max: maxZi(s), ...urmatorul({ mina_tot: tot }) } };
}

// ---------- magazinul de cuburi: cuburi pe bănuți ----------
function cumpara(s, { tip, pachete = 1 } = {}) {
  const t = Number(tip);
  if (!Number.isInteger(t) || t < 1 || t > MAX_ID) throw new HttpError(400, 'Cub necunoscut.');
  const k = Math.floor(Number(pachete) || 1);
  if (k < 1 || k > MAGAZIN.max_pachete) throw new HttpError(400, `Poți cumpăra de la 1 la ${MAGAZIN.max_pachete} pachete deodată.`);
  const pret = k * MAGAZIN.pret;
  const n = k * (t === AUR || t === DIAMANT ? MAGAZIN.pretioase : MAGAZIN.cuburi);
  const row = lumea(s);
  const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', pret, s.id, pret);
  if (!u.changes) throw new HttpError(400, `Ai nevoie de ${pret} ${pret === 1 ? 'bănuț' : 'bănuți'}. Bănuții îi câștigi din lecții și jocuri. 💰`);
  const inv = inventarDe(row);
  inv[t] = (inv[t] || 0) + n;
  run("UPDATE lumi SET inventar = ?, updated_at = datetime('now') WHERE student_id = ?", JSON.stringify(inv), s.id);
  return { primit: { id: t, nume: BLOCURI[t][1], n }, pret, inventar: inv, bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

// ---------- vizite la prieteni ----------
function vizita(s, altId) {
  const C = require('./comunitate');
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', Number(altId));
  if (!alt || !C.suntPrieteni(s.id, alt.id)) throw new HttpError(404, 'Poți vizita doar insulele prietenilor.');
  const row = lumea(alt);
  return {
    marime: { X, Y, Z },
    blocuri: row.blocuri,
    tipuri: BLOCURI.map((b, i) => (b ? { id: i, cheie: b[0], nume: b[1] } : null)).filter(Boolean),
    inimi: row.inimi,
    gazda: C.public_(alt),
    dat_inima: !!one('SELECT 1 AS x FROM lume_inimi WHERE student_id = ? AND de_la = ? AND zi = ?', alt.id, s.id, F.ziRo()),
  };
}
function inima(s, altId) {
  const C = require('./comunitate');
  if (!C.suntPrieteni(s.id, Number(altId))) throw new HttpError(404, 'Poți da inimioare doar prietenilor.');
  lumea({ id: Number(altId) });
  const r = run('INSERT OR IGNORE INTO lume_inimi (student_id, de_la, zi) VALUES (?, ?, ?)', Number(altId), s.id, F.ziRo());
  if (r.changes) run('UPDATE lumi SET inimi = inimi + 1 WHERE student_id = ?', Number(altId));
  return { inimi: one('SELECT inimi FROM lumi WHERE student_id = ?', Number(altId)).inimi, dat_inima: true };
}

module.exports = { X, Y, Z, BLOCURI, START, MAX_ZI, PE_RASPUNS, EFORT, MAGAZIN, ORDINE, AUR, DIAMANT, PLAN_NOU, PLAN_BANI_ZI, lumea, inventarDe, cubNr, genereaza, pentruCopil, salveaza, intrebare, raspunde, cumpara, vizita, inima, provocare, comoara, zona, renunta, celuleZona, trimitePlan, unPlan, planuriDe, _asteapta: asteapta, _reluare: reluare };
