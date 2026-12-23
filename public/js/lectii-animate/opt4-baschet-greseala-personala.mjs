// Opțional „Educație prin minibaschet”, clasa a IV-a: greșeala personală (faultul): contactul interzis cu adversarul
// (împins, ținut, lovit peste mână, blocat în mișcare), semnul arbitrului, notarea în foaia de joc, consecințele
// (repunere de pe margine sau aruncări libere), descalificarea la 5 greșeli personale. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-greseala-personala', titlu: 'Greșeala personală', icon: '✊', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-greseala-personala'] };
export const CAPITOLE = ['Pornim', 'Ce este faultul', 'Ce urmează', 'Cinci greșeli', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = [
  { k: 'arb', e: '🧑‍⚖️', l: 'pumnul ridicat: greșeală personală', x: 312, y: 160, m: 110 },
];
const FAULTURI = [
  et('f1', '🤚 împingem adversarul', 312, 60, '#fecaca', 21),
  et('f2', '✊ îl ținem de braț sau de tricou', 312, 125, '#fecaca', 21),
  et('f3', '👋 îl lovim peste mână sau peste braț', 312, 190, '#fecaca', 21),
  et('f4', '🧱 ne punem brusc în fața lui, în mișcare', 312, 255, '#fecaca', 21),
];
const URMARI = [
  et('u1', 'nu arunca → echipa lui repune mingea de pe margine', 312, 110, '#bfdbfe', 19),
  et('u2', 'arunca la coș → primește aruncări libere', 312, 190, '#bbf7d0', 19),
  et('u3', 'se notează în foaia de joc, la numărul jucătorului', 312, 270, '#fde68a', 19),
];
const CINCI = [
  ...[1, 2, 3, 4, 5].map((i) => ({ k: `g${i}`, w: `${i}`, box: true, bg: i === 5 ? '#fecaca' : '#e5e7eb', m: 26, x: 72 + i * 80, y: 150 })),
  et('desc', 'la a 5-a greșeală personală: jucătorul este descalificat', 312, 260, '#fecaca', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Baschetul e un joc fără lovituri: ne luptăm pentru minge, dar nu ne atingem urât. Când cineva are un contact interzis cu un adversar, face o greșeală personală, numită și fault.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Ce este o greșeală personală?', var: ['un contact interzis cu un adversar', 'o pasă greșită', 'o aruncare ratată'], corect: 'un contact interzis cu un adversar', bine: 'Corect! Abaterea e fără contact, faultul e cu contact.', rau: 'Greșeala personală, sau faultul, este un contact interzis cu adversarul.' } },

  // Ce este faultul
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem fault dacă împingem adversarul, îl ținem de braț sau de tricou, îl lovim peste mână când vrem mingea sau ne punem brusc în calea lui când el e deja în mișcare.', s: { obiecte: FAULTURI } },
  { c: 'B', poza: 'arata', t: 'Și atacantul poate face fault: de exemplu, dacă driblează și împinge cu umărul un apărător care stă corect, pe loc, în fața lui.', s: { obiecte: cu(FAULTURI, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este fault?', var: ['îl țin pe adversar de tricou', 'interceptez pasa lui', 'stau corect în fața lui'], corect: 'îl țin pe adversar de tricou', bine: 'Corect! Ținutul este contact interzis.', rau: 'Intercepția și poziția corectă sunt voie. Ținutul de tricou e fault.' } },
  { c: 'B', poza: 'arata', t: 'Arbitrul fluieră și ridică pumnul strâns. Apoi arată, cu degetele, numărul jucătorului care a greșit, ca scorerul să-l scrie în foaia de joc.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Deci pumnul ridicat e fault, iar pumnii care se rotesc sunt pași!' },

  // Ce urmează
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce urmează după fault? Dacă jucătorul faultat nu arunca la coș, echipa lui primește mingea și o repune de pe linia de margine.', s: { obiecte: cu(URMARI, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă era faultat în timp ce arunca la coș, primește aruncări libere. Dacă mingea a intrat totuși, coșul se acordă și mai primește o aruncare liberă.', s: { obiecte: cu(URMARI, 'u2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un jucător e faultat în timp ce aruncă la coș. Ce primește?', var: ['aruncări libere', 'nimic', 'o minge de arbitru'], corect: 'aruncări libere', bine: 'Bravo! Aruncă de la linie, fără apărare.', rau: 'Jucătorul faultat la aruncare primește aruncări libere.' } },
  { c: 'B', q: { text: 'Un jucător e faultat în timp ce driblează, departe de coș. Ce urmează?', var: ['echipa lui repune mingea de pe margine', 'primește trei aruncări libere'], corect: 'echipa lui repune mingea de pe margine', bine: 'Corect! Nu arunca, deci repunem de pe margine.', rau: 'Dacă nu arunca la coș, echipa lui primește mingea pe margine.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare fault se notează în foaia de joc, la numărul jucătorului care l-a făcut. De aceea se numește greșeală „personală”: e a lui.', s: { obiecte: cu(URMARI, 'u3', { lumina: true }) } },

  // Cinci greșeli
  { cap: 3, c: 'B', poza: 'arata', t: 'Regulamentul spune: jucătorul care ajunge la cinci greșeli personale este descalificat. Iese din joc și nu mai revine în acel meci, iar un coleg de pe bancă intră în locul lui.', s: { obiecte: CINCI } },
  { c: 'B', q: { text: 'La câte greșeli personale este descalificat un jucător?', var: ['la cinci', 'la una', 'la zece'], corect: 'la cinci', bine: 'Corect! A cincea greșeală îl scoate din joc.', rau: 'Regulamentul spune: la cinci greșeli personale, jucătorul e descalificat.' } },
  { c: 'B', poza: 'arata', t: 'Cum evităm faulturile? Apărăm cu picioarele, nu cu mâinile: ne mutăm repede cu pași adăugați, ca să fim înaintea atacantului. Atingem doar mingea și sărim drept în sus.' },
  { c: 'B', q: { text: 'Cum apărăm ca să nu facem fault?', var: ['ne mutăm repede cu picioarele și atingem doar mingea', 'îl ținem ca să nu plece', 'îl împingem ușor'], corect: 'ne mutăm repede cu picioarele și atingem doar mingea', bine: 'Bravo! Apărarea bună vine din picioare.', rau: 'Ținutul și împinsul sunt faulturi. Apărăm cu picioarele și atingem doar mingea.' } },
  { c: 'B', poza: 'arata', t: 'Dacă am făcut un fault, putem ridica mâna, ca semn de fair-play, și îl întrebăm pe adversar dacă e bine. Nu ne certăm cu arbitrul.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este greșeala personală.', s: { obiecte: [], card: { titlu: '⭐ Greșeala personală', randuri: ['Fault = contact interzis: împins, ținut, lovit', 'Semnul: pumnul ridicat, apoi numărul jucătorului', 'Nu arunca: repunere de pe margine', 'Arunca la coș: aruncări libere', 'La 5 greșeli personale: descalificat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Greșeala personală este un contact interzis cu adversarul. Arbitrul ridică pumnul. Dacă cel faultat arunca la coș, primește aruncări libere; altfel echipa lui repune de pe margine. La 5 greșeli personale jucătorul e descalificat.' });
  return [
    e('Greșeala personală se mai numește...', null, 'fault', ['pași', 'coș']),
    e('Semnul de fault este pumnul...', null, 'ridicat', ['rotit', 'ascuns']),
    e('Faultat la aruncare, jucătorul primește...', null, 'aruncări libere', ['o pauză', 'o minge nouă']),
    e('Un jucător e descalificat la a ... greșeală personală.', 'La a câta greșeală personală e descalificat un jucător?', 'cincea', ['doua', 'zecea']),
    e('✊ Faulturile se notează în...', 'Unde se notează faulturile?', 'foaia de joc', ['caietul de teme', 'panou']),
    e('Apărăm corect cu...', null, 'picioarele', ['împinsul', 'ținutul de tricou']),
  ];
}
