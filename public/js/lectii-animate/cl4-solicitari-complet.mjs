// Limba și literatura română, clasa a IV-a (varianta Completă): solicitări formale și informale, pe larg – ce putem
// solicita (obiect, informație, ajutor, permisiune, explicație); situația de comunicare (cu cine vorbesc, unde sunt,
// ce cer); semnele registrului (salutul, adresarea, forma verbului, formula de politețe, încheierea); cazurile de
// mijloc (doamna învățătoare: formal, dar cald; bunicii: informal, cu respect); părțile solicitării formale; trecem o
// solicitare din informal în formal; solicitarea la telefon (ne prezentăm, întrebarea pe foaie, notăm, verificăm,
// un adult alături, fără date personale); capcane: amestecul registrelor, solicitarea ascunsă, insistența după
// refuz; aplicăm: solicitarea în numele clasei, cu argument, și răspunsul cu o condiție. Varianta De bază:
// cl4-solicitari. Dialogurile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-solicitari-complet', baza: 'cl4-solicitari', titlu: 'Solicitări formale și informale', icon: '🙋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-solicitari'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });
const DOI_TERMENI = [
  { k: 'h1', w: 'solicitarea informală', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 120 },
  { k: 'h2', w: 'solicitarea formală', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 },
];
const TIPURI = [
  { k: 'tt', w: 'Ce putem solicita?', m: 26, c: '#fde68a', x: 312, y: 50 },
  ...[['t1', '📦', 'un obiect'], ['t2', 'ℹ️', 'o informație'], ['t3', '🤝', 'un ajutor'], ['t4', '✅', 'o permisiune'], ['t5', '💡', 'o explicație']]
    .map(([k, e, l], i) => ({ k, e, l, m: 60, x: 72 + i * 120, y: 170 })),
  { k: 'tx', w: 'Îmi explicați, vă rog, ce înseamnă cuvântul arhivă?', box: true, bg: '#fde68a', m: 18, x: 312, y: 320 },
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
    ['r2', 'Sunt elev în clasa a IV-a.'],
    ['r3', 'Aș dori să aflu dacă aveți cărți despre vulcani.'],
    ['r4', 'Pregătesc un proiect pentru școală.'],
    ['r5', 'Vă mulțumesc!'],
  ], 100, { m: 18 }, 62),
];
const TEMA = [
  { k: 'te', e: '📓', x: 312, y: 70, m: 70 },
  { k: 'ta', w: 'Către Radu: Salut! Îmi spui tema la română? Ieri am lipsit.', box: true, bg: '#bfdbfe', m: 17, x: 312, y: 190 },
  { k: 'tb', w: 'Către doamna învățătoare: ?', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 290 },
];
const TEMA2 = cu(TEMA, 'tb', { w: 'Ați putea să-mi spuneți ce temă avem, vă rog?', lumina: true });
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre solicitări. Facem solicitări de multe ori pe zi: acasă, la școală, la bibliotecă, la medic.', s: { obiecte: [{ k: 'ic', e: '🙋', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică cereri? Pe acestea le știu: te rog, vă rog.' },
  { c: 'B', poza: 'arata', t: 'Le știi bine, și ne vor folosi. Azi adăugăm doi termeni: solicitarea informală și solicitarea formală. Învățăm să alegem între ele, ca un vorbitor priceput.', s: { obiecte: DOI_TERMENI } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, ce putem solicita? Un obiect, o informație, un ajutor, o permisiune, adică voia de a face ceva, sau o explicație.', s: { obiecte: TIPURI.filter((o) => o.k !== 'tx') } },
  { c: 'B', q: { text: 'Îmi explicați, vă rog, ce înseamnă cuvântul arhivă? Ce se solicită aici?', rostit: null, var: ['o explicație', 'o permisiune', 'un obiect'], corect: 'o explicație', bine: 'Corect! Copilul vrea să înțeleagă un cuvânt nou, deci cere o explicație.', rau: 'Copilul nu cere voie și nu cere un lucru. Vrea să înțeleagă cuvântul arhivă, deci cere o explicație.' }, s: { obiecte: TIPURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Forma solicitării o alegem după situația de comunicare. Ne punem trei întrebări. Cu cine vorbesc? Unde sunt? Ce cer și cât de important este?', s: { obiecte: SITUATIA } },
  { c: 'B', poza: 'arata', t: 'Solicitarea informală o facem cu cei apropiați: familia, prietenii, colegii. Le spunem tu și vorbim mai liber. De exemplu: Andrei, îmi împrumuți mingea până mâine? Ți-o aduc curată.', s: { obiecte: INF } },
  { c: 'B', poza: 'arata', t: 'Solicitarea formală o facem cu adulții din afara familiei, mai ales în instituții: la cabinetul medical, la bibliotecă, la muzeu. Le spunem dumneavoastră. De exemplu: Doamnă doctor, ați putea să-mi explicați cum iau siropul?', s: { obiecte: FORM } },
  { c: 'B', poza: 'arata', t: 'Recunoaștem o solicitare formală după cinci semne. Salutul, adresarea, forma verbului, formula de politețe și încheierea. Privește tabelul: în stânga, forma informală, în dreapta, cea formală.', s: { obiecte: REG } },
  { c: 'B', poza: 'arata', t: 'Formulele cele mai potrivite pentru solicitarea formală sunt: aș dori, v-aș ruga să și ați putea să. Iar încheierea este: Vă mulțumesc! La revedere!', s: { obiecte: lumina(REG, ['gc3', 'gc4']) } },
  { c: 'B', q: { text: 'În care situație faci o solicitare formală?', rostit: null, var: ['la ghișeul muzeului', 'în pauză, cu colegul', 'acasă, cu sora ta'], corect: 'la ghișeul muzeului', bine: 'Bravo! La muzeu vorbești cu un adult necunoscut, într-o instituție. Spui: Aș dori un bilet pentru copii, vă rog.', rau: 'Cu colegul și cu sora vorbim informal. La ghișeul muzeului facem o solicitare formală.' } },
  { c: 'B', poza: 'arata', t: 'Există și cazuri de mijloc. Doamna învățătoare te cunoaște bine, dar este un adult, iar voi sunteți la școală: îi vorbești formal, dar cald. Cu bunicii vorbești informal, dar cu multă căldură și respect.', s: { obiecte: MIJLOC } },
  { c: 'B', q: { text: 'Vrei ca bunica să te ajute la colac. Ce îi spui?', rostit: null, var: ['Bunico, mă ajuți, te rog?', 'V-aș ruga să mă ajutați, doamnă.', 'Ajută-mă acum!'], corect: 'Bunico, mă ajuți, te rog?', bine: 'Corect! Bunica e din familie: îi vorbești informal, cu tu, dar blând, cu te rog.', rau: 'Formula v-aș ruga, doamnă ar suna ciudat pentru bunica, iar Ajută-mă acum! e o poruncă. Spunem: Bunico, mă ajuți, te rog?' }, s: { obiecte: lumina(MIJLOC, 'm2', '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'O solicitare formală completă are cinci părți. Salutul și adresarea. Cine sunt, dacă persoana nu mă cunoaște. Ce solicit, spus clar. Motivul. Și mulțumirea, cu salutul de plecare.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum le folosește Matei. Bună ziua, doamnă bibliotecară! Sunt elev în clasa a patra. Aș dori să aflu dacă aveți cărți despre vulcani. Pregătesc un proiect pentru școală. Vă mulțumesc!', s: { obiecte: MATEI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum trecem o solicitare din informal în formal. Ieri ai lipsit de la școală. Colegului Radu îi scrii: Salut! Îmi spui tema la română? Dar cum o întrebi pe doamna învățătoare?', s: { obiecte: TEMA } },
  { c: 'C', poza: 'gandeste', t: 'Bună dimineața, doamnă învățătoare! Ieri am lipsit. Ați putea să-mi spuneți ce temă avem la română, vă rog?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai salutat, ai spus motivul și ai folosit ați putea și vă rog. La sfârșit, după ce primești răspunsul, adaugi: Vă mulțumesc!', s: { obiecte: TEMA2 } },
  { c: 'B', poza: 'arata', t: 'Uneori facem o solicitare la telefon, de exemplu ca să aflăm programul unui muzeu. La telefon, persoana nu ne vede. De aceea spunem imediat după salut cine suntem.', s: { obiecte: TELEFON } },
  { c: 'B', poza: 'arata', t: 'Ne scriem întrebarea pe o foaie, ca să nu o uităm. Notăm răspunsul și îl repetăm, ca să verificăm. Sunăm doar cu un adult de încredere lângă noi și nu spunem adresa sau alte date personale.', s: { obiecte: lumina(TELEFON, ['f2', 'f3', 'f4', 'f5']) } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum începe Ilinca. Bună ziua! Mă numesc Ilinca și sunt elevă în clasa a patra. Aș dori să aflu care este programul muzeului sâmbăta, vă rog.' },
  { c: 'B', q: { text: 'De ce te prezinți la începutul unei solicitări la telefon?', rostit: null, var: ['pentru că persoana nu mă vede', 'ca să vorbesc mult', 'ca să închid repede'], corect: 'pentru că persoana nu mă vede', bine: 'Corect! Față în față, omul vede un copil. La telefon, află cine ești doar din cuvintele tale.', rau: 'La telefon, persoana nu te vede. Află cine ești doar dacă îi spui, imediat după salut.' }, s: { obiecte: lumina(TELEFON, 'f1') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: amestecăm formele. Salut, doamnă directoare! Mersi! Începutul și sfârșitul sunt informale, deși vorbim cu directoarea. Corect este: Bună ziua, doamnă directoare! Vă mulțumesc!', s: { obiecte: DOUA('🏫', 'Salut, doamnă directoare! Mersi!', 'Bună ziua, doamnă directoare! Vă mulțumesc!') } },
  { c: 'B', poza: 'arata', t: 'Atenție și când ți se răspunde. Adulții le spun adesea tu copiilor, dar tu rămâi la dumneavoastră până la capăt.' },
  { c: 'B', q: { text: 'Ce spui la cabinetul medicului, când intri și când pleci?', rostit: null, var: ['Bună ziua! La revedere!', 'Salut! Pa!', 'Bună! Mersi, pa!'], corect: 'Bună ziua! La revedere!', bine: 'Bravo! La medic folosim salutul formal, atât la venire, cât și la plecare.', rau: 'Salut, pa și mersi sunt pentru prieteni. La medic spunem: Bună ziua! La revedere!' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: solicitarea ascunsă. Spui doar: Ce frig e aici! și aștepți ca altcineva să ghicească. Poate nu ghicește nimeni. Spune clar ce dorești: Ai putea să închizi fereastra, te rog? Mi-e frig.', s: { obiecte: DOUA('🪟', 'Ce frig e aici!', 'Ai putea să închizi fereastra, te rog? Mi-e frig.') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: insistența după un refuz. Dacă răspunsul este nu sau nu acum, nu repetăm cererea de zece ori și nu ne supărăm. Acceptăm, întrebăm când se poate sau căutăm altă soluție.', s: { obiecte: DOUA('⏳', 'Dar e urgent! Acum! Acum!', 'Bine, revin atunci. Vă mulțumesc!') } },
  { c: 'B', q: { text: 'Secretara îți spune: Acum nu am timp, revino după ora a doua. Ce răspunzi?', rostit: null, var: ['Bine, revin atunci. Mulțumesc!', 'Dar e urgent, acum!', 'Mersi, pa!'], corect: 'Bine, revin atunci. Mulțumesc!', bine: 'Perfect! Ai acceptat răspunsul și ai rămas politicos. Mersi, pa ar fi fost un amestec de forme.', rau: 'Insistența nu ajută, iar mersi, pa e informal. Spunem: Bine, revin atunci. Mulțumesc!' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o situație adevărată. Clasa a patra vrea să organizeze un târg de carte în holul școlii. Ana și Matei merg la doamna directoare să ceară voie, în numele întregii clase.', s: { obiecte: [{ k: 'ic', e: '📚🏫', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Bună ziua, doamnă directoare! Suntem Ana și Matei, din clasa a patra B. V-am ruga să ne dați voie să organizăm un târg de carte în hol, vineri, în pauza mare. Banii strânși vor merge la biblioteca școlii. Vă mulțumim!', s: { obiecte: TARG } },
  { c: 'B', q: { text: 'Care parte a solicitării o poate convinge pe doamna directoare?', rostit: null, var: ['banii merg la biblioteca școlii', 'ne plictisim în pauze', 'așa vrem noi'], corect: 'banii merg la biblioteca școlii', bine: 'Bravo! Un motiv bun arată că solicitarea ajută pe toată lumea. Observă și forma de grup: v-am ruga, vă mulțumim.', rau: 'Ne plictisim și așa vrem noi nu conving pe nimeni. Motivul bun este că banii merg la biblioteca școlii.' }, s: { obiecte: lumina(TARG, 'd5') } },
  { c: 'B', poza: 'arata', t: 'Doamna directoare răspunde: Sunt de acord, dacă lăsați holul curat. Este o acceptare cu o condiție. Ana și Matei promit și mulțumesc. Apoi, în clasă, le vorbesc colegilor informal.', s: { obiecte: RASP } },
  { c: 'C', poza: 'bucuros', t: 'Și eu le-aș spune colegilor: Cine vrea să mă ajute la afiș? Hai, că va fi frumos!' },
  { c: 'B', q: { text: 'Care solicitare din povestea târgului este informală?', rostit: null, var: ['Mă ajuți la afiș?', 'V-am ruga să ne dați voie.', 'Vă mulțumim mult!'], corect: 'Mă ajuți la afiș?', bine: 'Corect! E adresată unui coleg, cu tu. Celelalte două sunt spuse doamnei directoare, formal.', rau: 'V-am ruga și vă mulțumim sunt forme pentru doamna directoare. Informală este întrebarea către coleg: Mă ajuți la afiș?' }, s: { obiecte: lumina(RASP, ['d3', 'd4'], '#bfdbfe') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem solicitările.', s: { obiecte: [], card: { titlu: '⭐ Solicitări formale și informale', randuri: ['Aleg forma după cine ascultă, unde sunt și ce cer.', 'Informal: celor apropiați, cu tu, te rog, mersi.', 'Formal: cu dumneavoastră, v-aș ruga, aș dori, vă mulțumesc.', 'Părțile: salutul, cine sunt, ce solicit, motivul, mulțumirea.', 'Cer clar, nu amestec formele și accept un refuz.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Celor apropiați le cerem informal, cu tu. Adulților din afara familiei și în instituții, formal, cu dumneavoastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce solicită cine întreabă ce înseamnă un cuvânt?', null, 'o explicație', ['o permisiune', 'un obiect'], 'Putem solicita un obiect, o informație, un ajutor, o permisiune sau o explicație.'),
    b('Care salut este formal?', null, 'Bună ziua!', ['Salut!', 'Hei!']),
    b('Cui îi faci o solicitare formală?', null, 'farmacistei', ['surorii tale', 'colegului de bancă']),
    // mediu
    e('Care încheiere este formală?', null, 'Vă mulțumesc! La revedere!', ['Mersi! Pa!', 'Gata, pa!']),
    e('Ce spui la telefon imediat după salut?', null, 'cine sunt', ['adresa mea', 'ce am mâncat'], 'La telefon persoana nu te vede, așa că spui cine ești. Datele personale nu le spui.'),
    e('Care solicitare este făcută în numele clasei?', null, 'V-am ruga să ne dați voie.', ['V-aș ruga să-mi dați voie.', 'Îmi dai voie?'], 'În numele grupului spunem noi: v-am ruga, vă mulțumim.'),
    // de gândire
    e('Spui doar: Ce cald e aici! Vrei de fapt să se deschidă fereastra. Ce greșești?', null, 'nu cer clar', ['sunt prea politicos', 'vorbesc prea formal'], 'Spunem clar ce dorim: Ai putea să deschizi fereastra, te rog?'),
    e('Care solicitare are și motivul?', null, 'Aș dori atlasul, pentru un proiect.', ['Aș dori atlasul.', 'Atlasul, vă rog.'], 'Motivul arată de ce avem nevoie și ne ajută să fim înțeleși.'),
  ];
}
