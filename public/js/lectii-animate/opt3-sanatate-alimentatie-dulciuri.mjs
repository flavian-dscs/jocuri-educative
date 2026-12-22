// Educație pentru sănătate (opțional), clasa a III-a: Nu doar un fel de mâncare – efectele alimentației unilaterale și consecințele excesului de dulciuri. Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-alimentatie-dulciuri', titlu: 'Nu doar un fel de mâncare: alimentația unilaterală și excesul de dulciuri', icon: '🍭', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-alimentatie-unilaterala-dulciuri'] };
export const CAPITOLE = ['Pornim', 'Un singur fel', 'Prea multe dulciuri', 'Ce alegem', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const GRUPE = rand([['fr', '🍎', 'fructe'], ['le', '🥦', 'legume'], ['ce', '🍞', 'cereale'], ['la', '🥛', 'lactate'], ['pr', '🥚', 'ouă, carne, fasole']], 150, { m: 72 });
const UNUL = [{ k: 'cart', e: '🍟', x: 312, y: 120, m: 110 }, et('u1', 'doar cartofi prăjiți, zi de zi', 312, 260, '#fecdd3', 24)];
const LIPSESC = coloanaCuv([['l1', '🥕 lipsesc vitaminele'], ['l2', '💪 lipsesc proteinele pentru creștere'], ['l3', '🦴 lipsesc mineralele pentru oase']], 90, { m: 22, bg: '#bfdbfe' }, 80);
const EFECTE = coloanaCuv([['f1', '🦷 carii la dinți'], ['f2', '⚡ energie scurtă, apoi oboseală'], ['f3', '🍽️ nu mai avem poftă de masă'], ['f4', '🫀 corpul lucrează mai greu']], 70, { m: 22, bg: '#fecdd3' }, 70);
const ASCUNS = rand([['suc', '🧃', 'sucuri'], ['cer', '🥣', 'cereale cu zahăr'], ['iau', '🍦', 'iaurt cu zahăr'], ['bis', '🍪', 'biscuiți']], 150, { m: 80 });
const ALTERN = rand([['ma', '🍎', 'măr'], ['nu', '🥜', 'nuci'], ['ia', '🥛', 'iaurt simplu'], ['ap', '💧', 'apă']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre mâncare: de ce nu e bine să mâncăm mereu un singur fel și ce se întâmplă când mâncăm prea multe dulciuri.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi plac mult pastele. Aș mânca paste în fiecare zi, la fiecare masă!' },
  { c: 'B', poza: 'arata', t: 'Și mie îmi plac pastele! Dar corpul tău are nevoie de multe feluri de hrană. Fiecare grupă de alimente îi aduce altceva bun.', s: { obiecte: GRUPE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când mâncăm aproape mereu același fel de mâncare, spunem că avem o alimentație unilaterală. Adică hrana vine dintr-o singură parte.', s: { obiecte: UNUL, creta: ['!alimentație unilaterală'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Un singur aliment, oricât de gustos, nu are tot ce îi trebuie corpului. Dacă mâncăm doar un fel, corpului îi lipsesc vitamine, proteine sau minerale.', s: { obiecte: LIPSESC, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci corpul nu are tot ce îi trebuie ca să crească bine. Putem obosi mai ușor, ne putem îmbolnăvi mai des, iar mintea lucrează mai greu la școală.', s: { obiecte: rand([['ob', '🥱', 'oboseală'], ['bo', '🤧', 'răceli dese'], ['mi', '🧠', 'atenție slabă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce este alimentația unilaterală?', var: ['să mănânci mereu un singur fel', 'să mănânci de toate', 'să bei multă apă'], corect: 'să mănânci mereu un singur fel', bine: 'Corect! Unilateral înseamnă dintr-o singură parte.', rau: 'Când mâncăm de toate, alimentația e variată. Unilaterală e atunci când mâncăm mereu același fel.' }, s: { obiecte: UNUL } },
  { c: 'B', q: { text: 'De ce nu e bine să mâncăm doar un fel de mâncare?', var: ['corpului îi lipsesc unele substanțe', 'mâncarea se termină', 'nu se poate găti'], corect: 'corpului îi lipsesc unele substanțe', bine: 'Bravo! Niciun aliment nu are, singur, tot ce ne trebuie.', rau: 'Fiecare aliment are doar o parte din ce ne trebuie. Cu un singur fel, corpului îi lipsesc vitamine și minerale.' }, s: { obiecte: LIPSESC } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dulciurile? Ele sunt cele mai bune! De ce nu putem mânca dulciuri oricât?' },
  { c: 'B', poza: 'arata', t: 'Dulciurile sunt gustoase, dar au mult zahăr și prea puțin din ce ne trebuie ca să creștem. Când mâncăm prea multe, apar câteva necazuri.', s: { obiecte: [{ k: 'dul', e: '🍭', x: 200, y: 150, m: 110 }, { k: 'cio', e: '🍫', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Primul necaz e la dinți. Microbii din gură se hrănesc cu zahăr și fac acizi care strică dintele. Așa apar cariile.', s: { obiecte: [...cu(EFECTE, 'f1', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Zahărul ne dă putere repede, dar puțin timp. Apoi vine oboseala. Iar după dulciuri nu mai avem poftă de mâncarea bună de la masă.', s: { obiecte: cu(EFECTE, ['f2', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă mâncăm prea multe dulciuri multă vreme, corpul lucrează mai greu și se poate îmbolnăvi. De aceea, dulciurile sunt pentru ocazii, nu pentru fiecare zi.', s: { obiecte: cu(EFECTE, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se poate întâmpla dinților când mâncăm des dulciuri?', var: ['apar carii', 'cresc mai mari', 'devin mai albi'], corect: 'apar carii', bine: 'Corect! Zahărul îi hrănește pe microbii care fac carii.', rau: 'Dinții nu cresc și nu se albesc de la zahăr. Microbii hrăniți cu zahăr fac carii.' }, s: { obiecte: EFECTE } },
  { c: 'B', poza: 'arata', t: 'Atenție! Zahărul se ascunde și acolo unde nu ne gândim: în sucuri, în unele cereale, în iaurturile cu zahăr sau în biscuiți.', s: { obiecte: ASCUNS } },
  { c: 'B', q: { text: 'Unde se poate ascunde mult zahăr?', var: ['în sucurile dulci', 'în apa de la robinet', 'în morcovi cruzi'], corect: 'în sucurile dulci', bine: 'Bravo! Un pahar de suc dulce poate avea mult zahăr.', rau: 'Apa nu are zahăr, iar morcovii au doar puțin, din natură. Sucurile dulci au mult zahăr.' }, s: { obiecte: ASCUNS } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Deci nu mai am voie deloc la ciocolată?' },
  { c: 'B', poza: 'arata', t: 'Ba da, uneori! Nicio mâncare nu e interzisă. Un dulce mic, după masă, din când în când, e în regulă. După aceea, ne spălăm pe dinți.', s: { obiecte: [{ k: 'mic', e: '🍫', x: 200, y: 150, m: 80 }, { k: 'per', e: '🪥', x: 424, y: 150, m: 100 }, et('d1', 'puțin, uneori, după masă', 312, 290, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Când ți-e poftă de ceva dulce, încearcă un fruct. Fructele sunt dulci și au și vitamine. Iar când ți-e sete, bea apă în loc de suc.', s: { obiecte: ALTERN } },
  { c: 'B', poza: 'arata', t: 'Cel mai bine e o farfurie colorată: legume și fructe, cereale, lactate și puțină carne, pește, ouă sau fasole. Cu cât mai multe culori, cu atât mai bine!', s: { obiecte: [{ k: 'far', e: '🍽️', x: 312, y: 140, m: 140 }, et('cu', '🌈 farfuria colorată', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ți-e poftă de ceva dulce. Ce alegere bună faci?', var: ['un fruct', 'o pungă de bomboane', 'trei prăjituri'], corect: 'un fruct', bine: 'Perfect! Fructul e dulce și are vitamine.', rau: 'Bomboanele și prăjiturile multe au mult zahăr. Un fruct îți potolește pofta și îți dă vitamine.' }, s: { obiecte: ALTERN } },
  { c: 'B', poza: 'arata', t: 'Activitate: timp de o zi, desenează tot ce mănânci. Colorează fiecare aliment. La final, numără culorile. Câte grupe de alimente ai avut? Arată desenul și unui adult din familie.', s: { obiecte: rand([['cr', '✏️', 'desenez'], ['co', '🎨', 'colorez'], ['nu', '🔢', 'număr culorile']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Azi am avut paste, dar și salată, un măr și lapte. Patru culori! Mâine încerc să adaug și o legumă nouă.' },
  { c: 'B', poza: 'arata', t: 'Minunat! Fiecare corp e diferit. Dacă ai întrebări despre ce e bine să mănânci, întreabă-i pe părinți sau pe medicul de familie.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mâncăm variat, iar dulciurile sunt doar din când în când.', s: { obiecte: [], card: { titlu: '⭐ Hrană variată', randuri: ['Nu doar un fel: mănânc din toate grupele', 'Dulciurile: puțin, uneori, după masă', 'Apoi mă spăl pe dinți', 'Când mi-e poftă de dulce, aleg un fruct', 'Când mi-e sete, beau apă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Mâncăm variat, din toate grupele. Dulciurile sunt doar din când în când.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Alimentația unilaterală înseamnă...', 'să mănânci mereu un singur fel', ['să mănânci de toate', 'să mănânci doar dimineața'], 'Unilateral înseamnă dintr-o singură parte: mereu același fel.'),
    e('Dacă mâncăm doar un fel, corpului...', 'îi lipsesc unele substanțe', ['îi prisosesc vitaminele', 'nu i se întâmplă nimic']),
    e('Prea multe dulciuri pot duce la...', 'carii', ['dinți mai puternici', 'vedere mai bună'], 'Microbii din gură se hrănesc cu zahăr și strică dinții.'),
    e('După un dulce, e bine să...', 'ne spălăm pe dinți', ['mai mâncăm unul', 'ne culcăm imediat'], 'Periajul îndepărtează zahărul de pe dinți.'),
    e('Zahărul ne dă putere...', 'repede, dar puțin timp', ['pentru toată ziua', 'doar noaptea'], 'Puterea de la zahăr trece repede, apoi vine oboseala.'),
    e('Unde se ascunde mult zahăr?', 'în sucurile dulci', ['în apă', 'în salata de crudități'], 'Sucurile, unele cereale și biscuiții au mult zahăr.'),
    e('Când ți-e sete, cea mai bună alegere este...', 'apa', ['sucul dulce', 'siropul'], 'Apa potolește setea și nu are zahăr.'),
    e('Când ți-e poftă de dulce, poți alege...', 'un fruct', ['o pungă de bomboane', 'un pahar mare de suc'], 'Fructele sunt dulci și au și vitamine.'),
    e('O farfurie sănătoasă este...', 'colorată și variată', ['doar cu cartofi prăjiți', 'doar cu prăjituri']),
    e('Dulciurile sunt pentru...', 'ocazii, din când în când', ['fiecare masă', 'micul dejun zilnic']),
  ];
}
