// Matematică, clasa a IV-a: Adunarea și scăderea până la 1 000 000, fără trecere peste ordin: cu mii întregi, pe clase
// (descompunerea în clasa miilor și clasa unităților), în coloană cu șase coloane, numere cu cifre diferite, proba, o problemă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-fara-trecere', titlu: 'Adunăm și scădem până la 1 000 000, fără trecere', icon: '➕', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-fara-trecere'] };
export const CAPITOLE = ['Pornim', 'Pe clase', 'În coloană', 'Încearcă tu', 'Regula'];

// calculul în coloană, cu șase coloane: clasa miilor (SM, ZM, UM, albastru) și clasa unităților (S, Z, U, verde)
// nums = numerele scrise unul sub altul; r = cifrele rezultatului ({ u, z, s, um, zm, sm }); lum = coloana luminată; rTai = cifre tăiate
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['sm', 'zm', 'um', 's', 'z', 'u'];
const X = { sm: 70, zm: 120, um: 170, s: 240, z: 290, u: 340 };
const CUL = { sm: '#93c5fd', zm: '#93c5fd', um: '#93c5fd', s: '#86efac', z: '#86efac', u: '#86efac' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 44, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(6, ' '); return Object.fromEntries(P.map((p, i) => [p, c[i]])); };
// ultimele k cifre ale rezultatului n, așezate pe coloane
const rez = (n, k = 6) => Object.fromEntries(Object.entries(cifre(n)).slice(6 - k).filter(([, v]) => v !== ' '));
const coloana = (nums, semn, { r = {}, lum = '', rTai = [] } = {}) => {
  const ys = nums.length === 2 ? [95, 150] : [80, 125, 170];
  const yl = ys[ys.length - 1] + 36;
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 20, c: CUL[p], x: X[p], y: 22 })),
    ...nums.flatMap((n, j) => { const c = cifre(n); return P.map((p) => cif(`${'abc'[j]}${p}`, c[p], X[p], ys[j], { lumina: lum === p })); }),
    cif('semn', semn, 25, ys[ys.length - 1]),
    { k: 'linie', img: LINIE, m: 330, h: 6, x: 195, y: yl },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], yl + 42, { c: '#fde68a', tai: rTai.includes(p) })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 500, y: 60 + i * 52 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am adunat și am scăzut numere până la zece mii. Azi mergem până la un milion, fără trecere peste ordin.' },
  { c: 'C', poza: 'gandeste', t: 'Numere cu șase cifre? Sunt atât de lungi! Cum le adun?' },
  { c: 'B', poza: 'arata', t: 'Le citim pe clase, deci le putem aduna tot pe clase. Fără trecere peste ordin înseamnă că nicio coloană nu trece de nouă, iar la scădere sus avem mereu destul.', s: { obiecte: [], creta: ['clasa miilor | clasa unităților', 'SM ZM UM | S Z U'], cretaY: 130 } },

  // Pe clase
  { cap: 1, c: 'B', poza: 'arata', t: 'Încep cu mii întregi: trei sute douăzeci de mii plus o sută cincizeci de mii. Gândim ca la trei sute douăzeci plus o sută cincizeci, doar că numărăm mii. Obținem patru sute șaptezeci de mii.', s: { creta: ['320 + 150 = 470', '320 mii + 150 mii = 470 mii', '!320 000 + 150 000 = 470 000'], cretaY: 100 } },
  { c: 'B', q: { text: '860 000 − 340 000 = ?', rostit: 'Opt sute șaizeci de mii minus trei sute patruzeci de mii. Cât fac?', var: ['520 000', '52 000', '530 000'], corect: '520 000', bine: 'Bravo! Opt sute șaizeci minus trei sute patruzeci fac cinci sute douăzeci, deci rezultatul este cinci sute douăzeci de mii.', rau: 'Gândește-te la opt sute șaizeci minus trei sute patruzeci, adică cinci sute douăzeci. Numărăm mii: cinci sute douăzeci de mii.' }, s: { creta: ['860 000 − 340 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum un număr oarecare. Îl descompunem în clase: patru sute treizeci și cinci de mii două sute șaptezeci și unu înseamnă patru sute treizeci și cinci de mii și încă două sute șaptezeci și unu. Adunăm miile cu miile și unitățile cu unitățile.', s: { creta: ['435 271 + 324 513 = ?', 'mii: 435 + 324 = 759', 'unități: 271 + 513 = 784', '!435 271 + 324 513 = 759 784'], cretaY: 70 } },
  { c: 'B', q: { text: '648 975 − 213 450 = ?', rostit: 'Șase sute patruzeci și opt de mii nouă sute șaptezeci și cinci minus două sute treisprezece mii patru sute cincizeci. Scade miile din mii și unitățile din unități. Cât fac?', var: ['435 525', '435 425', '862 425'], corect: '435 525', bine: 'Corect! Șase sute patruzeci și opt minus două sute treisprezece fac patru sute treizeci și cinci de mii. Nouă sute șaptezeci și cinci minus patru sute cincizeci fac cinci sute douăzeci și cinci.', rau: 'Pe clase: șase sute patruzeci și opt minus două sute treisprezece fac patru sute treizeci și cinci, iar nouă sute șaptezeci și cinci minus patru sute cincizeci fac cinci sute douăzeci și cinci.' }, s: { creta: ['648 975 − 213 450 = ?', 'mii: 648 − 213 = ?', 'unități: 975 − 450 = ?'], cretaY: 100 } },

  // În coloană
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel mai sigur scriem în coloană. Acum avem șase coloane: trei pentru clasa miilor și trei pentru clasa unităților. Cinci sute douăzeci și patru de mii o sută treizeci și șase plus trei sute cincizeci și două de mii patru sute douăzeci și unu.', s: { obiecte: coloana([524136, 352421], '+'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem cu clasa unităților, din dreapta. Unități: șase plus unu, șapte. Zeci: trei plus doi, cinci. Sute: unu plus patru, cinci.', s: { obiecte: [...coloana([524136, 352421], '+', { r: rez(876557, 3), lum: 's' }), ...pasi(['U: 6 + 1 = 7', 'Z: 3 + 2 = 5', 'S: 1 + 4 = 5'])] } },
  { c: 'B', q: { text: '524 136 + 352 421 = ?', rostit: 'Continuă cu clasa miilor: patru plus doi, doi plus cinci, cinci plus trei. Care este suma?', var: ['876 557', '876 567', '875 557'], corect: '876 557', bine: 'Bravo! Șase unități de mii, șapte zeci de mii și opt sute de mii. Suma este opt sute șaptezeci și șase de mii cinci sute cincizeci și șapte.', rau: 'Patru plus doi fac șase, doi plus cinci fac șapte, cinci plus trei fac opt. Suma este opt sute șaptezeci și șase de mii cinci sute cincizeci și șapte.' }, s: { obiecte: [...coloana([524136, 352421], '+', { r: rez(876557, 3), lum: 'um' }), ...pasi(['U: 6 + 1 = 7', 'Z: 3 + 2 = 5', 'S: 1 + 4 = 5'])] } },
  { c: 'B', poza: 'bucuros', t: 'Gata! Am lucrat coloană cu coloană, de la unități până la sutele de mii.', s: { obiecte: [...coloana([524136, 352421], '+', { r: rez(876557) }), ...pasi(['UM: 4 + 2 = 6', 'ZM: 2 + 5 = 7', 'SM: 5 + 3 = 8'])], creta: ['!524 136 + 352 421 = 876 557'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Scăderea merge la fel, de la dreapta spre stânga. Nouă sute șaptezeci și opt de mii șase sute patruzeci și cinci minus patru sute douăzeci și cinci de mii trei sute doisprezece.', s: { obiecte: coloana([978645, 425312], '−', { lum: 'u' }), creta: [] } },
  { c: 'B', q: { text: '978 645 − 425 312 = ?', rostit: 'Scade pe rând: cinci minus doi, patru minus unu, șase minus trei, opt minus cinci, șapte minus doi, nouă minus patru. Ce obții?', var: ['553 333', '553 323', '543 333'], corect: '553 333', bine: 'Bravo! Trei, trei, trei, trei, cinci, cinci. Diferența este cinci sute cincizeci și trei de mii trei sute treizeci și trei.', rau: 'Pe rând: trei, trei, trei la clasa unităților, apoi trei, cinci, cinci la clasa miilor. Cinci sute cincizeci și trei de mii trei sute treizeci și trei.' } },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: diferența plus scăzătorul trebuie să dea descăzutul. Cinci sute cincizeci și trei de mii trei sute treizeci și trei plus patru sute douăzeci și cinci de mii trei sute doisprezece fac exact nouă sute șaptezeci și opt de mii șase sute patruzeci și cinci.', s: { obiecte: coloana([978645, 425312], '−', { r: rez(553333) }), creta: ['!553 333 + 425 312 = 978 645 ✔'], cretaY: 290 } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție când numerele nu au la fel de multe cifre! Șapte sute trei mii două sute cincizeci și opt plus patruzeci și două de mii cinci sute douăzeci. Scriem unitățile sub unități, iar la sutele de mii al doilea număr nu are nimic.', s: { obiecte: coloana([703258, 42520], '+', { lum: 'u' }), creta: [] } },
  { c: 'B', q: { text: '703 258 + 42 520 = ?', rostit: 'Șapte sute trei mii două sute cincizeci și opt plus patruzeci și două de mii cinci sute douăzeci. Cât fac?', var: ['745 778', '745 788', '705 778'], corect: '745 778', bine: 'Perfect! Opt, șapte, șapte, cinci, patru, iar sutele de mii rămân șapte. Șapte sute patruzeci și cinci de mii șapte sute șaptezeci și opt.', rau: 'Opt plus zero fac opt, cinci plus doi fac șapte, doi plus cinci fac șapte, trei plus doi fac cinci, zero plus patru fac patru, iar sutele de mii rămân șapte.' }, s: { obiecte: coloana([703258, 42520], '+', { lum: 'zm' }) } },
  { c: 'B', poza: 'arata', t: 'O problemă: un oraș de munte a avut într-un an două sute patruzeci și cinci de mii o sută treizeci de turiști. În anul următor au venit trei sute douăsprezece mii patru sute cincizeci de turiști.', s: { obiecte: [{ k: 'munte', e: '🏔️', m: 90, x: 312, y: 90 }, { k: 'an1', w: 'primul an: 245 130', box: true, m: 24, x: 170, y: 220 }, { k: 'an2', w: 'al doilea an: 312 450', box: true, m: 24, x: 450, y: 220 }], creta: [] } },
  { c: 'B', q: { text: 'Câți turiști au venit în cei doi ani?', rostit: 'Câți turiști au venit în total, în cei doi ani?', var: ['557 580', '557 680', '67 320'], corect: '557 580', bine: 'Bravo! Două sute patruzeci și cinci de mii o sută treizeci plus trei sute douăsprezece mii patru sute cincizeci fac cinci sute cincizeci și șapte de mii cinci sute optzeci de turiști.', rau: 'În total înseamnă că adunăm. Pe coloane: zero, opt, cinci, șapte, cinci, cinci. Cinci sute cincizeci și șapte de mii cinci sute optzeci.' }, s: { creta: ['245 130 + 312 450 = ?'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Așez cifrele pe clase și ordine, calculez de la unități spre sutele de mii, apoi fac proba.', s: { creta: ['!245 130 + 312 450 = 557 580'] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem numerele până la un milion, fără trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fără trecere peste ordin', randuri: ['Mii întregi: 320 mii + 150 mii = 470 mii.', 'Pe clase: adunăm miile cu miile, unitățile cu unitățile.', 'În coloană: unități sub unități, de la dreapta spre stânga.', 'Proba scăderii: 553 333 + 425 312 = 978 645.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie cifrele pe coloane, unitățile sub unități, și calculează pe rând, de la unități spre sutele de mii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('400 000 + 300 000 = ?', 'Patru sute de mii plus trei sute de mii. Cât fac?', '700 000', ['70 000', '100 000'], 'Gândește-te la patru sute plus trei sute, doar că numeri mii.'),
    e('765 000 − 240 000 = ?', 'Șapte sute șaizeci și cinci de mii minus două sute patruzeci de mii. Cât fac?', '525 000', ['535 000', '525 500'], 'Gândește-te la șapte sute șaizeci și cinci minus două sute patruzeci, apoi adaugă cuvântul mii.'),
    e('312 405 + 586 132 = ?', 'Trei sute douăsprezece mii patru sute cinci plus cinci sute optzeci și șase de mii o sută treizeci și doi. Cât fac?', '898 537', ['898 437', '897 537']),
    e('869 574 − 427 352 = ?', 'Opt sute șaizeci și nouă de mii cinci sute șaptezeci și patru minus patru sute douăzeci și șapte de mii trei sute cincizeci și doi. Cât fac?', '442 222', ['442 322', '432 222']),
    e('530 216 + 42 671 = ?', 'Cinci sute treizeci de mii două sute șaisprezece plus patruzeci și două de mii șase sute șaptezeci și unu. Cât fac?', '572 887', ['572 877', '956 926'], 'Patruzeci și două de mii șase sute șaptezeci și unu are doar cinci cifre: scrie unitățile sub unități.'),
    e('🧱 O fabrică avea 158 340 de cărămizi și a vândut 126 220. Câte au rămas?', 'O fabrică avea o sută cincizeci și opt de mii trei sute patruzeci de cărămizi și a vândut o sută douăzeci și șase de mii două sute douăzeci. Câte cărămizi au rămas?', '32 120', ['284 560', '32 220'], 'Au rămas înseamnă că scădem. Zeroul din fața rezultatului nu se scrie.'),
  ];
}
