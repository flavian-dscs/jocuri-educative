// Științe ale naturii, clasa a IV-a (varianta Integrală): Omul – menținerea stării de sănătate: dieta echilibrată, toată
// lecția de la școală, spusă concis. Ce știm deja: de ce ne hrănim, alimente de origine vegetală și animală, drumul hranei
// prin corp. „Dieta” în științe (tot ce mâncăm și bem zi de zi, nu un regim). Nutrienții (glucide, proteine, grăsimi,
// vitamine și minerale, fibre, apa). Piramida alimentelor etaj cu etaj și farfuria. Mesele zilei, micul dejun, mestecatul
// fără grabă, foamea și sațietatea, apa. Eticheta (denumire și cantitate, ingrediente în ordine, alergeni, cele două feluri
// de dată, păstrarea, tabelul la 100 g, aditivii „E”), alimentele proaspete și cele prelucrate. Igiena alimentelor
// (mâini, fructe spălate, frigider, alimente stricate). Capcane (mâncare „bună” și „rea”, numele zahărului, poza de pe
// ambalaj, „fără zahăr adăugat”). Aplicăm: meniul pe o zi, picnicul și alergia. Ton fără vinovăție: nu există mâncare
// interzisă; fără calorii, fără comentarii despre greutate. Varianta De bază: cl4-dieta-echilibrata. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dieta-echilibrata-integral', baza: 'cl4-dieta-echilibrata', titlu: 'Dieta echilibrată: piramida alimentelor și eticheta produselor', icon: '🍎', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dieta-echilibrata'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Nutrienții', 'Piramida alimentelor', 'Mesele zilei și apa', 'Eticheta produselor', 'Igiena alimentelor', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// ---------- tabla ----------
const START = [ob('s1', '🔬', 'nutrienții', 120, 130, 84), ob('s2', '🔺', 'piramida', 250, 130, 84), ob('s3', '🍽️', 'mesele', 380, 130, 84), ob('s4', '🏷️', 'eticheta', 510, 130, 84), et('s5', 'Dieta echilibrată', 312, 290, '#fde68a', 26)];
const DE_CE = [ob('w1', '📏', 'să creștem', 110, 120, 80), ob('w2', '⚡', 'să avem energie', 312, 120, 80), ob('w3', '🛡️', 'să fim sănătoși', 514, 120, 80), et('w4', 'Ne hrănim ca să trăim, să creștem și să ne mișcăm.', 312, 290, '#bbf7d0', 20)];
const ORIGINE = [
  et('h1', 'DE ORIGINE VEGETALĂ', 160, 50, '#bbf7d0', 19), et('h2', 'DE ORIGINE ANIMALĂ', 464, 50, '#fecdd3', 19),
  ob('v1', '🍞', 'pâinea', 90, 150, 60), ob('v2', '🍎', 'mărul', 230, 150, 60), ob('v3', '🫘', 'fasolea', 160, 260, 60),
  ob('a1', '🥛', 'laptele', 394, 150, 60), ob('a2', '🥚', 'oul', 534, 150, 60), ob('a3', '🐟', 'peștele', 464, 260, 60),
];
const DRUM = [ob('g1', '👄', 'gura: mestecăm', 110, 140, 70), { k: 'g2', w: '➜', x: 210, y: 140, m: 40, c: '#16a34a' }, ob('g3', '🫃', 'stomacul', 312, 140, 70), { k: 'g4', w: '➜', x: 414, y: 140, m: 40, c: '#16a34a' }, ob('g5', '🌀', 'intestinele', 514, 140, 70), et('g6', 'nutrienții trec în sânge și ajung în tot corpul', 312, 300, '#f8fafc', 19)];
const DEF = [
  et('d1', 'DIETA: tot ce mâncăm și bem, zi de zi', 312, 80, '#bfdbfe', 22),
  et('d2', 'ECHILIBRATĂ: din toate grupele, cât trebuie', 312, 160, '#bbf7d0', 22),
  et('d3', 'nu e un regim și nu înseamnă să mâncăm mai puțin', 312, 260, '#fde68a', 20),
];
const NUT1 = [
  et('h1', 'nutrientul', 110, 50, '#bfdbfe', 20), et('h2', 'ce face', 300, 50, '#bfdbfe', 20), et('h3', 'unde îl găsim', 500, 50, '#bfdbfe', 20),
  et('n1', 'glucide', 110, 130, '#fde68a', 20), et('t1', 'energie repede', 300, 130, '#f8fafc', 18), et('u1', '🍞 🍝 🍚 🍌', 500, 130, '#f8fafc', 24),
  et('n2', 'proteine', 110, 215, '#fecdd3', 20), et('t2', 'construiesc corpul', 300, 215, '#f8fafc', 18), et('u2', '🥚 🐟 🍗 🫘', 500, 215, '#f8fafc', 24),
  et('n3', 'grăsimi', 110, 300, '#fef3c7', 20), et('t3', 'energie de rezervă', 300, 300, '#f8fafc', 18), et('u3', '🫒 🥜 🧈', 500, 300, '#f8fafc', 24),
];
const NUT2 = [
  et('h1', 'nutrientul', 110, 50, '#bfdbfe', 20), et('h2', 'ce face', 300, 50, '#bfdbfe', 20), et('h3', 'unde îl găsim', 500, 50, '#bfdbfe', 20),
  et('n4', 'vitamine, minerale', 110, 130, '#bbf7d0', 18), et('t4', 'ne țin sănătoși', 300, 130, '#f8fafc', 18), et('u4', '🥦 🍎 🥛 🧀', 500, 130, '#f8fafc', 24),
  et('n5', 'fibre', 110, 215, '#bbf7d0', 20), et('t5', 'ajută digestia', 300, 215, '#f8fafc', 18), et('u5', '🥕 🍐 🌾', 500, 215, '#f8fafc', 24),
  et('n6', 'apa', 110, 300, '#bfdbfe', 20), et('t6', 'e în tot corpul', 300, 300, '#f8fafc', 18), et('u6', '💧 🍉 🥒', 500, 300, '#f8fafc', 24),
];
const PIR = [
  et('p4', '🍬 🍟 🧈', 190, 70, '#fecdd3', 30),
  et('p3', '🥛 🧀 🍗 🐟 🥚', 190, 150, '#bfdbfe', 30),
  et('p2', '🥦 🥕 🍅 🍎 🍌 🍇', 190, 230, '#bbf7d0', 30),
  et('p1', '🍞 🥨 🍚 🍝 🥣 🌽', 190, 310, '#fde68a', 30),
];
const ETAJ = [
  et('f4', 'vârf: din când în când', 470, 70, '#fff1f2', 17),
  et('f3', 'etaj 3: zilnic, porții mici', 470, 150, '#eff6ff', 17),
  et('f2', 'etaj 2: de câteva ori pe zi', 470, 230, '#f0fdf4', 17),
  et('f1', 'etaj 1: la fiecare masă', 470, 310, '#fffbea', 17),
];
const PIRAMIDA = [...PIR, ...ETAJ];
const FARFURIE = [
  ob('fa', '🍽️', '', 140, 140, 120),
  et('fb', 'jumătate: legume și fructe', 430, 90, '#bbf7d0', 22), et('fc', 'un sfert: cereale', 430, 160, '#fde68a', 22), et('fd', 'un sfert: proteine', 430, 230, '#bfdbfe', 22),
  et('fe', 'piramida: cât de des · farfuria: cât într-o masă', 312, 340, '#f8fafc', 19),
];
const MESE = coloanaCuv([['m1', '🌅 micul dejun'], ['m2', '🍎 gustarea de dimineață'], ['m3', '☀️ prânzul'], ['m4', '🥛 gustarea de după-amiază'], ['m5', '🌙 cina, nu chiar înainte de somn']], 60, { m: 22, bg: '#fde68a' }, 70);
const LA_MASA = [ob('l1', '🧼', 'mâinile spălate', 90, 120, 64), ob('l2', '🐢', 'mâncăm încet', 240, 120, 64), ob('l3', '😋', 'mestecăm bine', 390, 120, 64), ob('l4', '📵', 'fără ecran', 530, 120, 64), et('l5', 'ne oprim când ne simțim sătui', 312, 280, '#bbf7d0', 22)];
const APA = [ob('ap', '💧', 'apa', 170, 130, 110), ob('sc', '🧃', 'sucul: din când în când', 454, 130, 90), et('apz', 'câteva pahare de apă pe zi, mai multe când e cald', 312, 300, '#bfdbfe', 19)];
const ETI = [
  et('e0', 'IAURT CU CĂPȘUNI · 150 g', 312, 40, '#ffffff', 24),
  et('e1', 'Ingrediente: LAPTE, zahăr, căpșuni 8%, fermenți lactici', 312, 100, '#f8fafc', 18),
  et('e2', 'A se consuma înainte de: 20 mai', 312, 160, '#f8fafc', 19),
  et('e3', 'A se păstra la frigider', 312, 215, '#f8fafc', 19),
  et('e4', 'La 100 g: zaharuri 13 g · sare 0,1 g', 312, 270, '#f8fafc', 19),
  et('e5', 'Producător: numele și adresa', 312, 325, '#f8fafc', 19),
];
const DATE = [
  et('a1', '🥛 🍗 🐟  A se consuma înainte de...', 312, 55, '#fecdd3', 20), et('a3', 'după dată: NU se mai mănâncă', 312, 115, '#fff1f2', 18),
  et('b1', '🍪 🍝 🥫  A se consuma de preferință înainte de...', 312, 195, '#fde68a', 19), et('b3', 'după dată: poate avea alt gust; hotărăște un adult', 312, 255, '#fffbea', 18),
];
const IAURTURI = [ob('i1', '🥛', 'iaurt simplu', 170, 100, 90), ob('i2', '🍓', 'iaurt cu căpșuni', 454, 100, 90), et('i3', 'zaharuri: 4 g la 100 g', 170, 230, '#bbf7d0', 20), et('i4', 'zaharuri: 13 g la 100 g', 454, 230, '#fecdd3', 20), et('i5', 'comparăm la aceeași cantitate: 100 g', 312, 330, '#f8fafc', 20)];
const PRELUCRAT = [ob('r1', '🥔', 'cartoful: proaspăt', 110, 120, 80), ob('r2', '🍟', 'cartofii prăjiți', 312, 120, 80), ob('r3', '🥨', 'chipsurile: E-uri, sare', 514, 120, 80), et('r4', 'E…: aditivi, ca alimentul să țină mai mult', 312, 270, '#fde68a', 19), et('r5', 'cu cât e mai puțin prelucrat, cu atât mai bine', 312, 325, '#bbf7d0', 19)];
const IGIENA = [
  ...coloanaCuv([['g1', '🧼 mâinile spălate înainte de masă'], ['g2', '🍎 fructele și legumele spălate'], ['g3', '🧊 alimentele ușor de stricat: la frigider'], ['g4', '🥩 carnea și peștele: bine gătite'], ['g5', '🤢 miros urât, mucegai, ambalaj umflat: NU']], 60, { m: 20, bg: '#bbf7d0' }, 66),
];
const NUME_ZAHAR = [ob('z0', '🍬', '', 312, 60, 70), ...coloanaCuv([['z1', 'zahăr, zaharoză'], ['z2', 'sirop de glucoză-fructoză'], ['z3', 'dextroză, glucoză'], ['z4', 'miere, sirop']], 140, { m: 22, bg: '#fecdd3' }, 62)];
const POZA = [ob('o1', '🧃', 'pe cutie: fructe mari', 170, 130, 100), ob('o2', '🔍', 'pe etichetă: fructe 5%', 454, 130, 100), et('o3', 'adevărul îl spune eticheta, nu poza', 312, 300, '#bbf7d0', 22)];
const SUC = [ob('j1', '🍊', 'portocala: are fibre', 170, 130, 100), ob('j2', '🧃', 'sucul: fără fibre', 454, 130, 100), et('j3', '„fără zahăr adăugat” nu înseamnă „fără zahăr”', 312, 300, '#fde68a', 22)];
const rd = (k, masa, ce, i, bg = '#ffffff') => [et(`${k}a`, masa, 110, 45 + i * 70, '#fde68a', 19), et(`${k}b`, ce, 390, 45 + i * 70, bg, 18)];
const MENIU = [
  ...rd('r1', 'micul dejun', 'lapte cu fulgi de ovăz și o banană', 0),
  ...rd('r2', 'gustare', 'un măr', 1),
  ...rd('r3', 'prânz', 'ciorbă de legume, pui cu orez, salată', 2),
  ...rd('r4', 'gustare', 'iaurt și o mână de nuci', 3),
  ...rd('r5', 'cină', 'omletă, pâine și roșii', 4),
];
const PICNIC = [ob('k1', '🧺', 'picnicul clasei', 120, 120, 90), ob('k2', '🍪', 'biscuiți', 312, 120, 80), ob('k3', '🗣️', 'spunem învățătoarei', 504, 120, 80), et('k4', 'Ingrediente: făină, zahăr, ulei, OUĂ', 312, 250, '#f8fafc', 19), et('k5', 'Poate conține urme de ARAHIDE.', 312, 320, '#fecdd3', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre dieta echilibrată: ce substanțe ne dau alimentele, cum se citește piramida alimentelor, cum ne organizăm mesele și cum citim o etichetă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dietă? Am auzit cuvântul la adulți. Înseamnă să mănânci mai puțin?' },
  { c: 'B', poza: 'arata', t: 'Nu! În științe, dieta este tot ce mâncăm și bem, de obicei, zi de zi. Echilibrată înseamnă că are din toate grupele de alimente, în cantități potrivite. Orice om are o dietă.', s: { obiecte: DEF } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja de ce ne hrănim: ca să creștem, să avem energie pentru joacă și învățat și să fim sănătoși.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Mai știi că alimentele vin de la plante sau de la animale. Pâinea, fructele și fasolea sunt de origine vegetală. Laptele, ouăle și peștele sunt de origine animală.', s: { obiecte: ORIGINE } },
  { c: 'B', q: { text: 'Care aliment este de origine animală?', var: ['brânza', 'fasolea', 'pâinea'], corect: 'brânza', bine: 'Corect! Brânza se face din lapte, care vine de la animale.', rau: 'Fasolea și pâinea vin de la plante. Brânza se face din lapte, deci este de origine animală.' }, s: { obiecte: ORIGINE } },
  { c: 'B', poza: 'arata', t: 'Și drumul hranei îl știi: în gură o mestecăm, apoi ea trece prin stomac și prin intestine. Acolo, substanțele bune din ea trec în sânge și ajung în tot corpul.', s: { obiecte: DRUM } },

  // Nutrienții
  { cap: 2, c: 'B', poza: 'arata', t: 'Substanțele hrănitoare din alimente se numesc nutrienți. Glucidele ne dau energie repede. Proteinele construiesc și repară corpul: din ele se fac mușchii. Grăsimile, în cantitate mică, ne dau energie de rezervă.', s: { obiecte: NUT1 } },
  { c: 'B', poza: 'arata', t: 'Vitaminele și mineralele ne țin sănătoși. De exemplu, calciul din lapte și brânză întărește oasele și dinții. Fibrele din legume, fructe și pâinea integrală ajută digestia. Iar apa se află în tot corpul nostru.', s: { obiecte: NUT2 } },
  { c: 'B', q: { text: 'Ce nutrient construiește și repară corpul?', var: ['proteinele', 'fibrele', 'zahărul'], corect: 'proteinele', bine: 'Corect! Proteinele sunt materialul de construcție al corpului.', rau: 'Proteinele construiesc și repară corpul. Le găsim în ouă, pește, carne, fasole și lactate.' }, s: { obiecte: NUT1 } },
  { c: 'B', q: { text: 'Ce mineral din lapte întărește oasele și dinții?', var: ['calciul', 'sarea', 'zahărul'], corect: 'calciul', bine: 'Bravo! Calciul din lapte, iaurt și brânză întărește oasele și dinții.', rau: 'Oasele și dinții au nevoie de calciu, un mineral din lapte, iaurt și brânză.' }, s: { obiecte: NUT2 } },

  // Piramida alimentelor
  { cap: 3, c: 'B', poza: 'arata', t: 'Piramida alimentelor așază grupele pe etaje. Cu cât etajul e mai lat, cu atât mâncăm mai des din el. Să urcăm etaj cu etaj.', s: { obiecte: PIR } },
  { c: 'B', poza: 'arata', t: 'Etajul unu, baza: cerealele și ce se face din ele, adică pâine, mămăligă, orez, paste, fulgi de ovăz. Au multe glucide. Cele integrale, din bobul întreg, au și fibre.', s: { obiecte: cu(PIRAMIDA, ['p1', 'f1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Etajul doi: legumele și fructele, de mai multe ori pe zi și în cât mai multe culori. Fiecare culoare aduce alte vitamine.', s: { obiecte: cu(PIRAMIDA, ['p2', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Etajul trei are două grupe. Lactatele: laptele, iaurtul, brânza. Și carnea, peștele, ouăle, fasolea, lintea, nucile. Le mâncăm zilnic, în porții mai mici.', s: { obiecte: cu(PIRAMIDA, ['p3', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La vârf: dulciurile, snacksurile sărate, prăjelile și grăsimile puse din belșug. Nu sunt interzise. Sunt alimente de din când în când: puțin și nu în locul mesei.', s: { obiecte: cu(PIRAMIDA, ['p4', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce etaj al piramidei stă iaurtul?', var: ['etajul trei', 'etajul unu', 'la vârf'], corect: 'etajul trei', bine: 'Bravo! Iaurtul e un lactat: stă pe etajul trei, cu porții zilnice, dar mai mici.', rau: 'Iaurtul este un lactat. Lactatele stau pe etajul trei, lângă carne, pește și ouă.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Farfuria pe care o știi din clasele mici spune același lucru: jumătate legume și fructe, un sfert cereale, un sfert proteine. Piramida arată cât de des, farfuria arată cât într-o masă.', s: { obiecte: FARFURIE } },
  { c: 'B', q: { text: 'Din ce mâncăm cel mai rar?', var: ['dulciuri și prăjeli', 'legume', 'pâine și cereale'], corect: 'dulciuri și prăjeli', bine: 'Corect! Ele stau la vârful piramidei: din când în când, în cantitate mică.', rau: 'Legumele și cerealele sunt pe etajele de jos, din care mâncăm des. Dulciurile și prăjelile stau la vârf.' }, s: { obiecte: PIRAMIDA } },

  // Mesele zilei și apa
  { cap: 4, c: 'B', poza: 'arata', t: 'Corpul lucrează mai bine când mâncăm la ore cam aceleași: trei mese principale și una sau două gustări. Micul dejun ne dă energie pentru școală. Cina e bine să nu fie chiar înainte de somn.', s: { obiecte: MESE } },
  { c: 'B', poza: 'arata', t: 'La masă, ne spălăm întâi pe mâini. Mâncăm încet, mestecăm bine și nu ne uităm la ecran. Așa simțim când ne-am săturat și ne oprim.', s: { obiecte: LA_MASA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îmi e sete, pot bea suc în loc de apă?' },
  { c: 'B', poza: 'arata', t: 'Pentru sete, cea mai bună este apa: câteva pahare pe zi, mai multe când e cald sau după sport. Sucurile au mult zahăr, așa că sunt de din când în când.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'De ce e bine să mâncăm încet și fără ecran?', var: ['simțim când ne-am săturat', 'mâncarea se răcește', 'terminăm mai repede'], corect: 'simțim când ne-am săturat', bine: 'Bravo! Când suntem atenți la mâncare, simțim când ne-am săturat și mestecăm bine.', rau: 'Când mâncăm în grabă sau la ecran, nu simțim când ne-am săturat. Mâncăm încet și atenți.' }, s: { obiecte: LA_MASA } },
  { c: 'B', q: { text: 'Care este cea mai bună băutură când ți-e sete?', var: ['apa', 'sucul acidulat', 'siropul'], corect: 'apa', bine: 'Corect! Apa potolește setea și nu are zahăr.', rau: 'Sucul și siropul au mult zahăr: sunt de din când în când. Pentru sete alegem apa.' }, s: { obiecte: APA } },

  // Eticheta produselor
  { cap: 5, c: 'B', poza: 'arata', t: 'Pe ambalajul unui aliment găsim eticheta. Iată eticheta unui iaurt cu căpșuni. Are mai multe părți: denumirea și cantitatea, ingredientele, data, felul în care se păstrează, tabelul nutrițional și producătorul.', s: { obiecte: ETI } },
  { c: 'B', poza: 'arata', t: 'Ingredientele sunt scrise de la cel mai mult la cel mai puțin. Alergenii, adică ingredientele care pot face rău celor cu alergii, sunt scoși în evidență, cu litere îngroșate sau mari. Ce observi aici?', s: { obiecte: cu(ETI, 'e1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cel mai mult e lapte, apoi zahăr, iar căpșunile abia pe locul trei! Și laptele e scris cu litere mari, pentru cine are alergie.' },
  { c: 'B', poza: 'arata', t: 'Exact! Acum datele. Pe lapte, carne sau pește scrie: a se consuma înainte de. După acea zi, nu le mai mâncăm. Pe biscuiți, paste sau conserve scrie: a se consuma de preferință înainte de. După dată pot avea alt gust, iar un adult hotărăște.', s: { obiecte: DATE } },
  { c: 'B', q: { text: 'Pe iaurt scrie: a se consuma înainte de 10 mai. Azi e 12 mai. Ce facem?', rostit: 'Pe iaurt scrie: a se consuma înainte de zece mai. Azi e doisprezece mai. Ce facem?', var: ['nu îl mâncăm', 'îl mâncăm repede', 'gustăm puțin'], corect: 'nu îl mâncăm', bine: 'Corect! Data a trecut, iar la iaurt asta înseamnă că nu se mai mănâncă. Îi spunem unui adult.', rau: 'Data de pe iaurt a trecut. Un aliment cu această dată depășită nu se mai mănâncă, nici măcar puțin.' }, s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'În tabelul nutrițional, valorile sunt date pentru o sută de grame, ca să putem compara corect două produse. Iaurtul simplu are patru grame de zaharuri, din laptele însuși, iar cel cu căpșuni, treisprezece.', s: { obiecte: IAURTURI } },
  { c: 'B', q: { text: 'Care iaurt are mai puțin zahăr?', var: ['iaurtul simplu', 'iaurtul cu căpșuni'], corect: 'iaurtul simplu', bine: 'Bravo! Are doar patru grame. Un truc: pune tu căpșuni proaspete în iaurtul simplu.', rau: 'Patru grame la o sută de grame e mai puțin decât treisprezece. Iaurtul simplu are mai puțin zahăr.' }, s: { obiecte: IAURTURI } },
  { c: 'B', poza: 'arata', t: 'Pe unele etichete vezi și coduri care încep cu litera E. Sunt aditivi, puși ca alimentul să țină mai mult sau să aibă altă culoare și alt gust. Alimentele proaspete, puțin prelucrate, sunt cele mai bune zi de zi.', s: { obiecte: PRELUCRAT } },

  // Igiena alimentelor
  { cap: 6, c: 'B', poza: 'arata', t: 'Un aliment bun trebuie să fie și curat. Ne spălăm pe mâini înainte de masă și spălăm fructele și legumele. Alimentele care se strică ușor, ca laptele și carnea, stau la frigider. Carnea și peștele se mănâncă bine gătite.', s: { obiecte: IGIENA } },
  { c: 'B', poza: 'arata', t: 'Orice dată ar scrie, un aliment care miroase urât, are mucegai sau are ambalajul umflat nu se mănâncă. Îl arătăm unui adult.', s: { obiecte: cu(IGIENA, 'g5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai cumpărat mere din piață. Ce faci înainte să le mănânci?', var: ['le spăl bine', 'le șterg de haine', 'le mănânc direct'], corect: 'le spăl bine', bine: 'Corect! Pe coaja fructelor pot fi praf și microbi. Le spălăm cu apă.', rau: 'Pe coaja fructelor pot fi praf și microbi. Le spălăm bine cu apă înainte să le mâncăm.' }, s: { obiecte: IGIENA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: gândul că există mâncare bună și mâncare rea. Contează ce mâncăm de obicei, nu un singur aliment. O felie de tort la o aniversare e bucurie.', s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zahărul are multe nume. Pe etichetă îl găsești ca zaharoză, sirop de glucoză-fructoză, dextroză sau glucoză. Și mierea sau siropurile sunt tot zahăr.', s: { obiecte: NUME_ZAHAR } },
  { c: 'B', q: { text: 'Care dintre acestea este tot un fel de zahăr?', var: ['dextroza', 'făina', 'sarea'], corect: 'dextroza', bine: 'Corect! Dextroza este un zahăr, chiar dacă pe etichetă nu scrie zahăr.', rau: 'Dextroza, glucoza și zaharoza sunt nume ale zahărului. Făina și sarea sunt altceva.' }, s: { obiecte: NUME_ZAHAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: poza de pe ambalaj. O cutie cu fructe mari desenate poate avea foarte puține fructe înăuntru. Adevărul îl spune eticheta, nu poza.', s: { obiecte: POZA } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: fără zahăr adăugat nu înseamnă fără zahăr. Sucul de fructe are zahărul fructelor, dar nu mai are fibrele lor. Fructul întreg e alegerea de zi cu zi.', s: { obiecte: SUC } },
  { c: 'B', q: { text: 'Ce alegi zi de zi: o portocală sau un pahar de suc de portocale?', var: ['portocala', 'sucul', 'e la fel'], corect: 'portocala', bine: 'Bravo! Portocala întreagă are și fibrele și te satură mai bine.', rau: 'Sucul a pierdut fibrele fructului. Portocala întreagă e alegerea de zi cu zi.' }, s: { obiecte: SUC } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată meniul Mariei pentru o zi. Îl verificăm cu piramida: are cereale la mese, legume și fructe de mai multe ori, lapte, iaurt, ouă și pui. Este un meniu echilibrat.', s: { obiecte: MENIU } },
  { c: 'B', q: { text: 'Vlad a mâncat azi covrigi, paste și pizza și a băut suc. Ce i-a lipsit cel mai mult?', var: ['legumele și fructele', 'dulciurile', 'pâinea'], corect: 'legumele și fructele', bine: 'Bravo! Vlad a mâncat mult de la baza piramidei, dar nimic de pe etajul doi.', rau: 'Covrigii, pastele și pizza sunt mai ales cereale. Lui Vlad i-au lipsit legumele și fructele, de pe etajul doi.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Clasa face un picnic, iar Ioana are alergie la arahide, adică la alunele de pământ. Pe eticheta biscuiților, arahidele nu sunt printre ingrediente, dar scrie că pot conține urme de arahide. La o alergie, contează și urmele.', s: { obiecte: PICNIC } },
  { c: 'B', q: { text: 'Ce faceți cu biscuiții de la picnic?', var: ['îi spuneți învățătoarei', 'îi dați Ioanei', 'nu citiți eticheta'], corect: 'îi spuneți învățătoarei', bine: 'Corect! Învățătoarea alege pentru masa comună ceva sigur pentru toți.', rau: 'Pentru Ioana, chiar și urmele de arahide pot fi periculoase. Îi spuneți învățătoarei.' }, s: { obiecte: PICNIC } },
  { c: 'B', poza: 'bucuros', t: 'Și dacă tu ai o alergie, spune-o mereu adultului care îți dă de mâncare. Nu e nicio rușine, e grijă față de tine.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Dieta: tot ce mâncăm și bem zi de zi. Echilibrată: din toate grupele.', 'Nutrienții: glucide, proteine, grăsimi, vitamine, minerale, fibre, apă.', 'Piramida: din etajele de jos mâncăm des, de la vârf rar.', 'Trei mese și una sau două gustări; apa e cea mai bună băutură.', 'Eticheta: ingredientele în ordine, alergenii, data, tabelul la o sută de grame.', 'Spălăm mâinile și fructele; nu mâncăm alimente stricate.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['dietă: tot ce mâncăm și bem, zi de zi', 'nutrienți: substanțele hrănitoare din alimente', 'alergen: ingredient care face rău celor cu alergie', 'aditivi: substanțe adăugate în alimente, coduri cu E', 'integral: făcut din bobul întreg'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Dieta este tot ce mâncăm și bem zi de zi. Dieta echilibrată are alimente din toate grupele, în cantități potrivite.',
    'Nutrienții: glucidele (energie), proteinele (construiesc corpul), grăsimile (energie de rezervă), vitaminele și mineralele (sănătate), fibrele (digestie), apa.',
    'Piramida alimentelor: la bază cerealele (la fiecare masă), apoi legumele și fructele (de mai multe ori pe zi), apoi lactatele, carnea, peștele, ouăle (zilnic, porții mici), la vârf dulciurile (din când în când).',
    'Mâncăm de 3 ori pe zi, plus 1–2 gustări, încet și fără ecran. Apa este cea mai bună băutură.',
    'Pe etichetă: ingredientele sunt scrise de la cel mai mult la cel mai puțin; alergenii sunt evidențiați; valorile sunt la 100 g.',
    '„A se consuma înainte de” – după dată nu se mai mănâncă. „A se consuma de preferință înainte de” – hotărăște un adult.',
    'Igiena: mâini și fructe spălate, alimentele la frigider, nimic cu mucegai sau miros urât.',
  ],
  cuvinte: [
    { cuvant: 'dietă', sens: 'tot ce mâncăm și bem în mod obișnuit, zi de zi' },
    { cuvant: 'nutrienți', sens: 'substanțele hrănitoare din alimente' },
    { cuvant: 'alergen', sens: 'ingredient care poate face rău celor cu alergie' },
    { cuvant: 'aditivi', sens: 'substanțe adăugate în alimente (coduri cu E)' },
    { cuvant: 'integral', sens: 'făcut din bobul întreg al cerealelor' },
  ],
  intrebari: [
    { q: 'Ce grupă de alimente stă la baza piramidei?', r: 'Cerealele: pâinea, mămăliga, orezul, pastele.' },
    { q: 'Cum sunt scrise ingredientele pe etichetă?', r: 'De la cel mai mult la cel mai puțin.' },
    { q: 'Ce nutrient ne dă energie repede?', r: 'Glucidele.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Piramida: din etajele de jos mâncăm des, de la vârf din când în când. Eticheta ne spune ce conține produsul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce grupă de alimente stă la baza piramidei?', null, 'cerealele', ['dulciurile', 'grăsimile'], 'La bază sunt cerealele: pâine, mămăligă, orez, paste.'),
    e('Ce băutură alegem cel mai des?', null, 'apa', ['sucul', 'siropul'], 'Apa potolește setea și nu are zahăr.'),
    e('Care aliment este de origine vegetală?', null, 'fasolea', ['oul', 'laptele'], 'Fasolea vine de la o plantă. Oul și laptele vin de la animale.'),
    e('Ce nutrient ne dă energie repede?', null, 'glucidele', ['fibrele', 'apa'], 'Glucidele din pâine, paste, orez și fructe ne dau energie repede.'),
    // mediu
    e('Calciul din lapte și brânză întărește...', null, 'oasele și dinții', ['vederea', 'părul'], 'Calciul este un mineral care întărește oasele și dinții.'),
    e('Ce ajută digestia?', null, 'fibrele', ['zahărul', 'sarea'], 'Fibrele din legume, fructe și pâinea integrală ajută digestia.'),
    e('Cum sunt scrise ingredientele pe etichetă?', null, 'în ordinea cantității', ['în ordine alfabetică', 'la întâmplare'], 'Primul ingredient e cel mai mult, ultimul e cel mai puțin.'),
    e('Câte mese principale avem într-o zi?', null, 'trei', ['una', 'șase'], 'Micul dejun, prânzul și cina, plus una sau două gustări.'),
    e('Pe paste scrie: a se consuma de preferință înainte de. Data a trecut. Cine hotărăște?', null, 'un adult', ['colegul de bancă', 'nimeni'], 'După această dată, alimentul poate avea alt gust; un adult hotărăște dacă se mai poate mânca.'),
    e('Unde păstrăm laptele și carnea?', null, 'la frigider', ['pe pervaz, la soare', 'în ghiozdan'], 'Alimentele care se strică ușor stau la rece, în frigider.'),
    // de gândire
    e('Cerealele A au 30 g de zaharuri la 100 g, cerealele B au 6 g. Pe care le mâncăm zi de zi?', 'Cerealele A au treizeci de grame de zaharuri la o sută de grame, cerealele B au șase grame. Pe care le mâncăm zi de zi?', 'cerealele B', ['cerealele A', 'e la fel'], 'Comparăm la aceeași cantitate: șase grame e mult mai puțin decât treizeci de grame.'),
    e('Primul ingredient al unor biscuiți este zahărul. Ce înseamnă?', null, 'au cel mai mult zahăr', ['au puțin zahăr', 'nu au zahăr'], 'Ingredientul scris primul se află în cea mai mare cantitate.'),
    e('Pe un suc scrie „fără zahăr adăugat”. Are zahăr?', 'Pe un suc scrie: fără zahăr adăugat. Are zahăr?', 'da, zahărul fructelor', ['nu, deloc', 'doar dacă e rece'], 'Sucul are zahărul fructelor. „Fără zahăr adăugat” înseamnă doar că nu s-a mai pus în plus.'),
    e('Un borcan de iaurt are capacul umflat, deși data nu a trecut. Ce faci?', null, 'nu îl mănânc, îl arăt unui adult', ['îl mănânc, data e bună', 'gust puțin'], 'Ambalajul umflat arată că alimentul s-a stricat, oricare ar fi data.'),
  ];
}
