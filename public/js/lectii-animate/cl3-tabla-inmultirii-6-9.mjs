// Matematică, clasa a III-a: Tabla înmulțirii cu 6, 7, 8 și 9 (doar zece înmulțiri sunt cu adevărat noi; ori 6 = dublul lui ori 3, ori 8 = dublăm de trei ori, ori 9 = ori 10 minus o dată, ori 7 = ori 5 plus ori 2; suma cifrelor la ori 9). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-inmultirii-6-9', titlu: 'Tabla înmulțirii cu 6, 7, 8 și 9', icon: '🧠', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-inmultirii-6-9'] };
export const CAPITOLE = ['Pornim', 'Ce rămâne', 'Trucuri', 'Încearcă tu', 'Regula'];

// cele zece înmulțiri cu adevărat noi, pe două rânduri; `lum` = cele luminate; `gata` = cele deja aflate (cu rezultat)
const NOI = [[6, 6], [6, 7], [6, 8], [6, 9], [7, 7], [7, 8], [7, 9], [8, 8], [8, 9], [9, 9]];
const noi = ({ lum = [], gata = [] } = {}) => NOI.map(([a, b], i) => {
  const k = `${a}x${b}`;
  return { k: `n${k}`, w: `${a} × ${b}${gata.includes(k) ? ` = ${a * b}` : ''}`, box: true, bg: gata.includes(k) ? '#bbf7d0' : lum.includes(k) ? '#fde68a' : '#fffbea', m: 24, x: 70 + (i % 5) * 121, y: i < 5 ? 60 : 140, lumina: lum.includes(k) };
});
// rândul cu 9, scris cu creta pe două coloane
const randNoua = (lum = []) => Array.from({ length: 10 }, (_, j) => ({ k: `r${j + 1}`, w: `9 × ${j + 1} = ${9 * (j + 1)}`, m: 30, x: j < 5 ? 170 : 450, y: 50 + (j % 5) * 62, lumina: lum.includes(j + 1) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cucerim ultimele rânduri ale tablei înmulțirii: cu șase, cu șapte, cu opt și cu nouă.' },
  { c: 'C', poza: 'gandeste', t: 'Astea sunt cele mai grele. Și sunt atât de multe de învățat!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să vedem câte sunt cu adevărat noi. Rândurile cu zero, unu, doi, trei, patru, cinci și zece le știi deja. Și, dacă schimbi ordinea factorilor, știi și șase ori trei, șapte ori cinci sau opt ori patru.', s: { creta: ['6 × 3 = 3 × 6 = 18', '7 × 5 = 5 × 7 = 35', '8 × 4 = 4 × 8 = 32'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Rămân doar zece înmulțiri cu adevărat noi! Le vezi pe tablă. Azi le aflăm pe toate, cu câte un truc.', s: { obiecte: noi(), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Trucul pentru șase: șase este dublul lui trei. Șase ori șapte este dublul lui trei ori șapte. Trei ori șapte fac douăzeci și unu, iar dublul lui este patruzeci și doi. La fel, șase ori șase este dublul lui optsprezece: treizeci și șase.', s: { obiecte: noi({ lum: ['6x7', '6x6'] }), creta: ['!6 × 7 = 21 + 21 = 42', '!6 × 6 = 18 + 18 = 36'], cretaY: 230 } },
  { c: 'B', q: { text: '6 × 8 = ?', rostit: 'Șase ori opt. Trei ori opt fac douăzeci și patru. Cât face?', var: [48, 42, 54], corect: 48, bine: 'Bravo! Dublul lui douăzeci și patru este patruzeci și opt.', rau: 'Șase este dublul lui trei. Trei ori opt fac douăzeci și patru, iar dublul lui este patruzeci și opt.' }, s: { obiecte: noi({ lum: ['6x8'], gata: ['6x6', '6x7'] }), creta: ['3 × 8 = 24', '6 × 8 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru opt: dublăm de trei ori. Opt ori șapte: pornim de la șapte, apoi paisprezece, apoi douăzeci și opt, apoi cincizeci și șase.', s: { obiecte: noi({ lum: ['7x8'], gata: ['6x6', '6x7', '6x8'] }), creta: ['7 → 14 → 28 → 56', '!8 × 7 = 56'] } },
  { c: 'B', q: { text: '8 × 8 = ?', rostit: 'Opt ori opt. Dublează opt de trei ori. Cât face?', var: [64, 56, 72], corect: 64, bine: 'Corect! Opt, șaisprezece, treizeci și doi, șaizeci și patru.', rau: 'Dublăm de trei ori: opt, șaisprezece, treizeci și doi, șaizeci și patru.' }, s: { obiecte: noi({ lum: ['8x8'], gata: ['6x6', '6x7', '6x8', '7x8'] }), creta: ['8 → 16 → 32 → ?'] } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru nouă: nouă este cu unu mai puțin decât zece. Nouă ori șase este zece ori șase minus încă o dată șase: șaizeci minus șase, adică cincizeci și patru.', s: { obiecte: noi({ lum: ['6x9'], gata: ['6x6', '6x7', '6x8', '7x8', '8x8'] }), creta: ['10 × 6 = 60', '!9 × 6 = 60 − 6 = 54'] } },
  { c: 'B', poza: 'arata', t: 'Și un secret frumos: la rândul cu nouă, cifrele produsului adunate dau mereu nouă. Optsprezece: unu plus opt. Douăzeci și șapte: doi plus șapte. Cincizeci și patru: cinci plus patru.', s: { obiecte: randNoua([2, 3, 6]), creta: [] } },
  { c: 'B', q: { text: '9 × 7 = ?', rostit: 'Nouă ori șapte. Cât face?', var: [63, 56, 72], corect: 63, bine: 'Bravo! Șaptezeci minus șapte fac șaizeci și trei. Și șase plus trei fac nouă!', rau: 'Zece ori șapte fac șaptezeci. Scădem șapte și obținem șaizeci și trei.' }, s: { obiecte: randNoua([7]).map((o) => (o.k === 'r7' ? { ...o, w: '9 × 7 = ?' } : o)) } },
  { c: 'B', poza: 'arata', t: 'La șapte ne ajută ce știm deja. Șapte ori șapte este cinci ori șapte plus doi ori șapte: treizeci și cinci plus paisprezece, adică patruzeci și nouă.', s: { obiecte: noi({ lum: ['7x7'], gata: ['6x6', '6x7', '6x8', '7x8', '8x8', '6x9'] }), creta: ['7 × 7 = 5 × 7 + 2 × 7', '!7 × 7 = 35 + 14 = 49'], cretaY: 230 } },
  { cap: 3, c: 'B', q: { text: '7 × 8 = ?', rostit: 'Șapte ori opt. Cât face?', var: [56, 54, 63], corect: 56, bine: 'Perfect! Un truc de ținut minte: cinci, șase, șapte, opt. Cincizeci și șase este șapte ori opt.', rau: 'Dublăm șapte de trei ori: paisprezece, douăzeci și opt, cincizeci și șase.' }, s: { obiecte: noi({ gata: ['6x6', '6x7', '6x8', '8x8', '6x9', '7x7'] }), creta: ['7 × 8 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '9 × 9 = ?', rostit: 'Nouă ori nouă. Cât face?', var: [81, 72, 99], corect: 81, bine: 'Bravo! Nouăzeci minus nouă fac optzeci și unu.', rau: 'Zece ori nouă fac nouăzeci. Scădem nouă și obținem optzeci și unu.' }, s: { obiecte: noi({ gata: ['6x6', '6x7', '6x8', '7x8', '8x8', '6x9', '7x7'] }), creta: ['9 × 9 = ?'] } },
  { c: 'B', q: { text: '📅 9 săptămâni a câte 7 zile. Câte zile?', rostit: 'O săptămână are șapte zile. Câte zile au nouă săptămâni?', var: [63, 56, 16], corect: 63, bine: 'Corect! Nouă ori șapte egal șaizeci și trei de zile.', rau: 'Luăm de nouă ori câte șapte. Șaptezeci minus șapte fac șaizeci și trei.' }, s: { obiecte: noi({ gata: ['6x6', '6x7', '6x8', '7x8', '8x8', '6x9', '7x7', '9x9', '7x9'] }), creta: ['9 × 7 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Rămân doar zece înmulțiri noi, iar pentru fiecare am un truc: dublez, scad sau despart în bucăți.', s: { obiecte: noi({ gata: NOI.map(([a, b]) => `${a}x${b}`) }), creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru rândurile mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 6, 7, 8 și 9', randuri: ['Ori 6 este dublul lui ori 3: 6 × 7 = 21 + 21 = 42.', 'La ori 8 dublăm de trei ori: 8 × 7 = 56.', 'Ori 9 este ori 10 minus o dată numărul: 9 × 6 = 60 − 6 = 54.', 'Ori 7 este ori 5 plus ori 2: 7 × 7 = 35 + 14 = 49.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori 6: dublul lui ori 3. Ori 8: dublezi de trei ori. Ori 9: ori 10 minus o dată numărul. Ori 7: ori 5 plus ori 2.' });
  return [
    e('6 × 6 = ?', 'Șase ori șase. Cât face?', 36, [32, 42]),
    e('6 × 9 = ?', 'Șase ori nouă. Cât face?', 54, [56, 45]),
    e('7 × 9 = ?', 'Șapte ori nouă. Cât face?', 63, [61, 72]),
    e('8 × 9 = ?', 'Opt ori nouă. Cât face?', 72, [81, 64]),
    e('8 × 6 = ?', 'Opt ori șase. Cât face?', 48, [42, 46]),
    e('🕷️ Un păianjen are 8 picioare. Câte picioare au 7 păianjeni?', 'Un păianjen are opt picioare. Câte picioare au șapte păianjeni?', 56, [54, 15]),
  ];
}
