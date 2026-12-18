// Limba și literatura română, clasa a III-a (varianta Completă): Prețuim cărțile – părțile cărții (coperta întâi,
// cotorul, coperta a patra, foaia de titlu cu autorul, ilustratorul și editura, cuprinsul); biblioteca: bibliotecara,
// secția de împrumut și sala de lectură, permisul și fișa cititorului, termenul de returnare și prelungirea; rafturile
// pe domenii și ordinea alfabetică după numele autorului; cum alegem o carte (coperta, coperta a patra, imaginile,
// prima pagină), nu după grosime; capcane: îngrijirea cărții (nu scriem în cărțile împrumutate), cartea stricată din
// greșeală, întârzierea, cartea pusă la alt raft; aplicăm: colțul de lectură al clasei, jurnalul de lectură și
// recomandarea în cinci părți, fără să dezvăluim finalul. Cărțile „Farul din golf” și „Atlasul păsărilor” sunt
// inventate. Varianta De bază: cl3-pretuim-cartile. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-pretuim-cartile-complet', baza: 'cl3-pretuim-cartile', titlu: 'Prețuim cărțile: biblioteca și colțul de lectură', icon: '📚', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-pretuim-cartile'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const CARTEA = [
  { k: 'cp1', e: '📕', l: 'coperta întâi', m: 110, x: 130, y: 150 },
  { k: 'cp2', w: 'Farul din golf', box: true, bg: '#fecaca', m: 18, x: 312, y: 150, l: 'cotorul' },
  { k: 'cp3', e: '📖', l: 'coperta a patra', m: 110, x: 494, y: 150 },
  { k: 'cp4', w: 'titlul, autorul, imaginea', box: true, m: 17, x: 130, y: 290 },
  { k: 'cp5', w: 'titlul, pe raft', box: true, m: 17, x: 312, y: 290 },
  { k: 'cp6', w: 'câteva rânduri despre carte', box: true, m: 17, x: 494, y: 290 },
];
const FOAIA = [
  { k: 'ft', w: 'FOAIA DE TITLU', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([
    ['f1', 'Farul din golf'],
    ['f2', 'de Sorina Valea  (autoarea)'],
    ['f3', 'ilustrații de Dan Mureșan  (ilustratorul)'],
    ['f4', 'Editura Ghiocelul  (editura)'],
  ], 120, { m: 20 }, 66),
];
const FISA = [
  { k: 'ft', w: 'FIȘA CITITORULUI', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'f1', w: 'Cartea: Farul din golf', box: true, m: 21, x: 312, y: 140 },
  { k: 'f2', w: 'Împrumutată: 5 octombrie', box: true, m: 21, x: 312, y: 205 },
  { k: 'f3', w: 'Returnare: ?', box: true, bg: '#fecaca', m: 21, x: 312, y: 270 },
  { k: 'f4', e: '🪪', l: 'permisul de cititor', m: 60, x: 540, y: 300 },
];
const RAFT = [
  { k: 'et', w: 'POVEȘTI ȘI BASME', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 50 },
  { k: 'a1', w: 'C · Creangă', box: true, bg: '#fecaca', m: 22, x: 156, y: 160 },
  { k: 'a2', w: 'E · Eminescu', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 160 },
  { k: 'a3', w: 'I · Ispirescu', box: true, bg: '#fde68a', m: 22, x: 468, y: 160 },
  { k: 'a4', w: 'în ordine alfabetică, după numele autorului', m: 18, x: 312, y: 270, c: '#fde68a' },
];
const ALEGEM = coloanaCuv([
  ['p1', '1. coperta și titlul'],
  ['p2', '2. coperta a patra'],
  ['p3', '3. răsfoim imaginile'],
  ['p4', '4. citim prima pagină'],
], 80, { m: 22, bg: '#e0f2fe' }, 72);
const DOUA = [
  { k: 'd1', e: '🌊', l: 'Farul din golf', m: 100, x: 170, y: 120 },
  { k: 'd2', e: '🐦', l: 'Atlasul păsărilor', m: 100, x: 454, y: 120 },
  { k: 'd3', w: '120 de pagini', box: true, m: 18, x: 170, y: 250 },
  { k: 'd4', w: '300 de pagini', box: true, m: 18, x: 454, y: 250 },
];
const SPATE = [
  ...DOUA.slice(0, 2),
  { k: 'd3', w: 'Un băiat și bunicul lui aprind farul în noaptea furtunii. Va ajunge barca la mal?', box: true, bg: '#fde68a', m: 15, x: 170, y: 270 },
  { k: 'd4', w: 'Peste 200 de păsări din România, cu fotografii și hărți.', box: true, bg: '#bfdbfe', m: 15, x: 454, y: 270 },
];
const GRIJA = [
  ...rand([['g1', '🧼', 'mâini curate'], ['g2', '🔖', 'semn de carte'], ['g3', '🍪', 'fără mâncare lângă ea']], 110, { m: 70 }),
  ...rand([['g4', '💧', 'ferită de apă'], ['g5', '✏️', 'nu scriem în ea'], ['g6', '📒', 'o copertăm']], 260, { m: 70 }),
];
const COLT = rand([['c1', '📚', 'raftul clasei'], ['c2', '🛋️', 'perne'], ['c3', '🤫', 'liniște'], ['c4', '🔁', 'schimb de cărți']], 170, { m: 80 });
const JURNAL = [
  { k: 'jt', w: 'Jurnalul meu de lectură', box: true, bg: '#fde68a', m: 24, x: 312, y: 36 },
  ...coloanaCuv([['j1', 'Titlul și autorul: …'], ['j2', 'Am terminat-o pe: …'], ['j3', 'Personajele: …'], ['j4', 'Mi-a plăcut: …'], ['j5', 'Nota mea: ★★★★★']], 95, { bg: '#e0f2fe', m: 20 }, 60),
];
const RECOMANDARE = [
  { k: 'jt', w: 'Recomandarea unei cărți', box: true, bg: '#fde68a', m: 24, x: 312, y: 36 },
  ...coloanaCuv([['j1', 'titlul și autorul'], ['j2', 'despre ce este, pe scurt'], ['j3', 'ce mi-a plăcut'], ['j4', 'de ce merită citită'], ['j5', 'cui i-ar plăcea']], 95, { bg: '#bbf7d0', m: 20 }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi vorbim despre cărți: cum sunt făcute, cum le găsim la bibliotecă, cum le alegem, cum le îngrijim și cum le recomandăm altora.', s: { obiecte: [{ k: 'carti', e: '📚', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am cărți acasă. De ce aș mai merge la bibliotecă?' },
  { c: 'B', poza: 'arata', t: 'La bibliotecă sunt mii de cărți, pe care nu le-am putea avea pe toate acasă. Le împrumuți fără să plătești, le citești, apoi le aduci înapoi. O carte de bibliotecă este a tuturor cititorilor.', s: { obiecte: rand([['imp', '📚', 'împrumuți'], ['acs', '🏠', 'citești acasă'], ['ret', '🔁', 'aduci înapoi']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'De ce returnăm la timp cartea împrumutată?', rostit: null, var: ['ca s-o citească și alții', 'ca să primim bani', 'ca s-o păstreze biblioteca închisă'], corect: 'ca s-o citească și alții', bine: 'Bravo! Poate chiar acum un alt copil așteaptă cartea pe care o ai tu.', rau: 'Cartea de bibliotecă este a tuturor. O returnăm la timp, ca s-o poată citi și alți copii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, să cunoaștem cartea. Pe coperta întâi sunt titlul, autorul și o imagine. Cotorul este marginea îngustă unde se leagă foile: pe el scrie titlul, ca să-l citim când cartea stă pe raft. Pe coperta a patra sunt câteva rânduri despre carte.', s: { obiecte: CARTEA } },
  { c: 'B', poza: 'arata', t: 'Înăuntru, la început, găsim foaia de titlu. Pe ea scrie din nou titlul și autorul, dar și ilustratorul, cel care a făcut desenele, și editura, care a tipărit cartea. Iar cuprinsul ne arată la ce pagină începe fiecare capitol.', s: { obiecte: FOAIA } },
  { c: 'B', q: { text: 'Cine a făcut desenele dintr-o carte?', rostit: null, var: ['ilustratorul', 'autorul', 'editura'], corect: 'ilustratorul', bine: 'Corect! Autorul scrie textul, ilustratorul face desenele, iar editura tipărește cartea.', rau: 'Desenele le face ilustratorul. Autorul scrie textul, iar editura tipărește cartea.' }, s: { obiecte: cu(FOAIA, 'f3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'La bibliotecă ne ajută bibliotecara. Biblioteca are două locuri. La secția de împrumut iei cărți acasă. În sala de lectură citești pe loc dicționare, enciclopedii și reviste, care nu pleacă din bibliotecă.', s: { obiecte: rand([['s1', '🧑‍💼', 'bibliotecara'], ['s2', '📚', 'secția de împrumut'], ['s3', '📖', 'sala de lectură']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când te înscrii, primești un permis de cititor. La fiecare împrumut, bibliotecara notează în fișa ta titlul cărții, data împrumutului și data returnării. De obicei, termenul este de două săptămâni.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Ai împrumutat cartea pe 5 octombrie, pentru două săptămâni. Până când o returnezi?', rostit: 'Ai împrumutat cartea pe cinci octombrie, pentru două săptămâni. Până când o returnezi?', var: ['nouăsprezece octombrie', 'doisprezece octombrie', 'cinci noiembrie'], corect: 'nouăsprezece octombrie', bine: 'Bravo! Două săptămâni înseamnă paisprezece zile. Cinci plus paisprezece fac nouăsprezece.', rau: 'O săptămână are șapte zile, deci două săptămâni au paisprezece. Cinci plus paisprezece fac nouăsprezece octombrie.' }, s: { obiecte: cu(FISA, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cărțile stau pe rafturi după domenii, cu etichete: povești și basme, poezii, natură și știință, istorie. Pe raftul de povești, cărțile sunt în ordine alfabetică, după numele de familie al autorului.', s: { obiecte: RAFT } },
  { c: 'B', q: { text: 'Cauți o carte de Petre Ispirescu. După ce literă o cauți pe raft?', rostit: null, var: ['I', 'P', 'E'], corect: 'I', bine: 'Corect! Ordonăm după numele de familie, Ispirescu, deci căutăm la litera I.', rau: 'Pe raft contează numele de familie al autorului. Ispirescu începe cu litera I.' }, s: { obiecte: cu(RAFT, 'a3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum alegi o carte potrivită? Urmezi patru pași. Te uiți la copertă și la titlu. Citești coperta a patra. Răsfoiești imaginile. La sfârșit, citești prima pagină.', s: { obiecte: ALEGEM } },
  { c: 'B', poza: 'arata', t: 'Hai să încercăm împreună. Pe masă sunt două cărți, iar tu vrei o poveste de aventuri pentru serile de vacanță. Pe care o alegi?', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Aleg cartea mai groasă! Cu cât are mai multe pagini, cu atât e mai bună.' },
  { c: 'B', poza: 'arata', t: 'Grosimea nu ne spune dacă o carte e potrivită pentru noi. Hai să citim coperta a patra a fiecăreia. Prima este o poveste cu un far și o furtună. A doua este un atlas, o carte de informare despre păsări.', s: { obiecte: SPATE } },
  { c: 'B', q: { text: 'Vrei o poveste de aventuri. Ce carte alegi?', rostit: null, var: ['Farul din golf', 'Atlasul păsărilor'], corect: 'Farul din golf', bine: 'Bravo! Coperta a patra ne promite o aventură în noaptea furtunii. Atlasul e foarte bun, dar pentru un proiect despre păsări.', rau: 'Atlasul păsărilor ne dă informații, e bun pentru un proiect. Aventura o găsim în Farul din golf, cu farul și furtuna.' } },
  { c: 'C', poza: 'bucuros', t: 'Am citit prima pagină din Farul din golf. Vreau să aflu ce urmează!' },
  { c: 'B', poza: 'bucuros', t: 'Atunci ai găsit cartea potrivită! Când prima pagină te face {curios} să citești mai departe, e un semn foarte bun.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: uităm că ținem în mână cartea tuturor. O citim cu mâinile curate, folosim semn de carte, o ferim de mâncare și de apă. Nu scriem și nu subliniem în cărțile împrumutate. Iar acasă o putem coperta.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Vrei să ții minte un rând frumos dintr-o carte a bibliotecii. Ce faci?', rostit: null, var: ['îl scriu în caiet', 'îl subliniez în carte', 'îndoi colțul paginii'], corect: 'îl scriu în caiet', bine: 'Perfect! Rândul rămâne la tine în caiet, iar cartea rămâne curată pentru ceilalți.', rau: 'În cărțile împrumutate nu scriem și nu îndoim paginile. Rândul frumos îl copiem în caiet.' }, s: { obiecte: cu(GRIJA, 'g5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: am stricat din greșeală o pagină. Nu ascundem asta și nu lipim pagina singuri cu bandă adezivă, care îngălbenește foile. Spunem bibliotecarei: ea știe cum se repară o carte.', s: { obiecte: [{ k: 'cp', e: '📄', m: 110, x: 312, y: 150 }, { k: 'cpt', w: 'Am stricat o pagină? Spunem bibliotecarei!', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ai rupt din greșeală o pagină. Ce faci?', rostit: null, var: ['spun bibliotecarei', 'ascund cartea', 'o lipesc cu bandă'], corect: 'spun bibliotecarei', bine: 'Corect! Greșelile se întâmplă. Important e să spunem, ca să poată fi reparată cartea.', rau: 'Nu ascundem și nu lipim singuri. Spunem bibliotecarei, iar ea repară cartea cum trebuie.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întârzierea. Dacă nu ai terminat cartea, ceri o prelungire înainte de termen. O carte ținută peste termen fără să spunem nimic este o carte pe care n-o mai poate citi nimeni.', s: { obiecte: cu(FISA, 'f3', { w: 'Returnare: 19 octombrie', bg: '#fecaca', lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană, în sala de lectură: punem cartea la alt raft. O carte așezată greșit se poate pierde printre mii de cărți. Dacă nu știm locul ei, o lăsăm pe masă, iar bibliotecara o așază.', s: { obiecte: cu(RAFT, 'a2', { tai: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și în clasa noastră avem un colț de lectură: un raft cu cărți, câteva perne și liniște. Regulile le scriem împreună: citim în liniște, punem cartea la loc, iar fiecare poate aduce o carte îndrăgită, pentru un schimb de cărți cu colegii.', s: { obiecte: COLT } },
  { c: 'B', poza: 'arata', t: 'După fiecare carte, completăm jurnalul de lectură. Scriem titlul și autorul, ziua în care am terminat-o, personajele, ce ne-a plăcut și ce notă îi dăm.', s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Apoi putem recomanda cartea colegilor. O recomandare bună are cinci părți: titlul și autorul, despre ce este pe scurt, ce ne-a plăcut, de ce merită citită și cui i-ar plăcea.', s: { obiecte: RECOMANDARE } },
  { c: 'C', poza: 'bucuros', t: 'Vă recomand Farul din golf, de Sorina Valea. Un băiat și bunicul lui aprind farul în noaptea furtunii. Mi-a plăcut cât de curajoși sunt. Iar la final, barca ajunge cu bine la mal!' },
  { c: 'B', poza: 'arata', t: 'Aproape perfect! Dar ai dezvăluit finalul, iar acum colegii știu cum se termină. Oprește-te înainte: Va ajunge barca la mal? Citiți și veți afla! Și spune cui i-ar plăcea: celor care iubesc aventurile.', s: { obiecte: cu(RECOMANDARE, ['j2', 'j5'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Ce NU spunem într-o recomandare?', rostit: 'Ce nu spunem într-o recomandare?', var: ['cum se termină cartea', 'titlul și autorul', 'de ce merită citită'], corect: 'cum se termină cartea', bine: 'Corect! Finalul rămâne o surpriză. O întrebare la sfârșit le face colegilor poftă de citit.', rau: 'Titlul, autorul și motivul le spunem. Finalul îl păstrăm secret, ca să fie o surpriză.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum prețuim cărțile.', s: { obiecte: [], card: { titlu: '⭐ Prețuim cărțile', randuri: ['Cartea are copertă, cotor, coperta a patra, foaie de titlu și cuprins.', 'La bibliotecă împrumutăm, returnăm la termen sau cerem prelungire.', 'Alegem cartea după copertă, coperta a patra și prima pagină.', 'Nu scriem în cărțile împrumutate și spunem dacă am stricat ceva.', 'Recomandăm cartea fără să dezvăluim finalul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cartea de bibliotecă este a tuturor: o îngrijim și o returnăm la termen.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește marginea îngustă a cărții, pe care scrie titlul când stă pe raft?', null, 'cotorul', ['coperta a patra', 'cuprinsul'], 'Este partea unde se leagă foile.'),
    b('Unde citești o enciclopedie, fără s-o iei acasă?', null, 'în sala de lectură', ['la secția de împrumut', 'în curtea școlii'], 'Dicționarele și enciclopediile nu pleacă din bibliotecă.'),
    b('Ce folosim ca să nu îndoim colțurile paginilor?', null, 'un semn de carte', ['o bandă adezivă', 'un pix'], 'Îl punem între pagini.'),
    // mediu
    e('Cine tipărește o carte?', null, 'editura', ['ilustratorul', 'cititorul'], 'Îi găsești numele pe foaia de titlu.'),
    e('Cărțile de povești stau în ordinea alfabetică a autorilor. Care stă prima: Ispirescu, Creangă sau Slavici?', null, 'Creangă', ['Ispirescu', 'Slavici'], 'Gândește-te la ordinea literelor din alfabet.'),
    e('Ai împrumutat o carte pe 3 mai, pentru două săptămâni. Până când o returnezi?', 'Ai împrumutat o carte pe trei mai, pentru două săptămâni. Până când o returnezi?', 'șaptesprezece mai', ['zece mai', 'trei iunie'], 'Două săptămâni au paisprezece zile.'),
    // de gândire
    e('Ai pătat din greșeală o carte a bibliotecii. Ce faci?', null, 'spun bibliotecarei', ['o ascund', 'o returnez fără să spun'], 'Greșelile se întâmplă; important e să spunem.'),
    e('Care propoziție strică o recomandare?', null, 'La final, zmeul e învins.', ['Vă recomand cartea!', 'Mi-a plăcut mult.'], 'Finalul îl păstrăm secret.'),
  ];
}
