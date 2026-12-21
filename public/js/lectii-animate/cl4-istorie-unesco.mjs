// Istorie, clasa a IV-a: Monumente și locuri din România în patrimoniul UNESCO. UNESCO și lista patrimoniului mondial
// (locuri atât de valoroase încât sunt ale întregii omeniri); fortificațiile dacice din Munții Orăștiei; satele săsești cu
// biserici fortificate din Transilvania (Biertan, Viscri, Prejmer); orașul Sighișoara (cetate locuită, Turnul cu Ceas);
// bisericile de lemn din Maramureș (turle înalte; Ieud, Bârsana); bisericile pictate din nordul Moldovei (Voroneț,
// Humor, Moldovița, Sucevița); un loc natural: Delta Dunării. Ocrotirea patrimoniului. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-unesco', titlu: 'Locuri din România în patrimoniul UNESCO', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-unesco'] };
export const CAPITOLE = ['Pornim', 'Patrimoniul lumii', 'Cetăți și sate', 'Biserici de lemn și pictate', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🌍', 'comoara întregii lumi', 200, 140, 100), ob('s2', '🇷🇴', 'locuri din România', 430, 140, 100), et('s3', 'patrimoniul UNESCO', 312, 290, '#fde68a', 24)];
const UNESCO = [ob('u1', '🏛️', 'monumente', 112, 130, 80), ob('u2', '🌳', 'locuri din natură', 312, 130, 80), ob('u3', '🛡️', 'ocrotite de toți', 512, 130, 80), et('u4', 'lista patrimoniului mondial', 312, 290, '#bbf7d0', 22)];
const LISTA = [ob('l1', '⛰️', 'cetățile dacice', 90, 130, 70), ob('l2', '⛪', 'biserici fortificate', 236, 130, 70), ob('l3', '🕰️', 'Sighișoara', 388, 130, 70), ob('l4', '🪵', 'biserici de lemn', 535, 130, 70), et('l5', 'din România, în patrimoniul UNESCO', 312, 290, '#fde68a', 21)];
const DACI = [ob('d1', '👑', 'Sarmizegetusa Regia', 112, 130, 80), ob('d2', '⛰️', 'Costești, Blidaru', 312, 130, 80), ob('d3', '⛰️', 'Piatra Roșie', 512, 130, 80), et('d4', 'fortificațiile dacice din Munții Orăștiei', 312, 290, '#bbf7d0', 20)];
const SASI = [ob('f1', '⛪', 'Biertan', 112, 130, 80), ob('f2', '⛪', 'Viscri', 312, 130, 80), ob('f3', '⛪', 'Prejmer', 512, 130, 80), et('f4', 'biserici înconjurate de ziduri', 312, 290, '#fde68a', 22)];
const SIGH = [ob('g1', '🕰️', 'Turnul cu Ceas', 170, 130, 90), ob('g2', '🏘️', 'cetate în care se locuiește', 460, 130, 90), et('g3', 'orașul Sighișoara', 312, 290, '#fde68a', 23)];
const LEMN = [ob('w1', '🪵', 'construite din lemn', 112, 130, 80), ob('w2', '🗼', 'turle înalte și subțiri', 312, 130, 80), ob('w3', '🏔️', 'Ieud, Bârsana', 512, 130, 80), et('w4', 'bisericile de lemn din Maramureș', 312, 290, '#bbf7d0', 21)];
const PICT = [ob('p1', '💙', 'Voroneț', 90, 130, 70), ob('p2', '🎨', 'Humor', 236, 130, 70), ob('p3', '🎨', 'Moldovița', 388, 130, 70), ob('p4', '💚', 'Sucevița', 535, 130, 70), et('p5', 'bisericile pictate din nordul Moldovei', 312, 290, '#bfdbfe', 21)];
const DELTA = [ob('n1', '🦩', 'păsări rare', 170, 130, 90), ob('n2', '🌾', 'stuf, canale și lacuri', 460, 130, 90), et('n3', 'Delta Dunării: o comoară a naturii', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Știai că în România sunt locuri atât de valoroase, încât sunt considerate o comoară a întregii lumi? Azi le vizităm împreună.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'O comoară a lumii? Cine hotărăște asta?' },

  // Patrimoniul lumii
  { cap: 1, c: 'B', poza: 'arata', t: 'Hotărăște UNESCO, o organizație la care participă aproape toate țările lumii și care se ocupă de educație, știință și cultură. Ea a făcut o listă a patrimoniului mondial, cu monumente și locuri din natură care trebuie ocrotite de toți oamenii.', s: { obiecte: UNESCO } },
  { c: 'B', poza: 'arata', t: 'Din România sunt pe listă, printre altele: cetățile dacice din Munții Orăștiei, satele cu biserici fortificate din Transilvania, orașul Sighișoara, bisericile de lemn din Maramureș și bisericile pictate din nordul Moldovei.', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Pe listă este și un loc din natură: Delta Dunării, cu canale, lacuri, stuf și multe păsări rare, cum sunt pelicanii.', s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Ce înseamnă că un loc este în patrimoniul UNESCO?', var: ['este o comoară a întregii lumi, ocrotită de toți', 'se poate dărâma oricând', 'este un loc nou, construit anul trecut'], corect: 'este o comoară a întregii lumi, ocrotită de toți', bine: 'Corect! Aceste locuri sunt ale întregii omeniri.', rau: 'Un loc din patrimoniul UNESCO este o comoară a întregii lumi și trebuie ocrotit de toți.' }, s: { obiecte: UNESCO } },

  // Cetăți și sate
  { cap: 2, c: 'B', poza: 'arata', t: 'Cetățile dacice din Munții Orăștiei, cu Sarmizegetusa Regia, capitala lui Decebal, și cetățile de la Costești, Blidaru și Piatra Roșie, ne arată cât de pricepuți constructori erau dacii.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'În satele săsești din Transilvania, oamenii și-au înconjurat bisericile cu ziduri groase și turnuri. Când venea primejdia, tot satul se adăpostea acolo. Cele mai cunoscute sunt la Biertan, Viscri și Prejmer.', s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'Sighișoara este un oraș cu o cetate medievală în care oamenii locuiesc și azi. Cel mai cunoscut monument al ei este Turnul cu Ceas.', s: { obiecte: SIGH } },
  { c: 'B', q: { text: 'De ce aveau bisericile săsești ziduri groase în jur?', var: ['ca satul să se adăpostească în vreme de primejdie', 'ca să fie mai calde', 'ca să nu intre turiștii'], corect: 'ca satul să se adăpostească în vreme de primejdie', bine: 'Bravo! Biserica fortificată era și adăpostul satului.', rau: 'Zidurile groase îi apărau pe săteni: în vreme de primejdie, tot satul se adăpostea acolo.' }, s: { obiecte: SASI } },
  { c: 'B', q: { text: 'Ce oraș din patrimoniul UNESCO are o cetate în care se locuiește și azi?', var: ['Sighișoara', 'Constanța', 'Ploiești'], corect: 'Sighișoara', bine: 'Corect! Cu Turnul cu Ceas în mijloc.', rau: 'Cetatea în care se locuiește și azi este la Sighișoara.' }, s: { obiecte: SIGH } },

  // Biserici de lemn și pictate
  { cap: 3, c: 'B', poza: 'arata', t: 'În Maramureș, meșterii au construit biserici din lemn, cu turle foarte înalte și subțiri, care se văd de departe. Câteva dintre ele, de exemplu cele de la Ieud și Bârsana, sunt în patrimoniul UNESCO.', s: { obiecte: LEMN } },
  { c: 'B', poza: 'arata', t: 'În nordul Moldovei sunt bisericile pictate și pe dinafară: Voroneț, Humor, Moldovița, Sucevița și altele. Multe dintre culorile lor au rămas vii de sute de ani.', s: { obiecte: PICT } },
  { c: 'C', poza: 'bucuros', t: 'Deci la noi sunt comori din piatră, din lemn și chiar din natură!' },
  { c: 'B', q: { text: 'Din ce material sunt bisericile din Maramureș aflate în patrimoniul UNESCO?', var: ['din lemn', 'din sticlă', 'din metal'], corect: 'din lemn', bine: 'Corect! Cu turle înalte și subțiri.', rau: 'Bisericile din Maramureș din patrimoniul UNESCO sunt construite din lemn.' }, s: { obiecte: LEMN } },
  { c: 'B', q: { text: 'Care biserică pictată se află în nordul Moldovei?', var: ['Voroneț', 'Biertan', 'Prejmer'], corect: 'Voroneț', bine: 'Bravo! Biertan și Prejmer sunt biserici fortificate din Transilvania.', rau: 'Biertan și Prejmer sunt în Transilvania. Voroneț este o biserică pictată din nordul Moldovei.' }, s: { obiecte: PICT } },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt comori ale lumii, aceste locuri trebuie păstrate. Când le vizităm, ne purtăm cu grijă, nu atingem picturile, nu scriem pe ziduri și nu lăsăm gunoaie.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre locurile din România aflate în patrimoniul UNESCO.', s: { obiecte: [], card: { titlu: '⭐ Patrimoniul UNESCO din România', randuri: ['UNESCO: lista locurilor care sunt o comoară a întregii lumi.', 'Fortificațiile dacice din Munții Orăștiei.', 'Satele cu biserici fortificate din Transilvania; orașul Sighișoara.', 'Bisericile de lemn din Maramureș; bisericile pictate din nordul Moldovei.', 'Delta Dunării: o comoară a naturii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile din patrimoniul UNESCO sunt comori ale întregii lumi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce munți sunt cetățile dacice din patrimoniul UNESCO?', null, 'Munții Orăștiei', ['Munții Bucegi', 'Munții Făgăraș'], 'Fortificațiile dacice sunt în Munții Orăștiei.'),
    e('Unde se află satul Biertan, cu biserica lui fortificată?', null, 'în Transilvania', ['în Dobrogea', 'în Maramureș'], 'Biertan este un sat săsesc din Transilvania.'),
    e('Ce monument cunoscut se află în cetatea Sighișoarei?', null, 'Turnul cu Ceas', ['Castelul Bran', 'Podul de la Drobeta'], 'Turnul cu Ceas este simbolul Sighișoarei.'),
    e('În ce regiune sunt bisericile de lemn din patrimoniul UNESCO?', null, 'Maramureș', ['Dobrogea', 'Oltenia'], 'Bisericile de lemn sunt în Maramureș.'),
    e('Care loc din natură, din România, este în patrimoniul UNESCO?', null, 'Delta Dunării', ['Lacul Roșu', 'Peștera Urșilor'], 'Delta Dunării este în patrimoniul UNESCO.'),
    e('Cum ne purtăm într-o biserică pictată, aflată în patrimoniul UNESCO?', null, 'cu grijă, fără să atingem picturile', ['atingem picturile', 'scriem pe ziduri'], 'Ocrotim comorile lumii: nu atingem picturile.'),
  ];
}
