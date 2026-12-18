// Științe ale naturii, clasa a III-a: Omul – activitate și odihnă: semnele oboselii, somnul (de ce e important, cât și cum dormim bine), odihna activă (schimbarea activității, pauzele) și programul zilei. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-activitate-odihna', titlu: 'Activitate și odihnă: somnul și programul zilei', icon: '😴', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-activitate-odihna'] };
export const CAPITOLE = ['Pornim', 'Somnul', 'Odihna activă', 'Programul zilei', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SEMNE = coloanaCuv([['o1', '🥱 căscăm des'], ['o2', '🤯 ne concentrăm greu'], ['o3', '😠 ne enervăm ușor'], ['o4', '🐢 greșim mai des']], 80, { m: 24, bg: '#fecdd3' }, 75);
const SOMN = coloanaCuv([['s1', '📵 fără ecrane o oră înainte'], ['s2', '🕘 la culcare la aceeași oră'], ['s3', '🌙 cameră aerisită, liniștită, întunecoasă'], ['s4', '🥛 cină ușoară, nu chiar înainte de somn']], 80, { m: 22, bg: '#bfdbfe' }, 75);
const PROGRAM = [
  ['p1', '7:00', 'trezirea, igiena, micul dejun'],
  ['p2', '8:00', 'școala, cu pauze'],
  ['p3', '13:00', 'prânzul, odihnă'],
  ['p4', '15:00', 'temele, cu pauze scurte'],
  ['p5', '17:00', 'joacă și mișcare afară'],
  ['p6', '19:00', 'cina, timp cu familia'],
  ['p7', '21:00', 'somnul'],
].flatMap(([k, ora, ce], i) => [et(`${k}o`, ora, 120, 40 + i * 54, '#fde68a', 20), et(`${k}c`, ce, 390, 40 + i * 54, '#ffffff', 20)]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Corpul și mintea noastră lucrează toată ziua: învățăm, ne jucăm, alergăm. Azi aflăm cum le dăm odihna de care au nevoie.' },
  { c: 'C', poza: 'gandeste', t: 'Seara, după multe teme, nici nu mai pot să citesc. De ce se întâmplă asta?' },
  { c: 'B', poza: 'arata', t: 'Asta e oboseala. Corpul ne trimite semne că are nevoie de odihnă: căscăm des, ne concentrăm greu, ne enervăm mai ușor și greșim mai des.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Care este un semn de oboseală?', var: ['căscăm des', 'avem poftă de joacă', 'învățăm repede'], corect: 'căscăm des', bine: 'Bravo! Căscatul des ne spune că avem nevoie de odihnă.', rau: 'Când suntem obosiți, căscăm des și ne concentrăm greu.' }, s: { obiecte: SEMNE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cea mai bună odihnă este somnul. În timp ce dormim, corpul crește și își reface puterile, iar creierul pune în ordine tot ce am învățat peste zi.', s: { obiecte: [{ k: 'dz', e: '🛌', x: 312, y: 140, m: 140 }, et('dz1', 'corpul crește și se reface', 180, 300, '#bbf7d0'), et('dz2', 'creierul ordonează ce am învățat', 450, 300, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Un copil de vârsta ta are nevoie de cam zece ore de somn în fiecare noapte, cel puțin nouă. Dacă te trezești la șapte dimineața, e bine să adormi pe la nouă seara.', s: { obiecte: [et('or1', '21:00 → 7:00', 312, 120, '#fde68a', 40), et('or2', 'cam 10 ore de somn', 312, 230, '#bbf7d0', 30)] } },
  { c: 'B', poza: 'arata', t: 'Ca să dormim bine, ne ajută câteva obiceiuri. Lăsăm telefonul și tableta cu o oră înainte de culcare. Ne culcăm la aceeași oră. Aerisim camera, iar cina e ușoară.', s: { obiecte: SOMN } },
  { c: 'B', q: { text: 'Ce ne ajută să adormim ușor?', var: ['culcarea la aceeași oră', 'tableta în pat', 'o cină foarte bogată'], corect: 'culcarea la aceeași oră', bine: 'Corect! Corpul se obișnuiește cu ora de culcare și adormim mai ușor.', rau: 'Ecranele și mesele bogate ne țin treji. Ne ajută culcarea la aceeași oră.' }, s: { obiecte: SOMN } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar ziua nu pot să dorm la școală. Cum mă odihnesc atunci?' },
  { c: 'B', poza: 'arata', t: 'Ziua folosim odihna activă: schimbăm activitatea. După ce stai mult în bancă și scrii, mintea se odihnește dacă alergi în curte. După mult sport, te odihnești citind sau desenând liniștit.', s: { obiecte: rand([['a1', '✍️', 'scris'], ['a2', '🔄', 'schimbăm'], ['a3', '⚽', 'joacă afară']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când înveți acasă, fă o pauză scurtă la fiecare jumătate de oră. Ridică-te, întinde-te, bea apă, privește pe fereastră departe. Apoi te întorci la teme cu mintea limpede.', s: { obiecte: [et('pz1', '30 de minute de lucru', 312, 110, '#bfdbfe', 28), et('pz2', '5 minute de pauză', 312, 200, '#bbf7d0', 28), et('pz3', 'și din nou', 312, 290, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Ai scris o oră la teme. Ce odihnă activă alegi?', var: ['te miști puțin', 'mai scrii o oră', 'te uiți la ecran'], corect: 'te miști puțin', bine: 'Bravo! După scris, mișcarea odihnește mintea. Asta e odihna activă.', rau: 'Odihna activă înseamnă să schimbi activitatea. După scris, mișcarea e cea mai bună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să ai timp pentru toate, e bine să ai un program al zilei. Uite un exemplu. Are ore pentru școală și teme, dar și pentru mese, joacă afară, familie și somn.', s: { obiecte: PROGRAM } },
  { c: 'B', poza: 'arata', t: 'Un program bun alternează: muncă, apoi odihnă, apoi iar muncă. Mesele sunt la ore cam aceleași, iar joaca în aer liber nu lipsește în nicio zi.', s: { obiecte: cu(PROGRAM, ['p3c', 'p5c', 'p7c'], { lumina: true }) } },
  { c: 'B', q: { text: 'În programul de pe tablă, câte ore de somn are copilul?', var: ['zece', 'șapte', 'cinci'], corect: 'zece', bine: 'Perfect! De la nouă seara la șapte dimineața sunt zece ore.', rau: 'Numărăm de la nouă seara până la șapte dimineața: zece ore.' }, s: { obiecte: PROGRAM } },
  { c: 'C', poza: 'bucuros', t: 'Îmi fac și eu un program! Cu teme, cu joacă afară și cu somn destul.' },
  { c: 'B', q: { text: 'Ce lipsește din programul lui Dan? Școală, teme, calculator, somn.', rostit: 'Programul lui Dan are școală, teme, calculator și somn. Ce îi lipsește?', var: ['joaca în aer liber', 'mai mult calculator', 'mai multe teme'], corect: 'joaca în aer liber', bine: 'Corect! Mișcarea în aer liber trebuie să fie în fiecare zi.', rau: 'Lui Dan îi lipsește mișcarea afară. Calculatorul nu este odihnă activă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: activitatea și odihna trebuie să alterneze, iar somnul e cea mai bună odihnă.', s: { obiecte: [], card: { titlu: '⭐ Activitate și odihnă', randuri: ['Cam zece ore de somn în fiecare noapte, la aceeași oră.', 'Odihna activă: schimbăm activitatea și facem pauze scurte.', 'Un program bun are școală, teme, mese, joacă afară și somn.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Somnul este cea mai bună odihnă. Ziua ne odihnim schimbând activitatea și făcând pauze.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este cea mai bună odihnă?', 'somnul', ['jocul pe telefon', 'temele']),
    e('De câte ore de somn are nevoie un copil de nouă ani?', 'zece', ['cinci', 'șase'], 'Un copil de vârsta ta are nevoie de cam zece ore de somn.'),
    e('Ce înseamnă odihnă activă?', 'schimbăm activitatea', ['dormim ziua', 'stăm la televizor']),
    e('Ce facem cu o oră înainte de culcare?', 'lăsăm ecranele', ['mâncăm mult', 'alergăm mult'], 'Ecranele ne țin treji. Le lăsăm deoparte cu o oră înainte de somn.'),
    e('La cât timp facem o pauză când învățăm?', 'la jumătate de oră', ['la trei ore', 'niciodată'], 'O pauză scurtă la fiecare jumătate de oră ne limpezește mintea.'),
    e('Ce nu trebuie să lipsească zilnic din program?', 'mișcarea afară', ['calculatorul', 'dulciurile'], 'Un program bun are în fiecare zi mișcare în aer liber.'),
  ];
}
