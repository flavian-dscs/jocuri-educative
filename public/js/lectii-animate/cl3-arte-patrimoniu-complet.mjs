// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): patrimoniul – moștenirea de la înaintași;
// patrimoniul familiei, local, național și mondial (UNESCO); patrimoniul material (bisericile de lemn din Maramureș,
// bisericile pictate din nordul Moldovei, satele cu biserici fortificate din Transilvania) și imaterial (Călușul, doina,
// colindatul în ceată bărbătească, mărțișorul, arta cămășii cu altiță, ceramica de Horezu); părțile iei (altița,
// încrețul, râurile); motivele stilizate (spicul, rozeta, linia frântă, pomul vieții, funia răsucită); obiectul și
// meșteșugul; capcane (doar ce e vechi și scump, catrința față de ie, monumentele stricate); aplicăm: fișa de patrimoniu
// (Ce este? Unde se află? Din ce e făcută? De ce o prețuim?), cu desen pe un șablon de ie. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-patrimoniu-complet', baza: 'cl3-arte-patrimoniu', titlu: 'Patrimoniul local: case, port și obiceiuri', icon: '🏡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-patrimoniu-local'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MOSTENIRE = [
  { k: 'def', w: 'patrimoniu = moștenire', box: true, bg: '#fde68a', m: 28, x: 312, y: 60 },
  ...rand([['bunici', '👵', 'înaintașii'], ['noi', '🧒', 'noi'], ['urmasi', '👶', 'cei care vin']], 200, { m: 90 }),
];
const NIVELURI = coloanaCuv([
  ['n1', '🏠 al familiei: rețete, povești, obiecte'],
  ['n2', '🏘️ local: al satului sau al orașului'],
  ['n3', '🇷🇴 național: al întregii țări'],
  ['n4', '🌍 mondial: pe listele UNESCO'],
], 80, { m: 22 }, 75);
const FELURI = [
  { k: 'mat', w: 'material', l: 'îl putem atinge', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 60 },
  { k: 'imat', w: 'imaterial', l: 'îl știm și îl facem', box: true, bg: '#fbcfe8', m: 28, x: 454, y: 60 },
  ...coloanaCuv([['m1', 'clădiri, porți'], ['m2', 'haine, vase'], ['m3', 'unelte, lăzi']], 170, { m: 22 }, 70, 170),
  ...coloanaCuv([['i1', 'cântece, dansuri'], ['i2', 'obiceiuri'], ['i3', 'meșteșuguri']], 170, { m: 22 }, 70, 454),
];
const LEMN = [
  { k: 'bis', e: '⛪', l: 'Ieud, Bârsana, Șurdești', x: 312, y: 120, m: 130 },
  { k: 'sind', w: 'acoperiș de șindrilă, turlă subțire', box: true, bg: '#fde68a', m: 22, x: 312, y: 300 },
];
const MONUMENTE = coloanaCuv([
  ['u1', '⛪ bisericile de lemn din Maramureș'],
  ['u2', '🎨 bisericile pictate din nordul Moldovei'],
  ['u3', '🏰 satele cu biserici fortificate'],
], 100, { m: 22 }, 90);
const IMATERIAL = coloanaCuv([
  ['x1', '💃 Călușul'],
  ['x2', '🎵 doina'],
  ['x3', '⭐ colindatul în ceată bărbătească'],
  ['x4', '🎀 mărțișorul'],
  ['x5', '👚 arta cămășii cu altiță'],
  ['x6', '🏺 ceramica de Horezu'],
], 45, { m: 20, bg: '#fbcfe8' }, 62);
const IE = [
  { k: 'ie', e: '👚', x: 150, y: 190, m: 150 },
  ...coloanaCuv([['a1', 'altița: pe umăr'], ['a2', 'încrețul: sub altiță'], ['a3', 'râurile: pe mânecă']], 100, { m: 24 }, 90, 420),
];
const MOTIVE = [['spic', '🌾', 'spicul', 80], ['soare', '☀️', 'rozeta', 230], ['val', '〰️', 'linia frântă', 390], ['pom', '🌳', 'pomul vieții', 545]].map(([k, e, l, x]) => ({ k, e, l, x, y: 150, m: 80 }));
const HOREZU = rand([['farf', '🍽️', 'farfuria'], ['corn', '🪶', 'cornul cu pană'], ['cocos', '🐓', 'cocoșul']], 150, { m: 90 });
const CAPCANE = coloanaCuv([
  ['c1', 'doar ce e vechi și scump'],
  ['c2', 'confundăm ia cu catrința'],
  ['c3', 'stricăm un monument'],
], 100, { m: 24, bg: '#fee2e2' }, 90);
const PORT = coloanaCuv([
  ['o1', '👚 ia: cămașa cu altiță'],
  ['o2', '🧶 catrința: țesută din lână, peste ie'],
  ['o3', '👞 opincile: din piele, cu nojițe'],
], 100, { m: 22 }, 90);
const FISA = coloanaCuv([
  ['f1', 'Ce este?'],
  ['f2', 'Unde se află?'],
  ['f3', 'Din ce e făcută?'],
  ['f4', 'De ce o prețuim?'],
], 80, { m: 24 }, 75);
const FISA_PLINA = coloanaCuv([
  ['f1', 'Ce este? O farfurie de ceramică.'],
  ['f2', 'Unde se află? La Horezu, în Vâlcea.'],
  ['f3', 'Din ce? Din lut ars, pictat cu cornul.'],
  ['f4', 'De ce? Meșteșugul ei e în UNESCO.'],
], 80, { m: 22 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi explorăm pe larg patrimoniul: ce înseamnă, ce feluri are și ce comori din România sunt prețuite în toată lumea.' },
  { c: 'B', poza: 'arata', t: 'Cuvântul patrimoniu înseamnă moștenire. Sunt lucrurile și știința primite de la înaintași, pe care le păstrăm și le dăm mai departe celor care vin după noi.', s: { obiecte: MOSTENIRE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și rețeta de cozonac a bunicii este patrimoniu?' },
  { c: 'B', poza: 'bucuros', t: 'Este o parte din patrimoniul familiei tale! Patrimoniul poate fi al unei familii, al unui sat sau oraș, al unei țări sau al întregii lumi.', s: { obiecte: NIVELURI } },
  { c: 'B', poza: 'arata', t: 'UNESCO este o organizație a țărilor lumii care ocrotește educația, știința și cultura. Ea face liste cu locurile și tradițiile cele mai prețioase ale omenirii. România are multe comori pe aceste liste.', s: { obiecte: cu(NIVELURI, 'n4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul patrimoniu?', var: ['moștenire', 'comoară îngropată', 'muzeu nou'], corect: 'moștenire', bine: 'Corect! Patrimoniul este moștenirea primită de la înaintași, pe care o dăm mai departe.', rau: 'Patrimoniu înseamnă moștenire: tot ce am primit de la înaintași și merită păstrat.' }, s: { obiecte: MOSTENIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Patrimoniul are două feluri. Cel material cuprinde lucruri pe care le putem atinge: clădiri, porți, haine, vase. Cel imaterial cuprinde ce știm și facem: cântece, dansuri, obiceiuri, meșteșuguri.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Un exemplu de patrimoniu material sunt bisericile de lemn din Maramureș, ca cele de la Ieud, Bârsana și Șurdești. Au acoperișuri înalte de șindrilă, adică din plăcuțe de lemn, și turle subțiri și ascuțite.', s: { obiecte: LEMN } },
  { c: 'B', poza: 'arata', t: 'În nordul Moldovei sunt bisericile pictate, ca Voroneț, Humor și Sucevița. Ele sunt pictate și pe dinafară, pe ziduri. Albastrul de Voroneț este cunoscut în toată lumea.', s: { obiecte: cu(MONUMENTE, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Transilvania sunt satele cu biserici fortificate, ca Biertan. Bisericile au ziduri groase și turnuri de apărare. Pe vremuri, oamenii se adăposteau în ele când veneau dușmanii.', s: { obiecte: cu(MONUMENTE, 'u3', { lumina: true }) } },
  { c: 'B', q: { text: 'Bisericile de lemn din Maramureș fac parte din patrimoniul...', var: ['material', 'imaterial'], corect: 'material', bine: 'Bravo! Le putem vedea și atinge, deci sunt patrimoniu material.', rau: 'O clădire se poate atinge, deci este patrimoniu material. Imaterial e ce știm și facem.' }, s: { obiecte: MONUMENTE } },
  { c: 'B', poza: 'arata', t: 'Și patrimoniul imaterial are comori pe lista UNESCO. Călușul este un dans vechi, jucat de bărbați cu bețe și clopoței, în preajma Rusaliilor. Doina este un cântec lung și duios, cântat de o singură voce.', s: { obiecte: cu(IMATERIAL, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot pe lista UNESCO sunt colindatul în ceată bărbătească, mărțișorul, arta cămășii cu altiță și ceramica de Horezu. Ele trăiesc doar dacă oamenii le practică mai departe.', s: { obiecte: cu(IMATERIAL, ['x3', 'x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce Călușul este patrimoniu imaterial?', var: ['e un dans pe care îl știm', 'e făcut din lemn', 'stă într-un muzeu'], corect: 'e un dans pe care îl știm', bine: 'Corect! Un dans nu se poate atinge. Se păstrează doar dacă oamenii îl învață și îl joacă.', rau: 'Călușul este un dans: nu îl putem atinge, ci îl știm și îl jucăm. De aceea e patrimoniu imaterial.' }, s: { obiecte: IMATERIAL } },
  { c: 'B', poza: 'arata', t: 'Să privim o ie de aproape. Broderia de pe umăr este altița. Sub ea vine încrețul, un rând de cusături care strânge pânza. Pe mânecă, de la umăr în jos, coboară râurile, dungi de motive cusute.', s: { obiecte: IE } },
  { c: 'B', q: { text: 'Cum se numesc dungile de motive care coboară pe mâneca iei?', var: ['râuri', 'altițe', 'nojițe'], corect: 'râuri', bine: 'Bravo! Râurile curg pe mânecă, de la umăr în jos, ca niște pârâiașe de culoare.', rau: 'Dungile de pe mânecă se numesc râuri. Altița e pe umăr, iar încrețul e sub ea.' }, s: { obiecte: cu(IE, 'a3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Motivele populare sunt stilizate: forme din natură simplificate până devin semne. Spicul de grâu devine o linie cu crestături, soarele devine o rozetă, iar valurile apei devin o linie frântă.', s: { obiecte: MOTIVE } },
  { c: 'B', poza: 'arata', t: 'Oamenii le-au dat și înțelesuri. Se spune că pomul vieții vorbește despre familie și viață lungă. Funia răsucită de pe porțile maramureșene arată legătura dintre cei ai casei.', s: { obiecte: cu(MOTIVE, 'pom', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Bunicul are o ladă de zestre veche, pictată cu flori. Este patrimoniu material sau imaterial?' },
  { c: 'B', poza: 'arata', t: 'Lada se poate atinge, deci este patrimoniu material. Dar știința de a o lucra și de a o picta este patrimoniu imaterial. Adesea, obiectul și meșteșugul merg împreună.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Un olar își învață nepotul să picteze farfurii. Ce se transmite?', var: ['un meșteșug', 'o clădire', 'o haină'], corect: 'un meșteșug', bine: 'Corect! Se transmite un meșteșug, adică patrimoniu imaterial. Farfuriile pictate vor fi patrimoniu material.', rau: 'Bunicul nu dă un lucru, ci o știință: un meșteșug. Acesta este patrimoniu imaterial.' } },
  { c: 'C', poza: 'gandeste', t: 'Pe o farfurie de acasă e un cocoș pictat cu linii subțiri, pe fond cărămiziu.' },
  { c: 'B', poza: 'arata', t: 'Seamănă cu ceramica de Horezu, din județul Vâlcea. Olarii o pictează cu cornul, un corn mic cu o pană subțire în vârf, prin care curge lut colorat. Cocoșul de Horezu este motivul cel mai cunoscut.', s: { obiecte: HOREZU } },
  { c: 'B', q: { text: 'Ce motiv este cel mai cunoscut pe ceramica de Horezu?', var: ['cocoșul', 'leul', 'vaporul'], corect: 'cocoșul', bine: 'Bravo! Cocoșul de Horezu a devenit semnul acestei ceramici.', rau: 'Motivul cel mai cunoscut de la Horezu este cocoșul, pictat cu linii subțiri.' }, s: { obiecte: cu(HOREZU, 'cocos', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: credem că patrimoniul e doar ce e vechi și scump. Dar și un cântec de leagăn sau un obicei din sat sunt patrimoniu, dacă le primim de la înaintași și le păstrăm.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: confundăm piesele portului popular. Ia este cămașa cu altiță. Catrința este țesută din lână și se poartă peste ie, ca o fustă. Opincile sunt încălțări din piele, legate cu nojițe.', s: { obiecte: PORT } },
  { c: 'B', q: { text: 'Ce este catrința?', var: ['o fustă țesută din lână', 'broderia de pe umăr', 'o încălțăminte'], corect: 'o fustă țesută din lână', bine: 'Corect! Catrința se țese din lână și se poartă peste ie.', rau: 'Catrința este țesută din lână și se poartă ca o fustă. Broderia de pe umăr este altița.' }, s: { obiecte: cu(PORT, 'o2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e cea mai rea: stricăm fără să vrem. Nu scriem pe zidurile unui monument, nu luăm o bucățică drept amintire și nu atingem exponatele din muzeu. Ce se strică nu mai poate fi refăcut ca la început.', s: { obiecte: cu(CAPCANE, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi o piatră desprinsă din zidul unei cetăți vechi. Ce faci?', var: ['o las acolo', 'o iau acasă', 'scriu pe ea'], corect: 'o las acolo', bine: 'Bravo! Și o pietricică face parte din monument. Dacă vezi ceva stricat, spui unui adult sau paznicului.', rau: 'Nu luăm nimic dintr-un monument. Lăsăm piatra acolo și îi spunem unui adult sau paznicului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem o fișă de patrimoniu, ca muzeografii. Alegem o comoară din locul nostru și răspundem la patru întrebări.', s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'Iată un exemplu, pentru farfuria cu cocoș. Este o farfurie de ceramică, de la Horezu, din Vâlcea. E făcută din lut ars, pictat cu cornul. O prețuim pentru că meșteșugul ei este pe lista UNESCO.', s: { obiecte: FISA_PLINA } },
  { c: 'B', q: { text: 'Pe fișă scrii că farfuria e din lut ars. La ce întrebare ai răspuns?', var: ['Din ce e făcută?', 'Unde se află?', 'De ce o prețuim?'], corect: 'Din ce e făcută?', bine: 'Corect! Lutul ars este materialul farfuriei.', rau: 'Lutul ars este materialul, deci răspunde la întrebarea: din ce e făcută?' }, s: { obiecte: cu(FISA_PLINA, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe spatele fișei facem un desen. De exemplu, o ie pe un șablon de hârtie, cu altița, încrețul și râurile colorate cu carioca. Conturul îl decupăm cu foarfeca cu vârf rotunjit.', s: { obiecte: IE } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac fișa despre poarta de lemn din satul bunicilor. O întreb pe bunica ce înseamnă soarele sculptat pe ea!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre patrimoniu.', s: { obiecte: [], card: { titlu: '⭐ Patrimoniul', randuri: ['Patrimoniul este moștenirea primită de la înaintași.', 'Material: lucruri pe care le atingem, ca bisericile de lemn și ia.', 'Imaterial: ce știm și facem, ca Călușul, doina și colindatul.', 'UNESCO ocrotește comorile lumii, și pe cele din România.', 'Cunoaștem, îngrijim și nu stricăm nimic din patrimoniu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Patrimoniul material se poate atinge, iar cel imaterial îl știm și îl facem. UNESCO ocrotește comorile lumii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cuvântul patrimoniu înseamnă...', null, 'moștenire', ['modă', 'vacanță'], 'Patrimoniul este tot ce am primit de la înaintași.'),
    b('👚 Pe umărul iei se află...', 'Ce se află pe umărul iei?', 'altița', ['catrința', 'opinca'], 'Altița este broderia de pe umăr.'),
    b('🎀 Mărțișorul îl dăruim...', 'Când dăruim mărțișorul?', 'la începutul primăverii', ['de Crăciun', 'vara'], 'Mărțișorul se dăruiește la începutul lui martie.'),
    // mediu
    e('Un dans, un cântec sau un obicei fac parte din patrimoniul...', null, 'imaterial', ['material', 'mobil'], 'Ce știm și facem este patrimoniu imaterial.'),
    e('Albastrul faimos din nordul Moldovei este albastrul de...', null, 'Voroneț', ['Horezu', 'Biertan'], 'Biserica Voroneț e pictată și pe dinafară, cu un albastru cunoscut în lume.'),
    e('Olarii de la Horezu pictează vasele cu...', null, 'cornul', ['ruloul', 'buretele'], 'Cornul are o pană subțire, prin care curge lut colorat.'),
    // de gândire
    e('Lada de zestre pictată e patrimoniu material. Ce este știința de a o picta?', null, 'patrimoniu imaterial', ['patrimoniu material', 'nimic important'], 'Obiectul se poate atinge, dar meșteșugul îl știm și îl facem.'),
    e('Bisericile cu ziduri groase și turnuri de apărare, ca la Biertan, sunt...', null, 'biserici fortificate', ['biserici de lemn', 'case de lut'], 'Fortificat înseamnă întărit pentru apărare.'),
  ];
}
