// Matematică și explorarea mediului, clasa a II-a: Organizăm datele în tabele cu rânduri și coloane; citim o căsuță, comparăm, aflăm totaluri. Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-tabele', titlu: 'Tabelul cu rânduri și coloane', icon: '🗂️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-tabele'] };
export const CAPITOLE = ['Pornim', 'Rânduri și coloane', 'Citim tabelul', 'Socotim', 'Regula'];

// sportul preferat în clasa a II-a A și a II-a B: fotbal 8 și 6, înot 5 și 10, dans 7 și 4 (câte 20 de copii în fiecare clasă)
const DATE = [['fo', '⚽ fotbal', 8, 6], ['in', '🏊 înot', 5, 10], ['da', '💃 dans', 7, 4]];
const XS = [150, 350, 500], Y = (i) => 125 + i * 68;
const TABEL = [
  { k: 'hA', w: 'clasa A', box: true, m: 22, x: XS[1], y: 55, bg: '#fde68a' },
  { k: 'hB', w: 'clasa B', box: true, m: 22, x: XS[2], y: 55, bg: '#fde68a' },
  ...DATE.flatMap(([k, w, a, b], i) => [
    { k: `${k}`, w, box: true, m: 22, x: XS[0], y: Y(i), bg: '#e0f2fe' },
    { k: `${k}A`, w: String(a), box: true, m: 26, x: XS[1], y: Y(i) },
    { k: `${k}B`, w: String(b), box: true, m: 26, x: XS[2], y: Y(i) },
  ]),
];
const TOTAL = [{ k: 'tot', w: 'total', box: true, m: 22, x: XS[0], y: Y(3), bg: '#fecaca' }, { k: 'totA', w: '20', box: true, m: 26, x: XS[1], y: Y(3), bg: '#fecaca' }, { k: 'totB', w: '?', box: true, m: 26, x: XS[2], y: Y(3), bg: '#fecaca' }];
const lum = (chei, lista = TABEL) => cu(lista, chei, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi punem ordine în date: le așezăm într-un tabel cu rânduri și coloane.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am făcut un tabel cu fructele preferate. Ce e nou acum?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum avem două clase: a doua A și a doua B. Am întrebat copiii ce sport preferă. Tabelul ne arată ambele clase deodată.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Rândurile merg de la stânga la dreapta: fiecare rând este un sport. Coloanele merg de sus în jos: fiecare coloană este o clasă.', s: { obiecte: lum(['fo', 'foA', 'foB', 'hA', 'inA', 'daA']) } },
  { c: 'B', poza: 'arata', t: 'Ca să citim un număr, mergem pe rând și pe coloană până se întâlnesc. Rândul înot și coloana clasa B se întâlnesc la zece: zece copii din clasa B preferă înotul.', s: { obiecte: lum(['in', 'hB', 'inB']) } },
  { c: 'B', q: { text: 'Câți copii din clasa A preferă dansul?', var: [7, 4, 11], corect: 7, bine: 'Bravo! Rândul dans și coloana clasa A se întâlnesc la șapte.', rau: 'Mergem pe rândul dans până sub clasa A: acolo scrie șapte.' }, s: { obiecte: TABEL } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe același rând comparăm cele două clase. La fotbal, clasa A are opt copii, iar clasa B are șase. Fotbalul are mai mulți fani în clasa A.', s: { obiecte: lum(['foA', 'foB']) } },
  { c: 'B', q: { text: 'Ce sport preferă cei mai mulți copii din clasa B?', var: ['înotul', 'fotbalul', 'dansul'], corect: 'înotul', bine: 'Corect! În coloana clasei B, cel mai mare număr este zece, la înot.', rau: 'Coborâm pe coloana clasei B: șase, zece, patru. Cel mai mare este zece, la înot.' }, s: { obiecte: lum(['hB']) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem afla și totalul unei coloane. Adunăm numerele clasei A: opt plus cinci plus șapte fac douăzeci. În clasa A au răspuns douăzeci de copii.', s: { obiecte: [...lum(['foA', 'inA', 'daA']), ...TOTAL], creta: ['8 + 5 + 7 = 20'], cretaY: 375 } },
  { c: 'B', q: { text: 'Câți copii din clasa B au răspuns?', rostit: 'Șase, zece și patru. Câți copii din clasa B au răspuns?', var: [20, 19, 16], corect: 20, bine: 'Bravo! Șase plus zece fac șaisprezece, plus patru fac douăzeci.', rau: 'Adunăm coloana clasei B: șase plus zece fac șaisprezece, plus patru fac douăzeci.' }, s: { obiecte: [...lum(['foB', 'inB', 'daB']), ...TOTAL], creta: ['6 + 10 + 4 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Putem aduna și pe un rând. La fotbal: opt copii din clasa A și șase din clasa B fac paisprezece copii.', s: { obiecte: lum(['fo', 'foA', 'foB']), creta: ['8 + 6 = 14'] } },
  { c: 'B', q: { text: 'Câți copii din ambele clase preferă dansul?', rostit: 'Șapte copii din clasa A și patru din clasa B. Câți copii preferă dansul în total?', var: [11, 3, 10], corect: 11, bine: 'Corect! Șapte plus patru fac unsprezece.', rau: 'Adunăm rândul dans: șapte plus patru fac unsprezece.' }, s: { obiecte: lum(['da', 'daA', 'daB']), creta: ['7 + 4 = ?'] } },
  { c: 'B', q: { text: 'Cu câți copii mai mulți preferă înotul în clasa B decât în clasa A?', rostit: 'În clasa B, zece copii preferă înotul. În clasa A, cinci. Cu câți copii mai mulți sunt în clasa B?', var: [5, 15, 10], corect: 5, bine: 'Bravo! Zece minus cinci fac cinci.', rau: 'Ca să aflăm cu cât e mai mult, scădem: zece minus cinci fac cinci.' }, s: { obiecte: lum(['in', 'inA', 'inB']), creta: ['10 - 5 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Un tabel e ca o hartă: găsesc numărul acolo unde se întâlnesc rândul și coloana!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim un tabel.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabelul', randuri: ['Rândul merge de la stânga la dreapta.', 'Coloana merge de sus în jos.', 'Numărul căutat e unde se întâlnesc rândul și coloana.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Căutăm rândul și coloana potrivite. Pentru total, adunăm numerele.' });
  const fructe = 'Mere: luni patru, marți șase. Pere: luni trei, marți cinci.';
  const clase = 'Clasa A are douăsprezece fete și zece băieți. Clasa B are unsprezece fete și treisprezece băieți.';
  return [
    e('🍎 mere: luni 4, marți 6 · 🍐 pere: luni 3, marți 5. Câte pere s-au vândut marți?', `${fructe} Câte pere s-au vândut marți?`, 5, [6, 3]),
    e('🍎 mere: luni 4, marți 6 · 🍐 pere: luni 3, marți 5. Câte mere s-au vândut în total?', `${fructe} Câte mere s-au vândut în total?`, 10, [9, 6]),
    e('🍎 mere: luni 4, marți 6 · 🍐 pere: luni 3, marți 5. În ce zi s-au vândut mai multe fructe?', `${fructe} În ce zi s-au vândut mai multe fructe?`, 'marți', ['luni']),
    e('Cum se numește un șir de căsuțe așezate de sus în jos?', null, 'coloană', ['rând', 'total']),
    e('Clasa A: 12 fete, 10 băieți · Clasa B: 11 fete, 13 băieți. Câți copii are clasa B?', `${clase} Câți copii are clasa B?`, 24, [23, 21]),
    e('Clasa A: 12 fete, 10 băieți · Clasa B: 11 fete, 13 băieți. În ce clasă sunt mai mulți băieți?', `${clase} În ce clasă sunt mai mulți băieți?`, 'clasa B', ['clasa A']),
  ];
}
