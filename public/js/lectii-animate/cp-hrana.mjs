// Matematică și explorarea mediului, clasa pregătitoare: Hrana ca sursă de energie; importanța hranei pentru creștere; igiena alimentației. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-hrana', titlu: 'Hrana ne dă energie: mâncăm sănătos', icon: '🥕', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-hrana-sanatoasa'] };
export const CAPITOLE = ['Pornim', 'De ce mâncăm', 'Ce e sănătos', 'Curat la masă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce mâncăm și ce hrană ne ajută să creștem mari și sănătoși.' },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi plac fructele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hrana ne dă energie, așa cum benzina îi dă putere unei mașini. Cu ea creștem, ne jucăm și învățăm.', s: { obiecte: rand([['h1', '🍎', 'hrana'], ['h2', '⚡', 'energie'], ['h3', '🏃', 'ne jucăm']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'De ce avem nevoie de hrană?', var: ['ca să creștem și să avem energie', 'ca să ne fie somn', 'doar ca să ne jucăm cu ea'], corect: 'ca să creștem și să avem energie', bine: 'Bravo! Hrana ne dă energie și ne ajută să creștem.', rau: 'Mâncăm ca să creștem și să avem energie.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fructele, legumele, laptele, pâinea și ouăle ne ajută să creștem. Dulciurile le mâncăm rar și puțin.', s: { obiecte: [...rand([['a1', '🍎'], ['a2', '🥕'], ['a3', '🥛'], ['a4', '🍞'], ['a5', '🥚']], 110, { m: 64 }), { k: 'b1', e: '🍬', x: 270, y: 250, m: 44 }, { k: 'b2', e: '🍭', x: 354, y: 250, m: 44 }, { k: 'b3', w: 'rar', box: true, m: 20, x: 312, y: 320, bg: '#fecaca' }] } },
  { c: 'B', q: { text: 'Ce gustare este mai sănătoasă?', var: ['🍎 un măr', '🍭 o acadea', '🍟 cartofi prăjiți'], corect: '🍎 un măr', bine: 'Corect! Mărul e dulce și sănătos.', rau: 'Fructele sunt cele mai sănătoase gustări: mărul.' } },
  { c: 'B', poza: 'arata', t: 'Când ne este sete, bem apă. Apa ne potolește setea cel mai bine, iar sucurile au mult zahăr.', s: { obiecte: [{ k: 'apa', e: '💧', l: 'apă', x: 200, y: 150, m: 100 }, { k: 'suc', e: '🥤', l: 'suc dulce', x: 424, y: 150, m: 70, tai: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Spălăm fructele și legumele înainte să le mâncăm. Ne spălăm pe mâini înainte de masă și mâncăm încet, mestecând bine.', s: { obiecte: rand([['c1', '🍇', 'spălăm fructele'], ['c2', '🧼', 'mâini curate'], ['c3', '🍽️', 'mâncăm încet']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce facem cu mărul înainte să-l mâncăm?', var: ['îl spălăm', 'îl aruncăm pe jos', 'îl ascundem'], corect: 'îl spălăm', bine: 'Bravo! Fructele se spală mereu înainte de a fi mâncate.', rau: 'Fructele le spălăm întâi, ca să plece praful și microbii.' } },
  { c: 'C', poza: 'bucuros', t: 'Și nu vorbesc cu gura plină!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: hrana sănătoasă ne dă energie, iar mâinile și fructele curate ne feresc de boli.', s: { obiecte: [], card: { titlu: '⭐ Hrana sănătoasă', randuri: ['Hrana ne dă energie.', 'Fructe, legume, lapte, pâine, apă', 'Spălăm fructele și mâinile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Fructele, legumele, laptele și apa ne ajută să creștem. Dulciurile – rar.' });
  return [
    e('Ce ne dă energie?', 'hrana', ['televizorul', 'jucăriile']),
    e('Ce bem când ne este sete?', 'apă', ['suc acidulat', 'cafea']),
    e('Care este o legumă?', '🥕 morcovul', ['🍬 bomboana', '🍰 prăjitura']),
    e('Dulciurile le mâncăm:', 'rar și puțin', ['la fiecare masă', 'în loc de apă']),
    e('Înainte să mâncăm strugurii, îi:', 'spălăm', ['lăsăm pe jos', 'pictăm']),
    e('Ce gustare este sănătoasă?', '🍌 o banană', ['🍫 multă ciocolată', '🍟 cartofi prăjiți']),
  ];
}
