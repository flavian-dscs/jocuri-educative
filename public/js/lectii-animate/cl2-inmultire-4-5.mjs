// Matematică și explorarea mediului, clasa a II-a: Tabla înmulțirii cu 4 și cu 5 (ori 4 = dublul dublului; ori 5 se termină cu 0 sau cu 5). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-4-5', titlu: 'Înmulțirea cu 4 și cu 5', icon: '🖐️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-4-5'] };
export const CAPITOLE = ['Pornim', 'Ori 4', 'Ori 5', 'Încearcă tu', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm tabla înmulțirii cu patru și cu cinci.' },
  { c: 'C', poza: 'gandeste', t: 'Există trucuri și pentru acestea?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că da! Pentru fiecare rând avem câte un truc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rândul cu patru. Rezultatele cresc din patru în patru: patru, opt, doisprezece, șaisprezece.', s: { obiecte: randTabla(4) } },
  { c: 'B', poza: 'arata', t: 'Trucul: ori patru înseamnă dublul dublului. Patru ori șase: dublul lui șase e doisprezece, iar dublul lui doisprezece e douăzeci și patru.', s: { obiecte: randTabla(4, { lum: [6] }), creta: ['6 → 12 → 24'], cretaY: 320 } },
  { c: 'B', q: { text: '4 × 7 = ?', rostit: 'Patru ori șapte. Dublul lui șapte e paisprezece. Cât fac?', var: [28, 24, 21], corect: 28, bine: 'Bravo! Dublul lui paisprezece e douăzeci și opt.', rau: 'Dublul lui șapte e paisprezece, iar dublul lui paisprezece e douăzeci și opt.' }, s: { obiecte: randTabla(4, { ascunse: [7], lum: [7] }), creta: ['7 → 14 → ?'] } },
  { c: 'B', q: { text: '4 × 9 = ?', rostit: 'Patru ori nouă. Cât fac?', var: [36, 32, 38], corect: 36, bine: 'Corect! Dublul lui nouă e optsprezece, iar dublul lui optsprezece e treizeci și șase.', rau: 'Dublul lui nouă e optsprezece. Dublul lui optsprezece e treizeci și șase.' }, s: { obiecte: randTabla(4, { ascunse: [9], lum: [9] }), creta: ['9 → 18 → ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rândul cu cinci. Numărăm din cinci în cinci, ca degetele mâinilor: cinci, zece, cincisprezece, douăzeci.', s: { obiecte: randTabla(5), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uită-te la ultima cifră: în rândul cu cinci apar doar zero și cinci! Cinci ori un număr par se termină cu zero. Cinci ori un număr impar se termină cu cinci.', s: { obiecte: randTabla(5, { lum: [2, 4, 6, 8, 10] }) } },
  { c: 'B', q: { text: 'Care număr NU este în rândul cu 5?', rostit: 'Care număr nu este în rândul cu cinci?', var: [35, 42, 20], corect: 42, bine: 'Bravo! Patruzeci și doi se termină cu doi, deci nu este în rândul cu cinci.', rau: 'Rezultatele cu cinci se termină doar cu zero sau cu cinci. Patruzeci și doi se termină cu doi.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '5 × 8 = ?', rostit: 'Cinci ori opt. Opt este par. Cât fac?', var: [40, 45, 35], corect: 40, bine: 'Perfect! Opt e par, deci rezultatul se termină cu zero: patruzeci.', rau: 'Opt e par, deci rezultatul se termină cu zero. Cinci ori opt egal patruzeci.' }, s: { obiecte: randTabla(5, { ascunse: [8], lum: [8] }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Pot să încerc fără tablă?', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: '5 × 7 = ?', rostit: 'Cinci ori șapte. Cât fac?', var: [35, 30, 40], corect: 35, bine: 'Bravo! Șapte e impar, deci rezultatul se termină cu cinci: treizeci și cinci.', rau: 'Șapte e impar, deci rezultatul se termină cu cinci. Cinci ori șapte egal treizeci și cinci.' }, s: { creta: ['5 × 7 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '4 × 8 = ?', rostit: 'Patru ori opt. Cât fac?', var: [32, 36, 28], corect: 32, bine: 'Corect! Dublul lui opt e șaisprezece, iar dublul lui șaisprezece e treizeci și doi.', rau: 'Dublul lui opt e șaisprezece. Dublul lui șaisprezece e treizeci și doi.' }, s: { creta: ['4 × 8 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La patru dublez de două ori, iar la cinci mă uit la ultima cifră.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru patru și pentru cinci.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 4 și ori 5', randuri: ['Ori 4 înseamnă dublul dublului: 4 × 6 = 24.', 'Ori 5: rezultatul se termină cu 0 sau cu 5.', 'Par: 5 × 8 = 40. Impar: 5 × 7 = 35.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori patru: fă dublul, apoi încă o dată dublul. Ori cinci: numără din cinci în cinci; rezultatul se termină cu zero sau cu cinci.' });
  return [
    e('4 × 5 = ?', 'Patru ori cinci. Cât fac?', 20, [25, 16]),
    e('5 × 9 = ?', 'Cinci ori nouă. Cât fac?', 45, [40, 50]),
    e('4 × 4 = ?', 'Patru ori patru. Cât fac?', 16, [8, 12]),
    e('5 × 6 = ?', 'Cinci ori șase. Cât fac?', 30, [35, 25]),
    e('4 × 10 = ?', 'Patru ori zece. Cât fac?', 40, [14, 44]),
    e('🐶 6 căței, câte 4 lăbuțe. Câte lăbuțe?', 'Șase căței au câte patru lăbuțe. Câte lăbuțe sunt în total?', 24, [20, 28]),
  ];
}
