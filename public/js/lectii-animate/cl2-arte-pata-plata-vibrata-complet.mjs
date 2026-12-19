// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): pata de culoare și nuanța; pata plată (uniformă:
// culoare bine amestecată în godeu, destulă dintr-odată, pensulă lată, tușe alăturate în aceeași direcție, cât e udă) și
// pata vibrată (nuanțe deschise și închise: cu alb pe paletă, cu o culoare vecină, prin tamponare cu buretele); când o
// alegem pe fiecare; lumina și umbra cu nuanțe; capcanele (prea multă apă, revenim peste uscat, amestecăm prea mult);
// aplicăm: o compoziție la mare cu ambele pete; Luchian și Grigorescu. Varianta De bază: cl2-arte-pata-plata-vibrata. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-pata-plata-vibrata-complet', baza: 'cl2-arte-pata-plata-vibrata', titlu: 'Pata plată și pata vibrată', icon: '🖌️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-pata-plata-vibrata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un cartonaș colorat, ca o pată de culoare
const GOL = (n) => '\u00a0'.repeat(n);
const pata = (k, bg, x, y, lat = 2, m = 50, alt = {}) => ({ k, w: GOL(lat), box: true, bg, m, x, y, ...alt });
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const UNELTE = rand([['pens', '🖌️', 'pensula'], ['bur', '🧽', 'buretele'], ['deget', '👆', 'degetul']], 150, { m: 90 });
// nuanțe de albastru, de la deschis la închis
const NUANTE = [['n1', '#bfdbfe', 'deschis'], ['n2', '#60a5fa', ''], ['n3', '#2563eb', ''], ['n4', '#1e3a8a', 'închis']].map(([k, bg, l], i) => ({ ...pata(k, bg, 140 + i * 115, 150, 3, 50), l }));
const PLATA = pata('plata', '#2563eb', 312, 130, 6, 70, { l: 'pată plată' });
const PASI_PLATA = coloanaCuv([['r1', 'Culoarea bine amestecată, destulă'], ['r2', 'Pensulă lată'], ['r3', 'Tușe alăturate, în aceeași direcție']], 230, { m: 22 }, 55);
const VIBR = ['#1e3a8a', '#1d4ed8', '#3b82f6', '#0e7490', '#60a5fa', '#93c5fd'];
const VIBRATA = (x0 = 252, y0 = 100) => VIBR.map((bg, i) => pata('v' + i, bg, x0 + (i % 3) * 60, y0 + Math.floor(i / 3) * 60, 2, 34));
const PALETA = [{ k: 'paleta', e: '🎨', l: 'paleta', m: 90, x: 150, y: 120 }, et('pa1', 'albastru + puțin alb', 430, 90, '#bfdbfe'), et('pa2', 'albastru + puțin verde', 430, 150, '#99f6e4'), et('pa3', 'albastru + puțin violet', 430, 210, '#c4b5fd')];
const TAMPON = [{ k: 'bur', e: '🧽', l: 'buretele, în două nuanțe', m: 90, x: 190, y: 150 }, { k: 'coroana', e: '🌳', l: 'frunzișul tamponat', m: 110, x: 434, y: 150 }];
const ALEGEM = [et('a1', 'pata plată', 170, 90, '#bfdbfe', 28), et('a2', 'pata vibrată', 454, 90, '#bbf7d0', 28), et('a3', 'mesaj clar: afiș, steag, semn', 170, 170, '#eff6ff', 20), et('a4', 'viață, mișcare: cer, apă, iarbă', 454, 170, '#f0fdf4', 20)];
const MAR = [{ k: 'mar', e: '🍎', l: 'roșu, galben și violet', m: 120, x: 312, y: 150, lumina: true }];
const CAPCANE = coloanaCuv([['k1', 'prea multă apă: bălți și margini'], ['k2', 'revenim peste uscat: dungi'], ['k3', 'amestecăm prea mult: pata se face plată']], 110, { m: 21, bg: '#fee2e2' }, 80);
const MARE = [
  { k: 'cer', e: '☁️', l: 'cerul: pată vibrată', m: 80, x: 170, y: 80 },
  { k: 'apa', e: '🌊', l: 'marea: pată vibrată', m: 100, x: 170, y: 240 },
  { k: 'barca', e: '⛵', l: 'barca: pată plată, roșie', m: 110, x: 454, y: 170, lumina: true },
];
const PICTORI = [{ k: 'flori', e: '💐', l: 'florile lui Luchian', x: 190, y: 150, m: 110 }, { k: 'camp', e: '🌾', l: 'câmpurile lui Grigorescu', x: 434, y: 150, m: 110 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pictăm pe larg cu două feluri de pete: pata plată și pata vibrată. La sfârșit le punem pe amândouă într-un tablou.' },
  { c: 'B', poza: 'arata', t: 'O pată de culoare este un loc colorat, fără contur desenat în jur. O facem cu pensula, cu buretele sau chiar cu degetul.', s: { obiecte: UNELTE } },
  { c: 'C', poza: 'gandeste', t: 'Și toate petele arată la fel?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Unele au aceeași culoare peste tot, altele au nuanțe. O nuanță este o variantă a aceleiași culori, mai deschisă sau mai închisă. Cerul de dimineață și cerul de seară sunt nuanțe de albastru.', s: { obiecte: NUANTE } },
  { c: 'B', q: { text: 'Albastrul deschis și albastrul închis sunt...', var: ['nuanțe de albastru', 'culori fără legătură'], corect: 'nuanțe de albastru', bine: 'Corect! E aceeași culoare, albastrul, mai deschis sau mai închis.', rau: 'Sunt nuanțe ale aceleiași culori. Amândouă sunt albastru, doar unul e mai deschis.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pata plată are aceeași culoare peste tot, fără locuri mai deschise sau mai închise. Spunem că este uniformă, ca un cartonaș colorat.', s: { obiecte: [PLATA] } },
  { c: 'B', poza: 'arata', t: 'Pregătim culoarea în godeu: amestecăm bine guașa cu puțină apă, până nu mai vedem dungi. Facem destulă culoare dintr-odată, ca să nu se termine la jumătate.', s: { obiecte: [PLATA, ...cu(PASI_PLATA, 'r1', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Luăm o pensulă lată. Tragem tușe una lângă alta, în aceeași direcție, de exemplu de la stânga la dreapta. Fiecare tușă o atinge pe cea de dinainte, cât e încă udă.', s: { obiecte: [PLATA, ...cu(PASI_PLATA, ['r2', 'r3'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce pensulă alegem pentru o pată plată mare?', var: ['lată', 'subțire', 'uscată'], corect: 'lată', bine: 'Bravo! Pensula lată acoperă repede locul, fără dungi.', rau: 'Pentru o pată plată mare luăm pensula lată. Ea acoperă repede și uniform.' } },
  { c: 'B', poza: 'arata', t: 'Pata vibrată are nuanțe: într-un loc e mai deschisă, în altul mai închisă. Pare vie, de parcă lumina s-ar mișca pe ea.', s: { obiecte: [{ ...PLATA, x: 150 }, ...VIBRATA(392, 100), { k: 'lv', w: 'pată vibrată', m: 22, c: '#fde68a', x: 452, y: 230 }] } },
  { c: 'B', poza: 'arata', t: 'Prima cale: pe paletă punem culoarea și, alături, puțin alb. Luăm cu pensula când mai mult alb, când mai puțin. Punem tușe mici, una lângă alta.', s: { obiecte: cu(PALETA, 'pa1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua cale: adăugăm o culoare vecină. La albastru merge puțin verde sau puțin violet. Nu amestecăm de tot, ca nuanțele să se vadă.', s: { obiecte: cu(PALETA, ['pa2', 'pa3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia cale este tamponarea. Atingem hârtia ușor cu buretele înmuiat în două nuanțe de verde. Rămân urme mici, ca frunzișul unui copac.', s: { obiecte: TAMPON } },
  { c: 'B', q: { text: 'Cum obținem o pată vibrată?', var: ['nuanțe puse alăturat', 'o singură culoare', 'doar apă curată'], corect: 'nuanțe puse alăturat', bine: 'Corect! Tușele mici, în nuanțe apropiate, fac pata să vibreze.', rau: 'Pata vibrată are nuanțe puse una lângă alta. Cu o singură culoare, pata iese plată.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alegi tu. Te întrebi: vreau un mesaj clar sau vreau viață și mișcare? Pentru mesaj clar, pata plată. Pentru viață, pata vibrată.', s: { obiecte: ALEGEM } },
  { c: 'B', q: { text: 'Pictăm un semn de circulație, ușor de văzut de departe. Ce pată folosim?', var: ['plată', 'vibrată'], corect: 'plată', bine: 'Corect! Culoarea uniformă se vede clar și repede.', rau: 'Un semn trebuie să se vadă clar. Folosim pata plată, cu aceeași culoare peste tot.' } },
  { c: 'B', q: { text: 'Pictăm o pajiște cu iarba mișcată de vânt. Ce pată folosim?', var: ['vibrată', 'plată'], corect: 'vibrată', bine: 'Bravo! Nuanțele de verde fac iarba să pară că se mișcă.', rau: 'Iarba mișcată de vânt are multe nuanțe. O pictăm cu pata vibrată.' } },
  { c: 'C', poza: 'bucuros', t: 'Am pictat un măr cu roșu, puțin galben și puțin violet. Pare rotund și lucios!', s: { obiecte: MAR } },
  { c: 'B', poza: 'arata', t: 'Ai observat ceva important! Nuanțele deschise arată unde bate lumina. Nuanțele închise arată umbra. Așa mărul pare rotund, nu turtit.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană la pata plată: prea multă apă. Culoarea se adună în bălți, iar la uscare apar margini și pete. Luăm apă puțină.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ne întoarcem cu pensula peste un loc pe jumătate uscat. Apar dungi și urme. Lucrăm repede, tușă lângă tușă, și nu revenim.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Capcana pentru pata vibrată: amestecăm prea mult. Nuanțele se topesc într-una singură, iar pata se face plată sau chiar murdară. Ne oprim la timp.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai frecat mult nuanțele una în alta. Ce s-a întâmplat cu pata vibrată?', var: ['s-a făcut plată', 'a devenit mai vie', 's-a făcut transparentă'], corect: 's-a făcut plată', bine: 'Corect! Nuanțele s-au amestecat de tot și au devenit o singură culoare.', rau: 'Când amestecăm prea mult, nuanțele se topesc într-una singură. Pata nu mai vibrează, ci se face plată.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O compoziție este o lucrare în care așezăm mai multe lucruri împreună, pe aceeași foaie. Pictăm acum o compoziție la mare, cu ambele pete.' },
  { c: 'B', poza: 'arata', t: 'Cerul și marea le pictăm cu pata vibrată, în multe nuanțe de albastru și verde. Barca o pictăm cu pata plată, roșie, după ce marea s-a uscat.', s: { obiecte: MARE } },
  { c: 'B', q: { text: '⛵ De ce pictăm barca cu o pată plată, roșie?', rostit: 'De ce pictăm barca cu o pată plată, roșie?', var: ['ca să se vadă clar', 'ca să pară udă', 'ca să dispară'], corect: 'ca să se vadă clar', bine: 'Bravo! Pata plată, roșie, iese în față pe marea plină de nuanțe.', rau: 'Barca trebuie să se vadă clar pe apa vie. Pata plată, roșie, o scoate în față.' } },
  { c: 'B', poza: 'arata', t: 'Și pictorii români au iubit pata vibrată. Ștefan Luchian a pictat flori, iar Nicolae Grigorescu câmpuri și care cu boi, cu tușe mici, în multe nuanțe.', s: { obiecte: PICTORI } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare pictez un buchet de flori, cu tușe mici, ca Luchian!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre pata plată și pata vibrată.', s: { obiecte: [], card: { titlu: '⭐ Pata plată și pata vibrată', randuri: ['Pata plată are aceeași culoare peste tot.', 'O pictăm cu pensula lată, în aceeași direcție.', 'Pata vibrată are nuanțe deschise și închise.', 'O facem cu alb, cu o culoare vecină sau cu buretele.', 'Într-o compoziție le folosim pe amândouă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pata plată are aceeași culoare peste tot. Pata vibrată are nuanțe mai deschise și mai închise, puse în tușe mici.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pata cu aceeași culoare peste tot este...', null, 'plată', ['vibrată'], 'Pata plată este uniformă: la fel peste tot.'),
    b('Pata cu nuanțe deschise și închise este...', null, 'vibrată', ['plată'], 'Nuanțele alăturate fac pata să vibreze.'),
    b('Culoarea o amestecăm într-un...', null, 'godeu', ['șorț', 'penar'], 'Godeul este vasul mic în care amestecăm culoarea.'),
    // mediu
    e('O variantă mai deschisă sau mai închisă a unei culori se numește...', null, 'nuanță', ['contur', 'pensulă'], 'Albastrul deschis și albastrul închis sunt nuanțe de albastru.'),
    e('🧽 Atingem hârtia ușor cu buretele. Tehnica se numește...', 'Atingem hârtia ușor cu buretele. Cum se numește tehnica?', 'tamponare', ['hașurare', 'gravură'], 'Când atingem hârtia ușor cu buretele, tamponăm.'),
    e('Ca să deschidem o nuanță de verde, adăugăm puțin...', null, 'alb', ['negru', 'maro'], 'Albul face culoarea mai deschisă.'),
    // de gândire
    e('Pata plată a ieșit cu dungi. Ce am greșit?', null, 'am revenit peste uscat', ['am amestecat bine', 'am luat pensula lată'], 'Tragem tușele repede, una lângă alta, și nu revenim peste locul pe jumătate uscat.'),
    e('Pe un cer vibrat pictăm o casă galbenă care să se vadă clar. Cu ce pată pictăm casa?', null, 'plată', ['vibrată'], 'Pata plată se vede clar pe un fond plin de nuanțe.'),
  ];
}
