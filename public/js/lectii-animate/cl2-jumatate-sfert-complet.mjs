// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Jumătatea și sfertul, pe larg: întregul și părțile lui egale,
// jumătatea (doimea, 1/2) și sfertul (pătrimea, 1/4), jumătatea și sfertul unui număr (împărțim la 2 și la 4), sfertul ca
// „jumătatea jumătății”, dublul (adunăm numărul cu el însuși, înmulțim cu 2) și legătura lui cu jumătatea, capcanele
// (părți neegale, sfertul confundat cu numărul 4, jumătatea confundată cu dublul, un sfert e mai mic decât o jumătate),
// aplicații: timbre, ceasul (jumătatea și sfertul de oră). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-jumatate-sfert-complet', baza: 'cl2-jumatate-sfert', titlu: 'Jumătatea, sfertul și dublul', icon: '🍕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-jumatate-sfert'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', PORT = '#f97316', CREM = '#fef3c7', MARO = '#7c2d12';
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
// o pizza (cerc) tăiată în `n` felii egale, din care primele `col` sunt colorate
const pizza = (n, col) => {
  if (n === 1) return svg(`<circle cx="60" cy="60" r="52" fill="${col ? PORT : CREM}" stroke="${MARO}" stroke-width="2.5"/>`, 120, 120);
  return svg(Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
    return `<path d="M60,60 L${p(a0)} A52,52 0 0 1 ${p(a1)} Z" fill="${i < col ? PORT : CREM}" stroke="${MARO}" stroke-width="2.5"/>`;
  }).join(''), 120, 120);
};
const fr = (n, col, x = 312, y = 130, m = 180, alt = {}) => ({ k: `p${x}`, img: pizza(n, col), x, y, m, ...alt });
const scris = (w, x = 312, y = 290, l) => ({ k: `s${x}`, w, l, box: true, bg: GALBEN, m: 32, x, y });
// un pătrat tăiat în patru părți, cu prima parte colorată: în pătrățele, în fâșii, pe diagonale sau în părți neegale
const PATRATE = {
  grila: [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`),
  fasii: [0, 25, 50, 75].map((x) => `<rect x="${x}" y="0" width="25" height="100"/>`),
  diag: ['0,0 100,0 50,50', '100,0 100,100 50,50', '100,100 0,100 50,50', '0,100 0,0 50,50'].map((p) => `<polygon points="${p}"/>`),
  inegal: [[0, 10], [10, 20], [30, 30], [60, 40]].map(([x, w]) => `<rect x="${x}" y="0" width="${w}" height="100"/>`),
};
const patrat = (fel) => svg(`<g stroke="${MARO}" stroke-width="2" vector-effect="non-scaling-stroke">${PATRATE[fel].map((f, i) => f.replace('/>', ` fill="${i === 0 ? PORT : CREM}"/>`)).join('')}</g>`, 100, 100);
// `n` obiecte puse în `g` grupe egale; în fiecare grupă stau pe rânduri de câte cinci; grupele din `lum` pulsează
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="14" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
const grupe = (n, g, e, lum = [], y0 = 120) => {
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre jumătate, sfert și dublu. Aflăm și numele lor din matematică și unde le folosim în fiecare zi.' },
  { c: 'C', poza: 'gandeste', t: 'Mama mi-a spus: tu primești o jumătate de măr, iar fratele tău un sfert de măr. Cine primește mai mult?', s: { obiecte: [{ k: 'mar', e: '🍎', m: 150, x: 312, y: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Ca să răspundem, aflăm întâi ce sunt jumătatea și sfertul. Totul pornește de la un întreg: un măr întreg, o pizza întreagă, o foaie întreagă.', s: { obiecte: [{ k: 'mar', e: '🍎', l: 'un măr întreg', m: 100, x: 170, y: 150 }, { ...fr(1, 1, 454, 150, 150), l: 'o pizza întreagă' }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tăiem pizza în două părți egale. Fiecare parte este o jumătate. În matematică îi spunem și doime. Pe tablă scriem: unu supra doi.', s: { obiecte: [fr(2, 1), scris('1/2', 312, 290, 'o jumătate = o doime')] } },
  { c: 'B', poza: 'arata', t: 'Acum tăiem pizza în patru părți egale. Fiecare parte este un sfert. În matematică îi spunem și pătrime. Scriem: unu supra patru.', s: { obiecte: [fr(4, 1), scris('1/4', 312, 290, 'un sfert = o pătrime')] } },
  { c: 'B', q: { text: 'Cum se mai numește un sfert?', var: ['pătrime', 'doime', 'întreg'], corect: 'pătrime', bine: 'Corect! Sfertul se mai numește pătrime: o parte din patru părți egale.', rau: 'Sfertul este o parte din patru părți egale, de aceea îi spunem și pătrime. Doimea este jumătatea.' }, s: { obiecte: [fr(4, 1, 312, 150, 200)] } },
  { c: 'B', poza: 'arata', t: 'Dacă punem la loc toate bucățile, avem din nou întregul. Două jumătăți fac un întreg. Patru sferturi fac și ele un întreg.', s: { obiecte: [fr(2, 2, 170), fr(4, 4, 454)], creta: ['2 jumătăți = un întreg', '4 sferturi = un întreg'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Putem afla și jumătatea unui număr. Punem zece baloane în două grupe egale: câte cinci. Jumătate din zece este cinci, adică zece împărțit la doi.', s: { obiecte: grupe(10, 2, '🎈', [0]), creta: ['10 : 2 = 5', '!jumătate din 10 = 5'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru sfert, punem obiectele în patru grupe egale. Douăzeci de nasturi, în patru grupe: câte cinci. Un sfert din douăzeci este cinci, adică douăzeci împărțit la patru.', s: { obiecte: grupe(20, 4, '🔘', [0], 110), creta: ['20 : 4 = 5', '!un sfert din 20 = 5'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Dublul merge invers: luăm numărul de două ori. Dublul lui cinci este zece. Adunăm cinci plus cinci sau înmulțim doi ori cinci.', s: { obiecte: grupe(10, 2, '⭐'), creta: ['5 + 5 = 10', '2 × 5 = 10', '!dublul lui 5 = 10'], cretaY: 230 } },
  { c: 'B', q: { text: 'Dublul lui 8 = ?', rostit: 'Cât este dublul lui opt?', var: [16, 4, 10], corect: 16, bine: 'Bravo! Opt plus opt egal șaisprezece. Dublul lui opt este șaisprezece.', rau: 'Dublul înseamnă de două ori: opt plus opt egal șaisprezece. Patru ar fi jumătatea lui opt.' }, s: { obiecte: [], creta: ['dublul lui 8 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Un truc: sfertul este jumătatea jumătății. Ca să aflu un sfert, înjumătățesc de două ori. Tu spui, eu scriu. Cât este jumătate din douăzeci și patru?', s: { obiecte: [fr(2, 1, 170, 130, 170), fr(4, 1, 454, 130, 170)], creta: ['un sfert din 24 = ?', 'jumătate din 24 = ?'], cretaY: 270 } },
  { c: 'C', poza: 'gandeste', t: 'Douăzeci și patru împărțit la doi egal doisprezece.', s: { creta: ['un sfert din 24 = ?', 'jumătate din 24 = 12'], cretaY: 270 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum jumătate din doisprezece egal șase. Deci un sfert din douăzeci și patru este șase. Verificăm: douăzeci și patru împărțit la patru egal șase.', s: { obiecte: [], creta: ['jumătate din 24 = 12', 'jumătate din 12 = 6', '!un sfert din 24 = 6', 'verificăm: 24 : 4 = 6'], cretaY: 110 } },
  { c: 'B', q: { text: 'Un sfert din 32 = ?', rostit: 'Cât este un sfert din treizeci și doi? Înjumătățește de două ori.', var: [8, 16, 4], corect: 8, bine: 'Corect! Jumătate din treizeci și doi este șaisprezece, iar jumătate din șaisprezece este opt.', rau: 'Înjumătățim de două ori: treizeci și doi, apoi șaisprezece, apoi opt. Un sfert din treizeci și doi este opt.' }, s: { creta: ['un sfert din 32 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Acum încerc eu. Un sfert din doisprezece este patru, pentru că sfertul înseamnă patru!', s: { creta: ['un sfert din 12 = 4 ?'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Atenție! Patru este numărul grupelor, nu ce este într-o grupă. Doisprezece în patru grupe egale: câte trei. Un sfert din doisprezece este trei.', s: { obiecte: grupe(12, 4, '🍪', [0]), creta: ['12 : 4 = 3', '!un sfert din 12 = 3'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Dublul și jumătatea se desfac una pe alta. Jumătate din paisprezece este șapte. Dublul lui șapte este din nou paisprezece. Așa putem face proba.', s: { obiecte: [], creta: ['jumătate din 14 = 7', 'dublul lui 7 = 14'], cretaY: 150 } },
  { c: 'B', q: { text: 'Jumătate din 18 = ?', rostit: 'Cât este jumătate din optsprezece?', var: [9, 36, 8], corect: 9, bine: 'Bravo! Optsprezece împărțit la doi egal nouă. Proba: dublul lui nouă este optsprezece.', rau: 'Jumătatea înseamnă că împărțim la doi: optsprezece împărțit la doi egal nouă. Treizeci și șase ar fi dublul.' }, s: { creta: ['jumătate din 18 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: părțile trebuie să fie egale. Uite patru pătrate tăiate în patru. La trei dintre ele, părțile sunt egale: sunt sferturi, chiar dacă arată diferit. La unul, nu.', s: { obiecte: [['A', 'grila'], ['B', 'diag'], ['C', 'inegal'], ['D', 'fasii']].map(([l, fel], i) => ({ k: `q${l}`, img: patrat(fel), l, m: 110, h: 110, x: Math.round((624 * (i + 1)) / 5), y: 140 })), creta: [] } },
  { c: 'B', q: { text: 'Care pătrat NU este tăiat în sferturi?', var: ['pătratul A', 'pătratul B', 'pătratul C', 'pătratul D'], corect: 'pătratul C', bine: 'Bravo! La pătratul C, fâșiile sunt de mărimi diferite. Nu sunt sferturi.', rau: 'Uită-te la mărimea părților. La pătratul C, fâșiile sunt una îngustă, alta lată. Nu sunt egale, deci nu sunt sferturi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu confunda jumătatea cu dublul. Jumătate din zece este cinci: împărțim. Dublul lui zece este douăzeci: înmulțim. Jumătatea micșorează, dublul mărește.', s: { obiecte: [], creta: ['jumătate din 10 = 10 : 2 = 5', 'dublul lui 10 = 2 × 10 = 20'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: patru este mai mare decât doi, dar un sfert este mai mic decât o jumătate! Cu cât tăiem întregul în mai multe părți, cu atât fiecare parte este mai mică.', s: { obiecte: [fr(2, 1, 170, 140, 180), fr(4, 1, 454, 140, 180), scris('1/2', 170, 300), scris('1/4', 454, 300)], creta: [] } },
  { c: 'B', q: { text: 'Cine primește mai mult din același măr?', var: ['cine ia jumătate', 'cine ia un sfert', 'la fel'], corect: 'cine ia jumătate', bine: 'Corect! Acum știi răspunsul de la început: jumătatea de măr este mai mare decât sfertul.', rau: 'Jumătatea este o parte din două, sfertul este o parte din patru. Jumătatea este mai mare, deci tu primești mai mult.' }, s: { obiecte: [{ k: 'mar', e: '🍎', m: 150, x: 312, y: 150 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă. Andrei are șaisprezece timbre. Îi dă surorii lui jumătate din ele. Câte timbre primește sora?', s: { obiecte: grupe(16, 2, '📮'), creta: ['jumătate din 16 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'Jumătate din 16 = ?', rostit: 'Câte timbre primește sora, dacă primește jumătate din șaisprezece?', var: [8, 32, 4], corect: 8, bine: 'Bravo! Șaisprezece împărțit la doi egal opt. Sora primește opt timbre, iar lui Andrei îi rămân tot opt.', rau: 'Jumătate înseamnă că împărțim la doi: șaisprezece împărțit la doi egal opt timbre.' } },
  { c: 'B', poza: 'arata', t: 'Jumătatea și sfertul sunt și pe ceas. O oră are șaizeci de minute. Jumătate de oră înseamnă treizeci de minute. Sfertul de oră este jumătatea jumătății: cincisprezece minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 90, x: 312, y: 70 }, { k: 'h1', w: 'o oră = 60 de minute', box: true, bg: GALBEN, m: 26, x: 312, y: 160 }, { k: 'h2', w: 'o jumătate de oră = 30 de minute', box: true, bg: GALBEN, m: 26, x: 312, y: 230 }, { k: 'h3', w: 'un sfert de oră = 15 minute', box: true, bg: GALBEN, m: 26, x: 312, y: 300 }], creta: [] } },
  { c: 'B', q: { text: 'Pauza ține un sfert de oră. Câte minute?', rostit: 'Pauza ține un sfert de oră. Câte minute ține pauza?', var: [15, 30, 4], corect: 15, bine: 'Bravo! Un sfert de oră înseamnă cincisprezece minute.', rau: 'O oră are șaizeci de minute. Jumătate înseamnă treizeci, iar jumătatea lui treizeci este cincisprezece minute.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pentru jumătate împart la doi. Pentru sfert împart la patru. Pentru dublu înmulțesc cu doi.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt jumătatea, sfertul și dublul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jumătatea, sfertul, dublul', randuri: ['Jumătatea sau doimea: întregul în 2 părți egale.', 'Sfertul sau pătrimea: întregul în 4 părți egale.', 'Jumătate din 10 = 10 : 2 = 5.', 'Un sfert din 20 = 20 : 4 = 5.', 'Dublul lui 5 = 2 × 5 = 10.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Jumătatea: împărțim la doi. Sfertul: împărțim la patru. Dublul: înmulțim cu doi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Jumătate din 12 = ?', 'Cât este jumătate din doisprezece?', 6, [24, 4]),
    b('Un sfert din 16 = ?', 'Cât este un sfert din șaisprezece?', 4, [8, 12]),
    b('Dublul lui 6 = ?', 'Cât este dublul lui șase?', 12, [3, 8]),
    // mediu
    e('Cum se mai numește jumătatea?', null, 'doime', ['pătrime', 'dublu'], 'Jumătatea este o parte din două părți egale.'),
    e('Un sfert din 40 = ?', 'Cât este un sfert din patruzeci?', 10, [20, 4], 'Înjumătățește de două ori sau împarte la patru.'),
    e('Ce este mai mic: 1/2 sau 1/4 din aceeași pizza?', 'Ce este mai mic: o jumătate sau un sfert din aceeași pizza?', '1/4', ['1/2'], 'Cu cât tăiem în mai multe părți egale, cu atât fiecare parte este mai mică.'),
    // de gândire
    e('🍬 Ioana are 18 bomboane și mănâncă jumătate. Câte îi rămân?', 'Ioana are optsprezece bomboane și mănâncă jumătate din ele. Câte bomboane îi rămân?', 9, [36, 16], 'Dacă mănânci jumătate, rămâne cealaltă jumătate.'),
    e('Jumătatea unui număr este 7. Care este numărul?', 'Jumătatea unui număr este șapte. Care este numărul?', 14, [3, 9], 'Numărul este dublul jumătății lui.'),
  ];
}
