// Educație pentru sănătate (opțional), clasa I: Microbii și bolile mâinilor murdare (boli cauzate de lipsa de igienă; importanța igienei în prevenirea îmbolnăvirilor). Profesor: Trusi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-boli-lipsa-igiena', titlu: 'Microbii și bolile mâinilor murdare', icon: '🦠', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-boli-lipsa-igiena'] };
export const CAPITOLE = ['Pornim', 'Microbii', 'Bolile mâinilor murdare', 'Ne apărăm', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });
const UNDE = coloanaCuv([['m', '🖐️ pe mâinile nespălate'], ['f', '🍏 pe fructele nespălate'], ['a', '💧 în apa murdară'], ['o', '🚪 pe clanțe și balustrade']], 70, { m: 24, bg: '#fecdd3' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum ne apără igiena de boli.' },
  { c: 'C', poza: 'gandeste', t: 'Am auzit de bolile mâinilor murdare. Ce sunt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, să vorbim despre microbi. Sunt ființe foarte mici, pe care le vedem doar la microscop. Cei mai mulți nu ne fac rău, dar unii ne pot îmbolnăvi.', s: r([['m', '🦠', 'microbi'], ['s', '🔬', 'microscop']], 110) },
  { c: 'B', poza: 'arata', t: 'Microbii care îmbolnăvesc stau pe mâinile nespălate, pe fructele nespălate, în apa murdară și pe lucrurile atinse de multă lume.', s: { obiecte: UNDE } },
  { c: 'B', poza: 'arata', t: 'Ei intră în corp când ducem mâna murdară la gură sau când mâncăm ceva nespălat.', s: r([['m', '🖐️', 'mână murdară'], ['g', '👄', 'gură']], 110) },
  { c: 'B', q: { text: 'Cum ajung microbii în corp?', var: ['când mâncăm cu mâinile nespălate', 'când citim o carte', 'când ne uităm pe fereastră'], corect: 'când mâncăm cu mâinile nespălate', bine: 'Bravo! De aceea ne spălăm pe mâini înainte de masă.', rau: 'Microbii intră în corp mai ales pe gură, când mâncăm cu mâinile nespălate.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele boli vin chiar din lipsa de igienă. Una este diareea: ne doare burta și mergem des la toaletă.', s: r([['b', '😣', 'diareea'], ['t', '🚽', '']], 100) },
  { c: 'B', poza: 'arata', t: 'Alta este hepatita, o boală a ficatului. Un fel de hepatită se ia de la mâinile murdare și de la apa necurată. De aceea i se spune boala mâinilor murdare.', s: { obiecte: [{ k: 'h', w: 'hepatita – boala mâinilor murdare', box: true, bg: '#fde68a', m: 26, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Paraziții, adică niște viermișori, pot ajunge în burtă de pe mâinile murdare, din pământ sau de pe legumele nespălate. Se iau și când ne roadem unghiile.', s: r([['p', '🪱', 'paraziți'], ['l', '🥕', 'nespălate'], ['u', '💅', 'unghii roase']], 85) },
  { c: 'B', q: { text: 'De ce i se spune hepatitei boala mâinilor murdare?', var: ['pentru că se poate lua de la mâinile nespălate', 'pentru că ne murdărim pe mâini', 'pentru că doar mâinile se îmbolnăvesc'], corect: 'pentru că se poate lua de la mâinile nespălate', bine: 'Corect! Mâinile curate ne apără de ea.', rau: 'Hepatita este o boală a ficatului. Un fel de hepatită se ia de la mâinile nespălate.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Există și boli mai grele, cum este tuberculoza. Ea se ia prin aer, de la tusea unui om bolnav. Aerul curat din cameră și tusea în cot ne ajută să ne ferim.', s: r([['f', '🪟', 'aer curat'], ['t', '🤧', 'tusea în cot']], 100) },
  { c: 'B', poza: 'arata', t: 'Alte boli grele se pot lua de pe ace sau seringi folosite. Dacă găsești pe jos un ac sau o seringă, nu le atinge! Spune imediat unui adult.', s: r([['s', '💉', 'nu ating'], ['a', '🧑‍🏫', 'spun unui adult']], 100) },
  { c: 'B', q: { text: 'Găsești pe jos o seringă. Ce faci?', var: ['nu o ating și spun unui adult', 'o iau să mă joc', 'o arunc singur la coș'], corect: 'nu o ating și spun unui adult', bine: 'Perfect! Un adult știe cum să o strângă fără pericol.', rau: 'O seringă găsită poate fi periculoasă, chiar și când o arunci. Nu o atingem și spunem unui adult.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cum ne apărăm de toate acestea?' },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini cu apă și săpun: înainte de masă, după toaletă și după joacă.', s: r([['s', '🧼', 'apă și săpun'], ['m', '🍽️', 'înainte de masă'], ['t', '🚽', 'după toaletă']], 85) },
  { c: 'B', poza: 'arata', t: 'Spălăm fructele și legumele înainte să le mâncăm. Bem doar apă bună de băut, niciodată din bălți sau din râu.', s: r([['f', '🍎', 'spălate'], ['a', '🚰', 'apă bună de băut'], ['b', '🏞️', 'nu din râu']], 85) },
  { c: 'B', poza: 'arata', t: 'Folosim doar periuța, prosopul și paharul nostru. Nu ne roadem unghiile și aerisim des camera.', s: r([['p', '🪥', 'a mea'], ['h', '🥛', 'paharul meu'], ['f', '🪟', 'aerisim']], 85) },
  { c: 'B', q: { text: 'Ce facem cu merele înainte să le mâncăm?', var: ['le spălăm', 'le ștergem de haine', 'nimic'], corect: 'le spălăm', bine: 'Bravo! Apa îndepărtează murdăria și microbii de pe coajă.', rau: 'Pe coaja fructelor pot fi microbi. Înainte să le mâncăm, le spălăm cu apă.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: alege un fruct de acasă. Spală-l singur sub apa de la robinet, frecându-l ușor cu degetele. Apoi spală-te pe mâini și mănâncă-l cu poftă!', s: r([['p', '🍐', ''], ['a', '🚰', ''], ['s', '🧼', '']], 100) },
  { c: 'C', poza: 'bucuros', t: 'Am spălat o pară și mi-am spălat și mâinile. Ce bună a fost!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: igiena te apără de boli!', s: { obiecte: [], card: { titlu: '⭐ Igiena mă apără', randuri: ['Mâini curate – înainte de masă și după toaletă', 'Fructe și legume spălate', 'Apă bună de băut', 'Nu ating ace sau seringi găsite'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mâini spălate, fructe spălate, apă bună de băut și obiecte de igienă doar ale mele mă apără de boli.' });
  return [
    e('🦠 Microbii se văd...', 'doar la microscop', ['cu ochiul liber', 'cu ochelarii de soare']),
    e('Diareea poate veni de la...', 'mâncatul cu mâinile murdare', ['spălatul pe mâini', 'somn']),
    e('Hepatita este o boală a...', 'ficatului', ['părului', 'unghiilor']),
    e('🪱 Paraziții se pot lua când...', 'ne roadem unghiile murdare', ['ne spălăm pe mâini', 'citim']),
    e('🍎 Fructele le mâncăm...', 'spălate', ['nespălate', 'luate de pe jos']),
    e('Apa din bălți...', 'nu se bea', ['e bună de băut', 'e cea mai curată']),
    e('Tuberculoza se ia...', 'prin aer, de la tusea unui bolnav', ['din cărți', 'de la soare']),
    e('💉 Un ac găsit pe jos...', 'nu îl ating și chem un adult', ['îl iau acasă', 'mă joc cu el']),
    e('🥛 Paharul meu îl folosesc...', 'doar eu', ['cu toți colegii', 'cu oricine']),
  ];
}
