// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Tabla înmulțirii cu 4 și cu 5, pe larg:
// ori 4 = dublul dublului, rândul cu 4 este dublul rândului cu 2, numărarea din 5 în 5 (bancnote de 5 lei),
// ultima cifră la ori 5 (0 sau 5), schimbarea ordinii factorilor, capcanele (dublăm o singură dată, ori 4 nu e plus 4,
// rezultat greșit la ori 5), proba prin adunare repetată, probleme cu roți și cu bani (cost și rest). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-4-5-complet', baza: 'cl2-inmultire-4-5', titlu: 'Înmulțirea cu 4 și cu 5', icon: '🖐️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-4-5'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
// rândul cu 2 și rândul cu 4, unul lângă altul: fiecare rezultat cu 4 este dublul celui cu 2
const doiSiPatru = ({ lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1, y = 30 + j * 32;
  return [
    { k: `d2_${i}`, w: `2 × ${i} = ${2 * i}`, m: 24, x: 170, y, lumina: lum.includes(i) },
    { k: `d4_${i}`, w: `4 × ${i} = ${ascunse.includes(i) ? '?' : 4 * i}`, m: 24, x: 450, y, c: '#fde68a', lumina: lum.includes(i) },
  ];
}).flat();
// `g` grupe, fiecare pe rândul ei, cu câte `n` obiecte; după al cincilea obiect dintr-un rând și după al cincilea rând
// lăsăm un spațiu, ca să numărăm ușor câte cinci; `sume` = câte rânduri au alături cât am numărat până la ele
const randuri = (g, n, e, { x0, y0 = 46, dy = 42, m = 30, dx = 38, sume = 0 } = {}) => {
  const gol = Math.round(dx / 2);
  const lat = (n - 1) * dx + (n > 5 ? gol : 0);
  const st = x0 ?? Math.round(312 - lat / 2 - (sume ? 36 : 0));
  return Array.from({ length: g }, (_, r) => {
    const y = y0 + r * dy + (r >= 5 ? Math.round(dy / 3) : 0);
    return [
      ...Array.from({ length: n }, (_, i) => ({ k: `o${r}_${i}`, e, m, x: st + i * dx + (i >= 5 ? gol : 0), y })),
      ...(r < sume ? [{ k: `s${r}`, w: String((r + 1) * n), m: 26, c: '#86efac', x: st + lat + 56, y }] : []),
    ];
  }).flat();
};
// `n` bancnote de 5 lei pe un rând (spațiu după a cincea); sub fiecare, câți lei am numărat până la ea
const bancnote = (n, sume = n) => Array.from({ length: n }, (_, i) => {
  const x = 92 + i * 82 + (i >= 5 ? 26 : 0);
  return [
    { k: `b${i}`, w: '5', l: 'lei', box: true, bg: '#bbf7d0', m: 34, x, y: 80 },
    ...(i < sume ? [{ k: `bs${i}`, w: String(5 * (i + 1)), m: 26, c: '#86efac', x, y: 160 }] : []),
  ];
}).flat();
const MASINI = Array.from({ length: 7 }, (_, i) => ({ k: `m${i}`, e: '🚗', m: 46, x: 92 + i * 66 + (i >= 5 ? 26 : 0), y: 90, l: i === 0 ? '4 roți' : undefined }));
const CAIETE = [{ k: 'caiet', e: '📒', l: 'un caiet: 5 lei', m: 80, x: 170, y: 100 }, { k: 'maria', e: '👧', l: 'Maria: 9 caiete', m: 80, x: 450, y: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg tabla înmulțirii cu patru și cu cinci. Ne sprijinim pe ce știi deja de la rândul cu doi.' },
  { c: 'C', poza: 'gandeste', t: 'Rândul cu doi îl știu bine. Dar ce legătură are cu patru?' },
  { c: 'B', poza: 'arata', t: 'Patru înseamnă doi și încă doi. Hai să încălzim mintea cu dubluri. Dublul lui trei este șase. Dublul lui șase este doisprezece.', s: { obiecte: [], creta: ['dublul lui 3 = 6', 'dublul lui 6 = 12', 'dublul lui 12 = ?'], cretaY: 100 } },
  { c: 'B', q: { text: 'Dublul lui 12 este ?', rostit: 'Cât este dublul lui doisprezece?', var: [24, 14, 22], corect: 24, bine: 'Bravo! Doisprezece plus doisprezece egal douăzeci și patru. Pornind de la șase, ai dublat de două ori.', rau: 'Dublul înseamnă numărul adunat cu el însuși: doisprezece plus doisprezece egal douăzeci și patru.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite patru rânduri de câte șase bomboane. Primele două rânduri fac doi ori șase, adică doisprezece. Celelalte două rânduri fac tot doisprezece.', s: { obiecte: randuri(4, 6, '🍬', { sume: 4 }), creta: ['4 × 6 = 12 + 12 = 24'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Așa am aflat că patru ori șase egal douăzeci și patru. A înmulți cu patru înseamnă a face dublul dublului: dublezi o dată, apoi încă o dată.', s: { creta: ['4 × 6 = 12 + 12 = 24', '!6 → 12 → 24'] } },
  { c: 'B', poza: 'arata', t: 'Pune rândul cu doi lângă rândul cu patru. Fiecare rezultat cu patru este dublul celui cu doi, de pe același rând. Doi ori șapte e paisprezece, deci patru ori șapte e douăzeci și opt.', s: { obiecte: doiSiPatru({ lum: [7] }), creta: [] } },
  { c: 'B', q: { text: '2 × 9 = 18, deci 4 × 9 = ?', rostit: 'Doi ori nouă egal optsprezece. Atunci patru ori nouă cât face?', var: [36, 20, 27], corect: 36, bine: 'Corect! Patru ori nouă este dublul lui optsprezece: treizeci și șase.', rau: 'Patru ori nouă este dublul lui doi ori nouă: optsprezece plus optsprezece, treizeci și șase.' }, s: { obiecte: doiSiPatru({ lum: [9], ascunse: [9] }) } },
  { c: 'B', poza: 'arata', t: 'Acum cinci. Ai șase bancnote de câte cinci lei. Numărăm din cinci în cinci: cinci, zece, cincisprezece, douăzeci, douăzeci și cinci, treizeci. Ai treizeci de lei.', s: { obiecte: bancnote(6), creta: ['6 × 5 = 30'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Privește ultima cifră din rândul cu cinci: cinci, zero, cinci, zero, pe rând. Cinci ori un număr par se termină cu zero. Cinci ori un număr impar se termină cu cinci.', s: { obiecte: randTabla(5, { lum: [2, 4, 6, 8, 10] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru numerele pare există un truc. Cinci ori opt: jumătatea lui opt este patru, iar după patru scriem zero. Patruzeci!', s: { obiecte: [], creta: ['5 × 8: jumătatea lui 8 este 4', '5 × 8 = 40'], cretaY: 130 } },
  { c: 'B', q: { text: 'Jumătatea lui 6 este 3. Cât face 5 × 6?', rostit: 'Jumătatea lui șase este trei. Atunci cât face cinci ori șase?', var: [30, 35, 11], corect: 30, bine: 'Bravo! După trei scriem zero: treizeci. Șase e par, deci rezultatul se termină cu zero.', rau: 'Jumătatea lui șase e trei, iar după trei scriem zero: treizeci. Șase fiind par, rezultatul se termină cu zero.' }, s: { creta: ['5 × 6 = ?'] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrăm împreună. Pe masă sunt patru rânduri de câte cinci cuburi. Spune tu câte sunt, numărând în două feluri.', s: { obiecte: randuri(4, 5, '🟦', { dx: 48, m: 36, dy: 46 }), creta: ['4 × 5 = ?', '5 × 4 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'gandeste', t: 'Pe rânduri: cinci, zece, cincisprezece, douăzeci. Pe coloane sunt cinci coloane de câte patru: patru, opt, doisprezece, șaisprezece, douăzeci!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Patru ori cinci și cinci ori patru au același produs, douăzeci. Așa, din rândul cu cinci afli și rezultate din rândul cu patru.', s: { creta: ['4 × 5 = 20', '5 × 4 = 20'] } },
  { c: 'B', poza: 'arata', t: 'Încă unul: patru ori șapte. Cum socotești?', s: { obiecte: [], creta: ['4 × 7 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Dublul lui șapte e paisprezece. Deci patru ori șapte egal paisprezece!' },
  { c: 'B', poza: 'arata', t: 'Ai dublat doar o dată, iar paisprezece este doi ori șapte. La patru dublezi de două ori: paisprezece plus paisprezece, douăzeci și opt.', s: { creta: ['2 × 7 = 7 + 7 = 14', '4 × 7 = 14 + 14 = 28'] } },
  { c: 'B', q: { text: '4 × 5 = 20. Atunci 4 × 6 = ?', rostit: 'Patru ori cinci egal douăzeci. Atunci patru ori șase cât face?', var: [24, 21, 26], corect: 24, bine: 'Bravo! Rândul cu patru crește din patru în patru: douăzeci plus patru, douăzeci și patru.', rau: 'Fiecare rezultat cu patru e cu patru mai mare decât cel dinainte. Douăzeci plus patru egal douăzeci și patru.' }, s: { creta: ['4 × 5 = 20', '4 × 6 = 20 + ? = ?'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Ai văzut prima capcană: dublăm doar o dată și ne oprim. A doua capcană: ori patru nu înseamnă plus patru. Șase plus patru fac zece, dar patru ori șase fac douăzeci și patru.', s: { creta: ['6 + 4 = 10', '4 × 6 = 24'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care rezultat este GREȘIT?', rostit: 'Care rezultat este greșit?', var: ['5 × 7 = 30', '5 × 4 = 20', '5 × 9 = 45'], corect: '5 × 7 = 30', bine: 'Bravo! Șapte este impar, deci cinci ori șapte se termină cu cinci: treizeci și cinci, nu treizeci.', rau: 'Uită-te la ultima cifră. Șapte este impar, deci cinci ori șapte trebuie să se termine cu cinci. Corect este treizeci și cinci.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: grăbeala. Ultima cifră te ajută să verifici. La patru, rezultatele sunt mereu pare. La cinci, se termină doar cu zero sau cu cinci.', s: { obiecte: randTabla(4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Iar când ai o îndoială, fă proba prin adunare repetată. Patru ori nouă înseamnă nouă adunat de patru ori: nouă, optsprezece, douăzeci și șapte, treizeci și șase.', s: { obiecte: [], creta: ['4 × 9 = 36', 'proba: 9 + 9 + 9 + 9 = 36'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În parcarea școlii sunt șapte mașini. Fiecare mașină are patru roți. Câte roți sunt în total?', s: { obiecte: MASINI, creta: ['7 × 4 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte roți au cele 7 mașini?', rostit: 'Câte roți au cele șapte mașini?', var: [28, 11, 24], corect: 28, bine: 'Corect! Șapte ori patru e totuna cu patru ori șapte: dublul lui paisprezece, douăzeci și opt de roți.', rau: 'Schimbăm ordinea: patru ori șapte. Dublul lui șapte e paisprezece, iar dublul lui paisprezece e douăzeci și opt de roți.' } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă cu bani. Un caiet costă cinci lei. Maria cumpără nouă caiete pentru școală.', s: { obiecte: CAIETE, creta: [] } },
  { c: 'B', q: { text: 'Câți lei costă cele 9 caiete?', rostit: 'Câți lei costă cele nouă caiete?', var: [45, 14, 40], corect: 45, bine: 'Bravo! Nouă ori cinci, patruzeci și cinci de lei. Nouă e impar, deci rezultatul se termină cu cinci.', rau: 'Numărăm din cinci în cinci, de nouă ori. Nouă ori cinci egal patruzeci și cinci de lei.' }, s: { creta: ['9 × 5 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: 'Maria plătește cu 50 de lei. Cât rest primește?', rostit: 'Maria plătește cu cincizeci de lei. Cât rest primește?', var: [5, 15, 10], corect: 5, bine: 'Corect! Cincizeci minus patruzeci și cinci egal cinci lei. Restul e ce primești înapoi.', rau: 'Restul este diferența dintre cât dăm și cât costă: cincizeci minus patruzeci și cinci egal cinci lei.' }, s: { creta: ['9 × 5 = 45 lei', '50 − 45 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu să și verific! La patru produsul e par, iar la cinci se termină cu zero sau cu cinci.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre înmulțirea cu patru și cu cinci.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 4 și ori 5', randuri: ['Ori 4 înseamnă dublul dublului: 4 × 7 = 14 + 14 = 28.', 'Rândul cu 4 este dublul rândului cu 2.', 'Ori 5: numărăm din 5 în 5.', 'Rezultatele cu 5 se termină cu 0 sau cu 5.', 'Proba: 4 × 9 = 9 + 9 + 9 + 9 = 36.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori patru: dublează de două ori. Ori cinci: numără din cinci în cinci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 × 3 = ?', 'Patru ori trei. Cât fac?', 12, [7, 16], 'Dublul lui trei e șase, iar dublul lui șase e doisprezece.'),
    b('5 × 5 = ?', 'Cinci ori cinci. Cât fac?', 25, [10, 20], 'Numără din cinci în cinci, de cinci ori.'),
    b('5 × 2 = ?', 'Cinci ori doi. Cât fac?', 10, [7, 15], 'Două bancnote de câte cinci lei.'),
    // mediu
    e('Cât face 5 × 8?', 'Cât face cinci ori opt?', 40, [45, 13], 'Jumătatea lui opt este patru. După patru scrie zero.'),
    e('Cât face 4 × 9?', 'Cât face patru ori nouă?', 36, [13, 32], 'Dublul lui nouă e optsprezece. Fă încă o dată dublul.'),
    e('⭐ 6 stele, câte 5 colțuri. Câte colțuri?', 'Șase stele au câte cinci colțuri. Câte colțuri au toate?', 30, [11, 35], 'Numără din cinci în cinci, de șase ori.'),
    // de gândire
    e('Care produs se termină cu 5?', 'Care produs se termină cu cinci?', '5 × 3', ['5 × 4', '5 × 6'], 'Cinci ori un număr impar se termină cu cinci.'),
    e('4 × ? = 32', 'Patru ori ce număr fac treizeci și doi?', 8, [7, 28], 'Numără din patru în patru până ajungi la treizeci și doi.'),
  ];
}
