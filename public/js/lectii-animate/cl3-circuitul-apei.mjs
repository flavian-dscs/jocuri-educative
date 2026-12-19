// Științe ale naturii, clasa a III-a: Stările apei (solidă, lichidă, gazoasă) și trecerile dintre ele (topire, solidificare, evaporare, condensare; zero și o sută de grade), apoi circuitul apei în natură (evaporare, nori, precipitații, scurgere, infiltrare) și experimentul cu punga pe geam. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-circuitul-apei', titlu: 'Stările apei și circuitul apei în natură', icon: '🔄', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-circuitul-apei'] };
export const CAPITOLE = ['Pornim', 'Stările apei', 'Treceri', 'Circuitul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const STARI = [
  { k: 'sg', e: '🧊', l: 'solidă', x: 110, y: 110, m: 90 },
  { k: 'sl', e: '💧', l: 'lichidă', x: 312, y: 110, m: 90 },
  { k: 'sv', e: '♨️', l: 'gazoasă: vapori', x: 514, y: 110, m: 90 },
];
const TRECERI = [
  ...STARI,
  et('t1', 'topire →', 211, 230, '#fecdd3'), et('t2', '← solidificare', 211, 300, '#bfdbfe'),
  et('t3', 'evaporare →', 413, 230, '#fecdd3'), et('t4', '← condensare', 413, 300, '#bfdbfe'),
];
const GRADE = [et('g1', 'îngheață la 0 °C', 170, 300, '#bfdbfe', 26), et('g2', 'fierbe la 100 °C', 454, 300, '#fecdd3', 26)];
// circuitul apei: soarele, marea, norii, ploaia, muntele, râul
const CIRCUIT = [
  { k: 'cs', e: '☀️', x: 70, y: 60, m: 70 },
  { k: 'cm', e: '🌊', l: 'marea', x: 140, y: 340, m: 70 },
  et('c1', '1. evaporare ↑', 140, 220, '#fecdd3'),
  { k: 'cn', e: '☁️', l: 'norii', x: 330, y: 70, m: 80 },
  et('c2', '2. condensare: nori', 330, 150, '#e5e7eb'),
  { k: 'cp', e: '🌧️', x: 500, y: 90, m: 70 },
  et('c3', '3. precipitații ↓', 500, 190, '#bfdbfe'),
  { k: 'cr', e: '🏞️', l: 'râul', x: 480, y: 330, m: 70 },
  et('c4', '4. ← râul duce apa în mare', 310, 270, '#bbf7d0'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Picătura de apă din paharul tău a fost poate, cândva, fulg de zăpadă, nor sau val în ocean. Azi aflăm cum călătorește apa.' },
  { c: 'C', poza: 'gandeste', t: 'Cum poate o picătură să fie și nor, și zăpadă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că apa poate exista în trei stări. Solidă, ca gheața și zăpada, care își păstrează forma. Lichidă, ca apa din pahar, care curge și ia forma vasului. Și gazoasă, ca vaporii de apă, pe care nici nu îi vedem.', s: { obiecte: STARI } },
  { c: 'B', q: { text: 'În ce stare este apa din țurțure?', var: ['solidă', 'lichidă', 'gazoasă'], corect: 'solidă', bine: 'Bravo! Țurțurele e gheață, deci apă în stare solidă.', rau: 'Țurțurele e tare și își păstrează forma: e apă în stare solidă.' }, s: { obiecte: [{ k: 'tu', e: '🧊', l: 'țurțure', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apa trece dintr-o stare în alta când se încălzește sau se răcește. Gheața se topește la căldură: aceasta este topirea. Apa îngheață la frig: aceasta este solidificarea.', s: { obiecte: TRECERI.filter((o) => !['t3', 't4'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Apa lichidă se transformă în vapori: aceasta este evaporarea. Vaporii se răcesc și redevin picături: aceasta este condensarea.', s: { obiecte: TRECERI } },
  { c: 'B', poza: 'arata', t: 'Apa curată îngheață la zero grade și fierbe la o sută de grade. Dar apa se evaporă și fără să fiarbă. Rufele ude, întinse la soare, se usucă: apa din ele s-a evaporat încet.', s: { obiecte: [...STARI, ...GRADE] } },
  { c: 'C', poza: 'gandeste', t: 'Și picăturile de pe oglindă, după ce fac duș? De unde apar?' },
  { c: 'B', poza: 'arata', t: 'Acolo vezi condensarea! Vaporii calzi din baie ating oglinda rece, se răcesc și devin picături mici. La fel apare roua dimineața pe iarbă și picăturile pe un pahar cu apă rece.', s: { obiecte: cu(TRECERI, ['t4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește trecerea apei lichide în vapori?', var: ['evaporare', 'condensare', 'topire'], corect: 'evaporare', bine: 'Corect! Așa se usucă rufele și bălțile.', rau: 'Când apa lichidă se face vapori, spunem că se evaporă: evaporare.' }, s: { obiecte: TRECERI } },
  { c: 'B', q: { text: 'De ce se aburește paharul cu apă rece, vara?', var: ['vaporii se condensează', 'apa trece prin pahar', 'paharul se topește'], corect: 'vaporii se condensează', bine: 'Perfect! Vaporii din aer ating paharul rece și devin picături.', rau: 'Apa nu trece prin sticlă. Vaporii din aer se răcesc pe pahar și se condensează.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum punem totul cap la cap. Soarele încălzește apa mărilor, a lacurilor și a râurilor. Apa se evaporă, iar vaporii urcă în aer. Și plantele dau vapori prin frunze.', s: { obiecte: CIRCUIT.filter((o) => ['cs', 'cm', 'c1'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Sus, aerul e rece. Vaporii se răcesc și se condensează în picături foarte mici, care plutesc împreună. Așa se formează norii.', s: { obiecte: CIRCUIT.filter((o) => ['cs', 'cm', 'c1', 'cn', 'c2'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Picăturile din nori se unesc, devin grele și cad. Apa care cade din nori se numește precipitații: ploaia, zăpada și grindina.', s: { obiecte: CIRCUIT.filter((o) => !['cr', 'c4'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'O parte din apa căzută intră în sol și ajunge în apele subterane. Altă parte se scurge în pâraie și râuri, iar râurile o duc înapoi în mare. Apoi totul începe din nou. Acesta este circuitul apei în natură.', s: { obiecte: CIRCUIT } },
  { c: 'B', q: { text: 'Cum se formează norii?', var: ['vaporii se condensează', 'apa îngheață în mare', 'vântul ridică nisip'], corect: 'vaporii se condensează', bine: 'Bravo! Vaporii urcă, se răcesc și se condensează în picături mici: norii.', rau: 'Norii sunt picături mici, făcute din vaporii care s-au răcit sus: condensare.' }, s: { obiecte: CIRCUIT } },
  { c: 'B', poza: 'arata', t: 'Poți vedea circuitul acasă. Pune puțină apă într-o pungă care se închide și lipește punga pe un geam însorit. După câteva ore, apa se evaporă, iar sus pe pungă apar picături, ca o ploaie mică.', s: { obiecte: [{ k: 'pu', e: '🛍️', l: 'punga cu apă, pe geam', x: 312, y: 150, m: 130 }, { k: 'ps', e: '☀️', x: 480, y: 70, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci apa nu se termină, doar se plimbă mereu!' },
  { c: 'B', q: { text: 'Ce face soarele în circuitul apei?', var: ['încălzește apa', 'face nisipul', 'oprește ploaia'], corect: 'încălzește apa', bine: 'Corect! Fără căldura soarelui, apa nu s-ar evapora și n-ar avea loc circuitul.', rau: 'Soarele încălzește apa, iar apa se evaporă. Așa pornește circuitul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: apa își schimbă starea și face mereu același drum, între pământ și cer.', s: { obiecte: [], card: { titlu: '⭐ Stările și circuitul apei', randuri: ['Trei stări: solidă, lichidă, gazoasă.', 'Topire, solidificare, evaporare, condensare.', 'Circuitul: evaporare, nori, precipitații, râuri, mare, și din nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Apa se evaporă, vaporii se condensează în nori, din nori cad precipitații, iar râurile duc apa înapoi în mare.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește trecerea gheții în apă?', 'topire', ['condensare', 'evaporare'], 'Gheața se topește la căldură: topire.'),
    e('Cum se numește trecerea vaporilor în picături?', 'condensare', ['topire', 'solidificare'], 'Vaporii se răcesc și devin picături: condensare.'),
    e('La câte grade îngheață apa curată?', 'zero', ['o sută', 'zece'], 'Apa curată îngheață la zero grade și fierbe la o sută de grade.'),
    e('Care dintre acestea sunt precipitații?', 'ploaia și zăpada', ['norii și vântul', 'roua și ceața']),
    e('Ce se întâmplă cu apa din rufele întinse la soare?', 'se evaporă', ['îngheață', 'se condensează'], 'Rufele se usucă pentru că apa din ele se evaporă.'),
    e('Unde duc râurile apa?', 'în mare', ['în nori', 'în munți']),
  ];
}
