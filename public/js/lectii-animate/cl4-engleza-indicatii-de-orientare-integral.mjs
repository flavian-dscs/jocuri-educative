// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): indicații de orientare și harta comorii – toată lecția de
// la școală, spusă concis. Ce știm deja: locurile din oraș, next to, opposite, behind, under, numerele. Stânga, dreapta,
// înainte: left, right; Go straight on. Turn left. Turn right. Go back. Stop!; indicația începe cu ce ai de făcut, please;
// jocul „Feni says”. Pașii și ordinea: Take one step. Take five steps.; First…, then…, and; robotul. Harta comorii:
// săgețile, ascunzătorile (under the tree, behind the rock, next to the well, on the bridge), Where is the treasure?
// Cum ajung la…?: Excuse me, how do I get to the library? Where is…? It’s on the left / on the right; Thank you! You’re
// welcome!; siguranța. Capcane: stânga și dreapta celui din fața ta, Turn left / on the left, straight / right.
// Aplicăm: harta orașului, harta comorii de acasă. Variantele De bază și Completă:
// cl4-engleza-indicatii-de-orientare(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-indicatii-de-orientare-integral', baza: 'cl4-engleza-indicatii-de-orientare', titlu: 'Turn left! Indicații și harta comorii', icon: '🗺️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-indicatii-de-orientare'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['First go straight on. Take six steps. Then turn left. Take two steps. The treasure is under the bed!', 'First go straight on. Then turn right. The museum is on the left', 'First go straight on, then turn left and take two steps', 'Go straight on. Turn left. Turn right. Go back. Stop!', 'Go straight on, then turn right. It’s on the right', 'Go straight on, then turn right. It’s on the left', 'Go straight on and turn right. It’s on the left', 'Where is the treasure? It’s behind the rock', 'Excuse me, how do I get to the library?', 'First go straight on, then turn right', 'First turn right, then go straight on', 'Go straight on. Take four step. Stop!', 'Excuse me, how do I get to the park?', 'First go straight on, then turn left', 'Turn right. The shop is on the left', 'Excuse me, where is the library?', 'Go straight on. It’s on the left', 'Take one step. Take five steps', 'Turn right. It’s on the right', 'How do I get to the cinema?', 'one, two, three, four, five', 'Turn left. It’s on the left', 'Turn right. Take four steps', 'Go back. It’s on the right', 'The school is on the right', 'Turn left. Take four steps', 'Turn right. Take two steps', 'How do I get to the park?', 'The museum is on the left', 'The school is on the left', 'Turn left. Take two steps', 'Turn right. Take two step', 'Go back. Take four steps', 'It’s opposite the school', 'The shop is on the right', 'The school is turn left', 'The shop is on the left', 'The shop is turn right', 'Where is the treasure?', 'Feni says: turn left!', 'It’s next to the park', 'It’s next to the well', 'What is the treasure?', 'How is the treasure?', 'It’s behind the rock', 'Feni says: go back!', 'It’s under the tree', 'It’s on the right', 'Turn left, please', 'It’s on the left', 'next to the well', 'behind the rock', 'behind the tree', 'Go to the park!', 'Stop, the park!', 'Take five steps', 'Take four steps', 'You’re welcome!', 'Go straight on', 'under the tree', 'on the bridge', 'Take one step', 'on the right', 'the treasure', 'on the left', 'straight on', 'Turn right!', 'Excuse me!', 'Thank you!', 'Turn left!', 'Turn right', 'a library', 'Excuse me', 'Feni says', 'Take five', 'Turn left', 'Very good', 'Well done', 'a museum', 'a school', 'Go back!', 'one step', 'opposite', 'straight', 'Take one', 'the well', 'Go back', 'next to', 'a park', 'a rock', 'a step', 'a well', 'behind', 'get to', 'please', 'First', 'Hello', 'right', 'steps', 'Stop!', 'under', 'back', 'It’s', 'left', 'step', 'Stop', 'then', 'Turn', 'and', 'Yes', 'Go'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Stânga, dreapta, înainte', 'Pașii și ordinea', 'Harta comorii', 'Cum ajung la...?', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ING = { cls: 'ingust' };
// harta comorii, pe pătrățele: x = 112 + 80 · coloana, y = 320 − 60 · rândul
const X = (c) => 112 + 80 * c, Y = (r) => 320 - 60 * r;
const HARTA = [
  et('titlu', 'TREASURE MAP', 312, 28, '#fde68a', 20),
  ob('start', '🚩', 'start', X(0), Y(0), 40), ob('copac', '🌳', 'tree', X(0), Y(4) - 5, 50), ob('piatra', '🪨', 'rock', X(4), Y(4) - 5, 50),
  ob('fantana', '⛲', 'well', X(4), Y(1), 50), ob('pod', '🌉', 'bridge', X(2), Y(2), 50), ob('casa', '🏚️', 'old house', X(5), Y(0), 46),
];
// drumul: patru pași înainte (până la copac), apoi patru pași la dreapta; comoara e în spatele pietrei
const SAGETI = [
  ...[0, 1, 2, 3].map((r) => ob(`u${r}`, '⬆️', '', X(0), Y(r) - 30, 24)),
  ...[0, 1, 2, 3].map((c) => ob(`r${c}`, '➡️', '', X(c) + 40, Y(4), 24)),
];
const COMOARA = ob('comoara', '💰', '', X(4) + 14, Y(4) - 26, 26, { lumina: true });
// harta orașului: mergi înainte pe strada din mijloc, apoi strada o ia la dreapta
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const STRAZI = svg('<rect x="292" y="120" width="40" height="240" fill="#9ca3af"/><rect x="292" y="120" width="332" height="40" fill="#9ca3af"/>', 624, 360);
const ORAS = [
  { k: 'strazi', img: STRAZI, x: 312, y: 180, m: 624, h: 360 }, ob('eu', '🧒', 'you', 312, 320, 34),
  ob('library', '📚', 'library', 240, 150, 44), ob('park', '🌳', 'park', 240, 270, 44), ob('school', '🏫', 'school', 390, 270, 44),
  ob('museum', '🏛️', 'museum', 470, 80, 44), ob('cinema', '🎬', 'cinema', 560, 220, 44),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre orientare: să dăm și să urmăm indicații, să citim săgețile de pe harta comorii și să arătăm drumul prin oraș, în engleză.', s: { obiecte: [ob('harta', '🗺️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă rătăcesc mereu în parcul mare! Bine că avem hărți.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Locurile din oraș: a park, a school, a library, a museum. Cuvintele care arată locul: next to, lângă; opposite, vizavi; behind, în spatele; under, sub. Și numerele: one, two, three, four, five.', s: { obiecte: [ob('a', '🌳', 'park', 130, 110, 60), ob('b', '🏫', 'school', 250, 110, 60), ob('c', '📚', 'library', 370, 110, 60), ob('d', '🏛️', 'museum', 490, 110, 60)], creta: ['next to · opposite · behind · under', '1 one · 2 two · 3 three · 4 four · 5 five'], cretaY: 220 } },
  { c: 'B', q: { text: 'Opposite înseamnă...', rostit: 'Ce înseamnă opposite?', var: ['vizavi', 'lângă', 'sub'], corect: 'vizavi', bine: 'Very good! opposite înseamnă vizavi, peste drum.', rau: 'opposite înseamnă vizavi, de partea cealaltă a străzii. Lângă este next to.' } },
  { c: 'B', q: { text: '🌳 Under the tree înseamnă...', rostit: 'Ce înseamnă under the tree?', var: ['sub copac', 'lângă copac', 'în spatele copacului'], corect: 'sub copac', bine: 'Well done! under înseamnă sub.', rau: 'under înseamnă sub: sub copac. În spatele copacului ar fi behind the tree.' } },

  // Stânga, dreapta, înainte
  { cap: 2, c: 'B', poza: 'arata', t: 'left înseamnă stânga, iar right înseamnă dreapta. Un truc: întinde mâinile în față, cu dosul palmelor spre tine. Ridică arătătorul și întinde degetul mare în lateral. Mâna stângă desenează litera L, de la left!', s: { obiecte: [ob('st', '⬅️', 'left', 200, 140, 100), ob('dr', '➡️', 'right', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: '➡️ Right înseamnă...', rostit: 'Ce înseamnă right?', var: ['dreapta', 'stânga', 'înapoi'], corect: 'dreapta', bine: 'Yes! right înseamnă dreapta.', rau: 'right înseamnă dreapta. Stânga este left.' } },
  { c: 'B', poza: 'arata', t: 'Acum indicațiile. Go straight on. Mergi drept înainte. Turn left. Ia-o la stânga. Turn right. Ia-o la dreapta. Go back. Mergi înapoi. Stop! Oprește-te!', s: { obiecte: [ob('a', '⬆️', 'Go straight on.', 70, 140, 54, ING), ob('b', '⬅️', 'Turn left.', 190, 140, 54), ob('c', '➡️', 'Turn right.', 310, 140, 54), ob('d', '⬇️', 'Go back.', 430, 140, 54), ob('e', '🛑', 'Stop!', 550, 140, 54)] } },
  { c: 'B', poza: 'arata', t: 'Observă: indicația începe direct cu ce ai de făcut: Go, mergi; Turn, întoarce-te; Stop, oprește-te. Ca să fim politicoși, adăugăm please: Turn left, please.', s: { obiecte: [et('a', 'Go… · Turn… · Stop!', 312, 110, '#bfdbfe', 30), et('b', 'Turn left, please.', 312, 210, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: '⬇️ Go back înseamnă...', rostit: 'Ce înseamnă Go back?', var: ['Mergi înapoi.', 'Mergi înainte.', 'Oprește-te.'], corect: 'Mergi înapoi.', bine: 'Very good! back înseamnă înapoi.', rau: 'Go back înseamnă Mergi înapoi. Înainte este Go straight on.' }, s: { obiecte: [ob('d', '⬇️', '', 312, 150, 120)] } },
  { c: 'B', q: { text: '⬅️ Cum spui: Ia-o la stânga!', rostit: 'Cum spui în engleză: Ia-o la stânga!', var: ['Turn left!', 'Turn right!', 'Go back!'], corect: 'Turn left!', bine: 'Well done! Stânga este left: Turn left!', rau: 'Stânga se spune left, deci: Turn left! right este dreapta.' }, s: { obiecte: [ob('st', '⬅️', '', 312, 150, 120)] } },
  { c: 'B', poza: 'bucuros', t: 'Un joc: Feni says! Faci doar ce spun după cuvintele Feni says. Feni says: turn left! Feni says: go back! Turn right! Ai rămas pe loc? Bravo, la ultima n-am spus Feni says!', s: { obiecte: [ob('feni', '🎮', 'Feni says', 312, 150, 110)] } },

  // Pașii și ordinea
  { cap: 3, c: 'B', poza: 'arata', t: 'Câți pași facem? Take one step. Fă un pas. Take five steps. Fă cinci pași. La un singur pas spunem step, iar la mai mulți punem S: steps.', s: { obiecte: [ob('a', '👣', 'one step', 200, 120, 70), ob('b', '👣👣👣👣👣', 'five steps', 430, 120, 44)], creta: ['Take one step.', 'Take five steps.'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Indicațiile le legăm în ordine: First, întâi; then, apoi; and, și. First go straight on, then turn left and take two steps. Întâi mergi înainte, apoi ia-o la stânga și fă doi pași.', s: { obiecte: [], creta: ['First go straight on,', 'then turn left', 'and take two steps.'], cretaY: 100 } },
  { c: 'B', q: { text: 'Take one ...', rostit: 'Completează: Take one... Alegi step sau steps?', var: ['step', 'steps'], corect: 'step', bine: 'Very good! La un singur pas nu punem S: one step.', rau: 'La un singur pas nu punem S: Take one step.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'First turn right, then go straight on înseamnă...', rostit: 'Ce înseamnă First turn right, then go straight on?', var: ['Întâi ia-o la dreapta, apoi mergi înainte.', 'Întâi mergi înainte, apoi ia-o la dreapta.', 'Mergi înainte până la dreapta.'], corect: 'Întâi ia-o la dreapta, apoi mergi înainte.', bine: 'Well done! First este întâi, then este apoi.', rau: 'First înseamnă întâi, iar then, apoi: întâi la dreapta, apoi înainte.' } },
  { c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu sunt robotul tău și fac exact ce îmi spui. Du-mă de la steag până la copac! Copacul este drept înainte, la patru pași.', s: { obiecte: HARTA, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Go straight on. Take four step. Stop!' },
  { c: 'B', poza: 'arata', t: 'Robotul a ajuns! O mică corectură: la patru pași punem S: Take four steps.', s: { obiecte: [...HARTA, ...SAGETI.slice(0, 4)] } },

  // Harta comorii
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe harta comorii, drumul se desenează cu săgeți. Săgeata în sus înseamnă Go straight on, cea spre stânga, Turn left, iar cea spre dreapta, Turn right. Fiecare săgeată este un pas.', s: { obiecte: [...HARTA, ...SAGETI.slice(0, 4)] } },
  { c: 'B', poza: 'arata', t: 'Comorile se ascund în multe locuri: under the tree, sub copac; behind the rock, în spatele pietrei; next to the well, lângă fântână; on the bridge, pe pod.', s: { obiecte: [ob('a', '🌳', 'under the tree', 90, 140, 56, ING), ob('b', '🪨', 'behind the rock', 237, 140, 56, ING), ob('c', '⛲', 'next to the well', 386, 140, 56, ING), ob('d', '🌉', 'on the bridge', 534, 140, 56, ING)] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli unde este comoara, întrebi: Where is the treasure? Unde este comoara? Răspunsul începe cu It’s: It’s under the tree.', s: { obiecte: [], creta: ['Where is the treasure?', 'It’s under the tree.'], cretaY: 130 } },
  { c: 'B', q: { text: 'De la copac, comoara e la dreapta, la patru pași. Ce spui?', rostit: 'De la copac, comoara e la dreapta, la patru pași. Ce spui?', var: ['Turn right. Take four steps.', 'Turn left. Take four steps.', 'Go back. Take four steps.'], corect: 'Turn right. Take four steps.', bine: 'Well done! Dreapta și patru pași.', rau: 'Comoara este la dreapta: Turn right. Take four steps.' }, s: { obiecte: [...HARTA, ...SAGETI], creta: [] } },
  { c: 'B', q: { text: 'Where is the treasure?', rostit: 'Where is the treasure? Uită-te unde s-au oprit săgețile.', var: ['It’s behind the rock.', 'It’s under the tree.', 'It’s next to the well.'], corect: 'It’s behind the rock.', bine: 'Very good! Comoara e ascunsă în spatele pietrei.', rau: 'Săgețile se opresc la piatră, iar comoara e în spatele ei: It’s behind the rock.' }, s: { obiecte: [COMOARA, ...HARTA, ...SAGETI] } },
  { c: 'B', q: { text: 'Next to the well înseamnă...', rostit: 'Ce înseamnă next to the well?', var: ['lângă fântână', 'în fântână', 'după pod'], corect: 'lângă fântână', bine: 'Yes! next to este lângă, iar the well, fântâna.', rau: 'next to the well înseamnă lângă fântână.' } },

  // Cum ajung la...?
  { cap: 5, c: 'B', poza: 'arata', t: 'În oraș, ca să afli drumul, întrebi politicos: Excuse me, how do I get to the library? Scuzați-mă, cum ajung la bibliotecă? Sau mai scurt: Excuse me, where is the library?', s: { obiecte: [], creta: ['Excuse me,', 'how do I get to the library?', 'Where is the library?'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Răspunsul poate fi: Go straight on and turn right. It’s on the left. Biblioteca e pe stânga. Sau: It’s on the right, pe dreapta; It’s next to the park; It’s opposite the school.', s: { obiecte: [et('a', 'It’s on the left. ⬅', 200, 110, '#bfdbfe', 26), et('b', '➡ It’s on the right.', 424, 110, '#bbf7d0', 26)], creta: ['It’s next to the park.', 'It’s opposite the school.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'La sfârșit mulțumim: Thank you! Iar celălalt răspunde: You’re welcome! Cu plăcere!', s: { obiecte: [et('a', 'Thank you!', 200, 150, '#fde68a', 30), et('b', 'You’re welcome!', 424, 150, '#fde68a', 30)], creta: [] } },
  { c: 'B', q: { text: 'How do I get to the park? înseamnă...', rostit: 'Ce înseamnă How do I get to the park?', var: ['Cum ajung la parc?', 'Unde e parcul tău?', 'Cât de mare e parcul?'], corect: 'Cum ajung la parc?', bine: 'Very good! get to înseamnă a ajunge la.', rau: 'How do I get to the park? înseamnă Cum ajung la parc?' } },
  { c: 'B', q: { text: 'Cineva ți-a arătat drumul. Ce îi spui?', var: ['Thank you!', 'Excuse me!', 'Go back!'], corect: 'Thank you!', bine: 'Well done! Mulțumim: Thank you!', rau: 'După ce afli drumul, mulțumești: Thank you! Excuse me spui la început, când întrebi.' } },
  { c: 'B', poza: 'gandeste', t: 'Un sfat important: în oraș, drumul îl întrebi doar împreună cu un adult din familie sau de la oameni de încredere, ca un polițist. Nu pleci cu necunoscuți.', s: { obiecte: [ob('a', '👨‍👧', 'cu un adult', 200, 140, 90), ob('b', '👮', 'un polițist', 424, 140, 90)], creta: [] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: când cineva stă cu fața spre tine, dreapta lui este în partea stângii tale! Când dai indicații, gândește-te încotro privește el.', s: { obiecte: [ob('a', '🧍', 'eu', 200, 140, 100), ob('b', '🧍', 'el, față în față', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Prietenul stă cu fața spre tine. Mâna lui dreaptă este...', var: ['în partea stângii tale', 'în partea dreptei tale'], corect: 'în partea stângii tale', bine: 'Yes! Când stăm față în față, părțile se inversează.', rau: 'Față în față, părțile se inversează: dreapta lui e în partea stângii tale.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Turn left îți spune încotro să mergi. on the left îți spune unde se află locul: pe stânga. Turn right. The shop is on the left. Ia-o la dreapta. Magazinul este pe stânga.', s: { obiecte: [et('a', 'Turn left. → mergi', 312, 100, '#bfdbfe', 26), et('b', 'It’s on the left. → se află', 312, 200, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Cum spui: Magazinul este pe dreapta.', rostit: 'Cum spui în engleză: Magazinul este pe dreapta.', var: ['The shop is on the right.', 'The shop is turn right.', 'The shop is on the left.'], corect: 'The shop is on the right.', bine: 'Well done! Unde se află: on the right.', rau: 'Ca să spui unde se află, folosești on the right: The shop is on the right.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: la noi, „drept” poate fi înainte, iar „dreapta” e o parte. În engleză sunt cuvinte diferite: straight înseamnă drept înainte, iar right înseamnă dreapta.', s: { obiecte: [et('a', '⬆️ Go straight on. = înainte', 312, 100, '#bbf7d0', 26), et('b', '➡️ Turn right. = la dreapta', 312, 200, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'Go straight on înseamnă...', rostit: 'Ce înseamnă Go straight on?', var: ['Mergi drept înainte.', 'Ia-o la dreapta.', 'Oprește-te.'], corect: 'Mergi drept înainte.', bine: 'Very good! straight înseamnă drept înainte, nu dreapta.', rau: 'Go straight on înseamnă Mergi drept înainte. La dreapta este Turn right.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Un turist vrea să ajungă la muzeu. Tu ești jos, lângă stradă. Ascultă indicațiile: First go straight on. Then turn right. The museum is on the left.', s: { obiecte: ORAS, creta: [] } },
  { c: 'B', q: { text: 'Pe ce parte a străzii este muzeul?', var: ['on the left', 'on the right'], corect: 'on the left', bine: 'Very good! După ce o iei la dreapta, muzeul e pe stânga.', rau: 'Indicația spune: The museum is on the left. Pe stânga.' }, s: { obiecte: cu(ORAS, 'museum', { lumina: true }) } },
  { c: 'B', q: { text: 'Turistul întreabă: How do I get to the park?', rostit: 'Turistul întreabă: How do I get to the park? Parcul e chiar în față, pe stânga. Ce răspunzi?', var: ['Go straight on. It’s on the left.', 'Turn right. It’s on the right.', 'Go back. It’s on the right.'], corect: 'Go straight on. It’s on the left.', bine: 'Well done! Mergi înainte, iar parcul e pe stânga.', rau: 'Parcul e drept înainte, pe partea stângă: Go straight on. It’s on the left.' }, s: { obiecte: cu(ORAS, 'park', { lumina: true }) } },
  { c: 'B', q: { text: 'How do I get to the cinema?', rostit: 'Turistul întreabă: How do I get to the cinema? Uită-te pe hartă.', var: ['Go straight on, then turn right. It’s on the right.', 'Go straight on, then turn right. It’s on the left.', 'Turn left. It’s on the left.'], corect: 'Go straight on, then turn right. It’s on the right.', bine: 'Yes! După colț, cinematograful este pe dreapta.', rau: 'Mergi înainte, o iei la dreapta, iar cinematograful este pe partea dreaptă: It’s on the right.' }, s: { obiecte: cu(ORAS, 'cinema', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ascunde și tu o comoară acasă sau în curte, cu un adult alături. Desenează harta, pune săgeți și scrie indicațiile în engleză.', s: { obiecte: [], creta: ['First go straight on.', 'Take ___ steps.', 'Then turn ___.', 'The treasure is ___ the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'First go straight on. Take six steps. Then turn left. Take two steps. The treasure is under the bed!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, exploratorule! Ai legat indicațiile cu First și then, ai pus S la pași și ai spus unde e comoara.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['left: stânga · right: dreapta', 'Go straight on. Turn left. Turn right. Go back. Stop!', 'Take one step. Take five steps.', 'First go straight on, then turn left.', 'Where is the treasure? It’s behind the rock.', 'Excuse me, how do I get to the library? · It’s on the left.', 'Turn left: încotro mergi · on the left: unde se află'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['straight on: drept înainte · back: înapoi', 'a step: un pas · the treasure: comoara', 'a rock: o piatră · a well: o fântână', 'Thank you! · You’re welcome!: Cu plăcere!'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'left = stânga, right = dreapta. Truc: mâna stângă face litera L.',
    'Indicațiile: Go straight on. (înainte) Turn left. Turn right. Go back. (înapoi) Stop!',
    'Take one step. Take five steps. (la mai mulți pași punem S)',
    'Ordinea: First go straight on, then turn left. (întâi…, apoi…)',
    'Where is the treasure? – It’s under the tree / behind the rock / next to the well.',
    'Excuse me, how do I get to the park? – Go straight on. It’s on the left. Thank you!',
    'Turn left = ia-o la stânga (încotro mergi). On the left = pe stânga (unde se află).',
  ],
  cuvinte: [
    { cuvant: 'straight on', sens: 'drept înainte' },
    { cuvant: 'go back', sens: 'mergi înapoi' },
    { cuvant: 'a step', sens: 'un pas' },
    { cuvant: 'the treasure', sens: 'comoara' },
    { cuvant: 'a well', sens: 'o fântână' },
    { cuvant: 'You’re welcome!', sens: 'Cu plăcere!' },
  ],
  intrebari: [
    { q: 'Cum spui: Ia-o la dreapta și fă trei pași?', r: 'Turn right and take three steps.' },
    { q: 'Ce înseamnă: The library is on the left?', r: 'Biblioteca este pe stânga.' },
    { q: 'Cum întrebi politicos drumul spre muzeu?', r: 'Excuse me, how do I get to the museum?' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Left: stânga. Right: dreapta. Go straight on: mergi înainte. Go back: mergi înapoi. Turn left: ia-o la stânga. On the left: pe stânga. One step, dar five steps. First…, then…: întâi…, apoi….') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Left înseamnă...', 'Ce înseamnă left?', 'stânga', ['dreapta', 'înainte']),
    e('Stop! înseamnă...', 'Ce înseamnă Stop!?', 'Oprește-te!', ['Pornește!', 'Întoarce-te!']),
    e('Mergi înapoi se spune...', 'Cum spui în engleză: Mergi înapoi.', 'Go back.', ['Go straight on.', 'Turn left.']),
    e('Behind the rock înseamnă...', 'Ce înseamnă behind the rock?', 'în spatele pietrei', ['sub piatră', 'lângă piatră']),
    // mediu
    e('Take five ...', 'Completează: Take five... Alegi step sau steps?', 'steps', ['step'], 'La mai mulți pași punem S: five steps.'),
    e('First go straight on, then turn right înseamnă...', 'Ce înseamnă First go straight on, then turn right?', 'Întâi mergi înainte, apoi ia-o la dreapta.', ['Întâi ia-o la dreapta, apoi mergi înainte.', 'Mergi înainte până la dreapta.']),
    e('Cum spui: Școala este pe stânga.', 'Cum spui în engleză: Școala este pe stânga.', 'The school is on the left.', ['The school is turn left.', 'The school is on the right.']),
    e('Cum începi politicos o întrebare despre drum?', null, 'Excuse me, how do I get to the park?', ['Go to the park!', 'Stop, the park!'], 'Întrebăm politicos: Excuse me, how do I get to…?'),
    e('You’re welcome! înseamnă...', 'Ce înseamnă You’re welcome!?', 'Cu plăcere!', ['Bine ai venit acasă!', 'Mulțumesc!'], 'Thank you! înseamnă Mulțumesc. Răspunsul este You’re welcome!: Cu plăcere!'),
    // de gândire
    e('➡️👣👣 Ce indicație arată desenul?', 'Desenul arată o săgeată spre dreapta și doi pași. Ce indicație este?', 'Turn right. Take two steps.', ['Turn left. Take two steps.', 'Turn right. Take two step.'], 'Săgeata spre dreapta: turn right. Doi pași: two steps, cu S.'),
    e('Go straight on înseamnă...', 'Ce înseamnă Go straight on?', 'Mergi drept înainte.', ['Ia-o la dreapta.', 'Mergi înapoi.'], 'Straight înseamnă drept înainte. Dreapta este right.'),
    e('Prietenul din fața ta trebuie s-o ia spre fereastra din stânga ta. Ce îi spui?', null, 'Turn right.', ['Turn left.', 'Go back.'], 'Față în față, părțile se inversează: stânga ta este dreapta lui.'),
    e('Ce întrebi ca să afli unde e comoara?', null, 'Where is the treasure?', ['What is the treasure?', 'How is the treasure?'], 'Where înseamnă unde: Where is the treasure?'),
  ];
}
