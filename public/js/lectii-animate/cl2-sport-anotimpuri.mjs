// Educație fizică, clasa a II-a: Sporturile anotimpurilor și regulile lor de bază: schi și sanie pe pârtii amenajate, cu cască; patinaj pe gheață și pe role; înot doar cu un adult; șahul, sportul minții. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-anotimpuri', titlu: 'Sporturile anotimpurilor și regulile lor', icon: '⛷️', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-sporturile-anotimpurilor'] };
export const CAPITOLE = ['Pornim', 'Pe zăpadă', 'Pe gheață și în apă', 'Șahul', 'Regula'];

const ZAPADA = rand([['schi', '⛷️', 'schi'], ['sanie', '🛷', 'sanie'], ['casca', '⛑️', 'casca']], 130, { m: 90 });
const GHEATA = rand([['patine', '⛸️', 'patinaj'], ['role', '🛼', 'role'], ['inot', '🏊', 'înot']], 130, { m: 90 });
const SAH = rand([['rege', '♔', 'regele'], ['regina', '♕', 'regina'], ['turn', '♖', 'turnul'], ['nebun', '♗', 'nebunul'], ['cal', '♘', 'calul'], ['pion', '♙', 'pionul']], 130, { m: 60 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am aflat ce sporturi are fiecare anotimp. Azi învățăm regulile lor: pe pârtie, pe patinoar, la piscină și la tabla de șah.', s: { obiecte: [{ k: 'd', e: '⛷️', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Schiul și sania se practică doar pe pârtii amenajate. Purtăm mereu cască, mănuși și haine calde, iar la schi și ochelari speciali.', s: { obiecte: cu(ZAPADA, 'casca', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe pârtie, cel care coboară în fața ta are prioritate: îl ocolești de la distanță. Nu te oprești în mijlocul pârtiei, ci pe margine, unde te văd ceilalți.', s: { obiecte: cu(ZAPADA, 'schi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu sania urcăm pe marginea pârtiei, nu pe mijloc, pe unde coboară ceilalți. Coborâm pe rând, doar când pârtia din fața noastră e liberă.', s: { obiecte: cu(ZAPADA, 'sanie', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și casca o port și la sanie?' },
  { c: 'B', poza: 'bucuros', t: 'Da! La schi și la sanie casca ne apără capul dacă alunecăm sau ne lovim.' },
  { c: 'B', q: { text: 'Unde ne dăm cu sania?', var: ['pe pârtia amenajată', 'pe stradă', 'printre copaci'], corect: 'pe pârtia amenajată', bine: 'Corect! Și purtăm cască.', rau: 'Ne dăm cu sania doar pe pârtii amenajate, cu cască.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Patinajul pe gheață îl facem doar pe patinoar, niciodată pe un lac înghețat. Pe patinoar toți merg în același sens, ca să nu ne ciocnim. La început purtăm cască și mănuși.', s: { obiecte: cu(GHEATA, 'patine', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe role purtăm cască, genunchiere, cotiere și apărători pentru încheieturi. Mergem pe alei netede, departe de mașini.', s: { obiecte: cu(GHEATA, 'role', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum patinăm pe patinoar?', var: ['toți în același sens', 'fiecare în alt sens', 'cu spatele, repede'], corect: 'toți în același sens', bine: 'Bravo! Așa nu ne ciocnim.', rau: 'Pe patinoar toți patinează în același sens.' } },
  { c: 'B', poza: 'arata', t: 'Înotul: doar cu un adult lângă noi, la piscină sau la o plajă cu salvamar. Nu sărim niciodată în apă necunoscută, pentru că nu știm cât e de adâncă.', s: { obiecte: [...cu(GHEATA, 'inot', { lumina: true }), { k: 'colac', e: '🛟', x: 312, y: 290, m: 70, l: 'salvamarul' }] } },
  { c: 'B', q: { text: 'Cu cine mergem la înot?', var: ['cu un adult', 'cu un coleg mic', 'cu nimeni'], corect: 'cu un adult', bine: 'Corect! Un adult ne supraveghează mereu în apă.', rau: 'La înot mergem doar cu un adult, care stă lângă noi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și șahul e un sport! E sportul minții: nu alergăm, dar gândim mult și ne concentrăm. Îl jucăm în orice anotimp.', s: { obiecte: [{ k: 'd', e: '♟️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Tabla de șah are șaizeci și patru de pătrățele, albe și negre. Fiecare jucător are șaisprezece piese: regele, regina, două turnuri, doi nebuni, doi cai și opt pioni.', s: { obiecte: SAH, creta: ['64 de pătrățele · 16 piese pentru fiecare'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Albul mută primul, apoi jucătorii mută pe rând. Scopul jocului este să-i dăm șah-mat regelui adversarului. La început și la final, jucătorii își strâng mâna.', s: { obiecte: cu(SAH, 'rege', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și la șah mutăm pe rând și strângem mâna, ca la orice sport!' },
  { c: 'B', q: { text: 'Cine mută primul la șah?', var: ['albul', 'negrul', 'cel mai mic'], corect: 'albul', bine: 'Bravo! Apoi mută negrul, pe rând.', rau: 'La șah, albul mută primul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: schi și sanie doar pe pârtii amenajate, cu cască; patinaj pe patinoar, în același sens; înot doar cu un adult; iar șahul e sportul minții.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Sporturile anotimpurilor', randuri: ['Schi și sanie: pe pârtie amenajată, cu cască', 'Patinaj: pe patinoar, în același sens', 'Înot: doar cu un adult', 'Șahul: sportul minții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Schi și sanie doar pe pârtii amenajate, cu cască. Patinăm pe patinoar, toți în același sens. Înotăm doar cu un adult. La șah albul mută primul.' });
  return [
    e('⛷️ La schi și la sanie purtăm mereu...', 'Ce purtăm mereu la schi și la sanie?', 'cască', ['șapcă', 'pălărie']),
    e('Cu sania urcăm pe pârtie...', null, 'pe margine', ['pe mijloc', 'cu spatele']),
    e('⛸️ Pe patinoar patinăm...', 'Cum patinăm pe patinoar?', 'în același sens', ['în sensuri diferite', 'cu ochii închiși']),
    e('Înotăm doar...', null, 'cu un adult', ['fără nimeni', 'în apă necunoscută']),
    e('♟️ Sportul minții este...', 'Care este sportul minții?', 'șahul', ['schiul', 'înotul']),
    e('Fiecare jucător de șah are ... piese.', 'Câte piese are fiecare jucător de șah?', 'șaisprezece', ['opt', 'patru']),
  ];
}
