// Opțional „Educație prin minibaschet”, clasa a III-a: aruncarea la coș de pe loc, cu o mână de deasupra capului:
// poziția picioarelor; ținerea corectă a mingii (pe degetele mâinii care aruncă, cealaltă mână pe lateral, cotul sub
// minge); privirea spre coș; coordonarea picioarelor cu brațul (genunchii se întind odată cu brațul); finalul
// mișcării din încheietură; ce urmărește profesorul la proba de evaluare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-aruncare-de-pe-loc', titlu: 'Aruncarea la coș de pe loc', icon: '🎯', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-aruncarea-de-pe-loc'] };
export const CAPITOLE = ['Pornim', 'Picioarele', 'Ținem mingea', 'Aruncăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = [
  { k: 'om', e: '🧒', m: 100, x: 160, y: 220 },
  { k: 'mg', e: '🏀', m: 40, x: 190, y: 130 },
  { k: 'arc', w: '⤴', c: '#f97316', m: 90, x: 320, y: 110 },
  { k: 'cos', e: '🗑️', l: 'coșul', m: 70, x: 494, y: 110 },
];
const PICIOARE = coloanaCuv([['p1', 'picioarele depărtate cât umerii'], ['p2', 'piciorul de partea mâinii care aruncă, puțin în față'], ['p3', 'genunchii ușor îndoiți'], ['p4', 'vârfurile picioarelor spre coș']], 90, { m: 21, bg: '#e0f2fe' }, 72);
const TINERE = [
  { k: 'mg', e: '🏀', m: 110, x: 190, y: 170 },
  et('t1', 'mingea pe degetele mâinii care aruncă', 440, 80, '#fed7aa', 19),
  et('t2', 'cealaltă mână ține mingea din lateral', 440, 150, '#fef3c7', 19),
  et('t3', 'cotul sub minge, spre coș', 440, 220, '#fef3c7', 19),
  et('t4', 'mingea deasupra capului, puțin în față', 440, 290, '#fde68a', 19),
];
const MISCARE = coloanaCuv([['m1', '1. privesc inelul'], ['m2', '2. îndoi genunchii'], ['m3', '3. întind picioarele și brațul împreună'], ['m4', '4. împing mingea cu degetele, în sus și în față'], ['m5', '5. încheietura se îndoaie la final']], 70, { m: 21, bg: '#dcfce7' }, 64);
const FINALUL = [
  { k: 'mana', e: '🙋', l: 'brațul rămâne întins spre coș', m: 100, x: 190, y: 170 },
  { k: 'arc', w: '⤴', c: '#f97316', m: 90, x: 360, y: 110 },
  { k: 'cos', e: '🗑️', m: 60, x: 504, y: 110 },
  et('lb', 'încheietura îndoită, ca o mână care face „pa”', 312, 320, '#fef3c7', 19),
];
const PROBA = rand([['p', '✋', 'ținerea corectă a mingii'], ['c', '🦵', 'picioarele și brațul lucrează împreună']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm aruncarea la coș de pe loc, cu o mână de deasupra capului. Cu ea înscriem coșuri când stăm nemișcați, fără adversar aproape.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'O aruncare bună are trei părți: picioarele bine așezate, mingea ținută corect și o mișcare în care picioarele și brațul lucrează împreună. Le luăm pe rând.' },

  // Picioarele
  { cap: 1, c: 'B', poza: 'arata', t: 'Stăm cu fața spre coș, cu picioarele depărtate cât umerii. Piciorul de aceeași parte cu mâna care aruncă stă puțin în față. Genunchii sunt ușor îndoiți.', s: { obiecte: PICIOARE } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Ce picior stă puțin în față?', var: ['dreptul', 'stângul'], corect: 'dreptul', bine: 'Corect! La aruncarea la coș, piciorul de partea mâinii care aruncă stă puțin în față.', rau: 'La aruncarea la coș, piciorul de aceeași parte cu mâna care aruncă stă puțin în față. Pentru dreapta, e dreptul.' } },
  { c: 'B', q: { text: 'Unde sunt îndreptate vârfurile picioarelor?', var: ['spre coș', 'spre banca rezervelor', 'spre tribună'], corect: 'spre coș', bine: 'Bravo! Tot corpul privește spre coș.', rau: 'Vârfurile picioarelor sunt îndreptate spre coș.' }, s: { obiecte: cu(PICIOARE, 'p4', { lumina: true }) } },

  // Ținem mingea
  { cap: 2, c: 'B', poza: 'arata', t: 'Mingea stă pe degetele mâinii care aruncă, nu lipită de palmă. Cealaltă mână o ține ușor din lateral, doar ca s-o sprijine.', s: { obiecte: cu(TINERE, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cotul mâinii care aruncă stă sub minge și arată spre coș, nu în lateral. Mingea e deasupra capului, puțin în față, iar privirea trece pe sub ea, spre inel.', s: { obiecte: cu(TINERE, ['t3', 't4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci mâna a doua nu aruncă, doar ține mingea să nu cadă?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Mâna a doua doar sprijină. Aruncă o singură mână, de aceea se numește aruncare cu o mână.' },
  { c: 'B', q: { text: 'Ce face mâna care nu aruncă?', var: ['ține mingea ușor, din lateral', 'împinge mingea cât poate de tare', 'stă la spate'], corect: 'ține mingea ușor, din lateral', bine: 'Corect! Doar o sprijină.', rau: 'Mâna care nu aruncă ține mingea ușor, din lateral.' } },
  { c: 'B', q: { text: 'Unde stă cotul mâinii care aruncă?', var: ['sub minge, spre coș', 'desfăcut mult în lateral', 'lipit de spate'], corect: 'sub minge, spre coș', bine: 'Bravo! Cotul sub minge trimite mingea drept spre coș.', rau: 'Cotul stă sub minge și arată spre coș.' } },

  // Aruncăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Mișcarea: privim inelul. Îndoim genunchii. Apoi întindem picioarele și brațul în același timp și împingem mingea cu degetele, în sus și în față.', s: { obiecte: cu(MISCARE, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Picioarele dau forța, brațul dă direcția. De aceea trebuie să lucreze împreună: dacă aruncăm doar din braț, mingea ajunge rar până la coș.', s: { obiecte: cu(MISCARE, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întindem în același timp, la aruncare?', var: ['picioarele și brațul', 'doar degetele', 'doar gâtul'], corect: 'picioarele și brațul', bine: 'Corect! Asta e coordonarea picioarelor cu brațele.', rau: 'La aruncare întindem picioarele și brațul în același timp.' } },
  { c: 'B', poza: 'arata', t: 'La final, brațul rămâne întins spre coș, iar încheietura se îndoaie, ca o mână care face „pa”. Mingea zboară în arc, nu drept.', s: { obiecte: FINALUL } },
  { c: 'B', q: { text: 'Cum zboară mingea spre coș?', var: ['în arc, în sus și în față', 'drept, la nivelul inelului', 'pe jos, rostogolită'], corect: 'în arc, în sus și în față', bine: 'Bravo! Mingea care vine de sus intră mai ușor în inel.', rau: 'Mingea zboară în arc: o împingem în sus și în față.' } },
  { c: 'B', poza: 'arata', t: 'La proba de evaluare, profesorul urmărește două lucruri: dacă ții mingea corect și dacă picioarele și brațul lucrează împreună. Mingea intrată în coș e o bucurie, dar mișcarea corectă e cea care contează.', s: { obiecte: PROBA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm la coș de pe loc.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea de pe loc', randuri: ['Picioarele cât umerii, fața spre coș', 'Mingea pe degete, cealaltă mână pe lateral', 'Cotul sub minge, privirea la inel', 'Picioarele și brațul se întind împreună', 'Final: brațul întins, încheietura îndoită'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stăm cu fața spre coș. Mingea pe degetele mâinii care aruncă, cealaltă mână pe lateral, cotul sub minge. Întindem picioarele și brațul împreună, iar la final încheietura se îndoaie.' });
  return [
    e('La aruncarea de pe loc, mingea pleacă de...', null, 'deasupra capului', ['la genunchi', 'de pe podea']),
    e('Mingea stă pe...', null, 'degetele mâinii care aruncă', ['cot', 'ambii umeri']),
    e('Forța aruncării vine mai ales din...', null, 'picioare', ['urechi', 'mâna care sprijină']),
    e('Înainte de aruncare privim...', null, 'inelul', ['mingea', 'podeaua']),
    e('La final, încheietura mâinii...', null, 'se îndoaie, ca la „pa”', ['rămâne țeapănă', 'se strânge pumn']),
    e('La probă, profesorul urmărește ținerea mingii și...', null, 'coordonarea picioarelor cu brațul', ['culoarea tricoului', 'câte coșuri intră']),
  ];
}
