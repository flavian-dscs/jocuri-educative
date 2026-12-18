// Educație civică, clasa a III-a (varianta Completă): Proprietatea. Grijă sau neglijență față de lucruri – proprietatea
// și proprietarul; proprietatea personală, a altcuiva și comună (publică); manualele primite în folosință; grija și
// neglijența; accidentul; împrumutul (cu voie, la timp, în aceeași stare, spun adevărul dacă s-a stricat); capcane:
// ce e al tuturor nu e al nimănui (vandalism și neglijență), lucrul găsit, am destule; repar, dăruiesc sau
// refolosesc, apoi reciclez; lucrurile comune din familie.
// Întâmplare originală: „Cartea cu dinozauri”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-grija-lucruri-complet', baza: 'cl3-civica-grija-lucruri', titlu: 'Proprietatea: grijă sau neglijență față de lucruri', icon: '🧰', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-grija-fata-de-lucruri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const AZI = rand([['peria', '🪥', 'periuța'], ['ghioz', '🎒', 'ghiozdanul'], ['bus', '🚌', 'scaunul din autobuz'], ['manual', '📗', 'manualul']], 170, { m: 80 });
const DEF = [
  { k: 'def', w: 'Proprietatea: un lucru aparține cuiva.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 90 },
  { k: 'prop', w: 'Proprietarul: cel căruia îi aparține lucrul.', box: true, bg: '#fde68a', m: 22, x: 312, y: 180 },
  { k: 'hot', e: '🔑', l: 'el hotărăște cine îl folosește', x: 312, y: 300, m: 70 },
];
const XT = [104, 312, 520];
const TREI = [
  ...[['h1', 'personală', '#bfdbfe'], ['h2', 'a altcuiva', '#fbcfe8'], ['h3', 'comună', '#bbf7d0']].map(([k, w, bg], i) => ({ k, w, box: true, bg, m: 22, x: XT[i], y: 45 })),
  { k: 'i1', e: '👕', l: 'hainele mele', x: XT[0], y: 140, m: 64 },
  { k: 'i2', e: '🧸', l: 'jucăriile mele', x: XT[0], y: 270, m: 64 },
  { k: 'i3', e: '✏️', l: 'penarul colegului', x: XT[1], y: 140, m: 64 },
  { k: 'i4', e: '📱', l: 'telefonul mamei', x: XT[1], y: 270, m: 64 },
  { k: 'i5', e: '🛝', l: 'parcul', x: XT[2], y: 140, m: 64 },
  { k: 'i6', e: '📚', l: 'biblioteca orașului', x: XT[2], y: 270, m: 64 },
];
const MANUAL = [
  { k: 'manual', e: '📗', l: 'manualul: al școlii', x: 312, y: 110, m: 110 },
  ...coloanaCuv([['mn1', 'îl primesc în folosință pentru un an'], ['mn2', 'în iunie îl dau înapoi']], 245, { m: 21, bg: '#dcfce7' }, 62),
];
const XG = [160, 464];
const DOUA = [
  { k: 'tg', w: 'GRIJĂ', box: true, bg: '#bbf7d0', m: 24, x: XG[0], y: 45 },
  { k: 'tn', w: 'NEGLIJENȚĂ', box: true, bg: '#fecaca', m: 24, x: XG[1], y: 45 },
  ...coloanaCuv([['g1', 'folosesc cum trebuie'], ['g2', 'păstrez curat'], ['g3', 'pun la loc'], ['g4', 'repar la timp']], 115, { m: 20, bg: '#dcfce7' }, 62, XG[0]),
  ...coloanaCuv([['n1', 'arunc și uit'], ['n2', 'las pe jos'], ['n3', 'nu observ că se strică'], ['n4', 'nu-mi pasă']], 115, { m: 20, bg: '#fee2e2' }, 62, XG[1]),
];
const CANA = [
  { k: 'cana', e: '☕', l: 'mi-a alunecat', x: 312, y: 100, m: 100 },
  ...coloanaCuv([['c1', 'spun unui adult'], ['c2', 'nu ating cioburile'], ['c3', 'ajut la ce se poate']], 210, { m: 21, bg: '#e0f2fe' }, 58),
];
const CARTEA = [
  { k: 'raluca', e: '👧', l: 'Raluca', x: 130, y: 130, m: 100 },
  { k: 'carte', e: '📕', l: 'cartea Soniei', x: 312, y: 130, m: 90 },
  { k: 'sonia', e: '👧', l: 'Sonia', x: 494, y: 130, m: 100 },
];
const CARTEA2 = [
  ...cu(CARTEA, 'carte', { l: 'udată de ploaie', lumina: true }),
  { k: 'ploaie', e: '🌧️', x: 312, y: 290, m: 80 },
];
const IMPRUMUT = [
  { k: 'it', w: 'Când împrumut un lucru:', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([['im1', 'cer voie'], ['im2', 'îl folosesc cu grijă'], ['im3', 'îl dau înapoi la timp, întreg'], ['im4', 'dacă s-a stricat, spun adevărul']], 115, { m: 21, bg: '#dcfce7' }, 66),
];
const CAPCANA1 = [
  { k: 'cp', w: 'Ce e al tuturor nu e al nimănui.', box: true, bg: '#fee2e2', m: 24, tai: true, x: 312, y: 70 },
  { k: 'cpb', w: 'Ce e al tuturor e și al meu, și al vecinului.', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 160 },
  ...rand([['par', '🛝', 'parcul'], ['scara', '🏢', 'scara blocului'], ['bus', '🚌', 'autobuzul']], 290, { m: 64 }),
];
const VAND = [
  { k: 'v1', w: 'VANDALISM: strică intenționat', box: true, bg: '#fecaca', m: 22, x: 312, y: 110 },
  { k: 'v2', w: 'NEGLIJENȚĂ: folosește fără să-i pese', box: true, bg: '#fee2e2', m: 22, x: 312, y: 200 },
  { k: 'v3', w: 'Amândouă îi păgubesc pe toți.', m: 20, x: 312, y: 300 },
];
const SCARA = [
  { k: 'sc1', w: '🔧 Repar.', box: true, bg: '#bbf7d0', m: 24, x: 140, y: 300 },
  { k: 'sc2', w: '🎁 Dăruiesc sau refolosesc.', box: true, bg: '#dcfce7', m: 22, x: 312, y: 200 },
  { k: 'sc3', w: '♻️ Reciclez.', box: true, bg: '#e0f2fe', m: 24, x: 484, y: 100 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre lucruri: ale cui sunt, cum le folosim și ce facem când se strică. Pe scurt, despre proprietate și despre grijă.', s: { obiecte: [{ k: 'trusa', e: '🧰', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la lucrurile pe care le-ai atins azi: periuța de dinți, ghiozdanul, scaunul din autobuz, manualul. Unele sunt ale tale, altele nu. Știi să le deosebești?', s: { obiecte: AZI } },
  { c: 'C', poza: 'gandeste', t: 'Periuța și ghiozdanul sunt ale mele. Manualul tot al meu. Scaunul din autobuz e al nimănui.' },
  { c: 'B', poza: 'arata', t: 'Primele două, da. Dar scaunul din autobuz nu e al nimănui, e al tuturor. Iar manualul, poate te miră, nu e nici el al tău. Hai să lămurim.', s: { obiecte: cu(AZI, ['bus', 'manual'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Proprietatea înseamnă că un lucru aparține cuiva. Cel căruia îi aparține se numește proprietar. Proprietarul hotărăște cum se folosește lucrul și cine îl mai poate folosi.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Proprietatea personală e a ta: hainele, jucăriile. Apoi sunt lucrurile altcuiva: penarul colegului, telefonul mamei. Iar proprietatea comună, sau publică, e a tuturor: parcul, autobuzul, biblioteca orașului.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Manualele școlare sunt un caz special. Sunt ale școlii, iar tu le primești în folosință pentru un an. În iunie le dai înapoi, ca să învețe din ele și alți copii. De aceea le învelim și nu scriem în ele.', s: { obiecte: MANUAL } },
  { c: 'B', q: { text: 'Al cui este manualul tău de matematică?', var: ['al școlii', 'al meu', 'al nimănui'], corect: 'al școlii', bine: 'Corect! Îl primești doar în folosință. Grija ta îl păstrează bun pentru copiii de anul viitor.', rau: 'Manualul e al școlii. Tu îl primești în folosință pentru un an, apoi îl dai înapoi.' } },
  { c: 'B', poza: 'arata', t: 'Grija față de lucruri înseamnă să le folosești cum trebuie, să le păstrezi curate, să le pui la loc și să le repari la timp. Neglijența e opusul: lucrurile sunt aruncate, uitate și lăsate să se strice.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Mai e și stricăciunea din greșeală, adică accidentul. Ți-a alunecat cana și s-a spart. Nu e nici neglijență, nici răutate. Contează ce faci după: spui unui adult, nu atingi cioburile și ajuți la ce se poate.', s: { obiecte: CANA } },
  { c: 'B', q: { text: 'Îți lași mereu căștile pe jos, iar azi cineva a călcat pe ele. Ce a fost?', var: ['neglijență', 'accident', 'vandalism'], corect: 'neglijență', bine: 'Corect. Nu le-ai stricat intenționat, dar nici nu le-ai pus la loc. Asta e neglijență.', rau: 'Căștile stăteau mereu pe jos, deci nu e un accident neașteptat. E neglijență: nu le-ai pus la locul lor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o întâmplare. Raluca a împrumutat de la colega ei, Sonia, o carte cu dinozauri. A citit-o pe balcon și a uitat-o acolo. Noaptea a plouat, iar dimineața paginile erau umflate și lipite.', s: { obiecte: CARTEA2 } },
  { c: 'B', poza: 'arata', t: 'Când împrumuți un lucru, ai și o îndatorire. Îl folosești cu grijă și îl dai înapoi la timp, în aceeași stare. Dacă s-a stricat, spui adevărul. Ce crezi că ar trebui să facă Raluca?', s: { obiecte: IMPRUMUT } },
  { c: 'C', poza: 'gandeste', t: 'Să-i spună Soniei ce s-a întâmplat și să-și ceară iertare. Poate îi cumpără alta din banii de buzunar.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine gândit. Exact asta a făcut Raluca. Mama ei a ajutat-o cu restul banilor, iar Sonia i-a spus: Mulțumesc că mi-ai spus. Luna următoare, Sonia i-a împrumutat iar o carte, pentru că avea încredere în ea.', s: { obiecte: cu(CARTEA, 'carte', { e: '📘', l: 'o carte nouă', lumina: true }) } },
  { c: 'B', q: { text: 'Ce n-ar fi trebuit să facă Raluca?', var: ['să ascundă cartea stricată', 'să spună adevărul', 'să-și ceară iertare'], corect: 'să ascundă cartea stricată', bine: 'Corect! Dacă o ascundea, Sonia pierdea și cartea, și încrederea în Raluca.', rau: 'Adevărul și iertarea erau pașii buni. Greșit ar fi fost să ascundă cartea stricată.' } },
  { c: 'B', q: { text: 'Fratele tău are o tabletă. Vrei să te joci pe ea. Ce faci întâi?', var: ['îi cer voie', 'o iau când nu e acasă', 'spun că e și a mea'], corect: 'îi cer voie', bine: 'Bravo! Tableta e a lui, deci el hotărăște. Chiar și în familie, cerem voie.', rau: 'Proprietarul hotărăște cine folosește lucrul. Chiar și acasă, îi ceri voie fratelui tău.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e o vorbă greșită: Ce e al tuturor nu e al nimănui. Cine gândește așa aruncă hârtii în parc sau scrie pe pereții scării. Dar lucrurile comune sunt plătite din banii tuturor familiilor, deci și ai familiei tale.', s: { obiecte: CAPCANA1 } },
  { c: 'B', poza: 'arata', t: 'Când cineva strică intenționat lucrurile comune, se numește vandalism. Când le folosește fără să-i pese, e neglijență. Și una, și cealaltă îi păgubesc pe toți.', s: { obiecte: VAND } },
  { c: 'B', q: { text: 'Cineva desenează cu markerul pe toboganul din parc. Ce este?', var: ['vandalism', 'accident', 'grijă'], corect: 'vandalism', bine: 'Corect. O face intenționat, iar toboganul e al tuturor copiilor. Poți spune unui adult.', rau: 'Nu e din greșeală, e intenționat. Să strici sau să murdărești lucrurile comune este vandalism.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Lucrul găsit e al meu. Nu e! Proprietarul lui îl caută, poate chiar e trist. Îl duci la doamna învățătoare, la secretariat sau la un adult care poate afla al cui este.', s: { obiecte: [{ k: 'gasit', e: '⌚', l: 'un lucru găsit', x: 312, y: 120, m: 100 }, { k: 'dus', w: 'Îl dau unui adult, ca să ajungă la proprietar.', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Găsești în curtea școlii un ceas de mână. Ce faci?', var: ['îl dau unui adult din școală', 'îl păstrez', 'îl dau unui prieten'], corect: 'îl dau unui adult din școală', bine: 'Bravo! Un adult poate afla al cui este, iar proprietarul își primește ceasul înapoi.', rau: 'Ceasul are un proprietar care îl caută. Îl dai unui adult din școală.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Am destule, nu contează. Chiar dacă ai zece creioane, fiecare a fost făcut din lemn, din muncă și din bani. Grija nu ține de câte lucruri ai, ci de cum te porți cu ele.', s: { obiecte: [{ k: 'creioane', e: '✏️', l: 'lemn, muncă, bani', x: 312, y: 170, m: 120 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Grija prelungește viața lucrurilor. Când ceva se strică, ne întrebăm întâi: se poate repara? Un fermoar se coase, o copertă se lipește, o roată de bicicletă se umflă.', s: { obiecte: rand([['fer', '🧵', 'cos'], ['lip', '🩹', 'lipesc'], ['roata', '🚲', 'umflu']], 170, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă nu mai avem nevoie de un lucru bun, îl dăruim sau îl folosim altfel. Dintr-un borcan faci un suport de creioane. Abia la urmă, dacă e cu totul stricat, îl ducem la reciclare.', s: { obiecte: SCARA } },
  { c: 'B', q: { text: 'Rucsacului tău i s-a descusut o bretea. Ce faci întâi?', var: ['o cos cu un adult', 'îl arunc', 'cer altul nou'], corect: 'o cos cu un adult', bine: 'Bravo! Câteva împunsături de ac, cu un adult lângă tine, și rucsacul merge încă un an.', rau: 'Întâi încercăm să reparăm. Breteaua se coase, cu ajutorul unui adult, și rucsacul e iar bun.' } },
  { c: 'B', poza: 'arata', t: 'Și acasă avem lucruri comune: masa, televizorul, bicicleta familiei, jocurile de societate. Grija înseamnă să le folosim pe rând și să le lăsăm în ordine pentru ceilalți.', s: { obiecte: rand([['masa', '🍽️', 'masa'], ['tv', '📺', 'televizorul'], ['joc', '🎲', 'jocurile']], 170, { m: 84 }) } },
  { c: 'C', poza: 'bucuros', t: 'La noi se pierd mereu piesele de la puzzle. O să fac câte o cutie cu etichetă pentru fiecare joc!' },
  { c: 'B', q: { text: 'La bibliotecă găsești o carte cu o pagină ruptă. Ce faci?', var: ['îi spun bibliotecarei', 'o rup de tot', 'o ascund pe raft'], corect: 'îi spun bibliotecarei', bine: 'Corect! Bibliotecara o poate repara, ca să o mai citească și alții.', rau: 'Cartea e a tuturor cititorilor. Îi spui bibliotecarei, ca să o poată repara.' } },
  { c: 'B', poza: 'bucuros', t: 'Când ai grijă de lucruri, ai grijă de fapt de oameni: de cei care le-au făcut, de cei care le-au plătit și de cei care le vor folosi după tine.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt ce am aflat despre lucruri și proprietate.', s: { obiecte: [], card: { titlu: '⭐ Proprietatea și grija', randuri: ['Proprietarul este cel căruia îi aparține un lucru.', 'Lucrurile sunt ale mele, ale altcuiva sau comune.', 'Ce împrumut dau înapoi la timp și întreg.', 'Grija păstrează lucrurile, neglijența le strică.', 'Întâi repar, apoi dăruiesc sau refolosesc, la urmă reciclez.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Avem grijă de lucrurile noastre, cerem voie pentru ale altora și ocrotim lucrurile comune.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cel căruia îi aparține un lucru se numește...', null, 'proprietar', ['vecin', 'vânzător'], 'Proprietarul este cel căruia îi aparține lucrul.'),
    b('Parcul orașului este o proprietate...', null, 'comună', ['personală', 'a nimănui'], 'Parcul este al tuturor, deci este proprietate comună.'),
    b('Vrei să te dai cu bicicleta prietenului. Ce faci întâi?', null, 'îi cer voie', ['o iau', 'o ascund']),
    // mediu
    e('Manualele școlare le primim...', null, 'în folosință, pentru un an', ['pentru totdeauna', 'ca să le vindem'], 'Manualele sunt ale școlii. În iunie le dăm înapoi.'),
    e('Ai împrumutat o carte și s-a pătat. Ce faci?', null, 'îi spun proprietarului', ['o ascund', 'dau vina pe altul'], 'Când un lucru împrumutat s-a stricat, spunem adevărul.'),
    e('Să scrii pe pereții scării blocului este...', null, 'vandalism', ['joacă', 'grijă'], 'Vandalismul înseamnă să strici intenționat lucrurile comune.'),
    // de gândire
    e('Ți-a alunecat cana din mână și s-a spart. Ce a fost?', null, 'un accident', ['vandalism', 'neglijență'], 'Accidentul e o stricăciune din greșeală. Spui unui adult și nu atingi cioburile.'),
    e('O jucărie bună s-a stricat puțin. Ce încercăm întâi?', null, 'să o reparăm', ['să o aruncăm', 'să cerem alta'], 'Întâi reparăm, apoi dăruim sau refolosim, la urmă reciclăm.'),
  ];
}
