// Limba și literatura română, clasa a IV-a: povestim pe scurt, în scris, o secvență dintr-o poveste sau dintr-un film –
// secvența (o parte cu o singură întâmplare, cu început și sfârșit; la film, scena); ce este important: răspunsurile
// la Cine? Ce? Unde? Când? Cum? De ce?; detaliile le lăsăm deoparte; planul povestirii pe scurt (sursa și cine, unde,
// când; ce s-a întâmplat, în ordine; cum s-a terminat), cu cuvintele noastre, la același timp; vorbele personajelor
// le spunem pe scurt, fără linia de dialog. Merge mai departe de cl3-povestirea-scrisa (acolo povesteam pe larg o
// întâmplare trăită) și de cl3-relatarea (oral). Secvențe originale din desene animate inventate („Pădurea Veselă”,
// „Robotelul Bip”), de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-povestirea-scrisa', titlu: 'Povestim pe scurt o secvență dintr-o poveste sau dintr-un film', icon: '🎬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-povestirea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Secvența', 'Ce este important', 'Scriem pe scurt', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3', ALB = '#bfdbfe';
const lumina = (lista, chei, bg = GALBEN) => cu(lista, chei, { lumina: true, bg });
const DEF = [
  { k: 'film', e: '🎬', x: 200, y: 100, m: 80 },
  { k: 'carte', e: '📖', x: 424, y: 100, m: 80 },
  { k: 'd1', w: 'Secvența: o parte dintr-o poveste sau dintr-un film,', box: true, bg: GALBEN, m: 20, x: 312, y: 230 },
  { k: 'd2', w: 'cu o singură întâmplare, de la început până la sfârșit.', box: true, bg: GALBEN, m: 20, x: 312, y: 290 },
];
const titlu = { k: 'tt', w: 'Pădurea Veselă: plăcinta Marei', x: 312, y: 30, m: 24, c: GALBEN };
const MARA = [titlu, ...coloanaCuv([
  ['m0', 'Sâmbătă dimineață, în poiana din pădure, era un concurs de plăcinte.'],
  ['m1', 'Ursoaica Mara a copt o plăcintă cu mere și scorțișoară.'],
  ['m2', 'Mara purta un șorț cu buline verzi.'],
  ['m3', 'Pe drum, s-a împiedicat de o rădăcină și plăcinta s-a turtit.'],
  ['m4', 'Mara s-a întristat: nu mai avea timp să coacă alta.'],
  ['m5', 'Prietenii ei, iepurii, au ajutat-o s-o decoreze cu fragi.'],
  ['m6', 'Plăcinta a primit premiul pentru cea mai frumoasă plăcintă.'],
], 80, { m: 16 }, 46)];
const INTREBARI = [
  ['cine', 'Cine?', 'Mara și iepurii'],
  ['unde', 'Unde?', 'în poiana din pădure'],
  ['cand', 'Când?', 'sâmbătă dimineață'],
  ['ce', 'Ce?', 'plăcinta s-a turtit'],
  ['cum', 'Cum?', 'decorată cu fragi, premiată'],
  ['dece', 'De ce?', 'Mara s-a împiedicat'],
];
const grila = (cate) => INTREBARI.flatMap(([k, q, r], i) => [
  { k: 'q' + k, w: q, box: true, bg: ALB, m: 22, x: 130, y: 50 + i * 60 },
  ...(i < cate ? [{ k: 'r' + k, w: r, box: true, bg: VERDE, m: 20, x: 400, y: 50 + i * 60 }] : []),
]);
const PLAN = coloanaCuv([
  ['p1', '1. Din ce poveste sau film? Cine, unde, când?'],
  ['p2', '2. Ce s-a întâmplat, în ordine?'],
  ['p3', '3. Cum s-a terminat?'],
], 90, { m: 22, bg: '#e0f2fe' }, 100);
const REZUMAT = [
  { k: 'rt', w: 'Pe scurt', m: 24, x: 312, y: 40, c: GALBEN },
  ...coloanaCuv([
    ['z1', 'În desenul animat Pădurea Veselă, ursoaica Mara a copt'],
    ['z1b', 'o plăcintă pentru concursul din poiană.'],
    ['z2', 'Pe drum s-a împiedicat, iar plăcinta s-a turtit.'],
    ['z3', 'Iepurii au ajutat-o s-o decoreze cu fragi,'],
    ['z3b', 'iar plăcinta a primit premiul pentru cea mai frumoasă.'],
  ], 100, { m: 18, bg: VERDE }, 58),
];
const REPLICA = [
  { k: 'v1', w: '— Te ajutăm noi! au strigat iepurii.', box: true, bg: ROSU, tai: true, m: 22, x: 312, y: 130 },
  { k: 'vs', e: '⬇️', x: 312, y: 200, m: 40 },
  { k: 'v2', w: 'Iepurii s-au oferit s-o ajute.', box: true, bg: VERDE, m: 22, x: 312, y: 270 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să povestim pe scurt, în scris, o secvență dintr-o poveste sau dintr-un film.' },
  { c: 'C', poza: 'gandeste', t: 'Ieri am văzut un desen animat. Dacă îl povestesc tot, durează cât desenul animat!' },
  { c: 'B', poza: 'arata', t: 'De aceea alegem doar o secvență și o povestim pe scurt. Secvența este o parte dintr-o poveste sau dintr-un film, cu o singură întâmplare, de la început până la sfârșit. La film i se mai spune scenă.', s: { obiecte: DEF } },

  // Secvența
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite o secvență din Pădurea Veselă, un desen animat inventat de mine. Citește-o cu atenție.', s: { obiecte: MARA } },
  { c: 'B', poza: 'arata', t: 'Secvența începe în dimineața concursului și se termină la premiere. Ce s-a întâmplat înainte sau după face parte din alte secvențe.', s: { obiecte: lumina(MARA, ['m0', 'm6']) } },
  { c: 'B', q: { text: 'Despre ce întâmplare este secvența?', rostit: null, var: ['plăcinta turtită a Marei', 'șorțul Marei', 'o zi la mare'], corect: 'plăcinta turtită a Marei', bine: 'Bravo! Toată secvența se învârte în jurul plăcintei: cum s-a turtit și cum a fost salvată.', rau: 'Secvența are o singură întâmplare: plăcinta Marei s-a turtit pe drum, iar prietenii au salvat-o.' } },

  // Ce este important
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să povestim pe scurt, căutăm răspunsurile la șase întrebări: cine, unde, când, ce, cum și de ce. Ele ne arată ce este important.', s: { obiecte: grila(0) } },
  { c: 'B', poza: 'arata', t: 'Cine? Mara și prietenii ei, iepurii. Unde? În poiana din pădure. Când? Sâmbătă dimineață. Ce s-a întâmplat? Plăcinta s-a turtit pe drum.', s: { obiecte: grila(4) } },
  { c: 'B', q: { text: 'De ce s-a turtit plăcinta?', rostit: null, var: ['Mara s-a împiedicat', 'a plouat tare', 'a călcat-o un iepure'], corect: 'Mara s-a împiedicat', bine: 'Corect! Mara s-a împiedicat de o rădăcină. Răspunsul la de ce explică întâmplarea.', rau: 'Textul spune că Mara s-a împiedicat de o rădăcină. De aceea s-a turtit plăcinta.' } },
  { c: 'B', poza: 'arata', t: 'Și cum s-a terminat? Iepurii au decorat plăcinta cu fragi, iar ea a primit un premiu. Acum avem tot ce este important.', s: { obiecte: grila(6) } },
  { c: 'B', poza: 'arata', t: 'Restul sunt detalii: lucruri frumoase, dar fără de care întâmplarea se înțelege la fel. Când povestim pe scurt, le lăsăm deoparte.', s: { obiecte: lumina(MARA, 'm2', ROSU) } },
  { c: 'B', q: { text: 'Ce putem lăsa deoparte când povestim pe scurt?', rostit: null, var: ['șorțul cu buline verzi', 'plăcinta s-a turtit', 'iepurii au ajutat-o'], corect: 'șorțul cu buline verzi', bine: 'Bravo! Fără șorț, întâmplarea se înțelege la fel. Este un detaliu.', rau: 'Plăcinta turtită și ajutorul iepurilor sunt chiar întâmplarea. Șorțul cu buline este doar un detaliu.' } },

  // Scriem pe scurt
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum scriem. Prima propoziție spune din ce poveste sau film este secvența, apoi cine, unde și când. Urmează ce s-a întâmplat, în ordine, și cum s-a terminat.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Iată povestirea pe scurt. Este mult mai scurtă decât secvența, dar am păstrat tot ce este important, cu cuvintele mele și la timpul trecut.', s: { obiecte: REZUMAT } },
  { c: 'B', q: { text: 'Cu ce începe povestirea pe scurt a Marei?', rostit: null, var: ['cu numele desenului animat', 'cu un detaliu', 'cu premiul'], corect: 'cu numele desenului animat', bine: 'Corect! Cititorul află întâi de unde este secvența: din desenul animat Pădurea Veselă.', rau: 'Prima propoziție spune sursa: În desenul animat Pădurea Veselă. Așa cititorul știe de unde este secvența.' }, s: { obiecte: lumina(REZUMAT, 'z1') } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă personajele vorbesc? Copiez ce au spus, cu linia de dialog?' },
  { c: 'B', poza: 'arata', t: 'Pe scurt, nu copiem replicile. Spunem doar ideea lor, cu cuvintele noastre. În loc de replica iepurilor, scriem: Iepurii s-au oferit s-o ajute.', s: { obiecte: REPLICA } },
  { c: 'B', q: { text: '— Mi-e frig! a spus vrabia. Cum scriem pe scurt?', rostit: 'Mi-e frig, a spus vrabia. Cum scriem asta pe scurt?', var: ['Vrabia a spus că îi e frig.', 'Mi-e frig! a spus vrabia.'], corect: 'Vrabia a spus că îi e frig.', bine: 'Bravo! Am păstrat ideea, fără linia de dialog. Ne ajută cuvinte ca a spus că.', rau: 'Pe scurt nu copiem replica. Scriem ideea ei: Vrabia a spus că îi e frig.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Gândește-te la o secvență dintr-un desen animat. Spune din ce desen animat este, cine apare, ce s-a întâmplat și cum s-a terminat.' },
  { c: 'C', poza: 'bucuros', t: 'În desenul animat Robotelul Bip, Bip a vrut să ude florile grădinarului. A pus prea multă apă și a inundat straturile. Până la urmă, a săpat un șănțuleț, apa s-a scurs, iar florile s-au salvat.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus sursa, cine, ce și cum s-a terminat, în ordine și la același timp. Și n-ai pierdut timp cu detalii.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim pe scurt o secvență.', s: { obiecte: [], card: { titlu: '⭐ Povestim pe scurt o secvență', randuri: ['Secvența: o parte cu o singură întâmplare.', 'Spun de unde este: din ce poveste sau film.', 'Păstrez ce e important: cine, unde, când, ce, cum, de ce.', 'Las deoparte detaliile și nu copiez replicile.', 'Povestesc în ordine, cu cuvintele mele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe scurt păstrăm doar ce e important: cine, unde, când, ce, cum, de ce.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o secvență?', null, 'o parte dintr-o poveste', ['toată povestea', 'titlul poveștii'], 'Secvența este o parte, cu o singură întâmplare.'),
    e('Ce lăsăm deoparte când povestim pe scurt?', null, 'detaliile', ['personajele', 'finalul']),
    e('Ce întrebare ne ajută să aflăm locul?', null, 'Unde?', ['Cine?', 'De ce?']),
    e('Bunicul a spus: „Vine furtuna!” Cum scriem pe scurt?', 'Bunicul a spus: vine furtuna. Cum scriem asta pe scurt?', 'Bunicul a anunțat furtuna.', ['Vine furtuna, vine!', 'Bunicul are o umbrelă.'], 'Spunem ideea replicii, cu cuvintele noastre.'),
    e('Ce greșeală are: Mara a copt o plăcintă și pleacă la concurs.', null, 'amestecă timpurile', ['nu are greșeli', 'e prea lungă'], 'Păstrăm același timp de la început până la sfârșit.'),
    e('Ce spunem în prima propoziție?', null, 'din ce film sau poveste e', ['ce culoare avea șorțul', 'cum s-a terminat'], 'Cititorul află întâi de unde este secvența.'),
  ];
}
