// Ora de fotbal (opțional), clasa a III-a: deposedarea de minge (luarea regulamentară a mingii: jucăm mingea, nu
// adversarul; prin atac din față, cu blocarea mingii cu interiorul labei, în momentul în care adversarul o îndepărtează
// de picior; prin atac din lateral, umăr lângă umăr, fără împingere, cu piciorul mai apropiat de minge) și protejarea
// mingii cu corpul și cu interiorul labei piciorului, de pe loc și din mișcare (corpul între adversar și minge, mingea pe
// piciorul mai depărtat, genunchii îndoiți, fără mâini). Programa: 3-ora-de-fotbal-deposedarea-protejarea. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-deposedarea-protejarea', titlu: 'Deposedarea și protejarea mingii', icon: '🛡️', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-deposedarea-protejarea'] };
export const CAPITOLE = ['Pornim', 'Deposedarea din față', 'Deposedarea din lateral', 'Protejarea mingii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('a', '🔴', 'atacantul, cu mingea', 200, 170, 80), ob('m', '⚽', '', 260, 200, 36), ob('f', '🔵', 'apărătorul', 420, 170, 80)];
const FATA = coloanaCuv([['f1', '1. stau în fața lui, în poziția de joc'], ['f2', '2. aștept clipa când mingea se depărtează de piciorul lui'], ['f3', '3. fac un pas, piciorul de sprijin lângă minge'], ['f4', '4. blochez mingea cu interiorul labei, ferm']], 80, { m: 19, bg: '#dcfce7' }, 68);
const LATERAL = [
  ob('a', '🔴', 'cu mingea', 250, 150, 80), ob('m', '⚽', '', 300, 220, 36), ob('f', '🔵', 'alerg alături', 250, 290, 80),
  et('n', 'umăr lângă umăr, fără împins, piciorul apropiat spre minge', 312, 360, '#e0f2fe', 17),
];
const INTERZIS = coloanaCuv([['x1', '❌ nu împing cu mâinile'], ['x2', '❌ nu lovesc picioarele adversarului'], ['x3', '❌ nu atac din spate'], ['x4', '❌ nu țin de tricou']], 80, { m: 22, bg: '#fee2e2' }, 66);
const PROTEJARE = [
  ob('f', '🔵', 'adversarul', 140, 170, 80), ob('a', '🔴', 'eu: corpul între el și minge', 312, 170, 90), ob('m', '⚽', 'mingea pe piciorul depărtat', 470, 220, 44),
  et('n', 'genunchii îndoiți · interiorul labei pe minge · fără mâini', 312, 330, '#fef9c3', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În fotbal, mingea trece mereu de la o echipă la alta. Azi învățăm cum luăm mingea corect de la adversar, adică deposedarea, și cum o păstrăm noi, adică protejarea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Regula de aur a deposedării: jucăm mingea, nu adversarul. Nu împingem cu mâinile, nu lovim picioarele, nu atacăm din spate și nu ținem de tricou. Astea sunt faulturi și ne putem lovi.', s: { obiecte: INTERZIS } },
  { c: 'B', q: { text: 'Când vrei să iei mingea de la adversar, ce lovești?', var: ['doar mingea', 'picioarele lui', 'tricoul lui'], corect: 'doar mingea', bine: 'Corect! Jucăm mingea, nu adversarul.', rau: 'Atingem doar mingea. Lovirea, împingerea sau ținerea adversarului sunt faulturi.' } },

  // Deposedarea din față
  { cap: 1, c: 'B', poza: 'arata', t: 'Deposedarea din față: stăm în fața adversarului, în poziția de joc, cu genunchii ușor îndoiți. Nu ne aruncăm spre el. Așteptăm clipa în care mingea se depărtează puțin de piciorul lui.', s: { obiecte: FATA } },
  { c: 'B', poza: 'arata', t: 'Atunci facem un pas hotărât, cu piciorul de sprijin lângă minge, și blocăm mingea cu interiorul labei celuilalt picior. Glezna e fixată și corpul e deasupra mingii, ca să nu ne fie luată înapoi.', s: { obiecte: cu(FATA, ['f3', 'f4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă reped la el imediat?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că dacă te repezi, el te ocolește ușor. Răbdarea te ajută să alegi clipa potrivită, când mingea e mai aproape de tine decât de el.' },
  { c: 'B', q: { text: 'La deposedarea din față, când intri după minge?', var: ['când mingea se depărtează de piciorul lui', 'imediat, din fugă mare', 'când el se uită în altă parte'], corect: 'când mingea se depărtează de piciorul lui', bine: 'Bravo! Atunci mingea e mai aproape de tine.', rau: 'Așteptăm clipa în care mingea se depărtează puțin de piciorul adversarului.' } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului blocăm mingea?', var: ['cu interiorul labei', 'cu talpa, peste picior', 'cu genunchiul'], corect: 'cu interiorul labei', bine: 'Corect! Latul e ferm și sigur.', rau: 'Blocăm mingea cu interiorul labei, cu glezna fixată.' } },

  // Deposedarea din lateral
  { cap: 2, c: 'B', poza: 'arata', t: 'Deposedarea din lateral: alergăm alături de adversarul care conduce mingea, umăr lângă umăr. Nu împingem. Cu piciorul mai apropiat de minge, o scoatem de la el sau o trimitem afară din drumul lui.', s: { obiecte: LATERAL } },
  { c: 'B', poza: 'arata', t: 'Avem grijă să atingem mingea, nu glezna lui. Dacă nu ajungem la minge, nu întindem piciorul cu orice preț: mai bine alergăm alături și încercăm din nou.', s: { obiecte: cu(LATERAL, 'n', { lumina: true }) } },
  { c: 'B', q: { text: 'Alergi alături de adversar și nu ajungi la minge. Ce faci?', var: ['alerg alături și încerc din nou', 'îl împing ca să cadă', 'îl trag de tricou'], corect: 'alerg alături și încerc din nou', bine: 'Corect! Răbdarea e mai bună decât un fault.', rau: 'Împinsul și trasul de tricou sunt faulturi. Alergăm alături și mai încercăm.' } },

  // Protejarea mingii
  { cap: 3, c: 'B', poza: 'arata', t: 'Protejarea mingii: când avem noi mingea și vine un adversar, ne punem corpul între el și minge. Mingea o ținem pe piciorul mai depărtat de el, controlată cu interiorul labei.', s: { obiecte: PROTEJARE } },
  { c: 'B', poza: 'arata', t: 'Genunchii sunt îndoiți, ca să fim greu de clintit. Brațele pot sta puțin depărtate, pentru echilibru, dar nu împingem și nu ținem adversarul cu mâinile.', s: { obiecte: cu(PROTEJARE, 'n', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Protejăm mingea de pe loc, când așteptăm să se elibereze un coleg, și din mișcare, când conducem mingea cu adversarul alături. Ne mutăm odată cu el, ca să rămânem mereu între el și minge.', s: { obiecte: PROTEJARE } },
  { c: 'B', q: { text: 'Unde ținem mingea când o protejăm?', var: ['pe piciorul mai depărtat de adversar', 'chiar în fața adversarului', 'între picioarele lui'], corect: 'pe piciorul mai depărtat de adversar', bine: 'Bravo! Corpul nostru e ca un zid între el și minge.', rau: 'Mingea stă pe piciorul mai depărtat de adversar; corpul nostru o ascunde.' } },
  { c: 'B', q: { text: 'La protejarea mingii, putem împinge adversarul cu mâinile?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Folosim corpul, nu mâinile.', rau: 'Mâinile nu împing și nu țin. Ne protejăm mingea doar cu corpul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum luăm și cum păstrăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Deposedare și protejare', randuri: ['Jucăm mingea, nu adversarul', 'Din față: răbdare, apoi blocăm cu interiorul labei', 'Din lateral: umăr lângă umăr, fără împins', 'Protejare: corpul între adversar și minge', 'Fără mâini, fără atac din spate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Deposedăm jucând doar mingea: din față, blocând-o cu interiorul labei; din lateral, umăr lângă umăr. Protejăm mingea cu corpul, ținând-o pe piciorul mai depărtat de adversar.' });
  return [
    e('Deposedarea înseamnă...', null, 'să iei mingea corect de la adversar', ['să-l împingi pe adversar', 'să arunci mingea afară']),
    e('Protejarea înseamnă să ții corpul...', null, 'între adversar și minge', ['în spatele mingii, departe', 'lângă poartă']),
    e('Atacul din spate este...', null, 'fault', ['permis', 'o fentă']),
    e('La deposedarea din față, genunchii sunt...', null, 'ușor îndoiți', ['complet întinși', 'pe pământ']),
    e('Din lateral, alergăm lângă adversar...', null, 'umăr lângă umăr', ['ținându-l de mână', 'în fața lui, pe minge']),
    e('Mingea o protejăm de pe loc și...', null, 'din mișcare', ['din tribună', 'doar cu mâna']),
  ];
}
