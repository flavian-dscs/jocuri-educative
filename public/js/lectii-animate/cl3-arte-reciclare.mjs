// Arte vizuale și abilități practice, clasa a III-a: obiecte noi din materiale reciclabile: reducem, refolosim,
// reciclăm; materiale curate și sigure, planul și schița, lipiciul potrivit, tăieturile și pistolul de lipit doar la adult. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-reciclare', titlu: 'Obiecte noi din materiale reciclabile', icon: '♻️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-reciclare-creativa'] };
export const CAPITOLE = ['Pornim', 'Ce refolosim', 'Planul lucrării', 'La lucru', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Câte cutii, sticle și capace ajung în fiecare zi la gunoi! Azi le dăm o viață nouă și facem din ele obiecte utile și frumoase.' },
  { c: 'B', poza: 'arata', t: 'Ne amintim cei trei R. Reducem: folosim mai puține lucruri de unică folosință. Refolosim: dăm unui obiect o întrebuințare nouă. Reciclăm: aruncăm deșeurile separat, ca fabricile să facă din ele materiale noi.', s: { obiecte: coloanaCuv([['r1', 'Reducem'], ['r2', 'Refolosim'], ['r3', 'Reciclăm']], 110, { bg: '#bbf7d0' }, 80) } },
  { c: 'B', q: { text: 'O cutie de cereale devine suport pentru reviste. Ce facem cu ea?', var: ['o refolosim', 'o reciclăm', 'o aruncăm'], corect: 'o refolosim', bine: 'Corect! Cutia primește o întrebuințare nouă, chiar la noi acasă.', rau: 'Când dăm unui obiect o întrebuințare nouă, îl refolosim.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Strângem materiale curate și uscate: cutii de carton, role de hârtie, sticle de plastic, capace, dopuri, cutii de lapte spălate bine și resturi de material textil.', s: { obiecte: rand([['cutie', '📦', 'cutii'], ['sticla', '🧴', 'sticle de plastic'], ['rola', '🧻', 'role'], ['textil', '🧦', 'resturi textile']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Unele materiale nu sunt pentru noi. Cutiile de conservă au margini tăioase, iar sticla se poate sparge. Nu folosim nici ambalaje murdare sau cutii de medicamente și de detergenți.' },
  { c: 'B', q: { text: 'Care material NU îl folosim la lucrări?', var: ['cutia de conservă', 'rola de hârtie', 'capacul de plastic'], corect: 'cutia de conservă', bine: 'Bravo! Marginile cutiei de conservă sunt tăioase și ne pot răni.', rau: 'Cutia de conservă are margini tăioase, așa că nu o folosim.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de lucru facem un plan. Ne întrebăm: la ce va folosi obiectul? Din ce îl facem? Cum unim piesele? Cum îl decorăm?', s: { obiecte: coloanaCuv([['pl1', '1. Ce fac și la ce folosește?'], ['pl2', '2. Schița cu creionul'], ['pl3', '3. Materiale și unelte'], ['pl4', '4. Asamblez și decorez']], 90) } },
  { c: 'B', poza: 'arata', t: 'Desenăm apoi o schiță, un desen simplu al obiectului, cu săgeți spre fiecare material: aici o rolă, aici un capac. Schița ne ajută să nu uităm nimic.' },
  { c: 'C', poza: 'gandeste', t: 'Vreau să fac o hrănitoare pentru păsări. Din ce aș putea s-o fac?' },
  { c: 'B', poza: 'bucuros', t: 'Dintr-o cutie de lapte, spălată bine. Un adult decupează o fereastră într-o parte. Jos punem semințe, sus legăm o sfoară, iar un bețișor trecut prin cutie le oferă păsărilor un loc unde să stea.', s: { obiecte: [{ k: 'pasare', e: '🐦', l: 'hrănitoare din cutie de lapte', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem înainte să începem să lipim?', var: ['planul și schița', 'decorul final', 'curățenia'], corect: 'planul și schița', bine: 'Corect! Planul și schița ne arată drumul de la idee la obiect.', rau: 'Mai întâi facem planul și schița, apoi lucrăm.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unim piesele după material. Cartonul se lipește bine cu aracet. Pe plasticul lucios lipiciul alunecă, așa că folosim bandă adezivă sau legăm piesele cu sfoară.' },
  { c: 'B', poza: 'arata', t: 'Unele lucrări au nevoie de pistolul de lipit. Lipiciul lui este fierbinte, așa că îl folosește doar adultul. Tot adultul taie sticlele de plastic, pentru că marginea tăiată e ascuțită.' },
  { c: 'B', q: { text: 'Cine folosește pistolul de lipit?', var: ['doar adultul', 'orice copil', 'colegul de bancă'], corect: 'doar adultul', bine: 'Bravo! Lipiciul fierbinte arde, așa că pistolul rămâne la adult.', rau: 'Pistolul de lipit are lipici fierbinte. Îl folosește doar adultul.' } },
  { c: 'B', poza: 'arata', t: 'Câteva idei: din role facem un suport de creioane, dintr-o sticlă tăiată, un ghiveci, din capace, piesele unui joc de dame, iar din cutii, un robot.', s: { obiecte: rand([['cr', '✏️', 'suport de creioane'], ['gh', '🪴', 'ghiveci'], ['rob', '🤖', 'robot']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Robotul meu are ochi din capace și o antenă dintr-un pai. Pe burtă are un buzunar pentru creioane!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Robotul tău este și frumos, și util. Îl pictăm cu guașe amestecate cu puțin aracet, ca vopseaua să se prindă bine pe cartonul lucios.' },
  { c: 'B', q: { text: 'Cu ce prindem mai bine piesele pe o sticlă de plastic lucioasă?', var: ['cu bandă adezivă', 'cu apă', 'cu făină'], corect: 'cu bandă adezivă', bine: 'Corect! Pe plasticul lucios ține banda adezivă sau o sfoară legată.', rau: 'Pe plasticul lucios lipiciul alunecă. Folosim bandă adezivă sau sfoară.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: refolosim materiale curate și sigure, facem întâi un plan și o schiță și alegem lipiciul potrivit. Tăieturile în plastic și lipiciul fierbinte rămân la adult.', s: { obiecte: [], card: { titlu: '⭐ Obiecte din reciclabile', randuri: ['Reducem, refolosim, reciclăm', 'Materiale curate, fără margini tăioase', 'Plan, schiță, asamblare, decor', 'Carton cu aracet, plastic cu bandă adezivă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Refolosim materiale curate și sigure. Facem întâi o schiță. Cartonul îl lipim cu aracet, plasticul cu bandă. Tăieturile și lipiciul fierbinte rămân la adult.' });
  return [
    e('Dăm unui obiect vechi o întrebuințare nouă. Asta înseamnă că îl...', null, 'refolosim', ['aruncăm', 'ardem']),
    e('🥫 Cutia de conservă nu e bună pentru lucrări, pentru că are...', 'Cutia de conservă nu e bună pentru lucrări. Ce fel de margini are?', 'margini tăioase', ['culori vii', 'etichetă']),
    e('Desenul simplu al obiectului, făcut înainte de lucru, se numește...', null, 'schiță', ['colaj', 'frotaj']),
    e('Cartonul îl lipim bine cu...', null, 'aracet', ['apă', 'plastilină']),
    e('🔥 Pistolul de lipit îl folosește...', 'Cine folosește pistolul de lipit?', 'doar adultul', ['orice copil', 'colegul']),
    e('🧻 Din role de hârtie putem face un...', 'Ce putem face din role de hârtie?', 'suport de creioane', ['pahar cu apă', 'ghiozdan']),
  ];
}
