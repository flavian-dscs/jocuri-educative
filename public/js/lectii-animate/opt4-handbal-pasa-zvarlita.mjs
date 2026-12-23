// Opțional Minihandbal, clasa a IV-a: ținerea mingii cu o mână prin apucare și ducerea ei în diferite planuri;
// pasa zvârlită de deasupra umărului și pasa zvârlită din dreptul șoldului și de mai jos. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-pasa-zvarlita', titlu: 'Ținerea mingii cu o mână și pasa zvârlită', icon: '🤾', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-pasarea-zvarlita'] };
export const CAPITOLE = ['Pornim', 'Mingea într-o mână', 'Pasele: de sus și de la șold', 'Pasa bună', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['mana', '✋', 'mingea într-o mână'], ['sus', '🤾', 'de deasupra umărului'], ['sold', '↘️', 'din dreptul șoldului']], 170, { m: 90 });
const APUCARE = [
  ob('mana', '🖐️', 'degetele răsfirate, pe minge', 160, 160, 90),
  ob('minge', '🤾', 'mingea ținută doar cu o mână', 464, 160, 90),
  et('pl', 'sus · lateral · jos · înapoi', 312, 310, '#bfdbfe', 21),
];
const SUS = [
  et('1', '1. mingea dusă înapoi, deasupra umărului', 312, 70, '#bbf7d0', 20),
  et('2', '2. cotul la înălțimea umărului sau mai sus', 312, 135, '#bbf7d0', 20),
  et('3', '3. piciorul opus în față', 312, 200, '#bbf7d0', 20),
  et('4', '4. brațul vine înainte ca un bici, din încheietură', 312, 265, '#bbf7d0', 20),
  et('5', '5. degetele îndreaptă mingea spre coleg', 312, 330, '#bbf7d0', 20),
];
const SOLD = [
  ob('ap', '🙌', 'apărătorul cu brațele sus', 160, 140, 80),
  ob('cop', '🤾', 'pasa pe lângă șold, pe sub brațe', 464, 140, 80),
  { k: 'sag', w: '↘ ↘ ↘', c: '#ffffff', m: 30, x: 312, y: 250 },
  et('n', 'brațul coboară lateral; mingea pleacă din dreptul șoldului', 312, 320, '#fde68a', 18),
];
const BUNA = [
  ob('a', '🎯', 'la pieptul colegului sau în fața lui', 140, 160, 70),
  ob('b', '👀', 'mă uit la coleg', 312, 160, 70),
  ob('c', '⚖️', 'nici prea tare, nici prea încet', 484, 160, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În clasa a III-a am pasat mai ales cu două mâini. Acum suntem mai mari și învățăm să ținem mingea de handbal într-o singură mână și să o pasăm zvârlit, ca jucătorii adevărați.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pasa zvârlită pleacă repede și ajunge departe. Avem două feluri: de deasupra umărului și din dreptul șoldului, sau chiar mai jos.' },

  // Mingea într-o mână
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea de minihandbal e mică, potrivită pentru mâna noastră. O apucăm de deasupra, cu degetele bine răsfirate pe ea. Mingea stă pe degete și pe partea de sus a palmei, nu e lipită de toată palma.', s: { obiecte: cu(APUCARE, 'mana', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exersăm ducerea mingii în diferite planuri: o ținem sus, o ducem în lateral, o coborâm jos și o ducem înapoi, fără să cadă. Așa mâna învață să o stăpânească.', s: { obiecte: cu(APUCARE, 'pl', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stau degetele când ținem mingea cu o mână?', var: ['răsfirate pe minge', 'strânse pumn', 'doar două degete'], corect: 'răsfirate pe minge', bine: 'Corect! Degetele răsfirate cuprind mai mult din minge.', rau: 'Degetele stau bine răsfirate pe minge, ca s-o putem ține sigur.' } },

  // Pasa de deasupra umărului
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa zvârlită de deasupra umărului: ducem mingea înapoi, deasupra umărului. Cotul stă la înălțimea umărului sau puțin mai sus. Dacă pasez cu dreapta, piciorul stâng stă în față.', s: { obiecte: cu(SUS, ['1', '2', '3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi brațul vine înainte ca un bici: întâi cotul, apoi antebrațul, la sfârșit încheietura și degetele, care împing mingea spre coleg. După pasă, mâna rămâne îndreptată spre el.', s: { obiecte: cu(SUS, ['4', '5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu împing mingea de la piept, ci o zvârl din spate, pe deasupra umărului!' },
  { c: 'B', q: { text: 'Pasezi zvârlit cu mâna dreaptă. Ce picior stă în față?', var: ['stângul', 'dreptul', 'amândouă, lipite'], corect: 'stângul', bine: 'Corect! Piciorul opus mâinii care pasează stă în față.', rau: 'Piciorul opus brațului care pasează stă în față: pentru dreapta, stângul.' } },
  { c: 'B', q: { text: 'Unde stă cotul la pasa de deasupra umărului?', var: ['la înălțimea umărului sau mai sus', 'lipit de burtă', 'sub genunchi'], corect: 'la înălțimea umărului sau mai sus', bine: 'Bravo! Cotul sus ajută mingea să zboare drept.', rau: 'Cotul stă la înălțimea umărului sau puțin mai sus.' } },

  // Pasa de la șold
  { c: 'B', poza: 'arata', t: 'Uneori apărătorul ține brațele sus și ne acoperă pasa de deasupra umărului. Atunci folosim pasa zvârlită din dreptul șoldului: brațul coboară lateral și mingea pleacă de lângă șold, pe sub brațele lui.', s: { obiecte: SOLD } },
  { c: 'B', poza: 'arata', t: 'Trunchiul se apleacă puțin într-o parte, spre brațul care pasează. Mișcarea brațului e tot ca un bici, dar mai jos. Putem pasa și de mai jos de șold, aproape de genunchi, când apărătorul e foarte aproape.', s: { obiecte: cu(SOLD, 'n', { lumina: true }) } },
  { c: 'B', q: { text: 'Când folosim pasa zvârlită din dreptul șoldului?', var: ['când apărătorul ține brațele sus', 'doar la începutul meciului', 'când nu e niciun apărător aproape'], corect: 'când apărătorul ține brațele sus', bine: 'Corect! Mingea trece pe sub brațele lui.', rau: 'Pasa de la șold trece pe sub brațele ridicate ale apărătorului.' } },

  // Pasa bună
  { cap: 3, c: 'B', poza: 'arata', t: 'O pasă bună ajunge la pieptul colegului sau puțin în fața lui, dacă el aleargă. Ne uităm la el înainte să pasăm și o trimitem nici prea tare, nici prea încet, cât să o poată prinde ușor.', s: { obiecte: BUNA } },
  { c: 'B', poza: 'arata', t: 'Colegul care primește ne arată palmele, ca o țintă, și strigă numele nostru. Când a prins mingea, trage ușor brațele spre piept, ca să o amortizeze.', s: { obiecte: cu(BUNA, 'b', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul aleargă spre poartă. Unde îi trimiți pasa?', var: ['puțin în fața lui', 'în spatele lui', 'la picioarele lui'], corect: 'puțin în fața lui', bine: 'Bravo! Așa o prinde din alergare, fără să se oprească.', rau: 'Colegului care aleargă îi pasăm puțin în fața lui, ca să prindă din mers.' } },
  { c: 'B', q: { text: 'Cât de tare trimitem pasa la un coleg apropiat?', var: ['cât să o poată prinde ușor', 'cât putem de tare', 'foarte încet, să cadă'], corect: 'cât să o poată prinde ușor', bine: 'Corect! Pasa e un cadou pentru coleg, nu o aruncare la poartă.', rau: 'Pasa nu se trimite cu toată forța. O trimitem cât să o poată prinde ușor.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pasa zvârlită.', s: { obiecte: [], card: { titlu: '⭐ Pasa zvârlită', randuri: ['Mingea într-o mână: degetele răsfirate', 'De deasupra umărului: cotul sus, piciorul opus în față', 'Brațul vine ca un bici, din încheietură', 'Din dreptul șoldului: pe sub brațele apărătorului', 'Mă uit la coleg; pasa ajunge la piept sau în fața lui'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ținem mingea cu degetele răsfirate. La pasa de deasupra umărului, cotul e sus și piciorul opus în față, iar brațul vine ca un bici. Pasa de la șold trece pe sub brațele apărătorului. Trimitem mingea la pieptul colegului sau în fața lui.' });
  return [
    e('Mingea de minihandbal o apucăm cu degetele...', null, 'răsfirate', ['strânse pumn', 'încrucișate']),
    e('La pasa zvârlită cu mâna stângă, în față stă piciorul...', null, 'drept', ['stâng', 'niciunul']),
    e('La pasa de deasupra umărului, brațul vine înainte ca un...', null, 'bici', ['ciocan', 'scaun']),
    e('Pasa de la șold trece pe sub...', null, 'brațele apărătorului', ['poartă', 'picioarele mele']),
    e('🎯 Colegului care aleargă îi pasăm...', 'Unde îi pasăm colegului care aleargă?', 'puțin în fața lui', ['în spatele lui', 'peste capul lui']),
    e('Înainte să pasăm, ne uităm la...', null, 'coleg', ['tavan', 'pantofi']),
  ];
}
