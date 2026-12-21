// Joc și mișcare, clasa a IV-a: trasee aplicative cu escaladare: stațiile traseului și regulile de la sală;
// escaladarea lăzii de gimnastică (mâinile, genunchiul, coborârea pe saltea sau cu fața spre ladă), scara fixă cu trei
// puncte de sprijin; tracțiune și împingere în Remorcarea și Ancorăm corabia la mal (variante de clasă, cu o saltea
// încărcată și o frânghie); transportul pe targă, ca salvatorii (pacientul: o minge mare sau o jucărie de pluș);
// efortul dozat, cu pauze. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-trasee-escaladare', titlu: 'Trasee aplicative cu escaladare', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-trasee-escaladare'] };
export const CAPITOLE = ['Pornim', 'Escaladarea', 'Remorcarea și corabia', 'Targa salvatorilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['es', '🧗', 'escaladare'], ['rm', '🪢', 'tracțiune'], ['tg', '🚑', 'targa salvatorilor']], 170, { m: 90 });
const TRASEU = [
  ...[['t1', '🧗', 'urcăm'], ['t2', '🪜', 'coborâm'], ['t3', '🪢', 'tragem'], ['t4', '📦', 'împingem'], ['t5', '🚑', 'transportăm']].map(([k, e, l], i) => ob(k, e, l, 70 + i * 120, 170, 64)),
  { k: 'sg', w: '➜     ➜     ➜     ➜', c: '#ffffff', m: 24, x: 312, y: 250 },
  et('st', 'Traseul are stații', 312, 50, '#bbf7d0', 22),
];
const LADA = coloanaCuv([['l1', '1. Mâinile pe ladă'], ['l2', '2. Urc un genunchi'], ['l3', '3. Trec celălalt picior'], ['l4', '4. Cobor pe saltea']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const REMORCA = [
  ob('ech', '🧑‍🤝‍🧑', 'echipa trage', 90, 200, 80),
  { k: 'fr', w: '〰〰〰〰〰〰', c: '#92400e', m: 26, x: 260, y: 200 },
  { k: 'saltea', w: '▬▬▬', c: '#60a5fa', m: 50, x: 440, y: 205 },
  ob('minge', '⚽', 'încărcătura', 440, 170, 44),
  et('tr', 'tracțiune: aducem spre noi', 312, 60, '#bbf7d0', 22),
];
const CORABIA = [
  { k: 'mal', w: '┃', c: '#22c55e', m: 140, x: 150, y: 200, l: 'malul' },
  ob('ech', '🧑‍🤝‍🧑', '', 70, 200, 70),
  { k: 'fr', w: '〰〰〰〰〰', c: '#92400e', m: 26, x: 290, y: 200 },
  ob('cor', '⛵', 'corabia: salteaua încărcată', 460, 200, 80),
  { k: 'apa', w: '🌊 🌊 🌊', m: 30, x: 460, y: 300 },
];
const TARGA = [
  { k: 'targa', w: '▬▬▬▬', c: '#f87171', m: 60, x: 312, y: 200 },
  ob('pac', '🧸', 'pacientul', 312, 160, 50),
  ob('s1', '🧑', '', 200, 130, 46), ob('s2', '👧', '', 424, 130, 46), ob('s3', '🧒', '', 200, 270, 46), ob('s4', '👩', '', 424, 270, 46),
  et('cmd', 'La comanda mea: ridicăm!', 312, 40, '#fde68a', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem trasee ca niște exploratori: escaladăm obstacole, tragem și împingem încărcături și transportăm pe targă, ca salvatorii. Totul la sală, pe saltele, cu profesorul de față.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Traseul aplicativ este un drum cu mai multe stații. La fiecare stație facem altă mișcare folositoare în viață: urcăm, coborâm, tragem, împingem, transportăm.', s: { obiecte: TRASEU } },
  { c: 'C', poza: 'gandeste', t: 'Ca într-un parc de aventură!' },
  { c: 'B', poza: 'arata', t: 'Da, dar cu reguli. La un obstacol stă un singur copil. Ceilalți așteaptă la linia de așteptare. Iar lângă obstacolul cel mai înalt stă mereu profesorul.' },
  { c: 'B', q: { text: 'Pe obstacolul din traseu urcă un coleg. Unde aștepți?', var: ['la linia de așteptare', 'lângă el, pe obstacol', 'sub obstacol'], corect: 'la linia de așteptare', bine: 'Corect! Un singur copil la obstacol, ceilalți la linie.', rau: 'Doi copii pe același obstacol se pot împinge și pot cădea. Așteptăm la linie.' } },

  // Escaladarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol mai înalt, cum este lada de gimnastică. Punem întâi mâinile pe ladă, urcăm un genunchi, apoi trecem și celălalt picior, ca o pisică.', s: { obiecte: LADA } },
  { c: 'B', poza: 'arata', t: 'Pe partea cealaltă coborâm cu o săritură mică pe saltea, aterizând cu genunchii îndoiți, sau ne lăsăm încet, cu fața spre ladă. Niciodată nu coborâm cu capul înainte.', s: { obiecte: cu(LADA, 'l4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La scara fixă urcăm și coborâm cu fața spre ea. Mutăm doar o mână sau un picior odată, iar celelalte trei rămân sprijinite. Asta este regula celor trei puncte de sprijin.' },
  { c: 'B', q: { text: 'Cum coborâm de pe lada de gimnastică?', var: ['pe saltea, cu genunchii îndoiți', 'cu capul înainte', 'alunecând pe burtă'], corect: 'pe saltea, cu genunchii îndoiți', bine: 'Bravo! Cu picioarele întâi, pe saltea, cu genunchii îndoiți.', rau: 'Coborâm cu picioarele întâi: o săritură mică pe saltea sau încet, cu fața spre ladă.' } },

  // Remorcarea și corabia
  { cap: 2, c: 'B', poza: 'arata', t: 'La Remorcarea, în varianta clasei, echipa trage cu o frânghie o saltea ușoară pe care stă o minge mare. Asta este tracțiunea: aducem ceva spre noi. Apoi un coleg împinge salteaua înapoi: aceasta este împingerea.', s: { obiecte: REMORCA } },
  { c: 'B', poza: 'arata', t: 'La Ancorăm corabia la mal, corabia este salteaua încărcată. Echipa o trage cu frânghia până trece de linia malului. Trag toți deodată, la comanda căpitanului: unu, doi, trageți!', s: { obiecte: CORABIA } },
  { c: 'B', poza: 'arata', t: 'Frânghia o ținem cu ambele mâini și nu o înfășurăm pe mână sau pe corp. Nu dăm drumul brusc frânghiei, ca să nu cadă colegii.' },
  { c: 'B', q: { text: 'Cum ținem frânghia?', var: ['cu ambele mâini, neînfășurată', 'înfășurată pe mână', 'legată de mijloc'], corect: 'cu ambele mâini, neînfășurată', bine: 'Corect! Așa putem da drumul oricând, fără să ne prindă.', rau: 'Frânghia înfășurată pe mână sau pe corp ne poate strânge. O ținem doar cu mâinile.' } },
  { c: 'B', q: { text: 'Aduci salteaua spre tine cu frânghia. Ce mișcare faci?', var: ['tracțiune', 'împingere', 'escaladare'], corect: 'tracțiune', bine: 'Corect! Tracțiunea aduce spre noi, împingerea îndepărtează.', rau: 'Când aducem ceva spre noi facem tracțiune. Împingerea îl îndepărtează.' }, s: { obiecte: REMORCA } },

  // Targa salvatorilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Transportul pe targă îl facem ca salvatorii. Patru colegi țin de colțuri o targă, adică o saltea ușoară sau o pătură groasă. Pe targă stă pacientul: o minge mare sau o jucărie de pluș.', s: { obiecte: TARGA } },
  { c: 'B', poza: 'arata', t: 'Salvatorii ridică targa toți deodată, la comanda unuia dintre ei. Merg în pas, nu aleargă, și țin targa dreaptă, ca pacientul să nu cadă. La final o pun jos încet, tot la comandă.', s: { obiecte: cu(TARGA, 'cmd', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci aici câștigă echipa care lucrează cel mai bine împreună, nu cea mai grăbită!' },
  { c: 'B', q: { text: 'Când ridică salvatorii targa?', var: ['toți deodată, la comandă', 'fiecare când vrea', 'cine e mai rapid'], corect: 'toți deodată, la comandă', bine: 'Corect! Comanda îi ajută să se miște ca o singură persoană.', rau: 'Dacă fiecare ridică când vrea, targa se înclină și pacientul cade. Ridicăm toți deodată, la comandă.' } },
  { c: 'B', poza: 'bucuros', t: 'Un traseu întreg obosește. Facem pauze scurte între ture, bem apă și ne oprim dacă ne doare ceva. Puterea și rezistența cresc puțin câte puțin, de la o oră la alta.', s: { obiecte: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum parcurgem un traseu aplicativ în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Trasee cu escaladare', randuri: ['Un singur copil la un obstacol', 'Escaladăm: mâinile, genunchiul, apoi piciorul', 'Coborâm cu picioarele întâi, pe saltea', 'Frânghia: cu ambele mâini, neînfășurată', 'Targa: toți deodată, la comandă, în pas'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La escaladare punem întâi mâinile, urcăm un genunchi și trecem celălalt picior. Coborâm cu picioarele întâi, pe saltea. Tracțiunea aduce spre noi, împingerea îndepărtează. Frânghia o ținem cu mâinile, neînfășurată, iar targa o ridicăm toți deodată, la comandă.' });
  return [
    e('Să treci peste lada de gimnastică înseamnă...', null, 'escaladare', ['tracțiune', 'rostogolire']),
    e('Când tragi frânghia spre tine faci...', null, 'tracțiune', ['împingere', 'săritură']),
    e('La un obstacol din traseu stă...', null, 'un singur copil', ['toată echipa', 'doi copii']),
    e('Pe scara fixă mutăm odată...', null, 'o singură mână sau un picior', ['ambele mâini', 'ambele picioare']),
    e('🚑 Pe targa salvatorilor, pacientul este...', 'Pe targa salvatorilor, cine este pacientul?', 'o minge mare sau o jucărie', ['cel mai mic coleg', 'profesorul']),
    e('Salvatorii cu targa...', null, 'merg în pas', ['aleargă', 'sar']),
  ];
}
