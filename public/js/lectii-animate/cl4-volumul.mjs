// Matematică, clasa a IV-a: Volumul cubului și al paralelipipedului, intuitiv, cu cubulețe cu muchia de 1 cm: volumul ca
// „cât loc ocupă un corp”, cubulețul-unitate, construim strat cu strat (rânduri × cubulețe pe rând, apoi × straturi),
// cubul cu muchia de 3 cm, corpuri diferite cu același volum, compararea volumelor. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-volumul', titlu: 'Volumul cubului și al paralelipipedului, cu cubulețe de 1 cm', icon: '🧊', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volumul-cub-paralelipiped'] };
export const CAPITOLE = ['Pornim', 'Cubulețul de 1 cm', 'Strat cu strat', 'Cubul și compararea', 'Regula'];

// ---------- corpuri din cubulețe, desenate în perspectivă ----------
// un cubuleț = [x, y, z]: x spre dreapta, y în adâncime (spre spate), z în sus; culoarea după strat (z)
const PAL = [['#60a5fa', '#bfdbfe', '#2563eb'], ['#fbbf24', '#fde68a', '#d97706'], ['#34d399', '#a7f3d0', '#059669'], ['#f472b6', '#fbcfe8', '#db2777']];
const svg = (c, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${c}</svg>`)}`;
const corp = (cuburi, s = 34, cul = null) => {
  const dx = Math.round(s * 0.5), dy = Math.round(s * 0.4);
  const X = Math.max(...cuburi.map((c) => c[0])) + 1, Y = Math.max(...cuburi.map((c) => c[1])) + 1, Z = Math.max(...cuburi.map((c) => c[2])) + 1;
  const W = X * s + Y * dx + 6, H = Z * s + Y * dy + 6;
  const p = (x, y, z) => `${3 + x * s + y * dx},${H - 3 - z * s - y * dy}`;
  const fata = (pts, f) => `<polygon points="${pts.map((q) => p(...q)).join(' ')}" fill="${f}" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
  const ord = [...cuburi].sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]); // din spate în față, de jos în sus, de la stânga la dreapta
  let c = '';
  for (const [x, y, z] of ord) {
    const [f, t, d] = PAL[cul ?? z % PAL.length];
    c += `<g class="cb">${fata([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], f)}${fata([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], t)}${fata([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], d)}</g>`;
  }
  return { img: svg(c, W, H), W, H };
};
// paralelipiped: L cubulețe pe un rând, l rânduri, h straturi
const cutie = (L, l, h) => { const r = []; for (let z = 0; z < h; z++) for (let y = 0; y < l; y++) for (let x = 0; x < L; x++) r.push([x, y, z]); return r; };
const fig = (k, cuburi, x, y, s, cul) => { const c = corp(cuburi, s, cul); return { k, img: c.img, m: c.W, h: c.H, x, y }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SCARA = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [1, 0, 1], [0, 0, 2]]; // o scăriță de 3 + 2 + 1 cubulețe

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Lungimile le măsurăm cu rigla, iar suprafețele cu pătrățele. Azi măsurăm cât loc ocupă un corp, adică volumul lui. Și o facem construind!', s: { obiecte: [{ k: 'cutie', e: '📦', m: 110, x: 200, y: 170 }, { k: 'cub', e: '🧊', m: 70, x: 430, y: 190 }] } },
  { c: 'C', poza: 'gandeste', t: 'Volumul? Eu știu volumul de la televizor, când dau sonorul mai tare!' },
  { c: 'B', poza: 'bucuros', t: 'Același cuvânt, alt înțeles! La matematică, volumul unui corp ne spune cât loc ocupă el în spațiu. O cutie de pantofi ocupă mai mult loc decât o cutie de chibrituri: are volumul mai mare.', s: { obiecte: [{ k: 'cutie', e: '📦', l: 'cutia de pantofi: volum mai mare', m: 110, x: 200, y: 170 }, { k: 'cub', e: '📦', l: 'cutia de chibrituri: volum mai mic', m: 45, x: 450, y: 195 }] } },

  // Cubulețul de 1 cm
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să măsurăm volumul, avem nevoie de o unitate. Folosim un cubuleț care are toate muchiile de câte un centimetru. Este mic, cam cât o bucățică de zahăr.', s: { obiecte: [fig('c1', [[0, 0, 0]], 200, 190, 110), et('e1', 'cubulețul cu muchia de 1 cm', 470, 130, '#bfdbfe', 20), et('e2', 'toate muchiile: 1 cm', 470, 200, '#fde68a', 20)] } },
  { c: 'B', poza: 'arata', t: 'Volumul unui corp este numărul de cubulețe din care e construit sau care încap în el. Cu cât are mai multe cubulețe, cu atât volumul lui este mai mare.', s: { obiecte: [fig('c1', [[0, 0, 0]], 160, 190, 70), et('e1', 'volumul = câte cubulețe', 430, 190, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Din câte cubulețe de 1 cm este construită scărița?', rostit: 'Din câte cubulețe de un centimetru este construită scărița?', var: [6, 3, 5], corect: 6, bine: 'Bravo! Trei jos, două la mijloc și unul sus: șase cubulețe. Volumul scăriței este de șase cubulețe.', rau: 'Numărăm pe trepte: trei cubulețe jos, două la mijloc, unul sus. Trei plus doi plus unu fac șase.' }, s: { obiecte: [fig('c1', SCARA, 312, 190, 60)] } },

  // Strat cu strat
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum construim un paralelipiped. Începem cu stratul de jos: așezăm trei rânduri, cu câte patru cubulețe pe fiecare rând.', s: { obiecte: [fig('p1', cutie(4, 3, 1), 230, 200, 44)], creta: ['un strat: 4 + 4 + 4 = 12', 'adică 3 × 4 = 12'], cretaY: 310 } },
  { c: 'C', poza: 'gandeste', t: 'Un strat are douăsprezece cubulețe. Am numărat câte patru, de trei ori.' },
  { c: 'B', poza: 'arata', t: 'Peste el punem al doilea strat, la fel ca primul. Unele cubulețe nu se mai văd, sunt în spate sau dedesubt. Dar sunt acolo și le numărăm și pe ele!', s: { obiecte: [fig('p1', cutie(4, 3, 2), 230, 190, 44)], creta: ['un strat: 12 cubulețe'], cretaY: 330 } },
  { c: 'B', q: { text: '2 straturi a câte 12 cubulețe. Care este volumul corpului?', rostit: 'Corpul are două straturi, cu câte douăsprezece cubulețe fiecare. Care este volumul lui?', var: [24, 14, 12], corect: 24, bine: 'Corect! Doi ori doisprezece fac douăzeci și patru. Volumul este de douăzeci și patru de cubulețe.', rau: 'Fiecare strat are douăsprezece cubulețe. Două straturi: doisprezece plus doisprezece, adică douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Ce am observat? Întâi aflăm câte cubulețe are un strat: rândurile ori cubulețele de pe un rând. Apoi înmulțim cu numărul de straturi.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 230, 160, 40)], creta: ['un strat: 3 × 4 = 12', '2 straturi: 2 × 12 = 24'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu. Acest paralelipiped are două rânduri, cu câte cinci cubulețe pe rând. Și are trei straturi, fiecare cu altă culoare.', s: { obiecte: [fig('p2', cutie(5, 2, 3), 230, 190, 40), et('e1', 'cubulețe pe rând: 5', 500, 130, '#bfdbfe', 20), et('e2', 'rânduri: 2', 500, 190, '#fde68a', 20), et('e3', 'straturi: 3', 500, 250, '#bbf7d0', 20)], creta: [] } },
  { c: 'B', q: { text: 'Un strat: 2 rânduri a câte 5 cubulețe. 3 straturi. Volumul?', rostit: 'Un strat are două rânduri a câte cinci cubulețe. Corpul are trei straturi. Care este volumul?', var: [30, 10, 15], corect: 30, bine: 'Bravo! Un strat are doi ori cinci, adică zece cubulețe. Trei straturi: trei ori zece, treizeci de cubulețe.', rau: 'Întâi stratul: două rânduri a câte cinci fac zece cubulețe. Apoi straturile: trei ori zece fac treizeci.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci număr cubulețele de pe un rând, rândurile și straturile, și le înmulțesc!' },

  // Cubul și compararea
  { cap: 3, c: 'B', poza: 'arata', t: 'Cubul este un paralelipiped special: are toate muchiile egale. Iată un cub cu muchia de trei centimetri. Are trei rânduri a câte trei cubulețe și trei straturi.', s: { obiecte: [fig('p2', cutie(3, 3, 3), 230, 170, 50), et('e1', 'muchia: 3 cm', 490, 170, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'Câte cubulețe de 1 cm are cubul cu muchia de 3 cm?', rostit: 'Câte cubulețe de un centimetru are cubul cu muchia de trei centimetri?', var: [27, 9, 18], corect: 27, bine: 'Bravo! Un strat are trei ori trei, adică nouă cubulețe. Trei straturi: trei ori nouă, douăzeci și șapte.', rau: 'Nouă este doar stratul de jos: trei ori trei. Cubul are trei straturi, deci trei ori nouă: douăzeci și șapte de cubulețe.' }, s: { obiecte: [fig('p2', cutie(3, 3, 3), 230, 170, 50)], creta: ['un strat: 3 × 3 = 9', '3 straturi: 3 × 9 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum comparăm două corpuri. Placa are două rânduri a câte șase cubulețe, într-un singur strat. Turnul are câte două rânduri a câte două cubulețe, în trei straturi.', s: { obiecte: [fig('p1', cutie(6, 2, 1), 170, 220, 38), fig('p2', cutie(2, 2, 3), 470, 190, 46), et('e1', 'placa', 170, 320, '#bfdbfe', 22), et('e2', 'turnul', 470, 320, '#bbf7d0', 22)], creta: [] } },
  { c: 'B', q: { text: 'Placa sau turnul: care are volumul mai mare?', rostit: null, var: ['au același volum', 'placa', 'turnul'], corect: 'au același volum', bine: 'Exact! Placa are doi ori șase, adică douăsprezece cubulețe. Turnul are patru ori trei, tot douăsprezece. Au același volum.', rau: 'Numărăm: placa are doi ori șase, douăsprezece cubulețe. Turnul are câte patru cubulețe în trei straturi, tot douăsprezece. Volumele sunt egale.' } },
  { c: 'B', poza: 'arata', t: 'Corpuri cu forme diferite pot avea același volum. Dacă desfacem turnul și facem din cubulețele lui o placă, volumul nu se schimbă. Se schimbă doar forma.', s: { obiecte: [fig('p1', cutie(6, 2, 1), 170, 220, 38), fig('p2', cutie(2, 2, 3), 470, 190, 46), et('e1', '12 cubulețe', 170, 320, '#bfdbfe', 22), et('e2', '12 cubulețe', 470, 320, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Corpul A: 2 straturi de 2 × 3 cubulețe. Corpul B: 2 straturi de 2 × 2 cubulețe. Cu câte cubulețe are A mai mult?', rostit: 'Corpul A are două straturi, fiecare cu două rânduri a câte trei cubulețe. Corpul B are două straturi, fiecare cu două rânduri a câte două cubulețe. Cu câte cubulețe are corpul A mai mult?', var: [4, 2, 12], corect: 4, bine: 'Bravo! A are șase ori doi, adică douăsprezece cubulețe. B are patru ori doi, adică opt. Doisprezece minus opt fac patru.', rau: 'Calculăm fiecare volum: A are douăsprezece cubulețe, B are opt. Diferența este doisprezece minus opt, adică patru.' }, s: { obiecte: [fig('p1', cutie(3, 2, 2), 170, 200, 46), fig('p2', cutie(2, 2, 2), 470, 200, 46), et('e1', 'corpul A', 170, 320, '#bfdbfe', 22), et('e2', 'corpul B', 470, 320, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: ca să compar volumele, număr cubulețele fiecărui corp, strat cu strat.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm volumul cu cubulețe.', s: { obiecte: [], card: { titlu: '⭐ Volumul, cu cubulețe', randuri: ['Volumul arată cât loc ocupă un corp.', 'Îl măsurăm în cubulețe cu muchia de un centimetru.', 'Un strat: rândurile ori cubulețele de pe rând.', 'Volumul: cubulețele dintr-un strat ori straturile.', 'Forme diferite pot avea același volum.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Află câte cubulețe are un strat, apoi înmulțește cu numărul de straturi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Volumul unui corp ne arată…', 'Ce ne arată volumul unui corp?', 'cât loc ocupă', ['cât cântărește', 'cât de lung este'], 'Volumul spune cât loc ocupă corpul în spațiu.'),
    e('Un strat are 3 rânduri a câte 5 cubulețe. Câte cubulețe are stratul?', 'Un strat are trei rânduri a câte cinci cubulețe. Câte cubulețe are stratul?', 15, [8, 10], 'Trei rânduri a câte cinci: trei ori cinci.'),
    e('Un paralelipiped are 4 straturi a câte 6 cubulețe. Care este volumul lui?', 'Un paralelipiped are patru straturi a câte șase cubulețe. Care este volumul lui?', 24, [10, 20]),
    e('Din câte cubulețe de 1 cm se construiește un cub cu muchia de 2 cm?', 'Din câte cubulețe de un centimetru se construiește un cub cu muchia de doi centimetri?', 8, [4, 6], 'Un strat are două rânduri a câte două cubulețe, iar cubul are două straturi.'),
    e('Construiești un turn din 12 cubulețe, apoi faci din ele o placă. Volumul…', 'Construiești un turn din douăsprezece cubulețe, apoi faci din ele o placă. Ce se întâmplă cu volumul?', 'rămâne același', ['crește', 'scade'], 'Numărul de cubulețe nu se schimbă, deci nici volumul.'),
    e('2 straturi, fiecare cu 4 rânduri a câte 3 cubulețe. Care este volumul?', 'Un corp are două straturi, fiecare cu patru rânduri a câte trei cubulețe. Care este volumul?', 24, [9, 12]),
  ];
}
