// Opțional „Educație prin minibaschet”, clasa a IV-a: abaterile frecvente de la regulament: pașii, dublul dribling,
// mingea ieșită din teren, mingea jucată intenționat cu piciorul; semnalele arbitrului și consecințele abaterilor
// (mingea trece la adversari, care o repun din afara terenului). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-abaterile', titlu: 'Abaterile frecvente: pașii și dublul dribling', icon: '🚫', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-abaterile-frecvente'] };
export const CAPITOLE = ['Pornim', 'Pașii', 'Dublul dribling', 'Alte abateri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['pasi', '👣', 'pașii'], ['dd', '✋✋', 'dublul dribling'], ['afara', '↗️', 'afară'], ['picior', '🦶', 'piciorul']], 170, { m: 80 });
const PASI_EX = [
  et('p1', '👣👣👣 trei pași cu mingea în mâini', 312, 80, '#fecaca', 21),
  et('p2', '🔄 piciorul pivot mutat sau târât', 312, 150, '#fecaca', 21),
  et('p3', '🏃 alergăm cu mingea ținută în brațe', 312, 220, '#fecaca', 21),
  { k: 'semn', e: '🧑‍⚖️', l: 'semnul: pumnii se rotesc unul în jurul celuilalt', x: 312, y: 310, m: 60 },
];
const DD_EX = [
  et('d1', '✋✋ driblăm cu ambele mâini deodată', 312, 90, '#fecaca', 21),
  et('d2', '🔁 prindem mingea, apoi driblăm din nou', 312, 160, '#fecaca', 21),
  { k: 'semn', e: '🧑‍⚖️', l: 'semnul: palmele „driblează” pe rând, în aer', x: 312, y: 280, m: 60 },
];
const URMARE = [
  { k: 'fl', e: '📣', l: 'fluierul oprește jocul', x: 150, y: 150, m: 70 },
  { k: 'min', e: '🏀', l: 'mingea trece la adversari', x: 474, y: 150, m: 70 },
  et('rep', 'adversarii repun mingea din afara terenului, lângă locul abaterii', 312, 290, '#bfdbfe', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. O abatere este o greșeală față de regulament, fără contact cu adversarul. Azi învățăm abaterile cele mai dese: pașii, dublul dribling, mingea ieșită afară și mingea lovită cu piciorul.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La o abatere, arbitrul fluieră, arată semnul ei, iar mingea trece la echipa adversă. Nimeni nu e pedepsit personal: doar echipa pierde mingea.', s: { obiecte: URMARE } },
  { c: 'B', q: { text: 'Ce se întâmplă după o abatere?', var: ['mingea trece la adversari', 'jucătorul iese din joc', 'echipa primește un punct'], corect: 'mingea trece la adversari', bine: 'Corect! Adversarii o repun din afara terenului.', rau: 'După o abatere, mingea trece la adversari. Ei o repun din afara terenului.' } },

  // Pașii
  { cap: 1, c: 'B', poza: 'arata', t: 'Pașii: facem mai mult de două pășiri cu mingea în mâini, mutăm sau târâm piciorul pivot, sau alergăm cu mingea ținută în brațe. Mingea se poartă doar driblând.', s: { obiecte: PASI_EX } },
  { c: 'B', poza: 'arata', t: 'Arbitrul arată pașii rotind pumnii unul în jurul celuilalt, în fața pieptului. Apoi arată cu brațul spre coșul pe care va ataca echipa care primește mingea.', s: { obiecte: cu(PASI_EX, 'semn', { lumina: true }) } },
  { c: 'B', q: { text: 'Prinzi mingea din alergare și mai faci trei pași. Ce abatere ai făcut?', var: ['pași', 'dublu dribling', 'nicio abatere'], corect: 'pași', bine: 'Corect! După prindere ai voie la două pășiri.', rau: 'Mai mult de două pășiri cu mingea în mâini înseamnă pași.' } },
  { c: 'C', poza: 'gandeste', t: 'Ca să nu fac pași: driblez, sau prind și mă opresc corect!' },
  { c: 'B', q: { text: 'Cum arată arbitrul greșeala de pași?', var: ['rotește pumnii unul în jurul celuilalt', 'ridică două degete', 'face un T cu mâinile'], corect: 'rotește pumnii unul în jurul celuilalt', bine: 'Bravo! Pumnii care se rotesc arată pașii.', rau: 'Pentru pași, arbitrul rotește pumnii unul în jurul celuilalt.' } },

  // Dublul dribling
  { cap: 2, c: 'B', poza: 'arata', t: 'Dublul dribling are două forme. Prima: driblăm cu ambele mâini deodată. A doua: am driblat, am prins mingea cu ambele mâini, apoi pornim iar driblingul.', s: { obiecte: DD_EX } },
  { c: 'B', poza: 'arata', t: 'După ce ne-am oprit din dribling, putem doar să pasăm, să aruncăm la coș sau să pivotăm. Arbitrul arată dublul dribling mișcând palmele pe rând, în sus și în jos, ca și cum ar dribla cu amândouă.', s: { obiecte: cu(DD_EX, 'semn', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai driblat, ai prins mingea, apoi ai driblat din nou. Ce abatere ai făcut?', var: ['dublu dribling', 'pași', 'fault'], corect: 'dublu dribling', bine: 'Corect! După oprire nu mai pornim un nou dribling.', rau: 'Un nou dribling după ce am prins mingea înseamnă dublu dribling.' } },
  { c: 'B', q: { text: 'Ce poți face după ce ți-ai oprit driblingul?', var: ['să pasezi, să arunci sau să pivotezi', 'să driblezi iar', 'să alergi cu mingea'], corect: 'să pasezi, să arunci sau să pivotezi', bine: 'Bravo! Acestea sunt cele trei alegeri.', rau: 'După oprire nu mai driblăm și nu alergăm cu mingea. Pasăm, aruncăm sau pivotăm.' } },

  // Alte abateri
  { cap: 3, c: 'B', poza: 'arata', t: 'Mingea e afară când atinge linia sau podeaua din afara terenului ori un jucător care stă pe linie sau dincolo de ea. Mingea trece la echipa adversă celei care a atins-o ultima.' },
  { c: 'B', poza: 'arata', t: 'La baschet jucăm mingea cu mâinile. Dacă lovim sau oprim mingea intenționat cu piciorul, e abatere. Dacă mingea ne atinge piciorul din întâmplare, nu e abatere și jocul continuă.' },
  { c: 'B', q: { text: 'Mingea te lovește din întâmplare în picior. Ce urmează?', var: ['jocul continuă', 'mingea trece la adversari'], corect: 'jocul continuă', bine: 'Corect! Doar lovirea intenționată cu piciorul e abatere.', rau: 'Atingerea întâmplătoare cu piciorul nu e abatere. Doar cea intenționată.' } },
  { c: 'B', poza: 'arata', t: 'Abaterile nu sunt o rușine: toți le facem când învățăm. Când arbitrul fluieră, ne oprim, lăsăm mingea jos sau i-o dăm arbitrului și ne întoarcem repede în apărare.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte abaterile frecvente.', s: { obiecte: [], card: { titlu: '⭐ Abaterile frecvente', randuri: ['Pași: mai mult de două pășiri sau pivotul mutat', 'Dublu dribling: cu ambele mâini sau din nou după oprire', 'Linia e afară; mingea trece la adversari', 'Piciorul intenționat e abatere, cel întâmplător nu', 'Urmarea: mingea trece la echipa adversă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pașii: mai mult de două pășiri cu mingea în mâini sau mutarea piciorului pivot. Dublul dribling: dribling cu ambele mâini sau un nou dribling după oprire. După o abatere, mingea trece la adversari.' });
  return [
    e('Arbitrul rotește pumnii. Abaterea este...', null, 'pași', ['dublu dribling', 'fault']),
    e('Driblăm cu ambele mâini deodată. Abaterea este...', null, 'dublu dribling', ['pași', 'aruncare liberă']),
    e('După o abatere, mingea trece la...', null, 'adversari', ['arbitru', 'echipa care a greșit']),
    e('Mingea care atinge linia de margine este...', null, 'afară', ['în teren', 'coș']),
    e('🦶 Lovirea intenționată a mingii cu piciorul este...', 'Ce este lovirea intenționată a mingii cu piciorul?', 'abatere', ['voie', 'coș']),
    e('După oprirea driblingului putem pasa, arunca sau...', null, 'pivota', ['dribla iar', 'alerga cu mingea']),
  ];
}
