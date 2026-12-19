// Matematică, clasa a IV-a (varianta Completă): Împărțirea la un număr de două cifre, pe larg: împărțitorul cu zeci întregi
// (tăiem câte un zero), două trucuri pentru ghicirea câtului (acoperim unitățile, rotunjim împărțitorul la zeci), micșorarea
// și mărirea câtului, o cifră a câtului e cel mult nouă, împărțirea scrisă cu rest zero și cu rest, proba; capcanele (prima parte
// prea mică, zeroul uitat la cât) și probleme (autocare, ouă în cofraje). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-doua-cifre-complet', baza: 'cl4-impartire-doua-cifre', titlu: 'Împărțirea la un număr de două cifre', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// împărțirea scrisă, ca în caiet: deîmpărțitul și împărțitorul sus, iar dedesubt scăderile, pas cu pas.
// `pasi` = câți pași arătăm (câtul crește odată cu ei); la sfârșit, restul e verde.
const FONT = 'font-family="DejaVu Sans Mono,Courier New,monospace" font-weight="700"';
const scris = (D, d, pasi = 99, { k = 'scris', x = null, y = null } = {}) => {
  const cif = String(D).split('').map(Number), n = cif.length;
  let i = 0, cur = cif[0];
  while (cur < d && i < n - 1) cur = cur * 10 + cif[++i];
  const et = [];
  for (;;) {
    const q = Math.floor(cur / d), e = { cur, p: q * d, r: cur - q * d, i, cat: String(q) };
    et.push(e);
    if (i === n - 1) break;
    let j = i + 1, nx = e.r * 10 + cif[j];
    while (nx < d && j < n - 1) { e.cat += '0'; nx = nx * 10 + cif[++j]; }
    if (nx < d) { e.cat += '0'; e.rest = nx; e.j = j; break; }
    e.j = j; e.nx = nx; cur = nx; i = j;
  }
  const arat = et.slice(0, pasi), gata = arat.length === et.length;
  const CW = 26, RH = 42, X0 = 34, cx = (c) => X0 + c * CW + CW / 2;
  const H = (1 + 2 * arat.length) * RH + 14, W = X0 + n * CW + 22 + `: ${d} = ${et.map((e) => e.cat).join('')}`.length * 21;
  const T = (txt, c, yy, fill) => String(txt).split('').map((ch, m, a) => `<text x="${cx(c - a.length + 1 + m)}" y="${yy}" font-size="34" ${FONT} fill="${fill}" text-anchor="middle">${ch}</text>`).join('');
  let s = T(D, n - 1, RH - 6, '#fff') + `<text x="${X0 + n * CW + 10}" y="${RH - 6}" font-size="34" ${FONT} fill="#fde68a">: ${d} = ${arat.map((e) => e.cat).join('')}</text>`;
  arat.forEach((e, m) => {
    const col = m === arat.length - 1 ? '#fde68a' : '#fff', y1 = RH * (2 + 2 * m) - 6, y2 = y1 + RH, lat = Math.max(String(e.p).length, String(e.cur).length);
    s += T(e.p, e.i, y1, col) + `<text x="${cx(e.i - lat)}" y="${y1}" font-size="34" ${FONT} fill="${col}" text-anchor="middle">−</text>`;
    s += `<rect x="${cx(e.i - lat) - CW / 2}" y="${y1 + 9}" width="${(lat + 1) * CW}" height="3" rx="1.5" fill="${col}"/>`;
    const fin = e.nx == null;
    s += T(fin ? (e.rest ?? e.r) : e.nx, fin ? (e.j ?? e.i) : e.j, y2, fin && gata ? '#86efac' : col);
    if (fin && gata) s += `<text x="${X0 + n * CW + 10}" y="${y2}" font-size="24" font-family="Arial,sans-serif" font-weight="700" fill="#86efac">← restul</text>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${s}</svg>`;
  return { k, img: `data:image/svg+xml,${encodeURIComponent(svg)}`, m: W, h: H, x: x ?? Math.round(6 + W / 2), y: y ?? Math.round(8 + H / 2) };
};
// o casetă cu explicația, în dreapta împărțirii scrise
const nota = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 20, x: 500, y, ...alt });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg împărțirea la un număr de două cifre: cum ghicim câtul, cum îl verificăm, cum scriem împărțirea și ce capcane ne așteaptă.' },
  { c: 'C', poza: 'gandeste', t: 'La o cifră împart cu tabla înmulțirii și știu ce e restul. Ce se schimbă când împărțitorul are două cifre?' },
  { c: 'B', poza: 'arata', t: 'Termenii, restul și proba rămân la fel. Se schimbă doar felul în care găsim fiecare cifră a câtului: o ghicim, apoi o verificăm prin înmulțire.', s: { obiecte: [], obiecte: [{ k: 'a1', w: 'deîmpărțit : împărțitor = cât, rest', box: true, bg: '#fffbea', m: 24, x: 312, y: 90 }, { k: 'a2', w: 'restul: mai mic decât împărțitorul', box: true, bg: '#fecaca', m: 24, x: 312, y: 170 }, { k: 'a3', w: 'proba: cât × împărțitor + rest', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem cu un caz ușor: împărțitorul are zeci întregi. Opt sute patruzeci împărțit la douăzeci. Tăiem câte un zero la amândouă numerele și rămâne optzeci și patru împărțit la doi, adică patruzeci și doi.', s: { obiecte: [], creta: ['840 : 20 → 84 : 2', '!84 : 2 = 42'], cretaY: 130 } },
  { c: 'B', q: { text: '360 : 40 = ?', rostit: 'Trei sute șaizeci împărțit la patruzeci. Cât fac?', var: [9, 90, 8], corect: 9, bine: 'Bravo! Tăiem câte un zero: treizeci și șase împărțit la patru egal nouă.', rau: 'Tăiem câte un zero la amândouă: treizeci și șase împărțit la patru egal nouă. Proba: nouă ori patruzeci egal trei sute șaizeci.' }, s: { creta: ['360 : 40 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul truc pentru ghicit câtul: rotunjim împărțitorul la zeci. Pentru optzeci și cinci împărțit la șaptesprezece, ne gândim la douăzeci. Optzeci împărțit la douăzeci egal patru, deci încercăm patru.', s: { creta: ['85 : 17 = ?', '17 → cam 20', '80 : 20 = 4 → încercăm 4'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Verificăm: șaptesprezece ori patru egal șaizeci și opt, iar optzeci și cinci minus șaizeci și opt egal șaptesprezece. Rămâne cât împărțitorul, deci mai încape o dată! Mărim câtul: șaptesprezece ori cinci egal optzeci și cinci.', s: { creta: ['17 × 4 = 68', '85 − 68 = 17: mai încape!', '!85 : 17 = 5'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: acoperim cifra unităților la amândouă. Pentru două sute douăzeci și doi împărțit la treizeci și șapte, rămân douăzeci și doi și trei. Douăzeci și doi împărțit la trei, cam șapte.', s: { creta: ['222 : 37 = ?', '22 : 3 → cam 7'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Verificăm: treizeci și șapte ori șapte egal două sute cincizeci și nouă, mai mult decât două sute douăzeci și doi. Micșorăm: treizeci și șapte ori șase egal exact două sute douăzeci și doi.', s: { creta: ['37 × 7 = 259: prea mult!', '37 × 6 = 222 ✓', '!222 : 37 = 6'], cretaY: 90 } },
  { c: 'B', q: { text: '195 : 39. Rotunjim 39 la 40. Ce cât încercăm?', rostit: 'O sută nouăzeci și cinci împărțit la treizeci și nouă. Rotunjim treizeci și nouă la patruzeci. Ce cât încercăm?', var: [5, 4, 6], corect: 5, bine: 'Corect! Două sute împărțit la patruzeci egal cinci, iar treizeci și nouă ori cinci fac exact o sută nouăzeci și cinci.', rau: 'Gândim cu patruzeci: cam două sute împărțit la patruzeci egal cinci. Verificăm: treizeci și nouă ori cinci egal o sută nouăzeci și cinci. Se potrivește!' }, s: { creta: ['195 : 39 = ?', '39 → cam 40'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Acum un număr mare, în scris: șapte mii cinci sute optzeci și nouă împărțit la douăzeci și trei. Șapte e prea mic, deci începem cu șaptezeci și cinci.', s: { obiecte: [scris(7589, 23, 0), nota('n0', 'începem cu 75', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șapte împărțit la doi, cam trei. Douăzeci și trei ori trei egal șaizeci și nouă. Rămân șase. Coborâm opt: șaizeci și opt.', s: { obiecte: [scris(7589, 23, 1), nota('n1', '75 : 23 = 3 rest 6', 110)] } },
  { c: 'B', poza: 'arata', t: 'Șase împărțit la doi dă trei, dar șaizeci și nouă e mai mult decât șaizeci și opt. Micșorăm la doi: patruzeci și șase. Rămân douăzeci și doi, mai puțin decât douăzeci și trei. Coborâm nouă: două sute douăzeci și nouă.', s: { obiecte: [scris(7589, 23, 2), nota('n1', '75 : 23 = 3 rest 6', 110), nota('n2', '68 : 23 = 2 rest 22', 170)] } },
  { c: 'B', q: { text: 'Ultimul pas: 229 : 23 = ?', rostit: 'Ultimul pas: două sute douăzeci și nouă împărțit la douăzeci și trei. Ce cifră scriem la cât?', var: [9, 10, 8], corect: 9, bine: 'Bravo! Douăzeci și doi împărțit la doi ar da unsprezece, dar o cifră a câtului este cel mult nouă. Nouă ori douăzeci și trei egal două sute șapte, rest douăzeci și doi.', rau: 'La fiecare pas scriem o singură cifră la cât, deci cel mult nouă. Nouă ori douăzeci și trei egal două sute șapte, iar restul este douăzeci și doi.' } },
  { c: 'B', poza: 'bucuros', t: 'Câtul este trei sute douăzeci și nouă, iar restul douăzeci și doi. Restul e mai mic decât douăzeci și trei, deci e bine.', s: { obiecte: [scris(7589, 23), nota('n1', '75 : 23 = 3 rest 6', 110), nota('n2', '68 : 23 = 2 rest 22', 170), nota('n3', '229 : 23 = 9 rest 22', 230)], creta: ['7 589 : 23 = 329 rest 22'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Proba: trei sute douăzeci și nouă ori douăzeci și trei egal șapte mii cinci sute șaizeci și șapte. Plus restul, douăzeci și doi: șapte mii cinci sute optzeci și nouă. Am obținut deîmpărțitul!', s: { obiecte: [], creta: ['proba:', '329 × 23 = 7 567', '7 567 + 22 = 7 589 ✓'], cretaY: 100 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum împarte tu, iar eu te urmăresc: nouă mii opt sute șaptezeci împărțit la patruzeci și doi. Spune-mi fiecare pas.', s: { obiecte: [scris(9870, 42, 0)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Încep cu nouăzeci și opt. Nouă împărțit la patru, cam doi. Patruzeci și doi ori doi egal optzeci și patru, rămân paisprezece. Cobor șapte: o sută patruzeci și șapte.', s: { obiecte: [scris(9870, 42, 1)] } },
  { c: 'B', q: { text: '147 : 42 = ?', rostit: 'O sută patruzeci și șapte împărțit la patruzeci și doi. Ce cifră scrii la cât?', var: [3, 4, 2], corect: 3, bine: 'Corect! Patruzeci și doi ori trei egal o sută douăzeci și șase, rest douăzeci și unu. Patru ar da o sută șaizeci și opt, prea mult.', rau: 'Paisprezece împărțit la patru, cam trei. Patruzeci și doi ori trei egal o sută douăzeci și șase, iar rămân douăzeci și unu, mai puțin decât patruzeci și doi.' } },
  { c: 'C', poza: 'bucuros', t: 'Cobor zero: două sute zece. Douăzeci și unu împărțit la patru, cam cinci. Patruzeci și doi ori cinci egal două sute zece, rest zero. Câtul este două sute treizeci și cinci!', s: { obiecte: [scris(9870, 42), nota('p1', '235 × 42 = 9 870 ✓', 150)] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și ai făcut și proba: două sute treizeci și cinci ori patruzeci și doi egal nouă mii opt sute șaptezeci. Împărțirea este exactă.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prima parte prea mică. La o mie cinci sute doisprezece împărțit la cincizeci și șase, mulți încep cu cincisprezece. Dar cincizeci și șase nu încape în cincisprezece!', s: { obiecte: [scris(1512, 56, 0)], creta: [] } },
  { c: 'B', q: { text: 'La 1 512 : 56, cu ce număr începem?', rostit: 'La o mie cinci sute doisprezece împărțit la cincizeci și șase, cu ce număr începem?', var: ['151', '15', '1 512'], corect: '151', bine: 'Corect! O sută cincizeci și unu este primul număr în care încape cincizeci și șase. Împărțirea dă douăzeci și șapte.', rau: 'Unu și cincisprezece sunt mai mici decât cincizeci și șase. Începem cu o sută cincizeci și unu, primul număr în care încape împărțitorul.' } },
  { c: 'B', poza: 'arata', t: 'Așa iese împărțirea: o sută cincizeci și unu împărțit la cincizeci și șase egal doi, rest treizeci și nouă. Coborâm doi: trei sute nouăzeci și doi, care se împarte exact la cincizeci și șase, de șapte ori.', s: { obiecte: [scris(1512, 56), nota('m1', '151 : 56 = 2 rest 39', 110), nota('m2', '392 : 56 = 7 rest 0', 170)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zeroul uitat la cât. Șase mii trei sute douăzeci și patru împărțit la treizeci și unu. După șaizeci și trei rămâne unu. Coborâm doi: doisprezece nu se împarte la treizeci și unu, deci scriem zero la cât și coborâm și patru.', s: { obiecte: [scris(6324, 31), nota('z1', '63 : 31 = 2 rest 1', 110), nota('z2', '12 : 31 = 0 rest 12', 170), nota('z3', '124 : 31 = 4 rest 0', 230)] } },
  { c: 'B', q: { text: 'Andrei a scris 6 324 : 31 = 24. Proba: 24 × 31 = ?', rostit: 'Andrei a scris: șase mii trei sute douăzeci și patru împărțit la treizeci și unu egal douăzeci și patru. Facem proba: douăzeci și patru ori treizeci și unu. Cât fac?', var: ['744', '6 324', '724'], corect: '744', bine: 'Corect! Proba dă doar șapte sute patruzeci și patru, deci Andrei a uitat zeroul. Câtul corect este două sute patru.', rau: 'Douăzeci și patru ori treizeci și unu egal șapte sute patruzeci și patru, mult mai puțin decât deîmpărțitul. Andrei a uitat zeroul de la cât: corect este două sute patru.' } },
  { c: 'B', poza: 'arata', t: 'Un sfat bun: estimează dinainte câte cifre are câtul. Primul număr, șaizeci și trei, dă prima cifră. Fiecare cifră coborâtă mai dă una: pentru doi și pentru patru. Deci câtul are trei cifre, nu două.', s: { obiecte: [], creta: ['63 → prima cifră', '2 și 4 → încă două', '!câtul are 3 cifre'], cretaY: 110 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Școala noastră duce șapte sute cincizeci de elevi la teatru, cu autocare de câte patruzeci și cinci de locuri. Șapte sute cincizeci împărțit la patruzeci și cinci egal șaisprezece, rest treizeci.', s: { obiecte: [{ k: 'bus', e: '🚌', l: 'câte 45 de locuri', m: 80, x: 312, y: 90 }], creta: ['750 : 45 = 16 rest 30'], cretaY: 220 } },
  { c: 'B', q: { text: 'De câte autocare e nevoie?', rostit: null, var: [17, 16, 30], corect: 17, bine: 'Bravo! Șaisprezece autocare se umplu, iar cei treizeci de elevi rămași au nevoie de încă unul: șaptesprezece.', rau: 'Șaisprezece autocare duc șapte sute douăzeci de elevi. Mai rămân treizeci, care merg și ei la teatru, deci e nevoie de șaptesprezece autocare.' } },
  { c: 'B', q: { text: '🥚 O fermă are 12 480 de ouă, în cofraje de câte 30. Câte cofraje se umplu?', rostit: 'O fermă are douăsprezece mii patru sute optzeci de ouă și le pune în cofraje de câte treizeci. Câte cofraje se umplu?', var: ['416', '4 160', '41'], corect: '416', bine: 'Corect! Tăiem câte un zero: o mie două sute patruzeci și opt împărțit la trei egal patru sute șaisprezece cofraje.', rau: 'Tăiem câte un zero la amândouă: o mie două sute patruzeci și opt împărțit la trei egal patru sute șaisprezece. Proba: patru sute șaisprezece ori treizeci egal douăsprezece mii patru sute optzeci.' }, s: { obiecte: [{ k: 'oua', e: '🥚', l: 'cofraje de câte 30', m: 80, x: 312, y: 90 }], creta: ['12 480 : 30 → 1 248 : 3'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ghicesc fiecare cifră a câtului, o verific prin înmulțire și o micșorez sau o măresc. Nu uit zeroul și fac mereu proba.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce știm despre împărțirea la un număr de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțim la un număr de două cifre', randuri: ['Ghicim câtul: acoperim unitățile sau rotunjim împărțitorul la zeci.', 'Produsul prea mare: micșorăm. Restul prea mare: mărim.', 'La fiecare pas scriem la cât o cifră, cel mult 9.', 'Dacă nu se împarte, scriem 0 la cât: 6 324 : 31 = 204.', 'Proba: 329 × 23 + 22 = 7 589.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ghicește câtul acoperind unitățile sau rotunjind împărțitorul, apoi verifică-l prin înmulțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('84 : 12 = ?', 'Optzeci și patru împărțit la doisprezece. Cât fac?', 7, [6, 8]),
    b('480 : 60 = ?', 'Patru sute optzeci împărțit la șaizeci. Cât fac?', 8, [80, 6], 'Tăiem câte un zero la amândouă numerele.'),
    b('100 : 16 = ? rest 4', 'O sută împărțit la șaisprezece dă restul patru. Care este câtul?', 6, [5, 7], 'Șaisprezece ori șase egal nouăzeci și șase. Cât mai e până la o sută?'),
    // mediu
    e('987 : 21 = ?', 'Nouă sute optzeci și șapte împărțit la douăzeci și unu. Cât fac?', 47, [46, 407], 'Începe cu nouăzeci și opt, apoi coboară cifra șapte.'),
    e('3 000 : 25 = ?', 'Trei mii împărțit la douăzeci și cinci. Cât fac?', '120', ['12', '1 200'], 'Patru de douăzeci și cinci fac o sută. Câte sute sunt în trei mii?'),
    e('5 000 : 48 = ? rest 8', 'Cinci mii împărțit la patruzeci și opt dă restul opt. Care este câtul?', 104, [14, 105], 'După cincizeci coborâm zero: douăzeci nu se împarte la patruzeci și opt, deci scriem zero la cât.'),
    // de gândire
    e('🍬 1 000 de bomboane, câte 35 într-o pungă. Câte pungi se umplu?', 'O mie de bomboane se pun în pungi de câte treizeci și cinci. Câte pungi se umplu?', 28, [29, 20], 'O mie împărțit la treizeci și cinci egal douăzeci și opt, rest douăzeci. Punga cu rest nu e plină.'),
    e('999 999 : 99 = ?', 'Nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă împărțit la nouăzeci și nouă. Cât fac?', '10 101', ['1 111', '10 001'], 'Nouăzeci și nouă încape o dată în nouăzeci și nouă. Apoi, de fiecare dată când coborâm o cifră care nu ajunge, scriem zero la cât.'),
  ];
}
