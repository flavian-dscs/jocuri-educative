// Educație nutrițională (opțional), clasa a II-a: Jurnalul alimentar și regulile mele de masă. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-jurnalul-alimentar', titlu: 'Jurnalul alimentar și regulile mele de masă', icon: '📔', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-jurnalul-alimentar'] };
export const CAPITOLE = ['Pornim', 'Jurnalul', 'Orele de masă', 'Hidratarea', 'Regulile mele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const JURNAL = coloanaCuv([
  ['j1', '7:30 🌅 lapte, pâine cu brânză, măr'],
  ['j2', '10:30 🍎 o pară'],
  ['j3', '13:30 ☀️ supă, pește, orez, salată'],
  ['j4', '16:30 🥛 iaurt'],
  ['j5', '19:00 🌙 omletă cu legume'],
  ['j6', '💧💧💧💧💧 pahare de apă'],
], 50, { bg: '#ffffff', c: '#333', m: 21 }, 54);
const REGULI = coloanaCuv([['r1', '🧼 mă spăl pe mâini'], ['r2', '🐢 mănânc încet, mestec bine'], ['r3', '📵 fără ecrane la masă'], ['r4', '🙂 mă opresc când m-am săturat']], 80, { bg: '#bbf7d0', m: 24 }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi îți arăt cum să ții un jurnal alimentar și cum să-ți alegi regulile tale de masă.', s: { obiecte: [{ k: 'jurnal', e: '📔', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un jurnal? Ca un caiet cu secrete?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape! Este un caiet în care scrii sau desenezi ce mănânci și ce bei în fiecare zi.', s: { obiecte: [{ k: 'jurnal', e: '📔', x: 230, y: 150, m: 110 }, { k: 'creion', e: '✏️', x: 420, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare masă notezi ora și ce ai mâncat. Iar pentru fiecare pahar de apă desenezi o picătură.', s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Seara, te uiți în jurnal: ai mâncat legume și fructe? Ai băut destulă apă? Jurnalul nu e un test și nu primește note. Te ajută doar să te cunoști.', s: { obiecte: cu(JURNAL, ['j1', 'j3', 'j6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce scriem în jurnalul alimentar?', var: ['ce mâncăm, ce bem și la ce oră', 'ce desene animate am văzut', 'numele colegilor'], corect: 'ce mâncăm, ce bem și la ce oră', bine: 'Corect! Așa vedem cum arată o zi din farfuria noastră.', rau: 'În jurnalul alimentar notăm ce mâncăm, ce bem și la ce oră.' }, s: { obiecte: JURNAL } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Corpului îi plac mesele la ore regulate, adică aproape la aceleași ore în fiecare zi.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Așa, nu ne este prea foame și nu ronțăim mereu câte ceva între mese.', s: { obiecte: cu(JURNAL, ['j1', 'j3', 'j5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mi se face foame între mese?' },
  { c: 'B', poza: 'arata', t: 'Atunci iei o gustare mică și sănătoasă: un fruct, un iaurt sau un morcov.', s: { obiecte: rand([['fruct', '🍐', 'un fruct'], ['iaurt', '🥛', 'un iaurt'], ['morcov', '🥕', 'un morcov']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum e bine să luăm mesele?', var: ['la ore regulate', 'oricând, tot timpul', 'doar seara, târziu'], corect: 'la ore regulate', bine: 'Bravo! Corpul se obișnuiește și se simte bine.', rau: 'E bine să mâncăm la ore regulate, cam la aceleași ore în fiecare zi.' }, s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hidratarea înseamnă să bem destulă apă. Bem de mai multe ori pe zi, mai ales după joacă și când e cald.', s: { obiecte: rand([['apa', '💧', 'apă'], ['joaca', '⚽', 'după joacă'], ['soare', '☀️', 'când e cald']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când ți-e sete, corpul îți cere apă. Nu aștepta prea mult: ia sticla și bea câteva înghițituri.', s: { obiecte: [{ k: 'sticla', e: '🚰', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Când bem mai multă apă?', var: ['după joacă și când e cald', 'niciodată', 'doar la cină'], corect: 'după joacă și când e cald', bine: 'Corect! Atunci corpul pierde multă apă prin transpirație.', rau: 'După joacă și când e cald, corpul are nevoie de mai multă apă.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare copil își poate alege regulile lui de masă. Iată câteva idei: mă spăl pe mâini înainte de masă și mănânc încet.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }).slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'La masă nu mă uit la telefon sau la televizor. Și mă opresc când m-am săturat. Corpul știe să-mi spună.', s: { obiecte: cu(REGULI, ['r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o regulă bună de masă?', var: ['mănânc încet și mestec bine', 'mănânc în fața televizorului', 'înghit fără să mestec'], corect: 'mănânc încet și mestec bine', bine: 'Perfect! Așa burtica digeră ușor.', rau: 'O regulă bună: mănânc încet și mestec bine, fără ecrane.' }, s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Activitate: ține un jurnal alimentar timp de trei zile. Desenează ce mănânci și colorează câte o picătură pentru fiecare pahar de apă.', s: { obiecte: [et('z', 'ziua 1 · ziua 2 · ziua 3', 312, 110, '#ffffff', 28), et('p', '💧💧💧💧💧', 312, 220, '#bfdbfe', 36)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi fac jurnalul cu un măr desenat pe copertă!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile tale de masă!', s: { obiecte: [], card: { titlu: '⭐ Jurnalul și regulile mele', randuri: ['Notez ce mănânc, ce beau și ora', 'Mănânc la ore regulate', 'Beau apă des, mai ales după joacă', 'Mănânc încet, fără ecrane', 'Mă opresc când m-am săturat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'În jurnal notăm ce mâncăm și bem. Mâncăm la ore regulate, încet, și bem apă des.' });
  return [
    e('📔 În jurnalul alimentar notăm...', 'ce mâncăm și ce bem', ['ce jucării avem', 'vremea de afară']),
    e('Mesele e bine să fie la ore...', 'regulate', ['întâmplătoare', 'foarte târzii']),
    e('🍐 O gustare bună între mese este...', 'un fruct', ['o pungă de chipsuri', 'un suc carbogazos']),
    e('💧 Hidratarea înseamnă să bem destulă...', 'apă', ['limonadă cu zahăr', 'băutură energizantă']),
    e('Bem mai multă apă...', 'după joacă', ['niciodată', 'doar în somn']),
    e('📵 La masă, telefonul...', 'stă deoparte', ['stă în farfurie', 'e pornit pe desene']),
    e('🐢 La masă mâncăm...', 'încet', ['în fugă', 'fără să mestecăm']),
    e('Ne oprim din mâncat când...', 'ne-am săturat', ['s-a terminat tot din oală', 'ne doare burta']),
    e('Jurnalul alimentar este...', 'un ajutor, nu un test', ['un test cu note', 'o pedeapsă']),
  ];
}
