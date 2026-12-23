// Minihandbal (opțional), clasa a III-a: acțiuni tactice individuale – în atac: respectarea posturilor din echipă
// (de exemplu extremele, centrul, pivotul), demarcajul; în apărare: replierea promptă și oportună, marcajul
// adversarului, respingerea (blocarea) mingii aruncate. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-tactica', titlu: 'Posturile, demarcajul, replierea și marcajul', icon: '🧠', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-tactica'] };
export const CAPITOLE = ['Pornim', 'Posturile', 'Demarcajul', 'Replierea și marcajul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['post', '📍', 'posturile'], ['dem', '🙋', 'demarcajul'], ['rep', '↩️', 'replierea'], ['marc', '👥', 'marcajul']], 170, { m: 80 });
const POSTURI = [
  { k: 'poarta', e: '🥅', m: 70, x: 312, y: 40 },
  { k: 'sem', w: '◡', c: '#38bdf8', m: 160, x: 312, y: 80 },
  { k: 'es', e: '🙋', m: 56, x: 80, y: 120, l: 'extrema stângă' },
  { k: 'ed', e: '🙋‍♀️', m: 56, x: 544, y: 120, l: 'extrema dreaptă' },
  { k: 'piv', e: '🙋', m: 56, x: 312, y: 170, l: 'pivotul' },
  { k: 'cen', e: '🙋‍♀️', m: 56, x: 312, y: 300, l: 'centrul' },
];
const DEMARCAJ = coloanaCuv([['d1', 'mă mișc ca să scap de adversar'], ['d2', 'ajung într-un loc liber'], ['d3', 'arăt mâna și strig: Aici!']], 110, { m: 22, bg: '#bbf7d0' }, 85);
const REPLIERE = [
  et('r1', 'am pierdut mingea!', 312, 80, '#fecaca', 22),
  et('r2', 'prompt: mă întorc imediat', 312, 160, '#fde68a', 20),
  et('r3', 'oportun: pe drumul cel mai scurt, la locul meu', 312, 240, '#bfdbfe', 19),
  { k: 'cop', e: '🏃', m: 70, x: 312, y: 330 },
];
const MARCAJ = [
  { k: 'adv', e: '🏃', m: 80, x: 220, y: 160, l: 'adversarul meu' },
  { k: 'eu', e: '🙋', m: 80, x: 330, y: 220, l: 'eu' },
  { k: 'poarta', e: '🥅', m: 70, x: 470, y: 300 },
  et('reg', 'aproape de el, între el și poartă', 312, 50, '#fde68a', 19),
];
const BLOC = [
  { k: 'ap', e: '🙌', m: 110, x: 312, y: 170, l: 'brațele sus, palmele spre minge' },
  et('b1', 'nu lovesc brațul aruncătorului', 312, 320, '#fecaca', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Tactica înseamnă să gândești în joc: unde stau, când mă mișc, pe cine urmăresc. Azi învățăm posturile din echipă, demarcajul, replierea și marcajul.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Dacă toți copiii aleargă după minge, ca un roi de albine, nimeni nu e liber pentru pasă și nimeni nu apără poarta. De aceea fiecare are un rol.' },
  { c: 'B', q: { text: 'De ce nu alergăm toți după minge?', var: ['ca să fie colegi liberi pentru pasă', 'ca să obosim mai repede', 'ca să ne ciocnim'], corect: 'ca să fie colegi liberi pentru pasă', bine: 'Corect! Ne împărțim terenul ca să avem cui pasa.', rau: 'Dacă stăm toți grămadă, nu mai are nimeni cui pasa. Ne împărțim terenul.' } },

  // Posturile
  { cap: 1, c: 'B', poza: 'arata', t: 'În atac, fiecare jucător are un post, adică un loc al lui în teren. De exemplu, extremele joacă pe margini, în stânga și în dreapta. Centrul conduce atacul din mijloc. Pivotul joacă aproape de semicerc, printre apărători.', s: { obiecte: POSTURI } },
  { c: 'B', poza: 'arata', t: 'Respectarea posturilor înseamnă că ne ținem locul și ocupăm terenul pe toată lățimea. Așa apărătorii trebuie să se întindă, iar între ei apar spații libere.', s: { obiecte: cu(POSTURI, ['es', 'ed'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde joacă de obicei extremele?', var: ['pe marginile terenului', 'în poartă', 'pe banca de rezerve'], corect: 'pe marginile terenului', bine: 'Bravo! Extremele lărgesc atacul.', rau: 'Extremele joacă pe margini, în stânga și în dreapta.' } },
  { c: 'B', q: { text: 'Cine joacă aproape de semicerc, printre apărători?', var: ['pivotul', 'portarul echipei care atacă', 'arbitrul'], corect: 'pivotul', bine: 'Corect! Pivotul caută spații între apărători.', rau: 'Pivotul joacă aproape de semicerc, printre apărătorii adverși.' }, s: { obiecte: cu(POSTURI, 'piv', { lumina: true }) } },

  // Demarcajul
  { cap: 2, c: 'B', poza: 'arata', t: 'Demarcajul înseamnă să scapi de adversarul care te urmărește, ca să fii liber pentru pasă. Te miști repede, schimbi direcția, ajungi într-un loc liber și arăți mâna: Aici!', s: { obiecte: DEMARCAJ } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă stau pe loc lângă adversar, nu mă demarc?' },
  { c: 'B', poza: 'bucuros', t: 'Exact, {nume}! Demarcajul cere mișcare. Te demarchezi exact când colegul cu mingea te poate vedea și îți poate pasa.', s: { obiecte: cu(DEMARCAJ, 'd3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă demarcajul?', var: ['să scap de adversar și să fiu liber pentru pasă', 'să stau lipit de adversar', 'să ies din teren'], corect: 'să scap de adversar și să fiu liber pentru pasă', bine: 'Corect! Ne mișcăm ca să primim mingea.', rau: 'Demarcajul înseamnă să scapi de adversar, ca să poți primi pasa.' } },

  // Replierea și marcajul
  { cap: 3, c: 'B', poza: 'arata', t: 'Replierea înseamnă întoarcerea în apărare când echipa a pierdut mingea. Ea trebuie să fie promptă, adică imediată, și oportună, adică pe drumul cel mai scurt, la locul potrivit.', s: { obiecte: REPLIERE } },
  { c: 'B', q: { text: 'Echipa ta a pierdut mingea. Ce faci?', var: ['mă întorc imediat în apărare', 'mă opresc să mă supăr', 'rămân lângă poarta adversă'], corect: 'mă întorc imediat în apărare', bine: 'Bravo! Asta e replierea promptă.', rau: 'Când pierdem mingea, ne întoarcem imediat în apărare.' } },
  { c: 'B', poza: 'arata', t: 'Marcajul înseamnă să urmărești un adversar: stai aproape de el, între el și poarta ta, ca să nu poată primi mingea ușor sau să ajungă liber la poartă.', s: { obiecte: MARCAJ } },
  { c: 'B', q: { text: 'Unde stai când îl marchezi pe un adversar?', var: ['aproape de el, între el și poartă', 'departe, în celălalt colț', 'în spatele porții tale'], corect: 'aproape de el, între el și poartă', bine: 'Corect! Așa îi tai drumul spre poartă.', rau: 'La marcaj stăm aproape de adversar, între el și poarta noastră.' } },
  { c: 'B', poza: 'arata', t: 'Apărătorii pot respinge mingea aruncată: sar sau ridică brațele sus, cu palmele spre minge, ca să o oprească. Nu lovesc brațul aruncătorului, ci doar opun brațele în calea mingii.', s: { obiecte: BLOC } },
  { c: 'B', q: { text: 'Cum respinge un apărător mingea aruncată?', var: ['cu brațele sus, în calea mingii', 'lovind brațul aruncătorului', 'trăgându-l de tricou'], corect: 'cu brațele sus, în calea mingii', bine: 'Bravo! Brațele sus, fără să-l lovim pe aruncător.', rau: 'Ridicăm brațele în calea mingii. Brațul aruncătorului nu îl lovim.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum gândim în joc.', s: { obiecte: [], card: { titlu: '⭐ Tactica individuală', randuri: ['Fiecare își ține postul: extreme, centru, pivot', 'Demarcajul: scap de adversar, sunt liber', 'Replierea: mă întorc imediat în apărare', 'Marcajul: aproape de adversar, între el și poartă', 'Respingerea: brațele sus, în calea mingii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare își ține postul. Demarcajul înseamnă să scapi de adversar ca să fii liber pentru pasă. Replierea: când pierdem mingea, ne întoarcem imediat în apărare. Marcajul: stăm aproape de adversar, între el și poartă. Respingem mingea cu brațele sus.' });
  return [
    e('📍 Locul fiecărui jucător în atac se numește...', 'Cum se numește locul fiecărui jucător în atac?', 'post', ['bancă', 'semicerc']),
    e('Centrul conduce atacul din...', null, 'mijloc', ['poartă', 'afara terenului']),
    e('Ca să mă demarc, eu...', null, 'mă mișc într-un loc liber', ['stau lipit de adversar', 'mă așez jos']),
    e('Întoarcerea în apărare se numește...', null, 'repliere', ['demarcaj', 'dribling']),
    e('Replierea promptă înseamnă...', null, 'imediat', ['mâine', 'după pauză']),
    e('La marcaj stau între adversar și...', null, 'poarta mea', ['poarta lui', 'tribună']),
  ];
}
