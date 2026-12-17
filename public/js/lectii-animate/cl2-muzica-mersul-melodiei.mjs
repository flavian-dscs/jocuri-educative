// Muzică și mișcare, clasa a II-a: Mersul melodiei: desenăm drumul sunetelor (urcă, coboară, stă pe loc),
// pas mic (treaptă cu treaptă) sau salt; drumul în formă de deal; desenăm melodia în aer, cu mâna. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-mersul-melodiei', titlu: 'Mersul melodiei: urcă, coboară, sare', icon: '📈', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-inalt-jos-mersul-melodiei'] };
export const CAPITOLE = ['Pornim', 'Drumul melodiei', 'Pas sau salt', 'Desenăm cu mâna', 'Regula'];

// Cinci sunete, ca puncte pe tablă: cu cât e mai sus punctul, cu atât e mai înalt sunetul.
const drum = (ys, alt = {}) => ys.map((y, i) => ({ k: `n${i}`, e: '🔵', m: 44, x: 104 + i * 104, y, ...alt }));
const eticheta = (k, w, bg = '#fde68a') => ({ k, w, box: true, bg, m: 24, x: 312, y: 370 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Anul trecut am aflat că melodia urcă și coboară. Azi îi desenăm drumul, sunet cu sunet!', s: { obiecte: drum([300, 250, 200, 150, 100]) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare sunet e un punct pe tablă. Cu cât sunetul e mai înalt, cu atât punctul stă mai sus. Punctele, unul după altul, ne arată drumul melodiei.', s: { obiecte: [...drum([300, 250, 200, 150, 100]), eticheta('et', 'urcă ↗')] } },
  { c: 'B', poza: 'arata', t: 'Aici melodia urcă: fiecare sunet e puțin mai înalt decât cel dinainte, ca pașii pe o scară.', s: { obiecte: [...drum([300, 250, 200, 150, 100], { lumina: true }), eticheta('et', 'urcă ↗')] } },
  { c: 'B', q: { text: 'Punctele merg tot mai jos, de la stânga la dreapta. Ce face melodia?', var: ['coboară', 'urcă', 'stă pe loc'], corect: 'coboară', bine: 'Corect! Sunetele sunt tot mai joase, deci melodia coboară.', rau: 'Când punctele merg tot mai jos, sunetele sunt tot mai joase: melodia coboară.' }, s: { obiecte: drum([100, 150, 200, 250, 300]) } },
  { c: 'B', poza: 'arata', t: 'Uneori melodia stă pe loc: cântă același sunet de mai multe ori. Punctele stau atunci pe aceeași linie, ca pe un drum drept.', s: { obiecte: [...drum([200, 200, 200, 200, 200]), eticheta('et', 'stă pe loc →', '#bfdbfe')] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Melodia merge mereu treaptă cu treaptă?' },
  { c: 'B', poza: 'arata', t: 'Nu mereu! Când merge treaptă cu treaptă, face pași mici, între sunete vecine.', s: { obiecte: [...drum([300, 260, 220, 180, 140]), eticheta('et', 'pași mici', '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Dar uneori trece deodată de la un sunet jos la unul mult mai înalt. Atunci face un salt, ca o broscuță care sare peste baltă.', s: { obiecte: [...drum([300, 300, 110, 110, 110]), { k: 'broasca', e: '🐸', m: 56, x: 260, y: 170 }, eticheta('et', 'salt!', '#fecdd3')] } },
  { c: 'B', q: { text: 'Melodia trece deodată de la un sunet foarte jos la unul foarte înalt. Ce face?', var: ['un salt', 'un pas mic', 'stă pe loc'], corect: 'un salt', bine: 'Bravo! Sare peste trepte, ca broscuța.', rau: 'Când trece deodată de jos sus, melodia face un salt.' } },
  { c: 'B', q: { text: 'Melodia cântă de cinci ori același sunet. Cum arată drumul ei pe tablă?', var: ['o linie dreaptă', 'un deal', 'o scară'], corect: 'o linie dreaptă', bine: 'Corect! Același sunet, aceeași înălțime: punctele stau pe o linie.', rau: 'Același sunet stă la aceeași înălțime, deci punctele fac o linie dreaptă.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când cântăm, putem desena drumul melodiei în aer, cu mâna. Mâna urcă, coboară, stă pe loc sau sare, odată cu vocea.', s: { obiecte: [{ k: 'mana', e: '✋', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mâna mea e ca un creion care desenează melodia în aer!' },
  { c: 'B', poza: 'arata', t: 'Privește melodia aceasta: urcă două trepte, apoi coboară la loc. Drumul ei seamănă cu ceva cunoscut.', s: { obiecte: drum([300, 220, 140, 220, 300], { lumina: true }) } },
  { c: 'B', q: { text: 'Punctele urcă, apoi coboară. Ce formă are drumul melodiei?', var: ['un deal', 'o vale', 'o linie dreaptă'], corect: 'un deal', bine: 'Corect! Urcă până sus, apoi coboară, ca un deal.', rau: 'Un drum care urcă și apoi coboară seamănă cu un deal.' } },
  { c: 'B', poza: 'arata', t: 'Multe cântece se termină coborând spre un sunet liniștit, ca și cum melodia s-ar întoarce acasă. Ascultă finalul cântecelor tale preferate!', s: { obiecte: [...drum([140, 180, 220, 260, 300]), { k: 'casa', e: '🏠', m: 56, x: 590, y: 300 }] } },
  { c: 'B', q: { text: 'Cântăm și mâna noastră coboară. Ce face melodia?', var: ['coboară', 'urcă', 'sare în sus'], corect: 'coboară', bine: 'Bravo! Mâna urmează vocea, în jos.', rau: 'Mâna urmează melodia: dacă mâna coboară, melodia coboară.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: melodia urcă, coboară sau stă pe loc. Merge cu pași mici sau face salturi. Drumul ei îl desenăm pe tablă sau în aer.', s: { obiecte: [], card: { titlu: '⭐ Drumul melodiei', randuri: ['Urcă: sunete tot mai înalte', 'Coboară: sunete tot mai joase', 'Stă pe loc: același sunet', 'Pași mici sau salturi mari'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Melodia urcă spre sunete înalte, coboară spre cele joase sau stă pe loc. Merge treaptă cu treaptă sau face salturi.' });
  return [
    e('Punctele de pe tablă merg tot mai sus. Melodia...', null, 'urcă', ['coboară', 'stă pe loc']),
    e('Același sunet cântat de mai multe ori face melodia să...', null, 'stea pe loc', ['urce', 'coboare']),
    e('🐸 Melodia trece deodată de jos sus. Face...', 'Melodia trece deodată de jos sus. Ce face?', 'un salt', ['un pas mic', 'o pauză']),
    e('Treaptă cu treaptă înseamnă...', null, 'pași mici', ['salturi mari', 'tăcere']),
    e('Drumul care urcă, apoi coboară, seamănă cu...', null, 'un deal', ['o vale', 'o linie dreaptă']),
    e('Drumul melodiei îl putem desena în aer cu...', null, 'mâna', ['urechea', 'genunchiul']),
  ];
}
