// Muzică și mișcare, clasa a II-a: Cântăm în colectiv, în grupuri mici și individual; trecem de la un fel la altul în același cântec. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-cantam-in-grup', titlu: 'Toți, câțiva sau unul singur', icon: '👥', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-cantam-in-grup'] };
export const CAPITOLE = ['Pornim', 'Toată clasa', 'Grupul mic', 'Singur', 'Regula'];

const CANTEC = coloanaCuv([['v1', 'Bună dimineața, soare,'], ['v2', 'Bună dimineața, flori!'], ['v3', 'Cântă clasa noastră'], ['v4', 'Cântecul de zori!']], 130, { m: 24 }, 62);
const PLAN = coloanaCuv([['p1', 'Strofa 1: toată clasa'], ['p2', 'Strofa 2: un grup mic'], ['p3', 'Strofa 3: un singur copil'], ['p4', 'Finalul: din nou toți']], 100, { m: 24 }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. În clasa întâi ai cântat în cor și ai încercat să fii solist. Azi învățăm să trecem, în același cântec, de la toată clasa la un grup mic și apoi la o singură voce.' },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă e același cântec, de ce sună altfel?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că se schimbă câte voci cântă. Multe voci sună plin și puternic, o singură voce sună limpede și delicat. Hai să le încercăm pe rând!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când cântă toată clasa, spunem că cântăm în colectiv. Toate vocile se adună într-una singură, mare. Nimeni nu strigă peste ceilalți.', s: { obiecte: [...rand([['c1', '👧'], ['c2', '👦'], ['c3', '🧒'], ['c4', '👧'], ['c5', '👦'], ['c6', '🧒']], 140, { m: 70 }), { k: 'eti', w: 'în colectiv', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Uite cântecul nostru de azi, scris chiar pentru această lecție. Îl cântăm întâi toți, cu ochii la semnalul doamnei învățătoare.', s: { obiecte: [{ k: 'soare', e: '🌞', x: 312, y: 60, m: 60 }, ...CANTEC] } },
  { c: 'B', q: { text: 'Ce înseamnă să cântăm în colectiv?', var: ['toată clasa împreună', 'un singur copil', 'doar învățătoarea'], corect: 'toată clasa împreună', bine: 'Corect! În colectiv cântă toți, ca o singură voce mare.', rau: 'În colectiv cântă toată clasa, împreună.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cântă doar un grup mic, de trei sau patru copii. În grupul mic fiecare voce se aude mai bine, așa că trebuie să fim și mai atenți unii la alții.', s: { obiecte: [...rand([['c1', '👧'], ['c2', '👦'], ['c3', '🧒']], 140, { m: 80 }), { k: 'eti', w: 'grup mic', box: true, bg: '#fde68a', m: 28, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Grupul mic își alege un semn de pornire: un copil dă ușor din cap și toți încep deodată. La final se privesc și se opresc împreună.' },
  { c: 'C', poza: 'bucuros', t: 'În grupul mic ne auzim unii pe alții mai bine!' },
  { c: 'B', q: { text: 'Câți copii are, de obicei, un grup mic?', var: ['trei sau patru', 'toată școala', 'niciunul'], corect: 'trei sau patru', bine: 'Bravo! Câțiva copii care se ascultă unii pe alții.', rau: 'Un grup mic are câțiva copii, de exemplu trei sau patru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cântatul individual înseamnă că un singur copil cântă o strofă. Ceilalți ascultă în liniște și îl încurajează din priviri.', s: { obiecte: [{ k: 'c1', e: '🧑‍🎤', x: 312, y: 150, m: 120 }, { k: 'eti', w: 'individual', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă uit cuvintele când cânt doar eu?' },
  { c: 'B', poza: 'bucuros', t: 'Se întâmplă oricui. Colegii îți pot șopti începutul versului, iar tu continui. La final, toată clasa aplaudă.' },
  { c: 'B', poza: 'arata', t: 'Acum le legăm pe toate într-un singur cântec. Trecem de la unii la alții fără să ne oprim și păstrăm aceeași viteză.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'În planul nostru, cine cântă strofa a doua?', var: ['un grup mic', 'toată clasa', 'nimeni'], corect: 'un grup mic', bine: 'Corect! Apoi cântă un singur copil, iar la final din nou toți.', rau: 'Strofa a doua o cântă un grup mic.' } },
  { c: 'B', q: { text: 'Când cântă un singur copil, ceilalți...', var: ['ascultă și încurajează', 'cântă mai tare', 'vorbesc între ei'], corect: 'ascultă și încurajează', bine: 'Bravo! Așa îl ajutăm să cânte liniștit.', rau: 'Ceilalți ascultă în liniște și îl încurajează.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: putem cânta toți, câțiva sau unul singur. Oricine cântă, ceilalți ascultă și intră la timp.', s: { obiecte: [], card: { titlu: '⭐ Toți, câțiva, unul', randuri: ['În colectiv: toată clasa, ca o singură voce', 'În grup mic: câțiva copii care se ascultă', 'Individual: un copil, iar ceilalți ascultă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În colectiv cântă toată clasa, în grup mic cântă câțiva copii, iar individual cântă un singur copil. Ceilalți ascultă.' });
  return [
    e('Când cântă toată clasa, cântăm...', null, 'în colectiv', ['individual', 'în gând']),
    e('Când cântă un singur copil, cântă...', null, 'individual', ['în colectiv', 'în cor']),
    e('În grupul mic, fiecare voce...', null, 'se aude mai bine', ['nu se aude deloc', 'strigă']),
    e('Cum pornește un grup mic toți deodată?', null, 'cu un semn', ['fiecare când vrea', 'după final']),
    e('Când un coleg uită cuvintele, noi...', null, 'îi șoptim versul', ['râdem', 'ne oprim de tot']),
    e('Când trecem de la toți la unul, viteza...', null, 'rămâne la fel', ['crește mult', 'se oprește']),
  ];
}
