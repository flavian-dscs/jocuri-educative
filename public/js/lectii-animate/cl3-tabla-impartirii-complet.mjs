// Matematică, clasa a III-a (varianta Completă): Tabla împărțirii, pe larg: termenii (deîmpărțit, împărțitor, cât); familia de
// operații (din 7 × 8 = 56 aflăm 56 : 8 și 56 : 7); tabla înmulțirii ca hartă; trucuri pe împărțitori (la 2, 4, 8 înjumătățim;
// la 5 dublăm și împărțim la 10; la 6 împărțim la 2, apoi la 3; la 9 cifra zecilor plus 1; la 7 numărăm din 7 în 7);
// proba prin înmulțire; deîmpărțitul și împărțitorul necunoscut; capcanele (câtul confundat cu împărțitorul, trucul de la 9 folosit
// unde nu se poate, 1 și 0); probleme de împărțire în părți egale și în grupe, cu două operații și cu „de … ori mai puțin”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-impartirii-complet', baza: 'cl3-tabla-impartirii', titlu: 'Tabla împărțirii: hartă și trucuri', icon: '🗺️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-impartirii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o bucată din tabla înmulțirii (rândurile și coloanele 5…9); `rand` = rândul luminat, `col` = coloana găsită
const N = [5, 6, 7, 8, 9];
const harta = (rand, col) => [
  { k: 'hx', w: '×', box: true, bg: '#e5e7eb', m: 24, x: 172, y: 55 },
  ...N.map((c, j) => ({ k: `hc${c}`, w: String(c), box: true, bg: c === col ? '#86efac' : '#bfdbfe', m: 24, x: 234 + j * 62, y: 55, lumina: c === col })),
  ...N.flatMap((r, i) => [
    { k: `hr${r}`, w: String(r), box: true, bg: r === rand ? '#fde68a' : '#bfdbfe', m: 24, x: 172, y: 103 + i * 48, lumina: r === rand && !col },
    ...N.map((c, j) => ({ k: `p${r}_${c}`, w: String(r * c), m: 24, x: 234 + j * 62, y: 103 + i * 48, c: r === rand ? (c === col ? '#86efac' : '#fde68a') : '#ffffff', box: r === rand && c === col, bg: r === rand && c === col ? '#14532d' : undefined, lumina: r === rand && c === col })),
  ]),
];
const TERMENI = [
  { k: 'd', w: '42', m: 56, x: 130, y: 110 }, { k: 'imp', w: ':', m: 56, x: 215, y: 110 }, { k: 'i', w: '6', m: 56, x: 290, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 370, y: 110 }, { k: 'c', w: '7', m: 56, x: 450, y: 110, c: '#86efac' },
  { k: 'ld', w: 'deîmpărțit', box: true, bg: '#fde68a', m: 20, x: 130, y: 200 },
  { k: 'li', w: 'împărțitor', box: true, bg: '#bfdbfe', m: 20, x: 290, y: 200 },
  { k: 'lc', w: 'cât', box: true, bg: '#bbf7d0', m: 20, x: 450, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm temeinic tabla împărțirii. Aflăm cum o scoatem din tabla înmulțirii, ce trucuri avem pentru fiecare împărțitor și cum ne verificăm.' },
  { c: 'C', poza: 'gandeste', t: 'Tabla înmulțirii o știu. Trebuie să învăț pe de rost și toate împărțirile?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar, pentru că ele vin din înmulțire. Întâi numele. În patruzeci și doi împărțit la șase egal șapte, patruzeci și doi este deîmpărțitul, șase este împărțitorul, iar șapte este câtul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'În 56 : 8 = 7, care este câtul?', rostit: 'În cincizeci și șase împărțit la opt egal șapte, care număr este câtul?', var: [7, 8, 56], corect: 7, bine: 'Bravo! Câtul este rezultatul împărțirii: șapte. Opt este împărțitorul.', rau: 'Câtul este rezultatul, adică șapte. Cincizeci și șase este deîmpărțitul, iar opt este împărțitorul.' }, s: { obiecte: [], creta: ['56 : 8 = 7'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Trei numere legate formează o familie. Din șapte, opt și cincizeci și șase scriem două înmulțiri și două împărțiri. Dacă știi una, le știi pe toate patru.', s: { creta: ['7 × 8 = 56', '8 × 7 = 56', '56 : 8 = 7', '56 : 7 = 8'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'De aceea, tabla înmulțirii e o hartă. Pentru șaizeci și trei împărțit la șapte, mergem pe rândul împărțitorului, șapte, până dăm de șaizeci și trei.', s: { obiecte: harta(7), creta: ['63 : 7 = ?'], cretaY: 360 } },
  { c: 'B', poza: 'arata', t: 'Șaizeci și trei stă în coloana lui nouă. Deci șaizeci și trei împărțit la șapte egal nouă. Coloana în care am ajuns ne dă câtul.', s: { obiecte: harta(7, 9), creta: ['!63 : 7 = 9'] } },
  { c: 'B', q: { text: '48 : 6 = ?', rostit: 'Patruzeci și opt împărțit la șase. Caută patruzeci și opt pe rândul lui șase. Cât fac?', var: [8, 7, 9], corect: 8, bine: 'Corect! Patruzeci și opt stă în coloana lui opt: șase ori opt egal patruzeci și opt.', rau: 'Pe rândul lui șase, patruzeci și opt este în coloana lui opt. Câtul este opt.' }, s: { obiecte: harta(6), creta: ['48 : 6 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Acum trucurile. La doi, patru și opt înjumătățim. La doi o dată, la patru de două ori, la opt de trei ori. Șaizeci și patru împărțit la opt: treizeci și doi, șaisprezece, opt.', s: { obiecte: [], creta: ['64 : 2 = 32', '64 : 4 = 16', '!64 : 8 = 8'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La cinci, dublăm deîmpărțitul și împărțim la zece. Treizeci și cinci împărțit la cinci: dublul este șaptezeci, iar șaptezeci împărțit la zece egal șapte.', s: { creta: ['35 : 5 = ?', 'dublul: 70', '!70 : 10 = 7, deci 35 : 5 = 7'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La nouă, câtul este cu unu mai mare decât cifra zecilor. Șaptezeci și doi împărțit la nouă: cifra zecilor este șapte, deci câtul este opt.', s: { creta: ['72 : 9 = 8', '45 : 9 = 5', '18 : 9 = 2'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La șase, împărțim întâi la doi, apoi la trei. Patruzeci și doi împărțit la șase: jumătatea este douăzeci și unu, iar douăzeci și unu împărțit la trei egal șapte.', s: { creta: ['42 : 2 = 21', '21 : 3 = 7', '!42 : 6 = 7'], cretaY: 110 } },
  { c: 'B', q: { text: '54 : 6 = ?', rostit: 'Cincizeci și patru împărțit la șase. Întâi la doi, apoi la trei. Cât fac?', var: [9, 8, 6], corect: 9, bine: 'Bravo! Jumătatea lui cincizeci și patru este douăzeci și șapte, iar douăzeci și șapte împărțit la trei egal nouă.', rau: 'Jumătatea lui cincizeci și patru este douăzeci și șapte. Apoi douăzeci și șapte împărțit la trei egal nouă.' }, s: { creta: ['54 : 2 = ?', '? : 3 = ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'La șapte nu avem un truc, dar putem număra din șapte în șapte. Numărăm pașii până la deîmpărțit, iar numărul de pași este câtul.', s: { creta: ['7, 14, 21, 28, 35,', '42, 49, 56, 63, 70', '49 : 7 = 7 (al șaptelea pas)'], cretaY: 110 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, iar eu verific. Douăzeci și opt împărțit la patru. Ce truc folosești?', s: { creta: ['28 : 4 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'La patru înjumătățesc de două ori: paisprezece, apoi șapte. Câtul este șapte!', s: { creta: ['28 : 4 = ?', '28 → 14 → 7'] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum facem proba: câtul ori împărțitorul trebuie să dea deîmpărțitul. Șapte ori patru fac douăzeci și opt. Corect!', s: { creta: ['28 : 4 = 7', 'proba: 7 × 4 = 28'] } },
  { c: 'B', poza: 'arata', t: 'Încă una, cu proba: optzeci și unu împărțit la nouă.', s: { creta: ['81 : 9 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Cifra zecilor este opt, plus unu, nouă. Proba: nouă ori nouă fac optzeci și unu. Se potrivește!', s: { creta: ['81 : 9 = 9', 'proba: 9 × 9 = 81'] } },
  { c: 'B', poza: 'arata', t: 'Uneori lipsește deîmpărțitul. Un număr împărțit la șapte dă șase. Deîmpărțitul îl aflăm prin înmulțire: câtul ori împărțitorul.', s: { creta: ['? : 7 = 6', '? = 6 × 7'], cretaY: 130 } },
  { c: 'B', q: { text: '? : 7 = 6', rostit: 'Un număr împărțit la șapte dă șase. Care este numărul?', var: [42, 13, 49], corect: 42, bine: 'Bravo! Șase ori șapte fac patruzeci și doi. Proba: patruzeci și doi împărțit la șapte egal șase.', rau: 'Deîmpărțitul se află prin înmulțire: șase ori șapte, patruzeci și doi. Treisprezece ar fi o adunare.' } },
  { c: 'B', q: { text: '36 : ? = 4', rostit: 'Treizeci și șase împărțit la ce număr dă patru?', var: [9, 8, 32], corect: 9, bine: 'Corect! Împărțitorul îl aflăm tot prin împărțire: treizeci și șase împărțit la patru egal nouă.', rau: 'Împărțim deîmpărțitul la cât: treizeci și șase împărțit la patru egal nouă. Proba: treizeci și șase împărțit la nouă egal patru.' }, s: { creta: ['36 : ? = 4'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: confundăm câtul cu împărțitorul. Cincizeci și șase împărțit la șapte egal opt, dar cincizeci și șase împărțit la opt egal șapte. Citește atent la ce împărțim!', s: { creta: ['56 : 7 = 8', '56 : 8 = 7'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: trucul de la nouă merge doar pentru numerele din rândul lui nouă. Verifică întâi că cifrele adunate dau nouă. La cincizeci și șase dau unsprezece, deci nu se împarte exact la nouă.', s: { creta: ['63: 6 + 3 = 9, deci 63 : 9 = 7', '56: 5 + 6 = 11, nu e în rândul lui 9'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unu și zero. Un număr împărțit la unu rămâne același. Un număr împărțit la el însuși dă unu. Zero împărțit la orice număr dă zero. Iar la zero nu împărțim niciodată.', s: { creta: ['8 : 1 = 8', '8 : 8 = 1', '0 : 8 = 0', '8 : 0 nu se poate'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care împărțire are câtul 0?', rostit: 'Care împărțire are câtul zero: zero împărțit la șapte, șapte împărțit la șapte sau șapte împărțit la unu?', var: ['0 : 7', '7 : 7', '7 : 1'], corect: '0 : 7', bine: 'Bravo! Zero împărțit la șapte dă zero. Șapte împărțit la șapte dă unu, iar șapte împărțit la unu dă șapte.', rau: 'Zero împărțit la orice număr dă zero. Șapte împărțit la el însuși dă unu, iar la unu rămâne șapte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum probleme. Împărțim în grupe: șaizeci și trei de elevi merg în excursie cu microbuze de câte nouă locuri. Câte microbuze sunt pline?', s: { obiecte: [{ k: 'bus', e: '🚐', l: 'câte 9 locuri', m: 90, x: 312, y: 100 }], creta: ['63 : 9 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '63 de elevi, câte 9 într-un microbuz. Câte microbuze?', rostit: 'Șaizeci și trei de elevi, câte nouă într-un microbuz. Câte microbuze se umplu?', var: [7, 6, 54], corect: 7, bine: 'Corect! Șaizeci și trei împărțit la nouă egal șapte microbuze.', rau: 'Facem grupe de câte nouă, deci împărțim: șaizeci și trei împărțit la nouă egal șapte.' } },
  { c: 'B', q: { text: '🌰 48 de nuci la 8 nepoți, în mod egal. Câte primește fiecare?', rostit: 'Bunica împarte patruzeci și opt de nuci, în mod egal, la opt nepoți. Câte nuci primește fiecare?', var: [6, 8, 40], corect: 6, bine: 'Bravo! Acum am împărțit în părți egale: patruzeci și opt împărțit la opt egal șase nuci.', rau: 'Împărțim în părți egale: patruzeci și opt împărțit la opt egal șase. Patruzeci ar fi o scădere.' }, s: { obiecte: [{ k: 'nuci', e: '🌰', m: 90, x: 312, y: 100 }], creta: ['48 : 8 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă cu două operații. Tata cumpără trei pachete cu câte opt creioane și le împarte în mod egal la șase copii. Câte creioane primește fiecare copil?', s: { obiecte: [{ k: 'cr', e: '✏️', l: '3 pachete, câte 8', m: 80, x: 200, y: 100 }, { k: 'co', e: '🧒', l: '6 copii', m: 80, x: 430, y: 100 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu câte creioane sunt: trei ori opt, douăzeci și patru. Apoi împart la șase: douăzeci și patru împărțit la șase egal patru creioane!', s: { creta: ['3 × 8 = 24', '!24 : 6 = 4'], cretaY: 240 } },
  { c: 'B', q: { text: 'Un joc costă 81 de lei, o minge de 9 ori mai puțin. Cât costă mingea?', rostit: 'Un joc de construcție costă optzeci și unu de lei. O minge costă de nouă ori mai puțin. Cât costă mingea?', var: [9, 72, 90], corect: 9, bine: 'Bravo! De nouă ori mai puțin înseamnă că împărțim la nouă: optzeci și unu împărțit la nouă egal nouă lei.', rau: 'De nouă ori mai puțin nu înseamnă cu nouă mai puțin. Împărțim: optzeci și unu împărțit la nouă egal nouă lei.' }, s: { obiecte: [{ k: 'joc', e: '🧱', l: '81 de lei', m: 80, x: 200, y: 100 }, { k: 'minge', e: '⚽', l: 'de 9 ori mai puțin', m: 80, x: 430, y: 100 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împărțirea vine din înmulțire, am un truc pentru fiecare împărțitor și fac mereu proba.', s: { obiecte: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum stăpânim tabla împărțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabla împărțirii', randuri: ['Termenii: deîmpărțitul, împărțitorul și câtul.', 'Din 7 × 8 = 56 aflăm 56 : 8 = 7 și 56 : 7 = 8.', 'La 2, 4 și 8 înjumătățim o dată, de două ori, de trei ori.', 'La 5 dublăm și împărțim la 10. La 6 împărțim la 2, apoi la 3. La 9 câtul este cifra zecilor plus 1.', 'Proba: câtul ori împărțitorul dă deîmpărțitul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută înmulțirea potrivită. La doi, patru și opt înjumătățești, la nouă te uiți la cifra zecilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('49 : 7 = ?', 'Patruzeci și nouă împărțit la șapte. Cât fac?', 7, [6, 8]),
    b('32 : 8 = ?', 'Treizeci și doi împărțit la opt. Cât fac?', 4, [3, 24], 'Înjumătățește de trei ori.'),
    b('În 54 : 6 = 9, împărțitorul este…', 'În cincizeci și patru împărțit la șase egal nouă, care număr este împărțitorul?', 6, [9, 54], 'Împărțitorul este numărul la care împărțim.'),
    // mediu
    e('72 : 8 = ?', 'Șaptezeci și doi împărțit la opt. Cât fac?', 9, [8, 7], 'Înjumătățește de trei ori: treizeci și șase, apoi mai departe.'),
    e('? : 9 = 6', 'Un număr împărțit la nouă dă șase. Care este numărul?', 54, [15, 63], 'Deîmpărțitul este câtul ori împărțitorul.'),
    e('63 : ? = 7', 'Șaizeci și trei împărțit la ce număr dă șapte?', 9, [8, 56], 'Împarte deîmpărțitul la cât.'),
    // de gândire
    e('5 cutii cu câte 8 bomboane, la 4 copii. Câte primește fiecare?', 'Sunt cinci cutii cu câte opt bomboane. Bomboanele se împart în mod egal la patru copii. Câte primește fiecare?', 10, [8, 20], 'Află întâi câte bomboane sunt, apoi împarte.'),
    e('Care număr NU este în rândul lui 9?', 'Care număr nu apare în rândul lui nouă din tabla înmulțirii?', 56, [63, 36], 'În rândul lui nouă, cifrele adunate dau nouă.'),
  ];
}
