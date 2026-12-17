// Arte vizuale și abilități practice, clasa pregătitoare: Amprentare, ștampilare și tamponare. Profesor: Penso.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-amprente', titlu: 'Amprente și ștampile', icon: '🍂', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-amprentare-stampilare'] };
export const CAPITOLE = ['Pornim', 'Amprenta', 'Ștampila', 'Tamponarea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi pictăm fără pensulă. Folosim frunze, fructe și legume!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Amprenta e urma lăsată de un obiect. Ungem o frunză cu culoare și o apăsăm pe foaie. Rămân toate nervurile ei!', s: { obiecte: [{ k: 'd', e: '🍁', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și mâna lasă amprentă. Din palma cu degetele desfăcute iese un copac, un arici sau un curcan.', s: { obiecte: rand([['palma', '🖐️'], ['arici', '🦔']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce lasă frunza unsă cu culoare pe foaie?', var: ['o amprentă', 'o gaură', 'nimic'], corect: 'o amprentă', bine: 'Corect! Urma frunzei este amprenta ei.', rau: 'Frunza lasă pe foaie urma ei: amprenta.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ștampila o facem dintr-un cartof tăiat sau dintr-un măr tăiat în două. Un adult taie, iar noi ștampilăm.', s: { obiecte: rand([['cartof', '🥔'], ['mar', '🍎']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mărul tăiat face o steluță în mijloc!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și ardeiul tăiat face o floare, iar țelina face un trandafir.' },
  { c: 'B', q: { text: 'Cine taie cartoful pentru ștampilă?', var: ['un adult', 'eu, cu cuțitul mare', 'nimeni'], corect: 'un adult', bine: 'Bravo! Cuțitul e treaba celor mari.', rau: 'Cartoful îl taie un adult, ca să nu ne rănim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Tamponarea: înmuiem un burete sau un ghemotoc de hârtie în culoare și atingem ușor foaia. Ies nori pufoși și coroane de copaci.', s: { obiecte: rand([['burete', '🧽'], ['nor', '☁️']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cu ce tamponăm ca să facem nori pufoși?', var: ['cu un burete', 'cu o riglă', 'cu un creion'], corect: 'cu un burete', bine: 'Corect! Buretele lasă o urmă pufoasă.', rau: 'Tamponăm cu un burete.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: frunzele, fructele, legumele și buretele pot fi pensule!', s: { obiecte: [], card: { titlu: '⭐ Fără pensulă', randuri: ['Amprenta: frunza, palma', 'Ștampila: cartof, măr', 'Tamponarea: buretele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Amprenta e urma lăsată de frunză sau de palmă. Ștampila o facem din cartof sau măr. Tamponăm cu buretele.' });
  return [
    e('🍎 Mărul tăiat în două, ștampilat, arată în mijloc o...', 'Mărul tăiat în două, ștampilat, ce arată în mijloc?', 'steluță', ['mașină', 'pisică']),
    e('🖐️ Din amprenta palmei putem face un...', 'Din amprenta palmei ce putem face?', 'copac', ['televizor', 'tren']),
    e('🧽 Buretele cu culoare îl folosim la...', 'La ce folosim buretele cu culoare?', 'tamponare', ['scris', 'tăiat']),
    e('Ce rămâne pe foaie din frunza unsă cu culoare?', null, 'nervurile', ['rădăcina', 'tulpina']),
    e('🥔 Ștampila din cartof o taie...', 'Cine taie ștampila din cartof?', 'un adult', ['copilul singur', 'pisica']),
  ];
}
