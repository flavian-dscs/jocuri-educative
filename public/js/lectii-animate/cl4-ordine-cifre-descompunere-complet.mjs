// Matematică, clasa a IV-a: Ordinele numerelor până la sute de mii, pe larg: ordinele numerotate de la 1 la 6 (fiecare de zece ori
// mai mare decât cel din dreapta), cifra și valoarea ei, descompunerea ca sumă și ca sumă de produse (4 × 100 000 + …), descompunerea
// pe clase și câte mii / zeci de mii are un număr în total, compunerea din bucăți amestecate, capcanele (zerourile uitate, cifră,
// valoare și „câte în total”, cum se schimbă numărul când crește o cifră), numere generate după condiții, bancnote. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordine-cifre-descompunere-complet', baza: 'cl4-ordine-cifre-descompunere', titlu: 'Ordinele numerelor: compunere și descompunere până la sute de mii', icon: '🧱', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordine-cifre-descompunere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 583 146
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// treptele ordinelor, de la unități la sute de mii: fiecare este de zece ori mai mare decât cea din dreapta ei
const ORDINE = [['100 000', 'sute de mii'], ['10 000', 'zeci de mii'], ['1 000', 'unități de mii'], ['100', 'sute'], ['10', 'zeci'], ['1', 'unități']]
  .map(([w, l], i) => ({ k: `o${i}`, w, l, box: true, bg: ['#93c5fd', '#bfdbfe', '#dbeafe', '#fde68a', '#fef3c7', '#fffbea'][i], m: 22, x: 62 + i * 100, y: 110 }));
// tabelul ordinelor: SM ZM UM | S Z U; `lum` = ordinele luminate, `val` = valoarea fiecărei cifre, `ord` = numărul ordinului,
// `acoperit` = câte cifre din dreapta acoperim (ca să vedem câte mii sau zeci de mii are numărul în total)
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm cât valorează fiecare cifră dintr-un număr de șase cifre. Apoi desfacem numerele în bucăți, în mai multe feluri, și le construim la loc.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am lucrat cu mii, sute, zeci și unități. Ce mai vine acum?' },
  { c: 'B', poza: 'arata', t: 'Mai vin zecile de mii și sutele de mii. Uite toate ordinele, de la sute de mii la unități. Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', s: { obiecte: ORDINE, creta: ['10 unități de mii = 1 zece de mii', '10 zeci de mii = 1 sută de mii'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Ordinele se numără de la dreapta. Unitățile sunt ordinul întâi, zecile al doilea, sutele al treilea. Apoi unitățile de mii, zecile de mii și sutele de mii sunt ordinele patru, cinci și șase. Primele trei formează clasa unităților, următoarele trei, clasa miilor.', s: { obiecte: tabel(583146, { ord: true }), creta: [] } },
  { c: 'B', q: { text: 'Câte zeci de mii fac o sută de mii?', rostit: null, var: [10, 100, 1000], corect: 10, bine: 'Bravo! Fiecare ordin este de zece ori mai mare decât cel din dreapta lui. Zece zeci de mii fac o sută de mii.', rau: 'Zecile de mii stau chiar în dreapta sutelor de mii. Ca să urcăm un ordin, ne trebuie zece: zece zeci de mii fac o sută de mii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite numărul cinci sute optzeci și trei de mii o sută patruzeci și șase. Sub fiecare cifră am scris cât valorează. Cifra cinci, de la sutele de mii, valorează cinci sute de mii. Cifra opt valorează optzeci de mii.', s: { obiecte: tabel(583146, { val: true, lum: ['sm'] }) } },
  { c: 'B', q: { text: 'În 583 146, cât valorează cifra 3?', rostit: 'În numărul cinci sute optzeci și trei de mii o sută patruzeci și șase, cât valorează cifra trei?', var: [3000, 300, 30000, 3], corect: 3000, bine: 'Corect! Cifra trei stă la unitățile de mii, deci valorează trei mii.', rau: 'Cifra trei stă pe ordinul al patrulea, la unitățile de mii. Valoarea ei este trei mii.' }, s: { obiecte: tabel(583146, { lum: ['um'] }) } },
  { c: 'B', poza: 'arata', t: 'Acum descompunem numărul ca sumă a valorilor cifrelor: cinci sute de mii, plus optzeci de mii, plus trei mii, plus o sută, plus patruzeci, plus șase.', s: { obiecte: tabel(583146, { val: true }), creta: ['583 146 = 500 000 + 80 000 + 3 000', '+ 100 + 40 + 6'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Fiecare bucată se poate scrie și ca înmulțire. Cinci sute de mii înseamnă de cinci ori o sută de mii. Optzeci de mii înseamnă de opt ori zece mii, iar trei mii, de trei ori o mie.', s: { creta: ['583 146 = 5 × 100 000 + 8 × 10 000', '+ 3 × 1 000 + 1 × 100 + 4 × 10 + 6'], cretaY: 250 } },
  { c: 'B', q: { text: '2 × 100 000 + 7 × 1 000 + 9 × 10 = ?', rostit: 'Doi ori o sută de mii, plus șapte ori o mie, plus nouă ori zece. Ce număr compunem?', var: [207090, 270090, 207900, 2790], corect: 207090, bine: 'Bravo! Două sute de mii, șapte mii și nouăzeci: două sute șapte mii nouăzeci. Zecile de mii, sutele și unitățile primesc zero.', rau: 'Avem două sute de mii, șapte mii și nouăzeci. Pe ordinele goale punem zero: doi, zero, șapte, zero, nouă, zero.' }, s: { obiecte: [], creta: ['2 × 100 000 + 7 × 1 000 + 9 × 10 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Mai putem descompune și pe clase: cinci sute optzeci și trei de mii, plus o sută patruzeci și șase. Deci numărul are în total cinci sute optzeci și trei de mii.', s: { obiecte: tabel(583146, { lum: ['sm', 'zm', 'um'] }), creta: ['583 146 = 583 000 + 146', 'în total: 583 de mii'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Un truc: ca să aflăm câte mii are un număr în total, acoperim clasa unităților. Ca să aflăm câte zeci de mii are, acoperim ultimele patru cifre. Aici rămâne cincizeci și opt: numărul are cincizeci și opt de zeci de mii.', s: { obiecte: tabel(583146, { acoperit: 4 }), creta: ['583 146 are 58 de zeci de mii în total'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câte mii are în total numărul 407 950?', rostit: 'Câte mii are în total numărul patru sute șapte mii nouă sute cincizeci?', var: [407, 7, 40, 4079], corect: 407, bine: 'Corect! Acoperim clasa unităților și rămâne patru sute șapte. Numărul are în total patru sute șapte mii.', rau: 'Acoperim ultimele trei cifre, adică clasa unităților. Rămâne patru sute șapte: atâtea mii are numărul în total.' }, s: { obiecte: tabel(407950, { acoperit: 3 }), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Eu dau bucățile, tu compui numărul: patru sute de mii, nouă sute și trei zeci de mii.', s: { obiecte: tabel(430900, { ascuns: true }), creta: ['400 000 + 900 + 30 000 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Așez fiecare bucată pe ordinul ei: patru la sutele de mii, trei la zecile de mii, nouă la sute. Pe celelalte ordine pun zero: patru sute treizeci de mii nouă sute!', s: { obiecte: tabel(430900, { lum: ['sm', 'zm', 's'] }), creta: ['400 000 + 900 + 30 000 = 430 900'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ordinea în care primim bucățile nu contează. Acum invers: descompune tu numărul șase sute zece mii șaptezeci și doi.', s: { obiecte: tabel(610072), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Șase sute de mii, plus zece mii, plus șaptezeci, plus doi. Unitățile de mii și sutele sunt zero, așa că le sar.', s: { obiecte: tabel(610072, { val: true }), creta: ['610 072 = 600 000 + 10 000 + 70 + 2'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! În sumă le sari, dar în număr ele rămân: pe ordinul al patrulea și pe al treilea stă zero. Așa știm că cifra unităților de mii este zero.', s: { obiecte: tabel(610072, { val: true, lum: ['um', 's'] }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: uităm zerourile când compunem. Cinci sute de mii, șase mii și opt nu se scrie cinci, șase, opt. Numărul are șase ordine, iar cele goale primesc zero.', s: { obiecte: [], creta: ['500 000 + 6 000 + 8', 'greșit: 568', 'corect: 506 008'], cretaY: 120 } },
  { c: 'B', q: { text: '300 000 + 4 000 + 20 = ?', rostit: 'Trei sute de mii plus patru mii plus douăzeci. Ce număr compunem?', var: [304020, 342000, 30420, 304200], corect: 304020, bine: 'Bravo! Trei, zero, patru în clasa miilor, apoi zero, doi, zero în clasa unităților.', rau: 'Fiecare bucată merge la ordinul ei: trei la sutele de mii, patru la unitățile de mii, doi la zeci. Restul sunt zerouri: trei sute patru mii douăzeci.' }, s: { creta: ['300 000 + 4 000 + 20 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încurcăm trei întrebări. În trei sute cincizeci și două de mii șapte sute, cifra unităților de mii este doi. Valoarea ei este două mii. Dar în total, numărul are trei sute cincizeci și două de mii.', s: { obiecte: tabel(352700, { lum: ['um'] }), creta: ['cifra unităților de mii: 2', 'valoarea ei: 2 000', 'mii în total: 352'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când o cifră crește cu unu, numărul crește cu valoarea ordinului ei. Dacă în două sute patruzeci și cinci de mii trei sute optsprezece crește cifra zecilor de mii, numărul crește cu zece mii, nu cu unu.', s: { obiecte: tabel(255318, { lum: ['zm'] }), creta: ['245 318 → 255 318', 'cu 10 000 mai mult'], cretaY: 250 } },
  { c: 'B', q: { text: 'În 619 405, cifra sutelor de mii scade cu 1. Ce număr obținem?', rostit: 'În numărul șase sute nouăsprezece mii patru sute cinci, cifra sutelor de mii scade cu unu. Ce număr obținem?', var: [519405, 618405, 609405, 619404], corect: 519405, bine: 'Corect! Șase sute de mii devin cinci sute de mii. Numărul scade cu o sută de mii: cinci sute nouăsprezece mii patru sute cinci.', rau: 'Se schimbă doar cifra sutelor de mii: șase devine cinci. Numărul scade cu o sută de mii și devine cinci sute nouăsprezece mii patru sute cinci.' }, s: { obiecte: tabel(619405, { lum: ['sm'] }), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum generăm numere după condiții. Vrem cel mai mare număr de șase cifre, cu toate cifrele diferite. Punem pe primul loc cea mai mare cifră, apoi pe următoarea: nouă sute optzeci și șapte de mii șase sute cincizeci și patru.', s: { obiecte: [nr('max', '987 654', 312, 110, { m: 52, l: 'cel mai mare, cu cifre diferite' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și cel mai mic număr de șase cifre, cu toate cifrele diferite? Zero nu poate sta primul, deci începem cu unu. Apoi zero, doi, trei, patru și cinci: o sută două mii trei sute patruzeci și cinci.', s: { obiecte: [nr('max', '987 654', 180, 110, { m: 40, l: 'cel mai mare' }), nr('min', '102 345', 444, 110, { m: 40, bg: '#dcfce7', l: 'cel mai mic' })] } },
  { c: 'B', q: { text: 'Cu cifrele 7, 0, 3, 9, 1, 5, folosite câte o dată, care e cel mai mare număr?', rostit: 'Cu cifrele șapte, zero, trei, nouă, unu și cinci, folosite câte o dată, care este cel mai mare număr de șase cifre?', var: [975310, 975301, 957310, 103579], corect: 975310, bine: 'Bravo! Punem cifrele de la cea mai mare la cea mai mică: nouă, șapte, cinci, trei, unu, zero.', rau: 'Pentru cel mai mare număr, cifrele merg de la mare la mică: nouă, șapte, cinci, trei, unu și, la final, zero.' }, s: { obiecte: [7, 0, 3, 9, 1, 5].map((d, i) => nr(`cf${i}`, d, 112 + i * 80, 130, { bg: '#fde68a', m: 44 })) } },
  { c: 'B', poza: 'arata', t: 'Descompunerea ne ajută și la bani. Un magazin duce la bancă patruzeci și cinci de mii trei sute de lei, numai în bancnote de câte o sută de lei. Câte bancnote sunt? Ne întrebăm câte sute are numărul în total.', s: { obiecte: [{ k: 'bani', e: '💵', m: 100, x: 312, y: 100 }], creta: ['45 300 lei = ? bancnote de 100 lei'], cretaY: 230 } },
  { c: 'B', q: { text: '45 300 de lei în bancnote de 100 de lei. Câte bancnote?', rostit: 'Patruzeci și cinci de mii trei sute de lei, numai în bancnote de o sută de lei. Câte bancnote sunt?', var: [453, 45, 4530, 3], corect: 453, bine: 'Corect! Acoperim zecile și unitățile și rămâne patru sute cincizeci și trei. Atâtea sute are numărul, deci atâtea bancnote.', rau: 'Câte sute are numărul în total? Acoperim ultimele două cifre și rămâne patru sute cincizeci și trei: atâtea bancnote.' } },
  { c: 'B', poza: 'arata', t: 'Și o ghicitoare. Sunt un număr de șase cifre. Cifra sutelor de mii este doi, iar cifra zecilor de mii este dublul ei. La unitățile de mii am zero, iar în clasa unităților am trei sute cincisprezece.', s: { obiecte: tabel(240315, { ascuns: true }), creta: [] } },
  { c: 'B', q: { text: 'Ce număr sunt?', rostit: null, var: [240315, 204315, 420315, 240513], corect: 240315, bine: 'Bravo! Dublul lui doi este patru. Doi, patru, zero în clasa miilor și trei, unu, cinci în clasa unităților.', rau: 'Dublul lui doi este patru, deci la zecile de mii stă patru. Numărul este două sute patruzeci de mii trei sute cincisprezece.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Știu cifra fiecărui ordin și cât valorează ea. Pot desface un număr în mai multe feluri și îl pot construi după indicii.', s: { obiecte: tabel(240315, { val: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre ordine, compunere și descompunere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinele: compunem și descompunem', randuri: ['Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', 'Valoarea cifrei depinde de ordinul pe care stă.', 'Descompunem ca sumă a valorilor cifrelor sau ca sumă de produse.', 'Câte mii are numărul în total? Acoperim clasa unităților.', 'Compunem: fiecare cifră la ordinul ei, iar zero pe ordinele goale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ordinele, de la stânga: sute de mii, zeci de mii, unități de mii, sute, zeci, unități. Valoarea cifrei depinde de ordinul ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În 936 471, care este cifra zecilor de mii?', 'În numărul nouă sute treizeci și șase de mii patru sute șaptezeci și unu, care este cifra zecilor de mii?', 3, [9, 6]),
    b('În 158 204, cât valorează cifra 5?', 'În numărul o sută cincizeci și opt de mii două sute patru, cât valorează cifra cinci?', 50000, [5000, 500000]),
    b('700 000 + 30 000 + 400 + 8 = ?', 'Șapte sute de mii plus treizeci de mii plus patru sute plus opt. Ce număr compunem?', 730408, [734008, 730480], 'Așază fiecare bucată pe ordinul ei. Pe ordinele goale pune zero.'),
    // mediu
    e('4 × 100 000 + 6 × 1 000 + 2 × 10 = ?', 'Patru ori o sută de mii, plus șase ori o mie, plus doi ori zece. Ce număr compunem?', 406020, [460020, 406200], 'Patru sute de mii, șase mii și douăzeci. Pe ordinele goale pune zero.'),
    e('Câte sute are în total numărul 82 500?', 'Câte sute are în total numărul optzeci și două de mii cinci sute?', 825, [5, 82], 'Acoperă cifrele zecilor și unităților. Ce rămâne este numărul de sute.'),
    e('În 375 120, cifra unităților de mii crește cu 2. Ce număr obținem?', 'În numărul trei sute șaptezeci și cinci de mii o sută douăzeci, cifra unităților de mii crește cu doi. Ce număr obținem?', 377120, [375320, 395120], 'Se schimbă doar cifra unităților de mii: numărul crește cu două mii.'),
    // de gândire
    e('Cel mai mic număr de 6 cifre, toate diferite, cu cifra unităților 9 = ?', 'Care este cel mai mic număr de șase cifre, cu toate cifrele diferite, care are cifra unităților nouă?', 102349, [102345, 123459], 'Pune nouă la unități. Pe primul loc pune unu, apoi cele mai mici cifre rămase.'),
    e('SM = 4, ZM e cu 1 mai mare, UM = 0, clasa unităților = 207. Ce număr?', 'Cifra sutelor de mii este patru, cifra zecilor de mii este cu unu mai mare, la unitățile de mii este zero, iar clasa unităților este două sute șapte. Ce număr este?', 450207, [405207, 452070], 'Cu unu mai mare decât patru este cinci. Clasa miilor: patru, cinci, zero.'),
  ];
}
