// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Fracții echivalente, pe larg: o jumătate = două sferturi
// (1/2 = 2/4), termenul „fracții echivalente” (aceeași parte din întreg, alt nume), verificarea prin suprapunere și prin îndoirea
// unei foi, la pizza, la ciocolată și la grupe de obiecte (jumătate din 8 = două sferturi din 8), întregul din jumătăți și din
// sferturi, capcanele (mai multe bucăți sau cifre mai mari nu înseamnă mai mult, întregi de mărimi diferite, bucăți neegale),
// aplicații: ceasul (două sferturi de oră = o jumătate de oră) și banii. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-fractii-echivalente-complet', baza: 'cl2-fractii-echivalente', titlu: 'Fracții egale: o jumătate = două sferturi', icon: '🍫', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-fractii-echivalente'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', PORT = '#f97316', CREM = '#fef3c7', MARO = '#7c2d12';
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
// o pizza (cerc) tăiată în `n` felii egale, din care primele `col` sunt colorate (de sus, în sensul acelor de ceas)
const pizza = (n, col) => svg(Array.from({ length: n }, (_, i) => {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
  return `<path d="M60,60 L${p(a0)} A52,52 0 0 1 ${p(a1)} Z" fill="${i < col ? PORT : CREM}" stroke="${MARO}" stroke-width="2.5"/>`;
}).join(''), 120, 120);
const fr = (n, col, x = 312, y = 130, m = 180, alt = {}) => ({ k: `p${x}`, img: pizza(n, col), x, y, m, ...alt });
const scris = (w, x = 312, y = 290) => ({ k: `s${x}`, w, box: true, bg: GALBEN, m: 32, x, y });
// o ciocolată ruptă în bucăți, primele `col` colorate; `taieturi` = unde e ruptă (de la 0 la 1), altfel în bucăți egale
const bara = (n, col, taieturi) => {
  const t = [0, ...(taieturi || Array.from({ length: n - 1 }, (_, i) => (i + 1) / n)), 1];
  return svg(t.slice(0, -1).map((a, i) => `<rect x="${(6 + a * 188).toFixed(1)}" y="6" width="${((t[i + 1] - a) * 188).toFixed(1)}" height="88" rx="4" fill="${i < col ? PORT : '#92400e'}" stroke="#fef3c7" stroke-width="3"/>`).join(''), 200, 100);
};
const ciocolata = (k, img, x, y, l) => ({ k, img, x, y, m: 280, h: 120, l });
// o foaie de hârtie: 0 = întreagă, 1 = îndoită o dată (jumătatea din stânga colorată), 2 = îndoită de două ori (aceeași jumătate = două sferturi)
const foaie = (stare) => {
  const linie = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MARO}" stroke-width="2" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>`;
  return svg(`<rect x="2" y="2" width="156" height="96" fill="#ffffff" stroke="${MARO}" stroke-width="2" vector-effect="non-scaling-stroke"/>`
    + (stare ? `<rect x="2" y="2" width="78" height="96" fill="${PORT}"/>${linie(80, 2, 80, 98)}` : '')
    + (stare === 2 ? linie(2, 50, 158, 50) : ''), 160, 100);
};
const FOAIE = (stare, l) => ({ k: 'foaie', img: foaie(stare), x: 312, y: 140, m: 320, h: 200, l });
// `n` obiecte puse în `g` grupe egale; în fiecare grupă stau pe rânduri de câte cinci; grupele din `lum` pulsează
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="14" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
const grupe = (n, g, e, lum = [], y0 = 110) => {
  const cate = n / g, P = 36, pe = Math.min(cate, 5), rd = Math.ceil(cate / 5), gw = pe * P + 22, gh = rd * P + 22;
  const cols = 624 / (g + 1) >= gw + 10 ? g : Math.ceil(g / 2), rows = Math.ceil(g / cols);
  return Array.from({ length: g }, (_, i) => {
    const cx = Math.round((624 * ((i % cols) + 1)) / (cols + 1)), cy = Math.round(y0 + (Math.floor(i / cols) - (rows - 1) / 2) * (gh + 14));
    return [{ k: `g${i}`, img: RAMA, x: cx, y: cy, m: gw, h: gh },
      ...Array.from({ length: cate }, (_, j) => ({ k: `o${i * cate + j}`, e, m: 30, x: Math.round(cx + ((j % 5) - (Math.min(cate - Math.floor(j / 5) * 5, 5) - 1) / 2) * P), y: Math.round(cy + (Math.floor(j / 5) - (rd - 1) / 2) * P), lumina: lum.includes(i) }))];
  }).flat();
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre fracțiile echivalente. Vom vedea că aceeași bucată dintr-un întreg poate avea două nume.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am primit o jumătate de pizza. Fratele meu a primit două sferturi dintr-o pizza la fel de mare. El are două bucăți, deci are mai mult?', s: { obiecte: [fr(2, 1, 170), fr(4, 2, 454), scris('1/2', 170), scris('2/4', 454)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Hai să cercetăm! Numărul bucăților nu ne spune tot. Contează și cât de mare este fiecare bucată.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uită-te la partea colorată a fiecărei pizze. Dacă am pune o pizza peste cealaltă, partea colorată ar acoperi exact același loc. Ați primit la fel de mult!', s: { obiecte: [fr(2, 1, 170, 130, 180, { lumina: true }), fr(4, 2, 454, 130, 180, { lumina: true }), scris('1/2', 170), scris('2/4', 454)] } },
  { c: 'B', poza: 'arata', t: 'Spunem că o jumătate este egală cu două sferturi. Pe tablă scriem: unu supra doi egal doi supra patru.', s: { obiecte: [fr(2, 1, 170), fr(4, 2, 454)], creta: ['!1/2 = 2/4'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Fracțiile care arată aceeași parte din întreg se numesc fracții echivalente. Echivalent înseamnă că valorează la fel, chiar dacă se scrie altfel.', s: { obiecte: [{ k: 'f1', w: '1/2', box: true, bg: GALBEN, m: 44, x: 200, y: 120 }, { k: 'feg', w: '=', m: 48, x: 312, y: 116 }, { k: 'f2', w: '2/4', box: true, bg: GALBEN, m: 44, x: 424, y: 120 }, { k: 'fnume', w: 'fracții echivalente', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 230 }], creta: [] } },
  { c: 'B', q: { text: 'Ce sunt fracțiile echivalente?', var: ['aceeași parte, alt nume', 'aceleași cifre', 'tot atâtea bucăți'], corect: 'aceeași parte, alt nume', bine: 'Corect! Fracțiile echivalente arată aceeași parte din întreg, dar au nume diferite.', rau: 'Fracțiile echivalente arată aceeași parte din întreg. O jumătate și două sferturi au cifre și bucăți diferite, dar sunt la fel de mari.' } },
  { c: 'B', poza: 'arata', t: 'Poți verifica și cu o foaie de hârtie. O îndoi o dată, pe mijloc. Când o deschizi, are două jumătăți. Colorezi o jumătate.', s: { obiecte: [FOAIE(1, 'două jumătăți')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum îndoi foaia încă o dată. Când o deschizi, are patru sferturi. Jumătatea colorată acoperă exact două sferturi.', s: { obiecte: [FOAIE(2, 'patru sferturi')] } },
  { c: 'B', q: { text: 'Câte sferturi acoperă jumătatea colorată?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Jumătatea colorată acoperă două sferturi. O jumătate este egală cu două sferturi.', rau: 'Numără sferturile colorate: sus unul, jos unul. Sunt două sferturi, cât o jumătate.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, cu o ciocolată. Sus am rupt-o în două: avem jumătăți. Jos am rupt fiecare jumătate în două: avem sferturi.', s: { obiecte: [ciocolata('c1', bara(2, 1), 312, 95, 'jumătăți'), ciocolata('c2', bara(4, 2), 312, 265, 'sferturi')], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Jumătatea colorată de sus este cât două sferturi colorate de jos!' },
  { c: 'B', poza: 'arata', t: 'Merge și cu numere. Opt mere în două grupe egale: jumătate din opt înseamnă patru mere.', s: { obiecte: grupe(8, 2, '🍎', [0]), creta: ['jumătate din 8 = 8 : 2 = 4'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum aceleași opt mere, în patru grupe egale. Un sfert din opt înseamnă două mere. Două sferturi înseamnă două grupe: doi plus doi, tot patru mere!', s: { obiecte: grupe(8, 4, '🍎', [0, 1]), creta: ['un sfert din 8 = 8 : 4 = 2', '!două sferturi din 8 = 2 + 2 = 4'], cretaY: 250 } },
  { c: 'B', q: { text: 'Două sferturi din 12 = ?', rostit: 'Un sfert din doisprezece este trei. Cât sunt două sferturi din doisprezece?', var: [6, 3, 8], corect: 6, bine: 'Bravo! Trei plus trei egal șase. Două sferturi din doisprezece sunt șase.', rau: 'Un sfert din doisprezece este trei. Două sferturi sunt trei plus trei, adică șase.' }, s: { obiecte: grupe(12, 4, '🍓', [0, 1]), creta: ['un sfert din 12 = 3', 'două sferturi din 12 = ?'], cretaY: 270 } },
  { c: 'C', poza: 'gandeste', t: 'Și jumătate din doisprezece este tot șase! Deci se potrivește din nou.', s: { creta: ['jumătate din 12 = 6', 'două sferturi din 12 = 3 + 3 = 6'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Și întregul are mai multe nume. Două jumătăți fac un întreg. Patru sferturi fac și ele un întreg.', s: { obiecte: [fr(2, 2, 170), fr(4, 4, 454)], creta: ['2 jumătăți = un întreg', '4 sferturi = un întreg'], cretaY: 280 } },
  { c: 'B', q: { text: 'Două jumătăți sunt cât … sferturi?', rostit: 'Două jumătăți sunt cât câte sferturi?', var: [4, 2, 1], corect: 4, bine: 'Corect! Fiecare jumătate are două sferturi, deci două jumătăți au patru sferturi: un întreg.', rau: 'O jumătate este cât două sferturi. Două jumătăți sunt cât patru sferturi, adică un întreg.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cifrele mai mari nu înseamnă o bucată mai mare. Doi supra patru are cifre mai mari decât unu supra doi, dar bucata este la fel de mare.', s: { obiecte: [fr(2, 1, 170), fr(4, 2, 454), scris('1/2', 170), scris('2/4', 454)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comparăm bucăți din întregi la fel de mari. Jumătate dintr-o pizza mică nu este cât două sferturi dintr-o pizza mare.', s: { obiecte: [{ ...fr(2, 1, 170, 150, 110), l: 'Mihai: pizza mică' }, { ...fr(4, 2, 454, 150, 230), l: 'Radu: pizza mare' }] } },
  { c: 'B', q: { text: 'Mihai are o jumătate din pizza mică, Radu două sferturi din pizza mare. Cine are mai mult?', rostit: 'Mihai are o jumătate dintr-o pizza mică. Radu are două sferturi dintr-o pizza mare. Cine are mai mult?', var: ['Radu', 'Mihai', 'au la fel'], corect: 'Radu', bine: 'Bravo! Pizzele nu sunt la fel de mari, deci bucățile nu sunt egale. Radu are mai mult.', rau: 'O jumătate este cât două sferturi doar din întregi la fel de mari. Aici pizza lui Radu este mai mare, deci el are mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: sferturile sunt părți egale. Această ciocolată e ruptă în patru bucăți neegale. Două bucăți nu fac neapărat o jumătate.', s: { obiecte: [ciocolata('c1', bara(2, 1), 312, 95, 'o jumătate'), ciocolata('c2', bara(4, 2, [0.15, 0.35, 0.6]), 312, 265, 'patru bucăți neegale: nu sunt sferturi')] } },
  { c: 'B', q: { text: 'Ce fracție este echivalentă cu 1/2?', rostit: 'Ce fracție este echivalentă cu o jumătate?', var: ['2/4', '1/4'], corect: '2/4', bine: 'Perfect! O jumătate este egală cu două sferturi.', rau: 'Un sfert este doar jumătate dintr-o jumătate. O jumătate este egală cu două sferturi.' }, s: { obiecte: [fr(2, 1, 312, 150, 200)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fracțiile echivalente sunt și pe ceas. O oră are șaizeci de minute. Jumătate de oră înseamnă treizeci de minute. Un sfert de oră înseamnă cincisprezece minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 90, x: 312, y: 70 }, { k: 'h1', w: 'o oră = 60 de minute', box: true, bg: GALBEN, m: 26, x: 312, y: 160 }, { k: 'h2', w: 'o jumătate de oră = 30 de minute', box: true, bg: GALBEN, m: 26, x: 312, y: 225 }, { k: 'h3', w: 'un sfert de oră = 15 minute', box: true, bg: GALBEN, m: 26, x: 312, y: 290 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două sferturi de oră înseamnă cincisprezece plus cincisprezece, adică treizeci de minute. Exact o jumătate de oră!', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 90, x: 312, y: 70 }, { k: 'h3', w: 'un sfert de oră = 15 minute', box: true, bg: GALBEN, m: 26, x: 312, y: 160 }], creta: ['15 + 15 = 30', '!două sferturi de oră = o jumătate de oră'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ana citește două sferturi de oră. Câte minute citește?', var: [30, 15, 60], corect: 30, bine: 'Corect! Cincisprezece plus cincisprezece egal treizeci de minute, adică o jumătate de oră.', rau: 'Un sfert de oră are cincisprezece minute. Două sferturi au cincisprezece plus cincisprezece, adică treizeci de minute.' }, s: { obiecte: [{ k: 'ceas', e: '📖', m: 120, x: 312, y: 140 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și cu banii. Tata are douăzeci de lei. Îi dă Mariei jumătate din ei. Îi dă lui Dan două sferturi din ei. Cine primește mai mult?', s: { obiecte: [{ k: 'bani', e: '💰', l: '20 de lei', m: 90, x: 312, y: 110 }], creta: ['jumătate din 20 = ?', 'două sferturi din 20 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: 'Cine primește mai mult: Maria sau Dan?', var: ['primesc la fel', 'Maria', 'Dan'], corect: 'primesc la fel', bine: 'Bravo! Jumătate din douăzeci este zece. Un sfert din douăzeci este cinci, iar două sferturi sunt cinci plus cinci, tot zece lei.', rau: 'Jumătate din douăzeci înseamnă zece lei. Două sferturi înseamnă cinci plus cinci, tot zece lei. Primesc la fel.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! O jumătate și două sferturi sunt aceeași bucată, cu nume diferite. Și eu cu fratele meu am primit la fel!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt fracțiile echivalente.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții echivalente', randuri: ['Fracții echivalente: aceeași parte din întreg, alt nume.', 'O jumătate este cât două sferturi.', 'Două jumătăți sau patru sferturi fac un întreg.', 'Jumătate din 8 = 4. Două sferturi din 8 = 2 + 2 = 4.', 'Două sferturi de oră fac o jumătate de oră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O jumătate este cât două sferturi. Două jumătăți sau patru sferturi fac un întreg.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O jumătate este egală cu…', 'O jumătate este egală cu câte sferturi?', 'două sferturi', ['un sfert', 'patru sferturi']),
    b('1/2 = ?/4', 'O jumătate este egală cu câte sferturi? Ce număr lipsește?', 2, [1, 4]),
    b('Câte sferturi fac un întreg?', null, 4, [2, 1]),
    // mediu
    e('Două sferturi din 16 = ?', 'Cât sunt două sferturi din șaisprezece?', 8, [4, 2], 'Află un sfert, împărțind la patru, apoi ia-l de două ori.'),
    e('Două sferturi sunt cât…', 'Două sferturi sunt cât ce parte din întreg?', 'o jumătate', ['un sfert', 'un întreg']),
    e('🕒 Două sferturi de oră = ? minute', 'Câte minute sunt două sferturi de oră?', 30, [15, 60], 'Un sfert de oră are cincisprezece minute.'),
    // de gândire
    e('🍫 Ana mănâncă o jumătate de ciocolată, Ion două sferturi dintr-una la fel. Cine a mâncat mai mult?', 'Ana mănâncă o jumătate de ciocolată. Ion mănâncă două sferturi dintr-o ciocolată la fel. Cine a mâncat mai mult?', 'la fel', ['Ana', 'Ion'], 'Ciocolatele sunt la fel de mari. O jumătate este cât două sferturi.'),
    e('Jumătate din 20 = două sferturi din …?', 'Jumătate din douăzeci este egală cu două sferturi din ce număr?', 20, [10, 40], 'Fracțiile echivalente se compară din același întreg.'),
  ];
}
