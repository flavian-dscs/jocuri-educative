// Matematică și explorarea mediului, clasa a II-a: Sutele întregi (100, 200, …, 1000): 10 zeci = 100, 10 sute = 1000; numărăm din sută în sută, citim și scriem. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sute-intregi', titlu: 'Sutele întregi: de la 100 la 1000', icon: '💯', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-sute-intregi'] };
export const CAPITOLE = ['Pornim', 'O sută', 'Din sută în sută', 'Încearcă tu', 'Regula'];

// zece cartonașe „10” (zeci), pe două rânduri de câte cinci
const zeci = () => Array.from({ length: 10 }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 30, x: 112 + (i % 5) * 100, y: i < 5 ? 80 : 160 }));
// n cartonașe mari, albastre, „100” (sute), câte cinci pe un rând; cele din `lum` sunt luminate
const sute = (n, { lum = [], y = 80 } = {}) => Array.from({ length: n }, (_, i) => {
  const r = Math.floor(i / 5), pe = Math.min(5, n - r * 5), j = i % 5;
  return { k: `s${i}`, w: '100', box: true, bg: '#93c5fd', m: 34, x: Math.round(312 + (j - (pe - 1) / 2) * 110), y: y + r * 90, lumina: lum.includes(i) };
});
// sutele întregi pe cartonașe, de la 100 la 1000, pe două rânduri
const toate = (lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `t${i}`, w: String((i + 1) * 100), box: true, m: 28, bg: lum.includes((i + 1) * 100) ? '#fde68a' : '#fffbea', lumina: lum.includes((i + 1) * 100), x: 92 + (i % 5) * 110, y: i < 5 ? 80 : 170 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa întâi am numărat până la o sută. Azi mergem mai departe, din sută în sută, până la o mie!' },
  { c: 'C', poza: 'gandeste', t: 'O mie? E foarte mult! Cum număr atât de departe?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești? Zece unități formează un grup de zece. Uite acum zece cartonașe, fiecare cu câte un grup de zece.', s: { obiecte: zeci(), creta: ['10 zeci = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Le strângem pe toate într-un cartonaș mare și albastru. Zece zeci fac o sută!', s: { obiecte: [{ k: 's0', w: '100', box: true, bg: '#93c5fd', m: 60, x: 312, y: 120, lumina: true }], creta: ['!10 zeci = 100'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm cartonașele mari, din sută în sută: o sută, două sute, trei sute.', s: { obiecte: sute(3), creta: ['100, 200, 300'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe: patru sute, cinci sute, șase sute, șapte sute, opt sute, nouă sute.', s: { obiecte: toate([400, 500, 600, 700, 800, 900]).slice(0, 9), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și după nouă sute? Zece sute! Zece sute fac o mie. O mie se scrie cu patru cifre: unu, apoi trei cifre zero.', s: { obiecte: sute(10), creta: ['!10 sute = 1000'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Toate sutele întregi se termină cu două cifre zero. De ce?', s: { obiecte: toate(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru că au doar sute întregi, fără zeci și fără unități. Patru sute înseamnă patru sute, zero zeci și zero unități.', s: { obiecte: sute(4), creta: ['400 = 4 sute, 0 zeci, 0 unități'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Când citim sau scriem cu litere, avem grijă: spunem o sută, dar două sute, trei sute și tot așa.', s: { obiecte: [{ k: 'a', w: '100', box: true, bg: '#93c5fd', m: 32, x: 140, y: 90 }, { k: 'b', w: 'o sută', box: true, m: 30, x: 400, y: 90 }, { k: 'c', w: '200', box: true, bg: '#93c5fd', m: 32, x: 140, y: 190 }, { k: 'd', w: 'două sute', box: true, m: 30, x: 400, y: 190 }], creta: [] } },
  { cap: 3, c: 'B', q: { text: 'Câte sute are 700?', rostit: 'Câte sute are numărul șapte sute?', var: [7, 70, 700], corect: 7, bine: 'Corect! Șapte sute înseamnă șapte cartonașe mari, de câte o sută.', rau: 'Șapte sute înseamnă șapte sute întregi. Răspunsul este șapte.' }, s: { obiecte: sute(7) } },
  { c: 'B', q: { text: '300, 400, ?, 600', rostit: 'Trei sute, patru sute, ce număr urmează, înainte de șase sute?', var: [500, 450, 410], corect: 500, bine: 'Bravo! Din sută în sută: trei sute, patru sute, cinci sute, șase sute.', rau: 'Numărăm din sută în sută: după patru sute vine cinci sute.' }, s: { obiecte: [], creta: ['300, 400, ?, 600'], cretaY: 150 } },
  { c: 'B', q: { text: '6 sute = ?', rostit: 'Șase sute. Cum se scrie cu cifre?', var: [600, 6, 60], corect: 600, bine: 'Perfect! Șase, apoi două cifre zero: șase sute.', rau: 'Șase sute se scrie cu șase și două cifre zero: șase sute.' }, s: { obiecte: sute(6), creta: [] } },
  { c: 'B', q: { text: 'Din 100 în 100: ce vine după 900?', rostit: 'Numărăm din sută în sută. Ce număr vine după nouă sute?', var: [1000, 901, 910], corect: 1000, bine: 'Super! Nouă sute și încă o sută fac zece sute: o mie.', rau: 'Din sută în sută, după nouă sute vine o mie.' }, s: { obiecte: [], creta: ['…, 800, 900, ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cum se citește 200?', rostit: 'Cum se citește numărul de pe tablă?', var: ['două sute', 'doi sute', 'douăzeci'], corect: 'două sute', bine: 'Bravo! Spunem două sute.', rau: 'Spunem două sute, la fel cum spunem două mere.' }, s: { obiecte: [{ k: 'n', w: '200', box: true, bg: '#93c5fd', m: 60, x: 312, y: 130 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr sutele și pun două cifre zero la sfârșit.', s: { obiecte: toate([200, 500, 1000]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum sunt făcute sutele întregi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sutele întregi', randuri: ['10 zeci = 100, iar 10 sute = 1000.', 'Sutele întregi au 0 zeci și 0 unități.', 'Spunem: o sută, două sute, trei sute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numără din sută în sută: 100, 200, 300, …, 1000.' });
  return [
    e('4 sute = ?', 'Patru sute. Cum se scrie cu cifre?', 400, [40, 4]),
    e('Câte sute are 800?', 'Câte sute are numărul opt sute?', 8, [80, 800]),
    e('500, 600, ?, 800', 'Cinci sute, șase sute, ce număr urmează, înainte de opt sute?', 700, [650, 900]),
    e('Din 100 în 100: ce vine înainte de 300?', 'Numărând din sută în sută, ce număr vine înainte de trei sute?', 200, [299, 400]),
    e('10 sute = ?', 'Zece sute. Ce număr este?', 1000, [100, 10]),
    e('10 zeci = ?', 'Zece zeci. Ce număr este?', 100, [10, 1000]),
  ];
}
