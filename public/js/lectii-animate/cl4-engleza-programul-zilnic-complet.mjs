// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: momentele zilei și programul zilnic – in the morning, at noon,
// in the afternoon, in the evening, at night; get up, wash my face, brush my teeth, get dressed, have breakfast, go to
// school, have lunch, do my homework, play, have dinner, go to bed; What time do you get up? I get up at half past seven.;
// despre el, ea: She gets up. He goes. (verbul primește S); capcanele: S la el/ea, in the morning dar at night și at noon,
// get up și go to bed; aplicăm: ziua Anei pe ceas, ordinea activităților, programul meu și al unui prieten. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-programul-zilnic-complet', baza: 'cl4-engleza-programul-zilnic', titlu: 'My day: momentele zilei și programul meu', icon: '⏰', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-programul-zilnic'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['In the morning I get up at half past six. I go to school at eight. In the afternoon I do my homework and I play football. In the evening I read and I go to bed at nine', 'Ana gets up at seven. She goes to school at eight. In the afternoon she does her homework and at five she goes to her dance class. She goes to bed at nine', 'My friend Radu gets up at seven. He goes to school with his dad. He plays the piano in the evening', 'I get up at seven. I get dressed. I wash my face. I have breakfast', 'I get up. I brush my teeth. I get dressed. I have breakfast', 'What time do you get up? I get up at half past seven', 'I wash my face. I brush my teeth. I get dressed', 'My sister does her homework in the afternoon', 'My sister do her homework in the afternoon', 'It’s seven o’clock. It’s half past seven', 'My sister does her homework in the night', 'My brother... football in the afternoon', 'I do my homework. I go to bed at nine', 'What does Ana do at five o’clock?', 'She gets up. He goes. She does', 'I go to bed at half past nine', 'She gets up at seven o’clock', 'He gets up at seven o’clock', 'I go to bed at nine o’clock', 'What time do you go to bed?', 'He get up at seven o’clock', 'What time does Tom get up?', 'I get up at seven o’clock', 'I get up at nine o’clock', 'She goes to bed at night', 'She goes to bed in night', 'What time do you get up?', 'I play with my friends', 'She go to bed at night', 'She does her homework', 'I go to bed... night', 'I go to bed at nine', 'at half past seven', 'Where do you live?', 'at seven o’clock', 'I brush my teeth', 'I do my homework', 'I have breakfast', 'in the afternoon', 'half past eight', 'half past seven', 'She gets up at…', 'She goes to bed', 'What do you do?', 'He gets up at…', 'I go to school', 'I wash my face', 'in the evening', 'in the morning', 'I get dressed', 'I have dinner', 'seven o’clock', 'I have lunch', 'nine o’clock', 'dance class', 'do homework', 'I get up at', 'I go to bed', 'She gets up', 'He gets up', 'go to bed', 'Very good', 'Well done', 'at night', 'He plays', 'I get up', 'She goes', 'at noon', 'He goes', 'He play', 'get up', 'I play', 'My day', 'She go', 'after', 'Hello', 'plays', 'teeth', 'does', 'noon', 'play', 'Yes', 'at', 'do', 'go', 'He', 'in'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const MOMENTE = [
  ob('m', '🌅', 'in the morning', 90, 120, 56), ob('n', '🕛', 'at noon', 200, 240, 56), ob('a', '🌤️', 'in the afternoon', 312, 120, 56),
  ob('e', '🌇', 'in the evening', 424, 240, 56), ob('ni', '🌙', 'at night', 534, 120, 56),
];
const DIMINEATA = [ob('a', '⏰', 'get up', 90, 120, 56), ob('b', '🧼', 'wash my face', 237, 120, 56), ob('c', '🪥', 'brush my teeth', 386, 120, 56), ob('d', '👕', 'get dressed', 534, 120, 56)];
// ziua Anei
const ANA = [
  et('t', 'Ana’s day', 312, 30, '#fde68a', 22),
  et('a1', '🕖 7:00 get up', 160, 90, '#fffbea', 20), et('a2', '🕢 7:30 have breakfast', 464, 90, '#fffbea', 20),
  et('a3', '🕗 8:00 go to school', 160, 160, '#fffbea', 20), et('a4', '🕐 1:00 have lunch', 464, 160, '#fffbea', 20),
  et('a5', '🕒 3:00 do homework', 160, 230, '#fffbea', 20), et('a6', '🕔 5:00 dance class', 464, 230, '#fffbea', 20),
  et('a7', '🕗 8:00 have dinner', 160, 300, '#fffbea', 20), et('a8', '🕘 9:00 go to bed', 464, 300, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre ziua noastră. Învățăm momentele zilei, tot ce facem de dimineață până seara și cum povestim ziua unui prieten.', s: { obiecte: [ob('ceas', '⏰', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Din clasa a treia știu să spun ora: It’s seven o’clock. It’s half past seven.' },
  { c: 'B', poza: 'arata', t: 'Perfect, azi o să ai nevoie de ele! Pornim de la răsăritul soarelui.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Momentele zilei sunt: dimineața, in the morning; amiaza, at noon; după-amiaza, in the afternoon; seara, in the evening; și noaptea, at night.', s: { obiecte: MOMENTE, creta: [] } },
  { c: 'B', q: { text: '🌤️ După-amiaza se spune...', rostit: 'Cum spui în engleză: după-amiaza?', var: ['in the afternoon', 'in the evening', 'at noon'], corect: 'in the afternoon', bine: 'Very good! after înseamnă după, iar noon înseamnă amiază: după-amiaza.', rau: 'După-amiaza este in the afternoon. at noon este fix la amiază, iar in the evening este seara.' }, s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Dimineața, în ordine: I get up. Mă trezesc. I wash my face. Mă spăl pe față. I brush my teeth. Mă spăl pe dinți. I get dressed. Mă îmbrac.', s: { obiecte: DIMINEATA } },
  { c: 'B', poza: 'arata', t: 'Apoi: I have breakfast. Iau micul dejun. I go to school. Merg la școală. La prânz: I have lunch.', s: { obiecte: [ob('a', '🥣', 'have breakfast', 130, 130, 70), ob('b', '🏫', 'go to school', 312, 130, 70), ob('c', '🍲', 'have lunch', 494, 130, 70)] } },
  { c: 'B', poza: 'arata', t: 'După-amiaza: I do my homework. Îmi fac temele. I play with my friends. Seara: I have dinner. Iau cina. I go to bed. Mă culc.', s: { obiecte: [ob('a', '📚', 'do my homework', 90, 130, 56), ob('b', '⚽', 'play', 237, 130, 56), ob('c', '🍽️', 'have dinner', 386, 130, 56), ob('d', '🛏️', 'go to bed', 534, 130, 56)] } },
  { c: 'B', q: { text: '🪥 I brush my teeth înseamnă...', rostit: 'Ce înseamnă I brush my teeth?', var: ['mă spăl pe dinți', 'mă spăl pe față', 'mă îmbrac'], corect: 'mă spăl pe dinți', bine: 'Well done! teeth înseamnă dinți.', rau: 'I brush my teeth înseamnă mă spăl pe dinți. Pe față este I wash my face.' } },
  { c: 'B', poza: 'arata', t: 'Ca să afli ora, întrebi: What time do you get up? La ce oră te trezești? Răspunsul: I get up at seven o’clock. Sau: at half past seven, la șapte și jumătate.', s: { obiecte: [ob('ceas', '🕢', '', 312, 100, 90)], creta: ['What time do you get up?', 'I get up at half past seven.'], cretaY: 220 } },
  { c: 'B', q: { text: '🕘 What time do you go to bed?', rostit: 'Te culci la ora nouă. What time do you go to bed?', var: ['I go to bed at nine o’clock.', 'I get up at nine o’clock.', 'I go to bed at half past nine.'], corect: 'I go to bed at nine o’clock.', bine: 'Very good! Ora nouă fix: nine o’clock.', rau: 'Te culci la ora nouă fix: I go to bed at nine o’clock.' } },
  { c: 'B', poza: 'arata', t: 'Când povestim despre altcineva, verbul primește S: I get up, dar She gets up. I play, dar He plays. La go și do adăugăm E și S: He goes, She does her homework.', s: { obiecte: [], creta: ['I get up → She gets up', 'I play → He plays', 'I go → He goes', 'I do → She does'], cretaY: 80 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Povestește-mi dimineața ta, în ordine.', s: { obiecte: DIMINEATA } },
  { c: 'C', poza: 'gandeste', t: 'I get up at seven. I get dressed. I wash my face. I have breakfast.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine, doar o mică ordine: de obicei ne spălăm înainte să ne îmbrăcăm. Și nu uita de dinți: I wash my face. I brush my teeth. I get dressed.', s: { obiecte: cu(DIMINEATA, ['b', 'c'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci imediat după ce te trezești și te speli?', var: ['I get dressed.', 'I go to bed.', 'I have dinner.'], corect: 'I get dressed.', bine: 'Well done! Mă îmbrac: I get dressed.', rau: 'Dimineața, după ce te speli, te îmbraci: I get dressed. Cina și culcatul sunt seara.' } },
  { c: 'B', q: { text: 'What time does Tom get up? 🕖', rostit: 'Tom se trezește la ora șapte. What time does Tom get up?', var: ['He gets up at seven o’clock.', 'He get up at seven o’clock.', 'She gets up at seven o’clock.'], corect: 'He gets up at seven o’clock.', bine: 'Very good! Despre Tom: He gets up, cu S.', rau: 'Tom este băiat, deci He, iar verbul primește S: He gets up at seven o’clock.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: S-ul de la el și ea. Copiii îl uită des! He plays, nu He play. She goes, nu She go.', s: { obiecte: [et('b1', 'He plays ✔', 200, 100, '#bbf7d0', 30), et('r1', 'He play', 424, 100, '#fecaca', 30, { tai: true }), et('b2', 'She goes ✔', 200, 200, '#bbf7d0', 30), et('r2', 'She go', 424, 200, '#fecaca', 30, { tai: true })] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['My sister does her homework in the afternoon.', 'My sister do her homework in the afternoon.', 'My sister does her homework in the night.'], corect: 'My sister does her homework in the afternoon.', bine: 'Yes! Despre sora mea: does, cu E și S.', rau: 'Despre sora ta spui does: My sister does her homework in the afternoon.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul mic din față. Spunem in the morning, in the afternoon, in the evening. Dar noaptea și amiaza sunt altfel: at night, at noon. La ore folosim tot at: at seven o’clock.', s: { obiecte: [et('in', 'in the morning / afternoon / evening', 312, 100, '#bfdbfe', 24), et('at', 'at night · at noon · at 7 o’clock', 312, 200, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'I go to bed ... night.', rostit: 'Completează: I go to bed... night. Alegi at sau in?', var: ['at', 'in'], corect: 'at', bine: 'Well done! Spunem at night.', rau: 'Noaptea are cuvântul mic at: at night.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: get up și go to bed. get up înseamnă mă trezesc și mă ridic din pat. go to bed înseamnă mă culc, nu că merg undeva cu patul!', s: { obiecte: [ob('a', '⏰', 'get up: mă trezesc', 200, 140, 90), ob('b', '🛏️', 'go to bed: mă culc', 424, 140, 90)] } },
  { c: 'B', q: { text: 'Go to bed înseamnă...', rostit: 'Ce înseamnă go to bed?', var: ['mă culc', 'mă trezesc', 'fac patul'], corect: 'mă culc', bine: 'Very good! I go to bed at nine: mă culc la nouă.', rau: 'go to bed înseamnă mă culc. Mă trezesc este get up.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată ziua Anei, oră cu oră. Ascultă: Ana gets up at seven. She goes to school at eight. In the afternoon she does her homework and at five she goes to her dance class. She goes to bed at nine.', s: { obiecte: ANA, creta: [] } },
  { c: 'B', q: { text: 'What does Ana do at five o’clock?', rostit: 'What does Ana do at five o’clock?', var: ['Merge la cursul de dans.', 'Își face temele.', 'Ia cina.'], corect: 'Merge la cursul de dans.', bine: 'Very good! dance class este cursul de dans.', rau: 'La ora cinci scrie: dance class. Ana merge la cursul de dans.' }, s: { obiecte: cu(ANA, 'a6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face Ana la ora trei?', var: ['She does her homework.', 'She gets up.', 'She goes to bed.'], corect: 'She does her homework.', bine: 'Well done! La trei își face temele.', rau: 'La ora trei scrie: do homework. Despre Ana spunem: She does her homework.' }, s: { obiecte: cu(ANA, 'a5', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte ore doarme Ana, de la nouă seara la șapte dimineața?', var: ['zece', 'opt', 'șapte'], corect: 'zece', bine: 'Yes! De la nouă la șapte sunt zece ore. Somnul lung te ajută să înveți bine.', rau: 'De la nouă seara până la miezul nopții sunt trei ore, iar până la șapte mai sunt șapte. Împreună, zece ore.' }, s: { obiecte: cu(ANA, ['a1', 'a8'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă-ți și tu un orar al zilei, cu ore și desene. Apoi povestește-l după model.', s: { obiecte: [], creta: ['In the morning I get up at ___.', 'I go to school at ___.', 'In the afternoon I ___.', 'I go to bed at ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'In the morning I get up at half past six. I go to school at eight. In the afternoon I do my homework and I play football. In the evening I read and I go to bed at nine.' },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum povestește ziua unui prieten. Nu uita S-ul: He gets up at… sau She gets up at…', s: { obiecte: [], creta: ['He gets up at ___.', 'She goes to school at ___.'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'My friend Radu gets up at seven. He goes to school with his dad. He plays the piano in the evening.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre ziua noastră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My day', randuri: ['in the morning · in the afternoon · in the evening · at noon · at night', 'I get up. I brush my teeth. I get dressed. I have breakfast.', 'What time do you get up? I get up at half past seven.', 'I do my homework. I go to bed at nine.', 'Despre el, ea, verbul primește S: She gets up. He goes. She does.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'In the morning, in the afternoon, in the evening, dar at night și at noon. Despre el sau ea, verbul primește S: he plays, she gets up, he goes, she does.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('I get dressed înseamnă...', 'Ce înseamnă I get dressed?', 'mă îmbrac', ['mă spăl', 'mă culc']),
    b('At noon înseamnă...', 'Ce înseamnă at noon?', 'la amiază', ['noaptea', 'seara']),
    b('Mă spăl pe față se spune...', 'Cum spui în engleză: mă spăl pe față?', 'I wash my face.', ['I brush my teeth.', 'I get dressed.']),
    // mediu
    e('Cum întrebi la ce oră se trezește cineva?', null, 'What time do you get up?', ['What do you do?', 'Where do you live?']),
    e('🕢 I get up at...', 'Te trezești la șapte și jumătate. I get up at...', 'half past seven', ['seven o’clock', 'half past eight']),
    e('My brother ... football in the afternoon.', 'Completează: My brother... football in the afternoon.', 'plays', ['play']),
    // de gândire
    e('Care propoziție e corectă?', null, 'She goes to bed at night.', ['She go to bed at night.', 'She goes to bed in night.'], 'Despre ea: goes, cu E și S. Noaptea: at night.'),
    e('Pune în ordine dimineața: ce faci primul?', null, 'I get up.', ['I get dressed.', 'I go to school.'], 'Întâi te trezești, apoi te speli, te îmbraci, iei micul dejun și mergi la școală.'),
  ];
}
