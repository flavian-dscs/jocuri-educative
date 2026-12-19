// Dezvoltare personală, clasa a II-a (varianta Completă): Eu și ceilalți, pe larg – asemănarea și deosebirea (definiții),
// felurile în care ne asemănăm sau ne deosebim (cum arătăm, ce ne place, ce știm să facem, familia, limba și obiceiurile
// de acasă), punctele tari și ce învățăm acum, ce înseamnă unic; exersăm comparând doi copii; capcanele (diferit nu
// înseamnă mai bun sau mai rău, nu există jocuri doar de fete sau doar de băieți, poreclele, familiile diferite, ce faci
// când râde cineva de tine); aplicăm: primim o colegă nouă și ne facem portretul. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-fiecare-e-unic-complet', baza: 'cl2-dp-fiecare-e-unic', titlu: 'Eu și ceilalți: fiecare e unic', icon: '🌈', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-fiecare-e-unic'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const DEFINITII = [
  et('def1', 'Asemănare: ce avem la fel', 312, 45, '#bbf7d0', 24),
  { k: 'tu', e: '🧒', l: 'tu', x: 170, y: 180, m: 100 },
  { k: 'col', e: '🧑', l: 'colegul de bancă', x: 454, y: 180, m: 100 },
];
const FELURI = coloanaCuv([
  ['f1', '👀 cum arătăm'],
  ['f2', '❤️ ce ne place'],
  ['f3', '🛠️ ce știm să facem'],
  ['f4', '🏠 familia'],
  ['f5', '🗣️ limba și obiceiurile de acasă'],
], 60, { m: 22, bg: '#e0f2fe' }, 66);
const PUNCTE = [
  et('ma', '👧 Maia', 160, 50, '#e0f2fe', 24),
  et('ma1', '💪 desenează frumos', 160, 140, '#bbf7d0', 20),
  et('ma2', '🌱 învață să înoate', 160, 220, '#fde68a', 20),
  et('st', '👦 Ștefan', 464, 50, '#e0f2fe', 24),
  et('st1', '💪 numără repede', 464, 140, '#bbf7d0', 20),
  et('st2', '🌱 învață să lege șireturile', 464, 220, '#fde68a', 20),
  et('leg', '💪 punct tare    🌱 învăț acum', 312, 320, '#f8fafc', 20),
];
// Ilinca și Victor: întâi toate cartonașele albe, apoi verde (la fel) și galben (diferit)
const DOI = [
  ['il', '👧 Ilinca', 160, 45, null], ['il1', '8 ani', 160, 115, 1], ['il2', 'poartă ochelari', 160, 175, 0], ['il3', 'îi place fotbalul', 160, 235, 1],
  ['vi', '👦 Victor', 464, 45, null], ['vi1', '8 ani', 464, 115, 1], ['vi2', 'are părul creț', 464, 175, 0], ['vi3', 'îi place fotbalul', 464, 235, 1], ['vi4', 'cântă la vioară', 464, 295, 0],
];
const doi = (colorat) => DOI.map(([k, w, x, y, la]) => et(k, w, x, y, la === null ? '#e0f2fe' : colorat ? (la ? '#bbf7d0' : '#fde68a') : '#f8fafc', la === null ? 24 : 20));
const FAMILII = rand([['fa1', '👨‍👩‍👧'], ['fa2', '👩‍👦'], ['fa3', '👴👵🧒'], ['fa4', '👨‍👧']], 150, { m: 80 });
const PORTRET = coloanaCuv([
  ['po1', 'Mă numesc ...'],
  ['po2', 'Îmi place să ...'],
  ['po3', 'Știu să ...'],
  ['po4', 'Învăț acum să ...'],
], 90, { m: 24, bg: '#fbcfe8' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg prin ce ne asemănăm, prin ce ne deosebim și de ce fiecare dintre noi este unic.', s: { obiecte: [{ k: 'curc', e: '🌈', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori mă compar cu colegii. Unul aleargă mai repede, altul desenează mai frumos. Asta e bine sau rău?', s: { obiecte: rand([['alerg', '🏃', 'aleargă repede'], ['desen', '🎨', 'desenează frumos']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'E firesc să ne comparăm. Contează cum o facem: ca să ne cunoaștem, nu ca să spunem cine e mai bun. Azi învățăm să ne comparăm cu prietenie.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul cuvânt: asemănare. O asemănare este ceva ce avem la fel. De exemplu, tu și colegul de bancă sunteți amândoi în clasa a doua.', s: { obiecte: [...DEFINITII, et('ex1', 'amândoi în clasa a II-a', 312, 320, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea cuvânt: deosebire. O deosebire este ceva ce avem diferit. De exemplu, unul are ochii căprui, iar celălalt are ochii albaștri.', s: { obiecte: [...DEFINITII, et('def2', 'Deosebire: ce avem diferit', 312, 100, '#fde68a', 24), et('ex1', 'ochi căprui și ochi albaștri', 312, 320, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Ne putem asemăna sau deosebi în mai multe feluri. Prin cum arătăm, prin ce ne place și prin ce știm să facem. Dar și prin familie, prin limba sau prin obiceiurile de acasă.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Lui Matei îi place să înoate, iar Irinei îi place să citească. Prin ce se deosebesc?', var: ['prin ce le place', 'prin cum arată', 'prin familie'], corect: 'prin ce le place', bine: 'Corect! Înotul și cititul sunt lucruri care le plac. Aceasta este o deosebire de gusturi.', rau: 'Matei și Irina au gusturi diferite: lui îi place înotul, ei cititul. Se deosebesc prin ce le place.' }, s: { obiecte: cu(FELURI, 'f2', { lumina: true, bg: '#fbcfe8' }) } },
  { c: 'B', poza: 'arata', t: 'Ce știm să facem bine se numește punct tare. Maia desenează frumos și învață acum să înoate. Ștefan numără repede și învață acum să lege șireturile.', s: { obiecte: PUNCTE } },
  { c: 'B', poza: 'arata', t: 'Nimeni nu știe totul și nimeni nu știe nimic. Fiecare are puncte tari și lucruri pe care încă le învață. De aceea ne putem ajuta: cine știe ceva îi arată și celuilalt.', s: { obiecte: cu(PUNCTE, ['ma1', 'st1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un punct tare?', var: ['ce știu să fac bine', 'ce nu-mi place', 'o notă mică'], corect: 'ce știu să fac bine', bine: 'Bravo! Un punct tare este ceva ce știi să faci bine, de exemplu să desenezi sau să numeri repede.', rau: 'Punctul tare este ceva ce știi să faci bine. Maia desenează frumos: acesta e punctul ei tare.' } },
  { c: 'B', poza: 'arata', t: 'Toate acestea împreună te fac unic. Unic înseamnă că nu mai există pe lume încă un om exact ca tine. Nici gemenii nu sunt la fel: au amprente diferite, gânduri și gusturi diferite.', s: { obiecte: [{ k: 'amp', e: '☝️', l: 'amprenta mea', x: 312, y: 140, m: 120 }, { ...et('unic', 'Unic: nimeni nu e exact ca mine.', 312, 320, '#fbcfe8', 24), lumina: true }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Ilinca are opt ani, poartă ochelari și îi place fotbalul. Victor are tot opt ani, are părul creț, îi place fotbalul și cântă la vioară. Găsește asemănările și deosebirile.', s: { obiecte: doi(false) } },
  { c: 'C', poza: 'gandeste', t: 'Asemănări: amândoi au opt ani și amândurora le place fotbalul. Deosebiri: Ilinca poartă ochelari, Victor are părul creț și cântă la vioară.', s: { obiecte: doi(true) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai găsit două asemănări și trei deosebiri. Vezi? Doi oameni pot fi în același timp și asemănători, și diferiți.', s: { obiecte: [...doi(true), et('leg', '🟩 la fel    🟨 diferit', 312, 370, '#f8fafc', 20)] } },
  { c: 'B', q: { text: 'Ce au Ilinca și Victor la fel?', var: ['le place fotbalul', 'poartă ochelari', 'cântă la vioară'], corect: 'le place fotbalul', bine: 'Corect! Amândurora le place fotbalul. Acesta e un lucru care îi apropie: se pot juca împreună.', rau: 'Doar Ilinca poartă ochelari și doar Victor cântă la vioară. La fel au vârsta și dragul de fotbal.' } },
  { c: 'B', poza: 'arata', t: 'Asemănările ne apropie: avem despre ce vorbi și la ce ne juca. Deosebirile ne ajută să învățăm unii de la alții. Victor o poate învăța pe Ilinca un cântec, iar Ilinca îi poate arăta un truc cu mingea.', s: { obiecte: rand([['vio', '🎻', 'un cântec de la Victor'], ['min', '⚽', 'un truc de la Ilinca']], 160, { m: 110 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să credem că diferit înseamnă mai bun sau mai rău. Nu e așa! Ochelarii, părul creț sau un accent nu fac pe nimeni mai bun sau mai rău. Sunt doar deosebiri.', s: { obiecte: [...rand([['ochel', '👓', 'ochelari'], ['cret', '🌀', 'păr creț'], ['accent', '🗣️', 'alt accent']], 120, { m: 80 }), et('nu', 'Diferit nu înseamnă mai bun sau mai rău.', 312, 300, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Un coleg vorbește cu alt accent. Ce este asta?', var: ['doar o deosebire', 'un lucru rău', 'un motiv de râs'], corect: 'doar o deosebire', bine: 'Exact! Accentul arată de unde vine familia lui. E doar o deosebire, iar noi putem afla lucruri noi de la el.', rau: 'Un accent nu e bun sau rău și nu e un motiv de râs. Este doar o deosebire.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: jocuri de fete și jocuri de băieți. De fapt, orice copil poate juca fotbal, poate dansa, poate găti sau poate construi. Alegem după ce ne place, nu după ce spun alții.', s: { obiecte: [...rand([['fot', '⚽'], ['dans', '💃'], ['gat', '🍳'], ['cub', '🧱']], 130, { m: 80 }), et('nu', 'Orice copil poate alege ce îi place.', 312, 300, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Cine poate juca fotbal?', var: ['orice copil', 'doar băieții', 'doar fetele'], corect: 'orice copil', bine: 'Bravo! Jocurile sunt pentru toți copiii cărora le plac.', rau: 'Nu există jocuri doar de băieți sau doar de fete. Orice copil poate juca fotbal, dacă îi place.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: poreclele și glumele despre cum arată cineva sau cum vorbește. Celui care râde i se pare o glumă, dar pe celălalt îl doare. Glumim doar despre lucruri care îi fac pe toți să râdă.', s: { obiecte: [{ k: 'stop', e: '🙅', l: 'fără porecle', x: 312, y: 140, m: 110 }, et('nu', 'O glumă e bună doar dacă râd toți.', 312, 300, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Și familiile sunt diferite. Unii copii trăiesc cu doi părinți, alții cu un părinte, cu bunicii sau într-o familie care i-a adoptat. Unele familii vorbesc acasă altă limbă. Toate sunt familii.', s: { obiecte: [...FAMILII, et('nu', 'Fiecare familie e la fel de prețioasă.', 312, 300, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva râde de mine pentru că sunt altfel?' },
  { c: 'B', poza: 'arata', t: 'Spui calm și clar: Nu-mi place, oprește-te! Apoi te îndepărtezi și spui unui adult de încredere. Nu e vina ta. Nu e nimic greșit în a fi altfel.', s: { obiecte: [...coloanaCuv([['p1', '1. spun calm: Oprește-te!'], ['p2', '2. mă îndepărtez'], ['p3', '3. spun unui adult de încredere']], 80, { m: 22, bg: '#e0f2fe' }, 76), et('nu', 'Nu e vina mea.', 312, 330, '#fbcfe8', 24)] } },
  { c: 'B', q: { text: 'Cineva râde de ochelarii tăi. Ce faci întâi?', var: ['spun calm: Oprește-te!', 'râd și eu', 'îl lovesc'], corect: 'spun calm: Oprește-te!', bine: 'Bravo! Vorbești calm și clar. Dacă nu se oprește, te îndepărtezi și spui unui adult.', rau: 'Nu lovim și nu râdem de noi înșine. Spunem calm: Oprește-te! Apoi, dacă e nevoie, chemăm un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. În clasă vine o colegă nouă, Amira. Familia ei s-a mutat de departe, iar Amira încă învață limba română. Cum o primim?', s: { obiecte: [{ k: 'amira', e: '👧', l: 'Amira, colega nouă', x: 200, y: 160, m: 110 }, { k: 'sc', e: '🏫', l: 'clasa noastră', x: 430, y: 160, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'O salut și îi spun cum mă cheamă. O chem la joc și îi arăt școala. Poate mă învață și pe mine un cuvânt din limba ei!' },
  { c: 'B', q: { text: 'Amira nu înțelege un cuvânt. Ce faci?', var: ['i-l explic cu răbdare', 'râd de ea', 'o las deoparte'], corect: 'i-l explic cu răbdare', bine: 'Foarte frumos! Poți arăta cu mâna sau poți face un desen. Așa Amira învață repede și se simte binevenită.', rau: 'Fiecare învață o limbă nouă pas cu pas. Îi explicăm cu răbdare, cu gesturi sau cu un desen.' } },
  { c: 'B', poza: 'arata', t: 'Și tu îți poți face portretul. Spui cum te numești, ce îți place, ce știi să faci și ce înveți acum. Nimeni nu va avea un portret la fel ca al tău.', s: { obiecte: PORTRET } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să desenez, știu să fac roata și învăț acum să înot. Nimeni nu e exact ca mine!', s: { obiecte: cu(PORTRET, ['po2', 'po3', 'po4'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: suntem asemănători și diferiți în același timp, iar fiecare dintre noi este unic.', s: { obiecte: [], card: { titlu: '⭐ Fiecare e unic', randuri: ['Asemănare: ce avem la fel.', 'Deosebire: ce avem diferit.', 'Diferit nu înseamnă mai bun sau mai rău.', 'Fiecare are puncte tari și lucruri de învățat.', 'Nu râdem de nimeni, ne respectăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asemănarea este ce avem la fel, deosebirea este ce avem diferit. Fiecare om e unic și merită respect.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o asemănare?', null, 'ce avem la fel', ['ce avem diferit', 'o ceartă']),
    b('Unul are ochii verzi, altul ochii căprui. Aceasta este...', null, 'o deosebire', ['o asemănare', 'o greșeală']),
    b('Fiecare om de pe lume este...', null, 'unic', ['la fel ca altul', 'mai bun decât alții'], 'Unic înseamnă că nu mai există încă un om exact ca tine.'),
    // mediu
    e('Lui Dan îi place să citească, iar Mariei să înoate. Se deosebesc prin...', null, 'ce le place', ['cum arată', 'familie'], 'Cititul și înotul sunt lucruri care le plac. Se deosebesc prin gusturi.'),
    e('Andrei desenează foarte frumos. Desenul este pentru el...', null, 'un punct tare', ['o greșeală', 'o deosebire rea'], 'Punctul tare este ceva ce știm să facem bine.'),
    e('Fotbalul este un joc pentru...', null, 'orice copil', ['doar băieți', 'doar fete'], 'Nu există jocuri doar de fete sau doar de băieți. Alegem după ce ne place.'),
    // de gândire
    e('Ana și Bogdan sunt foarte diferiți. Pot fi prieteni?', null, 'da, sigur', ['nu, niciodată', 'doar dacă se schimbă'], 'Deosebirile ne ajută să învățăm unii de la alții. Prietenii nu trebuie să fie la fel.'),
    e('Un coleg nou încă învață limba română. Ce faci?', null, 'îl ajut cu răbdare', ['râd de el', 'îl imit'], 'Îl primim prietenos și îi explicăm cu răbdare, cu gesturi sau cu un desen.'),
  ];
}
