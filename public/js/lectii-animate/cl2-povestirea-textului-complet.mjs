// Comunicare în limba română, clasa a II-a (varianta Completă): povestim pe larg un text citit – de ce povestim; cele
// trei părți (începutul: cine, unde, când; cuprinsul: problema și ce fac personajele; încheierea: cum s-a terminat) și
// cuvintele care le anunță (a fost odată, într-o zi; deodată; în cele din urmă, de atunci); planul cu întrebările
// care se potrivesc oricărei povești; povestirea pe scurt (doar ce e important, legat cu cuvinte de ordine); povestim
// despre personaje (un text spus cu „eu” devine „Ana a…”); povestirea cu voce tare; capcane: începem cu sfârșitul,
// repetăm „și apoi”, ne oprim fără încheiere, adăugăm ce nu e în text.
// Varianta De bază: cl2-povestirea-textului. Text original: „Umbrela galbenă”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-povestirea-textului-complet', baza: 'cl2-povestirea-textului', titlu: 'Povestim ce am citit: început, cuprins, încheiere', icon: '☂️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-narativ-povestirea'] };
export const CAPITOLE = ['Pornim', 'Cele trei părți', 'Planul cu întrebări', 'Povestim pe scurt', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ALBASTRU = '#bfdbfe', ROZ = '#fecdd3';
// textul: patru alineate, fiecare pe două rânduri
const ALINEATE = [
  ['Într-o dimineață de primăvară,', 'Tudor pleca la școală cu umbrela lui galbenă.'],
  ['Deodată, a auzit un scâncet sub o bancă.', 'Acolo tremura un cățel ud leoarcă.'],
  ['Tudor a pus umbrela peste el', 'și a chemat-o pe doamna de la florărie.'],
  ['Doamna a luat cățelul la căldură, în florărie.', 'Tudor a ajuns la școală ud, dar fericit.'],
];
const TEXT = [
  { k: 'titlu', w: 'Umbrela galbenă', x: 340, y: 30, m: 26, c: GALBEN },
  ...ALINEATE.flatMap(([r1, r2], i) => [
    { k: `a${i}`, w: r1, box: true, m: 16, x: 340, y: 80 + i * 85 },
    { k: `a${i}b`, w: r2, box: true, m: 16, x: 340, y: 113 + i * 85 },
  ]),
];
const AL = (...i) => i.flatMap((n) => [`a${n}`, `a${n}b`]);
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: GALBEN });
// eticheta unei părți, în stânga textului
const parte = (w, y, bg = VERDE) => ({ k: 'parte', w, box: true, bg, m: 17, x: 62, y });

// cuvintele care anunță părțile
const coloana = (k, titlu, cuv, x, bg) => [
  { k: `${k}t`, w: titlu, m: 20, x, y: 50, c: GALBEN },
  ...coloanaCuv(cuv.map((w, i) => [`${k}${i}`, w]), 130, { m: 20, bg, x }, 90),
];
const SEMNALE = [
  ...coloana('i', 'începutul', ['A fost odată', 'Într-o zi'], 110, ALBASTRU),
  ...coloana('c', 'cuprinsul', ['Deodată', 'Dar atunci'], 312, ROZ),
  ...coloana('f', 'încheierea', ['În cele din urmă', 'De atunci'], 514, VERDE),
];
// planul: întrebările (stânga) și răspunsurile (dreapta)
const INTREBARI = coloanaCuv([['q0', 'Cine?'], ['q1', 'Unde? Când?'], ['q2', 'Ce problemă a apărut?'], ['q3', 'Ce au făcut personajele?'], ['q4', 'Cum s-a terminat?']], 60, { m: 18, bg: ALBASTRU, x: 160 }, 72);
const RASPUNSURI = coloanaCuv([['r0', 'Tudor'], ['r1', 'pe drum, dimineața'], ['r2', 'un cățel ud, sub bancă'], ['r3', 'umbrela și ajutorul'], ['r4', 'cățelul, la căldură']], 60, { m: 18, bg: VERDE, x: 455 }, 72);
const plan = (n) => [...INTREBARI, ...RASPUNSURI.slice(0, n)];
const PE_SCURT = [
  { k: 'pt', w: 'Pe scurt', x: 312, y: 40, m: 26, c: GALBEN },
  ...coloanaCuv([
    ['s1', 'Într-o dimineață, Tudor mergea la școală.'],
    ['s2', 'Deodată, a găsit un cățel ud sub o bancă.'],
    ['s3', 'L-a acoperit cu umbrela și a chemat ajutor.'],
    ['s4', 'În cele din urmă, cățelul a ajuns la căldură.'],
  ], 110, { m: 19 }, 72),
];
// cum spune personajul (sus) și cum povestim noi (jos)
const schimb = (a, b) => [
  { k: 'ra', w: a, box: true, m: 22, x: 312, y: 110 },
  { k: 'rs', w: '⬇', m: 36, c: '#fff', x: 312, y: 190 },
  { k: 'rb', w: b, box: true, bg: VERDE, m: 22, x: 312, y: 270 },
];
const GRESIT = coloanaCuv([
  ['g1', 'Tudor a ajuns la școală fericit.'],
  ['g2', 'Și apoi a găsit un cățel.'],
  ['g3', 'Și apoi a chemat-o pe doamna.'],
  ['g4', 'Și apoi…'],
], 80, { m: 22, bg: ROZ }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să povestim un text citit. Găsim părțile lui, facem un plan cu întrebări și povestim pe scurt, în ordine.' },
  { c: 'C', poza: 'gandeste', t: 'De ce să povestesc, dacă am citit deja textul?' },
  { c: 'B', poza: 'arata', t: 'Când povestești, arăți că ai înțeles. Și poți împărți cu alții o întâmplare frumoasă. Ascultă textul Umbrela galbenă.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Într-o dimineață de primăvară, Tudor pleca la școală cu umbrela lui galbenă. Deodată, a auzit un scâncet sub o bancă. Acolo tremura un cățel ud leoarcă.', s: { obiecte: lumina(AL(0, 1)) } },
  { c: 'B', poza: 'arata', t: 'Tudor a pus umbrela peste el și a chemat-o pe doamna de la florărie. Doamna a luat cățelul la căldură, în florărie. Tudor a ajuns la școală ud, dar fericit.', s: { obiecte: lumina(AL(2, 3)) } },
  { c: 'B', q: { text: 'De ce tremura cățelul?', rostit: null, var: ['era ud leoarcă', 'îi era foame', 'se juca'], corect: 'era ud leoarcă', bine: 'Bravo! Cățelul era ud leoarcă, de aceea tremura sub bancă.', rau: 'Al doilea alineat spune: tremura un cățel ud leoarcă. Îi era frig.' }, s: { obiecte: lumina(AL(1)) } },

  // Cele trei părți
  { cap: 1, c: 'B', poza: 'arata', t: 'O povestire are trei părți. Începutul ne spune cine, unde și când. Aici: Tudor, pe drumul spre școală, într-o dimineață de primăvară.', s: { obiecte: [...lumina(AL(0)), parte('început', 96)] } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul este partea cea mai lungă. Aici apare o problemă, iar personajele încearcă s-o rezolve. Cățelul tremură, iar Tudor îl acoperă și cheamă ajutor.', s: { obiecte: [...lumina(AL(1, 2)), parte('cuprins', 224, ROZ)] } },
  { c: 'B', poza: 'arata', t: 'Încheierea ne spune cum s-a terminat totul. Cățelul e la căldură, iar Tudor ajunge la școală ud, dar fericit.', s: { obiecte: [...lumina(AL(3)), parte('încheiere', 351, ALBASTRU)] } },
  { c: 'B', poza: 'arata', t: 'Unele cuvinte ne ajută să găsim părțile. A fost odată sau Într-o zi deschid începutul. Deodată anunță problema. În cele din urmă sau De atunci arată încheierea.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Ce cuvânt anunță problema din cuprins?', rostit: null, var: ['deodată', 'într-o dimineață', 'fericit'], corect: 'deodată', bine: 'Corect! Deodată ne pregătește pentru ceva neașteptat: cățelul de sub bancă.', rau: 'Într-o dimineață ne spune când începe. Deodată anunță ceva neașteptat, adică problema.' }, s: { obiecte: cu(SEMNALE, 'c0', { lumina: true }) } },
  { c: 'B', q: { text: 'Doamna a luat cățelul la căldură. Din ce parte a textului este?', rostit: null, var: ['încheierea', 'începutul', 'cuprinsul'], corect: 'încheierea', bine: 'Bravo! Aflăm cum s-a terminat necazul cățelului. Este încheierea.', rau: 'Propoziția ne spune cum s-a terminat totul. Ea face parte din încheiere.' }, s: { obiecte: TEXT } },

  // Planul cu întrebări
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să nu uităm nimic, facem un plan. Pentru orice poveste ne ajută aceleași întrebări. Cine? Unde și când? Ce problemă a apărut? Ce au făcut personajele? Cum s-a terminat?', s: { obiecte: plan(0) } },
  { c: 'B', poza: 'arata', t: 'Răspundem pe rând, scurt. Cine? Tudor. Unde și când? Pe drum spre școală, într-o dimineață de primăvară.', s: { obiecte: plan(2) } },
  { c: 'C', poza: 'bucuros', t: 'Ce problemă a apărut? Un cățel ud tremura sub o bancă!', s: { obiecte: plan(3) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ce a făcut Tudor? L-a acoperit cu umbrela și a chemat-o pe doamna de la florărie.', s: { obiecte: plan(4) } },
  { c: 'B', q: { text: 'Cum s-a terminat întâmplarea?', rostit: null, var: ['cățelul a ajuns la căldură', 'Tudor a pierdut umbrela', 'a început ploaia'], corect: 'cățelul a ajuns la căldură', bine: 'Corect! Doamna l-a luat în florărie, la căldură. Acum planul e complet.', rau: 'Ultimul alineat spune: doamna a luat cățelul la căldură. Așa s-a terminat.' }, s: { obiecte: plan(4) } },

  // Povestim pe scurt
  { cap: 3, c: 'B', poza: 'arata', t: 'Răspunsurile, spuse în ordine și legate între ele, devin povestirea pe scurt. Ascultă. Într-o dimineață, Tudor mergea la școală. Deodată, a găsit un cățel ud sub o bancă. L-a acoperit cu umbrela și a chemat ajutor. În cele din urmă, cățelul a ajuns la căldură.', s: { obiecte: PE_SCURT } },
  { c: 'B', poza: 'arata', t: 'Pe scurt înseamnă doar ce e important. Culoarea umbrelei e frumoasă, dar putem povesti și fără ea. Fără cățel, însă, nu mai avem poveste!', s: { obiecte: cu(PE_SCURT, 's2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Ce amănunt poate lipsi din povestirea pe scurt?', rostit: null, var: ['umbrela era galbenă', 'cățelul tremura', 'doamna l-a ajutat'], corect: 'umbrela era galbenă', bine: 'Bravo! Culoarea umbrelei nu schimbă întâmplarea. Celelalte sunt importante.', rau: 'Fără cățelul care tremura sau fără ajutorul doamnei, povestea nu se înțelege. Culoarea umbrelei poate lipsi.' } },
  { c: 'B', poza: 'arata', t: 'Când povestim, spunem cine a făcut fiecare lucru: Tudor a găsit, doamna a luat. Iar dacă textul e spus cu eu, schimbăm. Ana scrie: Am găsit un arici. Noi povestim: Ana a găsit un arici.', s: { obiecte: schimb('Ana scrie: Am găsit un arici.', 'Ana a găsit un arici.') } },
  { c: 'B', q: { text: 'Ana scrie: Am hrănit ariciul cu mere. Cum povestim noi?', rostit: null, var: ['Ana a hrănit ariciul.', 'Am hrănit ariciul.', 'Eu am hrănit ariciul.'], corect: 'Ana a hrănit ariciul.', bine: 'Corect! Povestim despre Ana, așa că spunem: Ana a hrănit ariciul.', rau: 'Noi nu suntem Ana. Povestim despre ea: Ana a hrănit ariciul.' }, s: { obiecte: schimb('Ana scrie: Am hrănit ariciul cu mere.', '?') } },
  { c: 'B', poza: 'arata', t: 'Când povestim cu voce tare, vorbim clar și nu prea repede. Ne uităm la cei care ne ascultă, ca să vedem dacă ne înțeleg.', s: { obiecte: [{ k: 'ra', e: '🗣️', x: 200, y: 180, m: 100 }, { k: 'rb', e: '👂👀', x: 440, y: 180, m: 90 }] } },

  // Capcane
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Pot să povestesc eu? Tudor a ajuns la școală fericit. Și apoi a găsit un cățel. Și apoi a chemat-o pe doamna. Și apoi…', s: { obiecte: GRESIT } },
  { c: 'B', poza: 'arata', t: 'Două capcane deodată! Ai început cu sfârșitul, iar și apoi se repetă mereu. Începem cu începutul și schimbăm cuvintele: mai întâi, apoi, după aceea, în cele din urmă.', s: { obiecte: [...cu(GRESIT, 'g1', { tai: true }), { k: 'ok', w: 'mai întâi · apoi · după aceea · în cele din urmă', box: true, bg: VERDE, m: 18, x: 312, y: 380 }] } },
  { c: 'B', poza: 'arata', t: 'Altă capcană: ne oprim la jumătate. Fără încheiere, cine ascultă rămâne cu o întrebare: și ce s-a întâmplat cu cățelul?', s: { obiecte: [...cu(PE_SCURT, 's4', { tai: true, bg: ROZ }), { k: 'ok', w: '❓', m: 50, x: 560, y: 326 }] } },
  { c: 'B', q: { text: 'Ce propoziție NU are loc în povestire?', rostit: 'Ce propoziție nu are loc în povestire?', var: ['Cățelul a zburat pe un nor.', 'Tudor a chemat ajutor.', 'Cățelul tremura sub bancă.'], corect: 'Cățelul a zburat pe un nor.', bine: 'Bravo! În text nu zboară nimeni pe nori. Povestim doar ce am citit.', rau: 'Tudor a chemat ajutor, iar cățelul tremura: amândouă sunt în text. Zborul pe nor e inventat.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum povestim un text citit.', s: { obiecte: [], card: { titlu: '⭐ Povestim ce am citit', randuri: ['Începutul: cine, unde, când. Cuprinsul: problema și ce fac personajele.', 'Încheierea: cum s-a terminat totul.', 'Planul: Cine? Unde? Când? Ce problemă? Ce au făcut? Cum s-a terminat?', 'Pe scurt: doar ce e important, în ordine, cu mai întâi, apoi, în cele din urmă.', 'Povestim despre personaje: Tudor a găsit, Ana a scris.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începutul: cine, unde, când. Cuprinsul: problema. Încheierea: cum s-a terminat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce parte a povestirii ne spune cine, unde și când?', null, 'începutul', ['cuprinsul', 'încheierea']),
    b('Unde apare problema într-o povestire?', null, 'în cuprins', ['la început', 'în titlu']),
    b('Ce a pus Tudor peste cățel?', null, 'umbrela', ['haina', 'ghiozdanul'], 'Amintește-ți textul Umbrela galbenă.'),
    // mediu
    e('Ce cuvânt anunță, de obicei, o întâmplare neașteptată?', null, 'deodată', ['a fost odată', 'de atunci'], 'Cuvântul acesta ne pregătește pentru o problemă.'),
    e('Mihai scrie: Am plantat o lalea. Cum povestim noi?', null, 'Mihai a plantat o lalea.', ['Am plantat o lalea.', 'Eu am plantat o lalea.'], 'Povestim despre personaj: Mihai a făcut.'),
    e('Ce întrebare ne ajută să găsim încheierea?', null, 'Cum s-a terminat?', ['Cine este?', 'Unde se petrece?'], 'Încheierea ne spune cum s-a terminat totul.'),
    // de gândire
    e('Care propoziție poate deschide o povestire?', null, 'A fost odată un pescar.', ['În cele din urmă, au plecat.', 'Deodată, s-a rupt plasa.'], 'Cuvintele a fost odată deschid începutul.'),
    e('Ce lipsește? Ioana a găsit un pui căzut din cuib. Deodată, puiul a început să piuie.', null, 'încheierea', ['începutul', 'personajul'], 'Nu aflăm cum s-a terminat întâmplarea.'),
  ];
}
