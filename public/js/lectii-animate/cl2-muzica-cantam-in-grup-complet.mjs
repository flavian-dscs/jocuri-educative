// Muzică și mișcare, clasa a II-a (varianta Completă): cântăm în colectiv (corul clasei, vocile se adună într-una
// singură), în grup mic (trei–cinci copii care se ascultă) și individual (solistul, iar ceilalți sunt publicul);
// secretele corului: ținuta corectă, respirația liniștită pe nas, aerul luat la sfârșitul versului, dicția clară;
// capcane (strigatul, golul sau grăbirea la schimbarea grupului, râsul când greșește solistul); aplicăm: planul
// cântecului pentru serbare. Cântec original: „Cântecul clasei”, de Noti. Varianta De bază: cl2-muzica-cantam-in-grup.
// Profesor: Noti.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-cantam-in-grup-complet', baza: 'cl2-muzica-cantam-in-grup', titlu: 'Corul, grupul mic și solistul', icon: '👥', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-cantam-in-grup'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TOTI = '#bfdbfe';
const MIC = '#fde68a';
const SOLO = '#bbf7d0';
const RAU = '#fecdd3';

// Corul clasei: două rânduri de câte cinci copii.
const COR = [
  ...rand([['c1', '👧'], ['c2', '👦'], ['c3', '🧒'], ['c4', '👧'], ['c5', '👦']], 80, { m: 54 }),
  ...rand([['c6', '🧒'], ['c7', '👧'], ['c8', '👦'], ['c9', '🧒'], ['c10', '👧']], 165, { m: 54 }),
];
const GRUP = rand([['c1', '👧'], ['c2', '👦'], ['c3', '🧒'], ['c4', '👧']], 120, { m: 70 });
const eti = (w, bg, y = 280) => ({ k: 'eti', w, box: true, bg, m: 26, x: 312, y });

// „Cântecul clasei” (versuri originale): strofa 1 toată clasa, strofa 2 un grup mic, strofa 3 solistul, finalul toți.
const vers = (k, w, y, bg) => ({ k, w, box: true, bg, m: 20, x: 312, y });
const CANTEC = [
  vers('v1', 'Bate vântul la fereastră,', 40, TOTI), vers('v2', 'Cântă toată clasa noastră!', 84, TOTI),
  vers('v3', 'Trei copii cântă-mpreună,', 132, MIC), vers('v4', 'Ca trei stele sub o lună.', 176, MIC),
  vers('v5', 'Cânt acum doar eu, ușor,', 224, SOLO), vers('v6', 'Ca un fluture în zbor.', 268, SOLO),
  vers('v7', 'Toți cântăm din nou, frumos,', 316, TOTI), vers('v8', 'Cald, curat și luminos!', 360, TOTI),
];
const PARTE = (k, icon, w, l, y, bg) => [{ k: `${k}i`, e: icon, m: 44, x: 80, y }, { k, w, l, box: true, bg, m: 22, x: 360, y }];
const PLAN = [
  ...PARTE('p1', '👨‍👩‍👧‍👦', 'Strofa 1: toată clasa', 'Bate vântul la fereastră...', 60, TOTI),
  ...PARTE('p2', '👧👦🧒', 'Strofa 2: grupul mic', 'Trei copii cântă-mpreună...', 145, MIC),
  ...PARTE('p3', '🧑‍🎤', 'Strofa 3: solistul', 'Cânt acum doar eu, ușor...', 230, SOLO),
  ...PARTE('p4', '👨‍👩‍👧‍👦', 'Finalul: toată clasa', 'Toți cântăm din nou, frumos...', 315, TOTI),
];
const TINUTA = coloanaCuv([['t1', 'Spatele drept'], ['t2', 'Umerii lăsați, liniștiți'], ['t3', 'Picioarele pe podea'], ['t4', 'Capul sus, privirea înainte']], 120, { bg: TOTI, m: 24 }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că putem cânta toți, câțiva sau unul singur. Azi aflăm și cum cântăm frumos împreună: cum stăm, cum respirăm și cum rostim cuvintele.', s: { obiecte: [{ k: 'note', e: '🎶', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu cânt deja! Ce mai e de învățat?' },
  { c: 'B', poza: 'bucuros', t: 'Un cor bun e ca o echipă. Fiecare are grijă de vocea lui, dar îi ascultă și pe ceilalți. Azi îți arăt micile secrete ale corului.', s: { obiecte: [...COR, eti('o echipă care cântă', TOTI)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când cântă toată clasa, spunem că cântăm în colectiv. Un grup mare de copii care cântă împreună se numește cor. Clasa ta poate fi un cor!', s: { obiecte: [...COR, eti('în colectiv: corul clasei', TOTI)] } },
  { c: 'B', poza: 'arata', t: 'Secretul corului: vocile se amestecă într-una singură, mare și caldă. Nimeni nu cântă mai tare ca să iasă în față. Îți auzi vocea, dar îi auzi și pe colegii de lângă tine.' },
  { c: 'B', q: { text: 'Cântăm în cor. Cum știm că nu cântăm prea tare?', var: ['îi auzim pe colegi', 'doar vocea noastră', 'nu auzim nimic'], corect: 'îi auzim pe colegi', bine: 'Corect! În cor îți auzi și vecinii. Așa vocile se adună într-una singură.', rau: 'Dacă te auzi doar pe tine, cânți prea tare. Cântă așa încât să-i auzi și pe colegi.' } },
  { c: 'B', poza: 'arata', t: 'Un grup mic are câțiva copii, de exemplu trei, patru sau cinci. Aici fiecare voce se aude mai bine. Dacă unul se grăbește, se observă imediat.', s: { obiecte: [...GRUP, eti('grupul mic', MIC)] } },
  { c: 'B', poza: 'arata', t: 'Cântatul individual înseamnă că cântă un singur copil. Cel care cântă singur în fața celorlalți se numește solist. Ceilalți devin publicul lui și ascultă în liniște.', s: { obiecte: [{ k: 'c1', e: '🧑‍🎤', m: 120, x: 312, y: 140 }, eti('individual: solistul', SOLO)] } },
  { c: 'B', poza: 'arata', t: 'Uite cântecul nostru de azi, scris chiar pentru această lecție. Culorile arată cine cântă: albastru, toată clasa; galben, grupul mic; verde, solistul.', s: { obiecte: CANTEC } },
  { c: 'B', q: { text: 'Cine cântă versul: Cânt acum doar eu, ușor?', var: ['solistul', 'toată clasa', 'grupul mic'], corect: 'solistul', bine: 'Bravo! Cuvintele doar eu ne spun că acum cântă un singur copil, solistul.', rau: 'Versul spune doar eu, deci îl cântă un singur copil: solistul. Vezi și culoarea verde.' }, s: { obiecte: cu(CANTEC, ['v5', 'v6'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul secret este ținuta. Stăm drept, cu umerii lăsați și cu picioarele pe podea. Dacă stăm pe scaun, nu ne sprijinim de spătar.', s: { obiecte: [{ k: 'tit', w: 'Ținuta', m: 30, c: '#ffffff', x: 312, y: 50 }, ...TINUTA] } },
  { c: 'C', poza: 'gandeste', t: 'Așa? M-am aplecat puțin peste bancă, ca să văd mai bine versurile.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Când stai aplecat, aerul nu mai are loc în piept. Ține foaia în mâini, în fața ochilor, și stai drept. Așa vocea iese liberă.', s: { obiecte: cu(TINUTA, ['t1', 't4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea secret este respirația. Luăm aer liniștit, pe nas, ca și cum am mirosi o floare. Umerii nu se ridică. Aerul îl păstrăm pentru tot versul.', s: { obiecte: [{ k: 'floare', e: '🌷', m: 110, x: 312, y: 140 }, eti('Respirăm ca la mirosul unei flori', TOTI, 290)] } },
  { c: 'B', q: { text: 'Când luăm aer pentru cântec, umerii...', var: ['rămân jos', 'se ridică sus', 'se strâng'], corect: 'rămân jos', bine: 'Corect! Umerii stau liniștiți, iar aerul coboară adânc, spre burtică.', rau: 'Umerii rămân jos și liniștiți. Aerul îl tragem adânc, nu cu umerii.' } },
  { c: 'B', poza: 'arata', t: 'Unde luăm aer? La sfârșitul versului, unde e virgula sau punctul. Niciodată în mijlocul unui cuvânt. Tot corul respiră în același loc.', s: { obiecte: [vers('v1', 'Bate vântul la fereastră,', 110, TOTI), { k: 'aer1', w: '💨 aer', m: 22, c: '#ffffff', x: 540, y: 160 }, vers('v2', 'Cântă toată clasa noastră!', 210, TOTI), { k: 'aer2', w: '💨 aer', m: 22, c: '#ffffff', x: 540, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Al treilea secret este dicția. Dicția înseamnă să rostim cuvintele clar, ca să le înțeleagă oricine ne ascultă. Deschidem bine gura și nu înghițim sfârșitul cuvintelor.', s: { obiecte: [{ k: 'gura', e: '👄', m: 90, x: 312, y: 110 }, eti('Dicția: cuvinte clare', TOTI, 230), { k: 'ex', w: 'fe-rea-stră, nu fe-rea...', m: 22, c: '#ffffff', x: 312, y: 310 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am încercat! Am cântat fe-rea-stră clar, până la ultima silabă.' },
  { c: 'B', q: { text: 'Ce înseamnă o dicție bună?', var: ['cuvinte rostite clar', 'cântat foarte tare', 'cântat foarte repede'], corect: 'cuvinte rostite clar', bine: 'Bravo! Când rostim clar, publicul înțelege povestea cântecului.', rau: 'Dicția bună înseamnă cuvinte rostite clar, nu cântat tare sau repede.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: strigăm ca să ne auzim. Vocea strigată sună aspru și obosește repede. Cântăm cu vocea noastră firească, ca atunci când vorbim frumos.', s: { obiecte: [{ k: 'k1', w: 'Strigăm', box: true, bg: RAU, m: 28, x: 170, y: 150, tai: true }, { k: 'k2', w: 'Vocea firească', box: true, bg: SOLO, m: 28, x: 454, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare la schimbare. Clasa termină strofa, iar grupul mic intră târziu sau se grăbește. Grupul care urmează ia aer pe ultimul cuvânt al celor dinainte și pornește la timp, cu aceeași viteză.', s: { obiecte: cu(PLAN, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Clasa termină strofa întâi. Când ia aer grupul mic?', var: ['pe ultimul cuvânt', 'după o pauză lungă', 'la mijlocul strofei'], corect: 'pe ultimul cuvânt', bine: 'Corect! Așa grupul mic intră la timp, iar cântecul nu se oprește.', rau: 'Grupul mic ia aer pe ultimul cuvânt al clasei. Dacă așteaptă mai mult, cântecul se rupe.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: solistul greșește, iar cineva râde sau vorbește. Asta îl sperie. Noi îl ajutăm: îi șoptim începutul versului și îl aplaudăm la final.', s: { obiecte: [{ k: 'c1', e: '🧑‍🎤', m: 100, x: 312, y: 130 }, eti('Îl ajutăm și îl aplaudăm', SOLO)] } },
  { c: 'B', q: { text: 'Solistul uită un cuvânt. Ce facem?', var: ['îi șoptim versul', 'râdem', 'cântăm peste el'], corect: 'îi șoptim versul', bine: 'Bravo! Un cor adevărat își ajută solistul.', rau: 'Nu râdem și nu cântăm peste el. Îi șoptim începutul versului, ca să poată continua.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim cântecul pentru serbare. Doamna învățătoare alege un grup mic de trei copii și un solist. Fiecare copil știe exact când îi vine rândul.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Eu sunt în grupul mic. Atunci cânt doar strofa a doua, nu?' },
  { c: 'B', poza: 'bucuros', t: 'Nu doar atât! Strofa întâi și finalul le cântă toată clasa, deci și tu. Strofa a doua o cânți cu grupul mic. La final, ne oprim toți deodată și ne înclinăm împreună.', s: { obiecte: cu(PLAN, ['p1', 'p2', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte părți ale cântecului cântă toată clasa?', var: ['două', 'una', 'patru'], corect: 'două', bine: 'Corect! Strofa întâi și finalul. Strofa a doua o cântă grupul mic, iar a treia solistul.', rau: 'Uită-te la plan: toată clasa cântă strofa întâi și finalul. Deci două părți.' }, s: { obiecte: PLAN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cântăm frumos împreună.', s: { obiecte: [], card: { titlu: '⭐ Cântăm împreună', randuri: ['În colectiv: corul, ca o singură voce', 'În grup mic: câțiva copii care se ascultă', 'Individual: solistul, iar ceilalți ascultă', 'Stăm drept și luăm aer liniștit', 'Rostim clar și nu strigăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În colectiv cântă tot corul, în grup mic câțiva copii, iar individual solistul. Stăm drept, respirăm liniștit și rostim clar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când cântă toată clasa, cântăm...', null, 'în colectiv', ['individual', 'în gând']),
    b('Copilul care cântă singur în fața clasei este...', null, 'solistul', ['dirijorul', 'publicul'], 'Solistul cântă, iar ceilalți sunt publicul.'),
    b('Un grup mic are...', null, 'câțiva copii', ['toată școala', 'niciun copil'], 'Un grup mic are trei, patru sau cinci copii.'),
    // mediu
    e('Rostim cuvintele clar, ca să le înțeleagă toți. Aceasta este...', null, 'dicția', ['ținuta', 'refrenul'], 'Dicția înseamnă cuvinte rostite clar.'),
    e('Când luăm aer pentru cântec, umerii...', null, 'rămân jos', ['se ridică', 'se strâng'], 'Luăm aer liniștit, pe nas, fără să ridicăm umerii.'),
    e('Unde luăm aer când cântăm?', null, 'la sfârșitul versului', ['în mijlocul cuvântului', 'niciodată'], 'Respirăm unde e virgula sau punctul, la sfârșitul versului.'),
    // de gândire
    e('În cor, te auzi doar pe tine. Înseamnă că...', null, 'cânți prea tare', ['cânți perfect', 'cânți prea încet'], 'În cor îi auzi și pe colegi. Dacă te auzi doar pe tine, cânți prea tare.'),
    e('Planul: toată clasa, grupul mic, solistul, toată clasa. Cine cântă primul și ultimul?', null, 'toată clasa', ['solistul', 'grupul mic'], 'Citește planul de la început și de la sfârșit.'),
  ];
}
