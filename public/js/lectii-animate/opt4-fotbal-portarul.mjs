// Opționalul Ora de fotbal, clasa a IV-a: jocul portarului. Poziția fundamentală; prinderea mingii rostogolite,
// a mingii venite la piept și a mingii înalte; repunerea mingii în joc cu mâna (rostogolită, aruncată de deasupra
// umărului) și cu piciorul (degajarea din mână, lovitura de pe sol); boxarea mingii; comunicarea și siguranța.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-portarul', titlu: 'Jocul portarului: prinderea, repunerea în joc, boxarea', icon: '🧤', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Prinderea', 'Repunerea în joc', 'Boxarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['pr', '🧤', 'prind'], ['ma', '🤾', 'repun cu mâna'], ['pi', '🦶', 'repun cu piciorul'], ['bo', '👊', 'boxez']], 170, { m: 80 });
const POZITIE = coloanaCuv([['f1', '🦶 picioarele depărtate cât umerii'], ['f2', '🦵 genunchii ușor îndoiți'], ['f3', '⬆️ greutatea pe partea din față a tălpii'], ['f4', '🙌 mâinile în față, privirea pe minge']], 90, { m: 23, bg: '#bfdbfe' }, 72);
const PRINDERE = [
  ob('p1', '🤲', 'rostogolită: aplecat, palmele ca o lopățică', 110, 170, 80),
  ob('p2', '🫂', 'la piept: o îmbrățișez', 312, 170, 80),
  ob('p3', '🙌', 'înaltă: degetele mari aproape, ca un W', 514, 170, 80),
  et('du', 'apoi: mingea strânsă la piept', 312, 320, '#bbf7d0', 21),
];
const REPUNERE = [
  et('m1', '🎳 rostogolită cu mâna: colegul e aproape', 312, 70, '#bbf7d0', 20),
  et('m2', '🤾 aruncată de deasupra umărului: mai departe', 312, 140, '#bbf7d0', 20),
  et('k1', '🦶 degajarea din mână: o las să cadă și o lovesc', 312, 230, '#bfdbfe', 20),
  et('k2', '⚽ de pe sol: mingea așezată, lovită cu piciorul', 312, 300, '#bfdbfe', 20),
];
const BOX = [
  ob('mi', '⚽', 'mingea înaltă, mulți jucători', 312, 60, 50),
  ob('pu', '👊', 'pumnul strâns', 200, 200, 90),
  ob('pu2', '👊👊', 'sau ambii pumni', 424, 200, 90),
  et('b1', 'în sus, departe și spre lateral', 312, 330, '#fde68a', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm meseria portarului: cum prinde mingea, cum o repune în joc și când o boxează. Portarul e singurul jucător care poate juca mingea cu mâna, dar numai în suprafața lui de pedeapsă.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Poziția fundamentală a portarului: picioarele depărtate cât umerii, genunchii ușor îndoiți, greutatea pe partea din față a tălpii, mâinile în față și privirea pe minge. Așa poate pleca repede în orice parte.', s: { obiecte: POZITIE } },
  { c: 'B', q: { text: 'Unde poate portarul să prindă mingea cu mâna?', var: ['în suprafața lui de pedeapsă', 'oriunde pe teren', 'doar la mijlocul terenului'], corect: 'în suprafața lui de pedeapsă', bine: 'Corect! În afara ei, portarul joacă precum ceilalți, doar cu piciorul.', rau: 'Portarul poate prinde mingea cu mâna numai în suprafața lui de pedeapsă.' } },

  // Prinderea
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea rostogolită o prinde aplecat, cu picioarele apropiate, ca să nu treacă printre ele. Palmele sunt lipite ca o lopățică, cu degetele în jos. Apoi ridică mingea la piept.', s: { obiecte: cu(PRINDERE, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea care vine la piept sau la abdomen o prinde cu brațele, ca într-o îmbrățișare. Mingea înaltă o prinde cu mâinile sus, cu degetele răsfirate și degetele mari aproape unul de altul, ca un W. Apoi o strânge la piept.', s: { obiecte: cu(PRINDERE, ['p2', 'p3', 'du'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce stau picioarele apropiate când portarul prinde o minge rostogolită?', var: ['ca mingea să nu treacă printre ele', 'ca să poată sări mai sus', 'ca să stea mai comod'], corect: 'ca mingea să nu treacă printre ele', bine: 'Bravo! Picioarele apropiate sunt al doilea zid din spatele palmelor.', rau: 'Picioarele apropiate opresc mingea dacă îi scapă printre palme.' } },
  { c: 'B', q: { text: 'Cum ține portarul mâinile la o minge înaltă?', var: ['sus, cu degetele mari aproape, ca un W', 'jos, ca o lopățică', 'la spate'], corect: 'sus, cu degetele mari aproape, ca un W', bine: 'Corect! Așa mingea nu alunecă printre mâini.', rau: 'Lopățica e pentru mingea rostogolită. La mingea înaltă, mâinile sunt sus, în formă de W.' } },

  // Repunerea în joc
  { cap: 2, c: 'B', poza: 'arata', t: 'După ce a prins mingea, portarul o repune repede în joc. Cu mâna, o rostogolește ca la popice, când colegul liber e aproape. Pentru un coleg mai departe, o aruncă de deasupra umărului, cu brațul întins.', s: { obiecte: cu(REPUNERE, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu piciorul, portarul poate degaja din mână: ține mingea în față, o lasă să cadă și o lovește cu șiretul. Sau lovește mingea așezată pe sol, de exemplu la lovitura de poartă.', s: { obiecte: cu(REPUNERE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Portarul trimite mingea spre un coleg liber, de preferat spre margine. Nu o trimite pe mijloc, chiar în fața porții, unde un adversar o poate prinde și poate șuta imediat.' },
  { c: 'B', q: { text: 'Colegul liber e la trei pași de portar. Cum repune portarul mingea?', var: ['o rostogolește cu mâna', 'o degajează cât poate de tare', 'o aruncă spre mijlocul terenului'], corect: 'o rostogolește cu mâna', bine: 'Corect! Rostogolirea e cea mai sigură pentru un coleg aproape.', rau: 'Pentru un coleg aproape, cea mai sigură e mingea rostogolită cu mâna.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă toți colegii sunt departe?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci portarul aruncă mingea de deasupra umărului sau o degajează cu piciorul, spre colegul liber. Mai întâi se uită unde e liber, apoi trimite mingea.' },

  // Boxarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori mingea înaltă e greu de prins, de exemplu când mulți jucători sar după ea în fața porții. Atunci portarul o boxează: o lovește cu pumnul strâns sau cu ambii pumni.', s: { obiecte: BOX } },
  { c: 'B', poza: 'arata', t: 'Pumnul e bine strâns, ca să nu ne lovim la degete. Mingea o trimitem în sus, departe și spre lateral, nu înapoi, în fața porții. Când iese la minge, portarul strigă: A mea! sau Portarul!, ca să nu se ciocnească de colegi.', s: { obiecte: cu(BOX, 'b1', { lumina: true }) } },
  { c: 'B', q: { text: 'Când boxează portarul mingea?', var: ['când e greu s-o prindă sigur', 'la fiecare minge rostogolită', 'când mingea e în terenul advers'], corect: 'când e greu s-o prindă sigur', bine: 'Corect! Prinderea e cea mai bună, dar boxarea e mai sigură decât o minge scăpată.', rau: 'Mingea rostogolită se prinde. Boxăm mingea înaltă pe care nu o putem prinde sigur.' } },
  { c: 'B', q: { text: 'Încotro trimite portarul mingea boxată?', var: ['în sus, departe și spre lateral', 'chiar în fața porții lui', 'spre propria poartă'], corect: 'în sus, departe și spre lateral', bine: 'Bravo! Departe de poartă, mingea nu mai e periculoasă.', rau: 'Mingea boxată în fața porții poate ajunge la un adversar. O trimitem departe, spre lateral.' } },
  { c: 'B', poza: 'arata', t: 'Pentru siguranță: portarul poartă mănuși și nu are bijuterii. Când portarul ține mingea în mâini, ceilalți jucători nu încearcă să o lovească: ar fi greșeală și ne putem lovi.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face un portar bun.', s: { obiecte: [], card: { titlu: '⭐ Jocul portarului', randuri: ['Cu mâna doar în suprafața lui de pedeapsă', 'Rostogolită: lopățica; înaltă: mâinile în W', 'Repun cu mâna: rostogolită sau de deasupra umărului', 'Repun cu piciorul: din mână sau de pe sol', 'Boxez departe, spre lateral; strig: A mea!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul prinde mingea rostogolită cu palmele ca o lopățică și mingea înaltă cu mâinile în W. Repune mingea cu mâna sau cu piciorul, spre un coleg liber. Boxează mingea pe care nu o poate prinde sigur, departe și spre lateral.' });
  return [
    e('Mingea rostogolită, portarul o prinde cu palmele...', null, 'ca o lopățică', ['ca un W, sus', 'la spate']),
    e('Pentru un coleg aflat departe, portarul aruncă mingea...', null, 'de deasupra umărului', ['de jos, rostogolit', 'cu spatele']),
    e('A boxa mingea înseamnă a o lovi cu...', null, 'pumnul', ['capul', 'călcâiul', 'palma deschisă']),
    e('🧤 Portarul iese la minge printre colegi. Ce strigă?', 'Portarul iese la minge printre colegi. Ce strigă?', 'A mea!', ['Gol!', 'Fault!', 'Aut!']),
    e('Mingea repusă în joc o trimitem spre...', null, 'un coleg liber', ['mijlocul, în fața porții', 'un adversar']),
    e('Degajarea din mână: mingea o lăsăm să cadă și o lovim cu...', null, 'șiretul', ['pumnul', 'genunchiul', 'palma']),
  ];
}
