// Comunicare în limba română, clasa I: Salutăm și ne prezentăm – cine salută primul, răspunsul la salut,
// salutul potrivit fiecărei persoane, prezentarea mai bogată și prezentarea altei persoane. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-salutam-ne-prezentam', titlu: 'Salutăm și ne prezentăm', icon: '👋', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-salutam-ne-prezentam'] };
export const CAPITOLE = ['Pornim', 'Salutul potrivit', 'Mă prezint', 'Prezint pe altcineva', 'Regula'];

const scena = (k, e, w, x, y = 120) => [{ k: `e${k}`, e, x, y, m: 100 }, { k: `w${k}`, w, box: true, m: 24, x, y: y + 130 }];
const RADU = { k: 'radu', e: '👦', x: 100, y: 200, m: 110 };
const PREZ = coloanaCuv([['p1', 'Mă numesc Radu.'], ['p2', 'Am 7 ani.'], ['p3', 'Sunt în clasa I.'], ['p4', 'Îmi place să desenez.']], 110, { x: 380, m: 26 }, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să saluți. Azi mergem mai departe: cine salută primul și cum prezentăm un prieten.' },
  { c: 'C', poza: 'gandeste', t: 'Cine salută primul? Contează?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Contează! Copilul îl salută primul pe cel mai mare. Și cine intră într-o încăpere îi salută primul pe cei dinăuntru.', s: { obiecte: [{ k: 'cop', e: '🧒', x: 180, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 60 }, { k: 'bun', e: '👵', x: 444, y: 140, m: 100 }, { k: 'ws', w: 'Bună ziua!', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Salutul se potrivește cu persoana. Prietenilor le spunem Salut! sau Bună! Celor mari le spunem Bună ziua! și adăugăm doamnă sau domnule.', s: { obiecte: [...scena('a', '🧒👧', 'Salut! Bună!', 180), ...scena('b', '👩‍🏫', 'Bună ziua, doamnă!', 444)] } },
  { c: 'B', q: { text: 'Intri dimineața în clasă. Cine salută primul?', rostit: 'Intri dimineața în clasă. Cine salută primul?', var: ['salut eu întâi', 'aștept salutul lor', 'nu salut deloc'], corect: 'salut eu întâi', bine: 'Bravo! Cine intră salută primul.', rau: 'Cine intră într-o încăpere salută primul. Deci saluți tu întâi.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 200, y: 150, m: 110 }, { k: 'cls', e: '🏫', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Când cineva ne salută, răspundem mereu la salut. Doamna învățătoare spune: Bună dimineața, copii! Noi răspundem: Bună dimineața, doamna învățătoare!', s: { obiecte: [...scena('c', '👩‍🏫', 'Bună dimineața, copii!', 180), ...scena('d', '🧒👧', 'Bună dimineața!', 444)] } },
  { c: 'B', q: { text: 'Vecinul te salută: Bună ziua! Ce faci?', rostit: 'Vecinul te salută: Bună ziua! Ce faci?', var: ['răspund la salut', 'mă uit altundeva', 'fug repede'], corect: 'răspund la salut', bine: 'Corect! Răspundem mereu la salut: Bună ziua!', rau: 'Când cineva ne salută, îi răspundem politicos: Bună ziua!' }, s: { obiecte: [{ k: 'vec', e: '👴', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum prezentarea. În clasa întâi spunem mai multe despre noi: numele, vârsta, clasa și ce ne place să facem. Uite cum se prezintă Radu.', s: { obiecte: [RADU, ...PREZ] } },
  { c: 'C', poza: 'bucuros', t: 'Bună! Am șapte ani și sunt în clasa întâi. Îmi place să citesc povești și să merg cu bicicleta.', s: { obiecte: [RADU, ...PREZ.map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', q: { text: 'Ce poți spune când te prezinți?', var: ['Sunt în clasa întâi.', 'Dă-mi creionul!', 'La revedere!'], corect: 'Sunt în clasa întâi.', bine: 'Bravo! Spunem în ce clasă suntem.', rau: 'Când ne prezentăm, spunem numele, vârsta, clasa și ce ne place.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori prezentăm pe cineva celor care nu îl cunosc. Pentru un băiat spunem: El este Andrei, colegul meu de bancă.', s: { obiecte: [{ k: 'and', e: '👦', x: 312, y: 140, m: 120 }, { k: 'w1', w: 'El este Andrei.', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru o fată spunem: Ea este Ioana. Iar cei care s-au cunoscut își spun: Mă bucur de cunoștință!', s: { obiecte: [{ k: 'ioa', e: '👧', x: 200, y: 130, m: 110 }, { k: 'w1', w: 'Ea este Ioana.', box: true, m: 26, x: 200, y: 270 }, { k: 'mam', e: '👩', x: 444, y: 130, m: 110 }, { k: 'w2', w: 'Mă bucur de cunoștință!', box: true, m: 22, x: 444, y: 270 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mamă, ea este Ioana, colega mea. Ioana, ea este mama mea.' },
  { c: 'B', q: { text: 'Cum îi prezinți mamei un coleg?', var: ['Mamă, el este Mihai.', 'Mihai, du-te!', 'Nu-l cunosc.'], corect: 'Mamă, el este Mihai.', bine: 'Perfect! Spui cui prezinți și pe cine prezinți.', rau: 'Spunem frumos: Mamă, el este Mihai, colegul meu.' }, s: { obiecte: [{ k: 'mam', e: '👩', x: 200, y: 150, m: 110 }, { k: 'mih', e: '👦', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce spui când cunoști pe cineva nou?', var: ['Mă bucur de cunoștință!', 'Pleacă de aici!', 'Noapte bună!'], corect: 'Mă bucur de cunoștință!', bine: 'Bravo! Așa arătăm că ne bucurăm de un prieten nou.', rau: 'Spunem: Mă bucur de cunoștință!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum salutăm și cum ne prezentăm.', s: { obiecte: [], card: { titlu: '⭐ Salutăm și ne prezentăm', randuri: ['Cel mic și cel care intră salută primul.', 'Mă prezint: nume, vârstă, clasă, ce-mi place.', 'Prezint pe altcineva: El este… / Ea este…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Salutăm potrivit, răspundem la salut și ne prezentăm frumos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pe cine saluți cu Bună ziua?', 'Pe cine saluți cu: Bună ziua?', 'pe doamna vecină', ['pe colegul de bancă', 'pe frățiorul meu']),
    e('Cine salută primul?', null, 'copilul', ['bunicul', 'doamna învățătoare'], 'Copilul îl salută primul pe cel mai mare.'),
    e('Intri în magazin. Ce faci întâi?', null, 'salut', ['tac', 'strig'], 'Cine intră salută primul.'),
    e('Cum prezinți o colegă?', null, 'Ea este Maria.', ['El este Maria.', 'Pleacă, Maria!']),
    e('Ce NU spui când te prezinți?', 'Ce nu spui când te prezinți?', 'Dă-mi mingea!', ['Mă numesc Ana.', 'Am șapte ani.']),
    e('Doamna spune: Bună dimineața! Ce răspunzi?', 'Doamna învățătoare spune: Bună dimineața! Ce răspunzi?', 'Bună dimineața!', ['Noapte bună!', 'Poftă bună!']),
  ];
}
