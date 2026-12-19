// Matematică, clasa a IV-a: Procentele 25%, 50%, 75%: procent = „la sută” = din o sută (pătratul de 100);
// 50% = o jumătate, 25% = un sfert, 75% = trei sferturi, 100% = întregul (prin pliere); procentul dintr-un număr
// (împărțim la 2 sau la 4); reduceri la cumpărături; banii: 0,50 lei și 0,25 lei. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-procente', titlu: 'Procentele: 25%, 50%, 75%', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-procente-25-50-75'] };
export const CAPITOLE = ['Pornim', 'Procentul', 'Jumătate și sferturi', 'La cumpărături', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const PORTO = '#f59e0b', HARTIE = '#fff8dc';
// pătratul de 100: 10 rânduri a câte 10 pătrățele; colorat(r, c) spune ce pătrățel e colorat; pliuri: 1 = la mijloc, vertical; 2 = și orizontal
const patrat = (colorat, pliuri = 0) => {
  let s = '';
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) s += `<rect x="${2 + c * 20}" y="${2 + r * 20}" width="20" height="20" fill="${colorat(r, c) ? PORTO : HARTIE}" stroke="#94a3b8" stroke-width="1.5"/>`;
  s += '<rect x="2" y="2" width="200" height="200" fill="none" stroke="#1f2937" stroke-width="3"/>';
  if (pliuri >= 1) s += '<line x1="102" y1="0" x2="102" y2="204" stroke="#dc2626" stroke-width="4" stroke-dasharray="9 6"/>';
  if (pliuri >= 2) s += '<line x1="0" y1="102" x2="204" y2="102" stroke="#dc2626" stroke-width="4" stroke-dasharray="9 6"/>';
  return svg(s, 204, 204);
};
// sferturile pătratului: 0 = stânga sus, 1 = dreapta sus, 2 = stânga jos, 3 = dreapta jos
const sferturi = (...q) => (r, c) => q.includes((r >= 5 ? 2 : 0) + (c >= 5 ? 1 : 0));
const NIMIC = () => false;
const P = (k, colorat, x, y, m = 220, pliuri = 0) => ({ k, img: patrat(colorat, pliuri), x, y, m, h: m });
// un dreptunghi împărțit în n părți egale, din care primele `col` sunt colorate
const dreptunghi = (n, col) => svg(Array.from({ length: n }, (_, i) => `<rect x="${2 + i * (240 / n)}" y="2" width="${240 / n}" height="110" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/>`).join(''), 244, 114);
// o bandă de 80 de lei, în patru sferturi de câte 20 de lei; primele `col` sunt colorate
const banda = (col) => svg(Array.from({ length: 4 }, (_, i) => `<rect x="${2 + i * 80}" y="2" width="80" height="44" rx="4" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/><text x="${42 + i * 80}" y="32" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">20 lei</text>`).join(''), 324, 48);
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm procentele: douăzeci și cinci la sută, cincizeci la sută și șaptezeci și cinci la sută. Le vezi des pe afișele magazinelor.', s: { obiecte: [{ k: 'afis', e: '🏷️', m: 90, x: 200, y: 160 }, et('reducere', 'REDUCERE 50%', 420, 160, '#fecaca', 34)] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut la magazin un afiș cu reducere de cincizeci la sută. Ce înseamnă, de fapt?' },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm, ne trebuie pătratul de o sută: un pătrat împărțit în o sută de pătrățele egale, zece rânduri a câte zece. Un pătrățel este o sutime din pătrat.', s: { obiecte: [P('p', NIMIC, 170, 200), et('e1', '100 de pătrățele', 460, 140, '#fffbea'), et('e2', '1 pătrățel = 1/100', 460, 230, '#fffbea')] } },

  // Procentul
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvântul procent înseamnă la sută, adică din o sută. Am colorat douăzeci și cinci de pătrățele din o sută. Spunem că am colorat douăzeci și cinci la sută din pătrat.', s: { obiecte: [P('p', sferturi(0), 170, 200), et('e1', '25 din 100', 460, 110, '#fffbea'), et('e2', '25/100', 460, 200, '#fffbea'), et('e3', '25%', 460, 290, '#fde68a', 40)] } },
  { c: 'B', poza: 'arata', t: 'Semnul procent se citește la sută. Cincizeci la sută înseamnă cincizeci de pătrățele din o sută. O sută la sută înseamnă tot pătratul: întregul.', s: { obiecte: [P('p', sferturi(0, 2), 170, 170, 200), P('p2', () => true, 450, 170, 200), et('e1', '50%', 170, 330, '#fde68a', 34), et('e2', '100%', 450, 330, '#fde68a', 34)] } },
  { c: 'B', q: { text: 'Câte pătrățele din 100 colorăm pentru 75%?', rostit: 'Câte pătrățele din o sută colorăm pentru șaptezeci și cinci la sută?', var: [75, 7, 25], corect: 75, bine: 'Corect! Șaptezeci și cinci la sută înseamnă șaptezeci și cinci din o sută: colorăm șaptezeci și cinci de pătrățele.', rau: 'Procentul ne spune câte pătrățele din o sută colorăm. Pentru șaptezeci și cinci la sută colorăm șaptezeci și cinci de pătrățele.' }, s: { obiecte: [P('p', NIMIC, 312, 190, 240), et('e3', '75% = ?', 312, 360, '#fde68a', 30)] } },

  // Jumătate și sferturi
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pliem pătratul în două, ca pe o foaie de hârtie. Fiecare jumătate are cincizeci de pătrățele. Deci cincizeci la sută înseamnă o jumătate!', s: { obiecte: [P('p', sferturi(0, 2), 170, 200, 220, 1), et('e1', '50% = 1/2', 460, 200, '#fde68a', 34)] } },
  { c: 'B', poza: 'arata', t: 'Mai pliem o dată și obținem patru părți egale, patru sferturi. Un sfert are douăzeci și cinci de pătrățele. Deci douăzeci și cinci la sută înseamnă un sfert.', s: { obiecte: [P('p', sferturi(0), 170, 200, 220, 2), et('e1', '25% = 1/4', 460, 200, '#fde68a', 34)] } },
  { c: 'B', poza: 'arata', t: 'Trei sferturi au șaptezeci și cinci de pătrățele: șaptezeci și cinci la sută înseamnă trei sferturi. Iar toate cele patru sferturi fac o sută la sută, întregul.', s: { obiecte: [P('p', sferturi(0, 1, 2), 170, 200, 220, 2), et('e1', '75% = 3/4', 460, 150, '#fde68a', 34), et('e2', '100% = 4/4', 460, 250, '#fffbea', 34)] } },
  { c: 'B', q: { text: 'Câte procente din dreptunghi sunt colorate?', var: [75, 3, 25], corect: 75, bine: 'Bravo! Dreptunghiul are patru părți egale și trei sunt colorate. Trei sferturi înseamnă șaptezeci și cinci la sută.', rau: 'Sunt patru părți egale, deci sferturi, iar trei sunt colorate. Trei sferturi înseamnă șaptezeci și cinci la sută.' }, s: { obiecte: [{ k: 'd', img: dreptunghi(4, 3), x: 312, y: 180, m: 360, h: 170 }] } },
  { c: 'B', q: { text: 'Ce fracție înseamnă 50%?', rostit: 'Ce fracție înseamnă cincizeci la sută?', var: ['1/2', '1/4', '3/4'], corect: '1/2', bine: 'Corect! Cincizeci din o sută este exact jumătate din întreg: o doime.', rau: 'Cincizeci de pătrățele din o sută umplu jumătate din pătrat. Cincizeci la sută este o jumătate.' }, s: { obiecte: [et('e1', '50% = ?', 312, 170, '#fde68a', 44)] } },

  // La cumpărături
  { cap: 3, c: 'B', poza: 'arata', t: 'Procentele se iau și dintr-un număr. Cât înseamnă douăzeci și cinci la sută din optzeci de lei? Douăzeci și cinci la sută este un sfert, deci împărțim la patru: douăzeci de lei.', s: { obiecte: [{ k: 'b', img: banda(1), x: 312, y: 70, m: 420, h: 62 }], creta: ['25% din 80 lei = 1/4 din 80 lei', '80 : 4 = 20 lei'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Cincizeci la sută din optzeci este jumătatea: patruzeci de lei. Șaptezeci și cinci la sută înseamnă trei sferturi: un sfert este douăzeci, iar trei sferturi sunt de trei ori mai mult, șaizeci de lei.', s: { obiecte: [{ k: 'b', img: banda(3), x: 312, y: 70, m: 420, h: 62 }], creta: ['50% din 80 lei = 80 : 2 = 40 lei', '75% din 80 lei = 3 × 20 = 60 lei'] } },
  { c: 'B', q: { text: '50% din 60 = ?', rostit: 'Cât este cincizeci la sută din șaizeci?', var: [30, 15, 10], corect: 30, bine: 'Corect! Cincizeci la sută înseamnă jumătate, iar jumătatea lui șaizeci este treizeci.', rau: 'Cincizeci la sută este o jumătate, deci împărțim la doi: șaizeci împărțit la doi fac treizeci.' }, s: { obiecte: [], creta: ['50% din 60 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum la magazin. O minge costă patruzeci de lei și are o reducere de douăzeci și cinci la sută. Reducerea este un sfert din preț: zece lei. Deci plătim patruzeci minus zece, adică treizeci de lei.', s: { obiecte: [{ k: 'minge', e: '⚽', m: 80, x: 120, y: 90 }, et('pret', 'preț: 40 lei', 330, 70, '#fffbea'), et('red', 'reducere: 25%', 330, 130, '#fecaca')], creta: ['reducerea: 40 : 4 = 10 lei', 'plătim: 40 − 10 = 30 lei'], cretaY: 200 } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, la o reducere de cincizeci la sută, plătesc doar jumătate din preț!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar la o reducere de douăzeci și cinci la sută plătești trei sferturi din preț, adică șaptezeci și cinci la sută. Reducerea și ce plătești fac împreună o sută la sută.', s: { obiecte: [{ k: 'minge', e: '⚽', m: 80, x: 120, y: 90 }, et('pret', 'preț: 40 lei', 330, 70, '#fffbea'), et('red', 'reducere: 25%', 330, 130, '#fecaca')], creta: ['10 lei + 30 lei = 40 lei', '25% + 75% = 100%'] } },
  { c: 'B', q: { text: '📕 O carte costă 36 de lei. Reducere: 25%. Câți lei plătești?', rostit: 'O carte costă treizeci și șase de lei și are o reducere de douăzeci și cinci la sută. Câți lei plătești?', var: [27, 9, 11], corect: 27, bine: 'Bravo! Reducerea este un sfert: treizeci și șase împărțit la patru fac nouă lei. Plătești treizeci și șase minus nouă, adică douăzeci și șapte de lei.', rau: 'Întâi aflăm reducerea: un sfert din treizeci și șase înseamnă nouă lei. Apoi scădem: treizeci și șase minus nouă fac douăzeci și șapte de lei.' }, s: { obiecte: [{ k: 'carte', e: '📕', m: 80, x: 120, y: 120 }, et('pret', 'preț: 36 lei', 360, 90, '#fffbea'), et('red', 'reducere: 25%', 360, 160, '#fecaca')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și banii au sutimi: un leu are o sută de bani. Cincizeci de bani sunt jumătate de leu, adică cincizeci la sută dintr-un leu. Îi scriem cu virgulă: zero virgulă cincizeci lei.', s: { obiecte: [{ k: 'ban', e: '🪙', m: 70, x: 312, y: 60 }], creta: ['1 leu = 100 de bani', '50 de bani = 0,50 lei = 50% din 1 leu', '25 de bani = 0,25 lei = 25% din 1 leu'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum scriem 75 de bani, în lei?', rostit: 'Cum scriem șaptezeci și cinci de bani, în lei?', var: ['0,75', '7,5', '75,0'], corect: '0,75', bine: 'Corect! Șaptezeci și cinci de bani sunt trei sferturi dintr-un leu: zero virgulă șaptezeci și cinci lei.', rau: 'Un leu are o sută de bani. Șaptezeci și cinci de bani sunt mai puțin decât un leu, deci scriem zero virgulă șaptezeci și cinci lei.' }, s: { obiecte: [{ k: 'ban', e: '🪙', m: 70, x: 312, y: 60 }], creta: ['75 de bani = ? lei'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Procentul îmi spune câte părți iau din o sută. Cincizeci la sută e jumătatea, douăzeci și cinci la sută e sfertul.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fiecare procent.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Procentele', randuri: ['Procent înseamnă la sută: din 100.', '50 la sută înseamnă o jumătate.', '25 la sută: un sfert; 75 la sută: trei sferturi.', '100 la sută este întregul.', '25 la sută din 80: împărțim la 4, obținem 20.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: '50% este o jumătate: împărțim la 2. 25% este un sfert: împărțim la 4. 75% sunt trei sferturi: un sfert, luat de trei ori.' });
  return [
    e('50% înseamnă…', 'Ce înseamnă cincizeci la sută?', 'o jumătate', ['un sfert', 'trei sferturi']),
    e('Câte pătrățele din 100 înseamnă 25%?', 'Câte pătrățele din o sută înseamnă douăzeci și cinci la sută?', 25, [4, 75]),
    e('Trei sferturi înseamnă câte procente?', null, 75, [34, 25]),
    e('25% din 40 = ?', 'Cât este douăzeci și cinci la sută din patruzeci?', 10, [25, 20]),
    e('75% din 20 = ?', 'Cât este șaptezeci și cinci la sută din douăzeci?', 15, [5, 75]),
    e('🎲 Un joc costă 50 de lei. Reducere: 50%. Câți lei plătești?', 'Un joc costă cincizeci de lei și are o reducere de cincizeci la sută. Câți lei plătești?', 25, [0, 100]),
  ];
}
