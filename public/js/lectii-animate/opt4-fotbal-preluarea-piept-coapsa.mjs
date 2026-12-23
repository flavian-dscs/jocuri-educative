// Opționalul Ora de fotbal, clasa a IV-a: preluarea mingii. Ce înseamnă amortizarea; recapitularea preluării
// mingii rostogolite cu interiorul labei piciorului și a preluării cu șiretul plin din amortizare; preluarea cu
// coapsa prin amortizare și, noutatea clasei, preluarea cu pieptul prin amortizare (fără mâini). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-preluarea-piept-coapsa', titlu: 'Preluarea mingii cu pieptul și cu coapsa', icon: '⚽', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-preluarea-piept-coapsa'] };
export const CAPITOLE = ['Pornim', 'Amortizarea', 'Cu coapsa', 'Cu pieptul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['la', '🦶', 'latul'], ['si', '👟', 'șiretul'], ['co', '🦵', 'coapsa'], ['pi', '👕', 'pieptul']], 170, { m: 80 });
const OU = [
  ob('o1', '🥚', 'mâini țepene: mingea sare departe', 170, 170, 80),
  ob('o2', '🤲', 'mâinile cedează: rămâne la noi', 454, 170, 80),
  et('am', 'AMORTIZAREA: retrag ușor partea care atinge mingea', 312, 320, '#bbf7d0', 19),
];
const RECAP = coloanaCuv([['r1', '🦶 mingea rostogolită: cu latul, retrag piciorul'], ['r2', '👟 mingea din aer: cu șiretul, cobor laba odată cu ea'], ['r3', '👀 privesc mingea până se oprește']], 110, { m: 21, bg: '#bfdbfe' }, 80);
const COAPSA = [
  ob('mi', '⚽', 'mingea coboară', 470, 70, 50),
  ob('co', '🦵', 'ridic coapsa spre minge', 312, 190, 110),
  et('c1', '1. ridic coapsa în întâmpinare', 130, 120, '#fde68a', 19),
  et('c2', '2. la atingere, o cobor ușor', 130, 200, '#fde68a', 19),
  et('c3', '3. mingea cade la picioare', 130, 280, '#fde68a', 19),
];
const PIEPT = [
  ob('mi', '⚽', 'mingea vine la piept', 500, 70, 50),
  ob('co', '🧍', '', 312, 190, 120),
  et('p1', 'picioarele depărtate, genunchii îndoiți', 312, 320, '#bfdbfe', 19),
  et('p2', 'brațele lateral, coatele îndoite', 120, 140, '#fecaca', 18),
  et('p3', 'la atingere: retrag umerii', 120, 230, '#bbf7d0', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. A prelua mingea înseamnă a o opri și a o ține lângă tine, ca s-o poți pasa sau conduce. Azi învățăm să preluăm mingea care vine prin aer: cu coapsa și cu pieptul.', s: { obiecte: START } },

  // Amortizarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Secretul se numește amortizare. Gândește-te la un ou aruncat spre tine: dacă îl prinzi cu mâinile țepene, se sparge. Dacă retragi ușor mâinile odată cu el, rămâne întreg.', s: { obiecte: OU } },
  { c: 'B', poza: 'arata', t: 'La fel cu mingea: în clipa în care ne atinge, retragem ușor partea corpului care o atinge. Mingea își pierde viteza și cade lângă noi, în loc să sară departe.', s: { obiecte: cu(OU, 'am', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să amortizezi mingea?', var: ['retrag ușor partea care o atinge', 'împing tare spre minge', 'mă feresc de minge'], corect: 'retrag ușor partea care o atinge', bine: 'Corect! Așa mingea se liniștește și rămâne la noi.', rau: 'Dacă împingem spre minge, sare departe. Amortizarea înseamnă să retragem ușor partea care o atinge.' } },
  { c: 'B', poza: 'arata', t: 'Ne amintim din clasa a treia: mingea rostogolită o preluăm cu latul, retrăgând puțin piciorul. Mingea care cade din aer o preluăm cu șiretul plin: coborâm laba piciorului odată cu ea, până la sol.', s: { obiecte: RECAP } },
  { c: 'B', q: { text: 'Cu ce preluăm, de obicei, mingea rostogolită pe sol?', var: ['cu latul', 'cu pieptul', 'cu genunchiul'], corect: 'cu latul', bine: 'Bravo! Interiorul labei e cea mai sigură suprafață pentru mingea de pe sol.', rau: 'Mingea rostogolită o preluăm cu latul, adică interiorul labei piciorului.' } },

  // Cu coapsa
  { cap: 2, c: 'B', poza: 'arata', t: 'Când mingea coboară din aer la înălțimea coapsei, o preluăm cu coapsa. Stăm pe piciorul de sprijin, ușor îndoit, cu brațele lateral pentru echilibru, și privim mingea.', s: { obiecte: cu(COAPSA, 'mi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ridicăm coapsa în întâmpinarea mingii. În clipa atingerii, o coborâm ușor. Mingea se oprește pe coapsă și cade la picioarele noastre. Apoi o preluăm cu latul sau cu șiretul.', s: { obiecte: cu(COAPSA, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La preluarea cu coapsa, ce faci în clipa în care mingea te atinge?', var: ['cobor ușor coapsa', 'ridic coapsa brusc', 'țin coapsa țeapănă'], corect: 'cobor ușor coapsa', bine: 'Corect! Coapsa cedează, iar mingea cade la picioare.', rau: 'Dacă ridici coapsa brusc sau o ții țeapănă, mingea sare. O cobori ușor, ca s-o amortizezi.' } },

  // Cu pieptul
  { cap: 3, c: 'B', poza: 'arata', t: 'Când mingea vine la înălțimea pieptului, o preluăm cu pieptul. Ne așezăm în fața ei, cu picioarele depărtate și genunchii ușor îndoiți.', s: { obiecte: cu(PIEPT, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele stau lateral, cu coatele îndoite, departe de minge. Atenție: mingea nu o atingem cu mâna sau cu brațul. Ar fi henț, adică joc cu mâna, și se acordă lovitură liberă adversarilor.', s: { obiecte: cu(PIEPT, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În clipa în care mingea atinge pieptul, retragem ușor umerii și pieptul înapoi. Mingea își pierde viteza și cade în fața noastră, la picioare.', s: { obiecte: cu(PIEPT, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stau brațele la preluarea cu pieptul?', var: ['lateral, departe de minge', 'în fața pieptului', 'ridicate deasupra capului'], corect: 'lateral, departe de minge', bine: 'Corect! Așa nu atingi mingea cu mâna.', rau: 'Brațele în față ar atinge mingea, iar asta e henț. Le ținem lateral, cu coatele îndoite.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă stau țeapăn, cu pieptul înainte?' },
  { c: 'B', poza: 'arata', t: 'Atunci mingea sare departe de tine și o poate lua adversarul. Pieptul trebuie să cedeze ca o pernă. După preluare, ridicăm privirea și căutăm un coleg liber.' },
  { c: 'B', q: { text: 'De ce sare mingea departe la o preluare cu pieptul?', var: ['pieptul a fost țeapăn', 'umerii s-au retras', 'genunchii au fost îndoiți'], corect: 'pieptul a fost țeapăn', bine: 'Bravo! Fără amortizare, mingea ricoșează.', rau: 'Umerii retrași și genunchii îndoiți ajută. Mingea sare departe când pieptul stă țeapăn.' } },
  { c: 'B', q: { text: 'Mingea vine prin aer, la înălțimea pieptului. Cum o preiei?', var: ['cu pieptul, prin amortizare', 'cu mâinile', 'cu vârful piciorului'], corect: 'cu pieptul, prin amortizare', bine: 'Corect! Cu brațele lateral și umerii retrași la atingere.', rau: 'Jucătorii de câmp nu prind mingea cu mâinile. La înălțimea pieptului o preluăm cu pieptul, prin amortizare.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum preluăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Preluarea prin amortizare', randuri: ['Amortizez: retrag ușor partea care atinge mingea', 'Mingea pe sol: cu latul', 'Mingea din aer, jos: cu șiretul sau cu coapsa', 'La piept: brațele lateral, retrag umerii', 'Nu ating mingea cu mâna: ar fi henț'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Amortizarea înseamnă să retragem ușor partea corpului care atinge mingea. Mingea de pe sol o preluăm cu latul, pe cea din aer cu șiretul, cu coapsa sau cu pieptul. Brațele nu ating mingea.' });
  return [
    e('A amortiza mingea înseamnă să...', null, 'retragi ușor partea care o atinge', ['împingi tare spre ea', 'te ferești de ea']),
    e('La preluarea cu pieptul, umerii...', null, 'se retrag ușor înapoi', ['se ridică brusc', 'împing mingea înainte']),
    e('Mingea atinsă cu mâna de un jucător de câmp este...', null, 'henț', ['gol', 'corner', 'aut']),
    e('🦵 Mingea coboară la înălțimea coapsei. O preiei cu...', 'Mingea coboară la înălțimea coapsei. Cu ce o preiei?', 'coapsa', ['capul', 'pieptul', 'călcâiul']),
    e('După preluare, ridicăm privirea și căutăm...', null, 'un coleg liber', ['arbitrul', 'banca de rezerve']),
    e('Mingea rostogolită pe sol o preluăm cu...', null, 'latul', ['pieptul', 'coapsa', 'genunchiul']),
  ];
}
