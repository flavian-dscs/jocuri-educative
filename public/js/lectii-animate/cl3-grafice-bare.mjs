// Matematică, clasa a III-a: Graficul cu bare: titlu, axe, scară din 10 în 10; construim graficul din tabel, bară cu bară; îl interpretăm (cu cât, de câte ori, total). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-grafice-bare', titlu: 'Graficul cu bare: îl construim și îl citim', icon: '📊', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-grafice-cu-bare'] };
export const CAPITOLE = ['Pornim', 'Pregătim graficul', 'Desenăm barele', 'Citim povestea', 'Regula'];

// cărți împrumutate de la biblioteca școlii, pe zile
const DATE = [['luni', 25], ['marți', 40], ['miercuri', 15], ['joi', 35], ['vineri', 50]];
// graficul (SVG 560 × 330): n = câte bare sunt desenate; aprins = bara evidențiată (cu valoarea deasupra)
const grafic = ({ n = 5, aprins = -1, scara = true } = {}) => {
  const y = (v) => 280 - v * 4.4;
  let s = '<rect width="560" height="330" rx="14" fill="#fff"/>';
  s += '<text x="300" y="28" font-size="19" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">Cărți împrumutate de la bibliotecă</text>';
  if (scara) for (let v = 0; v <= 50; v += 10) s += `<line x1="62" x2="540" y1="${y(v)}" y2="${y(v)}" stroke="${v ? '#e2e8f0' : '#64748b'}" stroke-width="${v ? 1.5 : 2.5}"/><text x="50" y="${y(v) + 6}" font-size="16" font-family="Arial" font-weight="700" text-anchor="end" fill="#475569">${v}</text>`;
  s += `<line x1="62" x2="62" y1="${y(54)}" y2="280" stroke="#64748b" stroke-width="2.5"/><line x1="62" x2="540" y1="280" y2="280" stroke="#64748b" stroke-width="2.5"/>`;
  s += '<text x="66" y="44" font-size="13" font-family="Arial" fill="#475569">cărți</text>';
  DATE.forEach(([zi, v], i) => {
    const cx = 112 + i * 94, top = y(v);
    if (i < n) s += `<rect x="${cx - 26}" y="${top}" width="52" height="${280 - top}" rx="4" fill="${i === aprins ? '#f97316' : '#60a5fa'}"/>`;
    if (i === aprins) s += `<text x="${cx}" y="${top - 7}" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${v}</text>`;
    s += `<text x="${cx}" y="304" font-size="16" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${zi}</text>`;
  });
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 330">${s}</svg>`)}`;
};
const GR = (opt) => ({ k: 'gr', img: grafic(opt), x: 312, y: 180, m: 500, h: 295 });
const TABEL = DATE.flatMap(([zi, v], i) => [
  { k: `z${i}`, w: zi, box: true, m: 22, x: 80 + i * 116, y: 140, bg: '#e0f2fe' },
  { k: `v${i}`, w: String(v), box: true, m: 26, x: 80 + i * 116, y: 200 },
]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai citit grafice cu bare. Azi construim noi unul, pas cu pas, și aflăm ce poveste ascund barele.' },
  { c: 'C', poza: 'gandeste', t: 'Construim un grafic? Cu rigla și creioanele colorate?', s: { obiecte: [{ k: 'r', e: '📏', m: 90, x: 230, y: 160 }, { k: 'c', e: '🖍️', m: 90, x: 400, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Da! Biblioteca școlii a notat câte cărți s-au împrumutat în fiecare zi a săptămânii. Mai întâi, datele sunt scrise într-un tabel.', s: { obiecte: [...TABEL, { k: 'carte', e: '📚', m: 70, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Orice grafic are un titlu, care ne spune despre ce este. Apoi desenăm două axe: cea de jos, pentru zile, și cea din stânga, pentru numărul de cărți.', s: { obiecte: [GR({ n: 0, scara: false })] } },
  { c: 'B', poza: 'arata', t: 'Numerele sunt mari, până la cincizeci. Ca să încapă pe foaie, alegem o scară din zece în zece: fiecare linie înseamnă încă zece cărți.', s: { obiecte: [GR({ n: 0 })] } },
  { c: 'B', q: { text: 'Scara crește din 10 în 10. Ce linie urmează după 30?', rostit: 'Scara crește din zece în zece. Ce linie urmează după treizeci?', var: [40, 31, 35], corect: 40, bine: 'Corect! Treizeci plus zece fac patruzeci.', rau: 'Din zece în zece: zece, douăzeci, treizeci, patruzeci.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Luni s-au împrumutat douăzeci și cinci de cărți. Douăzeci și cinci este la mijloc între douăzeci și treizeci. Deci bara se oprește la jumătatea distanței dintre cele două linii.', s: { obiecte: [GR({ n: 1, aprins: 0 })] } },
  { c: 'B', poza: 'arata', t: 'La fel desenăm și celelalte bare: marți patruzeci, miercuri cincisprezece, joi treizeci și cinci, vineri cincizeci.', s: { obiecte: [GR({ n: 5 })] } },
  { c: 'B', q: { text: 'În ce zi s-au împrumutat cele mai puține cărți?', var: ['miercuri', 'luni', 'joi'], corect: 'miercuri', bine: 'Bravo! Bara de miercuri este cea mai scurtă.', rau: 'Cele mai puține cărți înseamnă bara cea mai scurtă: miercuri.' } },
  { c: 'C', poza: 'gandeste', t: 'Barele au toate aceeași lățime și stau la aceeași distanță una de alta. Așa trebuie?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Contează doar înălțimea barei. Lățimile egale ne ajută să comparăm corect, fără să ne păcălească ochii.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim graficul ca pe o poveste. Vineri, la sfârșitul săptămânii, s-au împrumutat cele mai multe cărți: cincizeci. Poate că elevii își iau cărți pentru weekend!', s: { obiecte: [GR({ aprins: 4 })] } },
  { c: 'B', q: { text: 'Cu câte cărți mai multe s-au împrumutat vineri decât miercuri?', rostit: 'Vineri s-au împrumutat cincizeci de cărți, miercuri cincisprezece. Cu câte cărți mai multe vineri?', var: [35, 65, 25], corect: 35, bine: 'Bravo! Cincizeci minus cincisprezece fac treizeci și cinci.', rau: 'Ca să aflăm cu cât mai mult, scădem: cincizeci minus cincisprezece fac treizeci și cinci.' }, s: { obiecte: [GR({ aprins: 2 })], creta: ['50 - 15 = ?'], cretaY: 345 } },
  { c: 'B', q: { text: 'De câte ori mai multe cărți s-au împrumutat vineri decât luni?', rostit: 'Vineri, cincizeci de cărți. Luni, douăzeci și cinci. De câte ori mai multe cărți s-au împrumutat vineri?', var: [2, 25, 5], corect: 2, bine: 'Corect! Cincizeci împărțit la douăzeci și cinci fac doi: vineri, de două ori mai multe. Bara de vineri e de două ori mai înaltă.', rau: 'Douăzeci și cinci plus douăzeci și cinci fac cincizeci. Deci vineri s-au împrumutat de două ori mai multe cărți.' }, s: { obiecte: [GR({ aprins: 0 })], creta: ['50 : 25 = ?'] } },
  { c: 'B', q: { text: 'Câte cărți s-au împrumutat în toată săptămâna?', rostit: 'Douăzeci și cinci, patruzeci, cincisprezece, treizeci și cinci și cincizeci. Câte cărți s-au împrumutat în toată săptămâna?', var: [165, 155, 175], corect: 165, bine: 'Perfect! Douăzeci și cinci plus patruzeci fac șaizeci și cinci, plus cincisprezece fac optzeci, plus treizeci și cinci fac o sută cincisprezece, plus cincizeci fac o sută șaizeci și cinci.', rau: 'Adunăm pe rând: douăzeci și cinci plus patruzeci fac șaizeci și cinci, plus cincisprezece fac optzeci, plus treizeci și cinci fac o sută cincisprezece, plus cincizeci fac o sută șaizeci și cinci.' }, s: { obiecte: [GR({})], creta: ['25 + 40 + 15 + 35 + 50 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Un grafic e ca o poveste spusă cu bare: vezi totul dintr-o privire!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum construim și cum citim un grafic cu bare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Graficul cu bare', randuri: ['Un titlu, două axe și o scară potrivită.', 'Fiecare bară se oprește la numărul ei de pe scară.', 'Comparăm: cu cât mai mult, de câte ori mai mult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citim pe scară unde se oprește bara. „Cu cât” = scădere; „de câte ori” = împărțire.' });
  return [
    e('Scara crește din 5 în 5: 0, 5, 10, 15… Ce urmează după 15?', 'Scara crește din cinci în cinci: zero, cinci, zece, cincisprezece. Ce urmează după cincisprezece?', 20, [16, 25]),
    e('O bară se oprește la mijloc între 20 și 30. Ce număr arată?', 'O bară se oprește la mijloc, între douăzeci și treizeci. Ce număr arată?', 25, [20, 30]),
    e('Bara A arată 40, bara B arată 10. De câte ori este mai mare numărul de la A?', 'Bara A arată patruzeci, bara B arată zece. De câte ori este mai mare numărul de la bara A?', 4, [30, 50]),
    e('Bara A arată 40, bara B arată 10. Cu cât este mai mare numărul de la A?', 'Bara A arată patruzeci, bara B arată zece. Cu cât este mai mare numărul de la bara A?', 30, [4, 50]),
    e('Ce ne spune titlul unui grafic?', null, 'despre ce este graficul', ['ce culoare au barele', 'câte bare sunt']),
    e('Toate barele unui grafic au aceeași…', 'Ce au la fel toate barele unui grafic?', 'lățime', ['înălțime', 'valoare']),
  ];
}
