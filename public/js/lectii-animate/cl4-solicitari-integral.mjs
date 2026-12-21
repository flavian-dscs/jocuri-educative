// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre solicitările formale și
// informale – ce știm deja (cererea politicoasă: te rog, vă rog, mulțumesc; pronumele de politețe dumneavoastră, cu
// verbul la plural); ce putem solicita (obiect, informație, ajutor, permisiune, explicație); situația de comunicare
// (cu cine vorbesc, unde sunt, ce cer); solicitarea informală și formală; semnele registrului (salutul, adresarea,
// forma verbului, formula de politețe, încheierea); cazurile de mijloc (doamna învățătoare, bunicii); părțile
// solicitării formale; doar numele și clasa, fără alte date personale; solicitarea clară; la telefon (ne prezentăm,
// întrebarea pe foaie, notăm, verificăm, un adult alături) și în scris (aceleași părți); trecem din informal în formal;
// răspunsul (acceptare, refuz politicos, altă variantă) și cum îl primim; capcane (amestecul formelor, solicitarea
// ascunsă, insistența după refuz); aplicăm: o solicitare în numele clasei, cu argument, și răspunsul cu o condiție.
// Programa: „Formularea de solicitări formale și informale” (CS 2.4, 2.5). Dialogurile sunt originale.
// Variantele De bază și Completă: cl4-solicitari(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-solicitari-integral', baza: 'cl4-solicitari', titlu: 'Solicitări formale și informale', icon: '🙋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-solicitari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce putem solicita', 'Informal sau formal', 'Solicitarea formală', 'La telefon și în scris', 'Răspunsul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });

const MAGICE = [
  { k: 'me', e: '✨', x: 312, y: 70, m: 70 },
  { k: 'm1', w: 'te rog / vă rog', box: true, bg: '#bbf7d0', m: 22, x: 165, y: 180 },
  { k: 'm2', w: 'mulțumesc', box: true, bg: '#bbf7d0', m: 22, x: 460, y: 180 },
  { k: 'm3', w: 'Bună ziua! / La revedere!', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 },
];
const POLITETE = [
  { k: 'pt', w: 'Pronumele de politețe', x: 312, y: 40, m: 24, c: '#fde68a' },
  { k: 'p1', w: 'tu poți', l: 'cu un prieten', box: true, bg: '#bfdbfe', m: 24, x: 165, y: 150 },
  { k: 'p2', w: 'dumneavoastră puteți', l: 'cu un adult, politicos', box: true, bg: '#bbf7d0', m: 24, x: 460, y: 150 },
  { k: 'p3', w: 'Ați putea să-mi spuneți…?', box: true, bg: '#fef3c7', m: 20, x: 312, y: 290 },
];
const TIPURI = [
  { k: 'tt', w: 'Ce putem solicita?', m: 26, c: '#fde68a', x: 312, y: 50 },
  ...[['t1', '📦', 'un obiect'], ['t2', 'ℹ️', 'o informație'], ['t3', '🤝', 'un ajutor'], ['t4', '✅', 'o permisiune'], ['t5', '💡', 'o explicație']]
    .map(([k, e, l], i) => ({ k, e, l, m: 60, x: 72 + i * 120, y: 170 })),
  { k: 'tx', w: 'Îmi dați voie să ies puțin, vă rog?', box: true, bg: '#fde68a', m: 18, x: 312, y: 320 },
];
const SITUATIA = coloanaCuv([
  ['s1', '👤 Cu cine vorbesc?'],
  ['s2', '📍 Unde sunt?'],
  ['s3', '🎯 Ce cer și cât de important este?'],
], 90, { m: 24, bg: '#e0f2fe' }, 100);
const INF = [
  { k: 'ie', e: '🏠⚽', x: 312, y: 80, m: 70 },
  { k: 'iw', w: 'Andrei, îmi împrumuți mingea până mâine? Ți-o aduc curată.', box: true, bg: '#bfdbfe', m: 17, x: 312, y: 220 },
];
const FORM = [
  { k: 'ie', e: '🏥📚🏛️', x: 312, y: 80, m: 70 },
  { k: 'iw', w: 'Doamnă doctor, ați putea să-mi explicați cum iau siropul?', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 220 },
];
const REG = [
  { k: 'g0', w: 'informal', box: true, bg: '#bfdbfe', m: 20, x: 300, y: 45 },
  { k: 'g00', w: 'formal', box: true, bg: '#bbf7d0', m: 20, x: 505, y: 45 },
  ...[
    ['salutul', 'Salut! Bună!', 'Bună ziua!'],
    ['adresarea', 'Ioana,', 'Doamnă bibliotecară,'],
    ['verbul', 'poți, îmi dai', 'puteți, îmi dați'],
    ['formula', 'te rog', 'v-aș ruga, aș dori'],
    ['încheierea', 'Mersi! Pa!', 'Vă mulțumesc! La revedere!'],
  ].flatMap(([a, b, c], i) => [
    { k: `ga${i}`, w: a, m: 18, c: '#fde68a', x: 100, y: 110 + i * 62 },
    { k: `gb${i}`, w: b, box: true, m: 16, x: 300, y: 110 + i * 62 },
    { k: `gc${i}`, w: c, box: true, m: 16, x: 505, y: 110 + i * 62 },
  ]),
];
const MIJLOC = [
  { k: 'm1e', e: '👩‍🏫', x: 140, y: 90, m: 70 },
  { k: 'm1', w: 'Doamnă învățătoare, mă puteți ajuta?', box: true, bg: '#bbf7d0', m: 17, x: 400, y: 90 },
  { k: 'm2e', e: '👵', x: 140, y: 250, m: 70 },
  { k: 'm2', w: 'Bunico, mă ajuți la colac, te rog?', box: true, bg: '#bfdbfe', m: 17, x: 400, y: 250 },
];
const PARTI = coloanaCuv([
  ['p1', '👋 Salutul și adresarea'],
  ['p2', '🙋 Cine sunt'],
  ['p3', '📝 Ce solicit, spus clar'],
  ['p4', '❓ Motivul'],
  ['p5', '🙏 Mulțumirea și salutul de plecare'],
], 60, { m: 21, bg: '#e0f2fe' }, 72);
const MATEI = [
  { k: 'mt', w: 'La biblioteca orașului', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['r1', 'Bună ziua, doamnă bibliotecară!'],
    ['r2', 'Sunt Matei, elev în clasa a IV-a.'],
    ['r3', 'Aș dori să aflu dacă aveți cărți despre vulcani.'],
    ['r4', 'Pregătesc un proiect pentru școală.'],
    ['r5', 'Vă mulțumesc!'],
  ], 100, { m: 18 }, 62),
];
const LIPSA = [
  { k: 'lt', w: 'La secretariat', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['x1', 'Bună ziua, doamnă secretară!'],
    ['x2', 'Sunt Ana, din clasa a IV-a B.'],
    ['x3', 'V-aș ruga să-mi spuneți când e cercul de șah.'],
    ['x4', 'Aș vrea să mă înscriu și eu.'],
    ['x5', '… ?'],
  ], 100, { m: 18 }, 62),
];
const CLAR = [
  { k: 'ce', e: '📚', x: 312, y: 70, m: 70 },
  { k: 'ca', w: 'Aș dori o carte.', box: true, tai: true, bg: '#fecdd3', m: 20, x: 312, y: 190 },
  { k: 'cb', w: 'Aș dori o carte despre planete, pentru copii.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 290 },
];
const TELEFON = [
  { k: 'tel', e: '📞', x: 80, y: 200, m: 80 },
  ...coloanaCuv([
    ['f1', 'Salut și spun cine sunt.'],
    ['f2', 'Am întrebarea scrisă pe o foaie.'],
    ['f3', 'Notez răspunsul.'],
    ['f4', 'Repet, ca să verific.'],
    ['f5', 'Un adult de încredere e lângă mine.'],
  ], 70, { m: 19, bg: '#fef3c7' }, 66, 350),
];
const TEMA = [
  { k: 'te', e: '📓', x: 312, y: 70, m: 70 },
  { k: 'ta', w: 'Către Radu: Salut! Îmi spui tema la română? Ieri am lipsit.', box: true, bg: '#bfdbfe', m: 17, x: 312, y: 190 },
  { k: 'tb', w: 'Către doamna învățătoare: ?', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 290 },
];
const TEMA2 = cu(TEMA, 'tb', { w: 'Ați putea să-mi spuneți ce temă avem, vă rog?', lumina: true });
const RASPUNS = [
  { k: 'r1', e: '✅', l: 'acceptă', x: 110, y: 110, m: 70 },
  { k: 'r2', e: '🙅', l: 'refuză politicos', x: 312, y: 110, m: 70 },
  { k: 'r3', e: '🔄', l: 'propune altceva', x: 514, y: 110, m: 70 },
  { k: 'rw1', w: 'Da: mulțumim.', box: true, bg: '#bbf7d0', m: 19, x: 110, y: 260 },
  { k: 'rw2', w: 'Nu: acceptăm calm.', box: true, bg: '#fef3c7', m: 19, x: 312, y: 260 },
  { k: 'rw3', w: 'Altă zi: ne înțelegem.', box: true, bg: '#bfdbfe', m: 19, x: 514, y: 260 },
];
const DOUA = (e, w1, w2) => [
  { k: 'ce', e, x: 312, y: 70, m: 70 },
  { k: 'ca', w: w1, box: true, tai: true, bg: '#fecdd3', m: 18, x: 312, y: 190 },
  { k: 'cb', w: w2, box: true, bg: '#bbf7d0', m: 18, x: 312, y: 290 },
];
const TARG = [
  { k: 'tt', w: 'Ana și Matei, la doamna directoare', m: 21, c: '#fde68a', x: 312, y: 35 },
  ...coloanaCuv([
    ['d1', 'Bună ziua, doamnă directoare!'],
    ['d2', 'Suntem Ana și Matei, din clasa a IV-a B.'],
    ['d3', 'V-am ruga să ne dați voie să organizăm'],
    ['d4', 'un târg de carte în hol, vineri, în pauza mare.'],
    ['d5', 'Banii strânși vor merge la biblioteca școlii.'],
    ['d6', 'Vă mulțumim!'],
  ], 85, { m: 17 }, 55),
];
const RASP = [
  { k: 'tt', w: 'Răspunsul și pașii următori', m: 21, c: '#fde68a', x: 312, y: 35 },
  ...coloanaCuv([
    ['d1', 'Directoarea: Sunt de acord, dacă lăsați holul curat.'],
    ['d2', 'Ana și Matei: Vă promitem! Vă mulțumim mult!'],
    ['d3', 'În clasă: Hai, cine aduce cărți?'],
    ['d4', 'În clasă: Mă ajuți la afiș?'],
  ], 110, { m: 17 }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre solicitări. Facem solicitări de multe ori pe zi: acasă, la școală, la bibliotecă, la medic. Vedem când le facem formal și când informal.', s: { obiecte: [{ k: 'ic', e: '🙋', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică cereri? Pe acestea le știu: te rog, vă rog.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact, pornim de la ce știi. O cerere politicoasă are cuvinte care deschid ușile: te rog sau vă rog, mulțumesc, bună ziua și la revedere.', s: { obiecte: MAGICE } },
  { c: 'B', poza: 'arata', t: 'Mai știi pronumele de politețe: dumneavoastră. Îl folosim cu adulții pe care îi respectăm. Atunci și verbul se schimbă: nu tu poți, ci dumneavoastră puteți. Ați putea să-mi spuneți? este o întrebare foarte politicoasă.', s: { obiecte: POLITETE } },
  { c: 'B', q: { text: 'Care este pronumele de politețe?', var: ['dumneavoastră', 'tu', 'el'], corect: 'dumneavoastră', bine: 'Corect! Dumneavoastră arată respect față de cel cu care vorbim.', rau: 'Tu și el nu arată politețe. Pronumele de politețe este dumneavoastră.' }, s: { obiecte: lumina(POLITETE, 'p2') } },
  { c: 'B', q: { text: 'Cum spui politicos, unui adult: „Poți să mă ajuți?”', rostit: 'Cum spui politicos, unui adult: Poți să mă ajuți?', var: ['Puteți să mă ajutați?', 'Poți să mă ajuți, frate?', 'Ajută-mă!'], corect: 'Puteți să mă ajutați?', bine: 'Bravo! Cu dumneavoastră, verbul trece la plural: puteți, ajutați.', rau: 'Cu un adult folosim dumneavoastră, iar verbul trece la plural: Puteți să mă ajutați?' } },

  // Ce putem solicita
  { cap: 2, c: 'B', poza: 'arata', t: 'A solicita înseamnă a cere ceva. Putem solicita un obiect, o informație, un ajutor, o permisiune, adică voia de a face ceva, sau o explicație.', s: { obiecte: TIPURI.filter((o) => o.k !== 'tx') } },
  { c: 'B', q: { text: '„Îmi dați voie să ies puțin, vă rog?” Ce se solicită aici?', rostit: 'Îmi dați voie să ies puțin, vă rog? Ce se solicită aici?', var: ['o permisiune', 'o explicație', 'un obiect'], corect: 'o permisiune', bine: 'Corect! Copilul cere voie, adică o permisiune.', rau: 'Copilul nu cere un lucru și nici nu vrea să înțeleagă ceva. Cere voie să iasă: o permisiune.' }, s: { obiecte: TIPURI } },
  { c: 'B', q: { text: '„Îmi explicați, vă rog, ce înseamnă cuvântul arhivă?” Ce se solicită?', rostit: 'Îmi explicați, vă rog, ce înseamnă cuvântul arhivă? Ce se solicită?', var: ['o explicație', 'o permisiune', 'un ajutor la ridicat'], corect: 'o explicație', bine: 'Bravo! Copilul vrea să înțeleagă un cuvânt nou.', rau: 'Copilul vrea să înțeleagă cuvântul arhivă, deci cere o explicație.' }, s: { obiecte: lumina(TIPURI, 't5') } },

  // Informal sau formal
  { cap: 3, c: 'B', poza: 'arata', t: 'Forma solicitării o alegem după situația de comunicare. Ne punem trei întrebări. Cu cine vorbesc? Unde sunt? Ce cer și cât de important este?', s: { obiecte: SITUATIA } },
  { c: 'B', poza: 'arata', t: 'Solicitarea informală o facem cu cei apropiați: familia, prietenii, colegii. Le spunem tu și vorbim mai liber: Andrei, îmi împrumuți mingea până mâine? Ți-o aduc curată.', s: { obiecte: INF } },
  { c: 'B', poza: 'arata', t: 'Solicitarea formală o facem cu adulții din afara familiei, mai ales în instituții: la cabinetul medical, la bibliotecă, la muzeu, la secretariat. Le spunem dumneavoastră: Doamnă doctor, ați putea să-mi explicați cum iau siropul?', s: { obiecte: FORM } },
  { c: 'B', poza: 'arata', t: 'Recunoaștem o solicitare formală după cinci semne: salutul, adresarea, forma verbului, formula de politețe și încheierea. Formulele cele mai potrivite sunt aș dori, v-aș ruga să și ați putea să.', s: { obiecte: REG } },
  { c: 'B', q: { text: 'În care situație faci o solicitare formală?', var: ['la ghișeul muzeului', 'în pauză, cu colegul', 'acasă, cu sora ta'], corect: 'la ghișeul muzeului', bine: 'Bravo! La muzeu vorbești cu un adult necunoscut, într-o instituție.', rau: 'Cu colegul și cu sora vorbim informal. La ghișeul muzeului facem o solicitare formală.' } },
  { c: 'B', q: { text: 'Care încheiere este formală?', var: ['Vă mulțumesc! La revedere!', 'Mersi! Pa!', 'Gata, pa!'], corect: 'Vă mulțumesc! La revedere!', bine: 'Corect! Așa încheiem o solicitare formală.', rau: 'Mersi și pa sunt pentru prieteni. Formal spunem: Vă mulțumesc! La revedere!' }, s: { obiecte: lumina(REG, ['gc4']) } },
  { c: 'B', poza: 'arata', t: 'Există și cazuri de mijloc. Doamna învățătoare te cunoaște bine, dar este un adult, iar voi sunteți la școală: îi vorbești formal, dar cald. Cu bunicii vorbești informal, dar cu multă căldură și respect.', s: { obiecte: MIJLOC } },
  { c: 'B', q: { text: 'Vrei ca bunica să te ajute la colac. Ce îi spui?', var: ['Bunico, mă ajuți, te rog?', 'V-aș ruga să mă ajutați, doamnă.', 'Ajută-mă acum!'], corect: 'Bunico, mă ajuți, te rog?', bine: 'Corect! Bunica e din familie: informal, dar blând.', rau: 'V-aș ruga, doamnă sună ciudat pentru bunica, iar Ajută-mă acum! e o poruncă. Spunem: Bunico, mă ajuți, te rog?' }, s: { obiecte: lumina(MIJLOC, 'm2', '#bfdbfe') } },

  // Solicitarea formală
  { cap: 4, c: 'B', poza: 'arata', t: 'O solicitare formală completă are cinci părți. Salutul și adresarea. Cine sunt, dacă persoana nu mă cunoaște. Ce solicit, spus clar. Motivul. Și mulțumirea, cu salutul de plecare.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum le folosește Matei. Bună ziua, doamnă bibliotecară! Sunt Matei, elev în clasa a patra. Aș dori să aflu dacă aveți cărți despre vulcani. Pregătesc un proiect pentru școală. Vă mulțumesc!', s: { obiecte: MATEI } },
  { c: 'B', poza: 'arata', t: 'Observă cum s-a prezentat Matei: doar numele și clasa. Atât trebuie. Adresa sau numărul de telefon nu le spunem decât dacă un părinte ne-a spus că e nevoie.', s: { obiecte: lumina(MATEI, 'r2') } },
  { c: 'B', q: { text: 'Ce parte lipsește din solicitarea Anei?', var: ['mulțumirea', 'salutul', 'motivul'], corect: 'mulțumirea', bine: 'Bravo! Ana a salutat, s-a prezentat, a cerut și a spus motivul, dar n-a mulțumit.', rau: 'Salutul e primul rând, iar motivul este că vrea să se înscrie. Lipsește mulțumirea de la final.' }, s: { obiecte: lumina(LIPSA, 'x5') } },
  { c: 'B', poza: 'arata', t: 'O solicitare bună este și clară. Dacă spui doar aș dori o carte, bibliotecara nu știe ce să-ți aducă. Spune exact ce dorești: aș dori o carte despre planete, pentru copii.', s: { obiecte: CLAR } },
  { c: 'B', q: { text: 'Care solicitare este mai clară?', var: ['Aș dori un caiet de matematică.', 'Aș dori ceva.', 'Dați-mi un lucru.'], corect: 'Aș dori un caiet de matematică.', bine: 'Corect! Vânzătoarea știe exact ce să-ți dea.', rau: 'Ceva și un lucru nu spun nimic precis. Clar este: Aș dori un caiet de matematică.' } },

  // La telefon și în scris
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori facem o solicitare la telefon, de exemplu ca să aflăm programul unui muzeu. Persoana nu ne vede, așa că spunem imediat după salut cine suntem. Ne scriem întrebarea pe o foaie, notăm răspunsul și îl repetăm, ca să verificăm.', s: { obiecte: TELEFON } },
  { c: 'B', poza: 'arata', t: 'Sunăm doar cu un adult de încredere lângă noi. Ascultă cum începe Ilinca. Bună ziua! Mă numesc Ilinca și sunt elevă în clasa a patra. Aș dori să aflu care este programul muzeului sâmbăta, vă rog.', s: { obiecte: lumina(TELEFON, ['f1', 'f5']) } },
  { c: 'B', q: { text: 'De ce te prezinți la începutul unei solicitări la telefon?', var: ['pentru că persoana nu mă vede', 'ca să vorbesc mult', 'ca să închid repede'], corect: 'pentru că persoana nu mă vede', bine: 'Corect! La telefon, omul află cine ești doar din cuvintele tale.', rau: 'La telefon, persoana nu te vede. Află cine ești doar dacă îi spui.' }, s: { obiecte: lumina(TELEFON, 'f1') } },
  { c: 'B', poza: 'arata', t: 'O solicitare se poate face și în scris, de exemplu într-un email sau într-un bilet. Are aceleași părți. Ieri ai lipsit. Colegului Radu îi scrii informal: Salut! Îmi spui tema la română? Dar cum îi scrii doamnei învățătoare?', s: { obiecte: TEMA } },
  { c: 'C', poza: 'gandeste', t: 'Bună dimineața, doamnă învățătoare! Ieri am lipsit. Ați putea să-mi spuneți ce temă avem la română, vă rog? Vă mulțumesc!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai salutat, ai spus motivul, ai folosit ați putea și vă rog, iar la sfârșit ai mulțumit. Este aceeași cerere, în forma potrivită.', s: { obiecte: TEMA2 } },

  // Răspunsul
  { cap: 6, c: 'B', poza: 'arata', t: 'Cel care primește solicitarea poate răspunde în trei feluri. Poate accepta. Poate refuza politicos. Sau poate propune altă variantă, de exemplu altă zi.', s: { obiecte: RASPUNS } },
  { c: 'B', poza: 'arata', t: 'Și noi primim răspunsul frumos. Dacă e da, mulțumim. Dacă e nu, acceptăm calm și mulțumim oricum. Putem întreba când am putea reveni.', s: { obiecte: lumina(RASPUNS, ['rw1', 'rw2', 'rw3']) } },
  { c: 'C', poza: 'gandeste', t: 'Doamna de la bibliotecă mi-a spus tu: Poți reveni mâine? Pot să-i răspund și eu cu tu?' },
  { c: 'B', poza: 'arata', t: 'Nu. Adulții le spun adesea tu copiilor, dar tu le răspunzi tot cu dumneavoastră: Bine, revin mâine. Vă mulțumesc!' },
  { c: 'B', q: { text: 'Bibliotecara spune: „Atlasul e împrumutat până vineri.” Ce răspunzi?', rostit: 'Bibliotecara spune: Atlasul e împrumutat până vineri. Ce răspunzi?', var: ['Bine, revin vineri. Mulțumesc!', 'Dar îl vreau acum!', 'Pa!'], corect: 'Bine, revin vineri. Mulțumesc!', bine: 'Bravo! Ai acceptat răspunsul și ai rămas politicos.', rau: 'Un refuz îl primim calm: Bine, revin vineri. Mulțumesc!' }, s: { obiecte: lumina(RASPUNS, 'r3') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: amestecăm formele. Salut, doamnă directoare! Mersi! Începutul și sfârșitul sunt informale, deși vorbim cu directoarea. Corect este: Bună ziua, doamnă directoare! Vă mulțumesc!', s: { obiecte: DOUA('🏫', 'Salut, doamnă directoare! Mersi!', 'Bună ziua, doamnă directoare! Vă mulțumesc!') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: solicitarea ascunsă. Spui doar: Ce frig e aici! și aștepți să ghicească altcineva. Spune clar: Ai putea să închizi fereastra, te rog? Mi-e frig.', s: { obiecte: DOUA('🪟', 'Ce frig e aici!', 'Ai putea să închizi fereastra, te rog? Mi-e frig.') } },
  { c: 'B', q: { text: 'Spui doar: „Ce cald e aici!” Vrei de fapt să se deschidă fereastra. Ce greșești?', rostit: 'Spui doar: Ce cald e aici! Vrei de fapt să se deschidă fereastra. Ce greșești?', var: ['nu cer clar', 'sunt prea politicos', 'vorbesc prea formal'], corect: 'nu cer clar', bine: 'Corect! Spunem clar ce dorim: Ai putea să deschizi fereastra, te rog?', rau: 'Nu e vorba de politețe. Problema este că nu ceri clar ce dorești.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: insistența după un refuz. Dacă răspunsul este nu sau nu acum, nu repetăm cererea de zece ori și nu ne supărăm. Acceptăm, întrebăm când se poate sau căutăm altă soluție.', s: { obiecte: DOUA('⏳', 'Dar e urgent! Acum! Acum!', 'Bine, revin atunci. Vă mulțumesc!') } },
  { c: 'B', q: { text: 'Secretara îți spune: „Revino după ora a doua.” Ce răspunzi?', rostit: 'Secretara îți spune: Revino după ora a doua. Ce răspunzi?', var: ['Bine, revin atunci. Mulțumesc!', 'Dar e urgent, acum!', 'Mersi, pa!'], corect: 'Bine, revin atunci. Mulțumesc!', bine: 'Perfect! Ai acceptat și ai rămas politicos.', rau: 'Insistența nu ajută, iar mersi, pa e informal. Spunem: Bine, revin atunci. Mulțumesc!' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum o situație adevărată. Clasa a patra vrea să organizeze un târg de carte în holul școlii. Ana și Matei merg la doamna directoare să ceară voie, în numele întregii clase.', s: { obiecte: [{ k: 'ic', e: '📚🏫', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Bună ziua, doamnă directoare! Suntem Ana și Matei, din clasa a patra B. V-am ruga să ne dați voie să organizăm un târg de carte în hol, vineri, în pauza mare. Banii strânși vor merge la biblioteca școlii. Vă mulțumim!', s: { obiecte: TARG } },
  { c: 'B', q: { text: 'Care parte a solicitării o poate convinge pe doamna directoare?', var: ['banii merg la biblioteca școlii', 'ne plictisim în pauze', 'așa vrem noi'], corect: 'banii merg la biblioteca școlii', bine: 'Bravo! Un motiv bun arată că solicitarea ajută pe toată lumea.', rau: 'Ne plictisim și așa vrem noi nu conving pe nimeni. Motivul bun este că banii merg la biblioteca școlii.' }, s: { obiecte: lumina(TARG, 'd5') } },
  { c: 'B', q: { text: 'De ce spun Ana și Matei „v-am ruga”, nu „v-aș ruga”?', rostit: 'De ce spun Ana și Matei: v-am ruga, nu: v-aș ruga?', var: ['vorbesc în numele clasei', 'au uitat regula', 'e mai scurt'], corect: 'vorbesc în numele clasei', bine: 'Corect! În numele unui grup spunem noi: v-am ruga, vă mulțumim.', rau: 'Ei nu cer doar pentru ei, ci pentru toată clasa. De aceea spun noi: v-am ruga, vă mulțumim.' }, s: { obiecte: lumina(TARG, ['d3', 'd6']) } },
  { c: 'B', poza: 'arata', t: 'Doamna directoare răspunde: Sunt de acord, dacă lăsați holul curat. Este o acceptare cu o condiție. Ana și Matei promit și mulțumesc. Apoi, în clasă, le vorbesc colegilor informal: Mă ajuți la afiș?', s: { obiecte: RASP } },
  { c: 'B', q: { text: 'Care solicitare din povestea târgului este informală?', var: ['Mă ajuți la afiș?', 'V-am ruga să ne dați voie.', 'Vă mulțumim mult!'], corect: 'Mă ajuți la afiș?', bine: 'Corect! E adresată unui coleg, cu tu.', rau: 'V-am ruga și vă mulțumim sunt pentru doamna directoare. Informală este întrebarea către coleg: Mă ajuți la afiș?' }, s: { obiecte: lumina(RASP, ['d3', 'd4'], '#bfdbfe') } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Solicităm: un obiect, o informație, un ajutor, o permisiune, o explicație.', 'Aleg forma după cine ascultă, unde sunt și ce cer.', 'Informal: celor apropiați, cu tu, te rog, mersi.', 'Formal: cu dumneavoastră, aș dori, v-aș ruga, ați putea.', 'Părțile: salutul, cine sunt, ce solicit, motivul, mulțumirea.', 'La telefon mă prezint, notez și verific, cu un adult alături.', 'Cer clar, nu amestec formele și primesc calm un refuz.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['A solicita: a cere ceva.', 'Permisiunea: voia de a face ceva.', 'Solicitare formală: cu dumneavoastră, în instituții.', 'Solicitare informală: cu cei apropiați, cu tu.', 'Situația de comunicare: cu cine vorbesc și unde.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A solicita înseamnă a cere: un obiect, o informație, un ajutor, o permisiune sau o explicație.',
    'Forma solicitării depinde de situația de comunicare: cu cine vorbesc, unde sunt, ce cer.',
    'Solicitarea informală: familie, prieteni, colegi; cu tu, te rog, mersi.',
    'Solicitarea formală: adulți din afara familiei, instituții; cu dumneavoastră (verbul la plural), aș dori, v-aș ruga, ați putea, vă mulțumesc.',
    'Părțile solicitării formale: salutul și adresarea, cine sunt, ce solicit (clar), motivul, mulțumirea.',
    'La telefon: mă prezint, am întrebarea scrisă, notez și repet răspunsul, cu un adult de încredere lângă mine; nu dau date personale.',
    'Răspunsul poate fi: acceptare, refuz politicos sau altă variantă. Mulțumim oricum și nu insistăm.',
    'Nu amestecăm formele („Salut, doamnă directoare!”) și nu ascundem solicitarea: spunem clar ce dorim.',
  ],
  cuvinte: [
    { cuvant: 'a solicita', sens: 'a cere ceva cuiva' },
    { cuvant: 'permisiune', sens: 'voia de a face ceva' },
    { cuvant: 'formal', sens: 'oficial, politicos, cu dumneavoastră' },
    { cuvant: 'informal', sens: 'liber, prietenos, cu tu' },
    { cuvant: 'situație de comunicare', sens: 'cu cine vorbim, unde suntem și ce vrem' },
  ],
  intrebari: [
    { q: 'Transformă în solicitare formală: „Îmi dai cartea?”', r: '„Bună ziua! Ați putea să-mi dați cartea, vă rog? Vă mulțumesc!”' },
    { q: 'Care sunt cele cinci părți ale unei solicitări formale?', r: 'salutul și adresarea, cine sunt, ce solicit, motivul, mulțumirea' },
    { q: 'Ce faci dacă solicitarea ta este refuzată?', r: 'accept calm, mulțumesc și, eventual, întreb când pot reveni' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Celor apropiați le cerem informal, cu tu. Adulților din afara familiei și în instituții, formal, cu dumneavoastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă a solicita?', null, 'a cere ceva', ['a refuza ceva', 'a povesti ceva'], 'Solicitarea este o cerere.'),
    e('Ce solicită cine întreabă ce înseamnă un cuvânt?', null, 'o explicație', ['o permisiune', 'un obiect'], 'Putem solicita un obiect, o informație, un ajutor, o permisiune sau o explicație.'),
    e('Care salut este formal?', null, 'Bună ziua!', ['Salut!', 'Hei!']),
    e('Cui îi faci o solicitare formală?', null, 'farmacistei', ['surorii tale', 'colegului de bancă']),
    // mediu
    e('Care încheiere este formală?', null, 'Vă mulțumesc! La revedere!', ['Mersi! Pa!', 'Gata, pa!']),
    e('Care formulă este potrivită într-o solicitare formală?', null, 'v-aș ruga să', ['hai, dă-mi', 'zi repede'], 'Formal spunem: aș dori, v-aș ruga să, ați putea să.'),
    e('Ce spui la telefon imediat după salut?', null, 'cine sunt', ['adresa mea', 'ce am mâncat'], 'La telefon persoana nu te vede, așa că spui cine ești. Datele personale nu le spui.'),
    e('Care solicitare este făcută în numele clasei?', null, 'V-am ruga să ne dați voie.', ['V-aș ruga să-mi dați voie.', 'Îmi dai voie?'], 'În numele grupului spunem noi: v-am ruga, vă mulțumim.'),
    e('Cum îi vorbești doamnei învățătoare când îi ceri ceva?', null, 'formal, dar cald', ['ca unui prieten', 'cu porunci'], 'Doamna învățătoare e un adult: îi vorbim cu dumneavoastră.'),
    // de gândire
    e('Spui doar: Ce cald e aici! Vrei de fapt să se deschidă fereastra. Ce greșești?', null, 'nu cer clar', ['sunt prea politicos', 'vorbesc prea formal'], 'Spunem clar ce dorim: Ai putea să deschizi fereastra, te rog?'),
    e('Care solicitare are și motivul?', null, 'Aș dori atlasul, pentru un proiect.', ['Aș dori atlasul.', 'Atlasul, vă rog.'], 'Motivul arată de ce avem nevoie și ne ajută să fim înțeleși.'),
    e('Ce greșeală are: „Salut, domnule director! Mersi!”?', 'Ce greșeală are solicitarea: Salut, domnule director! Mersi!', 'amestecă formele', ['e prea formală', 'nu are adresare'], 'Cu directorul folosim până la capăt forma formală: Bună ziua! Vă mulțumesc!'),
  ];
}
