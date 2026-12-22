// Opțional „Comunicare relațională”, clasa a III-a: Rolul meu în comunitatea școlară;
// relațiile colegiale – simbolizare (eșarfa relațională, pânza clasei). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-rolul-meu-la-scoala', titlu: 'Rolul meu în comunitatea școlară. Relațiile colegiale', icon: '🏫', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-rolul-meu-la-scoala'] };
export const CAPITOLE = ['Pornim', 'Comunitatea școlară', 'Rolul meu', 'Simbolizăm relațiile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const COMUNITATE = [
  { k: 'scoala', e: '🏫', x: 312, y: 170, m: 110 },
  { k: 'elevi', e: '🧒👧', l: 'elevii', x: 110, y: 80, m: 60 },
  { k: 'prof', e: '👩‍🏫', l: 'învățătoarea', x: 312, y: 55, m: 60 },
  { k: 'dir', e: '🧑‍💼', l: 'directorul', x: 514, y: 80, m: 60 },
  { k: 'par', e: '👨‍👩‍👧', l: 'părinții', x: 110, y: 270, m: 60 },
  { k: 'bib', e: '📚', l: 'bibliotecara', x: 312, y: 300, m: 60 },
  { k: 'ingr', e: '🧹', l: 'îngrijitorii', x: 514, y: 270, m: 60 },
];
const ROLURI = coloanaCuv([['elev', '📖 ELEV: învăț, vin pregătit'], ['coleg', '🤝 COLEG: ajut și respect'], ['membru', '🌱 MEMBRU: am grijă de clasă']], 100, { m: 24, bg: '#bfdbfe' }, 80);
const ESARFA = [
  { k: 'c1', e: '🧒', l: 'eu', x: 130, y: 150, m: 100 },
  { k: 'fular', w: '〰〰〰〰〰〰', box: true, bg: '#fecdd3', m: 34, x: 312, y: 150 },
  { k: 'c2', e: '👧', l: 'colega mea', x: 494, y: 150, m: 100 },
  et('cap1', 'capătul meu', 160, 280, '#fde68a', 20),
  et('cap2', 'capătul ei', 464, 280, '#fde68a', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știai că școala ta seamănă cu un mic oraș? Are mulți oameni, fiecare cu treaba lui, și toți lucrează împreună.', s: { obiecte: [{ k: 'sc', e: '🏫', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că la școală suntem doar noi, elevii, și doamna învățătoare.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai sunt mulți alții! Oamenii care învață și lucrează împreună într-o școală formează comunitatea școlară.', s: { obiecte: COMUNITATE } },
  { c: 'B', poza: 'arata', t: 'Elevii învață. Învățătorii și profesorii îi ajută să învețe. Directorul are grijă ca școala să funcționeze bine. Părinții sprijină de acasă.', s: { obiecte: cu(COMUNITATE, ['elevi', 'prof', 'dir', 'par'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bibliotecara ne împrumută cărți, iar îngrijitorii păstrează curățenia. În multe școli mai sunt și o asistentă medicală, un paznic sau o secretară.', s: { obiecte: cu(COMUNITATE, ['bib', 'ingr'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este comunitatea școlară?', var: ['toți cei care învață și lucrează în școală', 'doar elevii din clasa mea', 'doar clădirea școlii'], corect: 'toți cei care învață și lucrează în școală', bine: 'Corect! Elevi, profesori, părinți și toți cei care lucrează acolo.', rau: 'Comunitatea școlară înseamnă oamenii: toți cei care învață și lucrează în școală.' }, s: { obiecte: COMUNITATE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și tu ai un loc în această comunitate. De fapt, ai mai multe roluri deodată.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Ești elev: înveți, îți faci temele și vii pregătit. Ai dreptul să înveți și datoria să te străduiești.', s: { obiecte: cu(ROLURI, 'elev', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ești coleg: îi ajuți pe ceilalți, îi respecți și lucrezi împreună cu ei.', s: { obiecte: cu(ROLURI, 'coleg', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ești membru al clasei: ai grijă de lucrurile comune. Poate ești responsabil cu florile, cu tabla sau cu biblioteca clasei.', s: { obiecte: cu(ROLURI, 'membru', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt responsabil cu florile! Le ud în fiecare luni.' },
  { c: 'B', q: { text: 'Care faptă arată rolul de coleg?', var: ['îl ajut pe Vlad să găsească pagina', 'îmi fac doar treaba mea', 'râd când greșește cineva'], corect: 'îl ajut pe Vlad să găsească pagina', bine: 'Bravo! Un coleg bun ajută și respectă.', rau: 'Rolul de coleg înseamnă ajutor și respect. Îl ajuți pe Vlad.' }, s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Relațiile dintre colegi se numesc relații colegiale. Nu trebuie să fim toți prieteni, dar ne datorăm unii altora respect, politețe și ajutor.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'O relație nu se vede. Ca s-o vedem, o putem simboliza: o arătăm printr-un obiect. Uite o eșarfă întinsă între doi colegi.', s: { obiecte: ESARFA } },
  { c: 'B', poza: 'arata', t: 'Eșarfa este relația dintre ei. Fiecare ține un capăt. Eu am grijă de capătul meu: ce spun, ce fac, cum mă port. Colega mea are grijă de capătul ei.', s: { obiecte: cu(ESARFA, ['cap1', 'cap2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă celălalt nu are grijă de capătul lui?' },
  { c: 'B', poza: 'arata', t: 'Eu pot răspunde doar de capătul meu. Pot să-i spun ce simt și ce aș vrea. Dar nu pot trage eu de ambele capete. Iar dacă relația te doare, vorbește cu un adult de încredere.', s: { obiecte: cu(ESARFA, 'cap1', { lumina: true }) } },
  { c: 'B', q: { text: 'În eșarfa relației, de ce capăt răspund eu?', var: ['de capătul meu', 'de capătul colegului', 'de ambele capete'], corect: 'de capătul meu', bine: 'Perfect! Fiecare răspunde de ce spune și de ce face el.', rau: 'Fiecare ține un capăt. Eu răspund de capătul meu: de vorbele și faptele mele.' }, s: { obiecte: ESARFA } },
  { c: 'B', poza: 'arata', t: 'Și relațiile din toată clasa se pot simboliza. Stați în cerc. Cine are ghemul de ață spune ceva frumos unui coleg, ține firul și îi aruncă ghemul. La final, între voi apare o pânză.', s: { obiecte: [{ k: 'ghem', e: '🧶', x: 312, y: 150, m: 110 }, ...rand([['g1', '🧒'], ['g2', '👧'], ['g3', '👦'], ['g4', '🧒']], 290, { m: 60 })] } },
  { c: 'B', poza: 'arata', t: 'Pânza arată că suntem legați unii de alții. Dacă cineva lasă firul, pânza se strică puțin. Fiecare contează!', s: { obiecte: [{ k: 'panza', e: '🕸️', x: 312, y: 160, m: 140 }] } },
  { c: 'B', q: { text: 'Ce arată pânza de ață făcută în clasă?', var: ['că suntem legați unii de alții', 'că ața e lungă', 'că trebuie să stăm singuri'], corect: 'că suntem legați unii de alții', bine: 'Minunat! Pânza este simbolul relațiilor din clasă.', rau: 'Pânza este un simbol: arată legăturile dintre colegi.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează clasa ta ca un copac. Fiecare frunză este un coleg. Scrie pe frunza ta ce aduci tu clasei: ajutor, glume bune, idei, liniște.', s: { obiecte: [{ k: 'copac', e: '🌳', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Pe frunza mea scriu: aduc idei pentru jocuri!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare are un loc în comunitatea școlară și fiecare contează.', s: { obiecte: [], card: { titlu: '⭐ Eu în școala mea', randuri: ['🏫 Comunitatea școlară: toți cei din școală', '📖 Sunt elev, coleg și membru al clasei', '🧣 Am grijă de capătul meu al relației', '🤝 Colegilor le datorez respect și ajutor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Comunitatea școlară: toți cei din școală. Sunt elev, coleg și membru al clasei. Am grijă de capătul meu al relației.' });
  return [
    e('Cine face parte din comunitatea școlară?', 'elevii, profesorii, părinții și ceilalți', ['doar elevii', 'doar directorul']),
    e('Cine ne împrumută cărți la școală?', 'bibliotecara', ['paznicul', 'colegul de bancă']),
    e('Ca elev, datoria mea este...', 'să mă străduiesc să învăț', ['să lipsesc', 'să deranjez ora']),
    e('Între colegi avem nevoie de...', 'respect și ajutor', ['certuri', 'porecle']),
    e('Să simbolizăm o relație înseamnă...', 'să o arătăm printr-un obiect', ['să o uităm', 'să o rupem']),
    e('În eșarfa relației, eu țin...', 'un capăt', ['ambele capete', 'nimic']),
    e('Răspund de capătul meu adică de...', 'vorbele și faptele mele', ['faptele colegului', 'vremea de afară']),
    e('Pânza de ață din cerc arată...', 'legăturile dintre colegi', ['cât de lungă e ața', 'cine câștigă']),
    e('Să fim colegi buni nu înseamnă neapărat...', 'să fim toți prieteni', ['să ne respectăm', 'să ne ajutăm']),
  ];
}
