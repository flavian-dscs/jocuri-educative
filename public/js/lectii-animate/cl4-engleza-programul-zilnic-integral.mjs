// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): momentele zilei și programul zilnic — toată lecția de la
// școală, spusă concis. Ce știm deja: ora (It’s seven o’clock. It’s half past seven.). Momentele zilei: in the morning, at
// noon, in the afternoon (after + noon), in the evening, at night. Activitățile, în ordine: get up, wash my face, brush my
// teeth, get dressed, have breakfast, go to school, have lunch, do my homework, play, watch TV, have dinner, read a book,
// have a shower, go to bed. La ce oră: What time do you get up? I get up at seven o’clock / at half past seven.
// Despre el, ea (intuirea persoanei): She gets up. He plays. He goes, she does, he watches, she brushes; have → has;
// my → his, her. Capcane: S la el, ea; in the morning dar at night, at noon, at seven; get up și go to bed. Aplicăm: ziua
// Anei, orarul meu, ziua unui prieten. Variantele De bază și Completă: cl4-engleza-programul-zilnic(-complet).
// Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-programul-zilnic-integral', baza: 'cl4-engleza-programul-zilnic', titlu: 'My day: momentele zilei și programul meu', icon: '⏰', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-programul-zilnic'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Ana gets up at seven. She has breakfast at half past seven and she goes to school at eight. In the afternoon she does her homework and at five she goes to her dance class. She goes to bed at nine', 'In the morning I get up at half past six. I go to school at eight. In the afternoon I do my homework and I play football. In the evening I read a book and I go to bed at nine', 'My friend Radu gets up at seven. He has breakfast with his dad. He plays the piano in the evening and he goes to bed at nine', 'I have breakfast. I go to school. I do my homework. I go to bed', 'I get up. I wash my face. I brush my teeth. I get dressed', 'What time do you get up? I get up at half past seven', 'My sister does her homework in the afternoon', 'My sister does his homework in the afternoon', 'He brushes his teeth. She does her homework', 'My sister do her homework in the afternoon', 'He gets up at seven and he has breakfast', 'My brother... football in the afternoon', 'He brushes her teeth in the morning', 'He brushes his teeth in the morning', 'I play with my friends in the break', 'He goes to school at eight o’clock', 'He goes to school in eight o’clock', 'He brush his teeth in the morning', 'I go to school at half past seven', 'What does Ana do at five o’clock?', 'He go to school at eight o’clock', 'My sister has breakfast at seven', 'What time does Dan go to school?', 'My sister... breakfast at seven', 'She gets up. He goes. She does', 'I go to bed at half past nine', 'She gets up at seven o’clock', 'What time do you have lunch?', 'He gets up at seven o’clock', 'I go to bed at nine o’clock', 'What do you have for lunch?', 'What time do you go to bed?', 'He get up at seven o’clock', 'What time does Tom get up?', 'Ana... breakfast at seven', 'I get up at seven o’clock', 'I get up at nine o’clock', 'Mum... TV in the evening', 'She goes to bed at night', 'She goes to bed in night', 'What time do you get up?', 'Where do you have lunch?', 'I play with my friends', 'She go to bed at night', 'She does her homework', 'He brushes his teeth', 'I go to bed... night', 'It’s half past eight', 'It’s half past seven', 'He brushes... teeth', 'I go to bed at nine', 'It’s seven o’clock', 'Where do you live?', 'She has breakfast', 'at seven o’clock', 'I brush my teeth', 'I do my homework', 'I have breakfast', 'in the afternoon', 'half past eight', 'half past seven', 'I have a shower', 'She gets up at…', 'She goes to bed', 'What do you do?', 'He gets up at…', 'I go to school', 'I wash my face', 'in the evening', 'in the morning', 'have a shower', 'I get dressed', 'I have dinner', 'I read a book', 'seven o’clock', 'her homework', 'I have lunch', 'nine o’clock', 'dance class', 'do homework', 'get dressed', 'I get up at', 'I go to bed', 'She brushes', 'She gets up', 'He gets up', 'He watches', 'I watch TV', 'afternoon', 'go to bed', 'half past', 'his teeth', 'the break', 'Very good', 'Well done', 'What time', 'at night', 'He plays', 'homework', 'I get up', 'She does', 'She goes', 'at noon', 'He goes', 'He play', 'I brush', 'I learn', 'I watch', 'watches', 'get up', 'I play', 'She go', 'watchs', 'after', 'eight', 'haves', 'Hello', 'plays', 'teeth', 'watch', 'does', 'gets', 'have', 'I do', 'I go', 'noon', 'play', 'has', 'her', 'his', 'she', 'Yes', 'at', 'he', 'He', 'in', 'my'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Momentele zilei', 'Dimineața', 'După-amiaza și seara', 'La ce oră?', 'Ziua lui, ziua ei', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const MOMENTE = [
  ob('m', '🌅', 'in the morning', 90, 120, 56, { cls: 'ingust' }), ob('n', '🕛', 'at noon', 200, 240, 56), ob('a', '🌤️', 'in the afternoon', 312, 120, 56, { cls: 'ingust' }),
  ob('e', '🌇', 'in the evening', 424, 240, 56, { cls: 'ingust' }), ob('ni', '🌙', 'at night', 534, 120, 56),
];
const DIMINEATA = [ob('a', '⏰', 'get up', 90, 120, 56), ob('b', '🧼', 'wash my face', 237, 120, 56), ob('c', '🪥', 'brush my teeth', 386, 120, 56, { cls: 'ingust' }), ob('d', '👕', 'get dressed', 534, 120, 56)];
// ziua Anei
const ANA = [
  et('t', 'Ana’s day', 312, 30, '#fde68a', 22),
  et('a1', '🕖 7:00 get up', 160, 90, '#fffbea', 20), et('a2', '🕢 7:30 breakfast', 464, 90, '#fffbea', 20),
  et('a3', '🕗 8:00 go to school', 160, 160, '#fffbea', 20), et('a4', '🕐 1:00 lunch', 464, 160, '#fffbea', 20),
  et('a5', '🕒 3:00 do homework', 160, 230, '#fffbea', 20), et('a6', '🕔 5:00 dance class', 464, 230, '#fffbea', 20),
  et('a7', '🕗 8:00 dinner', 160, 300, '#fffbea', 20), et('a8', '🕘 9:00 go to bed', 464, 300, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre ziua noastră: momentele zilei, ce facem de dimineață până seara, la ce oră și cum povestim ziua unui prieten.', s: { obiecte: [ob('ceas', '⏰', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă trezesc mereu înaintea ceasului. Mama zice că sunt ca un cocoș!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Ora fixă: It’s seven o’clock. Este ora șapte. Și jumătatea: It’s half past seven. Este șapte și jumătate.', s: { obiecte: [ob('fix', '🕖', '7:00', 200, 110, 90), ob('jum', '🕢', '7:30', 424, 110, 90)], creta: ['It’s seven o’clock.', 'It’s half past seven.'], cretaY: 230 } },
  { c: 'B', q: { text: '🕣 It’s half past eight. Ce oră este?', rostit: 'It’s half past eight. Ce oră este?', var: ['opt și jumătate', 'opt fix', 'șapte și jumătate'], corect: 'opt și jumătate', bine: 'Very good! half past eight: opt și jumătate.', rau: 'half past înseamnă și jumătate, iar eight este opt: opt și jumătate.' } },

  // Momentele zilei
  { cap: 2, c: 'B', poza: 'arata', t: 'Ziua are mai multe momente: dimineața, in the morning; amiaza, at noon; după-amiaza, in the afternoon; seara, in the evening; și noaptea, at night.', s: { obiecte: MOMENTE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'De ce după-amiaza are un nume atât de lung?' },
  { c: 'B', poza: 'arata', t: 'Pentru că e făcut din două cuvinte: after, adică după, și noon, adică amiază. Exact ca la noi: după-amiază!', s: { obiecte: [et('a', 'after + noon = afternoon', 312, 120, '#bfdbfe', 28), et('b', 'după + amiază = după-amiază', 312, 210, '#fde68a', 24)] } },
  { c: 'B', q: { text: '🌤️ După-amiaza se spune...', rostit: 'Cum spui în engleză: după-amiaza?', var: ['in the afternoon', 'in the evening', 'at noon'], corect: 'in the afternoon', bine: 'Very good! După amiază: afternoon.', rau: 'După-amiaza este in the afternoon. at noon este fix la amiază, iar in the evening este seara.' }, s: { obiecte: MOMENTE } },
  { c: 'B', q: { text: '🌙 At night înseamnă...', rostit: 'Ce înseamnă at night?', var: ['noaptea', 'seara', 'dimineața'], corect: 'noaptea', bine: 'Well done! at night: noaptea, când dormim.', rau: 'at night înseamnă noaptea. Seara este in the evening.' } },

  // Dimineața
  { cap: 3, c: 'B', poza: 'arata', t: 'Dimineața, în ordine: I get up. Mă trezesc. I wash my face. Mă spăl pe față. I brush my teeth. Mă spăl pe dinți. I get dressed. Mă îmbrac.', s: { obiecte: DIMINEATA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi: I have breakfast. Iau micul dejun. I go to school. Merg la școală. La școală: I learn. Învăț. I play with my friends in the break. Mă joc cu prietenii în pauză.', s: { obiecte: [ob('a', '🥣', 'have breakfast', 130, 130, 70), ob('b', '🏫', 'go to school', 312, 130, 70), ob('c', '🧒', 'play in the break', 494, 130, 70, { cls: 'ingust' })] } },
  { c: 'B', q: { text: '🪥 I brush my teeth înseamnă...', rostit: 'Ce înseamnă I brush my teeth?', var: ['mă spăl pe dinți', 'mă spăl pe față', 'mă îmbrac'], corect: 'mă spăl pe dinți', bine: 'Well done! teeth înseamnă dinți.', rau: 'I brush my teeth înseamnă mă spăl pe dinți. Pe față este I wash my face.' } },
  { c: 'B', q: { text: 'Ce faci întâi dimineața?', var: ['I get up.', 'I get dressed.', 'I go to school.'], corect: 'I get up.', bine: 'Very good! Întâi te trezești: I get up.', rau: 'Întâi te trezești, I get up, apoi te speli, te îmbraci și pleci la școală.' }, s: { obiecte: DIMINEATA } },

  // După-amiaza și seara
  { cap: 4, c: 'B', poza: 'arata', t: 'La prânz: I have lunch. După-amiaza: I do my homework. Îmi fac temele. I play with my friends. Sau: I watch TV. Mă uit la televizor.', s: { obiecte: [ob('a', '🍲', 'have lunch', 90, 130, 56), ob('b', '📚', 'do my homework', 237, 130, 56, { cls: 'ingust' }), ob('c', '⚽', 'play', 386, 130, 56), ob('d', '📺', 'watch TV', 534, 130, 56)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Seara: I have dinner. Iau cina. I read a book. Citesc o carte. I have a shower. Fac duș. Apoi: I go to bed. Mă culc.', s: { obiecte: [ob('a', '🍽️', 'have dinner', 90, 130, 56), ob('b', '📖', 'read a book', 237, 130, 56), ob('c', '🚿', 'have a shower', 386, 130, 56, { cls: 'ingust' }), ob('d', '🛏️', 'go to bed', 534, 130, 56)] } },
  { c: 'B', q: { text: '📚 I do my homework înseamnă...', rostit: 'Ce înseamnă I do my homework?', var: ['îmi fac temele', 'mă joc', 'mă uit la televizor'], corect: 'îmi fac temele', bine: 'Very good! homework sunt temele de acasă.', rau: 'I do my homework înseamnă îmi fac temele. La televizor: I watch TV.' } },
  { c: 'B', q: { text: 'Ce faci ultimul, seara?', var: ['I go to bed.', 'I have lunch.', 'I get up.'], corect: 'I go to bed.', bine: 'Well done! La sfârșitul zilei ne culcăm: I go to bed.', rau: 'Seara, la sfârșit, ne culcăm: I go to bed. I get up este dimineața.' } },

  // La ce oră?
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să afli ora, întrebi: What time do you get up? La ce oră te trezești? Răspunsul are at înaintea orei: I get up at seven o’clock.', s: { obiecte: [ob('ceas', '🕖', '', 312, 100, 90)], creta: ['What time do you get up?', 'I get up at seven o’clock.'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Sau: I go to school at half past seven. Merg la școală la șapte și jumătate. Și seara: What time do you go to bed? I go to bed at nine o’clock.', s: { obiecte: [], creta: ['I go to school at half past seven.', 'What time do you go to bed?', 'I go to bed at nine o’clock.'], cretaY: 100 } },
  { c: 'B', q: { text: '🕘 What time do you go to bed?', rostit: 'Te culci la ora nouă. What time do you go to bed?', var: ['I go to bed at nine o’clock.', 'I get up at nine o’clock.', 'I go to bed at half past nine.'], corect: 'I go to bed at nine o’clock.', bine: 'Very good! Ora nouă fix: nine o’clock.', rau: 'Te culci la ora nouă fix: I go to bed at nine o’clock.' } },
  { c: 'B', q: { text: 'Cum întrebi la ce oră ia cineva prânzul?', var: ['What time do you have lunch?', 'What do you have for lunch?', 'Where do you have lunch?'], corect: 'What time do you have lunch?', bine: 'Well done! Pentru oră întrebăm What time.', rau: 'Ora o aflăm cu What time: What time do you have lunch?' } },

  // Ziua lui, ziua ei
  { cap: 6, c: 'B', poza: 'arata', t: 'Când povestim despre altcineva, folosim he, el, sau she, ea. Iar verbul primește S: I get up, dar She gets up. I play, dar He plays.', s: { obiecte: [ob('el', '👦', 'he', 200, 80, 70), ob('ea', '👧', 'she', 424, 80, 70)], creta: ['I get up → She gets up', 'I play → He plays'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Unele verbe primesc E și S: I go, He goes. I do, She does. I watch, He watches. I brush, She brushes.', s: { obiecte: [], creta: ['go → goes', 'do → does', 'watch → watches', 'brush → brushes'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Iar have se schimbă de tot: I have breakfast, dar She has breakfast. Și my devine his, al lui, sau her, al ei: He brushes his teeth. She does her homework.', s: { obiecte: [], creta: ['I have → She has', 'my → his (el) / her (ea)', 'He brushes his teeth.', 'She does her homework.'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Deci despre fratele meu spun: He gets up at seven and he has breakfast?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai pus S-ul la gets și ai schimbat have în has.' },
  { c: 'B', q: { text: 'What time does Tom get up? 🕖', rostit: 'Tom se trezește la ora șapte. What time does Tom get up?', var: ['He gets up at seven o’clock.', 'He get up at seven o’clock.', 'She gets up at seven o’clock.'], corect: 'He gets up at seven o’clock.', bine: 'Very good! Despre Tom: He gets up, cu S.', rau: 'Tom este băiat, deci He, iar verbul primește S: He gets up at seven o’clock.' } },
  { c: 'B', q: { text: 'My sister ... breakfast at seven.', rostit: 'Completează: My sister... breakfast at seven.', var: ['has', 'have', 'haves'], corect: 'has', bine: 'Well done! Despre ea, have devine has.', rau: 'Despre sora ta, adică ea, spunem has: My sister has breakfast at seven.' } },
  { c: 'B', q: { text: 'Despre un băiat: He brushes ... teeth.', rostit: 'Completează despre un băiat: He brushes... teeth.', var: ['his', 'her', 'my'], corect: 'his', bine: 'Yes! Dinții lui: his teeth.', rau: 'Pentru un băiat, al lui se spune his: He brushes his teeth. her este pentru o fată.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: S-ul de la el și ea. Copiii îl uită des! He plays, nu He play. She goes, nu She go.', s: { obiecte: [et('b1', 'He plays ✔', 200, 100, '#bbf7d0', 30), et('r1', 'He play', 424, 100, '#fecaca', 30, { tai: true }), et('b2', 'She goes ✔', 200, 200, '#bbf7d0', 30), et('r2', 'She go', 424, 200, '#fecaca', 30, { tai: true })], creta: [] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['My sister does her homework in the afternoon.', 'My sister do her homework in the afternoon.', 'My sister does his homework in the afternoon.'], corect: 'My sister does her homework in the afternoon.', bine: 'Yes! Despre sora mea: does și her.', rau: 'Despre sora ta spui does, iar temele ei sunt her homework.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: cuvântul mic din față. Spunem in the morning, in the afternoon, in the evening. Dar noaptea și amiaza sunt altfel: at night, at noon. La ore folosim tot at: at seven o’clock.', s: { obiecte: [et('in', 'in the morning / afternoon / evening', 312, 100, '#bfdbfe', 24), et('at', 'at night · at noon · at 7 o’clock', 312, 200, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'I go to bed ... night.', rostit: 'Completează: I go to bed... night. Alegi at sau in?', var: ['at', 'in'], corect: 'at', bine: 'Well done! Spunem at night.', rau: 'Noaptea are cuvântul mic at: at night.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: get up înseamnă mă trezesc și mă ridic din pat. go to bed înseamnă mă culc, nu că plec undeva cu patul!', s: { obiecte: [ob('a', '⏰', 'get up: mă trezesc', 200, 140, 90), ob('b', '🛏️', 'go to bed: mă culc', 424, 140, 90)] } },
  { c: 'B', q: { text: 'Go to bed înseamnă...', rostit: 'Ce înseamnă go to bed?', var: ['mă culc', 'mă trezesc', 'fac patul'], corect: 'mă culc', bine: 'Very good! I go to bed at nine: mă culc la nouă.', rau: 'go to bed înseamnă mă culc. Mă trezesc este get up.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată ziua Anei, oră cu oră. Ascultă: Ana gets up at seven. She has breakfast at half past seven and she goes to school at eight. In the afternoon she does her homework and at five she goes to her dance class. She goes to bed at nine.', s: { obiecte: ANA, creta: [] } },
  { c: 'B', q: { text: 'What does Ana do at five o’clock?', rostit: 'What does Ana do at five o’clock?', var: ['Merge la cursul de dans.', 'Își face temele.', 'Ia cina.'], corect: 'Merge la cursul de dans.', bine: 'Very good! dance class este cursul de dans.', rau: 'La ora cinci scrie: dance class. Ana merge la cursul de dans.' }, s: { obiecte: cu(ANA, 'a6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face Ana la ora trei?', var: ['She does her homework.', 'She gets up.', 'She goes to bed.'], corect: 'She does her homework.', bine: 'Well done! La trei își face temele.', rau: 'La ora trei scrie: do homework. Despre Ana spunem: She does her homework.' }, s: { obiecte: cu(ANA, 'a5', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte ore doarme Ana, de la nouă seara la șapte dimineața?', var: ['zece', 'opt', 'șapte'], corect: 'zece', bine: 'Yes! De la nouă la șapte sunt zece ore. Somnul lung te ajută să înveți bine.', rau: 'De la nouă seara până la miezul nopții sunt trei ore, iar până la șapte mai sunt șapte. Împreună, zece ore.' }, s: { obiecte: cu(ANA, ['a1', 'a8'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă-ți și tu un orar al zilei, cu ore și desene. Apoi povestește-l după model.', s: { obiecte: [], creta: ['In the morning I get up at ___.', 'I go to school at ___.', 'In the afternoon I ___.', 'I go to bed at ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'In the morning I get up at half past six. I go to school at eight. In the afternoon I do my homework and I play football. In the evening I read a book and I go to bed at nine.' },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum povestește ziua unui prieten. Nu uita S-ul: He gets up at… sau She gets up at…', s: { obiecte: [], creta: ['He gets up at ___.', 'She goes to school at ___.', 'He has lunch at ___.'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'My friend Radu gets up at seven. He has breakfast with his dad. He plays the piano in the evening and he goes to bed at nine.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['in the morning · in the afternoon · in the evening', 'at noon · at night · at seven o’clock', 'I get up. I wash my face. I brush my teeth. I get dressed.', 'I have breakfast. I go to school. I do my homework. I go to bed.', 'What time do you get up? I get up at half past seven.', 'Despre el, ea, verbul primește S: She gets up. He goes. She does.', 'have devine has; my devine his sau her.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['noon: amiază · afternoon: după-amiază', 'get dressed: a se îmbrăca', 'homework: temele · the break: pauza', 'have a shower: a face duș', 'go to bed: a se culca'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Momentele zilei: in the morning (dimineața), at noon (la amiază), in the afternoon (după-amiaza), in the evening (seara), at night (noaptea).',
    'Dimineața: I get up. I wash my face. I brush my teeth. I get dressed. I have breakfast. I go to school.',
    'După-amiaza și seara: I have lunch. I do my homework. I play. I have dinner. I go to bed.',
    'What time do you get up? – I get up at seven o’clock / at half past seven. (la oră: at)',
    'Despre el sau ea, verbul primește S: she gets up, he plays; ES: he goes, she does, he watches, she brushes.',
    'I have → he/she has. My → his (al lui), her (al ei): He brushes his teeth. She does her homework.',
  ],
  cuvinte: [
    { cuvant: 'get up', sens: 'a se trezi, a se ridica din pat' },
    { cuvant: 'get dressed', sens: 'a se îmbrăca' },
    { cuvant: 'brush my teeth', sens: 'a mă spăla pe dinți' },
    { cuvant: 'homework', sens: 'temele' },
    { cuvant: 'go to bed', sens: 'a se culca' },
    { cuvant: 'half past', sens: 'și jumătate' },
  ],
  intrebari: [
    { q: 'Cum spui: Mă trezesc la ora șapte.', r: 'I get up at seven o’clock.' },
    { q: 'Completează: She ___ to school at eight. (go)', r: 'She goes to school at eight.' },
    { q: 'Ce înseamnă in the afternoon?', r: 'După-amiaza.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'In the morning, in the afternoon, in the evening, dar at night și at noon. Despre el sau ea, verbul primește S: he plays, she gets up, he goes, she does, she has.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('I get dressed înseamnă...', 'Ce înseamnă I get dressed?', 'mă îmbrac', ['mă spăl', 'mă culc']),
    e('At noon înseamnă...', 'Ce înseamnă at noon?', 'la amiază', ['noaptea', 'seara']),
    e('Seara se spune...', 'Cum spui în engleză: seara?', 'in the evening', ['in the morning', 'at night']),
    e('Mă spăl pe față se spune...', 'Cum spui în engleză: mă spăl pe față?', 'I wash my face.', ['I brush my teeth.', 'I get dressed.']),
    // mediu
    e('Cum întrebi la ce oră se trezește cineva?', null, 'What time do you get up?', ['What do you do?', 'Where do you live?']),
    e('🕢 I get up at...', 'Te trezești la șapte și jumătate. I get up at...', 'half past seven', ['seven o’clock', 'half past eight'], 'Half past seven: șapte și jumătate.'),
    e('My brother ... football in the afternoon.', 'Completează: My brother... football in the afternoon.', 'plays', ['play'], 'Despre fratele meu (el): plays, cu S.'),
    e('Mum ... TV in the evening.', 'Completează: Mum... TV in the evening.', 'watches', ['watch', 'watchs'], 'Watch primește E și S: she watches.'),
    e('Ana ... breakfast at seven.', 'Completează: Ana... breakfast at seven.', 'has', ['have', 'haves'], 'Despre ea, have devine has.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'She goes to bed at night.', ['She go to bed at night.', 'She goes to bed in night.'], 'Despre ea: goes, cu E și S. Noaptea: at night.'),
    e('Pune în ordine dimineața: ce faci după ce te speli pe dinți?', null, 'I get dressed.', ['I get up.', 'I go to bed.'], 'Te trezești, te speli, te îmbraci, iei micul dejun și mergi la școală.'),
    e('Care propoziție e corectă?', null, 'He brushes his teeth in the morning.', ['He brush his teeth in the morning.', 'He brushes her teeth in the morning.'], 'Despre el: brushes și his.'),
    e('What time does Dan go to school? 🕗', 'Dan merge la școală la ora opt. What time does Dan go to school?', 'He goes to school at eight o’clock.', ['He go to school at eight o’clock.', 'He goes to school in eight o’clock.'], 'Despre el: goes. La oră: at.'),
  ];
}
