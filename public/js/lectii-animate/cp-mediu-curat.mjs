// Matematică și explorarea mediului, clasa pregătitoare: Grija pentru un mediu curat și prietenos în clasă și acasă (3.2). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-mediu-curat', titlu: 'Un mediu curat: grija pentru clasă și casă', icon: '♻️', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-mediu-curat'] };
export const CAPITOLE = ['Pornim', 'În clasă', 'Sortăm gunoiul', 'Acasă', 'Regula'];

const COSURI = [['h', '📰', 'hârtie', '#93c5fd', 140], ['p', '🧴', 'plastic, metal', '#fde047', 312], ['s', '🍾', 'sticlă', '#86efac', 484]].flatMap(([k, e, w, bg, x]) => [{ k: k + 'e', e, x, y: 110, m: 70 }, { k: k + 'c', w: '🗑️ ' + w, box: true, m: 22, x, y: 220, bg }]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm cum păstrăm curate clasa și casa noastră.' },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi strâng jucăriile după joacă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Foarte bine! Într-o clasă curată ne simțim bine. Aruncăm hârtiile la coș, ne aranjăm banca și udăm florile.', s: { obiecte: rand([['c1', '🗑️', 'la coș'], ['c2', '📚', 'banca aranjată'], ['c3', '🪴', 'udăm florile']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Unde aruncăm o hârtie?', var: ['la coșul de gunoi', 'pe jos', 'sub bancă'], corect: 'la coșul de gunoi', bine: 'Bravo! Hârtiile merg la coș.', rau: 'Hârtiile nu se aruncă pe jos: le punem la coș.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Gunoaiele le sortăm: hârtia la coșul albastru, plasticul și metalul la coșul galben, sticla la coșul verde. Așa pot fi refolosite.', s: { obiecte: COSURI } },
  { c: 'B', q: { text: '🧴 O sticlă de plastic o punem la coșul:', rostit: 'O sticlă de plastic o punem la ce coș?', var: ['galben', 'albastru', 'verde'], corect: 'galben', bine: 'Corect! Plasticul merge la coșul galben.', rau: 'Plasticul și metalul merg la coșul galben.' } },
  { c: 'B', q: { text: '📰 Un ziar vechi îl punem la coșul:', rostit: 'Un ziar vechi îl punem la ce coș?', var: ['albastru', 'galben', 'verde'], corect: 'albastru', bine: 'Bravo! Hârtia merge la coșul albastru.', rau: 'Hârtia și cartonul merg la coșul albastru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și acasă ajutăm: ne strângem jucăriile, ne facem patul și nu risipim apa.', s: { obiecte: rand([['a1', '🧸', 'jucăriile strânse'], ['a2', '🛏️', 'patul făcut'], ['a3', '🚰', 'apă economisită']], 150, { m: 84 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îi ajut pe părinți să ude florile!' },
  { c: 'B', q: { text: 'Ce facem după ce ne jucăm?', var: ['strângem jucăriile', 'lăsăm totul pe jos', 'ascundem jucăriile sub pat'], corect: 'strângem jucăriile', bine: 'Bravo! Fiecare jucărie la locul ei.', rau: 'După joacă strângem jucăriile și le punem la locul lor.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un mediu curat începe cu fiecare dintre noi.', s: { obiecte: [], card: { titlu: '⭐ Un mediu curat', randuri: ['Hârtiile la coș, nu pe jos.', 'Albastru: hârtie. Galben: plastic. Verde: sticlă.', 'Strângem după noi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Coșul albastru: hârtie. Galben: plastic și metal. Verde: sticlă.' });
  return [
    e('Unde punem coaja de banană?', 'la coșul de gunoi', ['pe jos', 'în bancă']),
    e('Un borcan de sticlă merge la coșul:', 'verde', ['albastru', 'galben']),
    e('O cutie de carton merge la coșul:', 'albastru', ['verde', 'galben']),
    e('Cine are grijă de curățenia clasei?', 'toți copiii', ['doar doamna învățătoare', 'nimeni']),
    e('Ce facem cu florile din clasă?', 'le udăm', ['le rupem', 'le uităm']),
    e('O doză de suc, din metal, merge la coșul:', 'galben', ['verde', 'albastru']),
  ];
}
