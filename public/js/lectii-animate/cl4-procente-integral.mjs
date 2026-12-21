// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre procentele 25%, 50%, 75% – ce știm deja (sutimea pe
// pătratul de 100, jumătatea și sferturile, 1 leu = 100 de bani); ce este procentul („la sută”, semnul %, 100% = întregul,
// bateria tabletei); plierea pătratului (1/2 = 50%, 1/4 = 25%, 3/4 = 75%); numerele cu virgulă 0,25; 0,50; 0,75 (și în lei);
// procente din suprafața altor figuri și partea rămasă până la 100%; procentul dintr-un număr (împărțim la 2 sau la 4);
// capcane; la cumpărături (reduceri, restul, joc de rol, sondaj). Programa: scrierea procentuală numai pentru 25%, 50%, 75%,
// cu suport intuitiv; marcarea prin pliere a 1/2, 1/4, 3/4; 0,50; 0,25; procente din suprafața unei figuri; jocuri de rol la
// cumpărături. Variantele De bază și Completă: cl4-procente(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-procente-integral', baza: 'cl4-procente', titlu: 'Procentele: 25%, 50%, 75%', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-procente-25-50-75'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este procentul', 'Plierea: jumătăți și sferturi', 'Numere cu virgulă', 'Procente din figuri', 'Procente dintr-un număr', 'Capcane', 'La cumpărături', 'Fișa lecției'];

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
const NIMIC = () => false, TOT = () => true;
const P = (k, colorat, x, y, m = 220, pliuri = 0) => ({ k, img: patrat(colorat, pliuri), x, y, m, h: m });
// un cerc tăiat în 4 felii egale, din care primele `col` sunt colorate
const cerc = (col) => svg(Array.from({ length: 4 }, (_, i) => {
  const p = (a) => `${(60 + 54 * Math.cos(a)).toFixed(1)},${(60 + 54 * Math.sin(a)).toFixed(1)}`;
  const a0 = (i / 4) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / 4) * 2 * Math.PI - Math.PI / 2;
  return `<path d="M60,60 L${p(a0)} A54,54 0 0 1 ${p(a1)} Z" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/>`;
}).join(''), 120, 120);
const CERC = (k, col, x, y, m = 200) => ({ k, img: cerc(col), x, y, m, h: m });
// un dreptunghi împărțit în n părți egale, din care primele `col` sunt colorate
const dreptunghi = (n, col) => svg(Array.from({ length: n }, (_, i) => `<rect x="${2 + i * (240 / n)}" y="2" width="${240 / n}" height="110" fill="${i < col ? PORTO : HARTIE}" stroke="#1f2937" stroke-width="3"/>`).join(''), 244, 114);
const DR = (k, n, col, x, y, m = 240) => ({ k, img: dreptunghi(n, col), x, y, m, h: Math.round((m * 114) / 244) });
// o bandă din bucăți egale: [[eticheta, culoare], …]
const banda = (bucati, lat = 80) => svg(bucati.map(([t, f], i) => `<rect x="${2 + i * lat}" y="2" width="${lat}" height="44" rx="4" fill="${f}" stroke="#1f2937" stroke-width="3"/><text x="${2 + i * lat + lat / 2}" y="32" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`).join(''), bucati.length * lat + 4, 48);
const B = (k, bucati, x, y, m, lat = 80) => ({ k, img: banda(bucati, lat), x, y, m, h: Math.round((m * 48) / (bucati.length * lat + 4)) });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
// scrierile aceleiași părți, una sub alta, în dreapta
const scrieri = (lista) => lista.map((w, i) => et(`s${i}`, w, 470, 80 + i * 75, i === lista.length - 1 ? '#fde68a' : '#fffbea', 30));
const em = (k, e, x, y, m = 70) => ({ k, e, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre procente: douăzeci și cinci, cincizeci și șaptezeci și cinci la sută. Le desenăm, le scriem în mai multe feluri și le folosim la cumpărături.', s: { obiecte: [et('semn', '%', 312, 170, '#fde68a', 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut la magazin un afiș: reducere cincizeci la sută. Ce înseamnă?' },
  { c: 'B', poza: 'bucuros', t: 'Vei afla azi. Întâi, să ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Când împărțim un întreg în o sută de părți egale, o parte este o sutime. Pătratul acesta are o sută de pătrățele, deci un pătrățel este o sutime din pătrat.', s: { obiecte: [P('p', NIMIC, 170, 200), et('e1', '100 de pătrățele', 460, 140, '#fffbea'), et('e2', '1 pătrățel = 1/100', 460, 230, '#fffbea')] } },
  { c: 'B', poza: 'arata', t: 'Mai știi jumătatea, sfertul și trei sferturi. Și mai știi că un leu are o sută de bani: jumătate de leu înseamnă cincizeci de bani, iar un sfert de leu, douăzeci și cinci de bani.', s: { obiecte: [CERC('c', 1, 140, 170, 170), et('e1', '1/2, 1/4, 3/4', 140, 300, '#fffbea'), et('e2', '1 leu = 100 de bani', 450, 140, '#fde68a'), et('e3', '1/2 leu = 50 de bani', 450, 210, '#fffbea'), et('e4', '1/4 leu = 25 de bani', 450, 280, '#fffbea')] } },
  { c: 'B', q: { text: 'Câte sutimi are un întreg?', var: [100, 10, 1000], corect: 100, bine: 'Corect! Un întreg are o sută de sutimi, la fel cum pătratul are o sută de pătrățele.', rau: 'Sutimea este una din o sută de părți egale. Deci un întreg are o sută de sutimi.' }, s: { obiecte: [P('p', NIMIC, 312, 190, 240)] } },
  { c: 'B', q: { text: 'Câți bani are jumătate de leu?', var: [50, 25, 2], corect: 50, bine: 'Bravo! Un leu are o sută de bani, iar jumătate din o sută înseamnă cincizeci.', rau: 'Un leu are o sută de bani. Jumătate înseamnă împărțit la doi: cincizeci de bani.' } },

  // Ce este procentul
  { cap: 2, c: 'B', poza: 'arata', t: 'Un procent este o sutime. Cuvântul vine de la expresia la sută, adică din o sută. Semnul procentului este un cerculeț, o linie oblică și încă un cerculeț. Îl citim la sută.', s: { obiecte: [et('semn', '%', 312, 130, '#fde68a', 90), et('cit', 'se citește: la sută', 312, 280, '#fffbea', 30)] } },
  { c: 'B', poza: 'arata', t: 'Am colorat douăzeci și cinci de pătrățele din o sută. Spunem: douăzeci și cinci din o sută, adică douăzeci și cinci de sutimi, adică douăzeci și cinci la sută.', s: { obiecte: [P('p', sferturi(0), 170, 200), ...scrieri(['25 din 100', '25/100', '25%'])] } },
  { c: 'B', poza: 'arata', t: 'Dacă colorăm toate pătrățelele, avem o sută la sută: tot întregul. Pe tabletă vezi asta la baterie: o sută la sută înseamnă bateria plină, iar cincizeci la sută, pe jumătate.', s: { obiecte: [P('p', TOT, 170, 200), et('e1', '100% = tot întregul', 460, 140, '#fde68a'), em('bat', '🔋', 460, 250, 80)] } },
  { c: 'B', q: { text: 'Cum se citește semnul %?', rostit: 'Cum se citește semnul procentului?', var: ['la sută', 'la zece', 'la mie'], corect: 'la sută', bine: 'Corect! Procent înseamnă la sută, adică o parte din o sută.', rau: 'Semnul procentului se citește la sută: el arată sutimi, adică părți dintr-o sută.' }, s: { obiecte: [et('semn', '%', 312, 160, '#fde68a', 90)] } },
  { c: 'B', q: { text: 'Câte procente are tot întregul?', var: [100, 10, 1], corect: 100, bine: 'Bravo! Întregul are o sută de sutimi, deci o sută la sută.', rau: 'Întregul are o sută de sutimi. Fiecare sutime este un procent, deci întregul este o sută la sută.' } },

  // Plierea: jumătăți și sferturi
  { cap: 3, c: 'B', poza: 'arata', t: 'Luăm o foaie pătrată și o pliem în două. Desfacem foaia: pliul o împarte în două jumătăți egale. O jumătate are cincizeci de pătrățele, deci jumătatea este cincizeci la sută.', s: { obiecte: [P('p', sferturi(0, 2), 170, 200, 220, 1), ...scrieri(['1/2', '50/100', '50%'])] } },
  { c: 'B', poza: 'arata', t: 'Pliem foaia încă o dată în două. Pliurile o împart în patru sferturi egale. Fiecare sfert are douăzeci și cinci de pătrățele: un sfert este douăzeci și cinci la sută.', s: { obiecte: [P('p', sferturi(0), 170, 200, 220, 2), ...scrieri(['1/4', '25/100', '25%'])] } },
  { c: 'B', poza: 'arata', t: 'Trei sferturi au șaptezeci și cinci de pătrățele: șaptezeci și cinci la sută. Iar toate cele patru sferturi fac o sută la sută, întregul.', s: { obiecte: [P('p', sferturi(0, 1, 2), 170, 200, 220, 2), ...scrieri(['3/4', '75/100', '75%'])] } },
  { c: 'C', poza: 'gandeste', t: 'Deci jumătatea înseamnă cincizeci la sută, un sfert înseamnă douăzeci și cinci la sută, iar trei sferturi, șaptezeci și cinci la sută?', s: { obiecte: [et('a', '1/2 = 50%', 312, 100, '#fffbea', 34), et('b', '1/4 = 25%', 312, 180, '#fffbea', 34), et('c', '3/4 = 75%', 312, 260, '#fffbea', 34)] } },
  { c: 'B', q: { text: '75% înseamnă…', rostit: 'Ce înseamnă șaptezeci și cinci la sută?', var: ['trei sferturi', 'un sfert', 'o jumătate'], corect: 'trei sferturi', bine: 'Corect! Trei sferturi au șaptezeci și cinci de pătrățele din o sută.', rau: 'Un sfert este douăzeci și cinci la sută. Trei sferturi sunt de trei ori mai mult: șaptezeci și cinci la sută.' } },
  { c: 'B', q: { text: 'Câte procente din pătrat NU sunt colorate?', rostit: 'Câte procente din pătrat nu sunt colorate?', var: [75, 25, 100], corect: 75, bine: 'Bravo! Este colorat un sfert, douăzeci și cinci la sută. Rămân necolorate trei sferturi: șaptezeci și cinci la sută.', rau: 'Întregul are o sută la sută. Douăzeci și cinci la sută sunt colorate, deci rămân șaptezeci și cinci la sută necolorate.' }, s: { obiecte: [P('p', sferturi(3), 312, 190, 240, 2)] } },

  // Numere cu virgulă
  { cap: 4, c: 'B', poza: 'arata', t: 'Douăzeci și cinci de sutimi le putem scrie și ca număr cu virgulă: zero virgulă douăzeci și cinci. Înainte de virgulă stau întregii, aici niciunul, iar după virgulă stau sutimile.', s: { obiecte: [P('p', sferturi(0), 170, 200), ...scrieri(['1/4', '25/100', '0,25', '25%'])] } },
  { c: 'C', poza: 'gandeste', t: 'Zeroul din față înseamnă că nu avem niciun întreg?' },
  { c: 'B', poza: 'bucuros', t: 'Exact: zero întregi și douăzeci și cinci de sutimi. La fel, jumătatea se scrie zero virgulă cincizeci, iar trei sferturi, zero virgulă șaptezeci și cinci.', s: { obiecte: [], creta: ['1/2 = 50/100 = 0,50 = 50%', '1/4 = 25/100 = 0,25 = 25%', '3/4 = 75/100 = 0,75 = 75%'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Așa se scriu și prețurile. Zero virgulă cincizeci lei înseamnă cincizeci de bani, adică jumătate de leu. Zero virgulă douăzeci și cinci lei înseamnă douăzeci și cinci de bani, un sfert de leu.', s: { obiecte: [em('ban', '🪙', 312, 60, 60)], creta: ['0,50 lei = 50 de bani = 1/2 leu', '0,25 lei = 25 de bani = 1/4 leu', '0,75 lei = 75 de bani = 3/4 leu'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cum scriem 50% ca număr cu virgulă?', rostit: 'Cum scriem cincizeci la sută ca număr cu virgulă?', var: ['0,50', '0,25', '5,0'], corect: '0,50', bine: 'Bravo! Cincizeci la sută înseamnă cincizeci de sutimi: zero virgulă cincizeci.', rau: 'Cincizeci la sută sunt cincizeci de sutimi, o jumătate. Ca număr cu virgulă scriem zero virgulă cincizeci.' }, s: { obiecte: [et('q', '50% = ?', 312, 150, '#fde68a', 50)], creta: [] } },
  { c: 'B', q: { text: 'Câți bani înseamnă 0,75 lei?', rostit: 'Câți bani înseamnă zero virgulă șaptezeci și cinci lei?', var: [75, 7, 750], corect: 75, bine: 'Corect! Zero lei și șaptezeci și cinci de bani, adică trei sferturi de leu.', rau: 'După virgulă stau sutimile de leu, adică banii: șaptezeci și cinci de bani.' }, s: { obiecte: [et('q', '0,75 lei = ? bani', 312, 150, '#fde68a', 40)] } },

  // Procente din figuri
  { cap: 5, c: 'B', poza: 'arata', t: 'Procentele merg pe orice figură, nu doar pe pătratul de o sută. Contează ce parte din suprafață este colorată. Cercul are patru părți egale și una este colorată: douăzeci și cinci la sută. Dreptunghiul are două părți egale și una colorată: cincizeci la sută.', s: { obiecte: [CERC('c', 1, 160, 170), et('e1', '1/4 = 25%', 160, 320), DR('d', 2, 1, 450, 170), et('e2', '1/2 = 50%', 450, 320)] } },
  { c: 'C', poza: 'gandeste', t: 'Contează unde stă partea colorată? Dacă colorez sfertul de jos, nu pe cel de sus?' },
  { c: 'B', poza: 'bucuros', t: 'Nu contează locul. Oricare sfert ai colora, ai colorat tot douăzeci și cinci la sută din figură. Contează doar ca părțile să fie egale.', s: { obiecte: [P('p1', sferturi(0), 160, 170, 200, 2), P('p2', sferturi(3), 450, 170, 200, 2), et('e1', '25%', 160, 310), et('e2', '25%', 450, 310)] } },
  { c: 'B', poza: 'arata', t: 'Partea colorată și partea necolorată fac împreună tot întregul, o sută la sută. Dacă dreptunghiul are colorat șaptezeci și cinci la sută, rămâne necolorat douăzeci și cinci la sută.', s: { obiecte: [DR('d', 4, 3, 312, 140, 320), et('e1', '75% + 25% = 100%', 312, 290, '#fffbea', 30)] } },
  { c: 'B', q: { text: 'Ce procent din cerc este colorat?', var: ['50%', '25%', '75%'], corect: '50%', bine: 'Bravo! Două felii din patru înseamnă jumătate din cerc: cincizeci la sută.', rau: 'Cercul are patru părți egale, iar două sunt colorate. Două sferturi fac o jumătate: cincizeci la sută.' }, s: { obiecte: [CERC('c', 2, 312, 180, 240)] } },
  { c: 'B', q: { text: 'Ce procent din dreptunghi este colorat?', var: ['75%', '25%', '50%'], corect: '75%', bine: 'Corect! Trei părți din patru: trei sferturi, adică șaptezeci și cinci la sută.', rau: 'Dreptunghiul are patru părți egale, iar trei sunt colorate. Trei sferturi înseamnă șaptezeci și cinci la sută.' }, s: { obiecte: [DR('d', 4, 3, 312, 170, 360)] } },

  // Procente dintr-un număr
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum calculăm procente dintr-un număr, cu ajutorul fracțiilor. Cincizeci la sută este jumătatea: din douăzeci și opt, împărțim la doi și obținem paisprezece. Douăzeci și cinci la sută este un sfert: împărțim la patru și obținem șapte.', s: { obiecte: [], creta: ['50% din 28 = 28 : 2 = 14', '25% din 28 = 28 : 4 = 7'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Șaptezeci și cinci la sută înseamnă trei sferturi. Aflăm întâi un sfert, șapte, apoi îl luăm de trei ori: douăzeci și unu. Verificăm: șapte plus douăzeci și unu fac douăzeci și opt, tot numărul.', s: { creta: ['25% din 28 = 28 : 4 = 7', '75% din 28 = 7 × 3 = 21', 'verificare: 7 + 21 = 28'], cretaY: 110 } },
  { c: 'B', q: { text: '75% din 48 = ?', rostit: 'Cât este șaptezeci și cinci la sută din patruzeci și opt?', var: [36, 12, 24], corect: 36, bine: 'Bravo! Un sfert din patruzeci și opt este doisprezece, iar trei sferturi sunt trei ori doisprezece, adică treizeci și șase.', rau: 'Întâi un sfert: patruzeci și opt împărțit la patru fac doisprezece. Apoi de trei ori: treizeci și șase.' }, s: { creta: ['75% din 48 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'În clasă sunt 24 de copii. 75% au venit în excursie. Câți copii au venit?', rostit: 'În clasă sunt douăzeci și patru de copii. Șaptezeci și cinci la sută dintre ei au venit în excursie. Câți copii au venit?', var: [18, 6, 12], corect: 18, bine: 'Corect! Un sfert din douăzeci și patru este șase, iar trei sferturi sunt optsprezece copii.', rau: 'Șaptezeci și cinci la sută sunt trei sferturi. Un sfert din douăzeci și patru este șase, deci trei sferturi sunt optsprezece copii.' }, s: { obiecte: [em('bus', '🚌', 312, 100, 80)], creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: douăzeci și cinci la sută nu înseamnă douăzeci și cinci de bucăți. Douăzeci și cinci la sută din patruzeci de bomboane este un sfert, adică zece bomboane.', s: { obiecte: [em('bom', '🍬', 312, 70)], creta: ['25% din 40 = 40 : 4 = 10', 'nu 25 de bomboane!'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întregul contează. Ana primește cincizeci la sută din douăzeci de lei, iar Ion primește douăzeci și cinci la sută din o sută de lei. Uită-te la benzi înainte să răspunzi.', s: { obiecte: [{ k: 'n1', w: 'Ana', m: 26, x: 60, y: 110, c: '#fde68a' }, B('b1', [['10', PORTO], ['10', HARTIE]], 148, 110, 96, 46), { k: 'n2', w: 'Ion', m: 26, x: 60, y: 220, c: '#fde68a' }, B('b2', [['25', PORTO], ['25', HARTIE], ['25', HARTIE], ['25', HARTIE]], 332, 220, 464, 115)], creta: [] } },
  { c: 'B', q: { text: 'Ana: 50% din 20 de lei. Ion: 25% din 100 de lei. Cine primește mai mult?', rostit: 'Ana primește cincizeci la sută din douăzeci de lei. Ion primește douăzeci și cinci la sută din o sută de lei. Cine primește mai mult?', var: ['Ion', 'Ana', 'la fel'], corect: 'Ion', bine: 'Corect! Ana primește zece lei, iar Ion douăzeci și cinci de lei. Procentul mai mare nu înseamnă mereu mai mult: contează și întregul.', rau: 'Jumătate din douăzeci de lei înseamnă zece lei, iar un sfert din o sută de lei înseamnă douăzeci și cinci de lei. Ion primește mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la o reducere de douăzeci și cinci la sută nu plătim douăzeci și cinci la sută din preț, ci restul: șaptezeci și cinci la sută. Reducerea și prețul plătit fac împreună o sută la sută.', s: { obiecte: [B('b', [['reducere', ROSU], ['plătim', VERDE], ['plătim', VERDE], ['plătim', VERDE]], 312, 130, 480, 110), et('e1', '25% + 75% = 100%', 312, 260, '#fffbea', 30)] } },
  { c: 'B', q: { text: 'Reducere: 25%. Ce parte din preț plătești?', rostit: 'Un obiect are o reducere de douăzeci și cinci la sută. Ce parte din preț plătești?', var: ['trei sferturi', 'un sfert', 'o jumătate'], corect: 'trei sferturi', bine: 'Bravo! Reducerea este un sfert din preț, deci plătești restul: trei sferturi, adică șaptezeci și cinci la sută.', rau: 'Un sfert din preț nu-l mai plătim: aceasta este reducerea. Plătim restul, adică trei sferturi.' } },

  // La cumpărături
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum un joc de rol: magazinul clasei. Un caiet costă doi lei și are o reducere de cincizeci la sută: costă doar un leu. O gumă costă un leu și are o reducere de douăzeci și cinci la sută: reducerea este douăzeci și cinci de bani, deci plătim șaptezeci și cinci de bani.', s: { obiecte: [em('caiet', '📒', 70, 70, 60), em('guma', '🧽', 70, 160, 60)], creta: ['caiet: 2 lei, cu 50% reducere → 1 leu', 'gumă: 1 leu, cu 25% reducere → 0,75 lei'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Dau un leu pentru gumă și primesc rest douăzeci și cinci de bani. Adică zero virgulă douăzeci și cinci lei!', s: { creta: ['caiet: 2 lei, cu 50% reducere → 1 leu', 'gumă: 1 leu, cu 25% reducere → 0,75 lei', 'rest: 1 leu − 0,75 lei = 0,25 lei'], cretaY: 220 } },
  { c: 'B', q: { text: '🖊️ Un pix costă 2 lei. Reducere: 25%. Câți lei plătești?', rostit: 'Un pix costă doi lei și are o reducere de douăzeci și cinci la sută. Câți lei plătești?', var: ['1,50', '0,50', '1,75'], corect: '1,50', bine: 'Bravo! Doi lei înseamnă două sute de bani. Un sfert este cincizeci de bani, deci plătești o sută cincizeci de bani: unu virgulă cincizeci lei.', rau: 'Doi lei au două sute de bani. Reducerea este un sfert: cincizeci de bani. Rămân o sută cincizeci de bani, adică unu virgulă cincizeci lei.' }, s: { obiecte: [em('pix', '🖊️', 312, 90)], creta: ['2 lei = 200 de bani', '25% din 200 de bani = ?'], cretaY: 190 } },
  { c: 'B', q: { text: 'Tricoul A: 40 de lei, reducere 50%. Tricoul B: 60 de lei, reducere 25%. Care costă mai puțin după reducere?', rostit: 'Tricoul A costă patruzeci de lei și are o reducere de cincizeci la sută. Tricoul B costă șaizeci de lei și are o reducere de douăzeci și cinci la sută. Care costă mai puțin după reducere?', var: ['tricoul A', 'tricoul B', 'la fel'], corect: 'tricoul A', bine: 'Corect! Tricoul A costă acum douăzeci de lei, iar tricoul B, patruzeci și cinci de lei.', rau: 'Tricoul A: jumătate din patruzeci, douăzeci de lei. Tricoul B: un sfert din șaizeci este cincisprezece, deci costă patruzeci și cinci de lei. Tricoul A e mai ieftin.' }, s: { obiecte: [em('tr', '👕', 312, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Procentele apar și în sondaje. Douăzeci de copii și-au ales sportul preferat. Cincizeci la sută au ales fotbalul, adică zece copii. Douăzeci și cinci la sută baschetul, adică cinci copii, iar douăzeci și cinci la sută înotul, tot cinci copii.', s: { obiecte: [et('t1', '⚽ 50% din 20 = 10', 312, 60, '#bbf7d0'), et('t2', '🏀 25% din 20 = 5', 312, 120, '#fed7aa'), et('t3', '🏊 25% din 20 = 5', 312, 180, '#bfdbfe')], creta: ['10 + 5 + 5 = 20', '50% + 25% + 25% = 100%'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Acum înțeleg afișele de la magazin! Cincizeci la sută e jumătate, douăzeci și cinci la sută e un sfert, iar șaptezeci și cinci la sută sunt trei sferturi.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Procent înseamnă la sută: o sutime.', 'Cincizeci la sută este o jumătate: zero virgulă cincizeci.', 'Douăzeci și cinci la sută este un sfert: zero virgulă douăzeci și cinci.', 'Șaptezeci și cinci la sută sunt trei sferturi: zero virgulă șaptezeci și cinci.', 'O sută la sută este tot întregul.', 'Procent dintr-un număr: jumătatea, împărțim la doi; sfertul, împărțim la patru.', 'La o reducere de un sfert, plătim trei sferturi din preț.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Procent (%) înseamnă „la sută”, adică o sutime: 25% = 25/100.',
    '50% = 1/2 = 0,50 (jumătatea); 25% = 1/4 = 0,25 (un sfert); 75% = 3/4 = 0,75 (trei sferturi); 100% = întregul.',
    'Prin pliere: îndoim o foaie în două (jumătăți, 50%), apoi încă o dată (sferturi, 25%).',
    'Procentul dintr-o figură arată ce parte din suprafață e colorată. Partea colorată + partea necolorată = 100%.',
    'Procent dintr-un număr: 50% din 28 = 28 : 2 = 14; 25% din 28 = 28 : 4 = 7; 75% din 28 = 7 × 3 = 21.',
    'Banii: 1 leu = 100 de bani; 0,50 lei = 50 de bani; 0,25 lei = 25 de bani; 0,75 lei = 75 de bani.',
    'La o reducere de 25% plătim 75% din preț; la o reducere de 50% plătim jumătate.',
  ],
  cuvinte: [
    { cuvant: 'procent', sens: 'o sutime dintr-un întreg; se scrie cu semnul %' },
    { cuvant: 'la sută', sens: 'din o sută (așa citim semnul %)' },
    { cuvant: 'reducere', sens: 'partea din preț pe care nu o mai plătim' },
    { cuvant: 'a plia', sens: 'a îndoi o foaie, ca să facem o cută' },
  ],
  intrebari: [
    { q: 'Scrie 75% ca fracție și ca număr cu virgulă.', r: '3/4 (75/100) și 0,75' },
    { q: 'Cât este 25% din 60?', r: '60 : 4 = 15' },
    { q: 'O carte costă 40 de lei și are o reducere de 50%. Cât plătești?', r: '20 de lei' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = '50% este o jumătate: împărțim la 2. 25% este un sfert: împărțim la 4. 75% sunt trei sferturi: un sfert, luat de trei ori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('25% înseamnă…', 'Ce înseamnă douăzeci și cinci la sută?', 'un sfert', ['o jumătate', 'trei sferturi']),
    e('Cum se citește semnul %?', 'Cum se citește semnul procentului?', 'la sută', ['la zece', 'la mie'], 'Procent înseamnă o sutime.'),
    e('Câte procente are întregul?', null, 100, [10, 50], 'Întregul are o sută de sutimi.'),
    e('Cum scriem 75% ca număr cu virgulă?', 'Cum scriem șaptezeci și cinci la sută ca număr cu virgulă?', '0,75', ['7,5', '0,25'], '75% înseamnă 75 de sutimi.'),
    // mediu
    e('Un pătrat e pliat în 4 părți egale; 2 sunt colorate. Ce procent e colorat?', 'Un pătrat este pliat în patru părți egale, iar două sunt colorate. Ce procent din pătrat este colorat?', '50%', ['25%', '75%'], 'Două sferturi fac o jumătate.'),
    e('O figură are 25% colorat. Ce procent e necolorat?', 'O figură are douăzeci și cinci la sută colorat. Ce procent este necolorat?', '75%', ['25%', '100%'], 'Colorat și necolorat fac împreună 100%.'),
    e('Câți bani înseamnă 0,25 lei?', 'Câți bani înseamnă zero virgulă douăzeci și cinci lei?', 25, [2, 250], 'Un leu are o sută de bani.'),
    e('75% din 60 = ?', 'Cât este șaptezeci și cinci la sută din șaizeci?', 45, [15, 30]),
    e('Din 32 de elevi, 25% poartă ochelari. Câți elevi poartă ochelari?', 'Din treizeci și doi de elevi, douăzeci și cinci la sută poartă ochelari. Câți elevi poartă ochelari?', 8, [25, 16]),
    // de gândire
    e('🎒 Un rucsac costă 120 de lei. Reducere: 25%. Câți lei plătești?', 'Un rucsac costă o sută douăzeci de lei și are o reducere de douăzeci și cinci la sută. Câți lei plătești?', 90, [30, 95], 'Reducerea este un sfert din preț. Plătești restul: trei sferturi.'),
    e('25% dintr-un număr este 9. Care este numărul?', 'Douăzeci și cinci la sută dintr-un număr este nouă. Care este numărul?', 36, [18, 27], 'Un sfert din număr este 9. Întregul are patru sferturi: 4 × 9.'),
    e('Maria are 50% din 40 de nuci. Dan are 75% din 24 de nuci. Cine are mai multe nuci?', 'Maria are cincizeci la sută din patruzeci de nuci. Dan are șaptezeci și cinci la sută din douăzeci și patru de nuci. Cine are mai multe nuci?', 'Maria', ['Dan', 'la fel'], 'Calculează pe rând: jumătate din 40, apoi trei sferturi din 24.'),
    e('📒 Un caiet costă 3 lei, cu reducere de 50%. Plătești cu 2 lei. Ce rest primești?', 'Un caiet costă trei lei și are o reducere de cincizeci la sută. Plătești cu doi lei. Ce rest primești?', '0,50 lei', ['1,50 lei', '1 leu'], 'Caietul costă acum jumătate din 3 lei: 1,50 lei. Scade din 2 lei.'),
  ];
}
