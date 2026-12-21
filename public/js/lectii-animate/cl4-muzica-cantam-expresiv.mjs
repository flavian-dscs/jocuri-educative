// Muzică și mișcare, clasa a IV-a: Cântăm expresiv – nuanțele (pp, p, mf, f, ff; crescendo și decrescendo, cu semnele
// lor), tempoul (lent, moderat, rapid; accelerează, rărește) potrivit cu caracterul cântecului (de leagăn, vesel, de
// marș), mimica și gesturile; cântarea în colectiv, în grupuri și individual (solistul); respirația la sfârșitul versului;
// scenete muzicale. Semnele crescendo și decrescendo sunt desenate (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-cantam-expresiv', titlu: 'Cântăm expresiv: nuanțe, tempo, gesturi', icon: '🎤', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-cantam-expresiv'] };
export const CAPITOLE = ['Pornim', 'Nuanțele', 'Tempoul', 'Fața și gesturile', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
// Scara nuanțelor: de la foarte încet la foarte tare
const NUANTE = [['pp', 'pianissimo', 'foarte încet'], ['p', 'piano', 'încet'], ['mf', 'mezzoforte', 'potrivit de tare'], ['f', 'forte', 'tare'], ['ff', 'fortissimo', 'foarte tare']];
const nuante = (cate = 5, lum = []) => NUANTE.slice(0, cate).flatMap(([s, n, d], i) => [
  { k: `n${i}`, w: s, box: true, bg: lum.includes(i) ? GALBEN : '#fffbea', m: 24 + i * 6, x: 80 + i * 116, y: 150, lumina: lum.includes(i) },
  ALBT(`nn${i}`, n, 80 + i * 116, 215), ALBT(`nd${i}`, d, 80 + i * 116, 245, 16),
]);
// Semnele crescendo (se deschide) și decrescendo (se închide), 240 × 60
const furca = (deschide) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60">${deschide ? '<path d="M10 30 L230 8 M10 30 L230 52"' : '<path d="M10 8 L230 30 M10 52 L230 30"'} stroke="${GALBEN}" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`)}`;
const FURCI = [{ k: 'cr', img: furca(true), m: 240, h: 60, x: 170, y: 140 }, { k: 'de', img: furca(false), m: 240, h: 60, x: 454, y: 140 }, et('crn', 'crescendo: tot mai tare', 170, 210), et('den', 'decrescendo: tot mai încet', 454, 210, ALBASTRU)];
const TEMPO = [ob('t1', '🐌', 'lent', 120), ob('t2', '🚶', 'moderat', 312), ob('t3', '🏃', 'rapid', 504)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi notele, știi ritmul. Azi învățăm să cântăm cu suflet, adică expresiv: cu nuanțe, cu tempoul potrivit, cu fața și cu gesturile.', s: { obiecte: [ob('mic', '🎤', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu cânt toate cântecele la fel: tare și repede!' },
  { c: 'B', poza: 'arata', t: 'Atunci un cântec de leagăn n-ar adormi pe nimeni! Fiecare cântec are un caracter: liniștit, vesel, hotărât sau duios. Îl arătăm prin felul în care cântăm.' },

  // Nuanțele
  { cap: 1, c: 'B', poza: 'arata', t: 'Tăria sunetului se arată prin nuanțe. Numele lor sunt cuvinte italienești, iar pe portativ le scriem prescurtat, ca pe tablă. Piano înseamnă încet. Mezzoforte înseamnă potrivit de tare. Forte înseamnă tare.', s: { obiecte: nuante(5, [1, 2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Când litera e scrisă de două ori, mergem și mai departe. Pianissimo înseamnă foarte încet. Fortissimo înseamnă foarte tare.', s: { obiecte: nuante(5, [0, 4]) } },
  { c: 'B', q: { text: 'Ce înseamnă nuanța forte, scrisă cu litera f?', var: ['tare', 'încet', 'repede'], corect: 'tare', bine: 'Corect! Forte înseamnă tare, iar piano înseamnă încet.', rau: 'Forte, f, înseamnă tare. Repede ține de tempo, nu de nuanță.' } },
  { c: 'B', poza: 'arata', t: 'Nuanța se poate schimba treptat. Semnul care se deschide se numește crescendo: cântăm tot mai tare. Semnul care se închide se numește decrescendo: cântăm tot mai încet.', s: { obiecte: FURCI } },
  { c: 'C', poza: 'gandeste', t: 'Frate Ioane l-aș începe încet, să nu-l trezesc, și apoi tot mai tare, ca niște clopote!' },
  { c: 'B', poza: 'bucuros', t: 'Minunată idee! Ai folosit un crescendo. Atenție doar: tare nu înseamnă țipat. Chiar și la forte, vocea rămâne frumoasă și curată.' },

  // Tempoul
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza cântecului se numește tempo. Poate fi lent, ca un cântec de leagăn, moderat, ca mersul obișnuit, sau rapid, ca un cântec de joacă.', s: { obiecte: TEMPO } },
  { c: 'B', poza: 'arata', t: 'Și tempoul se poate schimba treptat. Când muzica se grăbește, spunem că accelerează. Când încetinește, spunem că rărește. Multe cântece se răresc puțin chiar la sfârșit.', s: { obiecte: [et('a1', 'accelerează: tot mai repede', 312, 120, ROZ, 24), et('a2', 'rărește: tot mai rar', 312, 210, ALBASTRU, 24)] } },
  { c: 'B', q: { text: 'Muzica se grăbește treptat, tot mai repede. Cum spunem?', var: ['accelerează', 'rărește', 'crescendo'], corect: 'accelerează', bine: 'Corect! Când tempoul crește treptat, muzica accelerează.', rau: 'Rărește înseamnă că încetinește, iar crescendo ține de tărie. Când se grăbește, muzica accelerează.' } },
  { c: 'B', q: { text: 'Ce tempo și ce nuanță se potrivesc unui cântec de leagăn?', var: ['lent și încet', 'rapid și tare', 'rapid și încet'], corect: 'lent și încet', bine: 'Bravo! Un cântec de leagăn se cântă rar și încet, ca să liniștească.', rau: 'Ca să adoarmă un copil, cântecul de leagăn se cântă lent și încet, piano.' } },

  // Fața și gesturile
  { cap: 3, c: 'B', poza: 'arata', t: 'Expresia feței, numită mimică, arată și ea caracterul cântecului. La un cântec vesel zâmbim cu ochii. La unul duios, fața e blândă și liniștită.', s: { obiecte: [ob('f1', '😄', 'vesel', 200, 150, 90), ob('f2', '😌', 'duios', 424, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Putem adăuga gesturi și mici pași de dans: legănăm brațele la un cântec de leagăn, mărșăluim la un cântec de marș. Așa, un cântec devine o mică scenetă.', s: { obiecte: [ob('g1', '👐', 'legănăm', 200, 150, 90), ob('g2', '🥁', 'mărșăluim', 424, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Putem cânta toată clasa împreună, în colectiv, pe grupe, sau individual. Cel care cântă singur se numește solist. Și nu uita respirația: tragem aer liniștit la sfârșitul versului, nu în mijlocul cuvântului.', s: { obiecte: [ob('c1', '👧👦👧👦', 'în colectiv', 130, 150, 50), ob('c2', '👧👦', 'pe grupe', 330, 150, 50), ob('c3', '🙋', 'solist', 500, 150, 70)] } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare vreau să fiu solist, iar clasa să cânte refrenul!' },
  { c: 'B', q: { text: 'Când tragem aer în timp ce cântăm?', var: ['la sfârșitul versului', 'în mijlocul cuvântului', 'nu respirăm deloc'], corect: 'la sfârșitul versului', bine: 'Corect! Respirăm la sfârșitul versului, ca să nu rupem cuvintele.', rau: 'Dacă respirăm în mijlocul cuvântului, îl rupem. Tragem aer la sfârșitul versului.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cântăm expresiv.', s: { obiecte: [], card: { titlu: '⭐ Cântăm expresiv', randuri: ['Nuanțe: pianissimo, piano, mezzoforte, forte, fortissimo.', 'Crescendo: tot mai tare. Decrescendo: tot mai încet.', 'Tempo: lent, moderat, rapid. Accelerează, rărește.', 'Mimica și gesturile arată caracterul cântecului.', 'Respirăm la sfârșitul versului. Tare nu înseamnă țipat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Nuanțele arată tăria: p încet, mf potrivit, f tare. Tempoul arată viteza: lent, moderat, rapid. Crescendo: tot mai tare.' });
  return [
    e('Nuanța piano înseamnă...', null, 'încet', ['tare', 'rapid']),
    e('Nuanța pianissimo înseamnă...', null, 'foarte încet', ['foarte tare', 'foarte repede']),
    e('Semnul care se deschide, pentru tot mai tare, se numește...', null, 'crescendo', ['decrescendo', 'tempo']),
    e('Viteza unui cântec se numește...', null, 'tempo', ['nuanță', 'timbru']),
    e('Când muzica încetinește treptat, spunem că...', null, 'rărește', ['accelerează', 'crește']),
    e('Cel care cântă singur se numește...', null, 'solist', ['dirijor', 'cor']),
    e('Expresia feței când cântăm se numește...', null, 'mimică', ['măsură', 'refren']),
  ];
}
