// Limba și literatura română, clasa a IV-a: găsim și corectăm greșelile de ortografie – cuvinte-capcană noi
// (cea / ce-a, cel / ce-l, sar / s-ar), cu proba desfacerii (ce a, ce îl) și proba cu „se va”; copii / copiii
// (proba cu fete / fetele); autoevaluarea (recitesc încet, subliniez, fac proba, corectez) pe un text cu patru
// greșeli și interevaluarea (îl ajut pe coleg arătându-i regula). Scrierea după DOOM3. Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ortografia', titlu: 'Găsim și corectăm greșelile de ortografie', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ortografia'] };
export const CAPITOLE = ['Pornim', 'Cuvinte cu cratimă', 'Copii sau copiii', 'Ne corectăm textul', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
// o pereche de cuvinte-capcană sus, cu propoziții-exemplu dedesubt
const doua = (a, b) => [
  { k: 'a', w: a, l: 'fără cratimă', box: true, bg: ALB, m: 46, x: 180, y: 70 },
  { k: 'b', w: b, l: 'cu cratimă', box: true, bg: GALBEN, m: 46, x: 444, y: 70 },
];
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 24, x: 312, y, ...alt });
const PERECHI = [
  ...coloanaCuv([['p1', 'cea  ·  ce-a'], ['p2', 'cel  ·  ce-l'], ['p3', 'sar  ·  s-ar']], 90, { m: 36, bg: GALBEN }, 85),
  { k: 'pl', w: 'se aud la fel, se scriu diferit', m: 22, c: GALBEN, x: 312, y: 350 },
];
const COPII = [
  ...coloanaCuv([['c1', 'un copil'], ['c2', 'doi copii'], ['c3', 'copiii clasei']], 90, { m: 30 }, 85, 180),
  ...coloanaCuv([['f1', 'o fată'], ['f2', 'două fete'], ['f3', 'fetele clasei']], 90, { m: 30, bg: VERDE }, 85, 444),
  { k: 'cl', w: 'copiii = acei copii anume: încă un i', m: 22, c: GALBEN, x: 312, y: 350 },
];
const PASII = coloanaCuv([
  ['s1', 'Recitesc încet, cuvânt cu cuvânt.'],
  ['s2', 'Subliniez cuvântul de care nu sunt sigur.'],
  ['s3', 'Fac proba sau caut în dicționar.'],
  ['s4', 'Scriu forma corectă deasupra.'],
], 80, { m: 22, bg: GALBEN }, 80);
const titlu = { k: 'tt', w: 'Excursia la munte, de Sorin', x: 312, y: 30, m: 22, c: GALBEN };
const TEXT = [titlu, ...coloanaCuv([
  ['g1', 'Doamna și copii clasei au mers la munte.'],
  ['g2', 'Pe drum, Ana ne-a arătat cea mai înaltă culme.'],
  ['g3', 'Mihai a zis că sar putea să ningă.'],
  ['g4', 'La cabană, ce-l mai mic cățel ne-a primit.'],
  ['g5', 'Ce-a mai frumoasă zi din toamnă!'],
], 90, { m: 20 }, 68)];
const TEXT_BUN = [titlu, ...coloanaCuv([
  ['g1', 'Doamna și copiii clasei au mers la munte.'],
  ['g2', 'Pe drum, Ana ne-a arătat cea mai înaltă culme.'],
  ['g3', 'Mihai a zis că s-ar putea să ningă.'],
  ['g4', 'La cabană, cel mai mic cățel ne-a primit.'],
  ['g5', 'Cea mai frumoasă zi din toamnă!'],
], 90, { m: 20, bg: VERDE }, 68)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să găsim greșelile de ortografie din textele noastre și să le corectăm. Pentru fiecare greșeală avem o probă, ca la un experiment.' },
  { c: 'C', poza: 'gandeste', t: 'Eu scriu repede și nici nu observ greșelile. Cum să le găsesc?' },
  { c: 'B', poza: 'arata', t: 'Le găsești mai ușor dacă știi unde se ascund. Multe greșeli stau la cuvintele-capcană: se aud la fel, dar unul se scrie cu cratimă, iar celălalt fără. Azi învățăm trei perechi noi.', s: { obiecte: PERECHI } },

  // Cuvinte cu cratimă
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima pereche: cea și ce-a. Cea, fără cratimă, arată spre cineva: fata cea mică, cea mai bună prietenă. Ce-a, cu cratimă, înseamnă ce și a, rostite împreună: Ce-a spus doamna?', s: { obiecte: [...doua('cea', 'ce-a'), prop('e1', 'Ea e cea mai bună prietenă.', 200, { bg: ALB }), prop('e2', 'Ce-a spus doamna?', 290, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Proba este desfacerea. Încercăm să spunem cuvintele întregi: ce a. Ce a spus doamna? Are sens, deci scriem ce-a. Ce a mai bună prietenă? Nu are sens, deci scriem cea, fără cratimă.', s: { obiecte: [...doua('cea', 'ce-a'), prop('e1', 'ce a mai bună prietenă', 200, { bg: ROSU, tai: true }), prop('e2', 'Ce a spus doamna? ✔', 290, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Mihaela este … mai rapidă alergătoare din clasă.', rostit: 'Mihaela este, ceva, mai rapidă alergătoare din clasă. Scriem cea, fără cratimă, sau ce-a, cu cratimă?', var: ['cea', 'ce-a'], corect: 'cea', bine: 'Bravo! Ce a mai rapidă nu are sens. Cea arată spre Mihaela, deci scriem fără cratimă.', rau: 'Facem proba: ce a mai rapidă nu are sens. Cea arată spre Mihaela, deci scriem cea, fără cratimă.' }, s: { obiecte: [...doua('cea', 'ce-a'), prop('e1', 'Mihaela este … mai rapidă alergătoare.', 240, { m: 22 })] } },
  { c: 'B', poza: 'arata', t: 'La băieți, cea devine cel: băiatul cel mic, cel mai înalt copac. Ce-l, cu cratimă, înseamnă ce îl: Ce-l doare pe cățel? Proba: ce îl doare. Are sens, deci punem cratimă.', s: { obiecte: [...doua('cel', 'ce-l'), prop('e1', 'Ion e cel mai înalt din clasă.', 200, { bg: ALB }), prop('e2', 'Ce-l doare pe cățel?', 290, { bg: GALBEN })] } },
  { c: 'B', q: { text: 'Nu știu … supără pe Matei.', rostit: 'Nu știu, ceva, supără pe Matei. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', var: ['ce-l', 'cel'], corect: 'ce-l', bine: 'Corect! Nu știu ce îl supără pe Matei. Desfacerea are sens, deci scriem ce-l.', rau: 'Facem proba: nu știu ce îl supără pe Matei. Are sens, deci scriem ce-l, cu cratimă.' }, s: { obiecte: [...doua('cel', 'ce-l'), prop('e1', 'Nu știu … supără pe Matei.', 240)] } },
  { c: 'B', poza: 'arata', t: 'A treia pereche: sar și s-ar. Sar vine de la a sări: eu sar coarda, iepurii sar. S-ar înseamnă se și ar, și e urmat de o acțiune: mama s-ar bucura. Proba: dacă putem spune se va, scriem s-ar. Mama se va bucura.', s: { obiecte: [...doua('sar', 's-ar'), prop('e1', 'Eu sar coarda în curte.', 200, { bg: ALB }), prop('e2', 'Mama s-ar bucura.  ·  Mama se va bucura.', 290, { bg: GALBEN, m: 22 })] } },
  { c: 'B', q: { text: 'Ia umbrela: … putea să plouă.', rostit: 'Ia umbrela, ceva, putea să plouă. Scriem sar, fără cratimă, sau s-ar, cu cratimă?', var: ['s-ar', 'sar'], corect: 's-ar', bine: 'Bravo! Putem spune: se va putea să plouă. Deci scriem s-ar, cu cratimă.', rau: 'Aici nu sare nimeni. Putem spune: se va putea să plouă. Deci scriem s-ar, cu cratimă.' }, s: { obiecte: [...doua('sar', 's-ar'), { k: 'um', e: '☔', m: 80, x: 312, y: 200 }, prop('e1', 'Ia umbrela: … putea să plouă.', 300)] } },

  // Copii sau copiii
  { cap: 2, c: 'B', poza: 'arata', t: 'Altă capcană stă la sfârșitul cuvântului. Un copil, doi copii: pluralul are doi i. Când arătăm anume care copii, adăugăm încă un i: copiii clasei, copiii mei.', s: { obiecte: COPII } },
  { c: 'B', poza: 'arata', t: 'Proba: punem în loc cuvântul fete. Doi copii, două fete. Copiii clasei, fetele clasei. Unde se potrivește fetele, cu le la sfârșit, scriem copiii, cu trei i.', s: { obiecte: cu(COPII, ['c3', 'f3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'La fel e și cu fiu! Un fiu, doi fii, iar fiii împăratului au plecat în lume.' },
  { c: 'B', q: { text: 'Mama își cheamă … la masă.', rostit: 'Mama își cheamă, ceva, la masă. Scriem copii, cu doi i, sau copiii, cu trei i?', var: ['copiii', 'copii'], corect: 'copiii', bine: 'Bravo! Proba: mama își cheamă fetele. Se potrivește fetele, deci copiii, cu trei i.', rau: 'Facem proba: mama își cheamă fetele la masă. Se potrivește fetele, deci scriem copiii, cu trei i.' }, s: { obiecte: [{ k: 'em', e: '🍲', m: 90, x: 312, y: 130 }, prop('e1', 'Mama își cheamă … la masă.', 280)] } },

  // Ne corectăm textul
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ne verificăm singuri textul, facem autoevaluare. Recitim încet, cuvânt cu cuvânt, așa cum am scris, nu cum am vrut să scriem. Subliniem cuvântul nesigur, facem proba și scriem deasupra forma corectă.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Sorin a scris câteva rânduri despre o excursie. În ele s-au ascuns patru greșeli. Citește rând cu rând, cu creionul sub fiecare cuvânt.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Ce cuvânt e greșit în primul rând?', rostit: null, var: ['copii', 'Doamna', 'munte'], corect: 'copii', bine: 'Bravo! Copiii clasei, adică acei copii anume. Proba: fetele clasei. Scriem cu trei i.', rau: 'Greșit este copii. Proba: fetele clasei. Deci copiii clasei, cu trei i.' }, s: { obiecte: cu(TEXT, 'g1', { lumina: true }) } },
  { c: 'B', q: { text: 'Rândul al doilea are vreo greșeală?', rostit: null, var: ['nu, e corect', 'da, la cea', 'da, la ne-a'], corect: 'nu, e corect', bine: 'Corect! Ce a mai înaltă nu are sens, deci cea e bine scris. Iar ne-a e bine, pentru că putem spune ne-au arătat.', rau: 'Rândul e corect. Ce a mai înaltă nu are sens, deci cea, fără cratimă. Iar ne-a e bine: putem spune ne-au arătat.' }, s: { obiecte: cu(TEXT, 'g2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'În rândul trei scriu s-ar, pentru că pot spune se va putea. În rândul patru, cel mai mic, fără cratimă. Și la sfârșit, cea mai frumoasă zi!', s: { obiecte: cu(TEXT, ['g3', 'g4', 'g5'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Toate patru, bravo! Uite textul corectat. Ai văzut că nu am schimbat nimic din ce era bine: corectăm doar după probă, nu la întâmplare.', s: { obiecte: TEXT_BUN } },
  { c: 'B', poza: 'arata', t: 'Când citești textul unui coleg ca să-l ajuți, faci interevaluare. Îi spui întâi ce ți-a plăcut. Apoi îi arăți cuvântul greșit și proba, iar el își corectează textul.', s: { obiecte: [{ k: 'em', e: '🧒📝👧', m: 100, x: 312, y: 140 }, prop('e1', 'Întâi ce e bine, apoi greșeala și proba.', 300, { bg: VERDE, m: 22 })] } },
  { c: 'B', q: { text: 'Colegul a scris sar în loc de s-ar. Ce îi spui?', rostit: null, var: ['Fă proba cu se va.', 'Ai scris urât!', 'Nu-i spun nimic.'], corect: 'Fă proba cu se va.', bine: 'Bravo! Îi arăți proba, iar el își găsește singur forma corectă. Așa nu mai greșește data viitoare.', rau: 'Un coleg bun ajută cu blândețe: îi arată proba cu se va. Așa își corectează singur greșeala.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim și cum corectăm greșelile.', s: { obiecte: [], card: { titlu: '⭐ Găsim și corectăm greșelile', randuri: ['Cea, cel: fără cratimă. Ce-a, ce-l: ce a, ce îl.', 'S-ar: putem spune se va. Sar vine de la a sări.', 'Doi copii, dar copiii clasei, cu trei i.', 'Recitesc încet, subliniez, fac proba, corectez.', 'La coleg: întâi ce e bine, apoi proba.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Facem proba: desfacem cuvintele. Dacă are sens, punem cratimă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ea este … mai bună prietenă a mea.', 'Ea este, ceva, mai bună prietenă a mea. Scriem cea, fără cratimă, sau ce-a, cu cratimă?', 'cea', ['ce-a'], 'Ce a mai bună nu are sens, deci cea.'),
    e('… a spus bunicul la telefon?', 'Ceva, a spus bunicul la telefon? Scriem cea, fără cratimă, sau ce-a, cu cratimă?', 'Ce-a', ['Cea'], 'Ce a spus bunicul? Are sens, deci ce-a, cu cratimă.'),
    e('Dacă ai veni, bunica … bucura.', 'Dacă ai veni, bunica, ceva, bucura. Scriem sar, fără cratimă, sau s-ar, cu cratimă?', 's-ar', ['sar'], 'Bunica se va bucura: putem spune se va, deci s-ar.'),
    e('În parc se jucau mulți …', 'În parc se jucau mulți, ceva. Scriem copii, cu doi i, sau copiii, cu trei i?', 'copii', ['copiii'], 'Mulți copii, ca multe fete: fără le la sfârșit, deci doi i.'),
    e('… mai înalt brad din pădure e lângă izvor.', 'Ceva, mai înalt brad din pădure e lângă izvor. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', 'Cel', ['Ce-l'], 'Ce îl mai înalt nu are sens, deci cel, fără cratimă.'),
    e('Cum se numește verificarea propriului text?', null, 'autoevaluare', ['interevaluare', 'dictare'], 'La autoevaluare îmi verific propriul text.'),
  ];
}
