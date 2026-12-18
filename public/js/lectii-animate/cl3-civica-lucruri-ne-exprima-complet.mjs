// Educație civică, clasa a III-a (varianta Completă): Lucrurile care ne exprimă – îmbrăcămintea (stilul personal, dar
// potrivită cu locul și vremea), jucăriile și jocurile (ce arată despre noi), cărțile (biblioteca personală), colecțiile
// (colecționarul, sortarea, eticheta), camera mea (drepturi și îndatoriri, camera împărțită cu fratele sau sora);
// exersăm ca detectivi (fără idei gata făcute: întrebăm persoana), valoarea sentimentală, lucrurile care păstrează
// povestea familiei; capcanele: marca nu măsoară omul, nu râdem de gusturile altora, „vreau pentru că au toți”,
// colecțiile fără să luăm din natură ce e ocrotit; aplicăm: cutia cu cinci lucruri care mă prezintă. Situații
// originale. Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-lucruri-ne-exprima-complet', baza: 'cl3-civica-lucruri-ne-exprima', titlu: 'Lucrurile care ne exprimă', icon: '🧸', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-lucrurile-care-ne-exprima'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const RUCSAC = [
  { k: 'rucsac', e: '🎒', x: 312, y: 80, m: 90 },
  ...rand([['r1', '🦖', 'carte'], ['r2', '🖍️', 'desene'], ['r3', '📣', 'fluier'], ['r4', '🏀', 'breloc']], 250, { m: 70 }),
];
const DEF = [
  { k: 'rucsac', e: '🎒', x: 312, y: 100, m: 100 },
  et('def', 'Lucrurile ne exprimă: arată ce ne place', 312, 250, '#bbf7d0', 22),
  et('def2', 'și ce ne pasionează.', 312, 310, '#bbf7d0', 22),
];
const CINCI = rand([['h', '👕', 'haine'], ['j', '🧩', 'jucării și jocuri'], ['c', '📚', 'cărți'], ['col', '🐚', 'colecții'], ['cam', '🛏️', 'camera mea']], 170, { m: 70 });
const HAINE = [
  ...rand([['h1', '🧢', 'șapca preferată'], ['h2', '👕', 'tricoul echipei'], ['h3', '🌈', 'culori vii']], 110, { m: 76 }),
  et('hl', 'stilul meu', 312, 200, '#fbcfe8', 22),
  ...rand([['h4', '🥾', 'ghete la munte'], ['h5', '🧥', 'haină de ploaie']], 300, { m: 60 }),
];
const JOCURI = coloanaCuv([['j1', '🧱 cuburi: îmi place să creez'], ['j2', '⚽ jocuri de echipă: colaborez'], ['j3', '🧩 puzzle: am răbdare']], 110, { m: 22, bg: '#fef9c3' }, 85);
const CARTI = [
  ...rand([['c1', '🚀', 'spațiu'], ['c2', '🐉', 'povești cu dragoni'], ['c3', '💬', 'benzi desenate'], ['c4', '🐘', 'atlas cu animale']], 120, { m: 70 }),
  et('cb', 'biblioteca mea personală', 312, 290, '#bfdbfe', 24),
];
const ETICHETA = [
  { k: 'scoica', e: '🐚', x: 150, y: 170, m: 120 },
  et('e0', 'Eticheta', 430, 70, '#fde68a', 24),
  et('e1', 'Ce este? scoică', 430, 150, '#f8fafc', 20),
  et('e2', 'De unde? plaja de la Vama Veche', 430, 220, '#f8fafc', 18),
  et('e3', 'Când? vara trecută', 430, 290, '#f8fafc', 20),
];
const CAMERA = [
  et('dr', 'Drepturile mele', 165, 50, '#bbf7d0', 22),
  et('in', 'Îndatoririle mele', 459, 50, '#fde68a', 22),
  ...coloanaCuv([['dr1', 'o aranjez după gust'], ['dr2', 'liniște când învăț'], ['dr3', 'lucrurile mele']], 140, { m: 19, bg: '#f0fdf4' }, 75, 165),
  ...coloanaCuv([['in1', 'fac ordine'], ['in2', 'aerisesc'], ['in3', 'am grijă de lucruri']], 140, { m: 19, bg: '#fefce8' }, 75, 459),
];
const COMUNA = [
  { k: 'pat1', e: '🛏️', l: 'colțul meu', x: 130, y: 110, m: 80 },
  { k: 'pat2', e: '🛏️', l: 'colțul surorii', x: 494, y: 110, m: 80 },
  et('rc0', 'Regulile noastre', 312, 210, '#bfdbfe', 22),
  et('rc1', 'Întreb înainte să iau ceva.', 312, 270, '#eff6ff', 19),
  et('rc2', 'Facem ordine pe rând.', 312, 330, '#eff6ff', 19),
];
const IOANA = rand([['io1', '🐠', 'acvariu'], ['io2', '📘', 'cărți despre mare'], ['io3', '🎸', 'chitară'], ['io4', '👟', 'ghete de fotbal']], 150, { m: 80 });
const CEAS = [
  { k: 'ceas', e: '⌚', l: 'ceasul bunicului', x: 312, y: 130, m: 130 },
  et('vs', 'valoare sentimentală', 312, 300, '#fbcfe8', 26),
];
const IA = [
  { k: 'ia', e: '👚', l: 'ia de la străbunica', x: 200, y: 150, m: 110 },
  { k: 'scr', e: '✉️', l: 'scrisori vechi', x: 424, y: 150, m: 110 },
  et('fam', 'Lucruri care păstrează povestea familiei', 312, 310, '#fde68a', 20),
];
const MARCA = [
  { k: 'tr1', e: '👕', l: 'tricou de marcă', x: 200, y: 140, m: 100 },
  { k: 'eg', w: '=', m: 60, x: 312, y: 140 },
  { k: 'tr2', e: '👕', l: 'tricou simplu', x: 424, y: 140, m: 100 },
  et('mo', 'Marca nu arată cât de bun e omul.', 312, 300, '#fde68a', 22),
];
const GUSTURI = [
  { k: 'cap', e: '🫙', l: 'Daria: capace colorate', x: 200, y: 140, m: 100 },
  { k: 'vesta', e: '🧶', l: 'Petru: vesta de la bunica', x: 424, y: 140, m: 100 },
  et('gu', 'Gusturi diferite nu înseamnă gusturi greșite.', 312, 300, '#bbf7d0', 20),
];
const TOTI = [
  ...rand([['t1', '🎒'], ['t2', '🎒'], ['t3', '🎒'], ['t4', '🎒']], 90, { m: 60 }),
  et('tq', 'Vreau și eu, pentru că au toți.', 312, 200, '#fecaca', 22),
  et('ti', 'Mi-ar plăcea și dacă nu l-ar avea nimeni?', 312, 290, '#bbf7d0', 20),
];
const NATURA = [
  ...rand([['n1', '🌸', 'flori rare'], ['n2', '🥚', 'ouă din cuiburi'], ['n3', '🦋', 'fluturi']], 110, { m: 76, tai: true }),
  { k: 'foto', e: '📷', x: 312, y: 250, m: 70 },
  et('nf', 'colecție de fotografii', 312, 330, '#bbf7d0', 22),
];
const CUTIE = [{ k: 'cutie', e: '📦', x: 312, y: 170, m: 160 }];
const CUTIE_PLINA = [
  { k: 'cutie', e: '📦', x: 312, y: 290, m: 100 },
  ...rand([['k1', '🐱', 'desenul meu'], ['k2', '📖', 'cartea preferată'], ['k3', '🐚', 'o scoică'], ['k4', '📿', 'brățara mea'], ['k5', '🖼️', 'poza familiei']], 110, { m: 60 }),
];
const CUTIE_SENS = [
  ...randCuv([['s1', 'desenez'], ['s2', 'citesc'], ['s3', 'colecționez']], 90, { m: 22, bg: '#bbf7d0' }),
  ...randCuv([['s4', 'lucrez cu mâinile'], ['s5', 'iubesc familia']], 180, { m: 19, bg: '#bbf7d0' }),
  et('sf', 'Niciun lucru scump, dar spun mult.', 312, 300, '#fde68a', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi aflăm cum vorbesc lucrurile despre noi. Încep cu un rucsac uitat în clasă.', s: { obiecte: [{ k: 'rucsac', e: '🎒', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'În rucsac sunt o carte despre dinozauri, un caiet plin de desene cu animale, un fluier de arbitru și un breloc cu o minge de baschet. Al cui o fi?', s: { obiecte: RUCSAC } },
  { c: 'C', poza: 'gandeste', t: 'Al cuiva căruia îi plac animalele, desenul și sportul. Cred că e al lui Mihnea!' },
  { c: 'B', poza: 'bucuros', t: 'Ai ghicit! Lucrurile pe care le alegem arată ce ne place, ce ne pasionează și cum ne petrecem timpul. De aceea spunem că lucrurile ne exprimă.', s: { obiecte: DEF } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt cinci feluri de lucruri care spun mult despre noi: hainele, jucăriile și jocurile, cărțile, colecțiile și camera noastră. Le luăm pe rând.', s: { obiecte: CINCI } },
  { c: 'B', poza: 'arata', t: 'Hainele arată stilul fiecăruia: culorile preferate, tricoul echipei iubite, șapca de care nu te desparți. Dar hainele se aleg și după loc și după vreme.', s: { obiecte: HAINE } },
  { c: 'B', q: { text: 'Mergi într-o drumeție la munte și se anunță ploaie. Ce porți?', var: ['ghete și haină de ploaie', 'pantofi de serbare', 'papuci de casă'], corect: 'ghete și haină de ploaie', bine: 'Corect! Stilul contează, dar la munte îți trebuie întâi haine potrivite cu drumul și cu vremea.', rau: 'Pantofii de serbare și papucii nu te apără pe munte. Porți ghete bune și o haină de ploaie.' }, s: { obiecte: cu(HAINE, ['h4', 'h5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și jocurile alese ne exprimă. Cine iubește cuburile de construit vrea să creeze. Cine preferă jocurile de echipă se bucură când colaborează. Cine stă o oră la un puzzle are răbdare.', s: { obiecte: JOCURI } },
  { c: 'B', poza: 'arata', t: 'Raftul cu cărți e ca o hartă a curiozității tale. Spațiul, poveștile cu dragoni sau atlasul cu animale arată ce vrei să afli. Cărțile tale formează biblioteca ta personală.', s: { obiecte: CARTI } },
  { c: 'B', poza: 'arata', t: 'O colecție înseamnă lucruri de același fel, adunate cu răbdare și ordonate. Cine o face se numește colecționar. Un colecționar bun pune la fiecare piesă o etichetă: ce este, de unde vine și când a găsit-o.', s: { obiecte: ETICHETA } },
  { c: 'B', q: { text: 'Ce scrie un colecționar pe eticheta unei scoici?', var: ['ce este și de unde vine', 'cât a costat', 'o glumă'], corect: 'ce este și de unde vine', bine: 'Bravo! Așa, peste ani, știe povestea fiecărei piese din colecție.', rau: 'Eticheta spune ce este piesa, de unde vine și când a fost găsită. Așa colecția rămâne ordonată.' }, s: { obiecte: cu(ETICHETA, ['e1', 'e2', 'e3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Camera ta este locul tău. O poți aranja după gustul tău și ai dreptul la liniște când înveți. Ai și îndatoriri: faci ordine, aerisești și ai grijă de lucruri.', s: { obiecte: CAMERA } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu împart camera cu sora mea. Atunci nu mai e camera mea?' },
  { c: 'B', poza: 'arata', t: 'E a voastră, a amândurora. Fiecare are colțul lui, care îl exprimă, iar regulile le stabiliți împreună. De exemplu: întrebi înainte să iei ceva, iar ordinea o faceți pe rând.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Împarți camera cu fratele tău și vrei să-i folosești markerele. Ce faci?', var: ['îl întreb întâi', 'le iau fără să știe', 'le ascund la mine'], corect: 'îl întreb întâi', bine: 'Corect! Lucrurile lui sunt ale lui, chiar dacă stau în aceeași cameră. Întrebi și aștepți răspunsul.', rau: 'Chiar și într-o cameră comună, fiecare are lucrurile lui. Îl întrebi întâi pe fratele tău.' }, s: { obiecte: cu(COMUNA, 'rc1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ești tu detectivul. În camera Ioanei sunt un acvariu cu doi peștișori, cărți despre animalele mării, o chitară și o pereche de ghete de fotbal.', s: { obiecte: IOANA } },
  { c: 'C', poza: 'gandeste', t: 'Îi plac peștii și marea și cântă la chitară. Dar ghetele de fotbal cred că sunt ale fratelui ei.' },
  { c: 'B', poza: 'arata', t: 'Pasiunile le-ai ghicit bine. Dar ghetele sunt chiar ale Ioanei: joacă fotbal la clubul școlii. Un detectiv bun nu ghicește după idei gata făcute. Iar ca să afli sigur, cel mai bine o întrebi pe Ioana.', s: { obiecte: cu(IOANA, 'io4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum afli sigur ce îi place unui coleg?', var: ['îl întreb', 'ghicesc după haine', 'ascult ce spun alții'], corect: 'îl întreb', bine: 'Exact! Lucrurile ne dau indicii, dar persoana însăși îți spune cel mai bine cine este.', rau: 'Hainele și vorbele altora pot să te păcălească. Cel mai sigur îl întrebi chiar pe coleg.' } },
  { c: 'B', poza: 'arata', t: 'Altă situație. Bunicul i-a dăruit lui Victor ceasul lui vechi. Nu mai merge și are geamul zgâriat, dar Victor îl ține pe noptieră. Bunicul l-a purtat la nunta lui.', s: { obiecte: [{ k: 'ceas', e: '⌚', l: 'ceasul bunicului', x: 312, y: 170, m: 150 }] } },
  { c: 'B', q: { text: 'De ce ține Victor la un ceas care nu mai merge?', var: ['păstrează o amintire', 'e foarte scump', 'arată ora exactă'], corect: 'păstrează o amintire', bine: 'Corect! Ceasul are valoare sentimentală. Îl leagă pe Victor de bunicul lui.', rau: 'Ceasul nu mai arată ora și nu valorează mulți bani. Victor ține la el pentru amintirea pe care o păstrează.' }, s: { obiecte: CEAS } },
  { c: 'B', poza: 'arata', t: 'Unele lucruri spun povestea unei familii întregi: ia cusută de străbunica și purtată de sărbători, sau o cutie cu scrisori vechi. Le păstrăm cu grijă, pentru că ne leagă de cei dinaintea noastră.', s: { obiecte: IA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: lucrurile ne exprimă, dar nu ne măsoară valoarea. Un tricou de marcă nu face pe nimeni mai bun ca om sau mai bun prieten.', s: { obiecte: MARCA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: râsul de gusturile altora. Daria colecționează capace colorate de borcan. Petru poartă mereu vesta tricotată de bunica lui. Gusturi diferite nu înseamnă gusturi greșite.', s: { obiecte: GUSTURI } },
  { c: 'B', q: { text: 'Câțiva colegi râd de vesta tricotată a lui Petru. Ce faci?', var: ['nu râd și îl susțin', 'râd și eu', 'îi spun s-o arunce'], corect: 'nu râd și îl susțin', bine: 'Foarte frumos! Vesta îl exprimă pe Petru și îi amintește de bunica lui. Merită respect.', rau: 'Râsul doare, iar vesta are o poveste. Nu râzi și îl susții pe Petru.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar toți colegii au ghiozdane cu același personaj. Și eu vreau unul, ca să nu fiu altfel.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: vreau pentru că au toți. Uneori ne dorim un lucru doar ca să semănăm cu alții, nu pentru că ne place. Întreabă-te: Mi-ar plăcea și dacă nu l-ar avea nimeni?', s: { obiecte: TOTI } },
  { c: 'B', q: { text: 'Ce întrebare te ajută să alegi un lucru care te exprimă?', var: ['Îmi place mie?', 'Îl au toți?', 'E cel mai scump?'], corect: 'Îmi place mie?', bine: 'Bravo! Un lucru te exprimă când îl alegi pentru că îți place ție, nu pentru că îl au alții.', rau: 'Ce au toți sau ce costă mult nu spune nimic despre tine. Te întrebi: Îmi place mie?' }, s: { obiecte: cu(TOTI, 'ti', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și o capcană a colecționarilor: nu luăm din natură ce e ocrotit. Nu culegem flori rare, nu luăm ouă din cuiburi și nu prindem fluturi. Le putem fotografia: și fotografiile pot forma o colecție.', s: { obiecte: NATURA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Un copil din altă țară vrea să te cunoască. Îi trimiți o cutie cu cinci lucruri care să-i arate cine ești. Ce pui în ea?', s: { obiecte: CUTIE } },
  { c: 'C', poza: 'bucuros', t: 'Pun desenul meu cu pisica, cartea preferată, o scoică din colecție, o brățară împletită de mine și o poză cu familia.', s: { obiecte: CUTIE_PLINA } },
  { c: 'B', poza: 'bucuros', t: 'Ce cutie frumoasă! Copilul va afla că desenezi, că citești, că aduni scoici, că îți place lucrul de mână și că ții la familie.', s: { obiecte: CUTIE_SENS } },
  { c: 'B', q: { text: 'De ce spune cutia atât de mult, deși nu are lucruri scumpe?', var: ['arată ce îmi place', 'e o cutie mare', 'e plină de bani'], corect: 'arată ce îmi place', bine: 'Exact! Lucrurile alese de tine îți arată gusturile și pasiunile. Prețul nu contează.', rau: 'Nu mărimea sau banii contează. Lucrurile din cutie arată ce îți place și ce te pasionează.' } },
  { c: 'B', poza: 'arata', t: 'Încă un gând. Lucrurile ne exprimă, dar faptele ne exprimă și mai bine. Cum îți ajuți prietenii și cum te porți cu ceilalți spun despre tine mai mult decât orice raft.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce spun lucrurile despre noi.', s: { obiecte: [], card: { titlu: '⭐ Lucrurile care ne exprimă', randuri: ['Hainele, jocurile, cărțile, colecțiile și camera arată ce ne place.', 'Hainele se potrivesc și cu locul, și cu vremea.', 'Unele lucruri au valoare sentimentală sau păstrează povestea familiei.', 'Nu judecăm pe nimeni după prețul sau marca lucrurilor.', 'Aleg lucrurile după gustul meu, nu doar pentru că le au alții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lucrurile arată ce ne place și ce ne pasionează, dar nu cât valorăm ca oameni.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un copil are multe atlase și o hartă mare pe perete. Ce îi place probabil?', null, 'geografia', ['gătitul', 'înotul'], 'Atlasele și hărțile arată pasiunea pentru locuri și țări.'),
    b('Cum se numește cineva care face o colecție?', null, 'colecționar', ['cumpărător', 'vânzător']),
    b('Ce porți la o drumeție pe munte?', null, 'ghete comode', ['pantofi de serbare', 'papuci de casă'], 'Hainele se potrivesc cu locul și cu vremea.'),
    // mediu
    e('Care lucru are mai ales valoare sentimentală?', null, 'scrisoarea de la bunica', ['un pix nou', 'o sticlă de apă'], 'Valoarea sentimentală vine din amintirea pe care o păstrează un lucru.'),
    e('Împarți camera cu sora ta. Cine stabilește regulile?', null, 'noi, împreună', ['doar eu', 'nimeni'], 'Într-o cameră comună, regulile se stabilesc împreună.'),
    e('Ce scrii pe eticheta unei piese din colecție?', null, 'ce este și de unde vine', ['prețul', 'o glumă'], 'Eticheta păstrează povestea fiecărei piese.'),
    // de gândire
    e('Andrei vrea un penar doar pentru că îl au toți, deși nu-i place. Îl exprimă penarul?', null, 'nu, e alegerea altora', ['da, foarte mult', 'da, pentru că e nou'], 'Un lucru te exprimă când îl alegi pentru că îți place ție.'),
    e('Ioana joacă fotbal și cântă la chitară. Ce arată asta?', null, 'fiecare are gusturile lui', ['fotbalul e doar pentru băieți', 'nu se pot face ambele'], 'Nu ghicim după idei gata făcute. Gusturile sunt ale fiecăruia.'),
  ];
}
