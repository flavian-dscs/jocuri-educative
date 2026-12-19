// Limba și literatura română, clasa a III-a (varianta Completă): descriem o ființă (oral) – portretul (descrierea
// unei persoane); trăsăturile fizice (cum arată) și trăsăturile morale sau de caracter (cum este, dovedite prin
// fapte); cele trei părți ale descrierii (introducere, cuprins, încheiere); ordinea portretului fizic (întregul,
// apoi de sus în jos, apoi mișcările și glasul); însușiri precise, comparații, verbe de mișcare; ce spunem în plus
// la un animal (blană, pene sau solzi, hrană, obiceiuri); capcane: lista cu „are”, trăsătura nedovedită, cuvintele
// care jignesc (cerem acordul colegului), amestecul; aplicăm: vorbim în fața clasei și portretul-ghicitoare.
// Varianta De bază: cl3-descrierea-fiintei. Model original: „Bunicul Ilie”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-fiintei-complet', baza: 'cl3-descrierea-fiintei', titlu: 'Descriem o ființă: animalul preferat, colegul de bancă', icon: '🐈', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-fiintei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const TRASATURI = [
  { k: 'tf', w: 'trăsături fizice', l: 'cum arată: le vedem', box: true, bg: ALB, m: 24, x: 160, y: 60 },
  { k: 'tm', w: 'trăsături morale', l: 'cum este: din fapte', box: true, bg: VERDE, m: 24, x: 464, y: 60 },
  ...coloanaCuv([['f1', 'înaltă'], ['f2', 'ochi albaștri'], ['f3', 'păr cărunt']], 170, { m: 24 }, 75, 160),
  ...coloanaCuv([['m1', 'răbdătoare'], ['m2', 'glumeață'], ['m3', 'harnică']], 170, { m: 24 }, 75, 464),
];
const PARTI = [
  { k: 'p1', w: 'Introducerea: pe cine descriem, de unde îl cunoaștem', box: true, bg: ALB, m: 19, x: 312, y: 70 },
  { k: 'p2', w: 'Cuprinsul: portretul, cum arată și cum este', box: true, bg: GALBEN, m: 19, x: 312, y: 190 },
  { k: 'p3', w: 'Încheierea: ce simțim pentru el', box: true, bg: VERDE, m: 19, x: 312, y: 310 },
];
const ORDINE = coloanaCuv([
  ['o1', '1. întregul: vârsta, înălțimea'],
  ['o2', '2. capul: părul, ochii, fața'],
  ['o3', '3. corpul: mâinile, hainele sau blana'],
  ['o4', '4. mișcările și glasul'],
], 70, { m: 22, bg: '#e0f2fe' }, 85);
const BUNIC = [
  { k: 'titlu', w: 'Bunicul Ilie', m: 24, x: 312, y: 30, c: '#fde68a' },
  ...coloanaCuv([
    ['c0', 'Bunicul meu, Ilie, locuiește la țară. Îl vizitez în fiecare vară.'],
    ['c1', 'Este un om înalt și puțin adus de spate.'],
    ['c2', 'Părul îi e alb ca laptele, iar ochii albaștri îi zâmbesc mereu.'],
    ['c3', 'Merge rar, sprijinit în baston, și vorbește domol, cu glas gros.'],
    ['c4', 'E harnic: se trezește odată cu soarele și îngrijește livada.'],
    ['c5', 'E glumeț: la masă ne spune ghicitori până râdem cu toții.'],
    ['c6', 'Lângă bunicul Ilie mă simt mereu în siguranță.'],
  ], 75, { m: 15 }, 48),
];
const bunic = (chei, bg = GALBEN) => cu(BUNIC, chei, { lumina: true, bg });
const CUVINTE = [
  { k: 'w1', w: 'însușiri', l: 'aspre, stufoasă, domol', box: true, bg: ALB, m: 26, x: 312, y: 70 },
  { k: 'w2', w: 'comparații', l: 'alb ca laptele', box: true, bg: GALBEN, m: 26, x: 312, y: 190 },
  { k: 'w3', w: 'verbe de mișcare', l: 'merge rar, zâmbesc, țopăie', box: true, bg: VERDE, m: 26, x: 312, y: 310 },
];
const ANIMAL = [
  { k: 'ae', e: '🐾', m: 80, x: 312, y: 60 },
  ...coloanaCuv([['a1', 'blană, pene sau solzi?'], ['a2', 'cum se mișcă?'], ['a3', 'ce mănâncă?'], ['a4', 'ce obiceiuri are?']], 150, { m: 24, bg: '#e0f2fe' }, 65),
];
const PLANMIC = coloanaCuv([['n1', 'Introducerea'], ['n2', 'Cum arată'], ['n3', 'Cum este: o faptă'], ['n4', 'Încheierea']], 80, { bg: '#e0f2fe', m: 19 }, 75, 460);
const PUFI = [{ k: 'pf', e: '🐇', x: 160, y: 190, m: 150 }, ...PLANMIC];
const LISTA = [
  { k: 'r0', w: 'Are păr negru. Are ochi verzi. Are pistrui.', box: true, bg: ROSU, tai: true, m: 20, x: 312, y: 110 },
  { k: 'r1', w: 'Părul negru îi cade pe umeri,', box: true, bg: VERDE, m: 22, x: 312, y: 230 },
  { k: 'r2', w: 'iar ochii verzi strălucesc deasupra pistruilor.', box: true, bg: VERDE, m: 22, x: 312, y: 295 },
];
const GHICI = coloanaCuv([
  ['g1', 'Trăiește în pădure, sus, în copaci.'],
  ['g2', 'E mică și ageră, cu blana roșcată.'],
  ['g3', 'Are o coadă stufoasă ca un pămătuf.'],
  ['g4', 'Ronțăie alune și ascunde provizii pentru iarnă.'],
], 90, { m: 22, bg: '#e0f2fe' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că o ființă are un fel de a arăta și un fel de a fi. Azi învățăm să facem, cu vorbe, un portret adevărat al unui om sau al unui animal drag.' },
  { c: 'C', poza: 'gandeste', t: 'Un portret? Credeam că portretele se pictează!' },
  { c: 'B', poza: 'arata', t: 'Pictorul și cel care descrie fac același lucru: ne arată o ființă, ca s-o vedem și fără să fie de față. Pictorul folosește culori, noi folosim cuvinte.', s: { obiecte: [{ k: 'pi', e: '🖼️', m: 110, x: 170, y: 160 }, { k: 'sc', e: '✍️', m: 110, x: 454, y: 160 }, { k: 'pl', w: 'cu culori', box: true, m: 22, x: 170, y: 300 }, { k: 'sl', w: 'cu cuvinte', box: true, bg: GALBEN, m: 22, x: 454, y: 300 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Descrierea unei persoane se numește portret. În portret avem două feluri de trăsături. Trăsăturile fizice spun cum arată ființa: le vedem cu ochii. Trăsăturile morale, sau de caracter, spun cum este: le descoperim din fapte.', s: { obiecte: TRASATURI } },
  { c: 'B', q: { text: 'Care este o trăsătură morală?', rostit: null, var: ['răbdător', 'cărunt', 'scund'], corect: 'răbdător', bine: 'Bravo! Răbdarea nu se vede cu ochii. O descoperim din felul în care se poartă cineva.', rau: 'Cărunt și scund se văd cu ochii: sunt trăsături fizice. Răbdător spune cum este omul.' }, s: { obiecte: TRASATURI } },
  { c: 'B', poza: 'arata', t: 'Descrierea are trei părți, ca orice compunere. Introducerea spune pe cine descriem și de unde îl cunoaștem. Cuprinsul face portretul. Încheierea spune ce simțim pentru acea ființă.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'În cuprins mergem în ordine, ca o cameră de filmat. Întâi ființa întreagă: vârsta, înălțimea. Apoi de sus în jos: părul, ochii, fața. Apoi corpul, hainele sau blana, iar la sfârșit mișcările și glasul.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Ascultă un portret scris de mine: Bunicul Ilie. Introducerea: Bunicul meu, Ilie, locuiește la țară. Îl vizitez în fiecare vară.', s: { obiecte: bunic('c0', ALB) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul, întâi trăsăturile fizice: Este un om înalt și puțin adus de spate. Părul îi e alb ca laptele, iar ochii albaștri îi zâmbesc mereu.', s: { obiecte: bunic(['c1', 'c2']) } },
  { c: 'B', poza: 'arata', t: 'Apoi mișcările și glasul: Merge rar, sprijinit în baston, și vorbește domol, cu glas gros. Simți cum îl vezi venind pe cărare?', s: { obiecte: bunic('c3') } },
  { c: 'B', q: { text: 'Ce comparație descrie părul bunicului?', rostit: null, var: ['alb ca laptele', 'adus de spate', 'domol și gros'], corect: 'alb ca laptele', bine: 'Bravo! Comparația leagă părul de ceva cunoscut, laptele, ca să ni-l închipuim.', rau: 'Comparația are cuvântul ca: părul îi e alb ca laptele.' }, s: { obiecte: bunic('c2') } },
  { c: 'B', poza: 'arata', t: 'Acum trăsăturile morale, dovedite prin fapte. E harnic: se trezește odată cu soarele și îngrijește livada. E glumeț: la masă ne spune ghicitori până râdem cu toții.', s: { obiecte: bunic(['c4', 'c5'], VERDE) } },
  { c: 'B', poza: 'arata', t: 'Și încheierea, cu ce simt: Lângă bunicul Ilie mă simt mereu în siguranță.', s: { obiecte: bunic('c6', VERDE) } },
  { c: 'B', q: { text: 'Ce faptă arată că bunicul e glumeț?', rostit: null, var: ['spune ghicitori la masă', 'are ochii albaștri', 'merge cu baston'], corect: 'spune ghicitori la masă', bine: 'Corect! Fapta dovedește trăsătura: ghicitorile îi fac pe toți să râdă.', rau: 'Ochii și bastonul țin de cum arată. Glumeț se dovedește prin faptă: spune ghicitori la masă.' }, s: { obiecte: bunic('c5', VERDE) } },
  { c: 'B', poza: 'arata', t: 'Ai observat cuvintele care dau viață portretului? Însușirile arată cum e ceva: aspre, stufoasă, domol. Comparațiile apropie două lucruri. Verbele de mișcare ne arată ființa în acțiune.', s: { obiecte: CUVINTE } },
  { c: 'B', poza: 'arata', t: 'Și animalele au portretul lor. La un animal spunem dacă are blană, pene sau solzi, cum se mișcă, ce mănâncă și ce obiceiuri are. Caracterul lui se vede tot din fapte: e jucăuș, fricos sau prietenos.', s: { obiecte: ANIMAL } },
  { c: 'B', q: { text: 'Ce spunem în plus când descriem un animal?', rostit: null, var: ['ce mănâncă', 'ce meserie are', 'în ce clasă e'], corect: 'ce mănâncă', bine: 'Bravo! Hrana și obiceiurile fac portretul unui animal complet.', rau: 'Animalele nu au meserii și nu merg la școală. Spunem ce mănâncă și ce obiceiuri au.' }, s: { obiecte: ANIMAL } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Descrie-mi un animal drag, după plan.', s: { obiecte: PUFI } },
  { c: 'C', poza: 'gandeste', t: 'Iepurașul meu, Pufi, e foarte frumos. Are blana albă. E bun. Are urechi. Îl iubesc.' },
  { c: 'B', poza: 'arata', t: 'E un început, dar e prea puțin. Frumos și bun nu ne arată nimic precis. Spune cât de mare e, cum sunt urechile, și dovedește cu o faptă cum este.', s: { obiecte: cu(PUFI, 'n2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pufi, iepurașul meu, stă într-o cușcă mare, în balcon. E cât o pâine, cu blana albă și moale ca vata. Urechile lungi îi stau ridicate ca două antene. Când aude punga cu morcovi, țopăie repede spre ușa cuștii. Îl iubesc, pentru că mă face să râd.' },
  { c: 'B', poza: 'bucuros', t: 'Acum da! Ai introducere, portret în ordine, comparații și o faptă care arată cât de jucăuș și pofticios e Pufi. Și ai încheiat cu ce simți.', s: { obiecte: PUFI.map((o) => (o.k.startsWith('n') ? { ...o, bg: VERDE } : o)) } },
  { c: 'B', q: { text: 'Ce comparație a folosit copilul pentru urechi?', rostit: null, var: ['ca două antene', 'moale ca vata', 'cât o pâine'], corect: 'ca două antene', bine: 'Corect! Urechile ridicate ca două antene: parcă le vedem.', rau: 'Moale ca vata e blana, cât o pâine e mărimea. Urechile stau ridicate ca două antene.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lista cu are. Are păr negru. Are ochi verzi. Are pistrui. Sună ca o listă de cumpărături. Leagă ideile și schimbă verbele: părul îi cade, ochii strălucesc.', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: spunem trăsătura, dar nu o dovedim. Maria este bună nu ne arată nimic. Maria își împarte gustarea cu colegul care și-a uitat-o acasă. Acum vedem cu adevărat că e bună.', s: { obiecte: [{ k: 'k1', w: 'Maria este bună.', box: true, bg: ROSU, m: 26, x: 312, y: 120 }, { k: 'k2', w: 'Maria își împarte gustarea cu un coleg.', box: true, bg: VERDE, m: 22, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Care propoziție dovedește că Dan e curajos?', rostit: null, var: ['A apărat un coleg mai mic.', 'Dan este curajos.', 'Dan are ochii negri.'], corect: 'A apărat un coleg mai mic.', bine: 'Bravo! Fapta arată curajul, nu doar îl numește.', rau: 'Dan este curajos doar numește trăsătura, iar ochii negri țin de cum arată. Fapta e: a apărat un coleg mai mic.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele care jignesc. Nu descriem pe nimeni ca să râdem de el. Portretul unui coleg e un dar: îl facem cu respect. Iar dacă îl citim în fața clasei, îi cerem întâi acordul.', s: { obiecte: [{ k: 'ini', e: '🤝', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: amestecul. Ochii, apoi caracterul, apoi iar părul, apoi iar ochii. Cine ascultă se încurcă. Întâi tot portretul fizic, în ordine, apoi trăsăturile morale.', s: { obiecte: ORDINE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Descrierea o spunem adesea cu voce tare, în fața clasei. Vorbim rar și clar, privim spre colegi și nu ne ascundem după foaie. Hai să facem un joc: portretul-ghicitoare.' },
  { c: 'B', poza: 'arata', t: 'Ascultă: Trăiește în pădure, sus, în copaci. E mică și ageră, cu blana roșcată. Are o coadă stufoasă ca un pămătuf. Ronțăie alune și ascunde provizii pentru iarnă.', s: { obiecte: GHICI } },
  { c: 'B', q: { text: 'Ce animal am descris?', rostit: null, var: ['veverița', 'vulpea', 'ariciul'], corect: 'veverița', bine: 'Corect! Mică, roșcată, cu coadă stufoasă, trăiește în copaci: e veverița.', rau: 'Vulpea nu trăiește în copaci, iar ariciul are țepi. E veverița.' }, s: { obiecte: [...GHICI, { k: 'vv', e: '🐿️', m: 60, x: 560, y: 340 }] } },
  { c: 'B', q: { text: 'Ce indiciu arată un obicei al ei, nu cum arată?', rostit: null, var: ['ascunde provizii', 'blana roșcată', 'coada stufoasă'], corect: 'ascunde provizii', bine: 'Bravo! Blana și coada țin de înfățișare. Proviziile pentru iarnă sunt un obicei.', rau: 'Blana și coada se văd: sunt trăsături fizice. Obiceiul este că ascunde provizii pentru iarnă.' }, s: { obiecte: cu(GHICI, 'g4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Acum eu! E o doamnă blândă, cu ochelari și părul prins în coc. Vorbește încet și ne citește o poveste în fiecare dimineață. Cu ea am învățat să scriem frumos. Cine este?' },
  { c: 'B', poza: 'bucuros', t: 'Doamna învățătoare, desigur! Ai făcut-o cu respect, în ordine și cu fapte. Un portret pe care ea s-ar bucura să-l audă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem portretul unei ființe.', s: { obiecte: [], card: { titlu: '⭐ Descrierea unei ființe', randuri: ['Portretul are introducere, cuprins și încheiere.', 'Trăsăturile fizice spun cum arată; le descriem de sus în jos.', 'Trăsăturile morale spun cum este; le dovedim prin fapte.', 'Folosim însușiri precise, comparații și verbe de mișcare.', 'Cuvinte frumoase și adevărate; cerem acordul colegului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cum arată se vede cu ochii. Cum este se dovedește prin fapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Care cuvânt arată o trăsătură fizică?', null, 'cărunt', ['harnic', 'glumeț']),
    b('Care este o comparație?', null, 'moale ca vata', ['foarte moale', 'moale și albă'], 'Comparația leagă două lucruri prin cuvântul ca.'),
    b('Cum se numește descrierea unei persoane?', null, 'portret', ['povestire', 'dialog'], 'Ca la pictură: portretul ne arată o persoană.'),
    // mediu
    e('Care cuvânt arată o trăsătură morală?', null, 'răbdător', ['înalt', 'pistruiat']),
    e('Ce faptă arată că un copil e darnic?', null, 'își împarte gustarea', ['are ochi verzi', 'e cel mai înalt']),
    e('În ce ordine descriem cum arată cineva?', null, 'de sus în jos', ['la întâmplare', 'întâi caracterul'], 'Întâi întregul, apoi părul, ochii, fața, apoi corpul.'),
    // de gândire
    e('Are urechi lungi. Are coadă scurtă. Are blană gri. Ce trebuie îmbunătățit?', null, 'repetarea lui are', ['culoarea blănii', 'lungimea urechilor'], 'Leagă ideile și folosește verbe diferite.'),
    e('Are blana în dungi, toarce și prinde șoareci. Ce animal este?', null, 'pisica', ['câinele', 'iepurele'], 'Gândește-te care animal toarce.'),
  ];
}
