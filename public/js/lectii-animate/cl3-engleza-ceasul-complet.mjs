// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: ceasul – clock și watch, limba mică (ora) și limba mare
// (minutele); What time is it? It’s four o’clock. It’s half past four. It’s twelve o’clock; capcanele: o’clock doar la ora
// fixă, half past seven înseamnă șapte și jumătate, at înaintea orei; aplicăm: părțile zilei (in the morning, in the
// afternoon, in the evening, at night), programul zilei (get up, have breakfast, go to school, have lunch, do my homework,
// have dinner, go to bed), What time do you get up? At seven o’clock.; ziua Anei (text original). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-ceasul-complet', baza: 'cl3-engleza-ceasul', titlu: 'What time is it? Spunem ora', icon: '⏰', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-cat-este-ceasul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['In the morning, in the afternoon, in the evening, at night', 'I go to bed at nine o’clock in the evening', 'I have breakfast at half past seven', 'I do my homework at four o’clock', 'I go to school at eight o’clock', 'I go to bed at half past eight', 'I have dinner at seven o’clock', 'o’clock: It’s half past three', 'It’s half past three o’clock', 'o’clock: It’s four o’clock', 'I get up at seven o’clock', 'What time do you get up', 'It’s half past eleven', 'It’s half past twelve', 'It’s half past seven', 'It’s half past three', 'It’s three half past', 'It’s eleven o’clock', 'It’s half past four', 'It’s half past nine', 'It’s twelve o’clock', 'At half past seven', 'It’s eight o’clock', 'It’s half past one', 'It’s half past ten', 'It’s half past two', 'It’s seven o’clock', 'It’s three o’clock', 'It’s four o’clock', 'at eight o’clock', 'at seven o’clock', 'eight o’clock at', 'I do my homework', 'I have breakfast', 'in eight o’clock', 'in the afternoon', 'It’s one o’clock', 'It’s two o’clock', 'half past eight', 'half past seven', 'What time is it', 'I go to school', 'in the evening', 'in the morning', 'half past six', 'I have dinner', 'seven o’clock', 'I have lunch', 'I go to bed', 'six o’clock', 'breakfast', 'half past', 'Very good', 'Well done', 'at night', 'I get up', 'o’clock', 'dinner', 'clock', 'eight', 'Hello', 'watch', 'four', 'Yes', 'at'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ceas = (k, e, l, x = 312, y = 130, m = 130) => ({ k, e, l, x, y, m });
// ziua Anei (text original)
const ANA = ["I get up at seven o'clock.", "I have breakfast at half past seven.", "I go to school at eight o'clock.", "I do my homework at four o'clock.", "I have dinner at seven o'clock.", 'I go to bed at half past eight.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre ceas: citim ora în engleză și povestim cum ne trece ziua, de dimineață până seara.', s: { obiecte: [ceas('c1', '🕰️', '', 312, 150, 150)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja să întreb: What time is it?' },
  { c: 'B', poza: 'arata', t: 'Perfect! Ora o spunem des: când plecăm la școală, când începe desenul animat preferat sau când e timpul de culcare.', s: { obiecte: rand([['scoala', '🏫', 'școala'], ['tv', '📺', 'desenele'], ['pat', '🛏️', 'culcarea']], 150, { m: 90 }), creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, ceasul. Are o limbă mică, care arată ora, și o limbă mare, care arată minutele. Ceasul de perete este clock, iar cel de mână este watch.', s: { obiecte: [ceas('c1', '🕰️', 'clock', 200, 130, 120), ceas('c2', '⌚', 'watch', 424, 130, 110)], creta: ['limba mică: ora', 'limba mare: minutele'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Când limba mare stă fix în sus, ora este fixă. Spunem ora și apoi o’clock: It’s four o’clock. Este ora patru fix.', s: { obiecte: [ceas('c1', '🕓', '4:00')], creta: ["It's four o'clock."], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Când limba mare stă în jos, a trecut jumătate de oră. Spunem half past și ora care a trecut: It’s half past four. Este ora patru și jumătate.', s: { obiecte: [ceas('c1', '🕟', '4:30')], creta: ["It's half past four."], cretaY: 300 } },
  { c: 'B', q: { text: '🕐 What time is it?', rostit: 'What time is it? Uită-te la ceas.', var: ['It’s one o’clock.', 'It’s half past one.', 'It’s eleven o’clock.'], corect: 'It’s one o’clock.', bine: 'Very good! Limba mare e sus, iar cea mică arată unu: It’s one o’clock.', rau: 'Limba mare stă sus, deci e oră fixă, iar limba mică arată unu: It’s one o’clock.' }, s: { obiecte: [ceas('c1', '🕐', '1:00', 312, 150, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La prânz și la miezul nopții, amândouă limbile stau sus. Atunci spunem: It’s twelve o’clock.', s: { obiecte: [ceas('c1', '🕛', '12:00')], creta: ["It's twelve o'clock."], cretaY: 300 } },
  { c: 'B', q: { text: '🕦 What time is it?', rostit: 'What time is it? Uită-te bine la ceas.', var: ['It’s half past eleven.', 'It’s half past twelve.', 'It’s eleven o’clock.'], corect: 'It’s half past eleven.', bine: 'Well done! Limba mare e jos, iar limba mică a trecut de unsprezece: It’s half past eleven.', rau: 'Limba mare arată jumătatea, iar limba mică a trecut de unsprezece: It’s half past eleven.' }, s: { obiecte: [ceas('c1', '🕦', '11:30', 312, 150, 150)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Ceasul de pe tablă arată ora opt fix. Cum spui în engleză?', s: { obiecte: [ceas('c1', '🕗', '8:00')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'It’s eight o’clock!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum ceasul arată nouă și jumătate. Încearcă!', s: { obiecte: [ceas('c1', '🕤', '9:30')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'It’s half past ten!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Limba mică a trecut de nouă, dar n-a ajuns încă la zece. După half past spunem ora care a trecut: It’s half past nine.', s: { obiecte: [ceas('c1', '🕤', '9:30')], creta: ["It's half past nine. ✓", "It's half past ten. ✗"], cretaY: 290 } },
  { c: 'B', q: { text: 'Half past six înseamnă...', rostit: 'Ce oră înseamnă half past six?', var: ['șase și jumătate', 'cinci și jumătate', 'ora șase fix'], corect: 'șase și jumătate', bine: 'Yes! A trecut jumătate de oră după șase: șase și jumătate.', rau: 'half past six înseamnă jumătate de oră după șase, adică șase și jumătate.' }, s: { obiecte: [ceas('c1', '🕡', '?', 312, 150, 150)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o’clock se folosește doar la ora fixă. Spunem It’s half past seven, fără o’clock la final.', s: { obiecte: [ceas('c1', '🕢', '7:30', 312, 110, 110)], creta: ["It's half past seven. ✓", "It's half past seven o'clock. ✗"], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: half past seven nu înseamnă șase și jumătate. Înseamnă jumătate de oră după șapte, adică șapte și jumătate.', s: { obiecte: [ceas('c7', '🕖', '7:00', 170, 130, 110), { k: 'sag', w: '+ 30 min', m: 30, x: 312, y: 130 }, ceas('c1', '🕢', '7:30', 454, 130, 110)], creta: ['half past seven = 7:30'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e un cuvânt mic: at. Când spunem la ce oră facem ceva, at stă înaintea orei: at seven o’clock, la ora șapte.', s: { obiecte: [ceas('c1', '🕖', '7:00', 312, 110, 110)], creta: ["at seven o'clock", 'la ora șapte'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['It’s half past three.', 'It’s half past three o’clock.', 'It’s three half past.'], corect: 'It’s half past three.', bine: 'Very good! La jumătate nu mai spunem o’clock: It’s half past three.', rau: 'o’clock se spune doar la ora fixă, iar half past stă înaintea orei: It’s half past three.' }, s: { obiecte: [ceas('c1', '🕞', '3:30', 312, 150, 150)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ziua are mai multe părți: in the morning, dimineața; in the afternoon, după-amiaza; in the evening, seara; și at night, noaptea.', s: { obiecte: rand([['dim', '🌅', 'in the morning'], ['amiaza', '☀️', 'in the afternoon'], ['seara', '🌆', 'in the evening'], ['noapte', '🌙', 'at night']], 150, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dimineața: I get up, mă trezesc. I have breakfast, iau micul dejun. Apoi I go to school, merg la școală.', s: { obiecte: rand([['pat', '🛏️', 'get up'], ['dejun', '🥣', 'have breakfast'], ['scoala', '🏫', 'go to school']], 130, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'După-amiaza: I have lunch, iau prânzul, și I do my homework, îmi fac temele. Seara: I have dinner, iau cina, și I go to bed, mă culc.', s: { obiecte: rand([['pranz', '🍲', 'have lunch'], ['teme', '📚', 'do my homework'], ['cina', '🍝', 'have dinner'], ['pat', '🛏️', 'go to bed']], 130, { m: 80 }), creta: [] } },
  { c: 'B', q: { text: '🥣 I have breakfast înseamnă...', rostit: 'Ce înseamnă I have breakfast?', var: ['iau micul dejun', 'iau cina', 'mă culc'], corect: 'iau micul dejun', bine: 'Well done! breakfast este micul dejun, iar dinner este cina.', rau: 'breakfast este micul dejun, masa de dimineață. Cina este dinner.' }, s: { obiecte: [{ k: 'dejun', e: '🥣', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli programul cuiva, întrebi: What time do you get up? La ce oră te trezești? Răspunsul poate fi scurt: At seven o’clock.', s: { obiecte: [ceas('c1', '⏰', '', 312, 90, 100)], creta: ['What time do you get up?', "At seven o'clock."], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Ana își povestește ziua. Ascultă: I get up at seven o’clock. I have breakfast at half past seven. I go to school at eight o’clock.', s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 560, y: 60, m: 70 }], creta: ANA.slice(0, 3), cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Și mai departe: I do my homework at four o’clock. I have dinner at seven o’clock. I go to bed at half past eight.', s: { creta: ANA, cretaY: 70 } },
  { c: 'B', q: { text: 'La ce oră își face Ana temele?', var: ['la ora patru', 'la ora opt', 'la ora șapte'], corect: 'la ora patru', bine: 'Very good! I do my homework at four o’clock: la ora patru fix.', rau: 'Ana spune: I do my homework at four o’clock. four înseamnă patru.' } },
  { c: 'B', q: { text: 'I go to bed at half past eight. La ce oră se culcă Ana?', rostit: 'Ana spune: I go to bed at half past eight. La ce oră se culcă?', var: ['la opt și jumătate', 'la șapte și jumătate', 'la ora opt fix'], corect: 'la opt și jumătate', bine: 'Yes! half past eight înseamnă jumătate de oră după opt: opt și jumătate.', rau: 'După half past vine ora care a trecut, eight. Deci Ana se culcă la opt și jumătate.' } },
  { c: 'C', poza: 'bucuros', t: 'I go to bed at nine o’clock in the evening. Dar în vacanță, puțin mai târziu!', s: { obiecte: [ceas('c1', '🕘', '9:00', 312, 150, 140)], creta: [] } },
  { c: 'B', q: { text: 'What time do you get up? Te trezești la ora șapte fix.', rostit: 'What time do you get up? Te trezești la ora șapte fix. Ce răspunzi?', var: ['At seven o’clock.', 'At half past seven.', 'In the evening.'], corect: 'At seven o’clock.', bine: 'Well done! At seven o’clock: la ora șapte fix.', rau: 'Te trezești la șapte fix, deci răspunzi: At seven o’clock.' }, s: { obiecte: [ceas('c1', '🕖', '7:00', 312, 150, 140)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o’clock pentru ora fixă, half past pentru jumătate și at când spunem la ce oră facem ceva.', s: { obiecte: [], creta: [], card: { titlu: '⭐ What time is it?', randuri: ['It’s four o’clock: ora fixă, limba mare sus.', 'It’s half past four: patru și jumătate, fără o’clock.', 'at seven o’clock: la ora șapte', 'in the morning, in the afternoon, in the evening, at night', 'What time do you get up? At seven o’clock.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O’clock: ora fixă, limba mare sus. Half past: și jumătate, cu ora care a trecut. At: la ora. In the morning: dimineața. In the evening: seara.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🕖 What time is it?', 'What time is it? Ceasul arată ora șapte fix.', 'It’s seven o’clock.', ['It’s half past seven.', 'It’s eleven o’clock.']),
    b('⌚ Watch înseamnă...', 'Ce înseamnă watch?', 'ceas de mână', ['ceas de perete', 'cină']),
    b('In the evening înseamnă...', 'Ce înseamnă in the evening?', 'seara', ['dimineața', 'noaptea']),
    // mediu
    e('🕞 What time is it?', 'What time is it? Ceasul arată trei și jumătate.', 'It’s half past three.', ['It’s half past two.', 'It’s three o’clock.'], 'Limba mare e jos și limba mică a trecut de trei: half past three.'),
    e('Ora douăsprezece fix se spune...', 'Cum spui în engleză: ora douăsprezece fix?', 'It’s twelve o’clock.', ['It’s two o’clock.', 'It’s half past twelve.'], 'Douăsprezece este twelve, iar la ora fixă spunem o’clock.'),
    e('I do my homework înseamnă...', 'Ce înseamnă I do my homework?', 'îmi fac temele', ['mă trezesc', 'merg la școală'], 'Homework sunt temele pentru acasă.'),
    // de gândire
    e('Alege varianta corectă: I go to school ...', 'Cum continui corect: I go to school...', 'at eight o’clock', ['in eight o’clock', 'eight o’clock at'], 'Înaintea orei punem at: at eight o’clock.'),
    e('Ce oră e cu jumătate de oră după half past six?', null, 'seven o’clock', ['half past seven', 'six o’clock'], 'Half past six este șase și jumătate. Încă o jumătate de oră și e ora șapte fix.'),
  ];
}
