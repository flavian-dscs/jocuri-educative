// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre împărțirea numerelor mai mici de 1 000 000 la un număr
// de o cifră, cu rest zero – ce știm deja (împărțirea în părți egale, termenii, operația inversă înmulțirii, împărțirea la 1,
// numărul împărțit la el însuși, zero împărțit la un număr, nu împărțim la zero); împărțirea în minte (numere rotunde,
// descompunerea pe ordine și în bucăți convenabile); algoritmul împărțirii scrise (împărțim, înmulțim, scădem, comparăm,
// coborâm); câte cifre are câtul; zero în interiorul și la sfârșitul câtului; proba prin înmulțire și prin împărțire, aflarea
// unui termen necunoscut; capcane (cifra prea mică sau prea mare la cât, zeroul uitat); probleme (părți egale, „de câteva ori
// mai puțin”, jumătatea, treimea, sfertul). Programa: împărțirea numerelor mai mici de 1 000 000 la un număr de o cifră (rest
// zero). Variantele De bază și Completă: cl4-impartire-o-cifra(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-o-cifra-integral', baza: 'cl4-impartire-o-cifra', titlu: 'Împărțirea la un număr de o cifră (rest zero)', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-o-cifra-rest-zero'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Împărțim în minte', 'Împărțirea în scris', 'Câte cifre are câtul', 'Zero la cât', 'Proba împărțirii', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// (aceeași așezare ca în cl4-impartire-o-cifra-complet)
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
const nota = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 22, x: 470, y, ...alt });
// termenii împărțirii: 846 : 2 = 423
const TERMENI = [
  { k: 'td', w: '846', m: 52, x: 130, y: 100 }, { k: 'top', w: ':', m: 52, x: 225, y: 100 }, { k: 'ti', w: '2', m: 52, x: 290, y: 100 },
  { k: 'teg', w: '=', m: 52, x: 360, y: 100 }, { k: 'tc', w: '423', m: 52, x: 470, y: 100, c: '#86efac' },
  { k: 'ld', w: 'deîmpărțitul', box: true, bg: '#fde68a', m: 20, x: 130, y: 190 },
  { k: 'li', w: 'împărțitorul', box: true, bg: '#bfdbfe', m: 20, x: 290, y: 245 },
  { k: 'lc', w: 'câtul', box: true, bg: '#bbf7d0', m: 20, x: 470, y: 190 },
];
// 24 de bomboane la 4 copii: câte 6 fiecare
const BOMBOANE = [0, 1, 2, 3].flatMap((c) => [
  { k: `cp${c}`, e: '🧒', m: 50, x: 90 + c * 148, y: 70 },
  ...Array.from({ length: 6 }, (_, i) => ({ k: `b${c}${i}`, e: '🍬', m: 26, x: 62 + c * 148 + (i % 3) * 28, y: 130 + Math.floor(i / 3) * 30 })),
]);
// cele cinci mișcări care se repetă
const ALGORITM = ['împărțim', 'înmulțim', 'scădem', 'comparăm restul', 'coborâm'].map((w, i) => ({ k: `al${i}`, w: `${i + 1}. ${w}`, box: true, bg: '#bfdbfe', m: 18, x: 528, y: 120 + i * 50 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre împărțirea numerelor mari la un număr de o cifră: în minte, în scris, cu zero la cât și cu proba. Toate împărțirile de azi ies exact, cu restul zero.', s: { obiecte: [{ k: 'ic', e: '➗', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Tabla împărțirii o știu. Dar cum împart un număr de cinci sau șase cifre?' },
  { c: 'B', poza: 'bucuros', t: 'Pas cu pas, cu câteva mișcări care se repetă mereu la fel. Întâi ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Douăzeci și patru de bomboane se împart în mod egal la patru copii. Fiecare primește șase. Împărțirea ne spune câte primește fiecare parte, sau câte grupe egale putem face.', s: { obiecte: BOMBOANE, creta: ['24 : 4 = 6'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Termenii împărțirii: numărul pe care îl împărțim este deîmpărțitul, numărul la care împărțim este împărțitorul, iar rezultatul este câtul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Împărțirea este operația inversă înmulțirii. Șase ori patru fac douăzeci și patru, deci douăzeci și patru împărțit la patru fac șase. De aceea, la fiecare împărțire ne ajută tabla înmulțirii.', s: { obiecte: [], creta: ['6 × 4 = 24', '24 : 4 = 6', '24 : 6 = 4'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Patru reguli de ținut minte. Un număr împărțit la unu rămâne același. Un număr împărțit la el însuși dă unu. Zero împărțit la un număr diferit de zero dă zero. Iar la zero nu împărțim niciodată.', s: { creta: ['9 : 1 = 9', '9 : 9 = 1', '0 : 9 = 0', '9 : 0 nu se poate!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Care împărțire NU se poate face?', rostit: 'Care dintre aceste împărțiri nu se poate face?', var: ['7 : 0', '0 : 7', '7 : 7'], corect: '7 : 0', bine: 'Corect! La zero nu putem împărți. Zero împărțit la șapte dă zero, iar șapte împărțit la șapte dă unu.', rau: 'Zero împărțit la șapte dă zero, iar șapte împărțit la șapte dă unu. Doar împărțirea la zero nu se poate face.' } },
  { c: 'B', q: { text: 'În 846 : 2 = 423, cum se numește 2?', rostit: 'În opt sute patruzeci și șase împărțit la doi egal patru sute douăzeci și trei, cum se numește doi?', var: ['împărțitorul', 'deîmpărțitul', 'câtul'], corect: 'împărțitorul', bine: 'Bravo! Doi este numărul la care împărțim: împărțitorul.', rau: 'Numărul la care împărțim se numește împărțitor. Opt sute patruzeci și șase este deîmpărțitul, iar patru sute douăzeci și trei este câtul.' }, s: { creta: ['846 : 2 = 423'], cretaY: 150 } },

  // Împărțim în minte
  { cap: 2, c: 'B', poza: 'arata', t: 'Începem cu numere rotunde. Patru mii opt sute înseamnă patruzeci și opt de sute. Patruzeci și opt împărțit la șase fac opt, deci obținem opt sute.', s: { creta: ['4 800 : 6', '= 48 de sute : 6', '!= 8 sute = 800'], cretaY: 90 } },
  { c: 'B', q: { text: '54 000 : 9 = ?', rostit: 'Cincizeci și patru de mii împărțit la nouă. Cât fac?', var: ['6 000', '600', '60 000'], corect: '6 000', bine: 'Bravo! Gândim în mii: cincizeci și patru împărțit la nouă fac șase, deci șase mii.', rau: 'Cincizeci și patru de mii înseamnă cincizeci și patru de bucăți de câte o mie. Împărțite la nouă, dau câte șase, adică șase mii.' }, s: { creta: ['54 000 : 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când numărul nu e rotund, îl desfacem pe ordine. Nouă sute șaizeci și trei împărțit la trei: împărțim la trei sutele, zecile și unitățile, apoi adunăm câturile.', s: { creta: ['963 : 3 = 900 : 3 + 60 : 3 + 3 : 3', '= 300 + 20 + 1', '!= 321'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Bucățile pot fi alese și altfel, cum ne convine. Opt sute cincizeci și șase împărțit la patru: cincizeci nu se împarte exact la patru, dar cincizeci și șase da. Deci luăm opt sute și cincizeci și șase.', s: { creta: ['856 = 800 + 56', '856 : 4 = 800 : 4 + 56 : 4', '= 200 + 14', '!= 214'], cretaY: 60 } },
  { c: 'B', q: { text: '6 309 : 3 = ?', rostit: 'Șase mii trei sute nouă împărțit la trei. Împarte fiecare ordin. Cât fac?', var: ['2 103', '213', '2 130'], corect: '2 103', bine: 'Corect! Două mii, o sută, zero zeci și trei unități: două mii o sută trei.', rau: 'Șase mii la trei fac două mii, trei sute la trei fac o sută, nouă la trei fac trei. Nu sunt zeci, deci câtul este două mii o sută trei.' }, s: { creta: ['6 309 : 3 = ?'], cretaY: 150 } },

  // Împărțirea în scris
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru numere mai mari folosim împărțirea în scris, ca în caiet. Nouă sute treizeci și șase împărțit la patru. Începem din stânga, de la ordinul cel mai mare: sutele, adică nouă.', s: { obiecte: [scris(936, 4, 0), nota('g', 'începem cu 9', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Patru încape în nouă de două ori. Scriem doi la cât. Doi ori patru fac opt, iar nouă minus opt rămâne unu. Unu e mai mic decât patru, deci e bine. Lângă unu coborâm cifra trei.', s: { obiecte: [scris(936, 4, 1), nota('n1', '9 : 4 = 2 rest 1', 110)] } },
  { c: 'B', q: { text: 'Acum avem 13. Ce cifră scriem la cât?', rostit: 'Acum avem treisprezece. Treisprezece împărțit la patru. Ce cifră scriem la cât?', var: [3, 4, 2], corect: 3, bine: 'Corect! Trei ori patru fac doisprezece, iar treisprezece minus doisprezece rămâne unu.', rau: 'Patru ori patru ar fi șaisprezece, prea mult. Trei ori patru fac doisprezece, cel mai aproape de treisprezece. Scriem trei.' } },
  { c: 'B', poza: 'bucuros', t: 'Rămâne unu. Coborâm șase: șaisprezece. Șaisprezece la patru fac patru, rest zero. Câtul este două sute treizeci și patru.', s: { obiecte: [scris(936, 4), nota('n1', '9 : 4 = 2 rest 1', 110), nota('n2', '13 : 4 = 3 rest 1', 170), nota('n3', '16 : 4 = 4 rest 0', 230)] } },
  { c: 'B', poza: 'arata', t: 'Acesta este algoritmul împărțirii: cinci mișcări care se repetă mereu în aceeași ordine. Împărțim, înmulțim, scădem, comparăm restul cu împărțitorul și coborâm cifra următoare.', s: { obiecte: [scris(936, 4), ...ALGORITM] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să compar restul cu împărțitorul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că restul de la fiecare pas trebuie să fie mai mic decât împărțitorul. Dacă e egal sau mai mare, împărțitorul mai încape o dată, deci cifra scrisă la cât este prea mică.', s: { obiecte: [], creta: ['restul < împărțitorul ✔'], cretaY: 150 } },
  { c: 'B', q: { text: '847 : 7 = ?', rostit: 'Opt sute patruzeci și șapte împărțit la șapte. Cât fac?', var: [121, 112, 127], corect: 121, bine: 'Bravo! Opt la șapte fac unu, rest unu. Paisprezece la șapte fac doi. Șapte la șapte fac unu. Câtul: o sută douăzeci și unu.', rau: 'Opt la șapte: unu, rest unu. Coborâm patru: paisprezece la șapte fac doi. Coborâm șapte: unu. Câtul este o sută douăzeci și unu.' }, s: { creta: ['847 : 7 = ?'], cretaY: 150 } },

  // Câte cifre are câtul
  { cap: 4, c: 'B', poza: 'arata', t: 'Uneori prima cifră este mai mică decât împărțitorul. La trei mii patru sute cincizeci și șase împărțit la opt, trei nu se împarte la opt. Atunci luăm primele două cifre: treizeci și patru de sute. Câtul începe cu sutele, deci are trei cifre.', s: { obiecte: [scris(3456, 8, 0), nota('g', 'începem cu 34', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Treizeci și patru la opt fac patru, rest doi. Coborâm cinci: douăzeci și cinci la opt fac trei, rest unu. Coborâm șase: șaisprezece la opt fac doi. Câtul, patru sute treizeci și doi, are trei cifre, cum am prevăzut.', s: { obiecte: [scris(3456, 8), nota('b1', '34 : 8 = 4 rest 2', 110), nota('b2', '25 : 8 = 3 rest 1', 170), nota('b3', '16 : 8 = 2 rest 0', 230)] } },
  { c: 'B', poza: 'arata', t: 'Regula: dacă prima cifră se poate împărți, câtul are tot atâtea cifre cât deîmpărțitul. Dacă prima cifră e mai mică decât împărțitorul, câtul are cu o cifră mai puțin.', s: { obiecte: [], creta: ['8 642 : 2 = 4 321 → 4 cifre', '3 456 : 8 = 432 → 3 cifre'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câte cifre are câtul la 52 731 : 9?', rostit: 'Cincizeci și două de mii șapte sute treizeci și unu împărțit la nouă. Câte cifre va avea câtul?', var: [4, 5, 3], corect: 4, bine: 'Bravo! Cinci e mai mic decât nouă, deci primul grup este cincizeci și doi de mii. Câtul începe cu miile: patru cifre.', rau: 'Cinci nu se împarte la nouă, așa că începem cu cincizeci și doi, adică mii. Câtul are cu o cifră mai puțin decât deîmpărțitul: patru.' }, s: { creta: ['52 731 : 9'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte cifre are câtul la 714 : 7?', rostit: 'Șapte sute paisprezece împărțit la șapte. Câte cifre va avea câtul?', var: [3, 2, 1], corect: 3, bine: 'Corect! Șapte se împarte la șapte, deci câtul începe cu sutele și are trei cifre. Ține minte asta: ne trebuie imediat.', rau: 'Prima cifră, șapte, se împarte la șapte. Câtul are deci tot atâtea cifre cât deîmpărțitul: trei.' }, s: { creta: ['714 : 7'], cretaY: 150 } },

  // Zero la cât
  { cap: 5, c: 'B', poza: 'arata', t: 'Șapte sute paisprezece împărțit la șapte. Șapte la șapte fac unu, rest zero. Coborâm unu. Dar unu nu se împarte la șapte: șapte încape în unu de zero ori.', s: { obiecte: [scris(714, 7, 1), nota('z1', '7 : 7 = 1 rest 0', 110), nota('z2', '1 : 7 = 0 rest 1', 170)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem zero la cât și coborâm și cifra următoare, patru. Paisprezece la șapte fac doi. Câtul este o sută doi: trei cifre, cum am prevăzut. Zeroul ține locul zecilor.', s: { obiecte: [scris(714, 7), nota('z1', '7 : 7 = 1 rest 0', 110), nota('z2', '1 : 7 = 0 rest 1', 170), nota('z3', '14 : 7 = 2 rest 0', 230)] } },
  { c: 'B', poza: 'arata', t: 'Zeroul poate apărea și la sfârșitul câtului. La patru mii opt sute treizeci împărțit la trei, ultima cifră coborâtă este zero. Zero împărțit la trei fac zero, iar acest zero se scrie la cât: o mie șase sute zece.', s: { obiecte: [scris(4830, 3)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă uit zeroul, ce se întâmplă?' },
  { c: 'B', poza: 'arata', t: 'Câtul iese mult prea mic: o sută șaizeci și unu în loc de o mie șase sute zece. Dar câtul trebuia să aibă patru cifre! Dacă numeri cifrele dinainte, prinzi greșeala.', s: { obiecte: [], creta: ['4 830 : 3 = 161 ✘ (3 cifre)', '4 830 : 3 = 1 610 ✔ (4 cifre)'], cretaY: 120 } },
  { c: 'B', q: { text: '2 418 : 6 = ?', rostit: 'Două mii patru sute optsprezece împărțit la șase. Cât fac?', var: [403, 43, 430], corect: 403, bine: 'Bravo! Douăzeci și patru la șase fac patru. Coborâm unu, care nu se împarte la șase: zero la cât. Optsprezece la șase fac trei. Câtul: patru sute trei.', rau: 'După douăzeci și patru coborâm unu, care nu se împarte la șase, deci scriem zero la cât. Apoi optsprezece la șase fac trei. Câtul este patru sute trei.' }, s: { creta: ['2 418 : 6 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '5 600 : 8 = ?', rostit: 'Cinci mii șase sute împărțit la opt. Cât fac?', var: [700, 70, '7 000'], corect: 700, bine: 'Corect! Cincizeci și șase de sute împărțit la opt fac șapte sute. Cele două zerouri coborâte dau două zerouri la cât.', rau: 'Cincizeci și șase de sute împărțit la opt fac șapte sute. Câtul are trei cifre, nu uita zerourile.' }, s: { creta: ['5 600 : 8 = ?'], cretaY: 150 } },

  // Proba împărțirii
  { cap: 6, c: 'B', poza: 'arata', t: 'Cum verificăm? Proba împărțirii se face prin înmulțire: câtul ori împărțitorul trebuie să dea deîmpărțitul. Patru sute treizeci și doi ori opt fac trei mii patru sute cincizeci și șase.', s: { creta: ['3 456 : 8 = 432', 'proba: 432 × 8 = 3 456 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Proba se poate face și prin împărțire: deîmpărțitul împărțit la cât trebuie să dea împărțitorul. Patruzeci și doi împărțit la șase fac șapte, iar patruzeci și doi împărțit la șapte fac șase.', s: { creta: ['42 : 6 = 7', 'proba: 42 : 7 = 6 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Tot așa aflăm un termen necunoscut. Un factor necunoscut: împărțim produsul la celălalt factor. Un deîmpărțit necunoscut: înmulțim câtul cu împărțitorul. Un împărțitor necunoscut: împărțim deîmpărțitul la cât.', s: { creta: ['? × 6 = 1 488 → ? = 1 488 : 6 = 248', '? : 4 = 215 → ? = 215 × 4 = 860', '96 : ? = 8 → ? = 96 : 8 = 12'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care este proba pentru 1 845 : 5 = 369?', rostit: 'Care este proba pentru împărțirea: o mie opt sute patruzeci și cinci împărțit la cinci egal trei sute șaizeci și nouă?', var: ['369 × 5 = 1 845', '369 + 5 = 1 845', '1 845 × 5 = 369'], corect: '369 × 5 = 1 845', bine: 'Bravo! Câtul ori împărțitorul trebuie să dea deîmpărțitul.', rau: 'Proba împărțirii se face prin înmulțire: câtul, trei sute șaizeci și nouă, ori împărțitorul, cinci, trebuie să dea deîmpărțitul.' }, s: { creta: [] } },
  { c: 'B', q: { text: '? × 7 = 2 863', rostit: 'Un număr înmulțit cu șapte dă două mii opt sute șaizeci și trei. Care este numărul?', var: [409, 49, 490], corect: 409, bine: 'Corect! Două mii opt sute șaizeci și trei împărțit la șapte fac patru sute nouă. Proba: patru sute nouă ori șapte fac două mii opt sute șaizeci și trei.', rau: 'Împărțim produsul la șapte. Douăzeci și opt la șapte fac patru, șase nu se împarte la șapte, deci zero la cât, șaizeci și trei la șapte fac nouă: patru sute nouă.' }, s: { creta: ['? × 7 = 2 863'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: cifra greșită la cât. La patruzeci și unu împărțit la șase, cu cinci rămân unsprezece, mai mult decât șase: cifra e prea mică. Cu șapte, șapte ori șase fac patruzeci și doi, mai mult decât patruzeci și unu: prea mare. Corect este șase, rest cinci.', s: { creta: ['41 : 6 → 5? 41 − 30 = 11 ✘ prea mic', '41 : 6 → 7? 7 × 6 = 42 ✘ prea mare', '41 : 6 → 6; 41 − 36 = 5 ✔'], cretaY: 90 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: împărțirea nu este comutativă. Opt împărțit la doi fac patru, dar doi împărțit la opt nu dă patru. Și încă ceva: înmulțirea scrisă începe din dreapta, dar împărțirea scrisă începe din stânga.', s: { creta: ['8 : 2 = 4', '2 : 8 ≠ 4', 'împărțirea scrisă: din stânga ←'], cretaY: 100 } },
  { c: 'B', q: { text: 'Un copil a scris 4 545 : 5 = 99. Proba: 99 × 5 = 495. Este corect?', rostit: 'Un copil a scris: patru mii cinci sute patruzeci și cinci împărțit la cinci egal nouăzeci și nouă. Proba: nouăzeci și nouă ori cinci fac patru sute nouăzeci și cinci. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Proba nu dă deîmpărțitul. Copilul a uitat zeroul: patru la cinci nu se împarte, deci scriem zero la cât. Corect este nouă sute nouă.', rau: 'Patru sute nouăzeci și cinci nu este patru mii cinci sute patruzeci și cinci, deci e greșit. A uitat zeroul de la cât: corect este nouă sute nouă.' }, s: { creta: ['4 545 : 5 = 99 ?', 'proba: 99 × 5 = 495'], cretaY: 130 } },
  { c: 'B', q: { text: 'În 2 976 : 8, primul grup este 29. Ce cifră scriem la cât?', rostit: 'În două mii nouă sute șaptezeci și șase împărțit la opt, primul grup este douăzeci și nouă. Ce cifră scriem la cât?', var: [3, 4, 2], corect: 3, bine: 'Corect! Trei ori opt fac douăzeci și patru, iar restul, cinci, e mai mic decât opt. Patru ori opt ar fi treizeci și doi, prea mult.', rau: 'Căutăm cel mai mare număr care, înmulțit cu opt, nu trece de douăzeci și nouă: trei, pentru că trei ori opt fac douăzeci și patru.' }, s: { creta: ['2 976 : 8 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă de împărțire în părți egale. O bibliotecă primește o mie opt sute patruzeci de cărți și le așază în mod egal pe opt rafturi. Câte cărți sunt pe un raft?', s: { obiecte: [{ k: 'carte', e: '📚', l: '1 840 de cărți', m: 70, x: 180, y: 110 }, { k: 'raft', e: '🗄️', l: '8 rafturi', m: 70, x: 444, y: 110 }], creta: ['1 840 : 8 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '1 840 : 8 = ?', rostit: 'O mie opt sute patruzeci împărțit la opt. Câte cărți sunt pe un raft?', var: [230, 23, 203], corect: 230, bine: 'Bravo! Optsprezece la opt fac doi, rest doi. Douăzeci și patru la opt fac trei. Zero la opt fac zero. Două sute treizeci de cărți.', rau: 'Primul grup este optsprezece: doi, rest doi. Coborâm patru: douăzeci și patru la opt fac trei. Coborâm zero: zero la cât. Câtul este două sute treizeci.' } },
  { c: 'B', poza: 'arata', t: 'Când un lucru costă de câteva ori mai puțin, împărțim. O bicicletă costă o mie două sute șaizeci de lei, iar o cască de protecție costă de șase ori mai puțin. Cât costă casca?', s: { obiecte: [{ k: 'bic', e: '🚲', l: '1 260 de lei', m: 70, x: 180, y: 110 }, { k: 'casca', e: '⛑️', l: 'de 6 ori mai puțin', m: 70, x: 444, y: 110 }], creta: ['1 260 : 6 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '1 260 : 6 = ?', rostit: 'O mie două sute șaizeci împărțit la șase. Cât costă casca?', var: [210, 21, 201], corect: 210, bine: 'Corect! Doisprezece la șase fac doi, șase la șase fac unu, zero la șase fac zero. Casca costă două sute zece lei.', rau: 'Doisprezece la șase fac doi, apoi șase la șase fac unu, iar zero coborât dă zero la cât. Casca costă două sute zece lei.' } },
  { c: 'B', poza: 'arata', t: 'Jumătatea, treimea și sfertul se află tot prin împărțire. Jumătatea unui număr înseamnă numărul împărțit la doi, treimea, împărțit la trei, iar sfertul, împărțit la patru.', s: { obiecte: [], creta: ['jumătatea lui 840: 840 : 2 = 420', 'treimea lui 840: 840 : 3 = 280', 'sfertul lui 840: 840 : 4 = 210'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cât este o treime din 2 709?', rostit: 'Cât este o treime din două mii șapte sute nouă?', var: [903, 93, 930], corect: 903, bine: 'Bravo! Douăzeci și șapte la trei fac nouă. Zero la trei fac zero. Nouă la trei fac trei. Nouă sute trei.', rau: 'Treimea înseamnă împărțire la trei. Douăzeci și șapte la trei fac nouă, zero coborât dă zero la cât, nouă la trei fac trei: nouă sute trei.' }, s: { creta: ['2 709 : 3 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aflu câte cifre are câtul, apoi împart, înmulțesc, scad, compar și cobor. Nu uit zerourile de la cât și la final fac proba.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Termenii: deîmpărțitul, împărțitorul și câtul.', 'Împărțirea este operația inversă înmulțirii. La 0 nu împărțim.', 'Începem din stânga, cu primul grup care se poate împărți.', 'Împărțim, înmulțim, scădem, comparăm restul, coborâm.', 'Restul de la fiecare pas e mai mic decât împărțitorul.', 'Dacă un grup nu se împarte, scriem 0 la cât.', 'Proba: câtul ori împărțitorul dă deîmpărțitul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Termenii împărțirii: deîmpărțit : împărțitor = cât (846 : 2 = 423).',
    'Împărțirea este operația inversă înmulțirii. a : 1 = a; a : a = 1; 0 : a = 0; la 0 nu împărțim.',
    'Numerele rotunde: 4 800 : 6 = 48 de sute : 6 = 800.',
    'Împărțirea în scris începe din stânga: împărțim, înmulțim, scădem, comparăm restul, coborâm.',
    'Dacă prima cifră e mai mică decât împărțitorul, luăm două cifre, iar câtul are o cifră mai puțin.',
    'Dacă un grup nu se împarte, scriem 0 la cât: 714 : 7 = 102; 4 830 : 3 = 1 610.',
    'Proba: cât × împărțitor = deîmpărțit (432 × 8 = 3 456).',
    'Factorul necunoscut: ? × 6 = 1 488, deci ? = 1 488 : 6 = 248.',
  ],
  cuvinte: [
    { cuvant: 'deîmpărțit', sens: 'numărul pe care îl împărțim' },
    { cuvant: 'împărțitor', sens: 'numărul la care împărțim' },
    { cuvant: 'cât', sens: 'rezultatul împărțirii' },
    { cuvant: 'proba', sens: 'verificarea unui calcul printr-o altă operație' },
  ],
  intrebari: [
    { q: 'Calculează: 2 436 : 4.', r: '609' },
    { q: 'Câte cifre are câtul la 3 584 : 7?', r: '3 cifre (3 < 7); câtul este 512' },
    { q: 'Fă proba pentru 1 626 : 6 = 271.', r: '271 × 6 = 1 626, deci e corect' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începe din stânga. Împarte, înmulțește, scade, compară restul și coboară cifra următoare. Fă proba cu înmulțirea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('0 : 8 = ?', 'Zero împărțit la opt. Cât fac?', 0, [8, 1], 'Zero împărțit la orice număr diferit de zero dă zero.'),
    e('4 200 : 7 = ?', 'Patru mii două sute împărțit la șapte. Cât fac?', 600, [60, '6 000'], 'Patru mii două sute înseamnă patruzeci și două de sute.'),
    e('684 : 2 = ?', 'Șase sute optzeci și patru împărțit la doi. Cât fac?', 342, [324, 682], 'Împarte la doi pe rând sutele, zecile și unitățile.'),
    e('936 : 3 = ?', 'Nouă sute treizeci și șase împărțit la trei. Cât fac?', 312, [321, 313], 'Împarte la trei pe rând sutele, zecile și unitățile.'),
    e('Câte cifre are câtul la 2 352 : 7?', 'Două mii trei sute cincizeci și doi împărțit la șapte. Câte cifre are câtul?', 3, [4, 2], 'Doi e mai mic decât șapte, deci începi cu douăzeci și trei.'),
    // mediu
    e('1 572 : 4 = ?', 'O mie cinci sute șaptezeci și doi împărțit la patru. Cât fac?', 393, [383, 403], 'Primul grup este cincisprezece.'),
    e('3 618 : 9 = ?', 'Trei mii șase sute optsprezece împărțit la nouă. Cât fac?', 402, [42, 420], 'Când coborâi unu, nu se împarte la nouă: scrie zero la cât.'),
    e('8 750 : 5 = ?', 'Opt mii șapte sute cincizeci împărțit la cinci. Cât fac?', '1 750', ['175', '1 705'], 'Ultima cifră coborâtă este zero: și ea dă zero la cât.'),
    e('Care este proba pentru 2 736 : 4 = 684?', 'Care este proba pentru împărțirea: două mii șapte sute treizeci și șase împărțit la patru egal șase sute optzeci și patru?', '684 × 4 = 2 736', ['684 + 4 = 2 736', '2 736 × 4 = 684'], 'Proba împărțirii se face prin înmulțire: câtul ori împărțitorul.'),
    e('Sfertul lui 36 400 este…', 'Cât este sfertul lui treizeci și șase de mii patru sute?', '9 100', ['910', '9 010'], 'Sfertul înseamnă împărțire la patru.'),
    // de gândire
    e('? × 9 = 45 288', 'Un număr înmulțit cu nouă dă patruzeci și cinci de mii două sute optzeci și opt. Care este numărul?', '5 032', ['532', '5 302'], 'Împarte produsul la nouă. Atenție la zeroul de la cât.'),
    e('? : 6 = 1 405', 'Un număr împărțit la șase dă o mie patru sute cinci. Care este numărul?', '8 430', ['8 400', '235'], 'Deîmpărțitul necunoscut îl afli înmulțind câtul cu împărțitorul.'),
    e('🚲 O bicicletă costă 2 160 de lei, o trotinetă de 8 ori mai puțin. Cât costă trotineta?', 'O bicicletă costă două mii o sută șaizeci de lei, iar o trotinetă costă de opt ori mai puțin. Cât costă trotineta?', 270, [207, '2 152'], 'De opt ori mai puțin înseamnă împărțire la opt.'),
    e('🍎 142 830 kg de mere se împart în mod egal în 6 depozite. Câte kg în fiecare?', 'O sută patruzeci și două de mii opt sute treizeci de kilograme de mere se împart în mod egal în șase depozite. Câte kilograme sunt în fiecare depozit?', '23 805', ['2 385', '23 850'], 'Primul grup este paisprezece. Când coborâi o cifră care nu se împarte la șase, scrie zero la cât.'),
  ];
}
