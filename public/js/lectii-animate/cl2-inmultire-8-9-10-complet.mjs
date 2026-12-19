// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Tabla înmulțirii cu 8, cu 9 și cu 10, pe larg:
// ce știm deja prin schimbarea ordinii factorilor, ori 10 = numărul de zeci (adăugăm un 0), ori 9 = ori 10 minus numărul,
// proba la 9 (cifrele produsului adunate fac 9), ori 8 = dublul rândului cu 4 sau 5 rânduri plus 3 rânduri,
// capcanele (15 sau 500 în loc de 50, scădem 9 în loc de număr, înmulțirea cu 0 și cu 1), probleme cu bani
// și „de 8 ori mai mult”; 10 × 10 = 100, cel mai mare produs din tablă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-8-9-10-complet', baza: 'cl2-inmultire-8-9-10', titlu: 'Înmulțirea cu 8, cu 9 și cu 10', icon: '🔟', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-8-9-10'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
// `g` grupe, fiecare pe rândul ei, cu câte `n` obiecte; după al cincilea obiect dintr-un rând și după al cincilea rând
// lăsăm un spațiu, ca să numărăm ușor câte cinci; `sume` = câte rânduri au alături cât am numărat până la ele;
// `tai` = al câtelea obiect din fiecare rând este tăiat
const randuri = (g, n, e, { x0, y0 = 46, dy = 42, m = 30, dx = 38, sume = 0, tai = 0 } = {}) => {
  const gol = Math.round(dx / 2);
  const lat = (n - 1) * dx + (n > 5 ? gol : 0);
  const st = x0 ?? Math.round(312 - lat / 2 - (sume ? 36 : 0));
  return Array.from({ length: g }, (_, r) => {
    const y = y0 + r * dy + (r >= 5 ? Math.round(dy / 3) : 0);
    return [
      ...Array.from({ length: n }, (_, i) => ({ k: `o${r}_${i}`, e, m, x: st + i * dx + (i >= 5 ? gol : 0), y, tai: i + 1 === tai })),
      ...(r < sume ? [{ k: `s${r}`, w: String((r + 1) * n), m: 26, c: '#86efac', x: st + lat + 56, y }] : []),
    ];
  }).flat();
};
const CARACATITE = [
  ...Array.from({ length: 9 }, (_, i) => ({ k: `cc${i}`, e: '🐙', m: 44, x: 74 + i * 56 + (i >= 5 ? 28 : 0), y: 80 })),
  { k: 'ccl', w: 'o caracatiță: 8 brațe', m: 26, c: '#fde68a', x: 312, y: 150 },
];
const LIBRARIE = [{ k: 'pix', e: '🖊️', l: 'un pix: 10 lei', m: 70, x: 170, y: 80 }, { k: 'caiet', e: '📒', l: 'un caiet: 8 lei', m: 70, x: 450, y: 80 }];
const VARSTE = [{ k: 'mihai', e: '👦', l: 'Mihai: 9 ani', m: 70, x: 170, y: 100 }, { k: 'bunic', e: '👴', l: 'bunicul: de 8 ori mai mulți', m: 70, x: 450, y: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg ultimele rânduri ale tablei înmulțirii: cu opt, cu nouă și cu zece. Și vedem cum se leagă între ele.' },
  { c: 'C', poza: 'gandeste', t: 'Trei rânduri deodată? Sunt multe!' },
  { c: 'B', poza: 'arata', t: 'Multe rezultate le știi deja, prin schimbarea ordinii factorilor. În rândul cu opt, cele luminate le-ai învățat la rândurile de la unu la șapte. Rămân doar trei noi.', s: { obiecte: randTabla(8, { lum: [1, 2, 3, 4, 5, 6, 7] }), creta: [] } },
  { c: 'B', q: { text: '3 × 8 = 24, deci 8 × 3 = ?', rostit: 'Trei ori opt egal douăzeci și patru. Atunci opt ori trei cât face?', var: [24, 11, 21], corect: 24, bine: 'Bravo! Am schimbat doar ordinea factorilor, iar produsul a rămas douăzeci și patru.', rau: 'Când schimbăm ordinea factorilor, produsul rămâne același: douăzeci și patru.' }, s: { obiecte: randTabla(8, { lum: [3], ascunse: [3] }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu zece. Uite trei rânduri de câte zece mărgele. Fiecare rând este o zece, iar trei zeci înseamnă treizeci.', s: { obiecte: randuri(3, 10, '🔴', { dx: 34, m: 26, sume: 3 }), creta: ['3 × 10 = 30', '10 × 3 = 30'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Opt ori zece înseamnă opt zeci, adică optzeci. Deci când înmulțim cu zece, adăugăm un zero la dreapta numărului. Zece ori zece egal o sută!', s: { obiecte: [], creta: ['8 × 10 = 80', '10 × 10 = 100'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cât face 9 × 10?', rostit: 'Cât face nouă ori zece?', var: [90, 19, 900], corect: 90, bine: 'Bravo! Nouă zeci înseamnă nouăzeci: nouă cu un zero la dreapta.', rau: 'Nouă ori zece înseamnă nouă zeci, adică nouăzeci. Adăugăm un singur zero.' }, s: { creta: ['9 × 10 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Acum nouă. Nouă e cu unu mai puțin decât zece. Uite patru rânduri de câte zece mărgele: patru ori zece, patruzeci. Tăiem ultima mărgea din fiecare rând.', s: { obiecte: randuri(4, 10, '🔴', { dx: 34, m: 26, tai: 10 }), creta: ['4 × 10 = 40'], cretaY: 236 } },
  { c: 'B', poza: 'arata', t: 'În fiecare rând au rămas nouă mărgele. Am tăiat patru, câte una din fiecare rând. Deci patru ori nouă egal patruzeci minus patru, adică treizeci și șase.', s: { creta: ['4 × 10 = 40', '4 × 9 = 40 − 4 = 36'] } },
  { c: 'B', q: { text: '9 × 7 = 70 − 7 = ?', rostit: 'Nouă ori șapte înseamnă șaptezeci minus șapte. Cât fac?', var: [63, 67, 56], corect: 63, bine: 'Corect! Zece ori șapte e șaptezeci, iar șaptezeci minus șapte egal șaizeci și trei.', rau: 'Zece ori șapte e șaptezeci. Scădem un singur șapte: șaizeci și trei.' }, s: { obiecte: [], creta: ['9 × 7 = 70 − 7 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu nouă are și o probă ascunsă: adună cifrele rezultatului și obții nouă. Treizeci și șase: trei plus șase, nouă. Șaizeci și trei: șase plus trei, nouă.', s: { obiecte: randTabla(9, { lum: [4, 7] }), creta: [] } },
  { c: 'B', q: { text: 'Care număr NU poate fi în rândul cu 9?', rostit: 'Care număr nu poate fi în rândul cu nouă?', var: [45, 54, 46], corect: 46, bine: 'Bravo! La patruzeci și șase, patru plus șase fac zece, nu nouă. Celelalte două sunt în rândul cu nouă.', rau: 'Adună cifrele: patru plus șase fac zece, nu nouă. Deci patruzeci și șase nu este în rândul cu nouă.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acum opt. Rândul cu opt este dublul rândului cu patru. Patru ori șase egal douăzeci și patru, deci opt ori șase este dublul: patruzeci și opt.', s: { creta: ['4 × 6 = 24', '8 × 6 = 24 + 24 = 48'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Sau desfacem opt în cinci și trei. Opt ori șapte înseamnă cinci rânduri de câte șapte și încă trei rânduri. Treizeci și cinci plus douăzeci și unu, cincizeci și șase.', s: { obiecte: randuri(8, 7, '🟣', { x0: 340, dx: 32, m: 24, dy: 32, y0: 36 }), creta: ['5 × 7 = 35', '3 × 7 = 21', '8 × 7 = 56'], cretaY: 70 } },
  { c: 'B', q: { text: '4 × 8 = 32. Cât face 8 × 8?', rostit: 'Patru ori opt egal treizeci și doi. Cât face opt ori opt?', var: [64, 56, 62], corect: 64, bine: 'Bravo! Opt ori opt este dublul lui patru ori opt: treizeci și doi plus treizeci și doi, șaizeci și patru.', rau: 'Rândul cu opt este dublul rândului cu patru. Treizeci și doi plus treizeci și doi egal șaizeci și patru.' }, s: { obiecte: [], creta: ['4 × 8 = 32', '8 × 8 = 32 + 32 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrăm împreună. O caracatiță are opt brațe. Câte brațe au nouă caracatițe? Spune tu cum socotești.', s: { obiecte: CARACATITE, creta: ['9 × 8 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Nouă ori opt… Zece ori opt ar fi optzeci. Scad un opt și rămân șaptezeci și doi!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum fă și proba cu cifrele: șapte plus doi fac nouă. Rezultatul e bun: șaptezeci și două de brațe.', s: { creta: ['9 × 8 = 80 − 8 = 72', 'proba: 7 + 2 = 9'] } },
  { c: 'C', poza: 'bucuros', t: 'Și opt ori nouă face tot șaptezeci și doi, pentru că am schimbat doar ordinea factorilor.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană, la zece: nu lipim zece de număr și nu punem doi de zero. Zece ori cinci nu face cincisprezece, nici cinci sute. Face cincizeci.', s: { obiecte: [], creta: ['10 × 5 = 50', 'nu 15, nu 500'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană, la nouă: scădem numărul cu care înmulțim, nu pe nouă. Nouă ori șase înseamnă șaizeci minus șase, nu șaizeci minus nouă.', s: { creta: ['9 × 6 = 60 − 6', 'nu 60 − 9'] } },
  { c: 'B', q: { text: 'Cât face 9 × 6?', rostit: 'Cât face nouă ori șase?', var: [54, 51, 56], corect: 54, bine: 'Corect! Șaizeci minus șase egal cincizeci și patru. Proba: cinci plus patru fac nouă.', rau: 'Zece ori șase e șaizeci. Scădem șase, nu nouă: cincizeci și patru. Cinci plus patru fac nouă, deci e bine.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zero și unu. Opt ori zero, nouă ori zero și zece ori zero fac tot zero. Iar înmulțit cu unu, numărul rămâne la fel: zece ori unu egal zece.', s: { creta: ['8 × 0 = 0', '10 × 1 = 10'] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La librărie, un pix costă zece lei, iar un caiet costă opt lei. Andrei cumpără trei pixuri și patru caiete. Întâi aflăm cât costă fiecare fel.', s: { obiecte: LIBRARIE, creta: ['3 × 10 = 30', '4 × 8 = 32'], cretaY: 200 } },
  { c: 'B', q: { text: 'Cât plătește Andrei în total?', rostit: null, var: [62, 52, 25], corect: 62, bine: 'Bravo! Trei pixuri costă treizeci de lei, iar patru caiete costă treizeci și doi de lei. Împreună, șaizeci și doi de lei.', rau: 'Trei ori zece, treizeci, și patru ori opt, treizeci și doi. Apoi adunăm: treizeci plus treizeci și doi egal șaizeci și doi de lei.' }, s: { creta: ['3 × 10 = 30', '4 × 8 = 32', '30 + 32 = ?'] } },
  { c: 'B', q: { text: 'Mihai are 9 ani. Bunicul are de 8 ori mai mulți. Câți ani are bunicul?', rostit: 'Mihai are nouă ani. Bunicul lui are de opt ori mai mulți ani. Câți ani are bunicul?', var: [72, 17, 64], corect: 72, bine: 'Corect! De opt ori mai mult înseamnă că înmulțim cu opt: nouă ori opt, șaptezeci și doi de ani.', rau: 'De opt ori mai mult nu înseamnă cu opt mai mult. Înmulțim: opt ori nouă egal șaptezeci și doi de ani.' }, s: { obiecte: VARSTE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu toată tabla înmulțirii! Iar dacă uit un rezultat, îl aflu din altele pe care le știu.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre înmulțirea cu opt, cu nouă și cu zece.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 8, ori 9, ori 10', randuri: ['Ori 10: adăugăm un 0 la dreapta: 10 × 8 = 80.', 'Ori 9: ori 10 minus numărul: 9 × 6 = 60 − 6 = 54.', 'Proba la 9: cifrele produsului adunate fac 9.', 'Ori 8: dublul rândului cu 4: 8 × 6 = 24 + 24 = 48.', '10 × 10 = 100: cel mai mare produs din tablă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori zece: adaugă un zero. Ori nouă: ori zece minus numărul. Ori opt: dublul rândului cu patru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('10 × 4 = ?', 'Zece ori patru. Cât fac?', 40, [14, 400], 'Patru zeci.'),
    b('9 × 2 = ?', 'Nouă ori doi. Cât fac?', 18, [11, 16], 'Dublul lui nouă.'),
    b('8 × 2 = ?', 'Opt ori doi. Cât fac?', 16, [10, 18], 'Dublul lui opt.'),
    // mediu
    e('Cât face 9 × 8?', 'Cât face nouă ori opt?', 72, [64, 81], 'Zece ori opt, minus un opt.'),
    e('Cât face 8 × 7?', 'Cât face opt ori șapte?', 56, [54, 63], 'Cinci ori șapte plus trei ori șapte.'),
    e('🕷️ 5 păianjeni, câte 8 picioare. Câte picioare?', 'Cinci păianjeni au câte opt picioare. Câte picioare au toți?', 40, [13, 45], 'Cinci ori opt e totuna cu opt ori cinci.'),
    // de gândire
    e('9 × ? = 81', 'Nouă ori ce număr fac optzeci și unu?', 9, [8, 72], 'Numără din nouă în nouă până ajungi la optzeci și unu.'),
    e('Ce este mai mare: 8 × 9 sau 10 × 7?', 'Ce este mai mare: opt ori nouă sau zece ori șapte?', '8 × 9', ['10 × 7', 'sunt egale'], 'Calculează pe rând opt ori nouă și zece ori șapte, apoi compară.'),
  ];
}
