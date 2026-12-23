// Ora de fotbal (opțional), clasa a II-a: ce se întâmplă cu inima și respirația când alergăm (pulsul la încheietură
// și la gât, respirația mai rapidă, transpirația, revenirea după efort); segmentele corpului (cap, gât, trunchi,
// membrele superioare și inferioare) și mișcările lor (îndoim, întindem, rotim), cu exemple din fotbal. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-inima-respiratia', titlu: 'Inima, respirația și corpul în fotbal', icon: '❤️', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-inima-respiratia-efort'] };
export const CAPITOLE = ['Pornim', 'Inima', 'Respirația', 'Corpul în mișcare', 'Regula'];

const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const START = rand([['ini', '❤️', 'inima'], ['pla', '🫁', 'plămânii'], ['cor', '🧍', 'corpul']], 170, { m: 90 });
const PULS = [
  ob('rep', '🧘', 'în repaus: bate liniștit', 170, 160, 90),
  ob('fug', '🏃', 'după alergare: bate repede', 454, 160, 90),
  { k: 'ini', e: '❤️', x: 312, y: 300, m: 60 },
];
const UNDE = rand([['inc', '✋', 'la încheietura mâinii'], ['gat', '🫲', 'pe partea laterală a gâtului']], 170, { m: 90 });
const SEMNE = rand([['res', '🌬️', 'respirăm mai des'], ['tra', '💧', 'transpirăm'], ['obr', '😊', 'obrajii se înroșesc']], 170, { m: 80 });
const SEGMENTE = coloanaCuv([
  ['cap', 'capul și gâtul'],
  ['tru', 'trunchiul: pieptul, spatele, abdomenul'],
  ['sup', 'membrele superioare: brațul, antebrațul, mâna'],
  ['inf', 'membrele inferioare: coapsa, gamba, laba piciorului'],
], 90, { m: 22 }, 70);
const MISCARI = rand([['ind', '↩️', 'îndoim'], ['int', '➡️', 'întindem'], ['rot', '🔄', 'rotim']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La fotbal alergăm mult. Azi aflăm ce fac inima și plămânii când alergăm. Și învățăm părțile corpului care lovesc mingea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Corpul nostru e ca o echipă. Inima pompează sângele. Plămânii aduc aerul. Mușchii mișcă brațele și picioarele.' },

  // Inima
  { cap: 1, c: 'B', poza: 'arata', t: 'Când stăm liniștiți, inima bate rar și liniștit. Când alergăm după minge, mușchii au nevoie de mai multă putere. Atunci inima bate mai repede.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce face inima când alergăm?', var: ['bate mai repede', 'se oprește', 'bate mai rar'], corect: 'bate mai repede', bine: 'Corect! Inima lucrează mai mult, ca să ajute mușchii.', rau: 'Când alergăm, inima bate mai repede. Așa trimite mai mult sânge la mușchi.' }, s: { obiecte: cu(PULS, 'fug', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătăile inimii se numesc puls. Le putem simți cu două degete, la încheietura mâinii sau pe partea laterală a gâtului. Apăsăm ușor și numărăm.', s: { obiecte: UNDE } },
  { c: 'C', poza: 'gandeste', t: 'Am pus degetele la încheietură după fugă. Bate tare și repede!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Dacă te odihnești puțin, pulsul se liniștește din nou. Inima unui copil care face sport des devine puternică.' },
  { c: 'B', q: { text: 'Unde ne putem simți pulsul?', var: ['la încheietura mâinii', 'la vârful nasului', 'pe genunchi'], corect: 'la încheietura mâinii', bine: 'Bravo! Și pe partea laterală a gâtului îl simțim.', rau: 'Pulsul îl simțim la încheietura mâinii sau pe partea laterală a gâtului.' }, s: { obiecte: cu(UNDE, 'inc', { lumina: true }) } },

  // Respirația
  { cap: 2, c: 'B', poza: 'arata', t: 'Când alergăm, respirăm mai des și mai adânc. Mușchii au nevoie de mult aer. Ne mai încălzim, transpirăm, iar obrajii se înroșesc. Sunt semne normale ale efortului.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'După o alergare, cum respirăm?', var: ['mai des', 'deloc', 'mai rar ca în somn'], corect: 'mai des', bine: 'Corect! Plămânii aduc mai mult aer pentru mușchi.', rau: 'După alergare respirăm mai des și mai adânc.' }, s: { obiecte: cu(SEMNE, 'res', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După un sprint ne oprim încet, nu brusc. Mergem puțin, inspirăm pe nas și expirăm pe gură. În câteva minute, respirația și pulsul revin la normal.' },
  { c: 'B', poza: 'arata', t: 'Dacă ne doare în piept, ne amețim sau nu mai putem respira, ne oprim imediat și anunțăm profesorul. Corpul ne spune că are nevoie de pauză.' },
  { c: 'B', q: { text: 'În timpul jocului te amețești. Ce faci?', var: ['mă opresc și anunț profesorul', 'alerg și mai tare', 'nu spun nimănui'], corect: 'mă opresc și anunț profesorul', bine: 'Corect! Profesorul te ajută imediat.', rau: 'Când te simți rău, te oprești și anunți profesorul. Sănătatea e mai importantă decât jocul.' } },

  // Corpul în mișcare
  { cap: 3, c: 'B', poza: 'arata', t: 'Corpul are segmente, adică părți mari. Capul și gâtul. Trunchiul. Membrele superioare, adică brațele. Și membrele inferioare, adică picioarele.', s: { obiecte: SEGMENTE } },
  { c: 'B', poza: 'arata', t: 'La fotbal lucrăm mult cu membrele inferioare: coapsa, gamba și laba piciorului. Cu laba piciorului lovim mingea. Cu coapsa și cu pieptul o oprim. Cu capul o putem trimite mai departe.', s: { obiecte: cu(SEGMENTE, 'inf', { lumina: true }) } },
  { c: 'B', q: { text: 'Coapsa și gamba sunt părți ale...', var: ['membrelor inferioare', 'membrelor superioare', 'capului'], corect: 'membrelor inferioare', bine: 'Bravo! Picioarele sunt membrele inferioare.', rau: 'Coapsa și gamba sunt părți ale picioarelor, adică ale membrelor inferioare.' } },
  { c: 'B', poza: 'arata', t: 'Segmentele se mișcă în articulații: la gât, la umăr, la cot, la încheietură, la șold, la genunchi și la gleznă. Le putem îndoi, le putem întinde și unele le putem roti.', s: { obiecte: MISCARI } },
  { c: 'B', poza: 'arata', t: 'Când lovim mingea, îndoim genunchiul, apoi îl întindem. Când alergăm, brațele se îndoaie din cot și merg înainte și înapoi. La încălzire rotim gleznele și umerii.', s: { obiecte: cu(MISCARI, ['ind', 'int'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu genunchiul când lovim mingea?', var: ['îl îndoim, apoi îl întindem', 'îl ținem mereu țeapăn', 'îl rotim de trei ori'], corect: 'îl îndoim, apoi îl întindem', bine: 'Corect! Așa piciorul prinde putere.', rau: 'Ca să lovim mingea, îndoim genunchiul și apoi îl întindem.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face corpul tău când joci fotbal.', s: { obiecte: [], card: { titlu: '⭐ Inima, respirația și corpul', randuri: ['Alergăm: inima bate mai repede', 'Pulsul: la încheietură sau la gât', 'Respirăm mai des, apoi revenim încet', 'Segmentele: cap, trunchi, brațe, picioare', 'Mișcările: îndoim, întindem, rotim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Când alergăm, inima bate mai repede și respirăm mai des. Pulsul îl simțim la încheietura mâinii sau la gât. Corpul are cap, gât, trunchi, membre superioare și membre inferioare, pe care le îndoim, le întindem și le rotim.' });
  return [
    e('Bătăile inimii se numesc...', null, 'puls', ['respirație', 'transpirație']),
    e('După alergare, inima bate...', null, 'mai repede', ['mai rar', 'deloc']),
    e('🫁 Plămânii ne aduc...', 'Ce ne aduc plămânii?', 'aer', ['apă', 'mâncare']),
    e('Brațele sunt membrele...', null, 'superioare', ['inferioare', 'din trunchi']),
    e('Cu laba piciorului, la fotbal...', null, 'lovim mingea', ['ținem mingea în mână', 'ne pieptănăm']),
    e('Dacă ne doare în piept la efort...', null, 'ne oprim și anunțăm profesorul', ['alergăm mai repede', 'ne ascundem']),
  ];
}
