// Muzică și mișcare, clasa a III-a (varianta Completă): Cântăm cu acompaniament, strat cu strat – melodia (vocile),
// timpul (bătaia egală) și ritmul (silabele lungi și scurte: ta, ti-ti); măsura de doi timpi (unu apăsat, doi ușor);
// ostinato ritmic din cuvinte (ta, ta, ti-ti, ta) și ostinato melodic pe do și sol, la metalofon; introducerea și încheierea;
// tobița pe timpul unu; capcane: ostinato care fuge, acompaniamentul prea tare, pauza care se numără, rolurile păstrate;
// aplicăm: orchestra clasei pe cântecul popular „Melc, melc, codobelc” (doar primul vers), instrumente din materiale
// refolosibile, cu un adult; cum intrăm din nou după o greșeală. Desenele sunt cartonașe și emoji, ca în varianta De bază.
// Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-cantam-cu-acompaniament-complet', baza: 'cl3-muzica-cantam-cu-acompaniament', titlu: 'Cântăm cu acompaniament: corpul și orchestra', icon: '🥁', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-cantam-cu-acompaniament'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const MOV = '#e9d5ff';
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

// Straturile acompaniamentului, de sus în jos.
const STRATURI = [['st1', '🎤 melodia: vocile', ROZ], ['st2', '👏 ostinato: palmele', GALBEN], ['st3', '🦵 timpii: genunchii', ALBASTRU], ['st4', '🔺 la final: triangulul', MOV]];
const straturi = (lum) => coloanaCuv(STRATURI.map(([k, w]) => [k, w]), 80, { m: 24 }, 80).map((o, i) => ({ ...o, bg: STRATURI[i][2], ...(lum === o.k ? { lumina: true } : {}) }));
// „Melc, melc, codobelc”: patru timpi (două măsuri de doi timpi). Silaba, citirea ritmului și timpul.
const MELC = [['Melc,', 'ta', '1'], ['melc,', 'ta', '2'], ['co-do-', 'ti-ti', '1'], ['belc', 'ta', '2']];
const melc = (lum = [], arataTimpi = true) => MELC.flatMap(([w, r, t], i) => [
  { k: `m${i}`, w, box: true, m: 28, bg: lum.includes(i) ? GALBEN : '#ffffff', x: 96 + i * 144, y: 120 },
  { k: `r${i}`, w: r, m: 26, c: GALBEN, x: 96 + i * 144, y: 190 },
  ...(arataTimpi ? [{ k: `t${i}`, w: t === '1' ? '1 apăsat' : '2 ușor', box: true, m: 20, bg: t === '1' ? ROZ : ALBASTRU, x: 96 + i * 144, y: 260 }] : []),
]);
const BARA = { k: 'bara', w: '|', m: 60, c: '#ffffff', x: 312, y: 190 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja ce înseamnă să acompaniezi un cântec. Azi construim un acompaniament adevărat, strat cu strat, ca un tort cu mai multe etaje.', s: { obiecte: [{ k: 'tort', e: '🎂', m: 110, x: 312, y: 120 }, ...rand([['v', '🎤', 'vocea'], ['a', '🥁', 'acompaniamentul']], 290, { m: 70 })] } },
  { c: 'C', poza: 'gandeste', t: 'Un tort muzical? Și ce punem pe fiecare etaj?' },
  { c: 'B', poza: 'arata', t: 'Sus de tot stă melodia, cântată cu vocea. Dedesubt așezăm acompaniamentul: un ritm care se repetă, bătăile egale și, la final, un sunet special. Fiecare strat are grupa lui de copii.', s: { obiecte: straturi() } },
  { c: 'B', q: { text: 'Ce rămâne cel mai important într-un cântec acompaniat?', var: ['melodia cântată', 'toba', 'tropăitul'], corect: 'melodia cântată', bine: 'Corect! Acompaniamentul însoțește melodia. Toate straturile o ajută, dar nu îi iau locul.', rau: 'Cel mai important rămâne melodia cântată de voci. Acompaniamentul doar o însoțește, ca un prieten.' }, s: { obiecte: straturi('st1') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul strat de sub melodie este timpul: bătaia egală care curge pe sub tot cântecul, ca ticăitul unui ceas. Nu se grăbește, nu încetinește și nu se oprește. Îl batem ușor pe genunchi.', s: { obiecte: [...rand([['g1', '🦵'], ['g2', '🦵'], ['g3', '🦵'], ['g4', '🦵']], 150, { m: 70 }), { k: 'ceas', w: 'tic, tac, tic, tac: timpi egali', m: 26, c: GALBEN, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Ritmul este altceva: el urmează cuvintele, cu sunete lungi și scurte. În cântecul popular Melc, melc, codobelc, cuvintele melc, melc țin câte un timp întreg: ta, ta. Silabele co-do sunt mai scurte și încap amândouă pe un timp: ti-ti. Apoi belc: ta.', s: { obiecte: melc([], false) } },
  { c: 'B', q: { text: 'Câte silabe încap pe un singur timp, la co-do?', var: ['două', 'una', 'patru'], corect: 'două', bine: 'Corect! Co-do sunt două sunete scurte pe un singur timp: ti-ti.', rau: 'Silabele co-do sunt scurte și încap amândouă pe un timp. Le citim ti-ti.' }, s: { obiecte: melc([2], false) } },
  { c: 'B', poza: 'arata', t: 'Timpii nu sunt toți la fel de apăsați. În cântecul nostru îi numărăm câte doi: unu, mai apăsat, și doi, mai ușor. Un grup de timpi care se repetă se numește măsură. Melc, melc, codobelc are două măsuri de doi timpi.', s: { obiecte: [...melc(), BARA] } },
  { c: 'B', poza: 'arata', t: 'Al doilea strat este ostinato: un ritm scurt, de una sau două măsuri, repetat la fel tot cântecul. Îl putem lua chiar din cuvinte. Spunem în gând melc, melc, co-do-belc și batem din palme: ta, ta, ti-ti, ta, și iar de la capăt.', s: { obiecte: [cart('os', 'ta · ta · ti-ti · ta', 312, 130, GALBEN, 36), { k: 'pal', e: '👏', m: 70, x: 312, y: 230 }, { k: 'rep', w: 'și iar, și iar...', m: 26, c: GALBEN, x: 312, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'Ostinato poate fi și melodic, adică cântat pe note. La metalofon cântăm doar do și sol, pe rând, câte un timp fiecare: do, sol, do, sol. Cele două sunete se potrivesc cu multe cântece simple din gama Do.', s: { obiecte: [{ k: 'metal', e: '🎶', m: 80, x: 312, y: 100 }, ...['do', 'sol', 'do', 'sol'].map((w, i) => cart(`ds${i}`, w, 96 + i * 144, 230, i % 2 ? ALBASTRU : ROZ, 30))] } },
  { c: 'B', q: { text: 'Do, sol, do, sol, la metalofon, tot cântecul. Ce fel de ostinato este?', var: ['melodic', 'din cuvinte', 'de tropăit'], corect: 'melodic', bine: 'Corect! Este cântat pe note, deci este un ostinato melodic.', rau: 'Când ostinato e cântat pe note, ca do și sol la metalofon, îl numim ostinato melodic.' } },
  { c: 'B', poza: 'arata', t: 'Acompaniamentul poate începe înaintea vocilor. Bătăile de la început se numesc introducere: ele arată tempoul, ca toți să pornească la aceeași viteză. La sfârșit, după ultima silabă, acompaniamentul poate face o încheiere scurtă.', s: { obiecte: [cart('h1', 'introducere', 120, 170, VERDE, 24), cart('h2', 'cântecul', 312, 170, ROZ, 24), cart('h3', 'încheiere', 504, 170, VERDE, 24), { k: 'hs', w: '➜', m: 40, c: '#ffffff', x: 216, y: 170 }, { k: 'hs2', w: '➜', m: 40, c: '#ffffff', x: 408, y: 170 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să încercăm. Eu cânt Melc, melc, codobelc, iar tu bați timpii pe genunchi. Numără în gând: unu, doi, unu, doi.', s: { obiecte: melc() } },
  { c: 'C', poza: 'gandeste', t: 'Melc, melc, co, do, belc... Am bătut pe fiecare silabă, deci la co-do am bătut de două ori!' },
  { c: 'B', poza: 'arata', t: 'Aici e diferența! Dacă bați pe fiecare silabă, bați ritmul, nu timpul. Timpul nu ține seama de cuvinte: la co-do bați o singură dată, pentru că ambele silabe încap pe același timp.', s: { obiecte: melc([2]) } },
  { c: 'B', q: { text: 'Bați timpii la Melc, melc, codobelc. De câte ori bați în total?', var: ['de patru ori', 'de cinci ori', 'de trei ori'], corect: 'de patru ori', bine: 'Corect! Melc, melc, co-do, belc: patru timpi, adică două măsuri de doi timpi.', rau: 'Silabele co-do stau pe același timp. Așa că bați de patru ori: melc, melc, co-do, belc.' } },
  { c: 'B', poza: 'arata', t: 'Acum intră tobița. Ea bate doar pe timpul unu din fiecare măsură, cel apăsat, iar pe timpul doi tace. Așa se aude clar începutul fiecărei măsuri.', s: { obiecte: [...melc([0, 2]), { k: 'toba', e: '🥁', m: 60, x: 96, y: 340 }, { k: 'toba2', e: '🥁', m: 60, x: 384, y: 340 }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci tobița bate pe primul melc și pe co-do, la începutul fiecărei măsuri!' },
  { c: 'B', q: { text: 'Într-o măsură de doi timpi, pe care timp bate tobița noastră?', var: ['pe timpul unu', 'pe timpul doi', 'pe amândoi'], corect: 'pe timpul unu', bine: 'Bravo! Timpul unu este cel apăsat, iar tobița îl face să se audă.', rau: 'Tobița bate pe timpul unu, cel apăsat, și tace pe timpul doi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ostinato care fuge. Când ne bucurăm, începem să batem tot mai repede și tragem cântecul după noi. Ostinato păstrează tempoul de la introducere până la ultimul timp.', s: { obiecte: [{ k: 'fuga', e: '🏃', m: 90, x: 200, y: 160, l: 'nu fugim' }, { k: 'ceas2', e: '⏱️', m: 90, x: 424, y: 160, l: 'același tempo' }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: acompaniamentul prea tare. Dacă palmele și tobița acoperă vocile, nu se mai înțeleg cuvintele. Acompaniamentul cântă piano sau mezzoforte, iar vocile ceva mai tare.', s: { obiecte: [cart('v1', '🎤 vocile: mai tare', 312, 120, ROZ, 28), cart('v2', '👏 acompaniamentul: mai încet', 312, 230, ALBASTRU, 28)] } },
  { c: 'B', q: { text: 'Vocile cântă mezzoforte. Ce nuanță alegem pentru ostinato?', var: ['piano', 'forte', 'cât mai tare'], corect: 'piano', bine: 'Corect! Ostinato cântă mai încet decât vocile, ca să se înțeleagă cuvintele.', rau: 'Acompaniamentul trebuie să fie mai încet decât vocile. Dacă ele cântă mezzoforte, ostinato cântă piano.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pauza din ostinato. Pe pauză nu batem nimic, dar numărăm timpul în gând. Ostinato ta, ta, ta, pauză are tot patru timpi, chiar dacă auzim doar trei bătăi.', s: { obiecte: [...['ta', 'ta', 'ta', 'pauză'].map((w, i) => cart(`pz${i}`, w, 96 + i * 144, 150, i === 3 ? MOV : GALBEN, 28)), ...['1', '2', '3', '4'].map((w, i) => ({ k: `pn${i}`, w, m: 24, c: '#ffffff', x: 96 + i * 144, y: 230 }))] } },
  { c: 'B', q: { text: 'Ostinato: ta, ti-ti, ta, pauză. Câți timpi are?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Corect! Ta, ti-ti, ta și pauza țin câte un timp: patru timpi.', rau: 'Ti-ti ține un singur timp, iar pauza ține și ea un timp. Ta, ti-ti, ta, pauză: patru timpi.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: schimbăm rolul la mijloc. Fiecare grupă își păstrează stratul până la final, chiar dacă vecinii bat altceva. De aceea exersăm întâi fiecare grupă separat și abia apoi le unim.', s: { obiecte: straturi() } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem orchestra clasei pentru Melc, melc, codobelc. Prima grupă cântă. A doua bate timpii pe genunchi. A treia face ostinato din palme. Tobița bate timpul unu, iar triangulul sună o singură dată, la final.', s: { obiecte: coloanaCuv([['o1', '🎤 grupa 1: cântă melodia'], ['o2', '🦵 grupa 2: timpii pe genunchi'], ['o3', '👏 grupa 3: ostinato din palme'], ['o4', '🥁 tobița: timpul unu'], ['o5', '🔺 triangulul: o dată, la final']], 60, { m: 22, bg: '#fffbea' }, 70) } },
  { c: 'B', poza: 'arata', t: 'Dirijorul numără introducerea: unu, doi, unu, doi. Pornesc întâi genunchii și palmele, apoi intră vocile. La semnul de închidere ne oprim toți odată, iar triangulul sună.', s: { obiecte: [{ k: 'dir', e: '🙌', m: 100, x: 312, y: 130 }, { k: 'nr', w: '1, 2, 1, 2... cântăm!', m: 32, c: GALBEN, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Cine pornește primul, la introducere?', var: ['acompaniamentul', 'vocile', 'triangulul'], corect: 'acompaniamentul', bine: 'Corect! Acompaniamentul face introducerea și arată tempoul. Vocile intră după el.', rau: 'La introducere pornește acompaniamentul. El arată tempoul, iar vocile intră după aceea.' } },
  { c: 'B', poza: 'arata', t: 'Dacă nu avem jucării muzicale, le facem din materiale refolosibile, cu un adult. Un borcan de plastic cu orez devine maracas, o cutie goală devine tobiță, iar două linguri de lemn devin bețișoare. Capacul se lipește bine și nu punem nimic în gură.', s: { obiecte: rand([['bor', '🫙', 'maracas din borcan'], ['cut', '📦', 'tobiță din cutie'], ['ling', '🥄', 'bețișoare']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă greșesc ritmul în timpul cântecului?' },
  { c: 'B', poza: 'bucuros', t: 'Nu te oprești și nu oprești orchestra. Asculți timpii celorlalți, aștepți începutul unei măsuri și intri din nou pe timpul unu. Așa fac și muzicienii adevărați.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim un acompaniament.', s: { obiecte: [], card: { titlu: '⭐ Cântăm cu acompaniament', randuri: ['Timpul este bătaia egală, ritmul urmează silabele', 'Măsura de doi timpi: unu apăsat, doi ușor', 'Ostinato: un ritm sau o melodie scurtă, repetată la fel', 'Introducerea arată tempoul, încheierea oprește frumos', 'Acompaniamentul e mai încet decât vocile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Bătaia egală care curge pe sub tot cântecul se numește...', null, 'timpul', ['refrenul', 'solistul'], 'Timpul e ca ticăitul unui ceas: egal, fără grabă.'),
    e('Ostinato cântat pe note, la metalofon, este un ostinato...', null, 'melodic', ['din cuvinte', 'de tropăit'], 'Ostinato poate fi ritmic, bătut din palme, sau melodic, cântat pe note.'),
    e('Bătăile de la început, înainte să intre vocile, se numesc...', null, 'introducere', ['încheiere', 'refren'], 'Introducerea arată tempoul. Încheierea vine la sfârșit.'),
    // mediu
    e('În măsura de doi timpi, timpul apăsat este...', null, 'timpul unu', ['timpul doi', 'pauza'], 'Numărăm unu, apăsat, și doi, ușor.'),
    e('Silabele co-do, din Melc, melc, codobelc, se citesc...', null, 'ti-ti', ['ta', 'ta-a'], 'Două silabe scurte pe un singur timp se citesc ti-ti.'),
    e('Ostinato: ta, ta, ti-ti, ta. Câți timpi are?', null, 'patru', ['cinci', 'trei'], 'Ta ține un timp, iar ti-ti ține tot un timp. Numără: ta, ta, ti-ti, ta.'),
    // de gândire
    e('Ostinato începe să se grăbească. Ce facem?', null, 'păstrăm tempoul', ['batem mai tare', 'ne oprim de tot'], 'Ostinato ține același tempo de la introducere până la final.'),
    e('Ai greșit ritmul în timpul cântecului. Când intri din nou?', null, 'pe timpul unu', ['la final', 'pe pauză'], 'Asculți timpii celorlalți și intri la începutul unei măsuri, pe timpul unu.'),
  ];
}
