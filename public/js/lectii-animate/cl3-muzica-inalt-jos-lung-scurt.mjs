// Muzică și mișcare, clasa a III-a: Înălțimea și durata în același sunet: înalt sau jos, lung sau scurt;
// sunetele desenate ca bare (sus = înalt, lungă = lung); pătrimea (ta), optimile (ti-ti) și doimea nouă (ta-a, două bătăi);
// finalul jos și lung al cântecelor; jocul statuilor cu două reguli. Cântec original: „Cucul din pădure”. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-inalt-jos-lung-scurt', titlu: 'Înalt sau jos, lung sau scurt, în cântece', icon: '📊', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-inalt-jos-lung-scurt'] };
export const CAPITOLE = ['Pornim', 'Două însușiri', 'Ta, ti-ti și ta-a', 'În cântec', 'Regula'];

// Un sunet desenat ca bară: cu cât stă mai sus, e mai înalt; cu cât e mai lungă, ține mai mult.
const bara = (k, lung, x, y, bg, l) => ({ k, w: lung ? '━━━━━━━━' : '━━', box: true, bg, m: 26, x, y, ...(l ? { l } : {}) });
// Jetoanele de durată.
const JET = { ta: { w: '━━━━', bg: '#bfdbfe' }, ti: { w: '━━  ━━', bg: '#fde68a' }, taa: { w: '━━━━━━━━', bg: '#bbf7d0' } };
const jet = (k, tip, x, y, l) => ({ k, ...JET[tip], box: true, m: 28, x, y, l });
const card = (k, w, y, bg) => ({ k, w, box: true, bg, m: 26, x: 312, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Până acum ai ascultat separat cât de sus e un sunet și cât ține. Azi le ascultăm pe amândouă deodată, chiar în cântece.', s: { obiecte: rand([['n1', '🎵', ''], ['n2', '🎶', ''], ['n3', '🎵', '']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe amândouă deodată? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare sunet are o înălțime: este mai înalt sau mai jos. Și are o durată: ține mai mult sau mai puțin. Le auzim împreună, în același sunet.', s: { obiecte: [card('c1', 'Înălțimea: înalt sau jos', 130, '#fde68a'), card('c2', 'Durata: lung sau scurt', 230, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Ciripitul vrăbiei este înalt și scurt: cip, cip! Dangătul clopotului mare din turn este jos și lung: daaang. Fiecare sunet răspunde la două întrebări.', s: { obiecte: rand([['vrabie', '🐦', 'înalt și scurt'], ['clopot', '🔔', 'jos și lung']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Fluierul arbitrului, la sfârșitul meciului, sună subțire și ține mult. Sunetul este...', var: ['înalt și lung', 'jos și scurt', 'jos și lung'], corect: 'înalt și lung', bine: 'Corect! E subțire, deci înalt, și ține mult, deci lung.', rau: 'Sunetul subțire este înalt, iar cel care ține mult este lung. Deci: înalt și lung.' }, s: { obiecte: [{ k: 'fluier', e: '⚽', m: 110, x: 312, y: 160, l: 'fiiiiit!' }] } },
  { c: 'B', poza: 'arata', t: 'Putem desena sunetele ca niște bare. Cu cât bara stă mai sus, cu atât sunetul e mai înalt. Cu cât bara e mai lungă, cu atât sunetul ține mai mult.', s: { obiecte: [bara('b1', false, 200, 90, '#fde68a', 'înalt și scurt'), bara('b2', true, 420, 280, '#bfdbfe', 'jos și lung')] } },
  { c: 'B', poza: 'arata', t: 'Uite cucul: cu-cu! Primul sunet stă mai sus, al doilea mai jos. Amândouă sunt scurte, așa că barele sunt mici, dar stau la înălțimi diferite.', s: { obiecte: [bara('b1', false, 240, 120, '#fde68a', 'cu'), bara('b2', false, 380, 220, '#fde68a', 'cu'), { k: 'cuc', e: '🐦', m: 60, x: 80, y: 330 }] } },
  { c: 'B', q: { text: 'Care bară arată un sunet înalt și lung?', var: ['bara verde', 'bara roșie', 'bara galbenă'], corect: 'bara verde', bine: 'Bravo! Bara verde stă sus și e cea mai lungă.', rau: 'Sunetul înalt stă sus, iar cel lung are bara lungă. Bara verde le are pe amândouă.' }, s: { obiecte: [bara('b1', true, 180, 90, '#bbf7d0', 'verde'), bara('b2', false, 330, 290, '#fecdd3', 'roșie'), bara('b3', false, 480, 180, '#fde68a', 'galbenă')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Știi deja jetoanele ta și ti-ti. Ta ține o bătaie, iar ti-ti sunt două sunete repezi pe o singură bătaie. Muzicienii le spun pătrime și optimi.', s: { obiecte: [jet('j1', 'ta', 200, 160, 'ta: pătrimea'), jet('j2', 'ti', 424, 160, 'ti-ti: două optimi')] } },
  { c: 'B', poza: 'arata', t: 'Azi cunoști un sunet și mai lung: doimea. Se citește ta-a și ține două bătăi. Pe jetonul ei, linia e cea mai lungă.', s: { obiecte: [jet('j1', 'ta', 130, 160, 'ta: pătrimea'), jet('j2', 'ti', 300, 160, 'ti-ti: două optimi'), { ...jet('j3', 'taa', 490, 160, 'ta-a: doimea'), lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci un ta-a ține cât doi de ta, puși unul după altul?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pe ta-a ținem vocea și numărăm în gând: unu, doi. Mâna alunecă lin pe bancă și nu bate a doua oară.', s: { obiecte: [jet('j1', 'ta', 200, 120, 'ta'), jet('j4', 'ta', 424, 120, 'ta'), { k: 'egal', w: '=', m: 44, c: '#fde68a', x: 312, y: 200 }, jet('j3', 'taa', 312, 280, 'ta-a')] } },
  { c: 'B', q: { text: 'Cât ține doimea, adică ta-a?', var: ['două bătăi', 'o bătaie', 'jumătate de bătaie'], corect: 'două bătăi', bine: 'Corect! Doimea ține cât două pătrimi.', rau: 'Ta ține o bătaie, iar ta-a ține cât doi de ta: două bătăi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Am compus un cântec nou, Cucul din pădure: Cântă cucul în pădure, cu-cu, cu-cu, cu-cuuu! Fiecare cu ține o bătaie, iar ultimul coboară și ține două.', s: { obiecte: [...[55, 145, 235, 325, 415].map((x, i) => ({ ...jet(`k${i}`, 'ta', x, 250, 'cu'), m: 16 })), { ...jet('k6', 'taa', 540, 250, 'cuuu'), m: 16 }], creta: ['Cântă cucul în pădure,', 'cu-cu, cu-cu, cu-cuuu!'], cretaY: 40 } },
  { c: 'B', q: { text: 'Ultimul cuuu coboară și ține două bătăi. Sunetul lui este...', rostit: 'Ultimul cu coboară și ține două bătăi. Sunetul lui este...', var: ['jos și lung', 'înalt și scurt', 'înalt și lung'], corect: 'jos și lung', bine: 'Bravo! Coboară, deci e mai jos, și ține două bătăi, deci e lung.', rau: 'Ultimul sunet coboară, deci e jos, și ține două bătăi, deci e lung.' } },
  { c: 'B', poza: 'arata', t: 'Multe cântece se termină așa: cu un sunet mai jos și mai lung, ca și cum melodia s-ar așeza să se odihnească. Ascultă finalul cântecelor tale preferate!', s: { creta: [], obiecte: [bara('b1', false, 120, 110, '#fde68a'), bara('b2', false, 240, 150, '#fde68a'), bara('b3', false, 340, 200, '#fde68a'), bara('b4', true, 500, 280, '#bbf7d0', 'final: jos și lung')] } },
  { c: 'B', poza: 'arata', t: 'Acum jucăm statuile muzicale cu două reguli! La sunet înalt și scurt, sărim ușor pe vârfuri. La sunet jos și lung, ne lăsăm încet pe genunchi. Când muzica tace, înghețăm.', s: { obiecte: rand([['s1', '🦘', 'sar'], ['s2', '🧎', 'mă las jos'], ['s3', '🗿', 'îngheț']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'În joc, auzi un sunet jos și lung. Ce faci?', var: ['mă las pe genunchi', 'sar pe vârfuri', 'bat din palme'], corect: 'mă las pe genunchi', bine: 'Corect! Sunetul jos și lung ne trage încet în jos.', rau: 'La sunetul jos și lung ne lăsăm încet pe genunchi. Sărim doar la sunetul înalt și scurt.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare sunet are o înălțime și o durată. Pe ta numărăm o bătaie, iar pe ta-a numărăm două.', s: { obiecte: [], card: { titlu: '⭐ Înălțimea și durata', randuri: ['Înălțimea: sunetul e înalt sau jos', 'Durata: sunetul e lung sau scurt', 'Ta, pătrimea: o bătaie. Ti-ti: două sunete pe o bătaie', 'Ta-a, doimea: două bătăi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înălțimea spune dacă sunetul e înalt sau jos. Durata spune cât ține: ta o bătaie, ta-a două bătăi.' });
  return [
    e('Ciripitul vrăbiei este...', null, 'înalt și scurt', ['jos și lung', 'jos și scurt']),
    e('Doimea se citește...', null, 'ta-a', ['ti-ti', 'ta']),
    e('Câte bătăi ține ta-a?', null, 'două', ['una', 'patru']),
    e('Pe tablă, o bară așezată sus arată un sunet...', null, 'înalt', ['jos', 'scurt']),
    e('O bară foarte lungă arată un sunet...', null, 'lung', ['scurt', 'înalt']),
    e('Ti-ti înseamnă...', null, 'două sunete pe o bătaie', ['un sunet lung', 'o pauză']),
  ];
}
