// Limba și literatura română, clasa a IV-a (varianta Completă): relatarea unei întâmplări imaginate, pe larg –
// relatarea reală față de relatarea imaginată; termenii (alt final, continuarea, momentul de schimbare); alt final
// în trei pași (momentul de schimbare, „Ce-ar fi dacă…?”, lanțul consecințelor până la noul final, cu „din această
// cauză”, „de aceea”, „așa că”, „în cele din urmă”); continuarea cu o problemă nouă și rezolvarea ei; finalul bun
// arată ce s-a schimbat; capcane: regulile lumii poveștii încălcate, personajul schimbat fără motiv, „totul a fost
// un vis”, continuarea care repetă povestea; aplicăm: planul relatării imaginate, la concursul de povești al clasei.
// Varianta De bază: cl4-intamplarea-imaginata. Texte originale: „Zmeul Anei” și „Cățelul de la poarta școlii”, de
// Bipo; fabula „Iepurele și broasca țestoasă”, după Esop (domeniul public). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-intamplarea-imaginata-complet', baza: 'cl4-intamplarea-imaginata', titlu: 'Relatăm o întâmplare imaginată: alt final, o continuare', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-intamplarea-imaginata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const text = (titlu, randuri, y = 95, dy = 52) => [{ k: 'tt', w: titlu, x: 312, y: 40, m: 24, c: '#fde68a' }, ...coloanaCuv(randuri, y, { m: 16 }, dy)];

const REAL_IMAG = [
  { k: 'ri1', e: '📰', x: 160, y: 110, m: 80 },
  { k: 'ri2', e: '💭', x: 464, y: 110, m: 80 },
  { k: 'rw1', w: 'relatarea reală', l: 'ce s-a întâmplat cu adevărat', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 250 },
  { k: 'rw2', w: 'relatarea imaginată', l: 'ce am inventat noi', box: true, bg: '#fde68a', m: 22, x: 464, y: 250 },
];
const TERMENI = coloanaCuv([
  ['m1', 'alt final: un sfârșit nou al poveștii'],
  ['m2', 'continuarea: o întâmplare nouă, după final'],
  ['m3', 'momentul de schimbare: de aici pornește noul final'],
], 110, { m: 20, bg: '#e0f2fe' }, 90);
const ZMEU = text('Zmeul Anei', [
  ['z0', 'Ana și fratele ei, Victor, au lipit un zmeu din hârtie colorată.'],
  ['z1', 'Duminică, l-au dus la concursul de zmee din parc.'],
  ['z2', 'Când le-a venit rândul, vântul a slăbit dintr-odată.'],
  ['z3', 'Zmeul se ridica puțin și cădea iar în iarbă.'],
  ['z4', 'Ana a observat că avea o coadă prea lungă și grea.'],
  ['z5', 'Au scurtat-o, iar zmeul s-a înălțat mai sus decât toate.'],
]);
const LANT = [
  ...coloanaCuv([
    ['l1', '1. Aleg momentul de schimbare.'],
    ['l2', '2. Întreb: Ce-ar fi dacă…? Schimb un singur lucru.'],
    ['l3', '3. Urmăresc lanțul, până la noul final.'],
  ], 90, { m: 20, bg: '#e0f2fe' }, 85),
  { k: 'lan', e: '🔗', x: 312, y: 340, m: 56 },
];
const ALT = text('Alt final: vântul prea tare', [
  ['y0', 'Vântul a suflat prea tare, iar sfoara s-a rupt.'],
  ['y1', 'Din această cauză, zmeul a zburat peste gardul parcului.'],
  ['y2', 'A aterizat în curtea unei grădinițe.'],
  ['y3', 'Educatoarea și copiii au ieșit să afle al cui este.'],
  ['y4', 'I l-au dat Anei, cu un soare zâmbitor desenat pe el.'],
  ['y5', 'N-au câștigat concursul, dar au câștigat prieteni noi.'],
]);
const LEG = [
  { k: 'lg', w: 'Cuvinte care leagă lanțul:', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 60 },
  { k: 'g1', w: 'din această cauză', box: true, m: 22, x: 170, y: 170 },
  { k: 'g2', w: 'de aceea', box: true, m: 22, x: 454, y: 170 },
  { k: 'g3', w: 'așa că', box: true, m: 22, x: 170, y: 270 },
  { k: 'g4', w: 'în cele din urmă', box: true, m: 22, x: 454, y: 270 },
];
const CONT = text('Continuarea: zmeele clasei', [
  ['k0', 'Luni, toată clasa a vrut zmee ca al lor.'],
  ['k1', 'Dar la școală nu era hârtie colorată.'],
  ['k2', 'Victor a adus ziare vechi, iar Ana a adus acuarele.'],
  ['k3', 'Au pictat ziarele și au lipit împreună 20 de zmee.'],
  ['k4', 'Vineri, cerul de deasupra școlii s-a umplut de culori.'],
], 100, 56);
const FAB = [
  ...text('Iepurele și broasca țestoasă (după Esop)', [
    ['f0', 'Iepurele râdea de broasca țestoasă că merge încet.'],
    ['f1', 'Ea l-a chemat la o întrecere.'],
    ['f2', 'Iepurele a luat-o înainte, apoi s-a culcat la umbră.'],
    ['f3', 'Broasca a mers fără oprire și a ajuns prima la sosire.'],
  ], 100, 56),
  { k: 'ie', e: '🐇', x: 230, y: 330, m: 60 },
  { k: 'br', e: '🐢', x: 394, y: 330, m: 60 },
];
const FAB_ALT = [...FAB.filter((o) => !['ie', 'br'].includes(o.k)), { k: 'fa', w: 'Alt final: iepurele câștigă, dar o felicită pe broască.', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 330 }];
const capcana = (e, w, alt = {}) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg: '#fecdd3', m: 20, x: 312, y: 270, ...alt }];
const PLAN = [
  { k: 'pl', w: 'Planul relatării imaginate', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['q1', '1. Spun de la ce poveste pornesc.'],
    ['q2', '2. Anunț: Mi-am imaginat…'],
    ['q3', '3. Spun momentul și ce s-a schimbat.'],
    ['q4', '4. Povestesc în ordine, la timpul trecut.'],
    ['q5', '5. Închei cu finalul nou.'],
  ], 95, { m: 19, bg: '#e0f2fe' }, 62),
];
const CATEL = [
  ...text('Cățelul de la poarta școlii', [
    ['c0', 'În fiecare dimineață, un cățel alb aștepta la poarta școlii.'],
    ['c1', 'Copiii îl salutau de departe, iar paznicul îi dădea apă.'],
    ['c2', 'Într-o zi, directoarea l-a dus la veterinar'],
    ['c3', 'și i-a făcut o căsuță lângă poartă.'],
  ], 100, 56),
  { k: 'cat', e: '🐕', x: 312, y: 330, m: 60 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să relatăm o întâmplare imaginată. Scriitorii fac asta mereu: pornesc de la o întrebare și inventează o lume întreagă.' },
  { c: 'C', poza: 'gandeste', t: 'Și eu inventez povești seara, înainte să adorm. Și asta este o relatare?' },
  { c: 'B', poza: 'arata', t: 'Este, dacă o spui în ordine, ca să te înțeleagă cine ascultă. Relatarea reală spune ce s-a întâmplat cu adevărat. Relatarea imaginată spune ce am inventat noi.', s: { obiecte: REAL_IMAG } },
  { c: 'B', poza: 'arata', t: 'Azi folosim trei termeni. Alt final: un sfârșit nou al poveștii. Continuarea: o întâmplare nouă, după final. Momentul de schimbare: locul din poveste de unde pornește noul final.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Mihai povestește cum a zburat pe spatele unui dragon prietenos. Ce fel de relatare este?', rostit: null, var: ['imaginată', 'reală'], corect: 'imaginată', bine: 'Corect! Dragonii nu există, deci Mihai a inventat întâmplarea. Este o relatare imaginată.', rau: 'Un zbor pe un dragon nu se poate întâmpla cu adevărat. Mihai l-a inventat, deci relatarea este imaginată.' }, s: { obiecte: cu(REAL_IMAG, 'rw2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la o poveste cu un fir clar. Ascultă Zmeul Anei. Ana și fratele ei, Victor, au lipit un zmeu din hârtie colorată. Duminică, l-au dus la concursul de zmee din parc.', s: { obiecte: lumina(ZMEU, ['z0', 'z1']) } },
  { c: 'B', poza: 'arata', t: 'Când le-a venit rândul, vântul a slăbit dintr-odată. Zmeul se ridica puțin și cădea iar în iarbă. Ana a observat că avea o coadă prea lungă și grea. Au scurtat-o, iar zmeul s-a înălțat mai sus decât toate.', s: { obiecte: lumina(ZMEU, ['z2', 'z3', 'z4', 'z5']) } },
  { c: 'B', poza: 'arata', t: 'Un alt final se face în trei pași. Întâi alegem momentul de schimbare. Apoi punem întrebarea Ce-ar fi dacă și schimbăm un singur lucru. La sfârșit urmărim, ca pe un lanț, ce se întâmplă din cauza schimbării, până la noul final.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Aleg momentul cu vântul. Ce-ar fi dacă vântul ar fi suflat prea tare? Sfoara s-a rupt și, din această cauză, zmeul a zburat peste gardul parcului. A aterizat în curtea unei grădinițe.', s: { obiecte: lumina(ALT, ['y0', 'y1', 'y2']) } },
  { c: 'B', poza: 'arata', t: 'Educatoarea și copiii au ieșit să afle al cui este zmeul. I l-au dat Anei, cu un soare zâmbitor desenat pe el. Ana și Victor n-au câștigat concursul, dar au câștigat prieteni noi.', s: { obiecte: lumina(ALT, ['y3', 'y4', 'y5']) } },
  { c: 'B', q: { text: 'De unde a pornit acest final nou?', rostit: null, var: ['de la vântul prea tare', 'de la coada scurtată', 'de la hârtia colorată'], corect: 'de la vântul prea tare', bine: 'Corect! Momentul de schimbare este vântul. Am schimbat un singur lucru, iar restul a urmat din el.', rau: 'Primul rând al finalului nou spune ce s-a schimbat: vântul a suflat prea tare. Acesta este momentul de schimbare.' }, s: { obiecte: lumina(ALT, 'y0') } },
  { c: 'B', poza: 'arata', t: 'Observă cuvintele care leagă întâmplările din lanț: din această cauză, de aceea, așa că, în cele din urmă. Ele arată că fiecare întâmplare o aduce pe următoarea.', s: { obiecte: LEG } },
  { c: 'B', poza: 'arata', t: 'Acum, continuarea. Ea aduce o problemă nouă și rezolvarea ei. Mi-am imaginat o continuare. Luni, toată clasa a vrut zmee ca al lor. Dar la școală nu era hârtie colorată.', s: { obiecte: lumina(CONT, ['k0', 'k1']) } },
  { c: 'B', poza: 'arata', t: 'Victor a adus ziare vechi, iar Ana a adus acuarele. Au pictat ziarele și au lipit împreună douăzeci de zmee. Vineri, cerul de deasupra școlii s-a umplut de culori.', s: { obiecte: lumina(CONT, ['k2', 'k3', 'k4']) } },
  { c: 'B', q: { text: 'Care este problema nouă din continuare?', rostit: null, var: ['nu era hârtie colorată', 'vântul a slăbit', 'coada era grea'], corect: 'nu era hârtie colorată', bine: 'Bravo! Este o problemă nouă. Vântul și coada țin de povestea veche, pe care continuarea nu o repetă.', rau: 'Vântul și coada sunt din povestea veche. Problema nouă este că la școală nu era hârtie colorată.' }, s: { obiecte: lumina(CONT, 'k1') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm pe o fabulă veche, a lui Esop. Iepurele râdea de broasca țestoasă că merge încet, iar ea l-a chemat la o întrecere. Iepurele a luat-o înainte, apoi s-a culcat la umbră. Broasca a mers fără oprire și a ajuns prima.', s: { obiecte: FAB } },
  { c: 'B', poza: 'arata', t: 'Inventează tu un alt final. Alege momentul de schimbare și pune întrebarea.', s: { obiecte: lumina(FAB, 'f2') } },
  { c: 'C', poza: 'gandeste', t: 'Ce-ar fi dacă iepurele nu s-ar fi culcat? Atunci iepurele a câștigat. Și cu asta, povestea s-a terminat.' },
  { c: 'B', poza: 'arata', t: 'Ai ales bine momentul, iar ce urmează este logic. Dar finalul tău e prea scurt: nu aflăm ce s-a schimbat. Un final bun arată ce s-a schimbat pentru personaje.' },
  { c: 'B', poza: 'arata', t: 'De exemplu: iepurele a trecut primul linia de sosire. S-a întors și a văzut-o pe broască venind încet, fără să renunțe. Atunci n-a mai râs de ea, ci a felicitat-o.', s: { obiecte: FAB_ALT } },
  { c: 'B', q: { text: 'Ce s-a schimbat în finalul nou?', rostit: null, var: ['iepurele n-a mai râs de ea', 'broasca a zburat', 'iepurele a dormit'], corect: 'iepurele n-a mai râs de ea', bine: 'Corect! Iepurele câștigă, dar învață să o respecte pe broască. Un final bun arată o schimbare.', rau: 'La început, iepurele râdea de broască. În finalul nou, o felicită. Aceasta este schimbarea.' }, s: { obiecte: cu(FAB_ALT, 'fa', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am și o continuare! Peste o lună, iepurele a venit la broască și a rugat-o: Mă înveți și pe mine să nu renunț? De atunci, se antrenează împreună în fiecare dimineață.', s: { obiecte: FAB } },
  { c: 'B', poza: 'bucuros', t: 'Foarte frumos! Ai spus când se petrece, ai păstrat personajele și ai adus o întâmplare nouă. Iar cine ascultă înțelege ce a învățat iepurele.' },
  { c: 'B', q: { text: 'Ce ai păstrat din fabulă în continuarea ta?', rostit: null, var: ['aceleași personaje', 'aceeași întrecere, repetată', 'personaje noi'], corect: 'aceleași personaje', bine: 'Bravo! Iepurele și broasca rămân aceiași, dar întâmplarea e nouă: antrenamentul de dimineață.', rau: 'Continuarea păstrează personajele, iepurele și broasca, dar nu repetă întrecerea. Aduce o întâmplare nouă.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: încălcăm regulile lumii poveștii. Zmeul Anei este o poveste din viața de zi cu zi. Dacă în finalul nou zmeul începe să vorbească, povestea se rupe. Într-un basm, minunile sunt la locul lor, dar aici nu.', s: { obiecte: capcana('🪁', 'Zmeul a zis: Mulțumesc, Ana!', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: personajul care se schimbă fără motiv. Felul de a fi al personajelor rămâne același. Dacă un personaj se schimbă, spunem de ce: a pățit ceva sau a învățat ceva.', s: { obiecte: capcana('🐇', 'Iepurele, lăudăros, a devenit dintr-odată timid.', { tai: true }) } },
  { c: 'B', q: { text: 'Iepurele din fabulă este lăudăros. Ce i se potrivește într-o continuare?', rostit: null, var: ['se laudă iar, apoi învață', 'devine timid fără motiv', 'se face broască'], corect: 'se laudă iar, apoi învață', bine: 'Bravo! Personajul rămâne cum îl știm, iar schimbarea lui are un motiv: învață ceva.', rau: 'Iepurele rămâne lăudăros. Se poate schimba doar cu un motiv, de exemplu, după ce învață ceva.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Și deodată m-am trezit, totul fusese un vis. Acest final șterge tot ce s-a întâmplat. Este o scurtătură, nu un final adevărat. Căutăm un final care rezolvă problema.', s: { obiecte: capcana('💤', 'Totul fusese un vis!', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: continuarea care repetă povestea. Dacă duminica următoare vântul slăbește iar și coada e iar prea grea, nu am inventat nimic nou.', s: { obiecte: capcana('🔁', 'Iar vânt slab, iar coada grea…', { tai: true }) } },
  { c: 'B', q: { text: 'Care este o continuare bună pentru Zmeul Anei?', rostit: null, var: ['un zmeu dăruit bunicului', 'iar vânt slab, iar coada grea', 'totul a fost un vis'], corect: 'un zmeu dăruit bunicului', bine: 'Corect! Este o întâmplare nouă, cu aceleași personaje. Celelalte două cad în capcane: repetarea și visul.', rau: 'Repetarea și visul sunt capcane. Un zmeu dăruit bunicului aduce o întâmplare nouă, cu aceleași personaje.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici tot. La concursul de povești al clasei, tema este o continuare. Iată planul unei relatări imaginate, pe care îl poți folosi oricând.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Pornești de la povestea Cățelul de la poarta școlii. În fiecare dimineață, un cățel alb aștepta la poarta școlii. Copiii îl salutau de departe, iar paznicul îi dădea apă. Într-o zi, directoarea l-a dus la veterinar și i-a făcut o căsuță lângă poartă.', s: { obiecte: CATEL } },
  { c: 'C', poza: 'bucuros', t: 'Pornesc de la povestea Cățelul de la poarta școlii. Mi-am imaginat o continuare. Într-o luni dimineață, căsuța era goală, iar noi ne-am îngrijorat.' },
  { c: 'C', poza: 'gandeste', t: 'Am întrebat-o pe doamna învățătoare, iar ea a vorbit cu paznicul. Am aflat că bucătăreasa școlii îl adoptase. Acum cățelul are o curte mare și vine în vizită în fiecare vineri.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus de unde pornești, ai anunțat că ai inventat și ai povestit în ordine, la timpul trecut. Ai adus și o problemă nouă, căsuța goală, rezolvată cu ajutorul unui adult.', s: { obiecte: lumina(PLAN, ['q1', 'q2', 'q4']) } },
  { c: 'B', q: { text: 'Ce a făcut continuarea ușor de urmărit?', rostit: null, var: ['ordinea întâmplărilor', 'cuvintele foarte lungi', 'vorbitul foarte repede'], corect: 'ordinea întâmplărilor', bine: 'Bravo! Întâi căsuța goală, apoi întrebarea, apoi vestea bună. Ascultătorii au urmărit ușor firul.', rau: 'Ascultătorii urmăresc ușor o relatare spusă în ordine: întâi căsuța goală, apoi întrebarea, apoi vestea bună.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum relatăm o întâmplare imaginată.', s: { obiecte: [], card: { titlu: '⭐ Întâmplarea imaginată', randuri: ['Alt final: aleg momentul de schimbare și întreb: Ce-ar fi dacă…?', 'Urmăresc lanțul: din această cauză, de aceea, în cele din urmă.', 'Continuarea: după final, o problemă nouă și rezolvarea ei.', 'Păstrez personajele și regulile lumii poveștii.', 'Anunț: Mi-am imaginat… și povestesc în ordine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alt final pornește de la momentul de schimbare; continuarea aduce o întâmplare nouă, după final.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este momentul de schimbare?', null, 'locul de unde pornește noul final', ['titlul poveștii', 'ultimul cuvânt din text']),
    b('Ce relatare spune ce s-a întâmplat cu adevărat?', null, 'relatarea reală', ['relatarea imaginată', 'continuarea'], 'Relatarea imaginată spune ce am inventat noi.'),
    b('Cu ce cuvinte anunți o întâmplare inventată?', null, 'Mi-am imaginat', ['Știu sigur că', 'Ieri am văzut'], 'Cine ascultă trebuie să știe că povestea e inventată.'),
    // mediu
    e('Ce cuvinte leagă întâmplările dintr-un lanț?', null, 'din această cauză', ['a fost odată', 'sfârșit'], 'Ele arată că o întâmplare o aduce pe următoarea.'),
    e('Care final este o scurtătură de evitat?', null, 'totul a fost un vis', ['problema este rezolvată', 'personajul învață ceva'], 'Visul șterge tot ce s-a întâmplat.'),
    e('Într-o poveste din viața de zi cu zi, ce nu se potrivește?', null, 'bicicleta zboară singură', ['bicicleta face pană', 'bicicleta e nouă'], 'Păstrăm regulile lumii poveștii.'),
    // de gândire
    e('Vulpea din poveste este vicleană. Ce i se potrivește într-o continuare?', null, 'pune la cale un șiretlic', ['devine timidă fără motiv', 'uită cum o cheamă'], 'Felul de a fi al personajului rămâne același.'),
    e('Povestea se termină așa: Mara a învățat să înoate. Care este o continuare, nu un alt final?', null, 'Vara, a înotat în mare cu tata.', ['Mara n-a învățat niciodată.', 'Mara a renunțat din prima zi.'], 'Continuarea păstrează finalul și merge mai departe.'),
  ];
}
