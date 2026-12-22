// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Imaginează: găsim cauza și generăm idei.
// Alegerea unei probleme; descoperirea cauzei (întrebăm „De ce?” de mai multe ori); generarea de idei cu ajutorul
// artefactelor (desene, machete, piese de construcție, plastilină); alegerea ideii după resursele pe care le avem. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-imagineaza-idei', titlu: 'Imaginează: găsim cauza și generăm idei', icon: '💡', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-imagineaza-idei'] };
export const CAPITOLE = ['Pornim', 'Alegem problema', 'Căutăm cauza', 'Multe idei', 'Alegem ideea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DECE = coloanaCuv([['d0', '🪴 Plantele din clasă se usucă.'], ['d1', '❓ De ce? Nu le udă nimeni.'], ['d2', '❓ De ce? Nimeni nu știe al cui e rândul.'], ['d3', '🎯 Cauza: nu avem un program de udat.']], 70, { m: 22, bg: '#bfdbfe' }, 75);
const IDEI = [
  et('i1', '📅 calendar de udat', 170, 70, '#fde68a'),
  et('i2', '🤖 robot care udă', 454, 70, '#fde68a'),
  et('i3', '🧴 sticlă cu picurător', 170, 170, '#fde68a'),
  et('i4', '🩺 doctorul plantelor', 454, 170, '#fde68a'),
  et('i5', '🪟 plantele lângă fereastră', 312, 270, '#fde68a'),
];
const RESURSE = rand([['r1', '⏳', 'timp'], ['r2', '📦', 'materiale'], ['r3', '🧑‍🤝‍🧑', 'oameni'], ['r4', '🛡️', 'siguranță']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi facem al doilea pas al metodei: Imaginează. Căutăm de unde vine o problemă și inventăm idei ca s-o rezolvăm.', s: { obiecte: [{ k: 'bec', e: '💡', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am în jurnalul de detectiv o mulțime de probleme. Cu care încep?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alegem una singură, ca să o putem duce la capăt. Cum alegem? Căutăm o problemă care îi încurcă pe mulți, la care putem face ceva chiar noi și pe care o putem rezolva în siguranță.', s: { obiecte: coloanaCuv([['a1', '👥 îi încurcă pe mulți'], ['a2', '🙌 putem face ceva chiar noi'], ['a3', '🛡️ o putem rezolva în siguranță']], 100, { m: 26, bg: '#bbf7d0' }, 85) } },
  { c: 'B', poza: 'arata', t: 'Clasa a ales această problemă: plantele din clasă se usucă. Toți le iubesc, iar copiii pot face ceva pentru ele.', s: { obiecte: [{ k: 'planta', e: '🥀', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ce problemă alegem pentru proiectul clasei?', var: ['una la care putem face ceva chiar noi', 'una pe care nu o putem schimba deloc', 'una care nu încurcă pe nimeni'], corect: 'una la care putem face ceva chiar noi', bine: 'Corect! Alegem o problemă importantă, la care putem ajuta chiar noi, în siguranță.', rau: 'Ca proiectul să reușească, alegem o problemă importantă, la care putem face ceva chiar noi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de idei, căutăm cauza, adică de unde pornește problema. Pentru asta, punem întrebarea De ce? de mai multe ori, ca niște săpători care merg spre rădăcină.', s: { obiecte: DECE.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'De ce se usucă plantele? Pentru că nu le udă nimeni. Și de ce nu le udă nimeni? Pentru că nimeni nu știe al cui e rândul. Am găsit cauza: nu avem un program de udat.', s: { obiecte: DECE } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă nu am fi căutat cauza, poate am fi cumpărat plante noi, care s-ar fi uscat și ele!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Când rezolvi cauza, problema nu se mai întoarce.', s: { obiecte: cu(DECE, 'd3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebare ne ajută să găsim cauza unei probleme?', var: ['De ce?', 'Cine e vinovat?', 'Cât e ceasul?'], corect: 'De ce?', bine: 'Bravo! Întrebăm De ce? de mai multe ori, până ajungem la rădăcina problemei.', rau: 'Nu căutăm un vinovat. Întrebăm De ce? de mai multe ori, ca să ajungem la cauză.' }, s: { obiecte: DECE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum începe furtuna de idei. Spunem cât mai multe idei, chiar și ciudate. Nu criticăm nicio idee, iar din ideea unui coleg poate crește o idee nouă.', s: { obiecte: [{ k: 'nor', e: '🌩️', x: 312, y: 90, m: 110 }, et('reg', 'multe idei • nu criticăm • construim împreună', 312, 260, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Uite ideile clasei: un calendar de udat, un robot care udă singur, o sticlă cu picurător, un doctor al plantelor ales în fiecare săptămână și mutarea plantelor lângă fereastră.', s: { obiecte: IDEI } },
  { c: 'B', poza: 'arata', t: 'Ideile nu le spunem doar în cuvinte. Le desenăm, facem o machetă din carton, le construim din piese de construcție sau le modelăm din plastilină. Așa le vedem mai bine și le putem îmbunătăți.', s: { obiecte: rand([['m1', '✏️', 'desen'], ['m2', '📦', 'machetă'], ['m3', '🧱', 'piese'], ['m4', '🟣', 'plastilină']], 150, { m: 84 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am construit din piese un suport pentru sticla cu picurător. Dar cade mereu!' },
  { c: 'B', poza: 'bucuros', t: 'Asta e marea putere a machetei! Îți arată repede ce nu merge. Acum știi că suportul are nevoie de o bază mai lată.' },
  { c: 'B', q: { text: 'Colegul spune o idee ciudată în furtuna de idei. Ce faci?', var: ['o ascult și poate construiesc pe ea', 'râd de ea', 'îi spun că e o prostie'], corect: 'o ascult și poate construiesc pe ea', bine: 'Perfect! Din ideile ciudate se nasc uneori cele mai bune soluții.', rau: 'În furtuna de idei nu criticăm. Ascultăm, iar din ideea colegului poate crește una și mai bună.' }, s: { obiecte: IDEI } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Mie îmi place cel mai mult robotul! Îl facem pe el?' },
  { c: 'B', poza: 'arata', t: 'Ca să alegem, ne uităm la resursele noastre. Avem timp? Avem materialele? Avem cine să lucreze? Este sigur? Alegem ideea care rezolvă cauza și pe care o putem face cu ce avem.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Robotul este o idee frumoasă, dar acum nu avem nici materialele, nici timpul. Calendarul de udat, împreună cu doctorul plantelor, rezolvă cauza, e ușor de făcut și toți pot participa. Pe acestea le alegem!', s: { obiecte: cu(cu(IDEI, ['i1', 'i4'], { lumina: true }), 'i2', { tai: true }) } },
  { c: 'B', q: { text: 'Cum alegem ideea pentru proiect?', var: ['rezolvă cauza și o putem face cu ce avem', 'e cea mai scumpă', 'a strigat-o cineva cel mai tare'], corect: 'rezolvă cauza și o putem face cu ce avem', bine: 'Corect! Ne gândim la cauză și la resursele noastre.', rau: 'Nu contează cât costă sau cine strigă mai tare. Alegem ideea care rezolvă cauza și se poate face cu ce avem.' }, s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Ideea robotului nu se pierde. O păstrăm într-un caiet al ideilor. Poate, într-o zi, chiar o veți construi!' },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: alege o problemă din jurnalul tău de detectiv. Întreabă De ce? de trei ori. Apoi desenează trei idei și încercuiește-o pe cea pe care o poți face cu ce ai acasă.', s: { obiecte: [{ k: 'caiet', e: '📓', x: 200, y: 150, m: 110 }, { k: 'creion', e: '✏️', x: 430, y: 150, m: 100 }, et('tema', '3 × De ce? • 3 idei • aleg una', 312, 300, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac ideea mea din plastilină! Așa o înțeleg toți dintr-o privire.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm la pasul Imaginează.', s: { obiecte: [], card: { titlu: '⭐ Imaginează', randuri: ['Aleg o problemă la care pot face ceva', 'Întreb De ce? până găsesc cauza', 'Multe idei, fără critici; le desenez sau le modelez', 'Aleg ideea care rezolvă cauza, cu resursele pe care le am'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Alegem o problemă, găsim cauza întrebând De ce?, căutăm multe idei și o alegem pe cea potrivită resurselor.' });
  return [
    e('Cauza unei probleme este...', 'de unde pornește problema', ['un premiu', 'o glumă']),
    e('Ce întrebare punem de mai multe ori ca să aflăm cauza?', 'De ce?', ['Când mâncăm?', 'Cine a câștigat?']),
    e('În furtuna de idei, ideile colegilor...', 'nu le criticăm', ['râdem de ele', 'le interzicem']),
    e('Cu ce putem arăta o idee?', 'cu un desen sau o machetă', ['doar cu țipete', 'cu nimic']),
    e('Ce sunt resursele unui proiect?', 'timp, materiale și oameni', ['doar notele', 'doar norocul']),
    e('Ce idee alegem?', 'pe cea care rezolvă cauza și se poate face', ['pe cea mai scumpă', 'pe cea mai grea']),
    e('Câte probleme alegem odată pentru proiect?', 'una', ['zece', 'toate']),
    e('O idee frumoasă, dar prea grea acum...', 'o păstrăm în caietul ideilor', ['o batjocorim', 'o uităm']),
    e('Din ce putem modela o idee?', 'din plastilină', ['din apă', 'din aer']),
  ];
}
