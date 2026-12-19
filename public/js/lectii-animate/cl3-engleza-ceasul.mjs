// Limba modernă 1 (engleză), clasa a III-a: Cât este ceasul? (What time is it? It's three o'clock. It's half past three.) și programul zilei (I get up at seven o'clock.). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-ceasul', titlu: 'What time is it? Spunem ora', icon: '⏰', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-cat-este-ceasul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I get up at seven o’clock. I go to school at half past seven. I go to bed at nine o’clock.', 'I go to school at eight o’clock', 'I go to bed at nine o’clock', 'I have lunch at one o’clock', 'I get up at seven o’clock.', 'I get up at half past six', 'I get up at seven o’clock', 'It’s half past eleven.', 'It’s half past eight.', 'It’s half past three.', 'It’s half past five.', 'It’s half past four.', 'It’s half past seven', 'It’s half past three', 'It’s eight o’clock.', 'It’s half past five', 'It’s half past six.', 'It’s half past ten.', 'It’s three o’clock.', 'It’s five o’clock.', 'It’s four o’clock.', 'It’s half past two', 'It’s nine o’clock.', 'It’s seven o’clock', 'It’s three o’clock', 'It’s nine o’clock', 'It’s ten o’clock.', 'How old are you?', 'It’s ten o’clock', 'What time is it?', 'How old are you', 'What time is it', 'half past two', 'nine o’clock', 'go to bed', 'half past', 'How many?', 'Very good', 'Well done', 'o’clock', 'clock', 'Hello', 'lunch', 'nine', 'two', 'Yes', 'at'];
export const CAPITOLE = ['Pornim', "O'clock", 'Half past', 'Ziua mea', 'Regula'];

const ceas = (k, e, l, x = 312, y = 130, m = 130) => ({ k, e, l, x, y, m });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm să întrebăm cât este ceasul în engleză și să spunem la ce oră facem lucrurile de peste zi.' },
  { c: 'C', poza: 'bucuros', t: 'Ceasul se spune clock! Îl știu din rima cu șoricelul care urcă pe ceas.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Iar ca să afli ora, întrebi: What time is it? Adică: cât este ceasul?', s: { obiecte: [ceas('c1', '🕰️', 'clock')], creta: ['What time is it?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: "Când limba mare arată fix în sus, ora este fixă și spunem o’clock. Uite: It’s three o’clock. Este ora trei fix.", s: { obiecte: [ceas('c1', '🕒', '3:00')], creta: ["It's three o'clock."], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: "Încă două: It’s seven o’clock, ora șapte. It’s ten o’clock, ora zece.", s: { obiecte: rand([['c7', '🕖', '7:00'], ['c10', '🕙', '10:00']], 130, { m: 120 }), creta: ["It's seven o'clock.", "It's ten o'clock."], cretaY: 290 } },
  { c: 'B', q: { text: '🕘 What time is it?', rostit: 'What time is it? Uită-te la ceas.', var: ["It’s nine o’clock.", "It’s five o’clock.", "It’s ten o’clock."], corect: "It’s nine o’clock.", bine: "Very good! It’s nine o’clock, ora nouă fix.", rau: "Limba mică arată la nouă, iar cea mare în sus: It’s nine o’clock." }, s: { obiecte: [ceas('c9', '🕘', '9:00', 312, 150, 150)], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: "Când limba mare arată în jos, a trecut jumătate de oră. Spunem half past: It’s half past three. Este ora trei și jumătate.", s: { obiecte: [ceas('c1', '🕞', '3:30')], creta: ["It's half past three."], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: "Atenție: după half past spunem ora care tocmai a trecut. It’s half past seven: șapte și jumătate.", s: { obiecte: [ceas('c1', '🕢', '7:30')], creta: ["It's half past seven."], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: "Deci o’clock înseamnă fix, iar half past înseamnă și jumătate!" },
  { c: 'B', q: { text: '🕠 What time is it?', rostit: 'What time is it? Uită-te la ceas.', var: ["It’s half past five.", "It’s five o’clock.", "It’s half past six."], corect: "It’s half past five.", bine: "Well done! Cinci și jumătate: It’s half past five.", rau: "Limba mare arată în jos, deci e cinci și jumătate: It’s half past five." }, s: { obiecte: [ceas('c9', '🕠', '5:30', 312, 150, 150)], creta: [] } },
  { c: 'B', q: { text: "Ce înseamnă It's half past two?", rostit: "Ce înseamnă: It’s half past two?", var: ['ora două și jumătate', 'ora două fix', 'ora unu și jumătate'], corect: 'ora două și jumătate', bine: 'Yes! half past two: două și jumătate.', rau: 'two este doi, iar half past înseamnă și jumătate: ora două și jumătate.' }, s: { obiecte: [ceas('c9', '🕝', '', 312, 150, 150)] } },
  { cap: 3, c: 'B', poza: 'arata', t: "Ca să spunem la ce oră facem ceva, folosim at: I get up at seven o’clock. Mă trezesc la ora șapte.", s: { obiecte: [{ k: 'tom', e: '🛏️', x: 200, y: 130, m: 110 }, ceas('c1', '🕖', '7:00', 424, 130, 110)], creta: ["I get up at seven o'clock."], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: "Apoi: I go to school at eight o’clock. Merg la școală la ora opt. Și: I have lunch at one o’clock. lunch este prânzul.", s: { obiecte: rand([['scoala', '🏫', '8:00'], ['pranz', '🍲', '1:00']], 120, { m: 100 }), creta: ["I go to school at eight o'clock.", "I have lunch at one o'clock."], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: "Uite cum își povestește Tom ziua: I get up at seven o’clock. I go to school at half past seven. I go to bed at nine o’clock.", s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 560, y: 70, m: 70 }], creta: ["I get up at seven o'clock.", 'I go to school', 'at half past seven.', "I go to bed at nine o'clock."], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: "Eu mă trezesc mai devreme: I get up at half past six!" },
  { c: 'B', q: { text: "Tom: I go to bed at nine o'clock. La ce oră se culcă Tom?", rostit: "Tom spune: I go to bed at nine o’clock. La ce oră se culcă Tom?", var: ['la ora nouă', 'la ora șapte', 'la nouă și jumătate'], corect: 'la ora nouă', bine: 'Very good! nine înseamnă nouă, iar go to bed înseamnă a merge la culcare.', rau: "nine o’clock este ora nouă fix. Tom se culcă la ora nouă." } },
  { c: 'B', q: { text: 'Cum întrebi: cât este ceasul?', var: ['What time is it?', 'How old are you?', 'How many?'], corect: 'What time is it?', bine: 'Yes! What time is it? Cât este ceasul?', rau: 'How old are you întreabă vârsta. Pentru oră întrebăm: What time is it?' }, s: { obiecte: [ceas('c1', '🕰️', '', 312, 150, 140)], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: "Ține minte: întrebăm What time is it?. Pentru ora fixă spunem o’clock, pentru jumătate spunem half past. Și cu at spunem când facem ceva.", s: { obiecte: [], card: { titlu: '⭐ What time is it?', randuri: ["It’s three o’clock. Ora trei fix.", "It’s half past three. Trei și jumătate.", "I get up at seven o’clock."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "What time is it înseamnă cât este ceasul. O'clock: ora fixă. Half past: și jumătate. I get up at seven o'clock: mă trezesc la ora șapte." });
  return [
    e('🕗 What time is it?', 'What time is it? Ceasul arată ora opt fix.', "It’s eight o’clock.", ["It’s half past eight.", "It’s four o’clock."]),
    e('🕥 What time is it?', 'What time is it? Ceasul arată zece și jumătate.', "It’s half past ten.", ["It’s ten o’clock.", "It’s half past eleven."]),
    e('What time is it? înseamnă...', 'Ce înseamnă What time is it?', 'Cât este ceasul?', ['Ce zi este azi?', 'Câți ani ai?']),
    e('Ora patru fix se spune...', 'Cum spui în engleză: ora patru fix?', "It’s four o’clock.", ["It’s half past four.", "It’s five o’clock."]),
    e("I get up at seven o'clock. înseamnă...", "Ce înseamnă I get up at seven o’clock?", 'Mă trezesc la ora șapte.', ['Mă culc la ora șapte.', 'Mănânc la ora șapte.']),
    e('Lunch înseamnă...', 'Ce înseamnă lunch?', 'prânzul', ['micul dejun', 'cina']),
  ];
}
