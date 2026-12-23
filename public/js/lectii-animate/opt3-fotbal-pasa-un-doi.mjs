// Ora de fotbal (opțional), clasa a III-a: acțiuni tactice colective în atac. Pasa (de ce pasăm: mingea circulă mai
// repede decât jucătorul; cui pasăm: colegului liber, demarcat; cum: cu latul, pe jos, cu putere potrivită, în fața
// colegului care aleargă; strigăm numele; după pasă nu stăm pe loc) și combinația „un-doi” (A pasează lui B, aleargă pe
// lângă adversar, B îi returnează imediat mingea, din prima, în spațiul din spatele adversarului).
// Programa: 3-ora-de-fotbal-pasa-un-doi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-pasa-un-doi', titlu: 'Pasa și combinația „un-doi”', icon: '🔁', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-pasa-un-doi'] };
export const CAPITOLE = ['Pornim', 'De ce pasăm', 'Pasa bună', 'Combinația un-doi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('a', '🔴', 'Ana', 120, 220, 80), ob('m', '⚽', '', 170, 260, 34), ob('b', '🔴', 'Bogdan', 320, 100, 80), ob('c', '🔴', 'Cristi', 500, 220, 80), ob('f', '🔵', '', 330, 250, 70)];
const DECE = [ob('pa', '⚽💨', 'mingea pasată: foarte repede', 170, 150, 80), ob('co', '🏃⚽', 'mingea condusă: mai încet', 454, 150, 80), et('n', 'pasând, echipa avansează mai repede și obosește mai puțin', 312, 300, '#e0f2fe', 18)];
const BUNA = coloanaCuv([['b1', '👀 aleg colegul liber, demarcat'], ['b2', '🦶 pasez cu latul, pe jos'], ['b3', '💪 nici prea tare, nici prea încet'], ['b4', '➡️ la colegul care aleargă: în fața lui'], ['b5', '🗣️ îi strig numele, apoi mă mișc']], 60, { m: 20, bg: '#dcfce7' }, 62);
const UNDOI = [
  ob('a', '🔴', 'A', 110, 260, 80), ob('m', '⚽', '', 160, 300, 34), ob('f', '🔵', 'adversarul', 312, 240, 80), ob('b', '🔴', 'B', 300, 90, 80),
  { k: 'u1', w: '① A pasează lui B', c: '#ffffff', m: 20, x: 150, y: 150 },
  { k: 'u2', w: '② A aleargă pe lângă adversar', c: '#ffffff', m: 20, x: 470, y: 340 },
  { k: 'u3', w: '③ B îi dă imediat mingea înapoi, în spatele adversarului', c: '#ffffff', m: 18, x: 450, y: 160 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fotbalul e un joc de echipă: nimeni nu câștigă singur. Azi învățăm cum ne dăm mingea unii altora, adică pasa, și o combinație isteață între doi jucători: un-doi.', s: { obiecte: START } },

  // De ce pasăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea pasată merge mult mai repede decât un jucător care aleargă cu ea. Pasând, echipa ajunge mai repede la poarta adversă și obosește mai puțin.', s: { obiecte: DECE } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu sunt cel mai rapid, nu e mai bine să duc singur mingea?' },
  { c: 'B', poza: 'bucuros', t: 'Nici cel mai rapid jucător nu întrece o minge pasată bine. Și când ții mingea mult, adversarii se strâng în jurul tău. O pasă la momentul potrivit îi lasă pe toți în urmă.' },
  { c: 'B', q: { text: 'De ce pasăm mingea?', var: ['mingea pasată merge mai repede', 'ca să scăpăm de ea', 'ca să stăm pe loc'], corect: 'mingea pasată merge mai repede', bine: 'Corect! Și toată echipa participă la joc.', rau: 'Pasăm pentru că mingea pasată merge mai repede decât un jucător care aleargă cu ea.' } },

  // Pasa bună
  { cap: 2, c: 'B', poza: 'arata', t: 'O pasă bună: alegem un coleg liber, care s-a demarcat. Pasăm cu latul, pe jos, pentru că așa e cel mai precis. Mingea nu pleacă nici prea tare, nici prea încet.', s: { obiecte: cu(BUNA, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg aleargă, nu pasăm acolo unde e acum, ci puțin în fața lui, unde va ajunge. Îi strigăm numele, ca să știe că vine mingea. Iar după pasă nu stăm pe loc: ne mișcăm, ca să putem primi din nou.', s: { obiecte: cu(BUNA, ['b4', 'b5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău aleargă spre poartă. Unde îi pasezi?', var: ['puțin în fața lui', 'în spatele lui', 'drept în picioarele adversarului'], corect: 'puțin în fața lui', bine: 'Bravo! Mingea și colegul se întâlnesc din mers.', rau: 'Colegului care aleargă îi pasăm puțin în fața lui, acolo unde va ajunge.' } },
  { c: 'B', q: { text: 'Ce faci imediat după ce ai pasat?', var: ['mă mișc, ca să primesc din nou', 'stau pe loc și privesc', 'mă duc la marginea terenului'], corect: 'mă mișc, ca să primesc din nou', bine: 'Corect! Pasează și mișcă-te!', rau: 'După pasă nu stăm pe loc. Ne mișcăm într-un loc liber, ca să putem primi din nou.' } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului facem cea mai precisă pasă?', var: ['cu latul', 'cu vârful', 'cu călcâiul'], corect: 'cu latul', bine: 'Corect! Latul are suprafața cea mai mare.', rau: 'Pasa cea mai precisă se face cu latul, adică interiorul labei piciorului.' } },

  // Combinația un-doi
  { cap: 3, c: 'B', poza: 'arata', t: 'Combinația un-doi se face între doi coechipieri, ca să treacă de un adversar. Jucătorul A are mingea, iar în fața lui e un adversar. A îi pasează mingea lui B, un coleg aflat lângă el.', s: { obiecte: cu(UNDOI, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Imediat după pasă, A aleargă pe lângă adversar. B nu oprește mingea: i-o dă înapoi lui A din prima, adică dintr-o singură atingere, în spațiul liber din spatele adversarului.', s: { obiecte: cu(UNDOI, ['u2', 'u3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarul s-a uitat după minge și a rămas în urmă. A primește mingea din mers și pleacă spre poartă. Un, pasa lui A. Doi, pasa înapoi a lui B. De aici vine și numele.', s: { obiecte: UNDOI } },
  { c: 'C', poza: 'gandeste', t: 'Deci B trebuie să dea mingea repede, fără s-o oprească?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Dacă B oprește mingea, adversarul are timp să se întoarcă. Un-doi reușește doar când e rapid.' },
  { c: 'B', q: { text: 'La un-doi, ce face A după ce îi pasează lui B?', var: ['aleargă pe lângă adversar', 'rămâne pe loc', 'se întoarce spre poarta lui'], corect: 'aleargă pe lângă adversar', bine: 'Corect! Așa ajunge în spațiul liber, unde primește mingea înapoi.', rau: 'După pasă, A aleargă pe lângă adversar, ca să primească mingea în spatele lui.' } },
  { c: 'B', q: { text: 'Cum îi dă B mingea înapoi lui A?', var: ['din prima, într-o singură atingere', 'după ce o oprește și se uită', 'cu mâna'], corect: 'din prima, într-o singură atingere', bine: 'Bravo! Viteza face combinația să reușească.', rau: 'B returnează mingea din prima, fără s-o oprească, ca adversarul să nu aibă timp.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum pasăm și cum facem un-doi.', s: { obiecte: [], card: { titlu: '⭐ Pasa și un-doi', randuri: ['Pasăm colegului liber, cu latul, pe jos', 'Puterea potrivită; în fața colegului care aleargă', 'Strig numele, apoi mă mișc', 'Un-doi: pasez, alerg pe lângă adversar', 'Colegul îmi dă mingea înapoi din prima'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pasăm colegului liber, cu latul, pe jos, cu putere potrivită. La un-doi, A pasează lui B, aleargă pe lângă adversar, iar B îi returnează mingea din prima.' });
  return [
    e('Câți jucători fac combinația un-doi?', null, 'doi coechipieri', ['un singur jucător', 'toată echipa, pe rând']),
    e('Pasa o dăm unui coleg...', null, 'liber', ['marcat strâns de doi adversari', 'care stă jos']),
    e('La un-doi, mingea ajunge înapoi la A...', null, 'în spatele adversarului', ['în mâinile portarului', 'afară din teren']),
    e('O pasă prea încet...', null, 'poate fi luată de adversar', ['ajunge mereu la coleg', 'e cea mai bună']),
    e('Înainte de pasă, îi strigăm colegului...', null, 'numele', ['scorul', 'ora']),
    e('„Din prima” înseamnă...', null, 'dintr-o singură atingere', ['după trei atingeri', 'cu mâna']),
  ];
}
