// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Adunarea până la 1000, cu trecere peste ordin, pe larg:
// zece unități fac o zece, zece zeci fac o sută (cu bile și pachete), trecerea la zeci, trecerea la sute, trecerea de două ori,
// zerourile din sumă, proba prin schimbarea ordinii termenilor, capcanele (uităm ce am mutat, scriem tot numărul într-o coloană,
// termenul cu mai puține cifre), probleme cu „mai mult” și „în total”. Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-adunare-1000-cu-complet', baza: 'cl2-adunare-1000-cu', titlu: 'Adunarea până la 1000, cu trecere peste ordin', icon: '➕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-adunare-0-1000-cu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U); cifrele din fața numărului (zerourile) nu se scriu.
// sus = cifrele mici mutate deasupra ({ z: 1, s: 1 }); r = cifrele rezultatului ({ u, z, s }); lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const X = { s: 120, z: 180, u: 240 };
const LOC = { s: 100, z: 10, u: 1 };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });
const coloana = (a, b, { sus = {}, r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  const are = (n, p) => n >= LOC[p] || p === 'u';
  return [
    { k: 'hs', w: 'S', m: 24, c: '#f9a8d4', x: X.s, y: 24 },
    { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: X.z, y: 24 },
    { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: X.u, y: 24 },
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p], y: 60, lumina: true })),
    ...['s', 'z', 'u'].filter((p) => are(a, p)).map((p) => cif(`a${p}`, A[p], X[p], 100, { lumina: lum === p })),
    cif('semn', '+', 65, 160),
    ...['s', 'z', 'u'].filter((p) => are(b, p)).map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 22 }, 60, 455);

// bile de numărat, în grupe de câte 5 (după a cincea, un mic spațiu)
const GOL = 18;
const sir = (p, cate, pas, o, y, x0) => Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(x0 + i * pas + Math.floor(i / 5) * GOL), y }));
const BILE = [...sir('g', 7, 48, { e: '🟡', m: 32 }, 90, 120), ...sir('o', 5, 48, { e: '🟠', m: 32 }, 160, 120)];
// după ce strângem zece bile: un pachet „10” și două bile rămase
const PACHET = [{ k: 'zece', w: '10', l: 'o zece', box: true, bg: '#bfdbfe', m: 30, x: 200, y: 120 }, ...sir('o', 2, 48, { e: '🟠', m: 32 }, 120, 330).map((o, i) => ({ ...o, k: `o${i + 3}` }))];
// zece pachete de câte zece (două grupe de câte 5) și suta pe care o formează
const ZECI = [
  ...sir('z', 10, 52, { w: '10', box: true, bg: '#bfdbfe', m: 22 }, 70, 69),
  { k: 'egal', w: '=', m: 40, c: '#fff', x: 250, y: 160 },
  { k: 'suta', w: '100', l: 'o sută', box: true, bg: '#93c5fd', m: 26, x: 340, y: 160 },
];
const CONCERT = [{ k: 'copii', e: '🧒', l: '358 de copii', m: 80, x: 190, y: 90 }, { k: 'parinti', e: '👩', l: '126 de părinți', m: 80, x: 434, y: 90 }];
const LIVADA = [{ k: 'dim', e: '🍎', l: 'dimineața: 286 de mere', m: 80, x: 190, y: 90 }, { k: 'dupa', e: '🧺', l: 'după-amiaza: cu 135 mai multe', m: 80, x: 434, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere până la o mie, chiar și atunci când o coloană trece de nouă. Învățăm pe larg ce mutăm, unde scriem și cum facem proba.' },
  { c: 'C', poza: 'gandeste', t: 'La adunarea fără trecere, fiecare coloană dădea cel mult nouă. Ce fac dacă la unități îmi iese doisprezece?', s: { obiecte: [], creta: ['7 + 5 = 12'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Hai să vedem cu bile. Șapte bile galbene și încă cinci bile portocalii fac douăsprezece bile.', s: { obiecte: BILE, creta: ['7 + 5 = 12'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Zece bile le strângem într-un pachet: o zece. Rămân două bile. Deci doisprezece înseamnă o zece și două unități.', s: { obiecte: PACHET, creta: ['12 = o zece și 2 unități'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă cu zecile: zece zeci formează o sută. Când o coloană trece de nouă, mutăm o zece la zeci sau o sută la sute. Asta se numește trecere peste ordin.', s: { obiecte: ZECI, creta: ['10 unități = o zece', '10 zeci = o sută'], cretaY: 250 } },
  { c: 'B', q: { text: 'Cât fac 10 zeci?', rostit: 'Cât fac zece zeci?', var: ['o sută', 'o zece', 'zece unități'], corect: 'o sută', bine: 'Bravo! Zece zeci fac o sută. De aceea, când zecile trec de nouă, mutăm o sută la sute.', rau: 'Zece zeci înseamnă zece pachete de câte zece, adică o sută.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O problemă. La un concert au venit trei sute cincizeci și opt de copii și o sută douăzeci și șase de părinți. Câți spectatori au fost în total?', s: { obiecte: CONCERT, creta: ['358 + 126 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Scriem în coloană și începem cu unitățile: opt plus șase fac paisprezece. Paisprezece înseamnă o zece și patru unități.', s: { obiecte: [...coloana(358, 126, { lum: 'u' }), ...pasi(['U: 8 + 6 = 14'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem patru la unități. Zecea o mutăm la zeci și o scriem mică, deasupra zecilor, ca să nu o uităm.', s: { obiecte: [...coloana(358, 126, { sus: { z: 1 }, r: { u: 4 } }), ...pasi(['U: 8 + 6 = 14', 'scriem 4, mutăm o zece'])] } },
  { c: 'B', q: { text: 'Zecile: 1 + 5 + 2 = ?', rostit: 'Acum zecile, cu zecea mutată: unu plus cinci plus doi. Cât fac?', var: [8, 7, 9], corect: 8, bine: 'Corect! Cu zecea mutată avem opt zeci. Scriem opt la zeci.', rau: 'Nu uita zecea mutată: unu plus cinci plus doi fac opt.' }, s: { obiecte: [...coloana(358, 126, { sus: { z: 1 }, r: { u: 4 }, lum: 'z' }), ...pasi(['U: 8 + 6 = 14', 'scriem 4, mutăm o zece'])] } },
  { c: 'B', poza: 'bucuros', t: 'La sute: trei plus unu fac patru. În total au fost patru sute optzeci și patru de spectatori!', s: { obiecte: [...coloana(358, 126, { sus: { z: 1 }, r: { u: 4, z: 8, s: 4 } }), ...pasi(['U: 8 + 6 = 14', 'Z: 1 + 5 + 2 = 8', 'S: 3 + 1 = 4'])], creta: ['!358 + 126 = 484'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Uneori trec zecile. Două sute șaptezeci și trei plus o sută cincizeci și unu. Unități: trei plus unu fac patru. Zeci: șapte plus cinci fac douăsprezece zeci.', s: { obiecte: [...coloana(273, 151, { r: { u: 4 }, lum: 'z' }), ...pasi(['U: 3 + 1 = 4', 'Z: 7 + 5 = 12'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Douăsprezece zeci înseamnă o sută și două zeci. Scriem doi la zeci și mutăm o sută la sute. Sute: unu plus doi plus unu fac patru. Suma este patru sute douăzeci și patru.', s: { obiecte: [...coloana(273, 151, { sus: { s: 1 }, r: { u: 4, z: 2, s: 4 } }), ...pasi(['U: 3 + 1 = 4', 'Z: 7 + 5 = 12', 'scriem 2, mutăm o sută', 'S: 1 + 2 + 1 = 4'])], creta: ['!273 + 151 = 424'], cretaY: 300 } },
  { c: 'B', q: { text: '462 + 285 = ?', rostit: 'Patru sute șaizeci și doi plus două sute optzeci și cinci. Cât fac?', var: [747, 647, 737], corect: 747, bine: 'Bravo! Doi plus cinci fac șapte. Șase plus opt fac paisprezece zeci: scriem patru și mutăm o sută. Unu plus patru plus doi fac șapte. Șapte sute patruzeci și șapte.', rau: 'La zeci, șase plus opt fac paisprezece: scriem patru și mutăm o sută. La sute adunăm și suta mutată: unu plus patru plus doi fac șapte. Șapte sute patruzeci și șapte.' }, s: { obiecte: coloana(462, 285), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu. Aici trecem de două ori: trei sute șaizeci și opt plus două sute cincizeci și cinci.', s: { obiecte: coloana(368, 255), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Unitățile: opt plus cinci fac treisprezece. Scriu trei și mut o zece la zeci.', s: { obiecte: coloana(368, 255, { sus: { z: 1 }, r: { u: 3 } }) } },
  { c: 'B', q: { text: 'Zecile: 1 + 6 + 5 = ?', rostit: 'Zecile: unu plus șase plus cinci. Cât fac?', var: [12, 11, 2], corect: 12, bine: 'Bravo! Douăsprezece zeci: scriem doi și mutăm o sută la sute.', rau: 'Unu plus șase fac șapte, și încă cinci fac doisprezece. Scriem doi și mutăm o sută.' }, s: { obiecte: coloana(368, 255, { sus: { z: 1 }, r: { u: 3 }, lum: 'z' }) } },
  { c: 'C', poza: 'bucuros', t: 'Sutele: unu plus trei plus doi fac șase. Suma este șase sute douăzeci și trei!', s: { obiecte: coloana(368, 255, { sus: { z: 1, s: 1 }, r: { u: 3, z: 2, s: 6 } }), creta: ['!368 + 255 = 623'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum proba. Schimbăm ordinea termenilor: două sute cincizeci și cinci plus trei sute șaizeci și opt. Dacă am lucrat bine, suma rămâne șase sute douăzeci și trei.', s: { obiecte: coloana(255, 368, { sus: { z: 1, s: 1 }, r: { u: 3, z: 2, s: 6 } }), creta: ['368 + 255 = 623', '!proba: 255 + 368 = 623'], cretaY: 290 } },
  { c: 'B', q: { text: '465 + 135 = ?', rostit: 'Patru sute șaizeci și cinci plus o sută treizeci și cinci. Atenție, aici apar zerouri! Cât fac?', var: [600, 590, 500], corect: 600, bine: 'Super! Cinci plus cinci fac zece: scriem zero, mutăm o zece. Unu plus șase plus trei fac zece: scriem zero, mutăm o sută. Unu plus patru plus unu fac șase. Șase sute.', rau: 'Cinci plus cinci fac zece: scriem zero și mutăm o zece. La zeci tot zece: scriem zero și mutăm o sută. La sute: unu plus patru plus unu fac șase. Șase sute.' }, s: { obiecte: coloana(465, 135), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: uităm ce am mutat. Mihai a calculat cinci sute patruzeci și șapte plus două sute treizeci și șase și a obținut șapte sute șaptezeci și trei. Unde a greșit?', s: { obiecte: coloana(547, 236, { r: { u: 3, z: 7, s: 7 } }), creta: ['547 + 236 = 773 ?'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care este suma corectă: 547 + 236?', rostit: 'Care este suma corectă pentru cinci sute patruzeci și șapte plus două sute treizeci și șase?', var: [783, 773, 683], corect: 783, bine: 'Corect! Șapte plus șase fac treisprezece, deci mutăm o zece. La zeci: unu plus patru plus trei fac opt. Mihai a uitat zecea mutată.', rau: 'Șapte plus șase fac treisprezece: scriem trei și mutăm o zece. La zeci: unu plus patru plus trei fac opt. Suma este șapte sute optzeci și trei.' }, s: { obiecte: coloana(547, 236, { sus: { z: 1 }, r: { u: 3 }, lum: 'z' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scriem tot numărul într-o coloană. La două sute patruzeci și nouă plus o sută treizeci și cinci, nouă plus cinci fac paisprezece. Nu scriem paisprezece sub unități! Scriem doar patru, iar zecea o mutăm.', s: { obiecte: [], creta: ['greșit: 249 + 135 = 3714', '!corect: 249 + 135 = 384'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un termen are mai puține cifre. Cinci sute șaptezeci și opt plus șaizeci și cinci. Șaizeci și cinci stă sub zeci și unități. Opt plus cinci fac treisprezece: scriem trei și mutăm o zece.', s: { obiecte: coloana(578, 65, { sus: { z: 1 }, r: { u: 3 }, lum: 'u' }), creta: [] } },
  { c: 'B', q: { text: '578 + 65 = ?', rostit: 'Continuăm: unu plus șapte plus șase la zeci, apoi sutele. Cât fac cinci sute șaptezeci și opt plus șaizeci și cinci?', var: [643, 633, 543], corect: 643, bine: 'Bravo! La zeci fac paisprezece: scriem patru și mutăm o sută. La sute avem doar cinci, plus suta mutată: șase. Șase sute patruzeci și trei.', rau: 'La zeci, unu plus șapte plus șase fac paisprezece: scriem patru și mutăm o sută. La sute, cinci plus suta mutată fac șase. Șase sute patruzeci și trei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din livadă. Dimineața s-au cules două sute optzeci și șase de mere. După-amiaza s-au cules cu o sută treizeci și cinci de mere mai multe. Câte mere s-au cules după-amiaza?', s: { obiecte: LIVADA, creta: [] } },
  { c: 'B', q: { text: '🍎 Câte mere s-au cules după-amiaza?', rostit: 'Cu mai multe înseamnă că adunăm. Două sute optzeci și șase plus o sută treizeci și cinci. Câte mere s-au cules după-amiaza?', var: [421, 321, 411], corect: 421, bine: 'Corect! Șase plus cinci fac unsprezece: scriem unu, mutăm o zece. Unu plus opt plus trei fac doisprezece: scriem doi, mutăm o sută. Unu plus doi plus unu fac patru. Patru sute douăzeci și unu.', rau: 'Cu mai multe înseamnă că adunăm: două sute optzeci și șase plus o sută treizeci și cinci fac patru sute douăzeci și unu. Trecem de două ori, la zeci și la sute.' }, s: { creta: ['286 + 135 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Câte mere s-au cules în total, toată ziua? În total înseamnă că adunăm ambele cantități: două sute optzeci și șase plus patru sute douăzeci și unu.', s: { creta: ['286 + 135 = 421', 'în total: 286 + 421 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Șase plus unu fac șapte. Opt plus doi fac zece: scriu zero și mut o sută. Unu plus doi plus patru fac șapte. În total, șapte sute șapte mere!', s: { creta: ['286 + 135 = 421', '!286 + 421 = 707'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană, cu trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea cu trecere peste ordin', randuri: ['Începem cu unitățile, apoi zecile, apoi sutele.', '10 unități fac o zece, 10 zeci fac o sută.', 'Coloana trece de 9? Scriem ultima cifră și mutăm unu în stânga.', 'Adunăm și ce am mutat: 368 + 255 = 623.', 'Proba: schimbăm ordinea termenilor, suma rămâne.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună pe rând unitățile, zecile și sutele. Dacă o coloană trece de nouă, scrie ultima cifră și mută unu în coloana următoare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('346 + 128 = ?', 'Trei sute patruzeci și șase plus o sută douăzeci și opt. Cât fac?', 474, [464, 374]),
    b('253 + 162 = ?', 'Două sute cincizeci și trei plus o sută șaizeci și doi. Cât fac?', 415, [315, 405]),
    b('475 + 9 = ?', 'Patru sute șaptezeci și cinci plus nouă. Cât fac?', 484, [474, 565], 'Nouă are doar unități. Așază-l sub unități.'),
    // mediu
    e('587 + 246 = ?', 'Cinci sute optzeci și șapte plus două sute patruzeci și șase. Cât fac?', 833, [723, 823]),
    e('394 + 406 = ?', 'Trei sute nouăzeci și patru plus patru sute șase. Cât fac?', 800, [790, 700], 'Unde coloana face zece, scrie zero și mută unu.'),
    e('🍪 Dimineața s-au copt 268 de fursecuri, iar după-amiaza 357. Câte în total?', 'Dimineața s-au copt două sute șaizeci și opt de fursecuri, iar după-amiaza trei sute cincizeci și șapte. Câte fursecuri s-au copt în total?', 625, [515, 615], 'În total înseamnă că aduni.'),
    // de gândire
    e('652 + 348 = ?', 'Șase sute cincizeci și doi plus trei sute patruzeci și opt. Cât fac?', 1000, [900, 990], 'La fiecare coloană trecem peste nouă. Zece sute fac o mie.'),
    e('4▢7 + 285 = 762. Ce cifră lipsește?', 'Un număr care începe cu patru și se termină cu șapte, plus două sute optzeci și cinci, egal șapte sute șaizeci și doi. Ce cifră are la zeci?', 7, [8, 6], 'Încearcă pe rând fiecare variantă și nu uita ce muți.'),
  ];
}
