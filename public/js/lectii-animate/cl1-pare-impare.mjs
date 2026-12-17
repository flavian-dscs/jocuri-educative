// Matematică și explorarea mediului, clasa I: Numere pare și numere impare (perechi; ultima cifră). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-pare-impare', titlu: 'Numere pare și numere impare', icon: '🧦', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-pare-impare'] };
export const CAPITOLE = ['Pornim', 'Perechi', 'Ultima cifră', 'Încearcă tu', 'Regula'];

// n obiecte așezate două câte două (perechile sunt una sub alta); cel fără pereche pulsează
const perechi = (n, e = '🧦') => Array.from({ length: n }, (_, i) => ({
  k: `p${i}`, e, m: 44, x: Math.round(312 + (Math.floor(i / 2) - (Math.ceil(n / 2) - 1) / 2) * 80), y: i % 2 ? 160 : 90, lumina: n % 2 === 1 && i === n - 1,
}));
// cifrele de la final: pare (verzi) și impare (portocalii)
const cifre = (lista, y, bg) => lista.map((c, i) => ({ k: `c${c}`, w: String(c), box: true, m: 36, bg, x: 152 + i * 80, y }));
const PARE = cifre([0, 2, 4, 6, 8], 80, '#bbf7d0');
const IMPARE = cifre([1, 3, 5, 7, 9], 160, '#fed7aa');

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm care numere sunt pare și care sunt impare.' },
  { c: 'C', poza: 'gandeste', t: 'Pare și impare? Sună ca un joc!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Chiar este un joc cu perechi! Avem șase șosete. Le punem două câte două: trei perechi, și nu rămâne nicio șosetă singură.', s: { obiecte: perechi(6), creta: ['6 → par'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Când toate obiectele au pereche, numărul este par. Șase este un număr par.' },
  { c: 'B', poza: 'arata', t: 'Acum avem șapte șosete. Facem perechi și o șosetă rămâne singură! Șapte este un număr impar.', s: { obiecte: perechi(7), creta: ['7 → impar'] } },
  { c: 'B', q: { text: 'Cinci copii dansează în perechi. Rămâne cineva fără pereche?', var: ['da', 'nu'], corect: 'da', bine: 'Bravo! Se fac două perechi și un copil rămâne singur. Cinci este impar.', rau: 'Se fac două perechi și un copil rămâne singur. Deci cinci este impar.' }, s: { obiecte: perechi(5, '🧒'), creta: ['5 → ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar la numere mari, ca treizeci și opt? Nu pot face atâtea perechi!', s: { obiecte: [], creta: ['38 → ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie! Ne uităm doar la ultima cifră, cifra unităților. Dacă ea este zero, doi, patru, șase sau opt, numărul este par.', s: { obiecte: PARE, creta: ['pare: 0, 2, 4, 6, 8'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Dacă ultima cifră este unu, trei, cinci, șapte sau nouă, numărul este impar.', s: { obiecte: [...PARE, ...IMPARE], creta: ['pare: 0, 2, 4, 6, 8', 'impare: 1, 3, 5, 7, 9'] } },
  { c: 'B', poza: 'arata', t: 'Treizeci și opt se termină cu opt, deci este par. Patruzeci și cinci se termină cu cinci, deci este impar.', s: { obiecte: [{ k: 'n1', w: '38', l: 'par', box: true, m: 48, bg: '#bbf7d0', x: 200, y: 110 }, { k: 'n2', w: '45', l: 'impar', box: true, m: 48, bg: '#fed7aa', x: 424, y: 110 }], creta: [] } },
  { cap: 3, c: 'B', q: { text: 'Numărul 24 este par sau impar?', rostit: 'Numărul douăzeci și patru este par sau impar?', var: ['par', 'impar'], corect: 'par', bine: 'Corect! Douăzeci și patru se termină cu patru, deci este par.', rau: 'Ultima cifră este patru. Patru este par, deci douăzeci și patru este par.' }, s: { obiecte: [{ k: 'n1', w: '24', box: true, m: 56, x: 312, y: 120 }] } },
  { c: 'B', q: { text: 'Numărul 67 este par sau impar?', rostit: 'Numărul șaizeci și șapte este par sau impar?', var: ['par', 'impar'], corect: 'impar', bine: 'Bravo! Șaizeci și șapte se termină cu șapte, deci este impar.', rau: 'Ultima cifră este șapte. Șapte este impar, deci șaizeci și șapte este impar.' }, s: { obiecte: [{ k: 'n1', w: '67', box: true, m: 56, x: 312, y: 120 }] } },
  { c: 'B', q: { text: 'Care număr este par?', rostit: 'Care dintre aceste numere este par?', var: [53, 70, 81], corect: 70, bine: 'Perfect! Șaptezeci se termină cu zero, deci este par.', rau: 'Cincizeci și trei și optzeci și unu se termină cu cifre impare. Șaptezeci se termină cu zero: este par.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce număr par vine imediat după 46?', rostit: 'Ce număr par vine imediat după patruzeci și șase?', var: [48, 47, 50], corect: 48, bine: 'Super! Numerele pare merg din doi în doi: patruzeci și șase, patruzeci și opt.', rau: 'Patruzeci și șapte este impar. Următorul număr par este patruzeci și opt.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit doar la ultima cifră.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ultima cifră ne spune dacă un număr este par sau impar.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pare și impare', randuri: ['Par: toate au pereche. Impar: rămâne unul.', 'Pare: se termină cu 0, 2, 4, 6, 8.', 'Impare: se termină cu 1, 3, 5, 7, 9.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te la ultima cifră: 0, 2, 4, 6, 8 înseamnă par; 1, 3, 5, 7, 9 înseamnă impar.' });
  return [
    e('Numărul 16 este par sau impar?', 'Numărul șaisprezece este par sau impar?', 'par', ['impar']),
    e('Numărul 93 este par sau impar?', 'Numărul nouăzeci și trei este par sau impar?', 'impar', ['par']),
    e('Numărul 100 este par sau impar?', 'Numărul o sută este par sau impar?', 'par', ['impar']),
    e('Care număr este impar?', 'Care dintre aceste numere este impar?', 35, [42, 60]),
    e('Care număr este par?', 'Care dintre aceste numere este par?', 88, [19, 77]),
    e('Ce număr impar vine imediat după 21?', 'Ce număr impar vine imediat după douăzeci și unu?', 23, [22, 25]),
  ];
}
