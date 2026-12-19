// Științe ale naturii, clasa a IV-a (varianta Completă): Părinți și urmași în lumea vie – trăsăturile (însușiri
// după care recunoaștem o viețuitoare); urmașii sunt din aceeași specie cu părinții; primesc trăsături de la ambii
// părinți, amestecate (tabelul familiei de câini), uneori și de la bunici; frații nu sunt identici; gemenii identici
// (amprente diferite); la plante: din semințe, urmași puțin diferiți, din butași, aproape copii ale plantei-mamă;
// trăsături moștenite și dobândite (prin învățare, întâmplări, loc de trai) la oameni, animale și plante; cele
// dobândite nu se moștenesc; exersăm (sortăm trăsăturile Anei); capcanele (puiul de lebădă, mormolocul; ce fac la
// fel părinții și copiii nu e neapărat moștenit; familia e unită prin dragoste); aplicăm: bunicul păstrează semințe
// de la cele mai bune roșii, dar conțin și condițiile de creștere. Fără genetică formală. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-parinti-urmasi-complet', baza: 'cl4-parinti-urmasi', titlu: 'Părinți și urmași: asemănări și deosebiri', icon: '🐈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-parinti-urmasi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

const DETECTIV = [ob('d1', '🔍', '', 150, 150, 110), ob('d2', '🐕', 'animale', 330, 100, 70), ob('d3', '🌻', 'plante', 470, 100, 70), ob('d4', '👪', 'oameni', 400, 260, 70)];
const TRASATURI = [
  et('t0', 'Trăsături = însușiri după care recunoaștem o viețuitoare', 312, 45, '#bbf7d0', 20),
  ...coloanaCuv([['t1', 'forma corpului'], ['t2', 'culoarea părului, a blănii'], ['t3', 'culoarea penelor']], 130, { m: 21, bg: '#f8fafc' }, 70, 170),
  ...coloanaCuv([['t4', 'forma frunzelor'], ['t5', 'mirosul florilor'], ['t6', 'gustul fructelor']], 130, { m: 21, bg: '#f8fafc' }, 70, 454),
];
const SPECIE = [
  ob('s1', '🦆', 'rața', 90, 110, 64), sg('s2', 170, 110), et('s3', 'rățușca', 260, 110, '#fef3c7', 20),
  ob('s4', '🌰', 'ghinda', 90, 230, 56), sg('s5', 170, 230), ob('s6', '🌳', 'stejarul', 260, 230, 70),
  ob('s7', '🫘', 'boaba de fasole', 400, 170, 56), sg('s8', 480, 170), ob('s9', '🌱', 'fasolea', 550, 170, 64),
  et('s10', 'același fel de viețuitoare = aceeași specie', 312, 345, '#bbf7d0', 20),
];
// tabelul familiei de câini: trăsătura | mama | tata | cățelul
const XS = [95, 230, 375, 525];
const rnd = (i, cel, bg = '#f8fafc') => cel.map((w, j) => et(`c${i}${j}`, w, XS[j], 70 + i * 75, j === 0 && i > 0 ? '#e0f2fe' : bg, 19));
const CAINI = [
  ...rnd(0, ['trăsătura', 'mama 🐕', 'tata 🐕', 'cățelul 🐶'], '#bbf7d0'),
  ...rnd(1, ['urechile', 'căzute', 'ridicate', 'căzute']),
  ...rnd(2, ['blana', 'scurtă', 'lungă, creață', 'lungă, creață']),
  ...rnd(3, ['culoarea', 'maro', 'neagră', 'neagră și maro']),
];
const FRATI = [ob('f1', '🧒', 'ochi albaștri, ca bunica', 150, 140, 90), ob('f2', '🧒', 'ochi căprui, ca tata', 474, 140, 90), et('f3', 'aceiași părinți, alt amestec', 312, 300, '#fef3c7', 22)];
const GEMENI = [ob('g1', '🧒', '', 230, 130, 100), ob('g2', '🧒', '', 394, 130, 100), et('g3', 'gemeni identici: aproape la fel', 312, 260, '#bbf7d0', 22), et('g4', 'amprentele: diferite', 312, 330, '#fecdd3', 22)];
const PLANTE = [
  ob('p1', '🌻', 'din semințe', 170, 110, 100), et('p2', 'urmași puțin diferiți', 170, 250, '#fef3c7', 20),
  ob('p3', '🪴', 'din butaș', 454, 110, 100), et('p4', 'aproape copii ale plantei-mamă', 454, 250, '#bbf7d0', 20),
];
const COLOANE = [
  et('m0', 'moștenite', 170, 45, '#bfdbfe', 26), et('m9', 'de la părinți, de la naștere', 170, 100, '#eff6ff', 18),
  ...coloanaCuv([['m1', 'culoarea ochilor'], ['m2', 'forma nasului'], ['m3', 'culoarea penelor'], ['m4', 'forma frunzelor']], 160, { m: 21, bg: '#eff6ff' }, 60, 170),
];
const DOB = [
  et('n0', 'dobândite', 454, 45, '#fecdd3', 26), et('n9', 'apar în timpul vieții', 454, 100, '#fff1f2', 18),
  ...coloanaCuv([['n1', 'știe să citească'], ['n2', 'vorbește o limbă'], ['n3', 'o cicatrice'], ['n4', 'pielea bronzată']], 160, { m: 21, bg: '#fff1f2' }, 60, 454),
];
const ANIMALE = [ob('a1', '🐎', 'calul de curse', 120, 150, 84), ob('a2', '🦜', 'papagalul vorbitor', 312, 150, 84), ob('a3', '🐕', 'câinele ciobănesc', 504, 150, 84)];
const PAPAGAL = [ob('q1', '🦜', 'spune bună ziua', 170, 140, 100), sg('q2', 312, 140), ob('q3', '🐣', 'puiul: niciun cuvânt', 454, 140, 90)];
const ANA = [
  et('x0', 'Trăsăturile Anei', 312, 40, '#bbf7d0', 24),
  ...coloanaCuv([['x1', 'ochi verzi, ca mama'], ['x2', 'păr roșcat, ca bunicul'], ['x3', 'cântă la vioară, ca mama'], ['x4', 'o cicatrice pe genunchi'], ['x5', 'vorbește engleza']], 100, { m: 21, bg: '#f8fafc' }, 58),
];
const ANA_SORTAT = [
  et('x0', 'moștenite', 170, 40, '#bfdbfe', 24), et('y0', 'dobândite', 454, 40, '#fecdd3', 24),
  et('x1', 'ochi verzi, ca mama', 170, 110, '#eff6ff', 20), et('x2', 'păr roșcat, ca bunicul', 170, 180, '#eff6ff', 20),
  { ...et('x3', 'cântă la vioară', 454, 110, '#fff1f2', 20), lumina: true }, et('x4', 'o cicatrice', 454, 180, '#fff1f2', 20), et('x5', 'vorbește engleza', 454, 250, '#fff1f2', 20),
];
const BRAZI = [ob('b1', '🌲', 'la umbră: mic', 170, 190, 70), ob('b2', '🌲', 'la soare: mare', 454, 160, 130), et('b3', 'semințe din același con', 312, 340, '#fef3c7', 20)];
const LEBEDE = [ob('l1', '🐥', 'puiul: cenușiu, pufos', 170, 150, 80), sg('l2', 312, 150), ob('l3', '🦢', 'lebăda mare: albă', 454, 150, 110)];
const SAH = [ob('h1', '👴', 'bunicul', 170, 130, 90), ob('h2', '♟️', '', 312, 130, 60), ob('h3', '🧒', 'nepotul', 454, 130, 90), et('h4', 'au învățat amândoi: dobândit', 312, 290, '#fecdd3', 22)];
const ROSII = [
  ob('r1', '🧑‍🌾', 'bunicul Vasile', 110, 150, 90),
  ob('r2', '🍅', 'roșie mare, gustoasă', 300, 110, 90), et('r3', 'păstrăm semințele ✔', 300, 230, '#bbf7d0', 20),
  ob('r4', '🍅', 'roșie mică, crăpată', 500, 120, 50), et('r5', 'nu păstrăm ✘', 500, 230, '#fecdd3', 20),
];
const REZULTAT = [
  et('z0', 'Roșiile de la anul depind de:', 312, 50, '#bbf7d0', 24),
  et('z1', 'ce moștenesc de la plantele-mamă', 312, 140, '#bfdbfe', 22),
  et('z2', 'soare, apă, sol bun, îngrijire', 312, 220, '#fde68a', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem detectivi ai asemănărilor. Cercetăm familii de animale, de plante și de oameni și aflăm ce primesc urmașii de la părinți și ce câștigă în timpul vieții.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'gandeste', t: 'Toată lumea spune că am nasul tatei. Asta e o trăsătură?' },
  { c: 'B', poza: 'arata', t: 'Da! Trăsăturile sunt însușirile după care recunoaștem o viețuitoare: forma corpului, culoarea părului sau a penelor, forma frunzelor, mirosul florilor. Le cercetăm ca oamenii de știință: observăm, comparăm și notăm.', s: { obiecte: TRASATURI } },
  { c: 'B', q: { text: 'Care dintre acestea este o trăsătură a unei plante?', var: ['forma frunzelor', 'numele grădinarului', 'ghiveciul ei'], corect: 'forma frunzelor', bine: 'Bravo! Forma frunzelor ține de planta însăși. Numele grădinarului și ghiveciul nu sunt însușiri ale plantei.', rau: 'O trăsătură ține de viețuitoarea însăși. Ghiveciul și numele grădinarului nu sunt ale plantei, dar forma frunzelor este.' }, s: { obiecte: TRASATURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima regulă: urmașii sunt mereu de același fel cu părinții. Oamenii de știință numesc un fel de viețuitoare specie. Din oul de rață iese o rățușcă, din ghindă crește un stejar, iar din boaba de fasole, o fasole.', s: { obiecte: SPECIE } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: urmașul primește trăsături de la amândoi părinții, amestecate. Privește tabelul unei familii de câini. Cățelul are urechile căzute ale mamei și blana lungă și creață a tatălui.', s: { obiecte: CAINI } },
  { c: 'B', q: { text: 'Privește tabelul. De la cine are cățelul blana lungă și creață?', var: ['de la tată', 'de la mamă', 'de la nimeni'], corect: 'de la tată', bine: 'Corect! Mama are blana scurtă, tatăl o are lungă și creață. Cățelul a primit-o pe a tatălui. Iar culoarea lui amestecă negrul tatălui cu maroul mamei.', rau: 'Caută rândul blana: mama are blană scurtă, tatăl lungă și creață. Cățelul seamănă aici cu tatăl.' }, s: { obiecte: cu(CAINI, ['c22', 'c23'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Frații primesc trăsături de la aceiași părinți, dar de fiecare dată în alt amestec. Uneori un copil seamănă chiar cu un bunic: o trăsătură care la părinți nu se vedea apare din nou la nepot.', s: { obiecte: FRATI } },
  { c: 'B', poza: 'arata', t: 'Gemenii identici se nasc în același timp și seamănă atât de mult, încât uneori nici prietenii nu-i deosebesc. Totuși, nici ei nu sunt perfect la fel: au amprentele degetelor diferite și, cu timpul, gusturi diferite.', s: { obiecte: GEMENI } },
  { c: 'B', poza: 'arata', t: 'La plante, urmașii crescuți din semințe seamănă cu planta-mamă, dar se deosebesc puțin: unii sunt mai înalți, alții au fructe mai mari. Plantele crescute din butași, adică din bucăți de tulpină, sunt aproape copii ale plantei-mamă.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Bunica are o mușcată cu flori roșii. Ce flori va face mușcata crescută dintr-un butaș al ei?', var: ['roșii', 'albastre', 'de orice culoare'], corect: 'roșii', bine: 'Bravo! Butașul este o bucată din aceeași plantă, așa că noua mușcată va avea tot flori roșii.', rau: 'Butașul e chiar o bucată din planta bunicii. Planta nouă e aproape o copie a ei, deci va avea flori roșii.' }, s: { obiecte: cu(PLANTE, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile primite de la părinți se numesc moștenite. Le avem de la naștere și nu le alegem: culoarea ochilor, forma nasului, culoarea penelor unei păsări, forma frunzelor unei plante.', s: { obiecte: COLOANE } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile care apar în timpul vieții se numesc dobândite. Unele vin din ce învățăm: să citim, să vorbim o limbă. Altele vin din ce ni se întâmplă sau din locul în care trăim: o cicatrice, pielea bronzată vara.', s: { obiecte: [...COLOANE, ...DOB] } },
  { c: 'B', poza: 'arata', t: 'Și animalele dobândesc trăsături. Calul de curse este antrenat să alerge repede, papagalul învață câteva cuvinte, iar câinele ciobănesc învață să adune oile.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Acum, regula cea mai importantă: trăsăturile dobândite nu se moștenesc. Papagalul care a învățat cuvinte nu are pui care vorbesc. Iar copiii unui campion la înot trebuie să învețe și ei să înoate.', s: { obiecte: PAPAGAL } },
  { c: 'B', q: { text: 'Un papagal a învățat să spună bună ziua. Ce știu puii lui când ies din ou?', var: ['niciun cuvânt', 'să spună bună ziua', 'alte cuvinte'], corect: 'niciun cuvânt', bine: 'Corect! Cuvintele învățate sunt o trăsătură dobândită. Puii trebuie să le învețe singuri, de la început.', rau: 'Ce a învățat papagalul este dobândit și nu trece la pui. Puii nu știu niciun cuvânt când ies din ou.' }, s: { obiecte: PAPAGAL } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Iată trăsăturile Anei. Sortează-le: care sunt moștenite și care sunt dobândite?', s: { obiecte: ANA } },
  { c: 'C', poza: 'gandeste', t: 'Ochii verzi și părul roșcat sunt moștenite. Vioara e tot moștenită, pentru că și mama Anei cântă la vioară. Cicatricea și engleza sunt dobândite.' },
  { c: 'B', poza: 'arata', t: 'Aproape totul e corect, mai puțin vioara. Nimeni nu se naște știind să cânte: Ana a învățat de la mama ei, exersând mult. Faptul că mama și fiica fac la fel nu înseamnă că trăsătura e moștenită.', s: { obiecte: ANA_SORTAT } },
  { c: 'B', q: { text: 'Pielea bronzată după o vară la mare este o trăsătură...', var: ['dobândită', 'moștenită'], corect: 'dobândită', bine: 'Bravo! Culoarea naturală a pielii e moștenită, dar bronzul apare de la soare și dispare până iarna. Nu trece la copii.', rau: 'Bronzul apare de la soare, în timpul vieții, și dispare până iarna. E dobândit. Doar culoarea naturală a pielii e moștenită.' } },
  { c: 'B', q: { text: 'Doi brazi au crescut din semințele aceluiași con. Cel de la umbră e mic, cel de la soare e mare. De unde vine diferența?', var: ['de la locul unde cresc', 'de la părinți diferiți'], corect: 'de la locul unde cresc', bine: 'Corect! Semințele au venit de la același brad. Diferența de mărime e dobândită: vine de la lumina pe care a primit-o fiecare.', rau: 'Semințele sunt din același con, deci au aceiași părinți. Diferența vine din locul în care a crescut fiecare: e dobândită.' }, s: { obiecte: BRAZI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unii pui nu seamănă cu părinții când sunt mici. Puiul de lebădă albă e cenușiu și pufos, iar mormolocul nu seamănă deloc cu broasca. Ei seamănă cu părinții abia când cresc.', s: { obiecte: LEBEDE } },
  { c: 'B', q: { text: 'Puiul lebedei albe are pene cenușii. Ce culoare va avea când crește mare?', var: ['albă', 'cenușie', 'neagră'], corect: 'albă', bine: 'Bravo! Penele cenușii sunt doar ale puiului. Când crește, lebăda devine albă, ca părinții ei.', rau: 'Puiul se schimbă pe măsură ce crește. Lebăda mare va fi albă, ca părinții.' }, s: { obiecte: LEBEDE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu tot ce au la fel părinții și copiii este moștenit. Bunicul și nepotul joacă amândoi șah, iar o familie întreagă vorbește aceeași limbă. Acestea se învață: sunt dobândite.', s: { obiecte: SAH } },
  { c: 'B', q: { text: 'Mama și Radu gătesc amândoi plăcinte foarte bune. Cum este această pricepere?', var: ['dobândită, învățată', 'moștenită'], corect: 'dobândită, învățată', bine: 'Corect! Radu a învățat de la mama lui, privind-o și încercând. Priceperea la gătit se învață.', rau: 'Nimeni nu se naște știind să facă plăcinte. Radu a învățat de la mama: priceperea e dobândită.' } },
  { c: 'B', poza: 'bucuros', t: 'A treia capcană e despre noi, oamenii. Unii copii seamănă mult cu părinții, alții mai puțin, iar unii au crescut în altă familie decât cea în care s-au născut. Toate sunt familii adevărate: o familie e unită prin grijă și dragoste, nu prin asemănare.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, în grădina bunicului Vasile. El vrea roșii mari și gustoase și la anul. De aceea, toamna păstrează semințe doar din cele mai frumoase roșii, de la plantele cele mai sănătoase.', s: { obiecte: ROSII } },
  { c: 'B', poza: 'arata', t: 'Așa fac oamenii de mii de ani: aleg pentru semănat semințele plantelor cu trăsături bune, iar crescătorii păstrează animalele cele mai sănătoase. Urmașii moștenesc multe dintre aceste trăsături.', s: { obiecte: cu(ROSII, ['r2', 'r3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce păstrează bunicul semințe din cele mai bune roșii?', var: ['urmașii moștenesc trăsăturile', 'așa e obiceiul', 'sunt mai ușor de cules'], corect: 'urmașii moștenesc trăsăturile', bine: 'Bravo! Plantele noi vor moșteni multe dintre trăsăturile bune ale plantelor-mamă.', rau: 'Urmașii seamănă cu părinții. Din semințele celor mai bune roșii vor crește, cel mai probabil, tot roșii bune.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, dacă pun semințele bune într-un colț umbrit și nu le ud, tot roșii mari voi avea?' },
  { c: 'B', poza: 'arata', t: 'Nu neapărat! Moștenirea e doar o parte din poveste. Ca să crească mari, plantele au nevoie și de soare, apă, un sol bun și îngrijire. Ce primește planta în timpul vieții contează și el.', s: { obiecte: REZULTAT } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce primesc urmașii de la părinți și ce câștigă în timpul vieții.', s: { obiecte: [], card: { titlu: '⭐ Părinți și urmași', randuri: ['Urmașii sunt din aceeași specie cu părinții.', 'Primesc trăsături de la ambii părinți, amestecate.', 'Seamănă cu părinții, dar nu sunt identici; nici frații.', 'Trăsăturile moștenite le avem de la naștere.', 'Cele dobândite apar în viață și nu se moștenesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Urmașii primesc trăsături moștenite de la ambii părinți. Trăsăturile dobândite apar în timpul vieții și nu se moștenesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce crește dintr-o ghindă?', null, 'un stejar', ['un fag', 'un brad'], 'Urmașul este de același fel cu părintele: din ghinda stejarului crește un stejar.'),
    b('Cum se numește o trăsătură primită de la părinți?', null, 'moștenită', ['dobândită', 'învățată']),
    b('Care trăsătură este dobândită?', null, 'știe să înoate', ['ochii albaștri', 'forma urechilor'], 'Înotul se învață în timpul vieții, deci este dobândit.'),
    // mediu
    e('Un fel de viețuitoare, ca rața sau stejarul, se numește...', null, 'specie', ['trăsătură', 'urmaș'], 'Urmașii sunt din aceeași specie cu părinții.'),
    e('O mușcată crescută dintr-un butaș este, față de planta-mamă...', null, 'aproape la fel', ['complet diferită', 'de alt fel'], 'Butașul este o bucată din aceeași plantă, deci planta nouă e aproape o copie.'),
    e('Puiul lebedei albe este cenușiu. Când crește, va fi...', null, 'alb', ['cenușiu', 'negru'], 'Unii pui seamănă cu părinții abia când cresc.'),
    // de gândire
    e('Un fotbalist celebru are un fiu. Știe băiatul să joace fotbal de la naștere?', null, 'nu, va trebui să învețe', ['da, moștenește jocul'], 'Priceperea la fotbal este dobândită. Ea nu se moștenește.'),
    e('Două plante de grâu din același sac de semințe: una pe sol bogat, alta pe sol sărac. De ce diferă?', null, 'din cauza solului', ['au alți părinți', 'sunt altă specie'], 'Semințele sunt la fel, dar condițiile de creștere diferă. Diferența este dobândită.'),
  ];
}
