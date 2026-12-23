// Minihandbal (opțional), clasa a III-a: driblingul – simplu (o singură bătaie a mingii în sol, de pe loc) și
// multiplu (bătăi repetate, din alergare, cu mâna îndemânatică); cum împingem mingea cu degetele, privirea înainte;
// după ce prindem mingea din dribling, nu mai driblăm din nou (pasăm sau aruncăm). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-driblingul', titlu: 'Driblingul simplu și multiplu', icon: '🏀', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-driblingul'] };
export const CAPITOLE = ['Pornim', 'Cum driblăm', 'Driblingul simplu', 'Driblingul multiplu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['simplu', '⬇️', 'dribling simplu'], ['multiplu', '🔁', 'dribling multiplu']], 170, { m: 100 });
const TEHNICA = coloanaCuv([['t1', 'împing mingea în jos cu degetele, nu o lovesc'], ['t2', 'mingea sare până la brâu'], ['t3', 'genunchii îndoiți, corpul puțin aplecat'], ['t4', 'privirea înainte, la joc']], 90, { m: 20, bg: '#bbf7d0' }, 75);
const SIMPLU = [
  et('s1', '1. împing mingea o dată în sol', 312, 100, '#fde68a', 20),
  et('s2', '2. o prind cu ambele mâini', 312, 170, '#bfdbfe', 20),
  et('s3', '3. pasez sau arunc', 312, 240, '#bbf7d0', 20),
  { k: 'm', e: '🏐', m: 50, x: 312, y: 330 },
];
const MULTIPLU = [
  { k: 'cop', e: '🏃', m: 90, x: 140, y: 190 },
  { k: 'm1', e: '🏐', m: 32, x: 240, y: 260 }, { k: 'm2', e: '🏐', m: 32, x: 330, y: 260 }, { k: 'm3', e: '🏐', m: 32, x: 420, y: 260 },
  et('mana', 'cu mâna îndemânatică', 400, 110, '#fde68a', 20),
  et('lang', 'mingea pe lângă corp, puțin în față', 400, 340, '#eff6ff', 18),
];
const REGULA = [
  et('r1', 'am prins mingea din dribling?', 312, 110, '#fde68a', 21),
  et('r2', 'nu mai driblez din nou!', 312, 190, '#fecaca', 22),
  et('r3', 'pasez sau arunc la poartă', 312, 270, '#bbf7d0', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știm că, cu mingea în mână, avem voie la cel mult trei pași. Dar dacă vrem să înaintăm mai mult cu mingea? Atunci driblăm: batem mingea de sol în timp ce mergem.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În handbal, mingea ajunge mai repede la coleg prin pasă. Driblingul îl folosim când nu avem cui să pasăm sau când avem drum liber spre poartă.' },
  { c: 'B', q: { text: 'Ce e mai rapid în handbal ca să ducem mingea departe?', var: ['pasa', 'driblingul', 'mersul cu mingea în brațe'], corect: 'pasa', bine: 'Corect! Mingea zboară mai repede decât alergăm noi.', rau: 'Pasa e cea mai rapidă. Driblăm când nu avem cui pasa sau când avem drum liber.' } },

  // Cum driblăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea nu o lovim cu palma. O împingem în jos cu degetele răsfirate, din încheietura mâinii, iar când revine o însoțim cu mâna și o împingem din nou.', s: { obiecte: cu(TEHNICA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea sare cam până la brâu. Stăm cu genunchii puțin îndoiți și corpul puțin aplecat. Iar privirea nu stă în jos, pe minge, ci înainte: la colegi, la adversari, la poartă.', s: { obiecte: cu(TEHNICA, ['t2', 't3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce împingem mingea la dribling?', var: ['cu degetele răsfirate', 'cu pumnul strâns', 'cu mijlocul palmei, lovind-o'], corect: 'cu degetele răsfirate', bine: 'Bravo! Degetele simt mingea și o controlează.', rau: 'Mingea o împingem cu degetele răsfirate, nu o lovim cu palma sau cu pumnul.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu mă uit la minge, n-o pierd?' },
  { c: 'B', poza: 'bucuros', t: 'La început te mai uiți puțin, e normal. Cu exercițiu, mâna învață singură mingea, iar ochii rămân liberi să vadă jocul. Așa știi când să pasezi.' },
  { c: 'B', q: { text: 'Unde privim în timp ce driblăm?', var: ['înainte, la joc', 'doar la minge', 'în tavan'], corect: 'înainte, la joc', bine: 'Corect! Așa vedem colegii liberi și poarta.', rau: 'Privim înainte, la joc, ca să vedem colegii, adversarii și poarta.' } },

  // Driblingul simplu
  { cap: 2, c: 'B', poza: 'arata', t: 'Driblingul simplu se face de pe loc: împingem mingea o singură dată în sol și o prindem apoi cu ambele mâini. După aceea, pasăm sau aruncăm.', s: { obiecte: SIMPLU } },
  { c: 'B', q: { text: 'Câte bătăi ale mingii în sol are driblingul simplu?', var: ['una singură', 'zece', 'câte vrem'], corect: 'una singură', bine: 'Corect! O bătaie, apoi o prindem cu ambele mâini.', rau: 'Driblingul simplu are o singură bătaie a mingii în sol.' } },

  // Driblingul multiplu
  { cap: 3, c: 'B', poza: 'arata', t: 'Driblingul multiplu se face din alergare: batem mingea de mai multe ori, una după alta, cu aceeași mână. Folosim mâna îndemânatică, adică mâna cu care ne descurcăm cel mai bine: dreapta pentru dreptaci, stânga pentru stângaci.', s: { obiecte: MULTIPLU } },
  { c: 'B', poza: 'arata', t: 'Când alergăm, mingea sare pe lângă corp, puțin în față, nu chiar în fața picioarelor, ca să nu ne împiedicăm de ea. Cu cât alergăm mai repede, cu atât o împingem mai în față.', s: { obiecte: cu(MULTIPLU, 'lang', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este mâna îndemânatică?', var: ['mâna cu care mă descurc cel mai bine', 'mâna cea mai mică', 'mâna care stă în buzunar'], corect: 'mâna cu care mă descurc cel mai bine', bine: 'Bravo! Pentru dreptaci e dreapta, pentru stângaci e stânga.', rau: 'Mâna îndemânatică e mâna cu care ne descurcăm cel mai bine.' } },
  { c: 'B', poza: 'arata', t: 'O regulă importantă: după ce am prins mingea cu ambele mâini la sfârșitul driblingului, nu mai avem voie să driblăm din nou. Acum pasăm sau aruncăm la poartă. Dacă driblăm din nou, este greșeală de dublu dribling și mingea trece la adversari.', s: { obiecte: REGULA } },
  { c: 'B', q: { text: 'Ai driblat și ai prins mingea cu ambele mâini. Ce faci acum?', var: ['pasez sau arunc la poartă', 'încep din nou să driblez', 'mă așez pe minge'], corect: 'pasez sau arunc la poartă', bine: 'Corect! Al doilea dribling ar fi greșeală.', rau: 'După ce prindem mingea din dribling, nu mai driblăm. Pasăm sau aruncăm.' }, s: { obiecte: cu(REGULA, 'r3', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum driblăm la minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Driblingul', randuri: ['Împingem mingea cu degetele, nu o lovim', 'Mingea sare până la brâu, privirea înainte', 'Simplu: o bătaie, de pe loc', 'Multiplu: mai multe bătăi, din alergare', 'După ce prindem mingea, nu mai driblăm din nou'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La dribling împingem mingea cu degetele, mingea sare până la brâu și privim înainte. Driblingul simplu are o singură bătaie, de pe loc; cel multiplu are mai multe, din alergare, cu mâna îndemânatică. După ce prindem mingea, nu mai driblăm din nou.' });
  return [
    e('La dribling, mingea sare până la...', null, 'brâu', ['tavan', 'gleznă']),
    e('Driblingul simplu se face...', null, 'de pe loc, cu o bătaie', ['din alergare, cu zece bătăi', 'cu piciorul']),
    e('🔁 Driblingul multiplu se face...', 'Cum se face driblingul multiplu?', 'din alergare, cu mai multe bătăi', ['de pe loc, cu o bătaie', 'stând jos']),
    e('Pentru un dreptaci, mâna îndemânatică este...', null, 'dreapta', ['stânga']),
    e('După ce prindem mingea din dribling...', null, 'pasăm sau aruncăm', ['driblăm din nou', 'o ținem un minut']),
    e('În timp ce driblăm, privim...', null, 'înainte, la joc', ['numai mingea', 'în spate']),
  ];
}
