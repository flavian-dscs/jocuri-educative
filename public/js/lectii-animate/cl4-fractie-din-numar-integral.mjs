// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre fracția dintr-un număr – ce știm deja (numitorul,
// numărătorul, numele jumătate / sfert / trei sferturi / zecime / sutime; dublul și jumătatea); o parte dintr-un număr
// (împărțim la numitor, pe grupe de obiecte și pe segmente); mai multe părți (împărțim la numitor, înmulțim cu numărătorul;
// ce rămâne; fracția echiunitară; ordinea operațiilor); zecimea și sutimea (tăiem zerourile); fracții la măsurători (ora,
// metrul, kilogramul, leul, anul); capcane; probleme (drumul, aflarea numărului din partea lui, traseul în trei zile).
// Programa: exerciții de tipul „Află jumătatea / sfertul / dublul, trei sferturi, zecimea, sutimea”; fracțiile în contexte
// familiare. Variantele De bază și Completă: cl4-fractie-din-numar(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractie-din-numar-integral', baza: 'cl4-fractie-din-numar', titlu: 'Jumătatea, sfertul, trei sferturi, zecimea, sutimea dintr-un număr', icon: '🍬', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractie-din-numar'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'O parte dintr-un număr', 'Mai multe părți', 'Zecimea și sutimea', 'Fracții la măsurători', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
const caseta = (k, w, y, bg = '#bfdbfe', x = 312) => ({ k, w, box: true, bg, m: 22, x, y });
// o sută de pătrățele (10 × 10), primele `col` colorate
const sute = (col) => svg(Array.from({ length: 100 }, (_, i) => `<rect x="${(i % 10) * 20 + 1}" y="${Math.floor(i / 10) * 20 + 1}" width="18" height="18" rx="2" fill="${i < col ? A : '#fef3c7'}" stroke="#78350f" stroke-width="1"/>`).join(''), 200, 200);
// douăzeci de bomboane, în patru grupe egale de câte cinci (un sfert = o grupă); primele `luate` grupe sunt colorate
const BOMBOANE = (luate) => [[180, 80], [444, 80], [180, 165], [444, 165]].map(([x, y], i) => ({ k: `g${i}`, w: '🍬🍬🍬🍬🍬', box: true, m: 26, bg: i < luate ? '#fde68a' : '#fffbea', l: '1/4', lumina: i < luate, x, y }));
const em = (k, e, x, y, m = 70) => ({ k, e, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre fracția dintr-un număr: jumătatea, sfertul, trei sferturi, zecimea și sutimea. Le folosim la ceas, la cumpărături și la măsurători.', s: { obiecte: [em('bom', '🍬', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Jumătatea o știu: împart la doi. Dar cum aflu trei sferturi dintr-un număr?' },
  { c: 'B', poza: 'bucuros', t: 'Până la sfârșitul lecției vei ști. Întâi, să ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'O fracție arată părți egale dintr-un întreg. Numitorul, jos, spune în câte părți egale împărțim. Numărătorul, sus, spune câte părți luăm.', s: { obiecte: [{ k: 'fr', w: '3/4', box: true, bg: '#fde68a', m: 60, x: 200, y: 160 }, caseta('e1', 'sus: numărătorul', 120, '#fed7aa', 440), caseta('e2', 'jos: numitorul', 210, '#bfdbfe', 440)] } },
  { c: 'B', poza: 'arata', t: 'Unele fracții au nume din viața de zi cu zi. Jumătatea este o doime. Sfertul este o pătrime, iar trei sferturi sunt trei pătrimi. Zecimea este o parte din zece, iar sutimea, o parte dintr-o sută.', s: { obiecte: [], creta: ['jumătatea = 1/2', 'sfertul = 1/4', 'trei sferturi = 3/4', 'zecimea = 1/10', 'sutimea = 1/100'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Nu încurca jumătatea cu dublul. Dublul înseamnă de două ori mai mult: înmulțim cu doi. Jumătatea înseamnă de două ori mai puțin: împărțim la doi. La fel, triplul înseamnă de trei ori mai mult.', s: { creta: ['dublul lui 12 = 12 × 2 = 24', 'jumătatea lui 12 = 12 : 2 = 6', 'triplul lui 12 = 12 × 3 = 36'], cretaY: 110 } },
  { c: 'B', q: { text: 'Câte sferturi formează un întreg?', var: [4, 3, 2], corect: 4, bine: 'Corect! Patru sferturi, adică patru pătrimi, formează un întreg.', rau: 'Sfertul este una din patru părți egale. Toate patru împreună formează întregul.' }, s: { obiecte: [seg('s', 4, '1/4', 4, 312, 150)], creta: [] } },
  { c: 'B', q: { text: 'Care este dublul lui 36?', rostit: 'Care este dublul lui treizeci și șase?', var: [72, 18, 38], corect: 72, bine: 'Bravo! Dublul înseamnă de două ori mai mult: treizeci și șase ori doi egal șaptezeci și doi.', rau: 'Optsprezece ar fi jumătatea. Dublul înseamnă de două ori mai mult: treizeci și șase ori doi egal șaptezeci și doi.' }, s: { obiecte: [], creta: ['dublul lui 36 = ?'], cretaY: 150 } },

  // O parte dintr-un număr
  { cap: 2, c: 'B', poza: 'arata', t: 'Avem douăzeci de bomboane. Le împărțim în patru grupe egale, adică în sferturi. Fiecare sfert are cinci bomboane, pentru că douăzeci împărțit la patru egal cinci.', s: { obiecte: BOMBOANE(1), creta: ['1/4 din 20 = 20 : 4 = 5'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Un număr îl putem desena și ca pe un segment. Treimea lui douăzeci și unu: împărțim segmentul în trei părți egale. Fiecare parte este douăzeci și unu împărțit la trei, adică șapte.', s: { obiecte: [intreg('întregul: 21'), seg('s', 3, '7', 1, 312, 120)], creta: ['1/3 din 21 = 21 : 3 = 7'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Deci, ca să aflu o singură parte, împart numărul la numitor?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Jumătatea: împărțim la doi. Sfertul: împărțim la patru. Merge și la numere mari: sfertul lui trei mii șase sute este nouă sute. Alegem numere care se împart exact.', s: { obiecte: [], creta: ['1/2 din 20 = 20 : 2 = 10', '1/4 din 20 = 20 : 4 = 5', '1/4 din 3 600 = 3 600 : 4 = 900'], cretaY: 120 } },
  { c: 'B', q: { text: '1/5 din 35 = ?', rostit: 'Cât este o cincime din treizeci și cinci?', var: [7, 5, 30], corect: 7, bine: 'Bravo! O cincime este o parte din cinci părți egale: treizeci și cinci împărțit la cinci egal șapte.', rau: 'Împărțim numărul la numitor: treizeci și cinci împărțit la cinci egal șapte.' }, s: { obiecte: [intreg('întregul: 35'), seg('s', 5, '?', 1, 312, 120)], creta: ['1/5 din 35 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: 'Jumătatea lui 1 250 = ?', rostit: 'Cât este jumătatea lui o mie două sute cincizeci?', var: [625, 2500, 600], corect: 625, bine: 'Corect! O mie două sute cincizeci împărțit la doi egal șase sute douăzeci și cinci.', rau: 'Jumătatea înseamnă împărțit la doi, nu înmulțit. O mie două sute cincizeci împărțit la doi egal șase sute douăzeci și cinci.' }, s: { obiecte: [], creta: ['1/2 din 1 250 = ?'], cretaY: 150 } },

  // Mai multe părți
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum trei sferturi din douăzeci. Un sfert are cinci bomboane. Trei sferturi înseamnă trei astfel de grupe: cinci ori trei, adică cincisprezece bomboane.', s: { obiecte: BOMBOANE(3), creta: ['3/4 din 20:', '20 : 4 = 5 (un sfert)', '5 × 3 = 15 (trei sferturi)'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Regula are doi pași. Pasul unu: împărțim numărul la numitor și aflăm cât este o parte. Pasul doi: înmulțim rezultatul cu numărătorul, adică luăm atâtea părți câte arată el.', s: { obiecte: [caseta('r1', '1. împărțim la numitor: o parte', 110), caseta('r2', '2. înmulțim cu numărătorul: mai multe părți', 190, '#fed7aa')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe un segment: două cincimi din patruzeci. Împărțim în cinci părți egale: patruzeci împărțit la cinci egal opt. Luăm două părți: opt ori doi egal șaisprezece.', s: { obiecte: [intreg('întregul: 40'), seg('s', 5, '8', 2, 312, 120)], creta: ['2/5 din 40:', '40 : 5 = 8', '8 × 2 = 16'], cretaY: 200 } },
  { c: 'B', q: { text: '3/4 din 28 = ?', rostit: 'Cât fac trei sferturi din douăzeci și opt?', var: [21, 7, 84], corect: 21, bine: 'Bravo! Douăzeci și opt împărțit la patru egal șapte, iar șapte ori trei egal douăzeci și unu.', rau: 'Întâi împărțim la numitor: douăzeci și opt împărțit la patru egal șapte. Apoi înmulțim cu numărătorul: șapte ori trei egal douăzeci și unu.' }, s: { obiecte: [intreg('întregul: 28'), seg('s', 4, '?', 3, 312, 120)], creta: ['3/4 din 28 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Cât rămâne după ce luăm trei sferturi din treizeci și șase? Rămâne un sfert, adică nouă. Putem afla și prin scădere: treizeci și șase minus douăzeci și șapte egal nouă.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 3, 312, 120, 400, V)], creta: ['3/4 din 36 = 27', 'rămâne: 36 − 27 = 9 = 1/4 din 36'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Și dacă luăm patru sferturi din treizeci și șase? Luăm toate părțile, deci tot numărul. O fracție echiunitară dintr-un număr este chiar numărul.', s: { obiecte: [intreg('întregul: 36'), seg('s', 4, '9', 4, 312, 120)], creta: ['4/4 din 36 = 36 : 4 × 4 = 36'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să înmulțesc întâi cu numărătorul și abia apoi să împart la numitor?', s: { obiecte: [], creta: ['3/4 din 20'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Da, rezultatul este același. Douăzeci ori trei egal șaizeci, iar șaizeci împărțit la patru egal cincisprezece. De obicei împărțim întâi, ca să lucrăm cu numere mai mici.', s: { creta: ['3/4 din 20', '20 : 4 × 3 = 5 × 3 = 15', '20 × 3 : 4 = 60 : 4 = 15'], cretaY: 100 } },
  { c: 'B', q: { text: '2/3 din 45 = ?', rostit: 'Cât fac două treimi din patruzeci și cinci?', var: [30, 15, 90], corect: 30, bine: 'Bravo! Patruzeci și cinci împărțit la trei egal cincisprezece, iar cincisprezece ori doi egal treizeci.', rau: 'Pasul unu: patruzeci și cinci împărțit la trei egal cincisprezece. Pasul doi: cincisprezece ori doi egal treizeci.' }, s: { obiecte: [intreg('întregul: 45'), seg('s', 3, '?', 2, 312, 120)], creta: ['2/3 din 45 = ?'], cretaY: 230 } },

  // Zecimea și sutimea
  { cap: 4, c: 'B', poza: 'arata', t: 'Zecimea unui număr este o parte din zece părți egale, deci împărțim la zece. Zecimea lui trei sute cincizeci este treizeci și cinci.', s: { obiecte: [intreg('întregul: 350'), seg('s', 10, '35', 1, 312, 120)], creta: ['1/10 din 350 = 350 : 10 = 35'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Sutimea este o parte dintr-o sută de părți egale, deci împărțim la o sută. Când numărul se termină cu zerouri, e ușor: la zecime tăiem un zero, iar la sutime tăiem două zerouri.', s: { obiecte: [{ k: 'sute', img: sute(1), m: 140, h: 140, x: 312, y: 110 }, caseta('e1', 'o sutime', 110, '#fde68a', 480)], creta: ['1/10 din 2 400 = 240', '1/100 din 2 400 = 24'], cretaY: 220 } },
  { c: 'B', q: { text: 'Zecimea lui 640 = ?', rostit: 'Cât este zecimea lui șase sute patruzeci?', var: [64, 6, 320], corect: 64, bine: 'Bravo! Împărțim la zece, adică tăiem un zero: șaizeci și patru.', rau: 'Zecimea înseamnă împărțit la zece. Șase sute patruzeci împărțit la zece egal șaizeci și patru.' }, s: { obiecte: [], creta: ['1/10 din 640 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cu mai multe zecimi sau sutimi lucrăm la fel, în doi pași. Trei zecimi din două sute: două sute împărțit la zece egal douăzeci, iar douăzeci ori trei egal șaizeci.', s: { creta: ['3/10 din 200:', '200 : 10 = 20', '20 × 3 = 60'], cretaY: 120 } },
  { c: 'B', q: { text: '9/100 din 800 = ?', rostit: 'Cât fac nouă sutimi din opt sute?', var: [72, 8, 900], corect: 72, bine: 'Perfect! Opt sute împărțit la o sută egal opt, iar opt ori nouă egal șaptezeci și doi.', rau: 'Întâi împărțim la o sută: opt sute împărțit la o sută egal opt. Apoi înmulțim cu nouă: șaptezeci și doi.' }, s: { creta: ['9/100 din 800 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Sutimea lui 52 000 = ?', rostit: 'Cât este sutimea lui cincizeci și două de mii?', var: ['520', '5 200', '52'], corect: '520', bine: 'Corect! La sutime tăiem două zerouri: cinci sute douăzeci.', rau: 'Sutimea înseamnă împărțit la o sută, deci tăiem două zerouri. Rezultatul este cinci sute douăzeci.' }, s: { creta: ['1/100 din 52 000 = ?'], cretaY: 150 } },

  // Fracții la măsurători
  { cap: 5, c: 'B', poza: 'arata', t: 'Fracțiile dintr-un număr apar la măsurători. O oră are șaizeci de minute. Jumătate de oră înseamnă treizeci de minute, un sfert de oră, cincisprezece minute, iar trei sferturi de oră, patruzeci și cinci de minute.', s: { obiecte: [em('ceas', '⏰', 312, 60, 60)], creta: ['1 oră = 60 min', '1/2 oră = 60 : 2 = 30 min', '1/4 oră = 60 : 4 = 15 min', '3/4 oră = 15 × 3 = 45 min'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Un metru are o sută de centimetri: jumătate de metru înseamnă cincizeci de centimetri, iar zecimea lui, zece centimetri. Un kilogram are o mie de grame: jumătate de kilogram înseamnă cinci sute de grame, iar un sfert, două sute cincizeci de grame.', s: { obiecte: [em('m', '📏', 230, 60, 56), em('kg', '⚖️', 394, 60, 56)], creta: ['1 m = 100 cm: 1/2 m = 50 cm, 1/10 m = 10 cm', '1 kg = 1 000 g: 1/2 kg = 500 g, 1/4 kg = 250 g'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Un leu are o sută de bani: jumătate de leu înseamnă cincizeci de bani. Un an are douăsprezece luni: jumătate de an înseamnă șase luni, iar un sfert de an, trei luni, cât un anotimp.', s: { obiecte: [em('leu', '🪙', 230, 60, 56), em('an', '📅', 394, 60, 56)], creta: ['1 leu = 100 bani: 1/2 leu = 50 bani', '1 an = 12 luni: 1/2 an = 6 luni, 1/4 an = 3 luni'], cretaY: 130 } },
  { c: 'B', q: { text: '⚖️ Câte grame are 3/4 dintr-un kilogram?', rostit: 'Un kilogram are o mie de grame. Câte grame înseamnă trei sferturi de kilogram?', var: [750, 250, 300], corect: 750, bine: 'Bravo! O mie împărțit la patru egal două sute cincizeci, iar două sute cincizeci ori trei egal șapte sute cincizeci de grame.', rau: 'Un sfert de kilogram: o mie împărțit la patru egal două sute cincizeci de grame. Trei sferturi: de trei ori mai mult, șapte sute cincizeci de grame.' }, s: { obiecte: [em('kg', '⚖️', 312, 120, 90)], creta: [] } },
  { c: 'B', q: { text: 'Câte minute are o zecime de oră?', var: [6, 10, 600], corect: 6, bine: 'Corect! Șaizeci de minute împărțit la zece egal șase minute.', rau: 'O oră are șaizeci de minute. Zecimea înseamnă împărțit la zece: șase minute.' }, s: { obiecte: [em('ceas', '⏰', 312, 120, 90)] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: ne oprim la jumătatea drumului. Ioana a calculat trei sferturi din patruzeci și opt și a scris doisprezece. Dar doisprezece este doar un sfert! A uitat să înmulțească cu trei.', s: { obiecte: [intreg('întregul: 48'), seg('s', 4, '12', 3, 312, 120)], creta: ['Ioana: 48 : 4 = 12', 'corect: 12 × 3 = 36'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încurcăm operațiile. Sfertul lui douăzeci înseamnă douăzeci împărțit la patru, adică cinci, nu douăzeci ori patru. Când fracția e mai mică decât un întreg, partea luată e mai mică decât numărul.', s: { obiecte: [], creta: ['1/4 din 20 = 20 : 4 = 5', 'nu 20 × 4 = 80'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care calcul dă 2/5 din 30?', rostit: 'Care calcul ne dă două cincimi din treizeci?', var: ['30 : 5 × 2', '30 : 2 × 5', '30 × 5 × 2'], corect: '30 : 5 × 2', bine: 'Bravo! Împărțim la numitor și înmulțim cu numărătorul: treizeci împărțit la cinci egal șase, iar șase ori doi egal doisprezece.', rau: 'Împărțim la numitor, cinci, și înmulțim cu numărătorul, doi: treizeci împărțit la cinci ori doi egal doisprezece.' }, s: { creta: ['2/5 din 30 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zerourile. La sutime tăiem două zerouri, nu unul. Sutimea lui trei mii este treizeci, nu trei sute. Trei sute este zecimea.', s: { creta: ['1/10 din 3 000 = 300', '1/100 din 3 000 = 30'], cretaY: 150 } },
  { c: 'B', q: { text: 'Sutimea lui 9 000 = ?', rostit: 'Cât este sutimea lui nouă mii?', var: [90, 900, 9], corect: 90, bine: 'Corect! Nouă mii împărțit la o sută: tăiem două zerouri și rămâne nouăzeci.', rau: 'La sutime împărțim la o sută, deci tăiem două zerouri: nouăzeci. Nouă sute ar fi zecimea.' }, s: { creta: ['1/100 din 9 000 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'O problemă: drumul unei excursii are o sută douăzeci de kilometri. Autocarul a parcurs trei sferturi din drum. Un sfert este o sută douăzeci împărțit la patru, adică treizeci. Trei sferturi: treizeci ori trei, nouăzeci de kilometri.', s: { obiecte: [em('bus', '🚌', 60, 120, 56), intreg('drumul: 120 km', 60, 360), seg('s', 4, '30', 3, 360, 120)], creta: ['3/4 din 120 = 120 : 4 × 3', '= 30 × 3 = 90 km'], cretaY: 220 } },
  { c: 'B', q: { text: '🚌 Câți km mai are autocarul de parcurs?', rostit: 'Câți kilometri mai are autocarul de parcurs până la capătul drumului?', var: [30, 90, 40], corect: 30, bine: 'Corect! Mai rămâne un sfert din drum: treizeci de kilometri. Sau: o sută douăzeci minus nouăzeci egal treizeci.', rau: 'Autocarul a parcurs trei sferturi, deci mai rămâne un sfert: o sută douăzeci împărțit la patru egal treizeci de kilometri.' } },
  { c: 'B', poza: 'arata', t: 'Și invers: sfertul unui număr este cincisprezece. Care este numărul? Desenăm segmentul cu patru părți egale, fiecare de cincisprezece. Tot segmentul are patru părți: cincisprezece ori patru egal șaizeci.', s: { obiecte: [intreg('întregul: ?'), seg('s', 4, '15', 1, 312, 120)], creta: ['1/4 din număr = 15', 'numărul = 15 × 4 = 60'], cretaY: 220 } },
  { c: 'B', q: { text: 'Jumătatea unui număr este 120. Care este numărul?', rostit: 'Jumătatea unui număr este o sută douăzeci. Care este numărul?', var: [240, 60, 122], corect: 240, bine: 'Bravo! Numărul are două jumătăți: o sută douăzeci ori doi egal două sute patruzeci.', rau: 'Șaizeci ar fi jumătatea lui o sută douăzeci. Aici știm jumătatea, deci numărul este de două ori mai mare: două sute patruzeci.' }, s: { obiecte: [intreg('întregul: ?'), seg('s', 2, '120', 1, 312, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O problemă cu trei zile. Niște bicicliști au de parcurs o sută douăzeci de kilometri. În prima zi parcurg două cincimi din traseu, adică patruzeci și opt de kilometri. În a doua zi, un sfert din traseu, adică treizeci de kilometri.', s: { obiecte: [em('bic', '🚲', 312, 60, 60)], creta: ['ziua 1: 120 : 5 × 2 = 48 km', 'ziua 2: 120 : 4 = 30 km', 'împreună: 48 + 30 = 78 km'], cretaY: 130 } },
  { c: 'B', q: { text: 'Câți km le rămân pentru a treia zi?', rostit: 'Câți kilometri le rămân bicicliștilor pentru a treia zi?', var: [42, 78, 52], corect: 42, bine: 'Corect! O sută douăzeci minus șaptezeci și opt egal patruzeci și doi de kilometri.', rau: 'Scădem din tot traseul ce au parcurs: o sută douăzeci minus șaptezeci și opt egal patruzeci și doi de kilometri.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart numărul la numitor, apoi înmulțesc cu numărătorul. La zecime tai un zero, iar la sutime, două.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Jumătatea: împărțim la 2. Sfertul: împărțim la 4.', 'Dublul: înmulțim cu 2. Jumătatea: împărțim la 2.', 'O fracție dintr-un număr: împărțim la numitor, apoi înmulțim cu numărătorul.', 'Trei sferturi din 20: 20 : 4 = 5, apoi 5 ori 3 = 15.', 'Zecimea: împărțim la 10. Sutimea: împărțim la 100.', 'Patru sferturi dintr-un număr sunt chiar numărul.', 'Dacă știm sfertul, numărul este sfertul ori 4.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Jumătatea = 1/2 (împărțim la 2); sfertul = 1/4 (împărțim la 4); trei sferturi = 3/4; zecimea = 1/10 (împărțim la 10); sutimea = 1/100 (împărțim la 100).',
    'Dublul = de 2 ori mai mult (× 2); jumătatea = de 2 ori mai puțin (: 2).',
    'O fracție dintr-un număr: 1) împărțim numărul la numitor (aflăm o parte); 2) înmulțim cu numărătorul. Exemplu: 3/4 din 20 = 20 : 4 × 3 = 15.',
    'La zecime tăiem un zero, la sutime tăiem două zerouri: 1/10 din 2 400 = 240; 1/100 din 2 400 = 24.',
    'Ce rămâne: din 3/4 din număr rămâne 1/4. Fracția echiunitară dintr-un număr (4/4, 10/10) este chiar numărul.',
    'Măsurători: 1 oră = 60 min, 1/4 oră = 15 min; 1 m = 100 cm; 1 kg = 1 000 g, 1/2 kg = 500 g; 1 leu = 100 bani; 1 an = 12 luni.',
    'Dacă știm o parte, aflăm numărul: sfertul unui număr este 15, deci numărul este 15 × 4 = 60.',
  ],
  cuvinte: [
    { cuvant: 'sfert', sens: 'una din patru părți egale (o pătrime)' },
    { cuvant: 'zecime', sens: 'una din zece părți egale' },
    { cuvant: 'sutime', sens: 'una din o sută de părți egale' },
    { cuvant: 'dublu', sens: 'de două ori mai mult' },
    { cuvant: 'triplu', sens: 'de trei ori mai mult' },
  ],
  intrebari: [
    { q: 'Cât este 3/4 din 48?', r: '48 : 4 = 12; 12 × 3 = 36' },
    { q: 'Cât este sutimea lui 7 300?', r: '73' },
    { q: 'Sfertul unui număr este 25. Care este numărul?', r: '25 × 4 = 100' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Împarte numărul la numitor, apoi înmulțește cu numărătorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Jumătatea lui 860 = ?', 'Cât este jumătatea lui opt sute șaizeci?', 430, [420, 1720], 'Jumătatea înseamnă împărțit la doi.'),
    e('Dublul lui 250 = ?', 'Cât este dublul lui două sute cincizeci?', 500, [125, 252], 'Dublul înseamnă de două ori mai mult: înmulțim cu doi.'),
    e('Sfertul lui 360 = ?', 'Cât este sfertul lui trei sute șaizeci?', 90, [180, 120], 'Sfertul înseamnă împărțit la patru.'),
    e('Zecimea lui 4 500 = ?', 'Cât este zecimea lui patru mii cinci sute?', 450, [45, 900], 'Zecimea înseamnă împărțit la zece: tai un zero.'),
    // mediu
    e('Sutimea lui 7 300 = ?', 'Cât este sutimea lui șapte mii trei sute?', 73, [730, 7], 'Sutimea înseamnă împărțit la o sută: tai două zerouri.'),
    e('3/4 din 48 = ?', 'Cât fac trei sferturi din patruzeci și opt?', 36, [12, 24]),
    e('4/9 din 81 = ?', 'Cât fac patru noimi din optzeci și unu?', 36, [9, 45]),
    e('7/100 din 3 000 = ?', 'Cât fac șapte sutimi din trei mii?', '210', ['30', '2 100'], 'Împarte la o sută, adică taie două zerouri, apoi înmulțește cu șapte.'),
    e('Câte minute are trei sferturi de oră?', null, 45, [15, 30], 'O oră are 60 de minute. Află un sfert, apoi ia-l de trei ori.'),
    // de gândire
    e('🚲 Un traseu are 60 km. Ai parcurs 2/5 din el. Câți km ai parcurs?', 'Un traseu are șaizeci de kilometri. Ai parcurs două cincimi din el. Câți kilometri ai parcurs?', 24, [12, 36]),
    e('🎒 Un ghiozdan costă 160 de lei. Prețul scade cu un sfert. Cât costă acum?', 'Un ghiozdan costă o sută șaizeci de lei. Prețul lui scade cu un sfert. Cât costă acum ghiozdanul?', 120, [40, 156], 'Află sfertul prețului, apoi scade-l din prețul inițial.'),
    e('Sfertul unui număr este 15. Care este numărul?', 'Sfertul unui număr este cincisprezece. Care este numărul?', 60, [19, 30], 'Numărul are patru sferturi: înmulțește un sfert cu patru.'),
    e('📚 O carte are 180 de pagini. Ai citit 5/9 din ea. Câte pagini mai ai de citit?', 'O carte are o sută optzeci de pagini. Ai citit cinci noimi din ea. Câte pagini mai ai de citit?', 80, [100, 20], 'Află câte pagini ai citit, apoi scade din toate paginile. Sau: mai ai patru noimi.'),
  ];
}
