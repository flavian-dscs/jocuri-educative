// Educație civică, clasa a III-a: Bunătatea opusă răutății – o întâmplare din curtea școlii, faptele bune mici,
// formele răutății (fapte, vorbe, excludere), gluma care rănește, repararea greșelii și bunătatea față de toți.
// Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-bunatatea', titlu: 'Bunătatea opusă răutății', icon: '💛', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-bunatatea'] };
export const CAPITOLE = ['Pornim', 'Ce este bunătatea', 'Ce este răutatea', 'Alegem binele', 'Regula'];

const CURTE = [
  { k: 'sara', e: '👧', l: 'Sara', x: 140, y: 170, m: 100 },
  { k: 'foi', e: '📄', x: 300, y: 120, m: 60 },
  { k: 'foi2', e: '📄', x: 400, y: 200, m: 50 },
  { k: 'vant', e: '🍃', x: 500, y: 130, m: 70 },
];
const DOUA = [
  { k: 'tb', w: 'BUNĂTATE', box: true, bg: '#bbf7d0', m: 24, x: 160, y: 45 },
  { k: 'tr', w: 'RĂUTATE', box: true, bg: '#fecaca', m: 24, x: 464, y: 45 },
  ...coloanaCuv([['b1', 'ajut'], ['b2', 'împart'], ['b3', 'spun o vorbă caldă'], ['b4', 'chem la joacă']], 115, { m: 20, bg: '#dcfce7' }, 62, 160),
  ...coloanaCuv([['r1', 'lovesc, stric'], ['r2', 'pun porecle'], ['r3', 'bârfesc'], ['r4', 'las pe cineva deoparte']], 115, { m: 20, bg: '#fee2e2' }, 62, 464),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre bunătate și despre opusul ei, răutatea. Încep cu o întâmplare din curtea unei școli.', s: { obiecte: [{ k: 'scoala', e: '🏫', x: 312, y: 170, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Era pauza mare. Sara ducea în brațe desenele clasei pentru expoziție. S-a împiedicat, iar foile s-au împrăștiat prin curte. Vântul le lua pe sus.', s: { obiecte: CURTE } },
  { c: 'B', poza: 'arata', t: 'Doi băieți au început să râdă și au călcat pe câteva desene. Matei a alergat după foile luate de vânt, iar Eliza a ajutat-o pe Sara să se ridice și s-o șteargă de praf.', s: { obiecte: [...CURTE, { k: 'matei', e: '🏃', l: 'Matei', x: 520, y: 300, m: 70 }, { k: 'eliza', e: '🤝', l: 'Eliza', x: 140, y: 320, m: 60 }] } },
  { c: 'C', poza: 'gandeste', t: 'Băieții care au râs au fost răi. Dar oare își dădeau seama că au rănit-o?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bună întrebare, ne întoarcem la ea. Întâi, bunătatea: înseamnă să-ți pese de ceilalți și să le faci bine fără să aștepți ceva în schimb. Matei și Eliza n-au cerut nimic. Au văzut că Sara are nevoie de ajutor și au ajutat.', s: { obiecte: randCuv([['pasa', 'îmi pasă'], ['ajut', 'ajut'], ['nimic', 'nu cer nimic în schimb']], 170, { m: 26, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'Bunătatea se vede în fapte mici: împarți gustarea cu cine a uitat-o pe a lui, îi explici unui coleg un exercițiu, îi ții ușa unei bunici, îi spui o vorbă caldă cuiva trist.', s: { obiecte: rand([['mar', '🍎', 'împart'], ['carte', '📘', 'explic'], ['usa', '🚪', 'țin ușa'], ['vorba', '💬', 'vorbă caldă']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Care faptă arată bunătate?', var: ['îi explic colegului exercițiul', 'îi ascund penarul', 'râd de greșeala lui'], corect: 'îi explic colegului exercițiul', bine: 'Bravo! Îl ajuți fără să ceri nimic în schimb. Asta e bunătate.', rau: 'Să ascunzi penarul sau să râzi de cineva îl rănește. Bunătatea înseamnă să-l ajuți.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Răutatea este opusul bunătății: să faci rău cuiva sau să te bucuri când suferă. Uneori se vede: cineva lovește, strică sau ia. Alteori se aude: porecle, batjocură, vorbe urâte pe la spate.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Mai există o răutate, tăcută. De exemplu, când un grup se înțelege să nu se mai joace cu un coleg, intenționat. Nimeni n-a lovit pe nimeni, dar colegul lăsat deoparte suferă la fel de mult.' },
  { c: 'B', q: { text: 'Ce fel de faptă este să-i pui cuiva o poreclă urâtă?', var: ['o răutate', 'o glumă nevinovată', 'o bunătate'], corect: 'o răutate', bine: 'Corect. Porecla urâtă rănește, chiar dacă cel care o spune râde.', rau: 'Porecla urâtă nu e o glumă nevinovată, pentru că îl rănește pe celălalt. Este o răutate.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu mă mai tachinez cu prietenii mei. Și râdem!' },
  { c: 'B', poza: 'arata', t: 'O glumă e bună când râdem toți, inclusiv cel despre care e gluma. Dacă el nu râde, se înroșește sau pleacă, gluma a devenit răutate. Atunci ne oprim și ne cerem iertare.', s: { obiecte: [{ k: 'g1', w: 'Râdem toți? Glumă.', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 120 }, { k: 'g2', w: 'Râde doar unul? Răutate.', box: true, bg: '#fecaca', m: 28, x: 312, y: 240 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Poate băieții nu s-au gândit cât o doare pe Sara. Dar oricine a greșit poate alege binele. A doua zi, ei i-au cerut iertare și au ajutat-o să refacă desenele pătate.', s: { obiecte: [{ k: 'iert', e: '🙏', x: 200, y: 160, m: 110 }, { k: 'desen', e: '🖍️', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce poate face cineva care a fost rău cu un coleg?', var: ['își cere iertare și repară', 'se preface că n-a fost nimic', 'dă vina pe altul'], corect: 'își cere iertare și repară', bine: 'Exact! Iertarea cerută sincer și o faptă bună repară mult.', rau: 'Nu ne prefacem și nu dăm vina pe altul. Ne cerem iertare și reparăm ce am stricat.' } },
  { c: 'B', poza: 'arata', t: 'Bunătatea nu e doar pentru prieteni. E ușor să le faci bine celor dragi. Adevărata bunătate o arăți și unui coleg cu care nu te joci de obicei, unui om necunoscut sau chiar cuiva care a greșit față de tine.' },
  { c: 'B', q: { text: 'Un coleg cu care nu te joci a uitat acasă creionul. Ce faci?', var: ['îi împrumut unul', 'nu e treaba mea', 'râd de el'], corect: 'îi împrumut unul', bine: 'Foarte frumos! Bunătatea nu alege doar prietenii.', rau: 'Bunătatea e pentru toți, nu doar pentru prieteni. Îi împrumuți un creion.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci o să fac în fiecare zi o faptă bună mică. Și le notez într-un caiet!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee frumoasă! Și o să observi ceva: când faci un bine, te simți și tu mai bine. Bunătatea se întoarce la cel care o dăruiește.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte diferența dintre bunătate și răutate.', s: { obiecte: [], card: { titlu: '⭐ Bunătatea opusă răutății', randuri: ['Bunătatea înseamnă să-ți pese și să faci bine.', 'Răutatea rănește prin fapte, vorbe sau excludere.', 'O glumă e bună doar dacă râdem toți.', 'Cine a greșit își cere iertare și repară.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bunătatea înseamnă să-ți pese de ceilalți și să le faci bine. Răutatea îi rănește.' });
  return [
    e('Bunătatea înseamnă să...', null, 'ajuți fără răsplată', ['ceri bani', 'faci doar ce vrei']),
    e('Care este opusul bunătății?', null, 'răutatea', ['modestia', 'curajul']),
    e('Un grup nu-l mai lasă pe un coleg la joacă, intenționat. Aceasta este...', null, 'o răutate', ['o glumă', 'o regulă']),
    e('Colegul nu râde la gluma ta și pleacă trist. Ce faci?', null, 'îmi cer iertare', ['mai spun una', 'râd mai tare']),
    e('Bunătatea o arătăm...', null, 'față de toți', ['doar prietenilor', 'doar acasă']),
    e('Care este o faptă bună mică?', null, 'o vorbă caldă', ['o poreclă', 'o bârfă']),
  ];
}
