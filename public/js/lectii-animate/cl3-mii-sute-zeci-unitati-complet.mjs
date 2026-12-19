// Matematică, clasa a III-a: Mii, sute, zeci și unități, pe larg: ordinele (fiecare de zece ori mai mare decât cel din dreapta),
// cifra și valoarea ei după loc, descompunerea ca sumă și cu înmulțiri (6 × 1000 + 3 × 100 + …), compunerea din bucăți amestecate,
// câte sute și câte zeci are un număr în total, ce se întâmplă când o cifră crește, capcanele (zeroul uitat, cifră sau valoare),
// probleme cu bancnote și cutii, ghicitori cu cifre. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-mii-sute-zeci-unitati-complet', baza: 'cl3-mii-sute-zeci-unitati', titlu: 'Mii, sute, zeci, unități: compunem și descompunem', icon: '🧱', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ordine-cifre-descompunere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// tabelul M S Z U, cu câte o cifră pe cartonaș; `lum` = locurile luminate; `val` = sub fiecare cifră scriem cât valorează
const COL = [['m', 'M', 192, 1000], ['s', 'S', 272, 100], ['z', 'Z', 352, 10], ['u', 'U', 432, 1]];
const tabel = (n, { lum = [], val = false, y = 110 } = {}) => {
  const c = String(n).padStart(4, '0');
  return [
    ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 32, c: '#fde68a', x, y: y - 70 })),
    ...COL.map(([p, , x, v], i) => ({ k: `c${p}`, w: c[i], l: val ? String(Number(c[i]) * v) : undefined, box: true, m: 52, x, y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};
// ordinele: unități, zeci, sute, mii (de la dreapta la stânga), fiecare de zece ori mai mare
const ORDINE = [['1000', 'mii', '#93c5fd'], ['100', 'sute', '#bfdbfe'], ['10', 'zeci', '#dbeafe'], ['1', 'unități', '#fde68a']].map(([w, l, bg], i) => ({ k: `o${i}`, w, l, box: true, bg, m: 34, x: 120 + i * 128, y: 110 }));
// un număr în care o parte e acoperită (pentru „câte sute / câte zeci în total”)
const acoperit = (n, cate) => {
  const s = String(n);
  return s.split('').map((d, i) => ({ k: `a${i}`, w: d, box: true, m: 52, x: 200 + i * 75, y: 110, bg: i < s.length - cate ? '#fde68a' : '#e5e7eb', c: i < s.length - cate ? undefined : '#9ca3af', lumina: i < s.length - cate }));
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm cât valorează fiecare cifră dintr-un număr mare. Apoi desfacem numerele în bucăți și le construim la loc, în mai multe feluri.' },
  { c: 'C', poza: 'gandeste', t: 'Ca la o construcție din cuburi? O desfac și o construiesc din nou?' },
  { c: 'B', poza: 'arata', t: 'Exact! Locurile cifrelor se numesc ordine: ordinul unităților, al zecilor, al sutelor și al miilor. Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', s: { obiecte: ORDINE, creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Le citim de la dreapta spre stânga. Unitățile sunt primul ordin, zecile al doilea, sutele al treilea, iar miile al patrulea.', s: { obiecte: tabel(7258), creta: ['U = ordinul 1, Z = ordinul 2', 'S = ordinul 3, M = ordinul 4'], cretaY: 230 } },
  { c: 'B', q: { text: 'În 7258, ce cifră este pe ordinul sutelor?', rostit: 'În numărul șapte mii două sute cincizeci și opt, ce cifră este pe ordinul sutelor?', var: [2, 7, 5, 8], corect: 2, bine: 'Bravo! Sutele sunt al treilea ordin de la dreapta: cifra doi.', rau: 'Numărăm de la dreapta: opt sunt unitățile, cinci sunt zecile, iar doi stă la sute.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite numărul șapte mii șapte sute șaptezeci și șapte. Are patru cifre de șapte, dar fiecare valorează altceva: șapte mii, șapte sute, șaptezeci și șapte.', s: { obiecte: tabel(7777, { val: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Deci cifra și valoarea ei nu sunt același lucru. În opt mii cinci sute doisprezece, cifra sutelor este cinci. Valoarea ei este cinci sute, pentru că stă pe ordinul sutelor.', s: { obiecte: tabel(8512, { lum: ['s'] }), creta: ['cifra sutelor: 5', 'valoarea ei: 500'], cretaY: 230 } },
  { c: 'B', q: { text: 'În 4936, cât valorează cifra 9?', rostit: 'În numărul patru mii nouă sute treizeci și șase, cât valorează cifra nouă?', var: [900, 9, 90, 9000], corect: 900, bine: 'Bravo! Cifra nouă stă pe ordinul sutelor, deci valorează nouă sute.', rau: 'Cifra nouă stă al doilea din stânga, la sute. Valoarea ei este nouă sute.' }, s: { obiecte: tabel(4936, { lum: ['s'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Descompunem un număr când îl scriem ca sumă a valorilor cifrelor lui. Șase mii trei sute optzeci și patru egal șase mii plus trei sute plus optzeci plus patru.', s: { obiecte: tabel(6384, { val: true }), creta: ['6384 = 6000 + 300 + 80 + 4'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Fiecare bucată se poate scrie și ca înmulțire. Șase mii înseamnă de șase ori o mie, trei sute înseamnă de trei ori o sută, iar optzeci, de opt ori zece.', s: { creta: ['6384 = 6 × 1000 + 3 × 100', '+ 8 × 10 + 4'], cretaY: 230 } },
  { c: 'B', q: { text: '5 × 1000 + 2 × 100 + 7 = ?', rostit: 'Cinci ori o mie, plus doi ori o sută, plus șapte. Ce număr compunem?', var: [5207, 5270, 527], corect: 5207, bine: 'Corect! Cinci mii, două sute, nicio zece și șapte unități: cinci mii două sute șapte.', rau: 'Avem cinci mii și două sute, dar nicio zece. Punem zero la zeci: cinci, doi, zero, șapte.' }, s: { obiecte: [], creta: ['5 × 1000 + 2 × 100 + 7 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Compunem chiar și când bucățile vin amestecate. Opt unități, două mii și patru zeci: așezăm fiecare bucată pe ordinul ei. Obținem două mii patruzeci și opt.', s: { obiecte: tabel(2048, { lum: ['s'] }), creta: ['8 unități + 2 mii + 4 zeci = 2048'], cretaY: 230 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un secret. Un număr se poate descompune în mai multe feluri. Patru mii șase sute douăzeci și cinci are în total patruzeci și șase de sute, plus douăzeci și cinci de unități.', s: { obiecte: [], creta: ['4625 = 4000 + 600 + 20 + 5', '4625 = 46 de sute + 25', '4625 = 462 de zeci + 5'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Cum aflăm câte sute are în total? Acoperim cifrele de la zeci și de la unități. Ce rămâne, patruzeci și șase, este numărul de sute.', s: { obiecte: acoperit(4625, 2), creta: ['4625 are 46 de sute în total'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc cu zecile? La trei mii cinci sute nouăzeci acopăr doar cifra unităților. Rămâne trei sute cincizeci și nouă: atâtea zeci are în total!', s: { obiecte: acoperit(3590, 1), creta: ['3590 are 359 de zeci în total'], cretaY: 230 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Trei sute cincizeci și nouă de zeci fac trei mii cinci sute nouăzeci. Așa ai putea plăti cu bancnote de zece lei.', s: { obiecte: [{ k: 'bani', e: '💵', m: 90, x: 312, y: 110 }], creta: ['359 × 10 lei = 3590 lei'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte sute are în total 3590?', rostit: 'Câte sute are în total numărul trei mii cinci sute nouăzeci?', var: [35, 5, 359, 3], corect: 35, bine: 'Bravo! Acoperim zecile și unitățile și rămâne treizeci și cinci. Trei mii fac treizeci de sute, plus încă cinci.', rau: 'Acoperim ultimele două cifre și rămâne treizeci și cinci. Trei mii fac treizeci de sute, iar cu încă cinci avem treizeci și cinci.' }, s: { obiecte: acoperit(3590, 2), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci în cinci mii două sute, cifra sutelor e doi. Deci numărul are în total doar două cartonașe de o sută?', s: { obiecte: tabel(5200, { lum: ['s'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Cifra sutelor este doi, dar fiecare mie are zece sute. Cinci mii înseamnă cincizeci de sute, plus încă două. În total sunt cincizeci și două de sute.', s: { obiecte: acoperit(5200, 2), creta: ['cifra sutelor: 2', 'sute în total: 52'], cretaY: 230 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: uităm zeroul când compunem. Trei mii și cinci zeci nu se scrie trei, cinci, adică treizeci și cinci. Pe locurile goale punem zero: trei, zero, cinci, zero.', s: { obiecte: tabel(3050, { lum: ['s', 'u'] }), creta: ['greșit: 35', 'corect: 3050'], cretaY: 230 } },
  { c: 'B', q: { text: '6000 + 9 = ?', rostit: 'Șase mii plus nouă. Ce număr compunem?', var: [6009, 69, 6090, 6900], corect: 6009, bine: 'Bravo! Șase la mii, zero la sute, zero la zeci și nouă la unități.', rau: 'Lipsesc sutele și zecile, deci punem zero pe locurile lor: șase, zero, zero, nouă.' }, s: { obiecte: [], creta: ['6000 + 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încurcăm cifra cu valoarea. Dacă te întreb ce cifră stă la mii, răspunzi cu o singură cifră. Dacă te întreb cât valorează, răspunzi cu mii.', s: { obiecte: tabel(9140, { lum: ['m'] }), creta: ['cifra miilor: 9', 'valoarea ei: 9000'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care este cifra zecilor în 9140?', rostit: 'Care este cifra zecilor în numărul nouă mii o sută patruzeci?', var: [4, 40, 1, 0], corect: 4, bine: 'Corect! Ți-am cerut cifra, nu valoarea: patru. Valoarea ei ar fi patruzeci.', rau: 'La zeci stă cifra patru. Patruzeci este valoarea ei, dar noi am cerut doar cifra.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ce se întâmplă când o cifră crește. Dacă cifra sutelor crește cu unu, numărul crește cu o sută, nu cu unu. Din patru mii trei sute șaptezeci și doi ajungem la patru mii patru sute șaptezeci și doi.', s: { obiecte: tabel(4472, { lum: ['s'] }), creta: ['4372 → 4472', 'cu 100 mai mult'], cretaY: 230 } },
  { c: 'B', q: { text: 'În 2581, cifra zecilor crește cu 1. Ce număr obținem?', rostit: 'În numărul două mii cinci sute optzeci și unu, cifra zecilor crește cu unu. Ce număr obținem?', var: [2591, 2582, 2681], corect: 2591, bine: 'Bravo! Opt zeci devin nouă zeci. Numărul crește cu zece: două mii cinci sute nouăzeci și unu.', rau: 'Se schimbă doar cifra zecilor: opt devine nouă. Numărul crește cu zece și devine două mii cinci sute nouăzeci și unu.' }, s: { obiecte: tabel(2581, { lum: ['z'] }), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum la cumpărături. O bicicletă costă o mie două sute de lei. Tata plătește numai cu bancnote de o sută de lei. Câte bancnote îi trebuie?', s: { obiecte: [{ k: 'bic', e: '🚲', m: 100, x: 200, y: 110 }, { k: 'bani', e: '💵', m: 90, x: 430, y: 110 }], creta: ['1200 lei = ? bancnote de 100 lei'], cretaY: 250 } },
  { c: 'B', q: { text: '1200 de lei în bancnote de 100. Câte bancnote?', rostit: 'O mie două sute de lei, plătiți cu bancnote de o sută. Câte bancnote trebuie?', var: [12, 2, 120], corect: 12, bine: 'Corect! O mie două sute are douăsprezece sute în total, deci douăsprezece bancnote.', rau: 'Ne întrebăm câte sute are o mie două sute în total. O mie are zece sute, plus încă două: douăsprezece.' } },
  { c: 'C', poza: 'gandeste', t: 'La fabrică, patru mii trei sute șaptezeci de creioane se pun în cutii de câte zece. Acopăr cifra unităților: se umplu patru sute treizeci și șapte de cutii!', s: { obiecte: [{ k: 'cre', e: '✏️', m: 90, x: 312, y: 100 }], creta: ['4370 = 437 de zeci', '437 de cutii a câte 10'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și acum o ghicitoare. Sunt un număr de patru cifre. Am șapte mii și nicio sută. Cifra unităților este patru, iar cifra zecilor este dublul ei.', s: { obiecte: tabel(7084).map((o) => (o.k[0] === 'c' ? { ...o, w: '?' } : o)), creta: [] } },
  { c: 'B', q: { text: 'Ce număr sunt?', rostit: 'Ce număr sunt?', var: [7084, 7048, 7804], corect: 7084, bine: 'Bravo! Dublul lui patru este opt. Șapte la mii, zero la sute, opt la zeci și patru la unități.', rau: 'Dublul lui patru este opt, deci la zeci stă opt. Numărul este șapte mii optzeci și patru.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Locul cifrei îi dă valoarea, iar un număr îl pot desface în mai multe feluri.', s: { obiecte: tabel(7084, { val: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum compunem și descompunem numerele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Mii, sute, zeci, unități', randuri: ['Fiecare ordin este de 10 ori mai mare decât cel din dreapta lui.', 'Locul cifrei îi dă valoarea: în 8512, cifra 5 valorează 500.', '6384 = 6000 + 300 + 80 + 4 = 6 × 1000 + 3 × 100 + 8 × 10 + 4.', 'Zero ține locul gol: 3050 = 3000 + 50.', 'Ca să afli câte sute are 4625 în total, acoperă ultimele două cifre: 46.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locul cifrei îi dă valoarea: mii, sute, zeci, unități. O mie are zece sute.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În 7425, cât valorează cifra 4?', 'În numărul șapte mii patru sute douăzeci și cinci, cât valorează cifra patru?', 400, [4, 40]),
    b('3000 + 600 + 8 = ?', 'Trei mii plus șase sute plus opt. Ce număr compunem?', 3608, [3680, 368], 'Numărul nu are zeci, deci pune zero pe locul zecilor.'),
    b('Care este cifra sutelor în 5293?', 'Care este cifra sutelor în numărul cinci mii două sute nouăzeci și trei?', 2, [200, 9], 'Ți se cere cifra, nu valoarea ei.'),
    // mediu
    e('8 × 1000 + 5 × 10 + 3 = ?', 'Opt ori o mie, plus cinci ori zece, plus trei. Ce număr compunem?', 8053, [853, 8530], 'Nu avem sute, deci la sute scriem zero.'),
    e('Câte zeci are în total numărul 2640?', 'Câte zeci are în total numărul două mii șase sute patruzeci?', 264, [4, 26], 'Acoperă cifra unităților și citește ce rămâne.'),
    e('9 unități, 6 mii și 2 sute = ?', 'Nouă unități, șase mii și două sute. Ce număr compunem?', 6209, [926, 6290], 'Așază fiecare bucată pe ordinul ei. Unde nu ai nimic, scrie zero.'),
    // de gândire
    e('În 3418, cifra miilor crește cu 2. Ce număr obținem?', 'În numărul trei mii patru sute optsprezece, cifra miilor crește cu doi. Ce număr obținem?', 5418, [3438, 3420], 'Se schimbă doar cifra miilor. Numărul crește cu două mii.'),
    e('4 mii, nicio sută, 3 zeci, unitățile = dublul zecilor', 'Un număr are patru mii și nicio sută. Cifra zecilor este trei, iar cifra unităților este dublul ei. Ce număr este?', 4036, [4306, 4063], 'Dublul lui trei este șase. Pune fiecare cifră pe ordinul ei.'),
  ];
}
