// Opțional Minihandbal, clasa a IV-a: regulamentul jocului de minihandbal (schimbări fată cu fată / băiat cu băiat,
// eliminarea de 1 minut, reprize de 15 minute, arbitri), aplicarea regulilor de bază, consecințele abaterilor,
// rolul de arbitru în minihandbal-mixt, semnalizările vizuale și auditive ale arbitrului. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-regulament-arbitru', titlu: 'Regulamentul în joc și rolul de arbitru', icon: '📣', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-regulamentul-si-arbitrul'] };
export const CAPITOLE = ['Pornim', 'Regulile meciului', 'Abaterile și urmările lor', 'Eu sunt arbitru', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['reg', '📋', 'regulile'], ['ab', '⚠️', 'abaterile'], ['arb', '📣', 'arbitrul']], 170, { m: 90 });
const MECI = [
  et('rep', '⏱ două reprize de câte 15 minute', 312, 70, '#bfdbfe', 20),
  et('sch', '🔁 schimbare: fată cu fată, băiat cu băiat', 312, 140, '#bfdbfe', 20),
  et('el', '⏸ eliminare: 1 minut pe bancă', 312, 210, '#bfdbfe', 20),
  et('arb', '📣 arbitrii conduc jocul', 312, 280, '#bfdbfe', 20),
];
const ABATERI = [
  et('a1', '3 pași · 3 secunde · dublu dribling', 180, 80, '#fecaca', 18), et('r1', '→ aruncare liberă pentru adversari', 470, 80, '#bbf7d0', 18),
  et('a2', 'intrare în semicerc (jucător de câmp)', 180, 160, '#fecaca', 18), et('r2', '→ mingea trece la adversari', 470, 160, '#bbf7d0', 18),
  et('a3', 'împins, ținut, lovit', 180, 240, '#fecaca', 18), et('r3', '→ aruncare liberă, poate și eliminare', 470, 240, '#bbf7d0', 18),
  et('a4', 'fault la o ocazie clară de gol', 180, 320, '#fecaca', 18), et('r4', '→ aruncare de pedeapsă', 470, 320, '#bbf7d0', 18),
];
const SEMNALE = [
  ob('fl', '📯', 'fluierul: oprește și pornește jocul', 160, 110, 70),
  ob('br', '👉', 'brațul întins: încotro se dă mingea', 464, 110, 70),
  ob('pa', '🔄', 'mâinile rotite: pași', 160, 270, 70),
  ob('dd', '⬆️⬇️', 'mâinile sus-jos: dublu dribling', 464, 270, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fără reguli, un meci ar fi o încurcătură. Azi recapitulăm regulile minihandbalului, aflăm ce se întâmplă când cineva greșește și, la final, devii tu arbitru!', s: { obiecte: START } },

  // Regulile meciului
  { cap: 1, c: 'B', poza: 'arata', t: 'Meciul de minihandbal are două reprize de câte 15 minute, cu o pauză între ele. Echipele sunt mixte: joacă împreună fete și băieți. De aceea schimbările se fac fată cu fată și băiat cu băiat.', s: { obiecte: cu(MECI, ['rep', 'sch'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru o abatere mai gravă, jucătorul este eliminat 1 minut: stă pe bancă, iar echipa lui joacă un minut cu un jucător mai puțin. Meciul este condus de arbitri, iar deciziile lor se respectă.', s: { obiecte: cu(MECI, ['el', 'arb'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cât durează o repriză la minihandbal?', var: ['15 minute', '45 de minute', '5 minute'], corect: '15 minute', bine: 'Corect! Două reprize de câte 15 minute.', rau: 'O repriză are 15 minute, iar meciul are două reprize.' } },
  { c: 'B', q: { text: 'Iese o fată din teren. Cine intră în locul ei?', var: ['o fată', 'un băiat', 'antrenorul'], corect: 'o fată', bine: 'Bravo! Schimbarea se face fată cu fată.', rau: 'La minihandbal-mixt schimbarea se face fată cu fată și băiat cu băiat.' } },

  // Abaterile și urmările lor
  { cap: 2, c: 'B', poza: 'arata', t: 'Regulile de bază le știi: cel mult 3 pași și 3 secunde cu mingea în mână, fără dublu dribling, iar semicercul e doar al portarului. Dacă cineva le încalcă, mingea trece la adversari.', s: { obiecte: cu(ABATERI, ['a1', 'r1', 'a2', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un jucător împinge, ține sau lovește un adversar, arbitrul dă aruncare liberă, iar pentru o abatere repetată sau periculoasă poate da eliminare de 1 minut. Dacă faultul a stricat o ocazie clară de gol, se dă aruncare de pedeapsă.', s: { obiecte: cu(ABATERI, ['a3', 'r3', 'a4', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un jucător face 4 pași cu mingea. Ce urmează?', var: ['aruncare liberă pentru adversari', 'gol pentru echipa lui', 'nimic'], corect: 'aruncare liberă pentru adversari', bine: 'Corect! Mingea trece la cealaltă echipă.', rau: 'După mai mult de 3 pași, mingea trece la adversari prin aruncare liberă.' } },
  { c: 'B', q: { text: 'Un apărător îl trage de braț pe atacantul care urma să dea sigur gol. Ce se dă?', var: ['aruncare de pedeapsă', 'repunere de la centru', 'nimic'], corect: 'aruncare de pedeapsă', bine: 'Bravo! A stricat o ocazie clară de gol.', rau: 'Când un fault strică o ocazie clară de gol, se dă aruncare de pedeapsă.' } },

  // Eu sunt arbitru
  { cap: 3, c: 'B', poza: 'arata', t: 'Arbitrul vorbește prin semne. Fluierul e semnalul auditiv: oprește și pornește jocul. Apoi arată cu semne vizuale ce s-a întâmplat: brațul întins arată încotro se dă mingea, mâinile rotite înseamnă pași, mâinile mișcate sus-jos înseamnă dublu dribling.', s: { obiecte: SEMNALE } },
  { c: 'B', poza: 'arata', t: 'Când ești tu arbitru: stai aproape de fază, dar nu în calea jucătorilor. Fluieri scurt și clar, faci semnul și arăți direcția. Ești corect cu ambele echipe, chiar dacă prietenul tău e în una dintre ele.', s: { obiecte: cu(SEMNALE, ['fl', 'br'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci un arbitru bun e atent, corect și explică liniștit decizia!' },
  { c: 'B', q: { text: 'Ce semn face arbitrul pentru pași?', var: ['rotește mâinile', 'bate din palme', 'sare pe loc'], corect: 'rotește mâinile', bine: 'Corect! Mâinile rotite înseamnă pași.', rau: 'Pentru pași, arbitrul își rotește mâinile una în jurul celeilalte.' } },
  { c: 'B', q: { text: 'Prietenul tău face o greșeală, iar tu ești arbitru. Ce faci?', var: ['fluier, ca la oricine altcineva', 'mă prefac că nu am văzut', 'îl ajut să scape'], corect: 'fluier, ca la oricine altcineva', bine: 'Bravo! Arbitrul e corect cu toată lumea.', rau: 'Arbitrul aplică aceleași reguli pentru toți, și pentru prieteni.' } },
  { c: 'B', poza: 'arata', t: 'Și când ești jucător, respecți decizia arbitrului, chiar dacă nu îți place. Dacă nu ai înțeles, căpitanul poate întreba politicos. Arbitrul e și el un copil care învață.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile și semnele arbitrului.', s: { obiecte: [], card: { titlu: '⭐ Regulamentul și arbitrul', randuri: ['2 reprize a câte 15 minute', 'Schimbare: fată cu fată, băiat cu băiat', 'Abatere gravă: eliminare 1 minut', 'Ocazie clară stricată prin fault: aruncare de pedeapsă', 'Arbitrul: fluier clar, semn, direcție, corect cu toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Meciul are 2 reprize de 15 minute. Schimbările: fată cu fată, băiat cu băiat. Abaterea gravă: eliminare 1 minut. Faultul care strică o ocazie clară: aruncare de pedeapsă. Arbitrul fluieră, face semnul și arată direcția.' });
  return [
    e('Un meci de minihandbal are două reprize de câte...', null, '15 minute', ['30 de minute', '3 minute']),
    e('Eliminarea la minihandbal durează...', null, '1 minut', ['10 minute', 'tot meciul']),
    e('Un băiat iese din teren. Intră în locul lui...', null, 'un băiat', ['o fată', 'arbitrul']),
    e('📯 Semnalul auditiv al arbitrului este...', 'Care este semnalul auditiv al arbitrului?', 'fluierul', ['tabela', 'mingea']),
    e('Faultul care strică o ocazie clară de gol aduce...', null, 'aruncare de pedeapsă', ['repunere de la centru', 'o pauză']),
    e('Arbitrul arată cu brațul întins...', null, 'încotro se dă mingea', ['unde e vestiarul', 'cine a câștigat']),
  ];
}
