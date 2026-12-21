// Istorie, clasa a IV-a (varianta Completă): Monumente și locuri din România în patrimoniul UNESCO, pe larg. UNESCO,
// patrimoniu = moștenire; lista patrimoniului mondial. Fortificațiile dacice din Munții Orăștiei; satele cu biserici
// fortificate din Transilvania (Biertan – trei rânduri de ziduri, „camera de împăcare”, se spune; Prejmer – sute de
// cămăruțe pentru familii; Viscri); Sighișoara (Turnul cu Ceas, sediul sfatului orașului; scara acoperită); bisericile
// de lemn din Maramureș (Ieud, Bârsana); bisericile pictate din nordul Moldovei (Voroneț, Humor, Moldovița, Sucevița);
// Mănăstirea Hurezi; Delta Dunării (prima de pe listă, 1991). Anii intrării pe listă: 1991, 1993, 1999. Exersăm: potrivim
// locul cu regiunea, ordonăm în timp. Capcane: UNESCO nu e o persoană; nu orice biserică de lemn e pe listă; Castelul
// Bran nu e pe listă. Aplicăm: traseul turistic al patrimoniului. Varianta De bază: cl4-istorie-unesco. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-unesco-complet', baza: 'cl4-istorie-unesco', titlu: 'Locuri din România în patrimoniul UNESCO', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-unesco'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const START = [ob('s1', '🌍', 'comoara întregii lumi', 200, 140, 100), ob('s2', '🇷🇴', 'locuri din România', 430, 140, 100), et('s3', 'patrimoniul UNESCO', 312, 290, '#fde68a', 24)];

// Descoperim
const UNESCO = [ob('u1', '🏛️', 'monumente', 112, 130, 80), ob('u2', '🌳', 'locuri din natură', 312, 130, 80), ob('u3', '🛡️', 'ocrotite de toți', 512, 130, 80), et('u4', 'patrimoniu = moștenire lăsată nouă', 312, 290, '#bbf7d0', 21)];
const DACI = [ob('d1', '👑', 'Sarmizegetusa Regia', 112, 130, 80), ob('d2', '⛰️', 'Costești, Blidaru', 312, 130, 80), ob('d3', '⛰️', 'Piatra Roșie', 512, 130, 80), et('d4', 'fortificațiile dacice din Munții Orăștiei', 312, 290, '#bbf7d0', 20)];
const SASI = [ob('f1', '⛪', 'Biertan: trei rânduri de ziduri', 112, 130, 80), ob('f2', '🚪', 'Prejmer: sute de cămăruțe', 312, 130, 80), ob('f3', '⛪', 'Viscri', 512, 130, 80), et('f4', 'sate cu biserici fortificate, Transilvania', 312, 290, '#fde68a', 20)];
const SIGH = [ob('g1', '🕰️', 'Turnul cu Ceas: sfatul orașului', 170, 130, 90), ob('g2', '🪜', 'scara acoperită', 460, 130, 90), et('g3', 'Sighișoara: cetate locuită și azi', 312, 290, '#fde68a', 21)];
const LEMN = [ob('w1', '🪵', 'construite din lemn', 112, 130, 80), ob('w2', '🗼', 'turle înalte și subțiri', 312, 130, 80), ob('w3', '🏔️', 'Ieud, Bârsana', 512, 130, 80), et('w4', 'bisericile de lemn din Maramureș', 312, 290, '#bbf7d0', 21)];
const PICT = [ob('p1', '💙', 'Voroneț', 90, 130, 70), ob('p2', '🎨', 'Humor', 236, 130, 70), ob('p3', '🎨', 'Moldovița', 388, 130, 70), ob('p4', '💚', 'Sucevița', 535, 130, 70), et('p5', 'bisericile pictate din nordul Moldovei', 312, 290, '#bfdbfe', 21)];
const ALTE = [ob('h1', '⛪', 'Mănăstirea Hurezi: Brâncoveanu', 170, 130, 90), ob('h2', '🦩', 'Delta Dunării: natura', 460, 130, 90), et('h3', 'tot în patrimoniul UNESCO', 312, 290, '#bbf7d0', 22)];

// Exersăm
const HARTA = [et('x1', 'Ieud', 112, 50, '#ffffff', 18), et('x2', 'Sucevița', 312, 50, '#ffffff', 18), et('x3', 'Biertan', 512, 50, '#ffffff', 18), et('x4', 'Sarmizegetusa Regia', 312, 110, '#ffffff', 18), et('x5', 'MARAMUREȘ', 112, 230, '#bbf7d0', 20), et('x6', 'NORDUL MOLDOVEI', 312, 230, '#bfdbfe', 20), et('x7', 'TRANSILVANIA', 512, 230, '#fde68a', 20)];
const ANI = [et('a1', '1991: Delta Dunării', 312, 70, '#bbf7d0', 20), et('a2', '1993: biserici pictate, Hurezi, Biertan', 312, 140, '#fde68a', 20), et('a3', '1999: Sighișoara, Maramureș, cetăți dacice', 312, 210, '#fde68a', 20), et('a4', 'anul intrării pe listă', 312, 300, '#bfdbfe', 22)];

// Capcane
const CAPCANA = [ob('k1', '🏰', 'Castelul Bran: frumos, dar nu e pe listă', 170, 130, 90), ob('k2', '🪵', 'doar unele biserici de lemn sunt pe listă', 460, 130, 90), et('k3', 'verificăm, nu ghicim', 312, 290, '#fecaca', 23)];

// Aplicăm
const TRASEU = [et('t1', '1. Maramureș: biserici de lemn', 312, 40, '#ffffff', 19), et('t2', '2. nordul Moldovei: biserici pictate', 312, 95, '#ffffff', 19), et('t3', '3. Sighișoara și Biertan', 312, 150, '#ffffff', 19), et('t4', '4. Munții Orăștiei: cetăți dacice', 312, 205, '#ffffff', 19), et('t5', '5. Delta Dunării', 312, 260, '#ffffff', 19), et('t6', '🧭 traseul comorilor', 312, 320, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi plecăm într-o excursie prin toată țara, ca să vedem locuri atât de valoroase, încât sunt considerate o comoară a întregii lumi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'O comoară a lumii? Cine hotărăște asta?' },
  { c: 'B', poza: 'arata', t: 'Hotărăște UNESCO, o organizație la care participă aproape toate țările lumii și care se ocupă de educație, știință și cultură. Ea a făcut lista patrimoniului mondial. Patrimoniu înseamnă moștenire: ce ne-au lăsat cei dinaintea noastră și ce lăsăm mai departe.', s: { obiecte: UNESCO } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul „patrimoniu”?', var: ['moștenire', 'mâncare', 'joc'], corect: 'moștenire', bine: 'Corect! Patrimoniul este moștenirea lăsată de cei dinaintea noastră.', rau: 'Patrimoniu înseamnă moștenire: ce ne-au lăsat cei dinaintea noastră.' }, s: { obiecte: UNESCO } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima oprire: Munții Orăștiei. Aici sunt fortificațiile dacice: Sarmizegetusa Regia, capitala lui Decebal, și cetățile de la Costești, Blidaru și Piatra Roșie. Zidurile lor de piatră arată cât de pricepuți erau dacii.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'A doua oprire: satele din Transilvania cu biserici fortificate, adică înconjurate de ziduri și turnuri. Când venea primejdia, tot satul se adăpostea acolo. La Biertan sunt trei rânduri de ziduri. La Prejmer, în zidul gros sunt sute de cămăruțe, câte una pentru fiecare familie.', s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'Se spune că la Biertan era și o cameră de împăcare: soții certați stăteau acolo împreună, până se împăcau. Cele mai multe sate de acest fel sunt săsești, dar și secuii au o asemenea biserică pe listă, la Dârjiu.', s: { obiecte: cu(SASI, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce le foloseau sătenilor cămăruțele din zidul bisericii de la Prejmer?', var: ['se adăposteau acolo cu familia, în vreme de primejdie', 'erau magazine', 'erau săli de spectacole'], corect: 'se adăposteau acolo cu familia, în vreme de primejdie', bine: 'Bravo! Fiecare familie își avea cămăruța ei.', rau: 'Cămăruțele erau adăposturi: fiecare familie stătea în a ei, în vreme de primejdie.' }, s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'A treia oprire: Sighișoara, un oraș cu o cetate în care oamenii locuiesc și azi. În Turnul cu Ceas se întrunea pe vremuri sfatul orașului. Spre biserica de pe deal, elevii urcau pe o scară acoperită, ca să nu-i prindă ploaia și zăpada.', s: { obiecte: SIGH } },
  { c: 'B', poza: 'arata', t: 'A patra oprire: Maramureș. Aici, meșterii au construit biserici din lemn, cu turle foarte înalte și subțiri, care se văd de departe. Câteva dintre ele, de exemplu cele de la Ieud și Bârsana, sunt pe lista UNESCO.', s: { obiecte: LEMN } },
  { c: 'B', poza: 'arata', t: 'A cincea oprire: nordul Moldovei, cu bisericile pictate și pe dinafară: Voroneț, Humor, Moldovița, Sucevița și altele. Voroneț are albastrul lui faimos, iar Sucevița e cunoscută pentru verdele ei.', s: { obiecte: PICT } },
  { c: 'B', poza: 'arata', t: 'Pe listă mai sunt Mănăstirea Hurezi, ctitoria lui Constantin Brâncoveanu, și un loc din natură: Delta Dunării, cu canale, lacuri, stuf și păsări rare, cum sunt pelicanii.', s: { obiecte: ALTE } },
  { c: 'B', q: { text: 'Ce loc din natură, din România, este în patrimoniul UNESCO?', var: ['Delta Dunării', 'Munții Bucegi', 'Lacul Bâlea'], corect: 'Delta Dunării', bine: 'Corect! Delta Dunării este o comoară a naturii.', rau: 'Locul din natură de pe listă este Delta Dunării.' }, s: { obiecte: ALTE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum așezăm fiecare loc în regiunea lui: Maramureș, nordul Moldovei sau Transilvania.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Ieud e în Maramureș. Sucevița e în nordul Moldovei. Biertan și Sarmizegetusa Regia sunt în Transilvania.' },
  { c: 'B', q: { text: 'În ce regiune se află biserica de lemn de la Ieud?', var: ['Maramureș', 'nordul Moldovei', 'Dobrogea'], corect: 'Maramureș', bine: 'Bravo! Ieud este în Maramureș.', rau: 'Bisericile de lemn de pe listă, ca cea de la Ieud, sunt în Maramureș.' }, s: { obiecte: cu(HARTA, ['x1', 'x5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Locurile au intrat pe listă în ani diferiți. Uite câțiva: Delta Dunării în o mie nouă sute nouăzeci și unu, bisericile pictate, Hurezi și Biertan în o mie nouă sute nouăzeci și trei, iar Sighișoara, bisericile din Maramureș și cetățile dacice în o mie nouă sute nouăzeci și nouă.', s: { obiecte: ANI } },
  { c: 'B', q: { text: 'Care loc a intrat primul pe lista UNESCO?', var: ['Delta Dunării', 'Sighișoara', 'cetățile dacice'], corect: 'Delta Dunării', bine: 'Corect! În o mie nouă sute nouăzeci și unu.', rau: 'Delta Dunării are anul cel mai mic, o mie nouă sute nouăzeci și unu: a fost prima.' }, s: { obiecte: cu(ANI, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani au trecut între 1993 și 1999?', rostit: 'Câți ani au trecut între o mie nouă sute nouăzeci și trei și o mie nouă sute nouăzeci și nouă?', var: [6, 9, 3], corect: 6, bine: 'Bravo! Nouăzeci și nouă minus nouăzeci și trei fac șase.', rau: 'Scădem: o mie nouă sute nouăzeci și nouă minus o mie nouă sute nouăzeci și trei fac șase ani.' }, s: { obiecte: ANI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: UNESCO nu este o persoană și nici o țară. Este o organizație la care participă aproape toate țările lumii.', s: { obiecte: UNESCO } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice loc frumos sau vechi este pe listă. Castelul Bran e foarte cunoscut, dar nu este în patrimoniul UNESCO. Iar din multele biserici de lemn din Maramureș, doar câteva sunt pe listă.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'Castelul Bran este în patrimoniul UNESCO?', var: ['nu, deși este foarte cunoscut', 'da, este primul de pe listă'], corect: 'nu, deși este foarte cunoscut', bine: 'Corect! Un loc cunoscut nu e neapărat pe lista UNESCO.', rau: 'Castelul Bran e foarte cunoscut, dar nu este pe lista UNESCO.' }, s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'Toate bisericile de lemn din Maramureș sunt pe lista UNESCO?', var: ['nu, doar câteva dintre ele', 'da, toate'], corect: 'nu, doar câteva dintre ele', bine: 'Bravo! Doar câteva, cum sunt cele de la Ieud și Bârsana.', rau: 'Maramureșul are multe biserici de lemn, dar doar câteva sunt pe listă.' }, s: { obiecte: LEMN } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești ghid. Plănuiește o excursie a clasei pe traseul comorilor: pornim din Maramureș, trecem prin nordul Moldovei, apoi la Sighișoara și Biertan, urcăm în Munții Orăștiei și încheiem în Delta Dunării. Pentru fiecare oprire, scrie ce vedem acolo.', s: { obiecte: TRASEU } },
  { c: 'C', poza: 'bucuros', t: 'La oprirea a doua scriu: biserici pictate și pe dinafară, cu albastrul de Voroneț!' },
  { c: 'B', q: { text: 'La oprirea din Munții Orăștiei, ce le arăți colegilor?', var: ['cetățile dacice', 'bisericile de lemn', 'pelicanii'], corect: 'cetățile dacice', bine: 'Foarte bine! Ești un ghid excelent.', rau: 'În Munții Orăștiei sunt cetățile dacice, cu Sarmizegetusa Regia.' }, s: { obiecte: cu(TRASEU, 't4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și nu uita regula ghidului: comorile lumii se privesc cu grijă. Nu atingem picturile, nu scriem pe ziduri, nu lăsăm gunoaie și nu deranjăm păsările din Deltă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre locurile din România aflate în patrimoniul UNESCO.', s: { obiecte: [], card: { titlu: '⭐ Patrimoniul UNESCO din România', randuri: ['UNESCO: lista locurilor care sunt o comoară a întregii lumi.', 'Fortificațiile dacice din Munții Orăștiei; Sighișoara.', 'Biserici fortificate din Transilvania: Biertan, Prejmer, Viscri.', 'Biserici de lemn din Maramureș; biserici pictate din nordul Moldovei.', 'Mănăstirea Hurezi și Delta Dunării, o comoară a naturii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile din patrimoniul UNESCO sunt comori ale întregii lumi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce munți sunt cetățile dacice din patrimoniul UNESCO?', null, 'Munții Orăștiei', ['Munții Bucegi', 'Munții Făgăraș'], 'Fortificațiile dacice sunt în Munții Orăștiei.'),
    b('Ce monument cunoscut se află în cetatea Sighișoarei?', null, 'Turnul cu Ceas', ['Castelul Bran', 'Podul de la Drobeta'], 'Turnul cu Ceas este simbolul Sighișoarei.'),
    b('Din ce sunt construite bisericile din Maramureș aflate pe lista UNESCO?', null, 'din lemn', ['din piatră', 'din sticlă'], 'Sunt biserici de lemn, cu turle înalte.'),
    // mediu
    e('Ce ctitorie a lui Constantin Brâncoveanu este în patrimoniul UNESCO?', null, 'Mănăstirea Hurezi', ['Mănăstirea Cozia', 'Mănăstirea Putna'], 'Hurezi este ctitoria lui Brâncoveanu.'),
    e('În ce sat sunt sute de cămăruțe în zidul bisericii fortificate?', null, 'Prejmer', ['Ieud', 'Voroneț'], 'La Prejmer, fiecare familie avea cămăruța ei.'),
    e('Ce culoare e faimoasă la Sucevița?', null, 'verdele', ['albastrul', 'roșul'], 'Voroneț are albastrul, Sucevița are verdele.'),
    // de gândire
    e('De ce sunt ocrotite locurile din patrimoniul UNESCO de toate țările?', null, 'sunt comori ale întregii omeniri', ['sunt noi', 'sunt de vânzare'], 'Ele sunt moștenirea întregii omeniri.'),
    e('Un monument foarte cunoscut este sigur pe lista UNESCO?', null, 'nu neapărat, trebuie verificat', ['da, întotdeauna'], 'Castelul Bran e cunoscut, dar nu e pe listă.'),
  ];
}
