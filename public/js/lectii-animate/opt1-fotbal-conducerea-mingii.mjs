// Ora de fotbal (opțional), clasa I: Conducerea mingii cu interiorul labei piciorului – atingeri mici, mingea aproape
// de picior, privirea la minge și înainte, viteza potrivită, slalomul printre jaloane (precizie în conducerea mingii).
// Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-conducerea-mingii', titlu: 'Conducerea mingii cu latul', icon: '🏃', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-conducerea-mingii'] };
export const CAPITOLE = ['Pornim', 'Atingeri mici', 'Privirea', 'Slalom', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('eu', '🏃', '', 200, 180, 110), ob('minge', '⚽', '', 290, 230, 44), { k: 'drum', w: '→ → →', c: '#ffffff', m: 28, x: 440, y: 230 }, et('cond', 'conduc mingea: alerg cu ea la picior', 312, 330, '#bfdbfe', 20)];
const ATINGERI = [
  ob('eu', '🏃', '', 140, 170, 100),
  ob('m1', '⚽', '', 230, 220, 36), ob('m2', '⚽', '', 310, 220, 36), ob('m3', '⚽', '', 390, 220, 36),
  et('mici', 'atingeri mici, cu latul', 312, 310, '#bbf7d0', 21),
  et('pas', 'mingea la un pas de picior', 312, 360, '#fde68a', 19),
];
const PRIVIRE = [
  ob('ochi', '👀', '', 312, 120, 90),
  et('jos', 'puțin la minge', 170, 230, '#bfdbfe', 21), et('sus', 'apoi înainte', 454, 230, '#bbf7d0', 21),
  et('de', 'văd colegii, jaloanele și poarta', 312, 320, '#fde68a', 19),
];
const SLALOM = [
  ob('start', '🚩', '', 50, 200, 50),
  ob('j1', '🔺', '', 160, 200, 44), ob('j2', '🔺', '', 260, 200, 44), ob('j3', '🔺', '', 360, 200, 44), ob('j4', '🔺', '', 460, 200, 44),
  { k: 'drum', w: '∿∿∿∿∿∿∿∿∿', c: '#ffffff', m: 30, x: 310, y: 140 },
  ob('final', '🏁', '', 570, 200, 50),
  et('ambele', 'cu dreptul și cu stângul', 312, 320, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să alergăm cu mingea la picior. Asta se numește conducerea mingii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Conducem mingea ca să ne apropiem de poartă sau ca să găsim un coleg liber. Mingea rămâne mereu a noastră.' },

  // Atingeri mici
  { cap: 1, c: 'B', poza: 'arata', t: 'Conducem mingea cu latul, partea dinăuntru a labei. O împingem ușor, cu atingeri mici.', s: { obiecte: ATINGERI } },
  { c: 'B', poza: 'arata', t: 'După fiecare atingere, mingea stă aproape, la un pas de picior. Dacă o lovim tare, fuge departe și o pierdem.', s: { obiecte: cu(ATINGERI, ['mici', 'pas'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum atingem mingea când o conducem?', var: ['ușor, cu atingeri mici', 'tare, cât putem', 'cu mâna'], corect: 'ușor, cu atingeri mici', bine: 'Corect! Atingerile mici țin mingea aproape.', rau: 'Mingea o conducem cu atingeri mici și ușoare.' } },
  { c: 'B', poza: 'arata', t: 'Corpul stă puțin aplecat înainte, genunchii puțin îndoiți. Alergăm pe vârfuri, cu pași mici.' },
  { c: 'B', q: { text: 'Cât de departe stă mingea de picior?', var: ['aproape, la un pas', 'foarte departe', 'în spatele nostru'], corect: 'aproape, la un pas', bine: 'Bravo! Așa nu ne-o ia nimeni.', rau: 'Mingea stă aproape, la un pas de picior.' } },

  // Privirea
  { cap: 2, c: 'B', poza: 'arata', t: 'Unde ne uităm? Puțin la minge și apoi înainte. Așa vedem colegii, jaloanele și poarta.', s: { obiecte: PRIVIRE } },
  { c: 'C', poza: 'gandeste', t: 'Dacă mă uit doar la minge, mă ciocnesc de cineva?' },
  { c: 'B', poza: 'bucuros', t: 'Da, se poate! De aceea ridicăm des privirea și vedem ce e în față.' },
  { c: 'B', q: { text: 'Când conduci mingea, unde te uiți?', var: ['la minge și înainte', 'doar la cer', 'doar înapoi'], corect: 'la minge și înainte', bine: 'Corect! Vezi și mingea, și drumul.', rau: 'Ne uităm puțin la minge și apoi înainte.' }, s: { obiecte: cu(PRIVIRE, ['jos', 'sus'], { lumina: true }) } },

  // Slalom
  { cap: 3, c: 'B', poza: 'arata', t: 'Slalomul înseamnă să conducem mingea printre jaloane, în zigzag. Așa învățăm precizia.', s: { obiecte: SLALOM } },
  { c: 'B', poza: 'arata', t: 'Mergem încet la început. Când reușim, mergem mai repede. Nu dărâmăm jaloanele.', s: { obiecte: cu(SLALOM, ['j1', 'j2', 'j3', 'j4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exersăm și cu dreptul, și cu stângul. Un fotbalist bun conduce mingea cu ambele picioare.', s: { obiecte: cu(SLALOM, 'ambele', { lumina: true }) } },
  { c: 'B', q: { text: 'Prima dată la slalom, cum mergi?', var: ['încet, apoi tot mai repede', 'cât de repede pot', 'cu ochii închiși'], corect: 'încet, apoi tot mai repede', bine: 'Bravo! Întâi precizia, apoi viteza.', rau: 'Întâi mergem încet și precis, apoi tot mai repede.' } },
  { c: 'B', q: { text: 'Cu ce picior exersăm conducerea mingii?', var: ['cu ambele picioare', 'doar cu dreptul', 'doar cu stângul'], corect: 'cu ambele picioare', bine: 'Corect! Și cu dreptul, și cu stângul.', rau: 'Exersăm cu ambele picioare.' } },
  { c: 'B', poza: 'arata', t: 'Siguranța: păstrăm distanța față de colegul din față. Dacă mingea fuge, o aducem înapoi fără să împingem pe nimeni.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum conducem mingea.', s: { obiecte: [], card: { titlu: '⭐ Conducerea mingii', randuri: ['Conducem cu latul, cu atingeri mici', 'Mingea stă la un pas de picior', 'Privim la minge și înainte', 'La slalom: întâi încet, apoi repede', 'Exersăm cu ambele picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Conducem mingea cu latul, cu atingeri mici, ca să stea aproape. Privim la minge și înainte. La slalom mergem întâi încet și exersăm cu ambele picioare.' });
  return [
    e('A conduce mingea înseamnă să...', null, 'alergi cu mingea la picior', ['ții mingea în mână', 'stai pe minge']),
    e('Conducem mingea cu...', null, 'latul piciorului', ['călcâiul', 'capul']),
    e('Dacă lovești mingea prea tare, ea...', null, 'fuge departe', ['stă lângă tine', 'se oprește singură']),
    e('🔺 Slalomul se face printre...', 'Slalomul se face printre ce?', 'jaloane', ['bănci', 'mingi de tenis']),
    e('👀 Ridicăm privirea ca să vedem...', 'De ce ridicăm privirea?', 'drumul din față', ['norii', 'șireturile']),
    e('Exersăm conducerea mingii cu...', null, 'ambele picioare', ['un singur deget', 'mâinile']),
  ];
}
