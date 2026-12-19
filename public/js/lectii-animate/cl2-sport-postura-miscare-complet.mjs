// Educație fizică, clasa a II-a (varianta Completă): ce este postura și la ce ne ajută; postura corectă în orice
// poziție: stând (greutatea pe ambele picioare), pe scaun (până în fundul scaunului, tălpile pe podea, distanța
// de la cot la vârful degetelor), la mers și la alergare, pe scări; ridicarea corectă a unui obiect de jos
// (genunchii îndoiți, spatele drept; lucrurile grele cu un adult); exersăm: găsim greșelile de postură în bancă
// și la tabletă; capcane (cocoșat, ghiozdanul pe un umăr, ridicat cu genunchii întinși, încordarea, statul mult
// nemișcat); aplicăm: ghiozdanul ușor (calcul, numărare pe grupe de câte cinci), proba peretelui și mersul cu
// o carte pe cap, acasă. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-postura-miscare-complet', baza: 'cl2-sport-postura-miscare', titlu: 'Postura corectă în mișcare', icon: '🚶', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-postura-in-miscare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const ZIUA = rand([['z1', '🧍', 'stând'], ['z2', '🪑', 'pe scaun'], ['z3', '🚶', 'la mers'], ['z4', '🏃', 'la alergare'], ['z5', '🎒', 'cu ghiozdanul']], 170, { m: 70 });
const STAND = coloanaCuv([['s1', 'Capul sus, privirea înainte'], ['s2', 'Umerii relaxați, jos'], ['s3', 'Burta puțin trasă'], ['s4', 'Greutatea pe ambele picioare']], 80, { m: 24 }, 75);
const BANCA = coloanaCuv([['b1', 'Până în fundul scaunului'], ['b2', 'Tălpile pe podea'], ['b3', 'Spatele drept, sprijinit'], ['b4', 'Ochi–caiet: de la cot la vârful degetelor']], 80, { m: 24 }, 75);
const MERS = coloanaCuv([['m1', 'Mers: brațul opus piciorului'], ['m2', 'Talpa: de pe călcâi pe vârf'], ['m3', 'Alergare: corpul puțin aplecat înainte'], ['m4', 'Alergare: brațele îndoite din cot']], 80, { m: 24 }, 75);
const SCARI = rand([['sc1', '🦶', 'toată talpa pe treaptă'], ['sc2', '✋', 'mâna pe balustradă'], ['sc3', '👀', 'privim treptele']], 170, { m: 80 });
const RIDIC = coloanaCuv([['r1', '1. Mă apropii de obiect'], ['r2', '2. Îndoi genunchii, spatele drept'], ['r3', '3. Țin obiectul lipit de corp'], ['r4', '4. Mă ridic din picioare']], 80, { m: 24, bg: '#bbf7d0' }, 75);
const ANA = coloanaCuv([['a1', '🪑 stă pe marginea scaunului'], ['a2', '🦵 are un picior sub ea'], ['a3', '📒 are nasul aproape de caiet']], 110, { m: 24, bg: '#fee2e2' }, 85);
const ANA_BINE = coloanaCuv([['a1', '🪑 până în fundul scaunului'], ['a2', '🦶 ambele tălpi pe podea'], ['a3', '📒 de la cot la vârful degetelor']], 110, { m: 24, bg: '#bbf7d0' }, 85);
const GRESELI = coloanaCuv([['x1', '❌ stăm cocoșați, cu umerii în față'], ['x2', '❌ ghiozdanul pe un singur umăr'], ['x3', '❌ ridicăm cu genunchii întinși'], ['x4', '❌ stăm încordați, ca de lemn'], ['x5', '❌ stăm mult nemișcați']], 60, { m: 22, bg: '#fee2e2' }, 70);
const PERETE = rand([['p1', '👤', 'ceafa'], ['p2', '🦴', 'omoplații'], ['p3', '🩳', 'fesele'], ['p4', '🦶', 'călcâiele']], 170, { m: 70 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat pozițiile de bază. Azi aflăm pe larg cum ne ținem corpul drept în orice poziție: în picioare, pe scaun și când ne mișcăm.' },
  { c: 'B', poza: 'arata', t: 'Felul în care ne ținem corpul se numește postură. O postură corectă ne ajută să respirăm ușor, să obosim mai greu și să nu ne doară spatele.', s: { obiecte: [{ k: 'om', e: '🧍', m: 120, x: 190, y: 170 }, et('def', 'postura = cum ne ținem corpul', 430, 170, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și postura contează doar la ora de sport?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Contează toată ziua: când stăm în picioare, în bancă, când mergem, când alergăm și chiar când purtăm ghiozdanul.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce este postura?', var: ['cum ne ținem corpul', 'un joc cu mingea', 'o comandă'], corect: 'cum ne ținem corpul', bine: 'Corect! Postura este felul în care ne ținem corpul, în orice poziție.', rau: 'Postura este felul în care ne ținem corpul: în picioare, pe scaun sau în mișcare.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când stăm în picioare, capul e sus și privim înainte. Umerii stau jos, relaxați, iar burta e puțin trasă. Greutatea corpului stă pe ambele picioare, nu doar pe unul.', s: { obiecte: STAND } },
  { c: 'B', poza: 'arata', t: 'Pe scaun ne așezăm până în fundul scaunului. Tălpile stau pe podea, iar spatele drept se sprijină de spătar. Între ochi și caiet păstrăm distanța de la cot până la vârful degetelor.', s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'La mers, brațul se balansează în opoziție cu piciorul, iar talpa se derulează de pe călcâi pe vârf. La alergare, corpul se apleacă puțin înainte, iar brațele, îndoite din cot, merg pe lângă corp.', s: { obiecte: MERS } },
  { c: 'B', q: { text: 'Pășești cu piciorul stâng. Ce braț vine înainte?', var: ['dreptul', 'stângul', 'amândouă'], corect: 'dreptul', bine: 'Bravo! Brațul și piciorul opus merg împreună. Așa ne păstrăm echilibrul.', rau: 'Când pășește piciorul stâng, vine înainte brațul drept. Brațul și piciorul opus merg împreună.' } },
  { c: 'B', poza: 'arata', t: 'Pe scări punem toată talpa pe treaptă, ne ținem cu mâna de balustradă și privim treptele. Nu urcăm și nu coborâm în fugă și nu ne împingem.', s: { obiecte: SCARI } },
  { c: 'B', poza: 'arata', t: 'Acum o mișcare pe care o facem des: ridicăm ceva de jos. Ne apropiem de obiect, îndoim genunchii și ținem spatele drept. Ținem obiectul lipit de corp și ne ridicăm din picioare.', s: { obiecte: RIDIC } },
  { c: 'B', poza: 'arata', t: 'Așa, picioarele fac efortul, nu spatele. Lucrurile grele, cum e o ladă sau o sacoșă plină, nu le ridicăm singuri. Chemăm un adult.', s: { obiecte: cu(RIDIC, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ridici ghiozdanul de jos. Ce îndoi?', var: ['genunchii', 'spatele', 'gâtul'], corect: 'genunchii', bine: 'Corect! Îndoim genunchii, iar spatele rămâne drept.', rau: 'Îndoim genunchii și ținem spatele drept. Așa lucrează picioarele, iar spatele e ferit.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Uite-o pe Ana în bancă, la scris. Ce nu este bine la postura ei?', s: { obiecte: ANA } },
  { c: 'C', poza: 'gandeste', t: 'Stă pe marginea scaunului, are un picior sub ea și se apleacă mult peste caiet!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ana se așază până în fundul scaunului, cu ambele tălpi pe podea. Și păstrează distanța de la cot la vârful degetelor.', s: { obiecte: ANA_BINE } },
  { c: 'B', poza: 'arata', t: 'Încă una. Matei se joacă pe tabletă. O ține pe genunchi și apleacă mult capul în jos. Cum îl ajuți?', s: { obiecte: [{ k: 'mt', e: '🧒', l: 'Matei', m: 100, x: 220, y: 160 }, { k: 'tb', e: '📱', l: 'tableta, pe genunchi', m: 80, x: 420, y: 200 }] } },
  { c: 'C', poza: 'bucuros', t: 'Să țină tableta mai sus, în dreptul ochilor, ca să nu aplece capul!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Și să facă des pauze de mișcare: se ridică, se întinde și privește departe, pe geam.', s: { obiecte: [{ k: 'mt', e: '🧒', l: 'Matei', m: 100, x: 220, y: 160 }, { k: 'tb', e: '📱', l: 'tableta, în dreptul ochilor', m: 80, x: 420, y: 130 }] } },
  { c: 'B', q: { text: 'Cum ținem tableta?', var: ['în dreptul ochilor', 'pe genunchi', 'pe podea'], corect: 'în dreptul ochilor', bine: 'Bravo! Așa capul rămâne sus, iar gâtul nu obosește.', rau: 'Tableta o ținem în dreptul ochilor. Când e jos, aplecăm mult capul și gâtul obosește.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: stăm cocoșați, cu umerii aduși în față, mai ales la ecran. A doua: purtăm ghiozdanul pe un singur umăr, iar spatele se strâmbă într-o parte.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne aplecăm să ridicăm ceva cu genunchii întinși. A patra: ne încordăm prea tare, ca un soldat de lemn. Postura corectă e dreaptă, dar relaxată.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: stăm prea mult nemișcați, chiar și într-o poziție bună. Corpul obosește. De aceea ne ridicăm și ne mișcăm puțin, din când în când.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum este postura corectă?', var: ['dreaptă și relaxată', 'încordată', 'cocoșată'], corect: 'dreaptă și relaxată', bine: 'Corect! Spatele e drept, iar umerii stau relaxați, fără încordare.', rau: 'Postura corectă e dreaptă, dar relaxată. Nici cocoșați, nici încordați ca un soldat de lemn.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ana își face ghiozdanul. A pus în el douăsprezece cărți și caiete, dar azi îi trebuie doar cinci. Numără-le pe grupe de câte cinci.', s: { obiecte: [...grupe('cr', '📘', 12, 150, 36), { k: 'gh', e: '🎒', m: 70, x: 312, y: 300 }] } },
  { c: 'B', q: { text: '12 − 5 = ?', rostit: 'Douăsprezece cărți și caiete, minus cinci. Câte scoate Ana din ghiozdan?', var: [7, 5, 17], corect: 7, bine: 'Bravo! Douăsprezece minus cinci fac șapte. Ghiozdanul e mai ușor, iar spatele îi mulțumește.', rau: 'Ana păstrează cinci și scoate restul: douăsprezece minus cinci fac șapte.' } },
  { c: 'B', poza: 'arata', t: 'Ghiozdanul ușor îl purtăm pe ambii umeri, cu bretelele strânse, lipit de spate. Așa greutatea se împarte egal.', s: { obiecte: [...grupe('cr', '📘', 5, 150, 36), { k: 'gh', e: '🎒', l: 'pe ambii umeri', m: 90, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Acasă faci proba peretelui. Stai cu spatele la un perete liber. Ceafa, omoplații, fesele și călcâiele ating peretele. Apoi faci un pas în față și păstrezi poziția.', s: { obiecte: cu(PERETE, ['p1', 'p2', 'p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Și un joc de echilibru: pui o carte subțire pe cap și mergi încet, drept, pe covor, într-un loc fără obiecte pe jos. Capul sus te ajută să nu scapi cartea!', s: { obiecte: [{ k: 'cp', e: '📗', m: 60, x: 312, y: 70 }, { k: 'om', e: '🚶', l: 'încet, cu capul sus', m: 120, x: 312, y: 200 }] } },
  { c: 'B', q: { text: 'Mergi cu o carte pe cap. Cum ții capul?', var: ['sus, drept', 'aplecat în jos', 'întors într-o parte'], corect: 'sus, drept', bine: 'Corect! Cu capul sus și spatele drept, cartea stă pe loc.', rau: 'Ținem capul sus, drept, și privim înainte. Dacă aplecăm capul, cartea cade.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile posturii corecte.', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Capul sus, umerii relaxați, spatele drept', 'Pe scaun: tălpile pe podea, spatele sprijinit', 'Ridicăm de jos cu genunchii îndoiți', 'Ghiozdanul ușor, pe ambii umeri', 'Ne mișcăm des, nu stăm mult nemișcați'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Postura corectă: capul sus, umerii relaxați, spatele drept. Pe scaun, tălpile stau pe podea. De jos ridicăm cu genunchii îndoiți, iar ghiozdanul îl purtăm pe ambii umeri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Felul în care ne ținem corpul se numește...', null, 'postură', ['comandă', 'încălzire']),
    b('Pe scaun, tălpile stau...', null, 'pe podea', ['sub noi', 'pe bancă']),
    b('În picioare, greutatea corpului stă pe...', null, 'ambele picioare', ['un picior', 'vârfuri']),
    // mediu
    e('Ca să ridicăm ceva de jos, îndoim...', null, 'genunchii', ['spatele', 'gâtul']),
    e('Pe scări ne ținem cu mâna de...', null, 'balustradă', ['coleg', 'ghiozdan'], 'Pe scări punem toată talpa pe treaptă și ne ținem de balustradă.'),
    e('📱 Tableta o ținem...', 'Cum ținem tableta?', 'în dreptul ochilor', ['pe genunchi', 'pe podea'], 'Tableta stă în dreptul ochilor, ca să nu aplecăm mult capul.'),
    // de gândire
    e('O postură corectă este dreaptă și...', null, 'relaxată', ['încordată', 'cocoșată'], 'Spatele e drept, dar fără încordare.'),
    e('🎒 În ghiozdan sunt 9 cărți, dar azi îți trebuie 4. Câte scoți?', 'În ghiozdan sunt nouă cărți, dar azi îți trebuie patru. Câte scoți?', 5, [4, 13], 'Scoatem ce nu ne trebuie: nouă minus patru.'),
  ];
}
