// Matematică, clasa a III-a: Mii, sute, zeci și unități: valoarea cifrei după locul ei, descompunerea și compunerea numerelor până la 10 000, câte sute are un număr în total. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-mii-sute-zeci-unitati', titlu: 'Mii, sute, zeci, unități: compunem și descompunem', icon: '🧱', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ordine-cifre-descompunere'] };
export const CAPITOLE = ['Pornim', 'Locul cifrei', 'Descompunem', 'Câte sute în total', 'Regula'];

// tabelul M S Z U, cu câte o cifră pe cartonaș; `lum` = locurile luminate; `val` = sub fiecare cifră scriem cât valorează
const COL = [['m', 'M', 192, 1000], ['s', 'S', 272, 100], ['z', 'Z', 352, 10], ['u', 'U', 432, 1]];
const tabel = (n, { lum = [], val = false, y = 110 } = {}) => {
  const c = String(n).padStart(4, '0');
  return [
    ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 32, c: '#fde68a', x, y: y - 70 })),
    ...COL.map(([p, , x, v], i) => ({ k: `c${p}`, w: c[i], l: val ? String(Number(c[i]) * v) : undefined, box: true, m: 52, x, y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi desfacem numerele mari în bucăți: mii, sute, zeci și unități. Apoi le punem la loc.' },
  { c: 'C', poza: 'gandeste', t: 'Ca la o construcție din cuburi, pe care o desfac și o construiesc din nou?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite numărul trei mii trei sute treizeci și trei. Are patru cifre de trei, dar fiecare valorează altceva, după locul în care stă.', s: { obiecte: tabel(3333) } },
  { c: 'B', poza: 'arata', t: 'Primul trei, de la mii, valorează trei mii. Următorul, trei sute. Apoi vine treizeci, iar ultimul valorează doar trei. Locul cifrei îi dă valoarea.', s: { obiecte: tabel(3333, { val: true, lum: ['m'] }) } },
  { c: 'B', q: { text: 'În 5284, cât valorează cifra 2?', rostit: 'În numărul cinci mii două sute optzeci și patru, cât valorează cifra doi?', var: [200, 2, 20, 2000], corect: 200, bine: 'Bravo! Cifra doi stă pe locul sutelor, deci valorează două sute.', rau: 'Cifra doi stă pe locul al doilea din stânga, la sute. Valorează două sute.' }, s: { obiecte: tabel(5284, { lum: ['s'] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Descompunem un număr când îl scriem ca sumă. Patru mii șase sute douăzeci și cinci egal patru mii plus șase sute plus douăzeci plus cinci.', s: { obiecte: tabel(4625, { val: true }), creta: ['4625 = 4000 + 600 + 20 + 5', '4625 = 4 mii + 6 sute + 2 zeci + 5 unități'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul are un zero? De exemplu, șapte mii optzeci și trei?', s: { obiecte: tabel(7083), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zero nu adaugă nimic, așa că în sumă îl putem sări: șapte mii plus optzeci plus trei. Dar când compunem numărul la loc, zero trebuie să stea pe locul sutelor!', s: { obiecte: tabel(7083, { lum: ['s'], val: true }), creta: ['7083 = 7000 + 80 + 3'], cretaY: 230 } },
  { c: 'B', q: { text: '9000 + 400 + 6 = ?', rostit: 'Nouă mii plus patru sute plus șase. Ce număr compunem?', var: [9406, 9460, 946], corect: 9406, bine: 'Corect! Nouă mii, patru sute, zero zeci și șase unități: nouă mii patru sute șase.', rau: 'Lipsesc zecile, așa că punem zero pe locul lor: nouă, patru, zero, șase.' }, s: { obiecte: [], creta: ['9000 + 400 + 6 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '8507 = 8000 + ? + 7', rostit: 'Opt mii cinci sute șapte egal opt mii plus ce număr plus șapte?', var: [500, 50, 5], corect: 500, bine: 'Bravo! Cifra cinci stă la sute, deci lipsește cinci sute.', rau: 'Cifra cinci stă pe locul sutelor. Valorează cinci sute.' }, s: { obiecte: tabel(8507), creta: ['8507 = 8000 + ? + 7'], cretaY: 230 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un secret. Cifra sutelor și numărul de sute nu sunt același lucru! În trei mii patru sute, cifra sutelor este patru.', s: { obiecte: tabel(3400, { lum: ['s'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dar fiecare mie are zece sute. Trei mii înseamnă treizeci de sute. Cu încă patru, avem în total treizeci și patru de sute.', s: { obiecte: tabel(3400, { lum: ['m', 's'] }), creta: ['3 mii = 30 de sute', '!3400 = 34 de sute'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'E ca la bancă: trei mii patru sute de lei se pot plăti cu treizeci și patru de bancnote de câte o sută de lei.', s: { obiecte: [{ k: 'bani', e: '💵', m: 100, x: 312, y: 110 }], creta: ['34 × 100 lei = 3400 lei'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte sute are în total numărul 2700?', rostit: 'Câte sute are în total numărul două mii șapte sute?', var: [27, 7, 2, 270], corect: 27, bine: 'Perfect! Două mii înseamnă douăzeci de sute, plus încă șapte: douăzeci și șapte de sute.', rau: 'Fiecare mie are zece sute. Două mii au douăzeci de sute, plus șapte: douăzeci și șapte.' }, s: { obiecte: tabel(2700), creta: [] } },
  { c: 'B', q: { text: '45 de sute = ?', rostit: 'Patruzeci și cinci de sute. Ce număr este?', var: [4500, 450, 45000], corect: 4500, bine: 'Bravo! Patruzeci de sute fac patru mii, iar cu încă cinci sute avem patru mii cinci sute.', rau: 'Zece sute fac o mie. Patruzeci de sute fac patru mii, plus cinci sute: patru mii cinci sute.' }, s: { obiecte: [], creta: ['45 de sute = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Locul cifrei îi dă valoarea, iar un număr îl pot desface în mai multe feluri.', s: { creta: ['!45 de sute = 4500'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum compunem și descompunem numerele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Mii, sute, zeci, unități', randuri: ['Locul cifrei îi dă valoarea: în 3333, primul 3 valorează 3000.', '4625 = 4000 + 600 + 20 + 5.', 'Zero ține locul gol: 7083 = 7000 + 80 + 3.', 'O mie are zece sute: 3400 = 34 de sute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Locul cifrei îi dă valoarea: mii, sute, zeci, unități. O mie are zece sute.' });
  return [
    e('În 6371, cât valorează cifra 3?', 'În numărul șase mii trei sute șaptezeci și unu, cât valorează cifra trei?', 300, [3, 30]),
    e('2000 + 50 + 9 = ?', 'Două mii plus cincizeci plus nouă. Ce număr compunem?', 2059, [2509, 259]),
    e('Care este cifra zecilor în 8146?', 'Care este cifra zecilor în numărul opt mii o sută patruzeci și șase?', 4, [1, 6]),
    e('5308 = 5000 + ? + 8', 'Cinci mii trei sute opt egal cinci mii plus ce număr plus opt?', 300, [30, 3]),
    e('Câte sute are în total numărul 1900?', 'Câte sute are în total numărul o mie nouă sute?', 19, [9, 1]),
    e('7 mii și 7 unități = ?', 'Șapte mii și șapte unități. Ce număr este?', 7007, [77, 7070]),
  ];
}
