'use strict';
// Lumea Cuburilor: fiecare copil are o insulă din cuburi (24 × 24, 16 înălțime).
// Cuburile se câștigă la „Mină”, răspunzând corect la întrebări de Mate și Română (verificate pe server).
// Când copilul salvează, serverul verifică diferența: nu poți pune mai multe cuburi decât ai.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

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
];
const MAX_ID = BLOCURI.length - 1;
const AUR = 15;
const DIAMANT = 16;
// ce poți găsi la mină (greutăți)
const MINA = [[2, 14], [3, 14], [4, 9], [5, 9], [7, 12], [8, 10], [9, 8], [6, 5], [11, 5], [12, 5], [13, 5], [14, 5], [10, 4], [17, 3], [1, 6]];
const PE_RASPUNS = 3; // câte cuburi primești la un răspuns corect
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
    mina: { azi: minaAzi(row), max: maxZi(s), premium_max: MAX_ZI.premium, pe_raspuns: PE_RASPUNS, serie: row.serie },
    din_lectii: one('SELECT cuburi_tot FROM lectie_joc WHERE student_id = ?', s.id)?.cuburi_tot || 0, // comoara lecțiilor
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: G.tinutaDe(s), animal: require('./animale').companion(s) },
    prieteni,
  };
}

function salveaza(s, base64) {
  const row = lumea(s);
  const nou = Buffer.from(String(base64 || ''), 'base64');
  if (nou.length !== N) throw new HttpError(400, 'Lumea nu are mărimea bună.');
  for (const v of nou) if (v > MAX_ID) throw new HttpError(400, 'Cub necunoscut.');
  // fundul insulei (stratul 0) rămâne pe loc, ca să nu cazi în gol
  for (let i = 0; i < X * Z; i++) if (!nou[i]) throw new HttpError(400, 'Stratul de jos nu se poate săpa.');
  const vechi = numara(Buffer.from(row.blocuri, 'base64'));
  const acum = numara(nou);
  const inv = inventarDe(row);
  for (let t = 1; t <= MAX_ID; t++) {
    const rest = (inv[t] || 0) - (acum[t] - vechi[t]);
    if (rest < 0) throw new HttpError(400, `Nu ai destule cuburi de ${BLOCURI[t][1].toLowerCase()}.`);
    if (rest) inv[t] = rest;
    else delete inv[t];
  }
  run("UPDATE lumi SET blocuri = ?, inventar = ?, updated_at = datetime('now') WHERE student_id = ?", nou.toString('base64'), JSON.stringify(inv), s.id);
  return { inventar: inv };
}

// ---------- mina: întrebări verificate pe server ----------
const asteapta = new Map(); // studentId -> { q, la }
const coada = new Map(); // studentId -> întrebări pregătite
function intrebare(s) {
  const row = lumea(s);
  if (minaAzi(row) >= maxZi(s)) return { gata: true, mina: { azi: minaAzi(row), max: maxZi(s) } };
  // după o lecție: întrebările lecției
  const LJ = require('./lectie-joc');
  let x = LJ.urmatoarea(s, 'mina');
  if (!x) {
    let q = coada.get(s.id) || [];
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 10, (Date.now() ^ (s.id * 7919)) >>> 0);
    x = q.shift();
    coada.set(s.id, q);
  }
  if (!x) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă din nou.');
  asteapta.set(s.id, { q: x, la: Date.now() });
  return { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie, sunet: x.sunet || undefined, lectie: x.lectie ? LJ.focus(s) : undefined };
}

function alegeCub(r, serie) {
  if (serie > 0 && serie % 5 === 0) return DIAMANT;
  if (serie > 0 && serie % 3 === 0) return AUR;
  const tot = MINA.reduce((a, [, w]) => a + w, 0);
  let k = r() * tot;
  for (const [id, w] of MINA) if ((k -= w) < 0) return id;
  return 2;
}

function raspunde(s, ales, r = Math.random) {
  const p = asteapta.get(s.id);
  if (!p) throw new HttpError(409, 'Cere mai întâi o întrebare.');
  asteapta.delete(s.id);
  const row = lumea(s);
  const corect = Number(ales) === p.q.corect;
  let primit = null;
  let serie = corect ? row.serie + 1 : 0;
  let azi = minaAzi(row);
  const inv = inventarDe(row);
  if (corect && azi < maxZi(s)) {
    const t = alegeCub(r, serie);
    inv[t] = (inv[t] || 0) + PE_RASPUNS;
    primit = { id: t, nume: BLOCURI[t][1], n: PE_RASPUNS };
    azi++;
  }
  run('UPDATE lumi SET inventar = ?, serie = ?, mina_zi = ?, mina_n = ? WHERE student_id = ?', JSON.stringify(inv), serie, F.ziRo(), azi, s.id);
  return { corect, corectIndex: p.q.corect, primit, inventar: inv, serie, mina: { azi, max: maxZi(s) } };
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

module.exports = { X, Y, Z, BLOCURI, MAX_ZI, PE_RASPUNS, lumea, inventarDe, alegeCub, genereaza, pentruCopil, salveaza, intrebare, raspunde, vizita, inima, _asteapta: asteapta };
