// Educație pentru sănătate (opțional), clasa a III-a: Paraziții și bolile transmise de animale (parazitozele frecvente la copii: viermișorii intestinali, păduchii; căpușele; bolile de la animale și regulile de igienă). Profesor: Trusi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-paraziti-boli-animale', titlu: 'Paraziții și bolile transmise de animale', icon: '🪱', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-paraziti-boli-animale'] };
export const CAPITOLE = ['Pornim', 'Viermișorii', 'Păduchii', 'Animalele și noi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DRUM = rand([['p', '🌱', 'pământ, nisip'], ['m', '🖐️', 'mâini murdare'], ['g', '👄', 'gură']], 150, { m: 90 });
const ANIMALE = coloanaCuv([['a1', '🧼 mă spăl pe mâini după ce mângâi animale'], ['a2', '🚫 nu le las să-mi lingă fața sau farfuria'], ['a3', '🩺 animalele de acasă merg la veterinar'], ['a4', '🐕 nu ating animalele străine sau sălbatice']], 70, { m: 21, bg: '#bbf7d0' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre paraziți și despre bolile care pot trece de la animale la oameni. Și, mai ales, despre cum ne ferim de ele.' },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt paraziții? Sună cam ciudat.' },
  { c: 'B', poza: 'arata', t: 'Un parazit este o viețuitoare care trăiește pe sau în corpul altei viețuitoare și se hrănește de la ea. Unii paraziți se întâlnesc des la copii. Nu e nicio rușine, iar medicul știe să-i alunge.', s: { obiecte: rand([['v', '🪱', 'viermișori'], ['c', '🦟', 'insecte mici'], ['d', '🧑‍⚕️', 'medicul ajută']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unii paraziți sunt viermișori care trăiesc în intestine. Ouăle lor sunt atât de mici, încât nu le vedem. Ele stau în pământ, în nisip, pe mâinile murdare sau pe legumele nespălate.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Ouăle ajung în corp pe gură: când mâncăm cu mâinile murdare, când ne roadem unghiile sau când ducem jucării murdare la gură.', s: { obiecte: [...DRUM, et('d', 'ouăle intră pe gură', 312, 290, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Cum ajung ouăle viermișorilor în corp?', var: ['pe gură, de pe mâinile murdare', 'prin păr, când ne pieptănăm', 'prin ochi, când citim'], corect: 'pe gură, de pe mâinile murdare', bine: 'Corect! De aceea ne spălăm pe mâini înainte de masă.', rau: 'Ouăle viermișorilor intră pe gură, de pe mâinile murdare sau de pe legumele nespălate.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Cei mai des întâlniți la copii sunt niște viermișori mici și albi. Ei dau mâncărimi, mai ales noaptea, și un somn agitat. Dacă simți așa ceva, spune-le părinților.', s: { obiecte: rand([['m', '😣', 'mâncărime'], ['s', '🌙', 'somn agitat'], ['p', '🗣️', 'spun părinților']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am viermișori, ce se întâmplă?' },
  { c: 'B', poza: 'arata', t: 'Medicul dă un tratament, de obicei pentru toată familia. Iar acasă se spală bine mâinile, se taie scurt unghiile și se schimbă des lenjeria și prosoapele.', s: { obiecte: rand([['m', '🧼', 'mâini spălate'], ['u', '✂️', 'unghii scurte'], ['l', '🧺', 'lenjerie curată']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce faci cu legumele din grădină înainte să le mănânci?', var: ['le spăl bine cu apă', 'le mănânc direct, cu pământ', 'le șterg de tricou'], corect: 'le spăl bine cu apă', bine: 'Bravo! Apa îndepărtează pământul și ouăle de paraziți.', rau: 'Pe legume poate rămâne pământ cu ouă de paraziți. Le spălăm bine cu apă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alți paraziți trăiesc în păr: păduchii. Sunt insecte mici care dau mâncărimi pe cap. Ei nu sar și nu zboară. Trec de la un cap la altul când capetele se ating.', s: { obiecte: [{ k: 'c', e: '💇', x: 200, y: 150, m: 120 }, et('n', 'nu sar, nu zboară', 430, 120, '#fde68a', 24), et('t', 'trec cap la cap', 430, 200, '#fecdd3', 24)] } },
  { c: 'B', poza: 'arata', t: 'Păduchii pot trece și prin pieptene, perie, căciulă sau fular. Oricine poate lua păduchi, chiar și un copil foarte curat. Nu râdem de cine îi are, îl ajutăm.', s: { obiecte: rand([['p', '🪮', 'pieptene'], ['c', '🧢', 'căciulă'], ['f', '🧣', 'fular']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum ne ferim de păduchi?', var: ['nu împrumutăm pieptenele și căciula', 'sărim departe de colegi', 'nu ne spălăm pe cap'], corect: 'nu împrumutăm pieptenele și căciula', bine: 'Bravo! Obiectele pentru păr sunt doar ale noastre.', rau: 'Păduchii nu sar. Trec cap la cap și prin pieptene sau căciulă, de aceea nu le împrumutăm.' } },
  { c: 'B', poza: 'arata', t: 'Dacă te mănâncă des capul, spune-le părinților. Ei îți verifică părul și cumpără de la farmacie un tratament potrivit. Anunțăm și școala, ca să se verifice și ceilalți copii.', s: { obiecte: rand([['p', '🗣️', 'spun părinților'], ['f', '🏥', 'farmacia'], ['s', '🏫', 'anunțăm școala']], 150, { m: 90 }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Eu am un cățel și îl iubesc mult. Și el poate să-mi dea boli?' },
  { c: 'B', poza: 'arata', t: 'Animalele ne aduc multă bucurie. Dar și ele pot avea paraziți: purici, căpușe sau viermișori. Unii pot trece și la oameni. De aceea avem grijă de animale și de noi.', s: { obiecte: rand([['c', '🐶', 'cățelul'], ['p', '🐱', 'pisica'], ['v', '🩺', 'veterinarul']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Iată regulile cu animalele. Ne spălăm pe mâini după ce le mângâiem. Nu le lăsăm să ne lingă fața. Le ducem la veterinar, iar el le dă tratament și vaccinuri.', s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Ce faci după ce te joci cu pisica?', var: ['mă spăl pe mâini', 'mănânc imediat', 'o pup pe bot'], corect: 'mă spăl pe mâini', bine: 'Perfect! Așa nu iau microbi sau ouă de paraziți.', rau: 'Pe blana animalelor pot fi microbi și ouă de paraziți. După joacă ne spălăm pe mâini.' }, s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Nu atingem animalele străine sau sălbatice, nici pe cele care par bolnave. Unele boli grele, cum este turbarea, trec prin mușcătură. Dacă un animal te mușcă sau te zgârie, spune imediat unui adult.', s: { obiecte: rand([['v', '🦊', 'animal sălbatic'], ['n', '🚫', 'nu îl ating'], ['a', '🧑‍🏫', 'spun unui adult']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'După o plimbare prin pădure sau prin iarbă înaltă, un adult te verifică de căpușe. Dacă găsește una, o scoate el, cu grijă, sau mergeți la medic.', s: { obiecte: rand([['p', '🌲', 'pădure, iarbă'], ['l', '🔎', 'verificăm'], ['a', '🧑', 'un adult o scoate']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un câine pe care nu-l cunoști te zgârie. Ce faci?', var: ['spun imediat unui adult', 'nu spun nimănui', 'încerc să-l prind'], corect: 'spun imediat unui adult', bine: 'Corect! Adultul știe dacă trebuie să mergeți la medic.', rau: 'O mușcătură sau o zgârietură de la un animal trebuie văzută de un adult, care decide dacă mergeți la medic.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă un afiș cu titlul Prietenii mei, animalele. Desenează trei reguli: mâinile spălate după joacă, vizita la veterinar și fără pupici pe bot. Lipește-l acasă, lângă locul animalului.', s: { obiecte: [et('af', '📋 Prietenii mei, animalele', 312, 80, '#fde68a', 26), ...rand([['m', '🧼', ''], ['v', '🩺', ''], ['b', '🚫', '']], 210, { m: 90 })] } },
  { c: 'C', poza: 'bucuros', t: 'Fac afișul și pentru cățelul meu! Îl iubesc, dar mă spăl pe mâini după joacă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile care te feresc de paraziți și de bolile de la animale!', s: { obiecte: [], card: { titlu: '⭐ Paraziți și animale', randuri: ['Mâini spălate, unghii scurte, legume spălate', 'Pieptenele și căciula – doar ale mele', 'După joaca cu animalele mă spăl pe mâini', 'Mușcătură, zgârietură, căpușă? Spun unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Igiena mâinilor și grija pentru animale ne feresc de paraziți și de bolile de la animale.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un parazit trăiește...', 'pe sau în corpul altei viețuitoare', ['doar în cărți', 'doar pe Lună']),
    e('🪱 Ouăle viermișorilor intră în corp...', 'pe gură', ['prin urechi', 'prin păr']),
    e('Ne roadem unghiile?', 'nu, pot fi ouă de paraziți sub ele', ['da, mereu', 'da, înainte de masă']),
    e('Păduchii trec de la un om la altul...', 'când capetele se ating', ['zburând', 'sărind de pe bancă'], 'Păduchii nu sar și nu zboară. Trec cap la cap sau prin piepteni și căciuli.'),
    e('Un coleg are păduchi. Ce facem?', 'nu râdem, îl ajutăm', ['râdem de el', 'nu mai vorbim cu el'], 'Oricine poate lua păduchi. Îl ajutăm și anunțăm un adult.'),
    e('🐶 După ce mângâi cățelul...', 'mă spăl pe mâini', ['mănânc direct', 'îmi frec ochii']),
    e('Animalele de acasă merg la...', 'veterinar', ['frizer', 'stomatolog'], 'Veterinarul le dă tratament contra paraziților și vaccinuri.'),
    e('🦊 O vulpe se apropie în parc. Ce faci?', 'nu o ating și chem un adult', ['o mângâi', 'îi dau mâncare din mână']),
    e('Te-a mușcat un animal. Ce faci?', 'spun imediat unui adult', ['ascund zgârietura', 'nu spun nimănui'], 'Adultul hotărăște dacă mergeți la medic.'),
    e('După plimbarea prin pădure...', 'un adult mă verifică de căpușe', ['nu verific nimic', 'scot singur căpușa cu dinții'], 'Căpușa o scoate un adult sau medicul.'),
  ];
}
