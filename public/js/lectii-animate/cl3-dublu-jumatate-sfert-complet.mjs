// Matematică, clasa a III-a (varianta Completă): jumătatea și sfertul ca părți egale (o doime, o pătrime), dublul și triplul,
// de patru ori ca dublul dublului, numere mai mari desfăcute în bucăți, care numere au jumătate exactă, aflarea numărului
// din dublu, triplu, jumătate sau sfert (operația inversă); capcanele: „cu … mai mult / mai puțin” față de „de … ori mai mult /
// mai puțin”, „cu cât?” față de „de câte ori?”; aplicații: jumătatea și sfertul de oră, o problemă în doi pași. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-dublu-jumatate-sfert-complet', baza: 'cl3-dublu-jumatate-sfert', titlu: 'Dublul, triplul, jumătatea și sfertul', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-dublu-jumatate-sfert'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    c += `<rect x="${x + 1}" y="2" width="${w - 2}" height="32" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="25" font-size="18" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 36">${c}</svg>`)}`, m: W, h: 36, W };
};
// un rând de diagramă: numele în stânga, segmentul după el
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 22, x: 95, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: 185 + b.W / 2, y }];
};
const G = '#fde68a', A = '#93c5fd', R = '#fca5a5', V = '#bbf7d0';
const PARTI = [
  ...rand('p1', 'întreg', [[320, '1 întreg', V]], 70),
  ...rand('p2', 'doimi', [[160, '1/2', G], [160, '1/2', G]], 140),
  ...rand('p3', 'pătrimi', [[80, '1/4', A], [80, '1/4', A], [80, '1/4', A], [80, '1/4', A]], 210),
];
const PRET = [...rand('r1', 'prețul', [[100, '15', G]], 60), ...rand('r2', 'dublul', [[100, '15', G], [100, '15', G]], 120), ...rand('r3', 'triplul', [[100, '15', G], [100, '15', G], [100, '15', G]], 180)];
const TIMBRE = [...rand('t1', 'Ana', [[100, '9', G]], 60), ...rand('t2', 'Ion', [[100, '9', G], [36, '3', R]], 125), ...rand('t3', 'Maria', [[100, '9', A], [100, '9', A], [100, '9', A]], 190)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu dublul, triplul, jumătatea și sfertul unui număr. Apoi învățăm să deosebim cu cât mai mult de de câte ori mai mult, o capcană din multe probleme.' },
  { c: 'C', poza: 'gandeste', t: 'Jumătatea o știu: împart ceva în două bucăți.' },
  { c: 'B', poza: 'arata', t: 'În două bucăți egale, asta e important! Dacă rupi o ciocolată în două bucăți inegale, nu ai două jumătăți. Jumătatea se mai numește o doime. Sfertul este una din patru părți egale și se mai numește o pătrime.', s: { obiecte: PARTI, creta: [] } },
  { c: 'B', q: { text: 'Cum se mai numește sfertul?', rostit: null, var: ['o pătrime', 'o doime', 'o treime'], corect: 'o pătrime', bine: 'Corect! Sfertul este o pătrime: întregul împărțit în patru părți egale.', rau: 'Sfertul înseamnă una din patru părți egale, adică o pătrime. Jumătatea este o doime.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Dublul înseamnă de două ori mai mult, iar triplul înseamnă de trei ori mai mult. O carte costă cincisprezece lei. Dublul prețului este treizeci de lei, iar triplul este patruzeci și cinci.', s: { obiecte: PRET, creta: ['dublul lui 15 = 2 × 15 = 30', 'triplul lui 15 = 3 × 15 = 45'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'De patru ori mai mult înseamnă dublul dublului. Dublul lui cincisprezece este treizeci, iar dublul lui treizeci este șaizeci. Și patru ori cincisprezece fac tot șaizeci.', s: { obiecte: [], creta: ['15 → 30 → 60', '4 × 15 = 60'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'La numere mai mari, desfacem în sute, zeci și unități. Dublul lui două sute treizeci și patru: patru sute, plus șaizeci, plus opt. Împreună, patru sute șaizeci și opt.', s: { creta: ['dublul lui 234 = 2 × 234', '= 400 + 60 + 8', '!= 468'], cretaY: 110 } },
  { c: 'B', q: { text: 'Triplul lui 132 = ?', rostit: 'Cât este triplul lui o sută treizeci și doi?', var: [396, 264, 135], corect: 396, bine: 'Bravo! Trei ori o sută, trei sute. Trei ori treizeci, nouăzeci. Trei ori doi, șase. Trei sute nouăzeci și șase.', rau: 'Triplul înseamnă ori trei: trei sute, plus nouăzeci, plus șase. Trei sute nouăzeci și șase.' }, s: { creta: ['triplul lui 132 = 3 × 132 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Jumătatea înseamnă împărțit la doi. Desfacem numărul în bucăți ușor de înjumătățit. O sută cincizeci și patru înseamnă o sută patruzeci plus paisprezece. Jumătatea lui o sută patruzeci este șaptezeci, iar a lui paisprezece este șapte. Împreună, șaptezeci și șapte.', s: { creta: ['154 : 2 = ?', '140 : 2 = 70', '14 : 2 = 7', '!154 : 2 = 77'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Sfertul înseamnă împărțit la patru, adică jumătatea jumătății. Sfertul lui două sute: jumătatea este o sută, iar jumătatea lui o sută este cincizeci.', s: { creta: ['200 : 4 = ?', '200 : 2 = 100', '100 : 2 = 50', '!200 : 4 = 50'], cretaY: 90 } },
  { c: 'B', q: { text: 'Sfertul lui 96 = ?', rostit: 'Cât este sfertul lui nouăzeci și șase?', var: [24, 48, 92], corect: 24, bine: 'Corect! Jumătatea lui nouăzeci și șase este patruzeci și opt, iar jumătatea lui patruzeci și opt este douăzeci și patru.', rau: 'Sfertul este jumătatea jumătății: nouăzeci și șase, apoi patruzeci și opt, apoi douăzeci și patru.' }, s: { creta: ['sfertul lui 96 = 96 : 4 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Pot afla jumătatea oricărui număr?' },
  { c: 'B', poza: 'arata', t: 'Jumătate exactă au doar numerele pare. Treizeci și patru are jumătatea șaptesprezece. Treizeci și cinci nu se poate împărți exact la doi, pentru că rămâne unu.', s: { creta: ['34 : 2 = 17 ✔', '35 : 2 = ? ✘ rămâne 1'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum drumul invers. Dublul unui număr este o sută patruzeci. Care este numărul? Dublul se desface prin jumătate: o sută patruzeci împărțit la doi, șaptezeci.', s: { creta: ['2 × ? = 140', '? = 140 : 2', '!? = 70'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu. Sfertul unui număr este treizeci. Atunci numărul este de patru ori mai mare: patru ori treizeci, o sută douăzeci.', s: { creta: ['? : 4 = 30', '? = 4 × 30 = 120'], cretaY: 130 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Verificăm: sfertul lui o sută douăzeci este treizeci. Corect! Înmulțirea și împărțirea se desfac una pe alta.', s: { creta: ['? : 4 = 30', '? = 4 × 30 = 120', 'Verificare: 120 : 4 = 30 ✔'], cretaY: 110 } },
  { c: 'B', q: { text: 'Jumătatea unui număr este 45. Care este numărul?', rostit: 'Jumătatea unui număr este patruzeci și cinci. Care este numărul?', var: [90, 47, 180], corect: 90, bine: 'Bravo! Numărul este dublul jumătății: doi ori patruzeci și cinci, nouăzeci.', rau: 'Dacă jumătatea este patruzeci și cinci, întregul este de două ori mai mare: nouăzeci.' }, s: { creta: ['? : 2 = 45'], cretaY: 150 } },
  { c: 'B', q: { text: 'Triplul unui număr este 81. Care este numărul?', rostit: 'Triplul unui număr este optzeci și unu. Care este numărul?', var: [27, 243, 78], corect: 27, bine: 'Corect! Triplul se desface prin împărțire la trei: optzeci și unu împărțit la trei, douăzeci și șapte.', rau: 'Mergem înapoi: optzeci și unu împărțit la trei egal douăzeci și șapte. Verificare: trei ori douăzeci și șapte, optzeci și unu.' }, s: { creta: ['3 × ? = 81'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcana. Ana are nouă timbre. Ion are cu trei mai multe decât Ana. Maria are de trei ori mai multe decât Ana. Privește segmentele.', s: { obiecte: TIMBRE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu trei mai multe: adunăm, nouă plus trei, doisprezece. De trei ori mai multe: înmulțim, trei ori nouă, douăzeci și șapte. Un singur cuvânt schimbă operația.', s: { creta: ['Ion: 9 + 3 = 12', 'Maria: 3 × 9 = 27'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ai 36 de lei. Sora are de 4 ori mai puțini. Câți lei are?', rostit: 'Ai treizeci și șase de lei. Sora ta are de patru ori mai puțini lei. Câți lei are sora?', var: [9, 32, 144], corect: 9, bine: 'Bravo! De patru ori mai puțin înseamnă împărțire: treizeci și șase împărțit la patru egal nouă.', rau: 'De patru ori mai puțin este o împărțire, nu o scădere: treizeci și șase împărțit la patru egal nouă.' }, s: { obiecte: [], creta: ['de 4 ori mai puțin'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare la comparare. Cu cât este mai mare douăzeci și patru decât opt? Scădem: cu șaisprezece. De câte ori este mai mare? Împărțim: de trei ori.', s: { creta: ['24 − 8 = 16: cu 16 mai mare', '24 : 8 = 3: de 3 ori mai mare'], cretaY: 130 } },
  { c: 'B', q: { text: 'De câte ori este mai mare 40 decât 5?', rostit: 'De câte ori este mai mare patruzeci decât cinci?', var: [8, 35, 45], corect: 8, bine: 'Corect! De câte ori înseamnă împărțire: patruzeci împărțit la cinci egal opt. Cu cât ar fi fost scădere: treizeci și cinci.', rau: 'De câte ori se află prin împărțire: patruzeci împărțit la cinci egal opt. Treizeci și cinci răspunde la altă întrebare: cu cât?' }, s: { creta: ['40 și 5'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ceasul folosește și el aceste cuvinte. O oră are șaizeci de minute. O jumătate de oră înseamnă treizeci de minute, iar un sfert de oră înseamnă cincisprezece minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 80, x: 312, y: 80 }], creta: ['1 oră = 60 de minute', 'jumătate de oră: 60 : 2 = 30', 'un sfert de oră: 60 : 4 = 15'], cretaY: 170 } },
  { c: 'B', q: { text: 'Câte minute au trei sferturi de oră?', rostit: null, var: [45, 15, 30], corect: 45, bine: 'Bravo! Un sfert are cincisprezece minute, iar trei sferturi au trei ori cincisprezece: patruzeci și cinci.', rau: 'Un sfert de oră are cincisprezece minute. Trei sferturi: trei ori cincisprezece, patruzeci și cinci de minute.' } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă în doi pași. Bunica a cules o sută douăzeci de nuci. Jumătate le pune în cozonac. Din nucile rămase, un sfert i le dă lui Mihai. Câte nuci primește Mihai?', s: { obiecte: [{ k: 'nuci', e: '🌰', l: '120 de nuci', m: 80, x: 312, y: 80 }], creta: ['cozonac: 120 : 2 = 60', 'rămân: 120 − 60 = 60', 'Mihai: 60 : 4 = ?'], cretaY: 180 } },
  { c: 'B', q: { text: 'Câte nuci primește Mihai?', rostit: null, var: [15, 30, 60], corect: 15, bine: 'Corect! Rămân șaizeci de nuci, iar sfertul lui șaizeci este cincisprezece.', rau: 'După cozonac rămân șaizeci de nuci. Sfertul lor: șaizeci împărțit la patru, cincisprezece.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi citesc cu grijă cuvintele din problemă, apoi aleg operația potrivită.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fiecare cuvânt.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Dublul, triplul, jumătatea, sfertul', randuri: ['Dublul: ori 2. Triplul: ori 3.', 'Jumătatea: împărțim la 2. Sfertul: împărțim la 4.', 'Înapoi: din jumătate înmulțim cu 2, din sfert cu 4.', 'Cu 3 mai mult: adunăm. De 3 ori mai mult: înmulțim.', 'Cu cât? Scădem. De câte ori? Împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dublul și triplul: înmulțim. Jumătatea și sfertul: împărțim. Cu mai mult sau mai puțin: adunăm sau scădem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dublul lui 64 = ?', 'Cât este dublul lui șaizeci și patru?', 128, [66, 32], 'Dublul înseamnă ori doi.'),
    b('Jumătatea lui 90 = ?', 'Cât este jumătatea lui nouăzeci?', 45, [180, 88], 'Jumătatea înseamnă împărțit la doi.'),
    b('Sfertul lui 40 = ?', 'Cât este sfertul lui patruzeci?', 10, [20, 36], 'Sfertul este jumătatea jumătății.'),
    // mediu
    e('Triplul lui 213 = ?', 'Cât este triplul lui două sute treisprezece?', 639, [426, 216], 'Înmulțește cu trei sutele, zecile și unitățile.'),
    e('Jumătatea lui 176 = ?', 'Cât este jumătatea lui o sută șaptezeci și șase?', 88, [86, 352], 'Desfă în o sută șaizeci și șaisprezece, apoi înjumătățește fiecare bucată.'),
    e('Sfertul unui număr este 25. Care este numărul?', 'Sfertul unui număr este douăzeci și cinci. Care este numărul?', 100, [50, 21], 'Mergi înapoi: întregul este de patru ori mai mare.'),
    // de gândire
    e('🍪 Ana are 18 biscuiți. Dan are de 3 ori mai mulți, iar Eva cu 3 mai puțini decât Dan. Câți are Eva?', 'Ana are optsprezece biscuiți. Dan are de trei ori mai mulți, iar Eva are cu trei mai puțini decât Dan. Câți biscuiți are Eva?', 51, [54, 15], 'Află întâi câți biscuiți are Dan.'),
    e('De câte ori este mai mare 72 decât 9?', 'De câte ori este mai mare șaptezeci și doi decât nouă?', 8, [63, 81], 'De câte ori se află prin împărțire.'),
  ];
}
