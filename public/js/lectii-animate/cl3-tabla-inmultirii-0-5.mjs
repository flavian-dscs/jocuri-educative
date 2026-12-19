// Matematică, clasa a III-a: Tabla înmulțirii cu 0, 1, 2, 3, 4, 5 și 10 (adunarea repetată, factori și produs; legăturile dintre rânduri: dublul, dublul dublului, jumătate din ori 10; schimbarea ordinii factorilor; probleme). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-inmultirii-0-5', titlu: 'Tabla înmulțirii cu 0, 1, 2, 3, 4, 5 și 10', icon: '✖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-inmultirii-2-5'] };
export const CAPITOLE = ['Pornim', 'Ce înseamnă', 'Rânduri prietene', 'Probleme', 'Regula'];

// o grilă de `r` rânduri a câte `c` obiecte (emoji)
const grila = (r, c, e, { y0 = 50, dx = 52, dy = 52, m = 34 } = {}) => Array.from({ length: r * c }, (_, i) => ({ k: `g${i}`, e, m, x: Math.round(312 + ((i % c) - (c - 1) / 2) * dx), y: y0 + Math.floor(i / c) * dy }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi recapitulăm tabla înmulțirii cu zero, unu, doi, trei, patru, cinci și zece. Și descoperim cum se ajută rândurile între ele.' },
  { c: 'C', poza: 'gandeste', t: 'Le știu pe de rost! Dar uneori le mai încurc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înmulțirea este o adunare repetată. Patru ori trei înseamnă de patru ori câte trei: trei plus trei plus trei plus trei, adică doisprezece. Numerele pe care le înmulțim se numesc factori, iar rezultatul se numește produs.', s: { obiecte: [...grila(4, 3, '🍎', { y0: 40 })], creta: ['3 + 3 + 3 + 3 = 12', '!4 × 3 = 12', 'factori → produs'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Cu zero și cu unu e simplu. Orice număr înmulțit cu unu rămâne același. Orice număr înmulțit cu zero dă zero: de cinci ori câte nimic înseamnă tot nimic.', s: { obiecte: [], creta: ['7 × 1 = 7', '1 × 9 = 9', '5 × 0 = 0', '0 × 8 = 0'], cretaY: 90 } },
  { c: 'B', q: { text: '0 × 345 = ?', rostit: 'Zero ori trei sute patruzeci și cinci. Cât face?', var: [0, 345, 1], corect: 0, bine: 'Bravo! Orice număr înmulțit cu zero dă zero, oricât de mare ar fi.', rau: 'Când unul dintre factori este zero, produsul este zero.' }, s: { creta: ['0 × 345 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rândul cu doi înseamnă dublul. Dublul lui șapte este paisprezece. Iar la rândul cu patru dublăm de două ori! Patru ori șapte: dublul lui șapte e paisprezece, iar dublul lui paisprezece e douăzeci și opt.', s: { creta: ['2 × 7 = 14', '4 × 7 = 14 + 14', '!4 × 7 = 28'], cretaY: 110 } },
  { c: 'B', q: { text: '4 × 8 = ?', rostit: 'Patru ori opt. Dublul lui opt este șaisprezece. Cât face?', var: [32, 24, 36], corect: 32, bine: 'Corect! Dublul lui șaisprezece este treizeci și doi.', rau: 'Dublăm de două ori: opt, apoi șaisprezece, apoi treizeci și doi.' }, s: { creta: ['2 × 8 = 16', '4 × 8 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Rândul cu zece e cel mai ușor: scriem un zero la sfârșit. Zece ori șase egal șaizeci. Iar rândul cu cinci este jumătate din rândul cu zece! Cinci ori șase este jumătate din șaizeci, adică treizeci.', s: { creta: ['10 × 6 = 60', '5 × 6 = jumătate din 60', '!5 × 6 = 30'] } },
  { c: 'B', q: { text: '5 × 8 = ?', rostit: 'Cinci ori opt. Zece ori opt fac optzeci. Cât face cinci ori opt?', var: [40, 45, 80], corect: 40, bine: 'Bravo! Jumătate din optzeci este patruzeci.', rau: 'Cinci este jumătate din zece. Jumătate din optzeci este patruzeci.' }, s: { creta: ['10 × 8 = 80', '5 × 8 = ?'] } },
  { c: 'B', poza: 'arata', t: 'La rândul cu trei, luăm rândul cu doi și mai adăugăm o dată numărul. Trei ori șapte: doi ori șapte fac paisprezece, plus încă șapte, douăzeci și unu.', s: { creta: ['3 × 7 = 2 × 7 + 7', '3 × 7 = 14 + 7', '!3 × 7 = 21'] } },
  { c: 'B', q: { text: '3 × 9 = ?', rostit: 'Trei ori nouă. Cât face?', var: [27, 24, 29], corect: 27, bine: 'Perfect! Doi ori nouă fac optsprezece, plus încă nouă, douăzeci și șapte.', rau: 'Doi ori nouă fac optsprezece. Mai adăugăm nouă și obținem douăzeci și șapte.' }, s: { creta: ['3 × 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și nu uita: putem schimba ordinea factorilor. Opt ori trei dă la fel ca trei ori opt, adică douăzeci și patru. Cine știe rândurile cu doi, trei, patru și cinci știe deja o bucată mare din rândurile mari!', s: { creta: ['8 × 3 = 3 × 8', '!8 × 3 = 24'], cretaY: 130 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o problemă. Într-o cutie sunt patru rânduri de bomboane, câte nouă în fiecare rând. Câte bomboane sunt în cutie?', s: { obiecte: grila(4, 9, '🍬', { y0: 60, dx: 56, dy: 56, m: 34 }), creta: [] } },
  { c: 'B', q: { text: '4 rânduri a câte 9 bomboane. Câte sunt?', rostit: 'Patru rânduri a câte nouă bomboane. Câte bomboane sunt în cutie?', var: [36, 13, 32], corect: 36, bine: 'Bravo! Patru ori nouă egal treizeci și șase de bomboane.', rau: 'Avem de patru ori câte nouă. Dublul lui nouă e optsprezece, iar dublul lui optsprezece e treizeci și șase.' }, s: { creta: ['4 × 9 = ?'], cretaY: 300 } },
  { c: 'B', q: { text: '🚲 7 biciclete, câte 2 roți. Câte roți?', rostit: 'În parcare sunt șapte biciclete. Fiecare are două roți. Câte roți sunt în total?', var: [14, 9, 12], corect: 14, bine: 'Corect! Șapte ori doi egal paisprezece roți.', rau: 'Fiecare bicicletă are două roți, deci luăm de șapte ori câte doi: paisprezece.' }, s: { obiecte: grila(1, 7, '🚲', { y0: 130, dx: 76, m: 48 }), creta: ['7 × 2 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Rândurile se ajută între ele: patru e dublul lui doi, iar cinci e jumătate din zece.', s: { creta: ['!7 × 2 = 14'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se ajută rândurile tablei înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabla cu 0, 1, 2, 3, 4, 5 și 10', randuri: ['4 × 3 = 12: 4 și 3 sunt factori, 12 este produsul.', 'Ori 1 rămâne același număr, ori 0 dă 0.', 'Ori 4 înseamnă dublul dublului: 4 × 7 = 28.', 'Ori 5 este jumătate din ori 10: 5 × 6 = 30.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori 2 este dublul, ori 4 dublul dublului, ori 5 jumătate din ori 10. Poți schimba ordinea factorilor.' });
  return [
    e('3 × 6 = ?', 'Trei ori șase. Cât face?', 18, [16, 21]),
    e('4 × 6 = ?', 'Patru ori șase. Cât face?', 24, [20, 28]),
    e('5 × 9 = ?', 'Cinci ori nouă. Cât face?', 45, [40, 54]),
    e('10 × 7 = ?', 'Zece ori șapte. Cât face?', 70, [17, 77]),
    e('1 × 0 = ?', 'Unu ori zero. Cât face?', 0, [1, 10]),
    e('🍪 5 farfurii, câte 4 biscuiți. Câți biscuiți?', 'Pe masă sunt cinci farfurii, cu câte patru biscuiți pe fiecare. Câți biscuiți sunt în total?', 20, [9, 25]),
  ];
}
