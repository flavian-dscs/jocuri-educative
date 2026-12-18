// Joc și mișcare, clasa a III-a: jocuri de aruncare și prindere: pasa de la piept și contactul cu privirea,
// Suveica dublă, Țintașii iscusiți, Ciobanul își apără oile (minge moale, țintim sub genunchi). Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-aruncare-prindere', titlu: 'Jocuri de aruncare și prindere', icon: '🎯', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-aruncare-prindere'] };
export const CAPITOLE = ['Pornim', 'Suveica dublă', 'Țintașii iscusiți', 'Ciobanul își apără oile', 'Regula'];

const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 210, ry = 150) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

// două coloane față în față, iar mingea zboară între ele
const SUVEICA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `s${i}`, e: '🧒', m: 46, x: 170 - i * 45, y: 200 })),
  ...[0, 1, 2, 3].map((i) => ({ k: `d${i}`, e: '👧', m: 46, x: 454 + i * 45, y: 200 })),
  { k: 'minge', e: '⚽', m: 40, x: 312, y: 150 },
];
const TINTE = rand([['popice', '🎳', 'popice'], ['cerc', '⭕', 'cerc agățat'], ['cos', '🧺', 'coș pe jos']], 160, { m: 90 });
const CIOBAN = [...cerc(10), { k: 'o1', e: '🐑', m: 50, x: 270, y: 170 }, { k: 'o2', e: '🐑', m: 50, x: 350, y: 230 }, { k: 'o3', e: '🐑', m: 50, x: 260, y: 250 }, { k: 'cioban', e: '🧑‍🌾', m: 60, x: 360, y: 160 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi să prinzi mingea cu ambele mâini și cu o mână. Azi folosim ce știi în trei jocuri: Suveica dublă, Țintașii iscusiți și Ciobanul își apără oile.', s: { obiecte: rand([['suv', '🔁', 'Suveica dublă'], ['tinta', '🎯', 'Țintașii iscusiți'], ['oaie', '🐑', 'Ciobanul']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Reamintim: privim mingea, întindem brațele spre ea, iar când ajunge în palme le tragem spre piept. Pasa bună pleacă de la piept și merge drept spre pieptul colegului.', s: { obiecte: [{ k: 'a', e: '🧒', m: 90, x: 150, y: 190 }, { k: 'minge', e: '⚽', m: 50, x: 312, y: 170 }, { k: 'b', e: '👧', m: 90, x: 474, y: 190 }] } },
  { c: 'B', poza: 'arata', t: 'Înainte să pasăm, ne uităm în ochii colegului sau îi spunem numele. Așa știe că mingea vine spre el și o poate prinde.' },
  { c: 'B', q: { text: 'Spre ce țintim când îi pasăm unui coleg?', var: ['spre pieptul lui', 'spre fața lui', 'spre picioarele lui'], corect: 'spre pieptul lui', bine: 'Corect! Acolo mingea se prinde cel mai ușor.', rau: 'Pasa merge spre pieptul colegului: acolo o prinde cel mai ușor.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Suveica e piesa care fuge du-te-vino la războiul de țesut. La jocul nostru, două coloane stau față în față, la câțiva pași. Mingea zboară dintr-o coloană în cealaltă, ca o suveică.', s: { obiecte: SUVEICA } },
  { c: 'B', poza: 'arata', t: 'Primul din coloană îi pasează primului din coloana din față, apoi fuge la capătul coloanei lui. La Suveica dublă se întrec două echipe deodată: câștigă cea care face mai multe pase fără să scape mingea.', s: { obiecte: cu(SUVEICA, ['s0', 'd0'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci după ce pasez nu rămân în față, ci fug la coada coloanei?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Fugi pe lângă coloană, nu printre colegi, ca să nu-l încurci pe cel care prinde.', s: { obiecte: cu(SUVEICA, 's0', { x: 35, y: 260 }) } },
  { c: 'B', q: { text: 'La Suveica, ce faci după ce ai pasat?', var: ['fug la capătul coloanei', 'rămân în față', 'mă așez jos'], corect: 'fug la capătul coloanei', bine: 'Bravo! Așa vine rândul următorului coleg.', rau: 'După pasă fugim pe lângă coloană, la capătul ei.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Țintașii iscusiți aruncăm la țintă: popice de plastic, un cerc agățat sau un coș așezat pe jos. Fiecare țintă nimerită aduce puncte echipei.', s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Dacă aruncăm cu mâna dreaptă, piciorul stâng stă în față. Privim ținta și ducem brațul înainte, spre ea, până la capăt. Aici contează precizia, nu forța.', s: { obiecte: cu(TINTE, 'cerc', { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci la țintă cu mâna dreaptă. Ce picior stă în față?', var: ['stângul', 'dreptul', 'amândouă'], corect: 'stângul', bine: 'Corect! Piciorul opus mâinii care aruncă stă în față.', rau: 'Când aruncăm cu dreapta, piciorul stâng stă în față.' } },
  { c: 'B', poza: 'arata', t: 'Aruncăm doar din spatele liniei și doar când ne vine rândul. Nimeni nu trece prin fața țintei cât timp se aruncă, iar mingile le strângem la final, la semnal.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'La Ciobanul își apără oile, câțiva copii sunt oile, în mijlocul unui cerc mare. Ciobanul stă lângă ele. Ceilalți stau pe cerc și aruncă mingea spre oi.', s: { obiecte: CIOBAN } },
  { c: 'B', poza: 'arata', t: 'Ciobanul respinge mingea cu palmele și își apără oile. Oaia atinsă de minge iese din mijloc și trece pe cerc, la aruncători. La final, alegem alt cioban.', s: { obiecte: cu(CIOBAN, 'cioban', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mingea lovește o oaie în cap?' },
  { c: 'B', poza: 'arata', t: 'De aceea avem două reguli: jucăm doar cu o minge moale, de burete, și țintim numai picioarele, sub genunchi. O aruncare mai sus de genunchi nu se punctează.', s: { obiecte: [{ k: 'minge', e: '⚽', m: 70, x: 200, y: 160, l: 'minge moale' }, { k: 'pic', e: '🦵', m: 90, x: 430, y: 160, l: 'sub genunchi' }] } },
  { c: 'B', q: { text: 'Unde țintim la Ciobanul își apără oile?', var: ['sub genunchi', 'spre cap', 'spre spate'], corect: 'sub genunchi', bine: 'Bravo! Așa nu rănim pe nimeni.', rau: 'Țintim doar picioarele, sub genunchi, cu o minge moale.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pasăm de la piept, după ce ne-am privit, la Suveica fugim la capătul coloanei, la țintă contează precizia, iar spre oi aruncăm moale și jos.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm și prindem în joc', randuri: ['Pasa: de la piept, spre pieptul colegului', 'Suveica: pasez și fug la capătul coloanei', 'Țintașii: precizie, nu forță', 'Ciobanul: minge moale, țintim sub genunchi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pasăm de la piept, spre pieptul colegului, după ce ne-am privit. La Suveica fugim la capătul coloanei, la Țintașii iscusiți contează precizia, iar la Ciobanul își apără oile aruncăm o minge moale, sub genunchi.' });
  return [
    e('Când mingea ajunge în palme, trag mâinile spre...', null, 'piept', ['spate', 'tavan']),
    e('Înainte să pasez, mă uit în...', null, 'ochii colegului', ['podea', 'tavan']),
    e('La Suveica, după pasă, fug la...', null, 'capătul coloanei', ['vestiar', 'mijlocul terenului']),
    e('🎯 La Țintașii iscusiți contează mai mult...', 'La Țintașii iscusiți, ce contează mai mult?', 'precizia', ['forța', 'zgomotul']),
    e('🐑 La Ciobanul își apără oile, ciobanul...', 'La Ciobanul își apără oile, ce face ciobanul?', 'respinge mingea', ['fuge de oi', 'aruncă în oi']),
    e('Spre oi aruncăm o minge...', null, 'moale, de burete', ['grea, medicinală', 'tare, de piele']),
  ];
}
