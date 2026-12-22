// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Eclipsele de Soare și de Lună – fazele Lunii,
// eclipsa de Soare (cu reguli de siguranță pentru ochi), eclipsa de Lună; machetă cu lanternă și mingi. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-eclipsele', titlu: 'Eclipsele de Soare și de Lună', icon: '🌘', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-eclipsele'] };
export const CAPITOLE = ['Pornim', 'Fazele Lunii', 'Eclipsa de Soare', 'Eclipsa de Lună', 'Macheta', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const FAZE = [
  { k: 'f1', e: '🌑', l: 'lună nouă', x: 70, y: 160, m: 70 },
  { k: 'f2', e: '🌒', l: 'crai nou', x: 190, y: 160, m: 70 },
  { k: 'f3', e: '🌓', l: 'primul pătrar', x: 312, y: 160, m: 70 },
  { k: 'f4', e: '🌕', l: 'lună plină', x: 434, y: 160, m: 70 },
  { k: 'f5', e: '🌗', l: 'ultimul pătrar', x: 554, y: 160, m: 70 },
];
const LINIE = (mijloc, dreapta) => [
  { k: 'soare', e: '☀️', l: 'Soarele', x: 80, y: 160, m: 120 },
  { k: 'mij', ...mijloc, y: 160 },
  { k: 'dr', ...dreapta, y: 160 },
];
const ECL_SOARE = [...LINIE({ e: '🌑', l: 'Luna', x: 330, m: 50 }, { e: '🌍', l: 'Pământul', x: 520, m: 120 }), { k: 'umbra', w: '▶', x: 420, y: 160, m: 50, c: '#334155' }];
const ECL_LUNA = [...LINIE({ e: '🌍', l: 'Pământul', x: 330, m: 120 }, { e: '🌕', l: 'Luna roșiatică', x: 540, m: 60 }), { k: 'umbra', w: '▶', x: 440, y: 160, m: 50, c: '#334155' }];
const MACHETA = [
  { k: 'lant', e: '🔦', l: 'Soarele', x: 90, y: 160, m: 90 },
  { k: 'bila', e: '⚪', l: 'Luna', x: 300, y: 160, m: 40 },
  { k: 'minge', e: '⚽', l: 'Pământul', x: 480, y: 160, m: 110 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce se întâmplă când Soarele se întunecă în mijlocul zilei sau când Luna plină se înroșește. Aflăm despre eclipse!' },
  { c: 'C', poza: 'gandeste', t: 'Bunica mi-a povestit că a văzut odată cum se face întuneric ziua, pentru câteva minute. Cum e posibil?' },
  { c: 'B', poza: 'arata', t: 'Pentru asta, întâi trebuie să știm cum se mișcă Luna. Luna este satelitul natural al Pământului. Se învârte în jurul lui și face un tur întreg în aproximativ o lună.', s: { obiecte: [{ k: 'pam', e: '🌍', x: 312, y: 170, m: 110 }, { k: 'orb', w: '◯', x: 312, y: 170, m: 300, c: '#e2e8f0' }, { k: 'luna', e: '🌕', l: 'Luna', x: 455, y: 170, m: 44 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Luna nu are lumina ei. O vedem pentru că Soarele o luminează, iar ea ne trimite înapoi o parte din această lumină, ca un perete luminat de o lanternă.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 110, y: 160, m: 120 }, { k: 'raze', w: '〰〰〰', x: 290, y: 160, m: 40, c: '#fef08a' }, { k: 'luna', e: '🌕', l: 'Luna', x: 480, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Mereu, jumătate din Lună este luminată de Soare. Dar, pe măsură ce Luna se învârte în jurul Pământului, noi vedem din partea ei luminată când mai mult, când mai puțin. Acestea sunt fazele Lunii.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Întâi e luna nouă, când nu o vedem deloc. Apoi crește: crai nou, primul pătrar și luna plină, rotundă ca un disc. Apoi descrește: ultimul pătrar și, din nou, luna nouă.', s: { obiecte: cu(FAZE, ['f1', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce vedem Luna strălucind noaptea?', var: ['o luminează Soarele', 'are lumina ei, ca o stea', 'are becuri'], corect: 'o luminează Soarele', bine: 'Bravo! Luna ne trimite înapoi lumina primită de la Soare.', rau: 'Luna nu are lumina ei. O vedem pentru că o luminează Soarele.' }, s: { obiecte: FAZE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, Luna trece exact între Soare și Pământ. Atunci ea acoperă Soarele, iar umbra ei cade pe Pământ. Aceasta este eclipsa de Soare. Ea se poate întâmpla doar când e lună nouă.', s: { obiecte: ECL_SOARE } },
  { c: 'B', poza: 'arata', t: 'Dacă Luna acoperă tot Soarele, eclipsa este totală: pentru câteva minute se face întuneric ca seara, se văd stele, iar păsările se liniștesc. Dacă acoperă doar o parte din el, eclipsa este parțială.', s: { obiecte: [et('tot', 'totală: tot Soarele acoperit', 312, 110, '#1e293b', 24, '#ffffff'), et('par', 'parțială: o parte acoperită', 312, 220, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar Soarele e uriaș, iar Luna e mică. Cum poate Luna să-l acopere?' },
  { c: 'B', poza: 'arata', t: 'Soarele este mult mai mare decât Luna, dar este și mult mai departe. Așa că, pe cer, amândoi par cam la fel de mari. Încearcă: ține degetul mare în fața unui ochi și vei acoperi un copac întreg, aflat departe!', s: { obiecte: [{ k: 'deget', e: '👍', l: 'aproape', x: 200, y: 160, m: 110 }, { k: 'copac', e: '🌳', l: 'departe', x: 450, y: 160, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Foarte important: nu te uita niciodată direct la Soare, nici în timpul eclipsei! Nici ochelarii de soare obișnuiți nu sunt de ajuns. Eclipsa de Soare se privește doar cu ochelari speciali pentru eclipse, alături de un adult.', s: { obiecte: [{ k: 'ochi', e: '👀', l: 'fără protecție', x: 200, y: 160, m: 100, tai: true }, { k: 'ochelari', e: '🥽', l: 'ochelari pentru eclipse', x: 440, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Ce corp ceresc stă la mijloc în timpul unei eclipse de Soare?', var: ['Luna', 'Pământul', 'Soarele'], corect: 'Luna', bine: 'Corect! Luna trece între Soare și Pământ și acoperă Soarele.', rau: 'La eclipsa de Soare, Luna stă la mijloc: între Soare și Pământ.' }, s: { obiecte: ECL_SOARE } },
  { c: 'B', q: { text: 'Cum privim în siguranță o eclipsă de Soare?', var: ['cu ochelari pentru eclipse, cu un adult', 'cu ochelari de soare obișnuiți', 'direct, cu ochii liberi'], corect: 'cu ochelari pentru eclipse, cu un adult', bine: 'Bravo! Ochii noștri sunt prețioși, iar ochelarii speciali îi apără.', rau: 'Lumina Soarelui poate răni ochii, chiar și în timpul eclipsei. Folosim doar ochelari speciali pentru eclipse, cu un adult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Alteori, Pământul ajunge exact între Soare și Lună. Umbra Pământului cade pe Lună. Aceasta este eclipsa de Lună. Ea se poate întâmpla doar când e lună plină.', s: { obiecte: ECL_LUNA } },
  { c: 'B', poza: 'arata', t: 'În timpul eclipsei totale, Luna nu dispare. Devine roșiatică, de culoarea cuprului, pentru că puțină lumină de la Soare trece prin aerul din jurul Pământului și ajunge până la ea.', s: { obiecte: cu(ECL_LUNA, 'dr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Eclipsa de Lună poate fi privită fără grijă, cu ochii liberi. Ea durează mai mult, chiar câteva ore, și se vede din toate locurile de pe Pământ unde e noapte atunci.' },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce nu avem eclipse în fiecare lună?' },
  { c: 'B', poza: 'arata', t: 'Pentru că drumul Lunii în jurul Pământului este puțin înclinat. De cele mai multe ori, Luna trece puțin pe deasupra sau pe dedesubtul umbrei. Doar uneori, Soarele, Pământul și Luna stau exact în linie.', s: { obiecte: [{ k: 'pam', e: '🌍', x: 312, y: 170, m: 110 }, { k: 'drum', w: '⟋', x: 312, y: 170, m: 260, c: '#e2e8f0' }, { k: 'luna', e: '🌕', l: 'pe deasupra', x: 430, y: 80, m: 44 }] } },
  { c: 'B', q: { text: 'În timpul eclipsei de Lună, unde se află Pământul?', var: ['între Soare și Lună', 'în spatele Lunii', 'în spatele Soarelui'], corect: 'între Soare și Lună', bine: 'Perfect! Pământul stă la mijloc, iar umbra lui cade pe Lună.', rau: 'La eclipsa de Lună, Pământul stă între Soare și Lună, iar umbra lui acoperă Luna.' }, s: { obiecte: ECL_LUNA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să facem o machetă! O lanternă este Soarele, o minge este Pământul, iar o bilă mică este Luna. Lucrați într-o cameră întunecată, cu un coleg sau cu un adult.', s: { obiecte: MACHETA } },
  { c: 'B', poza: 'arata', t: 'Pune bila între lanternă și minge: umbra ei mică cade pe minge. Asta este eclipsa de Soare. Apoi mută bila în spatele mingii: acum umbra mingii acoperă bila. Asta este eclipsa de Lună.', s: { obiecte: cu(MACHETA, 'bila', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi plimbă bila încet, în cerc, în jurul mingii. Privește-o de lângă minge și vei vedea cum se schimbă partea ei luminată, la fel ca fazele Lunii.', s: { obiecte: [...MACHETA, { k: 'cerc', w: '↻', x: 480, y: 160, m: 200, c: '#fef9c3' }] } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut o eclipsă chiar în camera mea!' },
  { c: 'B', q: { text: 'În machetă, ce reprezintă lanterna?', var: ['Soarele', 'Luna', 'Pământul'], corect: 'Soarele', bine: 'Corect! Lanterna dă lumină, la fel ca Soarele.', rau: 'Mingea este Pământul, bila mică este Luna. Lanterna, care dă lumină, este Soarele.' }, s: { obiecte: MACHETA } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte fazele Lunii și cele două feluri de eclipse!', s: { obiecte: [], card: { titlu: '⭐ Eclipsele', randuri: ['Fazele Lunii: lună nouă, primul pătrar, lună plină, ultimul pătrar.', 'Eclipsa de Soare: Luna stă între Soare și Pământ.', 'Eclipsa de Lună: Pământul stă între Soare și Lună.', 'Nu privim Soarele fără ochelari speciali pentru eclipse!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'La eclipsa de Soare, Luna stă la mijloc. La eclipsa de Lună, Pământul stă la mijloc.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Luna este satelitul natural al...', 'Pământului', ['Soarelui', 'lui Marte']),
    e('Faza în care Luna se vede ca un disc întreg se numește...', 'lună plină', ['lună nouă', 'primul pătrar'], 'La lună plină vedem toată partea luminată a Lunii.'),
    e('Faza în care nu vedem deloc Luna se numește...', 'lună nouă', ['lună plină', 'ultimul pătrar'], 'La lună nouă, partea luminată a Lunii nu este întoarsă spre noi.'),
    e('La eclipsa de Soare, umbra cui cade pe Pământ?', 'a Lunii', ['a Soarelui', 'a norilor']),
    e('La eclipsa de Lună, umbra cui cade pe Lună?', 'a Pământului', ['a Soarelui', 'a lui Jupiter']),
    e('Ce culoare are Luna în timpul eclipsei totale de Lună?', 'roșiatică', ['verde', 'albastră'], 'Puțină lumină trece prin aerul din jurul Pământului și face Luna roșiatică.'),
    e('Eclipsa de Lună se poate privi...', 'cu ochii liberi', ['doar cu ochelari speciali', 'deloc'], 'Eclipsa de Lună nu este periculoasă pentru ochi.'),
    e('Eclipsa de Soare se privește doar...', 'cu ochelari pentru eclipse', ['cu ochelari de soare', 'cu ochii liberi'], 'Ochelarii de soare obișnuiți nu apără ochii. Folosim doar ochelari pentru eclipse.'),
    e('Când poate avea loc o eclipsă de Lună?', 'la lună plină', ['la lună nouă', 'la prânz, cu soare'], 'Eclipsa de Lună are loc doar la lună plină, iar cea de Soare doar la lună nouă.'),
    e('O eclipsă în care Luna acoperă tot Soarele este...', 'totală', ['parțială', 'mică']),
  ];
}
