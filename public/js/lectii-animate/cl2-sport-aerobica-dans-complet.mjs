// Educație fizică, clasa a II-a (varianta Completă): aerobică, gimnastică ritmică, euritmie și dans, pe larg. Pregătirea
// (încălțăminte sport, nu șosete pe parchet, apă, spațiul personal cu brațele întinse, oprirea la amețeală); timpul
// muzical și fraza de opt timpi; pașii de aerobică pe timpi (mers pe loc, pas lateral apropiat, genunchiul sus, pasul V,
// pasul încrucișat); balansări, cercuri cu brațul și întoarceri încete; euritmia: mișcarea urmează muzica (lent sau
// rapid, tare sau încet, oprirea ca statuile); exersăm: complexul din patru fraze; capcane (privim în jos, ieșim din
// ritm, pași prea mari, învârtitul repede, ținutul respirației, râsul de cine greșește); aplicăm: hora simplificată
// (numărăm pe grupe de câte cinci), dansul acasă în siguranță și revenirea. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-aerobica-dans-complet', baza: 'cl2-sport-aerobica-dans', titlu: 'Aerobică, euritmie și dans', icon: '💃', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['2-educatie-fizica-aerobica-dans-euritmie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const PREG = rand([['inc', '👟', 'pantofi sport'], ['sos', '🧦', 'nu în șosete'], ['apa', '💧', 'apă']], 150, { m: 90 });
const TIMPI = randCuv(['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => [`t${n}`, n]), 130, { m: 30, bg: '#e0e7ff' });
const PASII = coloanaCuv([['p1', 'Mers pe loc: 1 timp'], ['p2', 'Pas lateral apropiat: 2 timpi'], ['p3', 'Genunchiul sus: 2 timpi'], ['p4', 'Pasul V: 4 timpi'], ['p5', 'Pasul încrucișat: 4 timpi']], 80, { m: 24 }, 60);
const RITM = rand([['esarfa', '🎀', 'balansare'], ['cerc', '⭕', 'cerc cu brațul'], ['intoarc', '🔄', 'întoarcere']], 150, { m: 90 });
const TEMPO = rand([['lent', '🐢', 'muzică lentă'], ['rapid', '🐇', 'muzică rapidă']], 150, { m: 100 });
const TARIE = rand([['tare', '🔊', 'muzică tare'], ['incet', '🔉', 'muzică încetă'], ['stop', '🗿', 'statuile']], 150, { m: 80 });
const COMPLEX = coloanaCuv([['f1', 'Fraza 1: mers pe loc'], ['f2', 'Fraza 2: pasul V, de 2 ori'], ['f3', 'Fraza 3: pasul încrucișat, de 2 ori'], ['f4', 'Fraza 4: genunchiul sus, de 4 ori']], 90, { m: 24, bg: '#bbf7d0' }, 70);
const GRESELI = coloanaCuv([['x1', '❌ privim mereu în jos, la picioare'], ['x2', '❌ nu mai numărăm, ieșim din ritm'], ['x3', '❌ pași prea mari, lovim colegul'], ['x4', '❌ ne învârtim repede și amețim'], ['x5', '❌ ținem respirația']], 60, { m: 22, bg: '#fee2e2' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi ne mișcăm pe larg pe muzică: numărăm timpii, legăm pași de aerobică, facem mișcări de gimnastică ritmică și dansăm hora.', s: { obiecte: [{ k: 'd', e: '🎶', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim: purtăm pantofi sport sau dansăm cu picioarele goale pe o podea curată. Nu dansăm în șosete pe parchet, pentru că alunecăm. Avem apă aproape.', s: { obiecte: cu(PREG, 'sos', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare are nevoie de spațiu. Întinde brațele lateral și întoarce-te încet: dacă nu atingi pe nimeni și nimic, locul tău e bun. Acesta este spațiul tău personal.', s: { obiecte: [{ k: 'om', e: '🙆', m: 110, x: 312, y: 130 }, et('sp', 'spațiul meu = cât ajung cu brațele întinse', 312, 290, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă amețesc sau obosesc tare în timpul dansului?' },
  { c: 'B', poza: 'bucuros', t: 'Te oprești, respiri liniștit și îi spui profesorului sau unui adult. În pauze bem câte o gură de apă.' },
  { c: 'B', q: { text: 'Cum îți verifici spațiul personal?', var: ['cu brațele întinse', 'cu ochii închiși', 'sărind'], corect: 'cu brațele întinse', bine: 'Corect! Dacă nu atingi pe nimeni cu brațele întinse, ai destul loc.', rau: 'Întindem brațele lateral și ne întoarcem încet. Dacă nu atingem nimic, locul e bun.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Muzica are bătăi regulate, ca inima. Fiecare bătaie este un timp. În aerobică și în dans numărăm timpii câte opt, apoi o luăm de la capăt. Opt timpi fac o frază.', s: { obiecte: [...TIMPI, et('fr', '8 timpi = o frază', 312, 260, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Batem din palme pe fiecare timp, apoi mergem pe loc pe fiecare timp. Numărăm în gând sau cu voce încetă, ca să rămânem în ritm.', s: { obiecte: cu(TIMPI, ['t1', 't5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câți timpi are o frază de aerobică?', var: ['opt', 'trei', 'zece'], corect: 'opt', bine: 'Bravo! Numărăm de la unu la opt, apoi o luăm de la capăt.', rau: 'O frază are opt timpi: numărăm de la unu la opt și o luăm de la capăt.' } },
  { c: 'B', poza: 'arata', t: 'Acum, pașii. Pasul lateral apropiat: pas într-o parte, apoi apropiem celălalt picior, pe doi timpi. Genunchiul sus: ridicăm pe rând genunchii, tot pe doi timpi.', s: { obiecte: cu(PASII, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul V: dreptul pășește înainte și spre dreapta, stângul înainte și spre stânga. Apoi dreptul revine înapoi, apoi stângul. Pe podea desenăm litera V, pe patru timpi.', s: { obiecte: cu(PASII, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul încrucișat, spre dreapta: dreptul pășește în lateral, stângul trece prin spatele lui, dreptul mai face un pas în lateral, iar stângul se apropie. Tot patru timpi.', s: { obiecte: cu(PASII, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți timpi ține pasul lateral apropiat?', var: ['doi', 'patru', 'opt'], corect: 'doi', bine: 'Corect! Pas într-o parte și apropiem piciorul: doi timpi.', rau: 'Pasul lateral apropiat ține doi timpi: pas într-o parte, apoi apropiem piciorul.' } },
  { c: 'B', poza: 'arata', t: 'Gimnastica ritmică are mișcări line. Balansăm brațele, facem cercuri mari cu brațul întins și ne întoarcem pe loc încet, cu pași mici. Cu o eșarfă ușoară, mișcarea se vede ca un val.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Euritmia înseamnă mișcare armonioasă, care urmează muzica. Pe muzică lentă facem mișcări largi și lente, iar pe muzică rapidă, pași mici și vioi.', s: { obiecte: TEMPO } },
  { c: 'B', poza: 'arata', t: 'Muzica tare cere mișcări mari, iar muzica încetă, mișcări mici. Când muzica se oprește, ne oprim și noi, ca statuile!', s: { obiecte: TARIE } },
  { c: 'B', q: { text: 'Muzica se oprește brusc. Ce faci?', var: ['mă opresc', 'dansez mai departe', 'ies din sală'], corect: 'mă opresc', bine: 'Bravo! Ne oprim ca statuile. Mișcarea urmează muzica.', rau: 'La euritmie mișcarea urmează muzica. Când muzica se oprește, ne oprim și noi.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum legăm pașii într-un complex de patru fraze. Prima frază: opt timpi mers pe loc. A doua: pasul V de două ori. Câți timpi ține pasul V făcut de două ori?', s: { obiecte: cu(COMPLEX, 'f2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pasul V are patru timpi. De două ori fac opt timpi, adică o frază întreagă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La fel pasul încrucișat de două ori: o dată spre dreapta și o dată spre stânga. Iar genunchiul sus, de patru ori câte doi timpi.', s: { obiecte: cu(COMPLEX, ['f3', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: '4 × 8 = ?', rostit: 'Complexul are patru fraze de câte opt timpi. Câți timpi are în total?', var: [32, 12, 24], corect: 32, bine: 'Bravo! Patru ori opt fac treizeci și doi de timpi.', rau: 'Patru fraze de câte opt timpi: patru ori opt fac treizeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'Întâi învățăm pașii fără brațe, încet. Când picioarele știu drumul, adăugăm brațele. Toată grupa schimbă pasul odată, la timpul unu.', s: { obiecte: COMPLEX } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: privim mereu în jos, la picioare, și ne pierdem echilibrul. Privim înainte, la profesor. A doua: nu mai numărăm și ieșim din ritm.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: facem pași prea mari și ne lovim de colegi. A patra: ne învârtim repede, ca un titirez, și amețim. A cincea: ținem respirația. Respirăm liniștit tot timpul.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ceva foarte important: când un coleg greșește pasul, nu râdem. Îl încurajăm și numărăm cu toții tare, ca să prindă iar ritmul. Fiecare învață în ritmul lui.', s: { obiecte: [{ k: 'inc', e: '🤝', m: 110, x: 312, y: 130 }, et('fp', 'Ne încurajăm, nu râdem', 312, 280, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Un coleg a greșit pasul. Ce faci?', var: ['îl încurajez', 'râd de el', 'îl cert'], corect: 'îl încurajez', bine: 'Corect! Asta e fair-play. Cu încurajări, colegul prinde repede ritmul.', rau: 'Când cineva greșește, îl încurajăm și numărăm împreună. Toți greșim când învățăm.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La serbare, clasa dansează hora, un dans popular românesc. La clasă învățăm o horă simplificată: ne prindem de mâini într-un cerc mare și pășim toți odată spre dreapta, pe muzică.', s: { obiecte: [{ k: 'hora', e: '🧑‍🤝‍🧑', m: 110, l: 'hora, în cerc', x: 312, y: 140 }] } },
  { c: 'B', q: { text: 'Câți copii sunt în horă? Numără pe grupe de câte cinci.', rostit: 'Câți copii sunt în horă? Numără pe grupe de câte cinci.', var: [12, 10, 15], corect: 12, bine: 'Bravo! Două grupe de câte cinci fac zece, plus încă doi: doisprezece copii.', rau: 'Numărăm pe grupe: cinci și cu cinci fac zece, plus doi fac doisprezece.' }, s: { obiecte: grupe('cp', '🧒', 12, 160, 34) } },
  { c: 'B', poza: 'arata', t: 'Acasă poți face complexul tău pe muzica preferată, într-un loc liber, departe de mobilă și de colțuri. Fără șosete pe parchet, ca să nu aluneci.', s: { obiecte: PREG } },
  { c: 'B', poza: 'arata', t: 'La final, revenirea: muzică lentă, mers ușor pe loc, respirații adânci și întinderi blânde. Inima se liniștește încet.', s: { obiecte: [{ k: 'rev', e: '🧘', m: 110, l: 'revenirea', x: 312, y: 150 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile dansului și ale aerobicii.', s: { obiecte: [], card: { titlu: '⭐ Pe muzică, pe larg', randuri: ['Spațiu liber, pantofi sport, apă', 'Numărăm timpii câte opt', 'Pas lateral: 2 timpi; pasul V: 4 timpi', 'Euritmie: mișcarea urmează muzica', 'Ne încurajăm; la final ne liniștim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numărăm timpii câte opt. Pasul lateral apropiat ține doi timpi, pasul V și pasul încrucișat câte patru. La euritmie mișcarea urmează muzica.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fiecare bătaie a muzicii este un...', null, 'timp', ['pas', 'cerc']),
    b('În aerobică numărăm timpii câte...', null, 'opt', ['doi', 'o sută']),
    b('Pe parchet nu dansăm în...', null, 'șosete', ['pantofi sport', 'tricou'], 'În șosete alunecăm pe parchet. Dansăm în pantofi sport.'),
    // mediu
    e('Pas în lateral, apoi apropii piciorul. Este pasul...', null, 'lateral apropiat', ['V', 'încrucișat']),
    e('Piciorul trece prin spatele celuilalt. Este pasul...', null, 'încrucișat', ['V', 'lateral apropiat']),
    e('🔉 Muzica devine încetă. Mișcările devin...', 'Muzica devine încetă. Cum devin mișcările?', 'mici', ['mari', 'repezi']),
    // de gândire
    e('Un coleg greșește pasul. Noi...', null, 'îl încurajăm', ['râdem', 'plecăm'], 'Ne încurajăm unii pe alții. Toți greșim când învățăm.'),
    e('🎶 3 fraze de câte 8 timpi. Câți timpi sunt?', 'Trei fraze de câte opt timpi. Câți timpi sunt?', 24, [11, 16], 'Înmulțim: trei ori opt.'),
  ];
}
