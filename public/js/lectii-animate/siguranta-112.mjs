// Siguranță și prim ajutor, clasa a II-a: Situații de urgență – numărul 112. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'siguranta-112', titlu: 'Urgențe: sun la 112', icon: '🚑', clasa: 2, materie: 'siguranta', mascota: 'trusi', catalog: '2-siguranta-urgente', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Ce e o urgență', 'Cum sun', 'Regula'];

const NR = { k: 'nr', w: '112', box: true, bg: '#e53935', c: '#fff', x: 312, y: 110, m: 70 };
const AJUTOR = rand([['pompieri', '🚒', 'pompierii'], ['ambulanta', '🚑', 'ambulanța'], ['politia', '🚓', 'poliția']], 290, { m: 72 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi învățăm ce facem într-o situație de urgență.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă o urgență?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O urgență este o situație gravă, când cineva are nevoie de ajutor imediat: un incendiu, un accident sau un om care și-a pierdut cunoștința.', s: { obiecte: rand([['foc', '🔥', 'incendiu'], ['accident', '💥', 'accident'], ['rau', '🤕', 'cineva rănit']], 140, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Atunci sunăm la 112, numărul unic pentru urgențe. Te ajută pompierii, ambulanța și poliția.', s: { obiecte: [NR, ...AJUTOR] } },
  { c: 'B', q: { text: 'La ce număr suni când este o urgență?', rostit: 'La ce număr suni când este o urgență?', var: ['112', '111', '911'], corect: '112', bine: 'Corect! Numărul de urgență este 112.', rau: 'În România, numărul de urgență este 112.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este o urgență?', var: ['o casă ia foc', 'mi s-a rupt creionul', 'mi-e foame'], corect: 'o casă ia foc', bine: 'Da! Un incendiu este o urgență.', rau: 'Un incendiu este o urgență. Un creion rupt nu este.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când suni, păstrezi calmul și spui clar: cine ești, ce s-a întâmplat și unde ești, adică adresa.', s: { obiecte: [{ k: 'tel', e: '📞', x: 312, y: 100, m: 90 }], creta: ['cine sunt', 'ce s-a întâmplat', 'unde sunt (adresa)'], cretaY: 200 } },
  { c: 'C', poza: 'gandeste', t: 'Deci trebuie să-mi știu adresa pe de rost!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Învaț-o cu părinții. Și nu închide telefonul până nu îți spune operatorul.' },
  { c: 'B', poza: 'arata', t: 'Atenție: la 112 nu sunăm niciodată în glumă. Linia trebuie să fie liberă pentru cei care chiar au nevoie.', s: { creta: [], obiecte: [{ k: 'gluma', e: '🤡', x: 312, y: 150, m: 110, tai: true }] } },
  { c: 'B', q: { text: 'Ce spui operatorului de la 112?', var: ['ce s-a întâmplat și unde', 'o glumă', 'nimic, închid'], corect: 'ce s-a întâmplat și unde', bine: 'Bravo! Spui ce s-a întâmplat și unde ești.', rau: 'Îi spui operatorului ce s-a întâmplat și unde ești.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: 112 te poate ajuta să salvezi o viață!', s: { obiecte: [], card: { titlu: '⭐ Urgențe – 112', randuri: ['Sun la 112 doar la urgențe adevărate', 'Spun: cine sunt, ce s-a întâmplat, unde', 'Rămân calm și nu închid primul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: '112 – pentru urgențe: incendiu, accident, cineva rănit grav.' });
  return [
    e('Numărul unic de urgență este...', '112', ['123', '100']),
    e('Vezi fum ieșind dintr-o casă. Ce faci?', 'sun la 112', ['mă uit', 'intru în casă']),
    e('E bine să suni la 112 în glumă?', 'nu, niciodată', ['da', 'uneori']),
    e('Ce trebuie să știi pe de rost?', 'adresa mea', ['numele vecinului', 'culoarea mașinii']),
    e('Cine vine cu ambulanța?', 'medicii', ['pompierii', 'poștașul']),
    e('Cine stinge incendiile?', 'pompierii', ['polițiștii', 'medicii']),
  ];
}
