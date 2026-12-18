// Matematică, clasa a III-a: Rotunjirea numerelor până la 10 000 la zeci, la sute și la mii (cazuri cu 9 și cu 5; estimarea rezultatului). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-rotunjire-10000', titlu: 'Rotunjim la zeci, la sute și la mii', icon: '🎯', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-rotunjire-10000'] };
export const CAPITOLE = ['Pornim', 'Regula rotunjirii', 'Cazuri speciale', 'Estimăm', 'Regula'];

// axa numerelor: 11 gradații, din `pas` în `pas`, pornind de la `de`; capetele (miile întregi) sunt galbene.
// `nr` = numărul de rotunjit, pe un cartonaș galben deasupra axei, la locul lui
const AX = (i) => 42 + i * 54;
const axa = (de, pas, nr = null, y = 200) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: String(de + i * pas), m: 30, c: i % 10 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16 })),
  ...(nr != null ? [{ k: 'nr', w: String(nr), box: true, bg: '#fde68a', m: 28, x: Math.round(AX((nr - de) / pas)), y: y - 80 }, { k: 'sageata', e: '⬇️', m: 30, x: Math.round(AX((nr - de) / pas)), y: y - 36 }] : []),
];
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 34, x, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rotunjim numerele mari la zeci, la sute și, pentru prima dată, la mii.' },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosește rotunjirea, dacă avem numărul exact?' },
  { c: 'B', poza: 'arata', t: 'Uneori nu avem nevoie de numărul exact. Dacă la un concert au venit trei mii patru sute optzeci și doi de oameni, putem spune că au fost cam trei mii cinci sute.', s: { obiecte: [{ k: 'concert', e: '🎤', m: 100, x: 312, y: 110 }], creta: ['3482 ≈ 3500'], cretaY: 230 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Regula e cea din clasa a doua. Ne uităm la cifra din dreapta locului la care rotunjim. Dacă e mai mică decât cinci, rotunjim în jos. Dacă e cinci sau mai mult, rotunjim în sus.', s: { obiecte: [nr('jos', '0 1 2 3 4 → în jos', 312, 110, { bg: '#bfdbfe' }), nr('sus', '5 6 7 8 9 → în sus', 312, 200, { bg: '#fde68a' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La mii, ne uităm la cifra sutelor. Trei mii patru sute optzeci și doi are patru sute, așa că e mai aproape de trei mii. Rotunjim în jos, la trei mii.', s: { obiecte: axa(3000, 100, 3482) } },
  { c: 'B', poza: 'arata', t: 'Același număr se rotunjește diferit. La zeci devine trei mii patru sute optzeci, la sute devine trei mii cinci sute, iar la mii devine trei mii.', s: { obiecte: [nr('n', 3482, 312, 50, { m: 44 }), nr('r1', 'la zeci: 3480', 312, 140), nr('r2', 'la sute: 3500', 312, 215), nr('r3', 'la mii: 3000', 312, 290)] } },
  { c: 'B', q: { text: 'Rotunjește 6714 la mii', rostit: 'Rotunjim șase mii șapte sute paisprezece la mii. Ce obținem?', var: [7000, 6000, 6700], corect: 7000, bine: 'Bravo! Cifra sutelor este șapte, adică mai mult de cinci. Rotunjim în sus, la șapte mii.', rau: 'La mii ne uităm la sute. Șapte este mai mare decât cinci, deci rotunjim în sus: șapte mii.' }, s: { obiecte: axa(6000, 100, 6714) } },
  { c: 'B', q: { text: 'Rotunjește 5250 la sute', rostit: 'Rotunjim cinci mii două sute cincizeci la sute. Ce obținem?', var: [5300, 5200, 5000], corect: 5300, bine: 'Corect! Cifra zecilor este cinci, iar la cinci rotunjim în sus: cinci mii trei sute.', rau: 'La sute ne uităm la zeci. Cifra zecilor este cinci, deci rotunjim în sus: cinci mii trei sute.' }, s: { obiecte: axa(5200, 10, 5250) } },
  { c: 'B', q: { text: 'Rotunjește 5627 la zeci', rostit: 'Rotunjim cinci mii șase sute douăzeci și șapte la zeci. Ce obținem?', var: [5630, 5620, 5600], corect: 5630, bine: 'Bravo! Unitățile sunt șapte, deci rotunjim în sus: cinci mii șase sute treizeci.', rau: 'La zeci ne uităm la unități. Șapte este mai mare decât cinci, deci urcăm la cinci mii șase sute treizeci.' }, s: { obiecte: axa(5620, 1, 5627) } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și ce fac cu două mii nouă sute nouăzeci și șase, rotunjit la zeci? Nouă zeci și încă una fac zece zeci!', s: { obiecte: [nr('n', 2996, 312, 120, { m: 48 })] } },
  { c: 'B', poza: 'arata', t: 'Bine gândit! Rotunjim în sus și ajungem la trei mii. Zece zeci fac o sută, iar zece sute fac o mie, așa că toate cifrele de nouă devin zero.', s: { creta: ['!2996 ≈ 3000 (la zeci)'], cretaY: 220 } },
  { c: 'B', q: { text: 'Rotunjește 9600 la mii', rostit: 'Rotunjim nouă mii șase sute la mii. Ce obținem?', var: [10000, 9000, 9700], corect: 10000, bine: 'Perfect! Șase sute înseamnă că rotunjim în sus, iar după nouă mii vine zece mii.', rau: 'Cifra sutelor este șase, deci rotunjim în sus. Mia următoare după nouă mii este zece mii.' }, s: { obiecte: axa(9000, 100, 9600), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție și la numerele aflate exact la jumătate! Patru mii cinci sute, rotunjit la mii, devine cinci mii, pentru că la cinci rotunjim mereu în sus.', s: { obiecte: axa(4000, 100, 4500), creta: ['4500 ≈ 5000 (la mii)'], cretaY: 290 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm, adică să aflăm repede cam cât face un calcul. Două mii nouă sute optzeci plus patru mii treizeci face cam trei mii plus patru mii, adică șapte mii.', s: { obiecte: [], creta: ['2980 + 4030 ≈ ?', '3000 + 4000 = 7000', '!2980 + 4030 = 7010'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Așa ne dăm seama când am greșit. Dacă la acest calcul obțin nouă mii sau șapte sute, știu sigur că ceva nu e bine, pentru că sunt departe de șapte mii.' },
  { c: 'B', q: { text: 'Cam cât face 5890 + 2104?', rostit: 'Cinci mii opt sute nouăzeci plus două mii o sută patru. Cam cât face, dacă rotunjim la mii?', var: [8000, 7000, 9000], corect: 8000, bine: 'Bravo! Șase mii plus două mii fac opt mii. Rezultatul exact este foarte aproape: șapte mii nouă sute nouăzeci și patru.', rau: 'Rotunjim: cinci mii opt sute nouăzeci devine șase mii, două mii o sută patru devine două mii. Împreună, cam opt mii.' }, s: { creta: ['5890 + 2104 ≈ ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit la cifra din dreapta: de la cinci în sus urc, sub cinci cobor.', s: { creta: ['!6000 + 2000 = 8000'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum rotunjim numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim numerele', randuri: ['Sub 5 rotunjim în jos, de la 5 în sus rotunjim în sus.', 'La sute ne uităm la zeci: 3482 devine 3500.', 'La mii ne uităm la sute: 3482 devine 3000.', 'Estimăm: 2980 + 4030 este cam 3000 + 4000, adică 7000.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te la cifra din dreapta locului la care rotunjești: sub cinci cobori, de la cinci în sus urci.' });
  return [
    e('4382 rotunjit la zeci', 'Rotunjește patru mii trei sute optzeci și doi la zeci.', 4380, [4390, 4400]),
    e('7650 rotunjit la sute', 'Rotunjește șapte mii șase sute cincizeci la sute.', 7700, [7600, 8000]),
    e('1499 rotunjit la mii', 'Rotunjește o mie patru sute nouăzeci și nouă la mii.', 1000, [2000, 1500]),
    e('8519 rotunjit la mii', 'Rotunjește opt mii cinci sute nouăsprezece la mii.', 9000, [8000, 8500]),
    e('3995 rotunjit la zeci', 'Rotunjește trei mii nouă sute nouăzeci și cinci la zeci.', 4000, [3990, 3900]),
    e('Cam cât face 3010 + 1980?', 'Trei mii zece plus o mie nouă sute optzeci. Cam cât face, dacă rotunjim la mii?', 5000, [4000, 6000]),
  ];
}
