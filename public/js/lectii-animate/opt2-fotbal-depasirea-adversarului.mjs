// Ora de fotbal (opțional), clasa a II-a: acțiuni tactice individuale de atac: depășirea adversarului (driblingul):
// mingea aproape, apropierea controlată, fenta (o mișcare înșelătoare cu corpul sau cu piciorul), schimbarea de
// direcție cu interiorul sau exteriorul labei, accelerarea după depășire; când driblăm și când pasăm; fără împins
// și fără mâini. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-depasirea-adversarului', titlu: 'Depășirea adversarului', icon: '💨', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-depasirea-adversarului'] };
export const CAPITOLE = ['Pornim', 'Fenta', 'Schimbăm direcția', 'Driblez sau pasez?', 'Regula'];

const START = rand([['fen', '🎭', 'fenta'], ['dir', '↪️', 'schimbăm direcția'], ['vit', '💨', 'accelerăm']], 170, { m: 90 });
const PASI_DRIBLING = coloanaCuv([
  ['d1', '1. mă apropii cu mingea aproape'],
  ['d2', '2. fac o fentă'],
  ['d3', '3. schimb direcția'],
  ['d4', '4. accelerez pe lângă adversar'],
], 90, { m: 24 }, 70);
const FENTA = [
  { k: 'eu', e: '🧒', m: 70, x: 200, y: 200, l: 'mă prefac spre stânga' },
  { k: 'adv', e: '🧑', m: 70, x: 420, y: 200, l: 'adversarul se mută' },
  { k: 'sag', w: '↘ apoi plec spre dreapta', c: '#ffffff', m: 20, x: 312, y: 310 },
];
const ALEG = rand([['dr', '💨', 'loc liber în față: driblez'], ['ps', '⚽', 'coleg liber: pasez']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Uneori un adversar stă în fața ta și niciun coleg nu e liber. Atunci încerci să treci de el cu mingea. Asta se numește depășire sau dribling.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Depășirea are patru pași: ne apropiem cu mingea aproape, facem o fentă, schimbăm direcția și accelerăm pe lângă adversar.', s: { obiecte: PASI_DRIBLING } },
  { c: 'B', q: { text: 'Cum ținem mingea când ne apropiem de adversar?', var: ['aproape de picior', 'cât mai departe', 'în mână'], corect: 'aproape de picior', bine: 'Corect! Mingea departe e minge pierdută.', rau: 'Mingea trebuie să fie aproape, ca s-o putem muta repede.' }, s: { obiecte: cu(PASI_DRIBLING, 'd1', { lumina: true }) } },

  // Fenta
  { cap: 1, c: 'B', poza: 'arata', t: 'Fenta e o mișcare înșelătoare. Ne aplecăm sau facem un pas ca și cum am pleca spre stânga. Adversarul se mută spre stânga. Atunci noi plecăm repede spre dreapta.', s: { obiecte: FENTA } },
  { c: 'B', q: { text: 'Ce este fenta?', var: ['o mișcare înșelătoare', 'un fault', 'un șut la poartă'], corect: 'o mișcare înșelătoare', bine: 'Bravo! Îl facem pe adversar să creadă că plecăm în altă parte.', rau: 'Fenta e o mișcare înșelătoare: ne prefacem că plecăm într-o parte și plecăm în cealaltă.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci îl păcălesc doar cu mișcarea, nu îl ating!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Fenta e o păcăleală corectă, făcută cu corpul sau cu piciorul pe lângă minge. Nu atingem adversarul.' },

  // Schimbăm direcția
  { cap: 2, c: 'B', poza: 'arata', t: 'După fentă, mutăm mingea în cealaltă parte. Cu interiorul labei o tragem spre interior. Cu exteriorul o împingem spre exterior. Mișcarea e scurtă și rapidă.', s: { obiecte: cu(PASI_DRIBLING, 'd3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu piciorul drept, cu ce parte a labei împingi mingea spre dreapta?', var: ['cu exteriorul', 'cu interiorul', 'cu călcâiul'], corect: 'cu exteriorul', bine: 'Corect! Exteriorul dreptului duce mingea spre dreapta.', rau: 'Cu piciorul drept, exteriorul împinge mingea spre dreapta, iar interiorul spre stânga.' } },
  { c: 'B', poza: 'arata', t: 'Imediat ce am trecut, accelerăm. Ne punem corpul între adversar și minge, ca să nu ne-o ia din spate. Apoi ridicăm privirea spre colegi și spre poartă.', s: { obiecte: cu(PASI_DRIBLING, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci imediat după ce ai trecut de adversar?', var: ['accelerez', 'mă opresc să mă uit la el', 'mă întorc la el'], corect: 'accelerez', bine: 'Bravo! Plecăm repede, ca să nu ne ajungă.', rau: 'După depășire accelerăm, ca adversarul să nu ne ajungă.' } },
  { c: 'B', poza: 'arata', t: 'Nu ne apropiem prea mult de adversar înainte de fentă. Dacă suntem lipiți de el, nu mai avem loc să schimbăm direcția.' },

  // Driblez sau pasez?
  { cap: 3, c: 'B', poza: 'arata', t: 'Driblăm când avem loc liber în față și niciun coleg nu e liber. Dacă un coleg e liber, pasa e de obicei mai bună: mingea merge mai repede decât noi.', s: { obiecte: ALEG } },
  { c: 'B', q: { text: 'Un coleg e liber lângă tine. Ce e de obicei mai bine?', var: ['să-i pasez', 'să driblez trei adversari', 'să țin mingea'], corect: 'să-i pasez', bine: 'Corect! Pasa e mai rapidă și mai sigură.', rau: 'Când un coleg e liber, pasa e de obicei mai bună decât driblingul.' }, s: { obiecte: cu(ALEG, 'ps', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lângă poarta noastră nu riscăm driblinguri. Dacă pierdem mingea acolo, adversarul e aproape de gol. Acolo pasăm sigur sau trimitem mingea departe.' },
  { c: 'B', q: { text: 'Lângă poarta ta, e bine să driblezi?', var: ['nu, e riscant', 'da, mereu', 'da, cu mâna'], corect: 'nu, e riscant', bine: 'Bravo! Acolo jucăm simplu și sigur.', rau: 'Lângă poarta noastră nu riscăm. O minge pierdută acolo poate deveni gol.' } },
  { c: 'B', poza: 'arata', t: 'Depășim corect: fără mâini, fără împins, fără să tragem de tricou. Dacă ne-a luat adversarul mingea, nu ne supărăm: alergăm înapoi s-o recuperăm.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum depășim un adversar.', s: { obiecte: [], card: { titlu: '⭐ Depășirea adversarului', randuri: ['Mingea aproape, nu lipit de adversar', 'Fenta: mă prefac într-o parte', 'Schimb direcția cu interiorul sau exteriorul', 'Accelerez după ce am trecut', 'Coleg liber? Pasa e mai bună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Depășim un adversar cu mingea aproape: facem o fentă, schimbăm direcția cu interiorul sau exteriorul labei și accelerăm. Dacă un coleg e liber, pasa e de obicei mai bună. Nu folosim mâinile și nu împingem.' });
  return [
    e('Depășirea adversarului se mai numește...', null, 'dribling', ['penalti', 'corner']),
    e('🎭 Fenta este o mișcare...', 'Ce fel de mișcare este fenta?', 'înșelătoare', ['interzisă', 'cu mâna']),
    e('După ce am trecut de adversar...', null, 'accelerăm', ['ne oprim', 'ne întoarcem la el']),
    e('Dacă un coleg e liber, e de obicei mai bine să...', null, 'pasăm', ['driblăm pe toți', 'ținem mingea']),
    e('Lângă poarta noastră, driblingul e...', null, 'riscant', ['obligatoriu', 'cel mai sigur']),
    e('La dribling, adversarul...', null, 'nu e atins', ['e împins', 'e ținut de tricou']),
  ];
}
