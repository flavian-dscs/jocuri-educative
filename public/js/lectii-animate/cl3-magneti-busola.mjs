// Științe ale naturii, clasa a III-a: Magneții (forme, câmpul magnetic văzut cu pilitură de fier, magnetizarea unui ac), busola (construim una, punctele cardinale) și utilizările magneților. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-magneti-busola', titlu: 'Magneții și busola', icon: '🧭', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-magneti-busola'] };
export const CAPITOLE = ['Pornim', 'Câmpul magnetic', 'Magnet și busolă', 'La ce folosesc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
// un magnet bară: polul nord roșu, polul sud albastru
const pol = (k, w, x, y, m = 30) => ({ k, w, box: true, m, x, y, bg: w === 'N' ? '#fca5a5' : '#93c5fd' });
const bara = (k, x, y, m = 30) => [pol(k + 'n', 'N', x - 30, y, m), pol(k + 's', 'S', x + 30, y, m)];
const ROZA = [
  { k: 'bus', e: '🧭', x: 312, y: 190, m: 120 },
  et('pn', 'N', 312, 70, '#fca5a5', 30), et('ps', 'S', 312, 315, '#93c5fd', 30),
  et('pe', 'E', 470, 190, '#e5e7eb', 30), et('pv', 'V', 154, 190, '#e5e7eb', 30),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că magnetul atrage fierul și că are doi poli. Azi facem un pas mai departe: construim un magnet și chiar o busolă.' },
  { c: 'C', poza: 'bucuros', t: 'Se poate face un magnet acasă? Abia aștept!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Magneții au forme diferite: bară, potcoavă sau inel. Oricare ar fi forma, fiecare magnet are un pol nord și un pol sud.', s: { obiecte: [...bara('b', 140, 150), { k: 'pot', e: '🧲', x: 330, y: 150, m: 90 }, { k: 'in', w: '◯', x: 500, y: 150, m: 80, c: '#64748b' }, et('l1', 'bară', 140, 260), et('l2', 'potcoavă', 330, 260), et('l3', 'inel', 500, 260)] } },
  { c: 'B', poza: 'arata', t: 'Uite un experiment frumos. Punem o foaie peste un magnet și presărăm pe ea pilitură de fier, adică bucățele foarte mici de fier. Ele se așază în linii curbe, de la un pol la celălalt.', s: { obiecte: [...bara('b', 312, 190, 34), { k: 'c1', w: '⌒⌒⌒⌒⌒', x: 312, y: 120, m: 44, c: '#475569' }, { k: 'c2', w: '⌣⌣⌣⌣⌣', x: 312, y: 260, m: 44, c: '#475569' }, et('cm', 'câmpul magnetic', 312, 345, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Liniile ne arată câmpul magnetic: locul din jurul magnetului unde se simte puterea lui. Liniile sunt cele mai dese la poli, acolo unde magnetul atrage cel mai tare. Iar dacă rupi un magnet în două, obții doi magneți mai mici, fiecare cu pol nord și pol sud.', s: { obiecte: [...bara('x', 200, 190), ...bara('y', 424, 190), et('rp', 'un magnet rupt = doi magneți', 312, 300, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Rupem un magnet bară în două. Ce obținem?', var: ['doi magneți mai mici', 'doar un pol nord', 'două bucăți nemagnetice'], corect: 'doi magneți mai mici', bine: 'Bravo! Fiecare bucată devine un magnet întreg, cu pol nord și pol sud.', rau: 'Polii nu se pot despărți. Fiecare bucată devine un magnet mai mic, cu ambii poli.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum construim un magnet, cu ajutorul unui adult. Luăm un ac de cusut și îl frecăm cu un capăt al magnetului, de multe ori, mereu în același sens. Acul devine și el un mic magnet și ridică o agrafă!', s: { obiecte: [{ k: 'ac', e: '🪡', x: 200, y: 150, m: 100 }, { k: 'mg', e: '🧲', x: 360, y: 110, m: 80 }, { k: 'ag', e: '📎', x: 480, y: 200, m: 60 }, et('fr', 'frecăm mereu în același sens', 312, 300, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Și o agrafă lipită de magnet atrage la rândul ei altă agrafă, iar aceea pe următoarea: se formează un lanț. Când îndepărtăm magnetul, lanțul se desface. Agrafele au fost magneți doar pentru puțin timp.', s: { obiecte: [{ k: 'mg', e: '🧲', x: 312, y: 60, m: 80 }, { k: 'a1', e: '📎', x: 312, y: 140, m: 50 }, { k: 'a2', e: '📎', x: 312, y: 200, m: 50 }, { k: 'a3', e: '📎', x: 312, y: 260, m: 50 }, { k: 'a4', e: '📎', x: 312, y: 320, m: 50 }] } },
  { c: 'B', q: { text: 'Cum transformăm un ac de cusut în magnet?', var: ['îl frecăm cu un magnet', 'îl punem în apă', 'îl vopsim'], corect: 'îl frecăm cu un magnet', bine: 'Corect! Frecat mereu în același sens cu un magnet, acul devine magnet.', rau: 'Acul devine magnet dacă îl frecăm cu un magnet, de multe ori, în același sens.' } },
  { c: 'B', poza: 'arata', t: 'Acum busola. Așezăm acul magnetizat pe un dop de plută care plutește într-un castron cu apă. Acul se rotește singur și se oprește pe direcția dintre nord și sud.', s: { obiecte: [{ k: 'cs', e: '🥣', x: 312, y: 170, m: 140 }, { k: 'ac', e: '🪡', x: 312, y: 110, m: 70 }, et('bc', 'busolă făcută de noi', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Acul se rotește pentru că Pământul se poartă ca un magnet uriaș. Busola adevărată are un ac magnetic care se învârte ușor și un cadran cu punctele cardinale: nord, sud, est și vest.', s: { obiecte: ROZA } },
  { c: 'B', poza: 'arata', t: 'Când privești spre nord, în spatele tău este sudul, la dreapta estul, iar la stânga vestul. Așa se orientează marinarii, piloții și drumeții.', s: { obiecte: ROZA.map((o) => (o.k === 'pn' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Privești spre nord. Ce punct cardinal ai la dreapta?', var: ['estul', 'vestul', 'sudul'], corect: 'estul', bine: 'Bravo! Cu fața spre nord, la dreapta este estul, iar la stânga vestul.', rau: 'Cu fața spre nord: la dreapta este estul, la stânga vestul, în spate sudul.' }, s: { obiecte: ROZA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Magneții ne ajută zilnic. Ușa frigiderului are o garnitură cu magnet care o ține închisă. Multe genți și penare se închid cu magneți. În difuzoare și în căști, un magnet ne ajută să auzim sunetul.', s: { obiecte: rand([['u1', '🚪', 'ușa frigiderului'], ['u2', '👜', 'geanta'], ['u3', '🎧', 'căștile']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La centrele de reciclare, macarale cu magneți uriași ridică fierul vechi și îl separă de alte deșeuri. Acești magneți funcționează doar cât trece curentul electric prin ei. Se numesc electromagneți.', s: { obiecte: [{ k: 'mc', e: '🏗️', x: 230, y: 150, m: 120 }, { k: 'fv', e: '🔩', x: 420, y: 200, m: 70 }, et('em', 'electromagnetul', 312, 310, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Cum separăm la reciclare cutiile de fier de cele de aluminiu?', var: ['cu un magnet', 'cu apă', 'cu o pensulă'], corect: 'cu un magnet', bine: 'Bravo! Magnetul ridică doar cutiile de fier, iar cele de aluminiu rămân pe loc.', rau: 'Magnetul atrage fierul, dar nu și aluminiul. Așa le separăm.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pot face o busolă cu un ac magnetizat, un dop și un castron cu apă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit azi despre magneți.', s: { obiecte: [], card: { titlu: '⭐ Magneții și busola', randuri: ['Orice magnet are pol nord și pol sud.', 'Câmpul magnetic e cel mai puternic la poli.', 'Un ac frecat cu magnetul devine magnet.', 'Acul busolei arată nordul.', 'Folosim magneți la frigider, la căști, la reciclare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Magnetul are doi poli. Acul busolei arată nordul. Un ac frecat cu magnetul devine magnet.' });
  return [
    e('Unde atrage cel mai tare un magnet?', null, 'la poli', ['la mijloc', 'peste tot la fel']),
    e('Ce ne arată pilitura de fier în jurul unui magnet?', null, 'câmpul magnetic', ['curentul electric', 'gravitația']),
    e('Spre ce punct cardinal arată acul busolei?', null, 'nord', ['est', 'vest']),
    e('Privești spre nord. Ce ai în spate?', null, 'sudul', ['estul', 'vestul']),
    e('Cum se numește magnetul care funcționează cu curent electric?', null, 'electromagnet', ['magnet potcoavă', 'busolă']),
    e('Luăm magnetul de la lanțul de agrafe. Agrafele:', null, 'se desfac', ['rămân lipite', 'se topesc']),
  ];
}
