// Limba și literatura română, clasa a IV-a: solicitări formale și informale – ce putem solicita (un obiect, o
// informație, un ajutor, o permisiune, o explicație); situația de comunicare decide forma (cu cine vorbim, unde
// suntem); solicitarea informală (cei apropiați, cu tu) și solicitarea formală (adulți din afara familiei,
// instituții, cu dumneavoastră); părțile solicitării formale (salutul și adresarea, cine sunt, ce solicit, motivul,
// mulțumirea); solicitarea clară; cum primim răspunsul (acceptare, refuz politicos, altă variantă). Continuă
// cl3-cererea. Dialogurile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-solicitari', titlu: 'Solicitări formale și informale', icon: '🙋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-solicitari'] };
export const CAPITOLE = ['Pornim', 'Formal sau informal', 'Solicitarea formală', 'Răspunsul', 'Regula'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });
const TIPURI = [
  { k: 'tt', w: 'Ce putem solicita?', m: 26, c: '#fde68a', x: 312, y: 50 },
  ...[['t1', '📦', 'un obiect'], ['t2', 'ℹ️', 'o informație'], ['t3', '🤝', 'un ajutor'], ['t4', '✅', 'o permisiune'], ['t5', '💡', 'o explicație']]
    .map(([k, e, l], i) => ({ k, e, l, m: 60, x: 72 + i * 120, y: 190 })),
];
const DOUA = [
  { k: 'h1', w: 'Solicitarea informală', m: 22, c: '#bfdbfe', x: 160, y: 45 },
  { k: 'h2', w: 'Solicitarea formală', m: 22, c: '#bbf7d0', x: 464, y: 45 },
  { k: 'e1', e: '👫', l: 'familia, prietenii, colegii', m: 70, x: 160, y: 140 },
  { k: 'e2', e: '🏛️', l: 'adulți din afara familiei', m: 70, x: 464, y: 140 },
  { k: 'x1', w: 'Mă ajuți puțin, te rog?', box: true, bg: '#bfdbfe', m: 19, x: 160, y: 265 },
  { k: 'x2', w: 'V-aș ruga să mă ajutați.', box: true, bg: '#bbf7d0', m: 19, x: 464, y: 265 },
  { k: 'y1', w: 'te rog, mersi', box: true, m: 17, x: 160, y: 340 },
  { k: 'y2', w: 'vă rog, vă mulțumesc', box: true, m: 17, x: 464, y: 340 },
];
const SAH = [
  { k: 'em', e: '♟️', x: 312, y: 70, m: 80 },
  { k: 'a1', w: 'Către Ioana: Știi când e cercul de șah? Vii și tu?', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 190 },
  { k: 'a2', w: 'Către doamna secretară: ?', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 290 },
];
const SAH2 = cu(SAH, 'a2', { w: 'Bună ziua! Ați putea să-mi spuneți când e cercul de șah?', m: 17, lumina: true });
const PARTI = coloanaCuv([
  ['p1', '👋 Salutul și adresarea'],
  ['p2', '🙋 Cine sunt (dacă nu mă cunoaște)'],
  ['p3', '📝 Ce solicit, spus clar'],
  ['p4', '❓ Motivul'],
  ['p5', '🙏 Mulțumirea'],
], 60, { m: 21, bg: '#e0f2fe' }, 72);
const ANA = [
  { k: 'an', w: 'La secretariatul școlii', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['r1', 'Bună ziua, doamnă secretară!'],
    ['r2', 'Sunt Ana, din clasa a IV-a B.'],
    ['r3', 'V-aș ruga să-mi spuneți când are loc cercul de șah.'],
    ['r4', 'Aș vrea să mă înscriu și eu.'],
    ['r5', 'Vă mulțumesc!'],
  ], 100, { m: 18 }, 62),
];
const ATLAS = [
  { k: 'em', e: '🗺️', x: 312, y: 90, m: 80 },
  { k: 'fr', w: 'Bună ziua! V-aș ruga să-mi împrumutați atlasul.', box: true, bg: '#fde68a', m: 18, x: 312, y: 220 },
  { k: 'fr2', w: 'Am un proiect despre râurile țării.', box: true, bg: '#fde68a', m: 18, x: 312, y: 290 },
];
const RASP = coloanaCuv([
  ['q1', '✅ Acceptă: Desigur, cu plăcere!'],
  ['q2', '❌ Refuză politicos: Îmi pare rău, acum nu se poate.'],
  ['q3', '🔄 Propune altceva: Poți reveni mâine?'],
], 90, { m: 19 }, 95).map((o, i) => ({ ...o, bg: ['#bbf7d0', '#fecdd3', '#bfdbfe'][i] }));
const NOI = coloanaCuv([
  ['n1', 'Dacă e da: Vă mulțumesc!'],
  ['n2', 'Dacă e nu: Înțeleg. Mulțumesc oricum!'],
  ['n3', 'Sau întrebăm: Când aș putea reveni?'],
], 100, { m: 20, bg: '#fef3c7' }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să facem solicitări. A solicita înseamnă a cere ceva: un obiect, o informație, un ajutor, o permisiune sau o explicație.', s: { obiecte: TIPURI } },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am învățat cererea politicoasă. Ce e nou acum?' },
  { c: 'B', poza: 'arata', t: 'Azi facem un pas mai departe. Aceeași dorință o putem spune în două feluri: formal sau informal. Alegem felul potrivit după situația de comunicare, adică după cine ne ascultă și unde suntem.' },

  // Formal sau informal
  { cap: 1, c: 'B', poza: 'arata', t: 'Solicitarea informală o folosim cu cei apropiați: familia, prietenii, colegii. Le spunem tu și vorbim mai liber: Mă ajuți puțin, te rog?', s: { obiecte: lumina(DOUA, ['h1', 'x1', 'y1'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Solicitarea formală o folosim cu adulții din afara familiei și în locuri precum secretariatul, biblioteca sau cabinetul medicului. Le spunem dumneavoastră și folosim formule alese: aș dori, v-aș ruga, ați putea.', s: { obiecte: lumina(DOUA, ['h2', 'x2', 'y2'], '#bbf7d0') } },
  { c: 'B', q: { text: 'Care solicitare este formală?', rostit: null, var: ['V-aș ruga să-mi spuneți ora.', 'Zi-mi cât e ceasul!', 'Știi cât e ceasul?'], corect: 'V-aș ruga să-mi spuneți ora.', bine: 'Corect! V-aș ruga și forma spuneți arată respect. Așa vorbim cu un adult pe care nu îl cunoaștem bine.', rau: 'Știi cât e ceasul este informală, potrivită pentru un prieten. Zi-mi cât e ceasul sună ca o poruncă. Formală este: V-aș ruga să-mi spuneți ora.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Ana vrea să afle când este cercul de șah. Prietenei ei îi spune simplu: Știi când e cercul de șah? Vii și tu? Dar dacă întreabă la secretariat, ce îi spune doamnei secretare?', s: { obiecte: SAH } },
  { c: 'C', poza: 'gandeste', t: 'Bună ziua! Ați putea să-mi spuneți când e cercul de șah, vă rog?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai salutat, ai folosit ați putea și vă rog. Ai cerut aceeași informație, dar în forma potrivită pentru un adult de la secretariat.', s: { obiecte: SAH2 } },
  { c: 'B', q: { text: 'Cui îi faci o solicitare informală?', rostit: null, var: ['vărului tău', 'medicului', 'doamnei directoare'], corect: 'vărului tău', bine: 'Bravo! Vărul face parte din familie, deci îi spui tu: Îmi împrumuți bicicleta, te rog?', rau: 'Medicului și doamnei directoare le vorbim formal, cu dumneavoastră. Solicitarea informală e pentru cei apropiați, ca vărul tău.' } },

  // Solicitarea formală
  { cap: 2, c: 'B', poza: 'arata', t: 'O solicitare formală reușită are cinci părți. Salutul și adresarea. Cine sunt, dacă persoana nu mă cunoaște. Ce solicit, spus clar. Motivul. Și, la sfârșit, mulțumirea.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ascultă solicitarea Anei la secretariat. Bună ziua, doamnă secretară! Sunt Ana, din clasa a patra B. V-aș ruga să-mi spuneți când are loc cercul de șah. Aș vrea să mă înscriu și eu. Vă mulțumesc!', s: { obiecte: ANA } },
  { c: 'B', poza: 'arata', t: 'Observă cum s-a prezentat Ana: doar numele și clasa. Atât îi trebuie doamnei secretare. Adresa sau numărul de telefon nu le spunem decât dacă un părinte ne-a spus că e nevoie.', s: { obiecte: lumina(ANA, 'r2') } },
  { c: 'B', q: { text: 'Ce parte lipsește din solicitarea de pe tablă?', rostit: null, var: ['mulțumirea', 'salutul', 'motivul'], corect: 'mulțumirea', bine: 'Corect! Avem salutul, solicitarea și motivul, proiectul despre râuri. Lipsește la sfârșit: Vă mulțumesc!', rau: 'Bună ziua este salutul, iar proiectul despre râuri este motivul. Lipsește mulțumirea de la sfârșit.' }, s: { obiecte: ATLAS } },
  { c: 'B', poza: 'arata', t: 'O solicitare bună este și clară. Dacă spui doar aș dori o carte, bibliotecara nu știe ce să-ți aducă. Spune exact ce dorești: aș dori o carte despre planete, pentru copii.' },
  { c: 'B', q: { text: 'Care solicitare este mai clară?', rostit: null, var: ['Aș dori un caiet de matematică.', 'Aș dori ceva pentru școală.'], corect: 'Aș dori un caiet de matematică.', bine: 'Bravo! Vânzătoarea știe exact ce să-ți dea, fără alte întrebări.', rau: 'Ceva pentru școală poate fi orice. Solicitarea clară spune exact: un caiet de matematică.' } },

  // Răspunsul
  { cap: 3, c: 'B', poza: 'arata', t: 'Cel care primește solicitarea poate răspunde în trei feluri. Poate accepta. Poate refuza politicos. Sau poate propune altă variantă, de exemplu altă zi.', s: { obiecte: RASP } },
  { c: 'C', poza: 'gandeste', t: 'Doamna mi-a spus tu: Poți reveni mâine? Pot să-i răspund și eu cu tu?' },
  { c: 'B', poza: 'arata', t: 'Nu. Adulții le spun adesea tu copiilor, dar tu le răspunzi tot cu dumneavoastră: Bine, revin mâine. Vă mulțumesc!' },
  { c: 'B', poza: 'arata', t: 'Și noi primim răspunsul frumos. Dacă e da, mulțumim. Dacă e nu, acceptăm calm și mulțumim oricum. Putem întreba și când am putea reveni.', s: { obiecte: NOI } },
  { c: 'B', q: { text: 'Bibliotecara spune: Atlasul e împrumutat până vineri. Ce răspunzi?', rostit: null, var: ['Bine, revin vineri. Mulțumesc!', 'Dar eu îl vreau acum!', 'Mersi, pa!'], corect: 'Bine, revin vineri. Mulțumesc!', bine: 'Perfect! Ai acceptat răspunsul, ai găsit o soluție și ai mulțumit.', rau: 'Insistența nu ajută, iar mersi, pa e pentru prieteni. Spunem: Bine, revin vineri. Mulțumesc!' } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă un coleg nu-mi poate da creionul, îi spun: Nu-i nimic, mersi! Apoi întreb pe altcineva.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem solicitările.', s: { obiecte: [], card: { titlu: '⭐ Solicitări formale și informale', randuri: ['Informală: celor apropiați, cu tu și te rog.', 'Formală: adulților din afara familiei, cu dumneavoastră.', 'Formal: salut, cine sunt, ce solicit, motivul, mulțumesc.', 'Spunem clar exact ce dorim.', 'La un refuz, acceptăm calm și mulțumim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Celor apropiați le cerem informal, cu tu. Adulților din afara familiei, formal, cu dumneavoastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă a solicita?', null, 'a cere ceva', ['a refuza ceva', 'a povesti ceva'], 'Solicităm un obiect, o informație, un ajutor, o permisiune sau o explicație.'),
    e('Care solicitare este informală?', null, 'Îmi dai mingea, te rog?', ['V-aș ruga să-mi dați mingea.', 'Ați putea să-mi dați mingea?']),
    e('Ce spui la ghișeul muzeului?', null, 'Aș dori un bilet, vă rog.', ['Dă-mi un bilet!', 'Un bilet, repede!']),
    e('Cu ce începe o solicitare formală?', null, 'cu salutul', ['cu mulțumirea', 'cu motivul'], 'Întâi salutul și adresarea: Bună ziua, doamnă bibliotecară!'),
    e('Care solicitare este clară?', null, 'Aș dori o carte despre dinozauri.', ['Aș dori și eu ceva.', 'Dați-mi aia.'], 'Spunem exact ce dorim.'),
    e('Un adult îți spune tu. Cum îi răspunzi?', null, 'cu dumneavoastră', ['tot cu tu', 'nu îi răspund'], 'Adulților din afara familiei le răspundem cu dumneavoastră.'),
  ];
}
