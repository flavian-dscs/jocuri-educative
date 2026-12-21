// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre problemele rezolvate prin metoda reprezentării grafice
// (metoda figurativă) – ce știm deja (suma, diferența, de câte ori, dublul, triplul, jumătatea, segmentul unitate, pașii de
// rezolvare a unei probleme); sumă și diferență (două căi); sumă și de câte ori („o treime din” = „de trei ori mai puțin”);
// diferență și de câte ori (diferența are doar segmentele în plus); bucata în plus (o scădem din total) și bucata care lipsește
// (o adăugăm la total); probleme cu trei numere; capcane (unitatea aleasă greșit, bucata lipsă scăzută, diferența împărțită la
// toate segmentele); o problemă cu „dacă mutăm… au la fel”; rezolvarea scrisă ca un singur exercițiu; verificarea tuturor
// condițiilor. Probleme originale. Programa: probleme care se rezolvă prin operațiile aritmetice cunoscute; metoda reprezentării
// grafice. Variantele De bază și Completă: cl4-metoda-figurativa(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-figurativa-integral', baza: 'cl4-metoda-figurativa', titlu: 'Probleme: metoda reprezentării grafice', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-figurativa'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Sumă și diferență', 'Sumă și de câte ori', 'Diferență și de câte ori', 'Bucăți în plus și bucăți lipsă', 'Trei numere', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// (aceleași desene ca în cl4-metoda-figurativa-complet)
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LIPSA = 'lipsa'; // bucata care lipsește: conturată cu linie întreruptă
// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    const l = f === LIPSA;
    c += l
      ? `<rect x="${x + 2}" y="3" width="${w - 4}" height="34" rx="4" fill="none" stroke="#fca5a5" stroke-width="3" stroke-dasharray="6 4"/>`
      : `<rect x="${x + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/>`;
    c += `<text x="${x + w / 2}" y="27" font-size="18" font-family="Arial" font-weight="700" fill="${l ? '#fca5a5' : '#1f2937'}" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: svg(c, W, 40), m: W, h: 40, W };
};
const X0 = 190; // de aici începe fiecare segment
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 20, x: 95, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: X0 + b.W / 2, y }];
};
// acolada din dreapta, de la rândul de sus (y1) la cel de jos (y2), cu totalul lângă ea
const acolada = (k, x, y1, y2, total) => {
  const H = y2 - y1 + 40, M = H / 2;
  const d = `M4,4 Q18,4 18,18 L18,${M - 10} Q18,${M} 30,${M} Q18,${M} 18,${M + 10} L18,${H - 18} Q18,${H - 4} 4,${H - 4}`;
  return [{ k: `${k}a`, img: svg(`<path d="${d}" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>`, 34, H), m: 34, h: H, x, y: (y1 + y2) / 2 }, { k: `${k}t`, w: total, m: 30, x: x + 60, y: (y1 + y2) / 2, c: '#fde68a' }];
};
const titlu = (w) => ({ k: 'titlu', w, box: true, bg: '#fef3c7', m: 19, x: 312, y: 40 });
const nota = (k, w, x, y) => ({ k, w, m: 20, x, y, c: '#fca5a5' });
const seg = (n, w, t, f) => Array.from({ length: n }, () => [w, t, f]);

const A = '#93c5fd', R = '#fca5a5', V = '#86efac', G = '#fde68a', GRI = '#d1d5db';
const INTRO = [
  ...rand('e1', 'unitatea', [[70, '', A]], 90),
  ...rand('e2', 'cu 30 mai mult', [[70, '', A], [30, '30', R]], 160),
  ...rand('e3', 'triplul', seg(3, 70, '', A), 230),
];
// 900 de lei; primul frate: cu 100 de lei mai mult decât al doilea
const BANI = (cale2 = false) => [titlu('900 de lei · primul: cu 100 de lei mai mult'),
  ...rand('b2', 'al doilea', cale2 ? [[150, '?', A], [45, '+100', GRI]] : [[150, '?', A]], 130), ...rand('b1', 'primul', [[150, '?', A], [45, '100', R]], 195), ...acolada('b', 400, 130, 195, cale2 ? '1 000' : '900')];
// 480 de pomi; merii: de 3 ori mai mulți decât perii
const LIVADA = [titlu('480 de pomi · merii: de 3 ori mai mulți decât perii'),
  ...rand('lp', 'peri', [[80, '?', V]], 130), ...rand('lm', 'meri', seg(3, 80, '?', V), 195), ...acolada('l', 450, 130, 195, '480')];
// sala mare: de 4 ori mai multe locuri decât sala mică, adică cu 360 mai multe
const SALI = [titlu('de 4 ori mai multe locuri · cu 360 mai multe'),
  ...rand('sm', 'sala mică', [[60, '?', G]], 130), ...rand('sM', 'sala mare', [[60, '?', G], ...seg(3, 60, '', R)], 195), nota('sd', 'diferența: 360', X0 + 60 + 90, 245)];
// 260 de copii; fetele: de 2 ori mai multe decât băieții și încă 20
const FESTIVAL = [titlu('260 de copii · fetele: de 2 ori mai multe și încă 20'),
  ...rand('fb', 'băieți', [[90, '?', V]], 130), ...rand('ff', 'fete', [...seg(2, 90, '?', V), [25, '20', R]], 195), ...acolada('f', 420, 130, 195, '260')];
// 350 de copii; la mare: cu 10 mai puțini decât triplul celor de la munte
const TABARA = (plin = false) => [titlu('350 de copii · la mare: cu 10 mai puțini decât triplul'),
  ...rand('tm', 'la munte', [[75, '?', A]], 130), ...rand('tM', 'la mare', [[75, '?', A], [75, '?', A], [50, '', A], plin ? [25, '+10', GRI] : [25, '10', LIPSA]], 195), ...acolada('t', 435, 130, 195, plin ? '360' : '350')];
// 900 kg de hârtie; a doua: dublul primei; a treia: cu 100 kg mai mult decât prima
const SCOLI = [titlu('trei școli · împreună 900 kg de hârtie'),
  ...rand('s1', 'prima', [[80, '?', V]], 120), ...rand('s2', 'a doua', seg(2, 80, '?', V), 185), ...rand('s3', 'a treia', [[80, '?', V], [40, '100', R]], 250), ...acolada('s', 375, 120, 250, '900')];
// 220 de cărți; dacă mutăm 15 cărți de pe primul raft pe al doilea, au la fel
const RAFTURI = [titlu('220 de cărți · dacă mutăm 15, au la fel'),
  ...rand('r2', 'al doilea', [[130, '?', A]], 130), ...rand('r1', 'primul', [[130, '?', A], [30, '15', R], [30, '15', R]], 195), ...acolada('r', 410, 130, 195, '220')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre metoda reprezentării grafice, numită și metoda figurativă. Desenăm numerele ca segmente și rezolvăm pe desen toate felurile de probleme.', s: { obiecte: [{ k: 'ic', e: '📐', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să desenez, dacă pot să calculez direct?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că desenul îți arată ce să calculezi. Legăturile încâlcite din cuvinte devin limpezi pe segmente.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, cuvintele exacte. Suma înseamnă totul, împreună. Diferența spune cu cât e mai mare un număr. De câte ori spune câte părți egale are. Dublul înseamnă de două ori, triplul de trei ori, iar jumătatea este o parte din două.', s: { obiecte: [], creta: ['suma = totul, împreună', 'diferența = cu cât mai mult', 'de câte ori = câte părți egale', 'dublul = de 2 ori, triplul = de 3 ori', 'jumătatea = o parte din 2'], cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'Fiecare număr devine un segment. Cel mai mic este segmentul unitate. Un număr cu treizeci mai mare are un segment la fel și o bucată de treizeci. Triplul are trei segmente egale cu unitatea.', s: { obiecte: INTRO, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pașii unei probleme: citim atent și aflăm ce se dă și ce se cere. Desenăm segmentele. Rezolvăm pe desen. Verificăm toate condițiile. La final scriem răspunsul.', s: { obiecte: [], creta: ['1. citim: ce se dă, ce se cere', '2. desenăm segmentele', '3. rezolvăm pe desen', '4. verificăm', '5. scriem răspunsul'], cretaY: 50 } },
  { c: 'B', q: { text: 'Un număr este triplul altuia. Câte segmente unitate are?', rostit: 'Un număr este triplul altuia. Câte segmente unitate desenăm pentru el?', var: [3, 1, 4], corect: 3, bine: 'Corect! Triplul înseamnă de trei ori, deci trei segmente egale.', rau: 'Triplul înseamnă de trei ori mai mult: desenăm trei segmente egale cu unitatea.' } },
  { c: 'B', q: { text: 'Un număr este cu 15 mai mare decât altul. Ce desenăm pentru el?', rostit: 'Un număr este cu cincisprezece mai mare decât altul. Ce desenăm pentru el?', var: ['un segment la fel și o bucată de 15', 'cincisprezece segmente', 'un segment mai scurt'], corect: 'un segment la fel și o bucată de 15', bine: 'Bravo! Cu cincisprezece mai mare înseamnă la fel de lung, plus încă o bucată de cincisprezece.', rau: 'Cu cincisprezece mai mare înseamnă un segment la fel de lung ca al celuilalt număr și încă o bucată de cincisprezece.' } },

  // Sumă și diferență
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul fel de problemă: știm suma și diferența. Doi frați au strâns împreună nouă sute de lei. Primul a strâns cu o sută de lei mai mult decât al doilea. Câți lei a strâns fiecare?', s: { obiecte: BANI(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Al doilea are mai puțin, deci are segmentul unitate. Primul are un segment la fel și o bucată de o sută. Scoatem bucata în plus din total: nouă sute minus o sută egal opt sute. Rămân două segmente egale.', s: { creta: ['900 − 100 = 800'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câți lei are al doilea frate? 800 : 2 = ?', rostit: 'Două segmente egale fac opt sute. Câți lei are al doilea frate?', var: [400, 500, 450], corect: 400, bine: 'Bravo! Al doilea are patru sute de lei, iar primul patru sute plus o sută, adică cinci sute.', rau: 'Opt sute împărțit la două segmente egal patru sute. Patru sute cincizeci iese dacă uiți să scoți bucata în plus.' } },
  { c: 'B', poza: 'arata', t: 'Există și a doua cale: completăm segmentul mic cu o sută. Atunci adăugăm o sută și la total: o mie. Avem două segmente mari, deci primul frate are o mie împărțit la doi, adică cinci sute.', s: { obiecte: BANI(true), creta: ['(900 + 100) : 2 = 500'], cretaY: 270 } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm ambele condiții. Suma: patru sute plus cinci sute egal nouă sute. Diferența: cinci sute minus patru sute egal o sută. Se potrivesc amândouă!', s: { obiecte: [], creta: ['400 + 500 = 900 ✔', '500 − 400 = 100 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Suma a două numere este 1 500, iar diferența 300. Numărul mare = ?', rostit: 'Suma a două numere este o mie cinci sute, iar diferența lor este trei sute. Care este numărul mare?', var: [900, 600, 750], corect: 900, bine: 'Corect! Pe a doua cale: o mie cinci sute plus trei sute fac o mie opt sute, împărțit la doi, nouă sute. Numărul mic este șase sute.', rau: 'Adăugăm diferența la sumă: o mie opt sute. Două segmente mari: o mie opt sute împărțit la doi egal nouă sute. Șase sute este numărul mic.' }, s: { creta: [] } },

  // Sumă și de câte ori
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea fel: știm suma și de câte ori. Într-o livadă sunt patru sute optzeci de pomi, meri și peri. Merii sunt de trei ori mai mulți decât perii. Perii au un segment, merii trei. Împreună: patru segmente egale.', s: { obiecte: LIVADA, creta: [] } },
  { c: 'B', q: { text: 'Câți peri sunt? 480 : 4 = ?', rostit: 'Patru segmente egale fac patru sute optzeci. Câți peri sunt?', var: [120, 160, 360], corect: 120, bine: 'Bravo! Un segment înseamnă o sută douăzeci de peri. Merii: trei ori o sută douăzeci, adică trei sute șaizeci.', rau: 'Împărțim la toate segmentele, patru: patru sute optzeci împărțit la patru egal o sută douăzeci. O sută șaizeci iese dacă împarți doar la trei.' } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm: o sută douăzeci plus trei sute șaizeci egal patru sute optzeci, iar trei sute șaizeci este de trei ori o sută douăzeci.', s: { obiecte: [], creta: ['120 + 360 = 480 ✔', '360 : 120 = 3 ✔'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă problema spune că un număr este o treime din celălalt?' },
  { c: 'B', poza: 'arata', t: 'Atunci el este segmentul unitate, iar celălalt are trei segmente. „O treime din”, „de trei ori mai mic” și „de trei ori mai puțin” se desenează la fel.', s: { creta: ['o treime din = de 3 ori mai puțin', 'cel mic: 1 segment', 'cel mare: 3 segmente'], cretaY: 110 } },
  { c: 'B', q: { text: 'Suma a două numere este 350. Unul este de 4 ori mai mic decât celălalt. Cel mic = ?', rostit: 'Suma a două numere este trei sute cincizeci. Unul este de patru ori mai mic decât celălalt. Care este numărul mic?', var: [70, 87, 280], corect: 70, bine: 'Corect! Cel mic are un segment, cel mare patru: cinci segmente. Trei sute cincizeci împărțit la cinci egal șaptezeci.', rau: 'Numărăm toate segmentele: unul la cel mic și patru la cel mare, deci cinci. Trei sute cincizeci împărțit la cinci egal șaptezeci.' }, s: { creta: [] } },

  // Diferență și de câte ori
  { cap: 4, c: 'B', poza: 'arata', t: 'Al treilea fel: știm diferența și de câte ori. Sala mare a unui teatru are de patru ori mai multe locuri decât sala mică, adică cu trei sute șaizeci de locuri mai multe. Câte locuri are fiecare sală?', s: { obiecte: SALI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Privește desenul. Sala mare are patru segmente, sala mică unul. Diferența este făcută doar din segmentele în plus: trei. Trei sute șaizeci împărțit la trei egal o sută douăzeci: sala mică.', s: { creta: ['3 segmente = 360', '360 : 3 = 120'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câte locuri are sala mare?', rostit: 'Un segment înseamnă o sută douăzeci de locuri. Câte locuri are sala mare?', var: [480, 360, 600], corect: 480, bine: 'Bravo! Patru ori o sută douăzeci egal patru sute optzeci. Verificăm: patru sute optzeci minus o sută douăzeci egal trei sute șaizeci.', rau: 'Sala mare are patru segmente de câte o sută douăzeci: patru sute optzeci. Sau: o sută douăzeci plus trei sute șaizeci.' } },
  { c: 'B', q: { text: 'Un număr e de 7 ori mai mare și cu 300 mai mare decât altul. Cel mic = ?', rostit: 'Un număr este de șapte ori mai mare și cu trei sute mai mare decât altul. Care este numărul mic?', var: [50, 350, 60], corect: 50, bine: 'Corect! Diferența este făcută din șase segmente. Trei sute împărțit la șase egal cincizeci, iar numărul mare este trei sute cincizeci.', rau: 'Numărul mare are șapte segmente, cel mic unul. Diferența are doar cele șase segmente în plus: trei sute împărțit la șase egal cincizeci.' }, s: { obiecte: [], creta: [] } },

  // Bucăți în plus și bucăți lipsă
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori legătura are și o bucată în plus. La un festival au venit două sute șaizeci de copii. Fetele au fost de două ori mai multe decât băieții și încă douăzeci.', s: { obiecte: FESTIVAL, creta: [] } },
  { c: 'B', q: { text: 'Câți băieți au venit? (260 − 20) : 3 = ?', rostit: 'Scoatem bucata de douăzeci și împărțim la cele trei segmente egale. Câți băieți au venit?', var: [80, 120, 86], corect: 80, bine: 'Bravo! Trei segmente fac două sute patruzeci, deci un segment este optzeci. Fetele: de două ori optzeci, plus douăzeci, adică o sută optzeci.', rau: 'Două sute șaizeci minus douăzeci egal două sute patruzeci. Segmentele egale sunt trei: unul la băieți, două la fete. Două sute patruzeci împărțit la trei egal optzeci.' } },
  { c: 'B', poza: 'arata', t: 'Alteori lipsește o bucată. Într-o tabără sunt trei sute cincizeci de copii, la munte și la mare. La mare sunt cu zece mai puțini decât triplul celor de la munte. Bucata care lipsește o desenăm cu linie întreruptă.', s: { obiecte: TABARA() } },
  { c: 'B', poza: 'arata', t: 'Completăm ultimul segment de la mare cu zece. Dar atunci adăugăm zece și la total: trei sute cincizeci plus zece egal trei sute șaizeci. Acum avem patru segmente egale.', s: { obiecte: TABARA(true), creta: ['350 + 10 = 360'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți copii sunt la munte? 360 : 4 = ?', rostit: 'Patru segmente egale fac trei sute șaizeci. Câți copii sunt la munte?', var: [90, 85, 120], corect: 90, bine: 'Corect! La munte sunt nouăzeci de copii. La mare: trei ori nouăzeci, minus zece, adică două sute șaizeci.', rau: 'Trei sute șaizeci împărțit la patru egal nouăzeci. Optzeci și cinci iese dacă scazi bucata lipsă în loc s-o adaugi.' } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm: nouăzeci plus două sute șaizeci egal trei sute cincizeci. Iar triplul lui nouăzeci, două sute șaptezeci, minus zece, dă două sute șaizeci. Ține minte: bucata în plus o scădem din total, bucata care lipsește o adăugăm la total.', s: { obiecte: [], creta: ['90 + 260 = 350 ✔', '3 × 90 − 10 = 260 ✔', 'în plus → scădem', 'lipsește → adăugăm'], cretaY: 70 } },

  // Trei numere
  { cap: 6, c: 'B', poza: 'arata', t: 'Metoda merge și cu trei numere. Trei școli au strâns împreună nouă sute de kilograme de hârtie. A doua școală a strâns dublul primei, iar a treia cu o sută de kilograme mai mult decât prima.', s: { obiecte: SCOLI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Scot bucata de o sută: nouă sute minus o sută egal opt sute. Număr segmentele egale de pe toate rândurile: unul, două și încă unul, adică patru.', s: { creta: ['900 − 100 = 800', '1 + 2 + 1 = 4 segmente'], cretaY: 310 } },
  { c: 'B', q: { text: 'Cât a strâns prima școală? 800 : 4 = ?', rostit: 'Patru segmente egale fac opt sute. Câte kilograme a strâns prima școală?', var: [200, 225, 400], corect: 200, bine: 'Perfect! Prima: două sute. A doua: patru sute. A treia: două sute plus o sută, adică trei sute.', rau: 'Opt sute împărțit la patru egal două sute. Două sute douăzeci și cinci iese dacă uiți să scoți bucata de o sută.' } },
  { c: 'B', poza: 'bucuros', t: 'Scriem rezolvarea și verificăm toate condițiile: suma și fiecare legătură dintre numere.', s: { obiecte: [], creta: ['prima: 800 : 4 = 200', 'a doua: 2 × 200 = 400', 'a treia: 200 + 100 = 300', 'verificare: 200 + 400 + 300 = 900 ✔'], cretaY: 80 } },
  { c: 'B', q: { text: 'Trei numere au suma 700. Al doilea e triplul primului, iar al treilea e egal cu primul. Primul = ?', rostit: 'Trei numere au suma șapte sute. Al doilea este triplul primului, iar al treilea este egal cu primul. Care este primul număr?', var: [140, 175, 233], corect: 140, bine: 'Bravo! Segmentele: unul, trei și unul, adică cinci. Șapte sute împărțit la cinci egal o sută patruzeci.', rau: 'Numără segmentele: primul unul, al doilea trei, al treilea unul. Sunt cinci, deci șapte sute împărțit la cinci egal o sută patruzeci.' }, s: { creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: alegem greșit segmentul unitate. Dacă Mihai are de trei ori mai puține cărți decât Ana, unitatea o primește Mihai, cel care are mai puțin. Ana are trei segmente.', s: { creta: ['de 3 ori mai puține = o treime din', 'Mihai: 1 segment', 'Ana: 3 segmente'], cretaY: 110 } },
  { c: 'B', q: { text: 'Perele sunt o cincime din mere. Câte segmente au merele?', rostit: 'Numărul perelor este o cincime din numărul merelor. Dacă perele au un segment, câte segmente au merele?', var: [5, 1, 6], corect: 5, bine: 'Corect! O cincime înseamnă o parte din cinci părți egale. Merele au cinci segmente, perele unul.', rau: 'O cincime din mere este o parte din cinci. Perele au un segment, deci merele au cinci segmente.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: scădem bucata care lipsește în loc s-o adăugăm. La tabără, cine scade zece obține optzeci și cinci de copii la munte, iar verificarea nu mai iese.', s: { creta: ['greșit: (350 − 10) : 4 = 85', 'la mare: 3 × 85 − 10 = 245', 'verificare: 85 + 245 = 330, nu 350 ✘'], cretaY: 110 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: la diferență și de câte ori, unii împart diferența la toate segmentele. La săli, trei sute șaizeci împărțit la patru dă nouăzeci, greșit. Diferența are doar cele trei segmente în plus.', s: { creta: ['greșit: 360 : 4 = 90 ✘', 'corect: 360 : 3 = 120 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Suma a două numere este 340. Unul este cu 20 mai mic decât dublul celuilalt. Ce facem cu 20?', rostit: 'Suma a două numere este trei sute patruzeci. Unul este cu douăzeci mai mic decât dublul celuilalt. Ce facem cu douăzeci?', var: ['îl adunăm la 340', 'îl scădem din 340'], corect: 'îl adunăm la 340', bine: 'Bravo! Bucata lipsește, deci o adăugăm la total: trei sute șaizeci, adică trei segmente. Numărul mic este o sută douăzeci.', rau: 'Cu douăzeci mai mic înseamnă că lipsește o bucată. O completăm și o adăugăm la total: trei sute șaizeci împărțit la trei egal o sută douăzeci.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă de gândire. Două rafturi au împreună două sute douăzeci de cărți. Dacă mutăm cincisprezece cărți de pe primul raft pe al doilea, rafturile au la fel. Câte cărți are fiecare raft?', s: { obiecte: RAFTURI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Primul raft dă cincisprezece și rămâne cu cincisprezece mai puțin, iar al doilea primește cincisprezece. Ca să fie la fel, primul trebuie să aibă cu două bucăți de cincisprezece mai mult, adică cu treizeci!' },
  { c: 'B', q: { text: 'Câte cărți are al doilea raft? (220 − 30) : 2 = ?', rostit: 'Scoatem cele două bucăți de cincisprezece și împărțim la doi. Câte cărți are al doilea raft?', var: [95, 102, 110], corect: 95, bine: 'Bravo! Al doilea are nouăzeci și cinci, primul o sută douăzeci și cinci. Verificăm: o sută douăzeci și cinci minus cincisprezece și nouăzeci și cinci plus cincisprezece dau amândouă o sută zece.', rau: 'Două sute douăzeci minus treizeci egal o sută nouăzeci, împărțit la doi egal nouăzeci și cinci. O sută doi iese dacă scoți o singură bucată de cincisprezece.' } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea se poate scrie și ca un singur exercițiu, cu paranteze: în paranteză, ce facem cu bucățile, apoi împărțim la numărul segmentelor egale.', s: { obiecte: [], creta: ['festivalul: (260 − 20) : 3 = 80', 'tabăra: (350 + 10) : 4 = 90', 'rafturile: (220 − 2 × 15) : 2 = 95'], cretaY: 110 } },
  { c: 'B', q: { text: '📕 O carte și un caiet costă împreună 45 de lei. Cartea costă de 4 ori cât caietul. Cât costă caietul?', rostit: 'O carte și un caiet costă împreună patruzeci și cinci de lei. Cartea costă de patru ori cât caietul. Cât costă caietul?', var: [9, 11, 36], corect: 9, bine: 'Corect! Caietul are un segment, cartea patru: cinci segmente. Patruzeci și cinci împărțit la cinci egal nouă lei. Cartea costă treizeci și șase.', rau: 'Numărăm segmentele: unul la caiet și patru la carte, adică cinci. Patruzeci și cinci împărțit la cinci egal nouă lei.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg unitatea, desenez, scot bucățile în plus sau le adaug pe cele care lipsesc, împart la segmentele egale și verific tot.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Fiecare număr devine un segment; cel mai mic este segmentul unitate.', 'Sumă și diferență: scoatem diferența din sumă și împărțim la 2.', 'Sumă și de câte ori: împărțim suma la toate segmentele.', 'Diferență și de câte ori: diferența are doar segmentele în plus.', 'Bucata în plus o scădem din total, bucata care lipsește o adăugăm.', 'Verificăm toate condițiile din enunț și scriem răspunsul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Metoda reprezentării grafice (figurativă): fiecare număr devine un segment; cel mai mic este segmentul unitate.',
    'Pașii: citim (ce se dă, ce se cere), desenăm, rezolvăm pe desen, verificăm, scriem răspunsul.',
    'Sumă și diferență: (suma − diferența) : 2 = numărul mic; (suma + diferența) : 2 = numărul mare.',
    'Sumă și de câte ori: suma se împarte la numărul total de segmente egale (480 : 4 = 120).',
    'Diferență și de câte ori: diferența are doar segmentele în plus (de 4 ori → 3 segmente).',
    '„O treime din” = „de 3 ori mai puțin”: cel mic are 1 segment, cel mare 3.',
    'Bucata în plus o scădem din total; bucata care lipsește o adăugăm la total.',
    'Verificăm toate condițiile din enunț, nu doar suma.',
  ],
  cuvinte: [
    { cuvant: 'segment unitate', sens: 'segmentul cel mai mic, cu care le construim pe celelalte' },
    { cuvant: 'dublul', sens: 'de două ori mai mult' },
    { cuvant: 'triplul', sens: 'de trei ori mai mult' },
    { cuvant: 'metoda figurativă', sens: 'alt nume pentru metoda reprezentării grafice' },
  ],
  intrebari: [
    { q: 'Suma a două numere este 90, iar unul este dublul celuilalt. Care sunt numerele?', r: '30 și 60' },
    { q: 'Suma a două numere este 250, iar diferența lor este 50. Care sunt numerele?', r: '100 și 150' },
    { q: 'Ce facem cu bucata care lipsește dintr-un segment?', r: 'o adăugăm și la segment, și la total' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desenează segmentele. Scoate bucățile în plus, adaugă bucățile care lipsesc, apoi împarte la segmentele egale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un număr este dublul altuia. Câte segmente desenăm pentru el?', 'Un număr este dublul altuia. Câte segmente unitate desenăm pentru el?', 2, [1, 3], 'Dublul înseamnă de două ori.'),
    e('Suma a două numere este 1 200. Unul e cu 200 mai mare. Cel mic = ?', 'Suma a două numere este o mie două sute. Unul este cu două sute mai mare decât celălalt. Care este numărul mic?', 500, [700, 600]),
    e('Suma a două numere este 720. Unul e triplul celuilalt. Cel mic = ?', 'Suma a două numere este șapte sute douăzeci. Unul este triplul celuilalt. Care este numărul mic?', 180, [240, 540], 'Triplul înseamnă trei segmente; cu segmentul celui mic sunt patru.'),
    e('Ana și Ion au 150 de lei. Ana are jumătate din cât are Ion. Câți lei are Ion?', 'Ana și Ion au împreună o sută cincizeci de lei. Ana are jumătate din cât are Ion. Câți lei are Ion?', 100, [50, 75], 'Ana are un segment, Ion două.'),
    // mediu
    e('Suma a două numere este 800, diferența 120. Numărul mare = ?', 'Suma a două numere este opt sute, iar diferența lor este o sută douăzeci. Care este numărul mare?', 460, [340, 400], 'Adaugă diferența la sumă și împarte la doi.'),
    e('Un număr e de 4 ori mai mare și cu 150 mai mare decât altul. Cel mic = ?', 'Un număr este de patru ori mai mare și cu o sută cincizeci mai mare decât altul. Care este numărul mic?', 50, [200, 30], 'Diferența este făcută doar din segmentele în plus: trei.'),
    e('Un număr este o cincime din altul. Suma lor e 600. Cel mic = ?', 'Un număr este o cincime din altul, iar suma lor este șase sute. Care este numărul mic?', 100, [120, 500], 'Cel mic are un segment, cel mare cinci: șase segmente.'),
    e('Diferența a două numere este 360. Unul e de 5 ori mai mic decât celălalt. Cel mare = ?', 'Diferența a două numere este trei sute șaizeci. Unul este de cinci ori mai mic decât celălalt. Care este numărul mare?', 450, [90, 360], 'Diferența are patru segmente. Află segmentul, apoi înmulțește cu cinci.'),
    e('🐔 70 de găini și rațe. Găinile: de 3 ori mai multe decât rațele și încă 10. Câte rațe?', 'Într-o curte sunt șaptezeci de găini și rațe. Găinile sunt de trei ori mai multe decât rațele și încă zece. Câte rațe sunt?', 15, [17, 55], 'Scoate bucata de zece, apoi împarte la patru segmente.'),
    e('Suma a două numere este 500. Al doilea e cu 40 mai mic decât triplul primului. Primul = ?', 'Suma a două numere este cinci sute. Al doilea este cu patruzeci mai mic decât triplul primului. Care este primul număr?', 135, [115, 125], 'Bucata de patruzeci lipsește: o adaugi la total, apoi împarți la patru.'),
    // de gândire
    e('Trei numere au suma 1 000. Al doilea e dublul primului. Al treilea e cu 100 mai mare decât primul. Primul = ?', 'Trei numere au suma o mie. Al doilea este dublul primului, iar al treilea este cu o sută mai mare decât primul. Care este primul număr?', 225, [250, 300], 'Scoate bucata de o sută și numără segmentele de pe toate rândurile: patru.'),
    e('Trei frați au 640 de lei. Al doilea are de 2 ori mai mult decât primul, iar al treilea cu 40 de lei mai mult decât al doilea. Primul = ?', 'Trei frați au împreună șase sute patruzeci de lei. Al doilea are de două ori mai mult decât primul, iar al treilea are cu patruzeci de lei mai mult decât al doilea. Câți lei are primul?', 120, [128, 200], 'Al treilea are două segmente și bucata de patruzeci. Sunt cinci segmente în total.'),
    e('🐠 Două acvarii au 96 de pești. Dacă muți 8 pești din primul în al doilea, au la fel. Câți pești are primul?', 'Două acvarii au împreună nouăzeci și șase de pești. Dacă muți opt pești din primul acvariu în al doilea, au la fel. Câți pești are primul acvariu?', 56, [48, 40], 'La final, fiecare acvariu are jumătate. Primul avea cu opt mai mult decât jumătatea.'),
    e('📒 Un caiet și un pix costă 26 de lei. Caietul costă cu 4 lei mai puțin decât dublul pixului. Cât costă pixul?', 'Un caiet și un pix costă împreună douăzeci și șase de lei. Caietul costă cu patru lei mai puțin decât dublul prețului pixului. Cât costă pixul?', 10, [7, 8], 'Bucata de patru lipsește: o adaugi la total și împarți la trei.'),
  ];
}
