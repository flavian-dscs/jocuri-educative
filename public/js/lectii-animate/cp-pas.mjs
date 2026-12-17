// Matematică și explorarea mediului, clasa pregătitoare: Grupuri egale; numărăm din 2 în 2, din 3 în 3 (adunări repetate). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-pas', titlu: 'Numărăm din 2 în 2 și din 3 în 3', icon: '🦶', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-adunari-repetate'] };
export const CAPITOLE = ['Pornim', 'Din 2 în 2', 'Din 3 în 3', 'Regula'];

// grupuri egale pe un rând, cu totalul de până atunci sub fiecare grup
const grupuri = (e, cate, nr, { y = 110, lat = 120 } = {}) => Array.from({ length: nr }, (_, i) => {
  const x = Math.round(312 + (i - (nr - 1) / 2) * lat);
  return [{ k: `g${i}`, e: e.repeat(cate), x, y, m: cate > 2 ? 40 : 52 }, { k: `t${i}`, w: String(cate * (i + 1)), box: true, m: 30, x, y: y + 90, bg: '#fde68a' }];
}).flat();

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi numărăm mai repede: din doi în doi și din trei în trei!' },
  { c: 'C', poza: 'gandeste', t: 'Mai repede? Sărim peste numere?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite perechi de șosete. Numărăm din doi în doi: doi, patru, șase, opt.', s: { obiecte: grupuri('🧦', 2, 4) } },
  { c: 'B', poza: 'arata', t: 'E ca și cum am aduna de mai multe ori același număr: doi plus doi plus doi plus doi fac opt.', s: { creta: ['2 + 2 + 2 + 2 = 8'], cretaY: 290 } },
  { c: 'B', q: { text: 'Continuă: 2, 4, 6, ?', rostit: 'Continuă: doi, patru, șase, și apoi?', var: [7, 8, 9], corect: 8, bine: 'Bravo! Din doi în doi: opt.', rau: 'Din doi în doi: șase și încă doi fac opt.' }, s: { obiecte: grupuri('🧦', 2, 3), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum din trei în trei. Fiecare trifoi are trei frunze: trei, șase, nouă.', s: { obiecte: grupuri('☘️', 3, 3, { lat: 170 }) } },
  { c: 'B', q: { text: 'Câte frunze au 4 trifoi?', rostit: 'Fiecare trifoi are trei frunze. Câte frunze au patru trifoi? Numără din trei în trei.', var: [9, 12, 15], corect: 12, bine: 'Corect! Trei, șase, nouă, doisprezece.', rau: 'Din trei în trei: trei, șase, nouă, doisprezece.' }, s: { obiecte: grupuri('☘️', 3, 4, { lat: 140 }).map((o) => (o.k === 't3' ? { ...o, w: '?' } : o)) } },
  { c: 'B', poza: 'arata', t: 'Putem număra și înapoi, din doi în doi: zece, opt, șase, patru, doi.', s: { obiecte: [], creta: ['10, 8, 6, 4, 2'], cretaY: 150 } },
  { c: 'B', q: { text: 'Continuă: 10, 8, 6, ?', rostit: 'Continuă înapoi: zece, opt, șase, și apoi?', var: [3, 4, 5], corect: 4, bine: 'Perfect! Șase fără doi fac patru.', rau: 'Înapoi din doi în doi: după șase vine patru.' }, s: { creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: când grupurile sunt egale, numărăm mai repede, cu pas.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numărăm cu pas', randuri: ['Din 2 în 2: 2, 4, 6, 8, 10', 'Din 3 în 3: 3, 6, 9, 12', '2 + 2 + 2 = 6'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adaugă de fiecare dată același număr: 2 sau 3.' });
  return [
    e('2, 4, 6, 8, ?', 'Doi, patru, șase, opt, și apoi?', 10, [9, 12]),
    e('3, 6, 9, ?', 'Trei, șase, nouă, și apoi?', 12, [10, 11]),
    e('5, 10, 15, ?', 'Cinci, zece, cincisprezece, și apoi?', 20, [16, 25]),
    e('10, 8, 6, ?', 'Zece, opt, șase, și apoi?', 4, [5, 2]),
    e('2 + 2 + 2 = ?', 'Doi plus doi plus doi. Cât fac?', 6, [4, 8]),
    e('🧦🧦 3 perechi: câte șosete?', 'Trei perechi de șosete. Câte șosete sunt?', 6, [3, 5]),
  ];
}
