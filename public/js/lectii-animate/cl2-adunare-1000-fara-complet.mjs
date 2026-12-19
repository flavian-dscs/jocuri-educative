// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Adunarea până la 1000, fără trecere peste ordin, pe larg:
// termenii și suma, desfacerea în sute, zeci și unități, scrierea în coloană (U sub U, Z sub Z, S sub S), de ce începem cu unitățile,
// proba (schimbarea ordinii termenilor și scăderea), capcanele (numerele cu mai puține cifre, zero, coloana care trece de nouă),
// probleme cu „mai mult” și „în total”, adunarea a trei numere. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-adunare-1000-fara-complet', baza: 'cl2-adunare-1000-fara', titlu: 'Adunăm până la 1000, în coloană', icon: '➕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-adunare-0-1000-fara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un număr pe un rând: sutele (cartonașe albastre „100”), zecile („10”) și unitățile (bile galbene).
// Obiectele de numărat stau în grupe de câte 5: după a cincea zece sau a cincea bilă lăsăm un mic spațiu.
const GOL = 16;
const pachete = (p, n, y) => {
  const s = Math.floor(n / 100), z = Math.floor(n / 10) % 10, u = n % 10;
  const r = [];
  let x = 60;
  for (let i = 0; i < s; i++, x += 84) r.push({ k: `${p}s${i}`, w: '100', box: true, bg: '#93c5fd', m: 26, x, y });
  x += s ? -10 : 0;
  for (let i = 0; i < z; i++, x += 62) r.push({ k: `${p}z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 24, x: x + (i >= 5 ? GOL : 0), y });
  x += z ? -12 + (z > 5 ? GOL : 0) : 0;
  for (let i = 0; i < u; i++, x += 40) r.push({ k: `${p}u${i}`, e: '🟡', m: 30, x: x + (i >= 5 ? GOL : 0), y });
  return r;
};
// adunarea în coloană: S = sutele, Z = zecile, U = unitățile, aliniate pe aceleași coloane.
// `scrise` = câte cifre ale sumei sunt deja scrise, de la dreapta (0, 1 = unitățile, 2 = și zecile, 3 = tot); `lum` = coloana luminată
const XS = 230, XZ = 310, XU = 390;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, scrise = 0, lum = null) => {
  const r = [['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 30, c: '#fde68a', x, y: 30 }));
  const loc = [['s', 100, XS], ['z', 10, XZ], ['u', 1, XU]];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]])
    for (const [col, o, x] of loc) if (n >= o || o === 1) r.push(cifra(`${p}${col}`, String(Math.floor(n / o) % 10), x, y, lum === col));
  r.push({ k: 'semn', w: '+', m: 48, c: '#fff', x: XS - 85, y: 155 }, { k: 'linie', w: '—————————', m: 30, c: '#fff', x: XZ, y: 205 });
  const t = a + b;
  loc.forEach(([col, o, x], i) => {
    if (t < o && o > 1) return;
    r.push({ ...cifra(`r${col}`, scrise > 2 - i ? String(Math.floor(t / o) % 10) : '?', x, 260, lum === col), bg: '#bbf7d0' });
  });
  return r;
};
const FESTIVAL = [{ k: 'cort', e: '🎪', l: 'ziua 1: 312 copii', m: 80, x: 190, y: 90 }, { k: 'balon', e: '🎈', l: 'ziua 2: cu 145 mai mulți', m: 80, x: 434, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere până la o mie, în scris, în coloană. Învățăm pe larg cum așezăm cifrele, de unde începem și cum facem proba.' },
  { c: 'C', poza: 'gandeste', t: 'Clasa noastră a strâns o sută treizeci și două de sticle pentru reciclare, iar clasa vecină două sute paisprezece. Câte sticle au strâns împreună?', s: { obiecte: [], creta: ['132 + 214 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când punem împreună, adunăm. Numerele pe care le adunăm se numesc termeni, iar rezultatul se numește sumă. Ca să aflăm suma, desfacem fiecare termen în sute, zeci și unități.', s: { creta: ['132 + 214 = ?', 'termen + termen = sumă'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O sută treizeci și doi înseamnă o sută, trei zeci și două unități. Două sute paisprezece înseamnă două sute, o zece și patru unități.', s: { obiecte: [...pachete('a', 132, 60), ...pachete('b', 214, 135)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Punem la un loc fiecare fel. Unitățile: două și cu patru fac șase. Zecile: trei și cu una fac patru. Sutele: una și cu două fac trei. Au strâns trei sute patruzeci și șase de sticle!', s: { creta: ['U: 2 + 4 = 6, Z: 3 + 1 = 4', 'S: 1 + 2 = 3', '!132 + 214 = 346'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne încurcăm, scriem în coloană. Fiecare cifră stă la locul ei: unitățile sub unități, zecile sub zeci, sutele sub sute. Deasupra punem literele S, Z și U.', s: { obiecte: coloana(132, 214), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem mereu din dreapta, cu unitățile: doi plus patru fac șase. Scriem șase sub linie, în coloana unităților.', s: { obiecte: coloana(132, 214, 1, 'u') } },
  { c: 'B', poza: 'arata', t: 'Apoi zecile: trei plus unu fac patru. La sfârșit, sutele: unu plus doi fac trei. Suma este trei sute patruzeci și șase.', s: { obiecte: coloana(132, 214, 3, 's') } },
  { c: 'B', q: { text: '221 + 435 = ?', rostit: 'Două sute douăzeci și unu plus patru sute treizeci și cinci. Cât fac?', var: [656, 646, 665], corect: 656, bine: 'Bravo! Unu plus cinci fac șase, doi plus trei fac cinci, doi plus patru fac șase. Șase sute cincizeci și șase.', rau: 'Unitățile: unu plus cinci fac șase. Zecile: doi plus trei fac cinci. Sutele: doi plus patru fac șase. Șase sute cincizeci și șase.' }, s: { obiecte: coloana(221, 435) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu. Cinci sute șaizeci și trei plus trei sute douăzeci și șase. Cu ce începi?', s: { obiecte: coloana(563, 326) } },
  { c: 'C', poza: 'gandeste', t: 'Cu unitățile! Trei plus șase fac nouă. Apoi zecile: șase plus doi fac opt.', s: { obiecte: coloana(563, 326, 2, 'z') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și sutele: cinci plus trei fac opt. Suma este opt sute optzeci și nouă.', s: { obiecte: coloana(563, 326, 3, 's') } },
  { c: 'B', poza: 'arata', t: 'Acum facem proba, ca să știm că am lucrat corect. Prima probă: schimbăm ordinea termenilor. Trei sute douăzeci și șase plus cinci sute șaizeci și trei dă tot opt sute optzeci și nouă.', s: { obiecte: coloana(326, 563, 3) } },
  { c: 'B', poza: 'arata', t: 'A doua probă se face prin scădere. Din sumă scădem un termen și trebuie să obținem celălalt termen. Opt sute optzeci și nouă minus trei sute douăzeci și șase fac cinci sute șaizeci și trei.', s: { obiecte: [], creta: ['563 + 326 = 889', 'proba: 889 − 326 = 563'], cretaY: 150 } },
  { c: 'B', q: { text: 'Proba pentru 412 + 375 = 787: 787 − 375 = ?', rostit: 'Facem proba pentru patru sute doisprezece plus trei sute șaptezeci și cinci egal șapte sute optzeci și șapte. Șapte sute optzeci și șapte minus trei sute șaptezeci și cinci. Cât fac?', var: [412, 375, 422], corect: 412, bine: 'Perfect! Am obținut primul termen, patru sute doisprezece. Adunarea a fost corectă.', rau: 'Scădem pe coloane: șapte minus cinci fac doi, opt minus șapte fac unu, șapte minus trei fac patru. Patru sute doisprezece, chiar primul termen.' }, s: { creta: ['412 + 375 = 787', 'proba: 787 − 375 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '730 + 206 = ?', rostit: 'Șapte sute treizeci plus două sute șase. Cât fac?', var: [936, 956, 736], corect: 936, bine: 'Bravo! Zero plus șase fac șase, trei plus zero fac trei, șapte plus doi fac nouă. Nouă sute treizeci și șase.', rau: 'Unitățile: zero plus șase fac șase. Zecile: trei plus zero fac trei. Sutele: șapte plus doi fac nouă. Nouă sute treizeci și șase.' }, s: { obiecte: coloana(730, 206), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un termen are mai puține cifre. Patru sute trei plus cincizeci și unu. Cincizeci și unu are doar zeci și unități, așa că îl așezăm la dreapta, sub zeci și unități.', s: { obiecte: coloana(403, 51), creta: [] } },
  { c: 'B', q: { text: '403 + 51 = ?', rostit: 'Patru sute trei plus cincizeci și unu. Cât fac?', var: [454, 913, 444], corect: 454, bine: 'Corect! Trei plus unu fac patru, zero plus cinci fac cinci, iar cele patru sute coboară neschimbate. Patru sute cincizeci și patru.', rau: 'Cincizeci și unu stă sub zeci și unități, nu sub sute. Trei plus unu fac patru, zero plus cinci fac cinci, iar sutele coboară: patru sute cincizeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zero. Șase sute patruzeci plus trei sute cincizeci. La unități, zero plus zero fac zero, și îl scriem! Dacă îl uităm, ne iese nouăzeci și nouă în loc de nouă sute nouăzeci.', s: { obiecte: coloana(640, 350, 3, 'u'), creta: ['!640 + 350 = 990'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o coloană care trece de nouă. La patru sute cincizeci și șase plus o sută treizeci și opt, unitățile fac paisprezece. Nu încap într-o singură cifră! Aceasta este adunarea cu trecere peste ordin, din lecția următoare.', s: { obiecte: coloana(456, 138, 0, 'u'), creta: ['6 + 8 = 14'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'De aceea începem mereu cu unitățile. Acum, fără trecere peste ordin, ne-ar ieși la fel și din stânga. Dar la adunarea cu trecere, doar dacă pornim din dreapta vedem la timp ce se întâmplă.' },
  { c: 'B', q: { text: 'La care adunare NU trecem peste ordin?', rostit: 'La care adunare nu trecem peste ordin? Adică, la fiecare coloană, suma este cel mult nouă.', var: ['234 + 513', '267 + 125', '481 + 309'], corect: '234 + 513', bine: 'Bravo! Patru plus trei fac șapte, trei plus unu fac patru, doi plus cinci fac șapte. Nicio coloană nu trece de nouă.', rau: 'Verificăm unitățile: șapte plus cinci fac doisprezece, iar unu plus nouă fac zece. Doar la două sute treizeci și patru plus cinci sute treisprezece fiecare coloană dă cel mult nouă.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă. La un festival, în prima zi au venit trei sute doisprezece copii. A doua zi au venit cu o sută patruzeci și cinci de copii mai mulți. Câți copii au venit a doua zi?', s: { obiecte: FESTIVAL, creta: [] } },
  { c: 'B', q: { text: 'Câți copii au venit a doua zi?', rostit: 'Cu mai mulți înseamnă că adunăm. Trei sute doisprezece plus o sută patruzeci și cinci. Câți copii au venit a doua zi?', var: [457, 167, 447], corect: 457, bine: 'Corect! Doi plus cinci fac șapte, unu plus patru fac cinci, trei plus unu fac patru. Patru sute cincizeci și șapte de copii.', rau: 'Cu mai mulți înseamnă că adunăm: trei sute doisprezece plus o sută patruzeci și cinci fac patru sute cincizeci și șapte.' }, s: { creta: ['312 + 145 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Câți copii au venit în total, în cele două zile? În total înseamnă că adunăm ambele zile: trei sute doisprezece plus patru sute cincizeci și șapte.', s: { creta: ['312 + 145 = 457', 'în total: 312 + 457 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Doi plus șapte fac nouă, unu plus cinci fac șase, trei plus patru fac șapte. În total, șapte sute șaizeci și nouă de copii!', s: { creta: ['312 + 145 = 457', '!312 + 457 = 769'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'În coloană putem aduna și trei numere. O sută doi plus două sute treizeci plus trei sute patruzeci și cinci: în fiecare coloană adunăm câte trei cifre, tot de la unități.', s: { obiecte: [], creta: ['102 + 230 + 345 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '102 + 230 + 345 = ?', rostit: 'O sută doi plus două sute treizeci plus trei sute patruzeci și cinci. Cât fac?', var: [677, 667, 577], corect: 677, bine: 'Super! Unitățile: doi, zero și cinci fac șapte. Zecile: zero, trei și patru fac șapte. Sutele: unu, doi și trei fac șase. Șase sute șaptezeci și șapte.', rau: 'Adunăm câte trei cifre pe coloană. Unitățile: doi plus zero plus cinci fac șapte. Zecile: zero plus trei plus patru fac șapte. Sutele: unu plus doi plus trei fac șase.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea în coloană', randuri: ['Termenii adunați dau suma.', 'Unitățile sub unități, zecile sub zeci, sutele sub sute.', 'Începem cu unitățile, apoi zecile, apoi sutele.', 'Zero se scrie și el: 640 + 350 = 990.', 'Proba: 889 − 326 = 563.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie fiecare cifră la locul ei. Adună întâi unitățile, apoi zecile, apoi sutele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('123 + 456 = ?', 'O sută douăzeci și trei plus patru sute cincizeci și șase. Cât fac?', 579, [569, 589]),
    b('340 + 210 = ?', 'Trei sute patruzeci plus două sute zece. Cât fac?', 550, [540, 560]),
    b('602 + 75 = ?', 'Șase sute doi plus șaptezeci și cinci. Cât fac?', 677, [1352, 627], 'Șaptezeci și cinci are doar zeci și unități. Așază-l la dreapta.'),
    // mediu
    e('415 + 384 = ?', 'Patru sute cincisprezece plus trei sute optzeci și patru. Cât fac?', 799, [789, 699]),
    e('800 + 97 = ?', 'Opt sute plus nouăzeci și șapte. Cât fac?', 897, [887, 970]),
    e('🎒 Un rucsac costă 215 lei. Pantofii costă cu 132 de lei mai mult. Cât costă pantofii?', 'Un rucsac costă două sute cincisprezece lei. Pantofii costă cu o sută treizeci și doi de lei mai mult. Cât costă pantofii?', 347, [83, 337], 'Cu mai mult înseamnă că aduni.'),
    // de gândire
    e('211 + 342 + 135 = ?', 'Două sute unsprezece plus trei sute patruzeci și doi plus o sută treizeci și cinci. Cât fac?', 688, [678, 588], 'Adună câte trei cifre în fiecare coloană.'),
    e('2▢5 + 514 = 789. Ce cifră lipsește?', 'Un număr care începe cu doi și se termină cu cinci, plus cinci sute paisprezece, egal șapte sute optzeci și nouă. Ce cifră are la zeci?', 7, [8, 6], 'Uită-te la coloana zecilor: ce cifră plus unu fac opt?'),
  ];
}
