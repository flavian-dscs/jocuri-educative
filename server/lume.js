'use strict';
// Lumea Cuburilor: fiecare copil are o insulă din cuburi (24 × 24, 16 înălțime).
// Cuburile se câștigă la „Mină”, răspunzând corect la întrebări de Mate și Română (verificate pe server),
// într-o ordine fixă, știută dinainte (fără noroc și fără bonus de viteză/serie), sau se cumpără cu bănuți
// în magazinul de cuburi. Bănuții 💰 sunt singura monedă pe care o vede copilul; cuburile sunt material de construcție.
// Când copilul salvează, serverul verifică diferența: nu poți pune mai multe cuburi decât ai.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');
const P = require('./lume-provocari');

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
const START = { 2: 10, 7: 12, 9: 6, 12: 4, 13: 4 };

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
    provocari: { lista: P.pentruTelefon(), facute: provocariDe(row) },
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
/** Copilul a terminat planul: serverul verifică insula salvată și dă recompensa (o singură dată pe provocare). */
function provocare(s, { id, x, y, z } = {}) {
  const p = P.DEF.get(String(id || ''));
  if (!p) throw new HttpError(400, 'Provocare necunoscută.');
  const [ax, ay, az] = [x, y, z].map((n) => Math.floor(Number(n)));
  if (![ax, ay, az].every(Number.isFinite)) throw new HttpError(400, 'Locul planului lipsește.');
  const row = lumea(s);
  const facute = provocariDe(row);
  const b = Buffer.from(row.blocuri, 'base64');
  if (!P.eGata(b, { X, Y, Z }, p.id, ax, ay, az)) throw new HttpError(409, 'Planul nu e gata încă. Mai lipsesc cuburi! 🧱');
  const inv = inventarDe(row);
  if (facute[p.id]) return { deja: true, premiu: null, inventar: inv, bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins, facute };
  facute[p.id] = { zi: F.ziRo(), x: ax, y: ay, z: az };
  for (const [t, n] of Object.entries(p.premiu.cuburi || {})) inv[t] = (inv[t] || 0) + n;
  run("UPDATE lumi SET provocari = ?, inventar = ?, updated_at = datetime('now') WHERE student_id = ?", JSON.stringify(facute), JSON.stringify(inv), s.id);
  if (p.premiu.bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', p.premiu.bani, s.id);
  const cuburi = Object.entries(p.premiu.cuburi || {}).map(([t, n]) => ({ id: Number(t), nume: BLOCURI[t][1], n }));
  return { deja: false, premiu: { bani: p.premiu.bani || 0, cuburi, animale: p.animale || [] }, inventar: inv, bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins, facute };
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

module.exports = { X, Y, Z, BLOCURI, MAX_ZI, PE_RASPUNS, EFORT, MAGAZIN, ORDINE, AUR, DIAMANT, lumea, inventarDe, cubNr, genereaza, pentruCopil, salveaza, intrebare, raspunde, cumpara, vizita, inima, provocare, comoara, _asteapta: asteapta, _reluare: reluare };
