// Matematică și explorarea mediului, clasa pregătitoare: Forme de energie – electricitatea; aparate electrice și reguli de siguranță. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-electricitatea', titlu: 'Aparate cu electricitate și reguli de siguranță', icon: '💡', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-electricitatea'] };
export const CAPITOLE = ['Pornim', 'Aparatele', 'Siguranța', 'Economisim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce aparate merg cu electricitate și cum le folosim fără pericol.' },
  { c: 'C', poza: 'bucuros', t: 'Becul din camera mea merge cu electricitate!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa este! Multe aparate funcționează cu electricitate: becul, televizorul, calculatorul, frigiderul, aspiratorul.', s: { obiecte: rand([['a1', '💡', 'becul'], ['a2', '📺', 'televizorul'], ['a3', '💻', 'calculatorul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unele aparate primesc electricitatea din priză, prin cablu. Altele au baterii, ca lanterna sau telecomanda.', s: { obiecte: rand([['b1', '🔌', 'din priză'], ['b2', '🔋', 'baterie'], ['b3', '🔦', 'lanterna']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce merge cu electricitate?', var: ['💡 becul', '🪑 scaunul', '📚 cartea'], corect: '💡 becul', bine: 'Bravo! Becul se aprinde cu electricitate.', rau: 'Scaunul și cartea nu au nevoie de electricitate. Becul are.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Electricitatea ne ajută, dar poate fi periculoasă. Nu băgăm nimic în priză, nu atingem aparatele cu mâinile ude și nu tragem de cabluri.', s: { obiecte: [{ k: 'p', e: '🔌', x: 160, y: 140, m: 80 }, { k: 'x1', e: '🚫', x: 160, y: 140, m: 110 }, { k: 'u', e: '💧', x: 312, y: 140, m: 70 }, { k: 'x2', e: '🚫', x: 312, y: 140, m: 110 }, { k: 'k', e: '🧶', x: 464, y: 140, m: 70 }, { k: 'x3', e: '🚫', x: 464, y: 140, m: 110 }] } },
  { c: 'B', q: { text: 'Ce este periculos?', var: ['să bagi un obiect în priză', 'să citești o carte', 'să te joci cu mingea afară'], corect: 'să bagi un obiect în priză', bine: 'Corect! În priză nu băgăm niciodată nimic.', rau: 'Priza este periculoasă: nu băgăm nimic în ea.' } },
  { c: 'B', q: { text: 'Vezi un cablu rupt. Ce faci?', var: ['nu-l ating și chem un adult', 'îl ating să văd ce e', 'trag tare de el'], corect: 'nu-l ating și chem un adult', bine: 'Bravo! Un adult va rezolva problema în siguranță.', rau: 'Cablul rupt e periculos: nu-l atingem și chemăm un adult.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Stingem lumina când ieșim din cameră și oprim televizorul când nu ne uităm la el. Așa economisim energia.', s: { obiecte: rand([['e1', '💡', 'stingem lumina'], ['e2', '📺', 'oprim televizorul']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu sting lumina când ies din cameră!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: electricitatea ne ajută, dar o folosim cu grijă.', s: { obiecte: [], card: { titlu: '⭐ Electricitatea', randuri: ['Aparate: bec, televizor, frigider', 'Nu băgăm nimic în priză!', 'Nu atingem aparatele cu mâinile ude.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Electricitatea vine din priză sau din baterii. Nu ne jucăm cu ea!' });
  return [
    e('Cu ce merge lanterna?', 'cu baterii', ['cu apă', 'cu nisip']),
    e('Ce nu facem niciodată?', 'băgăm obiecte în priză', ['stingem lumina', 'citim o carte']),
    e('Cum atingem aparatele electrice?', 'cu mâinile uscate', ['cu mâinile ude']),
    e('Ce aparat ține mâncarea rece?', 'frigiderul', ['becul', 'televizorul']),
    e('Când ieșim din cameră, lumina:', 'o stingem', ['o lăsăm aprinsă']),
    e('Ce nu merge cu electricitate?', '🚲 bicicleta', ['💡 becul', '📺 televizorul']),
  ];
}
