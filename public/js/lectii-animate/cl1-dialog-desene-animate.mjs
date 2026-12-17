// Comunicare în limba română, clasa I: dialog despre desene animate și filme pentru copii – spunem ce ne-a
// plăcut și de ce, vorbim despre personaje, deosebim realul de imaginar, timpul la ecran. Desenul animat
// „Ariciul Țepușel” este inventat pentru această lecție. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dialog-desene-animate', titlu: 'Dialog: desene animate și filme pentru copii', icon: '📺', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-dialog-desene-animate'] };
export const CAPITOLE = ['Pornim', 'Desenul animat', 'Personajele', 'Real sau imaginar', 'Regula'];

const scena = (e, w, m = 28) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const ARICI = { k: 'ari', e: '🦔', l: 'Țepușel', x: 180, y: 150, m: 100 };
const IEPURE = { k: 'iep', e: '🐇', l: 'Pufi', x: 444, y: 150, m: 100 };
const TITLU = { k: 'tit', w: 'Ariciul Țepușel', box: true, bg: '#fde68a', m: 30, x: 312, y: 50 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi stăm de vorbă despre desene animate și filme pentru copii. Îți plac?' },
  { c: 'C', poza: 'bucuros', t: 'Da! Mă uit la desene după ce îmi fac temele.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când vorbim despre un desen animat, spunem ce ne-a plăcut și de ce: Mi-a plăcut desenul, pentru că personajele sunt vesele.', s: { obiecte: scena('📺', 'Mi-a plăcut, pentru că…', 26) } },
  { c: 'B', poza: 'arata', t: 'Hai să ne imaginăm un desen animat nou: Ariciul Țepușel. Țepușel aleargă la o întrecere prin pădure, cu prietenul lui, iepurașul Pufi.', s: { obiecte: [TITLU, ARICI, IEPURE, { k: 'pad', e: '🌲🌳🌲', x: 312, y: 320, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Pe drum, Pufi se împiedică și se lovește la lăbuță. Țepușel se oprește, îl ajută să se ridice și merg împreună până la sosire. Ajung ultimii, dar zâmbesc.', s: { obiecte: [TITLU, { ...ARICI, x: 260 }, { ...IEPURE, x: 364 }, { k: 'pad', e: '🏁', x: 520, y: 300, m: 80 }] } },
  { c: 'B', q: { text: 'Despre cine este desenul animat?', var: ['ariciul Țepușel', 'o vulpe', 'un urs'], corect: 'ariciul Țepușel', bine: 'Bravo! Țepușel este personajul principal.', rau: 'Desenul animat este despre ariciul Țepușel și prietenul lui, Pufi.' } },
  { c: 'B', q: { text: 'Cum este Țepușel?', var: ['un prieten bun', 'leneș', 'mincinos'], corect: 'un prieten bun', bine: 'Corect! L-a ajutat pe Pufi, deși a pierdut întrecerea.', rau: 'Țepușel s-a oprit să-l ajute pe Pufi. Este un prieten bun.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Bipo, care este personajul tău preferat din desene?' },
  { c: 'B', poza: 'bucuros', t: 'Îmi plac personajele care ajută și spun adevărul. Când vorbim despre un personaj, spunem cum este și ce face.', s: { obiecte: scena('🦸', 'Cum este? Ce face?') } },
  { c: 'B', q: { text: 'Colegul spune: Mie îmi place mai mult Pufi. Ce îi răspunzi?', var: ['De ce îți place?', 'Ai greșit!', 'Pufi e urât!'], corect: 'De ce îți place?', bine: 'Bravo! Cu o întrebare, dialogul merge mai departe.', rau: 'Fiecare are personajul lui preferat. Îl întrebăm: De ce îți place?' }, s: { obiecte: [IEPURE] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În desene, animalele vorbesc, mașinile zboară și roboții gătesc. Asta este imaginar, adică inventat. În realitate, ariciul nu vorbește!', s: { obiecte: [{ k: 'em', e: '🦔💬', x: 200, y: 150, m: 90 }, { k: 'fr', e: '🚗☁️', x: 424, y: 150, m: 90 }, { k: 'w', w: 'imaginar = inventat', box: true, m: 28, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Ce se întâmplă doar în desene?', var: ['un arici vorbește', 'un arici doarme', 'un arici mănâncă'], corect: 'un arici vorbește', bine: 'Corect! În realitate, animalele nu vorbesc ca oamenii.', rau: 'Ariciul doarme și mănâncă de-adevăratelea, dar nu vorbește. Asta e doar în desene.' } },
  { c: 'B', poza: 'arata', t: 'Alegem desene și filme potrivite vârstei noastre. Le privim cu un adult alături și nu stăm mult în fața ecranului. Apoi ieșim la joacă!', s: { obiecte: [{ k: 'em', e: '📺⏰', x: 200, y: 160, m: 90 }, { k: 'fr', e: '⚽🌳', x: 424, y: 160, m: 90 }] } },
  { c: 'B', q: { text: 'Cât stăm în fața ecranului?', var: ['puțin timp', 'toată ziua', 'toată noaptea'], corect: 'puțin timp', bine: 'Bravo! Puțin timp, apoi ne jucăm și ne mișcăm.', rau: 'Stăm puțin în fața ecranului, ca să ne odihnim ochii și să ne jucăm.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim despre desene animate și filme.', s: { obiecte: [], card: { titlu: '⭐ Vorbim despre desene', randuri: ['Spun ce mi-a plăcut și de ce.', 'Spun cum este personajul și ce face.', 'Știu ce e real și ce e imaginar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem ce ne-a plăcut și de ce, și știm ce e real și ce e imaginar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum spui părerea despre un film?', null, 'Mi-a plăcut, pentru că…', ['E prost.', 'Nu știu.']),
    e('Ce este imaginar?', null, 'o mașină care zboară', ['o pisică ce doarme', 'un copil care citește']),
    e('Ce întrebare pui despre un desen animat?', null, 'Ce ți-a plăcut?', ['Ce oră e?', 'Unde e ghiozdanul?']),
    e('De ce l-a ajutat Țepușel pe Pufi?', null, 'era prietenul lui', ['voia să câștige', 'era supărat']),
    e('Cum privim desenele?', null, 'puțin, cu un adult', ['toată noaptea', 'singuri, mult timp']),
    e('Ce spunem despre un personaj?', null, 'cum e, ce face', ['cât costă', 'ce oră e']),
  ];
}
