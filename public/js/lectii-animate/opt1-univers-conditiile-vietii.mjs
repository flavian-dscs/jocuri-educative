// Opțional „Start în aventura cunoașterii Universului”, clasa I: Condițiile necesare vieții – apa, aerul, lumina,
// hrana, căldura potrivită; viața în medii diferite; ciclul vieții; căutarea apei pe alte planete. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-conditiile-vietii', titlu: 'Ce îi trebuie vieții? Apa, aerul, lumina', icon: '💧', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-conditiile-vietii'] };
export const CAPITOLE = ['Pornim', 'Ce ne trebuie', 'Medii diferite', 'Ciclul vieții', 'Apa în Univers', 'Regula'];

const NEVOI = rand([['apa', '💧', 'apă'], ['aer', '💨', 'aer'], ['lumina', '☀️', 'lumină'], ['hrana', '🍎', 'hrană'], ['caldura', '🌡️', 'căldură']], 150, { m: 72 });
const sag = (k, x, y) => ({ k, w: '→', x, y, m: 40, c: '#fef9c3' });
const PLANTA = [
  { k: 'c1', e: '🌰', l: 'sămânța', x: 70, y: 160, m: 60 }, sag('a1', 145, 160),
  { k: 'c2', e: '🌱', l: 'planta', x: 220, y: 160, m: 60 }, sag('a2', 295, 160),
  { k: 'c3', e: '🌷', l: 'floarea', x: 370, y: 160, m: 60 }, sag('a3', 445, 160),
  { k: 'c4', e: '🍎', l: 'fructul', x: 540, y: 160, m: 60 },
];
const GAINA = [
  { k: 'g1', e: '🥚', l: 'oul', x: 120, y: 160, m: 70 }, sag('b1', 215, 160),
  { k: 'g2', e: '🐣', l: 'puiul', x: 312, y: 160, m: 70 }, sag('b2', 410, 160),
  { k: 'g3', e: '🐔', l: 'găina', x: 505, y: 160, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce îi trebuie vieții ca să existe: pe Pământ și, poate, și în altă parte.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi trebuie mâncare și joacă!' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate! Dar toate viețuitoarele, adică oamenii, animalele și plantele, au nevoie de câteva lucruri foarte importante.', s: { obiecte: rand([['om', '🧒'], ['animal', '🐕'], ['planta', '🌻']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Au nevoie de apă. Fără apă, nicio viețuitoare nu poate trăi.', s: { obiecte: NEVOI.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Au nevoie de aer, ca să respire. Plantele au nevoie și de lumină, ca să își facă hrana.', s: { obiecte: NEVOI.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Mai au nevoie de hrană și de o căldură potrivită: nici prea cald, nici prea frig.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'De ce are nevoie o plantă ca să crească?', var: ['de apă, aer și lumină', 'doar de întuneric', 'doar de nisip'], corect: 'de apă, aer și lumină', bine: 'Corect! Planta are nevoie de apă, de aer și de lumină.', rau: 'În întuneric sau doar în nisip, planta nu crește. Are nevoie de apă, de aer și de lumină.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă un experiment! Pune câte o boabă de fasole în două pahare cu vată. Udă o boabă, iar pe cealaltă las-o uscată. Ce observi după o săptămână?', s: { obiecte: [{ k: 'p1', e: '🥛', l: 'cu apă', x: 200, y: 170, m: 100 }, { k: 'p2', e: '🥛', l: 'fără apă', x: 430, y: 170, m: 100 }, { k: 'fasole', e: '🫘', x: 312, y: 70, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Cea udată o să încolțească, iar cealaltă, nu!', s: { obiecte: [{ k: 'p1', e: '🌱', l: 'cu apă', x: 200, y: 170, m: 100 }, { k: 'p2', e: '🫘', l: 'fără apă', x: 430, y: 170, m: 80 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe Pământ, viața s-a obișnuit cu locuri foarte diferite. În deșert, cactusul păstrează apa în tulpina lui groasă.', s: { obiecte: [{ k: 'cactus', e: '🌵', l: 'deșertul', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'La Polul Nord, ursul polar are o blană deasă, care îl ține de cald pe gheață.', s: { obiecte: [{ k: 'urs', e: '🐻‍❄️', l: 'Polul Nord', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'În apă, peștii respiră cu ajutorul branhiilor. Fiecare viețuitoare are ce îi trebuie pentru locul în care trăiește.', s: { obiecte: [{ k: 'peste', e: '🐟', l: 'în apă', x: 312, y: 160, m: 140 }] } },
  { c: 'B', q: { text: 'Unde păstrează cactusul apa?', var: ['în tulpină', 'în spini', 'în nisip'], corect: 'în tulpină', bine: 'Bravo! Tulpina groasă a cactusului este ca o sticlă cu apă.', rau: 'Spinii nu țin apă, iar nisipul e uscat. Cactusul păstrează apa în tulpina groasă.' }, s: { obiecte: [{ k: 'cactus', e: '🌵', x: 312, y: 160, m: 140 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare viețuitoare are un ciclu al vieții: se naște, crește, are pui sau semințe, iar ciclul începe din nou.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Din sămânță crește o plantă. Planta face flori, din flori se fac fructe, iar fructele au semințe noi.', s: { obiecte: PLANTA } },
  { c: 'B', poza: 'arata', t: 'Găina face ouă. Din ou iese un pui, iar puiul crește și devine găină sau cocoș.', s: { obiecte: GAINA } },
  { c: 'B', q: { text: 'Ce crește din sămânță?', var: ['o plantă', 'un pui', 'o piatră'], corect: 'o plantă', bine: 'Corect! Din sămânță crește o plantă nouă.', rau: 'Puiul iese din ou. Din sămânță crește o plantă.' }, s: { obiecte: PLANTA } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Există viață și pe alte planete?', s: { obiecte: [{ k: 'marte', e: '🔴', l: 'Marte', x: 200, y: 160, m: 100 }, { k: 'luna', e: '🌕', l: 'Luna', x: 430, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Încă nu știm. Până acum, Pământul este singurul loc unde știm sigur că există viață.', s: { obiecte: [{ k: 'glob', e: '🌍', l: 'Pământul', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Cercetătorii caută apă pe alte planete, pentru că acolo unde e apă ar putea fi și viață. Pe Marte și pe Lună au găsit gheață.', s: { obiecte: [{ k: 'marte', e: '🔴', l: 'Marte', x: 200, y: 160, m: 100 }, { k: 'luna', e: '🌕', l: 'Luna', x: 430, y: 160, m: 100 }, { k: 'gheata', e: '🧊', x: 312, y: 300, m: 60 }] } },
  { c: 'B', q: { text: 'De ce caută cercetătorii apă pe alte planete?', var: ['unde e apă, poate fi viață', 'apa e colorată', 'apa face lumină'], corect: 'unde e apă, poate fi viață', bine: 'Bravo! Fără apă nu există viață, așa că apa e primul semn căutat.', rau: 'Apa nu e colorată și nu face lumină. O căutăm pentru că fără apă nu poate exista viață.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce îi trebuie vieții!', s: { obiecte: [], card: { titlu: '⭐ Ce îi trebuie vieții', randuri: ['Apă, aer, lumină, hrană și căldură potrivită.', 'Viețuitoarele se potrivesc locului unde trăiesc.', 'Din sămânță crește o plantă cu flori și fructe.', 'Pe alte planete, cercetătorii caută apă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Viața are nevoie de apă, aer, lumină, hrană și căldură potrivită. Fără apă, nimic nu trăiește.' });
  return [
    e('Fără ce nu poate trăi nicio viețuitoare?', 'fără apă', ['fără jucării', 'fără muzică']),
    e('Plantele au nevoie de lumină ca să...', 'își facă hrana', ['doarmă', 'cânte']),
    e('Ce animal trăiește la Polul Nord?', 'ursul polar', ['cămila', 'papagalul']),
    e('Peștii respiră cu ajutorul...', 'branhiilor', ['aripilor', 'coarnelor']),
    e('Din ou iese...', 'un pui', ['o floare', 'o sămânță']),
    e('Ce se află în fruct?', 'semințe', ['ouă', 'pene']),
    e('Pe ce planetă știm sigur că există viață?', 'pe Pământ', ['pe Marte', 'pe Lună']),
    e('Ce au găsit cercetătorii pe Marte și pe Lună?', 'gheață', ['păduri', 'pești']),
    e('Fasolea pusă în vată uscată...', 'nu încolțește', ['crește repede', 'face flori']),
  ];
}
