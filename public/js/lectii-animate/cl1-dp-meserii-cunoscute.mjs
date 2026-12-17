// Dezvoltare personală, clasa I: Meserii cunoscute – ce fac oamenii, cu ce unelte, unde lucrează (fără stereotipuri de gen). Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-meserii-cunoscute', titlu: 'Meserii: ce fac, cu ce unelte, unde lucrează', icon: '🧑‍🔧', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-meserii-cunoscute'] };
export const CAPITOLE = ['Pornim', 'Ce fac oamenii', 'Uneltele', 'Unde lucrează', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi facem o plimbare prin oraș și cunoaștem meserii: ce fac oamenii, cu ce unelte și unde lucrează.', s: { obiecte: [{ k: 'd', e: '🏙️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mama mea e bucătar la o grădiniță. Gătește pentru mulți copii!', s: { obiecte: [{ k: 'bucatar', e: '👩‍🍳', x: 312, y: 160, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare meserie îi ajută pe ceilalți. Medicul ne îngrijește când suntem bolnavi. Pompierul stinge incendiile. Fermierul cultivă grâul din care se face pâinea.', s: { obiecte: rand([['medic', '🧑‍⚕️', 'medic'], ['pompier', '🧑‍🚒', 'pompier'], ['fermier', '🧑‍🌾', 'fermier']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Cine stinge un incendiu?', var: ['pompierul', 'poștașul', 'croitorul'], corect: 'pompierul', bine: 'Bravo! Pompierii ne apără de foc.', rau: 'Incendiile le sting pompierii.' }, s: { obiecte: [{ k: 'pompier', e: '🧑‍🚒', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Orice meserie o poate face și o femeie, și un bărbat. Doamna Ioana e pilot de avion, iar domnul Radu e educator la grădiniță.', s: { obiecte: rand([['ioana', '👩‍✈️', 'Ioana: pilot'], ['radu', '👨‍🏫', 'Radu: educator']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Poate o fată să ajungă mecanic auto?', var: ['da, sigur', 'nu, niciodată'], corect: 'da, sigur', bine: 'Corect! Orice meserie e pentru cine o învață și o îndrăgește.', rau: 'Da! Fetele și băieții pot alege orice meserie.' }, s: { obiecte: [{ k: 'mecanic', e: '👩‍🔧', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare meserie are uneltele ei. Medicul ascultă inima cu stetoscopul. Constructorul lucrează cu ciocanul. Bucătarul gătește în oală.', s: { obiecte: rand([['steto', '🩺', 'stetoscop'], ['ciocan', '🔨', 'ciocan'], ['oala', '🍲', 'oală']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Al cui este stetoscopul?', var: ['al medicului', 'al brutarului', 'al pilotului'], corect: 'al medicului', bine: 'Da! Cu el, medicul ascultă inima și plămânii.', rau: 'Stetoscopul este unealta medicului.' }, s: { obiecte: [{ k: 'steto', e: '🩺', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Unele unelte sunt mari: tractorul fermierului sau mașina pompierilor. Iar învățătorul și învățătoarea lucrează cu tabla, creta și cărțile.', s: { obiecte: rand([['tractor', '🚜', 'tractor'], ['masina', '🚒', 'mașina pompierilor'], ['carti', '📚', 'cărți']], 160, { m: 100 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Oamenii lucrează în locuri diferite. Medicul la spital, bucătarul la restaurant, fermierul pe câmp, învățătorul la școală.', s: { obiecte: rand([['spital', '🏥', 'spital'], ['restaurant', '🍽️', 'restaurant'], ['camp', '🌾', 'câmp'], ['scoala', '🏫', 'școală']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Unde lucrează fermierul?', var: ['pe câmp', 'la spital', 'în avion'], corect: 'pe câmp', bine: 'Corect! Pe câmp cultivă plantele.', rau: 'Fermierul lucrează pe câmp și la fermă.' }, s: { obiecte: [{ k: 'camp', e: '🌾', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Unde lucrează pilotul?', var: ['în avion', 'în bucătărie', 'pe șantier'], corect: 'în avion', bine: 'Bravo! Pilotul conduce avionul.', rau: 'Pilotul lucrează în avion.' }, s: { obiecte: [{ k: 'avion', e: '✈️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu încă nu știu ce vreau să fac când cresc mare.' },
  { c: 'B', poza: 'bucuros', t: 'E perfect așa! Ai mult timp să descoperi ce îți place. Tot ce înveți acum te ajută mai târziu, în orice meserie.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare meserie e importantă și îi ajută pe ceilalți.', s: { obiecte: [], card: { titlu: '⭐ Meseriile', randuri: ['🛠️ Fiecare meserie are unelte', '🏥 Fiecare are un loc de muncă', '🤝 Orice meserie: și femei, și bărbați'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare meserie are uneltele ei și un loc de muncă. Orice meserie o pot face și femeile, și bărbații.' });
  return [
    e('🔨 Cine lucrează cu ciocanul?', 'Cine lucrează cu ciocanul?', 'constructorul', ['pilotul', 'medicul']),
    e('🏥 Cine lucrează la spital?', 'Cine lucrează la spital?', 'medicul', ['fermierul', 'pompierul']),
    e('🚜 Al cui este tractorul?', 'Al cui este tractorul?', 'al fermierului', ['al bucătarului', 'al croitorului']),
    e('Unde lucrează învățătoarea?', null, 'la școală', ['la spital', 'pe câmp']),
    e('Cine poate fi pompier?', null, 'și femei, și bărbați', ['doar bărbații', 'nimeni']),
    e('Bucătarul gătește în...', null, 'oală', ['ghiozdan', 'tractor']),
  ];
}
