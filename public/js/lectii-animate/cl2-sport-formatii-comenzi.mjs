// Educație fizică, clasa a II-a: Comanda în două părți (pregătire și execuție), trecerea din coloana câte unul
// în coloana câte doi, pornirea la „Înainte... marș!” și oprirea la „Grupa... stai!”. Profesor: Iepu.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-formatii-comenzi', titlu: 'Comenzi, coloana câte doi, pornim și ne oprim', icon: '📣', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['2-educatie-fizica-formatii-comenzi'] };
export const CAPITOLE = ['Pornim', 'Comanda în două părți', 'Coloana câte doi', 'Pornirea și oprirea', 'Regula'];

// comanda: partea de pregătire și partea de execuție
const comanda = (pr, ex, lum) => [
  { k: 'p1', w: pr, box: true, m: 32, l: 'ne pregătim', x: 200, y: 150, ...(lum === 1 ? { lumina: true } : {}) },
  { k: 'p2', w: ex, box: true, m: 32, bg: '#bbf7d0', l: 'acum!', x: 440, y: 150, ...(lum === 2 ? { lumina: true } : {}) },
];
// coloana câte unul, numărată unu, doi
const coloana1 = [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', l: i % 2 ? '2' : '1', m: 46, x: 312, y: 40 + i * 62 }));
// coloana câte doi: cei cu doi au venit lângă cei cu unu
const coloana2 = (lum = false) => [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', l: i % 2 ? '2' : '1', m: 56, x: i % 2 ? 372 : 252, y: 90 + Math.floor(i / 2) * 100, ...(lum && i % 2 ? { lumina: true } : {}) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ne-am așezat în linie și în coloană câte unul. Azi învățăm cum sună o comandă, cum facem coloana câte doi și cum pornim și ne oprim toți deodată.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice comandă are două părți. Prima parte ne pregătește, iar a doua ne spune: acum!', s: { obiecte: comanda('Înainte...', 'marș!'), creta: ['pregătire ... execuție!'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'La „Înainte...” ne pregătim, dar nu ne mișcăm încă. Abia la „marș!” facem primul pas.', s: { obiecte: comanda('Înainte...', 'marș!', 2), creta: ['pregătire ... execuție!'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă pornesc la prima parte, am pornit prea devreme?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ascultăm comanda până la capăt. La fel e și la „La dreapta... aliniați!”: abia la „aliniați” întoarcem capul și ne potrivim locul.', s: { obiecte: comanda('La dreapta...', 'aliniați!', 2), creta: ['pregătire ... execuție!'], cretaY: 290 } },
  { c: 'B', q: { text: 'Când facem primul pas la comanda „Înainte... marș!”?', rostit: 'Când facem primul pas la comanda Înainte, marș?', var: ['la marș', 'la înainte', 'oricând vrem'], corect: 'la marș', bine: 'Corect! Prima parte ne pregătește, a doua ne pornește.', rau: 'Abia la marș facem primul pas. Prima parte doar ne pregătește.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Din coloana câte unul facem coloana câte doi. Întâi numărăm din față spre spate: unu, doi, unu, doi.', s: { creta: [], obiecte: coloana1 } },
  { c: 'B', poza: 'arata', t: 'La comandă, cei cu doi fac un pas oblic înainte și se așază lângă colegul cu unu din fața lor. Acum stăm câte doi, umăr lângă umăr.', s: { obiecte: coloana2(true) } },
  { c: 'C', poza: 'gandeste', t: 'Și cu perechea mea trebuie să merg în pas?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Pornim amândoi cu același picior și păstrăm distanța de un braț față de perechea din față.', s: { obiecte: coloana2() } },
  { c: 'B', q: { text: 'În coloana câte doi, cine face pasul oblic înainte?', var: ['cei cu doi', 'cei cu unu', 'toți deodată'], corect: 'cei cu doi', bine: 'Bravo! Cei cu unu rămân pe loc, cei cu doi vin lângă ei.', rau: 'Pasul oblic înainte îl fac cei care au spus doi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pornirea: la „Înainte... marș!” pornim toți cu piciorul stâng. Așa coloana merge în pas, ca un trenuleț.', s: { obiecte: coloana2(), creta: ['Înainte... marș!  →  pornim cu stângul'], cretaY: 375 } },
  { c: 'B', poza: 'arata', t: 'Oprirea: la „Grupa... stai!” mai facem un pas și alipim celălalt picior. Rămânem în poziția drepți, la locul nostru.', s: { obiecte: coloana2(), creta: ['Grupa... stai!  →  un pas și alipim'], cretaY: 375 } },
  { c: 'B', q: { text: 'Cu ce picior pornim la „marș!”?', rostit: 'Cu ce picior pornim la comanda marș?', var: ['stângul', 'dreptul', 'oricare'], corect: 'stângul', bine: 'Corect! Toți pornim cu stângul, ca să mergem în pas.', rau: 'La marș pornim toți cu piciorul stâng.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să exersez acasă, pe loc: înainte, marș, apoi stai!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Faci mers pe loc, cu genunchii sus, într-un loc liber, fără mobilă în jur. Roagă un adult să îți dea comenzile.', s: { obiecte: [{ k: 'loc', e: '🚶', l: 'mers pe loc', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'La comanda „Grupa... stai!”, ce facem?', rostit: 'La comanda Grupa, stai, ce facem?', var: ['un pas și alipim', 'ne așezăm jos', 'alergăm mai departe'], corect: 'un pas și alipim', bine: 'Bravo! Un pas, alipim piciorul și stăm drepți.', rau: 'La stai mai facem un pas și alipim celălalt picior.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm comanda până la capăt, facem coloana câte doi numărând unu, doi și pornim cu piciorul stâng.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Comenzile', randuri: ['Comanda: pregătire... execuție!', 'Câte doi: cei cu 2 vin lângă cei cu 1', 'Marș: pornim cu stângul. Stai: alipim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O comandă are o parte de pregătire și una de execuție. În coloana câte doi, cei cu doi vin lângă cei cu unu. Pornim cu stângul, iar la stai alipim piciorul.' });
  return [
    e('📣 La „Înainte... marș!”, partea care ne pornește este...', 'La comanda Înainte, marș, care parte ne pornește?', 'marș', ['înainte', 'niciuna']),
    e('La marș, pornim cu piciorul...', null, 'stâng', ['drept', 'oricare']),
    e('Pentru coloana câte doi, întâi numărăm...', null, 'unu, doi', ['până la zece', 'colegii cu ochelari']),
    e('În coloana câte doi stăm cu perechea...', null, 'umăr lângă umăr', ['spate în spate', 'la doi metri']),
    e('🧍 La „Grupa... stai!” mai facem un pas și...', 'La comanda Grupa, stai, mai facem un pas și ce facem?', 'alipim piciorul', ['sărim', 'ne așezăm']),
    e('Dacă pornim la prima parte a comenzii, am pornit...', null, 'prea devreme', ['exact la timp', 'prea târziu']),
  ];
}
