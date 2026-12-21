// Științe ale naturii, clasa a IV-a (varianta Integrală): Părinți și urmași în lumea vie — toată lecția de la școală, spusă concis.
// Ce știm deja: viețuitoarele se înmulțesc și au urmași; animale care nasc pui vii și animale care depun ouă; plantele se
// înmulțesc prin semințe și unele prin bucăți din plantă (butași, tuberculi, bulbi). Trăsăturile (însușiri după care
// recunoaștem o viețuitoare), observate și comparate. Asemănări: urmașii sunt din aceeași specie; primesc trăsături de la
// ambii părinți, amestecate (tabelul familiei de câini), uneori și de la bunici. Deosebiri: frații nu sunt identici, gemenii
// identici (amprente diferite), plantele din semințe diferă puțin, cele din butași sunt aproape la fel; pui care seamănă cu
// părinții abia când cresc (lebăda, mormolocul, omida). Trăsături moștenite și dobândite (învățare, întâmplări, loc de trai),
// la oameni, animale, plante; cele dobândite nu se moștenesc. Capcane. Aplicăm: semințele celor mai bune plante, rase și
// soiuri, condițiile de creștere. Fără genetică formală. Variantele De bază și Completă: cl4-parinti-urmasi(-complet). Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-parinti-urmasi-integral', baza: 'cl4-parinti-urmasi', titlu: 'Părinți și urmași: asemănări și deosebiri', icon: '🐈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-parinti-urmasi'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este o trăsătură', 'Urmașii seamănă cu părinții', 'Urmașii se deosebesc', 'Moștenite și dobândite', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

const START = [ob('s1', '🐈', 'părinții', 200, 140, 110), sg('s2', 312, 140), ob('s3', '🐱', 'urmașii', 424, 150, 80), et('s4', 'Părinți și urmași: asemănări și deosebiri', 312, 290, '#fde68a', 22)];
const NASC = [
  et('n0', 'Animalele se înmulțesc', 312, 40, '#bbf7d0', 24),
  ob('n1', '🐄', 'vaca', 90, 140, 64), ob('n2', '🐈', 'pisica', 210, 140, 64), et('n3', 'nasc pui vii', 150, 240, '#f8fafc', 20),
  ob('n4', '🐔', 'găina', 380, 140, 64), ob('n5', '🐟', 'peștele', 470, 140, 64), ob('n6', '🐸', 'broasca', 560, 140, 64), et('n7', 'depun ouă, din care ies pui', 470, 240, '#f8fafc', 20),
];
const PLANTE_INM = [
  et('p0', 'Plantele se înmulțesc', 312, 40, '#bbf7d0', 24),
  ob('p1', '🌰', 'prin semințe', 110, 150, 70), ob('p2', '🪴', 'prin butași', 250, 150, 70), ob('p3', '🥔', 'prin tuberculi', 390, 150, 70), ob('p4', '🌷', 'prin bulbi', 530, 150, 70),
  et('p5', 'cele mai multe plante: prin semințe', 312, 290, '#fde68a', 20),
];
const TRASATURI = [
  et('t0', 'Trăsătura = însușire după care recunoaștem o viețuitoare', 312, 40, '#bbf7d0', 19),
  et('ta', 'la animale și oameni', 160, 100, '#bfdbfe', 20), et('tb', 'la plante', 464, 100, '#bfdbfe', 20),
  ...coloanaCuv([['t1', 'forma corpului'], ['t2', 'culoarea blănii, a penelor'], ['t3', 'culoarea ochilor'], ['t4', 'forma urechilor']], 165, { m: 20, bg: '#f8fafc' }, 58, 160),
  ...coloanaCuv([['t5', 'forma frunzelor'], ['t6', 'culoarea florilor'], ['t7', 'mirosul florilor'], ['t8', 'gustul fructelor']], 165, { m: 20, bg: '#f8fafc' }, 58, 464),
];
const SPECIE = [
  ob('s1', '🦆', 'rața', 90, 110, 64), sg('s2', 170, 110), et('s3', 'rățușca', 260, 110, '#fef3c7', 20),
  ob('s4', '🌰', 'ghinda', 90, 230, 56), sg('s5', 170, 230), ob('s6', '🌳', 'stejarul', 260, 230, 70),
  ob('s7', '🐕', 'câinele', 400, 170, 64), sg('s8', 480, 170), ob('s9', '🐶', 'cățelul', 560, 170, 64),
  et('s10', 'același fel de viețuitoare = aceeași specie', 312, 340, '#bbf7d0', 20),
];
// tabelul familiei de câini: trăsătura | mama | tata | cățelul
const XS = [95, 230, 375, 525];
const rnd = (i, cel, bg = '#f8fafc') => cel.map((w, j) => et(`c${i}${j}`, w, XS[j], 70 + i * 75, j === 0 && i > 0 ? '#e0f2fe' : bg, 19));
const CAINI = [
  ...rnd(0, ['trăsătura', 'mama 🐕', 'tata 🐕', 'cățelul 🐶'], '#bbf7d0'),
  ...rnd(1, ['urechile', 'căzute', 'ridicate', 'căzute']),
  ...rnd(2, ['blana', 'scurtă', 'lungă, creață', 'lungă, creață']),
  ...rnd(3, ['culoarea', 'albă', 'neagră', 'albă cu negru']),
];
const FLOAREA = [ob('f1', '🌻', 'planta-mamă', 150, 140, 110), sg('f2', 312, 140), ob('f3', '🌻', 'planta nouă', 474, 140, 110), et('f4', 'frunze mari, aspre · flori galbene, mari', 312, 290, '#f8fafc', 20)];
const PISOI = [ob('m1', '🐈', 'mama: tărcată', 110, 120, 80), ob('m2', '🐈‍⬛', 'tata: negru', 260, 120, 80), ob('m3', '🐱', 'pisoi tărcat', 400, 230, 64), ob('m4', '🐈‍⬛', 'pisoi negru', 530, 230, 64), et('m5', 'aceiași părinți, blănuri diferite', 312, 340, '#fef3c7', 20)];
const GEMENI = [ob('g1', '🧒', '', 230, 130, 100), ob('g2', '🧒', '', 394, 130, 100), et('g3', 'gemeni identici: aproape la fel', 312, 260, '#bbf7d0', 22), et('g4', 'amprentele: diferite', 312, 330, '#fecdd3', 22)];
const SEMINTE_BUTASI = [
  ob('p1', '🎃', 'din semințe', 170, 110, 100), et('p2', 'dovleci puțin diferiți', 170, 250, '#fef3c7', 20),
  ob('p3', '🪴', 'din butaș', 454, 110, 100), et('p4', 'aproape la fel ca planta-mamă', 454, 250, '#bbf7d0', 20),
];
const SCHIMBA = [
  ob('l1', '🐥', 'pui de lebădă: cenușiu', 110, 120, 64), sg('l2', 200, 120), ob('l3', '🦢', 'lebăda: albă', 290, 120, 64),
  ob('l4', '🐛', 'omida', 110, 260, 64), sg('l5', 200, 260), ob('l6', '🦋', 'fluturele', 290, 260, 64),
  et('l7', 'seamănă cu părinții', 480, 160, '#bbf7d0', 20), et('l8', 'abia când cresc', 480, 215, '#bbf7d0', 20),
];
const COLOANE = [
  et('m0', 'moștenite', 170, 45, '#bfdbfe', 26), et('m9', 'de la părinți, de la naștere', 170, 100, '#eff6ff', 18),
  ...coloanaCuv([['m1', 'culoarea ochilor'], ['m2', 'forma nasului'], ['m3', 'culoarea penelor'], ['m4', 'forma frunzelor']], 160, { m: 21, bg: '#eff6ff' }, 60, 170),
];
const DOB = [
  et('n0', 'dobândite', 454, 45, '#fecdd3', 26), et('n9', 'apar în timpul vieții', 454, 100, '#fff1f2', 18),
  ...coloanaCuv([['n1', 'știe să citească'], ['n2', 'mușchi întăriți de sport'], ['n3', 'o cicatrice'], ['n4', 'pielea bronzată']], 160, { m: 21, bg: '#fff1f2' }, 60, 454),
];
const ANIMALE = [ob('a1', '🐎', 'calul de curse', 120, 150, 84), ob('a2', '🦜', 'papagalul vorbitor', 312, 150, 84), ob('a3', '🐕', 'câinele ciobănesc', 504, 150, 84), et('a4', 'au învățat: trăsături dobândite', 312, 300, '#fecdd3', 22)];
const BRAZI = [ob('b1', '🌲', 'la umbră: mic', 170, 190, 70), ob('b2', '🌲', 'la soare: mare', 454, 160, 130), et('b3', 'semințe din același con', 312, 340, '#fef3c7', 20)];
const PAPAGAL = [ob('q1', '🦜', 'spune bună ziua', 170, 140, 100), sg('q2', 312, 140), ob('q3', '🐣', 'puiul: niciun cuvânt', 454, 140, 90), et('q4', 'dobândite: NU se moștenesc', 312, 300, '#fecdd3', 22)];
const ANA = [
  et('x0', 'Trăsăturile Anei', 312, 40, '#bbf7d0', 24),
  ...coloanaCuv([['x1', 'ochi verzi, ca mama'], ['x2', 'păr roșcat, ca bunicul'], ['x3', 'cântă la vioară, ca mama'], ['x4', 'o cicatrice pe genunchi']], 110, { m: 21, bg: '#f8fafc' }, 62),
];
const ANA_SORTAT = [
  et('x0', 'moștenite', 170, 40, '#bfdbfe', 24), et('y0', 'dobândite', 454, 40, '#fecdd3', 24),
  et('x1', 'ochi verzi, ca mama', 170, 110, '#eff6ff', 20), et('x2', 'păr roșcat, ca bunicul', 170, 180, '#eff6ff', 20),
  { ...et('x3', 'cântă la vioară', 454, 110, '#fff1f2', 20), lumina: true }, et('x4', 'o cicatrice', 454, 180, '#fff1f2', 20),
];
const ROSII = [
  ob('r1', '🧑‍🌾', 'bunicul', 110, 150, 90),
  ob('r2', '🍅', 'roșie mare, gustoasă', 300, 110, 90), et('r3', 'păstrăm semințele ✔', 300, 230, '#bbf7d0', 20),
  ob('r4', '🍅', 'roșie mică, crăpată', 500, 120, 50), et('r5', 'nu păstrăm ✘', 500, 230, '#fecdd3', 20),
];
const RASE = [ob('z1', '🐕', 'rase de câini', 120, 140, 84), ob('z2', '🐄', 'rase de vaci', 312, 140, 84), ob('z3', '🍎', 'soiuri de mere', 504, 140, 84), et('z4', 'oamenii au ales mereu urmașii cei mai potriviți', 312, 300, '#bbf7d0', 20)];
const REZULTAT = [
  et('z0', 'Roșiile de la anul depind de:', 312, 60, '#bbf7d0', 24),
  et('z1', 'ce moștenesc de la plantele-mamă', 312, 150, '#bfdbfe', 22),
  et('z2', 'soare, apă, sol bun, îngrijire', 312, 230, '#fde68a', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm toată lecția despre părinți și urmași: prin ce seamănă urmașii cu părinții, prin ce se deosebesc și ce trăsături primesc de la ei.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Toată lumea spune că am ochii mamei. De ce seamănă copiii cu părinții?' },
  { c: 'B', poza: 'arata', t: 'Asta aflăm azi, ca niște adevărați cercetători: observăm, comparăm și tragem concluzii.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Din clasa a treia știi că viețuitoarele cresc, se hrănesc, respiră și se înmulțesc. A se înmulți înseamnă a avea urmași. Urmașii sunt puii, copiii sau plantele noi.', s: { obiecte: NASC } },
  { c: 'B', poza: 'arata', t: 'Unele animale nasc pui vii: vaca, pisica, omul. Altele depun ouă, din care ies puii: găina, peștii, broasca.' },
  { c: 'B', poza: 'arata', t: 'Cele mai multe plante se înmulțesc prin semințe. Unele cresc și din bucăți ale plantei: mușcata din butași, adică bucăți de tulpină, cartoful din tuberculi, laleaua din bulbi.', s: { obiecte: PLANTE_INM } },
  { c: 'B', q: { text: 'Care animal depune ouă?', var: ['găina', 'vaca', 'pisica'], corect: 'găina', bine: 'Bravo! Găina depune ouă, iar din ele ies puii. Vaca și pisica nasc pui vii.', rau: 'Vaca și pisica nasc pui vii. Găina depune ouă, din care ies puii.' }, s: { obiecte: NASC } },
  { c: 'B', q: { text: 'Cum se înmulțesc cele mai multe plante?', var: ['prin semințe', 'prin butași', 'prin bulbi'], corect: 'prin semințe', bine: 'Corect! Butașii și bulbii sunt folosiți doar la unele plante. Cele mai multe se înmulțesc prin semințe.', rau: 'Doar unele plante cresc din butași sau din bulbi. Cele mai multe se înmulțesc prin semințe.' }, s: { obiecte: PLANTE_INM } },

  // Ce este o trăsătură
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să comparăm părinții cu urmașii, ne uităm la trăsături. O trăsătură este o însușire după care recunoaștem o viețuitoare.', s: { obiecte: TRASATURI } },
  { c: 'B', poza: 'arata', t: 'La animale și la oameni: forma corpului, culoarea blănii sau a penelor, culoarea ochilor, forma urechilor. La plante: forma frunzelor, culoarea și mirosul florilor, gustul fructelor.' },
  { c: 'B', q: { text: 'Care dintre acestea este o trăsătură a unei plante?', var: ['forma frunzelor', 'ghiveciul ei', 'numele grădinarului'], corect: 'forma frunzelor', bine: 'Bravo! Forma frunzelor ține de planta însăși. Ghiveciul și grădinarul nu sunt însușiri ale plantei.', rau: 'O trăsătură ține de viețuitoarea însăși. Ghiveciul și numele grădinarului nu sunt ale plantei, dar forma frunzelor este.' } },
  { c: 'B', q: { text: 'Care este o trăsătură a unei pisici?', var: ['culoarea blănii', 'numele ei', 'coșulețul în care doarme'], corect: 'culoarea blănii', bine: 'Corect! Culoarea blănii o vedem pe pisica însăși. Numele i l-au dat oamenii.', rau: 'Numele și coșulețul i le-au dat oamenii. Culoarea blănii este o însușire a pisicii, deci o trăsătură.' } },

  // Urmașii seamănă cu părinții
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima regulă: urmașii sunt mereu de același fel cu părinții. Un fel de viețuitoare se numește specie. Din oul de rață iese o rățușcă, din ghindă crește un stejar, iar câinele are căței.', s: { obiecte: SPECIE } },
  { c: 'B', poza: 'arata', t: 'Urmașii seamănă cu părinții prin multe trăsături. Din semințele de floarea-soarelui cresc plante cu frunze mari și aspre și cu flori mari, galbene, ca ale plantei-mamă.', s: { obiecte: FLOAREA } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: urmașul primește trăsături de la amândoi părinții, amestecate. Privește familia de câini. Cățelul are urechile căzute ale mamei și blana lungă și creață a tatălui.', s: { obiecte: CAINI } },
  { c: 'B', q: { text: 'Privește tabelul. De la cine are cățelul blana lungă și creață?', var: ['de la tată', 'de la mamă', 'de la nimeni'], corect: 'de la tată', bine: 'Corect! Mama are blana scurtă, tatăl o are lungă și creață. Iar culoarea cățelului amestecă albul mamei cu negrul tatălui.', rau: 'Caută rândul blana: mama are blană scurtă, tatăl lungă și creață. Aici cățelul seamănă cu tatăl.' }, s: { obiecte: cu(CAINI, ['c22', 'c23'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu am părul roșcat, iar părinții mei au părul castaniu. De la cine l-am primit?' },
  { c: 'B', poza: 'arata', t: 'Poate de la un bunic! Uneori o trăsătură care la părinți nu se vede apare din nou la nepot. Și asta e tot o moștenire de familie.' },
  { c: 'B', q: { text: 'Ce crește dintr-o sămânță de dovleac?', var: ['un dovleac', 'un pepene', 'orice plantă'], corect: 'un dovleac', bine: 'Bravo! Urmașul este din aceeași specie cu părintele.', rau: 'Urmașii sunt mereu de același fel cu părinții: din sămânța de dovleac crește un dovleac.' }, s: { obiecte: [] } },

  // Urmașii se deosebesc
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, deosebirile. Urmașii seamănă cu părinții, dar nu sunt identici cu ei. Nici frații nu sunt identici: pisoii aceleiași pisici pot avea blănuri diferite.', s: { obiecte: PISOI } },
  { c: 'B', poza: 'arata', t: 'Frații primesc trăsături de la aceiași părinți, dar de fiecare dată în alt amestec. De aceea fiecare viețuitoare este unică, chiar și în aceeași familie.' },
  { c: 'B', poza: 'arata', t: 'Gemenii identici seamănă atât de mult, încât uneori nici prietenii nu-i deosebesc. Totuși, nici ei nu sunt perfect la fel: au amprentele degetelor diferite.', s: { obiecte: GEMENI } },
  { c: 'B', poza: 'arata', t: 'La plante, urmașii crescuți din semințe se deosebesc puțin: semințele aceluiași dovleac dau dovleci mai mari sau mai mici, rotunzi sau turtiți. Plantele crescute din butași sunt aproape la fel cu planta-mamă.', s: { obiecte: SEMINTE_BUTASI } },
  { c: 'B', q: { text: 'Bunica are o mușcată cu flori roșii. Ce flori va face mușcata crescută dintr-un butaș al ei?', var: ['roșii', 'albastre', 'de orice culoare'], corect: 'roșii', bine: 'Bravo! Butașul este o bucată din aceeași plantă, așa că noua mușcată va avea tot flori roșii.', rau: 'Butașul e chiar o bucată din planta bunicii. Planta nouă e aproape la fel cu ea, deci va avea flori roșii.' }, s: { obiecte: cu(SEMINTE_BUTASI, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unii pui nu seamănă cu părinții când sunt mici. Puiul de lebădă e cenușiu, iar lebăda mare e albă. Omida nu seamănă deloc cu fluturele. Ei seamănă cu părinții abia când cresc.', s: { obiecte: SCHIMBA } },
  { c: 'B', q: { text: 'Trei pui ies din ouăle aceleiași găini. Cum sunt ei?', var: ['seamănă, dar nu sunt identici', 'sunt perfect la fel', 'nu seamănă deloc'], corect: 'seamănă, dar nu sunt identici', bine: 'Corect! Sunt frați: seamănă între ei și cu părinții, dar fiecare e puțin altfel.', rau: 'Frații seamănă, pentru că au aceiași părinți, dar fiecare primește alt amestec de trăsături. Nu sunt identici.' }, s: { obiecte: [] } },

  // Moștenite și dobândite
  { cap: 5, c: 'B', poza: 'arata', t: 'Trăsăturile primite de la părinți se numesc moștenite. Le avem de la naștere și nu le alegem: culoarea ochilor, forma nasului, culoarea penelor, forma frunzelor.', s: { obiecte: COLOANE } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile care apar în timpul vieții se numesc dobândite. Unele vin din ce învățăm: să citim, să înotăm. Altele vin din ce facem sau ni se întâmplă: mușchi întăriți de sport, o cicatrice, pielea bronzată vara.', s: { obiecte: [...COLOANE, ...DOB] } },
  { c: 'B', q: { text: 'Mihai știe să meargă pe bicicletă. Ce fel de trăsătură este aceasta?', var: ['dobândită', 'moștenită'], corect: 'dobândită', bine: 'Bravo! Nimeni nu se naște știind să meargă pe bicicletă. Mihai a învățat.', rau: 'Mersul pe bicicletă se învață în timpul vieții. Este o trăsătură dobândită.' }, s: { obiecte: [...COLOANE, ...DOB] } },
  { c: 'B', poza: 'arata', t: 'Și animalele dobândesc trăsături. Calul de curse este antrenat să alerge repede, papagalul învață câteva cuvinte, iar câinele ciobănesc învață să adune oile.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Chiar și plantele. Doi brazi au crescut din semințele aceluiași con. Cel de la umbră a rămas mic, cel de la soare s-a făcut mare. Diferența de mărime e dobândită: vine de la locul în care au crescut.', s: { obiecte: BRAZI } },
  { c: 'B', poza: 'arata', t: 'Acum, regula cea mai importantă: trăsăturile dobândite nu se moștenesc. Papagalul care a învățat cuvinte are pui care nu știu niciun cuvânt. Puii trebuie să învețe singuri.', s: { obiecte: PAPAGAL } },
  { c: 'B', q: { text: 'Un măr are o creangă ruptă de vânt. Merii crescuți din semințele lui vor avea crengi rupte?', var: ['nu, creanga ruptă e dobândită', 'da, se moștenește'], corect: 'nu, creanga ruptă e dobândită', bine: 'Corect! Creanga s-a rupt în timpul vieții mărului. Asta nu trece la urmași.', rau: 'Creanga s-a rupt din cauza vântului: e o trăsătură dobândită, iar acestea nu se moștenesc.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este o trăsătură moștenită?', var: ['culoarea ochilor', 'știe să înoate', 'o cicatrice pe mână'], corect: 'culoarea ochilor', bine: 'Bravo! Culoarea ochilor o primim de la părinți și o avem de la naștere.', rau: 'Înotul se învață, iar cicatricea apare după o întâmplare. Culoarea ochilor e primită de la părinți: e moștenită.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce fac la fel părinții și copiii este moștenit. Ana cântă la vioară, ca mama ei. Dar nimeni nu se naște știind să cânte: Ana a învățat, exersând mult.', s: { obiecte: ANA } },
  { c: 'B', poza: 'arata', t: 'Așa le sortăm corect: ochii verzi și părul roșcat sunt moștenite; vioara și cicatricea sunt dobândite. La fel, o limbă vorbită de toată familia se învață.', s: { obiecte: ANA_SORTAT } },
  { c: 'B', q: { text: 'Mama și Radu gătesc amândoi plăcinte foarte bune. Cum este această pricepere?', var: ['dobândită, învățată', 'moștenită'], corect: 'dobândită, învățată', bine: 'Corect! Radu a învățat de la mama lui, privind-o și încercând.', rau: 'Nimeni nu se naște știind să facă plăcinte. Radu a învățat de la mama: priceperea e dobândită.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pielea. Culoarea ei naturală este moștenită. Bronzul de după o vară la mare este dobândit: apare de la soare și dispare până iarna.', s: { obiecte: [] } },
  { c: 'B', poza: 'bucuros', t: 'A treia e despre noi, oamenii. Unii copii seamănă mult cu părinții, alții mai puțin, iar unii au crescut în altă familie decât cea în care s-au născut. Toate sunt familii adevărate: o familie e unită prin grijă și dragoste.' },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Oamenii folosesc ce am învățat. Bunicul vrea roșii mari și gustoase și la anul. De aceea, toamna păstrează semințe doar din cele mai frumoase roșii, de la plantele cele mai sănătoase.', s: { obiecte: ROSII } },
  { c: 'B', q: { text: 'De ce păstrează bunicul semințe din cele mai bune roșii?', var: ['urmașii moștenesc trăsăturile', 'așa e obiceiul', 'sunt mai ușor de cules'], corect: 'urmașii moștenesc trăsăturile', bine: 'Bravo! Plantele noi vor moșteni multe dintre trăsăturile bune ale plantelor-mamă.', rau: 'Urmașii seamănă cu părinții. Din semințele celor mai bune roșii vor crește, cel mai probabil, tot roșii bune.' }, s: { obiecte: cu(ROSII, ['r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Așa au obținut oamenii, în timp, rase de animale, ca rasele de câini și de vaci, și soiuri de plante, ca soiurile de mere: au ales mereu pentru înmulțire viețuitoarele cu trăsăturile dorite.', s: { obiecte: RASE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, dacă pun semințele bune într-un colț umbrit și nu le ud, tot roșii mari voi avea?' },
  { c: 'B', poza: 'arata', t: 'Nu neapărat! Moștenirea e doar o parte din poveste. Plantele au nevoie și de soare, apă, sol bun și îngrijire. Și ce primește planta în timpul vieții contează.', s: { obiecte: REZULTAT } },
  { c: 'B', q: { text: 'Două plante de grâu din același sac de semințe: una pe sol bogat, alta pe sol sărac. De ce diferă?', var: ['din cauza solului', 'au alți părinți', 'sunt altă specie'], corect: 'din cauza solului', bine: 'Corect! Semințele sunt la fel, dar condițiile de creștere diferă. Diferența este dobândită.', rau: 'Semințele vin din același sac. Diferența vine din solul în care a crescut fiecare: e dobândită.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Viețuitoarele se înmulțesc și au urmași din aceeași specie.', 'Trăsătura: o însușire după care recunoaștem o viețuitoare.', 'Urmașii primesc trăsături de la ambii părinți, amestecate.', 'Urmașii seamănă cu părinții, dar nu sunt identici; nici frații.', 'Trăsăturile moștenite: de la părinți, de la naștere.', 'Trăsăturile dobândite: apar în timpul vieții.', 'Trăsăturile dobândite nu se moștenesc.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['urmaș: puiul, copilul sau planta nouă', 'specie: un fel de viețuitoare', 'trăsătură: însușire după care recunoaștem o viețuitoare', 'moștenit: primit de la părinți', 'dobândit: apărut în timpul vieții', 'butaș: bucată de tulpină din care crește o plantă nouă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Viețuitoarele se înmulțesc: au urmași (pui, copii, plante noi) din aceeași specie cu ei.',
    'Trăsătura este o însușire după care recunoaștem o viețuitoare (culoarea ochilor, forma frunzelor).',
    'Urmașii primesc trăsături de la ambii părinți, amestecate; uneori seamănă și cu bunicii.',
    'Urmașii seamănă cu părinții, dar nu sunt identici. Nici frații nu sunt identici.',
    'Plantele din semințe diferă puțin de planta-mamă; cele din butași sunt aproape la fel.',
    'Trăsăturile moștenite le avem de la naștere. Cele dobândite apar în timpul vieții (învățare, întâmplări, loc de trai).',
    'Trăsăturile dobândite nu se moștenesc.',
  ],
  cuvinte: [
    { cuvant: 'urmaș', sens: 'puiul, copilul sau planta nouă a unei viețuitoare' },
    { cuvant: 'specie', sens: 'un fel de viețuitoare (rața, stejarul, pisica)' },
    { cuvant: 'trăsătură', sens: 'însușire după care recunoaștem o viețuitoare' },
    { cuvant: 'moștenit', sens: 'primit de la părinți, prezent de la naștere' },
    { cuvant: 'dobândit', sens: 'apărut în timpul vieții' },
    { cuvant: 'butaș', sens: 'bucată de tulpină din care crește o plantă nouă' },
  ],
  intrebari: [
    { q: 'De la cine primește un urmaș trăsăturile moștenite?', r: 'De la amândoi părinții.' },
    { q: 'Dă un exemplu de trăsătură moștenită și unul de trăsătură dobândită.', r: 'Moștenită: culoarea ochilor. Dobândită: știe să înoate.' },
    { q: 'Puii unui câine dresat știu trucurile tatălui lor?', r: 'Nu. Trăsăturile dobândite nu se moștenesc.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Urmașii primesc trăsături moștenite de la ambii părinți. Trăsăturile dobândite apar în timpul vieții și nu se moștenesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce crește dintr-o ghindă?', null, 'un stejar', ['un fag', 'un brad'], 'Urmașul este de același fel cu părintele: din ghinda stejarului crește un stejar.'),
    e('Care animal naște pui vii?', null, 'vaca', ['găina', 'broasca'], 'Găina și broasca depun ouă. Vaca naște vițeluși.'),
    e('Cum se numește o trăsătură primită de la părinți?', null, 'moștenită', ['dobândită', 'învățată']),
    e('Care trăsătură este dobândită?', null, 'știe să înoate', ['ochii albaștri', 'forma urechilor'], 'Înotul se învață în timpul vieții, deci este dobândit.'),
    // mediu
    e('Un fel de viețuitoare, ca rața sau stejarul, se numește...', null, 'specie', ['trăsătură', 'urmaș'], 'Urmașii sunt din aceeași specie cu părinții.'),
    e('De la cine primește un copil trăsăturile moștenite?', null, 'de la ambii părinți', ['doar de la mamă', 'doar de la tată'], 'Urmașul primește trăsături de la amândoi părinții, amestecate.'),
    e('O mușcată crescută dintr-un butaș este, față de planta-mamă...', null, 'aproape la fel', ['complet diferită', 'de alt fel'], 'Butașul este o bucată din aceeași plantă, deci planta nouă e aproape la fel.'),
    e('Puiul lebedei albe este cenușiu. Când crește, va fi...', null, 'alb', ['cenușiu', 'negru'], 'Unii pui seamănă cu părinții abia când cresc.'),
    e('Prin ce se deosebesc gemenii identici?', null, 'prin amprente', ['prin specie', 'prin culoarea ochilor'], 'Gemenii identici seamănă foarte mult, dar amprentele lor sunt diferite.'),
    // de gândire
    e('Un fotbalist celebru are un fiu. Știe băiatul să joace fotbal de la naștere?', null, 'nu, va trebui să învețe', ['da, moștenește jocul'], 'Priceperea la fotbal este dobândită. Ea nu se moștenește.'),
    e('Doi brazi din semințele aceluiași con: unul la umbră e mic, altul la soare e mare. Diferența este...', null, 'dobândită', ['moștenită'], 'Au aceiași părinți. Diferența vine de la locul în care au crescut.'),
    e('Bronzul de după vacanța la mare este o trăsătură...', null, 'dobândită', ['moștenită'], 'Bronzul apare de la soare și dispare până iarna.'),
    e('De ce aleg grădinarii semințe de la cele mai bune plante?', null, 'urmașii moștenesc trăsăturile părinților', ['semințele sunt mai ieftine', 'așa cresc mai repede'], 'Urmașii seamănă cu părinții, deci vor avea multe dintre trăsăturile lor bune.'),
  ];
}
