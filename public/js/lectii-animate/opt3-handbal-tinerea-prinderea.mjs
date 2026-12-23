// Minihandbal (opțional), clasa a III-a: școala mingii – ținerea mingii cu două mâini și cu o mână, prin apucare
// (mingea în degete, nu în palmă), prinderea mingii de pe loc (palmele ca o pâlnie, coatele amortizează),
// din săritură și din lateral. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-tinerea-prinderea', titlu: 'Ținerea și prinderea mingii', icon: '🤲', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-tinerea-si-prinderea-mingii'] };
export const CAPITOLE = ['Pornim', 'Ținem mingea', 'Prindem de pe loc', 'Din săritură și din lateral', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['doua', '🙌', 'cu două mâini'], ['una', '✋', 'cu o mână'], ['prind', '🤲', 'prinderea']], 170, { m: 90 });
const TINERE = [
  { k: 'doua', e: '🙌', m: 90, x: 160, y: 150, l: 'două mâini: lateral pe minge' },
  { k: 'una', e: '✋', m: 90, x: 464, y: 150, l: 'o mână: apucată de sus, cu degetele răsfirate' },
  et('deg', 'mingea stă în degete, nu în palmă', 312, 320, '#bbf7d0', 20),
];
const PALNIE = coloanaCuv([['f1', 'brațele întinse spre minge'], ['f2', 'degetele răsfirate, palmele ca o pâlnie'], ['f3', 'coatele se îndoaie și trag mingea spre piept']], 110, { m: 21, bg: '#bfdbfe' }, 85);
const SARITURA = [
  et('s1', 'privesc mingea', 140, 110, '#fde68a', 20),
  et('s2', 'sar și o prind sus', 312, 110, '#bfdbfe', 20),
  et('s3', 'aterizez pe ambele picioare', 484, 110, '#bbf7d0', 20),
  { k: 'cop', e: '🤾', m: 110, x: 312, y: 260 },
];
const LATERAL = [
  { k: 'cop', e: '🧍', m: 90, x: 400, y: 200 },
  { k: 'minge', e: '🏐', m: 46, x: 140, y: 170 },
  { k: 'drum', w: '➝', c: '#ffffff', m: 50, x: 260, y: 175 },
  et('l1', 'mă întorc puțin spre minge', 312, 330, '#fde68a', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La minihandbal, mingea trece din mână în mână. Ca să nu o scăpăm, învățăm școala mingii: cum o ținem și cum o prindem.', s: { obiecte: START } },

  // Ținem mingea
  { cap: 1, c: 'B', poza: 'arata', t: 'Ținem mingea cu două mâini, așezate lateral pe minge, cu degetele răsfirate. Mingea stă pe degete și pe partea de sus a palmei, nu lipită de mijlocul palmei. Așa o putem controla bine.', s: { obiecte: cu(TINERE, ['doua', 'deg'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea de minihandbal e mică, așa că o putem ține și cu o singură mână, prin apucare. Răsfirăm degetele larg și apucăm mingea, ca o gheară blândă. Așa ne pregătim pentru pasă și pentru aruncarea la poartă.', s: { obiecte: cu(TINERE, 'una', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ținem bine mingea?', var: ['pe degetele răsfirate', 'lipită de mijlocul palmei', 'cu degetele strânse'], corect: 'pe degetele răsfirate', bine: 'Corect! Degetele răsfirate cuprind mingea ca un coș.', rau: 'Mingea stă pe degetele răsfirate, nu lipită de mijlocul palmei.' } },
  { c: 'C', poza: 'gandeste', t: 'Și pot să țin mingea cât vreau în mână?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar. În handbal ținem mingea în mână cel mult trei secunde. Apoi o pasăm, o driblăm sau aruncăm la poartă. Așa jocul rămâne viu.' },
  { c: 'B', q: { text: 'Cât timp putem ține mingea în mână, fără să facem nimic?', var: ['cel mult trei secunde', 'un minut întreg', 'cât vrem noi'], corect: 'cel mult trei secunde', bine: 'Bravo! Apoi pasăm, driblăm sau aruncăm.', rau: 'Ținem mingea cel mult trei secunde, apoi o pasăm, o driblăm sau aruncăm.' } },

  // Prindem de pe loc
  { cap: 2, c: 'B', poza: 'arata', t: 'Prinderea de pe loc: stăm în poziția fundamentală și privim mingea până ajunge în mâini. Întindem brațele spre ea. Degetele sunt răsfirate, iar degetele mari și arătătoarele aproape se ating, ca o pâlnie în spatele mingii.', s: { obiecte: cu(PALNIE, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când mingea atinge degetele, coatele se îndoaie și trag mingea spre piept. Aceasta se numește amortizare: mingea se oprește încet, nu ne lovește degetele și nu sare din mâini.', s: { obiecte: cu(PALNIE, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce fac coatele când mingea ajunge în palme?', var: ['se îndoaie și trag mingea spre piept', 'rămân țepene și împing mingea', 'se lipesc de spate'], corect: 'se îndoaie și trag mingea spre piept', bine: 'Corect! Așa amortizăm mingea.', rau: 'Coatele se îndoaie și trag mingea spre piept. Așa o amortizăm.' } },
  { c: 'B', q: { text: 'Unde privim când vine mingea spre noi?', var: ['la minge, până ajunge în mâini', 'la tribună', 'în pământ'], corect: 'la minge, până ajunge în mâini', bine: 'Bravo! Ochii urmăresc mingea până la capăt.', rau: 'Privim mingea până ajunge în mâini. Dacă ne uităm în altă parte, o scăpăm.' } },

  // Din săritură și din lateral
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă mingea vine sus, o prindem din săritură. Privim mingea, sărim, o prindem cu ambele mâini în punctul cel mai înalt și aterizăm pe ambele picioare, cu genunchii îndoiți.', s: { obiecte: SARITURA } },
  { c: 'B', q: { text: 'Cum aterizăm după ce prindem mingea din săritură?', var: ['pe ambele picioare, cu genunchii îndoiți', 'pe un genunchi', 'pe călcâie, cu picioarele țepene'], corect: 'pe ambele picioare, cu genunchii îndoiți', bine: 'Corect! Aterizarea pe ambele picioare ne ține în echilibru.', rau: 'După prinderea din săritură aterizăm pe ambele picioare, cu genunchii îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Uneori mingea vine din lateral, din stânga sau din dreapta. Ne întoarcem trunchiul și privirea spre minge, întindem brațele în partea aceea și o prindem tot cu palmele ca o pâlnie, apoi o aducem în fața pieptului.', s: { obiecte: LATERAL } },
  { c: 'B', q: { text: 'Mingea vine din dreapta ta. Ce faci?', var: ['mă întorc puțin spre ea și întind brațele', 'stau cu spatele la ea', 'închid ochii'], corect: 'mă întorc puțin spre ea și întind brațele', bine: 'Bravo! Trunchiul și privirea merg spre minge.', rau: 'Ne întoarcem trunchiul și privirea spre minge și întindem brațele în partea aceea.' }, s: { obiecte: cu(LATERAL, 'l1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exersăm în perechi: întâi pase ușoare, de aproape, apoi de mai departe, apoi pase sus și din lateral. O minge scăpată nu e o problemă: o ridicăm și încercăm din nou.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ținem și cum prindem mingea.', s: { obiecte: [], card: { titlu: '⭐ Ținerea și prinderea mingii', randuri: ['Mingea stă pe degetele răsfirate', 'Cu o mână: o apucăm, cu degetele larg deschise', 'Prindem cu palmele ca o pâlnie', 'Coatele se îndoaie și amortizează', 'Privim mingea până ajunge în mâini'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ținem mingea pe degetele răsfirate, nu în mijlocul palmei. O prindem cu palmele ca o pâlnie și amortizăm îndoind coatele. Privim mingea până ajunge în mâini. Din săritură aterizăm pe ambele picioare.' });
  return [
    e('🤲 Mingea o ținem pe...', 'Pe ce ținem mingea?', 'degetele răsfirate', ['unghii', 'coate']),
    e('La prindere, palmele formează...', null, 'o pâlnie', ['un pumn', 'o linie dreaptă']),
    e('Amortizarea mingii se face îndoind...', null, 'coatele', ['urechile', 'gleznele']),
    e('Mingea vine sus. O prindem...', null, 'din săritură', ['cu piciorul', 'după ce cade pe jos']),
    e('Mingea o putem ține în mână cel mult...', null, '3 secunde', ['30 de secunde', '3 minute']),
    e('O minge scăpată la antrenament...', null, 'o ridicăm și încercăm din nou', ['o lovim cu piciorul', 'o ascundem']),
  ];
}
