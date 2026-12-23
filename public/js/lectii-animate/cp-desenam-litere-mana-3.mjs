// Comunicare în limba română, clasa pregătitoare: Desenăm literele de mână (3) – litere cu coadă sub rând
// (p, r, s, v, z, g, j) și literele cu semne (ă, â, î, ș, ț). Copilul le urmărește cu degetul (pasul „urm”).
// Continuarea lecțiilor „Desenăm literele de mână”. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';
import { deMana, GALBEN } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-desenam-litere-mana-3', titlu: 'Desenăm literele de mână (3): cu coadă și cu semne', icon: '✍️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-desenam-litere-tipar'] };
export const CAPITOLE = ['Pornim', 'Litere cu umăr', 'Coada sub rând', 'Litere cu semne', 'Încearcă tu', 'Regula'];

const BINE = 'Bravo! Ai scris frumos litera de mână!';
const INCA = 'Mai încearcă o dată! Pornește de la punctul verde și mergi după săgeți.';
const urm = (litere, t) => ({ c: 'B', poza: 'arata', t, urm: { litere, bine: BINE, inca: INCA } });
const mana = (k, w, x, y, m, l) => deMana({ k, w, x, y, m, c: GALBEN, ...(l ? { l } : {}) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi terminăm literele de mână: unele au coadă sub rând, altele au semne deasupra sau dedesubt.', s: { obiecte: [mana('g', 'g', 170, 190, 110), mana('ș', 'ș', 312, 190, 110), mana('ă', 'ă', 454, 190, 110)] } },
  { c: 'C', poza: 'bucuros', t: 'Super! Vreau să le știu pe toate!' },
  { cap: 1, ...urm('r', 'Litera r mic: urcăm, facem un umăr mic sus, apoi coborâm cu o codiță.') },
  { ...urm('s', 'Litera s mic: urcăm până la un vârf, coborâm rotunjit și închidem jos, cu o codiță.') },
  { ...urm('v', 'Litera v mic: o mică agrafă la început, coborâm până jos, ca un vârf, urcăm și facem o fundiță.') },
  { cap: 2, ...urm('p', 'Litera p mic: urcăm, coborâm sub rând, ne întoarcem pe același drum și facem o burtică.') },
  { ...urm('g', 'Litera g mic: întâi ovalul, apoi coborâm sub rând și facem o buclă.') },
  { ...urm('j', 'Litera j mic: ca i, dar coborâm sub rând cu o buclă. Punctul îl punem la sfârșit.') },
  { ...urm('z', 'Litera z mic: o rotunjime sus, apoi coborâm și facem o buclă sub rând.') },
  { c: 'B', q: { text: 'Care literă coboară sub rând?', rostit: 'Care dintre aceste litere coboară sub rând?', var: ['g', 'r', 's'], corect: 'g', bine: 'Corect! g mic are o buclă sub rând.', rau: 'g mic coboară sub rând; r și s stau pe rând.' }, s: { obiecte: [mana('g', 'g', 170, 190, 110, 'g'), mana('r', 'r', 312, 190, 110, 'r'), mana('s', 's', 454, 190, 110, 's')] } },
  { cap: 3, ...urm('ă', 'Litera ă mic: scriem un a, apoi îi punem deasupra o căciuliță rotundă.') },
  { ...urm('â', 'Litera â mic: un a cu un acoperiș deasupra, ca o căsuță.') },
  { ...urm('î', 'Litera î mic: ca i, dar în loc de punct are un acoperiș.') },
  { ...urm('ș', 'Litera ș mic: un s, cu o virgulă mică dedesubt.') },
  { ...urm('ț', 'Litera ț mic: un t, tăiat cu liniuța, și cu o virgulă mică dedesubt.') },
  { cap: 4, c: 'B', q: { text: 'Ce semn are ș?', rostit: 'Ce semn are litera ș, dedesubt?', var: ['o virgulă', 'un punct', 'o căciuliță'], corect: 'o virgulă', bine: 'Bravo! ș are o virgulă dedesubt.', rau: 'ș are o virgulă dedesubt; căciulița e la ă.' }, s: { obiecte: [mana('s', 's', 220, 190, 120, 's'), mana('ș', 'ș', 420, 190, 120, 'ș')] } },
  { c: 'B', q: { text: 'Care literă are o căciuliță rotundă?', rostit: 'Care literă are deasupra o căciuliță rotundă?', var: ['ă', 'â', 'î'], corect: 'ă', bine: 'Corect! ă are căciulița rotundă.', rau: 'ă are căciulița rotundă; â și î au un acoperiș.' }, s: { obiecte: [mana('ă', 'ă', 170, 190, 110, 'ă'), mana('â', 'â', 312, 190, 110, 'â'), mana('î', 'î', 454, 190, 110, 'î')] } },
  { c: 'B', poza: 'arata', t: 'Acum ia caietul: scrie un rând de g și un rând de ș. Nu uita virgula de sub ș!', s: { obiecte: rand([['ca', '📒', 'caietul'], ['cr', '✏️', 'creionul'], ['st', '🪑', 'stăm drept']], 190, { m: 80 }) } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: p, g, j și z coboară sub rând. Semnele le punem la sfârșit: căciulița, acoperișul și virgula.', s: { obiecte: [], card: { mana: 'r s v p g j z  ă â î ș ț', titlu: '⭐ Literele de mână (3)', randuri: ['p, g, j, z: coboară sub rând', 'ă: căciuliță; â, î: acoperiș', 'ș, ț: virgulă dedesubt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te cum scriem litera de mână în caiet.' });
  return [
    e('Care literă coboară sub rând?', 'Care literă de mână coboară sub rând?', 'p', ['r', 'v']),
    e('Ce are ț dedesubt?', 'Ce semn are litera ț dedesubt?', 'o virgulă', ['un punct', 'o căciuliță']),
    e('Care literă are acoperiș în loc de punct?', 'Care literă are un acoperiș în loc de punct?', 'î', ['i', 'j']),
    e('ă este un a cu…', 'Litera ă este un a cu…', 'o căciuliță', ['o virgulă', 'un punct']),
    e('Când punem semnele?', 'Când punem semnele literelor: căciulița, acoperișul, virgula?', 'la sfârșit', ['la început', 'deloc']),
    e('Care literă are un umăr mic sus?', 'Care literă de mână are un umăr mic sus?', 'r', ['g', 'p']),
  ];
}
