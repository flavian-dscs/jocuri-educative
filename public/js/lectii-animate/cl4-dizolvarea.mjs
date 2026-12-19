// Științe ale naturii, clasa a IV-a: Dizolvarea – zahărul nu dispare, ci se împrăștie în apă în părticele nevăzute;
// soluția (limpede, străvezie, poate fi colorată); ce se dizolvă (sare, zahăr) și ce nu (nisip, ulei, făină); ce grăbește
// dizolvarea: apa caldă, amestecarea, bucățile mici (cubul și zahărul tos); soluția saturată; experimentul cu predicție,
// observație și concluzie, cu un singur lucru schimbat (test corect). Siguranța: apă caldă, nu fierbinte, cu un adult;
// în laborator nu gustăm. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dizolvarea', titlu: 'Dizolvarea și influența temperaturii asupra ei', icon: '🍵', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dizolvarea'] };
export const CAPITOLE = ['Pornim', 'Ce se dizolvă', 'Mai repede, mai încet', 'Experimentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

const CEAI = [
  ob('c1', '🥄', 'o linguriță de zahăr', 150, 140, 90), sag('cs', 312, 140), ob('c2', '🍵', 'ceai dulce, limpede', 474, 140, 100),
  et('cd', 'DIZOLVARE: zahărul se împrăștie în apă', 312, 310, '#bfdbfe', 22),
];
const SOLUTIA = [
  ob('so1', '🍵', 'ceaiul', 170, 140, 100), ob('so2', '🧃', 'siropul', 454, 140, 100),
  et('so3', 'SOLUȚIA: limpede, străvezie, nimic la fund', 312, 310, '#bbf7d0', 21),
];
const da = (k, x) => et(k, 'se dizolvă ✓', x, 260, '#bbf7d0', 18);
const nu = (k, x, w) => et(k, w, x, 260, '#fecaca', 18);
const PAHARE = [
  ob('t1', '🧂', 'sarea', 90, 130, 76), ob('t2', '🥄', 'zahărul', 240, 130, 76), ob('t3', '🏖️', 'nisipul', 390, 130, 76), ob('t4', '🫒', 'uleiul', 540, 130, 76),
];
const PAHARE_DA = [...PAHARE, da('m1', 90), da('m2', 240)];
const PAHARE_TOT = [...PAHARE_DA, nu('m3', 390, 'stă la fund ✗'), nu('m4', 540, 'stă deasupra ✗')];
const FAINA = [ob('fa', '🌾', 'făina în apă', 312, 120, 110), et('fa1', 'apa e tulbure, albă', 312, 250, '#fecaca', 20), et('fa2', 'după un timp, făina se așază la fund', 312, 310, '#fecaca', 20)];
const TEMPERATURA = [
  ob('r1', '🧊', 'apă rece', 170, 130, 100), et('r2', 'se dizolvă încet 🐢', 170, 250, '#fecaca', 20),
  ob('r3', '♨️', 'apă caldă', 454, 130, 100), et('r4', 'se dizolvă repede 🐇', 454, 250, '#bbf7d0', 20),
];
const AMESTEC = [ob('am', '🥄', 'învârtim cu lingurița', 312, 130, 120), et('am1', 'apă nouă ajunge mereu lângă zahăr', 312, 300, '#bbf7d0', 21)];
const CUB = [
  et('cb', 'cubul de zahăr', 170, 120, '#f8fafc', 26), et('cb1', 'se dizolvă încet 🐢', 170, 200, '#fecaca', 20),
  et('ts', 'zahărul tos', 454, 120, '#f8fafc', 26), et('ts1', 'se dizolvă repede 🐇', 454, 200, '#bbf7d0', 20),
  et('cb2', 'bucăți mici: apa atinge mai multe fețe', 312, 310, '#fde68a', 21),
];
const SATURAT = [
  ob('l1', '🥄', 'se dizolvă', 104, 110, 60), ob('l2', '🥄', 'se dizolvă', 208, 110, 60), et('l3', '… multe lingurițe …', 312, 110, '#f8fafc', 18), ob('l4', '🥄', 'se dizolvă', 416, 110, 60), ob('l5', '🥄', 'rămâne la fund', 520, 110, 60),
  et('st1', 'SOLUȚIE SATURATĂ: apa nu mai primește', 312, 250, '#fde68a', 22), et('st2', 'în apă caldă încape mai mult zahăr', 312, 320, '#f8fafc', 20),
];
const PLAN = [
  et('pl0', 'Se dizolvă zahărul mai repede în apă caldă?', 312, 40, '#bfdbfe', 21),
  ob('pa1', '🧊', 'pahar cu apă rece', 170, 150, 90), ob('pa2', '♨️', 'pahar cu apă caldă', 454, 150, 90),
  et('pl1', 'la fel: apa, paharul, cubul de zahăr', 312, 290, '#f8fafc', 19), et('pl2', 'schimbăm doar temperatura apei', 312, 350, '#fde68a', 20),
];
const SIGURANTA = [ob('sg1', '🧑', 'apa caldă o pregătește un adult', 170, 140, 100), ob('sg2', '🚫', 'în laborator nu gustăm', 454, 140, 100), et('sg3', 'caldă, nu fierbinte!', 312, 310, '#fecaca', 24)];
const TABEL = [
  et('tb1', 'PREDICȚIA: în apa caldă, cubul dispare primul', 312, 90, '#bfdbfe', 20),
  et('tb2', 'OBSERVAȚIA: în apa caldă a dispărut primul', 312, 190, '#fde68a', 20),
  et('tb3', 'CONCLUZIA: căldura grăbește dizolvarea', 312, 290, '#bbf7d0', 22),
];
const DOUA = [
  ob('d1', '♨️', 'apă caldă, amestecăm', 170, 140, 90), ob('d2', '🧊', 'apă rece, nu amestecăm', 454, 140, 90),
  et('d3', 'câte lucruri am schimbat?', 312, 300, '#fecaca', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem cercetători în bucătărie. Punem diferite lucruri în apă și urmărim care dispar din vedere, care rămân și cum le putem grăbi.' },
  { c: 'C', poza: 'gandeste', t: 'Când pun zahăr în ceai, el dispare. Unde se duce?' },
  { c: 'B', poza: 'arata', t: 'Zahărul nu dispare, ci se dizolvă. Apa îl desface în părticele atât de mici încât nu le mai vedem. Ele se împrăștie printre părticelele apei, de aceea ceaiul e dulce peste tot, nu doar la fund.', s: { obiecte: CEAI } },
  { c: 'B', poza: 'arata', t: 'Amestecul care se formează se numește soluție. O soluție poate fi colorată, ca ceaiul sau siropul, dar este limpede: vedem prin ea, iar nimic nu se așază la fund.', s: { obiecte: SOLUTIA } },
  { c: 'B', q: { text: 'Ce s-a întâmplat cu zahărul din ceai?', var: ['s-a dizolvat', 'a dispărut de tot', 's-a evaporat'], corect: 's-a dizolvat', bine: 'Bravo! Zahărul e tot acolo, de aceea ceaiul e dulce. Doar că părticelele lui sunt prea mici ca să le vedem.', rau: 'Zahărul nu dispare: ceaiul e dulce, deci zahărul e tot în cană. S-a dizolvat, adică s-a împrăștiat în părticele foarte mici.' }, s: { obiecte: cu(CEAI, 'c2', { lumina: true }) } },

  // Ce se dizolvă
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem un test: punem fiecare material în paharul lui cu apă și amestecăm. Sarea și zahărul se dizolvă. După puțin timp, apa e din nou limpede și nu mai vedem niciun bob.', s: { obiecte: PAHARE_DA } },
  { c: 'B', poza: 'arata', t: 'Nisipul nu se dizolvă: oricât amestecăm, boabele lui se așază la fund. Nici uleiul nu se dizolvă: se strânge deasupra apei, într-un strat gălbui.', s: { obiecte: PAHARE_TOT } },
  { c: 'C', poza: 'gandeste', t: 'Și făina? Când facem clătite, o amestecăm cu lapte și nu se mai văd boabele.' },
  { c: 'B', poza: 'arata', t: 'Făina nu se dizolvă. Apa cu făină devine albă și tulbure, iar dacă o lăsăm să stea, făina se așază încet la fund. Un material dizolvat nu se mai vede și nu se mai așază.', s: { obiecte: FAINA } },
  { c: 'B', q: { text: 'Care dintre acestea se dizolvă în apă?', var: ['sarea', 'nisipul', 'uleiul'], corect: 'sarea', bine: 'Corect! Sarea se împrăștie în apă și nu se mai vede. Nisipul cade la fund, iar uleiul rămâne deasupra.', rau: 'Nisipul se așază la fund, iar uleiul plutește deasupra: ele nu se dizolvă. Sarea se dizolvă și apa rămâne limpede.' }, s: { obiecte: PAHARE_TOT } },

  // Mai repede, mai încet
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele lucruri se dizolvă repede, altele încet. Primul ajutor este căldura. În apă caldă, zahărul se dizolvă mult mai repede decât în apă rece.', s: { obiecte: TEMPERATURA } },
  { c: 'C', poza: 'bucuros', t: 'De aceea zahărul dispare repede în ceaiul cald, dar stă la fund în limonada rece!' },
  { c: 'B', poza: 'arata', t: 'Al doilea ajutor este amestecarea. Lângă zahăr, apa se umple repede de zahăr dizolvat. Când învârtim cu lingurița, aducem mereu apă nouă lângă el.', s: { obiecte: AMESTEC } },
  { c: 'B', poza: 'arata', t: 'Al treilea ajutor: bucățile mici. Un cub de zahăr se dizolvă mai încet decât aceeași cantitate de zahăr tos. Boabele mici au, la un loc, mai multe fețe pe care apa le poate atinge.', s: { obiecte: CUB } },
  { c: 'B', q: { text: 'Ce se dizolvă mai repede în ceai?', var: ['zahărul tos', 'cubul de zahăr'], corect: 'zahărul tos', bine: 'Bravo! Boabele mici ale zahărului tos sunt atinse de apă din toate părțile, deci se dizolvă mai repede.', rau: 'Cubul e o bucată mare. Zahărul tos are boabe mici, pe care apa le atinge din toate părțile, deci se dizolvă mai repede.' }, s: { obiecte: cu(CUB, 'ts', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încă ceva: dacă tot punem zahăr în același pahar, multe lingurițe se dizolvă, dar la un moment dat nu se mai dizolvă și rămâne la fund, oricât amestecăm. Spunem că soluția este saturată. Apa caldă, însă, poate dizolva mult mai mult zahăr decât cea rece.', s: { obiecte: SATURAT } },
  { c: 'B', q: { text: 'Zahărul nu se mai dizolvă și rămâne la fund, oricât amestecăm. Cum este soluția?', var: ['saturată', 'înghețată', 'goală'], corect: 'saturată', bine: 'Corect! Apa nu mai poate primi zahăr: soluția este saturată. Dacă încălzim puțin apa, se mai dizolvă o parte.', rau: 'Când apa nu mai poate dizolva nimic și restul rămâne la fund, soluția este saturată.' }, s: { obiecte: cu(SATURAT, 'l5', { lumina: true }) } },

  // Experimentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum verificăm ca niște cercetători. Întrebarea noastră: se dizolvă zahărul mai repede în apă caldă? Luăm două pahare la fel, cu aceeași cantitate de apă: unul cu apă rece și unul cu apă caldă.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Siguranța mai întâi! Apa caldă o pregătește un adult, de la robinet, și e caldă, nu fierbinte. Iar în laborator nu gustăm nimic, nici măcar zahărul.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Ca testul să fie corect, schimbăm un singur lucru: temperatura apei. Punem în fiecare pahar câte un cub de zahăr la fel, în același timp, și nu amestecăm în niciunul.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: în paharul cu apă caldă, cubul va dispărea primul.' },
  { c: 'B', poza: 'bucuros', t: 'Observăm: în apa caldă, cubul se desface și dispare primul, iar în apa rece încă vedem bucăți. Concluzia: căldura grăbește dizolvarea. Predicția ta s-a confirmat!', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Paharul cu apă caldă îl amestecăm, iar pe cel cu apă rece nu. Este un test corect?', var: ['nu, am schimbat două lucruri', 'da, este corect'], corect: 'nu, am schimbat două lucruri', bine: 'Bravo! Am schimbat și temperatura, și amestecarea. Acum nu mai știm care dintre ele a grăbit dizolvarea.', rau: 'Am schimbat două lucruri: temperatura și amestecarea. Într-un test corect schimbăm unul singur, ca să știm ce a produs diferența.' }, s: { obiecte: DOUA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre dizolvare.', s: { obiecte: [], card: { titlu: '⭐ Dizolvarea', randuri: ['Sarea și zahărul se dizolvă în apă; nisipul și uleiul nu.', 'Dizolvat nu înseamnă dispărut: zahărul e tot acolo.', 'Căldura, amestecarea și bucățile mici grăbesc dizolvarea.', 'Când nu se mai dizolvă nimic, soluția este saturată.', 'Test corect: schimbăm un singur lucru.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa caldă, amestecarea și bucățile mici grăbesc dizolvarea. Nisipul și uleiul nu se dizolvă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care dintre acestea se dizolvă în apă?', null, 'zahărul', ['nisipul', 'uleiul'], 'Zahărul se împrăștie în apă și nu se mai vede. Nisipul cade la fund, uleiul stă deasupra.'),
    e('În ce apă se dizolvă mai repede sarea?', null, 'în apa caldă', ['în apa rece', 'în apa cu gheață'], 'Căldura grăbește dizolvarea.'),
    e('Ce se dizolvă mai repede?', null, 'zahărul tos', ['cubul de zahăr', 'la fel amândouă'], 'Boabele mici sunt atinse de apă din toate părțile.'),
    e('Ce facem cu lingurița ca zahărul să se dizolve mai repede?', null, 'amestecăm', ['o lăsăm pe masă', 'acoperim paharul'], 'Când amestecăm, aducem mereu apă nouă lângă zahăr.'),
    e('Sarea în plus rămâne la fund, oricât amestecăm. Soluția este:', null, 'saturată', ['tulbure', 'înghețată'], 'Când apa nu mai poate dizolva nimic, soluția este saturată.'),
    e('Ce este interzis în laborator?', null, 'să gustăm substanțele', ['să notăm observațiile', 'să spălăm paharele'], 'În laborator nu gustăm nimic, nici măcar zahărul. Apa caldă o pregătește un adult.'),
  ];
}
