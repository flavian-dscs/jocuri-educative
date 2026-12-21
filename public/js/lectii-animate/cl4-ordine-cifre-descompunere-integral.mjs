// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre ordinele numerelor, compunere și descompunere
// până la sute de mii – ce știm deja (cifra și numărul, ordinele U, Z, S, UM); ordinele și clasele (numerotate de la
// dreapta, fiecare de zece ori mai mare decât cel din dreapta lui); cifra fiecărui ordin și valoarea ei (zero pe un
// ordin gol); descompunerea ca sumă a valorilor cifrelor, ca sumă de produse și pe clase; compunerea (bucăți în orice
// ordine, zero pe ordinele goale, zece de un ordin fac unu din ordinul următor); câte mii / sute / zeci de mii are un
// număr în total (acoperim cifrele din dreapta); capcane (zerourile uitate, cifră – valoare – total, cum se schimbă
// numărul când crește o cifră); numere care îndeplinesc condiții date (cel mai mare / mic cu cifre diferite, cu cifre
// date, ghicitori). Programa: identificarea cifrelor unităților … sutelor de mii; compunerea și descompunerea; generarea
// de numere care îndeplinesc condiții date. Variantele De bază și Completă: cl4-ordine-cifre-descompunere(-complet).
// Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordine-cifre-descompunere-integral', baza: 'cl4-ordine-cifre-descompunere', titlu: 'Ordinele numerelor: compunere și descompunere până la sute de mii', icon: '🧱', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordine-cifre-descompunere'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ordinele și clasele', 'Cifra și valoarea ei', 'Descompunem', 'Compunem', 'Câte în total', 'Capcane', 'Numere după condiții', 'Fișa lecției'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 583 146
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// treptele ordinelor, de la sute de mii la unități: fiecare este de zece ori mai mare decât cea din dreapta ei
const ORDINE = [['100 000', 'sute de mii'], ['10 000', 'zeci de mii'], ['1 000', 'unități de mii'], ['100', 'sute'], ['10', 'zeci'], ['1', 'unități']]
  .map(([w, l], i) => ({ k: `o${i}`, w, l, box: true, bg: ['#93c5fd', '#bfdbfe', '#dbeafe', '#fde68a', '#fef3c7', '#fffbea'][i], m: 22, x: 62 + i * 100, y: 110 }));
// tabelul ordinelor: SM ZM UM | S Z U; `lum` = ordinele luminate, `val` = valoarea fiecărei cifre, `ord` = numărul ordinului,
// `acoperit` = câte cifre din dreapta acoperim (ca să vedem câte mii, sute sau zeci de mii are numărul în total)
const COLS = [['sm', 'SM', 100000], ['zm', 'ZM', 10000], ['um', 'UM', 1000], ['s', 'S', 100], ['z', 'Z', 10], ['u', 'U', 1]];
const XS = [92, 172, 252, 372, 452, 532];
const tabel = (n, { lum = [], val = false, ord = false, ascuns = false, acoperit = 0, y = 120 } = {}) => {
  const c = String(n).padStart(6, '0');
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: y - 95 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: y - 95 },
    ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[i], y: y - 52 })),
    ...COLS.map(([p, , v], i) => {
      const ascunsAici = ascuns || i >= 6 - acoperit;
      return { k: `c${p}`, w: ascunsAici ? (acoperit ? '■' : '?') : c[i], l: val ? fmt(Number(c[i]) * v) : ord ? `ordinul ${6 - i}` : undefined, box: true, m: 44, x: XS[i], y, bg: i >= 6 - acoperit ? '#cbd5e1' : lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) };
    }),
  ];
};
// tabelul de până acum: UM | S Z U
const tabel4 = (n, val = false) => [['UM', 172, 1000], ['S', 262, 100], ['Z', 352, 10], ['U', 442, 1]].flatMap(([w, x, v], i) => {
  const c = String(n).padStart(4, '0')[i];
  return [
    { k: `g${i}`, w, m: 26, c: '#fde68a', x, y: 70 },
    { k: `d${i}`, w: c, l: val ? fmt(Number(c) * v) : undefined, box: true, m: 46, x, y: 140 },
  ];
});

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre ordinele numerelor: cifra fiecărui ordin, cât valorează ea, cum desfacem un număr în bucăți și cum îl construim la loc.', s: { obiecte: [{ k: 'em', e: '🧱', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca un turn din cuburi, pe care îl desfac și îl construiesc iar?' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Doar că bucățile noastre sunt unități, zeci, sute, mii, zeci de mii și sute de mii.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Cifrele sunt semnele cu care scriem numerele: de la zero la nouă. Numărul este format din cifre, fiecare pe locul ei.', s: { obiecte: [], creta: ['cifrele: 0 1 2 3 4 5 6 7 8 9', 'numărul 4 527 are patru cifre'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'În clasa a treia, în patru mii cinci sute douăzeci și șapte, cifra patru stătea la unitățile de mii și valora patru mii. Cifra cinci, la sute, valora cinci sute.', s: { obiecte: tabel4(4527, true), creta: [] } },
  { c: 'B', q: { text: 'În 4 527, cât valorează cifra 2?', rostit: 'În numărul patru mii cinci sute douăzeci și șapte, cât valorează cifra doi?', var: [20, 2, 200], corect: 20, bine: 'Bravo! Cifra doi stă la zeci, deci valorează douăzeci.', rau: 'Cifra doi stă la zeci. Două zeci înseamnă douăzeci.' }, s: { obiecte: tabel4(4527) } },

  // Ordinele și clasele
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mai vin zecile de mii și sutele de mii. Uite toate ordinele, de la sute de mii la unități. Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', s: { obiecte: ORDINE, creta: ['10 unități de mii = 1 zece de mii', '10 zeci de mii = 1 sută de mii'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Ordinele se numără de la dreapta. Unitățile sunt ordinul întâi, zecile al doilea, sutele al treilea. Primele trei formează clasa unităților. Unitățile de mii, zecile de mii și sutele de mii sunt ordinele patru, cinci și șase: clasa miilor.', s: { obiecte: tabel(583146, { ord: true }), creta: [] } },
  { c: 'B', q: { text: 'Câte zeci de mii fac o sută de mii?', var: [10, 100, 1000], corect: 10, bine: 'Bravo! Zece zeci de mii fac o sută de mii.', rau: 'Ca să urcăm un ordin, ne trebuie zece din cel din dreapta lui: zece zeci de mii fac o sută de mii.' }, s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce ordin sunt unitățile de mii?', var: ['al patrulea', 'al treilea', 'al cincilea'], corect: 'al patrulea', bine: 'Corect! Unități, zeci, sute, apoi unitățile de mii: al patrulea ordin.', rau: 'Numărăm de la dreapta: unitățile, întâi; zecile, al doilea; sutele, al treilea; unitățile de mii, al patrulea.' }, s: { obiecte: tabel(583146, { ord: true, lum: ['um'] }) } },

  // Cifra și valoarea ei
  { cap: 3, c: 'B', poza: 'arata', t: 'Uite numărul cinci sute optzeci și trei de mii o sută patruzeci și șase. Cifra sutelor de mii este cinci, cifra zecilor de mii este opt, cifra unităților de mii este trei.', s: { obiecte: tabel(583146, { lum: ['sm', 'zm', 'um'] }) } },
  { c: 'B', poza: 'arata', t: 'Sub fiecare cifră am scris cât valorează. Cifra cinci, de la sutele de mii, valorează cinci sute de mii. Cifra opt valorează optzeci de mii. Valoarea unei cifre depinde de ordinul pe care stă.', s: { obiecte: tabel(583146, { val: true, lum: ['sm', 'zm'] }) } },
  { c: 'B', q: { text: 'În 583 146, cât valorează cifra 3?', rostit: 'În numărul cinci sute optzeci și trei de mii o sută patruzeci și șase, cât valorează cifra trei?', var: [3000, 300, 30000, 3], corect: 3000, bine: 'Corect! Cifra trei stă la unitățile de mii, deci valorează trei mii.', rau: 'Cifra trei stă pe ordinul al patrulea, la unitățile de mii. Valoarea ei este trei mii.' }, s: { obiecte: tabel(583146, { lum: ['um'] }) } },
  { c: 'B', poza: 'arata', t: 'Aceeași cifră poate valora mult sau puțin. În șapte sute șapte mii șapte sute șapte, primul șapte valorează șapte sute de mii, iar ultimul doar șapte.', s: { obiecte: tabel(707707, { val: true }) } },
  { c: 'B', poza: 'arata', t: 'Când pe un ordin stă zero, acel ordin e gol: nu are nimic. Dar zero nu se sare la scriere, pentru că ține locul și păstrează celelalte cifre pe ordinele lor.', s: { obiecte: tabel(707707, { lum: ['zm', 'z'] }) } },
  { c: 'B', q: { text: 'În 936 471, care este cifra zecilor de mii?', rostit: 'În numărul nouă sute treizeci și șase de mii patru sute șaptezeci și unu, care este cifra zecilor de mii?', var: [3, 9, 6], corect: 3, bine: 'Bravo! Zecile de mii stau pe locul al doilea de la stânga, adică pe ordinul al cincilea: trei.', rau: 'Zecile de mii sunt ordinul al cincilea de la dreapta. Acolo stă cifra trei.' }, s: { obiecte: tabel(936471) } },

  // Descompunem
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum descompunem numărul ca sumă a valorilor cifrelor: cinci sute de mii, plus optzeci de mii, plus trei mii, plus o sută, plus patruzeci, plus șase.', s: { obiecte: tabel(583146, { val: true }), creta: ['583 146 = 500 000 + 80 000 + 3 000', '+ 100 + 40 + 6'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Fiecare bucată se poate scrie și ca înmulțire. Cinci sute de mii înseamnă de cinci ori o sută de mii. Optzeci de mii înseamnă de opt ori zece mii. Aceasta este descompunerea ca sumă de produse.', s: { creta: ['583 146 = 5 × 100 000 + 8 × 10 000', '+ 3 × 1 000 + 1 × 100 + 4 × 10 + 6'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Mai putem descompune și pe clase: cinci sute optzeci și trei de mii, plus o sută patruzeci și șase.', s: { obiecte: tabel(583146, { lum: ['sm', 'zm', 'um'] }), creta: ['583 146 = 583 000 + 146'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care este descompunerea pe clase a lui 618 205?', rostit: 'Care este descompunerea pe clase a numărului șase sute optsprezece mii două sute cinci?', var: ['618 000 + 205', '618 + 205', '600 000 + 205'], corect: '618 000 + 205', bine: 'Bravo! Clasa miilor valorează șase sute optsprezece mii, iar clasa unităților, două sute cinci.', rau: 'Pe clase: clasa miilor, șase sute optsprezece mii, plus clasa unităților, două sute cinci.' }, s: { obiecte: tabel(618205, { lum: ['sm', 'zm', 'um'] }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul are zerouri? Le scriu și pe ele în sumă?', s: { obiecte: tabel(610072, { val: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu. În sumă sărim ordinele goale: șase sute de mii, plus zece mii, plus șaptezeci, plus doi. Dar în număr zerourile rămân pe locul lor.', s: { obiecte: tabel(610072, { val: true, lum: ['um', 's'] }), creta: ['610 072 = 600 000 + 10 000 + 70 + 2'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care este descompunerea lui 205 030?', rostit: 'Care este descompunerea numărului două sute cinci mii treizeci?', var: ['200 000 + 5 000 + 30', '200 000 + 50 000 + 30', '20 000 + 5 000 + 3'], corect: '200 000 + 5 000 + 30', bine: 'Corect! Două sute de mii, cinci mii și treizeci. Ordinele goale nu apar în sumă.', rau: 'Cifra doi valorează două sute de mii, cinci stă la unitățile de mii, iar trei la zeci: două sute de mii plus cinci mii plus treizeci.' }, s: { obiecte: tabel(205030), creta: [] } },

  // Compunem
  { cap: 5, c: 'B', poza: 'arata', t: 'Compunerea este drumul invers: din bucăți construim numărul. Eu dau bucățile, tu compui: patru sute de mii, nouă sute și treizeci de mii.', s: { obiecte: tabel(430900, { ascuns: true }), creta: ['400 000 + 900 + 30 000 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Așez fiecare bucată pe ordinul ei: patru la sutele de mii, trei la zecile de mii, nouă la sute. Pe celelalte ordine pun zero: patru sute treizeci de mii nouă sute!', s: { obiecte: tabel(430900, { lum: ['sm', 'zm', 's'] }), creta: ['400 000 + 900 + 30 000 = 430 900'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ordinea în care primim bucățile nu contează. Contează doar ca fiecare cifră să ajungă pe ordinul ei.' },
  { c: 'B', q: { text: '2 × 100 000 + 7 × 1 000 + 9 × 10 = ?', rostit: 'Doi ori o sută de mii, plus șapte ori o mie, plus nouă ori zece. Ce număr compunem?', var: [207090, 270090, 207900, 2790], corect: 207090, bine: 'Bravo! Două sute de mii, șapte mii și nouăzeci. Pe ordinele goale am pus zero.', rau: 'Avem două sute de mii, șapte mii și nouăzeci. Pe ordinele goale punem zero: doi, zero, șapte, zero, nouă, zero.' }, s: { obiecte: [], creta: ['2 × 100 000 + 7 × 1 000 + 9 × 10 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Uneori primim mai mult de nouă dintr-un ordin. Trei sute de mii și douăsprezece mii: douăsprezece mii înseamnă o zece de mii și două mii. Numărul este trei sute douăsprezece mii.', s: { obiecte: [nr('r', '312 000', 312, 260, { m: 44 })], creta: ['300 000 + 12 000 = ?', '12 000 = 10 000 + 2 000'], cretaY: 90 } },
  { c: 'B', q: { text: '5 sute de mii + 4 zeci de mii + 15 unități = ?', rostit: 'Cinci sute de mii, plus patru zeci de mii, plus cincisprezece unități. Ce număr compunem?', var: [540015, 540150, 545000], corect: 540015, bine: 'Corect! Cincisprezece unități înseamnă o zece și cinci unități: cinci sute patruzeci de mii cincisprezece.', rau: 'Cincisprezece unități sunt o zece și cinci unități. Numărul este cinci sute patruzeci de mii cincisprezece.' }, s: { obiecte: [], creta: ['5 SM + 4 ZM + 15 U = ?'], cretaY: 150 } },

  // Câte în total
  { cap: 6, c: 'B', poza: 'arata', t: 'Altă întrebare: câte mii are un număr în total? Acoperim clasa unităților și citim ce rămâne. Cinci sute optzeci și trei de mii o sută patruzeci și șase are în total cinci sute optzeci și trei de mii.', s: { obiecte: tabel(583146, { acoperit: 3 }), creta: ['583 146 are în total 583 de mii'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La fel pentru alte ordine. Câte zeci de mii are în total? Acoperim ultimele patru cifre și rămâne cincizeci și opt. Câte sute? Acoperim doar zecile și unitățile și citim ce rămâne.', s: { obiecte: tabel(583146, { acoperit: 4 }), creta: ['zeci de mii în total: 58', 'sute în total: 5 831'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte mii are în total numărul 407 950?', rostit: 'Câte mii are în total numărul patru sute șapte mii nouă sute cincizeci?', var: [407, 7, 40, 4079], corect: 407, bine: 'Corect! Acoperim clasa unităților și rămâne patru sute șapte.', rau: 'Acoperim ultimele trei cifre, adică clasa unităților. Rămâne patru sute șapte: atâtea mii are numărul în total.' }, s: { obiecte: tabel(407950, { acoperit: 3 }), creta: [] } },
  { c: 'B', q: { text: '45 300 de lei în bancnote de 100 de lei. Câte bancnote?', rostit: 'Patruzeci și cinci de mii trei sute de lei, numai în bancnote de o sută de lei. Câte bancnote sunt?', var: [453, 45, 4530, 3], corect: 453, bine: 'Corect! Câte sute are numărul în total? Patru sute cincizeci și trei: atâtea bancnote.', rau: 'Ne întrebăm câte sute are numărul în total. Acoperim ultimele două cifre și rămâne patru sute cincizeci și trei.' }, s: { obiecte: [{ k: 'bani', e: '💵', m: 100, x: 312, y: 120 }] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: uităm zerourile când compunem. Cinci sute de mii, șase mii și opt nu se scrie cinci, șase, opt. Numărul are șase ordine, iar cele goale primesc zero.', s: { obiecte: [], creta: ['500 000 + 6 000 + 8', 'greșit: 568', 'corect: 506 008'], cretaY: 120 } },
  { c: 'B', q: { text: '300 000 + 4 000 + 20 = ?', rostit: 'Trei sute de mii plus patru mii plus douăzeci. Ce număr compunem?', var: [304020, 342000, 30420, 304200], corect: 304020, bine: 'Bravo! Trei, zero, patru în clasa miilor, apoi zero, doi, zero în clasa unităților.', rau: 'Fiecare bucată merge la ordinul ei. Restul sunt zerouri: trei sute patru mii douăzeci.' }, s: { creta: ['300 000 + 4 000 + 20 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: încurcăm trei întrebări. În trei sute cincizeci și două de mii șapte sute, cifra unităților de mii este doi. Valoarea ei este două mii. Dar în total, numărul are trei sute cincizeci și două de mii.', s: { obiecte: tabel(352700, { lum: ['um'] }), creta: ['cifra unităților de mii: 2', 'valoarea ei: 2 000', 'mii în total: 352'], cretaY: 220 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: când o cifră crește cu unu, numărul crește cu valoarea ordinului ei. Dacă în două sute patruzeci și cinci de mii trei sute optsprezece crește cifra zecilor de mii, numărul crește cu zece mii, nu cu unu.', s: { obiecte: tabel(255318, { lum: ['zm'] }), creta: ['245 318 → 255 318', 'cu 10 000 mai mult'], cretaY: 250 } },
  { c: 'B', q: { text: 'În 619 405, cifra sutelor de mii scade cu 1. Ce număr obținem?', rostit: 'În numărul șase sute nouăsprezece mii patru sute cinci, cifra sutelor de mii scade cu unu. Ce număr obținem?', var: [519405, 618405, 609405, 619404], corect: 519405, bine: 'Corect! Numărul scade cu o sută de mii: cinci sute nouăsprezece mii patru sute cinci.', rau: 'Se schimbă doar cifra sutelor de mii: șase devine cinci. Numărul scade cu o sută de mii.' }, s: { obiecte: tabel(619405, { lum: ['sm'] }), creta: [] } },

  // Numere după condiții
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum generăm numere după condiții. Cel mai mare număr de șase cifre, cu toate cifrele diferite: punem cifrele de la cea mai mare la cea mai mică. Nouă sute optzeci și șapte de mii șase sute cincizeci și patru.', s: { obiecte: [nr('max', '987 654', 312, 110, { m: 52, l: 'cel mai mare, cu cifre diferite' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și cel mai mic, cu toate cifrele diferite? Zero nu poate sta primul, deci începem cu unu. Apoi zero, doi, trei, patru și cinci: o sută două mii trei sute patruzeci și cinci.', s: { obiecte: [nr('max', '987 654', 180, 110, { m: 40, l: 'cel mai mare' }), nr('min', '102 345', 444, 110, { m: 40, bg: '#dcfce7', l: 'cel mai mic' })] } },
  { c: 'B', q: { text: 'Cu cifrele 7, 0, 3, 9, 1, 5, folosite câte o dată, care e cel mai mare număr?', rostit: 'Cu cifrele șapte, zero, trei, nouă, unu și cinci, folosite câte o dată, care este cel mai mare număr de șase cifre?', var: [975310, 975301, 957310, 103579], corect: 975310, bine: 'Bravo! De la cea mai mare cifră la cea mai mică: nouă, șapte, cinci, trei, unu, zero.', rau: 'Pentru cel mai mare număr, cifrele merg de la mare la mică: nouă, șapte, cinci, trei, unu și, la final, zero.' }, s: { obiecte: [7, 0, 3, 9, 1, 5].map((d, i) => nr(`cf${i}`, d, 112 + i * 80, 130, { bg: '#fde68a', m: 44 })) } },
  { c: 'B', q: { text: 'Cu aceleași cifre, care e cel mai mic număr de 6 cifre?', rostit: 'Cu aceleași cifre, folosite câte o dată, care este cel mai mic număr de șase cifre?', var: [103579, 13579, 975310], corect: 103579, bine: 'Corect! Zero nu poate fi primul, deci începem cu unu, apoi zero, apoi celelalte crescător.', rau: 'Cel mai mic începe cu cea mai mică cifră diferită de zero: unu. Apoi zero, trei, cinci, șapte, nouă.' } },
  { c: 'B', poza: 'arata', t: 'Și o ghicitoare. Sunt un număr de șase cifre. Cifra sutelor de mii este doi, iar cifra zecilor de mii este dublul ei. La unitățile de mii am zero, iar în clasa unităților am trei sute cincisprezece.', s: { obiecte: tabel(240315, { ascuns: true }) } },
  { c: 'B', q: { text: 'Ce număr sunt?', var: [240315, 204315, 420315, 240513], corect: 240315, bine: 'Bravo! Dublul lui doi este patru. Doi, patru, zero, apoi trei, unu, cinci.', rau: 'Dublul lui doi este patru, deci la zecile de mii stă patru. Numărul este două sute patruzeci de mii trei sute cincisprezece.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Știu cifra fiecărui ordin și cât valorează ea. Pot desface un număr în mai multe feluri și îl pot construi după indicii.', s: { obiecte: tabel(240315, { val: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ordinele, de la dreapta: unități, zeci, sute, unități de mii, zeci de mii, sute de mii.', 'Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', 'Valoarea cifrei depinde de ordinul pe care stă.', 'Descompunem ca sumă a valorilor cifrelor, ca sumă de produse sau pe clase.', 'Compunem: fiecare cifră la ordinul ei, iar zero pe ordinele goale.', 'Câte mii are numărul în total? Acoperim clasa unităților.', 'Cel mai mare număr cu cifre diferite: cifrele de la mare la mică.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Valoarea cifrei: cât valorează cifra pe ordinul ei.', 'A descompune: a desface un număr în bucăți.', 'A compune: a construi numărul din bucăți.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ordinele, de la dreapta: U (1), Z (2), S (3) – clasa unităților; UM (4), ZM (5), SM (6) – clasa miilor.',
    'Fiecare ordin este de 10 ori mai mare decât cel din dreapta: 10 UM = 1 ZM; 10 ZM = 1 SM.',
    'Valoarea cifrei depinde de ordin: în 583 146, cifra 8 valorează 80 000, iar cifra 6 valorează 6.',
    'Descompunerea ca sumă: 583 146 = 500 000 + 80 000 + 3 000 + 100 + 40 + 6.',
    'Ca sumă de produse: 583 146 = 5 × 100 000 + 8 × 10 000 + 3 × 1 000 + 1 × 100 + 4 × 10 + 6. Pe clase: 583 000 + 146.',
    'La compunere, fiecare cifră merge pe ordinul ei, iar ordinele goale primesc 0: 500 000 + 6 000 + 8 = 506 008.',
    'Câte mii are numărul în total? Acoperim clasa unităților: 407 950 are 407 mii.',
    'Cel mai mare număr cu cifre diferite: 987 654; cel mai mic: 102 345.',
  ],
  cuvinte: [
    { cuvant: 'ordin', sens: 'locul unei cifre în număr: unități, zeci, sute, unități de mii…' },
    { cuvant: 'valoarea cifrei', sens: 'cât valorează cifra pe ordinul pe care stă' },
    { cuvant: 'a descompune', sens: 'a desface un număr în bucăți: sute de mii, zeci de mii…' },
    { cuvant: 'a compune', sens: 'a construi un număr din bucăți' },
  ],
  intrebari: [
    { q: 'Descompune numărul 360 409 ca sumă.', r: '300 000 + 60 000 + 400 + 9' },
    { q: 'Compune: 8 × 100 000 + 2 × 1 000 + 5 × 10.', r: '802 050' },
    { q: 'Câte zeci de mii are în total numărul 274 600?', r: '27' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ordinele, de la stânga: sute de mii, zeci de mii, unități de mii, sute, zeci, unități. Valoarea cifrei depinde de ordinul ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce ordin sunt sutele de mii?', null, 'al șaselea', ['al cincilea', 'al patrulea'], 'Numără ordinele de la dreapta.'),
    e('În 936 471, care este cifra sutelor?', 'În numărul nouă sute treizeci și șase de mii patru sute șaptezeci și unu, care este cifra sutelor?', 4, [6, 9]),
    e('În 158 204, cât valorează cifra 5?', 'În numărul o sută cincizeci și opt de mii două sute patru, cât valorează cifra cinci?', 50000, [5000, 500000]),
    e('700 000 + 30 000 + 400 + 8 = ?', 'Șapte sute de mii plus treizeci de mii plus patru sute plus opt. Ce număr compunem?', 730408, [734008, 730480], 'Așază fiecare bucată pe ordinul ei. Pe ordinele goale pune zero.'),
    // mediu
    e('4 × 100 000 + 6 × 1 000 + 2 × 10 = ?', 'Patru ori o sută de mii, plus șase ori o mie, plus doi ori zece. Ce număr compunem?', 406020, [460020, 406200], 'Patru sute de mii, șase mii și douăzeci. Pe ordinele goale pune zero.'),
    e('Care este descompunerea lui 90 607?', 'Care este descompunerea numărului nouăzeci de mii șase sute șapte?', '90 000 + 600 + 7', ['90 000 + 60 + 7', '9 000 + 600 + 7'], 'Cifra nouă stă la zecile de mii, șase la sute, șapte la unități.'),
    e('Câte sute are în total numărul 82 500?', 'Câte sute are în total numărul optzeci și două de mii cinci sute?', 825, [5, 82], 'Acoperă cifrele zecilor și unităților. Ce rămâne este numărul de sute.'),
    e('Câte unități de mii fac o zece de mii?', null, 10, [100, 1000], 'Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.'),
    e('În 375 120, cifra unităților de mii crește cu 2. Ce număr obținem?', 'În numărul trei sute șaptezeci și cinci de mii o sută douăzeci, cifra unităților de mii crește cu doi. Ce număr obținem?', 377120, [375320, 395120], 'Se schimbă doar cifra unităților de mii: numărul crește cu două mii.'),
    // de gândire
    e('3 sute de mii + 14 mii + 6 sute = ?', 'Trei sute de mii, plus paisprezece mii, plus șase sute. Ce număr compunem?', 314600, [300146, 3146], 'Paisprezece mii înseamnă o zece de mii și patru mii.'),
    e('Cel mai mic număr de 6 cifre, toate diferite, cu cifra unităților 9 = ?', 'Care este cel mai mic număr de șase cifre, cu toate cifrele diferite, care are cifra unităților nouă?', 102349, [102345, 123459], 'Pune nouă la unități. Pe primul loc pune unu, apoi cele mai mici cifre rămase.'),
    e('SM = 4, ZM e cu 1 mai mare, UM = 0, clasa unităților = 207. Ce număr?', 'Cifra sutelor de mii este patru, cifra zecilor de mii este cu unu mai mare, la unitățile de mii este zero, iar clasa unităților este două sute șapte. Ce număr este?', 450207, [405207, 452070], 'Cu unu mai mare decât patru este cinci. Clasa miilor: patru, cinci, zero.'),
    e('Care este cel mai mare număr de 6 cifre cu toate cifrele egale?', 'Care este cel mai mare număr de șase cifre cu toate cifrele egale?', 999999, [111111, 987654], 'Toate cifrele la fel, cât mai mari.'),
  ];
}
