// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Acompaniem cântecul cu jucării muzicale. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-jucarii', titlu: 'Acompaniem cântecul cu jucării muzicale', icon: '🥁', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-jucarii-muzicale'] };
export const CAPITOLE = ['Pornim', 'Jucăriile muzicale', 'Acompaniamentul', 'Facem o jucărie', 'Regula'];

const JUCARII = rand([['toba', '🥁', 'toba mică'], ['clopotei', '🔔', 'clopoțeii'], ['lemne', '🪵', 'bețișoarele'], ['maracas', '🪇', 'maracasul']], 150, { m: 86 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi cântăm un cântec și îl însoțim cu jucării muzicale.', s: { obiecte: [{ k: 'note', e: '🎶', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt jucăriile muzicale?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt instrumente mici, pentru copii: toba mică, clopoțeii, bețișoarele de lemn și maracasul.', s: { obiecte: JUCARII } },
  { c: 'B', poza: 'arata', t: 'Toba face bum. Clopoțeii fac cling-cling. Bețișoarele fac toc-toc. Maracasul face șșș-șșș când îl scuturăm.', s: { obiecte: cu(JUCARII, ['toba', 'clopotei', 'lemne', 'maracas'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce jucărie face cling-cling?', var: ['clopoțeii', 'toba', 'bețișoarele'], corect: 'clopoțeii', bine: 'Corect! Clopoțeii fac cling-cling.', rau: 'Cling-cling fac clopoțeii. Toba face bum.' }, s: { obiecte: cu(JUCARII, 'clopotei', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când cântăm cu vocea și, în același timp, sună și instrumentele, facem un acompaniament. Instrumentele însoțesc cântecul, ca niște prieteni.', s: { obiecte: rand([['voce', '🎤', 'vocea'], ['plus', '➕'], ['jucarii', '🥁', 'jucăriile']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Uneori cânt eu la pian, iar voi cântați cu vocea. Alteori voi cântați cu vocea și bateți ușor din jucării.', s: { obiecte: rand([['pian', '🎹', 'Noti'], ['copii', '🧒', 'voi']], 150, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau clopoțeii! Cling-cling pe fiecare bătaie.' },
  { c: 'B', poza: 'arata', t: 'Regulile acompaniamentului: pornim la semn, batem pe ritm și ne oprim când se termină cântecul. Jucăriile sună mai încet decât vocea, ca să se audă cuvintele.', s: { obiecte: [{ k: 'semn', e: '✋', l: 'la semn', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Când pornim acompaniamentul?', var: ['la semn', 'când vrem', 'după cântec'], corect: 'la semn', bine: 'Bravo! Pornim toți la semn.', rau: 'Pornim acompaniamentul la semn, toți odată.' } },
  { c: 'B', q: { text: 'Cum sună jucăriile față de voce?', var: ['mai încet', 'mult mai tare', 'deloc'], corect: 'mai încet', bine: 'Corect! Așa se aud cuvintele cântecului.', rau: 'Jucăriile sună mai încet, ca să se audă vocea.' } },
  { c: 'B', q: { text: 'Ce facem când se termină cântecul?', var: ['ne oprim', 'mai batem puțin', 'strigăm'], corect: 'ne oprim', bine: 'Bravo! Ne oprim toți odată.', rau: 'Când se termină cântecul, ne oprim și noi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Poți face acasă o jucărie muzicală: un borcănel de plastic cu puțin orez sau câteva grăunțe. Un adult închide bine capacul.', s: { obiecte: rand([['borcan', '🫙', 'borcănel'], ['orez', '🍚', 'orez']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Îl scuturi și face șșș-șșș, ca un maracas. Acum ai un instrument al tău, pentru acompaniament!' },
  { c: 'B', q: { text: 'Cine închide bine capacul jucăriei?', var: ['un adult', 'nimeni', 'pisica'], corect: 'un adult', bine: 'Corect! Un adult ne ajută să fie sigur.', rau: 'Un adult închide bine capacul, ca orezul să nu se împrăștie.' } },
  { c: 'B', poza: 'bucuros', t: 'După ce cântăm, punem jucăriile muzicale la loc, cu grijă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: jucăriile muzicale însoțesc cântecul. Pornim la semn, batem pe ritm, mai încet decât vocea.', s: { obiecte: [], card: { titlu: '⭐ Acompaniamentul', randuri: ['Pornesc la semn ✋', 'Bat pe ritm, mai încet decât vocea', 'Mă opresc când se termină cântecul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Jucăriile muzicale însoțesc cântecul: pornim la semn, batem pe ritm, ne oprim la final.' });
  return [
    e('🔔 Clopoțeii fac...', 'Clopoțeii fac...', 'cling-cling', ['bum-bum', 'muuu']),
    e('🥁 Toba face...', 'Toba face...', 'bum', ['cip-cip', 'miau']),
    e('🪵 Bețișoarele de lemn fac...', 'Bețișoarele de lemn fac...', 'toc-toc', ['cling-cling', 'muuu']),
    e('Instrumentele care însoțesc cântecul fac un...', null, 'acompaniament', ['desen', 'joc de fotbal']),
    e('Acompaniamentul îl pornim...', null, 'la semn', ['oricând', 'la final']),
    e('Jucăriile sună față de voce...', null, 'mai încet', ['mai tare', 'deloc']),
    e('🫙 În borcănelul-jucărie punem puțin...', 'În borcănelul-jucărie punem puțin...', 'orez', ['apă', 'nisip ud']),
    e('După ce cântăm, jucăriile le...', null, 'punem la loc', ['aruncăm', 'lăsăm pe jos']),
  ];
}
