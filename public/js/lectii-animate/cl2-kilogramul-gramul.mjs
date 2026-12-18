// Matematică și explorarea mediului, clasa a II-a: Masa; balanța (compară, echilibru, greutăți), cântarul, kilogramul și gramul; 1 kg = 1000 g. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-kilogramul-gramul', titlu: 'Masa: kilogramul și gramul', icon: '⚖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-kilogramul-gramul'] };
export const CAPITOLE = ['Pornim', 'Balanța', 'Kilogramul', 'Gramul', 'Regula'];

// o balanță desenată (SVG); inc: -1 = talerul din stânga coboară, 0 = echilibru, 1 = talerul din dreapta coboară
const balantaSvg = (inc) => {
  const yl = 50 - inc * 16, yr = 50 + inc * 16;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 36}" y2="${y + 55}" stroke="#64748b" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 36}" y2="${y + 55}" stroke="#64748b" stroke-width="2"/><path d="M${x - 44} ${y + 55} Q${x} ${y + 78} ${x + 44} ${y + 55} Z" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>`;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect x="105" y="182" width="90" height="12" rx="5" fill="#92400e"/><rect x="145" y="50" width="10" height="134" fill="#b45309"/><line x1="40" y1="${yl}" x2="260" y2="${yr}" stroke="#92400e" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="50" r="8" fill="#1e293b"/>${taler(40, yl)}${taler(260, yr)}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
// balanța pe tablă (lată de 390 px, scara 1,3), cu lucrurile așezate pe talere: [cheie, emoji sau text]
const SC = 1.3, X0 = 117, Y0 = 120;
const pePlatou = (lista, xc, ysvg) => lista.map(([k, x], i) => {
  const cx = Math.round(X0 + SC * xc + (i - (lista.length - 1) / 2) * 46), ty = Y0 + SC * (ysvg + 55);
  return /kg|g$/.test(x) ? { k, w: x, box: true, m: 16, bg: '#cbd5e1', x: cx, y: Math.round(ty - 18) } : { k, e: x, m: 48, x: cx, y: Math.round(ty - 26) };
});
const balanta = (inc, stanga, dreapta) => [{ k: 'bal', img: balantaSvg(inc), x: 312, y: 250, m: 390, h: 260 }, ...pePlatou(stanga, 40, 50 - inc * 16), ...pePlatou(dreapta, 260, 50 + inc * 16)];
const eticheta = (k, w, x, y = 60) => ({ k, w, box: true, m: 20, x, y, bg: '#fef9c3' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cântărim! Aflăm cât de grele sunt lucrurile, cu balanța și cu cântarul.' },
  { c: 'C', poza: 'gandeste', t: 'Nu pot să aflu ce e mai greu doar ținând lucrurile în mâini?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori, da. Dar balanța ne spune sigur. Talerul cu lucrul mai greu coboară, iar talerul cu lucrul mai ușor urcă.', s: { obiecte: [...balanta(-1, [['a', '🍉']], [['b', '🍎']]), eticheta('t1', 'mai greu', 169), eticheta('t2', 'mai ușor', 455)] } },
  { c: 'B', q: { text: 'Ce este mai ușor?', var: ['ursulețul', 'cartea'], corect: 'ursulețul', bine: 'Bravo! Talerul cu ursulețul a urcat, deci ursulețul este mai ușor.', rau: 'Talerul cu cartea a coborât, deci cartea e mai grea. Ursulețul este mai ușor.' }, s: { obiecte: balanta(1, [['a', '🧸']], [['b', '📚']]) } },
  { c: 'B', poza: 'arata', t: 'Când talerele stau drept, la aceeași înălțime, cele două părți au aceeași masă. Spunem că balanța este în echilibru.', s: { obiecte: [...balanta(0, [['a', '🍍']], [['b', '🍎'], ['c', '🍎'], ['d', '🍎']]), eticheta('t1', 'echilibru', 312)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Masa o măsurăm în kilograme. Un pachet de zahăr are, de obicei, un kilogram. Pe scurt, kilogramul se scrie cu literele k și g.', s: { obiecte: [{ k: 'z', w: 'ZAHĂR', box: true, m: 40, bg: '#ffffff', x: 312, y: 120 }, eticheta('t1', '1 kg', 312, 210)], creta: ['1 kilogram = 1 kg'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Pe balanță punem greutăți. Pepenele stă în echilibru cu greutăți de un kilogram, un kilogram și două kilograme. Unu plus unu plus doi fac patru: pepenele are patru kilograme.', s: { obiecte: balanta(0, [['a', '🍉']], [['g1', '1 kg'], ['g2', '1 kg'], ['g3', '2 kg']]), creta: ['1 kg + 1 kg + 2 kg = 4 kg'], cretaY: 45 } },
  { c: 'B', q: { text: 'Balanța este în echilibru. Câte kilograme are dovleacul?', rostit: 'Balanța este în echilibru. Pe celălalt taler sunt greutăți de cinci kilograme și de două kilograme. Câte kilograme are dovleacul?', var: ['7 kg', '5 kg', '3 kg'], corect: '7 kg', bine: 'Corect! Cinci plus doi fac șapte: dovleacul are șapte kilograme.', rau: 'Adunăm greutățile: cinci kilograme plus două kilograme fac șapte kilograme.' }, s: { obiecte: balanta(0, [['a', '🎃']], [['g1', '5 kg'], ['g2', '2 kg']]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru oameni și pentru lucrurile mari folosim cântarul. El ne arată direct câte kilograme avem. Un copil de clasa a doua are cam douăzeci și cinci de kilograme.', s: { obiecte: [{ k: 'cop', e: '🧒', x: 312, y: 110, m: 110 }, { k: 'ecran', w: '25 kg', box: true, m: 36, bg: '#bbf7d0', x: 312, y: 240 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru lucrurile ușoare, kilogramul e prea mare. Folosim gramul, care se scrie pe scurt cu litera g. Un kilogram are o mie de grame!', s: { obiecte: [{ k: 'z', w: 'ZAHĂR', box: true, m: 40, bg: '#ffffff', x: 312, y: 120 }, eticheta('t1', '1 kg', 312, 190)], creta: ['1 kg = 1000 g'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'O tabletă de ciocolată are cam o sută de grame. Zece astfel de tablete au împreună o mie de grame, adică un kilogram.', s: { obiecte: [{ k: 'ci', e: '🍫', x: 312, y: 110, m: 90 }, eticheta('t1', '100 g', 312, 190)], creta: ['10 × 100 g = 1000 g = 1 kg'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câte grame are un kilogram?', var: [1000, 100, 10], corect: 1000, bine: 'Bravo! Un kilogram are o mie de grame.', rau: 'Un kilogram are o mie de grame. Gramul este mult mai mic.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Ce cântărim în grame?', var: ['o bomboană', 'un sac de cartofi', 'un copil'], corect: 'o bomboană', bine: 'Corect! Bomboana este foarte ușoară, așa că o cântărim în grame.', rau: 'Lucrurile foarte ușoare se cântăresc în grame. Bomboana este cea mai ușoară.' }, s: { obiecte: [{ k: 'a', e: '🍬', x: 140, y: 140, m: 80 }, { k: 'b', e: '🥔', x: 312, y: 140, m: 80 }, { k: 'c', e: '🧒', x: 484, y: 140, m: 80 }] } },
  { c: 'B', q: { text: 'Un pachet de făină are 500 g. Câte pachete fac 1 kg?', rostit: 'Un pachet de făină are cinci sute de grame. Câte pachete fac un kilogram?', var: [2, 5, 10], corect: 2, bine: 'Bravo! Cinci sute plus cinci sute fac o mie de grame, adică un kilogram.', rau: 'Cinci sute de grame plus cinci sute de grame fac o mie de grame. Două pachete fac un kilogram.' }, s: { obiecte: balanta(0, [['g1', '1 kg']], [['f1', '500 g'], ['f2', '500 g']]), creta: ['1 kg = 500 g + 500 g'], cretaY: 45 } },
  { c: 'C', poza: 'bucuros', t: 'Acasă o să citesc masa scrisă pe pachetele din cămară!', s: { obiecte: [], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum măsurăm masa.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Kilogramul și gramul', randuri: ['Balanța compară: talerul mai greu coboară.', 'Cântarul arată direct masa.', 'Un kilogram are 1000 de grame.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un kilogram are o mie de grame. Pe balanță, talerul mai greu coboară.' });
  return [
    e('Câte grame are 1 kg?', 'Câte grame are un kilogram?', 1000, [100, 10]),
    e('Pe balanță, talerul cu lucrul mai greu…', 'Pe balanță, ce face talerul cu lucrul mai greu?', 'coboară', ['urcă', 'stă drept']),
    e('2 kg + 3 kg = ?', 'Două kilograme plus trei kilograme. Câte kilograme fac?', '5 kg', ['6 kg', '1 kg']),
    e('Ce cântărim în kilograme?', null, 'un sac de cartofi', ['o bomboană', 'o frunză']),
    e('500 g + 500 g = ?', 'Cinci sute de grame plus cinci sute de grame. Cât fac?', '1 kg', ['100 g', '5 kg']),
    e('Ai 1 kg de mere. Mănânci 200 g. Câte grame rămân?', 'Ai un kilogram de mere. Mănânci două sute de grame. Câte grame rămân?', '800 g', ['900 g', '200 g']),
  ];
}
