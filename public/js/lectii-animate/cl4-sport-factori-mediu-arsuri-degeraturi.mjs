// Educație fizică, clasa a IV-a: Soarele, frigul și apa — factorii de mediu care ne călesc folosiți cu măsură și
// influențele lor nocive; arsura solară și insolația (prevenire, ce facem), apa (doar unde e voie, cu un adult),
// degerăturile (semne, prevenire, ce face un adult; fără frecat cu zăpadă), arsurile de la foc și apă fierbinte
// (prevenire, răcire cu apă, medic); echipamentul pentru drumeții și tabere. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-factori-mediu-arsuri-degeraturi', titlu: 'Soare, frig, apă: arsuri, degerături și echipament de drumeție', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-factori-mediu-arsuri-degeraturi'] };
export const CAPITOLE = ['Pornim', 'Soarele și apa', 'Frigul și vântul', 'Rucsacul de drumeție', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const FACTORI = [
  ...rnd([['f1', '☀️', 'soarele'], ['f2', '🌬️', 'aerul'], ['f3', '💧', 'apa']], 110, 80),
  et('f4', 'cu măsură: ne călesc', 312, 240, '#bbf7d0', 22),
  et('f5', 'prea mult: ne fac rău', 312, 300, '#fecaca', 22),
];
const SOARE = [
  ...rnd([['p1', '👒', 'pălărie'], ['p2', '👕', 'mâneci subțiri'], ['p3', '🕶️', 'ochelari'], ['p4', '🧴', 'cremă, cu un adult'], ['p5', '💧', 'apă']], 120, 60),
  et('p6', 'la mijlocul zilei: la umbră', 312, 270, '#fde68a', 22),
];
const ARSURA = [
  et('a0', 'ARSURA SOLARĂ', 312, 50, '#fecaca', 24),
  et('a1', 'semne: piele roșie, fierbinte, usturime', 312, 120, '#ffffff', 20),
  et('a2', 'la umbră + spunem unui adult', 312, 190, '#bbf7d0', 20),
  et('a3', 'adultul răcește pielea cu apă răcoroasă', 312, 250, '#bbf7d0', 20),
  et('a4', 'bășicile nu se sparg → medicul', 312, 310, '#bfdbfe', 20),
];
const INSOLATIE = [
  et('i0', 'INSOLAȚIA: prea mult soare pe cap', 312, 50, '#fecaca', 22),
  ...rnd([['i1', '🤕', 'durere de cap'], ['i2', '😵', 'amețeală'], ['i3', '🤢', 'greață']], 140),
  et('i4', 'umbră, răcoare, comprese reci, apă', 312, 270, '#bbf7d0', 20),
  et('i5', 'adultul cheamă medicul', 312, 330, '#bfdbfe', 20),
];
const APA = [ob('w1', '🏊', null, 312, 110, 100), et('w2', 'doar unde e voie, cu un adult', 312, 230, '#bfdbfe', 22), et('w3', 'intrăm treptat, nu încinși de soare', 312, 295, '#ffffff', 20)];
const DEGER = [
  et('d0', 'DEGERĂTURA: frig mare, umezeală, vânt', 312, 45, '#bfdbfe', 21),
  ...rnd([['d1', '🖐️', 'degetele'], ['d2', '👃', 'nasul'], ['d3', '👂', 'urechile'], ['d4', '😊', 'obrajii']], 130, 60),
  et('d5', 'pielea: albă sau vineție, rece, amorțită', 312, 260, '#ffffff', 20),
  et('d6', 'apoi înțeapă și doare', 312, 320, '#ffffff', 20),
];
const FRIG = [
  ...rnd([['r1', '🧥', 'straturi'], ['r2', '👂', 'urechi acoperite'], ['r3', '🧤', 'mănuși'], ['r4', '🧣', 'fular'], ['r5', '🥾', 'ghete largi']], 120, 60),
  et('r6', 'mănuși și șosete ude? le schimbăm!', 312, 280, '#fde68a', 21),
];
const DEGER_FACEM = [
  et('x0', 'CE FACEM LA DEGERĂTURĂ', 312, 45, '#bfdbfe', 22),
  et('x1', 'intrăm la căldură, spunem unui adult', 312, 110, '#bbf7d0', 20),
  et('x2', 'adultul încălzește încet, cu apă călduță', 312, 170, '#bbf7d0', 20),
  et('x3', 'ceai cald; medicul, la nevoie', 312, 230, '#bbf7d0', 20),
  et('x4', '🚫 nu frecăm cu zăpadă', 312, 290, '#fecaca', 20),
  et('x5', '🚫 nu ne lipim de sobă sau calorifer', 312, 345, '#fecaca', 20),
];
const FOC = [
  ...rnd([['c1', '🔥', 'focul de tabără'], ['c2', '🍲', 'oala fierbinte'], ['c3', '☕', 'ceaiul fierbinte']], 110),
  et('c4', 'adultul: apă rece curgătoare, multe minute', 312, 240, '#bbf7d0', 20),
  et('c5', '🚫 fără ulei, unt sau pastă de dinți → medicul', 312, 300, '#fecaca', 19),
];
const RUCSAC = coloanaCuv([['u1', '🎒 rucsac ușor, pe ambii umeri'], ['u2', '🥾 încălțăminte comodă, deja purtată'], ['u3', '🧥 haine în straturi și pelerină'], ['u4', '🧢 șapcă sau căciulă, după vreme'], ['u5', '💧 apă și gustări'], ['u6', '🧴 cremă de soare, trusa de igienă']], 40, { m: 20, bg: '#fef9c3' }, 58);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai aflat că soarele, aerul și apa ne călesc. Azi aflăm când pot să ne facă rău, ce sunt arsurile și degerăturile și cum ne pregătim rucsacul pentru o drumeție.', s: { obiecte: FACTORI } },
  { c: 'B', poza: 'arata', t: 'Soarele, aerul și apa sunt factori de mediu. Folosiți cu măsură, ne călesc și ne întăresc. Dar prea mult soare sau un frig prea mare pot face rău. De aceea învățăm să ne ferim.', s: { obiecte: FACTORI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Soarele puternic poate arde pielea. Ca să ne ferim, la mijlocul zilei stăm la umbră. Purtăm pălărie, haine subțiri cu mânecă și ochelari de soare. Un adult ne ajută cu crema de protecție, iar noi bem apă des.', s: { obiecte: SOARE } },
  { c: 'B', q: { text: 'Cum te ferești de soarele puternic?', var: ['pălărie, umbră și cremă', 'stau la soare la prânz', 'beau mai puțină apă'], corect: 'pălărie, umbră și cremă', bine: 'Corect! Pălăria, umbra și crema ne apără pielea.', rau: 'La prânz soarele e cel mai puternic. Ne apărăm cu pălărie, umbră, cremă și apă.' }, s: { obiecte: SOARE } },
  { c: 'B', poza: 'arata', t: 'Dacă pielea s-a înroșit, e fierbinte și ustură, avem o arsură solară. Mergem la umbră și spunem unui adult. El răcește pielea cu apă răcoroasă, iar noi bem apă. Bășicile nu le spargem: le vede medicul.', s: { obiecte: ARSURA } },
  { c: 'B', poza: 'arata', t: 'Când soarele bate mult timp în cap, poate apărea insolația: durere de cap, amețeală, greață. Copilul stă la umbră, la răcoare, cu comprese reci pe frunte, bea apă în înghițituri mici, iar adultul cheamă medicul.', s: { obiecte: INSOLATIE } },
  { c: 'B', q: { text: 'Ai stat mult la soare. Te doare capul și amețești. Ce faci?', var: ['merg la umbră și anunț un adult', 'mai alerg puțin', 'mă culc la soare'], corect: 'merg la umbră și anunț un adult', bine: 'Bravo! Umbra, răcoarea, apa și un adult care cheamă medicul.', rau: 'Durerea de cap și amețeala după soare sunt un semnal. Mergem la umbră și anunțăm un adult.' }, s: { obiecte: INSOLATIE } },
  { c: 'C', poza: 'gandeste', t: 'Și apa? Vara pot să intru singur în lac?' },
  { c: 'B', poza: 'arata', t: 'Înotul e sănătos și ne călește, dar intrăm în apă doar unde e voie și doar cu un adult lângă noi. Intrăm treptat, nu încinși de soare. Iar când tremurăm, ieșim și ne ștergem.', s: { obiecte: APA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum frigul. La frig mare, mai ales cu umezeală și vânt, pot apărea degerăturile. Apar la degete, la nas, la urechi și pe obraji. Pielea devine albă sau vineție, rece și amorțită, apoi înțeapă și doare.', s: { obiecte: DEGER } },
  { c: 'B', poza: 'arata', t: 'Le prevenim cu haine în straturi, căciulă trasă peste urechi, mănuși, fular și ghete care nu strâng și nu lasă apa să intre. Mănușile și șosetele ude le schimbăm imediat.', s: { obiecte: FRIG } },
  { c: 'B', q: { text: 'De ce schimbăm imediat mănușile ude?', var: ['umezeala răcește mâinile', 'sunt mai grele', 'se murdăresc'], corect: 'umezeala răcește mâinile', bine: 'Corect! Mâinile ude se răcesc mult mai repede.', rau: 'Problema e frigul: umezeala răcește repede mâinile. Le schimbăm imediat.' }, s: { obiecte: FRIG } },
  { c: 'B', poza: 'arata', t: 'Dacă bănuim o degerătură, intrăm la căldură și spunem unui adult. El încălzește încet locul, cu apă călduță, iar copilul bea un ceai cald. La nevoie, mergem la medic.', s: { obiecte: DEGER_FACEM.slice(0, 4) } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul spunea că degetele înghețate se freacă cu zăpadă.' },
  { c: 'B', poza: 'arata', t: 'E un sfat vechi, dar greșit. Zăpada răcește și mai tare și zgârie pielea. Nici lângă sobă nu ne lipim: pielea amorțită nu simte căldura și se poate arde.', s: { obiecte: DEGER_FACEM } },
  { c: 'B', q: { text: 'Ce NU facem la o degerătură?', var: ['frecăm cu zăpadă', 'intrăm la căldură', 'spunem unui adult'], corect: 'frecăm cu zăpadă', bine: 'Bravo! Zăpada răcește și mai tare. Încălzim încet, cu un adult.', rau: 'Intrăm la căldură și spunem unui adult. Ce nu facem e să frecăm cu zăpadă.' }, s: { obiecte: DEGER_FACEM } },
  { c: 'B', poza: 'arata', t: 'Arsuri putem face și de la focul de tabără, de la o oală sau de la un ceai fierbinte. Stăm departe de ele. Dacă se întâmplă, un adult ține locul sub apă rece curgătoare multe minute, fără ulei, unt sau pastă de dinți, și ne duce la medic.', s: { obiecte: FOC } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum pregătim rucsacul de drumeție, împreună cu părinții. Rucsacul e ușor și stă pe ambii umeri. Încălțămintea e comodă și deja purtată. Luăm haine în straturi, pelerină, șapcă, apă, gustări, cremă de soare și trusa de igienă.', s: { obiecte: RUCSAC } },
  { c: 'B', q: { text: 'Ce încălțăminte iei la o drumeție lungă?', var: ['comodă, deja purtată', 'nouă, cumpărată ieri', 'sandale de plajă'], corect: 'comodă, deja purtată', bine: 'Corect! Pantofii noi pot face bășici pe drum.', rau: 'Pantofii noi pot strânge și face bășici. Luăm încălțăminte comodă, deja purtată.' }, s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pentru tabără, lista e mai lungă: haine pentru fiecare zi și de rezervă, pijama, papuci, prosop, o pungă pentru rufele murdare. Facem lista cu părinții și o bifăm împreună.' },
  { c: 'C', poza: 'bucuros', t: 'Deci soarele, aerul și apa sunt prieteni buni, dacă știm să ne echipăm!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: folosim soarele, aerul și apa cu măsură, ne ferim de arsuri și de degerături și ne echipăm după vreme.', s: { obiecte: [], card: { titlu: '⭐ Soare, frig, apă', randuri: ['Soarele, aerul și apa ne călesc, dacă le folosim cu măsură.', 'Soare: umbră la prânz, pălărie, cremă, apă.', 'Arsura: umbră, apă răcoroasă, un adult; bășicile le vede medicul.', 'Frig: straturi, căciulă, mănuși; hainele ude le schimbăm.', 'Degerătura: căldură încet, cu un adult; fără zăpadă!', 'Drumeție: rucsac ușor, pantofi purtați, straturi, apă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Soarele, aerul și apa ne călesc dacă le folosim cu măsură. Ne ferim de soarele puternic cu umbră, pălărie și cremă. La frig purtăm straturi, căciulă și mănuși uscate. La arsuri și degerături, chemăm un adult.' });
  return [
    e('Când e soarele cel mai puternic?', null, 'la mijlocul zilei', ['dimineața devreme', 'seara']),
    e('Unde apar mai des degerăturile?', null, 'la degete, nas și urechi', ['pe burtă', 'pe spate']),
    e('🧤 Mănușile ți s-au udat la săniuș. Ce faci?', 'Mănușile ți s-au udat la săniuș. Ce faci?', 'le schimb cu altele uscate', ['le țin în continuare', 'le scot și rămân cu mâinile goale']),
    e('Pielea s-a înroșit și ustură după soare. Ce faci întâi?', null, 'merg la umbră și spun unui adult', ['mai stau la soare', 'pun pastă de dinți']),
    e('Cum se încălzesc degetele degerate?', null, 'încet, în apă călduță', ['lângă soba fierbinte', 'frecate cu zăpadă']),
    e('Cu cine intri în apă la lac?', null, 'cu un adult, unde e voie', ['singur', 'cu un coleg de vârsta mea']),
    e('Ce nu lipsește din rucsacul de drumeție, vara?', null, 'apa', ['patinele', 'fularul gros']),
  ];
}
