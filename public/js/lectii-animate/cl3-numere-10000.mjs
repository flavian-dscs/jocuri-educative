// Matematică, clasa a III-a: Numerele de la 1000 la 10 000: mia, numărarea din mie în mie, citirea și scrierea numerelor de patru cifre (zero pe locurile goale). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numere-10000', titlu: 'Numerele până la 10 000: formăm, citim, scriem', icon: '🔢', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-numere-0-10000'] };
export const CAPITOLE = ['Pornim', 'Mia', 'Citim', 'Scriem', 'Regula'];

// un cartonaș cu un număr; `l` = cum se citește (scris mic, dedesubt)
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 44, x, y, ...alt });
// zece cartonașe „100”, pe două rânduri (zece sute)
const zeceSute = (lum = false) => Array.from({ length: 10 }, (_, i) => ({ k: `s${i}`, w: '100', box: true, bg: '#bfdbfe', m: 26, x: 92 + (i % 5) * 110, y: i < 5 ? 70 : 140, lumina: lum }));
// miile întregi, de la 1000 la 10 000, pe două rânduri
const mii = (lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `m${i}`, w: i === 9 ? '10 000' : String((i + 1) * 1000), box: true, bg: i === 9 ? '#fde68a' : '#fffbea', m: 26, x: 80 + (i % 5) * 116, y: i < 5 ? 90 : 190, lumina: lum.includes(i + 1) }));
// tabelul M S Z U, cu câte o cifră pe cartonaș; `lum` = locurile luminate ('m', 's', 'z', 'u')
const COL = [['m', 'M', 192], ['s', 'S', 272], ['z', 'Z', 352], ['u', 'U', 432]];
const tabel = (n, lum = [], y = 130) => {
  const c = String(n).padStart(4, '0');
  return [
    ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 32, c: '#fde68a', x, y: y - 70 })),
    ...COL.map(([p, , x], i) => ({ k: `c${p}`, w: c[i], box: true, m: 52, x, y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};
// un număr desenat: cartonașe 1000, 100, 10 și bile pentru unități
const sir = (p, cate, pas, o, y) => Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 + (i - (cate - 1) / 2) * pas), y }));
const desen = (n) => [
  ...sir('dm', Math.floor(n / 1000), 120, { w: '1000', box: true, bg: '#93c5fd', m: 28 }, 50),
  ...sir('ds', Math.floor(n / 100) % 10, 96, { w: '100', box: true, bg: '#bfdbfe', m: 26 }, 120),
  ...sir('dz', Math.floor(n / 10) % 10, 70, { w: '10', box: true, bg: '#dbeafe', m: 24 }, 185),
  ...sir('du', n % 10, 48, { e: '🟡', m: 30 }, 245),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a doua am ajuns până la o mie. Azi pornim mai departe, până la zece mii!' },
  { c: 'C', poza: 'gandeste', t: 'Zece mii? Asta e foarte mult! Cum arată un număr atât de mare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Zece sute fac o mie. O mie se scrie cu patru cifre: unu urmat de trei zerouri.', s: { obiecte: zeceSute(true), creta: ['10 sute = 1000'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm din mie în mie: o mie, două mii, trei mii, și tot așa până la nouă mii. Încă o mie, și ajungem la zece mii!', s: { obiecte: mii([10]), creta: [] } },
  { c: 'B', q: { text: 'Câte cifre are numărul 10 000?', rostit: 'Câte cifre are numărul zece mii?', var: [5, 4, 3], corect: 5, bine: 'Bravo! Zece mii are cinci cifre: unu urmat de patru zerouri. Este cel mai mic număr cu cinci cifre.', rau: 'Numărăm cifrele: unu, zero, zero, zero, zero. Sunt cinci cifre.' }, s: { obiecte: mii([10]) } },
  { c: 'C', poza: 'gandeste', t: 'Și ce numere stau între două mii și trei mii?' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acolo stau numere ca două mii trei sute patruzeci și cinci. Întâi citim miile, apoi restul, exact ca la numerele cu trei cifre.', s: { obiecte: [nr('n', '2345', 312, 80, { m: 60 }), nr('a', '2', 170, 230, { bg: '#fde68a', l: 'două mii' }), nr('b', '345', 420, 230, { l: 'trei sute patruzeci și cinci' })] } },
  { c: 'B', poza: 'arata', t: 'Prima cifră din stânga arată miile. Citim: patru mii șapte sute optsprezece, opt mii cincizeci, șase mii nouă sute.', s: { obiecte: [nr('n1', '4718', 120, 120, { l: 'patru mii șapte sute optsprezece' }), nr('n2', '8050', 312, 240, { l: 'opt mii cincizeci' }), nr('n3', '6900', 504, 120, { l: 'șase mii nouă sute' })] } },
  { c: 'B', q: { text: 'Cum se citește 7015?', rostit: 'Cum se citește numărul de pe tablă?', var: ['șapte mii cincisprezece', 'șapte sute cincisprezece', 'șapte mii cincizeci'], corect: 'șapte mii cincisprezece', bine: 'Corect! Șapte mii, nicio sută, și apoi cincisprezece.', rau: 'Prima cifră arată miile: șapte mii. Locul sutelor e gol, iar la sfârșit avem cincisprezece. Șapte mii cincisprezece.' }, s: { obiecte: [nr('n', '7015', 312, 130, { m: 64 })] } },
  { c: 'B', q: { text: 'Ce număr am format?', rostit: 'Avem patru cartonașe de o mie, trei de o sută, două de zece și șase unități. Ce număr am format?', var: [4326, 4362, 432], corect: 4326, bine: 'Bravo! Patru mii trei sute douăzeci și șase.', rau: 'Patru mii, trei sute, două zeci și șase unități: patru mii trei sute douăzeci și șase.' }, s: { obiecte: desen(4326) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cum scriu cu cifre cinci mii opt? Aud doar două cuvinte, dar numărul are patru cifre!' },
  { c: 'B', poza: 'arata', t: 'Numărul are patru locuri: mii, sute, zeci și unități. Cinci mii opt nu are nici sute, nici zeci, așa că punem zero pe locurile lor: cinci, zero, zero, opt.', s: { obiecte: tabel(5008, ['s', 'z']) } },
  { c: 'B', poza: 'arata', t: 'Atenție la diferență! Cinci mii opt, cinci mii optzeci și cinci mii opt sute sunt numere diferite. Zero ține locul gol.', s: { obiecte: [nr('n1', '5008', 120, 130, { l: 'cinci mii opt' }), nr('n2', '5080', 312, 130, { l: 'cinci mii optzeci' }), nr('n3', '5800', 504, 130, { l: 'cinci mii opt sute' })] } },
  { c: 'B', q: { text: 'Scrie cu cifre: trei mii patruzeci și cinci', rostit: 'Cum se scrie cu cifre numărul trei mii patruzeci și cinci?', var: [3045, 345, 3450, 30045], corect: 3045, bine: 'Corect! Trei mii, zero sute, patru zeci și cinci unități: trei, zero, patru, cinci.', rau: 'Trei mii patruzeci și cinci nu are sute, așa că punem zero pe locul sutelor: trei, zero, patru, cinci.' }, s: { obiecte: tabel(3045, ['s']) } },
  { c: 'B', q: { text: '📚 Biblioteca are două mii nouă sute cincizeci de cărți. Scrie numărul cu cifre.', rostit: 'Biblioteca școlii are două mii nouă sute cincizeci de cărți. Cum se scrie acest număr cu cifre?', var: [2950, 2905, 29050], corect: 2950, bine: 'Bravo! Două mii, nouă sute, cinci zeci și zero unități: două mii nouă sute cincizeci.', rau: 'Două mii nouă sute cincizeci are cinci zeci și nicio unitate. Scriem: doi, nouă, cinci, zero.' }, s: { obiecte: [{ k: 'carti', e: '📚', m: 110, x: 312, y: 130 }] } },
  { c: 'B', q: { text: '9999 + 1 = ?', rostit: 'Nouă mii nouă sute nouăzeci și nouă plus unu. Ce număr obținem?', var: [10000, 9000, 1000], corect: 10000, bine: 'Bravo! Obținem zece mii, primul număr cu cinci cifre.', rau: 'Nouă mii nouă sute nouăzeci și nouă este cel mai mare număr cu patru cifre. Încă unu, și ajungem la zece mii.' }, s: { obiecte: [], creta: ['9999 + 1 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Citesc întâi miile, apoi restul, și pun zero acolo unde lipsește ceva.', s: { creta: ['!9999 + 1 = 10 000'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim și scriem numerele până la zece mii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele până la 10000', randuri: ['10 sute = 1000.', 'Citim întâi miile, apoi restul: 2345.', 'Unde lipsește ceva, scriem zero: 5008.', 'După 9999 urmează 10000, primul număr cu cinci cifre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Prima cifră din stânga arată miile. Citim întâi miile, apoi restul. Unde lipsește ceva, scriem zero.' });
  return [
    e('Scrie cu cifre: șase mii două sute nouă', 'Cum se scrie cu cifre numărul șase mii două sute nouă?', 6209, [629, 6290]),
    e('Cum se citește 8050?', 'Cum se citește numărul scris pe ecran?', 'opt mii cincizeci', ['opt sute cincizeci', 'opt mii cinci sute']),
    e('Ce număr urmează după 4999?', 'Ce număr urmează după patru mii nouă sute nouăzeci și nouă?', 5000, [4998, 5999]),
    e('Câte cifre are numărul 7000?', 'Câte cifre are numărul șapte mii?', 4, [3, 7]),
    e('3000 + 450 = ?', 'Trei mii plus patru sute cincizeci. Ce număr obținem?', 3450, [3045, 7500]),
    e('Scrie cu cifre: patru mii trei sute', 'Cum se scrie cu cifre numărul patru mii trei sute?', 4300, [4003, 430]),
  ];
}
