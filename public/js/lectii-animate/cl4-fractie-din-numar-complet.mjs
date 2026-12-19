// Matematică, clasa a IV-a (varianta Completă): O fracție dintr-un număr: jumătatea (1/2), sfertul (1/4), trei sferturi (3/4),
// zecimea (1/10), sutimea (1/100); cei doi pași (împărțim la numitor, înmulțim cu numărătorul) pe segmente; fracția echiunitară
// dintr-un număr; ce rămâne; zerourile la zecime și sutime; verificarea (o parte ori numitorul); ordinea înmulțire-împărțire;
// capcanele (uităm înmulțirea, înmulțim în loc să împărțim, un zero în loc de două); aplicații: minute, centimetri, grame,
// o problemă cu un traseu în trei zile. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractie-din-numar-complet', baza: 'cl4-fractie-din-numar', titlu: 'Jumătatea, sfertul, trei sferturi, zecimea, sutimea dintr-un număr', icon: '🍬', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractie-din-numar'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const A = '#fbbf24', V = '#86efac', FONT = 'font-family="Arial,sans-serif" font-weight="700"';
const svg = (corp, W, H) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${corp}</svg>`)}`;
// un segment (numărul întreg) împărțit în `n` părți egale, fiecare cu eticheta `val`;
// `luate` = câte părți colorăm (de la stânga), `rest` = culoarea celorlalte (implicit necolorate)
const seg = (k, n, val, luate, x, y, W = 400, rest = '#fef3c7') => {
  const w = W / n;
  const corp = Array.from({ length: n }, (_, i) => `<rect x="${i * w + 1}" y="2" width="${w - 2}" height="40" rx="4" fill="${i < luate ? A : rest}" stroke="#78350f" stroke-width="2"/><text x="${i * w + w / 2}" y="29" font-size="${n > 8 ? 16 : 20}" ${FONT} fill="#1f2937" text-anchor="middle">${val}</text>`).join('');
  return { k, img: svg(corp, W, 44), m: W, h: 44, x, y };
};
const intreg = (w, y = 60, x = 312) => ({ k: 'int', w, m: 28, x, y, c: '#fde68a' });
const caseta = (k, w, y, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x: 312, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm pe larg o fracție dintr-un număr: jumătatea, sfertul, trei sferturi, zecimea și sutimea. Apoi le folosim la minute, centimetri, grame și kilometri.' },
  { c: 'C', poza: 'gandeste', t: 'Jumătatea și sfertul le știu din clasa a treia. Ce mai este de învățat?' },
  { c: 'B', poza: 'arata', t: 'Acum le legăm de fracții. Jumătatea înseamnă o doime, sfertul o pătrime, iar trei sferturi înseamnă trei pătrimi. Zecimea și sutimea sunt fracțiile cu numitorul zece și o sută.', s: { obiecte: [], creta: ['jumătatea = 1/2', 'sfertul = 1/4', 'trei sferturi = 3/4', 'zecimea = 1/10', 'sutimea = 1/100'], cretaY: 60 } },
  { c: 'B', q: { text: 'Câte sferturi formează un întreg?', rostit: null, var: [4, 3, 2], corect: 4, bine: 'Corect! Patru sferturi, adică patru pătrimi, formează un întreg. Trei sferturi înseamnă trei părți din patru.', rau: 'Sfertul este una din patru părți egale. Patru sferturi formează întregul.' }, s: { creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cât este un sfert din treizeci și șase? Desenăm numărul ca pe un segment și îl împărțim în patru părți egale. Fiecare parte este treizeci și șase împărțit la patru, adică nouă.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 1, 312, 120)], creta: ['1/4 din 36 = 36 : 4 = 9'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Trei sferturi din treizeci și șase înseamnă trei astfel de părți. Trei ori nouă egal douăzeci și șapte.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 3, 312, 120)], creta: ['3/4 din 36:', '36 : 4 = 9', '9 × 3 = 27'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Regula are doi pași. Pasul unu: împărțim numărul la numitor și aflăm cât este o parte. Pasul doi: înmulțim cu numărătorul, adică luăm atâtea părți câte arată el.', s: { obiecte: [caseta('r1', '1. împărțim la numitor: o parte', 60), caseta('r2', '2. înmulțim cu numărătorul: mai multe părți', 125, '#fed7aa')] } },
  { c: 'B', q: { text: '2/3 din 45 = ?', rostit: 'Cât fac două treimi din patruzeci și cinci?', var: [30, 15, 90], corect: 30, bine: 'Bravo! Patruzeci și cinci împărțit la trei egal cincisprezece, iar cincisprezece ori doi egal treizeci.', rau: 'Pasul unu: patruzeci și cinci împărțit la trei egal cincisprezece. Pasul doi: cincisprezece ori doi egal treizeci.' }, s: { obiecte: [intreg('întregul: 45'), seg('s', 3, '?', 2, 312, 120)], creta: ['2/3 din 45 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Ce se întâmplă dacă luăm patru sferturi din treizeci și șase? Luăm toate părțile, deci tot numărul. O fracție echiunitară dintr-un număr este chiar numărul.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 4, 312, 120)], creta: ['4/4 din 36 = 36 : 4 × 4 = 36'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Și cât rămâne după ce luăm trei sferturi? Rămâne un sfert, adică nouă. Putem afla și prin scădere: treizeci și șase minus douăzeci și șapte egal nouă.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 3, 312, 120, 400, V)], creta: ['3/4 din 36 = 27', '36 − 27 = 9 = 1/4 din 36'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'La zecime împărțim la zece, iar la sutime împărțim la o sută. Dacă numărul se termină cu zerouri, tăiem un zero pentru zecime și două zerouri pentru sutime.', s: { obiecte: [], creta: ['1/10 din 4 800 = 4 800 : 10 = 480', '1/100 din 4 800 = 4 800 : 100 = 48'], cretaY: 140 } },
  { c: 'B', q: { text: '1/100 din 52 000 = ?', rostit: 'Cât este sutimea lui cincizeci și două de mii?', var: ['520', '5 200', '52'], corect: '520', bine: 'Corect! La sutime tăiem două zerouri: cincizeci și două de mii împărțit la o sută egal cinci sute douăzeci.', rau: 'Sutimea înseamnă împărțit la o sută, deci tăiem două zerouri. Rezultatul este cinci sute douăzeci.' }, s: { creta: ['1/100 din 52 000 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum calculezi tu. Cât fac trei zecimi din două sute cincizeci?', s: { obiecte: [intreg('întregul: 250'), seg('s', 10, '?', 3, 312, 120)], creta: ['3/10 din 250 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Împart la numitor: două sute cincizeci împărțit la zece egal douăzeci și cinci. Apoi înmulțesc cu trei: șaptezeci și cinci.', s: { obiecte: [intreg('întregul: 250'), seg('s', 10, '25', 3, 312, 120)], creta: ['3/10 din 250:', '250 : 10 = 25', '25 × 3 = 75'], cretaY: 180 } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Facem și verificarea. Dacă o zecime este douăzeci și cinci, întregul este de zece ori mai mare: douăzeci și cinci ori zece egal două sute cincizeci.', s: { creta: ['250 : 10 = 25', '25 × 3 = 75', 'verificare: 25 × 10 = 250'], cretaY: 180 } },
  { c: 'B', q: { text: '5/8 din 64 = ?', rostit: 'Cât fac cinci optimi din șaizeci și patru?', var: [40, 8, 320], corect: 40, bine: 'Bravo! Șaizeci și patru împărțit la opt egal opt, iar opt ori cinci egal patruzeci.', rau: 'Întâi o parte: șaizeci și patru împărțit la opt egal opt. Apoi cinci părți: opt ori cinci egal patruzeci.' }, s: { obiecte: [intreg('întregul: 64'), seg('s', 8, '?', 5, 312, 120)], creta: ['5/8 din 64 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să înmulțesc întâi și abia apoi să împart?', s: { obiecte: [], creta: ['3/4 din 20'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Da, rezultatul este același. Douăzeci ori trei egal șaizeci, iar șaizeci împărțit la patru egal cincisprezece. De obicei împărțim întâi, ca să lucrăm cu numere mai mici.', s: { creta: ['3/4 din 20', '20 : 4 × 3 = 5 × 3 = 15', '20 × 3 : 4 = 60 : 4 = 15'], cretaY: 100 } },
  { c: 'B', q: { text: 'Ana primește 3/4 din 40 de lei, iar Dan 7/10 din 40 de lei. Cine primește mai mult?', rostit: 'Ana primește trei sferturi din patruzeci de lei, iar Dan șapte zecimi din patruzeci de lei. Cine primește mai mult?', var: ['Ana', 'Dan'], corect: 'Ana', bine: 'Corect! Ana primește treizeci de lei, iar Dan douăzeci și opt de lei.', rau: 'Calculăm: patruzeci împărțit la patru ori trei egal treizeci de lei pentru Ana. Patruzeci împărțit la zece ori șapte egal douăzeci și opt de lei pentru Dan. Ana primește mai mult.' }, s: { creta: ['Ana: 3/4 din 40 lei', 'Dan: 7/10 din 40 lei'], cretaY: 140 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne oprim la jumătatea drumului. Ioana a calculat trei sferturi din patruzeci și opt și a scris doisprezece. Dar doisprezece este doar un sfert! A uitat să înmulțească cu trei.', s: { obiecte: [intreg('întregul: 48'), seg('s', 4, '12', 3, 312, 120)], creta: ['Ioana: 48 : 4 = 12', 'corect: 12 × 3 = 36'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încurcăm operațiile. Sfertul lui douăzeci înseamnă douăzeci împărțit la patru, adică cinci, nu douăzeci ori patru. Când fracția este subunitară, partea luată este mai mică decât numărul.', s: { obiecte: [], creta: ['1/4 din 20 = 20 : 4 = 5', 'nu 20 × 4 = 80'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care calcul dă 2/5 din 30?', rostit: 'Care calcul ne dă două cincimi din treizeci?', var: ['30 : 5 × 2', '30 : 2 × 5', '30 × 5 × 2'], corect: '30 : 5 × 2', bine: 'Bravo! Împărțim la numitor și înmulțim cu numărătorul: treizeci împărțit la cinci egal șase, iar șase ori doi egal doisprezece.', rau: 'Împărțim la numitor, cinci, și înmulțim cu numărătorul, doi: treizeci împărțit la cinci ori doi egal doisprezece.' }, s: { creta: ['2/5 din 30 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zerourile. La sutime tăiem două zerouri, nu unul. Sutimea lui trei mii este treizeci, nu trei sute. Trei sute este zecimea.', s: { creta: ['1/10 din 3 000 = 300', '1/100 din 3 000 = 30'], cretaY: 150 } },
  { c: 'B', q: { text: 'Sutimea lui 9 000 = ?', rostit: 'Cât este sutimea lui nouă mii?', var: [90, 900, 9], corect: 90, bine: 'Corect! Nouă mii împărțit la o sută: tăiem două zerouri și rămâne nouăzeci.', rau: 'La sutime împărțim la o sută, deci tăiem două zerouri: nouăzeci. Nouă sute ar fi zecimea.' }, s: { creta: ['1/100 din 9 000 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fracțiile dintr-un număr apar la măsurători. O oră are șaizeci de minute: un sfert de oră înseamnă cincisprezece minute, iar trei sferturi de oră, patruzeci și cinci de minute. Un metru are o sută de centimetri: zecimea lui este zece centimetri, iar sutimea, un centimetru.', s: { obiecte: [{ k: 'em1', e: '⏰', m: 54, x: 470, y: 55 }, { k: 'em2', e: '📏', m: 54, x: 560, y: 55 }], creta: ['1/4 din 60 min = 15 min', '3/4 din 60 min = 45 min', '1/10 din 100 cm = 10 cm', '1/100 din 100 cm = 1 cm'], cretaY: 110 } },
  { c: 'B', q: { text: '⚖️ 1 kg = 1 000 g. Câte grame are 3/4 dintr-un kilogram?', rostit: 'Un kilogram are o mie de grame. Câte grame înseamnă trei sferturi de kilogram?', var: [750, 250, 300], corect: 750, bine: 'Bravo! O mie împărțit la patru egal două sute cincizeci, iar două sute cincizeci ori trei egal șapte sute cincizeci de grame.', rau: 'Un sfert de kilogram: o mie împărțit la patru egal două sute cincizeci de grame. Trei sferturi: de trei ori mai mult, șapte sute cincizeci de grame.' }, s: { obiecte: [{ k: 'em1', e: '⚖️', m: 80, x: 312, y: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă. Un grup de bicicliști are de parcurs un traseu de o sută douăzeci de kilometri, în trei zile. În prima zi parcurg două cincimi din traseu, iar în a doua zi un sfert din traseu. Câți kilometri le rămân pentru a treia zi?', s: { obiecte: [{ k: 'em1', e: '🚲', m: 70, x: 312, y: 80 }], creta: ['traseul: 120 km', 'ziua 1: 2/5 din 120', 'ziua 2: 1/4 din 120'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Calculăm fiecare zi din tot traseul. Prima zi: o sută douăzeci împărțit la cinci egal douăzeci și patru, iar douăzeci și patru ori doi egal patruzeci și opt de kilometri. A doua zi: o sută douăzeci împărțit la patru egal treizeci. Împreună, șaptezeci și opt de kilometri.', s: { creta: ['ziua 1: 120 : 5 × 2 = 48 km', 'ziua 2: 120 : 4 = 30 km', 'împreună: 48 + 30 = 78 km'], cretaY: 160 } },
  { c: 'B', q: { text: 'Câți km le rămân pentru a treia zi?', rostit: 'Câți kilometri le rămân bicicliștilor pentru a treia zi?', var: [42, 78, 52], corect: 42, bine: 'Corect! O sută douăzeci minus șaptezeci și opt egal patruzeci și doi de kilometri.', rau: 'Scădem din tot traseul ce au parcurs: o sută douăzeci minus șaptezeci și opt egal patruzeci și doi de kilometri.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart la numitor, înmulțesc cu numărătorul și fac verificarea. La zecime tai un zero, iar la sutime două.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm o fracție dintr-un număr.', s: { obiecte: [], creta: [], card: { titlu: '⭐ O fracție dintr-un număr', randuri: ['Pasul unu: împărțim numărul la numitor.', 'Pasul doi: înmulțim cu numărătorul.', 'Trei sferturi din 36: 36 : 4 × 3 = 27.', 'Zecimea: împărțim la 10. Sutimea: împărțim la 100.', 'Verificare: o parte ori numitorul dă numărul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Împarte numărul la numitor, apoi înmulțește cu numărătorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Jumătatea lui 740 = ?', 'Cât este jumătatea lui șapte sute patruzeci?', 370, [375, 185], 'Jumătatea înseamnă împărțit la doi.'),
    b('Sfertul lui 200 = ?', 'Cât este sfertul lui două sute?', 50, [100, 800], 'Sfertul înseamnă împărțit la patru.'),
    b('Zecimea lui 930 = ?', 'Cât este zecimea lui nouă sute treizeci?', 93, [9, 465], 'Zecimea înseamnă împărțit la zece.'),
    // mediu
    e('3/4 din 120 = ?', 'Cât fac trei sferturi dintr-o sută douăzeci?', 90, [30, 40]),
    e('7/100 din 3 000 = ?', 'Cât fac șapte sutimi din trei mii?', '210', ['30', '2 100'], 'Împarte la o sută, adică taie două zerouri, apoi înmulțește cu șapte.'),
    e('4/9 din 81 = ?', 'Cât fac patru noimi din optzeci și unu?', 36, [9, 45]),
    // de gândire
    e('🎒 Un ghiozdan costă 160 de lei. Prețul scade cu un sfert. Cât costă acum?', 'Un ghiozdan costă o sută șaizeci de lei. Prețul lui scade cu un sfert. Cât costă acum ghiozdanul?', 120, [40, 156], 'Află sfertul prețului, apoi scade-l din prețul inițial.'),
    e('Sfertul unui număr este 15. Care este numărul?', 'Sfertul unui număr este cincisprezece. Care este numărul?', 60, [19, 30], 'Numărul are patru sferturi: înmulțește un sfert cu patru.'),
  ];
}
