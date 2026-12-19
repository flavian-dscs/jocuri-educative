// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Împărțim folosind tabla înmulțirii, pe larg:
// împărțirea ca operație inversă înmulțirii (căutăm factorul lipsă), pașii de lucru în tabla înmulțirii, legătura dintre termeni
// (deîmpărțitul este produsul, împărțitorul și câtul sunt factorii), familia de operații, împărțirea la 10, proba cu înmulțirea,
// capcanele (câtul confundat cu împărțitorul, semnele amestecate, 1 și 0), probleme cu una și cu două operații. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-impartirea-tabla-complet', baza: 'cl2-impartirea-tabla', titlu: 'Împărțim cu ajutorul tablei înmulțirii', icon: '➗', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-impartirea-cu-inmultirea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris pe două coloane de câte cinci; `lum` = rânduri luminate
const randTabla = (n, lum = []) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${i}`, w: `${n} × ${i} = ${n * i}`, m: 30, x: i <= 5 ? 170 : 450, y: 40 + ((i - 1) % 5) * 52, lumina: lum.includes(i) };
});
// douăzeci de cireșe: întâi pe două rânduri de câte zece (cu un spațiu după fiecare cinci), apoi la cinci prieteni, câte patru
const PRIETENI = ['👧', '👦', '🧒', '👩', '👨'];
const cirese = (impartite) => [
  ...(impartite ? PRIETENI.map((e, c) => ({ k: `pr${c}`, e, m: 56, x: Math.round((624 * (c + 1)) / 6), y: 55 })) : []),
  ...Array.from({ length: 20 }, (_, i) => (impartite
    ? { k: `ci${i}`, e: '🍒', m: 30, x: Math.round((624 * ((i % 5) + 1)) / 6), y: 115 + Math.floor(i / 5) * 36 }
    : { k: `ci${i}`, e: '🍒', m: 30, x: 92 + (i % 10) * 40 + (i % 10 >= 5 ? 30 : 0), y: 90 + Math.floor(i / 10) * 44 })),
];
// termenii împărțirii 20 : 5 = 4, cu numele lor dedesubt
const termeni = (a, b, c) => [
  { k: 't1', w: String(a), m: 52, x: 130, y: 90 }, { k: 'imp', w: ':', m: 52, x: 215, y: 90 }, { k: 't2', w: String(b), m: 52, x: 300, y: 90 },
  { k: 'eg', w: '=', m: 52, x: 385, y: 90 }, { k: 't3', w: String(c), m: 52, x: 480, y: 90, c: '#86efac' },
  { k: 'l1', w: 'deîmpărțit', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 165 },
  { k: 'l2', w: 'împărțitor', box: true, bg: '#fde68a', m: 20, x: 300, y: 165 },
  { k: 'l3', w: 'cât', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 165 },
];
// „casa familiei”: produsul sus, cei doi factori jos
const casa = (p, a, b) => [
  { k: 'acoperis', e: '🏠', m: 64, x: 480, y: 60 },
  { k: 'cp', w: String(p), box: true, bg: '#bfdbfe', m: 40, x: 480, y: 140 },
  { k: 'ca', w: String(a), box: true, bg: '#fde68a', m: 40, x: 420, y: 220 },
  { k: 'cb', w: String(b), box: true, bg: '#fde68a', m: 40, x: 540, y: 220 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să împărțim cu ajutorul tablei înmulțirii. Aflăm cum găsim repede câtul și cum verificăm dacă am lucrat bine.' },
  { c: 'C', poza: 'gandeste', t: 'Am douăzeci de cireșe și cinci prieteni. Dacă le dau una câte una, durează mult!', s: { obiecte: cirese(false), creta: ['20 : 5 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Știi deja tabla înmulțirii. Ea te ajută și la împărțire. Întrebăm altfel: cinci ori cât fac douăzeci?', s: { creta: ['20 : 5 = ?', '5 × ? = 20'], cretaY: 250 } },
  { c: 'B', q: { text: '5 × ? = 20', rostit: 'Cinci ori cât fac douăzeci?', var: [4, 5, 15], corect: 4, bine: 'Bravo! Cinci ori patru egal douăzeci. Deci fiecare prieten primește patru cireșe.', rau: 'Numărăm din cinci în cinci: cinci, zece, cincisprezece, douăzeci. De patru ori. Fiecare prieten primește patru cireșe.' } },
  { c: 'B', poza: 'bucuros', t: 'Uite: fiecare prieten are câte patru cireșe. Fără să le împărțim una câte una, am aflat răspunsul din tabla înmulțirii.', s: { obiecte: cirese(true), creta: ['!20 : 5 = 4'], cretaY: 330 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite rândul cu cinci din tabla înmulțirii. Căutăm rezultatul douăzeci. Îl găsim la cinci ori patru. Numărul cu care am înmulțit, patru, este câtul.', s: { obiecte: randTabla(5, [4]), creta: ['!20 : 5 = 4'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Împărțirea este operația inversă înmulțirii. Înmulțirea pune grupele laolaltă, iar împărțirea le desface.', s: { obiecte: [], creta: ['5 × 4 = 20', '20 : 5 = 4'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Să ne amintim numele. Douăzeci este deîmpărțitul, cinci este împărțitorul, patru este câtul.', s: { obiecte: termeni(20, 5, 4), creta: ['în înmulțire: 5 × 4 = 20', 'împărțitorul și câtul sunt factorii', 'deîmpărțitul este produsul'], cretaY: 240 } },
  { c: 'B', q: { text: '56 : 8 = ?', rostit: 'Cincizeci și șase împărțit la opt. Opt ori cât fac cincizeci și șase?', var: [7, 8, 6], corect: 7, bine: 'Corect! În rândul cu opt găsim opt ori șapte egal cincizeci și șase. Câtul este șapte.', rau: 'Caută în rândul cu opt: opt ori șapte egal cincizeci și șase. Câtul este șapte.' }, s: { obiecte: randTabla(8), creta: ['56 : 8 = ?'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Ține minte cei trei pași. Unu: alegi rândul împărțitorului. Doi: cauți deîmpărțitul printre rezultate. Trei: numărul cu care ai înmulțit este câtul.', s: { obiecte: [], creta: ['1. rândul împărțitorului', '2. caut deîmpărțitul', '3. găsesc câtul'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Dintr-o înmulțire facem o familie de patru operații. Șase, nouă și cincizeci și patru locuiesc în aceeași casă: două înmulțiri și două împărțiri.', s: { obiecte: casa(54, 6, 9), creta: ['6 × 9 = 54', '9 × 6 = 54', '54 : 6 = 9', '54 : 9 = 6'], cretaY: 70 } },
  { c: 'B', q: { text: 'Dacă 4 × 9 = 36, cât face 36 : 4?', rostit: 'Patru ori nouă egal treizeci și șase. Cât face treizeci și șase împărțit la patru?', var: [9, 4, 32], corect: 9, bine: 'Bravo! Sunt din aceeași familie: treizeci și șase împărțit la patru egal nouă.', rau: 'Din aceeași familie: patru ori nouă egal treizeci și șase, deci treizeci și șase împărțit la patru egal nouă.' }, s: { obiecte: casa(36, 4, 9), creta: ['4 × 9 = 36', '36 : 4 = ?'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Deci dacă știu o înmulțire, știu încă două împărțiri!' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Tu spui, eu scriu. Patruzeci și cinci împărțit la nouă.', s: { obiecte: [], creta: ['45 : 9 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Nouă ori patru egal treizeci și șase. Nouă ori cinci egal patruzeci și cinci! Câtul este cinci.', s: { creta: ['45 : 9 = ?', '9 × 4 = 36', '9 × 5 = 45'], cretaY: 120 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum facem proba. Câtul înmulțit cu împărțitorul trebuie să dea deîmpărțitul. Cinci ori nouă egal patruzeci și cinci. Corect!', s: { creta: ['45 : 9 = 5', '!proba: 5 × 9 = 45'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Acum încerc eu: șaizeci și trei împărțit la șapte. Cred că este opt.', s: { creta: ['63 : 7 = 8 ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Hai să facem proba. Opt ori șapte egal cincizeci și șase, nu șaizeci și trei. Mai urcăm un rând: nouă ori șapte egal șaizeci și trei. Câtul este nouă.', s: { creta: ['proba: 8 × 7 = 56, nu 63', '9 × 7 = 63', '!63 : 7 = 9'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Cel mai ușor este rândul cu zece. Șaptezeci împărțit la zece: zece ori șapte egal șaptezeci. Câtul este șapte, cât numărul zecilor din șaptezeci.', s: { creta: ['70 : 10 = ?', '10 × 7 = 70', '!70 : 10 = 7'], cretaY: 120 } },
  { c: 'B', q: { text: '90 : 10 = ?', rostit: 'Nouăzeci împărțit la zece. Cât face?', var: [9, 80, 10], corect: 9, bine: 'Perfect! Nouăzeci are nouă zeci, deci nouăzeci împărțit la zece egal nouă.', rau: 'Zece ori nouă egal nouăzeci. Deci nouăzeci împărțit la zece egal nouă.' }, s: { creta: ['90 : 10 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: câtul nu este împărțitorul. La patruzeci împărțit la opt, unii copii scriu opt. Dar opt este împărțitorul! Opt ori cinci egal patruzeci, deci câtul este cinci.', s: { creta: ['40 : 8 = 8 greșit', '!40 : 8 = 5, pentru că 8 × 5 = 40'], cretaY: 150 } },
  { c: 'B', q: { text: '54 : 6 = ?', rostit: 'Cincizeci și patru împărțit la șase. Cât face?', var: [9, 6, 48], corect: 9, bine: 'Bravo! Șase ori nouă egal cincizeci și patru. Câtul este nouă, nu împărțitorul șase.', rau: 'Șase este împărțitorul. Căutăm: șase ori nouă egal cincizeci și patru. Câtul este nouă.' }, s: { creta: ['54 : 6 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu amesteca semnele. Douăzeci și patru împărțit la trei nu face douăzeci și unu. Acela e rezultatul scăderii. Împărțirea dă opt.', s: { creta: ['24 − 3 = 21', '!24 : 3 = 8, pentru că 3 × 8 = 24'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele speciale. Împărțit la unu, numărul rămâne la fel. Împărțit la el însuși, dă unu. Zero împărțit la un număr dă zero. Iar la zero nu împărțim niciodată.', s: { creta: ['8 : 1 = 8', '8 : 8 = 1', '0 : 8 = 0', '8 : 0 nu se poate!'], cretaY: 100 } },
  { c: 'B', q: { text: '0 : 6 = ?', rostit: 'Zero împărțit la șase. Cât face?', var: [0, 6, 1], corect: 0, bine: 'Corect! Zero bomboane la șase copii: fiecare primește zero. Șase ori zero egal zero.', rau: 'Dacă nu ai nicio bomboană, niciun copil nu primește. Zero împărțit la șase egal zero.' }, s: { creta: ['0 : 6 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la cantină. Douăzeci și opt de elevi stau la mese de câte patru. De câte mese este nevoie?', s: { obiecte: [{ k: 'elevi', e: '🧒', l: '28 de elevi', m: 80, x: 190, y: 110 }, { k: 'masa', e: '🍽️', l: 'câte 4 la o masă', m: 80, x: 434, y: 110 }], creta: ['28 : 4 = ?'], cretaY: 280 } },
  { c: 'B', q: { text: '28 : 4 = ?', rostit: 'Douăzeci și opt de elevi, câte patru la o masă. De câte mese este nevoie?', var: [7, 24, 6], corect: 7, bine: 'Bravo! Patru ori șapte egal douăzeci și opt, deci șapte mese. Proba: șapte ori patru egal douăzeci și opt.', rau: 'Căutăm în rândul cu patru: patru ori șapte egal douăzeci și opt. Este nevoie de șapte mese.' } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă cu două operații. Bunica are trei cutii cu câte opt ouă. Împarte toate ouăle în mod egal la șase vecini. Câte ouă primește un vecin?', s: { obiecte: [{ k: 'cutii', e: '🥚', l: '3 cutii, câte 8 ouă', m: 80, x: 190, y: 110 }, { k: 'vecini', e: '🏘️', l: '6 vecini', m: 80, x: 434, y: 110 }], creta: ['3 × 8 = 24 ouă', '24 : 6 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '24 : 6 = ?', rostit: 'Bunica are douăzeci și patru de ouă și le împarte la șase vecini. Câte ouă primește un vecin?', var: [4, 6, 18], corect: 4, bine: 'Corect! Întâi trei ori opt egal douăzeci și patru de ouă. Apoi douăzeci și patru împărțit la șase egal patru.', rau: 'Întâi aflăm câte ouă sunt: trei ori opt egal douăzeci și patru. Apoi împărțim: șase ori patru egal douăzeci și patru, deci patru ouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi am aflat câte ouă sunt în total, apoi le-am împărțit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum împărțim cu tabla înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțim cu tabla înmulțirii', randuri: ['Ne întrebăm: împărțitorul ori cât dă deîmpărțitul?', '56 : 8 = 7, pentru că 8 × 7 = 56.', 'O înmulțire dă două împărțiri: 54 : 6 = 9 și 54 : 9 = 6.', 'Proba: câtul ori împărțitorul dă deîmpărțitul.', 'Împărțit la 1 rămâne la fel. La 0 nu împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută în tabla înmulțirii: împărțitorul ori ce număr dă deîmpărțitul? Acel număr este câtul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('35 : 7 = ?', 'Treizeci și cinci împărțit la șapte. Cât face?', 5, [7, 28]),
    b('6 × ? = 48', 'Șase ori cât fac patruzeci și opt?', 8, [6, 42]),
    b('50 : 10 = ?', 'Cincizeci împărțit la zece. Cât face?', 5, [40, 10], 'Zece ori ce număr dă cincizeci? Numără zecile.'),
    // mediu
    e('Dacă 7 × 6 = 42, cât face 42 : 6?', 'Șapte ori șase egal patruzeci și doi. Cât face patruzeci și doi împărțit la șase?', 7, [6, 36], 'Operațiile din aceeași familie folosesc aceleași trei numere.'),
    e('Care este proba pentru 64 : 8 = 8?', 'Care este proba pentru șaizeci și patru împărțit la opt egal opt?', '8 × 8 = 64', ['64 − 8 = 56', '8 + 8 = 16'], 'La probă înmulțim câtul cu împărțitorul.'),
    e('🎈 36 de baloane în 4 buchete egale. Câte într-un buchet?', 'Treizeci și șase de baloane se pun în patru buchete egale. Câte baloane sunt într-un buchet?', 9, [32, 8]),
    // de gândire
    e('Care împărțire are câtul 6?', 'Care împărțire are câtul șase?', '42 : 7', ['42 : 6', '36 : 9'], 'Calculează fiecare împărțire cu tabla înmulțirii.'),
    e('✏️ 2 pachete cu câte 10 creioane se împart egal la 5 copii. Câte primește un copil?', 'Două pachete cu câte zece creioane se împart în mod egal la cinci copii. Câte creioane primește un copil?', 4, [2, 15], 'Întâi află câte creioane sunt în total, apoi împarte la cinci.'),
  ];
}
