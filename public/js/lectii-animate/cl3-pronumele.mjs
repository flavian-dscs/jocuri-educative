// Limba și literatura română, clasa a III-a: pronumele personal – ține locul unui substantiv (Ioana → ea, colegii → ei,
// florile → ele); cele trei persoane (cine vorbește: eu, noi; cu cine vorbim: tu, voi; despre cine vorbim: el, ea,
// ei, ele) la singular și plural; ei pentru un grup amestecat; verbul se potrivește cu pronumele (eu citesc,
// voi citiți); îl folosim ca să nu repetăm, dar doar când e clar despre cine e vorba. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-pronumele', titlu: 'Pronumele personal: eu, tu, el, ea, noi, voi, ei, ele', icon: '🙋', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-pronumele-personal'] };
export const CAPITOLE = ['Pornim', 'Ține locul', 'Cele trei persoane', 'Se potrivește', 'Regula'];

const INLOCUIRE = [
  { k: 'x1', w: 'Ioana are un cățel. Ioana îl plimbă.', box: true, m: 24, x: 312, y: 140 },
  { k: 'x2', w: 'Ioana are un cățel. Ea îl plimbă.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 260 },
];
// substantiv → pronume, pe două coloane
const perechi = (lista) => lista.flatMap(([a, b], i) => [
  { k: `a${i}`, w: a, box: true, m: 26, x: 200, y: 70 + i * 80 },
  { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 340, y: 70 + i * 80 },
  { k: `b${i}`, w: b, box: true, bg: '#fde68a', m: 30, x: 450, y: 70 + i * 80 },
]);
const LOC = perechi([['Ioana', 'ea'], ['Andrei', 'el'], ['colegii', 'ei'], ['florile', 'ele']]);
// tabelul persoanelor: persoana, singular, plural
const PERSOANE = (lumina) => [
  { k: 'h1', w: 'singular', m: 22, c: '#fde68a', x: 360, y: 45 },
  { k: 'h2', w: 'plural', m: 22, c: '#fde68a', x: 530, y: 45 },
  ...[['p1', 'I: cine vorbește', 'eu', 'noi'], ['p2', 'a II-a: cu cine vorbim', 'tu', 'voi'], ['p3', 'a III-a: despre cine vorbim', 'el, ea', 'ei, ele']].flatMap(([k, w, s, p], i) => [
    { k, w, box: true, bg: '#bfdbfe', m: 15, x: 150, y: 130 + i * 95, lumina: lumina === k },
    { k: `${k}s`, w: s, box: true, m: 26, x: 360, y: 130 + i * 95, lumina: lumina === k },
    { k: `${k}p`, w: p, box: true, m: 26, x: 530, y: 130 + i * 95, lumina: lumina === k },
  ]),
];
const VERB = [
  ...[['eu', 'citesc'], ['tu', 'citești'], ['el, ea', 'citește']].flatMap(([p, v], i) => [
    { k: `vp${i}`, w: p, box: true, bg: '#fde68a', m: 22, x: 90, y: 90 + i * 100 },
    { k: `vv${i}`, w: v, box: true, bg: '#bbf7d0', m: 22, x: 220, y: 90 + i * 100 },
  ]),
  ...[['noi', 'citim'], ['voi', 'citiți'], ['ei, ele', 'citesc']].flatMap(([p, v], i) => [
    { k: `wp${i}`, w: p, box: true, bg: '#fde68a', m: 22, x: 400, y: 90 + i * 100 },
    { k: `wv${i}`, w: v, box: true, bg: '#bbf7d0', m: 22, x: 530, y: 90 + i * 100 },
  ]),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem niște cuvinte mici, dar foarte harnice. Ele țin locul altor cuvinte, ca niște înlocuitori la meci.' },
  { c: 'C', poza: 'gandeste', t: 'Când scriu despre Ioana, scriu Ioana, Ioana și iar Ioana. Se repetă mult!' },
  { c: 'B', poza: 'bucuros', t: 'Tocmai de asta avem nevoie de ele! În loc să scriem Ioana a doua oară, scriem ea. Ioana are un cățel. Ea îl plimbă.', s: { obiecte: [...cu(INLOCUIRE, 'x1', { tai: true })] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvântul care ține locul unui substantiv se numește pronume. Pronumele personal ține locul unei persoane, al unui animal sau al unui lucru: Ioana, ea. Andrei, el. Colegii, ei. Florile, ele.', s: { obiecte: LOC } },
  { c: 'B', q: { text: 'Ce pronume ține locul lui „bunicul”?', rostit: 'Ce pronume ține locul cuvântului bunicul?', var: ['el', 'ea', 'ele'], corect: 'el', bine: 'Bravo! Bunicul, el.', rau: 'Despre bunicul spunem el.' }, s: { obiecte: [{ k: 'em', e: '👴', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce pronume ține locul grupului „Mihai și Ana”?', rostit: 'Ce pronume ține locul grupului Mihai și Ana?', var: ['ei', 'ele', 'el'], corect: 'ei', bine: 'Corect! Când în grup e măcar un băiat, spunem ei.', rau: 'Pentru un grup amestecat, de băieți și fete, spunem ei. Ele folosim doar pentru fete.' }, s: { obiecte: [{ k: 'em', e: '👦👧', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pronumele personale au trei persoane. Persoana întâi este cine vorbește: eu, noi. Persoana a doua, cu cine vorbim: tu, voi. Persoana a treia, despre cine vorbim: el, ea, ei, ele.', s: { obiecte: PERSOANE() } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum le folosim. Eu îți spun ție: Tu ai desenat frumos! Iar despre colegul de alături spun: El a scris o poezie. Și despre toată clasa: Noi am câștigat concursul!', s: { obiecte: [{ k: 'em', e: '🧒💬🧒', x: 312, y: 110, m: 90 }, ...coloanaCuv([['f1', 'Tu ai desenat frumos!'], ['f2', 'El a scris o poezie.'], ['f3', 'Noi am câștigat concursul!']], 200, { m: 22, bg: '#fde68a' }, 65)] } },
  { c: 'B', q: { text: 'Pronumele „noi” este de persoana…', rostit: 'Pronumele noi este de persoana întâi, a doua sau a treia?', var: ['întâi', 'a doua', 'a treia'], corect: 'întâi', bine: 'Bravo! Noi înseamnă eu împreună cu alții: persoana întâi, plural.', rau: 'Noi înseamnă eu și alții, cei care vorbesc. Este persoana întâi.' }, s: { obiecte: PERSOANE('p1') } },
  { c: 'B', q: { text: 'Vorbești cu Dan și cu sora lui. Ce pronume folosești?', var: ['voi', 'noi', 'ei'], corect: 'voi', bine: 'Perfect! Vorbim cu mai mulți: voi, persoana a doua, plural.', rau: 'Când vorbim cu mai mulți, le spunem voi.' }, s: { obiecte: PERSOANE('p2') } },
  { c: 'C', poza: 'gandeste', t: 'Iar dacă eu și Dan mergem împreună undeva, spun: noi mergem!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Verbul se potrivește cu pronumele. Eu citesc, tu citești, el citește. Noi citim, voi citiți, ei citesc.', s: { obiecte: VERB } },
  { c: 'B', q: { text: 'Voi … o poezie la serbare.', rostit: 'Ce cuvânt se potrivește? Voi, ceva, o poezie la serbare.', var: ['recitați', 'recităm', 'recită'], corect: 'recitați', bine: 'Corect! Voi recitați, noi recităm, el recită.', rau: 'Cu voi spunem: voi recitați.' }, s: { obiecte: [{ k: 'em', e: '🎤📜', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pronumele ne ajută să nu repetăm, dar cititorul trebuie să știe mereu despre cine e vorba. Ana și Maria s-au întâlnit. Ea i-a dat o carte. Cine cui? Nu e clar! Scriem mai bine: Ana i-a dat Mariei o carte.', s: { obiecte: [{ k: 'x1', w: 'Ea i-a dat o carte. (Cine? Cui?)', box: true, tai: true, m: 22, x: 312, y: 140 }, { k: 'x2', w: 'Ana i-a dat Mariei o carte.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 260 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Folosesc pronumele când e clar despre cine vorbesc.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pronumele personal.', s: { obiecte: [], card: { titlu: '⭐ Pronumele personal', randuri: ['Ține locul unui substantiv: Ioana, ea; colegii, ei.', 'Eu, noi: cine vorbește. Tu, voi: cu cine vorbim. El, ea, ei, ele: despre cine vorbim.', 'Ei: băieți sau un grup amestecat. Ele: doar fete, ori lucruri ca florile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pronumele personal ține locul unui substantiv: el, ea, ei, ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce pronume ține locul lui „mama”?', 'Ce pronume ține locul cuvântului mama?', 'ea', ['el', 'ei']),
    e('Ce pronume ține locul lui „păsările”?', 'Ce pronume ține locul cuvântului păsările?', 'ele', ['ei', 'el']),
    e('Ce pronume ține locul lui „Radu și Elena”?', 'Ce pronume ține locul grupului Radu și Elena?', 'ei', ['ele', 'ea'], 'Pentru un grup amestecat spunem ei.'),
    e('Cine vorbește spune…', 'Ce pronume folosește cel care vorbește despre sine?', 'eu', ['tu', 'el']),
    e('Noi … la școală.', 'Ce cuvânt se potrivește? Noi, ceva, la școală.', 'mergem', ['merge', 'mergeți']),
    e('„Tu” este de persoana…', 'Pronumele tu este de persoana întâi, a doua sau a treia?', 'a doua', ['întâi', 'a treia']),
  ];
}
