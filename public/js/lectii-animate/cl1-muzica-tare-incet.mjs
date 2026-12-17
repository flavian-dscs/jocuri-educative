// Muzică și mișcare, clasa I: Nuanțele: forte, piano și mediu; sunetul care crește și scade; ecoul; tare fără să țipăm. Profesor: Noti.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-tare-incet', titlu: 'Nuanțele: forte și piano', icon: '🔊', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-tare-incet'] };
export const CAPITOLE = ['Pornim', 'Forte și piano', 'Crește și scade', 'Alegem nuanța', 'Regula'];

const tren = (mari) => [
  { k: 'tren', e: '🚂', x: 312, y: 100, m: 100 },
  ...['ciu1', 'ciu2', 'ciu3'].map((k, i) => ({ k, w: 'ciu', box: true, m: mari[i], x: 160 + i * 152, y: 260 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că putem cânta tare, încet sau mediu. Azi aflăm cum se schimbă nuanțele chiar în timpul cântecului.', s: { obiecte: randCuv([['n1', 'încet'], ['n2', 'mediu'], ['n3', 'tare']], 150) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Muzicienii au nume pentru nuanțe. Tare se spune forte, iar încet se spune piano. Pe note le scriu scurt, cu litera f și cu litera p.', s: { obiecte: [{ k: 'f', w: 'f  =  forte  =  tare', box: true, bg: '#fecdd3', m: 32, x: 312, y: 130 }, { k: 'p', w: 'p  =  piano  =  încet', box: true, bg: '#bfdbfe', m: 32, x: 312, y: 250 }] } },
  { c: 'C', poza: 'gandeste', t: 'Piano? Ca pianul?' },
  { c: 'B', poza: 'bucuros', t: 'Da, sunt cuvinte italienești! Pianul și-a primit numele de la ele, pentru că poate cânta și încet, și tare.', s: { obiecte: [{ k: 'pian', e: '🎹', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce înseamnă forte?', var: ['tare', 'încet', 'repede'], corect: 'tare', bine: 'Corect! Forte înseamnă tare.', rau: 'Forte înseamnă tare, iar piano înseamnă încet.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un sunet poate crește încetul cu încetul, din ce în ce mai tare. Ca un tren care se apropie: ciu, ciu, ciu!', s: { obiecte: tren([18, 30, 46]) } },
  { c: 'B', poza: 'arata', t: 'Și poate scădea, din ce în ce mai încet, ca trenul care se îndepărtează și abia se mai aude.', s: { obiecte: tren([46, 30, 18]) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să arăt cu mâinile: le depărtez când sunetul crește și le apropii când scade!' },
  { c: 'B', q: { text: 'Trenul se îndepărtează. Sunetul lui devine...', var: ['tot mai încet', 'tot mai tare', 'la fel'], corect: 'tot mai încet', bine: 'Bravo! Cu cât e mai departe, cu atât se aude mai încet.', rau: 'Trenul care pleacă se aude tot mai încet.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Jocul ecoului: un grup cântă un vers forte, iar alt grup îl repetă piano, ca ecoul din munți.', s: { obiecte: [{ k: 'munte', e: '⛰️', x: 312, y: 110, m: 100 }, ...randCuv([['g1', 'Grupa 1: f'], ['g2', 'Grupa 2: p']], 270)] } },
  { c: 'B', q: { text: 'Ecoul răspunde...', var: ['mai încet', 'mai tare'], corect: 'mai încet', bine: 'Corect! Ecoul vine de departe, deci mai încet.', rau: 'Ecoul răspunde mai încet, piano.' } },
  { c: 'B', poza: 'arata', t: 'Alegem nuanța după ce spune cântecul. Cântecul de leagăn îl cântăm piano. Un cântec de sărbătoare îl putem cânta forte.', s: { obiecte: [{ k: 'bebe', e: '👶', l: 'piano', x: 200, y: 150, m: 100 }, { k: 'sarb', e: '🎉', l: 'forte', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Cântecul de leagăn îl cântăm...', var: ['piano', 'forte'], corect: 'piano', bine: 'Corect! Piano, ca să adoarmă bebelușul.', rau: 'Cântecul de leagăn se cântă piano, adică încet.' } },
  { c: 'B', poza: 'arata', t: 'Dar forte nu înseamnă să țipăm! Cântăm tare, dar frumos, ca să ne păstrăm vocea sănătoasă.' },
  { c: 'B', q: { text: 'Cântăm forte. Cum facem?', var: ['tare, dar frumos', 'țipăm cât putem'], corect: 'tare, dar frumos', bine: 'Bravo! Vocea rămâne frumoasă și sănătoasă.', rau: 'Forte înseamnă tare, dar frumos, fără să țipăm.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: forte e tare, piano e încet, iar sunetul poate crește sau scădea. Alegem nuanța după cântec și nu țipăm.', s: { obiecte: [], card: { titlu: '⭐ Nuanțele', randuri: ['f, forte: tare; p, piano: încet', 'Sunetul poate crește sau scădea', 'Tare, dar fără să țipăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Forte înseamnă tare, piano înseamnă încet. Sunetul poate crește sau scădea, iar ecoul răspunde mai încet.' });
  return [
    e('Piano înseamnă...', null, 'încet', ['tare', 'repede']),
    e('Pe note, litera f înseamnă...', null, 'tare', ['încet', 'lent']),
    e('🚂 Trenul se apropie. Sunetul devine...', 'Trenul se apropie. Cum devine sunetul?', 'tot mai tare', ['tot mai încet']),
    e('⛰️ Ecoul repetă versul...', 'Cum repetă ecoul versul?', 'mai încet', ['mai tare']),
    e('Când cântăm forte, noi...', null, 'nu țipăm', ['țipăm', 'tăcem']),
    e('Nuanța medie e între...', null, 'tare și încet', ['sus și jos', 'repede și rar']),
  ];
}
