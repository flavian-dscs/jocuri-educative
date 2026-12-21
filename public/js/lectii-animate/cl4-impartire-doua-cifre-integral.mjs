// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre împărțirea numerelor mai mici de 1 000 000 la un număr
// de două cifre, cu rest zero sau diferit de zero – ce știm deja (termenii, restul mai mic decât împărțitorul, proba, împărțirea
// la 10, 100, 1 000); împărțitorul cu zeci întregi (tăiem câte un zero); ghicirea câtului (acoperim unitățile, rotunjim
// împărțitorul la zeci), micșorarea și mărirea câtului, cifra câtului cel mult 9; împărțirea scrisă pas cu pas și proba; primul
// grup de două sau trei cifre și numărul cifrelor câtului; zero la cât, împărțirea cu rest și proba ei; capcane (primul grup prea
// mic, zeroul uitat, estimarea rezultatului); probleme. Programa: împărțirea numerelor mai mici de 1 000 000 la un număr de cel
// mult două cifre (cu rest zero sau diferit de zero). Variantele De bază și Completă: cl4-impartire-doua-cifre(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-doua-cifre-integral', baza: 'cl4-impartire-doua-cifre', titlu: 'Împărțirea la un număr de două cifre', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Împărțitorul cu zeci întregi', 'Ghicim câtul', 'Împărțirea în scris', 'Câte cifre are câtul', 'Zero la cât și restul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// (aceeași așezare ca în cl4-impartire-doua-cifre-complet)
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
const AMINTIRI = [
  { k: 'a1', w: 'deîmpărțit : împărțitor = cât, rest', box: true, bg: '#fffbea', m: 24, x: 312, y: 90 },
  { k: 'a2', w: 'restul: mai mic decât împărțitorul', box: true, bg: '#fecaca', m: 24, x: 312, y: 170 },
  { k: 'a3', w: 'proba: cât × împărțitor + rest', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre împărțirea la un număr de două cifre: cum ghicim câtul, cum îl verificăm, cum scriem împărțirea, cu rest sau fără, și ce capcane ne așteaptă.', s: { obiecte: [{ k: 'ic', e: '➗', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Tabla înmulțirii o știu până la zece. Dar tabla lui douăzeci și patru nu o știe nimeni pe de rost!' },
  { c: 'B', poza: 'bucuros', t: 'Nici nu e nevoie. Fiecare cifră a câtului o ghicim cu un truc, apoi o verificăm prin înmulțire. Întâi, ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Termenii, restul și proba rămân la fel ca la împărțirea la o cifră. Restul este mai mic decât împărțitorul, iar proba este câtul ori împărțitorul, plus restul.', s: { obiecte: AMINTIRI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne amintim și împărțirea la zece, la o sută și la o mie, când deîmpărțitul are zerouri la sfârșit. Tăiem atâtea zerouri câte are împărțitorul.', s: { obiecte: [], creta: ['4 500 : 10 = 450', '4 500 : 100 = 45', '27 000 : 1 000 = 27'], cretaY: 100 } },
  { c: 'B', q: { text: '36 000 : 100 = ?', rostit: 'Treizeci și șase de mii împărțit la o sută. Cât fac?', var: [360, '3 600', 36], corect: 360, bine: 'Bravo! O sută are două zerouri, deci tăiem două zerouri: trei sute șaizeci.', rau: 'Împărțitorul o sută are două zerouri. Tăiem două zerouri din treizeci și șase de mii și rămâne trei sute șaizeci.' }, s: { creta: ['36 000 : 100 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cel mai mare rest la împărțirea la 25 este…', rostit: 'Care este cel mai mare rest posibil la împărțirea la douăzeci și cinci?', var: [24, 25, 9], corect: 24, bine: 'Corect! Restul este mai mic decât împărțitorul, deci cel mult douăzeci și patru.', rau: 'Restul trebuie să fie mai mic decât douăzeci și cinci. Cel mai mare rest posibil este douăzeci și patru.' }, s: { creta: [] } },

  // Împărțitorul cu zeci întregi
  { cap: 2, c: 'B', poza: 'arata', t: 'Cazul cel mai ușor: împărțitorul are zeci întregi. Opt sute patruzeci împărțit la douăzeci. Tăiem câte un zero la amândouă numerele și rămâne optzeci și patru împărțit la doi, adică patruzeci și doi.', s: { creta: ['840 : 20', '= 84 : 2', '!= 42'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'Și am voie să tai zerouri așa, la amândouă?' },
  { c: 'B', poza: 'arata', t: 'Da, pentru că am împărțit ambele numere la zece, iar câtul rămâne același. Tăiem același număr de zerouri de la sfârșitul ambelor numere, cât timp amândouă mai au zerouri. Șapte mii două sute împărțit la trei sute devine șaptezeci și doi împărțit la trei.', s: { creta: ['7 200 : 300', '= 72 : 3', '!= 24'], cretaY: 100 } },
  { c: 'B', q: { text: '5 600 : 70 = ?', rostit: 'Cinci mii șase sute împărțit la șaptezeci. Cât fac?', var: [80, 8, 800], corect: 80, bine: 'Bravo! Tăiem câte un zero: cinci sute șaizeci împărțit la șapte egal optzeci.', rau: 'Tăiem câte un zero la amândouă: cinci sute șaizeci împărțit la șapte. Cincizeci și șase la șapte fac opt, iar zeroul coborât dă zero: optzeci.' }, s: { creta: ['5 600 : 70 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '9 600 : 300 = ?', rostit: 'Nouă mii șase sute împărțit la trei sute. Cât fac?', var: [32, 320, 3], corect: 32, bine: 'Corect! Tăiem câte două zerouri: nouăzeci și șase împărțit la trei egal treizeci și doi.', rau: 'Trei sute are două zerouri, deci tăiem câte două zerouri la amândouă numerele: nouăzeci și șase împărțit la trei egal treizeci și doi.' }, s: { creta: ['9 600 : 300 = ?'], cretaY: 150 } },

  // Ghicim câtul
  { cap: 3, c: 'B', poza: 'arata', t: 'Primul truc: acoperim cifra unităților la amândouă numerele. La o sută treizeci și opt împărțit la douăzeci și trei rămân treisprezece și doi. Treisprezece împărțit la doi, cam șase. Verificăm: douăzeci și trei ori șase egal exact o sută treizeci și opt.', s: { creta: ['138 : 23 = ?', '13 : 2 → cam 6', '23 × 6 = 138 ✔', '!138 : 23 = 6'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Uneori cifra ghicită e prea mare. La o sută cincizeci și șase împărțit la douăzeci și șase, cincisprezece împărțit la doi dă cam șapte. Dar douăzeci și șase ori șapte fac o sută optzeci și doi, prea mult. Micșorăm la șase: exact o sută cincizeci și șase.', s: { creta: ['156 : 26 = ?', '15 : 2 → cam 7', '26 × 7 = 182: prea mult!', '!26 × 6 = 156 ✔'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: rotunjim împărțitorul la zeci. La o sută cincizeci și doi împărțit la nouăsprezece, ne gândim la douăzeci și încercăm șapte. Nouăsprezece ori șapte fac o sută treizeci și trei. Rămân nouăsprezece, cât împărțitorul, deci mărim la opt.', s: { creta: ['152 : 19 = ?', '19 → cam 20 → încercăm 7', '19 × 7 = 133; 152 − 133 = 19: mai încape!', '!19 × 8 = 152 ✔'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Ține minte două reguli. Dacă produsul iese mai mare decât numărul, micșorăm câtul cu unu. Dacă ce rămâne este egal cu împărțitorul sau mai mare, mărim câtul cu unu.', s: { obiecte: [{ k: 'r1', w: 'produsul prea mare → micșorăm', box: true, bg: '#fecaca', m: 24, x: 312, y: 120 }, { k: 'r2', w: 'restul prea mare → mărim', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 200 }], creta: [] } },
  { c: 'B', q: { text: '200 : 34. Încercăm 6: 34 × 6 = 204. Ce facem?', rostit: 'Două sute împărțit la treizeci și patru. Încercăm șase: treizeci și patru ori șase fac două sute patru. Ce facem?', var: ['micșorăm la 5', 'mărim la 7', 'păstrăm 6'], corect: 'micșorăm la 5', bine: 'Bravo! Două sute patru e mai mult decât două sute, deci micșorăm. Treizeci și patru ori cinci fac o sută șaptezeci, rest treizeci.', rau: 'Produsul, două sute patru, a trecut de două sute. Când produsul e prea mare, micșorăm câtul: cinci, rest treizeci.' }, s: { obiecte: [], creta: ['200 : 34 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '228 : 57 = ?', rostit: 'Două sute douăzeci și opt împărțit la cincizeci și șapte. Cât fac?', var: [4, 5, 3], corect: 4, bine: 'Corect! Rotunjim cincizeci și șapte la șaizeci: cam patru. Cincizeci și șapte ori patru fac exact două sute douăzeci și opt.', rau: 'Cincizeci și șapte e cam șaizeci, iar două sute patruzeci împărțit la șaizeci fac patru. Verificăm: cincizeci și șapte ori patru egal două sute douăzeci și opt.' }, s: { creta: ['228 : 57 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'Încă ceva: la fiecare pas scriem la cât o singură cifră, deci cel mult nouă. Chiar dacă trucul ne dă zece sau unsprezece, încercăm nouă.' },

  // Împărțirea în scris
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un număr mare, în scris: opt mii nouă sute șaptezeci și șase împărțit la douăzeci și patru. Opt e mai mic decât douăzeci și patru, deci începem cu optzeci și nouă.', s: { obiecte: [scris(8976, 24, 0), nota('n0', 'începem cu 89', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Opt împărțit la doi dă patru, dar douăzeci și patru ori patru fac nouăzeci și șase, prea mult. Luăm trei: șaptezeci și doi. Rămân șaptesprezece, mai puțin decât douăzeci și patru. Coborâm șapte: o sută șaptezeci și șapte.', s: { obiecte: [scris(8976, 24, 1), nota('n1', '89 : 24 = 3 rest 17', 110)] } },
  { c: 'B', q: { text: '177 : 24 = ?', rostit: 'O sută șaptezeci și șapte împărțit la douăzeci și patru. Ce cifră scriem la cât?', var: [7, 8, 6], corect: 7, bine: 'Bravo! Douăzeci și patru ori șapte fac o sută șaizeci și opt, rest nouă. Opt ar da o sută nouăzeci și doi, prea mult.', rau: 'Șaptesprezece împărțit la doi dă cam opt, dar douăzeci și patru ori opt fac o sută nouăzeci și doi, prea mult. Micșorăm la șapte: o sută șaizeci și opt, rest nouă.' } },
  { c: 'B', poza: 'bucuros', t: 'Rămân nouă. Coborâm șase: nouăzeci și șase. Douăzeci și patru ori patru fac exact nouăzeci și șase, rest zero. Câtul este trei sute șaptezeci și patru.', s: { obiecte: [scris(8976, 24), nota('n1', '89 : 24 = 3 rest 17', 110), nota('n2', '177 : 24 = 7 rest 9', 170), nota('n3', '96 : 24 = 4 rest 0', 230)] } },
  { c: 'B', poza: 'arata', t: 'Proba: trei sute șaptezeci și patru ori douăzeci și patru egal opt mii nouă sute șaptezeci și șase. Am obținut deîmpărțitul, deci împărțirea este corectă.', s: { obiecte: [], creta: ['8 976 : 24 = 374', 'proba: 374 × 24 = 8 976 ✔'], cretaY: 120 } },

  // Câte cifre are câtul
  { cap: 5, c: 'B', poza: 'arata', t: 'Primul grup poate avea două sau trei cifre. La o mie cinci sute doisprezece împărțit la cincizeci și șase, nici unu, nici cincisprezece nu ajung. Începem cu o sută cincizeci și unu.', s: { obiecte: [scris(1512, 56, 0), nota('m0', 'începem cu 151', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O sută cincizeci și unu împărțit la cincizeci și șase egal doi, rest treizeci și nouă. Coborâm doi: trei sute nouăzeci și doi, care se împarte exact, de șapte ori. Câtul este douăzeci și șapte.', s: { obiecte: [scris(1512, 56), nota('m1', '151 : 56 = 2 rest 39', 110), nota('m2', '392 : 56 = 7 rest 0', 170)] } },
  { c: 'B', poza: 'arata', t: 'Regula: primul grup dă prima cifră a câtului, iar fiecare cifră coborâtă după el mai dă una. Aici, primul grup și o singură cifră coborâtă: câtul are două cifre.', s: { obiecte: [], creta: ['1 512 : 56 → 151 + 2', '!câtul are 2 cifre'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câte cifre are câtul la 9 375 : 25?', rostit: 'Nouă mii trei sute șaptezeci și cinci împărțit la douăzeci și cinci. Câte cifre va avea câtul?', var: [3, 4, 2], corect: 3, bine: 'Bravo! Primul grup este nouăzeci și trei, apoi coborâm șapte și cinci: trei cifre. Câtul este trei sute șaptezeci și cinci.', rau: 'Primul grup este nouăzeci și trei, care dă prima cifră. Mai coborâm două cifre, șapte și cinci, deci câtul are trei cifre.' }, s: { creta: ['9 375 : 25'], cretaY: 150 } },
  { c: 'B', q: { text: 'La 2 852 : 31, cu ce număr începem?', rostit: 'La două mii opt sute cincizeci și doi împărțit la treizeci și unu, cu ce număr începem?', var: ['285', '28', '2'], corect: '285', bine: 'Corect! Douăzeci și opt e mai mic decât treizeci și unu, deci luăm trei cifre: două sute optzeci și cinci. Câtul este nouăzeci și doi.', rau: 'Doi și douăzeci și opt sunt mai mici decât treizeci și unu. Primul număr în care încape treizeci și unu este două sute optzeci și cinci.' }, s: { creta: ['2 852 : 31'], cretaY: 150 } },

  // Zero la cât și restul
  { cap: 6, c: 'B', poza: 'arata', t: 'Și aici poate apărea zero la cât. Opt mii cinci sute șaizeci și opt împărțit la patruzeci și doi. Optzeci și cinci la patruzeci și doi fac doi, rest unu. Coborâm șase: șaisprezece nu se împarte la patruzeci și doi, deci scriem zero la cât și coborâm opt.', s: { obiecte: [scris(8568, 42), nota('z1', '85 : 42 = 2 rest 1', 110), nota('z2', '16 : 42 = 0 rest 16', 170), nota('z3', '168 : 42 = 4 rest 0', 230)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O împărțire cu rest: patru mii șapte sute treizeci și unu împărțit la douăzeci și șase. Patruzeci și șapte: unu, rest douăzeci și unu. Două sute treisprezece: opt, rest cinci. Cincizeci și unu: unu, rest douăzeci și cinci. Restul e mai mic decât douăzeci și șase, deci e bine.', s: { obiecte: [scris(4731, 26), nota('r1', '47 : 26 = 1 rest 21', 110), nota('r2', '213 : 26 = 8 rest 5', 170), nota('r3', '51 : 26 = 1 rest 25', 230)] } },
  { c: 'B', poza: 'arata', t: 'Proba împărțirii cu rest: o sută optzeci și unu ori douăzeci și șase egal patru mii șapte sute șase. Plus restul, douăzeci și cinci: patru mii șapte sute treizeci și unu.', s: { obiecte: [], creta: ['4 731 : 26 = 181 rest 25', 'proba: 181 × 26 = 4 706', '4 706 + 25 = 4 731 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: '6 090 : 29 = ?', rostit: 'Șase mii nouăzeci împărțit la douăzeci și nouă. Cât fac?', var: [210, 21, 201], corect: 210, bine: 'Bravo! Șaizeci la douăzeci și nouă fac doi, rest doi. Douăzeci și nouă la douăzeci și nouă fac unu. Zero coborât dă zero la cât: două sute zece.', rau: 'Șaizeci: doi, rest doi. Coborâm nouă: douăzeci și nouă, adică unu. Coborâm zero: zero la cât. Câtul este două sute zece.' }, s: { creta: ['6 090 : 29 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '1 000 : 35 = ? rest 20', rostit: 'O mie împărțit la treizeci și cinci dă restul douăzeci. Care este câtul?', var: [28, 29, 27], corect: 28, bine: 'Corect! O sută la treizeci și cinci fac doi, rest treizeci. Trei sute la treizeci și cinci fac opt, rest douăzeci.', rau: 'O sută împărțit la treizeci și cinci: doi, rest treizeci. Coborâm zero: trei sute împărțit la treizeci și cinci egal opt, rest douăzeci. Câtul este douăzeci și opt.' }, s: { creta: ['1 000 : 35 = ? rest 20'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: primul grup prea mic. Dacă la două mii opt sute cincizeci și doi împărțit la treizeci și unu începem cu douăzeci și opt, câtul ar începe cu zero. Dar câtul nu începe niciodată cu zero! Luăm o cifră în plus.', s: { creta: ['2 852 : 31', '28 : 31 = 0 ✘', '285 : 31 = 9 ✔'], cretaY: 110 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: zeroul uitat la cât. Andrei a scris: opt mii cinci sute șaizeci și opt împărțit la patruzeci și doi egal douăzeci și patru. Facem proba.', s: { creta: ['8 568 : 42 = 24 ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Proba: 24 × 42 = ?', rostit: 'Facem proba: douăzeci și patru ori patruzeci și doi. Cât fac?', var: ['1 008', '8 568', '968'], corect: '1 008', bine: 'Corect! Proba dă doar o mie opt, departe de deîmpărțit. Andrei a uitat zeroul: câtul corect este două sute patru.', rau: 'Douăzeci și patru ori patruzeci și doi fac o mie opt, mult mai puțin decât deîmpărțitul. Andrei a uitat zeroul de la cât: corect este două sute patru.' } },
  { c: 'B', poza: 'gandeste', t: 'Un sfat bun: estimează rezultatul înainte. Patru mii șapte sute treizeci și unu împărțit la douăzeci și șase e cam cinci mii împărțit la douăzeci și cinci, adică două sute. Un cât de optsprezece sau de o mie opt sute ar fi clar greșit.', s: { creta: ['4 731 : 26 ≈ 5 000 : 25 = 200', 'rezultatul exact: 181 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Fără să calculezi exact: 3 960 : 19 dă cam…', rostit: 'Fără să calculezi exact: trei mii nouă sute șaizeci împărțit la nouăsprezece dă cam cât?', var: ['200', '20', '2 000'], corect: '200', bine: 'Bravo! Trei mii nouă sute șaizeci e aproape de patru mii, iar nouăsprezece e aproape de douăzeci. Patru mii împărțit la douăzeci fac două sute.', rau: 'Rotunjim: patru mii împărțit la douăzeci. Tăiem câte un zero: patru sute împărțit la doi egal două sute.' }, s: { creta: ['3 960 : 19 ≈ ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. Șase sute douăzeci de suporteri merg la un meci cu autocare de câte patruzeci și opt de locuri. Șase sute douăzeci împărțit la patruzeci și opt egal doisprezece, rest patruzeci și patru.', s: { obiecte: [{ k: 'bus', e: '🚌', l: 'câte 48 de locuri', m: 80, x: 312, y: 90 }], creta: ['620 : 48 = 12 rest 44'], cretaY: 220 } },
  { c: 'B', q: { text: 'De câte autocare e nevoie?', var: [13, 12, 44], corect: 13, bine: 'Bravo! Douăsprezece autocare se umplu, iar cei patruzeci și patru de suporteri rămași au nevoie de încă unul: treisprezece.', rau: 'Douăsprezece autocare duc cinci sute șaptezeci și șase de oameni. Mai rămân patruzeci și patru, care merg și ei la meci, deci e nevoie de treisprezece autocare.' } },
  { c: 'B', poza: 'arata', t: 'O fabrică are nouă mii o sută de bomboane și le pune în cutii de câte douăzeci și cinci. Câte cutii umple?', s: { obiecte: [{ k: 'bom', e: '🍬', l: 'câte 25 într-o cutie', m: 80, x: 312, y: 90 }], creta: ['9 100 : 25 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: '9 100 : 25 = ?', rostit: 'Nouă mii o sută împărțit la douăzeci și cinci. Câte cutii umple fabrica?', var: [364, 346, '3 640'], corect: 364, bine: 'Corect! Nouăzeci și unu: trei, rest șaisprezece. O sută șaizeci: șase, rest zece. O sută: patru. Trei sute șaizeci și patru de cutii.', rau: 'Nouăzeci și unu la douăzeci și cinci fac trei, rest șaisprezece. O sută șaizeci fac șase, rest zece. O sută fac patru. Câtul este trei sute șaizeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Ultima: cei douăzeci și opt de elevi ai unei clase au strâns împreună, în mod egal, două mii două sute patruzeci de lei pentru o excursie. Câți lei a dat fiecare?', s: { obiecte: [{ k: 'ban', e: '💰', l: '2 240 de lei', m: 80, x: 312, y: 90 }], creta: ['2 240 : 28 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: '2 240 : 28 = ?', rostit: 'Două mii două sute patruzeci împărțit la douăzeci și opt. Câți lei a dat fiecare elev?', var: [80, 8, 800], corect: 80, bine: 'Bravo! Două sute douăzeci și patru la douăzeci și opt fac opt. Zero coborât dă zero la cât: optzeci de lei.', rau: 'Primul grup este două sute douăzeci și patru: opt, pentru că douăzeci și opt ori opt fac două sute douăzeci și patru. Coborâm zero: zero la cât. Optzeci de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg primul grup, ghicesc fiecare cifră a câtului, o verific prin înmulțire și o corectez. Nu uit zeroul și fac mereu proba.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Împărțitorul cu zeci întregi: tăiem câte un zero la ambele numere.', 'Ghicim câtul: acoperim unitățile sau rotunjim împărțitorul.', 'Produsul prea mare: micșorăm câtul. Restul prea mare: îl mărim.', 'La fiecare pas scriem la cât o singură cifră, cel mult 9.', 'Dacă un grup nu se împarte, scriem 0 la cât.', 'Restul este mai mic decât împărțitorul.', 'Proba: câtul ori împărțitorul, plus restul, dă deîmpărțitul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Când ambele numere au zerouri la sfârșit, tăiem același număr de zerouri: 7 200 : 300 = 72 : 3 = 24.',
    'Ghicim fiecare cifră a câtului acoperind unitățile (138 : 23 → 13 : 2 ≈ 6) sau rotunjind împărțitorul la zeci.',
    'Verificăm cifra prin înmulțire: produsul prea mare → micșorăm; restul egal cu împărțitorul sau mai mare → mărim.',
    'La fiecare pas scriem la cât o singură cifră, cel mult 9.',
    'Primul grup poate avea 2 sau 3 cifre; câtul nu începe cu 0.',
    'Dacă un grup nu se împarte, scriem 0 la cât: 8 568 : 42 = 204.',
    'Restul este mai mic decât împărțitorul. Proba: 181 × 26 + 25 = 4 731.',
    'Estimăm rezultatul ca să prindem greșelile: 4 731 : 26 ≈ 5 000 : 25 = 200.',
  ],
  cuvinte: [
    { cuvant: 'a estima', sens: 'a afla cam cât va fi rezultatul, cu numere rotunjite' },
    { cuvant: 'a rotunji', sens: 'a înlocui un număr cu cel mai apropiat număr rotund (de exemplu, 19 cu 20)' },
  ],
  intrebari: [
    { q: 'Calculează: 2 016 : 36.', r: '56' },
    { q: 'Fă proba: 4 731 : 26 = 181 rest 25.', r: '181 × 26 + 25 = 4 706 + 25 = 4 731' },
    { q: 'De câte autocare de 50 de locuri e nevoie pentru 420 de copii?', r: '9 (420 : 50 = 8 rest 20)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ghicește câtul acoperind unitățile sau rotunjind împărțitorul, apoi verifică-l prin înmulțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('84 : 12 = ?', 'Optzeci și patru împărțit la doisprezece. Cât fac?', 7, [6, 8]),
    e('480 : 60 = ?', 'Patru sute optzeci împărțit la șaizeci. Cât fac?', 8, [80, 6], 'Tăiem câte un zero la amândouă numerele.'),
    e('7 200 : 900 = ?', 'Șapte mii două sute împărțit la nouă sute. Cât fac?', 8, [80, 800], 'Tăiem câte două zerouri la amândouă numerele.'),
    e('100 : 16 = ? rest 4', 'O sută împărțit la șaisprezece dă restul patru. Care este câtul?', 6, [5, 7], 'Șaisprezece ori șase egal nouăzeci și șase. Cât mai e până la o sută?'),
    e('Cel mai mare rest la împărțirea la 48 este…', 'Care este cel mai mare rest posibil la împărțirea la patruzeci și opt?', 47, [48, 8], 'Restul este mai mic decât împărțitorul.'),
    // mediu
    e('987 : 21 = ?', 'Nouă sute optzeci și șapte împărțit la douăzeci și unu. Cât fac?', 47, [46, 407], 'Începe cu nouăzeci și opt, apoi coboară cifra șapte.'),
    e('3 000 : 25 = ?', 'Trei mii împărțit la douăzeci și cinci. Cât fac?', 120, [12, '1 200'], 'Patru de douăzeci și cinci fac o sută. Câte sute sunt în trei mii?'),
    e('Câte cifre are câtul la 4 284 : 68?', 'Patru mii două sute optzeci și patru împărțit la șaizeci și opt. Câte cifre are câtul?', 2, [3, 4], 'Patruzeci și doi e mai mic decât șaizeci și opt, deci primul grup are trei cifre.'),
    e('5 000 : 48 = ? rest 8', 'Cinci mii împărțit la patruzeci și opt dă restul opt. Care este câtul?', 104, [14, 105], 'După cincizeci coborâm zero: douăzeci nu se împarte la patruzeci și opt, deci scriem zero la cât.'),
    e('? : 32 = 15 rest 7', 'Un număr împărțit la treizeci și doi dă cincisprezece, rest șapte. Care este numărul?', 487, [480, 472], 'Deîmpărțitul este câtul ori împărțitorul, plus restul.'),
    // de gândire
    e('🍪 2 000 de biscuiți, câte 24 într-o cutie. Câte cutii se umplu?', 'Două mii de biscuiți se pun în cutii de câte douăzeci și patru. Câte cutii se umplu?', 83, [84, 8], 'Două mii împărțit la douăzeci și patru egal optzeci și trei, rest opt. Cutia cu rest nu e plină.'),
    e('🚌 400 de elevi merg cu autocare de 45 de locuri. De câte autocare e nevoie?', 'Patru sute de elevi merg în excursie cu autocare de câte patruzeci și cinci de locuri. De câte autocare e nevoie?', 9, [8, 40], 'Patru sute împărțit la patruzeci și cinci egal opt, rest patruzeci. Și cei patruzeci rămași au nevoie de loc.'),
    e('24 × ? = 9 600', 'Douăzeci și patru ori un număr egal nouă mii șase sute. Care este numărul?', 400, [40, '4 000'], 'Factorul necunoscut îl afli prin împărțire: nouă mii șase sute împărțit la douăzeci și patru.'),
    e('505 050 : 50 = ?', 'Cinci sute cinci mii cincizeci împărțit la cincizeci. Cât fac?', '10 101', ['1 011', '10 110'], 'Tăiem câte un zero: cincizeci de mii cinci sute cinci împărțit la cinci. La fiecare zero coborât scriem zero la cât.'),
  ];
}
