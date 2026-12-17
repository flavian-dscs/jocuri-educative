// Matematică și explorarea mediului, clasa I: Colectăm date (sondaj cu liniuțe), le înregistrăm în tabel și le citim dintr-o pictogramă. Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-date-colectare', titlu: 'Facem un sondaj: colectăm și citim date', icon: '📊', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-date-colectare'] };
export const CAPITOLE = ['Pornim', 'Colectăm', 'Pictograma', 'Citim datele', 'Regula'];

// fructul preferat al colegilor: mere 5, banane 3, căpșuni 6, pere 2 (în total 16 copii)
const DATE = [['me', '🍎', 'mere', 5], ['ba', '🍌', 'banane', 3], ['ca', '🍓', 'căpșuni', 6], ['pe', '🍐', 'pere', 2]];
const Y = (i) => 90 + i * 70;
// tabelul: emoji, numele fructului, numărul de copii
const TABEL = [
  { k: 'h1', w: 'fructul', box: true, m: 20, x: 200, y: 36, bg: '#fde68a' }, { k: 'h2', w: 'copii', box: true, m: 20, x: 420, y: 36, bg: '#fde68a' },
  ...DATE.flatMap(([k, e, w, n], i) => [{ k: `${k}e`, e, x: 120, y: Y(i), m: 44 }, { k: `${k}w`, w, box: true, m: 22, x: 240, y: Y(i) }, { k: `${k}n`, w: String(n), box: true, m: 26, x: 420, y: Y(i) }]),
];
// pictograma: câte un fruct pentru fiecare copil, pe rânduri
const PICTO = DATE.flatMap(([k, e, , n], i) => [{ k: `${k}e`, e, x: 60, y: Y(i), m: 44 }, ...Array.from({ length: n }, (_, j) => ({ k: `${k}${j}`, e, x: 150 + j * 62, y: Y(i), m: 42 }))]);
const randul = (k) => cu(PICTO, PICTO.filter((o) => o.k.startsWith(k) && o.k !== `${k}e`).map((o) => o.k), { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem un sondaj în clasă: aflăm ce fruct preferă colegii și scriem totul într-un tabel.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este un sondaj?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un sondaj înseamnă că punem aceeași întrebare mai multor oameni. Fiecare coleg spune fructul preferat, iar noi tragem câte o liniuță în dreptul fructului ales.', s: { obiecte: [], creta: ['mere: | | | | |', 'banane: | | |', 'căpșuni: | | | | | |', 'pere: | |'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Fiecare liniuță înseamnă un copil. Numărăm liniuțele și scriem numerele într-un tabel. Așa datele sunt mai ușor de citit.', s: { obiecte: TABEL, creta: [] } },
  { c: 'B', q: { text: 'Câți copii preferă merele?', var: [5, 3, 6], corect: 5, bine: 'Bravo! În tabel, în dreptul merelor, scrie cinci.', rau: 'Căutăm rândul cu mere și citim numărul: cinci.' }, s: { obiecte: cu(TABEL, ['mew', 'men'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem desena datele și altfel: câte un fruct pentru fiecare copil. Aceasta este o pictogramă. Dintr-o privire vedem care rând e mai lung.', s: { obiecte: PICTO } },
  { c: 'B', q: { text: 'Ce fruct preferă cei mai mulți copii?', var: ['căpșunile', 'merele', 'perele'], corect: 'căpșunile', bine: 'Corect! Rândul cu căpșuni este cel mai lung: șase copii.', rau: 'Căutăm rândul cel mai lung. Este rândul cu căpșuni: șase copii.' } },
  { c: 'B', q: { text: 'Ce fruct preferă cei mai puțini copii?', var: ['perele', 'bananele', 'merele'], corect: 'perele', bine: 'Bravo! Rândul cu pere este cel mai scurt: doi copii.', rau: 'Căutăm rândul cel mai scurt. Este rândul cu pere: doar doi copii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din pictogramă aflăm și mai mult. Căpșunile au șase copii, perele au doi. Șase minus doi fac patru: căpșunile au cu patru copii mai mult.', s: { obiecte: cu(randul('ca'), ['pe0', 'pe1'], { lumina: true }), creta: ['6 - 2 = 4'], cretaY: 340 } },
  { c: 'B', q: { text: 'Cu câți copii mai mulți preferă merele decât bananele?', var: [2, 8, 3], corect: 2, bine: 'Corect! Cinci minus trei fac doi.', rau: 'Merele au cinci copii, bananele trei. Cinci minus trei fac doi.' }, s: { obiecte: cu(randul('me'), ['ba0', 'ba1', 'ba2'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Câți copii au răspuns în total?', rostit: 'Cinci copii, trei copii, șase copii și doi copii. Câți copii au răspuns în total?', var: [16, 15, 6], corect: 16, bine: 'Bravo! Cinci plus trei fac opt, plus șase fac paisprezece, plus doi fac șaisprezece.', rau: 'Adunăm pe rând: cinci plus trei fac opt, plus șase fac paisprezece, plus doi fac șaisprezece.' }, s: { obiecte: PICTO, creta: ['5 + 3 + 6 + 2 = ?'], cretaY: 360 } },
  { c: 'C', poza: 'bucuros', t: 'Hai să facem și un sondaj despre animalul preferat!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: întrebăm, notăm, numărăm, apoi citim datele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Colectăm date', randuri: ['Întrebăm și notăm cu liniuțe.', 'Numărăm și scriem în tabel.', 'Citim: cel mai mult, cel mai puțin.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citim numerele din tabel. Cel mai mult înseamnă numărul cel mai mare.' });
  const sport = 'Fotbal: șapte copii. Înot: patru copii. Dans: cinci copii.';
  return [
    e('⚽ fotbal 7 · 🏊 înot 4 · 💃 dans 5. Ce sport preferă cei mai mulți copii?', `${sport} Ce sport preferă cei mai mulți copii?`, 'fotbalul', ['înotul', 'dansul']),
    e('⚽ fotbal 7 · 🏊 înot 4 · 💃 dans 5. Ce sport preferă cei mai puțini copii?', `${sport} Ce sport preferă cei mai puțini copii?`, 'înotul', ['fotbalul', 'dansul']),
    e('⚽ fotbal 7 · 🏊 înot 4 · 💃 dans 5. Câți copii au răspuns în total?', `${sport} Câți copii au răspuns în total?`, 16, [11, 12]),
    e('⚽ fotbal 7 · 💃 dans 5. Cu câți copii mai mulți preferă fotbalul?', 'Fotbal: șapte copii. Dans: cinci copii. Cu câți copii mai mulți preferă fotbalul?', 2, [12, 3]),
    e('Am notat: | | | |  | |. Câte liniuțe sunt?', 'Am tras patru liniuțe, apoi încă două. Câte liniuțe sunt în total?', 6, [4, 2]),
    e('Ce înseamnă o liniuță în sondajul nostru?', null, 'un copil', ['un fruct', 'o zi']),
  ];
}
