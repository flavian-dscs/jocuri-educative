// Matematică, clasa a IV-a (varianta Completă): Probleme rezolvate prin metoda reprezentării grafice, pe larg: termenii
// (suma, diferența, de câte ori, dublul, triplul, segmentul unitate), bucata în plus (o scădem) și bucata care lipsește
// (o adăugăm); sumă și diferență pe două căi; sumă și „de câteva ori mai mult și încă”; sumă și „triplul minus”; diferență
// și de câte ori; trei numere legate între ele; capcanele (unitatea aleasă greșit, „o pătrime din”, bucata lipsă scăzută,
// împărțirea diferenței la toate segmentele); o problemă cu „dacă i-ar da… ar avea la fel”; rezolvarea scrisă ca un singur
// exercițiu cu paranteze; verificarea tuturor condițiilor. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-figurativa-complet', baza: 'cl4-metoda-figurativa', titlu: 'Probleme: metoda reprezentării grafice', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-figurativa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
  ...rand('e1', 'unitatea', [[70, '', A]], 80),
  ...rand('e2', 'cu 30 mai mult', [[70, '', A], [30, '30', R]], 150),
  ...rand('e3', 'triplul', seg(3, 70, '', A), 220),
  ...rand('e4', 'triplul − 10', [[70, '', A], [70, '', A], [45, '', A], [25, '10', LIPSA]], 290),
];
// 4 600 de copaci; primul oraș: cu 800 mai puțini decât al doilea
const ORASE = (cale2 = false) => [titlu('4 600 de copaci · primul oraș: cu 800 mai puțini'),
  ...rand('o1', 'primul', cale2 ? [[150, '?', A], [45, '+800', GRI]] : [[150, '?', A]], 130), ...rand('o2', 'al doilea', [[150, '?', A], [45, '800', R]], 195), ...acolada('o', 400, 130, 195, cale2 ? '5 400' : '4 600')];
// 365 de copii; fetele: de 2 ori mai multe decât băieții și încă 20
const CONCURS = [titlu('365 de copii · fetele: de 2 ori mai multe și încă 20'),
  ...rand('cb', 'băieți', [[90, '?', V]], 130), ...rand('cf', 'fete', [...seg(2, 90, '?', V), [25, '20', R]], 195), ...acolada('c', 420, 130, 195, '365')];
// 290 de copii; la mare: cu 30 mai puțini decât triplul celor de la munte
const TABARA = (plin = false) => [titlu('290 de copii · la mare: cu 30 mai puțini decât triplul'),
  ...rand('tm', 'la munte', [[75, '?', A]], 130), ...rand('tM', 'la mare', [[75, '?', A], [75, '?', A], [50, '', A], plin ? [25, '+30', GRI] : [25, '30', LIPSA]], 195), ...acolada('t', 435, 130, 195, plin ? '320' : '290')];
// blocul nou: de 5 ori mai multe apartamente decât cel vechi, adică cu 120 mai multe
const BLOCURI = [titlu('blocul nou: de 5 ori mai multe și cu 120 mai multe'),
  ...rand('bv', 'vechi', [[50, '?', G]], 130), ...rand('bn', 'nou', [[50, '?', G], ...seg(4, 50, '', R)], 195), nota('bd', 'diferența: 120', X0 + 50 + 100, 245)];
// 1 000 kg de mere; a doua: de 2 ori prima; a treia: cu 100 kg mai puțin decât a doua
const SCOLI = (plin = false) => [titlu('trei școli · împreună 1 000 kg de mere'),
  ...rand('s1', 'prima', [[80, '?', V]], 120), ...rand('s2', 'a doua', seg(2, 80, '?', V), 185), ...rand('s3', 'a treia', [[80, '?', V], [55, '', V], plin ? [25, '+100', GRI] : [25, '100', LIPSA]], 250), ...acolada('s', 395, 120, 250, plin ? '1 100' : '1 000')];
// 240 de lei; dacă fratele mare i-ar da celui mic 30 de lei, ar avea la fel
const FRATI = [titlu('240 de lei · dacă cel mare dă 30 de lei, au la fel'),
  ...rand('fm', 'cel mic', [[130, '?', A]], 130), ...rand('fM', 'cel mare', [[130, '?', A], [30, '30', R], [30, '30', R]], 195), ...acolada('f', 410, 130, 195, '240')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg metoda reprezentării grafice. Desenăm cu segmente probleme cu numere mari, cu trei numere și chiar cu bucăți care lipsesc, apoi verificăm fiecare condiție.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am desenat sume, diferențe și probleme cu de câte ori. Ce e nou în clasa a patra?' },
  { c: 'B', poza: 'arata', t: 'Întâi, cuvintele exacte. Suma înseamnă totul, împreună. Diferența spune cu cât e mai mare un număr. De câte ori spune câte segmente egale are. Dublul înseamnă de două ori, iar triplul, de trei ori.', s: { creta: ['suma = totul, împreună', 'diferența = cu cât mai mult', 'de câte ori = câte segmente egale', 'dublul = de 2 ori, triplul = de 3 ori'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Partea cea mai mică este segmentul unitate. Când un număr are o bucată în plus, o scoatem din total. Noutatea de azi: când îi lipsește o bucată, o adăugăm la total. Bucata lipsă o desenăm cu linie întreruptă.', s: { obiecte: INTRO, creta: [] } },
  { c: 'B', q: { text: 'Un număr este cu 10 mai mic decât triplul altuia. Ce facem cu bucata de 10?', rostit: 'Un număr este cu zece mai mic decât triplul altuia. Ce facem cu bucata de zece?', var: ['o adăugăm la total', 'o scădem din total'], corect: 'o adăugăm la total', bine: 'Corect! Bucata lipsește, așa că o completăm. Dacă o adăugăm la segment, o adăugăm și la total, și rămân doar segmente egale.', rau: 'Bucata de zece nu e în plus, ci lipsește. O completăm: o adăugăm și la segment, și la total.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul tip: sumă și diferență, cu numere mari. Două orașe vecine au plantat împreună patru mii șase sute de copaci. Primul oraș a plantat cu opt sute de copaci mai puțini decât al doilea.', s: { obiecte: ORASE() } },
  { c: 'B', poza: 'arata', t: 'Avem două căi. Prima: scoatem bucata în plus, rămân două segmente mici, deci primul oraș a plantat o mie nouă sute. A doua: completăm segmentul mic cu opt sute, rămân două segmente mari, deci al doilea a plantat două mii șapte sute.', s: { obiecte: ORASE(true), creta: ['(4 600 − 800) : 2 = 1 900', '(4 600 + 800) : 2 = 2 700'], cretaY: 270 } },
  { c: 'B', q: { text: 'Verificăm: 2 700 − 1 900 = ?', rostit: 'Verificăm diferența: două mii șapte sute minus o mie nouă sute. Cât fac?', var: ['800', '1 800', '700'], corect: '800', bine: 'Bravo! Diferența este opt sute, ca în enunț. Iar suma, o mie nouă sute plus două mii șapte sute, dă patru mii șase sute.', rau: 'Două mii șapte sute minus o mie nouă sute egal opt sute. Exact diferența din enunț, deci ambele căi au dat același răspuns.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea tip: sumă și de câte ori, cu o bucată în plus. La un concurs au venit trei sute șaizeci și cinci de copii. Fetele au fost de două ori mai multe decât băieții și încă douăzeci.', s: { obiecte: CONCURS, creta: [] } },
  { c: 'B', q: { text: 'Câți băieți au venit? (365 − 20) : 3 = ?', rostit: 'Scoatem bucata de douăzeci și împărțim la cele trei segmente egale. Câți băieți au venit?', var: [115, 69, 125], corect: 115, bine: 'Bravo! Trei segmente egale fac trei sute patruzeci și cinci, deci un segment este o sută cincisprezece. Fetele: de două ori o sută cincisprezece, plus douăzeci, adică două sute cincizeci.', rau: 'Trei sute șaizeci și cinci minus douăzeci egal trei sute patruzeci și cinci. Segmentele egale sunt trei: unul la băieți, două la fete. Trei sute patruzeci și cinci împărțit la trei egal o sută cincisprezece.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea tip e nou: o bucată care lipsește. Într-o tabără sunt două sute nouăzeci de copii, la munte și la mare. La mare sunt cu treizeci de copii mai puțini decât triplul celor de la munte.', s: { obiecte: TABARA() } },
  { c: 'B', poza: 'arata', t: 'Ultimului segment de la mare îi lipsesc treizeci. Îl completăm, dar adăugăm treizeci și la total: două sute nouăzeci plus treizeci egal trei sute douăzeci. Acum avem patru segmente egale.', s: { obiecte: TABARA(true), creta: ['290 + 30 = 320'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți copii sunt la munte? 320 : 4 = ?', rostit: 'Patru segmente egale fac trei sute douăzeci. Câți copii sunt la munte?', var: [80, 64, 65], corect: 80, bine: 'Corect! Un segment înseamnă optzeci. La mare: trei ori optzeci egal două sute patruzeci, minus treizeci, două sute zece. Optzeci plus două sute zece egal două sute nouăzeci.', rau: 'Trei sute douăzeci împărțit la patru egal optzeci. La munte sunt optzeci de copii, iar la mare două sute patruzeci minus treizeci, adică două sute zece.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Un bloc nou are de cinci ori mai multe apartamente decât unul vechi, adică cu o sută douăzeci mai multe. Câte apartamente are fiecare bloc? Spune-mi ce vezi în desen.', s: { obiecte: BLOCURI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Blocul nou are cinci segmente, cel vechi unul. Diferența e făcută din patru segmente, nu din cinci! O sută douăzeci împărțit la patru egal treizeci.', s: { creta: ['4 segmente = 120', '120 : 4 = 30'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câte apartamente are blocul nou?', rostit: 'Un segment înseamnă treizeci de apartamente. Câte apartamente are blocul nou?', var: [150, 120, 600], corect: 150, bine: 'Bravo! Cinci ori treizeci egal o sută cincizeci. Verificăm: o sută cincizeci minus treizeci egal o sută douăzeci.', rau: 'Blocul nou are cinci segmente de câte treizeci: cinci ori treizeci egal o sută cincizeci. Sau: treizeci plus o sută douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Acum una cu trei numere. Trei școli au strâns împreună o mie de kilograme de mere. A doua școală a strâns dublul primei, iar a treia, cu o sută de kilograme mai puțin decât a doua.', s: { obiecte: SCOLI(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'La a treia școală lipsesc o sută de kilograme. Le adaug și la total: o mie plus o sută egal o mie o sută. Acum sunt cinci segmente egale.', s: { obiecte: SCOLI(true), creta: ['1 000 + 100 = 1 100'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cât a strâns prima școală? 1 100 : 5 = ?', rostit: 'Cinci segmente egale fac o mie o sută. Câte kilograme a strâns prima școală?', var: [220, 200, 275], corect: 220, bine: 'Perfect! Prima: două sute douăzeci. A doua: patru sute patruzeci. A treia: patru sute patruzeci minus o sută, adică trei sute patruzeci.', rau: 'O mie o sută împărțit la cinci egal două sute douăzeci. Două sute ar ieși dacă uiți să adaugi bucata lipsă la total.' } },
  { c: 'B', poza: 'bucuros', t: 'Scriem rezolvarea și verificăm toate condițiile: suma și fiecare legătură dintre numere.', s: { obiecte: [], creta: ['prima: 1 100 : 5 = 220', 'a doua: 2 × 220 = 440', 'a treia: 440 − 100 = 340', 'verificare: 220 + 440 + 340 = 1 000 ✓'], cretaY: 80 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: alegem greșit segmentul unitate. Mihai are de trei ori mai puține cărți decât Ana. Unitatea o primește cel care are mai puțin: Mihai are un segment, iar Ana trei. Se mai spune și așa: cărțile lui Mihai sunt o treime din cărțile Anei.', s: { creta: ['de 3 ori mai puține = o treime din', 'Mihai: 1 segment', 'Ana: 3 segmente'], cretaY: 110 } },
  { c: 'B', q: { text: 'Prunii sunt o pătrime din numărul merilor. Câte segmente au merii?', rostit: 'Numărul prunilor este o pătrime din numărul merilor. Dacă prunii au un segment, câte segmente au merii?', var: [4, 1, 5], corect: 4, bine: 'Corect! O pătrime înseamnă o parte din patru părți egale. Merii au patru segmente, iar prunii unul.', rau: 'O pătrime din meri este o parte din patru. Prunii au un segment, deci merii au patru segmente.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scădem bucata care lipsește în loc s-o adăugăm. La tabără, cine scade treizeci obține șaizeci și cinci de copii la munte, iar verificarea nu mai iese.', s: { creta: ['greșit: (290 − 30) : 4 = 65', 'la mare: 3 × 65 − 30 = 165', 'verificare: 65 + 165 = 230, nu 290 ✗'], cretaY: 110 } },
  { c: 'B', q: { text: 'Un număr e de 6 ori mai mare și cu 250 mai mare decât altul. Cel mic = ?', rostit: 'A treia capcană e la diferență și de câte ori. Un număr este de șase ori mai mare și cu două sute cincizeci mai mare decât altul. Care este numărul mic?', var: [50, 300, 40], corect: 50, bine: 'Bravo! Diferența e făcută din cinci segmente, cele în plus. Două sute cincizeci împărțit la cinci egal cincizeci, iar numărul mare este trei sute.', rau: 'Numărul mare are șase segmente, cel mic unul. Diferența sunt doar cele cinci segmente în plus: două sute cincizeci împărțit la cinci egal cincizeci.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de gândire. Doi frați au împreună două sute patruzeci de lei. Dacă fratele mare i-ar da celui mic treizeci de lei, ar avea amândoi la fel. Câți lei are fiecare?', s: { obiecte: FRATI } },
  { c: 'C', poza: 'gandeste', t: 'Cel mare dă treizeci și rămâne cu treizeci mai puțin, iar cel mic primește treizeci. Ca să fie la fel, cel mare trebuie să aibă cu două bucăți de treizeci mai mult, adică cu șaizeci!' },
  { c: 'B', q: { text: 'Câți lei are fratele mic? (240 − 60) : 2 = ?', rostit: 'Scoatem cele două bucăți de treizeci și împărțim la doi. Câți lei are fratele mic?', var: [90, 105, 120], corect: 90, bine: 'Bravo! Cel mic are nouăzeci, cel mare o sută cincizeci. Verificăm: o sută cincizeci minus treizeci egal o sută douăzeci, iar nouăzeci plus treizeci egal tot o sută douăzeci.', rau: 'Două sute patruzeci minus șaizeci egal o sută optzeci, iar o sută optzeci împărțit la doi egal nouăzeci. O sută cinci iese dacă scoți o singură bucată de treizeci.' } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea se poate scrie și ca un singur exercițiu, cu paranteze: în paranteză, ce facem cu bucățile, apoi împărțirea la numărul segmentelor egale.', s: { obiecte: [], creta: ['tabăra: (290 + 30) : 4 = 80', 'concursul: (365 − 20) : 3 = 115', 'frații: (240 − 2 × 30) : 2 = 90'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg unitatea, scot bucățile în plus sau le adaug pe cele care lipsesc, împart la segmentele egale și verific tot.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei reprezentării grafice.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda reprezentării grafice', randuri: ['Partea cea mai mică este segmentul unitate.', 'Bucata în plus o scădem din total.', 'Bucata care lipsește o adăugăm la total.', 'Împărțim la numărul segmentelor egale.', 'Verificăm toate condițiile din enunț.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desenează segmentele. Scoate bucățile în plus, adaugă bucățile care lipsesc, apoi împarte la segmentele egale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Suma a două numere este 1 200. Unul e cu 200 mai mare. Cel mic = ?', 'Suma a două numere este o mie două sute. Unul este cu două sute mai mare decât celălalt. Care este numărul mic?', 500, [700, 600]),
    b('Suma a două numere este 720. Unul e triplul celuilalt. Cel mic = ?', 'Suma a două numere este șapte sute douăzeci. Unul este triplul celuilalt. Care este numărul mic?', 180, [240, 540], 'Triplul înseamnă trei segmente; cu segmentul celui mic sunt patru.'),
    b('Un număr e de 4 ori mai mare și cu 150 mai mare decât altul. Cel mic = ?', 'Un număr este de patru ori mai mare și cu o sută cincizeci mai mare decât altul. Care este numărul mic?', 50, [200, 30], 'Diferența este făcută doar din segmentele în plus: trei.'),
    // mediu
    e('🍎 850 kg de mere și pere. Merele: de 4 ori mai multe decât perele și încă 50 kg. Câte kg de pere?', 'Într-un depozit sunt opt sute cincizeci de kilograme de mere și pere. Merele sunt de patru ori mai multe decât perele și încă cincizeci de kilograme. Câte kilograme de pere sunt?', 160, [170, 690]),
    e('Suma a două numere este 500. Al doilea e cu 40 mai mic decât triplul primului. Primul = ?', 'Suma a două numere este cinci sute. Al doilea este cu patruzeci mai mic decât triplul primului. Care este primul număr?', 135, [115, 125], 'Bucata de patruzeci lipsește: o adaugi la total, apoi împarți la patru.'),
    e('🐠 96 de pești roșii și aurii. Aurii sunt o cincime din cei roșii. Câți aurii?', 'Într-un acvariu sunt nouăzeci și șase de pești roșii și aurii. Numărul peștilor aurii este o cincime din numărul celor roșii. Câți pești aurii sunt?', 16, [19, 80], 'O cincime înseamnă că aurii au un segment, iar roșii cinci.'),
    // de gândire
    e('Trei numere au suma 1 000. Al doilea e dublul primului. Al treilea e cu 100 mai mare decât primul. Primul = ?', 'Trei numere au suma o mie. Al doilea este dublul primului, iar al treilea este cu o sută mai mare decât primul. Care este primul număr?', 225, [250, 300], 'Scoate bucata de o sută și numără segmentele de pe toate rândurile: patru.'),
    e('📚 Două rafturi au 180 de cărți. Dacă muți 15 cărți de pe primul pe al doilea, au la fel. Câte cărți are primul raft?', 'Două rafturi au împreună o sută optzeci de cărți. Dacă muți cincisprezece cărți de pe primul raft pe al doilea, au la fel. Câte cărți are primul raft?', 105, [90, 75], 'La final, fiecare raft are jumătate. Primul avea cu cincisprezece mai mult decât jumătatea.'),
  ];
}
