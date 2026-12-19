// Limba și literatura română, clasa a IV-a: găsim și corectăm greșelile de punctuație dintr-un text scris – recitim
// rar, cu voce tare; cele trei feluri de greșeli (semnul lipsă, semnul în plus, semnul greșit); virgula la control
// (la chemare, la înșiruire, nu înainte de „și”, înainte de „dar”, „ci”, „iar”, nu între cine face și ce face);
// dialogul (două puncte, linia de dialog, semnul replicii); ghilimelele „…” la titluri și la cuvintele exacte.
// Merge mai departe de cl3-punctuatia (acolo puneam semnele; aici găsim și reparăm greșelile).
// Texte originale: ciorna lui Radu și dialogul cu bunica, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-punctuatia', titlu: 'Găsim și corectăm greșelile de punctuație', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-punctuatia'] };
export const CAPITOLE = ['Pornim', 'Trei feluri de greșeli', 'Virgula la control', 'Dialog și ghilimele', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const fr = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: GALBEN });

const MASA = [
  { k: 'cl', e: '🥞', x: 312, y: 50, m: 60 },
  fr('m0', '— Vrei supă?', 135, { m: 28 }),
  fr('m1', '— Nu, vreau clătite.', 230, { m: 28, bg: VERDE, l: 'cere clătite' }),
  fr('m2', '— Nu vreau clătite.', 335, { m: 28, bg: ROSU, l: 'refuză și clătitele' }),
];
const FELURI = [
  { k: 'h1', w: 'scris greșit', m: 20, x: 300, y: 40, c: '#fde68a' },
  { k: 'h2', w: 'corectat', m: 20, x: 500, y: 40, c: '#fde68a' },
  ...[
    ['lipsă', 'Ana vino!', 'Ana, vino!'],
    ['în plus', 'Mihai, doarme.', 'Mihai doarme.'],
    ['greșit', 'Cine a sunat.', 'Cine a sunat?'],
  ].flatMap(([n, g, b], i) => [
    { k: `n${i}`, w: `semn ${n}`, box: true, bg: ALB, m: 20, x: 100, y: 120 + i * 100 },
    { k: `g${i}`, w: g, box: true, bg: ROSU, m: 22, x: 300, y: 120 + i * 100 },
    { k: `b${i}`, w: b, box: true, bg: VERDE, m: 22, x: 500, y: 120 + i * 100 },
  ]),
];
const TRUC = [
  { k: 'vo', e: '🗣️', x: 312, y: 70, m: 80 },
  fr('t1', 'Citesc rar, cu voce tare, rând cu rând.', 190, { m: 24, bg: GALBEN }),
  fr('t2', 'pauză scurtă → verific virgula', 270, { m: 22 }),
  fr('t3', 'vocea urcă → semnul întrebării', 340, { m: 22 }),
];
const VIRGULA = coloanaCuv([
  ['w1', 'la chemare: Ana, vino!'],
  ['w2', 'la înșiruire: mere, pere și prune'],
  ['w3', 'înainte de dar, ci, iar'],
  ['w4', 'după da și nu: Da, vin.'],
], 70, { m: 24, bg: GALBEN }, 85);
const CI = [
  fr('c1', 'Nu am cumpărat pâine, ci lapte.', 120, { bg: ALB }),
  fr('c2', 'Eu spăl vasele, iar Matei le șterge.', 250, { bg: ALB }),
];
const titluRadu = { k: 'rt', w: 'Ciorna lui Radu', m: 24, x: 312, y: 36, c: '#fde68a' };
const RADU = [titluRadu, ...coloanaCuv([
  ['r1', 'Ioana uite ce am găsit în pod!'],
  ['r2', 'O cutie cu nasturi, mărgele, și fotografii vechi.'],
  ['r3', 'Nu sunt ale mele ci ale bunicii.'],
  ['r4', 'Eu le sortez iar tu le pui în borcane.'],
], 110, { m: 21 }, 78)];
const RADU_BUN = [titluRadu, ...coloanaCuv([
  ['r1', 'Ioana, uite ce am găsit în pod!'],
  ['r2', 'O cutie cu nasturi, mărgele și fotografii vechi.'],
  ['r3', 'Nu sunt ale mele, ci ale bunicii.'],
  ['r4', 'Eu le sortez, iar tu le pui în borcane.'],
], 110, { m: 21, bg: VERDE }, 78)];
const DIALOG = coloanaCuv([['d1', 'Bunica a întrebat'], ['d2', '— Cine vrea plăcintă'], ['d3', 'Eu, a răspuns Mihai.']], 100, { m: 28 }, 100);
const DIALOG_BUN = coloanaCuv([['d1', 'Bunica a întrebat:'], ['d2', '— Cine vrea plăcintă?'], ['d3', '— Eu, a răspuns Mihai.']], 100, { m: 28, bg: VERDE }, 100);
const GHILIMELE = [
  fr('q1', 'Am citit povestea „Capra cu trei iezi”.', 80, { m: 24, bg: VERDE }),
  fr('q2', 'Pe ușa bibliotecii scria: „Vorbiți încet!”', 180, { m: 24, bg: VERDE }),
  fr('q3', 'povestea "Capra cu trei iezi"', 290, { m: 24, bg: ROSU, tai: true }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim corectori. Recitim un text scris, găsim greșelile de punctuație și le reparăm, ca textul să se citească ușor.' },
  { c: 'C', poza: 'gandeste', t: 'Dar semnele de punctuație le știu deja. De ce să mai caut greșeli?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, atunci când scriem repede, scăpăm semne sau le punem unde nu trebuie. Uite: mama te întreabă dacă vrei supă. Nu, virgulă, vreau clătite înseamnă că ceri clătite. Fără virgulă, refuzi și clătitele!', s: { obiecte: MASA } },
  { c: 'B', q: { text: 'Care răspuns cere clătite?', rostit: null, var: ['cel cu virgulă', 'cel fără virgulă'], corect: 'cel cu virgulă', bine: 'Corect! Nu, cu virgulă după el, refuză supa. Apoi vine ce vrei: clătite. O singură virgulă schimbă tot înțelesul.', rau: 'Fără virgulă, nu vreau clătite înseamnă că refuzi clătitele. Cu virgulă după nu, refuzi supa și ceri clătite.' }, s: { obiecte: cu(MASA, 'm1', { lumina: true }) } },

  // Trei feluri de greșeli
  { cap: 1, c: 'B', poza: 'arata', t: 'Când corectăm, căutăm trei feluri de greșeli. Semnul lipsă: trebuia pus și nu e. Semnul în plus: stă unde nu are ce căuta. Semnul greșit: în locul lui trebuia altul.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Un truc bun: citește textul rar, cu voce tare. Unde vocea face o pauză scurtă, verifică dacă e nevoie de virgulă. Unde vocea urcă la sfârșit, e o întrebare și ne trebuie semnul întrebării.', s: { obiecte: TRUC } },
  { c: 'B', q: { text: 'Ce fel de greșeală are: „Cum te numești.”', rostit: 'Ce fel de greșeală are propoziția: cum te numești, scrisă cu punct la sfârșit?', var: ['semn greșit', 'semn lipsă', 'semn în plus'], corect: 'semn greșit', bine: 'Bravo! Este o întrebare, deci în locul punctului trebuia semnul întrebării. Semnul e greșit.', rau: 'Propoziția întreabă ceva, dar se termină cu punct. Punctul a luat locul semnului întrebării: este un semn greșit.' }, s: { obiecte: [{ k: 'em', e: '🙋', x: 312, y: 110, m: 90 }, fr('x1', 'Cum te numești.', 270, { m: 34, bg: ROSU })] } },
  { c: 'B', q: { text: 'Ce fel de greșeală are: „Fratele meu, citește o carte.”', rostit: 'Ce fel de greșeală are propoziția: fratele meu, cu virgulă, citește o carte?', var: ['semn în plus', 'semn lipsă', 'semn greșit'], corect: 'semn în plus', bine: 'Corect! Între cine face și ce face nu punem virgulă. Virgula de după fratele meu este în plus și o tăiem.', rau: 'Aici spunem doar ce face fratele, nu îl chemăm. Între cine face și ce face nu punem virgulă, deci virgula este în plus.' }, s: { obiecte: [{ k: 'em', e: '📖', x: 312, y: 110, m: 90 }, fr('x1', 'Fratele meu, citește o carte.', 270, { m: 30, bg: ROSU })] } },

  // Virgula la control
  { cap: 2, c: 'B', poza: 'arata', t: 'Virgula este semnul care scapă cel mai des. Verificăm patru locuri: la chemare, la înșiruire, înainte de dar, ci și iar, și după da sau nu la începutul răspunsului.', s: { obiecte: VIRGULA } },
  { c: 'B', poza: 'arata', t: 'Cuvântul ci îl folosim după un nu, când îndreptăm ceva: Nu am cumpărat pâine, ci lapte. Înainte de ci punem mereu virgulă, la fel ca înainte de dar și de iar.', s: { obiecte: CI } },
  { c: 'B', poza: 'arata', t: 'Acum primul exemplu lucrat. Iată ciorna lui Radu. Are patru greșeli de virgulă, câte una pe fiecare rând. Le căutăm împreună, rând cu rând.', s: { obiecte: RADU } },
  { c: 'B', poza: 'arata', t: 'Primul rând: Radu o cheamă pe Ioana. Numele celui chemat se desparte prin virgulă. Deci lipsește o virgulă după Ioana.', s: { obiecte: lumina(RADU, 'r1') } },
  { c: 'B', q: { text: 'Ce greșeală are al doilea rând?', rostit: null, var: ['virgula dinainte de și', 'lipsește un punct', 'nu are greșeli'], corect: 'virgula dinainte de și', bine: 'Bravo! La înșiruire, înainte de și nu punem virgulă: și ține deja locul ei. Virgula aceea este în plus.', rau: 'Uită-te înainte de și. La înșiruire, virgula nu stă înainte de și, deci acolo este un semn în plus.' }, s: { obiecte: lumina(RADU, 'r2') } },
  { c: 'C', poza: 'bucuros', t: 'Iar pe ultimele două rânduri lipsește virgula: o dată înainte de ci și o dată înainte de iar!', s: { obiecte: lumina(RADU, ['r3', 'r4']) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Uite ciorna corectată. Am pus trei virgule și am tăiat una. Acum textul se citește ușor, cu pauzele la locul lor.', s: { obiecte: RADU_BUN } },

  // Dialog și ghilimele
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea exemplu lucrat este un dialog. La dialog verificăm trei lucruri: două puncte înainte de vorbire, linia de dialog la începutul fiecărei replici și semnul de la sfârșitul replicii.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'Ce lipsește la începutul ultimului rând?', rostit: null, var: ['linia de dialog', 'virgula', 'două puncte'], corect: 'linia de dialog', bine: 'Corect! Mihai vorbește, deci replica lui începe cu linia de dialog.', rau: 'Ultimul rând este o replică: vorbește Mihai. Fiecare replică începe cu linia de dialog.' }, s: { obiecte: lumina(DIALOG, 'd3') } },
  { c: 'C', poza: 'gandeste', t: 'Și după a întrebat lipsesc două puncte. Iar bunica pune o întrebare, deci la sfârșitul replicii ei lipsește semnul întrebării.', s: { obiecte: lumina(DIALOG, ['d1', 'd2']) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Iată dialogul corectat: două puncte după a întrebat, semnul întrebării după plăcintă și linia de dialog înaintea lui Mihai.', s: { obiecte: DIALOG_BUN } },
  { c: 'B', poza: 'arata', t: 'Un semn nou: ghilimelele. Le punem în jurul titlului unei cărți și când scriem exact cuvintele de pe un afiș sau ale unei persoane. Ghilimelele de deschidere stau jos, iar cele de închidere stau sus.', s: { obiecte: GHILIMELE } },
  { c: 'B', q: { text: 'Când punem ghilimele?', rostit: null, var: ['la titlul unei cărți', 'după cel chemat', 'înainte de dar'], corect: 'la titlul unei cărți', bine: 'Bravo! Titlul unei cărți, scris într-o propoziție, stă între ghilimele. La fel și cuvintele copiate exact.', rau: 'După cel chemat și înainte de dar punem virgulă. Ghilimelele încadrează titlul unei cărți și cuvintele copiate exact.' }, s: { obiecte: lumina(GHILIMELE, 'q1') } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum corectăm punctuația.', s: { obiecte: [], card: { titlu: '⭐ Corectăm punctuația', randuri: ['Recitim rar, cu voce tare, rând cu rând.', 'Căutăm semnul lipsă, semnul în plus sau semnul greșit.', 'Virgula: la chemare, la înșiruire, înainte de dar, ci și iar.', 'Dialogul: două puncte, linia de dialog, semnul replicii.', 'Titlurile și cuvintele exacte stau între ghilimele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căutăm semnul lipsă, semnul în plus sau semnul greșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce fel de greșeală are: „Copiii, se joacă în curte.”', 'Ce fel de greșeală are propoziția: copiii, cu virgulă, se joacă în curte?', 'semn în plus', ['semn lipsă', 'semn greșit'], 'Între cine face și ce face nu punem virgulă.'),
    e('Unde lipsește virgula? „Nu vreau suc ci apă.”', 'Unde lipsește virgula în propoziția: nu vreau suc ci apă?', 'înainte de ci', ['după vreau', 'după apă'], 'Înainte de ci punem mereu virgulă.'),
    e('Care propoziție este scrisă corect?', null, 'Andrei, vino la tablă!', ['Andrei vino, la tablă!', 'Andrei vino la tablă!'], 'Numele celui chemat se desparte prin virgulă.'),
    e('Care înșiruire este scrisă corect?', null, 'lapte, ouă și făină', ['lapte, ouă, și făină', 'lapte ouă și făină'], 'Virgulă între cuvinte, dar nu înainte de și.'),
    e('Cu ce începe fiecare replică dintr-un dialog?', null, 'linia de dialog', ['ghilimelele', 'virgula'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
    e('Ce punem în jurul titlului unei cărți, într-o propoziție?', null, 'ghilimele', ['virgule', 'linii de dialog'], 'Titlul unei cărți stă între ghilimele: jos la început, sus la sfârșit.'),
  ];
}
