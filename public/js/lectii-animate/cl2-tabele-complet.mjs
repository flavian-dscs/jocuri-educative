// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Tabelul, pe larg: sortăm și clasificăm obiecte
// (după formă, apoi după formă și culoare), înregistrăm numărul lor într-un tabel; elementele tabelului (titlul, capul
// tabelului, rândul, coloana, căsuța), citirea unei căsuțe, totalul pe rând și pe coloană, comparăm (cel mai mult/puțin);
// capcanele (încurcăm rândul cu coloana, sărim un număr la adunare, adunarea cu trecere peste zece); aplicații: orarul
// clasei (un tabel cu cuvinte) și căsuța ștearsă, aflată din total. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-tabele-complet', baza: 'cl2-tabele', titlu: 'Tabelul cu rânduri și coloane', icon: '🗂️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-tabele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- un tabel desenat (SVG) ----------
// antet = capul tabelului; rows = rândurile; lat = lățimea fiecărei coloane; cap = capul colorat;
// cel = [rând, coloană] colorată (rândurile de date numărate de la 1); col = coloană colorată; rand = rând colorat
const tabel = ({ antet, rows, lat, H = 50, cap = false, cel = null, col = -1, rand = -1, font = 21 }) => {
  const xs = lat.reduce((a, l) => [...a, a[a.length - 1] + l], [0]);
  const w = xs[xs.length - 1], h = (rows.length + 1) * H;
  let s = `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/><rect y="${H}" width="${lat[0]}" height="${h - H}" fill="${cap ? '#fde68a' : '#f1f5f9'}"/>`;
  if (col > 0) s += `<rect x="${xs[col]}" y="0" width="${lat[col]}" height="${h}" fill="#bbf7d0"/>`;
  if (rand > 0) s += `<rect x="0" y="${rand * H}" width="${w}" height="${H}" fill="#bfdbfe"/>`;
  if (cel) s += `<rect x="${xs[cel[1]]}" y="${cel[0] * H}" width="${lat[cel[1]]}" height="${H}" fill="#fb923c"/>`;
  const t = (j, i, v, gros) => `<text x="${xs[j] + lat[j] / 2}" y="${i * H + H / 2 + font / 3}" font-size="${font}" font-family="Arial" font-weight="${gros ? 700 : 400}" text-anchor="middle" fill="#1e293b">${v}</text>`;
  antet.forEach((a, j) => (s += t(j, 0, a, true)));
  rows.forEach((r, i) => r.forEach((v, j) => (s += t(j, i + 1, v, j === 0 || antet[j] === 'total'))));
  for (let i = 0; i <= rows.length + 1; i++) s += `<line x1="0" x2="${w}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 ? 3 : 1.5}"/>`;
  xs.forEach((x, j) => (s += `<line x1="${x}" x2="${x}" y1="0" y2="${h}" stroke="#334155" stroke-width="${j === 1 ? 3 : 1.5}"/>`));
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${s}</svg>`)}`, w, h };
};
const T = (k, opt, y = 215) => { const { img, w, h } = tabel(opt); const m = Math.min(590, w); return { k, img, x: 312, y, m, h: Math.round((m * h) / w) }; };
const titlu = (w) => ({ k: 'titlu', w, box: true, bg: '#bfdbfe', m: 22, x: 312, y: 32 });

// ---------- piesele de pe masă: cercuri și pătrate, roșii, albastre, galbene ----------
const PIESE = [['cr', '🔴', 4], ['ca', '🔵', 3], ['cg', '🟡', 2], ['pr', '🟥', 2], ['pa', '🟦', 5], ['pg', '🟨', 3]];
// amestecate: o grilă de 7 × 3 locuri, ocupate într-o ordine încurcată
const LOCURI = [3, 17, 8, 12, 0, 19, 6, 14, 10, 2, 16, 5, 20, 9, 1, 13, 18, 7, 11];
const AMESTECATE = PIESE.flatMap(([k, e, n]) => Array.from({ length: n }, (_, j) => ({ k: `${k}${j}`, e, m: 44 }))).map((o, i) => {
  const loc = LOCURI[i];
  return { ...o, x: 70 + (loc % 7) * 81 + ((loc * 13) % 21) - 10, y: 100 + Math.floor(loc / 7) * 90 + ((loc * 7) % 25) - 12 };
});
// sortate: cercurile în stânga, pătratele în dreapta, câte un rând pentru fiecare culoare
const SORTATE = [
  { k: 'gc', w: 'cercuri', box: true, m: 22, x: 150, y: 50, bg: '#fde68a' }, { k: 'gp', w: 'pătrate', box: true, m: 22, x: 450, y: 50, bg: '#fde68a' },
  ...PIESE.flatMap(([k, e, n], r) => Array.from({ length: n }, (_, j) => ({ k: `${k}${j}`, e, m: 44, x: (r < 3 ? 50 : 340) + j * 56, y: 125 + (r % 3) * 80 }))),
];
const PIESE_ANTET = ['', 'roșu', 'albastru', 'galben'];
const PIESE_RAND = [['cerc', 4, 3, 2], ['pătrat', 2, 5, 3]];
const tPiese = (opt = {}) => [titlu('Piesele de pe masă'), T('tp', { antet: PIESE_ANTET, rows: PIESE_RAND, lat: [150, 130, 130, 130], H: 64, font: 24, ...opt }, 200)];

// ---------- cărțile împrumutate de la biblioteca școlii ----------
const ZILE = ['', 'luni', 'marți', 'miercuri'];
const CARTI = [['povești', 6, 8, 5], ['poezii', 3, 2, 4], ['benzi desenate', 7, 5, 6]];
const tCarti = ({ total = null, sters = false, ...opt } = {}) => [titlu('Cărți împrumutate de la bibliotecă'), T('tb', {
  antet: total ? [...ZILE, 'total'] : ZILE,
  rows: CARTI.map((r, i) => [r[0], r[1], r[2], sters && i === 0 ? '?' : r[3], ...(total ? [total[i]] : [])]),
  lat: total ? [170, 100, 100, 110, 100] : [180, 110, 110, 120], font: 23, ...opt,
}, 190)];

// ---------- orarul (un tabel cu cuvinte) ----------
const ORAR = [['1', 'română', 'matematică', 'română'], ['2', 'matematică', 'română', 'matematică'], ['3', 'sport', 'engleză', 'muzică'], ['4', 'desen', 'muzică', 'sport']];
const tOrar = (opt = {}) => [titlu('Orarul clasei a II-a'), T('to', { antet: ['ora', 'luni', 'marți', 'miercuri'], rows: ORAR, lat: [80, 160, 160, 160], H: 54, font: 20, ...opt }, 220)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem ordine: sortăm obiecte, le numărăm și scriem totul într-un tabel. Apoi citim tabelul ca niște detectivi.' },
  { c: 'C', poza: 'gandeste', t: 'Pe masa mea sunt multe piese de joc, toate amestecate. Cum le număr fără să mă încurc?', s: { obiecte: AMESTECATE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi le sortăm. Sortare înseamnă că punem la un loc lucrurile care se aseamănă. Le sortăm după formă: cercurile în stânga, pătratele în dreapta.', s: { obiecte: SORTATE, creta: [] } },
  { c: 'B', q: { text: 'Câte cercuri sunt?', var: [9, 10, 4], corect: 9, bine: 'Bravo! Patru roșii, trei albastre și două galbene: nouă cercuri.', rau: 'Numărăm toate cercurile din stânga: patru roșii, trei albastre și două galbene. Sunt nouă cercuri.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Piesele au și culori: roșu, albastru, galben. Le putem sorta după două lucruri deodată, forma și culoarea. Ca să nu ne încurcăm, desenăm un tabel.', s: { obiecte: tPiese({ rows: PIESE_RAND.map((r) => [r[0], '', '', '']) }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sus este titlul tabelului: ne spune despre ce este vorba. Primul rând, colorat, este capul tabelului. Aici am scris culorile. În prima coloană am scris formele.', s: { obiecte: tPiese({ rows: PIESE_RAND.map((r) => [r[0], '', '', '']), cap: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un rând merge de la stânga la dreapta. O coloană merge de sus în jos. Locul unde se întâlnesc un rând și o coloană se numește căsuță.', s: { obiecte: tPiese({ rows: PIESE_RAND.map((r) => [r[0], '', '', '']), rand: 1, col: 2, cel: [1, 2] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm și scriem. Cercuri roșii sunt patru. Scriem patru în căsuța unde se întâlnesc rândul cercurilor și coloana roșie.', s: { obiecte: tPiese({ rows: [['cerc', 4, '', ''], ['pătrat', '', '', '']], cel: [1, 1] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așa completăm toate căsuțele. Acum vedem totul dintr-o privire, fără să mai numărăm piesele.', s: { obiecte: tPiese(), creta: [] } },
  { c: 'B', q: { text: 'Câte pătrate albastre sunt?', var: [5, 3, 2], corect: 5, bine: 'Corect! Rândul pătratelor și coloana albastră se întâlnesc la cinci.', rau: 'Mergem pe rândul pătratelor până sub coloana albastră. Acolo scrie cinci.' } },
  { c: 'B', q: { text: 'Câte piese galbene sunt în total?', rostit: 'Câte piese galbene sunt în total? Adunăm toată coloana galbenă.', var: [5, 2, 3], corect: 5, bine: 'Bravo! Două cercuri galbene și trei pătrate galbene fac cinci piese galbene.', rau: 'Coloana galbenă are doi și trei. Doi plus trei fac cinci piese galbene.' }, s: { obiecte: tPiese({ col: 3 }), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un tabel adevărat. Biblioteca școlii a notat câte cărți au împrumutat copiii în trei zile. Citește tu: câte povești s-au împrumutat marți?', s: { obiecte: tCarti(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pun degetul pe rândul poveștilor și merg până sub marți. Acolo scrie opt. Marți s-au împrumutat opt povești!', s: { obiecte: tCarti({ rand: 1, col: 2, cel: [1, 2] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum aflăm totalul unui rând. Pe rândul poveștilor: șase plus opt fac paisprezece, plus cinci fac nouăsprezece. Scriem totalul într-o coloană nouă, la dreapta.', s: { obiecte: tCarti({ total: [19, '', ''], rand: 1 }), creta: ['6 + 8 + 5 = 19'], cretaY: 320 } },
  { c: 'B', q: { text: 'Câte benzi desenate s-au împrumutat în total?', rostit: 'Șapte, cinci și șase. Câte benzi desenate s-au împrumutat în total?', var: [18, 17, 13], corect: 18, bine: 'Bravo! Șapte plus cinci fac doisprezece, plus șase fac optsprezece.', rau: 'Adunăm numerele de pe rând: șapte plus cinci fac doisprezece, plus șase fac optsprezece.' }, s: { obiecte: tCarti({ total: [19, '', '?'], rand: 3 }), creta: ['7 + 5 + 6 = ?'], cretaY: 320 } },
  { c: 'C', poza: 'gandeste', t: 'Acum adun coloana de luni: șase plus trei fac nouă, plus șapte fac cincisprezece.', s: { obiecte: tCarti({ total: [19, 9, 18], col: 1 }), creta: ['6 + 3 + 7 = 15'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Nouă plus șapte fac șaisprezece. Un truc: nouă și cu unu fac zece, și încă șase fac șaisprezece. Luni s-au împrumutat șaisprezece cărți.', s: { creta: ['9 + 7 = 9 + 1 + 6 = 16'], cretaY: 320 } },
  { c: 'B', q: { text: 'În ce zi s-au împrumutat cele mai puține poezii?', var: ['marți', 'luni', 'miercuri'], corect: 'marți', bine: 'Corect! Pe rândul poeziilor avem trei, doi și patru. Cel mai mic număr este doi, marți.', rau: 'Ne uităm doar pe rândul poeziilor: trei, doi, patru. Cel mai mic este doi, marți.' }, s: { obiecte: tCarti({ total: [19, 9, 18], rand: 2 }), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: încurcăm rândul cu coloana. Când căutăm poeziile de miercuri, mergem pe rândul poeziilor până sub miercuri. Un deget pe rând, alt deget pe coloană!', s: { obiecte: tCarti({ total: [19, 9, 18], rand: 2, col: 3 }), creta: [] } },
  { c: 'B', q: { text: 'Câte poezii s-au împrumutat miercuri?', var: [4, 5, 6], corect: 4, bine: 'Bravo! Rândul poeziilor și coloana de miercuri se întâlnesc la patru.', rau: 'Cinci și șase sunt pe coloana de miercuri, dar pe alte rânduri. Pe rândul poeziilor, sub miercuri, scrie patru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sărim peste un număr când adunăm. Pe coloana de marți sunt opt, doi și cinci. Dacă uităm doiul, iese treisprezece în loc de cincisprezece. Bifăm fiecare număr adunat.', s: { obiecte: tCarti({ total: [19, 9, 18], col: 2 }), creta: ['8 + 2 + 5 = 15, nu 13'], cretaY: 320 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Tabelele sunt peste tot. Orarul clasei este tot un tabel! Coloanele sunt zilele, iar rândurile sunt orele. În căsuțe nu scriem numere, ci cuvinte.', s: { obiecte: tOrar(), creta: [] } },
  { c: 'B', q: { text: 'Ce oră ai miercuri, a treia?', var: ['muzică', 'engleză', 'sport'], corect: 'muzică', bine: 'Corect! Rândul orei a treia și coloana de miercuri se întâlnesc la muzică.', rau: 'Mergem pe rândul orei a treia până sub miercuri: acolo scrie muzică. Engleza este marți.' }, s: { obiecte: tOrar({ rand: 3, col: 3, cel: [3, 3] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'O ultimă provocare. Pe tabelul bibliotecii s-a vărsat apă și o căsuță s-a șters. Știm totalul poveștilor, nouăsprezece. Luni s-au împrumutat șase, marți opt, iar miercuri nu se mai vede.', s: { obiecte: tCarti({ total: [19, 9, 18], sters: true, rand: 1 }), creta: ['6 + 8 + ? = 19'], cretaY: 320 } },
  { c: 'B', q: { text: 'Câte povești s-au împrumutat miercuri?', rostit: 'Șase plus opt plus un număr șters fac nouăsprezece. Câte povești s-au împrumutat miercuri?', var: [5, 14, 33], corect: 5, bine: 'Bravo! Șase plus opt fac paisprezece. Nouăsprezece minus paisprezece fac cinci.', rau: 'Adunăm ce știm: șase plus opt fac paisprezece. Din total scădem: nouăsprezece minus paisprezece fac cinci.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu un tabel.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabelul', randuri: ['Rândul: spre dreapta.', 'Coloana: de sus în jos.', 'Citim unde se întâlnesc.', 'Totalul: adunăm tot.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căutăm rândul și coloana potrivite. Pentru total, adunăm toate numerele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  const fructe = 'Mere: luni cinci, marți șapte. Pere: luni patru, marți șase.';
  const clase = 'Clasa A are douăsprezece fete și treisprezece băieți. Clasa B are paisprezece fete și zece băieți.';
  return [
    // ușor
    b('Cum se numește un șir de căsuțe de la stânga la dreapta?', null, 'rând', ['coloană', 'titlu'], 'Coloana merge de sus în jos.'),
    b('Unde se întâlnesc un rând și o coloană?', null, 'într-o căsuță', ['în titlu', 'nicăieri']),
    b('🍎 mere: luni 5, marți 7 · 🍐 pere: luni 4, marți 6. Câte mere s-au vândut marți?', `${fructe} Câte mere s-au vândut marți?`, 7, [5, 6]),
    // mediu
    e('🍎 mere: luni 5, marți 7 · 🍐 pere: luni 4, marți 6. Câte fructe s-au vândut luni?', `${fructe} Câte fructe s-au vândut luni?`, 9, [12, 11]),
    e('🍎 mere: luni 5, marți 7 · 🍐 pere: luni 4, marți 6. Câte pere s-au vândut în total?', `${fructe} Câte pere s-au vândut în total?`, 10, [12, 11]),
    e('Piese: 3 cercuri roșii, 4 cercuri verzi, 2 pătrate roșii. Câte piese roșii sunt?', 'Pe masă sunt trei cercuri roșii, patru cercuri verzi și două pătrate roșii. Câte piese roșii sunt?', 5, [7, 3], 'Adunăm doar piesele roșii, oricare ar fi forma lor.'),
    // de gândire
    e('Pe un rând sunt 6, 8 și o căsuță ștearsă. Totalul rândului este 20. Ce număr s-a șters?', 'Pe un rând sunt șase, opt și o căsuță ștearsă. Totalul rândului este douăzeci. Ce număr s-a șters?', 6, [14, 34], 'Adună numerele pe care le știi, apoi scade din total.'),
    e('Clasa A: 12 fete, 13 băieți · Clasa B: 14 fete, 10 băieți. Care clasă are mai mulți copii?', `${clase} Care clasă are mai mulți copii?`, 'clasa A', ['clasa B', 'au la fel'], 'Adună fetele și băieții din fiecare clasă, apoi compară.'),
  ];
}
