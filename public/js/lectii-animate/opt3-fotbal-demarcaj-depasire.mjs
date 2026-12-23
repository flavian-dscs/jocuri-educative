// Ora de fotbal (opțional), clasa a III-a: acțiuni tactice individuale în atac. Demarcajul (ne eliberăm de adversar ca
// să putem primi mingea: ne mutăm într-un spațiu liber, schimbăm direcția și viteza, ne arătăm și cerem mingea, fără să
// stăm ascunși în spatele adversarului); depășirea adversarului cu mingea (schimbarea de direcție și de viteză, fenta,
// trecerea pe lângă el, nu prin el); jocurile bilaterale cu temă (de exemplu golul valorează dublu după o depășire).
// Programa: 3-ora-de-fotbal-demarcaj-depasire. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-demarcaj-depasire', titlu: 'Demarcajul și depășirea adversarului', icon: '🏃', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-demarcaj-depasire'] };
export const CAPITOLE = ['Pornim', 'Demarcajul', 'Depășirea adversarului', 'Jocul cu temă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ASCUNS = [ob('c', '🔴', 'colegul cu mingea', 120, 200, 80), ob('m', '⚽', '', 170, 240, 34), ob('f', '🔵', 'adversarul', 330, 200, 80), ob('eu', '🔴', 'eu, ascuns în spatele lui', 480, 200, 80)];
const LIBER = [ob('c', '🔴', 'colegul cu mingea', 120, 200, 80), ob('m', '⚽', '', 170, 240, 34), ob('f', '🔵', 'adversarul', 330, 200, 80), ob('eu', '🔴', 'eu, în spațiul liber', 440, 80, 80), { k: 'd', w: '↗ drum liber pentru pasă', c: '#ffffff', m: 20, x: 280, y: 110 }];
const DEMARCAJ = coloanaCuv([['d1', '👀 văd unde e spațiul liber'], ['d2', '🏃 mă mut acolo, schimbând direcția și viteza'], ['d3', '✋ mă arăt și cer mingea: „Aici!”'], ['d4', '🚫 nu stau ascuns în spatele adversarului']], 80, { m: 21, bg: '#dcfce7' }, 68);
const DEPASIRE = coloanaCuv([['p1', '1. mă apropii de adversar cu mingea aproape'], ['p2', '2. fac o fentă sau schimb direcția'], ['p3', '3. accelerez și trec pe lângă el'], ['p4', '4. mingea rămâne la mine, nu îl lovesc']], 80, { m: 20, bg: '#dbeafe' }, 68);
const TEMA = coloanaCuv([['t1', '⚽ joc bilateral = două echipe, față în față'], ['t2', '🎯 „cu temă” = o regulă în plus, de exersat'], ['t3', '⭐ exemplu: golul după o depășire valorează 2 puncte'], ['t4', '⭐ exemplu: primești mingea doar dacă te-ai demarcat']], 80, { m: 19, bg: '#fef9c3' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fotbalul nu se joacă doar cu mingea. Cea mai mare parte din meci alergăm fără ea. Azi învățăm să ne eliberăm ca să primim mingea, adică demarcajul, și să trecem de adversar, adică depășirea.', s: { obiecte: LIBER } },

  // Demarcajul
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite o greșeală des întâlnită: colegul are mingea, iar eu stau chiar în spatele adversarului. Colegul nu-mi poate pasa, pentru că mingea s-ar opri în adversar.', s: { obiecte: ASCUNS } },
  { c: 'B', poza: 'arata', t: 'Demarcajul înseamnă să mă mut într-un spațiu liber, unde colegul are drum liber să-mi paseze. Acum colegul mă vede și mingea poate ajunge la mine.', s: { obiecte: LIBER } },
  { c: 'B', q: { text: 'Ce înseamnă să te demarci?', var: ['să te eliberezi ca să primești mingea', 'să stai lângă adversar', 'să ieși de pe teren'], corect: 'să te eliberezi ca să primești mingea', bine: 'Corect! Te muți acolo unde colegul îți poate pasa.', rau: 'Demarcajul: te eliberezi de adversar, într-un spațiu liber, ca să primești pasa.' } },
  { c: 'B', poza: 'arata', t: 'Cum mă demarc: văd unde e spațiul liber, mă mut acolo schimbând direcția și viteza, ca adversarul să rămână în urmă. Apoi mă arăt și cer mingea, cu vocea sau cu mâna: „Aici!”', s: { obiecte: DEMARCAJ } },
  { c: 'C', poza: 'gandeste', t: 'De ce schimb direcția? Nu e mai simplu să fug drept?' },
  { c: 'B', poza: 'bucuros', t: 'Dacă fugi drept, adversarul fuge lângă tine. Dacă faci un pas într-o parte și apoi țâșnești în cealaltă, el rămâne în urmă și tu ești liber.', s: { obiecte: cu(DEMARCAJ, 'd2', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul are mingea, iar un adversar e între voi. Ce faci?', var: ['mă mut într-un loc liber', 'stau pe loc, în spatele adversarului', 'mă așez jos'], corect: 'mă mut într-un loc liber', bine: 'Bravo! Acum colegul îți poate pasa.', rau: 'În spatele adversarului nu poți primi mingea. Te muți într-un loc liber.' }, s: { obiecte: ASCUNS } },
  { c: 'B', q: { text: 'Cum ceri mingea după ce te-ai demarcat?', var: ['cu vocea sau cu mâna: „Aici!”', 'în tăcere, ascuns', 'strigând la adversar'], corect: 'cu vocea sau cu mâna: „Aici!”', bine: 'Corect! Colegul trebuie să știe că ești liber.', rau: 'Ne arătăm colegului: strigăm „Aici!” sau ridicăm mâna.' } },

  // Depășirea adversarului
  { cap: 2, c: 'B', poza: 'arata', t: 'Depășirea înseamnă să treci de adversar cu mingea la picior. Ne apropiem de el cu mingea aproape, facem o fentă sau schimbăm direcția, apoi accelerăm și trecem pe lângă el.', s: { obiecte: DEPASIRE } },
  { c: 'B', poza: 'arata', t: 'Trecem pe lângă adversar, nu prin el: nu îl împingem și nu îl lovim. Mingea rămâne la noi. După depășire ridicăm privirea: pasăm unui coleg sau șutăm la poartă.', s: { obiecte: cu(DEPASIRE, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce te ajută să depășești un adversar?', var: ['schimbarea de direcție și de viteză', 'împingerea lui', 'oprirea pe loc, cu spatele la el'], corect: 'schimbarea de direcție și de viteză', bine: 'Corect! Fenta și accelerarea îl lasă în urmă.', rau: 'Depășim prin schimbare de direcție și de viteză, nu prin împingere.' } },
  { c: 'B', q: { text: 'Ai trecut de adversar. Ce faci mai departe?', var: ['ridic privirea: pasez sau șutez', 'mă întorc să-l depășesc din nou', 'mă opresc să mă odihnesc'], corect: 'ridic privirea: pasez sau șutez', bine: 'Bravo! Depășirea e utilă doar dacă duce la o pasă sau la un șut.', rau: 'După depășire ridici privirea și alegi: o pasă la un coleg sau un șut.' } },

  // Jocul cu temă
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm demarcajul și depășirea în jocuri bilaterale cu temă. Joc bilateral înseamnă că două echipe joacă una contra celeilalte. „Cu temă” înseamnă că profesorul adaugă o regulă, ca să exersăm ceva anume.', s: { obiecte: TEMA } },
  { c: 'B', poza: 'arata', t: 'De exemplu: golul marcat după o depășire valorează două puncte. Sau: primești mingea doar dacă te-ai demarcat într-un spațiu liber. Tema ne face să folosim în meci ce am învățat.', s: { obiecte: cu(TEMA, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un joc bilateral cu temă?', var: ['un meci cu o regulă în plus, de exersat', 'un joc fără minge', 'un concurs de alergare'], corect: 'un meci cu o regulă în plus, de exersat', bine: 'Corect! Două echipe, plus o temă dată de profesor.', rau: 'Jocul bilateral cu temă e un meci între două echipe, cu o regulă în plus.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum atacăm, cu mingea și fără ea.', s: { obiecte: [], card: { titlu: '⭐ Demarcaj și depășire', randuri: ['Demarcaj: mă mut într-un spațiu liber', 'Schimb direcția și viteza, apoi cer mingea', 'Nu stau ascuns în spatele adversarului', 'Depășire: fentă, accelerare, pe lângă adversar', 'Joc cu temă: exersăm în meci ce am învățat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Demarcajul: te muți într-un spațiu liber ca să primești pasa. Depășirea: treci de adversar cu mingea, prin fentă și schimbare de viteză, fără să-l împingi.' });
  return [
    e('Demarcajul îl facem...', null, 'fără minge', ['cu mingea în mână', 'doar cu portarul']),
    e('Depășirea adversarului o facem...', null, 'cu mingea la picior', ['fără minge', 'cu mâinile']),
    e('Pentru demarcaj căutăm un spațiu...', null, 'liber', ['plin de adversari', 'în afara terenului']),
    e('Trecem pe lângă adversar fără să-l...', null, 'împingem', ['vedem', 'lăsăm în urmă']),
    e('Joc bilateral înseamnă...', null, 'două echipe una contra alteia', ['un singur jucător', 'trei porți']),
    e('După demarcaj, cerem mingea strigând...', null, '„Aici!”', ['„Gata!”', '„Pauză!”']),
  ];
}
