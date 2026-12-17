// Matematică și explorarea mediului, clasa a II-a: Rotunjim numerele până la 1000 la zeci și la sute; estimăm rezultatul unei adunări. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-rotunjire-zeci-sute', titlu: 'Rotunjim la zeci și la sute', icon: '🎯', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-rotunjire-zeci-sute'] };
export const CAPITOLE = ['Pornim', 'La zeci', 'La sute', 'Estimăm', 'Regula'];

// axa numerelor: o linie cu 11 gradații, din `pas` în `pas`, pornind de la `de`; capetele (zecile sau sutele întregi) sunt galbene.
// `nr` = numărul de rotunjit, arătat pe un cartonaș galben deasupra axei, la locul lui; `lum` = gradațiile luminate (pașii numărați)
const AX = (i) => 42 + i * 54;
const axa = (de, pas, { nr = null, lum = [], y = 190 } = {}) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => {
    const v = de + i * pas;
    return { k: `t${i}`, w: '|', l: String(v), m: 30, c: i % 10 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16, lumina: lum.includes(v) };
  }),
  ...(nr != null ? [{ k: 'nr', w: String(nr), box: true, bg: '#fde68a', m: 28, x: Math.round(AX((nr - de) / pas)), y: y - 70 }, { k: 'sageata', e: '⬇️', m: 30, x: Math.round(AX((nr - de) / pas)), y: y - 30 }] : []),
];
// un număr de trei cifre pe cartonașe S Z U; cifra de pe locul `lum` este luminată
const XS = 232, XZ = 312, XU = 392;
const cifre = (n, lum = null, y = 120) => [
  ...[['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 32, c: '#fde68a', x, y: y - 68 })),
  ...[['cs', Math.floor(n / 100), XS, 's'], ['cz', Math.floor(n / 10) % 10, XZ, 'z'], ['cu', n % 10, XU, 'u']].map(([k, c, x, col]) => ({ k, w: String(c), box: true, m: 50, x, y, bg: lum === col ? '#fde68a' : '#fffbea', lumina: lum === col })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa întâi am rotunjit la zeci. Azi rotunjim numerele mari la zeci și la sute.' },
  { c: 'C', poza: 'gandeste', t: 'Îmi amintesc: când unitățile sunt cinci sau mai mult, rotunjim în sus!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! La numerele mari e la fel: la zeci ne uităm la unități. Două sute patruzeci și trei stă între două sute patruzeci și două sute cincizeci.', s: { obiecte: axa(240, 1, { nr: 243 }) } },
  { c: 'B', poza: 'arata', t: 'Unitățile sunt trei, deci rotunjim în jos: două sute patruzeci. Sutele nu se schimbă.', s: { obiecte: axa(240, 1, { nr: 243, lum: [240, 241, 242] }), creta: ['243 → 240'], cretaY: 20 } },
  { c: 'B', q: { text: 'Rotunjește la zeci: 587', rostit: 'Rotunjește la zeci numărul cinci sute optzeci și șapte.', var: [590, 580, 600], corect: 590, bine: 'Bravo! Unitățile sunt șapte, deci rotunjim în sus, la cinci sute nouăzeci.', rau: 'Unitățile sunt șapte. De la cinci la nouă rotunjim în sus: cinci sute nouăzeci.' }, s: { obiecte: axa(580, 1, { nr: 587 }), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum rotunjim la sute. Căutăm suta întreagă cea mai apropiată. Două sute patruzeci și trei stă între două sute și trei sute.', s: { obiecte: axa(200, 10, { nr: 243 }) } },
  { c: 'B', poza: 'arata', t: 'La sute ne uităm la cifra zecilor. Ea este patru, deci rotunjim în jos: două sute.', s: { obiecte: axa(200, 10, { nr: 243, lum: [200, 210, 220, 230, 240] }), creta: ['243 → 200'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Uite două sute șaizeci și opt. Cifra zecilor este șase, deci rotunjim în sus, la trei sute. Regula e aceeași: de la zero la patru în jos, de la cinci la nouă în sus.', s: { obiecte: cifre(268, 'z'), creta: ['268 → 300'], cretaY: 220 } },
  { c: 'B', q: { text: 'Rotunjește la sute: 650', rostit: 'Rotunjește la sute numărul șase sute cincizeci.', var: [700, 600, 650], corect: 700, bine: 'Corect! Zecile sunt cinci, deci rotunjim în sus, la șapte sute.', rau: 'Cifra zecilor este cinci. Când este cinci, rotunjim în sus: șapte sute.' }, s: { obiecte: cifre(650), creta: [] } },
  { c: 'B', q: { text: 'Rotunjește la sute: 438', rostit: 'Rotunjește la sute numărul patru sute treizeci și opt.', var: [400, 500, 440], corect: 400, bine: 'Bravo! Zecile sunt trei, deci rotunjim în jos, la patru sute.', rau: 'La sute ne uităm la zeci: trei. Rotunjim în jos, la patru sute.' }, s: { obiecte: cifre(438) } },
  { c: 'C', poza: 'gandeste', t: 'Dar cele opt unități nu trag numărul în sus?', s: { obiecte: cifre(438, 'u') } },
  { c: 'B', poza: 'arata', t: 'Nu! La sute decide doar cifra zecilor. Patru sute treizeci și opt este mai aproape de patru sute decât de cinci sute.', s: { obiecte: axa(400, 10, { nr: 438 }), creta: ['438 → 400'], cretaY: 20 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm. O bicicletă costă trei sute nouăzeci și opt de lei, iar un rucsac costă o sută doi lei. Cam cât plătim?', s: { obiecte: [{ k: 'bic', e: '🚲', l: '398 lei', m: 70, x: 200, y: 100 }, { k: 'ruc', e: '🎒', l: '102 lei', m: 70, x: 424, y: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Rotunjim la sute: trei sute nouăzeci și opt e aproape de patru sute, iar o sută doi e aproape de o sută. Patru sute plus o sută fac cinci sute. Cam cinci sute de lei!', s: { creta: ['398 → 400', '102 → 100', '!400 + 100 = 500'], cretaY: 210 } },
  { c: 'C', poza: 'bucuros', t: 'Super! Așa aflu repede cam câți bani îmi trebuie.' },
  { c: 'B', q: { text: 'Cam cât fac 312 + 489?', rostit: 'Rotunjim la sute și estimăm. Cam cât fac trei sute doisprezece plus patru sute optzeci și nouă?', var: [800, 700, 900], corect: 800, bine: 'Super! Trei sute doisprezece devine trei sute, patru sute optzeci și nouă devine cinci sute. Împreună, cam opt sute.', rau: 'Rotunjim: trei sute doisprezece devine trei sute, patru sute optzeci și nouă devine cinci sute. Trei sute plus cinci sute fac opt sute.' }, s: { obiecte: [], creta: ['312 + 489 ≈ ?'], cretaY: 150 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile rotunjirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim la zeci și la sute', randuri: ['La zeci ne uităm la unități: 243 → 240.', 'La sute ne uităm la zeci: 268 → 300.', 'De la 0 la 4 în jos, de la 5 la 9 în sus.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La zeci te uiți la unități, la sute te uiți la zeci. De la 5 în sus, rotunjești în sus.' });
  return [
    e('Rotunjește la zeci: 364', 'Rotunjește la zeci numărul trei sute șaizeci și patru.', 360, [370, 400]),
    e('Rotunjește la zeci: 725', 'Rotunjește la zeci numărul șapte sute douăzeci și cinci.', 730, [720, 700]),
    e('Rotunjește la sute: 281', 'Rotunjește la sute numărul două sute optzeci și unu.', 300, [200, 280]),
    e('Rotunjește la sute: 549', 'Rotunjește la sute numărul cinci sute patruzeci și nouă.', 500, [600, 550]),
    e('Rotunjește la sute: 750', 'Rotunjește la sute numărul șapte sute cincizeci.', 800, [700, 750]),
    e('Cam cât fac 196 + 403?', 'Rotunjește la sute și estimează. Cam cât fac o sută nouăzeci și șase plus patru sute trei?', 600, [500, 700]),
  ];
}
