// Educație fizică, clasa I: Rostogolim, aruncăm la țintă, prindem după ricoșeu și lovim mingea cu piciorul. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-aruncare-prindere', titlu: 'Rostogolim, aruncăm și lovim mingea', icon: '🎯', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['1-educatie-fizica-aruncare-prindere-lovire'] };
export const CAPITOLE = ['Pornim', 'Rostogolim', 'Aruncăm la țintă', 'Lovim mingea', 'Regula'];

const ACASA = rand([['sosete', '🧦', 'șosete ghem'], ['moale', '🟡', 'minge moale'], ['cos', '🧺', 'ținta']], 140, { m: 90 });
const PASII_ARUNCARE = coloanaCuv([['a1', '1. Privesc ținta'], ['a2', '2. Brațul înapoi, sus'], ['a3', '3. Arunc înainte']], 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat să prindem și să pasăm mingea. Azi o rostogolim, o aruncăm la țintă și o lovim cu piciorul.', s: { obiecte: [{ k: 'd', e: '🎯', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acasă ne jucăm doar cu o minge moale sau cu o pereche de șosete făcută ghem. Ținta poate fi un coș de rufe gol.', s: { obiecte: ACASA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să arunc în casă cât de tare vreau?' },
  { c: 'B', poza: 'arata', t: 'Nu. În casă aruncăm încet, departe de geam, de lampă și de lucruri care se pot sparge. Aruncările tari le facem afară sau la sală.', s: { obiecte: cu(ACASA, 'cos', { lumina: true }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rostogolirea mingii: ne lăsăm pe vine, ținem mingea cu ambele mâini și o împingem pe podea, ca să alunece fără să sară.', s: { obiecte: coloanaCuv([['r1', '1. Mă las pe vine'], ['r2', '2. Mingea cu ambele mâini'], ['r3', '3. O împing pe podea']], 110) } },
  { c: 'B', poza: 'arata', t: 'Putem rostogoli mingea spre un coleg sau spre niște popice. Privim ținta, nu mâinile.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 140, y: 200, m: 80 }, { k: 'popice', e: '🎳', x: 484, y: 200, m: 110, lumina: true }] } },
  { c: 'B', q: { text: 'Pe unde merge mingea rostogolită?', var: ['pe podea', 'prin aer', 'în sus'], corect: 'pe podea', bine: 'Corect! Mingea rostogolită alunecă pe podea.', rau: 'Mingea rostogolită merge pe podea, fără să sară.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aruncarea cu o mână: ținem mingea mică în palmă, ducem brațul înapoi, pe deasupra umărului, și o aruncăm înainte, spre țintă.', s: { obiecte: PASII_ARUNCARE } },
  { c: 'B', poza: 'arata', t: 'Un secret: când arunci cu mâna dreaptă, piciorul stâng stă puțin în față. Așa aruncarea e mai puternică și nu ne dezechilibrăm.', s: { obiecte: cu(PASII_ARUNCARE, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Ce picior pui în față?', var: ['stângul', 'dreptul', 'niciunul'], corect: 'stângul', bine: 'Bravo! Piciorul opus mâinii stă în față.', rau: 'Când arunci cu mâna dreaptă, piciorul stâng stă în față.' } },
  { c: 'B', poza: 'arata', t: 'Și acum prinderea: lăsăm mingea să sară o dată în podea, o privim cum urcă și o prindem cu ambele palme.', s: { obiecte: [{ k: 'minge', e: '🏐', x: 312, y: 260, m: 90 }, { k: 'sus', w: 'sare o dată, apoi o prind', box: true, m: 26, x: 312, y: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mingea sare, eu o privesc și o prind.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lovirea cu piciorul: piciorul de sprijin stă lângă minge, iar cu partea dinăuntru a labei piciorului pasăm spre coleg.', s: { obiecte: rand([['picior', '👟', 'partea dinăuntru'], ['minge', '⚽', 'mingea']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Mingea o lovim cu piciorul doar afară sau la sală, niciodată în casă!' },
  { c: 'B', q: { text: 'Unde lovim mingea cu piciorul?', var: ['afară sau la sală', 'în sufragerie', 'lângă fereastră'], corect: 'afară sau la sală', bine: 'Corect! Acolo e loc destul și nu spargem nimic.', rau: 'Lovim mingea cu piciorul doar afară sau la sală.' } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului pasăm?', var: ['partea dinăuntru', 'călcâiul', 'genunchiul'], corect: 'partea dinăuntru', bine: 'Bravo! Așa mingea merge drept spre coleg.', rau: 'Pasăm cu partea dinăuntru a labei piciorului.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: rostogolim pe podea, aruncăm privind ținta și lovim mingea cu partea dinăuntru a piciorului, într-un loc sigur.', s: { obiecte: [], card: { titlu: '⭐ Mingea, un pas mai departe', randuri: ['Rostogolesc pe podea', 'Arunc cu o mână, privind ținta', 'Lovesc cu interiorul piciorului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rostogolim mingea pe podea, aruncăm privind ținta, cu piciorul opus în față, și pasăm cu partea dinăuntru a piciorului.' });
  return [
    e('🎳 Mingea rostogolită alunecă pe...', 'Mingea rostogolită pe unde alunecă?', 'podea', ['tavan', 'aer']),
    e('Arunci cu mâna dreaptă. În față stă piciorul...', null, 'stâng', ['drept', 'niciunul']),
    e('Când aruncăm la țintă, privim...', null, 'ținta', ['mâinile', 'tavanul']),
    e('⚽ Pasăm cu partea ... a labei piciorului.', 'Cu ce parte a labei piciorului pasăm mingea?', 'dinăuntru', ['de sus', 'din spate']),
    e('În casă ne jucăm cu...', null, 'o minge moale', ['o minge grea', 'un pahar']),
    e('Mingea care sare o dată o prindem cu...', null, 'ambele palme', ['un deget', 'genunchiul']),
  ];
}
