// Matematică și explorarea mediului, clasa pregătitoare: Adunăm și scădem 1–5 până la 31, numărând. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-adunare-31', titlu: 'Adunăm și scădem până la 31', icon: '🦘', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-adunare-scadere-0-31-fara'] };
export const CAPITOLE = ['Pornim', 'Numărăm mai departe', 'Numărăm înapoi', 'Regula'];

// o bucată din axă; `lum` = pașii făcuți, `ales` = numărul de pornire
const axa = (de, pana, { lum = [], ales = null, y = 220 } = {}) => {
  const n = pana - de + 1;
  return Array.from({ length: n }, (_, i) => ({ k: `a${i}`, w: String(de + i), box: true, m: 26, x: Math.round(312 + (i - (n - 1) / 2) * 52), y, bg: de + i === ales ? '#fde68a' : '#fff', lumina: lum.includes(de + i) }));
};
const grup = (e, n, nou, y = 90) => Array.from({ length: n + nou }, (_, i) => ({ k: `g${i}`, e, x: 40 + (i % 11) * 54, y: y + Math.floor(i / 11) * 50, m: 40, lumina: i >= n }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem cu numere până la treizeci și unu.' },
  { c: 'C', poza: 'gandeste', t: 'Cu numere așa mari? Am destule degete?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu ai nevoie! Avem doisprezece baloane și mai primim trei. Pornim de la doisprezece și numărăm mai departe: treisprezece, paisprezece, cincisprezece.', s: { obiecte: [...grup('🎈', 12, 3), ...axa(10, 20, { ales: 12, lum: [13, 14, 15] })], creta: ['12 + 3 = 15'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Pe axă, la adunare facem pași spre dreapta. Trei pași de la doisprezece ne duc la cincisprezece.', s: { obiecte: axa(10, 20, { ales: 12, lum: [13, 14, 15], y: 150 }) } },
  { c: 'B', q: { text: '21 + 2 = ?', rostit: 'Douăzeci și unu plus doi. Cât fac?', var: [22, 23, 24], corect: 23, bine: 'Bravo! Douăzeci și doi, douăzeci și trei.', rau: 'Pornim de la douăzeci și unu și facem doi pași: douăzeci și doi, douăzeci și trei.' }, s: { obiecte: axa(18, 28, { ales: 21, y: 150 }), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La scădere numărăm înapoi. Avem optsprezece bomboane și mâncăm patru: șaptesprezece, șaisprezece, cincisprezece, paisprezece. Rămân paisprezece.', s: { obiecte: axa(10, 20, { ales: 18, lum: [17, 16, 15, 14], y: 150 }), creta: ['18 − 4 = 14'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Pe axă, la scădere facem pași spre stânga.' },
  { c: 'B', q: { text: '27 − 3 = ?', rostit: 'Douăzeci și șapte minus trei. Cât fac?', var: [23, 24, 25], corect: 24, bine: 'Corect! Douăzeci și șase, douăzeci și cinci, douăzeci și patru.', rau: 'Numărăm înapoi trei pași: douăzeci și șase, douăzeci și cinci, douăzeci și patru.' }, s: { obiecte: axa(20, 30, { ales: 27, y: 150 }), creta: [] } },
  { c: 'B', q: { text: 'Ana are 15 creioane și primește 5. Câte are?', rostit: 'Ana are cincisprezece creioane și mai primește cinci. Câte creioane are acum?', var: [19, 20, 21], corect: 20, bine: 'Perfect! Cincisprezece plus cinci fac douăzeci.', rau: 'Numărăm mai departe cinci pași de la cincisprezece: douăzeci.' }, s: { obiecte: axa(14, 24, { ales: 15, y: 150 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: la adunare numărăm mai departe, la scădere numărăm înapoi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunăm și scădem', randuri: ['Adunăm: numărăm mai departe →', 'Scădem: numărăm înapoi ←', '12 + 3 = 15 · 18 − 4 = 14'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pornește de la primul număr: la plus numeri mai departe, la minus numeri înapoi.' });
  return [
    e('14 + 3 = ?', 'Paisprezece plus trei. Cât fac?', 17, [16, 18]),
    e('20 + 5 = ?', 'Douăzeci plus cinci. Cât fac?', 25, [24, 26]),
    e('29 − 2 = ?', 'Douăzeci și nouă minus doi. Cât fac?', 27, [28, 26]),
    e('16 − 5 = ?', 'Șaisprezece minus cinci. Cât fac?', 11, [12, 10]),
    e('25 + 4 = ?', 'Douăzeci și cinci plus patru. Cât fac?', 29, [28, 30]),
    e('31 − 1 = ?', 'Treizeci și unu minus unu. Cât fac?', 30, [29, 31]),
  ];
}
