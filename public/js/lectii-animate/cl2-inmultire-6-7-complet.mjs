// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Tabla înmulțirii cu 6 și cu 7, pe larg:
// ce știm deja prin schimbarea ordinii factorilor, ori 6 = ori 5 plus încă un rând, rândul cu 6 = dublul rândului cu 3,
// ori 7 = ori 5 plus ori 2 (desfacem 7 în 5 și 2), săptămâna de 7 zile, capcanele (rezultate care se încurcă: 54 și 56,
// trucul cu ultima cifră doar la numere pare, rândul uitat), probleme din natură și cu două întrebări. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-6-7-complet', baza: 'cl2-inmultire-6-7', titlu: 'Înmulțirea cu 6 și cu 7', icon: '📅', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-6-7'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
// `g` grupe, fiecare pe rândul ei, cu câte `n` obiecte; după al cincilea obiect dintr-un rând și după al cincilea rând
// lăsăm un spațiu, ca să numărăm ușor câte cinci
const randuri = (g, n, e, { x0, y0 = 46, dy = 42, m = 30, dx = 38 } = {}) => {
  const gol = Math.round(dx / 2);
  const lat = (n - 1) * dx + (n > 5 ? gol : 0);
  const st = x0 ?? Math.round(312 - lat / 2);
  return Array.from({ length: g }, (_, r) => Array.from({ length: n }, (_, i) => ({
    k: `o${r}_${i}`, e, m, x: st + i * dx + (i >= 5 ? gol : 0), y: y0 + r * dy + (r >= 5 ? Math.round(dy / 3) : 0),
  }))).flat();
};
// calendarul: fiecare rând este o săptămână; cele cinci zile de școală, apoi un spațiu și cele două zile libere
const ZILE = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const saptamani = (n, { y0 = 44, dy = 44 } = {}) => Array.from({ length: n }, (_, r) => ZILE.map((z, i) => ({
  k: `z${r}_${i}`, w: z, box: true, m: 20, bg: i < 5 ? '#bfdbfe' : '#fde68a', x: 160 + i * 50 + (i >= 5 ? 24 : 0), y: y0 + r * dy + (r >= 5 ? 14 : 0),
}))).flat();
const BUBURUZE = Array.from({ length: 4 }, (_, i) => ({ k: `bb${i}`, e: '🐞', m: 64, x: 132 + i * 120, y: 100, l: i === 0 ? '6 picioare' : undefined }));
const PACHETE = [
  ...Array.from({ length: 8 }, (_, i) => ({ k: `p${i}`, e: '📦', m: 46, x: 80 + i * 62 + (i >= 5 ? 26 : 0), y: 80 })),
  { k: 'pl', w: 'un pachet: 7 biscuiți', m: 26, c: '#fde68a', x: 312, y: 150 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg tabla înmulțirii cu șase și cu șapte. Vei vedea că o bună parte din ea o știi deja.' },
  { c: 'C', poza: 'gandeste', t: 'Cum s-o știu, dacă n-am învățat-o încă?' },
  { c: 'B', poza: 'arata', t: 'Datorită schimbării ordinii factorilor! Dacă știi că patru ori șase egal douăzeci și patru, știi și cât face șase ori patru. Produsul rămâne același.', s: { obiecte: [], creta: ['4 × 6 = 24', '6 × 4 = 24'], cretaY: 150 } },
  { c: 'B', q: { text: '5 × 7 = 35, deci 7 × 5 = ?', rostit: 'Cinci ori șapte egal treizeci și cinci. Atunci șapte ori cinci cât face?', var: [35, 12, 30], corect: 35, bine: 'Bravo! Am schimbat doar ordinea factorilor, deci produsul rămâne treizeci și cinci.', rau: 'Când schimbăm ordinea factorilor, produsul nu se schimbă. Șapte ori cinci egal tot treizeci și cinci.' }, s: { creta: ['5 × 7 = 35', '7 × 5 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Privește rândul cu șase. Pe cele luminate le știi deja din rândurile cu unu, doi, trei, patru și cinci. Rămân de învățat doar câteva, de la șase ori șase încolo.', s: { obiecte: randTabla(6, { lum: [1, 2, 3, 4, 5] }), creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Șase ori opt înseamnă șase rânduri de câte opt mărgele. Primele cinci rânduri fac cinci ori opt, adică patruzeci. Al șaselea rând, așezat mai jos, mai adaugă opt.', s: { obiecte: randuri(6, 8, '🔵', { dx: 34, m: 26, dy: 38, y0: 40 }), creta: ['5 × 8 = 40', '6 × 8 = 40 + 8 = 48'], cretaY: 276 } },
  { c: 'B', q: { text: '5 × 9 = 45. Cât face 6 × 9?', rostit: 'Cinci ori nouă egal patruzeci și cinci. Cât face șase ori nouă?', var: [54, 50, 46], corect: 54, bine: 'Corect! Cinci rânduri de câte nouă, plus încă un rând: patruzeci și cinci plus nouă, cincizeci și patru.', rau: 'La șase ori nouă mai adaugi un rând de nouă: patruzeci și cinci plus nouă egal cincizeci și patru.' }, s: { obiecte: [], creta: ['5 × 9 = 45', '6 × 9 = 45 + 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Mai există un drum: rândul cu șase este dublul rândului cu trei. Trei ori șapte egal douăzeci și unu, deci șase ori șapte este dublul lui: patruzeci și doi.', s: { creta: ['3 × 7 = 21', '6 × 7 = 21 + 21 = 42'] } },
  { c: 'B', poza: 'arata', t: 'Acum șapte. Șapte ori șase înseamnă șapte rânduri de câte șase. Cinci rânduri fac treizeci, iar celelalte două fac doisprezece. Treizeci plus doisprezece, patruzeci și doi.', s: { obiecte: randuri(7, 6, '🟠', { x0: 360, dx: 34, m: 26, dy: 36, y0: 40 }), creta: ['5 × 6 = 30', '2 × 6 = 12', '7 × 6 = 42'], cretaY: 70 } },
  { c: 'C', poza: 'bucuros', t: 'Șapte ori șase și șase ori șapte dau la fel: patruzeci și doi!' },
  { c: 'B', poza: 'arata', t: 'Așa lucrăm la ori șapte: desfacem șapte în cinci și doi. Adunăm rezultatul cu cinci și rezultatul cu doi. E ca o mână întreagă și încă două degete.', s: { obiecte: [], creta: ['7 = 5 + 2', '7 × 8 = 5 × 8 + 2 × 8'], cretaY: 120 } },
  { c: 'B', q: { text: '7 × 8 = 40 + 16 = ?', rostit: 'Șapte ori opt înseamnă patruzeci plus șaisprezece. Cât fac?', var: [56, 54, 64], corect: 56, bine: 'Bravo! Patruzeci plus șaisprezece egal cincizeci și șase.', rau: 'Cinci ori opt e patruzeci, doi ori opt e șaisprezece. Patruzeci plus șaisprezece egal cincizeci și șase.' }, s: { creta: ['7 = 5 + 2', '7 × 8 = 5 × 8 + 2 × 8', '7 × 8 = 40 + 16 = ?'] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrăm împreună, cu un calendar. O săptămână are șapte zile: cinci zile de școală și două zile libere. Câte zile au trei săptămâni?', s: { obiecte: saptamani(3), creta: ['3 × 7 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Trei ori șapte… Dublul lui șapte e paisprezece, plus încă șapte. Douăzeci și una de zile!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Ai folosit trucul de la trei. Și în calendar se vede: trei rânduri de câte șapte căsuțe.', s: { creta: ['3 × 7 = 14 + 7 = 21'] } },
  { c: 'B', q: { text: 'Câte zile au 6 săptămâni?', rostit: 'Câte zile au șase săptămâni?', var: [42, 13, 36], corect: 42, bine: 'Bravo! Șase ori șapte egal patruzeci și două de zile. E dublul lui trei ori șapte.', rau: 'Șase săptămâni înseamnă șase ori șapte. Cinci ori șapte e treizeci și cinci, plus încă șapte, patruzeci și două de zile.' }, s: { obiecte: saptamani(6, { y0: 40, dy: 40 }), creta: ['6 × 7 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câte zile de școală sunt în 6 săptămâni?', rostit: 'Câte zile de școală sunt în șase săptămâni?', var: [30, 42, 12], corect: 30, bine: 'Corect! În fiecare săptămână sunt cinci zile de școală: șase ori cinci, treizeci.', rau: 'Zilele de școală sunt primele cinci căsuțe din fiecare rând. Șase rânduri de câte cinci: șase ori cinci egal treizeci.' }, s: { creta: ['6 × 5 = ?'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unele rezultate seamănă și se încurcă. Cincizeci și patru este șase ori nouă, iar cincizeci și șase este șapte ori opt. Le scriem una sub alta și le privim cu grijă.', s: { obiecte: [], creta: ['6 × 8 = 48', '6 × 9 = 54', '7 × 8 = 56', '7 × 9 = 63'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care este corect?', rostit: 'Care dintre ele este corect?', var: ['7 × 8 = 56', '7 × 8 = 54', '7 × 8 = 63'], corect: '7 × 8 = 56', bine: 'Bravo! Ține minte șirul cinci, șase, șapte, opt: cincizeci și șase este șapte ori opt.', rau: 'Cinci ori opt e patruzeci, doi ori opt e șaisprezece: împreună, cincizeci și șase. Cincizeci și patru este șase ori nouă.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un truc folosit greșit. Șase ori doi, ori patru, ori șase sau ori opt se termină chiar cu numărul acela. Dar la numerele impare nu merge! Șase ori șapte este patruzeci și doi.', s: { obiecte: randTabla(6, { lum: [2, 4, 6, 8] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uităm un rând. Ana spune că șase ori șapte egal treizeci și cinci. Ce a uitat?', s: { obiecte: [], creta: ['Ana: 6 × 7 = 35 ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'A luat doar cinci rânduri de câte șapte. Mai trebuie un rând: treizeci și cinci plus șapte, patruzeci și doi!', s: { creta: ['Ana: 6 × 7 = 35 ?', '6 × 7 = 35 + 7 = 42'] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din natură. Insectele au șase picioare. Pe o frunză stau patru buburuze. Câte picioare au împreună?', s: { obiecte: BUBURUZE, creta: ['4 × 6 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte picioare au cele 4 buburuze?', rostit: 'Câte picioare au cele patru buburuze?', var: [24, 10, 28], corect: 24, bine: 'Bravo! Patru ori șase e totuna cu șase ori patru: douăzeci și patru de picioare.', rau: 'Patru buburuze cu câte șase picioare: patru ori șase. Dublul lui șase e doisprezece, iar dublul lui doisprezece, douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă cu două întrebări. Un pachet are șapte biscuiți, iar mama cumpără opt pachete. Întâi aflăm câți biscuiți sunt: opt ori șapte, cincizeci și șase.', s: { obiecte: PACHETE, creta: ['8 × 7 = 56'], cretaY: 230 } },
  { c: 'B', q: { text: 'Copiii mănâncă 10 biscuiți. Câți rămân?', rostit: 'Copiii mănâncă zece biscuiți la gustare. Câți biscuiți rămân?', var: [46, 66, 56], corect: 46, bine: 'Corect! Cincizeci și șase minus zece egal patruzeci și șase de biscuiți.', rau: 'Din cei cincizeci și șase de biscuiți scădem zece. Rămân patruzeci și șase.' }, s: { creta: ['8 × 7 = 56', '56 − 10 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Când nu știu un rezultat, îl desfac în bucăți pe care le știu: cinci rânduri și ce mai rămâne.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre înmulțirea cu șase și cu șapte.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 6 și ori 7', randuri: ['Schimbăm ordinea factorilor: 6 × 4 = 4 × 6 = 24.', 'Ori 6: rezultatul cu 5 și încă o dată numărul: 6 × 8 = 40 + 8 = 48.', 'Ori 7: rezultatul cu 5 plus cel cu 2: 7 × 8 = 40 + 16 = 56.', 'Rândul cu 6 este dublul rândului cu 3: 6 × 7 = 21 + 21 = 42.', 'Atenție: 6 × 9 = 54, dar 7 × 8 = 56.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori șase: rezultatul cu cinci și încă o dată numărul. Ori șapte: rezultatul cu cinci plus rezultatul cu doi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 × 2 = ?', 'Șase ori doi. Cât fac?', 12, [8, 14], 'Dublul lui șase.'),
    b('7 × 4 = ?', 'Șapte ori patru. Cât fac?', 28, [11, 24], 'Schimbă ordinea: patru ori șapte, adică dublul dublului lui șapte.'),
    b('6 × 5 = ?', 'Șase ori cinci. Cât fac?', 30, [11, 35], 'Numără din cinci în cinci, de șase ori.'),
    // mediu
    e('Cât face 6 × 8?', 'Cât face șase ori opt?', 48, [46, 56], 'Cinci ori opt, plus încă un opt.'),
    e('Cât face 7 × 9?', 'Cât face șapte ori nouă?', 63, [56, 72], 'Cinci ori nouă plus doi ori nouă.'),
    e('🐞 7 buburuze, câte 6 picioare. Câte picioare?', 'Șapte buburuze au câte șase picioare. Câte picioare au toate?', 42, [13, 48], 'Schimbă ordinea: șase ori șapte este dublul lui trei ori șapte.'),
    // de gândire
    e('Câte zile au 2 săptămâni și încă 3 zile?', 'Câte zile au două săptămâni și încă trei zile?', 17, [14, 12], 'Întâi află câte zile au două săptămâni, apoi mai adună trei.'),
    e('7 × ? = 49', 'Șapte ori ce număr fac patruzeci și nouă?', 7, [6, 8], 'Numără din șapte în șapte până ajungi la patruzeci și nouă.'),
  ];
}
