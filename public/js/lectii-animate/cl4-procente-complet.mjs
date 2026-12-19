// Matematică, clasa a IV-a (varianta Completă): Procentele 25%, 50%, 75%, pe larg: procentul ca sutime („la sută”),
// aceeași parte scrisă în patru feluri (fracție, sutimi, număr cu virgulă, procent), plierea pătratului, procente din
// suprafața altor figuri, partea rămasă până la 100%, procentul dintr-un număr cu verificare, capcanele (25% nu înseamnă
// 25 de bucăți, întregul contează, la reducere plătim restul), sondajul din clasă și jocul de rol la magazin, cu lei
// și bani (0,50 lei, 0,75 lei). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-procente-complet', baza: 'cl4-procente', titlu: 'Procentele: 25%, 50%, 75%', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-procente-25-50-75'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const PORTO = '#f59e0b', HARTIE = '#fff8dc', ROSU = '#fca5a5', VERDE = '#86efac';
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
// un cerc tăiat în 4 felii egale, din care primele `col` sunt colorate
const cerc = (col) => svg(Array.from({ length: 4 }, (_, i) => {
  const p = (a) => `${(60 + 54 * Math.cos(a)).toFixed(1)},${(60 + 54 * Math.sin(a)).toFixed(1)}`;
  const a0 = (i / 4) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / 4) * 2 * Math.PI - Math.PI / 2;
  return `<path d="M60,60 L${p(a0)} A54,54 0 0 1 ${p(a1)} Z" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/>`;
}).join(''), 120, 120);
// un dreptunghi împărțit în n părți egale, din care primele `col` sunt colorate
const dreptunghi = (n, col) => svg(Array.from({ length: n }, (_, i) => `<rect x="${2 + i * (240 / n)}" y="2" width="${240 / n}" height="110" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/>`).join(''), 244, 114);
// o bandă din bucăți egale: [[eticheta, culoare], …]
const banda = (bucati, lat = 80) => svg(bucati.map(([t, f], i) => `<rect x="${2 + i * lat}" y="2" width="${lat}" height="44" rx="4" fill="${f}" stroke="#1f2937" stroke-width="3"/><text x="${2 + i * lat + lat / 2}" y="32" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`).join(''), bucati.length * lat + 4, 48);
const B = (k, bucati, x, y, m, lat = 80) => ({ k, img: banda(bucati, lat), x, y, m, h: Math.round((m * 48) / (bucati.length * lat + 4)) });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
// cele patru scrieri ale aceleiași părți, una sub alta, în dreapta
const scrieri = (lista) => lista.map((w, i) => et(`s${i}`, w, 470, 80 + i * 75, i === lista.length - 1 ? '#fde68a' : '#fffbea', 30));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm totul despre procente: ce înseamnă semnul procent, cum scriem aceeași parte în patru feluri și cum calculăm reduceri, ca la un magazin adevărat.' },
  { c: 'C', poza: 'gandeste', t: 'Știu fracțiile: jumătatea, sfertul, trei sferturi. Am învățat și sutimea. Au legătură cu procentele?', s: { obiecte: [et('f1', '1/2', 160, 160, '#fffbea', 40), et('f2', '1/4', 312, 160, '#fffbea', 40), et('f3', '3/4', 464, 160, '#fffbea', 40)] } },
  { c: 'B', poza: 'arata', t: 'Au o legătură strânsă. Să ne amintim: când împărțim un întreg în o sută de părți egale, o parte este o sutime. Pătratul de o sută are o sută de pătrățele, deci un pătrățel este o sutime din pătrat.', s: { obiecte: [P('p', NIMIC, 170, 200), et('e1', '100 de pătrățele', 460, 140, '#fffbea'), et('e2', '1 pătrățel = 1/100', 460, 230, '#fffbea')] } },
  { c: 'B', q: { text: 'Câte sutimi are un întreg?', var: [100, 10, 1000], corect: 100, bine: 'Corect! Un întreg are o sută de sutimi, la fel cum pătratul are o sută de pătrățele.', rau: 'Sutimea este una din o sută de părți egale. Deci un întreg are o sută de sutimi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un procent este o sutime. Cuvântul vine de la expresia la sută, adică din o sută. Semnul procentului îl vezi pe tablă: un cerculeț, o linie oblică și încă un cerculeț. Îl citim la sută.', s: { obiecte: [et('semn', '%', 312, 130, '#fde68a', 90), et('cit', 'se citește: la sută', 312, 280, '#fffbea', 30)] } },
  { c: 'B', poza: 'arata', t: 'Am colorat douăzeci și cinci de pătrățele din o sută. Scriem asta în patru feluri: ca fracție, douăzeci și cinci de sutimi; ca număr cu virgulă, zero virgulă douăzeci și cinci; și ca procent, douăzeci și cinci la sută.', s: { obiecte: [P('p', sferturi(0), 170, 200), ...scrieri(['25 din 100', '25/100', '0,25', '25%'])] } },
  { c: 'B', poza: 'arata', t: 'Acum luăm o foaie pătrată și o pliem în două, apoi încă o dată. Desfacem foaia: pliurile o împart în patru sferturi egale. Fiecare sfert are douăzeci și cinci de pătrățele, deci un sfert este douăzeci și cinci la sută.', s: { obiecte: [P('p', sferturi(0), 170, 200, 220, 2), ...scrieri(['1/4', '25/100', '0,25', '25%'])] } },
  { c: 'B', poza: 'arata', t: 'Două sferturi fac o jumătate: cincizeci de pătrățele. O jumătate este cincizeci la sută, adică zero virgulă cincizeci.', s: { obiecte: [P('p', sferturi(0, 2), 170, 200, 220, 2), ...scrieri(['1/2', '50/100', '0,50', '50%'])] } },
  { c: 'B', poza: 'arata', t: 'Trei sferturi au șaptezeci și cinci de pătrățele: șaptezeci și cinci la sută, adică zero virgulă șaptezeci și cinci. Iar toate cele patru sferturi fac o sută la sută: întregul.', s: { obiecte: [P('p', sferturi(0, 1, 2), 170, 200, 220, 2), ...scrieri(['3/4', '75/100', '0,75', '75%'])] } },
  { c: 'B', q: { text: 'Cum scriem 50% ca număr cu virgulă?', rostit: 'Cum scriem cincizeci la sută ca număr cu virgulă?', var: ['0,50', '0,25', '0,75'], corect: '0,50', bine: 'Bravo! Cincizeci la sută înseamnă cincizeci de sutimi: zero virgulă cincizeci.', rau: 'Cincizeci la sută sunt cincizeci de sutimi, o jumătate. Ca număr cu virgulă scriem zero virgulă cincizeci.' }, s: { obiecte: [et('q', '50% = ?', 312, 170, '#fde68a', 50)] } },
  { c: 'B', q: { text: 'Câte procente din pătrat NU sunt colorate?', rostit: 'Câte procente din pătrat nu sunt colorate?', var: [75, 25, 100], corect: 75, bine: 'Corect! Sunt colorate douăzeci și cinci de pătrățele, deci rămân necolorate șaptezeci și cinci din o sută: șaptezeci și cinci la sută.', rau: 'Întregul are o sută la sută. Douăzeci și cinci la sută sunt colorate, deci rămân șaptezeci și cinci la sută necolorate.' }, s: { obiecte: [P('p', sferturi(0), 312, 190, 240)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Procentele merg pe orice figură, nu doar pe pătratul de o sută. Contează ce parte din suprafață este colorată. Cercul este împărțit în patru părți egale și una este colorată: douăzeci și cinci la sută din cerc.', s: { obiecte: [{ k: 'c', img: cerc(1), x: 160, y: 170, m: 200, h: 200 }, et('e1', '1/4 = 25%', 160, 320), { k: 'd', img: dreptunghi(2, 1), x: 450, y: 170, m: 240, h: 112 }, et('e2', '? %', 450, 320)] } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: dreptunghiul are două părți egale, iar una e colorată. E colorată jumătate din el, deci cincizeci la sută.', s: { obiecte: [{ k: 'c', img: cerc(1), x: 160, y: 170, m: 200, h: 200 }, et('e1', '1/4 = 25%', 160, 320), { k: 'd', img: dreptunghi(2, 1), x: 450, y: 170, m: 240, h: 112 }, et('e2', '1/2 = 50%', 450, 320)] } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Acum calculăm procente dintr-un număr, cu ajutorul fracțiilor. Douăzeci și cinci la sută din douăzeci și opt este un sfert: împărțim la patru și obținem șapte. Cincizeci la sută este jumătatea: paisprezece.', s: { obiecte: [], creta: ['25% din 28 = 28 : 4 = 7', '50% din 28 = 28 : 2 = 14'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Șaptezeci și cinci la sută înseamnă trei sferturi. Aflăm întâi un sfert, șapte, apoi îl luăm de trei ori: trei ori șapte fac douăzeci și unu.', s: { creta: ['25% din 28 = 28 : 4 = 7', '50% din 28 = 28 : 2 = 14', '75% din 28 = 3 × 7 = 21'] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să verific! Șapte plus douăzeci și unu fac douăzeci și opt. Un sfert și trei sferturi fac tot numărul.', s: { creta: ['25% din 28 = 28 : 4 = 7', '75% din 28 = 3 × 7 = 21', 'Verific: 7 + 21 = 28 ✓'] } },
  { c: 'B', q: { text: '75% din 48 = ?', rostit: 'Cât este șaptezeci și cinci la sută din patruzeci și opt?', var: [36, 12, 24], corect: 36, bine: 'Bravo! Un sfert din patruzeci și opt este doisprezece, iar trei sferturi sunt trei ori doisprezece, adică treizeci și șase.', rau: 'Întâi un sfert: patruzeci și opt împărțit la patru fac doisprezece. Apoi de trei ori: trei ori doisprezece fac treizeci și șase.' }, s: { creta: ['75% din 48 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: douăzeci și cinci la sută nu înseamnă douăzeci și cinci de bucăți. Douăzeci și cinci la sută din patruzeci de bomboane este un sfert, adică zece bomboane.', s: { obiecte: [{ k: 'bom', e: '🍬', m: 70, x: 312, y: 70 }], creta: ['25% din 40 = 40 : 4 = 10', 'nu 25 de bomboane!'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întregul contează. Ana primește cincizeci la sută din douăzeci de lei, iar Ion primește douăzeci și cinci la sută din o sută de lei. Uită-te la benzi înainte să răspunzi.', s: { obiecte: [{ k: 'n1', w: 'Ana', m: 26, x: 60, y: 110, c: '#fde68a' }, B('b1', [['10', PORTO], ['10', HARTIE]], 148, 110, 96, 46), { k: 'n2', w: 'Ion', m: 26, x: 60, y: 220, c: '#fde68a' }, B('b2', [['25', PORTO], ['25', HARTIE], ['25', HARTIE], ['25', HARTIE]], 332, 220, 464, 115)], creta: [] } },
  { c: 'B', q: { text: 'Ana: 50% din 20 de lei. Ion: 25% din 100 de lei. Cine primește mai mult?', rostit: 'Ana primește cincizeci la sută din douăzeci de lei. Ion primește douăzeci și cinci la sută din o sută de lei. Cine primește mai mult?', var: ['Ion', 'Ana', 'la fel'], corect: 'Ion', bine: 'Corect! Ana primește jumătate din douăzeci, adică zece lei. Ion primește un sfert din o sută, adică douăzeci și cinci de lei. Procentul mai mare nu înseamnă mereu mai mult: contează și întregul.', rau: 'Jumătate din douăzeci de lei înseamnă zece lei, iar un sfert din o sută de lei înseamnă douăzeci și cinci de lei. Ion primește mai mult, pentru că întregul lui este mai mare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la o reducere de douăzeci și cinci la sută nu plătim douăzeci și cinci la sută din preț, ci restul: șaptezeci și cinci la sută. Reducerea și prețul plătit fac împreună o sută la sută.', s: { obiecte: [B('b', [['reducere', ROSU], ['plătim', VERDE], ['plătim', VERDE], ['plătim', VERDE]], 312, 130, 480, 110), et('e1', '25% + 75% = 100%', 312, 260, '#fffbea', 30)] } },
  { c: 'B', q: { text: 'Reducere: 25%. Ce parte din preț plătești?', rostit: 'Un obiect are o reducere de douăzeci și cinci la sută. Ce parte din preț plătești?', var: ['trei sferturi', 'un sfert', 'o jumătate'], corect: 'trei sferturi', bine: 'Bravo! Reducerea este un sfert din preț, deci plătești restul: trei sferturi, adică șaptezeci și cinci la sută.', rau: 'Un sfert din preț nu-l mai plătim: aceasta este reducerea. Plătim restul, adică trei sferturi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un sondaj în clasă: douăzeci de copii și-au ales sportul preferat. Cincizeci la sută au ales fotbalul, douăzeci și cinci la sută baschetul și douăzeci și cinci la sută înotul. Câți copii a ales fiecare sport?', s: { obiecte: [et('t0', '20 de copii', 312, 50, '#fffbea', 28), et('t1', '⚽ fotbal: 50%', 312, 120, '#bbf7d0'), et('t2', '🏀 baschet: 25%', 312, 180, '#fed7aa'), et('t3', '🏊 înot: 25%', 312, 240, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Fotbal: jumătate din douăzeci, adică zece copii. Baschet: un sfert din douăzeci, adică cinci copii. Înot: tot cinci. Verificăm: zece plus cinci plus cinci fac douăzeci, iar procentele fac împreună o sută la sută.', s: { obiecte: [et('t1', '⚽ 50% din 20 = 10', 312, 50, '#bbf7d0'), et('t2', '🏀 25% din 20 = 5', 312, 110, '#fed7aa'), et('t3', '🏊 25% din 20 = 5', 312, 170, '#bfdbfe')], creta: ['10 + 5 + 5 = 20 ✓', '50% + 25% + 25% = 100% ✓'], cretaY: 230 } },
  { c: 'B', q: { text: 'În clasă sunt 24 de copii. 75% dintre ei au venit în excursie. Câți copii au venit?', rostit: 'În clasă sunt douăzeci și patru de copii. Șaptezeci și cinci la sută dintre ei au venit în excursie. Câți copii au venit?', var: [18, 6, 12], corect: 18, bine: 'Corect! Un sfert din douăzeci și patru este șase, iar trei sferturi sunt trei ori șase, adică optsprezece copii.', rau: 'Șaptezeci și cinci la sută sunt trei sferturi. Un sfert din douăzeci și patru este șase, deci trei sferturi sunt optsprezece copii.' }, s: { obiecte: [{ k: 'bus', e: '🚌', m: 80, x: 312, y: 100 }], creta: ['75% din 24 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Acum un joc de rol: magazinul clasei. Un caiet costă doi lei și are o reducere de cincizeci la sută: costă doar un leu. O gumă costă un leu și are o reducere de douăzeci și cinci la sută: reducerea este douăzeci și cinci de bani, deci plătim șaptezeci și cinci de bani.', s: { obiecte: [{ k: 'caiet', e: '📒', m: 60, x: 70, y: 70 }, { k: 'guma', e: '🧽', m: 60, x: 70, y: 160 }], creta: ['caiet: 2 lei, cu 50% reducere → 1 leu', 'gumă: 1 leu, cu 25% reducere → 0,75 lei'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Dau un leu pentru gumă și primesc rest douăzeci și cinci de bani. Adică zero virgulă douăzeci și cinci lei!', s: { creta: ['caiet: 2 lei, cu 50% reducere → 1 leu', 'gumă: 1 leu, cu 25% reducere → 0,75 lei', 'rest: 1 leu − 0,75 lei = 0,25 lei'], cretaY: 220 } },
  { c: 'B', q: { text: '🖊️ Un pix costă 2 lei. Reducere: 25%. Câți lei plătești?', rostit: 'Un pix costă doi lei și are o reducere de douăzeci și cinci la sută. Câți lei plătești?', var: ['1,50', '0,50', '1,75'], corect: '1,50', bine: 'Bravo! Doi lei înseamnă două sute de bani. Un sfert este cincizeci de bani, deci plătești o sută cincizeci de bani: unu virgulă cincizeci lei.', rau: 'Doi lei au două sute de bani. Reducerea este un sfert: cincizeci de bani. Rămân o sută cincizeci de bani, adică un leu și cincizeci de bani: unu virgulă cincizeci lei.' }, s: { obiecte: [{ k: 'pix', e: '🖊️', m: 70, x: 312, y: 90 }], creta: ['2 lei = 200 de bani', '25% din 200 de bani = ?'], cretaY: 190 } },
  { c: 'C', poza: 'bucuros', t: 'Acum înțeleg afișele de la magazin! Cincizeci la sută e jumătate, douăzeci și cinci la sută e un sfert, iar șaptezeci și cinci la sută sunt trei sferturi.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce ai învățat despre procente.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Procentele 25, 50 și 75 la sută', randuri: ['Procent înseamnă la sută: o sutime.', '25 la sută: un sfert; 50 la sută: o jumătate.', '75 la sută: trei sferturi; 100 la sută: întregul.', 'Procent din număr: împărțim la 2 sau la 4.', 'Reducere de 25 la sută: plătim 75 la sută.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = '50% este o jumătate: împărțim la 2. 25% este un sfert: împărțim la 4. 75% sunt trei sferturi: un sfert, luat de trei ori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('25% înseamnă…', 'Ce înseamnă douăzeci și cinci la sută?', 'un sfert', ['o jumătate', 'trei sferturi']),
    b('Cum scriem 75% ca număr cu virgulă?', 'Cum scriem șaptezeci și cinci la sută ca număr cu virgulă?', '0,75', ['7,5', '0,25'], '75% înseamnă 75 de sutimi.'),
    b('Câte procente are întregul?', null, 100, [10, 50], 'Întregul are o sută de sutimi.'),
    // mediu
    e('75% din 60 = ?', 'Cât este șaptezeci și cinci la sută din șaizeci?', 45, [15, 30]),
    e('Din 32 de elevi, 25% poartă ochelari. Câți elevi poartă ochelari?', 'Din treizeci și doi de elevi, douăzeci și cinci la sută poartă ochelari. Câți elevi poartă ochelari?', 8, [25, 16]),
    e('🎒 Un rucsac costă 120 de lei. Reducere: 50%. Câți lei plătești?', 'Un rucsac costă o sută douăzeci de lei și are o reducere de cincizeci la sută. Câți lei plătești?', 60, [70, 240]),
    // de gândire
    e('25% dintr-un număr este 9. Care este numărul?', 'Douăzeci și cinci la sută dintr-un număr este nouă. Care este numărul?', 36, [18, 27], 'Un sfert din număr este 9. Întregul are patru sferturi: 4 × 9.'),
    e('Maria are 50% din 40 de nuci. Dan are 75% din 24 de nuci. Cine are mai multe nuci?', 'Maria are cincizeci la sută din patruzeci de nuci. Dan are șaptezeci și cinci la sută din douăzeci și patru de nuci. Cine are mai multe nuci?', 'Maria', ['Dan', 'la fel'], 'Calculează pe rând: jumătate din 40, apoi trei sferturi din 24.'),
  ];
}
