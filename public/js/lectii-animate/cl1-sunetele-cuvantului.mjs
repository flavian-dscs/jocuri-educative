// Comunicare în limba română, clasa I: Sunetele din cuvânt – câte sunete are un cuvânt, primul și ultimul sunet,
// al câtelea este un sunet. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sunetele-cuvantului', titlu: 'Sunetele din cuvânt: primul, ultimul, al câtelea?', icon: '👂', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/spanzuratoarea/', programa: ['1-romana-sunetele-cuvantului'] };
export const CAPITOLE = ['Pornim', 'Numărăm sunetele', 'Primul și ultimul', 'Al câtelea?', 'Regula'];

// desenul cuvântului și câte un cartonaș pentru fiecare sunet, numerotat dedesubt (ascunse: „?”)
const sunete = (k, e, litere, { lumina = [], ascuns = false } = {}) => [
  { k, e, x: 312, y: 100, m: 110 },
  ...litere.map((L, i, a) => ({
    k: `${k}${i}`, w: ascuns ? '?' : L, l: String(i + 1), box: true, m: 40,
    x: Math.round(312 + (i - (a.length - 1) / 2) * 80), y: 260,
    ...(lumina.includes(i) ? { bg: '#fde68a', lumina: true } : {}),
  })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm cuvintele foarte atent: câte sunete au, care e primul și care e ultimul.' },
  { c: 'C', poza: 'gandeste', t: 'Un cuvânt mic are puține sunete?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Să vedem! Spunem foarte rar cuvântul pom. Auzim sunetul p, apoi sunetul o, apoi sunetul m. Pom are trei sunete.', s: { obiecte: sunete('pom', '🌳', ['P', 'O', 'M']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare sunet are locul lui, ca elevii în bancă. Dacă le amestecăm, cuvântul nu mai înseamnă nimic. De aceea le spunem mereu în ordine.' },
  { c: 'B', q: { text: '👃 Câte sunete are cuvântul „nas”?', rostit: 'Spune foarte rar: nas. Câte sunete auzi?', var: [2, 3, 4], corect: 3, bine: 'Bravo! Nas are trei sunete.', rau: 'Spune foarte rar: nas. Auzim sunetul n, sunetul a și sunetul s. Trei sunete.' }, s: { obiecte: sunete('nas', '👃', ['N', 'A', 'S'], { ascuns: true }) } },
  { c: 'B', q: { text: '👩 Câte sunete are cuvântul „mama”?', rostit: 'Spune foarte rar: mama. Câte sunete auzi?', var: [2, 3, 4], corect: 4, bine: 'Corect! Mama are două silabe, dar patru sunete.', rau: 'Ma-ma are două silabe, iar fiecare silabă are două sunete. În total, patru sunete.' }, s: { obiecte: sunete('mama', '👩', ['M', 'A', 'M', 'A'], { ascuns: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul sunet este cel cu care începe cuvântul. Ultimul sunet este cel cu care se termină. La cuvântul lup, primul sunet este l, iar ultimul este p.', s: { obiecte: sunete('lup', '🐺', ['L', 'U', 'P'], { lumina: [0, 2] }) } },
  { c: 'B', q: { text: '🦆 Cu ce sunet începe cuvântul „rață”?', rostit: 'Cu ce sunet începe cuvântul rață?', var: ['R', 'A', 'Ț'], corect: 'R', bine: 'Bravo! Rață începe cu sunetul r.', rau: 'Spune rar: rață. Primul sunet este r.' }, s: { obiecte: sunete('rata', '🦆', ['R', 'A', 'Ț', 'Ă'], { ascuns: true }) } },
  { c: 'B', q: { text: '🐴 Cu ce sunet se termină cuvântul „cal”?', rostit: 'Cu ce sunet se termină cuvântul cal?', var: ['L', 'C', 'A'], corect: 'L', bine: 'Corect! Cal se termină cu sunetul l.', rau: 'Spune rar: cal. Ultimul sunet este l.' }, s: { obiecte: sunete('cal', '🐴', ['C', 'A', 'L'], { ascuns: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și un sunet din mijloc? Cum aflu al câtelea este?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Spunem cuvântul rar și numărăm sunetele pe degete. La cuvântul rac, sunetul r este primul, sunetul a este al doilea, iar sunetul c este al treilea.', s: { obiecte: sunete('rac', '🦞', ['R', 'A', 'C'], { lumina: [1] }) } },
  { c: 'B', q: { text: '🐻 Al câtelea sunet este „u” în cuvântul „urs”?', rostit: 'Al câtelea sunet este u, în cuvântul urs?', var: ['primul', 'al doilea', 'al treilea'], corect: 'primul', bine: 'Bravo! Urs începe cu sunetul u, deci u este primul.', rau: 'Spune rar: urs. Sunetul u este primul.' }, s: { obiecte: sunete('urs', '🐻', ['U', 'R', 'S'], { ascuns: true }) } },
  { c: 'B', q: { text: '🌳 Al câtelea sunet este „m” în cuvântul „pom”?', rostit: 'Al câtelea sunet este m, în cuvântul pom?', var: ['primul', 'al doilea', 'al treilea'], corect: 'al treilea', bine: 'Perfect! Sunetul m este al treilea, adică ultimul.', rau: 'Numără pe degete: sunetul p, sunetul o, sunetul m. Sunetul m este al treilea.' }, s: { obiecte: sunete('pom', '🌳', ['P', 'O', 'M'], { ascuns: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Spun cuvântul rar și număr sunetele pe degete.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Exact! Ține minte cum ascultăm sunetele dintr-un cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Sunetele din cuvânt', randuri: ['Spunem cuvântul foarte rar.', 'Numărăm sunetele în ordine: pom are 3 sunete.', 'Primul sunet e la început, ultimul e la sfârșit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul foarte rar și numără sunetele pe degete.' });
  return [
    e('🐻 Câte sunete are cuvântul „urs”?', 'Câte sunete are cuvântul urs?', 3, [2, 4]),
    e('🦆 Câte sunete are cuvântul „rață”?', 'Câte sunete are cuvântul rață?', 4, [3, 5]),
    e('🍉 Cu ce sunet începe „pepene”?', 'Cu ce sunet începe cuvântul pepene?', 'P', ['E', 'N']),
    e('🐱 Cu ce sunet se termină „pisică”?', 'Cu ce sunet se termină cuvântul pisică?', 'Ă', ['P', 'C']),
    e('🐴 Al câtelea sunet este „a” în „cal”?', 'Al câtelea sunet este a, în cuvântul cal?', 'al doilea', ['primul', 'al treilea']),
    e('🏠 Cu ce sunet se termină „casă”?', 'Cu ce sunet se termină cuvântul casă?', 'Ă', ['C', 'S']),
  ];
}
