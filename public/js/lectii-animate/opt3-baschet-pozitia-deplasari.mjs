// Opțional „Educație prin minibaschet”, clasa a III-a: jocul fără minge: poziția fundamentală (înaltă, medie, joasă);
// alergarea de viteză, schimbarea tempoului și variațiile de ritm; deplasarea laterală și oblică; schimbările de
// direcție din alergare; săriturile pe un picior din deplasare și pe ambele picioare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-pozitia-deplasari', titlu: 'Poziția fundamentală și deplasările', icon: '🧍', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-pozitia-fundamentala-deplasari'] };
export const CAPITOLE = ['Poziția fundamentală', 'Alergăm cu ritm', 'Lateral, oblic și schimbăm direcția', 'Săriturile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const POZITIA = coloanaCuv([['p1', 'picioarele depărtate cât umerii'], ['p2', 'genunchii îndoiți'], ['p3', 'greutatea pe partea din față a tălpii'], ['p4', 'spatele ușor aplecat, privirea înainte'], ['p5', 'brațele pregătite, în fața corpului']], 70, { m: 21, bg: '#e0f2fe' }, 62);
const TREI = [
  { k: 'ina', e: '🧍', l: 'înaltă', m: 110, x: 130, y: 170 },
  { k: 'med', e: '🧍', l: 'medie', m: 90, x: 312, y: 185 },
  { k: 'joa', e: '🧍', l: 'joasă', m: 70, x: 494, y: 200 },
  et('gen', 'cu cât îndoim genunchii mai mult, cu atât poziția e mai joasă', 312, 340, '#fef3c7', 18),
];
const RITM = [
  et('vit', 'alergare de viteză: cât pot de repede', 312, 80, '#fecaca', 21),
  et('tem', 'schimbarea tempoului: încet → repede → încet', 312, 170, '#fed7aa', 21),
  et('rit', 'variații de ritm: pași mari, pași mici, pași repezi', 312, 260, '#fef3c7', 21),
];
const LATERAL = [
  { k: 'om', e: '🧍', m: 80, x: 312, y: 200 },
  { k: 'st', w: '⬅️', m: 50, x: 190, y: 200 }, { k: 'dr', w: '➡️', m: 50, x: 434, y: 200 },
  { k: 'ob1', w: '↖️', m: 44, x: 220, y: 110 }, { k: 'ob2', w: '↗️', m: 44, x: 404, y: 110 },
  et('lat', 'lateral: într-o parte, fără să ne întoarcem', 312, 320, '#dbeafe', 20),
];
const DIRECTIA = coloanaCuv([['d1', '1. alerg drept'], ['d2', '2. frânez pe piciorul din exterior'], ['d3', '3. împing puternic în noua direcție']], 110, { m: 22, bg: '#dcfce7' }, 80);
const SARITURI = [
  { k: 'unu', e: '🦵', l: 'pe un picior, din alergare', m: 80, x: 170, y: 160 },
  { k: 'doua', e: '🦘', l: 'pe ambele picioare', m: 80, x: 454, y: 160 },
  et('ate', 'aterizăm moale: vârfuri, genunchi îndoiți', 312, 310, '#e0f2fe', 21),
];

export const PASI = [
  // Poziția fundamentală
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător de minibaschet se mișcă mult și fără minge. Azi învățăm poziția fundamentală și cum alergăm, ne deplasăm și sărim în teren.' },
  { c: 'B', poza: 'arata', t: 'Poziția fundamentală este poziția de pornire a jucătorului: din ea poate pleca în orice direcție. Picioarele stau depărtate cât umerii, genunchii sunt îndoiți, iar greutatea e pe partea din față a tălpii.', s: { obiecte: cu(POZITIA, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Spatele e ușor aplecat, privirea e înainte, spre joc, iar brațele sunt pregătite, în fața corpului. Nu stăm pe călcâie, ca să putem porni repede.', s: { obiecte: cu(POZITIA, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'În poziția fundamentală, cum sunt genunchii?', var: ['îndoiți', 'întinși, țepeni', 'lipiți unul de altul'], corect: 'îndoiți', bine: 'Corect! Genunchii îndoiți ne lasă să pornim repede.', rau: 'În poziția fundamentală, genunchii sunt îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Poziția poate fi înaltă, medie sau joasă. Cu cât îndoim genunchii mai mult, cu atât poziția e mai joasă. Cea joasă e bună în apărare, cea înaltă când ne pregătim să primim mingea sus.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Unde stă greutatea corpului în poziția fundamentală?', var: ['pe partea din față a tălpii', 'pe călcâie', 'pe un singur picior'], corect: 'pe partea din față a tălpii', bine: 'Bravo! Așa pornim repede în orice direcție.', rau: 'Greutatea stă pe partea din față a tălpii, nu pe călcâie.' } },

  // Alergăm cu ritm
  { cap: 1, c: 'B', poza: 'arata', t: 'În teren nu alergăm mereu la fel. Alergarea de viteză este cât putem de repede, pe distanțe scurte. Schimbarea tempoului înseamnă să trecem de la încet la repede și înapoi.', s: { obiecte: cu(RITM, ['vit', 'tem'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Variațiile de ritm înseamnă să schimbăm felul pașilor: pași mari, pași mici, pași repezi. Așa adversarul nu ghicește ce urmează să facem.', s: { obiecte: cu(RITM, 'rit', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă alerg încet și apoi pornesc brusc repede, scap de adversar!' },
  { c: 'B', q: { text: 'Treci de la alergare încetă la alergare repede. Ce faci?', var: ['schimb tempoul', 'stau în poziția joasă', 'sar pe ambele picioare'], corect: 'schimb tempoul', bine: 'Corect! Schimbarea tempoului îl surprinde pe adversar.', rau: 'Trecerea de la încet la repede se numește schimbarea tempoului.' } },

  // Lateral, oblic și schimbăm direcția
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne deplasăm și lateral, adică într-o parte, cu fața tot spre joc. Sau oblic, adică pe diagonală, înainte și într-o parte.', s: { obiecte: LATERAL } },
  { c: 'B', poza: 'arata', t: 'Ca să schimbăm direcția din alergare: alergăm drept, frânăm pe piciorul din exterior, cu genunchiul îndoit, apoi împingem puternic în noua direcție.', s: { obiecte: DIRECTIA } },
  { c: 'B', q: { text: 'Ce înseamnă să te deplasezi oblic?', var: ['pe diagonală', 'înapoi, cu spatele', 'pe loc, fără să te miști'], corect: 'pe diagonală', bine: 'Corect! Oblic înseamnă pe diagonală.', rau: 'Deplasarea oblică se face pe diagonală, înainte și într-o parte.' } },
  { c: 'B', q: { text: 'Cum schimbi direcția din alergare?', var: ['frânez pe un picior și împing în noua direcție', 'mă opresc și mă așez', 'închid ochii și mă întorc'], corect: 'frânez pe un picior și împing în noua direcție', bine: 'Bravo! Frânare, apoi împingere puternică.', rau: 'Frânăm pe piciorul din exterior, apoi împingem în noua direcție.' } },

  // Săriturile
  { cap: 3, c: 'B', poza: 'arata', t: 'În minibaschet sărim pe un picior, din alergare, de exemplu la aruncarea la coș din alergare. Și sărim pe ambele picioare, de pe loc, de exemplu după mingea care sare de la panou.', s: { obiecte: SARITURI } },
  { c: 'B', poza: 'arata', t: 'După orice săritură aterizăm moale: întâi pe vârfuri, cu genunchii îndoiți. Și ne uităm în jur înainte să sărim, ca să nu ne lovim de un coleg.', s: { obiecte: cu(SARITURI, 'ate', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem înainte să sărim după minge?', var: ['ne uităm să nu fie un coleg prea aproape', 'închidem ochii', 'împingem colegul de lângă noi'], corect: 'ne uităm să nu fie un coleg prea aproape', bine: 'Corect! Așa nu ne lovim unul de altul.', rau: 'Ne uităm în jur, ca să nu ne lovim de un coleg.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte poziția fundamentală și deplasările.', s: { obiecte: [], card: { titlu: '⭐ Poziția și deplasările', randuri: ['Picioarele cât umerii, genunchii îndoiți', 'Greutatea pe partea din față a tălpii', 'Poziția: înaltă, medie sau joasă', 'Schimbăm tempoul, ritmul și direcția', 'Sărim pe un picior sau pe două; aterizăm moale'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Poziția fundamentală: picioarele cât umerii, genunchii îndoiți, greutatea pe partea din față a tălpii, privirea înainte. Schimbăm tempoul, ritmul și direcția ca să scăpăm de adversar.' });
  return [
    e('În poziția fundamentală, picioarele sunt depărtate cât...', null, 'umerii', ['o palmă', 'tot terenul']),
    e('Poziția cu genunchii foarte îndoiți se numește...', null, 'joasă', ['înaltă', 'de odihnă']),
    e('Să treci de la încet la repede înseamnă să schimbi...', null, 'tempoul', ['mingea', 'echipa']),
    e('Deplasarea într-o parte, cu fața spre joc, este deplasarea...', null, 'laterală', ['cu spatele', 'pe loc']),
    e('La aruncarea din alergare sărim pe...', null, 'un picior', ['ambele mâini', 'genunchi']),
    e('În poziția fundamentală privim...', null, 'înainte, spre joc', ['în jos, la pantofi', 'în tavan']),
  ];
}
