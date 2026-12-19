// Științe ale naturii, clasa a IV-a: Părinți și urmași în lumea vie – urmașii sunt de același fel cu părinții;
// asemănări (trăsături: forma corpului, culoarea blănii, a ochilor, forma frunzelor) la animale, plante și oameni;
// deosebiri (urmașii nu sunt identici cu părinții, nici frații între ei); trăsături moștenite și dobândite, intuitiv
// (cele dobândite nu trec la urmași), fără genetică formală. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-parinti-urmasi', titlu: 'Părinți și urmași: asemănări și deosebiri', icon: '🐈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-parinti-urmasi'] };
export const CAPITOLE = ['Pornim', 'Asemănări', 'Deosebiri', 'Moștenit sau dobândit', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 44, c: '#16a34a' });

const INTRO = [
  ob('i1', '🐔', 'găina', 110, 130, 80), sg('i2', 190, 130), ob('i3', '🐥', 'puiul', 260, 130, 70),
  ob('i4', '🌻', 'floarea-soarelui', 380, 130, 80), sg('i5', 460, 130), ob('i6', '🌱', 'plantă nouă', 530, 130, 70),
  et('i7', 'urmașii: viețuitoarele noi care provin de la părinți', 312, 300, '#bbf7d0', 20),
];
const ACELASI_FEL = [
  ob('a1', '🐈', 'pisica', 120, 120, 84), sg('a2', 230, 120), ob('a3', '🐱', 'pisoiul', 330, 120, 74),
  ob('a4', '🍒', 'sâmburele de cireș', 120, 280, 70), sg('a5', 230, 280), ob('a6', '🌳', 'cireșul', 330, 280, 84),
  et('a7', 'același fel', 500, 200, '#fef3c7', 26),
];
const TRASATURI = [
  et('t0', 'Trăsături: semne după care recunoaștem o viețuitoare', 312, 45, '#bbf7d0', 20),
  ...coloanaCuv([['t1', 'forma corpului'], ['t2', 'culoarea blănii sau a penelor'], ['t3', 'culoarea ochilor']], 120, { m: 22, bg: '#f8fafc' }, 70, 170),
  ...coloanaCuv([['t4', 'forma frunzelor'], ['t5', 'culoarea florilor'], ['t6', 'forma fructelor']], 120, { m: 22, bg: '#f8fafc' }, 70, 454),
];
const PISICI = [
  ob('p1', '🐈', 'mama: tărcată cu alb', 170, 85, 80), ob('p2', '🐈‍⬛', 'tatăl: negru', 454, 85, 80),
  ob('p3', '🐱', 'tărcat', 150, 270, 64), ob('p4', '🐱', 'negru', 312, 270, 64), ob('p5', '🐱', 'negru cu alb', 474, 270, 64),
];
const PLANTE = [ob('f1', '🌻', 'planta-mamă', 170, 150, 110), sg('f2', 312, 150), ob('f3', '🌻', 'din semințele ei', 454, 150, 110)];
const OAMENI = [
  ob('o1', '👩', 'mama: ochi căprui', 150, 100, 84), ob('o2', '👨', 'tata: păr creț', 474, 100, 84),
  ob('o3', '🧒', 'copilul: ochi căprui, păr creț', 312, 270, 90),
];
const DOVLECI = [ob('d1', '🎃', 'mic, rotund', 140, 170, 60), ob('d2', '🎃', 'mare', 312, 170, 110), ob('d3', '🎃', 'mijlociu, turtit', 484, 170, 80), et('d4', 'din semințele aceluiași dovleac', 312, 330, '#fef3c7', 20)];
const COLOANE = [
  et('m0', 'moștenite', 170, 45, '#bfdbfe', 26),
  ...coloanaCuv([['m1', 'culoarea ochilor'], ['m2', 'forma urechilor'], ['m3', 'culoarea blănii'], ['m4', 'forma frunzelor']], 120, { m: 22, bg: '#eff6ff' }, 65, 170),
  et('n0', 'dobândite', 454, 45, '#fecdd3', 26),
];
const DOBANDITE = coloanaCuv([['n1', 'o cicatrice'], ['n2', 'mușchi de la sport'], ['n3', 'știe să înoate'], ['n4', 'știe să citească']], 120, { m: 22, bg: '#fff1f2' }, 65, 454);
const CAINE = [ob('c1', '🐕', 'a învățat să aducă mingea', 170, 140, 100), ob('c2', '🎾', '', 262, 95, 40), sg('c3', 360, 140), ob('c4', '🐶', 'puiul: trebuie să învețe', 470, 140, 90)];
const UMBRA = [ob('u1', '🌿', 'la umbră: mică', 140, 150, 60), sg('u2', 260, 150), ob('u3', '🫘', 'semințele ei', 340, 150, 60), sg('u4', 420, 150), ob('u5', '🌿', 'la soare: mare', 520, 150, 110)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. În clasa a treia ai aflat că viețuitoarele au urmași: pui, copii, plante noi. Azi ne uităm atent la ei: cu ce seamănă cu părinții și prin ce se deosebesc?', s: { obiecte: INTRO } },
  { c: 'C', poza: 'gandeste', t: 'Puii seamănă mereu cu părinții lor?' },
  { c: 'B', poza: 'arata', t: 'Hai să cercetăm. Întâi, o regulă sigură: fiecare viețuitoare are urmași de același fel cu ea. Pisica naște pisoi, nu căței. Din sâmburele de cireș crește un cireș, nu un măr.', s: { obiecte: ACELASI_FEL } },

  // Asemănări
  { cap: 1, c: 'B', poza: 'arata', t: 'Urmașii seamănă cu părinții prin multe trăsături. O trăsătură este un semn după care recunoaștem o viețuitoare: forma corpului, culoarea blănii sau a ochilor, forma frunzelor, culoarea florilor.', s: { obiecte: TRASATURI } },
  { c: 'B', poza: 'arata', t: 'Uite o familie de pisici. Mama e tărcată cu alb, iar tatăl e negru. Toți pisoii au mustăți, coadă și urechi ascuțite, ca părinții. Dar blana lor diferă: unul e tărcat, ca mama, altul e negru, ca tatăl.', s: { obiecte: PISICI } },
  { c: 'B', q: { text: 'Ce au toți pisoii la fel ca părinții lor?', var: ['mustăți și coadă', 'aceeași culoare', 'același nume'], corect: 'mustăți și coadă', bine: 'Bravo! Forma corpului, mustățile și coada îi au toți pisoii, ca orice pisică. Culoarea blănii însă diferă de la un pui la altul.', rau: 'Culoarea blănii diferă de la un pisoi la altul. La fel ca părinții au toți forma corpului: mustăți, coadă, urechi ascuțite.' }, s: { obiecte: PISICI } },
  { c: 'B', poza: 'arata', t: 'La plante e la fel. Din semințele de floarea-soarelui cresc tot plante de floarea-soarelui, cu frunze mari și aspre și cu flori galbene, mari, întoarse spre soare.', s: { obiecte: PLANTE } },
  { c: 'B', poza: 'arata', t: 'Și copiii seamănă cu părinții. Un copil poate avea ochii căprui ai mamei și părul creț al tatălui. El primește trăsături de la amândoi părinții, nu doar de la unul.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Ce crește dintr-o sămânță de dovleac?', var: ['un dovleac', 'un pepene', 'un castravete'], corect: 'un dovleac', bine: 'Corect! Urmașii sunt mereu de același fel cu părinții. Din sămânța de dovleac crește o plantă de dovleac.', rau: 'Urmașul e de același fel cu părintele. Din sămânța de dovleac crește tot un dovleac.' } },

  // Deosebiri
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, deosebirile. Urmașii seamănă cu părinții, dar nu sunt identici cu ei. Nici frații nu sunt identici între ei: pisoii aceleiași pisici au blănuri diferite.', s: { obiecte: cu(PISICI, ['p3', 'p4', 'p5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu și sora mea avem aceiași părinți, dar ea are părul blond, iar eu șaten. Cum se poate?' },
  { c: 'B', poza: 'arata', t: 'Se poate foarte bine! Frații primesc trăsături de la aceiași părinți, dar amestecate de fiecare dată altfel. De aceea fiecare viețuitoare e unică, chiar și în aceeași familie.' },
  { c: 'B', poza: 'arata', t: 'Și la plante vedem asta. Semințele din același dovleac dau plante cu dovleci puțin diferiți: unii mai mari, alții mai mici, unii rotunzi, alții turtiți. Toți sunt dovleci, dar nu sunt la fel.', s: { obiecte: DOVLECI } },
  { c: 'B', q: { text: 'Trei pui ies din ouăle aceleiași găini. Cum sunt ei?', var: ['asemănători, nu identici', 'perfect identici', 'deloc asemănători'], corect: 'asemănători, nu identici', bine: 'Bravo! Toți sunt pui de găină și seamănă între ei, dar fiecare are ceva al lui: o pată, o culoare, o mărime.', rau: 'Frații seamănă între ei, pentru că au aceiași părinți, dar nu sunt identici. Fiecare pui e puțin altfel.' } },

  // Moștenit sau dobândit
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele trăsături le primim de la părinți și le avem de la naștere. Ele se numesc trăsături moștenite: culoarea ochilor, forma urechilor, culoarea blănii, forma frunzelor.', s: { obiecte: COLOANE } },
  { c: 'B', poza: 'arata', t: 'Alte trăsături apar în timpul vieții, din ce facem sau din ce ni se întâmplă. Ele se numesc trăsături dobândite: o cicatrice, mușchii întăriți de sport, faptul că știi să înoți sau să citești.', s: { obiecte: [...COLOANE, ...DOBANDITE] } },
  { c: 'B', q: { text: 'Mihai știe să meargă pe bicicletă. Ce fel de trăsătură este aceasta?', var: ['dobândită', 'moștenită'], corect: 'dobândită', bine: 'Bravo! Nimeni nu se naște știind să meargă pe bicicletă. Mihai a învățat, deci trăsătura e dobândită.', rau: 'Mersul pe bicicletă se învață, nu vine de la părinți. Este o trăsătură dobândită.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte: trăsăturile dobândite nu trec la urmași. Câinele care a învățat să aducă mingea nu va avea pui care știu deja asta. Puii lui vor trebui să învețe și ei.', s: { obiecte: CAINE } },
  { c: 'B', poza: 'arata', t: 'La fel la plante. O plantă crescută la umbră rămâne mică. Dacă îi semănăm semințele la soare, cresc plante mari și puternice. Mărimea ei mică era dobândită, din cauza umbrei.', s: { obiecte: UMBRA } },
  { c: 'B', q: { text: 'Un măr are o creangă ruptă de vânt. Merii crescuți din semințele lui vor avea crengi rupte?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Creanga ruptă e o întâmplare din viața mărului, adică o trăsătură dobândită. Ea nu trece la urmași.', rau: 'Creanga s-a rupt din cauza vântului, în timpul vieții. Ce e dobândit nu trece la urmași, deci merii noi vor avea crengi întregi.' } },
  { c: 'B', q: { text: 'Care dintre acestea este o trăsătură moștenită?', var: ['culoarea ochilor', 'o zgârietură', 'știe să înoate'], corect: 'culoarea ochilor', bine: 'Bravo! Culoarea ochilor o primim de la părinți și o avem de la naștere.', rau: 'Zgârietura și înotul apar în timpul vieții, deci sunt dobândite. Culoarea ochilor vine de la părinți: e moștenită.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci culoarea ochilor am primit-o de la părinți, dar cititul l-am învățat la școală!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și încă ceva: unii copii seamănă mult cu părinții, alții mai puțin. E perfect normal. O familie e unită prin grijă și dragoste, nu prin cât de mult seamănă.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce primesc urmașii de la părinți și ce câștigă în timpul vieții.', s: { obiecte: [], card: { titlu: '⭐ Părinți și urmași', randuri: ['Urmașii sunt de același fel cu părinții.', 'Seamănă cu părinții, dar nu sunt identici; nici frații.', 'Moștenite: primite de la părinți, de la naștere.', 'Dobândite: apar în timpul vieții.', 'Trăsăturile dobândite nu trec la urmași.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Urmașii seamănă cu părinții, dar nu sunt identici. Ce e moștenit vine de la părinți; ce e dobândit apare în timpul vieții.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce naște o vacă?', 'un vițel', ['un mânz', 'un miel'], 'Urmașii sunt de același fel cu părinții: vaca naște un vițel.'),
    e('Sunt urmașii identici cu părinții?', 'nu, doar seamănă', ['da, mereu', 'nu seamănă deloc']),
    e('Culoarea blănii unui cățel este o trăsătură...', 'moștenită', ['dobândită'], 'Culoarea blănii vine de la părinți, de la naștere.'),
    e('Care trăsătură este dobândită?', 'o cicatrice', ['culoarea ochilor', 'forma urechilor'], 'Cicatricea apare în timpul vieții, după o rană.'),
    e('Un câine a învățat să dea laba. Știu puii lui asta de la naștere?', 'nu, trebuie să învețe', ['da, o moștenesc'], 'Ce învață un animal este dobândit și nu trece la pui.'),
    e('Din semințele aceluiași dovleac cresc dovleci...', 'asemănători, dar diferiți', ['perfect identici', 'pepeni verzi'], 'Urmașii seamănă între ei, dar fiecare e puțin altfel.'),
  ];
}
