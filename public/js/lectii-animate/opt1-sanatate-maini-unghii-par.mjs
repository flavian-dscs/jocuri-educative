// Educație pentru sănătate (opțional), clasa I: Mâini, unghii și păr curate. Profesor: Trusi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-maini-unghii-par', titlu: 'Mâini, unghii și păr curate', icon: '🧼', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-maini-unghii-par'] };
export const CAPITOLE = ['Pornim', 'Mâinile', 'Unghiile', 'Părul', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });
const CAND = coloanaCuv([['m', '🍽️ înainte de masă'], ['t', '🚽 după toaletă'], ['j', '🌳 după joaca afară'], ['a', '🐈 după ce mângâi un animal'], ['c', '🏠 când vin acasă']], 60, { m: 24, bg: '#bfdbfe' }, 60);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Mâinile noastre ating multe lucruri într-o zi. Azi învățăm să ținem curate mâinile, unghiile și părul.', s: r([['m', '🙌', '']], 140) },
  { c: 'C', poza: 'gandeste', t: 'Mâinile mele par curate. Tot trebuie să le spăl?' },
  { c: 'B', poza: 'arata', t: 'Da! Pe mâini stau microbi, ființe atât de mici încât nu le vedem. Unii ne pot îmbolnăvi. Apa și săpunul îi îndepărtează.', s: r([['mi', '🦠', 'microbi'], ['s', '🧼', 'săpun'], ['a', '💧', 'apă']]) },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini înainte de masă, după toaletă, după joaca afară, după ce mângâiem un animal și când venim acasă.', s: { obiecte: CAND } },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini?', var: ['înainte de masă', 'doar duminica', 'numai când sunt pătate'], corect: 'înainte de masă', bine: 'Bravo! Înainte de masă, mâinile trebuie să fie curate.', rau: 'Microbii nu se văd, așa că ne spălăm des: mereu înainte de masă și după toaletă.' }, s: { obiecte: CAND } },
  { c: 'B', poza: 'arata', t: 'Iată cum: udăm mâinile și punem săpun. Frecăm palmele, dosul mâinilor, printre degete și unghiile.', s: r([['u', '💧', 'udăm'], ['s', '🧼', 'săpun'], ['f', '👐', 'frecăm'], ['d', '🖐️', 'printre degete']], 75) },
  { c: 'B', poza: 'arata', t: 'Frecăm cam cât cântăm de două ori „La mulți ani”. Apoi clătim bine și ne ștergem cu prosopul nostru.', s: r([['c', '🎵', 'de două ori'], ['a', '🚿', 'clătim'], ['p', '🧺', 'ne ștergem']], 85) },
  { c: 'B', q: { text: 'Cu ce ne spălăm pe mâini?', var: ['cu apă și săpun', 'doar cu apă rece, o clipă', 'cu un șervețel uscat'], corect: 'cu apă și săpun', bine: 'Corect! Apa și săpunul îndepărtează microbii.', rau: 'Doar apa sau un șervețel nu ajung. Microbii pleacă de pe mâini cu apă și săpun.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și unghiile? Sub ele se ascunde murdăria?' },
  { c: 'B', poza: 'arata', t: 'Exact! Sub unghiile lungi se strâng murdăria și microbii. De aceea, unghiile le ținem scurte și curate. Un adult te ajută să le tai.', s: r([['u', '💅', 'scurte și curate'], ['f', '✂️', 'cu un adult']], 100) },
  { c: 'B', poza: 'arata', t: 'Nu ne roadem unghiile și nu băgăm degetele în gură. Altfel, microbii de pe mâini ajung direct în corp.', s: { obiecte: [{ k: 'gura', e: '👄', x: 312, y: 160, m: 110, tai: true }] } },
  { c: 'B', q: { text: 'Cum sunt unghiile îngrijite?', var: ['scurte și curate', 'lungi și murdare', 'roase'], corect: 'scurte și curate', bine: 'Bravo! Sub unghiile scurte nu se adună murdăria.', rau: 'Sub unghiile lungi se strâng microbi, iar roasul îi duce în gură. Unghiile îngrijite sunt scurte și curate.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și părul are nevoie de grijă. Îl spălăm regulat cu apă călduță și șampon, apoi îl clătim bine.', s: r([['d', '🚿', 'apă călduță'], ['s', '🧴', 'șampon']], 100) },
  { c: 'B', poza: 'arata', t: 'Îl pieptănăm în fiecare zi, cu pieptenele nostru. Pieptenele, peria de păr și căciula nu le împrumutăm.', s: r([['p', '💇', 'pieptenele meu'], ['c', '🧢', 'căciula mea']], 100) },
  { c: 'B', poza: 'arata', t: 'Uneori, în păr apar niște gâze mici, numite păduchi. Ei trec de la un cap la altul. Nu e o rușine: spui unui adult, iar părul se tratează.' },
  { c: 'B', q: { text: 'De ce nu împrumutăm pieptenele?', var: ['ca să nu trecem microbii sau păduchii', 'pentru că e scump', 'pentru că e prea frumos'], corect: 'ca să nu trecem microbii sau păduchii', bine: 'Corect! Fiecare își folosește pieptenele lui.', rau: 'Pieptenele poate duce microbii și păduchii de la un copil la altul. De aceea nu îl împrumutăm.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: roagă un adult să-ți facă puncte mici pe palme cu o carioca lavabilă. Ele sunt „microbii”. Spală-te ca la carte și vezi dacă au dispărut toate, chiar și dintre degete!', s: r([['c', '🖍️', 'puncte'], ['s', '🧼', 'spălăm'], ['v', '✨', 'au dispărut?']], 85) },
  { c: 'C', poza: 'bucuros', t: 'Am frecat bine și printre degete! Toate punctele au dispărut.' },
  { c: 'B', q: { text: 'Ce faci după ce ai mângâiat o pisică?', var: ['mă spăl pe mâini', 'mănânc imediat', 'îmi duc degetele la gură'], corect: 'mă spăl pe mâini', bine: 'Bravo! După animale, ne spălăm mereu pe mâini.', rau: 'Pe blana animalelor pot fi microbi. După ce le mângâiem, ne spălăm pe mâini.' }, s: r([['p', '🐈', ''], ['s', '🧼', '']], 100) },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ai grijă de mâini, de unghii și de păr!', s: { obiecte: [], card: { titlu: '⭐ Mâini, unghii, păr', randuri: ['Mâini: apă și săpun, des', 'Unghii scurte și curate, nu le rod', 'Păr spălat și pieptănat', 'Pieptenele și prosopul – doar ale mele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mâini spălate cu apă și săpun, unghii scurte și curate, păr spălat și pieptănat cu pieptenele tău.' });
  return [
    e('🧼 Microbii de pe mâini îi îndepărtăm cu...', 'apă și săpun', ['un șervețel uscat', 'suflat']),
    e('Ne spălăm pe mâini...', 'după toaletă', ['doar dimineața', 'o dată pe săptămână']),
    e('💅 Unghiile le ținem...', 'scurte și curate', ['lungi', 'pictate cu carioca']),
    e('✂️ Unghiile le tăiem...', 'cu ajutorul unui adult', ['cu dinții', 'cu foarfeca mare, singuri']),
    e('🧴 Părul îl spălăm cu...', 'apă și șampon', ['suc', 'apă cu nisip']),
    e('💇 Pieptenele este...', 'doar al meu', ['al întregii clase', 'al colegului de bancă']),
    e('Păduchii...', 'trec de la un cap la altul', ['sunt un fel de șampon', 'ne fac părul mai lung']),
    e('Când ne spălăm, frecăm și...', 'printre degete', ['doar cotul', 'doar ceasul']),
    e('🍽️ Înainte de masă...', 'mă spăl pe mâini', ['mă joc în nisip', 'mângâi câinele']),
  ];
}
