// Științe ale naturii, clasa a III-a (varianta Completă): Proprietăți ale corpurilor – corp și material; proprietăți
// aflate cu simțurile și proprietăți măsurate; unitatea de măsură (palma și pasul diferă, metrul e la fel pentru toți);
// lungimea (metrul, centimetrul, milimetrul, kilometrul; cum citim corect rigla); întinderea (acoperim cu pătrățele
// egale); masa (balanța cu talere, echilibrul, kilogramul și gramul, jumătate de kilogram); volumul (litrul, mililitrul,
// lingurița, metoda apei dezlocuite); exersăm: bila de plastilină (forma se schimbă, masa și volumul nu); capcanele
// (mare nu înseamnă greu, un kilogram de pene și unul de fier, forma diferită cu aceeași întindere, unitatea scrisă lângă
// număr); aplicăm: fișa de laborator pentru o piatră de râu, cu estimare și măsurare. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-proprietati-corpuri-complet', baza: 'cl3-proprietati-corpuri', titlu: 'Proprietățile corpurilor: le observăm și le măsurăm', icon: '📏', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-proprietati-corpuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// o suprafață din pătrățele: `col` coloane, `lin` linii, cu colțul din stânga sus în (x0, y0)
const suprafata = (k, col, lin, x0, y0, emoji) => Array.from({ length: col * lin }, (_, i) => ({ k: `${k}${i}`, e: emoji, x: x0 + (i % col) * 44, y: y0 + Math.floor(i / col) * 44, m: 38 }));

const PROPRIETATI = [
  et('p0', 'cu simțurile', 170, 50, '#bbf7d0', 24), et('q0', 'cu instrumente', 454, 50, '#bfdbfe', 24),
  ...coloanaCuv([['p1', '👀 forma'], ['p2', '🎨 culoarea'], ['p3', '✋ neted sau aspru']], 130, { m: 22, bg: '#f8fafc' }, 70, 170),
  ...coloanaCuv([['q1', '📏 lungimea'], ['q2', '🟦 întinderea'], ['q3', '⚖️ masa'], ['q4', '🧪 volumul']], 120, { m: 22, bg: '#f8fafc' }, 70, 454),
];
const LINGURI = [
  ob('l0', '🥄', 'același corp: lingura', 312, 80, 80),
  et('l1', 'de lemn', 130, 230, '#fde68a'), et('l2', 'de metal', 312, 230, '#e5e7eb'), et('l3', 'de plastic', 494, 230, '#fecdd3'),
  et('l4', 'materialul schimbă proprietățile', 312, 320, '#bbf7d0', 22),
];
const PALMA = [ob('pa1', '✋', 'palma: diferă', 170, 130, 100), ob('pa2', '👣', 'pasul: diferă', 454, 130, 100), et('pa3', 'Rezultatele nu se potrivesc!', 312, 300, '#fecdd3', 24)];
const UNITATI_L = [
  ob('rig', '📏', '', 312, 70, 80),
  et('u1', '1 m = 100 cm', 170, 180, '#bbf7d0', 26), et('u2', '1 cm = 10 mm', 454, 180, '#bbf7d0', 26),
  et('u3', '1 km = 1000 m', 312, 260, '#fde68a', 26), et('u4', 'rigla, metrul de croitorie, ruleta', 312, 340, '#f8fafc', 20),
];
const CITIRE = [
  et('r0', '0', 100, 120, '#bbf7d0', 26), et('r1', '│ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │', 340, 120, '#fde68a', 26),
  ob('cr', '✏️', '', 280, 220, 70),
  et('r2', 'capătul corpului în dreptul lui 0', 312, 310, '#f8fafc', 20), et('r3', 'privim drept de deasupra', 312, 365, '#f8fafc', 20),
];
const INTINDERE = [...suprafata('a', 3, 2, 120, 130, '🟦'), ...suprafata('b', 4, 2, 380, 130, '🟨'), et('la', 'A: 6 pătrățele', 164, 280, '#bfdbfe'), et('lb', 'B: 8 pătrățele', 446, 280, '#fef08a')];
const BALANTA = [
  ob('bal', '⚖️', '', 312, 90, 100),
  et('b1', 'talerul mai greu coboară', 312, 200, '#f8fafc', 22), et('b2', 'talerele la același nivel: mase egale', 312, 260, '#f8fafc', 22),
  et('b3', '1 kg = 1000 g', 170, 340, '#bbf7d0', 26), et('b4', '½ kg = 500 g', 454, 340, '#bbf7d0', 26),
];
const VOLUM = [
  ob('vas', '🧪', 'vasul gradat', 130, 110, 90), ob('lg', '🥄', 'lingurița: cam 5 ml', 312, 110, 80), ob('cn', '☕', 'cana: cam 250 ml', 494, 110, 80),
  et('v1', '1 l = 1000 ml', 312, 260, '#bbf7d0', 28),
];
const DEZLOCUIRE = [
  et('d1', '1. citim nivelul apei', 312, 80, '#bfdbfe', 24),
  et('d2', '2. scufundăm corpul complet', 312, 170, '#bfdbfe', 24),
  et('d3', '3. citim noul nivel', 312, 260, '#bfdbfe', 24),
  et('d4', 'volumul = nivelul nou − nivelul vechi', 312, 350, '#fde68a', 22),
];
const PLASTILINA = [
  ob('pl', '🟢', 'bila de plastilină', 150, 130, 80), ob('pv', '🧪', '', 330, 130, 100),
  et('n1', 'înainte: 200 ml', 500, 90, '#bfdbfe'), et('n2', 'cu bila: 250 ml', 500, 160, '#bfdbfe'),
];
const PLASTILINA2 = [
  ...PLASTILINA,
  et('n3', '250 ml − 200 ml = 50 ml', 312, 280, '#bbf7d0', 28),
];
const CARNACIOR = [
  et('c1', 'bila: 80 g, 50 ml', 170, 120, '#bbf7d0', 24), et('c2', 'cârnăciorul: ? g, ? ml', 454, 120, '#fde68a', 24),
  ob('c3', '🟢', '', 170, 230, 70), { k: 'c4', w: '〰️〰️', x: 454, y: 230, m: 40, c: '#16a34a' },
];
const FISA = [
  et('f0', 'Fișa de laborator: piatra de râu', 312, 36, '#bbf7d0', 24),
  ...coloanaCuv([
    ['f1', 'Forma: ovală, turtită (privim)'],
    ['f2', 'Culoarea: cenușie (privim)'],
    ['f3', 'Lungimea: 8 cm (rigla)'],
    ['f4', 'Masa: 260 g (cântarul)'],
    ['f5', 'Volumul: 400 ml − 300 ml = ?'],
  ], 100, { m: 21, bg: '#f8fafc' }, 58),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi lucrăm ca niște cercetători adevărați: observăm corpurile, le descriem și le măsurăm. La final vei completa {singur} o fișă de laborator.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că orice lucru din jur se numește corp. Dar ce putem afla despre un corp?' },
  { c: 'B', poza: 'arata', t: 'Putem afla proprietățile lui: forma, culoarea, lungimea, întinderea, masa și volumul. Pe unele le aflăm cu simțurile. Pe altele le măsurăm cu instrumente și le scriem în unități de măsură.', s: { obiecte: PROPRIETATI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice corp este făcut dintr-un material. O lingură poate fi de lemn, de metal sau de plastic. Corpul este același, dar materialul îi schimbă proprietățile: lingura de metal e mai grea și strălucește.', s: { obiecte: LINGURI } },
  { c: 'B', q: { text: 'Care dintre acestea este un material, nu un corp?', var: ['lemnul', 'lingura', 'scaunul'], corect: 'lemnul', bine: 'Corect! Lemnul este materialul. Din el putem face corpuri: o lingură, un scaun, un creion.', rau: 'Lingura și scaunul sunt corpuri. Lemnul este materialul din care pot fi făcute.' } },
  { c: 'B', poza: 'arata', t: 'Lungimea arată cât de lung este un corp. Demult, oamenii măsurau cu palma sau cu pasul. Dar palmele și pașii diferă de la om la om, așa că rezultatele nu se potriveau.', s: { obiecte: PALMA } },
  { c: 'B', poza: 'arata', t: 'De aceea s-a ales o unitate de măsură la fel pentru toți: metrul. Un metru are o sută de centimetri, iar un centimetru are zece milimetri. Pentru drumuri lungi folosim kilometrul, adică o mie de metri.', s: { obiecte: UNITATI_L } },
  { c: 'B', poza: 'arata', t: 'Când măsori cu rigla, pune capătul corpului exact în dreptul lui zero, nu la marginea riglei. Apoi citește numărul de la celălalt capăt, privind drept de deasupra.', s: { obiecte: CITIRE } },
  { c: 'B', q: { text: 'Câți centimetri are un metru?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Un metru are o sută de centimetri. Iar un centimetru are zece milimetri.', rau: 'Un metru are o sută de centimetri. Zece sunt milimetrii dintr-un centimetru.' }, s: { obiecte: UNITATI_L } },
  { c: 'B', poza: 'arata', t: 'Întinderea arată cât loc ocupă o suprafață: o foaie, o masă, un covor. Ca să comparăm două suprafețe, le acoperim cu pătrățele la fel de mari. Are întinderea mai mare cea pe care încap mai multe pătrățele.', s: { obiecte: INTINDERE } },
  { c: 'B', poza: 'arata', t: 'Masa arată cât de greu este un corp. O măsurăm cu balanța sau cu cântarul. Pe balanța cu talere, talerul cu corpul mai greu coboară. Când talerele stau la același nivel, masele sunt egale.', s: { obiecte: BALANTA.filter((o) => ['bal', 'b1', 'b2'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Unitatea principală pentru masă este kilogramul. Un kilogram are o mie de grame. Jumătate de kilogram înseamnă cinci sute de grame.', s: { obiecte: BALANTA } },
  { c: 'B', q: { text: 'Câte grame are jumătate de kilogram?', var: [500, 100, 50], corect: 500, bine: 'Corect! Un kilogram are o mie de grame, iar jumătate din o mie este cinci sute.', rau: 'Un kilogram are o mie de grame. Jumătate din o mie înseamnă cinci sute de grame.' } },
  { c: 'B', poza: 'arata', t: 'Volumul arată cât loc ocupă un corp în spațiu. Volumul lichidelor îl măsurăm cu vase gradate, în litri și mililitri. O linguriță are cam cinci mililitri, iar o cană are cam două sute cincizeci de mililitri.', s: { obiecte: VOLUM } },
  { c: 'B', poza: 'arata', t: 'Volumul unui corp solid îl aflăm prin metoda apei dezlocuite. Citim nivelul apei din vasul gradat, scufundăm corpul complet și citim din nou. Diferența dintre cele două niveluri este volumul corpului.', s: { obiecte: DEZLOCUIRE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. În vasul gradat sunt două sute de mililitri de apă. Scufundăm o bilă de plastilină, iar nivelul urcă la două sute cincizeci. Ce volum are bila?', s: { obiecte: PLASTILINA } },
  { c: 'C', poza: 'gandeste', t: 'Două sute cincizeci de mililitri!' },
  { c: 'B', poza: 'arata', t: 'Acesta este nivelul apei cu tot cu bilă. Trebuie să scădem nivelul de la început: două sute cincizeci minus două sute fac cincizeci. Volumul bilei este de cincizeci de mililitri.', s: { obiecte: PLASTILINA2 } },
  { c: 'B', poza: 'arata', t: 'Cântărim bila pe cântarul de bucătărie: are optzeci de grame. Acum o rulăm și facem din ea un cârnăcior. Gândește-te: se schimbă masa? Dar volumul?', s: { obiecte: CARNACIOR } },
  { c: 'B', q: { text: 'Bila de plastilină devine cârnăcior. Ce se schimbă?', var: ['doar forma', 'masa', 'volumul'], corect: 'doar forma', bine: 'Exact! Nu am adăugat și nu am luat plastilină. Masa rămâne optzeci de grame, iar volumul, cincizeci de mililitri.', rau: 'Se schimbă doar forma. Plastilina e tot aceeași, deci masa rămâne optzeci de grame, iar volumul, cincizeci de mililitri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mare nu înseamnă greu. O pernă are volum mare, dar masă mică. O bilă de metal are volum mic, dar e grea. Masa și volumul sunt proprietăți diferite.', s: { obiecte: [ob('z1', '🛏️', 'volum mare, masă mică', 170, 150, 100), ob('z2', '🔩', 'volum mic, masă mare', 454, 150, 70)] } },
  { c: 'B', q: { text: 'Ce este mai greu: un kilogram de pene sau un kilogram de fier?', var: ['la fel de grele', 'fierul', 'penele'], corect: 'la fel de grele', bine: 'Bravo! Amândouă au un kilogram. Doar că penele ocupă un volum mult mai mare.', rau: 'Un kilogram este un kilogram, oricare ar fi materialul. Penele ocupă doar un volum mai mare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o formă diferită nu înseamnă o întindere diferită. Aici ai două suprafețe: A este lungă și subțire, B este lată. Numără pătrățelele de pe fiecare.', s: { obiecte: [...suprafata('e', 6, 1, 90, 110, '🟦'), ...suprafata('f', 3, 2, 400, 110, '🟨'), et('ea', 'A', 200, 230, '#bfdbfe', 28), et('fb', 'B', 444, 230, '#fef08a', 28)] } },
  { c: 'B', q: { text: 'Care suprafață are întinderea mai mare?', var: ['sunt egale', 'A', 'B'], corect: 'sunt egale', bine: 'Corect! Pe fiecare încap șase pătrățele. Au forme diferite, dar aceeași întindere.', rau: 'Numără din nou: și pe A, și pe B sunt câte șase pătrățele. Au aceeași întindere, chiar dacă arată diferit.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unitatea de măsură se scrie mereu lângă număr. Dacă spui doar că masa e cinci, nu știm dacă sunt cinci grame sau cinci kilograme. Și nu adunăm litri cu kilograme, pentru că ele măsoară lucruri diferite.', s: { obiecte: [et('x1', 'masa = 5 ?', 312, 110, '#fecdd3', 30), et('x2', '5 g', 200, 230, '#bbf7d0', 30), et('x3', '5 kg', 424, 230, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Cum scriem corect volumul laptelui dintr-o cutie?', var: ['un litru', 'un kilogram', 'un metru'], corect: 'un litru', bine: 'Bravo! Volumul lichidelor se măsoară în litri și mililitri.', rau: 'Kilogramul e pentru masă, metrul pentru lungime. Volumul laptelui se scrie în litri: un litru.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum completezi fișa de laborator pentru o piatră de râu. Întâi facem o estimare, adică ghicim cu mintea cât de mare și cât de grea e. Apoi măsurăm și comparăm.', s: { obiecte: [ob('pr', '🪨', 'piatra de râu', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Iată fișa. Forma și culoarea le-am aflat privind. Lungimea, opt centimetri, am măsurat-o cu rigla. Masa, două sute șaizeci de grame, am aflat-o cu cântarul.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Apa urcă de la 300 ml la 400 ml. Câți mililitri are volumul pietrei?', rostit: 'Nivelul apei urcă de la trei sute la patru sute de mililitri. Câți mililitri are volumul pietrei?', var: [100, 400, 700], corect: 100, bine: 'Bravo! Patru sute minus trei sute fac o sută. Volumul pietrei este de o sută de mililitri.', rau: 'Scădem nivelul vechi din cel nou: patru sute minus trei sute fac o sută de mililitri.' }, s: { obiecte: cu(FISA, 'f5', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu estimasem că piatra are cam o sută cincizeci de mililitri. Am greșit?' },
  { c: 'B', poza: 'bucuros', t: 'Nu e o greșeală! O estimare se verifică prin măsurare, iar tu ai fost destul de aproape. Cu cât măsori mai des, cu atât estimezi mai bine. Așa lucrează orice cercetător.', s: { obiecte: cu(FISA, 'f5', { w: 'Volumul: 400 ml − 300 ml = 100 ml', bg: '#bbf7d0' }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile corpurilor și cum le măsurăm.', s: { obiecte: [], card: { titlu: '⭐ Proprietățile corpurilor', randuri: ['Forma, culoarea, asprimea le aflăm cu simțurile.', 'Lungimea: cu rigla, metrul sau ruleta, în metri, centimetri, milimetri.', 'Întinderea: o comparăm acoperind cu pătrățele egale.', 'Masa: cu balanța sau cântarul, în kilograme și grame.', 'Volumul: cu vasul gradat, în litri și mililitri, sau prin apa dezlocuită.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lungimea se măsoară cu rigla, masa cu balanța, volumul cu vasul gradat. Unitatea se scrie lângă număr.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce măsurăm lungimea unui caiet?', null, 'cu rigla', ['cu cântarul', 'cu vasul gradat']),
    b('În ce unitate măsurăm masa unui sac de cartofi?', null, 'kilograme', ['litri', 'metri']),
    b('Câți mililitri are un litru?', null, 1000, [100, 10], 'Un litru are o mie de mililitri.'),
    // mediu
    e('Câți centimetri au 2 metri?', 'Câți centimetri au doi metri?', 200, [20, 2000], 'Un metru are o sută de centimetri, deci doi metri au de două ori mai mult.'),
    e('Pe balanță, cele două talere stau la același nivel. Ce înseamnă?', null, 'masele sunt egale', ['balanța e stricată', 'au aceeași formă'], 'Când talerele sunt la același nivel, balanța este în echilibru: masele sunt egale.'),
    e('Apa urcă de la 150 ml la 190 ml când scufundăm o cheie. Câți ml are volumul cheii?', 'Nivelul apei urcă de la o sută cincizeci la o sută nouăzeci de mililitri când scufundăm o cheie. Câți mililitri are volumul cheii?', 40, [190, 340], 'Scădem nivelul vechi din nivelul nou.'),
    // de gândire
    e('Turtim o bilă de plastilină de 100 g. Câte grame are acum?', 'Turtim o bilă de plastilină de o sută de grame. Câte grame are acum?', 100, [50, 200], 'Când schimbăm doar forma, masa rămâne aceeași.'),
    e('De ce nu măsurăm lungimea clasei cu pasul?', null, 'pașii nu sunt egali', ['pasul e prea scurt', 'clasa e prea mare'], 'Pașii diferă de la om la om. Metrul este la fel pentru toți.'),
  ];
}
