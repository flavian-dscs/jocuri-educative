// Matematică, clasa a IV-a: Ordinele numerelor până la sute de mii: cifra fiecărui ordin (U, Z, S, UM, ZM, SM), valoarea cifrei
// după ordinul pe care stă, descompunerea ca sumă, compunerea (zero pe ordinele goale), un număr construit după o condiție. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordine-cifre-descompunere', titlu: 'Ordinele numerelor: compunere și descompunere până la sute de mii', icon: '🧱', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordine-cifre-descompunere'] };
export const CAPITOLE = ['Pornim', 'Cifra și ordinul', 'Descompunem', 'Compunem', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 463 258
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// tabelul ordinelor: SM ZM UM | S Z U; `lum` = ordinele luminate, `val` = sub fiecare cifră scriem cât valorează
const COLS = [['sm', 'SM', 100000], ['zm', 'ZM', 10000], ['um', 'UM', 1000], ['s', 'S', 100], ['z', 'Z', 10], ['u', 'U', 1]];
const XS = [92, 172, 252, 372, 452, 532];
const tabel = (n, { lum = [], val = false, ascuns = false, y = 120 } = {}) => {
  const c = String(n).padStart(6, '0');
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: y - 95 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: y - 95 },
    ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[i], y: y - 52 })),
    ...COLS.map(([p, , v], i) => ({ k: `c${p}`, w: ascuns ? '?' : c[i], l: val ? fmt(Number(c[i]) * v) : undefined, box: true, m: 44, x: XS[i], y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi desfacem numerele de șase cifre în bucăți, ordin cu ordin, și apoi le construim la loc.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am desfăcut numere în mii, sute, zeci și unități. Acum mai sunt și alte bucăți?' },
  { c: 'B', poza: 'arata', t: 'Da, încă două: zecile de mii și sutele de mii. Uite tabelul ordinelor pentru numărul patru sute șaizeci și trei de mii două sute cincizeci și opt.', s: { obiecte: tabel(463258) } },

  // Cifra și ordinul
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare cifră stă pe un ordin. Cifra patru stă la sutele de mii, șase la zecile de mii, iar trei la unitățile de mii. În clasa unităților avem doi la sute, cinci la zeci și opt la unități.', s: { obiecte: tabel(463258, { lum: ['sm', 'zm', 'um'] }) } },
  { c: 'B', q: { text: 'În 463 258, care este cifra zecilor de mii?', rostit: 'În numărul patru sute șaizeci și trei de mii două sute cincizeci și opt, care este cifra zecilor de mii?', var: [6, 4, 3, 5], corect: 6, bine: 'Bravo! Zecile de mii sunt al doilea ordin din stânga: cifra șase.', rau: 'Uită-te în tabel sub ZM, zecile de mii: acolo stă cifra șase.' }, s: { obiecte: tabel(463258) } },
  { c: 'B', poza: 'arata', t: 'Cifra și valoarea ei nu sunt același lucru. Cifra șase valorează șaizeci de mii, pentru că stă la zecile de mii. Cifra patru valorează patru sute de mii.', s: { obiecte: tabel(463258, { val: true, lum: ['zm'] }) } },
  { c: 'B', q: { text: 'În 729 514, cât valorează cifra 2?', rostit: 'În numărul șapte sute douăzeci și nouă de mii cinci sute paisprezece, cât valorează cifra doi?', var: [20000, 2000, 200000, 2], corect: 20000, bine: 'Corect! Cifra doi stă la zecile de mii, deci valorează douăzeci de mii.', rau: 'Cifra doi stă al doilea din stânga, la zecile de mii. Valoarea ei este douăzeci de mii.' }, s: { obiecte: tabel(729514, { lum: ['zm'] }) } },
  { c: 'B', q: { text: 'Pe ce ordin stă cifra 7 în 172 945?', rostit: 'Pe ce ordin stă cifra șapte în numărul o sută șaptezeci și două de mii nouă sute patruzeci și cinci?', var: ['zeci de mii', 'unități de mii', 'sute de mii'], corect: 'zeci de mii', bine: 'Bravo! Unu stă la sutele de mii, iar șapte, imediat după, la zecile de mii.', rau: 'Primul din stânga este ordinul sutelor de mii, cu cifra unu. Al doilea, cu cifra șapte, este ordinul zecilor de mii.' }, s: { obiecte: tabel(172945) } },

  // Descompunem
  { cap: 2, c: 'B', poza: 'arata', t: 'Descompunem un număr când îl scriem ca sumă a valorilor cifrelor lui. Patru sute șaizeci și trei de mii două sute cincizeci și opt egal patru sute de mii, plus șaizeci de mii, plus trei mii, plus două sute, plus cincizeci, plus opt.', s: { obiecte: tabel(463258, { val: true }), creta: ['463 258 = 400 000 + 60 000 + 3 000', '+ 200 + 50 + 8'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Putem spune și pe ordine: patru sute de mii, șase zeci de mii, trei unități de mii, două sute, cinci zeci și opt unități.', s: { creta: ['463 258 = 4 SM + 6 ZM + 3 UM', '+ 2 S + 5 Z + 8 U'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul are zero? De exemplu, trei sute cinci mii patruzeci?', s: { obiecte: tabel(305040), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zero nu adaugă nimic, deci în sumă îl sărim: trei sute de mii, plus cinci mii, plus patruzeci. Dar în număr, fiecare zero își păstrează locul.', s: { obiecte: tabel(305040, { val: true, lum: ['zm', 's', 'u'] }), creta: ['305 040 = 300 000 + 5 000 + 40'], cretaY: 250 } },
  { c: 'B', q: { text: '508 307 = 500 000 + ? + 300 + 7', rostit: 'Cinci sute opt mii trei sute șapte egal cinci sute de mii, plus ce număr, plus trei sute, plus șapte?', var: [8000, 800, 80000], corect: 8000, bine: 'Bravo! Cifra opt stă la unitățile de mii, deci lipsește opt mii.', rau: 'Cifra opt stă pe ordinul unităților de mii. Valoarea ei este opt mii.' }, s: { obiecte: tabel(508307), creta: ['508 307 = 500 000 + ? + 300 + 7'], cretaY: 250 } },

  // Compunem
  { cap: 3, c: 'B', poza: 'arata', t: 'Compunem când adunăm bucățile la loc. Șapte sute de mii, două mii și nouă unități: fiecare cifră merge pe ordinul ei, iar pe ordinele goale punem zero.', s: { obiecte: tabel(702009, { lum: ['zm', 's', 'z'] }), creta: ['700 000 + 2 000 + 9 = 702 009'], cretaY: 250 } },
  { c: 'B', q: { text: '600 000 + 40 000 + 300 + 5 = ?', rostit: 'Șase sute de mii plus patruzeci de mii plus trei sute plus cinci. Ce număr compunem?', var: [640305, 643050, 64305, 640350], corect: 640305, bine: 'Corect! Șase la sutele de mii, patru la zecile de mii, zero la unitățile de mii, trei la sute, zero la zeci și cinci la unități.', rau: 'Lipsesc unitățile de mii și zecile, deci punem zero pe locurile lor: șase, patru, zero, trei, zero, cinci.' }, s: { obiecte: [], creta: ['600 000 + 40 000 + 300 + 5 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce număr are 3 sute de mii, 8 zeci de mii și 1 unitate?', rostit: 'Trei sute de mii, opt zeci de mii și o unitate. Ce număr este?', var: [380001, 381000, 300801, 38001], corect: 380001, bine: 'Bravo! Trei la sutele de mii, opt la zecile de mii, unu la unități și zero în rest.', rau: 'Opt zeci de mii înseamnă optzeci de mii. Avem trei sute optzeci de mii și o unitate: trei, opt, zero, zero, zero, unu.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bucățile pot veni și amestecate: nouă zeci, două sute de mii și patru mii. Nu contează ordinea în care le primim. Le așezăm pe fiecare la ordinul ei.', s: { obiecte: tabel(204090, { lum: ['sm', 'um', 'z'] }), creta: ['90 + 200 000 + 4 000 = 204 090'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Putem construi și numere după o condiție. Cel mai mare număr de șase cifre are peste tot cifra nouă. Dacă cerem ca cifra zecilor de mii să fie zero, punem zero acolo și nouă în rest.', s: { obiecte: tabel(909999, { lum: ['zm'] }), creta: ['cel mai mare număr de 6 cifre cu ZM = 0:', '909 999'], cretaY: 240 } },
  { c: 'B', q: { text: 'Cel mai mic număr de 6 cifre cu cifra unităților 5 = ?', rostit: 'Care este cel mai mic număr de șase cifre care are cifra unităților cinci?', var: [100005, 500000, 100050, 111115], corect: 100005, bine: 'Bravo! Pe primul loc punem unu, pentru că zero nu poate fi primul. Apoi zerouri, iar la unități cinci.', rau: 'Cel mai mic număr de șase cifre începe cu unu, iar în rest are zerouri. La unități punem cinci: o sută de mii cinci.' }, s: { obiecte: [], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fiecare cifră stă pe ordinul ei, valoarea depinde de ordin, iar zero ține locul ordinelor goale.', s: { obiecte: tabel(204090, { val: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum compunem și descompunem numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinele numerelor', randuri: ['Clasa miilor: sute de mii, zeci de mii, unități de mii.', 'Clasa unităților: sute, zeci, unități.', 'Valoarea cifrei depinde de ordinul pe care stă.', 'Descompunem: scriem numărul ca sumă a valorilor cifrelor.', 'Compunem: punem fiecare cifră la ordinul ei, iar zero pe ordinele goale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ordinele, de la stânga: sute de mii, zeci de mii, unități de mii, sute, zeci, unități. Valoarea cifrei depinde de ordinul ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În 815 362, care este cifra sutelor de mii?', 'În numărul opt sute cincisprezece mii trei sute șaizeci și doi, care este cifra sutelor de mii?', 8, [1, 5]),
    e('În 247 900, cât valorează cifra 4?', 'În numărul două sute patruzeci și șapte de mii nouă sute, cât valorează cifra patru?', 40000, [4000, 400000]),
    e('300 000 + 20 000 + 6 000 + 500 = ?', 'Trei sute de mii plus douăzeci de mii plus șase mii plus cinci sute. Ce număr compunem?', 326500, [32650, 326050], 'Așază fiecare bucată pe ordinul ei. Pe ordinele goale pune zero.'),
    e('904 061 = 900 000 + 4 000 + ? + 1', 'Nouă sute patru mii șaizeci și unu egal nouă sute de mii, plus patru mii, plus ce număr, plus unu?', 60, [600, 6], 'Cifra șase stă pe ordinul zecilor.'),
    e('Ce număr are 7 sute de mii și 7 unități?', 'Un număr are șapte sute de mii și șapte unități. Ce număr este?', 700007, [7007, 700700], 'Pe ordinele dintre sutele de mii și unități pune zero.'),
    e('Cel mai mare număr de 6 cifre cu cifra sutelor 0 = ?', 'Care este cel mai mare număr de șase cifre care are cifra sutelor zero?', 999099, [999990, 909999], 'Pune nouă peste tot, iar la ordinul sutelor pune zero.'),
  ];
}
