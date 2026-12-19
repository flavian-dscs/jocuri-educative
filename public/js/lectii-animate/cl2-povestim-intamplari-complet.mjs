// Comunicare în limba română, clasa a II-a (varianta Completă): povestim pe larg o întâmplare trăită (eu am, noi am)
// sau observată (el a, ea a, ei au); verbul arată și când se petrece ceva (ieri am mers, azi merg, mâine voi merge),
// iar întâmplarea povestită s-a petrecut deja, deci folosim verbe ca „am mers, a căzut, au râs” (cerute și de ieri,
// aseară, duminica trecută); planul: început (cine, unde, când), mijloc (deodată…), sfârșit (cum s-a terminat, ce am
// simțit), cu titlu și cuvinte de ordine; capcane: amestecul timpurilor, „și apoi, și apoi”, lucruri inventate sau
// fără legătură. Varianta De bază: cl2-povestim-intamplari. Text original: „Merele fugărețe”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-povestim-intamplari-complet', baza: 'cl2-povestim-intamplari', titlu: 'Povestim întâmplări trăite sau observate', icon: '🧢', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-povestim-intamplari'] };
export const CAPITOLE = ['Pornim', 'Trăită sau observată', 'Timpul verbelor', 'Planul povestirii', 'Capcane', 'Regula'];

const TO = [
  { k: 'ht', w: 'TRĂITĂ', box: true, bg: '#bbf7d0', m: 26, x: 160, y: 60 },
  { k: 'ho', w: 'OBSERVATĂ', box: true, bg: '#bfdbfe', m: 26, x: 464, y: 60 },
  { k: 'pt', w: 'eu am, noi am', m: 20, x: 160, y: 115 },
  { k: 'po', w: 'el a, ea a, ei au', m: 20, x: 464, y: 115 },
  { k: 'et', e: '🙋', x: 160, y: 185, m: 60 },
  { k: 'eo', e: '👀', x: 464, y: 185, m: 60 },
  { k: 't1', w: 'Eu am plantat o lalea.', box: true, m: 19, x: 160, y: 265 },
  { k: 'o1', w: 'Ea a plantat o lalea.', box: true, m: 19, x: 464, y: 265 },
  { k: 't2', w: 'Noi am cântat în cor.', box: true, m: 19, x: 160, y: 335 },
  { k: 'o2', w: 'Ei au cântat în cor.', box: true, m: 19, x: 464, y: 335 },
];
const coloana = (k, x, cap, verb, cand, bg) => [
  { k: `h${k}`, w: cap, box: true, bg, m: 26, x, y: 80 },
  { k: `v${k}`, w: verb, box: true, m: 24, x, y: 200 },
  { k: `c${k}`, w: cand, m: 18, x, y: 290 },
];
const TIMP = [
  ...coloana(1, 120, 'IERI', 'am mers', 's-a întâmplat deja', '#bbf7d0'),
  ...coloana(2, 312, 'AZI', 'merg', 'se întâmplă acum', '#fde68a'),
  ...coloana(3, 504, 'MÂINE', 'voi merge', 'se va întâmpla', '#bfdbfe'),
];
const PLAN = coloanaCuv([
  ['p1', 'Începutul: cine, unde, când?'],
  ['p2', 'Mijlocul: ce s-a întâmplat? deodată…'],
  ['p3', 'Sfârșitul: cum s-a terminat? ce am simțit?'],
], 110, { m: 21, bg: '#fde68a' }, 95);
const MERE = [
  { k: 'tit', w: 'Merele fugărețe', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['m1', 'Joi după-amiază, în autobuz, o bunicuță ducea o sacoșă cu mere.'],
    ['m2', 'Deodată, autobuzul a frânat, iar merele s-au rostogolit pe jos.'],
    ['m3', 'Doi școlari le-au adunat repede, unul câte unul.'],
    ['m4', 'La sfârșit, bunicuța le-a mulțumit și le-a dat câte un măr.'],
    ['m5', 'Școlarii au zâmbit, iar toți din autobuz s-au bucurat.'],
  ], 100, { m: 16 }, 58),
];
const LEG = [
  { k: 'pod', e: '🪨🪨🪨', x: 312, y: 70, m: 50 },
  ...coloanaCuv([['l1', 'mai întâi'], ['l2', 'apoi'], ['l3', 'deodată'], ['l4', 'după aceea'], ['l5', 'la sfârșit']], 140, { m: 24, bg: '#bbf7d0' }, 55),
];
const doua = (a, b, bg = '#bbf7d0') => [
  { k: 'r1', w: a, box: true, tai: true, m: 20, x: 312, y: 130 },
  { k: 'r2', w: b, box: true, bg, m: 20, x: 312, y: 260 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să povestim o întâmplare. Alegem cuvintele potrivite, ca cine ne ascultă să își facă filmul în minte.' },
  { c: 'C', poza: 'gandeste', t: 'Eu povestesc în fiecare seară ce am făcut la școală. Și asta e o povestire?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Ori de câte ori spui cuiva ce s-a întâmplat, povestești. Azi învățăm să o faci clar, în ordine și cu verbele potrivite.', s: { obiecte: [{ k: 'em', e: '🧒💬👨‍👩‍👧', x: 312, y: 180, m: 110 }] } },

  // Trăită sau observată
  { cap: 1, c: 'B', poza: 'arata', t: 'O întâmplare trăită ne are pe noi în ea. Spunem eu am sau noi am. Eu am plantat o lalea. Noi am cântat în cor.', s: { obiecte: cu(TO, ['ht', 'pt', 't1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O întâmplare observată am văzut-o la alții, fără să luăm parte la ea. Spunem el a, ea a, ei au. Ea a plantat o lalea. Ei au cântat în cor.', s: { obiecte: cu(TO, ['ho', 'po', 'o1', 'o2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Noi am construit un om de zăpadă. Ce fel de întâmplare este?', var: ['trăită', 'observată'], corect: 'trăită', bine: 'Corect! Noi am construit înseamnă că ai fost și tu acolo, alături de alții.', rau: 'Noi am construit înseamnă că și tu ai lucrat la omul de zăpadă. Este o întâmplare trăită.' }, s: { obiecte: TO } },
  { c: 'B', q: { text: 'Ce propoziție povestește o întâmplare observată?', var: ['Vecinii au tuns iarba.', 'Am tuns iarba cu tata.', 'Noi am tuns iarba.'], corect: 'Vecinii au tuns iarba.', bine: 'Bravo! Vecinii au lucrat, iar tu doar i-ai văzut.', rau: 'Am tuns și noi am tuns arată că ai lucrat și tu. Vecinii au tuns iarba este o întâmplare observată.' } },

  // Timpul verbelor
  { cap: 2, c: 'B', poza: 'arata', t: 'Verbele spun ce face cineva: aleargă, râde, cade. Dar verbul ne arată și când se petrece ceva. Uite trei zile la rând.', s: { obiecte: TIMP } },
  { c: 'B', poza: 'arata', t: 'Ieri am mers la bunici: s-a întâmplat deja. Azi merg la școală: se întâmplă acum. Mâine voi merge la bazin: se va întâmpla.', s: { obiecte: cu(TIMP, ['v1', 'v2', 'v3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O întâmplare pe care o povestim s-a petrecut deja. De aceea folosim verbe ca: am mers, am văzut, a căzut, au râs. Cuvintele ieri, aseară sau duminica trecută ne cer și ele aceste verbe.', s: { obiecte: cu(TIMP, ['h1', 'v1', 'c1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce spunem corect despre seara trecută?', var: ['Aseară am citit o poveste.', 'Aseară citesc o poveste.', 'Aseară voi citi o poveste.'], corect: 'Aseară am citit o poveste.', bine: 'Bravo! Seara trecută s-a încheiat deja, deci spunem am citit.', rau: 'Aseară înseamnă seara trecută. Spunem: aseară am citit o poveste.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci când povestesc, spun am mers, am văzut, am râs!' },
  { c: 'B', poza: 'arata', t: 'Exact! Și la întâmplarea observată: el a sărit, ea a cântat, ei au plecat. Copiii aleargă în curte se întâmplă acum. Copiii au alergat în curte s-a întâmplat deja.', s: { obiecte: [{ k: 'r1', w: 'Copiii aleargă în curte.', box: true, bg: '#fde68a', m: 22, x: 312, y: 130, l: 'acum' }, { k: 'r2', w: 'Copiii au alergat în curte.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 260, l: 'deja' }] } },
  { c: 'B', q: { text: 'Ce propoziție potrivim pentru o întâmplare de ieri?', var: ['Ana a câștigat concursul.', 'Ana câștigă concursul.', 'Ana va câștiga concursul.'], corect: 'Ana a câștigat concursul.', bine: 'Corect! A câștigat arată că s-a întâmplat deja.', rau: 'Câștigă înseamnă acum, iar va câștiga înseamnă mai târziu. Pentru ieri spunem: a câștigat.' } },

  // Planul povestirii
  { cap: 3, c: 'B', poza: 'arata', t: 'O povestire bună are trei părți. Începutul spune cine, unde și când. Mijlocul spune ce s-a întâmplat, de obicei ceva neașteptat. Sfârșitul spune cum s-a terminat și ce am simțit.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ascultă o întâmplare observată, cu titlul Merele fugărețe. Joi după-amiază, în autobuz, o bunicuță ducea o sacoșă cu mere. Deodată, autobuzul a frânat, iar merele s-au rostogolit pe jos.', s: { obiecte: cu(MERE, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Doi școlari le-au adunat repede, unul câte unul. La sfârșit, bunicuța le-a mulțumit și le-a dat câte un măr. Școlarii au zâmbit, iar toți din autobuz s-au bucurat.', s: { obiecte: cu(MERE, ['m3', 'm4', 'm5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Deodată, autobuzul a frânat. Ce parte a povestirii este?', var: ['mijlocul', 'începutul', 'sfârșitul'], corect: 'mijlocul', bine: 'Bravo! Deodată aduce partea neașteptată, adică mijlocul povestirii.', rau: 'Începutul ne spune cine, unde și când. Deodată aduce ceva neașteptat: este mijlocul.' }, s: { obiecte: MERE } },
  { c: 'B', poza: 'arata', t: 'Legăm întâmplările cu cuvinte de ordine: mai întâi, apoi, deodată, după aceea, la sfârșit. Sunt ca pietrele pe care trecem un pârâu, una după alta.', s: { obiecte: LEG } },
  { c: 'C', poza: 'bucuros', t: 'Pot să povestesc eu? Sâmbătă, eu și tata am făcut un zmeu în curte. Deodată, vântul îl ridică sus de tot! La sfârșit, am râs amândoi.', s: { obiecte: [{ k: 'em', e: '🪁👨‍👧', x: 312, y: 180, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Foarte frumos! Ai spus când, unde și cine, iar deodată anunță mijlocul. Un singur verb a scăpat: ridică. Spunem: vântul l-a ridicat, pentru că s-a întâmplat deja.', s: { obiecte: doua('Deodată, vântul îl ridică.', 'Deodată, vântul l-a ridicat.') } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: amestecăm timpurile. Ascultă: Ieri am mers în parc și văd o veveriță. Nu sună bine! Corect este: Ieri am mers în parc și am văzut o veveriță.', s: { obiecte: doua('Ieri am mers în parc și văd o veveriță.', 'Ieri am mers în parc și am văzut o veveriță.') } },
  { c: 'B', q: { text: 'Duminică am mers la circ și râd mult. Ce verb repară propoziția?', var: ['am râs', 'râd', 'voi râde'], corect: 'am râs', bine: 'Bravo! Duminica a trecut, deci spunem am râs, la fel ca am mers.', rau: 'Prima parte spune am mers. Ca să se potrivească, spunem și am râs.' }, s: { obiecte: [{ k: 'em', e: '🎪', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: și apoi, și apoi, și apoi. Când repetăm mereu aceleași cuvinte, povestirea devine plictisitoare. Le schimbăm între ele: mai întâi, după aceea, la sfârșit.', s: { obiecte: doua('și apoi… și apoi… și apoi…', 'mai întâi… după aceea… la sfârșit…') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lucruri inventate sau fără legătură. Când povestim ceva adevărat, spunem doar ce s-a petrecut. Nu adăugăm că merele au început să vorbească!', s: { obiecte: [{ k: 'em', e: '🍎💬', x: 312, y: 130, m: 100 }, { k: 'r1', w: 'Merele au început să vorbească.', box: true, tai: true, m: 22, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ce propoziție NU se potrivește în Merele fugărețe?', rostit: 'Ce propoziție nu se potrivește în povestirea Merele fugărețe?', var: ['Merele au dansat pe scaune.', 'Un măr a ajuns sub scaun.', 'Școlarii s-au aplecat.'], corect: 'Merele au dansat pe scaune.', bine: 'Corect! Merele nu dansează: asta ar fi o invenție, nu o întâmplare adevărată.', rau: 'Un măr sub scaun și școlarii aplecați se potrivesc. Merele care dansează sunt o invenție.' }, s: { obiecte: MERE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face o povestire bună, trăită sau observată.', s: { obiecte: [], card: { titlu: '⭐ Povestim întâmplări', randuri: ['Trăită: eu am, noi am. Observată: el a, ea a, ei au.', 'S-a întâmplat deja: am mers, a căzut, au râs.', 'Început, mijloc, sfârșit și un titlu potrivit.', 'Cuvinte de ordine: mai întâi, apoi, deodată, la sfârșit.', 'Doar lucruri adevărate și legate de întâmplare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Povestim în ordine, cu verbe care arată că întâmplarea s-a petrecut deja.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce întâmplare ai trăit chiar tu?', null, 'Noi am cules cireșe.', ['Ei au cules cireșe.', 'Ea a cules cireșe.'], 'Trăită: eu am, noi am.'),
    b('Ce verb arată că ceva s-a întâmplat deja?', null, 'am desenat', ['desenez', 'voi desena']),
    b('Ce aflăm din începutul povestirii?', null, 'cine, unde, când', ['cum s-a terminat', 'ce am simțit']),
    // mediu
    e('Ce verb se potrivește după: Ieri, pisica…?', 'Ce verb se potrivește după cuvintele: ieri, pisica?', 'a sărit pe dulap', ['sare pe dulap', 'va sări pe dulap'], 'Ieri a trecut, deci întâmplarea s-a petrecut deja.'),
    e('Ce cuvinte arată ordinea întâmplărilor?', null, 'mai întâi, apoi', ['ieri, aseară', 'mare, frumos']),
    e('Care propoziție este spusă corect?', null, 'Am căzut și m-am ridicat.', ['Am căzut și mă ridic.', 'Cad și m-am ridicat.'], 'Nu amestecăm timpurile: am căzut, m-am ridicat.'),
    // de gândire
    e('Mâine voi merge la teatru. Poți să povestești deja întâmplarea?', null, 'nu, încă nu', ['da, deja'], 'Povestim doar ce s-a întâmplat deja.'),
    e('Ieri, la bunici, am ieșit în grădină. Deodată, a început o ploaie mare. Ce parte lipsește?', null, 'sfârșitul', ['începutul', 'mijlocul'], 'Nu aflăm cum s-a terminat întâmplarea.'),
  ];
}
