// Matematică și explorarea mediului, clasa a II-a: Tabla înmulțirii cu 2 și cu 3 (ori 2 = dublul; ori 3 = dublul și încă o dată). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-2-3', titlu: 'Înmulțirea cu 2 și cu 3', icon: '👟', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-2-3'] };
export const CAPITOLE = ['Pornim', 'Ori 2', 'Ori 3', 'Încearcă tu', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm tabla înmulțirii cu doi și cu trei.' },
  { c: 'C', poza: 'gandeste', t: 'Toată tabla? Pare foarte lungă!' },
  { c: 'B', poza: 'bucuros', t: 'Nu-ți face griji! Avem trucuri, iar fiecare rezultat se construiește din cel de dinainte.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ori doi înseamnă dublul: adunăm numărul cu el însuși. Doi ori trei înseamnă trei plus trei, adică șase.', s: { obiecte: [], creta: ['2 × 3 = 3 + 3 = 6'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Iată tot rândul cu doi. Rezultatele cresc din doi în doi: doi, patru, șase, opt, zece.', s: { obiecte: randTabla(2), creta: [] } },
  { c: 'B', q: { text: '2 × 7 = ?', rostit: 'Doi ori șapte. Cât fac?', var: [14, 9, 12], corect: 14, bine: 'Bravo! Dublul lui șapte: șapte plus șapte egal paisprezece.', rau: 'Doi ori șapte este dublul lui șapte: șapte plus șapte egal paisprezece.' }, s: { obiecte: randTabla(2, { ascunse: [7], lum: [7] }) } },
  { c: 'B', q: { text: '2 × 9 = ?', rostit: 'Doi ori nouă. Cât fac?', var: [18, 16, 11], corect: 18, bine: 'Corect! Nouă plus nouă egal optsprezece.', rau: 'Dublul lui nouă: nouă plus nouă egal optsprezece.' }, s: { obiecte: randTabla(2, { ascunse: [9], lum: [9] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum rândul cu trei. Rezultatele cresc din trei în trei: trei, șase, nouă, doisprezece.', s: { obiecte: randTabla(3) } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru trei: facem dublul și mai adăugăm numărul o dată. Trei ori patru: dublul lui patru e opt, plus încă patru, doisprezece.', s: { obiecte: randTabla(3, { lum: [4] }), creta: ['8 + 4 = 12'], cretaY: 320 } },
  { c: 'B', q: { text: '3 × 6 = ?', rostit: 'Trei ori șase. Cât fac?', var: [18, 16, 12], corect: 18, bine: 'Perfect! Dublul lui șase e doisprezece, plus încă șase, optsprezece.', rau: 'Dublul lui șase e doisprezece. Mai adăugăm șase: optsprezece.' }, s: { obiecte: randTabla(3, { ascunse: [6], lum: [6] }), creta: ['12 + 6 = ?'] } },
  { c: 'C', poza: 'gandeste', t: 'Și trei ori opt? Dublul lui opt e șaisprezece, plus încă opt…', s: { obiecte: randTabla(3, { ascunse: [8], lum: [8] }), creta: ['16 + 8 = ?'] } },
  { c: 'B', q: { text: '3 × 8 = ?', rostit: 'Trei ori opt. Cât fac?', var: [24, 22, 26], corect: 24, bine: 'Bravo! Șaisprezece plus opt egal douăzeci și patru.', rau: 'Șaisprezece plus patru fac douăzeci, și încă patru fac douăzeci și patru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}, fără tablă. Gândește-te la trucuri!', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: '2 × 8 = ?', rostit: 'Doi ori opt. Cât fac?', var: [16, 10, 18], corect: 16, bine: 'Bravo! Opt plus opt egal șaisprezece.', rau: 'Dublul lui opt: opt plus opt egal șaisprezece.' }, s: { creta: ['2 × 8 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '3 × 7 = ?', rostit: 'Trei ori șapte. Cât fac?', var: [21, 24, 17], corect: 21, bine: 'Corect! Dublul lui șapte e paisprezece, plus încă șapte, douăzeci și unu.', rau: 'Dublul lui șapte e paisprezece. Mai adăugăm șapte: douăzeci și unu.' }, s: { creta: ['3 × 7 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ori doi e dublul, iar ori trei e dublul și încă o dată.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru doi și pentru trei.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 2 și ori 3', randuri: ['Ori 2 înseamnă dublul: 2 × 7 = 7 + 7 = 14.', 'Ori 3 înseamnă dublul și încă o dată: 3 × 6 = 12 + 6 = 18.', 'Rândul cu 2 crește din 2 în 2, cel cu 3 din 3 în 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori doi: fă dublul numărului. Ori trei: fă dublul și mai adaugă numărul o dată.' });
  return [
    e('2 × 6 = ?', 'Doi ori șase. Cât fac?', 12, [8, 14]),
    e('3 × 5 = ?', 'Trei ori cinci. Cât fac?', 15, [8, 18]),
    e('2 × 10 = ?', 'Doi ori zece. Cât fac?', 20, [12, 30]),
    e('3 × 9 = ?', 'Trei ori nouă. Cât fac?', 27, [24, 30]),
    e('3 × 3 = ?', 'Trei ori trei. Cât fac?', 9, [6, 12]),
    e('🚲 8 biciclete, câte 2 roți. Câte roți?', 'Opt biciclete au câte două roți. Câte roți sunt în total?', 16, [10, 18]),
  ];
}
