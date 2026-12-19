// Muzică și mișcare, clasa a III-a: Folclorul copiilor (frământări de limbă: Capra calcă piatra; cântece de leagăn: nani, nani),
// colinde cu refren (Trei păstori: Raza soarelui, floarea soarelui; Domn, Domn să-nălțăm), ceata de colindători și vătaful;
// urăturile de Anul Nou: Plugușorul (Aho, aho, copii și frați; buhaiul, clopoțeii, bicele) și Sorcova. Colindatul doar cu un adult.
// Doar titluri și începuturi populare. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-folclor-colinde', titlu: 'Frământări, colinde cu refren și urături', icon: '🔔', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-folclor-colinde'] };
export const CAPITOLE = ['Pornim', 'Folclorul copiilor', 'Colinde cu refren', 'Urături', 'Regula'];

const VERS = '#fde68a';
const REF = '#bfdbfe';

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Am deschis de multe ori lada cu comori a folclorului. Azi găsim în ea frământări de limbă, cântece de leagăn, colinde cu refren și urături.', s: { obiecte: [{ k: 'lada', e: '🧰', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt frământările de limbă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt versuri populare greu de rostit repede, care ne antrenează limba. Una veche spune: Capra calcă piatra, piatra crapă-n patru. Încearcă s-o spui de trei ori, tot mai repede!', s: { obiecte: [{ k: 'capra', e: '🐐', m: 90, x: 312, y: 110 }], creta: ['Capra calcă piatra,', 'piatra crapă-n patru!'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Cântecele de leagăn sunt și ele populare. Mamele și bunicile le cântau rar și încet, legănând copilul. Multe încep cu cuvintele nani, nani, puiul mamei.', s: { creta: [], obiecte: [{ k: 'leagan', e: '👶', m: 100, x: 312, y: 150 }, { k: 'nani', w: 'nani, nani...', m: 34, c: '#fde68a', x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Cum se cântă un cântec de leagăn?', var: ['rar și încet', 'repede și tare', 'strigat'], corect: 'rar și încet', bine: 'Corect! Rar și încet, ca să adoarmă copilul.', rau: 'Cântecul de leagăn se cântă rar și încet, legănat.' } },
  { c: 'B', poza: 'arata', t: 'Folclorul copiilor are multe feluri: numărători, jocuri cu cântec, frământări de limbă, cântece de leagăn. Nu au un autor cunoscut și s-au păstrat din gură în gură, de la bunici la nepoți.', s: { obiecte: rand([['f1', '👉', 'numărători'], ['f2', '⭕', 'jocuri'], ['f3', '👅', 'frământări'], ['f4', '🌙', 'de leagăn']], 170, { m: 70 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colindele sunt cântece de Crăciun. Multe au, după fiecare vers, un rând care se repetă, ca un refren. În colindul Trei păstori se repetă: Raza soarelui, floarea soarelui.', s: { obiecte: coloanaCuv([['v1', 'Trei păstori se întâlniră,'], ['r1', 'Raza soarelui, floarea soarelui,'], ['v2', 'Și așa se sfătuiră:'], ['r2', 'Raza soarelui, floarea soarelui.']], 80, { m: 24 }, 75).map((o) => ({ ...o, bg: o.k[0] === 'v' ? VERS : REF })) } },
  { c: 'C', poza: 'bucuros', t: 'E ca la cântecele noastre cu strofă și refren!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și în colindul vechi Domn, Domn să-nălțăm, cuvintele din titlu se repetă printre versuri. Colindele mari se cântă rar și solemn, cu toți colindătorii deodată.' },
  { c: 'B', q: { text: 'În colindul Trei păstori, ce se repetă după fiecare vers?', var: ['raza soarelui', 'trei păstori', 'o stea'], corect: 'raza soarelui', bine: 'Corect! Raza soarelui, floarea soarelui, după fiecare vers.', rau: 'După fiecare vers se repetă: Raza soarelui, floarea soarelui.' } },
  { c: 'B', poza: 'arata', t: 'În multe sate, colindătorii merg în cete, adică în grupuri, conduse de un vătaf. Ei cântă la ferestre, iar gazdele îi primesc cu colaci, nuci și mere.', s: { obiecte: rand([['ceata', '🧑‍🤝‍🧑', 'ceata'], ['casa', '🏠', 'gazdele'], ['colac', '🥨', 'colaci']], 170, { m: 80 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'De Anul Nou mergem cu urături. Urătura nu se cântă, se spune tare și ritmat, aproape strigat. Cea mai cunoscută este Plugușorul, care pornește așa: Aho, aho, copii și frați!', s: { obiecte: [{ k: 'clopot', e: '🔔', m: 90, x: 312, y: 110 }], creta: ['Aho, aho, copii și frați!'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Plugușorul e însoțit de clopoței, de pocnete de bici și de buhai, un instrument popular care mugește ca un bou. După fiecare strofă, toți strigă: Hăi, hăi!', s: { obiecte: rand([['clop', '🔔', 'clopoței'], ['bici', '〰️', 'bici'], ['buhai', '🐂', 'buhai']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci colindul se cântă, iar urătura se spune ritmat, ca o strigătură?' },
  { c: 'B', q: { text: 'Cum se spune Plugușorul?', var: ['tare și ritmat', 'cântat rar', 'în șoaptă'], corect: 'tare și ritmat', bine: 'Corect! Urătura se spune tare și ritmat, nu se cântă.', rau: 'Plugușorul e o urătură: se spune tare și ritmat, aproape strigat.' } },
  { c: 'B', poza: 'arata', t: 'Pe întâi ianuarie, dimineața, copiii merg cu Sorcova, o crenguță împodobită cu flori colorate. Ating ușor gazdele cu ea și le urează: Sorcova, vesela, să trăiți, să înfloriți!', s: { creta: [], obiecte: [{ k: 'sorcova', e: '💐', m: 110, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Ce instrument popular mugește în Plugușor?', var: ['buhaiul', 'naiul', 'țambalul'], corect: 'buhaiul', bine: 'Bravo! Buhaiul mugește ca un bou care trage plugul.', rau: 'Instrumentul care mugește este buhaiul.' } },
  { c: 'B', poza: 'arata', t: 'Când mergi la colindat sau cu urătura, mergi doar împreună cu un adult și doar la casele cunoscute. Așa bucuria rămâne bucurie pentru toți.', s: { obiecte: rand([['ad', '🤝', 'cu un adult'], ['cas', '🏡', 'case cunoscute']], 170, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: folclorul e comoara tuturor. Colindele se cântă, urăturile se spun ritmat, iar noi le dăm mai departe.', s: { obiecte: [], card: { titlu: '⭐ Comori populare', randuri: ['Folclorul copiilor: numărători, jocuri, frământări de limbă', 'Cântecul de leagăn: rar și încet', 'Colindele: cântate, adesea cu refren', 'Urăturile: spuse tare și ritmat, ca Plugușorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Colindele se cântă, urăturile se spun ritmat. Frământările de limbă ne antrenează limba. Folclorul nu are un autor cunoscut.' });
  return [
    e('Capra calcă piatra este...', null, 'o frământare de limbă', ['un colind', 'o urătură']),
    e('Plugușorul se spune...', null, 'de Anul Nou', ['de Paști', 'vara']),
    e('Raza soarelui, floarea soarelui se repetă în colindul...', null, 'Trei păstori', ['Plugușorul', 'Sorcova']),
    e('Urătura se deosebește de colind pentru că...', null, 'se spune ritmat', ['se cântă rar', 'se spune în șoaptă']),
    e('Cântecele populare au un autor cunoscut?', null, 'nu', ['da']),
    e('Un grup de colindători se numește...', null, 'ceată', ['orchestră', 'clasă']),
  ];
}
