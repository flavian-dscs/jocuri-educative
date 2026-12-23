// Ora de fotbal (opțional), clasa pregătitoare: Jocuri dinamice și ștafete: viteza de reacție la semne văzute și la
// atingere, viteza pe distanțe scurte, coordonarea, alergarea ușoară mai lungă (rezistența la efort), regulile ștafetei
// și respirația (inspirăm pe nas, expirăm pe gură). Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-jocuri-stafete', titlu: 'Jocuri dinamice și ștafete', icon: '🏁', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-jocuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Reacția', 'Ștafeta', 'Respirăm', 'Regula'];

const SEMNE = rand([['verde', '🟢', 'verde: alergăm'], ['rosu', '🔴', 'roșu: ne oprim']], 160, { m: 100 });
const STAFETA = [
  { k: 'start', w: '┃', c: '#f59e0b', m: 200, x: 130, y: 200 },
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '🧒', m: 46, x: 100 - i * 30, y: 200 })),
  { k: 'fuga', e: '🏃', m: 54, x: 300, y: 200 },
  { k: 'jalon', e: '🔺', m: 50, x: 520, y: 200 },
  { k: 'linia', w: 'aștept în spatele liniei', box: true, bg: '#fde68a', m: 20, x: 130, y: 330 },
  { k: 'palma', w: '✋ predau prin atingerea palmei', box: true, bg: '#bfdbfe', m: 20, x: 420, y: 80 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm jocuri cu alergare și ștafete. Ele ne fac rapizi.', s: { obiecte: rand([['fuga', '🏃'], ['steag', '🏁']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Un fotbalist bun pornește repede, aleargă repede și își mișcă bine corpul.' },

  // Reacția
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza de reacție înseamnă să pornești repede, imediat ce vezi un semn.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Jocul semaforului: profesorul ridică verde, alergăm. Ridică roșu, ne oprim pe loc.', s: { obiecte: cu(SEMNE, 'verde', { lumina: true }) } },
  { c: 'B', q: { text: 'Profesorul ridică roșu. Ce faci?', var: ['mă opresc pe loc', 'alerg mai tare', 'sar în sus'], corect: 'mă opresc pe loc', bine: 'Corect! Roșu înseamnă stop.', rau: 'La roșu ne oprim pe loc.' }, s: { obiecte: cu(SEMNE, 'rosu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori semnul e o atingere. Colegul te atinge ușor pe umăr și tu pornești.', s: { obiecte: rand([['umar', '🤚', 'atingere pe umăr'], ['fuga', '🏃', 'pornesc']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe distanțe scurte alergăm cât putem de repede. Pe distanțe lungi, alergăm ușor.', s: { obiecte: randCuv([['s', 'scurt: foarte repede'], ['l', 'lung: ușor, fără oprire']], 160, { m: 22 }) } },
  { c: 'B', q: { text: 'Colegul te atinge ușor pe umăr. Ce faci?', var: ['pornesc', 'mă supăr', 'mă așez'], corect: 'pornesc', bine: 'Bravo! Atingerea e semnul de pornire.', rau: 'Atingerea pe umăr e semnul: pornim.' } },

  // Ștafeta
  { cap: 2, c: 'B', poza: 'arata', t: 'La ștafetă, echipa stă în coloană, în spatele liniei de start.', s: { obiecte: cu(STAFETA, 'linia', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primul aleargă până la jalon, îl ocolește și se întoarce.', s: { obiecte: cu(STAFETA, ['fuga', 'jalon'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi atinge palma următorului coleg. Abia atunci pleacă acesta.', s: { obiecte: cu(STAFETA, 'palma', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să plec puțin mai devreme, ca să câștigăm?' },
  { c: 'B', poza: 'arata', t: 'Nu. Pleci doar după atingerea palmei. Așa e corect pentru toți.' },
  { c: 'B', poza: 'arata', t: 'Uneori ducem și mingea cu noi. Atunci o predăm colegului din mână în mână.' },
  { c: 'B', q: { text: 'La ștafetă, când pleci?', var: ['după ce colegul îmi atinge palma', 'când vreau eu', 'înaintea tuturor'], corect: 'după ce colegul îmi atinge palma', bine: 'Corect! Așa e o ștafetă cinstită.', rau: 'Plecăm doar după ce colegul ne atinge palma.' }, s: { obiecte: cu(STAFETA, 'palma', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încurajăm colegii din echipă: „Hai! Poți!” Și ne bucurăm împreună la final.' },

  // Respirăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Când alergăm, respirăm. Tragem aerul pe nas și îl dăm afară pe gură.', s: { obiecte: randCuv([['in', '👃 aerul intră pe nas'], ['out', '👄 aerul iese pe gură']], 160, { m: 22 }) } },
  { c: 'B', poza: 'arata', t: 'După alergare, respirăm adânc și liniștit. Inima se liniștește încet.', s: { obiecte: [{ k: 'inima', e: '💓', l: 'respirăm adânc', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Pe unde tragem aerul?', var: ['pe nas', 'pe urechi', 'prin pantofi'], corect: 'pe nas', bine: 'Bravo! Aerul intră pe nas și iese pe gură.', rau: 'Aerul îl tragem pe nas și îl dăm afară pe gură.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile jocurilor cu alergare!', s: { obiecte: [], card: { titlu: '⭐ Jocuri și ștafete', randuri: ['Pornesc repede la semn', 'Verde: alerg. Roșu: mă opresc', 'Ștafeta: plec după atingerea palmei', 'Aerul intră pe nas, iese pe gură', 'Încurajez echipa'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Pornim repede la semn. La ștafetă plecăm după atingerea palmei. Aerul intră pe nas și iese pe gură.' });
  return [
    e('🟢 Semnul verde înseamnă...', 'alergăm', ['ne oprim', 'ne culcăm']),
    e('🔴 Semnul roșu înseamnă...', 'ne oprim', ['alergăm', 'sărim']),
    e('🏁 La ștafetă așteptăm în spatele...', 'liniei', ['porții', 'profesorului']),
    e('✋ Colegul îmi predă ștafeta prin atingerea...', 'palmei', ['nasului', 'pantofului']),
    e('👄 Aerul îl dăm afară pe...', 'gură', ['urechi', 'ochi']),
    e('Pe distanțe lungi alergăm...', 'ușor', ['cât mai tare', 'cu spatele']),
  ];
}
