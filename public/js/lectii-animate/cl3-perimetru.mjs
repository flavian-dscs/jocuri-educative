// Matematică, clasa a III-a: Perimetrul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-perimetru', titlu: 'Perimetrul: drumul din jurul figurii', icon: '📏', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: '3-matematica-perimetru-3', programa: ['3-matematica-perimetrul'], joc: '/games/matematica-aventurilor/' };
export const CAPITOLE = ['Pornim', 'Perimetrul', 'Încearcă tu', 'Regula'];

// o figură desenată cu laturile etichetate (SVG); lungimile sunt scrise lângă fiecare latură
const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140">${corp}</svg>`)}`;
const t = (x, y, s) => `<text x="${x}" y="${y}" font-size="19" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${s}</text>`;
const dreptunghi = (a, b) => svg(`<rect x="30" y="25" width="140" height="80" fill="#22c55e" fill-opacity=".35" stroke="#fde68a" stroke-width="5"/>${t(100, 18, a)}${t(100, 126, a)}${t(14, 70, b)}${t(186, 70, b)}`);
const triunghi = (a, b, c) => svg(`<polygon points="100,15 175,115 25,115" fill="#3b82f6" fill-opacity=".35" stroke="#fde68a" stroke-width="5" stroke-linejoin="round"/>${t(50, 60, a)}${t(152, 60, b)}${t(100, 136, c)}`);
const fig = (img, x = 312, y = 135) => ({ k: 'fig', img, x, y, m: 360 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm cât de lung este drumul din jurul unei figuri. Acest drum se numește perimetru.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când alerg în jurul curții școlii?', s: { obiecte: [{ k: 'sc', e: '🏫', x: 312, y: 140, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite o grădină în formă de dreptunghi. Are două laturi de opt metri și două laturi de cinci metri.', s: { obiecte: [fig(dreptunghi('8 m', '5 m'))] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm perimetrul, adunăm toate laturile: opt plus cinci plus opt plus cinci egal douăzeci și șase de metri.', s: { creta: ['P = 8 + 5 + 8 + 5', '!P = 26 m'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Gardul din jurul grădinii trebuie să aibă douăzeci și șase de metri. Atât este perimetrul ei.' },
  { c: 'B', q: { text: 'Care e perimetrul triunghiului?', rostit: 'Un triunghi are laturile de trei, patru și cinci centimetri. Care este perimetrul lui?', var: ['12 cm', '7 cm', '60 cm'], corect: '12 cm', bine: 'Bravo! Trei plus patru plus cinci egal doisprezece centimetri.', rau: 'Adunăm toate laturile: trei plus patru plus cinci egal doisprezece.' }, s: { obiecte: [fig(triunghi('3 cm', '4 cm', '5 cm'))], creta: [] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și la un pătrat, toate laturile sunt egale. Pot face mai repede?', s: { obiecte: [fig(dreptunghi('6 cm', '6 cm').replace('width="140"', 'width="80"').replace('x="30"', 'x="60"'))] } },
  { c: 'B', poza: 'bucuros', t: 'Da! Pătratul are patru laturi egale. Înmulțim latura cu patru: șase ori patru egal douăzeci și patru de centimetri.', s: { creta: ['P = 6 + 6 + 6 + 6', '!P = 4 × 6 = 24 cm'] } },
  { c: 'B', q: { text: 'Pătrat cu latura de 5 m. P = ?', rostit: 'Un pătrat are latura de cinci metri. Care este perimetrul lui?', var: ['20 m', '10 m', '25 m'], corect: '20 m', bine: 'Corect! Patru ori cinci egal douăzeci de metri.', rau: 'Patru laturi a câte cinci metri: patru ori cinci egal douăzeci.' }, s: { obiecte: [], creta: ['P = 4 × 5 = ?'] } },
  { c: 'B', q: { text: 'Dreptunghi 10 cm și 3 cm. P = ?', rostit: 'Un dreptunghi are lungimea de zece centimetri și lățimea de trei centimetri. Care este perimetrul?', var: ['26 cm', '13 cm', '30 cm'], corect: '26 cm', bine: 'Perfect! Zece plus trei plus zece plus trei egal douăzeci și șase.', rau: 'Adunăm toate cele patru laturi: zece, trei, zece și trei. Douăzeci și șase.' }, s: { obiecte: [fig(dreptunghi('10 cm', '3 cm'))], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce este perimetrul și cum îl calculăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Perimetrul', randuri: ['Perimetrul = suma tuturor laturilor.', 'Pătrat: P = 4 × latura.', 'Nu uita unitatea de măsură: cm, m.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună toate laturile. La pătrat: 4 × latura.' });
  return [
    e('Triunghi: 2, 2, 2 cm', 'Un triunghi are toate laturile de doi centimetri. Care este perimetrul?', '6 cm', ['4 cm', '8 cm']),
    e('Pătrat cu latura 3 cm', 'Un pătrat are latura de trei centimetri. Care este perimetrul?', '12 cm', ['9 cm', '6 cm']),
    e('Dreptunghi 4 m și 2 m', 'Un dreptunghi are laturile de patru metri și doi metri. Care este perimetrul?', '12 m', ['8 m', '6 m']),
    e('Pătrat cu latura 10 m', 'Un pătrat are latura de zece metri. Care este perimetrul?', '40 m', ['20 m', '100 m']),
    e('Triunghi: 5, 6, 7 cm', 'Un triunghi are laturile de cinci, șase și șapte centimetri. Care este perimetrul?', '18 cm', ['17 cm', '210 cm']),
    e('Perimetrul înseamnă…', 'Ce înseamnă perimetrul?', 'suma laturilor', ['o latură', 'suprafața']),
  ];
}
