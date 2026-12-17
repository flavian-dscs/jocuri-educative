// Arte vizuale și abilități practice, clasa pregătitoare: Cum ținem creionul și pensula; grija pentru instrumente. Profesor: Penso.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-instrumente', titlu: 'Cum ținem creionul și pensula', icon: '✏️', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-tinem-corect-instrumentele'] };
export const CAPITOLE = ['Pornim', 'Creionul', 'Pensula', 'Grija', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Un artist își cunoaște bine uneltele. Azi învățăm să ținem corect creionul și pensula.', s: { obiecte: rand([['creion', '✏️'], ['pensula', '🖌️'], ['carioci', '🖍️']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Creionul îl ținem între degetul mare și arătător, sprijinit pe degetul mijlociu. Nu-l strângem prea tare.', s: { obiecte: [{ k: 'd', e: '✍️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum ținem creionul?', var: ['ușor, cu trei degete', 'în pumn, foarte strâns', 'cu dinții'], corect: 'ușor, cu trei degete', bine: 'Corect! Trei degete și mâna relaxată.', rau: 'Creionul îl ținem ușor, cu trei degete.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pensula o ținem tot ca pe un creion, dar puțin mai sus. Luăm vopsea doar pe vârful ei.', s: { obiecte: [{ k: 'd', e: '🖌️', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și când vreau altă culoare?' },
  { c: 'B', poza: 'arata', t: 'Atunci clătești pensula în paharul cu apă și o ștergi ușor de o cârpă. Așa culorile rămân curate.', s: { obiecte: rand([['pahar', '🥛'], ['carpa', '🧽']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce facem cu pensula înainte să luăm altă culoare?', var: ['o clătim în apă', 'o aruncăm', 'o lăsăm murdară'], corect: 'o clătim în apă', bine: 'Bravo! Pensula curată face culori frumoase.', rau: 'Clătim pensula în apă înainte de altă culoare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La final, avem grijă de unelte: spălăm pensulele, punem capacele la carioci și strângem totul la loc.', s: { obiecte: coloanaCuv([['p1', '1. Spăl pensulele'], ['p2', '2. Pun capacele'], ['p3', '3. Strâng la loc']], 100) } },
  { c: 'B', q: { text: 'De ce punem capacul la carioca?', var: ['ca să nu se usuce', 'ca să se strice', 'ca să se piardă'], corect: 'ca să nu se usuce', bine: 'Corect! Fără capac, carioca se usucă.', rau: 'Capacul păstrează carioca bună de folosit.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ținem ușor uneltele, lucrăm curat și le strângem la final.', s: { obiecte: [], card: { titlu: '⭐ Uneltele mele', randuri: ['Creionul: ușor, cu trei degete', 'Pensula: clătită între culori', 'La final: strâng totul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ținem creionul ușor, cu trei degete. Clătim pensula între culori și punem capacele la loc.' });
  return [
    e('Cu câte degete ținem creionul?', null, 'trei', ['unul', 'zece']),
    e('🥛 În ce clătim pensula?', 'În ce clătim pensula?', 'în apă', ['în lapte', 'în nisip']),
    e('Vopseaua o luăm pe...', null, 'vârful pensulei', ['toată mâna', 'masă']),
    e('🖍️ După ce desenăm, cariocile le...', 'După ce desenăm, ce facem cu cariocile?', 'închidem cu capac', ['lăsăm deschise', 'aruncăm']),
    e('La finalul orei, uneltele le...', null, 'strângem la loc', ['împrăștiem', 'ascundem sub bancă']),
  ];
}
