// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Tabla înmulțirii cu 2 și cu 3, pe larg:
// factorii și produsul, ori 2 = dublul, ori 3 = triplul, schimbarea ordinii factorilor, rezultatele cu 2 sunt pare,
// rândul cu 3 crește din 3 în 3, capcanele (ori 2 nu e plus 2, dublul și jumătatea, înmulțirea cu 1 și cu 0),
// proba prin adunare repetată, probleme din viața reală și „de 2 ori mai mult”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-2-3-complet', baza: 'cl2-inmultire-2-3', titlu: 'Înmulțirea cu 2 și cu 3', icon: '👟', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-2-3'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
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
// termenii înmulțirii, cu etichete
const termeni = (a, b, p) => [
  { k: 'f1', w: String(a), m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: String(b), m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: String(p), m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
const ACADELE = Array.from({ length: 5 }, (_, i) => ({ k: `ac${i}`, e: '🍭', l: '3 lei', m: 60, x: 112 + i * 100, y: 100 }));
const FRATII = [
  { k: 'matei', e: '👦', l: 'Matei: 6 cartonașe', m: 70, x: 170, y: 100 },
  { k: 'sora', e: '👧', l: 'sora: de 2 ori mai multe', m: 70, x: 450, y: 100 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg tabla înmulțirii cu doi și cu trei. Nu doar spunem rezultatele, ci aflăm de unde vin.' },
  { c: 'C', poza: 'gandeste', t: 'Nu e destul să le învăț pe de rost, ca pe o poezie?' },
  { c: 'B', poza: 'arata', t: 'Pe de rost e bine, dar e și mai bine să știi cum afli un rezultat uitat. Amintește-ți cuvintele înmulțirii: numerele înmulțite sunt factori, iar rezultatul este produsul.', s: { obiecte: termeni(2, 4, 8), creta: [] } },
  { c: 'B', q: { text: 'În 2 × 6 = 12, care sunt factorii?', rostit: 'Doi ori șase egal doisprezece. Care sunt factorii?', var: ['2 și 6', '6 și 12', '2 și 12'], corect: '2 și 6', bine: 'Bravo! Factorii sunt doi și șase, numerele pe care le înmulțim. Doisprezece este produsul.', rau: 'Factorii sunt numerele pe care le înmulțim: doi și șase. Doisprezece este rezultatul, adică produsul.' }, s: { obiecte: [], creta: ['2 × 6 = 12'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Doi ori șapte înseamnă două grupe de câte șapte. Uite două rânduri de câte șapte nasturi. Adunăm: șapte plus șapte egal paisprezece.', s: { obiecte: randuri(2, 7, '🔘', { sume: 2 }), creta: ['2 × 7 = 7 + 7 = 14'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Când adunăm un număr cu el însuși, aflăm dublul lui. Dublul lui șapte este paisprezece. Deci a înmulți cu doi înseamnă a afla dublul.', s: { creta: ['2 × 7 = 7 + 7 = 14', '!dublul lui 7 = 14'] } },
  { c: 'B', poza: 'arata', t: 'Acum schimbăm ordinea factorilor. Șapte ori doi înseamnă șapte perechi de șosete, câte două în pereche. Numărăm din doi în doi și ajungem tot la paisprezece.', s: { obiecte: randuri(7, 2, '🧦', { x0: 390, dy: 40, sume: 7 }), creta: ['7 × 2 = 14', '2 × 7 = 14'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Deci nu contează ordinea factorilor. Produsul rămâne același!' },
  { c: 'B', poza: 'arata', t: 'Privește acum tot rândul cu doi. Toate rezultatele sunt numere pare: se termină cu zero, doi, patru, șase sau opt.', s: { obiecte: randTabla(2), creta: [] } },
  { c: 'B', q: { text: 'Care număr NU poate fi în rândul cu 2?', rostit: 'Care număr nu poate fi în rândul cu doi?', var: [15, 16, 18], corect: 15, bine: 'Bravo! Cincisprezece se termină cu cinci, deci este impar. Rezultatele înmulțirii cu doi sunt mereu pare.', rau: 'Rezultatele cu doi sunt numere pare. Cincisprezece se termină cu cinci, deci este impar și nu poate fi acolo.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum trei. Trei ori cinci înseamnă trei rânduri de câte cinci căpșuni. Primele două rânduri fac dublul lui cinci, adică zece. Al treilea mai adaugă cinci: cincisprezece.', s: { obiecte: randuri(3, 5, '🍓', { sume: 3 }), creta: ['3 × 5 = 5 + 5 + 5 = 15'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Un număr luat de trei ori se numește triplul lui. Triplul lui cinci este cincisprezece. Deci a înmulți cu trei înseamnă a afla triplul.', s: { creta: ['3 × 5 = 5 + 5 + 5 = 15', '!triplul lui 5 = 15'] } },
  { c: 'B', poza: 'arata', t: 'Rândul cu trei crește din trei în trei. Dacă știi că trei ori șase egal optsprezece, afli ușor trei ori șapte: optsprezece plus trei, douăzeci și unu.', s: { obiecte: randTabla(3, { lum: [6, 7] }), creta: ['3 × 7 = 3 × 6 + 3 = 21'], cretaY: 320 } },
  { c: 'B', q: { text: '3 × 8 = 24. Atunci 3 × 9 = ?', rostit: 'Trei ori opt egal douăzeci și patru. Atunci trei ori nouă cât face?', var: [27, 25, 32], corect: 27, bine: 'Corect! Mai adaugi un trei: douăzeci și patru plus trei, douăzeci și șapte.', rau: 'Fiecare rezultat din rândul cu trei e cu trei mai mare decât cel dinainte. Douăzeci și patru plus trei egal douăzeci și șapte.' }, s: { obiecte: randTabla(3, { lum: [8, 9], ascunse: [9] }), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Un fir de trifoi are trei frunzulițe. Pe pajiște sunt șase fire. Câte frunzulițe sunt? Numără tu, din trei în trei.', s: { obiecte: randuri(6, 3, '☘️', { x0: 360, dy: 40 }), creta: ['6 × 3 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Trei, șase, nouă, doisprezece, cincisprezece. Sunt cincisprezece frunzulițe!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai numărat doar cinci rânduri, dar sunt șase. Al șaselea stă puțin mai jos, după primele cinci. Cincisprezece plus trei egal optsprezece.', s: { obiecte: randuri(6, 3, '☘️', { x0: 360, dy: 40, sume: 6 }), creta: ['6 × 3 = 18'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Puteai socoti și altfel: schimbi ordinea și faci trei ori șase. Dublul lui șase e doisprezece, plus încă șase, optsprezece. Două drumuri, același produs!', s: { creta: ['6 × 3 = 18', '3 × 6 = 18'] } },
  { c: 'B', q: { text: '2 × 8 = 16. Atunci 3 × 8 = ?', rostit: 'Doi ori opt egal șaisprezece. Atunci trei ori opt cât face?', var: [24, 19, 18], corect: 24, bine: 'Bravo! Ori trei înseamnă ori doi și încă o dată: șaisprezece plus opt, douăzeci și patru.', rau: 'De la doi ori opt la trei ori opt mai adaugi un opt, nu un trei. Șaisprezece plus opt egal douăzeci și patru.' }, s: { obiecte: [], creta: ['2 × 8 = 16', '3 × 8 = 16 + ? = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ori doi nu înseamnă plus doi. Nouă plus doi fac unsprezece. Dar doi ori nouă înseamnă nouă plus nouă, adică optsprezece.', s: { obiecte: [], creta: ['9 + 2 = 11', '2 × 9 = 9 + 9 = 18'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care este dublul lui 8?', rostit: 'Care este dublul lui opt?', var: [16, 10, 4], corect: 16, bine: 'Corect! Dublul lui opt înseamnă opt luat de două ori: opt plus opt, șaisprezece.', rau: 'Dublul lui opt este opt plus opt, adică șaisprezece. Zece este opt plus doi, iar patru este jumătatea lui opt.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: unu și zero. Trei ori unu egal trei: trei coșuri cu câte un singur măr. Dar trei ori zero egal zero: trei coșuri goale.', s: { creta: ['3 × 1 = 1 + 1 + 1 = 3', '3 × 0 = 0 + 0 + 0 = 0'], cretaY: 130 } },
  { c: 'B', q: { text: '0 × 2 = ?', rostit: 'Zero ori doi. Cât fac?', var: [0, 2, 20], corect: 0, bine: 'Bravo! Zero grupe de câte doi înseamnă nimic, adică zero.', rau: 'Dacă nu avem nicio grupă, nu avem nimic. Zero ori doi egal zero.' }, s: { creta: ['3 × 1 = 1 + 1 + 1 = 3', '3 × 0 = 0 + 0 + 0 = 0', '0 × 2 = ?'] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: grăbeala. Fă proba prin adunare repetată. Trei ori șapte înseamnă șapte adunat de trei ori: șapte, paisprezece, douăzeci și unu. Rezultatul e bun!', s: { creta: ['3 × 7 = 21', 'proba: 7 + 7 + 7 = 21'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La chioșcul școlii, o acadea costă trei lei. Ioana cumpără câte o acadea pentru ea și pentru patru prietene. Câți lei plătește?', s: { obiecte: ACADELE, creta: [] } },
  { c: 'B', q: { text: 'Câți lei plătește Ioana?', rostit: null, var: [15, 12, 7], corect: 15, bine: 'Bravo! Sunt cinci acadele: una pentru Ioana și patru pentru prietene. Cinci ori trei, cincisprezece lei.', rau: 'Nu uita de Ioana! Sunt cinci acadele, deci cinci ori trei egal cincisprezece lei.' }, s: { creta: ['5 × 3 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des: de două ori mai mult. Matei are șase cartonașe cu fotbaliști. Sora lui are de două ori mai multe.', s: { obiecte: FRATII, creta: [] } },
  { c: 'B', q: { text: 'Câte cartonașe are sora lui Matei?', rostit: null, var: [12, 8, 3], corect: 12, bine: 'Corect! De două ori mai mult înseamnă dublul: doi ori șase, doisprezece.', rau: 'De două ori mai mult nu înseamnă cu doi mai mult. Facem dublul: doi ori șase egal doisprezece.' }, s: { creta: ['de 2 ori mai mult: 2 × 6 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! De două ori mai mult e dublul, iar de trei ori mai mult e triplul.', s: { creta: ['de 2 ori mai mult = dublul', 'de 3 ori mai mult = triplul'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre înmulțirea cu doi și cu trei.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 2 și ori 3', randuri: ['Ori 2 înseamnă dublul: 2 × 8 = 8 + 8 = 16.', 'Ori 3 înseamnă triplul: 3 × 8 = 8 + 8 + 8 = 24.', 'Rezultatele cu 2 sunt numere pare.', 'Rândul cu 3 crește din 3 în 3: 3 × 7 = 3 × 6 + 3.', 'Proba: 3 × 7 = 7 + 7 + 7 = 21.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori doi: fă dublul. Ori trei: fă triplul, adică adună numărul de trei ori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('2 × 4 = ?', 'Doi ori patru. Cât fac?', 8, [6, 24], 'Dublul lui patru: patru plus patru.'),
    b('3 × 4 = ?', 'Trei ori patru. Cât fac?', 12, [7, 9], 'Adună patru de trei ori.'),
    b('Dublul lui 9 este ?', 'Cât este dublul lui nouă?', 18, [11, 27], 'Dublul înseamnă numărul adunat cu el însuși.'),
    // mediu
    e('3 × 10 = ?', 'Trei ori zece. Cât fac?', 30, [13, 27], 'Trei zeci.'),
    e('Triplul lui 6 este ?', 'Cât este triplul lui șase?', 18, [9, 12], 'Triplul înseamnă numărul luat de trei ori.'),
    e('👟 7 perechi de pantofi. Câți pantofi?', 'Sunt șapte perechi de pantofi. Câți pantofi sunt în total?', 14, [9, 21], 'O pereche are doi pantofi. Fă dublul lui șapte.'),
    // de gândire
    e('Radu are 7 timbre. Ana are de 3 ori mai multe. Câte are Ana?', 'Radu are șapte timbre. Ana are de trei ori mai multe. Câte timbre are Ana?', 21, [10, 14], 'De trei ori mai mult înseamnă că înmulțim cu trei.'),
    e('3 × ? = 27', 'Trei ori ce număr fac douăzeci și șapte?', 9, [8, 24], 'Numără din trei în trei până ajungi la douăzeci și șapte.'),
  ];
}
