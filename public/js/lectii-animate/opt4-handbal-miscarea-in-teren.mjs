// Opțional Minihandbal, clasa a IV-a: mișcarea în teren în atac: alergarea de viteză, alergarea șerpuită printre
// apărători, alergarea cu schimbări de direcție, deplasările înainte, lateral, oblic și înapoi, săriturile cu
// bătaie pe un picior și pe ambele picioare. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-miscarea-in-teren', titlu: 'Mișcarea în teren: alergări, deplasări, sărituri', icon: '🏃', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-miscarea-in-teren'] };
export const CAPITOLE = ['Pornim', 'Alergarea de viteză', 'Șerpuit și schimbări de direcție', 'Deplasările și săriturile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['v', '⚡', 'viteză'], ['s', '〰️', 'șerpuit'], ['d', '↔️', 'deplasări'], ['j', '🦘', 'sărituri']], 170, { m: 80 });
const VITEZA = [
  ob('cop', '🏃', '', 120, 200, 80),
  et('a', 'trunchiul ușor aplecat înainte', 380, 90, '#bfdbfe', 20),
  et('b', 'brațele îndoite, înainte–înapoi', 380, 160, '#bfdbfe', 20),
  et('c', 'pași pe pingea, privirea înainte', 380, 230, '#bfdbfe', 20),
];
const SERPUIT = [
  ...[0, 1, 2, 3].map((i) => ({ k: `ap${i}`, e: '🧍', m: 50, x: 140 + i * 115, y: i % 2 ? 230 : 150 })),
  { k: 'drum', w: '〰️〰️〰️〰️〰️〰️〰️〰️', c: '#ffffff', m: 30, x: 312, y: 190 },
  et('t', 'pornesc, frânez pe piciorul din afară, împing în altă parte', 312, 320, '#fde68a', 18),
];
const DEPLASARI = [
  ob('cop', '🧍', '', 312, 200, 70),
  et('in', '⬆ înainte', 312, 80, '#bbf7d0', 20), et('ina', '⬇ înapoi', 312, 320, '#bbf7d0', 20),
  et('st', '⬅ lateral', 130, 200, '#bbf7d0', 20), et('dr', 'lateral ➡', 494, 200, '#bbf7d0', 20),
  et('ob', '↗ oblic', 470, 100, '#bbf7d0', 20),
];
const SARITURI = [
  ob('unu', '🤾', 'bătaie pe un picior: în sus și înainte', 170, 170, 80),
  ob('doi', '🦘', 'bătaie pe ambele picioare: în sus', 454, 170, 80),
  et('at', 'aterizăm pe vârfuri, cu genunchii îndoiți', 312, 310, '#fecaca', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În atac, un jucător de minihandbal se mișcă tot timpul: aleargă repede, trece printre apărători, se oprește, schimbă direcția și sare. Azi vedem cum se fac corect aceste mișcări.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Le învățăm întâi fără minge, ca picioarele să le știe bine. Apoi le facem cu mingea în mână sau driblând.' },

  // Alergarea de viteză
  { cap: 1, c: 'B', poza: 'arata', t: 'La alergarea de viteză, trunchiul e ușor aplecat înainte. Brațele, îndoite din cot, se mișcă înainte și înapoi, pe lângă corp. Călcăm pe partea din față a tălpii și privim înainte, nu în jos.', s: { obiecte: VITEZA } },
  { c: 'B', poza: 'arata', t: 'O folosim când pornim pe contraatac sau când ne întoarcem repede în apărare. Pornim exploziv, din primii pași, nu încet.', s: { obiecte: cu(VITEZA, 'cop', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se mișcă brațele la alergarea de viteză?', var: ['îndoite, înainte și înapoi', 'întinse, deasupra capului', 'lipite nemișcate de corp'], corect: 'îndoite, înainte și înapoi', bine: 'Corect! Brațele ne ajută să alergăm mai repede.', rau: 'Brațele sunt îndoite din cot și se mișcă înainte și înapoi, pe lângă corp.' } },

  // Șerpuit și schimbări de direcție
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea șerpuită înseamnă să trecem printre apărători ca un șarpe: puțin la stânga, puțin la dreapta. La antrenament, în locul apărătorilor punem jaloane.', s: { obiecte: SERPUIT } },
  { c: 'B', poza: 'arata', t: 'La o schimbare de direcție, coborâm puțin centrul de greutate și frânăm pe piciorul din afară. Apoi împingem puternic din el spre noua direcție. Dacă vreau să merg la stânga, frânez și împing pe piciorul drept.', s: { obiecte: cu(SERPUIT, 't', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică mă las puțin în jos, ca să nu alunec când mă întorc!' },
  { c: 'B', q: { text: 'Vrei să schimbi direcția spre stânga. Pe ce picior frânezi și împingi?', var: ['pe dreptul', 'pe stângul'], corect: 'pe dreptul', bine: 'Bravo! Piciorul din afară frânează și ne împinge spre stânga.', rau: 'Spre stânga frânăm și împingem pe piciorul din afară, adică pe dreptul.' } },

  // Deplasările
  { cap: 3, c: 'B', poza: 'arata', t: 'Ne deplasăm în toate direcțiile: înainte, înapoi, lateral și oblic. Lateral mergem cu pași adăugați: un picior pleacă în lateral, celălalt vine lângă el. Picioarele nu se încrucișează.', s: { obiecte: DEPLASARI } },
  { c: 'B', poza: 'arata', t: 'Oblic înseamnă pe diagonală, de exemplu înainte și spre dreapta. Înapoi ne deplasăm cu pași mici, pe vârfuri, privind spre minge. Genunchii stau mereu puțin îndoiți, ca să putem porni oricând.', s: { obiecte: cu(DEPLASARI, ['ob', 'ina'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ne deplasăm lateral, cu pași adăugați?', var: ['un picior pleacă, celălalt vine lângă el', 'încrucișăm picioarele la fiecare pas', 'sărim pe un singur picior'], corect: 'un picior pleacă, celălalt vine lângă el', bine: 'Corect! Picioarele nu se încrucișează, deci nu ne împiedicăm.', rau: 'La pasul adăugat, un picior pleacă lateral și celălalt vine lângă el, fără să încrucișăm.' } },
  { c: 'B', q: { text: 'Ce înseamnă deplasarea oblică?', var: ['pe diagonală', 'doar înapoi', 'pe loc'], corect: 'pe diagonală', bine: 'Corect! De exemplu, înainte și spre dreapta.', rau: 'Oblic înseamnă pe diagonală, de exemplu înainte și spre dreapta.' } },

  // Săriturile
  { c: 'B', poza: 'arata', t: 'Săritura cu bătaie pe un picior o folosim la aruncarea din săritură. Ne împingem de pe un picior, iar genunchiul celuilalt urcă în față. Săritura ne duce în sus și puțin înainte.', s: { obiecte: cu(SARITURI, 'unu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura cu bătaie pe ambele picioare o folosim când sărim pe loc după o minge înaltă sau ca să blocăm o aruncare. Ne lăsăm puțin pe genunchi și ne împingem cu amândouă picioarele, deodată.', s: { obiecte: cu(SARITURI, 'doi', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce săritură folosim la aruncarea la poartă din săritură?', var: ['cu bătaie pe un picior', 'cu bătaie pe ambele picioare', 'săritura în lungime de pe loc'], corect: 'cu bătaie pe un picior', bine: 'Corect! Ne împingem de pe un picior și urcăm.', rau: 'La aruncarea din săritură, bătaia se face pe un singur picior.' } },
  { c: 'B', poza: 'arata', t: 'Orice săritură se termină cu o aterizare sigură: pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți. Înainte să sărim, ne uităm ca locul unde aterizăm să fie liber.', s: { obiecte: cu(SARITURI, 'at', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce verificăm înainte de o săritură?', var: ['că locul de aterizare e liber', 'cine ne privește din tribună', 'culoarea pantofilor'], corect: 'că locul de aterizare e liber', bine: 'Bravo! Așa nu aterizăm peste un coleg.', rau: 'Ne uităm să fie liber locul unde aterizăm, ca să nu cădem peste cineva.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne mișcăm în teren, în atac.', s: { obiecte: [], card: { titlu: '⭐ Mișcarea în teren', randuri: ['Viteză: aplecat ușor, brațe îndoite, privirea înainte', 'Șerpuit: printre apărători, ca un șarpe', 'Schimbare de direcție: frânez și împing pe piciorul din afară', 'Lateral cu pași adăugați, fără să încrucișez', 'Bătaie pe un picior sau pe ambele; aterizez cu genunchii îndoiți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La viteză privim înainte și mișcăm brațele îndoite. Schimbăm direcția frânând pe piciorul din afară. Lateral mergem cu pași adăugați. La aruncarea din săritură, bătaia e pe un picior. Aterizăm cu genunchii îndoiți.' });
  return [
    e('La alergarea de viteză, privirea este...', null, 'înainte', ['în jos, la pantofi', 'în spate']),
    e('Alergarea printre apărători, ca un șarpe, se numește...', null, 'șerpuită', ['pe loc', 'cu spatele']),
    e('La pasul adăugat, picioarele...', null, 'nu se încrucișează', ['se încrucișează mereu', 'stau lipite tot timpul']),
    e('Spre dreapta frânăm pe piciorul...', null, 'stâng', ['drept']),
    e('↗ Deplasarea pe diagonală se numește...', 'Cum se numește deplasarea pe diagonală?', 'oblică', ['laterală', 'înapoi']),
    e('Pentru o minge înaltă, pe loc, sărim cu bătaie pe...', null, 'ambele picioare', ['un deget', 'genunchi']),
  ];
}
