// Arte vizuale și abilități practice, clasa a III-a: forme spontane și dirijate. Fuzionarea (ud pe ud),
// curgerea, stropirea, jetul de aer prin pai și sfoara colorată între foi îndoite. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-forme-spontane', titlu: 'Forme spontane și forme dirijate', icon: '💦', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-forme-spontane'] };
export const CAPITOLE = ['Pornim', 'Spontan și dirijat', 'Apa și culoarea', 'Aerul și sfoara', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lăsăm culoarea să se joace pe foaie, apoi o ajutăm noi să devină ceva. Facem forme spontane și forme dirijate.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă spontan?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O formă spontană apare la întâmplare: o pată care se întinde, o picătură care se lățește. O formă dirijată o conducem noi: înclinăm foaia, suflăm sau tragem o sfoară.', s: { obiecte: [{ k: 'sp', w: 'Spontană', l: 'apare la întâmplare', box: true, bg: '#fde68a', m: 28, x: 170, y: 150 }, { k: 'dir', w: 'Dirijată', l: 'o conducem noi', box: true, bg: '#bfdbfe', m: 28, x: 454, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'După ce se usucă, privim pata ca un detectiv. Ce vezi în ea? Un pește, un copac, un dragon? Cu câteva linii o transformăm în ce ne-am imaginat.', s: { obiecte: rand([['pata', '🫧', 'pata'], ['ochi', '🔍', 'privim'], ['peste', '🐠', 'un pește!']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'O pată care se întinde singură pe foaie este o formă...', var: ['spontană', 'dirijată'], corect: 'spontană', bine: 'Corect! A apărut la întâmplare, fără să o conducem.', rau: 'Ce apare la întâmplare este spontan. Dirijată e forma pe care o conducem noi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fuzionarea: udăm foaia cu un burete și picurăm pe ea culori de acuarelă. Culorile se topesc una în alta, cu margini moi, ca norii la apus.', s: { obiecte: rand([['burete', '🧽', 'burete'], ['picatura', '💧', 'apă'], ['nori', '🌅', 'culori topite']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Curgerea: punem sus pe foaie o picătură mare de culoare diluată și înclinăm foaia. Picătura curge și lasă o dâră. Schimbând înclinarea, o trimitem spre stânga sau spre dreapta.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu culorile picurate pe hârtie udă?', var: ['se topesc una în alta', 'rămân tari', 'dispar'], corect: 'se topesc una în alta', bine: 'Bravo! Pe hârtie udă culorile fuzionează, cu margini moi.', rau: 'Pe hârtia udă culorile se întind și se topesc una în alta. Asta este fuzionarea.' } },
  { c: 'B', poza: 'arata', t: 'Stropirea: înmuiem pensula în culoare și o lovim ușor de degetul celeilalte mâini, deasupra foii. Pe hârtie cad stropi de toate mărimile, ca artificiile.', s: { obiecte: [{ k: 'pensula', e: '🖌️', x: 200, y: 150, m: 100 }, { k: 'stropi', e: '🎆', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Atenție la stropire: lucrăm pe o masă acoperită cu ziare, purtăm șorț și ținem pensula jos, aproape de foaie, ca stropii să nu ajungă pe colegi.', s: { obiecte: coloanaCuv([['r1', 'Masa acoperită cu ziare'], ['r2', 'Șorț'], ['r3', 'Pensula aproape de foaie']], 110, {}, 80) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Jetul de aer: punem o picătură de culoare pe foaie și suflăm în ea printr-un pai. Picătura fuge și se ramifică, ca un copac fără frunze.', s: { obiecte: rand([['pai', '🥤', 'pai'], ['copac', '🌳', 'copac suflat']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Prin pai doar suflăm, nu tragem niciodată aerul înapoi. Fiecare copil are paiul lui, iar la sfârșit îl aruncăm.' },
  { c: 'C', poza: 'bucuros', t: 'Am suflat o picătură maro și a ieșit un copac! Pe crengi pun flori roz cu vârful degetului.' },
  { c: 'B', q: { text: 'Cum lucrăm cu paiul la jetul de aer?', var: ['doar suflăm', 'tragem aerul', 'îl dăm colegului'], corect: 'doar suflăm', bine: 'Corect! Suflăm ușor și nu tragem culoarea în gură.', rau: 'Prin pai doar suflăm. Nu tragem aerul și nu împrumutăm paiul.' } },
  { c: 'B', poza: 'arata', t: 'Sfoara colorată: înmuiem o sfoară în culoare și o așezăm încolăcită pe jumătate de foaie, cu un capăt afară. Îndoim foaia, o apăsăm cu palma și tragem ușor sfoara.', s: { obiecte: rand([['sfoara', '🧶', 'sfoară'], ['foaie', '📄', 'foaie îndoită'], ['mana', '✋', 'apăsăm']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când deschidem foaia, găsim o formă ca o floare sau ca un fluture, la fel în ambele părți. Este simetrică, pentru că s-a imprimat pe amândouă jumătățile.', s: { obiecte: [{ k: 'fluture', e: '🦋', x: 312, y: 150, m: 140, lumina: true }] } },
  { c: 'B', q: { text: 'De ce forma făcută cu sfoara e la fel în ambele părți?', var: ['am îndoit foaia', 'am suflat', 'am stropit'], corect: 'am îndoit foaia', bine: 'Bravo! Foaia îndoită a primit culoarea pe amândouă jumătățile.', rau: 'Am îndoit foaia peste sfoară, așa că forma s-a imprimat la fel pe ambele jumătăți.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: lasă întâi culoarea să se joace, apoi ajut-o cu imaginația ta să devină o imagine.', s: { obiecte: [], card: { titlu: '⭐ Forme spontane și dirijate', randuri: ['Spontane: apar la întâmplare · dirijate: le conducem noi', 'Fuzionare: culori pe hârtie udă', 'Curgere: înclinăm foaia · stropire: lovim pensula', 'Jet de aer: suflăm prin pai · sfoara: îndoim și tragem'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spontan înseamnă la întâmplare, dirijat înseamnă condus de noi. Fuzionare, curgere, stropire, jet de aer și sfoară sunt tehnici ale petei.' });
  return [
    e('O formă apărută la întâmplare este...', null, 'spontană', ['dirijată']),
    e('Culorile puse pe hârtie udă se topesc. Tehnica se numește...', null, 'fuzionare', ['stropire', 'tăiere']),
    e('Ca să curgă picătura de culoare, noi...', null, 'înclinăm foaia', ['o înghețăm', 'o tăiem']),
    e('La jetul de aer, prin pai...', null, 'suflăm', ['tragem aerul', 'bem culoarea']),
    e('Forma făcută cu sfoara între foile îndoite este...', null, 'simetrică', ['ruptă', 'invizibilă']),
    e('Când stropim cu pensula, o ținem...', null, 'aproape de foaie', ['spre colegi', 'lângă tavan']),
  ];
}
