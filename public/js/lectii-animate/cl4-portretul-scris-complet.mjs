// Limba și literatura română, clasa a IV-a (varianta Completă): scriem un portret după un plan simplu, pe larg –
// cele patru etape ale scriitorului (planul, ciorna, textul, revizuirea); termenii (planul simplu, ciorna, textul
// final, alineatul, introducerea, cuprinsul, încheierea, a revizui); cuvintele potrivite: însușiri precise în locul
// celor generale, comparații cu „ca”, verbe de mișcare (portretul în mișcare); trăsătura și dovada; cuvintele de
// legătură între alineate; detaliul fizic care spune ceva despre caracter; capcane: lista cu „are”, amestecul
// (sărim de la cum arată la cum este și înapoi), trăsătura generală și nedovedită, cuvintele care rănesc;
// aplicăm: revizuim portretul bunicului scris de un coleg; lista de verificare finală (și ortografia, punctuația).
// Varianta De bază: cl4-portretul-scris. Texte originale: ciorna Irinei, „Uraganul cu șireturi desfăcute” și
// portretul bunicului Toma, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul-scris-complet', baza: 'cl4-portretul-scris', titlu: 'Scriem un portret după un plan simplu', icon: '✍️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul-scris'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ROZ = '#fbcfe8', LIME = '#d9f99d';
const fr = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: GALBEN });

const ETAPE = [
  ['e1', '🗺️', 'planul'],
  ['e2', '📝', 'ciorna'],
  ['e3', '📄', 'textul'],
  ['e4', '🔍', 'revizuirea'],
].flatMap(([k, e, w], i) => [
  { k: `${k}i`, e, x: 85 + i * 151, y: 120, m: 60 },
  { k, w, box: true, bg: GALBEN, m: 22, x: 85 + i * 151, y: 220 },
]);
const TERMENI = [
  fr('t1', 'planul simplu: întrebările la care răspunde textul', 90, { m: 19, bg: ALB }),
  fr('t2', 'ciorna: ideile notate repede, în cuvinte-cheie', 190, { m: 19, bg: ALB }),
  fr('t3', 'textul final: scris frumos, după ce am corectat', 290, { m: 19, bg: ALB }),
];
const PLAN = [
  ['p1', 'Cine este?', 'introducerea', ALB],
  ['p2', 'Cum arată?', 'cuprinsul', VERDE],
  ['p3', 'Cum este?', 'cuprinsul', LIME],
  ['p4', 'Ce simt eu?', 'încheierea', ROZ],
].flatMap(([k, w, l, bg], i) => [
  { k: `${k}a`, e: '↪️', x: 70, y: 70 + i * 88, m: 34 },
  { k, w, box: true, bg, m: 26, x: 230, y: 70 + i * 88 },
  { k: `${k}l`, w: `alineatul ${i + 1}: ${l}`, m: 19, x: 460, y: 70 + i * 88, c: '#fde68a' },
]);
const PRECIS = [
  fr('x1', 'păr frumos', 70, { m: 28, bg: ROSU, tai: true }),
  fr('x2', 'păr creț și castaniu', 160, { m: 28, bg: VERDE }),
  fr('x3', 'creț ca o claie de frunze uscate', 250, { m: 26, bg: VERDE }),
  { k: 'x4', w: 'însușire precisă + comparație cu ca', m: 20, x: 312, y: 340, c: '#fde68a' },
];
const MISCARE = coloanaCuv([
  ['m1', 'urcă scările câte două'],
  ['m2', 'fluieră când e bine dispus'],
  ['m3', 'își împinge ochelarii pe nas'],
], 90, { m: 26, bg: ALB }, 95);
const LEGATURA = coloanaCuv([
  ['l1', 'Pe lângă asta,'],
  ['l2', 'Mai mult decât atât,'],
  ['l3', 'Dar cel mai mult îmi place că'],
], 90, { m: 28, bg: GALBEN }, 95);
const CIORNA = [
  { k: 'ct', w: 'Ciorna Irinei: Vlad, fratele meu', m: 22, x: 312, y: 32, c: '#fde68a' },
  ...[
    ['Cine este?', 'fratele meu mai mare, 13 ani', ALB],
    ['Cum arată?', 'înalt, păr creț, hanorac galben, șireturi desfăcute', VERDE],
    ['Cum este?', 'glumeț, mă ajută la teme, cam grăbit', LIME],
    ['Ce simt eu?', 'drag, mândrie', ROZ],
  ].flatMap(([q, r, bg], i) => [
    { k: `cq${i}`, w: q, box: true, bg, m: 20, x: 85, y: 100 + i * 80 },
    { k: `cr${i}`, w: r, box: true, m: 15, x: 390, y: 100 + i * 80 },
  ]),
];
const VLAD = [
  { k: 'vt', w: 'Uraganul cu șireturi desfăcute', m: 22, x: 312, y: 28, c: '#fde68a' },
  ...[
    ['v1', 'Vlad este fratele meu mai mare și are 13 ani.', ALB],
    ['v2', 'E înalt și slab, cu părul creț și negru ca smoala.', VERDE],
    ['v3', 'Poartă un hanorac galben, iar șireturile', VERDE],
    ['v4', 'îi sunt mereu desfăcute: n-are timp să le lege!', VERDE],
    ['v5', 'Vlad e glumețul casei: imită vocile din desene.', LIME],
    ['v6', 'Pe lângă asta, mă ajută la teme cu răbdare.', LIME],
    ['v7', 'Când râdem împreună, sunt mândră de fratele meu.', ROZ],
  ].map(([k, w, bg], i) => ({ k, w, bg, box: true, m: 17, x: 312, y: 72 + i * 47 })),
];
const ANDREI = [
  { k: 'at', w: 'Bunicul meu', m: 24, x: 312, y: 36, c: '#fde68a' },
  ...coloanaCuv([
    ['a1', 'Bunicul meu e bun. Are păr alb.'],
    ['a2', 'Are ochelari. Are o grădină.'],
    ['a3', 'E bun. Îmi place de el.'],
  ], 120, { m: 26, bg: ROSU }, 90),
];
const TOMA = [
  { k: 'at', w: 'Grădinarul cu ochelari', m: 24, x: 312, y: 30, c: '#fde68a' },
  ...[
    ['a1', 'Bunicul Toma este tatăl mamei mele.', ALB],
    ['a2', 'Are părul alb ca puful de păpădie,', VERDE],
    ['a3', 'iar prin ochelari privește blând.', VERDE],
    ['a4', 'Este harnic: din zori până seara lucrează în grădină.', LIME],
    ['a5', 'E și darnic: ne umple coșul cu cele mai bune roșii.', LIME],
    ['a6', 'Lângă bunicul, timpul trece mai frumos.', ROZ],
  ].map(([k, w, bg], i) => ({ k, w, bg, box: true, m: 18, x: 312, y: 80 + i * 52 })),
];
const LISTA = coloanaCuv([
  ['z1', '✅ Am urmat planul, alineat cu alineat?'],
  ['z2', '✅ Însușiri precise și comparații?'],
  ['z3', '✅ Fiecare trăsătură are o faptă?'],
  ['z4', '✅ Ortografia și punctuația sunt corecte?'],
  ['z5', '✅ Am un titlu potrivit?'],
], 50, { m: 22, bg: GALBEN }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să scriem un portret după un plan simplu. Lucrăm ca scriitorii adevărați, de la prima idee până la textul gata de citit.' },
  { c: 'C', poza: 'gandeste', t: 'Am citit portrete frumoase în cărți. Pot să scriu și eu unul la fel?' },
  { c: 'B', poza: 'arata', t: 'Sigur că poți! Secretul este drumul pe care îl urmezi. Scriitorii trec prin patru etape: fac planul, adună ideile pe ciornă, scriu textul și apoi îl revizuiesc.', s: { obiecte: ETAPE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată termenii lecției. Planul simplu este lista de întrebări la care răspunde textul. Ciorna este foaia pe care notăm ideile repede, fără grija greșelilor. Textul final îl scriem frumos, după ce am corectat ciorna.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Planul portretului are patru întrebări, iar fiecare răspuns devine un alineat. Primul alineat este introducerea, ultimul este încheierea, iar cele două din mijloc formează cuprinsul.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'De unde știe cititorul că începe o idee nouă?', rostit: null, var: ['de la alineat', 'de la titlu', 'de la virgulă'], corect: 'de la alineat', bine: 'Corect! Alineatul începe pe un rând nou, puțin mai la dreapta. Cititorul vede dintr-o privire unde începe o idee nouă.', rau: 'Titlul este unul singur, iar virgula desparte cuvinte. O idee nouă începe cu un alineat: pe rând nou, puțin mai la dreapta.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Pentru cum arată, alegem însușiri precise. În loc de păr frumos, scriem păr creț și castaniu. O comparație cu ca îl ajută pe cititor să vadă: creț ca o claie de frunze uscate.', s: { obiecte: PRECIS } },
  { c: 'B', poza: 'arata', t: 'Un portret prinde viață când omul se mișcă. Folosim verbe potrivite: urcă scările câte două, fluieră, își împinge ochelarii pe nas. Din mișcări îl vedem ca într-un film.', s: { obiecte: MISCARE } },
  { c: 'B', q: { text: 'Care propoziție descrie mai precis?', rostit: null, var: ['Are ochii albaștri ca cerul.', 'Are ochii frumoși.', 'Are niște ochi.'], corect: 'Are ochii albaștri ca cerul.', bine: 'Bravo! Albaștri este o însușire precisă, iar comparația cu cerul ne ajută să vedem culoarea.', rau: 'Frumoși nu ne spune cum sunt ochii. Albaștri ca cerul ne arată exact culoarea lor.' }, s: { obiecte: [{ k: 'oc', e: '👀', x: 312, y: 200, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru cum este, folosim formula: trăsătura, apoi dovada. Bunica este darnică: tricotează fulare pentru toți nepoții. Fără dovadă, cititorul trebuie să ne creadă pe cuvânt.' },
  { c: 'B', poza: 'arata', t: 'Alineatele se leagă prin cuvinte de legătură: pe lângă asta, mai mult decât atât, dar cel mai mult îmi place că. Ele duc cititorul ușor de la o idee la alta.', s: { obiecte: LEGATURA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Irina vrea să-l descrie pe Vlad, fratele ei mai mare. Uite ciorna ei, cu cuvinte-cheie în dreptul fiecărei întrebări din plan.', s: { obiecte: CIORNA } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu alineatul despre cum arată. Vlad e înalt și slab, cu părul creț. Are un hanorac galben. Are șireturile mereu desfăcute.', s: { obiecte: lumina(CIORNA, ['cq1', 'cr1']) } },
  { c: 'B', poza: 'arata', t: 'Bun început! Ai mers de la întreg la detalii. Dar cuvântul are apare de două ori la rând. Le putem lega: Poartă un hanorac galben, iar șireturile îi sunt mereu desfăcute.' },
  { c: 'B', q: { text: 'Ce ne spun șireturile mereu desfăcute despre Vlad?', rostit: null, var: ['e mereu grăbit', 'e foarte ordonat', 'e supărat'], corect: 'e mereu grăbit', bine: 'Corect! Un detaliu fizic ne spune ceva despre caracter. Vlad nu are răbdare nici să-și lege șireturile.', rau: 'Cine are mereu șireturile desfăcute nu are timp să le lege. Detaliul ne arată un băiat grăbit.' }, s: { obiecte: lumina(CIORNA, 'cr1') } },
  { c: 'B', q: { text: 'Care faptă dovedește că Vlad e glumeț?', rostit: null, var: ['imită vocile din desene', 'are părul creț', 'poartă un hanorac'], corect: 'imită vocile din desene', bine: 'Bravo! Părul și hanoracul spun cum arată Vlad. Vocile imitate sunt o faptă care arată că e glumeț.', rau: 'Părul și hanoracul se văd, deci arată cum arată el. Vocile imitate din desene dovedesc că e glumeț.' }, s: { obiecte: lumina(CIORNA, ['cq2', 'cr2']) } },
  { c: 'B', poza: 'arata', t: 'Iată textul Irinei, pe alineate. Are și un titlu care trezește curiozitatea: Uraganul cu șireturi desfăcute. Observă cuvântul de legătură pe lângă asta și încheierea, care spune ce simte Irina.', s: { obiecte: VLAD } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place că Irina a scris și ce nu-i iese lui Vlad, dar cu blândețe. Pare chiar viu!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lista cu are. Are păr alb. Are ochelari. Are baston. Sună ca o listă de cumpărături. Legăm propozițiile și schimbăm verbele: poartă, privește, se sprijină.', s: { obiecte: [fr('k1', 'Are păr alb. Are ochelari. Are baston.', 120, { m: 24, bg: ROSU, tai: true }), fr('k2', 'Părul îi e alb, iar prin ochelari privește blând.', 250, { m: 21, bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: amestecul. E înalt. E glumeț. Are ochi verzi. Ne ajută. Sărim de la cum arată la cum este și înapoi, iar cititorul se încurcă. Ținem ordinea planului.', s: { obiecte: [fr('k1', 'E înalt. E glumeț. Are ochi verzi. Ne ajută.', 160, { m: 22, bg: ROSU, tai: true })] } },
  { c: 'B', q: { text: 'În ce alineat mutăm propoziția „Îi place să-și ajute vecinii.”?', rostit: 'În ce alineat mutăm propoziția: îi place să-și ajute vecinii?', var: ['la cum este', 'la cum arată', 'la titlu'], corect: 'la cum este', bine: 'Bravo! Ajutorul dat vecinilor este o faptă, iar faptele arată cum este omul.', rau: 'Ajutorul nu se vede pe chip. Este o faptă, deci merge în alineatul despre cum este persoana.' }, s: { obiecte: [fr('k1', 'Îi place să-și ajute vecinii.', 200, { m: 30, bg: ALB })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: trăsătura generală, fără dovadă. E bun scris de două ori nu ne spune mare lucru. Alegem un cuvânt mai precis, ca darnic, răbdător sau săritor, și îl dovedim printr-o faptă.', s: { obiecte: [fr('k1', 'E bun. E foarte bun.', 120, { m: 30, bg: ROSU, tai: true }), fr('k2', 'E săritor: ne repară bicicletele.', 250, { m: 28, bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: cuvintele care rănesc. Un portret nu este o glumă pe seama cuiva. Scriem adevărul cu blândețe, fără porecle. Iar dacă îl citim altora, îi cerem voie persoanei descrise.' },
  { c: 'B', q: { text: 'Care propoziție descrie cu respect?', rostit: null, var: ['Are obrajii rotunzi și rumeni.', 'Are fața ca o minge umflată.'], corect: 'Are obrajii rotunzi și rumeni.', bine: 'Corect! Spunem același lucru, dar cu blândețe. Persoana descrisă s-ar bucura să citească.', rau: 'A doua propoziție râde de felul în care arată cineva și îl poate răni. Alegem cuvinte calde: obrajii rotunzi și rumeni.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Andrei a scris despre bunicul lui, dar textul are nevoie de revizuire. A revizui înseamnă a reciti textul și a-l îmbunătăți: cuvinte mai bune, ordine, dovezi.', s: { obiecte: ANDREI } },
  { c: 'B', q: { text: 'Ce lipsește cel mai mult din textul lui Andrei?', rostit: null, var: ['faptele care dovedesc', 'un titlu mai lung', 'încă un are'], corect: 'faptele care dovedesc', bine: 'Bravo! Andrei scrie de două ori că bunicul e bun, dar nu ne spune ce face. Fără fapte, nu-l cunoaștem.', rau: 'Andrei spune că bunicul e bun, dar nu arată nicio faptă. Trăsăturile au nevoie de dovezi.' }, s: { obiecte: lumina(ANDREI, ['a1', 'a3']) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să ajut? Bunicul are o grădină. Poate scriem ce face în ea și ce ne dă din ea!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa a făcut Andrei. Uite textul revizuit. Însușirile sunt precise, fiecare trăsătură are o faptă, iar încheierea spune ce simte el lângă bunic.', s: { obiecte: TOMA } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, citește-ți textul cu voce tare și treci prin lista de verificare. Nu uita de ortografie și de punctuație: și ele fac parte din revizuire.', s: { obiecte: LISTA } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu drumul: plan, ciornă, text pe alineate și revizuire. Mă apuc de portretul cuiva drag!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un portret după un plan simplu.', s: { obiecte: [], card: { titlu: '⭐ Scriem un portret', randuri: ['Patru etape: planul, ciorna, textul, revizuirea.', 'Planul: Cine este? Cum arată? Cum este? Ce simt eu?', 'Fiecare răspuns devine un alineat, legat de cel dinainte.', 'Însușiri precise, comparații, verbe de mișcare.', 'Trăsătura cu fapta ei, spusă cu blândețe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: Cine este? Cum arată? Cum este? Ce simt eu?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce întrebare din plan deschide portretul?', null, 'Cine este?', ['Ce simt eu?', 'Cum este?'], 'Introducerea spune pe cine descriem.'),
    b('Unde notăm repede ideile, înainte de textul final?', null, 'pe ciornă', ['în titlu', 'în încheiere'], 'Pe ciornă notăm cuvinte-cheie.'),
    b('„Poartă o rochie cu buline.” La ce întrebare din plan răspunde?', 'Poartă o rochie cu buline. La ce întrebare din plan răspunde?', 'Cum arată?', ['Cum este?', 'Ce simt eu?'], 'Ce se vede arată cum arată persoana.'),
    // mediu
    e('Cum începe un alineat?', null, 'pe un rând nou', ['după o virgulă', 'în mijlocul rândului'], 'Alineatul începe pe rând nou, puțin mai la dreapta.'),
    e('Care însușire este mai precisă?', null, 'păr creț și roșcat', ['păr frumos', 'păr obișnuit'], 'Însușirea precisă ne ajută să vedem persoana.'),
    e('Care propoziție dovedește că Ana e harnică?', null, 'Udă zilnic florile din clasă.', ['Are ochii negri.', 'Poartă o rochie verde.'], 'Trăsătura se dovedește printr-o faptă.'),
    // de gândire
    e('Ce greșeală are: „Are ochi verzi. Are păr scurt. Are bască.”', 'Ce greșeală are textul: are ochi verzi, are păr scurt, are bască?', 'repetă cuvântul are', ['nu spune cum arată', 'are prea multe alineate'], 'Legăm propozițiile și schimbăm verbele: poartă, privește.'),
    e('Vrei să citești clasei portretul unui coleg. Ce faci întâi?', null, 'îi cer voie', ['schimb culoarea foii', 'îl citesc pe ascuns'], 'Scriem cu respect și cerem voie persoanei descrise.'),
  ];
}
