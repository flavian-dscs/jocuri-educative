// Arte vizuale și abilități practice, clasa pregătitoare: Lucrări de artă și meșteșuguri. Profesor: Penso.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-mestesuguri', titlu: 'Lucrări de artă și meșteșuguri', icon: '🏺', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-lucrari-de-arta-mestesuguri'] };
export const CAPITOLE = ['Pornim', 'Artiștii', 'Meșterii', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi vizităm un muzeu din cuvinte. Vedem lucrări de artă și obiecte făcute de meșteri.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pictorul face tablouri cu pensula și culorile. Sculptorul cioplește statui din piatră sau lemn.', s: { obiecte: rand([['tablou', '🖼️', 'tablou'], ['statuie', '🗿', 'statuie']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cine pictează tablouri?', var: ['pictorul', 'brutarul', 'șoferul'], corect: 'pictorul', bine: 'Corect! Pictorul pictează cu pensula.', rau: 'Tablourile le face pictorul.' }, s: { obiecte: [{ k: 'd', e: '🎨', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Un tablou poate arăta un peisaj, adică natura, un portret, adică o persoană, sau o natură statică, cu fructe și flori.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Meșterii populari fac lucruri frumoase și folositoare: olarul face oale din lut, iar țesătoarea face covoare.', s: { obiecte: rand([['oala', '🏺', 'oală'], ['covor', '🧶', 'covor']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Bunica are o ie cusută de mână, cu flori roșii!' },
  { c: 'B', poza: 'bucuros', t: 'Ia e o comoară românească! Ouăle încondeiate de Paște sunt tot un meșteșug.', s: { obiecte: rand([['ie', '👚'], ['ou', '🥚']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Din ce face olarul oalele?', var: ['din lut', 'din hârtie', 'din zăpadă'], corect: 'din lut', bine: 'Bravo! Olarul modelează lutul.', rau: 'Olarul face oale din lut.' }, s: { obiecte: [{ k: 'd', e: '🏺', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: la fiecare lucrare ne întrebăm ce arată, cine a făcut-o și cum a făcut-o.', s: { obiecte: [], card: { titlu: '⭐ Arta din jur', randuri: ['Pictorul: tablouri', 'Sculptorul: statui', 'Meșterii: oale, covoare, ii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pictorul face tablouri, sculptorul face statui, olarul face oale din lut.' });
  return [
    e('🗿 Cine face statui?', 'Cine face statui?', 'sculptorul', ['pictorul', 'olarul']),
    e('Un tablou cu munți și copaci e un...', null, 'peisaj', ['portret', 'covor']),
    e('Un tablou cu chipul unei persoane e un...', null, 'portret', ['peisaj', 'vas']),
    e('🥚 Ce încondeiem de Paște?', 'Ce încondeiem de Paște?', 'ouă', ['mere', 'pietre']),
    e('👚 Cămașa populară cusută cu flori se numește...', 'Cămașa populară cusută cu flori se numește...', 'ie', ['geacă', 'pijama']),
  ];
}
