// Științe ale naturii, clasa a IV-a: Proprietățile apei – ce este o proprietate; apa curată e incoloră, transparentă,
// inodoră și fără gust, curge și ia forma vasului; stările și trecerile (topire, înghețare, evaporare, condensare),
// îngheață la zero grade și fierbe la o sută de grade la nivelul mării; gheața ocupă mai mult loc și plutește;
// utilizări în fiecare stare (gheața răcește, apa lichidă o bem, spălăm și irigăm, aburul gătește și calcă);
// apa potabilă și cea nepotabilă. Siguranță: aburul și apa fierbinte ard, nu gustăm apă necunoscută.
// Stările de agregare și circuitul apei sunt în cl3-stari-de-agregare și cl3-circuitul-apei. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietatile-apei', titlu: 'Proprietățile apei. Utilizări ale apei în diferite stări de agregare', icon: '💧', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-proprietatile-apei'] };
export const CAPITOLE = ['Pornim', 'Cum este apa', 'Gheață, apă, vapori', 'La ce folosim apa', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SIMTURI = [
  ...rand([['p1', '👁️', 'culoarea'], ['p2', '👃', 'mirosul'], ['p3', '👅', 'gustul'], ['p4', '🫗', 'forma']], 140, { m: 70 }),
  et('pr', 'PROPRIETATE = o însușire a unui material', 312, 310, '#fde68a', 22),
];
const PAHARE = [
  ob('pa1', '💧', 'apă: lingurița se vede', 170, 140, 100),
  ob('pa2', '🥛', 'lapte: lingurița nu se vede', 454, 140, 100),
  et('pa3', 'Apa curată: INCOLORĂ și TRANSPARENTĂ', 312, 310, '#bfdbfe', 22),
];
const FISA = [
  et('f0', '📋 FIȘA APEI CURATE', 312, 40, '#fde68a', 24),
  et('f1', 'incoloră: nu are culoare', 312, 105, '#f8fafc'),
  et('f2', 'transparentă: vedem prin ea', 312, 165, '#f8fafc'),
  et('f3', 'inodoră: nu are miros', 312, 225, '#f8fafc'),
  et('f4', 'fără gust', 312, 285, '#f8fafc'),
  et('f5', 'curge și ia forma vasului', 312, 345, '#f8fafc'),
];
const STARI = [
  ob('sg', '🧊', 'gheață, zăpadă', 110, 95, 80), ob('sl', '💧', 'apă lichidă', 312, 95, 80), ob('sv', '♨️', 'vapori de apă', 514, 95, 80),
];
const TRECERI = [
  ...STARI,
  et('t1', 'topire →', 211, 205, '#fecdd3'), et('t2', '← înghețare', 211, 265, '#bfdbfe'),
  et('t3', 'evaporare →', 413, 205, '#fecdd3'), et('t4', '← condensare', 413, 265, '#bfdbfe'),
];
const GRADE = [...TRECERI, et('g1', 'îngheață la 0 °C', 150, 350, '#bfdbfe', 22), et('g2', 'fierbe la 100 °C, la nivelul mării', 430, 350, '#fecdd3', 18)];
const UMFLARE = [
  ob('u1', '🍾', 'sticla plină cu apă', 130, 130, 100),
  { k: 'us', w: '➜ congelator ➜', x: 312, y: 130, m: 22, c: '#2563eb' },
  ob('u2', '🧊', 'gheața nu mai încape: crapă', 494, 130, 100),
  et('u3', 'Gheața ocupă mai mult loc decât apa, de aceea plutește.', 312, 310, '#bfdbfe', 18),
];
const COLOANE = [
  et('c1', '🧊 GHEAȚA', 110, 45, '#bfdbfe', 22), et('c2', '💧 APA LICHIDĂ', 312, 45, '#bbf7d0', 22), et('c3', '♨️ ABURUL', 514, 45, '#fecdd3', 22),
];
const FOLOSIRI = [
  ...COLOANE,
  et('s1', 'răcește băuturile', 110, 125, '#f8fafc', 17), et('s2', 'păstrează peștele', 110, 185, '#f8fafc', 17), et('s3', 'compresa rece', 110, 245, '#f8fafc', 17),
  et('l1', 'o bem, gătim', 312, 125, '#f8fafc', 17), et('l2', 'ne spălăm, curățăm', 312, 185, '#f8fafc', 17), et('l3', 'udăm, irigăm', 312, 245, '#f8fafc', 17), et('l4', 'învârte morile', 312, 305, '#f8fafc', 17),
  et('v1', 'legume la abur', 514, 125, '#f8fafc', 17), et('v2', 'călcat cu abur', 514, 185, '#f8fafc', 17),
];
const POTABILA = [
  ob('po1', '🚰', 'de la robinet: potabilă', 170, 130, 90),
  ob('po2', '🏞️', 'din râu sau baltă: nu o bem', 454, 130, 90),
  et('po3', 'Nu gustăm apă necunoscută!', 312, 300, '#fecaca', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Anul trecut ai aflat că apa poate fi gheață, apă lichidă sau vapori. Azi o cercetăm ca un om de știință: cum arată, ce miros are și la ce ne folosește în fiecare stare.' },
  { c: 'C', poza: 'gandeste', t: 'Apa e doar apă. Ce mai e de cercetat la ea?' },
  { c: 'B', poza: 'arata', t: 'Multe! Fiecare material are proprietăți, adică însușiri după care îl recunoaștem: culoarea, mirosul, gustul, forma. Pe unele le aflăm cu simțurile, pe altele cu experimente.', s: { obiecte: SIMTURI } },

  // Cum este apa
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul experiment: punem o linguriță într-un pahar cu apă curată și una într-un pahar cu lapte. Prin apă, lingurița se vede, prin lapte nu. Apa curată este transparentă, adică vedem prin ea, și incoloră, adică nu are culoare.', s: { obiecte: PAHARE } },
  { c: 'B', q: { text: 'Pui o monedă pe fundul unui pahar cu apă curată. O vezi?', var: ['da, apa e transparentă', 'nu, apa e albă', 'nu, apa e prea adâncă'], corect: 'da, apa e transparentă', bine: 'Bravo! Prin apa curată vedem ca prin sticlă: apa este transparentă.', rau: 'Apa curată este transparentă și incoloră, așa că vedem moneda de pe fund.' } },
  { c: 'B', poza: 'arata', t: 'Apoi mirosim. Apa curată nu are miros: spunem că este inodoră. Nu are nici gust. Dacă apa miroase urât sau are un gust ciudat, înseamnă că are ceva în ea și nu o bem.' },
  { c: 'B', poza: 'arata', t: 'La temperatura camerei, apa este lichidă: curge și ia forma vasului în care o turnăm. Iată fișa apei curate, ca o carte de identitate.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Ce înseamnă că apa curată este inodoră?', var: ['nu are miros', 'nu are culoare', 'nu are gust'], corect: 'nu are miros', bine: 'Corect! Inodor înseamnă fără miros. Incolor înseamnă fără culoare.', rau: 'Inodor înseamnă fără miros. Fără culoare se spune incolor.' }, s: { obiecte: cu(FISA, 'f3', { lumina: true }) } },

  // Gheață, apă, vapori
  { cap: 2, c: 'B', poza: 'arata', t: 'Apa este un material deosebit: în natură o întâlnim în toate cele trei stări. Gheața și zăpada sunt apă solidă. În râuri și în pahar avem apă lichidă. Iar în aer sunt vapori de apă, pe care nu îi vedem.', s: { obiecte: STARI } },
  { c: 'B', poza: 'arata', t: 'Trecerile dintre stări le știi deja. Gheața se topește, apa îngheață. Apa se evaporă, iar vaporii se condensează și redevin picături.', s: { obiecte: TRECERI } },
  { c: 'B', poza: 'arata', t: 'Termometrul ne arată două proprietăți ale apei curate. Ea îngheață la zero grade și fierbe la o sută de grade, la nivelul mării. Sus, pe munții înalți, fierbe la mai puțin de o sută de grade.', s: { obiecte: GRADE } },
  { c: 'B', poza: 'arata', t: 'Acum o proprietate surprinzătoare. Când îngheață, apa ocupă mai mult loc. O sticlă plină ochi cu apă, uitată în congelator, se umflă sau chiar crapă. Și pentru că ocupă mai mult loc, gheața e mai ușoară decât apa și plutește.', s: { obiecte: UMFLARE } },
  { c: 'B', q: { text: 'De ce crapă o sticlă plină cu apă, uitată în congelator?', var: ['gheața ocupă mai mult loc', 'apa se evaporă', 'sticla se topește'], corect: 'gheața ocupă mai mult loc', bine: 'Bravo! Apa se umflă când îngheață și nu mai încape în sticlă.', rau: 'Când îngheață, apa ocupă mai mult loc. Nu mai încape în sticlă și o crapă.' } },

  // La ce folosim apa
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare stare a apei ne ajută altfel. Gheața răcește: o punem în limonadă, păstrăm cu ea peștele proaspăt la piață, iar o compresă rece, învelită într-un prosop, alină un genunchi lovit.', s: { obiecte: FOLOSIRI.filter((o) => o.k.startsWith('c') || o.k.startsWith('s')) } },
  { c: 'B', poza: 'arata', t: 'Apa lichidă o folosim cel mai des. O bem, gătim cu ea, ne spălăm și facem curat. Cu ea udăm grădina și irigăm câmpurile. Apa care curge învârte roțile morilor și turbinele hidrocentralelor.', s: { obiecte: FOLOSIRI.filter((o) => !o.k.startsWith('v')) } },
  { c: 'B', poza: 'arata', t: 'Vaporii fierbinți, pe care îi numim abur, gătesc legumele fără să le scufundăm în apă. Fierul de călcat cu abur netezește hainele. Atenție: aburul și apa fierbinte ard pielea, așa că lângă ele lucrează doar un adult!', s: { obiecte: FOLOSIRI } },
  { c: 'B', q: { text: 'Mama gătește broccoli la abur. În ce stare folosește apa?', var: ['gazoasă', 'solidă', 'lichidă'], corect: 'gazoasă', bine: 'Corect! Aburul înseamnă vapori fierbinți, adică apă în stare gazoasă.', rau: 'Broccoli stă deasupra apei care fierbe și se gătește în vapori fierbinți. Vaporii sunt apă în stare gazoasă.' }, s: { obiecte: cu(FOLOSIRI, 'v1', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce folosim apa în stare solidă?', var: ['la răcirea băuturilor', 'la călcatul hainelor', 'la udatul florilor'], corect: 'la răcirea băuturilor', bine: 'Bravo! Gheața răcește: băuturile, alimentele, un genunchi lovit.', rau: 'Apa solidă este gheața. Ea răcește băuturile și alimentele.' }, s: { obiecte: cu(FOLOSIRI, ['s1', 's2', 's3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă găsesc un pârâu cu apă limpede, pot să beau din el?' },
  { c: 'B', poza: 'arata', t: 'Nu! Apa bună de băut se numește apă potabilă: e curățată și verificată. Apa din râu, din baltă sau dintr-o fântână necunoscută poate avea microbi, care nu se văd, nu miros și nu au gust. Nu gustăm apă necunoscută.', s: { obiecte: POTABILA } },
  { c: 'B', q: { text: 'Care apă este potabilă?', var: ['apa de la robinet', 'apa din baltă', 'apa din pârâu'], corect: 'apa de la robinet', bine: 'Corect! Apa de la robinet e tratată și verificată, deci e bună de băut.', rau: 'Apa din baltă sau din pârâu poate avea microbi. Bem apa de la robinet, care e verificată.' }, s: { obiecte: POTABILA } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aceeași apă răcește ca gheață, o bem ca apă și gătește ca abur.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proprietățile apei și la ce o folosim.', s: { obiecte: [], card: { titlu: '⭐ Proprietățile apei', randuri: ['Apa curată: incoloră, transparentă, inodoră, fără gust.', 'Curge și ia forma vasului. Îngheață la 0 grade, fierbe la 100 de grade la nivelul mării.', 'Gheața ocupă mai mult loc decât apa și plutește.', 'Gheața răcește, apa o bem și spălăm cu ea, aburul gătește și calcă.', 'Bem doar apă potabilă. Aburul și apa fierbinte ard!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa curată e incoloră, inodoră și fără gust. Gheața răcește, apa lichidă o bem, aburul gătește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Apa curată este:', null, 'incoloră', ['albă', 'verde'], 'Apa curată nu are culoare: este incoloră.'),
    e('Un material care nu are miros este:', null, 'inodor', ['incolor', 'transparent'], 'Inodor înseamnă fără miros. Incolor înseamnă fără culoare.'),
    e('Ce se întâmplă cu apa când îngheață?', null, 'ocupă mai mult loc', ['ocupă mai puțin loc', 'dispare'], 'Gheața ocupă mai mult loc decât apa. De aceea crapă sticlele uitate în congelator.'),
    e('La ce folosim gheața?', null, 'la răcirea alimentelor', ['la călcatul hainelor', 'la udatul florilor'], 'Gheața este apă solidă. Ea răcește alimentele și băuturile.'),
    e('Fierul de călcat netezește hainele cu apă în stare:', null, 'gazoasă', ['solidă', 'lichidă'], 'Fierul face din apă abur, adică vapori fierbinți: apă în stare gazoasă.'),
    e('Ce apă bem?', null, 'apa potabilă', ['apa din baltă', 'orice apă limpede'], 'Bem doar apă potabilă, curățată și verificată. Apa limpede poate avea microbi.'),
  ];
}
