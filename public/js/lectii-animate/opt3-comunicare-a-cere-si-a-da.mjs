// Opțional „Comunicare relațională”, clasa a III-a: Cei patru piloni ai unei relații sănătoase – a cere și a da.
// A cere: am nevoie, invit, propun, solicit verbal; a da: cuvinte, cadouri, servicii, îmbrățișări, timp, ajutor. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-a-cere-si-a-da', titlu: 'A cere și a da', icon: '🎁', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-a-cere-si-a-da'] };
export const CAPITOLE = ['Pornim', 'A cere', 'A da', 'Dăm cu grijă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PILONI = [
  et('cere', '🙋 A CERE', 170, 100, '#bfdbfe', 28),
  et('da', '🎁 A DA', 454, 100, '#bbf7d0', 28),
  et('primi', '🤲 A PRIMI', 170, 230, '#fde68a', 28),
  et('refuza', '✋ A REFUZA', 454, 230, '#fecdd3', 28),
];
const CERERI = coloanaCuv([['nevoie', 'Am nevoie de ajutor la problemă.'], ['invit', 'Vrei să ne jucăm împreună?'], ['propun', 'Propun să facem un afiș.'], ['solicit', 'Te rog, îmi împrumuți rigla?']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const DARURI = [
  { k: 'cuv', e: '💬', l: 'cuvinte', x: 110, y: 100, m: 70 },
  { k: 'cad', e: '🎨', l: 'cadouri', x: 312, y: 100, m: 70 },
  { k: 'serv', e: '🧹', l: 'servicii', x: 514, y: 100, m: 70 },
  { k: 'imbr', e: '🤗', l: 'îmbrățișări', x: 110, y: 250, m: 70 },
  { k: 'timp', e: '⏳', l: 'timp', x: 312, y: 250, m: 70 },
  { k: 'ajutor', e: '🤝', l: 'ajutor', x: 514, y: 250, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. O relație sănătoasă, cu un prieten sau cu familia, stă pe patru piloni: a cere, a da, a primi și a refuza.', s: { obiecte: PILONI } },
  { c: 'B', poza: 'arata', t: 'Azi ne ocupăm de primii doi: a cere și a da. Data viitoare îi învățăm pe ceilalți doi.', s: { obiecte: cu(PILONI, ['cere', 'da'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'A cere? Mie mi-e rușine să cer. Aștept să-și dea seama ceilalți de ce am nevoie.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mulți copii, și chiar adulți, fac așa. Dar ceilalți nu ne pot citi gândurile. Dacă nu cerem, s-ar putea să nu primim niciodată. A cere este curajos și firesc.' },
  { c: 'B', poza: 'arata', t: 'Putem cere în mai multe feluri. Pot spune de ce am nevoie: Am nevoie de ajutor la problemă.', s: { obiecte: cu(CERERI, 'nevoie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pot invita: Vrei să ne jucăm împreună? Pot propune: Propun să facem un afiș. Și pot solicita, adică pot ruga: Te rog, îmi împrumuți rigla?', s: { obiecte: cu(CERERI, ['invit', 'propun', 'solicit'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cererea se spune cu voce tare, clar, privind persoana. Nu prin bosumflare și nu prin aluzii.', s: { obiecte: CERERI } },
  { c: 'B', q: { text: 'Vrei să te joci cu Maria. Cum o inviți?', var: ['Maria, vrei să ne jucăm împreună?', 'Stau bosumflat lângă ea.', 'Te joci cu mine, că altfel mă supăr!'], corect: 'Maria, vrei să ne jucăm împreună?', bine: 'Bravo! O invitație clară, prietenoasă, spusă direct.', rau: 'Când invităm, spunem clar, cu voce tare: Vrei să ne jucăm împreună? Fără bosumflare și fără amenințări.' }, s: { obiecte: CERERI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cer, iar celălalt spune nu?' },
  { c: 'B', poza: 'arata', t: 'Are dreptul să spună nu. O cerere nu este un ordin. Poți fi dezamăgit, e firesc. Apoi poți cere altcuiva sau altă dată.' },
  { c: 'B', q: { text: 'Prin ce se deosebește o cerere de un ordin?', var: ['celălalt poate spune nu', 'se strigă mai tare', 'nu au nicio diferență'], corect: 'celălalt poate spune nu', bine: 'Corect! La o cerere, celălalt are dreptul să refuze.', rau: 'Cererea lasă loc pentru nu. Ordinul nu lasă. De aceea cerem, nu poruncim.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, a da. Putem da multe lucruri, nu doar obiecte. Uite șase feluri de daruri.', s: { obiecte: DARURI } },
  { c: 'B', poza: 'arata', t: 'Dăm cuvinte frumoase: o laudă, o mulțumire, o încurajare. Dăm cadouri, iar cele mai frumoase sunt adesea făcute de noi: un desen, o felicitare.', s: { obiecte: cu(DARURI, ['cuv', 'cad'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dăm servicii: facem ceva pentru cineva, cum ar fi să punem masa sau să udăm florile. Dăm îmbrățișări celor dragi.', s: { obiecte: cu(DARURI, ['serv', 'imbr'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dăm timp: ne jucăm cu fratele mai mic sau ascultăm povestea bunicului. Și dăm ajutor, când cineva are nevoie.', s: { obiecte: cu(DARURI, ['timp', 'ajutor'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu nu am bani de cadouri. Atunci nu pot să dau nimic?' },
  { c: 'B', poza: 'arata', t: 'Ba poți să dai foarte mult! Cele mai multe daruri nu costă nimic: o vorbă bună, timpul tău, ajutorul tău, un desen făcut de tine.', s: { obiecte: cu(DARURI, ['cuv', 'timp', 'ajutor'], { lumina: true }) } },
  { c: 'B', q: { text: 'Petreci o după-amiază jucându-te cu bunica. Ce îi dai?', var: ['timp', 'un obiect', 'nimic'], corect: 'timp', bine: 'Perfect! Timpul petrecut împreună este un dar prețios.', rau: 'Când stăm cu cineva și ne jucăm, îi dăm timpul nostru. Și acesta e un dar.' }, s: { obiecte: DARURI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când dăm, avem grijă de celălalt. Înainte de o îmbrățișare, întrebăm: Vrei o îmbrățișare? Nu tuturor le plac îmbrățișările, iar corpul fiecăruia este al lui.', s: { obiecte: cu(DARURI, 'imbr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dăm de bunăvoie, din drag, nu ca să primim ceva în schimb. Prietenia nu se cumpără cu daruri.', s: { obiecte: [et('g1', '💗 dau din drag', 312, 110, '#bbf7d0', 28), et('g2', '🚫 nu dau ca să cumpăr prietenia', 312, 230, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Vrei să-ți îmbrățișezi colega pentru că a câștigat concursul. Ce faci întâi?', var: ['o întreb dacă vrea', 'o îmbrățișez strâns imediat', 'o trag de mână'], corect: 'o întreb dacă vrea', bine: 'Minunat! Întrebăm întâi. Fiecare hotărăște pentru corpul lui.', rau: 'Înainte de o îmbrățișare, întrebăm. Poate colega preferă o felicitare în cuvinte.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: săptămâna darurilor. În fiecare zi, oferă cuiva un alt fel de dar: luni, cuvinte frumoase. Marți, un desen. Miercuri, un ajutor. Joi, timp. Vineri, cere tu ceva de care ai nevoie.', s: { obiecte: coloanaCuv([['l', 'Luni: 💬 cuvinte'], ['ma', 'Marți: 🎨 un desen'], ['mi', 'Miercuri: 🤝 ajutor'], ['j', 'Joi: ⏳ timp'], ['v', 'Vineri: 🙋 cer ce am nevoie']], 50, { m: 22, bg: '#fde68a' }, 62) } },
  { c: 'C', poza: 'bucuros', t: 'Vineri o să-i cer tatei să mă învețe să fac clătite!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cerem clar și dăm din drag.', s: { obiecte: [], card: { titlu: '⭐ A cere și a da', randuri: ['🙋 Cer clar: am nevoie, invit, propun, rog', '✋ Cererea nu e ordin: celălalt poate spune nu', '🎁 Dau cuvinte, cadouri, servicii, timp, ajutor', '🤗 Întreb înainte de o îmbrățișare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cerem clar: am nevoie, invit, propun, rog. Dăm din drag: cuvinte, cadouri, servicii, îmbrățișări, timp, ajutor.' });
  return [
    e('Care sunt cei patru piloni ai unei relații?', 'a cere, a da, a primi, a refuza', ['a striga, a lua, a fugi, a tăcea', 'a mânca, a dormi, a citi, a scrie']),
    e('„Vrei să vii la mine?” este o...', 'invitație', ['ceartă', 'poruncă'], 'Vrei să vii la mine? este o...'),
    e('„Propun să facem un afiș.” Aici eu...', 'propun', ['refuz', 'mă plâng'], 'Propun să facem un afiș. Aici eu...'),
    e('Cum ceri un lucru împrumut?', 'Te rog, îmi dai rigla?', ['Dă-mi rigla acum!', 'Iau rigla fără să întreb.']),
    e('Dacă nu cerem, ceilalți...', 'nu ne pot ghici gândurile', ['știu oricum tot', 'se supără']),
    e('Să pui masa pentru familie este un dar de tip...', 'serviciu', ['cadou cumpărat', 'cuvânt']),
    e('Înainte de o îmbrățișare...', 'întreb dacă celălalt vrea', ['nu întreb pe nimeni', 'strâng tare']),
    e('Dăm daruri...', 'din drag', ['ca să cumpărăm prietenia', 'ca să primim mai mult']),
    e('Cineva refuză cererea ta. Ce faci?', 'accept și cer altă dată', ['îl cert', 'îl forțez']),
  ];
}
