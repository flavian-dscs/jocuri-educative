// Arte vizuale și abilități practice, clasa pregătitoare: Linii, puncte, culori și forme în jurul nostru. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-linii-forme', titlu: 'Linii, puncte, culori și forme', icon: '🔺', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-linia-punctul-culoarea-in-jur'] };
export const CAPITOLE = ['Pornim', 'Punctul și linia', 'Formele', 'Culorile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi suntem detectivi: căutăm puncte, linii, forme și culori în jurul nostru.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Punctul e cel mai mic semn. Îl vedem pe buburuză, pe zar, pe rochia cu buline.', s: { obiecte: rand([['buburuza', '🐞'], ['zar', '🎲']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Linia poate fi dreaptă, ca o rază, sau curbă, ca un val. Poate fi frântă, ca dinții unui fierăstrău.', s: { obiecte: randCuv([['dreapta', '—— dreaptă'], ['curba', '〰️ curbă'], ['franta', '/\\/\\ frântă']], 150) } },
  { c: 'B', q: { text: 'Ce fel de linie are valul mării?', var: ['curbă', 'dreaptă', 'nicio linie'], corect: 'curbă', bine: 'Corect! Valul e o linie curbă.', rau: 'Valul se unduiește, deci e o linie curbă.' }, s: { obiecte: [{ k: 'd', e: '🌊', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Formele sunt peste tot: roata e un cerc, fereastra e un pătrat, acoperișul e un triunghi.', s: { obiecte: rand([['cerc', '⚪', 'cerc'], ['patrat', '🟦', 'pătrat'], ['triunghi', '🔺', 'triunghi']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și felia de pizza e un triunghi!' },
  { c: 'B', q: { text: 'Ce formă are roata bicicletei?', var: ['cerc', 'pătrat', 'triunghi'], corect: 'cerc', bine: 'Bravo! Roata e rotundă, ca un cerc.', rau: 'Roata e rotundă: are forma unui cerc.' }, s: { obiecte: [{ k: 'd', e: '🚲', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și culorile ne înconjoară: cerul albastru, iarba verde, lămâia galbenă, căpșuna roșie.', s: { obiecte: rand([['cer', '🟦'], ['iarba', '🌿'], ['lamaie', '🍋'], ['capsuna', '🍓']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce culoare are lămâia?', var: ['galbenă', 'albastră', 'neagră'], corect: 'galbenă', bine: 'Corect! Lămâia e galbenă.', rau: 'Lămâia coaptă e galbenă.' }, s: { obiecte: [{ k: 'd', e: '🍋', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cu puncte, linii, forme și culori putem desena orice!', s: { obiecte: [], card: { titlu: '⭐ Ce descopăr în jur', randuri: ['Punctul și linia', 'Cercul, pătratul, triunghiul', 'Culorile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Roata e cerc, fereastra e pătrat, acoperișul e triunghi. Valul e o linie curbă.' });
  return [
    e('🏠 Ce formă are acoperișul casei?', 'Ce formă are acoperișul casei?', 'triunghi', ['cerc', 'pătrat']),
    e('🪟 Ce formă are fereastra?', 'Ce formă are fereastra?', 'pătrat', ['cerc', 'triunghi']),
    e('🐞 Ce are buburuza pe spate?', 'Ce are buburuza pe spate?', 'puncte', ['linii', 'pătrate']),
    e('Raza de soare desenată e o linie...', null, 'dreaptă', ['curbă', 'rotundă']),
    e('🌿 Ce culoare are iarba?', 'Ce culoare are iarba?', 'verde', ['roșie', 'mov']),
  ];
}
