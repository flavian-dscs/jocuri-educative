// Minihandbal (opțional), clasa a III-a: regulamentul meciului – 2 reprize × 15 minute; schimbările jucătorilor de
// câmp „fată cu fată” și „băiat cu băiat”, iar la portar oricine; eliminarea de 1 minut (jucătorul sancționat este
// înlocuit de un coleg); arbitrii (unul sau doi la centru, unul la masă, la foaia de joc; nu arbitrează profesorul
// uneia dintre echipe); ascultăm semnalizările arbitrului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-regulamentul', titlu: 'Regulile meciului de minihandbal', icon: '📋', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-regulamentul'] };
export const CAPITOLE = ['Pornim', 'Timpul de joc', 'Schimbările', 'Eliminarea și arbitrii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['timp', '⏱️', 'timpul de joc'], ['schimb', '🔄', 'schimbările'], ['elim', '⏳', 'eliminarea'], ['arb', '🧑‍⚖️', 'arbitrii']], 170, { m: 80 });
const TIMP = [
  et('r1', 'repriza 1: 15 minute', 170, 140, '#bfdbfe', 21),
  et('pauza', 'pauză', 312, 220, '#eff6ff', 20),
  et('r2', 'repriza 2: 15 minute', 454, 140, '#bfdbfe', 21),
  et('tot', '2 reprize × 15 minute', 312, 320, '#fde68a', 22),
];
const SCHIMB = [
  et('f', '👧 ➝ 👧  fată cu fată', 312, 90, '#fecaca', 22),
  et('b', '👦 ➝ 👦  băiat cu băiat', 312, 170, '#bfdbfe', 22),
  et('p', '🧤 portarul: oricine, băiat sau fată', 312, 250, '#bbf7d0', 21),
  et('ies', 'întâi iese colegul, apoi intru eu', 312, 330, '#fde68a', 19),
];
const ELIM = [
  { k: 'ceas', e: '⏳', m: 90, x: 160, y: 170 },
  et('e1', 'eliminare: 1 minut, pe bancă', 410, 110, '#fecaca', 20),
  et('e2', 'un coleg intră în locul lui', 410, 180, '#bbf7d0', 20),
  et('e3', 'echipa rămâne completă', 410, 250, '#eff6ff', 20),
];
const ARBITRI = [
  { k: 'a1', e: '🧑‍⚖️', m: 80, x: 160, y: 160, l: 'la centru: unul sau doi' },
  { k: 'a2', e: '📝', m: 80, x: 464, y: 160, l: 'la masă: foaia de joc' },
  et('nu', 'nu arbitrează profesorul uneia dintre echipe', 312, 320, '#fde68a', 18),
];
const SEMNALE = coloanaCuv([['s1', 'fluierul: ne oprim'], ['s2', 'brațul întins: arată echipa care primește mingea'], ['s3', 'pumnii rotiți: greșeală de pași']], 110, { m: 20, bg: '#bfdbfe' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un meci de minihandbal are regulile lui, la fel pentru toți. Azi aflăm cât durează meciul, cum se fac schimbările, ce este eliminarea și ce fac arbitrii.', s: { obiecte: START } },

  // Timpul de joc
  { cap: 1, c: 'B', poza: 'arata', t: 'Meciul de minihandbal are două reprize, a câte cincisprezece minute fiecare. Între ele este o pauză, în care ne odihnim, bem apă și ascultăm sfaturile antrenorului.', s: { obiecte: TIMP } },
  { c: 'B', q: { text: 'Câte reprize are un meci de minihandbal?', var: ['două', 'patru', 'una'], corect: 'două', bine: 'Corect! Două reprize a câte cincisprezece minute.', rau: 'Meciul are două reprize, fiecare de cincisprezece minute.' } },
  { c: 'B', q: { text: 'Cât durează o repriză?', var: ['cincisprezece minute', 'o oră', 'cinci minute'], corect: 'cincisprezece minute', bine: 'Bravo! Iar pauza e între reprize.', rau: 'O repriză durează cincisprezece minute.' }, s: { obiecte: cu(TIMP, ['r1', 'r2'], { lumina: true }) } },

  // Schimbările
  { cap: 2, c: 'B', poza: 'arata', t: 'Știm că în teren sunt mereu doi băieți și două fete. De aceea, schimbările jucătorilor de câmp se fac obligatoriu fată cu fată și băiat cu băiat. La portar, schimbarea e liberă: poate intra oricine, băiat sau fată.', s: { obiecte: SCHIMB } },
  { c: 'B', q: { text: 'O fată din teren iese. Cine intră în locul ei?', var: ['o fată', 'un băiat', 'arbitrul'], corect: 'o fată', bine: 'Corect! Fată cu fată, băiat cu băiat.', rau: 'Schimbările jucătorilor de câmp se fac fată cu fată și băiat cu băiat.' }, s: { obiecte: cu(SCHIMB, 'f', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine poate înlocui portarul?', var: ['oricine, băiat sau fată', 'doar un băiat', 'doar căpitanul echipei adverse'], corect: 'oricine, băiat sau fată', bine: 'Bravo! La portar schimbarea e necondiționată.', rau: 'La portar schimbarea e liberă: poate intra oricine, băiat sau fată.' }, s: { obiecte: cu(SCHIMB, 'p', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când facem o schimbare, colegul care iese părăsește întâi terenul, prin dreptul băncii noastre, iar abia apoi intră cel nou. Altfel, echipa ar avea pentru o clipă un jucător în plus.', s: { obiecte: cu(SCHIMB, 'ies', { lumina: true }) } },

  // Eliminarea și arbitrii
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă un jucător face o greșeală gravă sau se poartă nesportiv, arbitrul îl poate elimina un minut. Jucătorul eliminat stă pe bancă, dar la minihandbal locul lui în teren îl ia un coleg. Echipa rămâne completă.', s: { obiecte: ELIM } },
  { c: 'C', poza: 'gandeste', t: 'Deci la minihandbal, chiar dacă cineva e eliminat, echipa joacă tot cu cinci?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Jucătorul sancționat iese un minut, se gândește la ce a greșit, iar un coleg intră în locul lui. Apoi poate reveni în joc.', s: { obiecte: cu(ELIM, ['e2', 'e3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cât durează eliminarea la minihandbal?', var: ['un minut', 'tot meciul', 'zece minute'], corect: 'un minut', bine: 'Corect! Iar un coleg îi ia locul în teren.', rau: 'Eliminarea durează un minut, iar jucătorul eliminat e înlocuit de un coleg.' } },
  { c: 'B', poza: 'arata', t: 'Meciul îl conduc arbitrii. Unul sau doi arbitri stau pe teren, la centru, și fluieră greșelile. Încă un arbitru stă la masă și completează foaia de joc: golurile, timpul, eliminările. Profesorul uneia dintre echipe nu arbitrează, ca meciul să fie corect pentru toți.', s: { obiecte: ARBITRI } },
  { c: 'B', q: { text: 'De ce nu arbitrează profesorul uneia dintre echipe?', var: ['ca meciul să fie corect pentru ambele echipe', 'pentru că nu are fluier', 'pentru că e prea obosit'], corect: 'ca meciul să fie corect pentru ambele echipe', bine: 'Bravo! Arbitrul trebuie să fie neutru.', rau: 'Arbitrul trebuie să nu țină cu nicio echipă. De aceea, profesorul unei echipe nu arbitrează.' } },
  { c: 'B', poza: 'arata', t: 'Jucătorii acționează după semnalizările arbitrului. La fluier ne oprim. Brațul lui întins arată echipa care primește mingea. Pumnii rotiți unul în jurul celuilalt arată o greșeală de pași. Lăsăm mingea jos și o dăm repede echipei care o primește.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Arbitrul fluieră. Ce faci?', var: ['mă opresc și privesc semnalul lui', 'continui să arunc la poartă', 'mă cert cu el'], corect: 'mă opresc și privesc semnalul lui', bine: 'Corect! Semnalul ne spune ce urmează.', rau: 'La fluierul arbitrului ne oprim și privim semnalul lui.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile meciului.', s: { obiecte: [], card: { titlu: '⭐ Regulile meciului', randuri: ['2 reprize a câte 15 minute', 'Schimbări: fată cu fată, băiat cu băiat', 'La portar intră oricine', 'Eliminare: 1 minut, iar un coleg îi ia locul', 'Ascultăm fluierul și semnalele arbitrului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Meciul are 2 reprize a câte 15 minute. Schimbările se fac fată cu fată și băiat cu băiat, iar la portar intră oricine. Eliminarea durează 1 minut și un coleg îi ia locul celui eliminat. La centru sunt unul sau doi arbitri, iar unul stă la masă.' });
  return [
    e('⏱️ Un meci de minihandbal are...', 'Câte reprize are un meci de minihandbal?', '2 reprize a câte 15 minute', ['4 reprize a câte 30 de minute', 'o repriză de 5 minute']),
    e('Un băiat din teren iese. În locul lui intră...', null, 'un băiat', ['o fată', 'nimeni']),
    e('Pe portar îl poate înlocui...', null, 'oricine, băiat sau fată', ['doar o fată', 'doar arbitrul']),
    e('Eliminarea la minihandbal durează...', null, '1 minut', ['10 minute', 'o repriză']),
    e('📝 Arbitrul de la masă completează...', 'Ce completează arbitrul de la masă?', 'foaia de joc', ['caietul de teme', 'tabla clasei']),
    e('La fluierul arbitrului, jucătorii...', null, 'se opresc', ['aleargă mai tare', 'pleacă acasă']),
  ];
}
