// Științe ale naturii, clasa a III-a (varianta Completă): Demersul investigativ după un plan dat („Are nevoie planta de
// lumină?”) – pașii și numele lor exacte: întrebarea, ipoteza, planul (un singur lucru schimbat, ce rămâne la fel,
// planta martor, ustensile, reguli de siguranță), experimentul cu măsurări în tabel, concluzia, comunicarea; exersăm:
// citim tabelul, tulpina lungă și galbenă din întuneric, plantele cresc spre lumină; capcanele (două lucruri schimbate,
// observație sau părere, o singură plantă, rezultatul potrivit după ipoteză); aplicăm: planificăm singuri o
// investigație nouă (batista la soare și la umbră), un grafic cu bare și un afiș. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-micul-cercetator-complet', baza: 'cl3-micul-cercetator', titlu: 'Micul cercetător: o investigație după plan', icon: '🔬', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-investigatie-plan-dat'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('pl', '🪴', '', 200, 150, 110), ob('lu', '💡', '', 424, 150, 100), et('iq', 'Are nevoie planta de lumină?', 312, 310, '#bfdbfe', 26)];
const DEMERS = [
  et('p1', '1. Întrebarea', 170, 70, '#bfdbfe', 22), et('p2', '2. Ipoteza', 170, 150, '#bfdbfe', 22), et('p3', '3. Planul', 170, 230, '#bfdbfe', 22),
  et('p4', '4. Experimentul', 454, 70, '#bbf7d0', 22), et('p5', '5. Concluzia', 454, 150, '#bbf7d0', 22), et('p6', '6. Comunicarea', 454, 230, '#bbf7d0', 22),
  et('dm', 'DEMERSUL INVESTIGATIV', 312, 330, '#fde68a', 26),
];
const INTREBARI = [et('b1', '✔ Are nevoie planta de lumină?', 312, 110, '#bbf7d0', 24), et('b2', '✘ Care plantă e mai frumoasă?', 312, 210, '#fecaca', 24), et('b3', 'Răspunsul se află observând și măsurând.', 312, 310, '#f8fafc', 20)];
const IPOTEZA = [ob('gd', '🤔', '', 312, 80, 90), et('i1', 'IPOTEZA: presupunerea dinainte', 312, 190, '#bfdbfe', 24), et('i2', 'Planta din întuneric va crește mai rău.', 312, 270, '#f8fafc', 22)];
const GHIVECE = [
  ob('ga', '🪴', '', 170, 110, 100), et('gat', 'A: lângă fereastră', 170, 220, '#fde68a'), ob('so', '☀️', '', 60, 60, 50),
  ob('cx', '📦', 'sub cutie, la întuneric', 454, 110, 110), et('gbt', 'B: la întuneric', 454, 220, '#cbd5e1'),
  et('acel', 'aceeași fasole, aceeași înălțime: 5 cm', 312, 320, '#f8fafc', 20),
];
const PLAN = [
  et('s1', 'SCHIMBĂM: doar lumina', 312, 70, '#fecaca', 26),
  et('l0', 'RĂMÂN LA FEL:', 312, 145, '#bbf7d0', 22),
  et('l1', 'aceeași apă, la aceleași ore', 312, 200, '#f8fafc', 22),
  et('l2', 'aceeași căldură, același pământ', 312, 255, '#f8fafc', 22),
  et('mt', 'MARTORUL: planta A, în condiții obișnuite', 312, 340, '#fde68a', 20),
];
const UNELTE = [
  ob('u1', '📏', 'rigla', 110, 100, 70), ob('u2', '📓', 'caietul', 250, 100, 70), ob('u3', '🔍', 'lupa', 390, 100, 70), ob('u4', '💧', 'stropitoarea', 530, 100, 70),
  et('r1', '🧼 spălăm mâinile după ce lucrăm cu pământ', 312, 240, '#fecaca', 20),
  et('r2', '🚫 nu gustăm nimic din experiment', 312, 300, '#fecaca', 20),
  et('r3', '✂️ foarfeca, doar cu un adult', 312, 360, '#fecaca', 20),
];
const XS = [80, 250, 460];
const rnd = (i, a, b, c, bg = '#f8fafc') => [et(`r${i}a`, a, XS[0], 60 + i * 65, bg, 20), et(`r${i}b`, b, XS[1], 60 + i * 65, bg, 20), et(`r${i}c`, c, XS[2], 60 + i * 65, bg, 20)];
const TABEL = [
  ...rnd(0, 'Ziua', 'A: la lumină', 'B: la întuneric', '#bfdbfe'),
  ...rnd(1, 'ziua 0', '5 cm, verde', '5 cm, verde'),
  ...rnd(2, 'ziua 3', '7 cm, verde', '9 cm, verde-pal'),
  ...rnd(3, 'ziua 6', '9 cm, verde', '13 cm, gălbuie'),
  ...rnd(4, 'ziua 9', '11 cm, verde', '16 cm, galbenă'),
];
const SPRE = [ob('fe', '🪟', 'fereastra', 120, 140, 100), ob('pl', '🌱', 'se apleacă spre lumină', 380, 160, 100), { k: 'sg', w: '⬅', x: 250, y: 150, m: 50, c: '#16a34a' }, et('rt', 'Întorci ghiveciul? Se apleacă iar spre geam.', 312, 320, '#bbf7d0', 20)];
const CONCL = [ob('pl', '🌱', '', 312, 80, 90), et('c1', 'CONCLUZIA:', 312, 180, '#bbf7d0', 24), et('c2', 'Planta are nevoie de lumină ca să crească sănătoasă.', 312, 250, '#f8fafc', 20), et('c3', 'Ipoteza s-a confirmat.', 312, 320, '#fde68a', 22)];
const DOUA = [ob('gb', '📦', 'întuneric', 200, 130, 100), ob('fr', '❄️', 'și frig', 424, 130, 100), et('nu', 'Două lucruri schimbate: nu știm care a contat.', 312, 300, '#fecaca', 20)];
const OBS = [
  et('h1', 'OBSERVAȚIE: ce vedem, ce măsurăm', 312, 70, '#bbf7d0', 22),
  et('o1', 'Planta are 9 cm și frunze verzi.', 312, 140, '#f8fafc', 22),
  et('h2', 'PĂRERE: ce simțim', 312, 230, '#fecaca', 22),
  et('o2', 'Planta este drăguță.', 312, 300, '#f8fafc', 22),
];
const MULTE = [ob('m1', '🌱', '', 120, 140, 70), ob('m2', '🌱', '', 220, 140, 70), ob('m3', '🌱', '', 320, 140, 70), ob('m4', '🥀', 'bolnavă', 420, 140, 70), ob('m5', '🌱', '', 520, 140, 70), et('mt', 'Mai multe plante, măsurate de mai multe ori.', 312, 300, '#bbf7d0', 20)];
const CINSTE = [ob('cs', '📓', '', 312, 100, 100), et('ci', 'Scriem rezultatul exact cum a fost.', 312, 240, '#bbf7d0', 22), et('ci2', 'O ipoteză greșită ne învață ceva nou.', 312, 310, '#fde68a', 22)];
const BATISTE = [ob('b1', '☀️', 'batista la soare', 170, 120, 90), ob('b2', '🌳', 'batista la umbră', 454, 120, 90), et('iq', 'Unde se usucă mai repede o batistă udă?', 312, 290, '#bfdbfe', 22)];
const BATISTE_PLAN = [
  et('s1', 'SCHIMBĂM: doar locul', 312, 60, '#fecaca', 24),
  et('l1', 'la fel: batistele, apa, ora', 312, 130, '#bbf7d0', 22),
  et('l2', 'MĂSURĂM: timpul până se usucă', 312, 200, '#bfdbfe', 22),
  et('t1', 'la soare: 45 de minute', 312, 280, '#f8fafc', 22),
  et('t2', 'la umbră: 90 de minute', 312, 345, '#f8fafc', 22),
];
const GRAFIC = [
  et('ti', 'Timpul de uscare, în minute', 312, 50, '#bfdbfe', 22),
  { k: 'g1', w: '▇▇▇', x: 193, y: 140, m: 40, c: '#f59e0b' }, et('e1', 'soare: 45', 470, 140, '#f8fafc', 20),
  { k: 'g2', w: '▇▇▇▇▇▇', x: 240, y: 220, m: 40, c: '#16a34a' }, et('e2', 'umbră: 90', 470, 220, '#f8fafc', 20),
  et('af', 'Afișul: întrebare, ipoteză, plan, tabel, concluzie', 312, 330, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai văzut deja că semințele au nevoie de apă ca să încolțească. Azi lucrăm ca niște cercetători adevărați: învățăm numele exacte ale pașilor, cum măsurăm corect și cum ne ferim de greșeli.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am o întrebare pe care vreau s-o cercetez: are nevoie planta de lumină?' },
  { c: 'B', poza: 'bucuros', t: 'O întrebare foarte bună! Ca s-o cercetăm, urmăm un plan dat, cu șase pași în ordine. Drumul acesta se numește demers investigativ.', s: { obiecte: DEMERS } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas este întrebarea. Ea trebuie să fie clară și să primească răspuns prin observare și măsurare. Întrebarea care plantă e mai frumoasă nu e bună, pentru că fiecare are altă părere.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas este ipoteza, adică presupunerea noastră, spusă înainte de experiment. Ipoteza noastră: planta ținută în întuneric va crește mai rău decât cea de la lumină. Ipoteza poate ieși adevărată sau greșită, și e în regulă oricum.', s: { obiecte: IPOTEZA } },
  { c: 'B', q: { text: 'Cum se numește presupunerea spusă înainte de experiment?', var: ['ipoteza', 'concluzia', 'observația'], corect: 'ipoteza', bine: 'Bravo! Ipoteza este ce credem că se va întâmpla, iar experimentul o verifică.', rau: 'Concluzia vine la final, iar observația în timpul experimentului. Presupunerea de la început se numește ipoteză.' }, s: { obiecte: IPOTEZA } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas este planul. Luăm două ghivece la fel, fiecare cu câte o plantă de fasole de cinci centimetri, în același pământ. Ghiveciul A stă lângă fereastră, iar ghiveciul B stă sub o cutie mare de carton, la întuneric, în aceeași cameră.', s: { obiecte: GHIVECE } },
  { c: 'B', poza: 'arata', t: 'Schimbăm un singur lucru: lumina. Restul rămâne la fel: aceeași apă, la aceleași ore, aceeași căldură, același pământ. Planta A, care crește în condiții obișnuite, se numește martor, iar cu ea comparăm.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ce rămâne la fel pentru ambele ghivece?', var: ['apa și căldura', 'lumina', 'nimic'], corect: 'apa și căldura', bine: 'Corect! Doar lumina se schimbă. Apa, căldura și pământul rămân la fel.', rau: 'Lumina este singurul lucru pe care îl schimbăm. Apa, căldura și pământul trebuie să rămână la fel.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim ustensilele: rigla, caietul de observații, lupa și stropitoarea. Și regulile de siguranță: spălăm mâinile după ce lucrăm cu pământ și nu gustăm nimic din experiment. Foarfeca o folosim doar cu un adult.', s: { obiecte: UNELTE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Timp de nouă zile, măsurăm plantele la fiecare trei zile, cu rigla, de la pământ până în vârf. În tabel scriem înălțimea și culoarea frunzelor. Uite ce am notat.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Cât a crescut planta A de la ziua 0 la ziua 9?', rostit: 'Cât a crescut planta A de la ziua zero la ziua nouă?', var: ['șase centimetri', 'unsprezece centimetri', 'cinci centimetri'], corect: 'șase centimetri', bine: 'Bravo! A pornit de la cinci centimetri și a ajuns la unsprezece: unsprezece minus cinci fac șase.', rau: 'Unsprezece centimetri este înălțimea din ziua nouă. Creșterea este unsprezece minus cinci, adică șase centimetri.' }, s: { obiecte: cu(TABEL, ['r1b', 'r4b'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Ciudat! Planta din întuneric a ajuns la șaisprezece centimetri, mai înaltă decât cealaltă. Înseamnă că întunericul îi face bine?', s: { obiecte: cu(TABEL, ['r4c'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uită-te și la culoare. Planta din întuneric este galbenă, cu tulpina subțire și moale, care abia se ține dreaptă. S-a lungit căutând lumina, dar fără lumină nu își poate face hrana și, în timp, se usucă.', s: { obiecte: cu(TABEL, ['r2c', 'r3c', 'r4c'], { bg: '#fef08a' }) } },
  { c: 'B', q: { text: 'Care plantă este mai sănătoasă?', var: ['planta verde', 'planta galbenă'], corect: 'planta verde', bine: 'Corect! Planta de la lumină e mai scundă, dar verde și puternică. Înălțimea singură nu arată sănătatea.', rau: 'Planta din întuneric e mai înaltă, dar galbenă și slabă. Mai sănătoasă este planta verde, de la lumină.' } },
  { c: 'B', poza: 'arata', t: 'Am mai observat ceva: planta A s-a aplecat spre fereastră, pentru că plantele cresc spre lumină. Dacă întorci ghiveciul, în câteva zile tulpina se apleacă din nou spre geam.', s: { obiecte: SPRE } },
  { c: 'B', poza: 'arata', t: 'Acum tragem concluzia, adică răspunsul la întrebare, pe baza observațiilor: planta are nevoie de lumină ca să crească sănătoasă. Ipoteza noastră s-a confirmat. Am aflat și ceva neașteptat: în întuneric, tulpina se lungește.', s: { obiecte: CONCL } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să schimbăm mai multe lucruri deodată. Dacă planta B ar sta și la întuneric, și la frig, n-am ști care dintre ele a îngălbenit-o. Schimbăm un singur lucru.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ionuț pune planta B la întuneric și în frigider. Ce greșeală face?', var: ['schimbă două lucruri', 'nicio greșeală', 'udă prea puțin'], corect: 'schimbă două lucruri', bine: 'Bravo! Lumina și căldura s-au schimbat deodată, așa că nu știm care a produs diferența.', rau: 'Ionuț a schimbat și lumina, și căldura. Într-un experiment corect se schimbă un singur lucru.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să amestecăm observația cu părerea. Observația spune ce vedem sau măsurăm, iar părerea spune ce simțim. În caietul de cercetător scriem observații.', s: { obiecte: OBS } },
  { c: 'B', q: { text: 'Care propoziție este o observație?', var: ['frunza are trei centimetri', 'frunza e minunată'], corect: 'frunza are trei centimetri', bine: 'Corect! Lungimea se măsoară cu rigla și oricine găsește același rezultat.', rau: 'Minunată este o părere: altcuiva poate să nu-i placă. Lungimea măsurată este o observație.' }, s: { obiecte: OBS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: concluzia trasă dintr-o singură plantă. O plantă se poate îmbolnăvi din alt motiv și ne poate păcăli. Cercetătorii pun mai multe plante în fiecare grup și măsoară de mai multe ori.', s: { obiecte: MULTE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să schimbăm rezultatele ca să iasă cum am presupus. Dacă ipoteza a fost greșită, o scriem cinstit. Și o ipoteză greșită ne învață ceva nou.', s: { obiecte: CINSTE } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă rezultatul mă surprinde, îl scriu exact cum a fost și caut o explicație.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum planifici {singur} o cercetare nouă. Întrebarea: unde se usucă mai repede o batistă udă, la soare sau la umbră? Ce schimbi și ce păstrezi la fel?', s: { obiecte: BATISTE } },
  { c: 'C', poza: 'gandeste', t: 'Schimb doar locul: o batistă la soare, una la umbră. Păstrez la fel batistele, cantitatea de apă și ora la care le întind.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ce măsori? Timpul până se usucă. Le pipăi la fiecare sfert de oră și notezi în tabel.', s: { obiecte: BATISTE_PLAN } },
  { c: 'B', q: { text: 'Batista de la soare s-a uscat în 45 de minute, cea de la umbră în 90. De câte ori mai repede s-a uscat la soare?', rostit: 'Batista de la soare s-a uscat în patruzeci și cinci de minute, cea de la umbră în nouăzeci. De câte ori mai repede s-a uscat la soare?', var: ['de două ori', 'de trei ori', 'la fel de repede'], corect: 'de două ori', bine: 'Bravo! Patruzeci și cinci ori doi fac nouăzeci, deci la soare s-a uscat de două ori mai repede.', rau: 'Nouăzeci este dublul lui patruzeci și cinci. La soare, batista s-a uscat de două ori mai repede.' }, s: { obiecte: BATISTE_PLAN } },
  { c: 'B', poza: 'arata', t: 'La final comunicăm rezultatele. Facem un afiș cu întrebarea, ipoteza, planul, tabelul și concluzia. Putem desena și un grafic cu bare, ca la matematică: bara mai lungă arată uscarea mai lentă.', s: { obiecte: GRAFIC } },
  { c: 'B', q: { text: 'Ce pas urmează după concluzie?', var: ['comunicarea', 'ipoteza', 'planul'], corect: 'comunicarea', bine: 'Corect! Comunicarea este ultimul pas: le arătăm și altora ce am descoperit.', rau: 'Ipoteza și planul sunt la început. După concluzie urmează comunicarea rezultatelor.' }, s: { obiecte: DEMERS } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii demersului investigativ.', s: { obiecte: [], card: { titlu: '⭐ Demersul investigativ', randuri: ['Punem o întrebare clară, apoi spunem ipoteza: ce credem că se va întâmpla.', 'Planul: schimbăm un singur lucru și comparăm cu martorul.', 'Observăm, măsurăm și notăm în tabel ce vedem, nu ce credem.', 'Concluzia răspunde la întrebare, chiar dacă ipoteza a fost greșită.', 'Comunicăm rezultatele cu un afiș, un tabel sau un grafic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebare, ipoteză, plan cu un singur lucru schimbat, experiment cu măsurări, concluzie, comunicare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește presupunerea de dinaintea experimentului?', null, 'ipoteza', ['concluzia', 'planul']),
    b('Cu ce măsurăm înălțimea unei plante?', null, 'cu rigla', ['cu lupa', 'cu termometrul'], 'Rigla măsoară lungimi, de exemplu înălțimea tulpinii.'),
    b('Care este ultimul pas al investigației?', null, 'comunicarea', ['ipoteza', 'întrebarea']),
    // mediu
    e('Cum se numește planta ținută în condiții obișnuite, cu care comparăm?', null, 'martorul', ['ipoteza', 'concluzia'], 'Martorul crește în condiții obișnuite. Cu el comparăm planta la care am schimbat ceva.'),
    e('Ce se întâmplă cu o plantă ținută la întuneric?', null, 'se îngălbenește', ['se înroșește', 'înflorește repede'], 'Fără lumină, planta nu își face hrană: devine galbenă și slabă.'),
    e('Care dintre acestea este o observație?', null, 'tulpina are nouă centimetri', ['planta e simpatică', 'planta mă bucură'], 'Observația spune ce vedem sau măsurăm, nu ce simțim.'),
    // de gândire
    e('Vrei să afli dacă planta are nevoie de apă. Ce schimbi?', null, 'doar apa', ['apa și lumina', 'ghiveciul și pământul'], 'Schimbăm un singur lucru, cel pe care îl cercetăm: apa.'),
    e('Planta din întuneric e mai înaltă, dar galbenă. Este sănătoasă?', null, 'nu, e slăbită', ['da, e mai înaltă'], 'Tulpina lungă și frunzele galbene arată că planta caută lumina și slăbește.'),
  ];
}
