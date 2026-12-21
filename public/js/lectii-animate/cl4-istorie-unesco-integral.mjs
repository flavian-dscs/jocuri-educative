// Istorie, clasa a IV-a (varianta Integrală): Monumente și locuri din România în patrimoniul UNESCO — toată lecția de la
// școală, spusă concis. Ce știm deja: monument istoric, cetățile dacice, ctitoriile (Ștefan cel Mare, Petru Rareș,
// Brâncoveanu). UNESCO (organizația pentru educație, știință și cultură, 1945, Paris); patrimoniu = moștenire; lista
// patrimoniului mondial (cultural și natural); cum ajunge un loc pe listă și ce promite țara. Fortificațiile dacice din
// Munții Orăștiei (șase cetăți, Sarmizegetusa Regia). Satele cu biserici fortificate din Transilvania (Biertan – trei rânduri
// de ziduri, „camera de împăcare”, se spune; Prejmer – sute de cămăruțe; Viscri; Dârjiu – secuii; șapte sate). Sighișoara:
// cetate locuită, Turnul cu Ceas cu figurine, turnurile breslelor, scara acoperită. Bisericile de lemn din Maramureș (turle
// înalte, șindrilă; Ieud, Bârsana; opt biserici). Bisericile pictate din nordul Moldovei (pictura de afară, o carte cu
// imagini; Voroneț – albastrul, Sucevița – verdele; Humor, Moldovița, Arbore, Probota). Mănăstirea Hurezi (Brâncoveanu).
// Delta Dunării (patrimoniu natural, trei brațe, pelicani; prima pe listă, 1991). Anii: 1991, 1993, 1999. Exersăm:
// regiuni, ordonare, calcul, traseul comorilor. Capcane: UNESCO nu e o persoană; Bran nu e pe listă; doar unele biserici
// de lemn; Delta nu e o clădire. Varianta De bază: cl4-istorie-unesco. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-unesco-integral', baza: 'cl4-istorie-unesco', titlu: 'Locuri din România în patrimoniul UNESCO', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-unesco'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'UNESCO și patrimoniul mondial', 'Cetăți dacice și biserici fortificate', 'Sighișoara', 'Biserici de lemn și biserici pictate', 'Hurezi și Delta Dunării', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim și Ce știm deja
const START = [ob('s1', '🌍', 'comoara întregii lumi', 200, 140, 100), ob('s2', '🇷🇴', 'locuri din România', 430, 140, 100), et('s3', 'patrimoniul UNESCO', 312, 290, '#fde68a', 24)];
const STIM = [ob('w1', '🏛️', 'monumente istorice', 112, 130, 80), ob('w2', '⛰️', 'cetățile dacice', 312, 130, 80), ob('w3', '⛪', 'ctitoriile domnilor', 512, 130, 80), et('w4', 'ocrotite prin lege, în România', 312, 290, '#fffbea', 21)];

// UNESCO
const UNESCO = [ob('u1', '📚', 'educație', 112, 130, 80), ob('u2', '🔬', 'știință', 312, 130, 80), ob('u3', '🎭', 'cultură', 512, 130, 80), et('u4', 'UNESCO: organizație a țărilor lumii, din 1945, la Paris', 312, 290, '#bfdbfe', 18)];
const PATRIMONIU = [ob('p1', '🏛️', 'patrimoniu cultural: monumente, orașe', 170, 130, 90), ob('p2', '🌳', 'patrimoniu natural: locuri din natură', 460, 130, 90), et('p3', 'PATRIMONIU = moștenire', 312, 290, '#bbf7d0', 23)];
const LISTA = [et('l1', '1. țara propune locul', 312, 60, '#ffffff', 20), et('l2', '2. specialiștii îl cercetează', 312, 120, '#ffffff', 20), et('l3', '3. UNESCO îl trece pe listă', 312, 180, '#ffffff', 20), et('l4', '4. țara promite să-l ocrotească', 312, 240, '#bbf7d0', 20), et('l5', 'lista patrimoniului mondial', 312, 310, '#fde68a', 22)];

// Cetăți dacice și biserici fortificate
const DACI = [ob('d1', '👑', 'Sarmizegetusa Regia', 112, 130, 80), ob('d2', '⛰️', 'Costești, Blidaru', 312, 130, 80), ob('d3', '⛰️', 'Piatra Roșie, Bănița, Căpâlna', 512, 130, 80), et('d4', 'fortificațiile dacice din Munții Orăștiei', 312, 290, '#bbf7d0', 20)];
const SASI = [ob('f1', '⛪', 'Biertan: trei rânduri de ziduri', 112, 130, 80), ob('f2', '🚪', 'Prejmer: sute de cămăruțe', 312, 130, 80), ob('f3', '⛪', 'Viscri, Dârjiu și altele', 512, 130, 80), et('f4', 'sate cu biserici fortificate, Transilvania', 312, 290, '#fde68a', 20)];

// Sighișoara
const SIGH = [ob('g1', '🕰️', 'Turnul cu Ceas', 112, 130, 80), ob('g2', '🗼', 'turnurile breslelor', 312, 130, 80), ob('g3', '🪜', 'scara acoperită', 512, 130, 80), et('g4', 'Sighișoara: cetate locuită și azi', 312, 290, '#fde68a', 21)];

// Biserici de lemn și biserici pictate
const LEMN = [ob('m1', '🪵', 'construite din lemn', 112, 130, 80), ob('m2', '🗼', 'turle înalte și subțiri', 312, 130, 80), ob('m3', '🏔️', 'Ieud, Bârsana', 512, 130, 80), et('m4', 'bisericile de lemn din Maramureș', 312, 290, '#bbf7d0', 21)];
const PICT = [ob('v1', '💙', 'Voroneț', 90, 130, 70), ob('v2', '🎨', 'Humor', 236, 130, 70), ob('v3', '🎨', 'Moldovița', 388, 130, 70), ob('v4', '💚', 'Sucevița', 535, 130, 70), et('v5', 'bisericile pictate din nordul Moldovei', 312, 290, '#bfdbfe', 21)];
const CARTE = [ob('c1', '🖼️', 'scene pictate pe ziduri, afară', 170, 130, 90), ob('c2', '📖', 'o carte cu imagini pentru toți', 460, 130, 90), et('c3', 'ctitori: domni și mari boieri ai Moldovei', 312, 290, '#fffbea', 18)];

// Hurezi și Delta
const HUREZI = [ob('h1', '⛪', 'Mănăstirea Hurezi', 170, 130, 90), ob('h2', '🌿', 'stilul brâncovenesc', 460, 130, 90), et('h3', 'ctitoria lui Constantin Brâncoveanu', 312, 290, '#bbf7d0', 21)];
const DELTA = [ob('t1', '🌊', 'trei brațe ale Dunării', 112, 130, 80), ob('t2', '🦩', 'pelicani și sute de păsări', 312, 130, 80), ob('t3', '🌾', 'stuf, lacuri, canale', 512, 130, 80), et('t4', 'Delta Dunării: patrimoniu natural', 312, 290, '#bbf7d0', 22)];

// Exersăm
const HARTA = [et('x1', 'Ieud', 112, 50, '#ffffff', 18), et('x2', 'Sucevița', 312, 50, '#ffffff', 18), et('x3', 'Biertan', 512, 50, '#ffffff', 18), et('x4', 'Sarmizegetusa Regia', 312, 110, '#ffffff', 18), et('x5', 'MARAMUREȘ', 112, 230, '#bbf7d0', 20), et('x6', 'NORDUL MOLDOVEI', 312, 230, '#bfdbfe', 20), et('x7', 'TRANSILVANIA', 512, 230, '#fde68a', 20)];
const ANI = [et('a1', '1991: Delta Dunării', 312, 70, '#bbf7d0', 20), et('a2', '1993: biserici pictate, Hurezi, Biertan', 312, 140, '#fde68a', 20), et('a3', '1999: Sighișoara, Maramureș, cetăți dacice', 312, 210, '#fde68a', 20), et('a4', 'anul intrării pe listă', 312, 300, '#bfdbfe', 22)];
const TRASEU = [et('r1', '1. Maramureș: biserici de lemn', 312, 40, '#ffffff', 19), et('r2', '2. nordul Moldovei: biserici pictate', 312, 95, '#ffffff', 19), et('r3', '3. Sighișoara și Biertan', 312, 150, '#ffffff', 19), et('r4', '4. Munții Orăștiei: cetăți dacice', 312, 205, '#ffffff', 19), et('r5', '5. Hurezi, apoi Delta Dunării', 312, 260, '#ffffff', 19), et('r6', '🧭 traseul comorilor', 312, 320, '#bbf7d0', 22)];

// Capcane
const CAPCANA = [ob('k1', '🏰', 'Castelul Bran: frumos, dar nu e pe listă', 170, 130, 90), ob('k2', '🪵', 'doar unele biserici de lemn sunt pe listă', 460, 130, 90), et('k3', 'verificăm, nu ghicim', 312, 290, '#fecaca', 23)];
const OCROTIM = [ob('o1', '🚫', 'nu scriem pe ziduri', 112, 130, 80), ob('o2', '🖐️', 'nu atingem picturile', 312, 130, 80), ob('o3', '🦩', 'nu deranjăm păsările', 512, 130, 80), et('o4', 'comorile lumii se privesc cu grijă', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre monumentele și locurile din România aflate în patrimoniul UNESCO. Plecăm într-o excursie prin toată țara, ca să vedem locuri atât de valoroase, încât sunt o comoară a întregii lumi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'O comoară a lumii? Cine hotărăște asta?' },
  { c: 'B', poza: 'arata', t: 'Hotărăște UNESCO. Dar mai întâi ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Am învățat că monumentele istorice sunt ocrotite prin lege. Am vorbit despre cetățile dacice din Munții Orăștiei și despre ctitoriile domnilor, ca Ștefan cel Mare sau Constantin Brâncoveanu. Unele dintre ele sunt atât de prețioase, încât sunt ocrotite de toată lumea.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce a fost Sarmizegetusa Regia?', var: ['capitala dacilor', 'un oraș grecesc', 'un castel regal'], corect: 'capitala dacilor', bine: 'Corect! Capitala lui Decebal, în Munții Orăștiei.', rau: 'Sarmizegetusa Regia a fost capitala dacilor, cetatea regelui Decebal.' }, s: { obiecte: STIM } },

  // UNESCO și patrimoniul mondial
  { cap: 2, c: 'B', poza: 'arata', t: 'UNESCO este o organizație la care participă aproape toate țările lumii. Se ocupă de educație, știință și cultură. A fost înființată în o mie nouă sute patruzeci și cinci și are sediul la Paris.', s: { obiecte: UNESCO } },
  { c: 'B', poza: 'arata', t: 'UNESCO a alcătuit lista patrimoniului mondial. Patrimoniu înseamnă moștenire: ce ne-au lăsat cei dinaintea noastră și ce lăsăm mai departe. Patrimoniul cultural cuprinde monumente și orașe, iar patrimoniul natural, locuri minunate din natură.', s: { obiecte: PATRIMONIU } },
  { c: 'B', poza: 'arata', t: 'Cum ajunge un loc pe listă? Țara îl propune, specialiștii îl cercetează, iar UNESCO hotărăște dacă are o valoare deosebită pentru toată omenirea. Atunci țara promite că îl va ocroti și îl va păstra.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul „patrimoniu”?', rostit: 'Ce înseamnă cuvântul patrimoniu?', var: ['moștenire', 'mâncare', 'joc'], corect: 'moștenire', bine: 'Corect! Patrimoniul este moștenirea lăsată de cei dinaintea noastră.', rau: 'Patrimoniu înseamnă moștenire: ce ne-au lăsat cei dinaintea noastră.' }, s: { obiecte: PATRIMONIU } },
  { c: 'B', q: { text: 'Ce promite o țară când un loc al ei intră pe lista UNESCO?', var: ['să-l ocrotească și să-l păstreze', 'să-l vândă', 'să-l închidă pentru totdeauna'], corect: 'să-l ocrotească și să-l păstreze', bine: 'Bravo! Locul rămâne al țării, dar e o comoară pentru toată lumea.', rau: 'Țara promite să ocrotească locul și să-l păstreze pentru toată omenirea.' }, s: { obiecte: cu(LISTA, 'l4', { lumina: true }) } },

  // Cetăți dacice și biserici fortificate
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima oprire: Munții Orăștiei. Aici sunt șase fortificații dacice aflate pe listă: Sarmizegetusa Regia, capitala lui Decebal, și cetățile de la Costești, Blidaru, Piatra Roșie, Bănița și Căpâlna. Zidurile lor de piatră arată cât de pricepuți erau dacii.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'A doua oprire: satele din Transilvania cu biserici fortificate, adică înconjurate de ziduri și turnuri. Când venea primejdia, tot satul se adăpostea acolo. Cele mai multe sunt sate săsești, iar la Dârjiu este o biserică a secuilor. Pe listă sunt șapte asemenea sate.', s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'La Biertan, biserica are trei rânduri de ziduri. Se spune că acolo era și o cameră de împăcare, unde soții certați stăteau împreună până se împăcau. La Prejmer, în zidul gros sunt sute de cămăruțe, câte una pentru fiecare familie.', s: { obiecte: cu(SASI, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La ce le foloseau sătenilor cămăruțele din zidul bisericii de la Prejmer?', var: ['se adăposteau acolo cu familia, în vreme de primejdie', 'erau magazine', 'erau săli de spectacole'], corect: 'se adăposteau acolo cu familia, în vreme de primejdie', bine: 'Bravo! Fiecare familie își avea cămăruța ei.', rau: 'Cămăruțele erau adăposturi: fiecare familie stătea în a ei, în vreme de primejdie.' }, s: { obiecte: SASI } },
  { c: 'B', q: { text: 'Ce înseamnă o biserică fortificată?', var: ['înconjurată de ziduri și turnuri de apărare', 'pictată pe dinafară', 'construită din lemn'], corect: 'înconjurată de ziduri și turnuri de apărare', bine: 'Corect! Biserica era și cetatea satului.', rau: 'Fortificat înseamnă întărit: biserica era înconjurată de ziduri și turnuri de apărare.' }, s: { obiecte: SASI } },

  // Sighișoara
  { cap: 4, c: 'B', poza: 'arata', t: 'A treia oprire: Sighișoara, un oraș cu o cetate medievală în care oamenii locuiesc și azi. Simbolul ei este Turnul cu Ceas, unde se întrunea pe vremuri sfatul orașului. Ceasul are figurine de lemn care se schimbă în fiecare zi a săptămânii.', s: { obiecte: SIGH } },
  { c: 'B', poza: 'arata', t: 'Zidurile cetății au turnuri purtând numele breslelor care le apărau: fierarii, cizmarii, croitorii și alții. Spre biserica de pe deal, elevii urcau pe o scară acoperită, ca să nu-i prindă ploaia și zăpada.', s: { obiecte: cu(SIGH, ['g2', 'g3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Ce frumos! La Sighișoara poți locui într-o casă din cetate, ca oamenii de acum câteva sute de ani!' },
  { c: 'B', q: { text: 'De ce urcau elevii spre biserica de pe deal pe o scară acoperită?', var: ['ca să nu-i prindă ploaia și zăpada', 'ca să nu fie văzuți', 'ca să numere treptele'], corect: 'ca să nu-i prindă ploaia și zăpada', bine: 'Corect! Acoperișul scării îi apăra de vreme rea.', rau: 'Scara era acoperită ca elevii să nu fie prinși de ploaie și de zăpadă.' }, s: { obiecte: cu(SIGH, 'g3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este simbolul cetății Sighișoara?', var: ['Turnul cu Ceas', 'Castelul Bran', 'podul de la Drobeta'], corect: 'Turnul cu Ceas', bine: 'Bravo! Cu figurinele lui de lemn.', rau: 'Simbolul Sighișoarei este Turnul cu Ceas.' }, s: { obiecte: SIGH } },

  // Biserici de lemn și biserici pictate
  { cap: 5, c: 'B', poza: 'arata', t: 'A patra oprire: Maramureș. Aici, meșterii au construit biserici din lemn, cu acoperișuri de șindrilă și turle foarte înalte și subțiri, care se văd de departe. Opt dintre ele, printre care cele de la Ieud și Bârsana, sunt pe lista UNESCO.', s: { obiecte: LEMN } },
  { c: 'B', poza: 'arata', t: 'A cincea oprire: nordul Moldovei, cu bisericile pictate și pe dinafară: Voroneț, Humor, Moldovița, Sucevița, Arbore, Probota și altele. Ctitorii lor au fost domni ai Moldovei, ca Ștefan cel Mare și Petru Rareș, dar și mari boieri.', s: { obiecte: PICT } },
  { c: 'B', poza: 'arata', t: 'Scenele pictate pe zidurile de afară erau ca o carte cu imagini, pe care o puteau „citi” și oamenii care nu știau să citească. Culorile au rezistat sute de ani, la ploaie și la soare. Voroneț are albastrul lui faimos, iar Sucevița e cunoscută pentru verdele ei.', s: { obiecte: CARTE } },
  { c: 'B', q: { text: 'Din ce sunt construite bisericile din Maramureș aflate pe lista UNESCO?', var: ['din lemn', 'din sticlă', 'din marmură'], corect: 'din lemn', bine: 'Corect! Biserici de lemn, cu turle înalte.', rau: 'Bisericile din Maramureș de pe listă sunt construite din lemn.' }, s: { obiecte: LEMN } },
  { c: 'B', q: { text: 'Ce au deosebit bisericile din nordul Moldovei aflate pe listă?', var: ['sunt pictate și pe dinafară', 'sunt pe malul mării', 'au trei rânduri de ziduri'], corect: 'sunt pictate și pe dinafară', bine: 'Bravo! Ca o carte cu imagini pe ziduri.', rau: 'Bisericile din nordul Moldovei sunt pictate și pe pereții de afară.' }, s: { obiecte: PICT } },

  // Hurezi și Delta Dunării
  { cap: 6, c: 'B', poza: 'arata', t: 'Pe listă se află și Mănăstirea Hurezi, din Oltenia, ctitoria lui Constantin Brâncoveanu. Este cel mai frumos exemplu de stil brâncovenesc, cu coloane, arcade și flori sculptate în piatră.', s: { obiecte: HUREZI } },
  { c: 'B', poza: 'arata', t: 'Ultima oprire nu e o clădire, ci un loc din natură: Delta Dunării. Aici, Dunărea se varsă în Marea Neagră prin trei brațe. Delta are canale, lacuri și stuf, și este casa a sute de feluri de păsări, printre care pelicanii.', s: { obiecte: DELTA } },
  { c: 'C', poza: 'bucuros', t: 'Deci și natura poate fi o comoară a lumii, nu doar clădirile!' },
  { c: 'B', poza: 'arata', t: 'Exact! Delta Dunării face parte din patrimoniul natural. Ea a fost primul loc din România trecut pe lista UNESCO. Lista crește: de-a lungul anilor au fost adăugate și alte locuri.', s: { obiecte: cu(DELTA, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce loc din natură, din România, este în patrimoniul UNESCO?', var: ['Delta Dunării', 'Munții Bucegi', 'Lacul Bâlea'], corect: 'Delta Dunării', bine: 'Corect! Delta Dunării este o comoară a naturii.', rau: 'Locul din natură de pe listă despre care am învățat este Delta Dunării.' }, s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Ce ctitorie a lui Constantin Brâncoveanu este în patrimoniul UNESCO?', var: ['Mănăstirea Hurezi', 'Mănăstirea Cozia', 'Mănăstirea Putna'], corect: 'Mănăstirea Hurezi', bine: 'Bravo! În stilul brâncovenesc.', rau: 'Cozia este a lui Mircea cel Bătrân, Putna a lui Ștefan cel Mare. Hurezi este ctitoria lui Brâncoveanu.' }, s: { obiecte: HUREZI } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum așezăm fiecare loc în regiunea lui: Maramureș, nordul Moldovei sau Transilvania.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Ieud e în Maramureș. Sucevița e în nordul Moldovei. Biertan și Sarmizegetusa Regia sunt în Transilvania.' },
  { c: 'B', q: { text: 'În ce regiune se află biserica de lemn de la Ieud?', var: ['Maramureș', 'nordul Moldovei', 'Dobrogea'], corect: 'Maramureș', bine: 'Bravo! Ieud este în Maramureș.', rau: 'Bisericile de lemn de pe listă, ca cea de la Ieud, sunt în Maramureș.' }, s: { obiecte: cu(HARTA, ['x1', 'x5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Locurile au intrat pe listă în ani diferiți: Delta Dunării în o mie nouă sute nouăzeci și unu, bisericile pictate, Hurezi și Biertan în o mie nouă sute nouăzeci și trei, iar Sighișoara, bisericile din Maramureș și cetățile dacice în o mie nouă sute nouăzeci și nouă.', s: { obiecte: ANI } },
  { c: 'B', q: { text: 'Câți ani au trecut între 1991 și 1999?', rostit: 'Câți ani au trecut între o mie nouă sute nouăzeci și unu și o mie nouă sute nouăzeci și nouă?', var: [8, 9, 18], corect: 8, bine: 'Bravo! Nouăzeci și nouă minus nouăzeci și unu fac opt.', rau: 'Scădem: o mie nouă sute nouăzeci și nouă minus o mie nouă sute nouăzeci și unu fac opt ani.' }, s: { obiecte: ANI } },
  { c: 'B', poza: 'arata', t: 'Acum ești ghid. Plănuiește excursia clasei pe traseul comorilor: din Maramureș, prin nordul Moldovei, la Sighișoara și Biertan, în Munții Orăștiei, apoi la Hurezi și, la final, în Delta Dunării. Pentru fiecare oprire, scrie ce vedem acolo.', s: { obiecte: TRASEU } },
  { c: 'B', q: { text: 'La oprirea din Munții Orăștiei, ce le arăți colegilor?', var: ['cetățile dacice', 'bisericile de lemn', 'pelicanii'], corect: 'cetățile dacice', bine: 'Foarte bine! Ești un ghid excelent.', rau: 'În Munții Orăștiei sunt cetățile dacice, cu Sarmizegetusa Regia.' }, s: { obiecte: cu(TRASEU, 'r4', { lumina: true }) } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: UNESCO nu este o persoană și nici o țară. Este o organizație la care participă aproape toate țările lumii.', s: { obiecte: UNESCO } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice loc frumos sau vechi este pe listă. Castelul Bran e foarte cunoscut, dar nu este în patrimoniul UNESCO. Iar din multele biserici de lemn din Maramureș, doar opt sunt pe listă.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'Castelul Bran este în patrimoniul UNESCO?', var: ['nu, deși este foarte cunoscut', 'da, este primul de pe listă'], corect: 'nu, deși este foarte cunoscut', bine: 'Corect! Un loc cunoscut nu e neapărat pe lista UNESCO.', rau: 'Castelul Bran e foarte cunoscut, dar nu este pe lista UNESCO.' }, s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'A treia: un loc din patrimoniul mondial rămâne al țării lui, dar e o comoară a tuturor. De aceea îl privim cu grijă: nu scriem pe ziduri, nu atingem picturile, nu lăsăm gunoaie și nu deranjăm păsările din Deltă.', s: { obiecte: OCROTIM } },
  { c: 'B', q: { text: 'Cum ne purtăm într-o biserică pictată din patrimoniul UNESCO?', var: ['privim picturile fără să le atingem', 'scriem numele pe zid', 'luăm o bucată de tencuială'], corect: 'privim picturile fără să le atingem', bine: 'Bravo! Așa le păstrăm și pentru alții.', rau: 'Picturile vechi se strică ușor. Le privim, fără să le atingem.' }, s: { obiecte: OCROTIM } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre locurile din România aflate în patrimoniul UNESCO.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['UNESCO: organizație pentru educație, știință și cultură.', 'Patrimoniu înseamnă moștenire; lista patrimoniului mondial.', 'Fortificațiile dacice din Munții Orăștiei (Sarmizegetusa Regia).', 'Sate cu biserici fortificate (Biertan, Prejmer, Viscri); Sighișoara.', 'Bisericile de lemn din Maramureș (Ieud, Bârsana).', 'Bisericile pictate din nordul Moldovei (Voroneț, Sucevița).', 'Mănăstirea Hurezi; Delta Dunării, patrimoniu natural.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['UNESCO: organizația țărilor lumii pentru educație, știință, cultură', 'patrimoniu: moștenire', 'patrimoniu mondial: comori ale întregii omeniri', 'fortificat: întărit cu ziduri și turnuri', 'breaslă: grup de meșteșugari de același fel', 'șindrilă: scândurele care acoperă acoperișul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'UNESCO este o organizație a țărilor lumii pentru educație, știință și cultură; ea alcătuiește lista patrimoniului mondial.',
    'Patrimoniu înseamnă moștenire. Există patrimoniu cultural (monumente) și patrimoniu natural (locuri din natură).',
    'Pe listă sunt fortificațiile dacice din Munții Orăștiei, cu Sarmizegetusa Regia.',
    'Satele cu biserici fortificate din Transilvania (Biertan, Prejmer, Viscri) și orașul Sighișoara sunt pe listă.',
    'Bisericile de lemn din Maramureș și bisericile pictate din nordul Moldovei sunt pe listă.',
    'Pe listă sunt și Mănăstirea Hurezi și Delta Dunării (primul loc din România trecut pe listă, în 1991).',
    'Locurile din patrimoniul UNESCO sunt comori ale tuturor: le ocrotim și le vizităm cu grijă.',
  ],
  cuvinte: [
    { cuvant: 'UNESCO', sens: 'organizația țărilor lumii pentru educație, știință și cultură' },
    { cuvant: 'patrimoniu', sens: 'moștenire' },
    { cuvant: 'patrimoniu mondial', sens: 'locuri care sunt comori ale întregii omeniri' },
    { cuvant: 'fortificat', sens: 'întărit cu ziduri și turnuri' },
    { cuvant: 'șindrilă', sens: 'scândurele subțiri cu care se acoperă acoperișul' },
  ],
  intrebari: [
    { q: 'Ce înseamnă „patrimoniu”?', r: 'Moștenire: ce ne-au lăsat cei dinaintea noastră.' },
    { q: 'Numește trei locuri din România aflate în patrimoniul UNESCO.', r: 'De exemplu: Sighișoara, bisericile pictate din nordul Moldovei, Delta Dunării.' },
    { q: 'Ce loc natural din România este în patrimoniul UNESCO?', r: 'Delta Dunării.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile din patrimoniul UNESCO sunt comori ale întregii lumi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În ce munți sunt cetățile dacice din patrimoniul UNESCO?', null, 'Munții Orăștiei', ['Munții Bucegi', 'Munții Făgăraș'], 'Fortificațiile dacice sunt în Munții Orăștiei.'),
    e('Ce monument cunoscut se află în cetatea Sighișoarei?', null, 'Turnul cu Ceas', ['Castelul Bran', 'Podul de la Drobeta'], 'Turnul cu Ceas este simbolul Sighișoarei.'),
    e('Din ce sunt construite bisericile din Maramureș aflate pe lista UNESCO?', null, 'din lemn', ['din piatră', 'din sticlă'], 'Sunt biserici de lemn, cu turle înalte.'),
    e('Ce pasăre mare trăiește în Delta Dunării?', null, 'pelicanul', ['pinguinul', 'struțul'], 'Delta este casa pelicanilor și a sute de feluri de păsări.'),
    // mediu
    e('Ce ctitorie a lui Constantin Brâncoveanu este în patrimoniul UNESCO?', null, 'Mănăstirea Hurezi', ['Mănăstirea Cozia', 'Mănăstirea Putna'], 'Hurezi este ctitoria lui Brâncoveanu.'),
    e('În ce sat sunt sute de cămăruțe în zidul bisericii fortificate?', null, 'Prejmer', ['Ieud', 'Voroneț'], 'La Prejmer, fiecare familie avea cămăruța ei.'),
    e('Ce culoare e faimoasă la Voroneț?', null, 'albastrul', ['verdele', 'roșul'], 'Voroneț are albastrul, Sucevița are verdele.'),
    e('De ce se ocupă UNESCO?', null, 'de educație, știință și cultură', ['de sport și jocuri', 'de bani și bănci'], 'UNESCO este organizația pentru educație, știință și cultură.'),
    e('Care a fost primul loc din România trecut pe lista UNESCO?', null, 'Delta Dunării', ['Sighișoara', 'Biertan'], 'Delta Dunării a intrat pe listă în o mie nouă sute nouăzeci și unu.'),
    e('Ce înseamnă „biserică fortificată”?', 'Ce înseamnă biserică fortificată?', 'înconjurată de ziduri și turnuri', ['pictată pe dinafară', 'construită din lemn'], 'Fortificat înseamnă întărit.'),
    // de gândire
    e('De ce sunt ocrotite locurile din patrimoniul UNESCO de toate țările?', null, 'sunt comori ale întregii omeniri', ['sunt noi', 'sunt de vânzare'], 'Ele sunt moștenirea întregii omeniri.'),
    e('Un monument foarte cunoscut este sigur pe lista UNESCO?', null, 'nu neapărat, trebuie verificat', ['da, întotdeauna'], 'Castelul Bran e cunoscut, dar nu e pe listă.'),
    e('De ce au fost pictate pe dinafară bisericile din nordul Moldovei?', null, 'ca o carte cu imagini, pe care o înțelegeau toți', ['ca să nu se vadă zidurile', 'ca să sperie păsările'], 'Și oamenii care nu știau să citească puteau „citi” imaginile.'),
    e('Delta Dunării face parte din patrimoniul:', null, 'natural', ['cultural', 'dacic'], 'Delta nu e o clădire, ci un loc din natură.'),
  ];
}
