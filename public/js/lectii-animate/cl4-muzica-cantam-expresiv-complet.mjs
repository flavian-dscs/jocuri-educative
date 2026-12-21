// Muzică și mișcare, clasa a IV-a (varianta Completă): Cântăm expresiv, pe larg – caracterul cântecului; nuanțele
// (pp, p, mf, f, ff), crescendo și decrescendo; tempoul (lent, moderat, rapid) și termenii italienești de la începutul
// partiturii (Adagio, Moderato, Allegro); accelerează și rărește; mimica, gesturile, cântarea în colectiv, pe grupe și ca
// solist; respirația; exersăm: un plan de interpretare (nuanțe și tempo pentru fiecare parte); capcane: tare nu înseamnă
// repede, forte nu înseamnă țipat, crescendo nu înseamnă accelerează, piano nuanța și pianul instrumentul, respirația în
// mijlocul cuvântului, mimica fără grimase; aplicăm: sceneta „Iarnă albă” (cântec original de Noti) cu solist și cor.
// Semnele crescendo și decrescendo sunt desenate (SVG). Varianta De bază: cl4-muzica-cantam-expresiv. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-cantam-expresiv-complet', baza: 'cl4-muzica-cantam-expresiv', titlu: 'Cântăm expresiv: nuanțe, tempo, gesturi', icon: '🎤', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-cantam-expresiv'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const NUANTE = [['pp', 'pianissimo', 'foarte încet'], ['p', 'piano', 'încet'], ['mf', 'mezzoforte', 'potrivit de tare'], ['f', 'forte', 'tare'], ['ff', 'fortissimo', 'foarte tare']];
const nuante = (lum = []) => NUANTE.flatMap(([s, n, d], i) => [
  { k: `n${i}`, w: s, box: true, bg: lum.includes(i) ? GALBEN : '#fffbea', m: 24 + i * 6, x: 80 + i * 116, y: 150, lumina: lum.includes(i) },
  ALBT(`nn${i}`, n, 80 + i * 116, 215), ALBT(`nd${i}`, d, 80 + i * 116, 245, 16),
]);
const furca = (deschide) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60">${deschide ? '<path d="M10 30 L230 8 M10 30 L230 52"' : '<path d="M10 8 L230 30 M10 52 L230 30"'} stroke="${GALBEN}" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`)}`;
const FURCI = [{ k: 'cr', img: furca(true), m: 240, h: 60, x: 170, y: 140 }, { k: 'de', img: furca(false), m: 240, h: 60, x: 454, y: 140 }, et('crn', 'crescendo: tot mai tare', 170, 210), et('den', 'decrescendo: tot mai încet', 454, 210, ALBASTRU)];
const TEMPO = [['t1', '🐌', 'lent', 'Adagio'], ['t2', '🚶', 'moderat', 'Moderato'], ['t3', '🏃', 'rapid', 'Allegro']].flatMap(([k, e, l, it], i) => [ob(k, e, l, 120 + i * 192, 140), et(`${k}i`, it, 120 + i * 192, 240, '#fffbea', 22)]);
// Planul de interpretare pentru „Iarnă albă”: partea, nuanța, tempoul, gestul
const PLAN = [['Strofa 1', 'p', 'moderat', 'fulgi: degetele coboară'], ['Refren', 'f', 'moderat', 'toți, brațele sus'], ['Strofa 2', 'mf', 'moderat', 'ne legănăm ca în sanie'], ['Refren final', 'cresc.', 'rărește la sfârșit', 'o plecăciune']];
const plan = (cate = 4, lum = -1) => [
  ...['Partea', 'Nuanța', 'Tempoul', 'Gestul'].map((w, j) => ({ k: `ph${j}`, w, m: 18, c: GALBEN, x: [80, 205, 330, 500][j], y: 50 })),
  ...PLAN.slice(0, cate).flatMap(([a, b, c, d], i) => [
    { ...et(`p${i}a`, a, 80, 105 + i * 64, i % 2 ? ALBASTRU : GALBEN, 18), lumina: i === lum },
    et(`p${i}b`, b, 205, 105 + i * 64, '#fffbea', 20), ALBT(`p${i}c`, c, 330, 105 + i * 64, 17), ALBT(`p${i}d`, d, 500, 105 + i * 64, 17),
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi notele și ritmul. Azi învățăm să cântăm expresiv: cu nuanțe, cu tempoul potrivit, cu fața și cu gesturile. Așa, cântecul ajunge la inima celor care ascultă.', s: { obiecte: [ob('mic', '🎤', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu cânt toate cântecele la fel: tare și repede, ca să se termine mai repede!' },
  { c: 'B', poza: 'arata', t: 'Atunci un cântec de leagăn n-ar adormi pe nimeni! Fiecare cântec are un caracter: liniștit, vesel, hotărât sau duios. Când cântăm expresiv, arătăm acest caracter.' },
  { c: 'B', q: { text: 'Ce înseamnă să cânți expresiv?', var: ['să arăți caracterul cântecului', 'să cânți cât mai tare', 'să cânți cât mai repede'], corect: 'să arăți caracterul cântecului', bine: 'Corect! Cu nuanțe, tempo, mimică și gesturi.', rau: 'A cânta expresiv nu înseamnă doar tare sau repede. Înseamnă să arăți caracterul cântecului.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tăria sunetului se arată prin nuanțe. Numele lor sunt cuvinte italienești, iar pe portativ le scriem prescurtat. Piano înseamnă încet, mezzoforte înseamnă potrivit de tare, forte înseamnă tare.', s: { obiecte: nuante([1, 2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Când litera e scrisă de două ori, mergem și mai departe: pianissimo înseamnă foarte încet, iar fortissimo, foarte tare.', s: { obiecte: nuante([0, 4]) } },
  { c: 'B', q: { text: 'Ce înseamnă pianissimo?', var: ['foarte încet', 'foarte tare', 'potrivit de tare'], corect: 'foarte încet', bine: 'Bravo! Pianissimo e cea mai încetă dintre nuanțele noastre.', rau: 'Piano înseamnă încet, iar pianissimo, cu litera scrisă de două ori, foarte încet.' }, s: { obiecte: nuante([0]) } },
  { c: 'B', poza: 'arata', t: 'Nuanța se poate schimba treptat. Semnul care se deschide este crescendo: tot mai tare. Semnul care se închide este decrescendo: tot mai încet.', s: { obiecte: FURCI } },
  { c: 'B', q: { text: 'Semnul se închide, ca un cioc. Ce facem?', var: ['cântăm tot mai încet', 'cântăm tot mai tare', 'ne oprim'], corect: 'cântăm tot mai încet', bine: 'Bravo! Este decrescendo.', rau: 'Semnul care se închide este decrescendo: sunetul se micșorează, devine tot mai încet.' }, s: { obiecte: FURCI } },
  { c: 'B', poza: 'arata', t: 'Viteza cântecului este tempoul. La începutul partiturii, compozitorii scriu adesea tempoul tot în italiană. Adagio înseamnă lent, Moderato, moderat, iar Allegro înseamnă rapid și vioi.', s: { obiecte: TEMPO } },
  { c: 'B', poza: 'arata', t: 'Tempoul se poate schimba treptat: muzica accelerează, adică se grăbește, sau rărește, adică încetinește. Multe cântece se răresc puțin la sfârșit, ca un tren care oprește în gară.', s: { obiecte: [et('a1', 'accelerează: tot mai repede', 312, 120, ROZ, 24), et('a2', 'rărește: tot mai rar', 312, 210, ALBASTRU, 24)] } },
  { c: 'B', poza: 'arata', t: 'Cântăm și cu fața, și cu trupul. Mimica, adică expresia feței, și gesturile arată caracterul: zâmbet la cântecul vesel, privire blândă la cel duios, pași hotărâți la marș.', s: { obiecte: [ob('f1', '😄', 'vesel', 120, 150, 80), ob('f2', '😌', 'duios', 312, 150, 80), ob('f3', '💪', 'hotărât', 504, 150, 80)] } },
  { c: 'B', q: { text: 'Pe partitură scrie Allegro. Cum cântăm?', var: ['rapid și vioi', 'foarte lent', 'foarte încet'], corect: 'rapid și vioi', bine: 'Corect! Allegro înseamnă rapid și vioi.', rau: 'Allegro este un termen de tempo și înseamnă rapid, vioi. Lent ar fi Adagio.' }, s: { obiecte: TEMPO } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem un plan de interpretare pentru cântecul meu, Iarnă albă. Pentru fiecare parte alegem nuanța, tempoul și un gest. Prima strofă vorbește despre fulgi care cad ușor, deci o cântăm piano.', s: { obiecte: plan(1, 0) } },
  { c: 'B', q: { text: 'Refrenul e vesel și îl cântă toată clasa. Ce nuanță alegem?', var: ['forte', 'pianissimo', 'piano'], corect: 'forte', bine: 'Bravo! Un refren vesel, cântat de toți, merge forte. Dar fără să țipăm!', rau: 'Refrenul vesel, cântat de toată clasa, se potrivește cu forte, adică tare, cu voce frumoasă.' }, s: { obiecte: plan(2, 1) } },
  { c: 'B', poza: 'arata', t: 'A doua strofă, cu sania, o cântăm mezzoforte și ne legănăm. La ultimul refren facem un crescendo, iar chiar la sfârșit rărim puțin și facem o plecăciune.', s: { obiecte: plan(4, 3) } },
  { c: 'C', poza: 'bucuros', t: 'Cu planul ăsta, cântecul sună ca la un spectacol adevărat!' },
  { c: 'B', q: { text: 'La ultimul refren am scris cresc. Ce înseamnă?', rostit: 'La ultimul refren am scris crescendo. Ce înseamnă?', var: ['tot mai tare', 'tot mai repede', 'tot mai încet'], corect: 'tot mai tare', bine: 'Corect! Crescendo: sunetul crește treptat.', rau: 'Cresc. este prescurtarea de la crescendo: tot mai tare. Repede ține de tempo.' } },
  { c: 'B', q: { text: 'Cum se încheie frumos multe cântece?', var: ['rărind puțin la sfârșit', 'accelerând cât mai tare', 'oprindu-se brusc la jumătate'], corect: 'rărind puțin la sfârșit', bine: 'Bravo! O mică rărire la final sună ca un punct pus frumos.', rau: 'Multe cântece se încheie rărind puțin, ca trenul care oprește încet în gară.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: tare nu înseamnă repede. Nuanța e tăria, tempoul e viteza. Un cântec poate fi lent și tare, ca un imn, sau rapid și încet, ca niște pași de șoricel.', s: { obiecte: [et('c1', 'nuanța = tăria', 180, 150, GALBEN, 26), et('c2', 'tempoul = viteza', 444, 150, ALBASTRU, 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: forte nu înseamnă țipat. Când țipăm, vocea se strică și nu mai e frumoasă. Forte înseamnă plin și puternic, dar curat.' },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că crescendo înseamnă și mai repede!' },
  { c: 'B', poza: 'arata', t: 'Aceasta e a treia capcană. Crescendo schimbă doar tăria. Dacă vrem și mai repede, scriem separat: accelerează. A patra capcană: piano, nuanța, nu e același lucru cu pianul, instrumentul, deși cuvântul e asemănător.', s: { obiecte: [ob('pi', '🎹', 'pianul: instrument', 180, 150, 90), et('pn', 'piano: încet', 444, 150, '#fffbea', 26)] } },
  { c: 'B', q: { text: 'Un cântec lent poate fi cântat forte?', var: ['da, nuanța și tempoul sunt diferite', 'nu, lent înseamnă mereu încet', 'nu, forte înseamnă repede'], corect: 'da, nuanța și tempoul sunt diferite', bine: 'Corect! Lent spune viteza, forte spune tăria.', rau: 'Tempoul și nuanța sunt lucruri diferite. Un cântec poate fi lent și forte în același timp.' } },
  { c: 'B', poza: 'arata', t: 'A cincea capcană: respirația în mijlocul cuvântului. Tragem aer liniștit, pe nas, la sfârșitul versului, fără să ridicăm umerii. A șasea: mimica nu înseamnă grimase. Fața arată ce simte cântecul, fără să ne strâmbăm.' },
  { c: 'B', q: { text: 'Unde respirăm în versul: Fulgii cad din cer ușor?', var: ['după ușor, la sfârșitul versului', 'după Ful-', 'între cad și din'], corect: 'după ușor, la sfârșitul versului', bine: 'Bravo! Respirăm la sfârșitul versului.', rau: 'Nu rupem cuvintele și nici versul. Respirăm după ultimul cuvânt, ușor.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum punem în scenă Iarnă albă! Un solist cântă prima strofă, piano, iar colegii, cu degetele, arată fulgii care cad. Toată clasa cântă refrenul, forte, cu brațele sus.', s: { obiecte: [ob('s1', '🙋', 'solistul: strofa', 160, 150, 80), ob('s2', '👧👦👧👦', 'clasa: refrenul', 450, 150, 50)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea solist cântă strofa cu sania, mezzoforte, legănându-se. La ultimul refren, crescendo, iar la sfârșit rărim și facem o plecăciune. Publicul aplaudă!', s: { obiecte: plan(4) } },
  { c: 'C', poza: 'bucuros', t: 'Fulgi, sanie, refren și plecăciune! A fost o adevărată scenetă muzicală.' },
  { c: 'B', q: { text: 'În sceneta noastră, cine cântă strofele?', var: ['câte un solist', 'toată clasa', 'nimeni'], corect: 'câte un solist', bine: 'Corect! Solistul cântă singur, iar clasa intră la refren.', rau: 'Strofele le cântă câte un solist, singur. Refrenul îl cântă toată clasa.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cântăm expresiv.', s: { obiecte: [], card: { titlu: '⭐ Cântăm expresiv', randuri: ['Nuanțe: pianissimo, piano, mezzoforte, forte, fortissimo.', 'Crescendo: tot mai tare. Decrescendo: tot mai încet.', 'Tempo: Adagio lent, Moderato moderat, Allegro rapid. Accelerează, rărește.', 'Nuanța e tăria, tempoul e viteza. Forte nu înseamnă țipat.', 'Mimica și gesturile arată caracterul. Respirăm la sfârșitul versului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Nuanțele arată tăria: p încet, mf potrivit, f tare. Tempoul arată viteza: Adagio lent, Moderato, Allegro rapid. Crescendo: tot mai tare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Nuanța mezzoforte înseamnă...', null, 'potrivit de tare', ['foarte încet', 'foarte repede']),
    e('Fortissimo înseamnă...', null, 'foarte tare', ['foarte încet', 'foarte lent']),
    e('Semnul care se deschide se numește...', null, 'crescendo', ['decrescendo', 'Adagio']),
    e('Adagio înseamnă...', null, 'lent', ['rapid', 'tare']),
    e('Când muzica se grăbește treptat, spunem că...', null, 'accelerează', ['rărește', 'crește în tărie']),
    e('Nuanța arată...', null, 'tăria', ['viteza', 'înălțimea']),
    e('Un cântec de leagăn se cântă de obicei...', null, 'lent și încet', ['rapid și tare', 'cu strigăte']),
    e('Forte înseamnă...', null, 'tare, dar cu voce frumoasă', ['țipat', 'repede']),
    e('Cel care cântă singur o strofă se numește...', null, 'solist', ['dirijor', 'refren']),
  ];
}
