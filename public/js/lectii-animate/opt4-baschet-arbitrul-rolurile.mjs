// Opțional „Educație prin minibaschet”, clasa a IV-a: arbitrul, semnalizările vizuale și auditive (fluierul, semnele cu
// mâinile), rolurile îndeplinite prin rotație (component al echipei, arbitru, arbitru de linie, scorer, cronometror)
// și respectarea deciziilor. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-arbitrul-rolurile', titlu: 'Arbitrul, semnalizările și rolurile din echipă', icon: '🧑‍⚖️', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-arbitrul-si-rolurile'] };
export const CAPITOLE = ['Pornim', 'Fluierul și semnele', 'Rolurile', 'Respectăm deciziile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });

const START = [
  { k: 'arb', e: '🧑‍⚖️', l: 'arbitrul', x: 200, y: 160, m: 100 },
  { k: 'fl', e: '📣', l: 'fluierul', x: 424, y: 160, m: 90 },
];
const SEMNE = [
  et('s1', '✊ pumnul ridicat → greșeală personală', 312, 45, '#fecaca'),
  et('s2', '🔄 pumnii rotiți → pași', 312, 100, '#fecaca'),
  et('s3', '✋✋ palmele „driblează” → dublu dribling', 312, 155, '#fecaca'),
  et('s4', '☝️ un deget → 1 punct   ✌️ două degete → 2 puncte', 312, 210, '#bbf7d0'),
  et('s5', '🤚 mâinile în T → minut de pauză', 312, 265, '#bfdbfe'),
  et('s6', '🙅 antebrațele încrucișate → schimbare', 312, 320, '#bfdbfe'),
  et('s7', '👉 brațul întins → direcția de atac', 312, 375, '#e5e7eb'),
];
const ROLURI = rand([['comp', '🏀', 'component al echipei'], ['arbr', '🧑‍⚖️', 'arbitru'], ['linie', '🚩', 'arbitru de linie'], ['scor', '📝', 'scorer'], ['cron', '⏱️', 'cronometror']], 190, { m: 64 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi devii arbitru! Arbitrul conduce jocul: urmărește regulile, oprește jocul la greșeli și spune ce urmează. El vorbește cu fluierul și cu semne ale mâinilor.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Semnalele auditive sunt cele pe care le auzim: fluierul. Semnalele vizuale sunt cele pe care le vedem: semnele cu mâinile și brațele. Arbitrul le folosește împreună: întâi fluieră, apoi arată semnul.', s: { obiecte: cu(START, 'fl', { lumina: true }) } },
  { c: 'B', q: { text: 'Fluierul este un semnal...', var: ['auditiv', 'vizual', 'scris'], corect: 'auditiv', bine: 'Corect! Fluierul se aude.', rau: 'Fluierul se aude, deci e un semnal auditiv. Semnele mâinilor sunt vizuale.' } },

  // Fluierul și semnele
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată semnele pe care le folosim la clasă. Le învățăm ca să le facem noi când suntem arbitri și ca să le înțelegem când suntem jucători.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Pumnul strâns, ridicat, înseamnă greșeală personală. Pumnii care se rotesc unul în jurul celuilalt înseamnă pași. Palmele care „driblează” pe rând înseamnă dublu dribling.', s: { obiecte: cu(SEMNE, ['s1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul ridică două degete după un coș. Ce arată?', var: ['coșul valorează 2 puncte', 'au fost 2 faulturi', 'mai sunt 2 minute'], corect: 'coșul valorează 2 puncte', bine: 'Bravo! Un deget arată 1 punct, două degete 2 puncte.', rau: 'După un coș, degetele arată punctele: două degete, 2 puncte.' } },
  { c: 'B', poza: 'arata', t: 'Mâinile puse în formă de T cer un minut de pauză. Antebrațele încrucișate în fața pieptului arată o schimbare. Brațul întins arată spre coșul pe care atacă echipa care primește mingea.', s: { obiecte: cu(SEMNE, ['s5', 's6', 's7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn face arbitrul pentru o schimbare de jucători?', var: ['încrucișează antebrațele', 'rotește pumnii', 'ridică un deget'], corect: 'încrucișează antebrațele', bine: 'Corect! Apoi rezerva poate intra.', rau: 'Pentru schimbare, arbitrul încrucișează antebrațele în fața pieptului.' } },
  { c: 'C', poza: 'gandeste', t: 'Când sunt arbitru: fluier scurt și tare, apoi semnul, clar, ca să-l vadă toți!' },

  // Rolurile
  { cap: 2, c: 'B', poza: 'arata', t: 'La întreceri, rolurile se schimbă prin rotație, ca fiecare să le încerce pe toate: component al echipei, arbitru, arbitru de linie, scorer, cronometror.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Arbitrul de linie urmărește liniile și ridică brațul când mingea iese afară. Scorerul scrie punctele și greșelile personale. Cronometrorul măsoară timpul. Componentul echipei joacă și își ajută colegii.', s: { obiecte: cu(ROLURI, ['linie', 'scor', 'cron'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine scrie punctele și greșelile personale în foaia de joc?', var: ['scorerul', 'cronometrorul', 'arbitrul de linie'], corect: 'scorerul', bine: 'Bravo! Scorerul ține socoteala.', rau: 'Scorerul scrie punctele și greșelile. Cronometrorul măsoară timpul.' } },
  { c: 'B', q: { text: 'Mingea iese peste linia de margine. Cine ridică brațul?', var: ['arbitrul de linie', 'scorerul', 'un spectator'], corect: 'arbitrul de linie', bine: 'Corect! El urmărește liniile.', rau: 'Arbitrul de linie urmărește liniile și semnalează mingea afară.' } },

  // Respectăm deciziile
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele roluri conduc: arbitrul ia decizii. Altele urmează decizia: jucătorii, scorerul, cronometrorul. Când suntem în rolul care urmează decizia, o respectăm, chiar dacă arbitrul e un coleg.' },
  { c: 'B', poza: 'arata', t: 'Dacă nu suntem de acord, nu strigăm și nu ne certăm. Căpitanul poate întreba politicos la o oprire, iar profesorul ne ajută. Și arbitrul poate greși: îl încurajăm, nu râdem de el.' },
  { c: 'B', q: { text: 'Colegul tău arbitru fluieră un fault pe care tu nu l-ai văzut. Ce faci?', var: ['respect decizia și joc mai departe', 'mă cert cu el', 'ies din joc'], corect: 'respect decizia și joc mai departe', bine: 'Bravo! Respectăm decizia arbitrului.', rau: 'În rolul de jucător respectăm decizia arbitrului, chiar dacă e un coleg.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte semnele și rolurile.', s: { obiecte: [], card: { titlu: '⭐ Arbitrul, semnalizările și rolurile', randuri: ['Fluierul se aude, semnele se văd', 'Pumn ridicat: fault; pumni rotiți: pași', 'Degetele arată punctele; T: minut de pauză', 'Roluri prin rotație: arbitru, scorer, cronometror', 'Respectăm deciziile arbitrului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fluierul e semnal auditiv, semnele mâinilor sunt vizuale. Pumn ridicat: fault; pumni rotiți: pași; palme pe rând: dublu dribling; degetele: punctele; T: minut de pauză; antebrațe încrucișate: schimbare. Scorerul scrie, cronometrorul măsoară timpul.' });
  return [
    e('Pumnii rotiți arată...', null, 'pași', ['fault', 'schimbare']),
    e('Pumnul ridicat arată o...', null, 'greșeală personală', ['schimbare', 'pauză']),
    e('Mâinile în formă de T cer...', null, 'un minut de pauză', ['o schimbare', 'un coș']),
    e('⏱️ Timpul de joc îl măsoară...', 'Cine măsoară timpul de joc?', 'cronometrorul', ['scorerul', 'arbitrul de linie']),
    e('Un deget ridicat după aruncarea liberă înseamnă...', null, '1 punct', ['2 puncte', 'un fault']),
    e('Decizia arbitrului o...', null, 'respectăm', ['certăm', 'schimbăm noi']),
  ];
}
