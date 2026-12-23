// Ora de fotbal (opțional), clasa a III-a: corpul fotbalistului. Segmentele corpului (cap, gât, trunchi, membrele
// superioare și inferioare); atitudinea corporală corectă (în picioare, în bancă, în poziția de joc); respirația și
// capacitatea pulmonară (cutia toracică se lărgește la inspirație); semnele că nu ne simțim bine (amețeală, respirație
// foarte grea, durere în piept, greață, durere de cap, o durere într-un mușchi) și ce facem: ne oprim și anunțăm
// profesorul. Programa: 3-ora-de-fotbal-postura-sanatatea. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-postura-sanatatea', titlu: 'Corpul fotbalistului: ținuta, respirația și semnele de oboseală', icon: '🧍', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-postura-sanatatea'] };
export const CAPITOLE = ['Pornim', 'Părțile corpului', 'Ținuta corectă', 'Respirația', 'Semnele de alarmă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('j', '🧍', 'corpul meu', 180, 170, 120), ob('m', '⚽', 'mingea', 440, 200, 80)];
const SEGMENTE = [
  ob('corp', '🧍', '', 312, 200, 170),
  et('cap', 'capul', 120, 70, '#bfdbfe'), et('gat', 'gâtul', 500, 70, '#bfdbfe'),
  et('tr', 'trunchiul: piept, spate, abdomen', 312, 340, '#fde68a', 19),
  et('ms', 'membrele superioare: braț, antebraț, mână', 140, 200, '#bbf7d0', 17),
  et('mi', 'membrele inferioare: coapsă, gambă, laba piciorului', 490, 200, '#fecaca', 16),
];
const TINUTA = coloanaCuv([['t1', '👀 capul sus, privirea înainte'], ['t2', '🙆 umerii relaxați, trași ușor înapoi'], ['t3', '🧍 spatele drept, abdomenul strâns ușor'], ['t4', '🦵 greutatea pe ambele picioare']], 80, { m: 21, bg: '#e0f2fe' }, 68);
const POZITIA = [
  ob('p', '🧍', 'poziția de joc', 312, 170, 120),
  et('g', 'genunchii ușor îndoiți', 120, 300, '#bbf7d0', 19), et('t', 'trunchiul puțin aplecat', 312, 340, '#fde68a', 19), et('v', 'greutatea pe partea din față a tălpii', 504, 300, '#bfdbfe', 16),
];
const RESPIRATIE = [
  ob('n', '👃', 'inspirăm pe nas', 160, 140, 80), ob('g', '👄', 'expirăm pe gură', 464, 140, 80),
  et('c', 'cutia toracică se lărgește la inspirație', 312, 280, '#e0f2fe', 20),
];
const SEMNE = coloanaCuv([['s1', '😵 amețesc sau văd încețoșat'], ['s2', '😮‍💨 respir foarte greu, nu-mi trag sufletul'], ['s3', '😣 mă doare în piept sau mă doare capul'], ['s4', '🤢 mi-e greață'], ['s5', '🦵 mă doare un mușchi sau o încheietură']], 60, { m: 20, bg: '#fee2e2' }, 62);
const CE_FAC = coloanaCuv([['f1', '✋ mă opresc din joc'], ['f2', '🧑‍🏫 anunț imediat profesorul'], ['f3', '🪑 stau jos, la umbră, și beau apă'], ['f4', '🚫 nu continui „ca să nu pierdem”']], 80, { m: 22, bg: '#dcfce7' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un fotbalist nu are doar o minge, are și un corp de care trebuie să aibă grijă. Azi învățăm părțile corpului, ținuta corectă, cum respirăm și cum ne dăm seama că nu ne simțim bine.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Credeam că la fotbal contează doar picioarele!' },
  { c: 'B', poza: 'bucuros', t: 'Picioarele lovesc mingea, dar tot corpul lucrează: brațele te țin în echilibru, trunchiul te ajută să te întorci, iar capul vede tot terenul.' },

  // Părțile corpului
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpul are câteva segmente mari: capul, gâtul, trunchiul, membrele superioare și membrele inferioare. Trunchiul are pieptul, spatele și abdomenul.', s: { obiecte: SEGMENTE } },
  { c: 'B', poza: 'arata', t: 'Membrul superior are brațul, antebrațul și mâna. Membrul inferior are coapsa, gamba și laba piciorului. La fotbal lovim mingea mai ales cu laba piciorului.', s: { obiecte: cu(SEGMENTE, ['ms', 'mi'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce segment fac parte coapsa și gamba?', var: ['din membrul inferior', 'din membrul superior', 'din trunchi'], corect: 'din membrul inferior', bine: 'Corect! Coapsa, gamba și laba piciorului formează membrul inferior.', rau: 'Coapsa și gamba sunt părți ale piciorului, adică ale membrului inferior.' } },
  { c: 'B', q: { text: 'Pieptul, spatele și abdomenul formează...', var: ['trunchiul', 'gâtul', 'brațul'], corect: 'trunchiul', bine: 'Bravo! Trunchiul este partea din mijloc a corpului.', rau: 'Pieptul, spatele și abdomenul alcătuiesc trunchiul.' }, s: { obiecte: cu(SEGMENTE, 'tr', { lumina: true }) } },

  // Ținuta corectă
  { cap: 2, c: 'B', poza: 'arata', t: 'Atitudinea corporală corectă înseamnă să ne ținem corpul drept: capul sus, umerii relaxați și trași ușor înapoi, spatele drept, greutatea pe ambele picioare. Așa respirăm mai bine și nu ne obosește spatele.', s: { obiecte: TINUTA } },
  { c: 'B', poza: 'arata', t: 'Ținuta contează și în bancă: stăm cu spatele lipit de spătar și tălpile pe podea, nu cocoșați deasupra caietului. Ghiozdanul îl purtăm pe ambii umeri.', s: { obiecte: cu(TINUTA, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe teren avem poziția de joc: genunchii ușor îndoiți, trunchiul puțin aplecat înainte, greutatea pe partea din față a tălpii. Din ea pornim repede în orice direcție.', s: { obiecte: POZITIA } },
  { c: 'B', q: { text: 'Care este ținuta corectă când stăm în picioare?', var: ['spatele drept și capul sus', 'umerii aduși în față', 'capul plecat în jos'], corect: 'spatele drept și capul sus', bine: 'Corect! Așa respirăm mai bine și vedem tot terenul.', rau: 'Ținuta corectă: spatele drept, umerii relaxați, capul sus.' } },
  { c: 'B', q: { text: 'În poziția de joc, genunchii sunt...', var: ['ușor îndoiți', 'complet întinși', 'lipiți de piept'], corect: 'ușor îndoiți', bine: 'Bravo! Genunchii ușor îndoiți ne lasă să pornim repede.', rau: 'În poziția de joc, genunchii sunt ușor îndoiți, ca niște arcuri.' }, s: { obiecte: cu(POZITIA, 'g', { lumina: true }) } },

  // Respirația
  { cap: 3, c: 'B', poza: 'arata', t: 'Când alergăm, mușchii au nevoie de mai mult aer. Inspirăm pe nas și expirăm pe gură, liniștit, în ritmul pașilor.', s: { obiecte: RESPIRATIE } },
  { c: 'B', poza: 'arata', t: 'La inspirație, cutia toracică se lărgește ca un balon, iar la expirație se strânge la loc. Cât aer pot primi plămânii se numește capacitate pulmonară. Ea crește când facem sport des și ne ținem drept.', s: { obiecte: cu(RESPIRATIE, 'c', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă stau cocoșat, plămânii au mai puțin loc?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pieptul strâns nu se poate lărgi bine. Cu spatele drept respiri mai ușor și obosești mai greu.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu cutia toracică atunci când inspirăm?', var: ['se lărgește', 'se strânge', 'rămâne la fel'], corect: 'se lărgește', bine: 'Corect! Se lărgește ca să intre aerul în plămâni.', rau: 'La inspirație, cutia toracică se lărgește; la expirație se strânge.' } },

  // Semnele de alarmă
  { cap: 4, c: 'B', poza: 'arata', t: 'Corpul ne spune când ceva nu e în regulă. Semnele de alarmă sunt: amețeala, respirația foarte grea, durerea în piept sau de cap, greața, durerea într-un mușchi sau într-o încheietură.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Dacă simți unul dintre ele, te oprești din joc și anunți imediat profesorul. Stai jos, la umbră, și bei apă. Nu continui „ca să nu pierdem meciul”: sănătatea e mai importantă decât scorul.', s: { obiecte: CE_FAC } },
  { c: 'B', q: { text: 'În timpul jocului amețești. Ce faci?', var: ['mă opresc și anunț profesorul', 'continui până la final', 'alerg mai repede'], corect: 'mă opresc și anunț profesorul', bine: 'Corect! Profesorul te ajută să te simți bine.', rau: 'Amețeala e un semn de alarmă: te oprești și anunți profesorul.' } },
  { c: 'B', q: { text: 'Un coleg spune că îl doare pieptul. Ce faci?', var: ['anunț profesorul', 'râd de el', 'îi spun să mai joace'], corect: 'anunț profesorul', bine: 'Bravo! Ai grijă de colegul tău.', rau: 'Durerea în piept e un semn de alarmă. Anunțăm imediat profesorul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum avem grijă de corpul nostru la fotbal.', s: { obiecte: [], card: { titlu: '⭐ Corpul fotbalistului', randuri: ['Segmentele: cap, gât, trunchi, membre superioare și inferioare', 'Ținuta: spatele drept, capul sus, umerii relaxați', 'Poziția de joc: genunchii ușor îndoiți', 'Inspirăm pe nas, expirăm pe gură', 'Mă simt rău: mă opresc și anunț profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Corpul are cap, gât, trunchi și membre. Ținuta corectă: spatele drept, capul sus. Inspirăm pe nas, expirăm pe gură. Când nu ne simțim bine, ne oprim și anunțăm profesorul.' });
  return [
    e('Brațul, antebrațul și mâna formează...', null, 'membrul superior', ['membrul inferior', 'trunchiul']),
    e('La alergare, aerul îl inspirăm pe...', null, 'nas', ['ureche', 'gură, cu dinții strânși']),
    e('Cât aer pot primi plămânii se numește...', null, 'capacitate pulmonară', ['viteză de alergare', 'forța piciorului']),
    e('Ghiozdanul îl purtăm...', null, 'pe ambii umeri', ['pe un singur umăr', 'în mână, târât']),
    e('Care este un semn de alarmă?', null, 'amețeala', ['zâmbetul', 'o pasă reușită']),
    e('Când ne doare un mușchi în timpul jocului...', null, 'anunțăm profesorul', ['jucăm mai tare', 'nu spunem nimănui']),
  ];
}
