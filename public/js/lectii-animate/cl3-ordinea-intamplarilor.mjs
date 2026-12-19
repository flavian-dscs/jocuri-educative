// Limba și literatura română, clasa a III-a: ordinea întâmplărilor – împărțim textul în fragmente, formulăm
// ideea principală a fiecăruia (o propoziție scurtă), le punem în ordine și obținem planul simplu de idei;
// legătura dintre întâmplări (una o aduce pe alta: pentru că, de aceea) și cuvintele care arată ordinea
// (mai întâi, apoi, între timp, deodată, în cele din urmă). Merge mai departe de cl2-povestirea-textului.
// Text original: „Plăcinta cu mere”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-ordinea-intamplarilor', titlu: 'Ordinea întâmplărilor și planul de idei', icon: '🥧', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-ordinea-intamplarilor'] };
export const CAPITOLE = ['Pornim', 'Ideea principală', 'Planul de idei', 'De ce?', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Plăcinta cu mere', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Duminică dimineață, Ilinca a vrut s-o surprindă pe mama.'],
    ['r1', 'Mai întâi, a amestecat făina, ouăle și merele.'],
    ['r2', 'Apoi a pus tava în cuptor, cu ajutorul tatei.'],
    ['r3', 'Între timp, a ieșit în curte să se joace cu cățelul.'],
    ['r4', 'Deodată, a simțit miros de ars și a fugit în bucătărie.'],
    ['r5', 'Marginile plăcintei se înnegriseră, dar mijlocul era bun.'],
    ['r6', 'În cele din urmă, mama a gustat, a râs și a îmbrățișat-o.'],
  ], 80, { m: 16 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const IDEI = [
  ['i1', 'Ilinca vrea să-i facă o surpriză mamei.'],
  ['i2', 'Fetița pregătește plăcinta.'],
  ['i3', 'Ilinca uită de cuptor.'],
  ['i4', 'Plăcinta se arde pe margini.'],
  ['i5', 'Mama se bucură de surpriză.'],
];
const AMESTEC = [
  { k: 'tit', w: 'Ideile, amestecate', box: true, bg: '#fecaca', m: 22, x: 312, y: 40 },
  ...coloanaCuv([IDEI[3], IDEI[0], IDEI[4], IDEI[2], IDEI[1]], 105, { m: 20 }, 62),
];
const PLAN = [
  { k: 'tit', w: 'Planul simplu de idei', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 40 },
  ...coloanaCuv(IDEI.map(([k, w], i) => [k, `${i + 1}. ${w}`]), 105, { m: 20, bg: '#dcfce7' }, 62),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că o povestire are început, cuprins și încheiere. Azi facem planul de idei al unui text și vedem cum se leagă întâmplările.' },
  { c: 'C', poza: 'gandeste', t: 'Un plan, ca pentru o construcție?' },
  { c: 'B', poza: 'arata', t: 'Chiar așa: scheletul textului! Ascultă: Plăcinta cu mere. Duminică dimineață, Ilinca a vrut s-o surprindă pe mama. Mai întâi, a amestecat făina, ouăle și merele. Apoi a pus tava în cuptor, cu ajutorul tatei. Între timp, a ieșit în curte să se joace cu cățelul. Deodată, a simțit miros de ars și a fugit în bucătărie. Marginile plăcintei se înnegriseră, dar mijlocul era bun. În cele din urmă, mama a gustat, a râs și a îmbrățișat-o.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Vai, plăcinta! Dar bine că mama s-a bucurat oricum.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Textul se împarte în fragmente. Fiecare fragment spune o parte a întâmplării. Pentru fiecare găsim ideea principală: o propoziție scurtă cu ce e cel mai important.', s: { obiecte: lumina('r0') } },
  { c: 'B', poza: 'arata', t: 'Primul rând: Duminică dimineață, Ilinca a vrut s-o surprindă pe mama. Ideea principală: Ilinca vrea să-i facă o surpriză mamei. Nu mai spunem ziua și ora, doar ce e important.', s: { obiecte: [...lumina('r0'), { k: 'id', w: 'Ilinca vrea să-i facă o surpriză mamei.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 385 }] } },
  { c: 'B', q: { text: 'Care este ideea principală a rândurilor doi și trei?', rostit: null, var: ['Fetița pregătește plăcinta.', 'Ilinca se joacă.', 'Mama gustă.'], corect: 'Fetița pregătește plăcinta.', bine: 'Bravo! Amestecă făina și merele, pune tava în cuptor: pregătește plăcinta.', rau: 'Rândurile doi și trei spun cum face plăcinta. Ideea: fetița pregătește plăcinta.' }, s: { obiecte: lumina(['r1', 'r2']) } },
  { c: 'B', q: { text: 'Ce idee se potrivește rândului patru?', rostit: null, var: ['Ilinca uită de cuptor.', 'Mama râde.', 'Plăcinta e gata.'], corect: 'Ilinca uită de cuptor.', bine: 'Corect! Se joacă afară cu cățelul și uită de plăcintă.', rau: 'În rândul patru, Ilinca iese să se joace. Ideea: Ilinca uită de cuptor.' }, s: { obiecte: lumina('r3') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ideile principale, scrise în ordine, formează planul simplu de idei. Dar uite: pe tablă s-au amestecat!', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Care idee vine prima?', rostit: null, var: ['Ilinca vrea o surpriză.', 'Plăcinta se arde.', 'Mama se bucură.'], corect: 'Ilinca vrea o surpriză.', bine: 'Bravo! Totul începe cu dorința Ilincăi de a-i face o surpriză mamei.', rau: 'La început, Ilinca vrea să-i facă o surpriză mamei. De aici pornește totul.' }, s: { obiecte: cu(AMESTEC, 'i1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am pus ideile în ordine! Cu planul acesta pot povesti tot textul.', s: { obiecte: PLAN } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Întâmplările nu stau una lângă alta la întâmplare. Una o aduce pe alta. Pentru că Ilinca s-a jucat afară, a uitat de cuptor. De aceea s-au ars marginile.', s: { obiecte: cu(PLAN, ['i3', 'i4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce s-au ars marginile plăcintei?', rostit: null, var: ['Ilinca s-a jucat afară', 'cuptorul era stricat', 'mama a uitat'], corect: 'Ilinca s-a jucat afară', bine: 'Perfect! O întâmplare a adus-o pe cealaltă.', rau: 'Ilinca s-a jucat în curte și a uitat de cuptor. De aceea s-au ars marginile.' } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și cuvintele care arată ordinea: mai întâi, apoi, între timp, deodată, în cele din urmă. Între timp înseamnă în același timp, cât se cocea plăcinta.', s: { obiecte: lumina(['r1', 'r2', 'r3', 'r4', 'r6']) } },
  { c: 'B', q: { text: 'Ce ne anunță cuvântul deodată?', rostit: null, var: ['ceva neașteptat', 'sfârșitul', 'începutul'], corect: 'ceva neașteptat', bine: 'Bravo! Deodată, Ilinca a simțit miros de ars.', rau: 'Deodată anunță ceva neașteptat: mirosul de ars.' }, s: { obiecte: lumina('r4') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem planul de idei.', s: { obiecte: [], card: { titlu: '⭐ Planul simplu de idei', randuri: ['Împărțim textul în fragmente.', 'Pentru fiecare, scriem ideea principală, pe scurt.', 'Ideile, în ordine, formează planul.', 'O întâmplare o aduce pe alta: pentru că, de aceea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ideea principală spune pe scurt ce e cel mai important dintr-un fragment.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este ideea principală?', null, 'partea cea mai importantă', ['primul cuvânt', 'titlul cărții']),
    e('Ideile principale, scrise în ordine, formează…', 'Ideile principale, scrise în ordine, formează ce?', 'planul de idei', ['titlul', 'dialogul']),
    e('Ce cuvânt anunță ceva neașteptat?', null, 'deodată', ['mai întâi', 'apoi'], 'Deodată anunță o schimbare neașteptată.'),
    e('Pentru că a plouat, meciul s-a amânat. Ce s-a întâmplat întâi?', null, 'a plouat', ['meciul s-a amânat'], 'Ploaia a adus amânarea meciului.'),
    e('Care idee vine ultima în textul Plăcinta cu mere?', null, 'Mama se bucură.', ['Plăcinta se arde.', 'Ilinca uită de cuptor.']),
    e('Ce cuvinte arată sfârșitul unei întâmplări?', null, 'în cele din urmă', ['mai întâi', 'între timp']),
  ];
}
