// Comunicare în limba română, clasa pregătitoare: Desenăm literele de mână (2) – literele cu bucle înalte
// (c, l, t, d, b, h, k, f; L mare, D mare). Copilul le urmărește cu degetul (pasul „urm”, vezi urmarire-litera.js).
// Continuarea lecției „Desenăm literele de mână”. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';
import { deMana, GALBEN } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-desenam-litere-mana-2', titlu: 'Desenăm literele de mână (2): bucle înalte', icon: '✍️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-desenam-litere-tipar'] };
export const CAPITOLE = ['Pornim', 'Rotund și drept', 'Bucle înalte', 'Bucla de jos', 'Literele mari', 'Încearcă tu', 'Regula'];

const BINE = 'Bravo! Ai scris frumos litera de mână!';
const INCA = 'Mai încearcă o dată! Pornește de la punctul verde și mergi după săgeți.';
const urm = (litere, t) => ({ c: 'B', poza: 'arata', t, urm: { litere, bine: BINE, inca: INCA } });
const mana = (k, w, x, y, m, l) => deMana({ k, w, x, y, m, c: GALBEN, ...(l ? { l } : {}) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Ne întâlnim iar la scris. Azi învățăm literele de mână care urcă sus, până la linia de sus, cu bucle.', s: { obiecte: [mana('l', 'l', 170, 190, 110), mana('b', 'b', 312, 190, 110), mana('h', 'h', 454, 190, 110)] } },
  { c: 'C', poza: 'bucuros', t: 'Am degetul pregătit! Pornesc de la punctul verde!' },
  { cap: 1, ...urm('c', 'Litera c mic: pornim de sus, din dreapta, ne rotunjim spre stânga și ieșim cu o codiță.') },
  { ...urm('t', 'Litera t mic: urcăm mai sus de linia de mijloc, coborâm, facem codița, apoi o tăiem cu o liniuță.') },
  { ...urm('d', 'Litera d mic: întâi ovalul, ca la a, apoi un bastonaș înalt, până la linia de sus, și coborâm cu o codiță.') },
  { cap: 2, ...urm('l', 'Litera l mic: urcăm până la linia de sus, facem o buclă și coborâm drept, cu o codiță.') },
  { ...urm('b', 'Litera b mic: o buclă înaltă, coborâm, facem o burtică și terminăm cu un nod mic.') },
  { ...urm('h', 'Litera h mic: o buclă înaltă, coborâm, apoi facem un pod, ca la n.') },
  { ...urm('k', 'Litera k mic: o buclă înaltă, coborâm, apoi facem un nod mic la mijloc și un picioruș.') },
  { c: 'B', q: { text: 'Care literă are o buclă înaltă?', rostit: 'Care dintre aceste litere are o buclă înaltă, până la linia de sus?', var: ['l', 'o', 'n'], corect: 'l', bine: 'Corect! l mic urcă sus, cu o buclă.', rau: 'l mic are bucla înaltă; o și n stau între linia de jos și cea de mijloc.' }, s: { obiecte: [mana('l', 'l', 170, 190, 110, 'l'), mana('o', 'o', 312, 190, 110, 'o'), mana('n', 'n', 454, 190, 110, 'n')] } },
  { cap: 3, ...urm('f', 'Litera f mic are două bucle: una sus, până la linia de sus, și una jos, sub rând.') },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum două litere mari. L mare și D mare pornesc de sus. Cu D mare scriem numele Dan sau Diana.', s: { obiecte: [mana('Ll', 'L l', 220, 190, 100), mana('Dd', 'D d', 420, 190, 100)] } },
  { ...urm('L l', 'L mare pornește de sus, cu o buclă mică, coboară și face un val jos. Apoi l mic.') },
  { ...urm('D d', 'D mare: întâi bastonașul, de sus în jos, apoi burta mare, rotundă. Apoi d mic.') },
  { cap: 5, c: 'B', q: { text: 'Care literă coboară sub rând?', rostit: 'Care literă de mână are o buclă și sub rând?', var: ['f', 'c', 't'], corect: 'f', bine: 'Bravo! f mic are o buclă sus și una jos, sub rând.', rau: 'f mic coboară sub rând, cu o buclă jos.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cu ce tăiem litera t?', rostit: 'Ce facem la sfârșit, când scriem litera t mic?', var: ['o liniuță', 'un punct', 'o buclă'], corect: 'o liniuță', bine: 'Corect! t mic se taie cu o liniuță.', rau: 't mic se taie cu o liniuță; punctul e la i.' }, s: { obiecte: [mana('t', 't', 312, 190, 120, 't')] } },
  { c: 'B', poza: 'arata', t: 'Acum ia caietul: scrie un rând de l și un rând de t. Fără grabă, cu spatele drept!', s: { obiecte: rand([['ca', '📒', 'caietul'], ['cr', '✏️', 'creionul'], ['st', '🪑', 'stăm drept']], 190, { m: 80 }) } },
  { cap: 6, c: 'B', poza: 'arata', t: 'Ține minte: literele cu buclă înaltă urcă până la linia de sus, iar f coboară și sub rând.', s: { obiecte: [], card: { mana: 'c t d l b h k f  L l  D d', titlu: '⭐ Literele de mână (2)', randuri: ['l, b, h, k, d: urcă până sus', 'f: o buclă sus și una jos', 't: o tăiem cu o liniuță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te cum scriem litera de mână în caiet.' });
  return [
    e('Care literă urcă până sus, cu buclă?', 'Care literă de mână urcă până la linia de sus, cu o buclă?', 'l', ['o', 'c']),
    e('Câte bucle are f mic?', 'Câte bucle are litera f mic?', 'două', ['una', 'trei']),
    e('Cu ce tăiem t mic?', 'Cu ce tăiem litera t mic?', 'cu o liniuță', ['cu un punct', 'cu o buclă']),
    e('Litera d începe cu…', 'Litera d mic de mână începe cu…', 'un oval', ['un pod', 'o liniuță']),
    e('Care literă are un pod, ca n?', 'Care literă cu buclă înaltă are un pod, ca n?', 'h', ['l', 'c']),
    e('De unde pornește L mare?', 'De unde pornește litera L mare de mână?', 'de sus', ['de jos', 'de la mijloc']),
  ];
}
