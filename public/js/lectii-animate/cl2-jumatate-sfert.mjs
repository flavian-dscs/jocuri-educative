// Matematică și explorarea mediului, clasa a II-a: Jumătatea (1/2) și sfertul (1/4) unui întreg și ale unui număr; dublul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-jumatate-sfert', titlu: 'Jumătatea, sfertul și dublul', icon: '🍕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-jumatate-sfert'] };
export const CAPITOLE = ['Pornim', 'Jumătatea', 'Sfertul', 'Dublul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
// o pizza (cerc) tăiată în `n` felii egale, din care `col` sunt colorate
const pizza = (n, col) => {
  const felii = n === 1 ? `<circle cx="60" cy="60" r="52" fill="${col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>` : Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
    return `<path d="M60,60 L${p(a0)} A52,52 0 0 1 ${p(a1)} Z" fill="${i < col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>`;
  }).join('');
  return svg(felii, 120, 120);
};
const fr = (n, col, x = 312, y = 130, m = 190) => ({ k: `p${x}`, img: pizza(n, col), x, y, m });
const scris = (w, x = 312) => ({ k: `s${x}`, w, box: true, bg: '#fde68a', m: 34, x, y: 300 });
// o ciocolată ruptă în bucăți: `taieturi` = unde e ruptă (de la 0 la 1); dacă lipsesc, bucățile sunt egale
const bara = (n, col = 0, taieturi) => {
  const t = [0, ...(taieturi || Array.from({ length: n - 1 }, (_, i) => (i + 1) / n)), 1];
  return svg(t.slice(0, -1).map((a, i) => `<rect x="${(6 + a * 188).toFixed(1)}" y="6" width="${((t[i + 1] - a) * 188).toFixed(1)}" height="88" rx="4" fill="${i < col ? '#f97316' : '#92400e'}" stroke="#fef3c7" stroke-width="3"/>`).join(''), 200, 100);
};
const ciocolata = (k, img, x, y = 140, l) => ({ k, img, x, y, m: 230, h: 115, l });
// `n` obiecte așezate în `g` grupe egale, fiecare într-o ramă; grupele din `lum` pulsează
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="14" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
const grupe = (n, g, e, lum = [], y = 130) => Array.from({ length: g }, (_, i) => {
  const cate = n / g, col = cate > 4 ? 3 : 2, randuri = Math.ceil(cate / col), cx = Math.round((624 * (i + 1)) / (g + 1));
  return [{ k: `g${i}`, img: RAMA, x: cx, y, m: col * 46 + 26, h: randuri * 46 + 26 },
    ...Array.from({ length: cate }, (_, j) => ({ k: `o${i * cate + j}`, e, m: 38, x: Math.round(cx + ((j % col) - (col - 1) / 2) * 46), y: Math.round(y + (Math.floor(j / col) - (randuri - 1) / 2) * 46), lumina: lum.includes(i) }))];
}).flat();

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim un întreg în jumătăți și în sferturi. Și aflăm ce este dublul.' },
  { c: 'C', poza: 'gandeste', t: 'Eu și sora mea vrem să împărțim o pizza. Cum facem ca să fie corect?', s: { obiecte: [fr(1, 0, 312, 160, 220)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O tăiem în două părți egale. Fiecare parte este o jumătate. Pe tablă o scriem așa: unu supra doi.', s: { obiecte: [fr(2, 1), scris('1/2')] } },
  { c: 'B', poza: 'arata', t: 'Atenție: părțile trebuie să fie egale! Dacă o bucată e mare și alta e mică, nu sunt jumătăți.', s: { obiecte: [ciocolata('c1', bara(2, 0, [0.7]), 170, 140, 'prima'), ciocolata('c2', bara(2), 454, 140, 'a doua')] } },
  { c: 'B', q: { text: 'Care ciocolată e ruptă în jumătăți?', var: ['prima', 'a doua'], corect: 'a doua', bine: 'Bravo! A doua ciocolată e ruptă în două bucăți egale: două jumătăți.', rau: 'La prima, o bucată e mai mare decât cealaltă. A doua e ruptă în două bucăți egale: acelea sunt jumătăți.' } },
  { c: 'B', poza: 'arata', t: 'Putem afla și jumătatea unui număr. Opt mere le punem în două grupe egale: câte patru. Jumătate din opt este patru.', s: { obiecte: grupe(8, 2, '🍎', [0]), creta: ['8 : 2 = 4', '!jumătate din 8 = 4'], cretaY: 250 } },
  { c: 'B', q: { text: 'Jumătate din 10 = ?', rostit: 'Zece baloane, în două grupe egale. Cât este jumătate din zece?', var: [5, 2, 20], corect: 5, bine: 'Corect! Zece împărțit la doi egal cinci. Jumătate din zece este cinci.', rau: 'Punem zece baloane în două grupe egale: câte cinci. Jumătate din zece este cinci.' }, s: { obiecte: grupe(10, 2, '🎈', [0]), creta: ['10 : 2 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tăiem pizza în patru părți egale. Fiecare parte este un sfert. Scriem: unu supra patru.', s: { obiecte: [fr(4, 1), scris('1/4')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Un sfert este mai mare sau mai mic decât o jumătate?', s: { obiecte: [fr(2, 1, 170, 140, 180), fr(4, 1, 454, 140, 180), scris('1/2', 170), scris('1/4', 454)] } },
  { c: 'B', poza: 'arata', t: 'Mai mic! Cu cât tăiem în mai multe părți, cu atât fiecare parte e mai mică. Două sferturi fac o jumătate.' },
  { c: 'B', q: { text: 'Câte sferturi are o pizza întreagă?', var: [4, 2, 8], corect: 4, bine: 'Bravo! Patru sferturi fac o pizza întreagă.', rau: 'Am tăiat pizza în patru părți egale, deci are patru sferturi.' }, s: { obiecte: [fr(4, 0, 312, 160, 220)] } },
  { c: 'B', poza: 'arata', t: 'Și sfertul unui număr îl aflăm împărțind. Opt mere în patru grupe egale: câte două. Un sfert din opt este doi.', s: { obiecte: grupe(8, 4, '🍎', [0]), creta: ['8 : 4 = 2', '!un sfert din 8 = 2'], cretaY: 250 } },
  { c: 'B', q: { text: 'Un sfert din 12 = ?', rostit: 'Doisprezece biscuiți, în patru grupe egale. Cât este un sfert din doisprezece?', var: [3, 4, 6], corect: 3, bine: 'Corect! Doisprezece împărțit la patru egal trei.', rau: 'Punem doisprezece biscuiți în patru grupe egale: câte trei. Un sfert din doisprezece este trei.' }, s: { obiecte: grupe(12, 4, '🍪', [0]), creta: ['12 : 4 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum invers: dublul unui număr înseamnă numărul luat de două ori. Dublul lui patru este opt.', s: { obiecte: grupe(8, 2, '⭐'), creta: ['4 + 4 = 8', '!dublul lui 4 = 2 × 4 = 8'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Deci jumătate din opt este patru, iar dublul lui patru este opt!' },
  { c: 'B', q: { text: 'Dublul lui 7 = ?', rostit: 'Cât este dublul lui șapte?', var: [14, 9, 21], corect: 14, bine: 'Perfect! Doi ori șapte egal paisprezece.', rau: 'Dublul înseamnă de două ori: șapte plus șapte egal paisprezece.' }, s: { obiecte: [], creta: ['dublul lui 7 = 2 × 7 = ?'], cretaY: 150 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce sunt jumătatea, sfertul și dublul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jumătatea, sfertul, dublul', randuri: ['Jumătatea: împărțim în 2 părți egale.', 'Sfertul: împărțim în 4 părți egale.', 'Dublul: luăm numărul de 2 ori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Jumătatea: împărțim la doi. Sfertul: împărțim la patru. Dublul: înmulțim cu doi.' });
  return [
    e('Jumătate din 6 = ?', 'Cât este jumătate din șase?', 3, [2, 12]),
    e('Un sfert din 8 = ?', 'Cât este un sfert din opt?', 2, [4, 6]),
    e('Dublul lui 9 = ?', 'Cât este dublul lui nouă?', 18, [11, 3]),
    e('Cum se scrie un sfert?', null, '1/4', ['1/2', '4/1']),
    e('Câte jumătăți are un întreg?', null, 2, [4, 1]),
    e('🍫 Ciocolata e ruptă în 4 părți egale. O parte este…', 'O ciocolată e ruptă în patru părți egale. Cum se numește o parte?', 'un sfert', ['o jumătate', 'un întreg']),
  ];
}
