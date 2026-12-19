// Educație civică, clasa a III-a (varianta Completă): Respectul opus lipsei de respect – definiția (să ții seama de
// celălalt: sentimente, părere, lucruri, timp, muncă) și a lipsei de respect; respectul se vede în vorbe, în ton și
// gesturi, în fapte; regula de aur; respectul pentru munca altora; dezacordul respectuos (critic ideea, nu omul);
// exersăm: proiectul în echipă, spațiul personal (bat la ușă, jurnalul), respectul pe internet (majusculele, poza
// cuiva); capcanele: respect doar pentru cei importanți, timpul altora (punctualitatea), respectul nu înseamnă să fii
// mereu de acord; aplicăm: scuzele și respectul reciproc, regulile unui muzeu. Întâmplare originală: „Supa de la
// cantină”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-respectul-complet', baza: 'cl3-civica-respectul', titlu: 'Respectul opus lipsei de respect', icon: '🙏', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-respectul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const CANTINA = [
  { k: 'horia', e: '🧒', l: 'Horia', x: 120, y: 150, m: 110 },
  et('h1', 'Trece în fața celor de la coadă:', 410, 70, '#fecaca', 18),
  et('h2', 'Am doar o întrebare!', 410, 125, '#fee2e2', 20),
  et('h3', 'Bleah! Iar supa asta?', 410, 205, '#fecaca', 22),
];
const CANTINA2 = [
  ...CANTINA,
  { k: 'viorica', e: '👩‍🍳', l: 'doamna Viorica, la cuptor de la ora 6', x: 410, y: 300, m: 70 },
];
const DEF = [
  et('dr', 'Respectul: țin seama de celălalt.', 312, 45, '#bbf7d0', 24),
  ...rand([['sent', '❤️', 'sentimentele'], ['par', '💬', 'părerea'], ['luc', '🎒', 'lucrurile'], ['timp', '⏰', 'timpul'], ['munca', '🛠️', 'munca']], 165, { m: 60 }),
  et('dl', 'Lipsa de respect: mă port ca și cum celălalt nu ar conta.', 312, 310, '#fecaca', 17),
];
const TREI = [
  et('tt', 'Respectul se vede:', 312, 45, '#bfdbfe', 24),
  { k: 'v1', e: '💬', l: 'în vorbe', x: 120, y: 160, m: 90 },
  { k: 'v2', e: '🎵', l: 'în ton și gesturi', x: 312, y: 160, m: 90 },
  { k: 'v3', e: '🤲', l: 'în fapte', x: 504, y: 160, m: 90 },
  et('vx', 'Mulțumesc! spus cu ochii dați peste cap', 312, 310, '#fecaca', 19),
];
const AUR = [
  { k: 'aur', e: '🏅', x: 312, y: 110, m: 120 },
  et('ra', 'Regula de aur:', 312, 235, '#fde68a', 24),
  et('ra2', 'Poartă-te cu alții cum ai vrea să se poarte ei cu tine.', 312, 305, '#fefce8', 17),
];
const MUNCA = rand([['buc', '👩‍🍳', 'bucătăreasa'], ['fs', '🧹', 'femeia de serviciu'], ['portar', '🔑', 'portarul'], ['sofer', '🚌', 'șoferul']], 150, { m: 85 });
const MUNCA_TXT = [...MUNCA, et('mm', 'Un salut și un mulțumesc arată că îi vedem.', 312, 310, '#bbf7d0', 19)];
const DEZACORD = [
  et('dz', 'Dezacordul respectuos', 312, 45, '#bfdbfe', 24),
  et('x1', 'Bleah! Iar supa asta?', 312, 130, '#fecaca', 22),
  et('x2', 'Nu prea îmi place supa asta.', 312, 215, '#bbf7d0', 20),
  et('x3', 'Aș vrea mai puțină, vă rog.', 312, 275, '#bbf7d0', 20),
  et('x4', 'despre lucru, nu despre om; ton calm', 312, 345, '#f8fafc', 18),
];
const AFIS = [
  { k: 'afis', e: '💧', l: 'afișul despre apă', x: 312, y: 100, m: 100 },
  et('al', 'Alma: Facem o hartă uriașă!', 312, 240, '#bfdbfe', 22),
];
const AFIS2 = [
  ...AFIS,
  et('a1', 'Ce prostie!', 165, 330, '#fecaca', 20),
  et('a2', 'Ideea ta nu e bună.', 459, 330, '#fee2e2', 20),
];
const AFIS3 = [
  ...cu(AFIS2, ['a1', 'a2'], { tai: true }),
  et('a3', 'Nu mai avem loc de poze. Ce zici de o hartă mică?', 312, 285, '#bbf7d0', 17),
];
const SPATIU = [
  et('sp', 'Spațiul personal', 312, 45, '#bfdbfe', 24),
  ...rand([['usa', '🚪', 'camera'], ['sertar', '🗄️', 'sertarul'], ['jurnal', '📔', 'jurnalul'], ['tel', '📱', 'telefonul']], 165, { m: 80 }),
  et('sp2', 'Bat la ușă și cer voie.', 312, 310, '#bbf7d0', 22),
];
const ONLINE = [
  { k: 'laptop', e: '💻', x: 312, y: 85, m: 90 },
  et('o1', 'Scriu ca și cum colegul ar fi în fața mea.', 312, 190, '#bbf7d0', 19),
  et('o2', 'NUMAI CU MAJUSCULE pare un strigăt.', 312, 255, '#fecaca', 19),
  et('o3', 'Poza cuiva? Îl întreb întâi.', 312, 320, '#bbf7d0', 20),
];
const SALUT = [
  { k: 'dir', e: '👩‍💼', l: 'doamna directoare', x: 165, y: 120, m: 100 },
  { k: 'grig', e: '👴', l: 'domnul Grigore, portarul', x: 459, y: 120, m: 100 },
  et('s1', 'Bună dimineața!', 165, 250, '#bbf7d0', 20),
  et('s2', 'nimic', 459, 250, '#fecaca', 20),
  et('s3', 'Respectul nu depinde de meserie, haine sau bani.', 312, 335, '#fde68a', 18),
];
const TIMP = [
  { k: 'ceas', e: '⏰', x: 312, y: 105, m: 110 },
  et('tp', 'Respect și timpul altora.', 312, 235, '#bfdbfe', 22),
  et('tp2', 'Vin la ora stabilită sau anunț.', 312, 305, '#bbf7d0', 20),
];
const INTREB = [
  { k: 'test', e: '📝', x: 312, y: 105, m: 110 },
  et('q1', 'Doamna învățătoare, cred că am rezolvat altfel.', 312, 235, '#bbf7d0', 18),
  et('q2', 'Puteți să vă uitați încă o dată?', 312, 300, '#bbf7d0', 19),
];
const SCUZE = [
  { k: 'horia', e: '🧒', l: 'Horia', x: 120, y: 150, m: 110 },
  et('k1', 'Bună ziua! Ieri am fost nepoliticos.', 410, 80, '#bbf7d0', 18),
  et('k2', 'Îmi pare rău.', 410, 145, '#bbf7d0', 20),
  et('k3', 'Azi aș vrea doar puțină supă, vă rog.', 410, 210, '#bbf7d0', 18),
];
const RECIPROC = [
  ...SCUZE,
  { k: 'viorica', e: '👩‍🍳', x: 330, y: 310, m: 70 },
  et('k4', 'Ce supă îți place?', 480, 310, '#bfdbfe', 19),
];
const MUZEU = [
  ...rand([['dino', '🦖', 'scheletul de dinozaur'], ['muzeu', '🏛️', 'muzeul'], ['ghid', '🧑‍🏫', 'ghidul']], 120, { m: 90 }),
  ...coloanaCuv([['m1', '🙌 nu atingem exponatele'], ['m2', '🤫 vorbim încet'], ['m3', '👂 ascultăm ghidul până la capăt']], 240, { m: 19, bg: '#fefce8' }, 52),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre respect și despre lipsa de respect. Pornim de la cantina școlii.', s: { obiecte: [{ k: 'supa', e: '🍲', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'La prânz, la cantină, era coadă lungă. Horia a trecut în fața tuturor și a spus: Am doar o întrebare! Apoi s-a uitat în farfurie și a strigat: Bleah! Iar supa asta?', s: { obiecte: CANTINA } },
  { c: 'B', poza: 'arata', t: 'Doamna Viorica, bucătăreasa, gătea de la ora șase dimineața. A rămas cu polonicul în aer. Copiii de la coadă se uitau unii la alții.', s: { obiecte: CANTINA2 } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă chiar nu-i place supa? Nu are voie să spună?' },
  { c: 'B', poza: 'arata', t: 'Are voie. Contează cum spune. Azi aflăm ce este respectul, cum îl arătăm și cum spunem că nu suntem de acord fără să rănim pe nimeni.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Respectul înseamnă să ții seama de celălalt: de sentimentele lui, de părerea lui, de lucrurile, de timpul și de munca lui. Lipsa de respect înseamnă să te porți ca și cum celălalt nu ar conta.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Respectul se vede în trei locuri. În vorbe: ce spunem. În ton și gesturi: cum spunem și cu ce privire. Și în fapte: ce facem. Un mulțumesc spus cu ochii dați peste cap nu mai e respect.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Horia a trecut în fața celor de la coadă. Unde s-a văzut lipsa de respect?', var: ['în fapte', 'doar în vorbe', 'nicăieri'], corect: 'în fapte', bine: 'Corect! A sărit peste rând, adică a făcut ceva. Nu a ținut seama de cei care așteptau, nici de timpul lor.', rau: 'Să treci în fața altora e o faptă. Horia nu a ținut seama de cei care așteptau, nici de timpul lor.' }, s: { obiecte: cu(TREI, 'v3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O regulă veche, pe care o găsim la multe popoare, se numește regula de aur: Poartă-te cu ceilalți așa cum ai vrea să se poarte ei cu tine. Dacă ai fi stat zece minute la coadă, ți-ar fi plăcut să treacă cineva în fața ta?', s: { obiecte: AUR } },
  { c: 'B', poza: 'arata', t: 'Respectăm și munca altora. Bucătăreasa, femeia de serviciu, portarul și șoferul autobuzului muncesc pentru noi în fiecare zi. Un salut și un mulțumesc arată că îi vedem.', s: { obiecte: MUNCA_TXT } },
  { c: 'B', q: { text: 'Femeia de serviciu tocmai a spălat holul, iar tu trebuie să treci. Ce faci?', var: ['aștept sau ocolesc', 'alerg repede', 'trec cu ghetele'], corect: 'aștept sau ocolesc', bine: 'Bravo! Așa nu-i strici munca. Iar dacă îi spui mulțumesc, o bucuri.', rau: 'Urmele de pe holul ud îi strică munca și o obligă s-o ia de la capăt. Aștepți să se usuce sau ocolești.' }, s: { obiecte: cu(MUNCA, 'fs', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, cum spui că nu-ți place ceva fără să jignești. Se numește dezacord respectuos. Vorbești despre lucru, nu despre om, cu un ton calm, și poți propune altceva.', s: { obiecte: cu(DEZACORD, 'x1', { tai: true }) } },
  { c: 'B', q: { text: 'Colegul crede că pisicile sunt mai bune decât câinii. Tu nu. Ce spui?', var: ['eu cred altceva', 'ce prostie ai zis', 'taci, nu știi nimic'], corect: 'eu cred altceva', bine: 'Corect! Îți spui părerea fără să-l jignești. Poate apoi vă spuneți și de ce.', rau: 'Ce prostie și taci îl jignesc pe coleg. Respectuos este să spui: Eu cred altceva.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm împreună. Lucrezi în echipă la un afiș despre apă. Alma propune să desenați o hartă uriașă, în mijlocul afișului. Ție nu-ți place ideea. Ce-i spui?', s: { obiecte: AFIS } },
  { c: 'C', poza: 'gandeste', t: 'Ideea ta nu e bună, Alma.', s: { obiecte: AFIS2 } },
  { c: 'B', poza: 'arata', t: 'E mai blând decât Ce prostie!, dar tot nu ajută echipa. Spune și de ce, și ce propui. De exemplu: Dacă harta e uriașă, nu mai avem loc de poze. Ce zici de o hartă mai mică, într-un colț?', s: { obiecte: AFIS3 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Spun ce nu merge la idee, nu la Alma. Și vin cu o propunere.' },
  { c: 'B', poza: 'arata', t: 'Altă situație. Ușa camerei surorii tale e închisă, iar tu ai nevoie de foarfeca ei. Fiecare om are un spațiu personal: camera, sertarul, jurnalul, telefonul. Respectul înseamnă să bați la ușă și să ceri voie.', s: { obiecte: SPATIU } },
  { c: 'B', q: { text: 'Jurnalul fratelui tău e pe masă, deschis. Ce faci?', var: ['nu-l citesc', 'citesc doar o pagină', 'îl citesc altora'], corect: 'nu-l citesc', bine: 'Bravo! Jurnalul e spațiul lui personal, chiar dacă e la vedere.', rau: 'Nici măcar o pagină. Jurnalul e al lui, iar el hotărăște cine îl citește.' }, s: { obiecte: cu(SPATIU, 'jurnal', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și pe internet respectăm oamenii. În grupul clasei scriem ca și cum colegul ar fi în fața noastră. Un mesaj scris numai cu majuscule pare un strigăt. Iar poza cuiva nu o trimitem fără să-l întrebăm.', s: { obiecte: ONLINE } },
  { c: 'B', q: { text: 'Ai o poză amuzantă cu prietenul tău și vrei s-o pui în grupul clasei. Ce faci întâi?', var: ['îl întreb dacă vrea', 'o pun repede', 'o trimit la câțiva'], corect: 'îl întreb dacă vrea', bine: 'Corect! Poza e despre el, deci el hotărăște dacă o văd și alții.', rau: 'Chiar și o poză amuzantă îl poate supăra. Poza e despre el, așa că îl întrebi întâi.' }, s: { obiecte: cu(ONLINE, 'o3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: respect doar pentru cei importanți. Cosmin o salută frumos pe doamna directoare, dar trece pe lângă domnul Grigore, portarul, fără un cuvânt. Respectul nu depinde de meserie, de haine sau de bani.', s: { obiecte: SALUT } },
  { c: 'B', q: { text: 'Pe cine salutăm dimineața, când intrăm în școală?', var: ['pe toți cei întâlniți', 'doar pe directoare', 'doar pe prieteni'], corect: 'pe toți cei întâlniți', bine: 'Exact! Portarul, femeia de serviciu și directoarea primesc același bună dimineața.', rau: 'Respectul nu se împarte după meserie. Îi salutăm pe toți cei pe care îi întâlnim.' }, s: { obiecte: cu(SALUT, 's2', { w: 'Bună dimineața!', bg: '#bbf7d0', lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ce contează câteva minute? Contează, pentru că respectul e și pentru timpul altora. Când întârzii la antrenament, toată echipa te așteaptă. Când promiți că vii la ora patru, vii la ora patru sau anunți.', s: { obiecte: TIMP } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că respectul înseamnă să fii mereu de acord. Poți să nu fii de acord nici cu un adult, dacă o spui politicos. O întrebare pusă cu calm nu e lipsă de respect.', s: { obiecte: INTREB } },
  { c: 'B', q: { text: 'Crezi că ai primit din greșeală un punct mai puțin la test. Ce faci?', var: ['întreb politicos', 'tac și mă supăr', 'strig că e nedrept'], corect: 'întreb politicos', bine: 'Bravo! O întrebare calmă e respectuoasă. Doamna se uită din nou și, dacă a fost o greșeală, o corectează.', rau: 'Strigătul jignește, iar tăcerea nu rezolvă nimic. Întrebi politicos, iar doamna se uită din nou.' }, s: { obiecte: cu(INTREB, ['q1', 'q2'], { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să ne întoarcem la Horia. A doua zi a stat la coadă ca toți. Când i-a venit rândul, a spus: Bună ziua! Ieri am fost nepoliticos, îmi pare rău. Azi aș vrea doar puțină supă, vă rog.', s: { obiecte: SCUZE } },
  { c: 'B', poza: 'arata', t: 'Doamna Viorica a zâmbit: Mulțumesc că mi-ai spus. Ce supă îți place? Supa de roșii, a zis Horia. Vineri, la cantină, a fost supă de roșii. Așa arată respectul reciproc: fiecare a ținut seama de celălalt.', s: { obiecte: RECIPROC } },
  { c: 'B', q: { text: 'Ce a făcut Horia ca să repare ce a stricat?', var: ['și-a cerut scuze', 'a mâncat repede', 'a tăcut'], corect: 'și-a cerut scuze', bine: 'Corect! A recunoscut ce a greșit și a spus altfel ce voia. Așa se repară o lipsă de respect.', rau: 'Mâncatul în grabă sau tăcerea nu repară nimic. Horia și-a cerut scuze și a spus politicos ce voia.' } },
  { c: 'B', poza: 'arata', t: 'Acum, o vizită la muzeu. Fiecare loc are regulile lui. Aici nu atingem exponatele, vorbim încet și ascultăm ghidul până la capăt. Așa se pot bucura toți vizitatorii, și cei care vin după noi.', s: { obiecte: MUZEU } },
  { c: 'B', q: { text: 'La muzeu vezi scheletul unui dinozaur. Ai vrea tare să-l atingi. Ce faci?', var: ['mă uit, nu ating', 'îl ating repede', 'urc pe el'], corect: 'mă uit, nu ating', bine: 'Bravo! Exponatele sunt fragile și trebuie să rămână întregi pentru toți vizitatorii.', rau: 'Dacă fiecare vizitator l-ar atinge puțin, scheletul s-ar strica. Te uiți de aproape, dar nu atingi.' }, s: { obiecte: cu(MUZEU, 'm1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îi spun mulțumesc doamnei de la cantină. Și bat la ușă înainte să intru la fratele meu.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt ce am aflat despre respect.', s: { obiecte: [], card: { titlu: '⭐ Respectul', randuri: ['Respectul înseamnă să ții seama de celălalt.', 'Îl arăt în vorbe, în ton și gesturi, în fapte.', 'Pot să nu fiu de acord fără să jignesc.', 'Respect munca, timpul și spațiul fiecăruia.', 'Respect pe toți, nu doar pe cei importanți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Respectul înseamnă să ții seama de celălalt: de sentimentele, părerea, lucrurile, timpul și munca lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă respectul?', null, 'ții seama de celălalt', ['faci ce vrei', 'te temi de alții']),
    b('Femeia de serviciu a curățat clasa. Ce îi spunem?', null, 'mulțumim', ['nimic', 'grăbiți-vă'], 'Respectăm munca altora. Un mulțumesc arată că o vedem.'),
    b('Ușa camerei părinților e închisă. Ce faci?', null, 'bat și aștept', ['intru direct', 'strig de afară'], 'Camera e spațiul personal al cuiva. Batem la ușă și cerem voie.'),
    // mediu
    e('Nu ești de acord cu ideea unui coleg. Ce faci?', null, 'propun calm altceva', ['râd de idee', 'nu mai lucrez'], 'Dezacordul respectuos: vorbești despre idee, nu despre om, și propui altceva.'),
    e('Ai promis că vii la joacă la ora cinci, dar întârzii. Ce faci?', null, 'anunț că întârzii', ['nu spun nimic', 'nu mai merg deloc'], 'Respectăm și timpul altora: venim la ora stabilită sau anunțăm.'),
    e('Un mesaj scris numai cu majuscule pare...', null, 'un strigăt', ['o glumă', 'o șoaptă'], 'Pe internet scriem ca și cum colegul ar fi în fața noastră. Majusculele par un strigăt.'),
    // de gândire
    e('Cosmin e politicos doar cu adulții importanți. Ce nu a înțeles?', null, 'respectul e pentru toți', ['respectul e doar acasă', 'respectul se cumpără'], 'Respectul nu depinde de meserie, de haine sau de bani.'),
    e('Regula de aur: poartă-te cu ceilalți așa cum ai vrea să...', null, 'se poarte cu tine', ['te lase în pace', 'îți dea cadouri'], 'Regula de aur: Poartă-te cu ceilalți așa cum ai vrea să se poarte ei cu tine.'),
  ];
}
