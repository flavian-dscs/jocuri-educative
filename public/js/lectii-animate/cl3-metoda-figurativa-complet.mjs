// Matematică, clasa a III-a: Metoda figurativă (reprezentarea grafică cu segmente): termenii suma, diferența, „de câte
// ori”; regulile desenului; cele trei tipuri de probleme: sumă și diferență (rezolvată pe două căi), sumă și „de câte
// ori”, diferență și „de câte ori”; capcane (numărul segmentelor, „de câteva ori mai puțin”, verificarea ambelor
// condiții); probleme cu trei numere. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-metoda-figurativa-complet', baza: 'cl3-metoda-figurativa', titlu: 'Metoda figurativă: problemele desenate', icon: '📐', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-metoda-figurativa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    c += `<rect x="${x + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="27" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: svg(c, W, 40), m: W, h: 40, W };
};
const X0 = 180; // de aici începe fiecare segment
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 22, x: 95, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: X0 + b.W / 2, y }];
};
// acolada din dreapta, de la rândul de sus (y1) la cel de jos (y2), cu totalul lângă ea
const acolada = (k, x, y1, y2, total) => {
  const H = y2 - y1 + 40, M = H / 2;
  const d = `M4,4 Q18,4 18,18 L18,${M - 10} Q18,${M} 30,${M} Q18,${M} 18,${M + 10} L18,${H - 18} Q18,${H - 4} 4,${H - 4}`;
  return [{ k: `${k}a`, img: svg(`<path d="${d}" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>`, 34, H), m: 34, h: H, x, y: (y1 + y2) / 2 }, { k: `${k}t`, w: total, m: 34, x: x + 50, y: (y1 + y2) / 2, c: '#fde68a' }];
};
const titlu = (w) => ({ k: 'titlu', w, box: true, bg: '#fef3c7', m: 20, x: 312, y: 40 });
const nota = (k, w, x, y) => ({ k, w, m: 20, x, y, c: '#fca5a5' });
const seg = (n, w, t, f) => Array.from({ length: n }, () => [w, t, f]);

const G = '#fde68a', A = '#93c5fd', R = '#fca5a5', V = '#86efac', GRI = '#d1d5db';
const INTRO = [
  ...rand('e1', 'mic', [[100, '', A]], 110),
  ...rand('e2', 'mai mare', [[100, '', A], [60, '+', R]], 185),
  ...rand('e3', 'de 3 ori', seg(3, 100, '', A), 260),
];
const RAFTURI = (cale2 = false) => [titlu('80 de cărți · sus sunt cu 20 mai multe decât jos'),
  ...rand('rj', 'jos', cale2 ? [[150, '?', A], [60, '+ 20', GRI]] : [[150, '?', A]], 130), ...rand('rs', 'sus', [[150, '?', A], [60, '20', R]], 195), ...acolada('r', 410, 130, 195, cale2 ? '100' : '80')];
const TIMBRE = [titlu('63 de timbre · Mihai: de 6 ori mai multe decât Radu'),
  ...rand('tr', 'Radu', [[50, '?', G]], 130), ...rand('tm', 'Mihai', seg(6, 50, '?', G), 195), ...acolada('t', 550, 130, 195, '63')];
const PANGLICI = [titlu('roșia: cu 30 cm mai lungă și de 4 ori mai lungă'),
  ...rand('pa', 'albastră', [[80, '?', A]], 130), ...rand('pr', 'roșie', [[80, '?', A], ...seg(3, 80, '', R)], 195), nota('pd', 'diferența: 30 cm', X0 + 80 + 120, 245)];
const HARTIE = [titlu('64 kg de hârtie · verzii au cu 16 kg mai mult'),
  ...rand('ha', 'albaștrii', [[130, '?', A]], 130), ...rand('hv', 'verzii', [[130, '?', A], [55, '16', R]], 195), ...acolada('h', 400, 130, 195, '64')];
const VARSTE = [titlu('mama: de 4 ori mai mare și cu 27 de ani mai mare'),
  ...rand('vf', 'fiul', [[70, '?', V]], 130), ...rand('vm', 'mama', [[70, '?', V], ...seg(3, 70, '', R)], 195), nota('vd', 'diferența: 27 de ani', X0 + 70 + 105, 245)];
const CINCI = [titlu('suma 40 · un număr este de 4 ori mai mare'),
  ...rand('cm', 'mic', [[60, '?', A]], 130), ...rand('cM', 'mare', seg(4, 60, '?', A), 195), ...acolada('c', 450, 130, 195, '40')];
const OUA = (v = '?') => [titlu('36 de ouă · cele maro sunt de 2 ori mai puține'),
  ...rand('om', 'maro', [[90, v, G]], 130), ...rand('oa', 'albe', seg(2, 90, v, G), 195), ...acolada('o', 400, 130, 195, '36')];
const FRATI = [titlu('60 de lei · al 2-lea: de 2 ori, al 3-lea: de 3 ori'),
  ...rand('f1', 'primul', [[60, '?', V]], 120), ...rand('f2', 'al doilea', seg(2, 60, '?', V), 185), ...rand('f3', 'al treilea', seg(3, 60, '?', V), 250), ...acolada('f', 395, 120, 250, '60')];
const NUCI = [titlu('75 de nuci · al 2-lea: cu 5 mai multe, al 3-lea: cu 10'),
  ...rand('n1', 'primul', [[120, '?', A]], 120), ...rand('n2', 'al doilea', [[120, '?', A], [30, '5', R]], 185), ...rand('n3', 'al treilea', [[120, '?', A], [60, '10', R]], 250), ...acolada('n', 395, 120, 250, '75')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg metoda figurativă: desenăm problema cu segmente și vedem soluția cu ochii.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja să desenez un număr ca un segment. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Destul de multe! Întâi, trei cuvinte. Suma este totalul, ce au împreună. Diferența ne spune cu cât are unul mai mult decât celălalt. De câte ori ne spune câte segmente egale are numărul mare.', s: { creta: ['suma = totalul, împreună', 'diferența = cu cât mai mult', 'de câte ori = câte segmente egale'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Regulile desenului: segmentele egale le facem la fel de lungi și le pornim de la aceeași linie. Bucata în plus o colorăm altfel. Un număr mai mare are o bucată în plus, iar unul de trei ori mai mare are trei segmente egale.', s: { obiecte: INTRO, creta: [] } },
  { c: 'B', q: { text: 'Un număr este de 3 ori mai mare decât altul. Câte segmente are numărul mare?', rostit: 'Un număr este de trei ori mai mare decât altul. Câte segmente egale are numărul mare?', var: [3, 1, 4], corect: 3, bine: 'Corect! Numărul mic are un segment, iar numărul mare are trei segmente la fel de lungi.', rau: 'De trei ori mai mare înseamnă trei segmente, fiecare la fel de lung ca segmentul numărului mic.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul tip: știm suma și diferența. Pe două rafturi sunt optzeci de cărți. Pe raftul de sus sunt cu douăzeci de cărți mai multe decât pe cel de jos. Câte cărți sunt pe fiecare raft?', s: { obiecte: RAFTURI() } },
  { c: 'B', poza: 'arata', t: 'Scoatem bucata în plus: optzeci minus douăzeci egal șaizeci. Rămân două segmente egale. Șaizeci împărțit la doi egal treizeci de cărți jos, iar sus sunt treizeci plus douăzeci, adică cincizeci.', s: { creta: ['80 − 20 = 60', '60 : 2 = 30 cărți jos', '30 + 20 = 50 de cărți sus'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Mai există o cale: completăm segmentul mic cu bucata care îi lipsește. Optzeci plus douăzeci egal o sută, adică două segmente mari. O sută împărțit la doi egal cincizeci sus, iar jos sunt cincizeci minus douăzeci, adică treizeci.', s: { obiecte: RAFTURI(true), creta: ['A doua cale: 80 + 20 = 100', '100 : 2 = 50, 50 − 20 = 30'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Al doilea tip: știm suma și de câte ori. Radu și Mihai au șaizeci și trei de timbre. Mihai are de șase ori mai multe decât Radu. Radu are un segment, Mihai are șase, deci în total sunt șapte segmente egale.', s: { obiecte: TIMBRE, creta: [] } },
  { c: 'B', q: { text: 'Cât valorează un segment? 63 : 7 = ?', rostit: 'Șapte segmente egale fac șaizeci și trei. Cât valorează un segment?', var: [9, 7, 10], corect: 9, bine: 'Bravo! Șaizeci și trei împărțit la șapte egal nouă. Radu are nouă timbre, iar Mihai are șase ori nouă, adică cincizeci și patru.', rau: 'Numărăm toate segmentele: unul la Radu și șase la Mihai, adică șapte. Șaizeci și trei împărțit la șapte egal nouă.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea tip e nou: știm diferența și de câte ori. O panglică roșie este cu treizeci de centimetri mai lungă decât una albastră și de patru ori mai lungă decât ea.', s: { obiecte: PANGLICI } },
  { c: 'B', poza: 'arata', t: 'Roșia are patru segmente, albastra are unul. Ce are roșia în plus sunt cele trei segmente colorate cu roșu. Deci diferența, treizeci de centimetri, este făcută din trei segmente egale.', s: { creta: ['3 segmente = 30 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Cât de lungă este panglica albastră?', rostit: 'Trei segmente fac treizeci de centimetri. Cât de lungă este panglica albastră?', var: ['10 cm', '30 cm', '7 cm'], corect: '10 cm', bine: 'Corect! Treizeci împărțit la trei egal zece centimetri. Roșia are patru ori zece, adică patruzeci de centimetri. Verificăm: patruzeci minus zece egal treizeci.', rau: 'Diferența este făcută din trei segmente. Treizeci împărțit la trei egal zece, deci albastra are zece centimetri, iar roșia patruzeci.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Două echipe au strâns șaizeci și patru de kilograme de hârtie. Echipa verde a strâns cu șaisprezece kilograme mai mult decât echipa albastră. Spune-mi ce faci.', s: { obiecte: HARTIE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Împart șaizeci și patru la doi și iese treizeci și doi. Deci albaștrii au treizeci și doi, iar verzii treizeci și doi plus șaisprezece, adică patruzeci și opt.' },
  { c: 'B', poza: 'arata', t: 'Stai puțin, verificăm! Treizeci și doi plus patruzeci și opt fac optzeci, nu șaizeci și patru. Ai împărțit înainte să scoți bucata în plus. Întâi scădem diferența, ca să rămână doar segmente egale.', s: { creta: ['greșit: 64 : 2 = 32', 'verificare: 32 + 48 = 80, nu 64 ✗'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte kg au strâns albaștrii? (64 − 16) : 2 = ?', rostit: 'Șaizeci și patru minus șaisprezece, apoi împărțit la doi. Câte kilograme au strâns albaștrii?', var: [24, 32, 40], corect: 24, bine: 'Bravo! Patruzeci și opt împărțit la doi egal douăzeci și patru. Verzii: douăzeci și patru plus șaisprezece, adică patruzeci. Verificăm: douăzeci și patru plus patruzeci fac șaizeci și patru.', rau: 'Întâi scoatem bucata în plus: șaizeci și patru minus șaisprezece egal patruzeci și opt. Apoi împărțim la doi: douăzeci și patru de kilograme.' } },
  { c: 'B', poza: 'bucuros', t: 'Acum unul din tipul nou, de data asta lucrezi {singur}. Mama este de patru ori mai mare decât fiul ei și cu douăzeci și șapte de ani mai mare decât el. Câți ani are fiul?', s: { obiecte: VARSTE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Mama are patru segmente, fiul unul. Diferența sunt trei segmente, adică douăzeci și șapte de ani. Douăzeci și șapte împărțit la trei egal nouă. Fiul are nouă ani!', s: { creta: ['3 segmente = 27 de ani', '27 : 3 = 9 ani'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți ani are mama?', var: [36, 31, 27], corect: 36, bine: 'Bravo! Patru ori nouă egal treizeci și șase. Verificăm diferența: treizeci și șase minus nouă egal douăzeci și șapte.', rau: 'Mama are patru segmente de câte nouă ani: patru ori nouă egal treizeci și șase. Sau: nouă plus douăzeci și șapte egal treizeci și șase.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm greșit segmentele. Suma a două numere este patruzeci, iar unul este de patru ori mai mare decât celălalt. Mulți împart la patru, dar segmentele sunt cinci!', s: { obiecte: CINCI, creta: [] } },
  { c: 'B', q: { text: 'Suma 40, unul de 4 ori mai mare. Cel mic = ?', rostit: 'Suma a două numere este patruzeci, iar unul este de patru ori mai mare decât celălalt. Care este numărul mic?', var: [8, 10, 32], corect: 8, bine: 'Corect! Patruzeci împărțit la cinci egal opt, iar numărul mare este treizeci și doi. Opt plus treizeci și doi fac patruzeci.', rau: 'Numărăm toate segmentele: unul la numărul mic și patru la cel mare, adică cinci. Patruzeci împărțit la cinci egal opt.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: de câteva ori mai puțin. Într-un coș sunt treizeci și șase de ouă albe și maro. Ouăle maro sunt de două ori mai puține decât cele albe. Cine primește un singur segment?', s: { obiecte: [titlu('36 de ouă · cele maro sunt de 2 ori mai puține')] } },
  { c: 'B', q: { text: 'Cine are un singur segment?', var: ['ouăle maro', 'ouăle albe'], corect: 'ouăle maro', bine: 'Exact! Dacă ouăle maro sunt de două ori mai puține, atunci cele albe sunt de două ori mai multe. Maro: un segment, albe: două segmente.', rau: 'De două ori mai puține înseamnă că ouăle maro sunt partea mică, cu un singur segment. Ouăle albe au două segmente.' } },
  { c: 'B', poza: 'arata', t: 'Trei segmente fac treizeci și șase, deci un segment înseamnă doisprezece. Sunt doisprezece ouă maro și douăzeci și patru de ouă albe.', s: { obiecte: OUA('12'), creta: ['36 : 3 = 12 ouă maro', '2 × 12 = 24 de ouă albe'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: verificăm doar o condiție. La sfârșit verificăm amândouă: și suma, și diferența sau de câte ori. Doar așa știm că am rezolvat bine.', s: { obiecte: [], creta: ['maro: 12, albe: 24', 'suma: 12 + 24 = 36 ✓', 'de 2 ori: 2 × 12 = 24 ✓'], cretaY: 120 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă cu trei numere. Trei frați au împreună șaizeci de lei. Al doilea are de două ori mai mult decât primul, iar al treilea are de trei ori mai mult decât primul.', s: { obiecte: FRATI, creta: [] } },
  { c: 'B', q: { text: 'Câți lei are primul frate?', rostit: 'Numără toate segmentele egale și împarte șaizeci la ele. Câți lei are primul frate?', var: [10, 20, 30], corect: 10, bine: 'Perfect! Sunt șase segmente: unul, două și trei. Șaizeci împărțit la șase egal zece. Frații au zece, douăzeci și treizeci de lei.', rau: 'Numărăm: un segment la primul, două la al doilea, trei la al treilea, adică șase. Șaizeci împărțit la șase egal zece lei.' } },
  { c: 'B', poza: 'arata', t: 'Încă una, din livadă. Trei copii au cules împreună șaptezeci și cinci de nuci. Al doilea a cules cu cinci mai multe decât primul, iar al treilea cu zece mai multe decât primul.', s: { obiecte: NUCI } },
  { c: 'C', poza: 'gandeste', t: 'Scot bucățile în plus: cinci și zece fac cincisprezece. Șaptezeci și cinci minus cincisprezece egal șaizeci, adică trei segmente egale.', s: { creta: ['75 − (5 + 10) = 60'], cretaY: 310 } },
  { c: 'B', q: { text: 'Câte nuci a cules primul copil?', rostit: 'Trei segmente egale fac șaizeci. Câte nuci a cules primul copil?', var: [20, 25, 15], corect: 20, bine: 'Bravo! Primul a cules douăzeci, al doilea douăzeci și cinci, al treilea treizeci. Împreună fac șaptezeci și cinci.', rau: 'Șaizeci împărțit la trei egal douăzeci. Primul are douăzeci, al doilea douăzeci și cinci, al treilea treizeci.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei figurative.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda figurativă', randuri: ['Desenăm fiecare număr ca segment, iar segmentele egale au aceeași lungime.', 'Sumă și diferență: scoatem bucata în plus, apoi împărțim la 2.', 'Sumă și de câte ori: împărțim suma la numărul tuturor segmentelor.', 'Diferență și de câte ori: diferența e făcută din segmentele în plus.', 'La final verificăm ambele condiții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desenează segmentele. Scoate bucata în plus, numără segmentele egale și împarte totalul la ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Suma 30. Un număr e cu 10 mai mare. Cel mic = ?', 'Două numere au suma treizeci. Unul este cu zece mai mare decât celălalt. Care este numărul mai mic?', 10, [20, 15]),
    b('Suma 24. Un număr e de 2 ori mai mare. Cel mic = ?', 'Două numere au suma douăzeci și patru. Unul este de două ori mai mare decât celălalt. Care este numărul mai mic?', 8, [12, 16]),
    b('„De 5 ori mai mare”: câte segmente egale în total?', 'Un număr este de cinci ori mai mare decât altul. Câte segmente egale desenăm în total, pentru amândouă?', 6, [5, 4]),
    // mediu
    e('🐑 70 de oi albe și negre. Albe: cu 30 mai multe. Câte oi albe?', 'Într-o turmă sunt șaptezeci de oi albe și negre. Oile albe sunt cu treizeci mai multe decât cele negre. Câte oi albe sunt?', 50, [20, 40]),
    e('Un număr e cu 18 mai mare și de 3 ori mai mare decât altul. Cel mic = ?', 'Un număr este cu optsprezece mai mare și de trei ori mai mare decât altul. Care este numărul mai mic?', 9, [6, 27], 'Diferența este făcută din segmentele în plus ale numărului mare.'),
    e('📘 48 de caiete. Dictando: de 3 ori mai puține decât cele de matematică. Câte dictando?', 'Sunt patruzeci și opt de caiete. Caietele dictando sunt de trei ori mai puține decât cele de matematică. Câte caiete dictando sunt?', 12, [16, 36], 'Partea mai mică are un segment, cealaltă are trei.'),
    // de gândire
    e('Suma a 3 numere: 90. Al doilea: de 2 ori primul. Al treilea: de 3 ori primul. Al treilea = ?', 'Trei numere au suma nouăzeci. Al doilea este de două ori mai mare decât primul, iar al treilea de trei ori mai mare decât primul. Care este al treilea număr?', 45, [15, 30], 'Numără segmentele tuturor celor trei numere.'),
    e('Ana și Ioana au 50 de lei. Dacă Ana i-ar da Ioanei 5 lei, ar avea la fel. Câți lei are Ana?', 'Ana și Ioana au împreună cincizeci de lei. Dacă Ana i-ar da Ioanei cinci lei, ar avea amândouă la fel. Câți lei are Ana?', 30, [25, 20], 'Dacă ar avea la fel, fiecare ar avea jumătate. Ana are acum cu cinci mai mult decât jumătatea.'),
  ];
}
