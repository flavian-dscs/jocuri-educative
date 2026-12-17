// Educație fizică, clasa I: Complexul de dezvoltare fizică: ordinea exercițiilor (de sus în jos), execuția pe timpi, liniștirea. Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-complexul', titlu: 'Complexul de dezvoltare fizică', icon: '🤸', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['1-educatie-fizica-complexul-de-dezvoltare-fizica'] };
export const CAPITOLE = ['Pornim', 'Ordinea', 'Numărăm timpii', 'Liniștirea', 'Regula'];

const ordinea = coloanaCuv([['o1', '1. Capul și gâtul'], ['o2', '2. Brațele'], ['o3', '3. Trunchiul'], ['o4', '4. Picioarele'], ['o5', '5. Săriturile'], ['o6', '6. Respirația']], 50, { m: 24 }, 60);
const timpii = coloanaCuv([['t1', '1: brațele înainte'], ['t2', '2: brațele sus'], ['t3', '3: brațele lateral'], ['t4', '4: brațele jos']], 80, { m: 26 }, 75);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. După încălzire facem complexul de dezvoltare fizică: câteva exerciții, mereu în aceeași ordine.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ordinea e ușor de ținut minte: pornim de sus, de la cap, și coborâm spre picioare.', s: { obiecte: ordinea } },
  { c: 'B', poza: 'arata', t: 'Întâi capul și gâtul, apoi brațele, apoi trunchiul, apoi picioarele.', s: { obiecte: cu(ordinea, ['o1', 'o2', 'o3', 'o4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce începem complexul?', var: ['capul și gâtul', 'săriturile', 'respirația'], corect: 'capul și gâtul', bine: 'Corect! Pornim de sus, de la cap.', rau: 'Începem cu capul și gâtul, apoi coborâm.' }, s: { obiecte: ordinea } },
  { c: 'B', poza: 'arata', t: 'La sfârșit vin săriturile, iar după ele, respirația.', s: { obiecte: cu(ordinea, ['o5', 'o6'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce săriturile sunt aproape de final?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că sunt cele mai grele. Le facem când tot corpul s-a pregătit, de la cap până la tălpi.' },
  { c: 'B', q: { text: 'Ce lucrăm după brațe?', var: ['trunchiul', 'săriturile', 'capul'], corect: 'trunchiul', bine: 'Bravo! Brațele, apoi trunchiul.', rau: 'După brațe vine trunchiul, apoi picioarele.' }, s: { obiecte: ordinea } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare exercițiu îl facem pe timpi, numărând: unu, doi, trei, patru. La fiecare număr facem o singură mișcare.', s: { obiecte: timpii } },
  { c: 'B', poza: 'arata', t: 'Exercițiul pentru brațe: la unu, brațele înainte; la doi, sus; la trei, lateral; la patru, jos, pe lângă corp.', s: { obiecte: cu(timpii, ['t1', 't2', 't3', 't4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc! Unu, doi, trei, patru!' },
  { c: 'B', poza: 'bucuros', t: 'Super! Acasă, întâi întinde brațele lateral și verifică dacă ai loc în jur, ca să nu atingi nimic.', s: { obiecte: timpii } },
  { c: 'B', q: { text: 'La timpul doi, unde sunt brațele?', var: ['sus', 'jos', 'la spate'], corect: 'sus', bine: 'Corect! La doi, brațele sunt sus.', rau: 'La unu brațele merg înainte, iar la doi, sus.' }, s: { obiecte: cu(timpii, 't2', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La final ne liniștim cu respirația: ridicăm brațele și tragem aer pe nas, coborâm brațele și dăm aerul afară pe gură.', s: { obiecte: coloanaCuv([['r1', '⬆️ brațele sus: inspir pe nas'], ['r2', '⬇️ brațele jos: expir pe gură']], 140, { m: 24 }, 90) } },
  { c: 'B', q: { text: 'Cu ce se termină complexul?', var: ['respirația', 'săriturile', 'alergarea'], corect: 'respirația', bine: 'Bravo! Respirația ne liniștește.', rau: 'Complexul se termină cu exerciții de respirație.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: lucrăm de sus în jos, numărăm timpii și terminăm cu săriturile și respirația.', s: { obiecte: [], card: { titlu: '⭐ Complexul', randuri: ['De sus în jos: cap → picioare', 'Pe timpi: 1, 2, 3, 4', 'La final: sărituri, respirație'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Complexul vine după încălzire. Lucrăm de sus în jos: cap, brațe, trunchi, picioare, apoi sărituri și respirație, numărând timpii.' });
  return [
    e('Complexul de dezvoltare fizică îl facem după...', null, 'încălzire', ['somn', 'masă']),
    e('Exercițiile le facem de sus în...', null, 'jos', ['lateral', 'spate']),
    e('Unu, doi, trei, patru, la exerciții, se numesc...', 'Unu, doi, trei, patru. Cum se numesc acestea la exerciții?', 'timpi', ['note', 'litere']),
    e('Înainte de picioare lucrăm...', null, 'trunchiul', ['săriturile', 'respirația']),
    e('La timpul patru, brațele revin...', null, 'pe lângă corp', ['deasupra capului', 'la spate']),
    e('Când ridicăm brațele, tragem aerul pe...', null, 'nas', ['gură', 'urechi']),
  ];
}
