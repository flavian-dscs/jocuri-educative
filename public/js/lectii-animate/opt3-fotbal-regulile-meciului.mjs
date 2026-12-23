// Ora de fotbal (opțional), clasa a III-a: meciul de fotbal 6×6. Durata (două reprize a câte 15 minute, cu pauză);
// echipele (5 jucători de câmp și un portar), înlocuirile nelimitate; echipamentul (tricouri de aceeași culoare,
// portarul în altă culoare, jambiere, fără bijuterii); arbitrul și fluierul; lovitura de începere (la începutul
// reprizelor și după gol, de la centrul terenului); mingea de arbitru; aruncarea de la margine (cu ambele mâini, de
// deasupra capului, cu picioarele pe sol); lovitura de la colț; fără ofsaid. Câștigă echipa cu mai multe goluri.
// Reguli de comportament: responsabilitățile în grupă, fair-play față de coechipieri, adversari, arbitru și spectatori.
// Programa: 3-ora-de-fotbal-regulile-meciului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-regulile-meciului', titlu: 'Meciul de fotbal 6×6: regulile jocului', icon: '🏟️', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-regulile-meciului'] };
export const CAPITOLE = ['Pornim', 'Echipele și durata', 'Arbitrul și începerea', 'Mingea iese din teren', 'Fair-play și roluri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TEREN = [
  ob('p1', '🥅', '', 40, 200, 80), ob('p2', '🥅', '', 584, 200, 80), { k: 'mij', w: '┃', c: '#ffffff', m: 220, x: 312, y: 200 }, ob('c', '⚪', 'centrul', 312, 200, 40),
  ob('g1', '🧤', '', 90, 200, 40), ...[0, 1, 2, 3, 4].map((i) => ob(`r${i}`, '🔴', '', 160 + (i % 2) * 70, 90 + i * 55, 36)),
  ob('g2', '🧤', '', 534, 200, 40), ...[0, 1, 2, 3, 4].map((i) => ob(`a${i}`, '🔵', '', 464 - (i % 2) * 70, 90 + i * 55, 36)),
];
const DURATA = coloanaCuv([['d1', '👥 6 jucători: 5 de câmp și un portar'], ['d2', '⏱️ două reprize a câte 15 minute, cu pauză'], ['d3', '🔁 înlocuiri nelimitate'], ['d4', '🏆 câștigă echipa cu mai multe goluri']], 80, { m: 21, bg: '#dcfce7' }, 68);
const ECHIP = [ob('t', '👕', 'tricouri de aceeași culoare', 130, 150, 80), ob('g', '🧤', 'portarul: altă culoare', 312, 150, 80), ob('j', '🛡️', 'jambiere sub ciorapi', 494, 150, 80), et('n', '🚫 fără inele, cercei, ceasuri', 312, 300, '#fee2e2', 21)];
const ARBITRU = [ob('a', '🧑‍⚖️', 'arbitrul', 170, 160, 100), ob('f', '📣', 'fluierul: începe, oprește, reia jocul', 440, 160, 80), et('n', 'decizia arbitrului se respectă', 312, 310, '#e0f2fe', 21)];
const INCEPERE = coloanaCuv([['i1', '⚪ de la centrul terenului'], ['i2', '🕐 la începutul fiecărei reprize'], ['i3', '⚽ după fiecare gol: o execută echipa care a primit golul'], ['i4', '↔️ fiecare echipă în jumătatea ei']], 80, { m: 20, bg: '#fef9c3' }, 68);
const IESIRI = [
  et('m', 'iese pe linia laterală → aruncare de la margine', 312, 80, '#bfdbfe', 19),
  et('c', 'iese pe linia porții, atinsă ultima de un apărător → lovitură de la colț', 312, 160, '#bbf7d0', 17),
  et('s', 'arbitrul oprește jocul fără fault → minge de arbitru', 312, 240, '#fde68a', 19),
  et('o', 'la meciul 6×6 nu există ofsaid', 312, 320, '#fee2e2', 20),
];
const ARUNCARE = coloanaCuv([['a1', '🙌 cu ambele mâini'], ['a2', '↩️ mingea pleacă din spatele capului, pe deasupra lui'], ['a3', '🦶 ambele picioare pe sol, pe linie sau în spatele ei'], ['a4', '👀 cu fața spre teren']], 80, { m: 21, bg: '#dbeafe' }, 68);
const ROLURI = coloanaCuv([['r1', '🧢 căpitanul: salută arbitrul, își încurajează echipa'], ['r2', '⚽ cei de serviciu: aduc și strâng mingile și jaloanele'], ['r3', '🗣️ toți: încurajăm, nu certăm'], ['r4', '🤝 la final: strângem mâna, felicităm adversarii']], 80, { m: 19, bg: '#dcfce7' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm regulile unui meci de fotbal ca la școală: 6 contra 6. Cine știe regulile joacă mai bine și se ceartă mai puțin.', s: { obiecte: TEREN } },

  // Echipele și durata
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare echipă are 6 jucători: 5 jucători de câmp și un portar. Meciul are două reprize a câte 15 minute, cu o pauză între ele. După pauză, echipele schimbă porțile.', s: { obiecte: cu(DURATA, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înlocuirile sunt nelimitate: un jucător poate ieși să se odihnească și poate reveni mai târziu. Așa joacă toți copiii. Câștigă echipa care a marcat mai multe goluri; la goluri egale, meciul se încheie la egalitate.', s: { obiecte: cu(DURATA, ['d3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câți jucători are o echipă la meciul 6×6?', var: ['5 de câmp și un portar', '6 de câmp și un portar', '11 jucători'], corect: '5 de câmp și un portar', bine: 'Corect! În total, 6 jucători.', rau: 'La 6×6, fiecare echipă are 5 jucători de câmp și un portar.' } },
  { c: 'B', q: { text: 'Cât durează meciul?', var: ['două reprize a câte 15 minute', 'o repriză de 5 minute', 'până obosim toți'], corect: 'două reprize a câte 15 minute', bine: 'Bravo! Cu o pauză între reprize.', rau: 'Meciul are două reprize a câte 15 minute.' } },
  { c: 'B', poza: 'arata', t: 'Echipamentul: jucătorii unei echipe poartă tricouri de aceeași culoare, iar portarul are altă culoare. Purtăm jambiere sub ciorapi și nu jucăm cu inele, cercei sau ceasuri.', s: { obiecte: ECHIP } },

  // Arbitrul și începerea
  { cap: 2, c: 'B', poza: 'arata', t: 'Arbitrul conduce meciul. Cu fluierul începe jocul, îl oprește și îl reia. El hotărăște dacă a fost gol, fault sau ieșire. Decizia arbitrului se respectă, chiar dacă nu ne place.', s: { obiecte: ARBITRU } },
  { c: 'B', poza: 'arata', t: 'Lovitura de începere se dă de la centrul terenului: la începutul fiecărei reprize și după fiecare gol. După un gol, începe echipa care a primit golul. Fiecare echipă stă în jumătatea ei de teren.', s: { obiecte: INCEPERE } },
  { c: 'B', q: { text: 'Echipa ta a marcat un gol. Cine dă lovitura de începere?', var: ['echipa care a primit golul', 'echipa noastră', 'arbitrul'], corect: 'echipa care a primit golul', bine: 'Corect! Ea pornește din nou jocul, de la centru.', rau: 'După gol, lovitura de începere o dă echipa care a primit golul.' } },
  { c: 'B', q: { text: 'Arbitrul a hotărât o ieșire cu care nu ești de acord. Ce faci?', var: ['respect decizia și joc mai departe', 'mă cert cu el', 'părăsesc terenul'], corect: 'respect decizia și joc mai departe', bine: 'Bravo! Asta e fair-play.', rau: 'Decizia arbitrului se respectă. Ne vedem de joc.' } },

  // Mingea iese din teren
  { cap: 3, c: 'B', poza: 'arata', t: 'Mingea iese din teren numai când a trecut cu totul peste linie. Dacă iese pe linia laterală, adică pe margine, jocul se reia cu aruncarea de la margine. O execută echipa care nu a atins ultima mingea.', s: { obiecte: cu(IESIRI, 'm', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea de la margine se face cu ambele mâini: mingea pleacă din spatele capului, pe deasupra lui. Ambele picioare stau pe sol, pe linie sau în spatele ei, cu fața spre teren.', s: { obiecte: ARUNCARE } },
  { c: 'B', q: { text: 'Cum se face aruncarea de la margine?', var: ['cu ambele mâini, de deasupra capului', 'cu o mână, de la șold', 'cu piciorul'], corect: 'cu ambele mâini, de deasupra capului', bine: 'Corect! Și cu picioarele pe sol.', rau: 'La aruncarea de la margine folosim ambele mâini, iar mingea pleacă de deasupra capului.' } },
  { c: 'B', poza: 'arata', t: 'Dacă mingea iese pe linia porții, pe lângă poartă, și ultimul a atins-o un apărător, echipa care atacă primește lovitura de la colț. Mingea se așază în colțul terenului, de partea pe unde a ieșit.', s: { obiecte: cu(IESIRI, 'c', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când arbitrul oprește jocul fără să fi fost un fault, de exemplu pentru că un jucător s-a lovit, jocul se reia cu mingea de arbitru: arbitrul lasă mingea să cadă, iar ea poate fi jucată după ce atinge pământul.', s: { obiecte: cu(IESIRI, 's', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit la televizor de ofsaid. Ce e asta?' },
  { c: 'B', poza: 'bucuros', t: 'Este o regulă a fotbalului mare, pe care o vei învăța mai târziu. La meciul nostru 6×6 nu există ofsaid, așa că poți primi mingea oriunde pe teren.', s: { obiecte: cu(IESIRI, 'o', { lumina: true }) } },
  { c: 'B', q: { text: 'Un apărător a trimis mingea peste linia propriei porți, pe lângă poartă. Ce urmează?', var: ['lovitura de la colț', 'aruncarea de la margine', 'lovitura de începere'], corect: 'lovitura de la colț', bine: 'Corect! Pentru echipa care atacă.', rau: 'Mingea ieșită pe linia porții, atinsă ultima de un apărător, aduce lovitura de la colț.' } },
  { c: 'B', q: { text: 'Un jucător s-a lovit și arbitrul a oprit jocul. Cum se reia?', var: ['cu mingea de arbitru', 'cu lovitura de la colț', 'cu lovitura de pedeapsă'], corect: 'cu mingea de arbitru', bine: 'Bravo! Arbitrul lasă mingea să cadă.', rau: 'Când jocul e oprit fără fault, se reia cu mingea de arbitru.' } },

  // Fair-play și roluri
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare are o responsabilitate în grupă. Căpitanul salută arbitrul și își încurajează echipa. Cei de serviciu aduc și strâng mingile și jaloanele. Toți ne încurajăm coechipierii și nu certăm pe nimeni pentru o greșeală.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă respect față de coechipieri, adversari, arbitru și spectatori. La final strângem mâna și îi felicităm pe adversari, fie că am câștigat, fie că am pierdut.', s: { obiecte: cu(ROLURI, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut meciul. Ce faci la final?', var: ['strâng mâna și felicit adversarii', 'plec supărat, fără să salut', 'spun că arbitrul a fost de vină'], corect: 'strâng mâna și felicit adversarii', bine: 'Corect! Așa face un jucător adevărat.', rau: 'Indiferent de scor, la final strângem mâna și felicităm adversarii.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile meciului 6×6.', s: { obiecte: [], card: { titlu: '⭐ Meciul 6×6', randuri: ['5 jucători de câmp și un portar; înlocuiri nelimitate', 'Două reprize a câte 15 minute', 'Începerea: de la centru, la început și după gol', 'Margine: aruncare cu două mâini; linia porții: colț; fără ofsaid', 'Respectăm arbitrul, felicităm adversarii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La 6×6: 5 jucători de câmp și un portar, două reprize a câte 15 minute, înlocuiri nelimitate, fără ofsaid. Mingea ieșită pe margine: aruncare de la margine; pe linia porții, de la un apărător: lovitură de la colț.' });
  return [
    e('Înlocuirile la meciul 6×6 sunt...', null, 'nelimitate', ['interzise', 'doar două']),
    e('Lovitura de începere se dă de la...', null, 'centrul terenului', ['colțul terenului', 'poartă']),
    e('Mingea a ieșit pe linia laterală. Urmează...', null, 'aruncarea de la margine', ['lovitura de la colț', 'mingea de arbitru']),
    e('La aruncarea de la margine, picioarele sunt...', null, 'pe sol', ['în aer, sărind', 'pe minge']),
    e('Ofsaidul la meciul 6×6...', null, 'nu există', ['se fluieră mereu', 'e doar la portar']),
    e('Câștigă echipa care...', null, 'a marcat mai multe goluri', ['a alergat mai mult', 'are tricouri mai frumoase']),
  ];
}
