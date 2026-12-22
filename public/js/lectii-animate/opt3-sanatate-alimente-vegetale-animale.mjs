// Educație pentru sănătate (opțional), clasa a III-a: Alimente de origine vegetală și animală (ce sunt, ce aduc corpului, cum le combinăm pe farfurie și cum le păstrăm sigure). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-alimente-vegetale-animale', titlu: 'Alimente de origine vegetală și animală', icon: '🥕', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-alimente-vegetale-animale'] };
export const CAPITOLE = ['Pornim', 'De la plante', 'De la animale', 'Farfuria echilibrată', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const VEGETALE = rand([['f', '🍎', 'fructe'], ['l', '🥦', 'legume'], ['c', '🍞', 'cereale'], ['b', '🫘', 'fasole, linte'], ['n', '🥜', 'nuci, semințe']], 130, { m: 75 });
const ANIMALE = rand([['l', '🥛', 'lapte'], ['b', '🧀', 'brânză, iaurt'], ['o', '🥚', 'ouă'], ['c', '🍗', 'carne'], ['p', '🐟', 'pește']], 130, { m: 75 });
const FARFURIE = [
  et('fl', '🥗 jumătate: legume și fructe', 312, 60, '#bbf7d0', 24),
  et('fc', '🍞 un sfert: cereale', 180, 160, '#fde68a', 22),
  et('fp', '🥚 un sfert: proteine', 444, 160, '#fecdd3', 22),
  et('fa', '💧 și un pahar cu apă', 312, 260, '#bfdbfe', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm de unde vin alimentele noastre și ce bunătăți aduc ele corpului.' },
  { c: 'C', poza: 'gandeste', t: 'La micul dejun am mâncat pâine cu brânză și un măr. De unde vin toate astea?' },
  { c: 'B', poza: 'arata', t: 'Alimentele vin din două locuri. Unele vin de la plante: ele sunt de origine vegetală. Altele vin de la animale: ele sunt de origine animală.', s: { obiecte: [et('v', '🌱 origine vegetală', 180, 150, '#bbf7d0', 24), et('a', '🐄 origine animală', 444, 150, '#fde68a', 24)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'De origine vegetală sunt fructele și legumele, cerealele, adică grâul, porumbul, orezul și ovăzul, apoi fasolea, lintea, mazărea, nucile și semințele. Tot de la plante vin pâinea și uleiul de floarea-soarelui.', s: { obiecte: VEGETALE } },
  { c: 'B', poza: 'arata', t: 'Alimentele vegetale aduc vitamine și minerale, care ne apără de boli. Au și fibre, care ajută burta să lucreze bine. Cerealele ne dau energie pentru joacă și învățat.', s: { obiecte: [...VEGETALE, et('vi', 'vitamine, fibre, energie', 312, 280, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Fasolea, lintea și mazărea sunt speciale. Ele aduc și proteine, adică materialul din care corpul își construiește mușchii.', s: { obiecte: [...cu(VEGETALE, 'b', { lumina: true }), et('pr', 'au și proteine', 312, 280, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Care aliment este de origine vegetală?', var: ['mărul', 'oul', 'brânza'], corect: 'mărul', bine: 'Corect! Mărul crește într-un pom.', rau: 'Oul și brânza vin de la animale. Mărul vine de la o plantă, de la pom.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'De origine animală sunt laptele și tot ce se face din el, cum sunt iaurtul și brânza. Apoi ouăle, carnea și peștele. Și mierea, pe care o fac albinele.', s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Care aliment este de origine animală?', var: ['iaurtul', 'orezul', 'morcovul'], corect: 'iaurtul', bine: 'Corect! Iaurtul se face din lapte.', rau: 'Orezul și morcovul cresc pe câmp. Iaurtul se face din lapte, deci e de origine animală.' } },
  { c: 'C', poza: 'gandeste', t: 'Și ce bunătăți aduc alimentele de la animale?' },
  { c: 'B', poza: 'arata', t: 'Alimentele animale aduc multe proteine, pentru creștere și mușchi. Laptele, iaurtul și brânza aduc calciu, pentru oase și dinți puternici. Carnea și ouăle aduc fier, care ne ajută să nu obosim ușor.', s: { obiecte: [...ANIMALE, et('pc', 'proteine, calciu, fier', 312, 280, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Ce aduc laptele și brânza pentru oase și dinți?', var: ['calciu', 'zahăr', 'fum'], corect: 'calciu', bine: 'Bravo! Calciul face oasele și dinții puternici.', rau: 'Laptele, iaurtul și brânza aduc calciu, de care oasele și dinții au nevoie.' }, s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Mierea este un aliment de origine...', var: ['animală, o fac albinele', 'vegetală, crește în pom', 'minerală, e o piatră'], corect: 'animală, o fac albinele', bine: 'Corect! Albinele fac mierea din nectarul florilor.', rau: 'Mierea o fac albinele, din nectarul florilor. Fiind făcută de un animal, este de origine animală.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Atunci care sunt mai bune: cele vegetale sau cele animale?' },
  { c: 'B', poza: 'arata', t: 'Corpul are nevoie de amândouă felurile, puse împreună cu grijă. Fiecare aduce ceva ce celălalt nu are destul. Secretul este varietatea: mâncăm de toate, în cantități potrivite.', s: { obiecte: [{ k: 'v', e: '🥦', x: 200, y: 150, m: 110 }, { k: 'p', e: '➕', x: 312, y: 150, m: 60 }, { k: 'a', e: '🥚', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Uite o farfurie echilibrată. Jumătate din ea o ocupă legumele și fructele. Un sfert îl ocupă cerealele, ca pâinea sau orezul. Celălalt sfert îl ocupă proteinele, ca ouăle, peștele, carnea sau fasolea. Iar alături, un pahar cu apă.', s: { obiecte: FARFURIE } },
  { c: 'B', q: { text: 'Ce ocupă jumătate din farfuria echilibrată?', var: ['legumele și fructele', 'dulciurile', 'cartofii prăjiți'], corect: 'legumele și fructele', bine: 'Perfect! Legumele și fructele ocupă cel mai mult loc.', rau: 'Pe farfuria echilibrată, jumătate sunt legume și fructe, apoi cereale și proteine.' }, s: { obiecte: FARFURIE } },
  { c: 'B', poza: 'arata', t: 'Unele familii nu mănâncă deloc carne sau alte alimente de la animale. Atunci, părinții, împreună cu medicul, aleg alte alimente care aduc corpului tot ce îi trebuie.', s: { obiecte: [{ k: 'd', e: '🧑‍⚕️', x: 312, y: 150, m: 130, l: 'medicul sfătuiește' }] } },
  { c: 'B', poza: 'arata', t: 'Alimentele trebuie să fie și sigure. Fructele și legumele le spălăm. Carnea și ouăle le mâncăm bine gătite. Laptele, brânza și carnea le păstrăm la rece, în frigider.', s: { obiecte: rand([['s', '🚰', 'spălăm'], ['g', '🍳', 'bine gătite'], ['f', '🧊', 'la rece']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum mâncăm ouăle și carnea?', var: ['bine gătite', 'crude', 'nespălate, de pe jos'], corect: 'bine gătite', bine: 'Corect! Gătitul bine îndepărtează microbii.', rau: 'Carnea și ouăle crude pot avea microbi. Le mâncăm bine gătite.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează farfuria ta de la prânz. Încercuiește cu verde alimentele care vin de la plante și cu roșu pe cele care vin de la animale. Ai pus pe farfurie și din unele, și din altele?', s: { obiecte: [{ k: 'p', e: '🍽️', x: 312, y: 130, m: 140 }, et('v', '🟩 de la plante', 180, 290, '#bbf7d0', 22), et('a', '🟥 de la animale', 444, 290, '#fecdd3', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Pe farfuria mea am avut supă de legume, orez și pește. Am pus și verde, și roșu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: alimentele de la plante și de la animale se completează. Mâncăm variat!', s: { obiecte: [], card: { titlu: '⭐ Vegetale și animale', randuri: ['🌱 Plante: fructe, legume, cereale – vitamine, fibre', '🐄 Animale: lapte, ouă, carne, pește – proteine, calciu', 'Farfuria: jumătate legume și fructe', 'Spălate, bine gătite, păstrate la rece'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'De la plante: fructe, legume, cereale, fasole. De la animale: lapte, ouă, carne, pește, miere.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🍞 Pâinea este un aliment de origine...', 'vegetală', ['animală', 'minerală'], 'Pâinea se face din făină, adică din grâu măcinat.'),
    e('🥚 Oul este un aliment de origine...', 'animală', ['vegetală', 'minerală']),
    e('🥛 Laptele aduce mult...', 'calciu', ['fum', 'nisip']),
    e('🥦 Legumele aduc...', 'vitamine și fibre', ['doar zahăr', 'nimic']),
    e('🫘 Fasolea și lintea aduc și...', 'proteine', ['plastic', 'apă sărată']),
    e('🍯 Mierea o fac...', 'albinele', ['vacile', 'pomii'], 'Albinele fac mierea din nectarul florilor.'),
    e('Pe farfuria echilibrată, jumătate sunt...', 'legume și fructe', ['dulciuri', 'cartofi prăjiți']),
    e('Corpul are nevoie de alimente...', 'variate, și vegetale, și animale', ['de un singur fel', 'doar dulci']),
    e('🧀 Brânza o păstrăm...', 'la rece, în frigider', ['la soare', 'în ghiozdan o săptămână']),
    e('🍎 Fructele, înainte de a le mânca, le...', 'spălăm', ['aruncăm', 'pictăm']),
  ];
}
