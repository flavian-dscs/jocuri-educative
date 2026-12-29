'use strict';
// Lumea Cuburilor: 📜 provocările de construcție (un plan „fantomă” pe insulă, de umplut cu cuburi) și 🗝️ comoara zilei.
// Fiecare provocare învață ceva: numărăm, forme, culori, măsurăm, simetrie. Verificarea se face aici, pe insula salvată:
// copilul spune unde a pus planul (x, y, z = colțul de jos), iar serverul se uită dacă toate cuburile sunt la locul lor.
// Recompensa vine o singură dată pe provocare (cuburi și câțiva bănuți 💰, singura monedă), fără noroc.

// Planul, pe straturi de jos în sus; fiecare strat are rânduri (z), fiecare rând are caractere (x).
//  '#' orice cub de construcție · '.' trebuie să rămână gol · ' ' nu face parte din plan
//  R lână roșie · G lână galbenă · A lână albastră · L lampă · W apă · F flori
//  literele mici (r, g) sunt aceleași culori, dar ascunse pe plan (le ghicește copilul: simetria)
const LITERE = { '#': 0, '.': -1, R: 12, G: 13, A: 14, L: 17, W: 10, F: 20, r: 12, g: 13 };

// unlock: animăluțele care vin pe insulă după provocare (le desenează telefonul)
const PROVOCARI = [
  { id: 'turn', icon: '🗼', titlu: 'Turnul de 5', tema: '🔢 Numărăm', text: 'Pune 5 cuburi unul peste altul. Numără-le cu voce tare: 1, 2, 3, 4, 5!',
    straturi: [['#'], ['#'], ['#'], ['#'], ['#']], premiu: { cuburi: { 10: 4 }, bani: 1 } },
  { id: 'patrat', icon: '🟩', titlu: 'Pătratul', tema: '🔷 Forme', text: 'Fă un pătrat cu latura de 3 cuburi. Mijlocul rămâne gol. Câte cuburi ai folosit?',
    straturi: [['###', '#.#', '###']], premiu: { cuburi: { 20: 4 }, bani: 1 } },
  { id: 'scara', icon: '🪜', titlu: 'Scara 1, 2, 3, 4', tema: '🔢 Numărăm', text: 'Fă o scară: o treaptă de 1 cub, apoi de 2, de 3 și de 4. Fiecare treaptă e cu un cub mai înaltă!',
    straturi: [['####'], [' ###'], ['  ##'], ['   #']], premiu: { cuburi: { 18: 2 }, bani: 1 } },
  { id: 'steag', icon: '🇷🇴', titlu: 'Steagul României', tema: '🎨 Culori', text: 'Steagul are trei culori: albastru, galben și roșu. Pune câte 2 cuburi din fiecare, în ordinea asta.',
    straturi: [['AGR'], ['AGR']], premiu: { cuburi: { 14: 3 }, bani: 2 } },
  { id: 'casuta', icon: '🏠', titlu: 'Căsuța', tema: '📏 Măsurăm', text: 'Construiește o căsuță de 3 pe 3: pereți înalți de 2 cuburi, o ușă în față și acoperiș. Vine cineva să locuiască în ea!',
    straturi: [['###', '#.#', '#.#'], ['###', '#.#', '#.#'], ['###', '###', '###']], premiu: { cuburi: { 19: 2, 17: 2 }, bani: 2 }, animale: ['pisica'] },
  { id: 'far', icon: '🏮', titlu: 'Farul', tema: '🔢 Numărăm', text: 'Un far are 5 cuburi și o lampă sus, care luminează noaptea. Câte cuburi are farul, cu lampă cu tot?',
    straturi: [['#'], ['#'], ['#'], ['#'], ['#'], ['L']], premiu: { cuburi: { 17: 3 }, bani: 1 } },
  { id: 'pod', icon: '🌉', titlu: 'Podul cu doi stâlpi', tema: '📏 Măsurăm', text: 'Fă doi stâlpi de câte 2 cuburi, apoi un pod lung de 7 cuburi peste ei. Pe sub pod trebuie să încapă cineva!',
    straturi: [['#     #'], ['#     #'], ['#######']], premiu: { cuburi: { 7: 6 }, bani: 1 } },
  { id: 'fluture', icon: '🦋', titlu: 'Fluturele în oglindă', tema: '🪞 Simetrie', text: 'Aripa din stânga e gata pe plan. Fă aripa din dreapta la fel, ca în oglindă! Locurile cu ? le ghicești tu.',
    straturi: [[' G#g '], ['GR#rg'], [' R#r ']], premiu: { cuburi: { 12: 4, 13: 4 }, bani: 2 } },
  { id: 'tarc', icon: '🐑', titlu: 'Țarcul oilor', tema: '🔷 Forme', text: 'Fă un gard pătrat de 5 pe 5 cuburi. În țarc vin două oițe!',
    straturi: [['#####', '#   #', '#   #', '#   #', '#####']], premiu: { bani: 2 }, animale: ['oaie', 'oaie'] },
  { id: 'iaz', icon: '🦆', titlu: 'Iazul rațelor', tema: '📏 Măsurăm', text: 'Sapă o groapă de 2 pe 2 și umple-o cu 4 cuburi de apă. Vin rățuștele să înoate!',
    jos: 1, straturi: [['WW', 'WW']], premiu: { bani: 1 }, animale: ['rata', 'rata'] },
  { id: 'gradina', icon: '🌸', titlu: 'Grădina cu flori', tema: '🔢 Numărăm', text: 'Plantează 4 flori pe un rând. Florile se pun pe pământ sau pe iarbă.',
    straturi: [['FFFF']], premiu: { bani: 1 }, animale: ['purcel'] },
];

/** Celulele planului: [dx, dy, dz, tip, ascuns] (tip 0 = orice cub, -1 = gol). */
function celule(p) {
  const out = [];
  const jos = p.jos || 0;
  p.straturi.forEach((strat, y) =>
    strat.forEach((rand, z) =>
      [...rand].forEach((ch, x) => {
        if (ch === ' ') return;
        out.push([x, y - jos, z, LITERE[ch], ch >= 'a' && ch <= 'z' ? 1 : 0]);
      })));
  return out;
}
const DEF = new Map(PROVOCARI.map((p) => [p.id, { ...p, celule: celule(p) }]));
/** Ce pleacă la telefon (planurile, cu celulele gata făcute). */
const pentruTelefon = () => [...DEF.values()].map(({ straturi, ...p }) => p);

const APA = 10;
const USA = 19;
const FLORI = 20;
/** Se potrivește cubul v cu ce cere planul? */
function potrivit(v, tip) {
  if (tip === -1) return v === 0;
  if (tip === 0) return v !== 0 && v !== APA;
  return v === tip;
}
/** Toată provocarea e construită pe insula b (X × Z × Y), cu colțul planului în (x, y, z)? */
function eGata(b, { X, Y, Z }, id, x, y, z) {
  const p = DEF.get(id);
  if (!p) return false;
  for (const [dx, dy, dz, tip] of p.celule) {
    const cx = x + dx;
    const cy = y + dy;
    const cz = z + dz;
    if (cx < 0 || cz < 0 || cx >= X || cz >= Z || cy < 1 || cy >= Y) return false;
    if (!potrivit(b[cx + cz * X + cy * X * Z], tip)) return false;
  }
  return true;
}

// 🗝️ comoara zilei: ascunsă sub un cub de iarbă, pământ sau nisip de pe insulă; telefonul arată „cald / rece”
// ce găsești în cufăr (după zi, nu la noroc): [id, câte]
const CUFERE = [[15, 1], [20, 4], [18, 2], [17, 3], [14, 4], [16, 1], [19, 2]];
const NATURAL = new Set([1, 2, 4]);
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const nrZi = (zi) => Math.floor(Date.parse(`${zi}T00:00:00Z`) / 86400000);
/** Locul comorii de azi: un cub natural de la suprafață (cu cer deasupra), ales după copil și zi. */
function locComoara(b, { X, Y, Z }, studentId, zi) {
  const locuri = [];
  for (let x = 1; x < X - 1; x++)
    for (let z = 1; z < Z - 1; z++) {
      let y = Y - 1;
      while (y > 0 && !b[x + z * X + y * X * Z]) y--;
      if (y >= 1 && NATURAL.has(b[x + z * X + y * X * Z])) locuri.push({ x, y, z });
    }
  if (!locuri.length) return null;
  const r = rng((studentId * 7919) ^ (nrZi(zi) * 104729));
  r();
  return locuri[Math.floor(r() * locuri.length)];
}
const cufarZi = (zi) => {
  const [id, n] = CUFERE[((nrZi(zi) % CUFERE.length) + CUFERE.length) % CUFERE.length];
  return { id, n };
};

module.exports = { PROVOCARI, DEF, celule, pentruTelefon, eGata, potrivit, locComoara, cufarZi, CUFERE, USA, FLORI };
