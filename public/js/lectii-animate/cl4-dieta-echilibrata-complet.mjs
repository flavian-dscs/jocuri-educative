// Științe ale naturii, clasa a IV-a (varianta Completă): Omul – menținerea stării de sănătate: dieta echilibrată, pe larg –
// „dieta” în științe (felul în care ne hrănim zi de zi, nu un regim); nutrienții și treaba fiecăruia (glucide, proteine,
// grăsimi, vitamine și minerale, fibre, apa); piramida alimentelor etaj cu etaj și legătura cu farfuria; mesele zilei;
// exersăm: citim pe părți eticheta unui iaurt (ingredientele în ordine, alergenii evidențiați, cele două feluri de dată,
// tabelul nutrițional la 100 g); capcanele (mâncare „bună” și „rea”, numele ascunse ale zahărului, poza de pe ambalaj,
// „fără zahăr adăugat”); aplicăm: verificăm un meniu pe o zi cu piramida, picnicul clasei și alergia unei colege.
// Ton fără vinovăție: nu există mâncare interzisă; fără calorii, fără comentarii despre greutate. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dieta-echilibrata-complet', baza: 'cl4-dieta-echilibrata', titlu: 'Dieta echilibrată: piramida alimentelor și eticheta produselor', icon: '🍎', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dieta-echilibrata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🍽️', 'farfuria', 120, 130, 84), ob('s2', '🔬', 'nutrienții', 250, 130, 84), ob('s3', '🔺', 'piramida', 380, 130, 84), ob('s4', '🏷️', 'eticheta', 510, 130, 84)];
const DEF = [
  et('d1', 'DIETA: tot ce mâncăm și bem, de obicei, zi de zi', 312, 80, '#bfdbfe', 21),
  et('d2', 'ECHILIBRATĂ: din toate grupele, în cantități potrivite', 312, 160, '#bbf7d0', 21),
  et('d3', 'nu e un regim și nu înseamnă să mâncăm mai puțin', 312, 260, '#fde68a', 20),
];
// nutrienții: ce face fiecare și unde îl găsim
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
  et('fe', 'piramida și farfuria spun același lucru', 312, 340, '#f8fafc', 20),
];
const MESE = coloanaCuv([['m1', '🌅 micul dejun'], ['m2', '🍎 gustarea de dimineață'], ['m3', '☀️ prânzul'], ['m4', '🥛 gustarea de după-amiază'], ['m5', '🌙 cina, nu chiar înainte de somn']], 60, { m: 22, bg: '#fde68a' }, 70);
// eticheta unui iaurt, citită pe părți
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
const MIROS = [...DATE, et('c1', 'Miroase urât, are mucegai, e umflat? Nu se mănâncă.', 312, 345, '#fecdd3', 18)];
const IAURTURI = [ob('i1', '🥛', 'iaurt simplu', 170, 100, 90), ob('i2', '🍓', 'iaurt cu căpșuni', 454, 100, 90), et('i3', 'zaharuri: 4 g la 100 g', 170, 230, '#bbf7d0', 20), et('i4', 'zaharuri: 13 g la 100 g', 454, 230, '#fecdd3', 20), et('i5', 'comparăm la aceeași cantitate: 100 g', 312, 330, '#f8fafc', 20)];
const NUME_ZAHAR = [
  ob('z0', '🍬', '', 312, 60, 70),
  ...coloanaCuv([['z1', 'zahăr, zaharoză'], ['z2', 'sirop de glucoză-fructoză'], ['z3', 'dextroză, glucoză'], ['z4', 'miere, sirop']], 140, { m: 22, bg: '#fecdd3' }, 62),
];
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. În clasele mici ai aflat de farfuria sănătoasă. Azi mergem mai departe: ce substanțe ne dau alimentele, cum se citește piramida alimentelor și cum citim o etichetă ca un cercetător.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă, de fapt, dietă echilibrată? Am auzit cuvântul dietă la adulți.' },
  { c: 'B', poza: 'arata', t: 'În științe, dieta este tot ce mâncăm și bem, de obicei, zi de zi. Echilibrată înseamnă că are din toate grupele de alimente, în cantități potrivite. Nu e un regim și nu înseamnă să mâncăm mai puțin.', s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul dietă la științe?', var: ['ce mâncăm zilnic', 'să mâncăm mai puțin', 'doar legume'], corect: 'ce mâncăm zilnic', bine: 'Bravo! Orice om are o dietă: tot ce mănâncă și bea de obicei. Noi învățăm s-o facem echilibrată.', rau: 'În științe, dieta înseamnă tot ce mâncăm și bem zi de zi. Nu e un regim.' }, s: { obiecte: DEF } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Alimentele conțin substanțe hrănitoare, numite nutrienți. Glucidele ne dau energie repede. Proteinele construiesc și repară corpul. Grăsimile, în cantitate mică, ne dau energie de rezervă.', s: { obiecte: NUT1 } },
  { c: 'B', poza: 'arata', t: 'Vitaminele și mineralele ne țin sănătoși; de exemplu, calciul din lapte și brânză întărește oasele și dinții. Fibrele din legume, fructe și pâinea integrală ajută digestia. Iar apa se află în tot corpul nostru.', s: { obiecte: NUT2 } },
  { c: 'B', q: { text: 'Ce nutrient construiește și repară corpul?', var: ['proteinele', 'fibrele', 'zahărul'], corect: 'proteinele', bine: 'Corect! Proteinele sunt materialul de construcție al corpului: din ele se fac mușchii.', rau: 'Proteinele construiesc și repară corpul. Le găsim în ouă, pește, carne, fasole și lactate.' }, s: { obiecte: NUT1 } },
  { c: 'B', poza: 'arata', t: 'Piramida alimentelor așază grupele pe etaje. Cu cât etajul e mai lat, cu atât mâncăm mai des din el. Să urcăm etaj cu etaj.', s: { obiecte: PIR } },
  { c: 'B', poza: 'arata', t: 'Etajul unu, baza: cerealele și ce se face din ele, adică pâine, mămăligă, orez, paste, fulgi de ovăz. Au multe glucide. Cele integrale, făcute din bobul întreg, au și fibre.', s: { obiecte: cu(PIRAMIDA, ['p1', 'f1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Etajul doi: legumele și fructele, de mai multe ori pe zi și în cât mai multe culori. O porție e cam cât încape în pumnul tău, iar fiecare culoare aduce alte vitamine.', s: { obiecte: cu(PIRAMIDA, ['p2', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Etajul trei are două grupe. Lactatele: laptele, iaurtul, brânza. Și carnea, peștele, ouăle, fasolea, lintea, nucile. Le mâncăm zilnic, în porții mai mici decât pe cele de jos.', s: { obiecte: cu(PIRAMIDA, ['p3', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La vârf: dulciurile, snacksurile sărate, prăjelile și grăsimile puse din belșug. Nu sunt interzise. Sunt alimente de din când în când: puțin și nu în locul mesei.', s: { obiecte: cu(PIRAMIDA, ['p4', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce etaj al piramidei stă iaurtul?', var: ['etajul trei', 'etajul unu', 'la vârf'], corect: 'etajul trei', bine: 'Bravo! Iaurtul e un lactat: stă pe etajul trei, cu porții zilnice, dar mai mici.', rau: 'Iaurtul este un lactat. Lactatele stau pe etajul trei, lângă carne, pește și ouă.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Farfuria pe care o știi din clasele mici spune același lucru: jumătate legume și fructe, un sfert cereale, un sfert proteine. Piramida arată cât de des, farfuria arată cât într-o masă.', s: { obiecte: FARFURIE } },
  { c: 'B', poza: 'arata', t: 'Corpul lucrează mai bine când mâncăm la ore cam aceleași: trei mese principale și una sau două gustări. Cina e bine să nu fie chiar înainte de somn. Iar lângă piramidă stă mereu apa: câteva pahare pe zi, mai multe când e cald.', s: { obiecte: MESE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să citim împreună eticheta unui iaurt cu căpșuni. Are mai multe părți: denumirea și cantitatea, ingredientele, data, felul în care se păstrează, tabelul nutrițional și producătorul.', s: { obiecte: ETI } },
  { c: 'B', poza: 'arata', t: 'Ingredientele sunt scrise de la cel mai mult la cel mai puțin. Alergenii sunt scoși în evidență, cu litere îngroșate sau mari, ca să sară în ochi. Ce observi aici?', s: { obiecte: cu(ETI, ['e1'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cel mai mult e lapte, apoi zahăr, iar căpșunile abia pe locul trei! Și laptele e scris cu litere mari, pentru cine are alergie.' },
  { c: 'B', poza: 'bucuros', t: 'Exact, ai citit ca un cercetător! Acum datele. Pe etichetă, data poate fi scrisă în două feluri, și fiecare înseamnă altceva.', s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'Pe laptele proaspăt, pe carne sau pe pește scrie: a se consuma înainte de. După acea zi, nu le mai mâncăm. Pe biscuiți, paste, conserve scrie: a se consuma de preferință înainte de. După dată pot avea alt gust, iar un adult hotărăște.', s: { obiecte: cu(DATE, ['a3', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: orice dată ar scrie, un aliment care miroase urât, are mucegai sau are ambalajul umflat nu se mănâncă. Îl arătăm unui adult.', s: { obiecte: cu(MIROS, ['c1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe iaurt scrie: a se consuma înainte de 10 mai. Azi e 12 mai. Ce facem?', rostit: 'Pe iaurt scrie: a se consuma înainte de zece mai. Azi e doisprezece mai. Ce facem?', var: ['nu îl mâncăm', 'îl mâncăm repede', 'gustăm puțin'], corect: 'nu îl mâncăm', bine: 'Corect! Data a trecut, iar la iaurt asta înseamnă că nu se mai mănâncă. Îi spunem unui adult.', rau: 'Data de pe iaurt a trecut acum două zile. Un aliment cu această dată depășită nu se mai mănâncă, nici măcar puțin.' }, s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'La final e tabelul nutrițional. Valorile sunt date pentru o sută de grame, ca să putem compara corect două produse. Noi ne uităm la rândul cu zaharuri. Iaurtul simplu are patru grame, din laptele însuși, iar cel cu căpșuni, treisprezece.', s: { obiecte: IAURTURI } },
  { c: 'B', q: { text: 'Care iaurt are mai puțin zahăr?', var: ['iaurtul simplu', 'iaurtul cu căpșuni'], corect: 'iaurtul simplu', bine: 'Bravo! Un truc: pune tu căpșuni proaspete în iaurtul simplu. Ai gustul de căpșuni, cu mult mai puțin zahăr.', rau: 'Patru grame la o sută de grame e mai puțin decât treisprezece. Iaurtul simplu are mai puțin zahăr.' }, s: { obiecte: IAURTURI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: gândul că există mâncare bună și mâncare rea. Nu un singur aliment face dieta echilibrată, ci ce mâncăm de obicei. O felie de tort la o aniversare e bucurie; contează ce mâncăm în restul zilelor.', s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zahărul are multe nume. Pe etichetă îl poți găsi ca zaharoză, sirop de glucoză-fructoză, dextroză sau glucoză. Și mierea sau siropurile sunt tot zahăr.', s: { obiecte: NUME_ZAHAR } },
  { c: 'B', q: { text: 'Care dintre acestea este tot un fel de zahăr?', var: ['dextroza', 'făina', 'sarea'], corect: 'dextroza', bine: 'Corect! Dextroza este un zahăr. Un cercetător o recunoaște pe etichetă, chiar dacă nu scrie zahăr.', rau: 'Dextroza, glucoza și zaharoza sunt nume ale zahărului. Făina și sarea sunt altceva.' }, s: { obiecte: NUME_ZAHAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: poza de pe ambalaj. O cutie cu fructe mari desenate poate avea foarte puține fructe înăuntru. Adevărul îl spune eticheta, nu poza.', s: { obiecte: POZA } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: fără zahăr adăugat nu înseamnă fără zahăr. Un suc de fructe are zahărul fructelor, dar nu mai are fibrele lor. Fructul întreg e alegerea de zi cu zi, sucul e de din când în când.', s: { obiecte: SUC } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Iată meniul Mariei pentru o zi. Îl verificăm cu piramida: are din fiecare etaj, cât trebuie?', s: { obiecte: MENIU } },
  { c: 'C', poza: 'gandeste', t: 'Are cereale la mese, legume și fructe de mai multe ori, lapte, iaurt, ouă și pui. Și dacă duminică mai mănâncă și o prăjitură, meniul rămâne echilibrat!', s: { obiecte: cu(MENIU, ['r1b', 'r3b', 'r5b'], { bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Vlad a mâncat azi covrigi, paste și pizza și a băut suc. Ce i-a lipsit cel mai mult?', var: ['legumele și fructele', 'dulciurile', 'pâinea'], corect: 'legumele și fructele', bine: 'Bravo! Vlad a mâncat mult de la baza piramidei, dar nimic de pe etajul doi. Mâine pune legume și fructe la fiecare masă.', rau: 'Covrigii, pastele și pizza sunt mai ales cereale. Lui Vlad i-au lipsit legumele și fructele, de pe etajul doi.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Clasa face un picnic, iar Ioana are alergie la arahide, adică la alunele de pământ. Citim eticheta biscuiților: printre ingrediente nu sunt arahide, dar dedesubt scrie că pot conține urme de arahide. La o alergie, contează și urmele.', s: { obiecte: PICNIC } },
  { c: 'B', q: { text: 'Ce faceți cu biscuiții de la picnic?', var: ['îi spuneți învățătoarei', 'îi dați Ioanei', 'nu citiți eticheta'], corect: 'îi spuneți învățătoarei', bine: 'Corect! Învățătoarea alege pentru masa comună ceva sigur pentru toți. Așa Ioana se poate bucura de picnic.', rau: 'Pentru Ioana, chiar și urmele de arahide pot fi periculoase. Îi spuneți învățătoarei, care alege pentru masa comună ceva sigur pentru toți.' }, s: { obiecte: PICNIC } },
  { c: 'B', poza: 'bucuros', t: 'Și dacă tu ai o alergie, spune-o mereu adultului care îți dă de mâncare: învățătoarei, bucătarului de la cantină, părinților unui prieten. Nu e nicio rușine, e grijă față de tine.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat azi despre dieta echilibrată.', s: { obiecte: [], card: { titlu: '⭐ Dieta echilibrată', randuri: ['Dieta: tot ce mâncăm și bem zi de zi, din toate grupele.', 'Nutrienții: glucide, proteine, grăsimi, vitamine, minerale, fibre, apă.', 'Piramida: jos des, sus din când în când.', 'Eticheta: ingredientele în ordine, data, alergenii, zaharurile.', 'O alergie o spunem mereu unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Piramida: din etajele de jos mâncăm des, de la vârf din când în când. Eticheta ne spune ce conține produsul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce grupă de alimente stă la baza piramidei?', null, 'cerealele', ['dulciurile', 'grăsimile'], 'La bază sunt cerealele: pâine, mămăligă, orez, paste.'),
    b('Ce nutrient ne dă energie repede?', null, 'glucidele', ['fibrele', 'apa'], 'Glucidele din pâine, paste, orez și fructe ne dau energie repede.'),
    b('Ce băutură alegem cel mai des?', null, 'apa', ['sucul', 'siropul'], 'Apa potolește setea și nu are zahăr.'),
    // mediu
    e('Calciul din lapte și brânză întărește...', null, 'oasele și dinții', ['vederea', 'părul'], 'Calciul este un mineral care întărește oasele și dinții.'),
    e('Cum sunt scrise ingredientele pe etichetă?', null, 'în ordinea cantității', ['în ordine alfabetică', 'la întâmplare'], 'Primul ingredient e cel mai mult, ultimul e cel mai puțin.'),
    e('Pe paste scrie: a se consuma de preferință înainte de. Data a trecut. Cine hotărăște?', null, 'un adult', ['colegul de bancă', 'nimeni'], 'După această dată, alimentul poate avea alt gust; un adult hotărăște dacă se mai poate mânca.'),
    // de gândire
    e('Cerealele A au 30 g de zaharuri la 100 g, cerealele B au 6 g. Pe care le mâncăm zi de zi?', 'Cerealele A au treizeci de grame de zaharuri la o sută de grame, cerealele B au șase grame. Pe care le mâncăm zi de zi?', 'cerealele B', ['cerealele A', 'e la fel'], 'Comparăm la aceeași cantitate: șase grame e mult mai puțin decât treizeci de grame.'),
    e('Primul ingredient al unor biscuiți este zahărul. Ce înseamnă?', null, 'cel mai mult zahăr', ['puțin zahăr', 'deloc zahăr'], 'Ingredientul scris primul se află în cea mai mare cantitate.'),
  ];
}
