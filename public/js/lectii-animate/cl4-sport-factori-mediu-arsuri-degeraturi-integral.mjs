// Educație fizică, clasa a IV-a (varianta Integrală): Soare, frig, apă — toată lecția, spusă concis.
// Ce știm deja (călirea: treptat, zilnic, cu măsură; straturile). Factorii de mediu folosiți în călire și influențele
// lor nocive; apa (doar unde e voie, cu un adult). Soarele și căldura: protecția, arsura solară, insolația, lipsa apei.
// Frigul: degerăturile (unde, semne, cine e mai expus, prevenire, ce face un adult; fără zăpadă, fără sobă). Arsurile
// de la foc și lichide fierbinți (prevenire; adultul răcește cu apă, medicul). Echiparea pentru condiții variate.
// Capcane. Drumeții și tabere: rucsacul, încălțămintea, lista pentru tabără, regulile pe drum, furtuna.
// Varianta De bază: cl4-sport-factori-mediu-arsuri-degeraturi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-factori-mediu-arsuri-degeraturi-integral', baza: 'cl4-sport-factori-mediu-arsuri-degeraturi', titlu: 'Soare, frig, apă: arsuri, degerături și echipament de drumeție', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-factori-mediu-arsuri-degeraturi'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Factorii de mediu', 'Soarele și căldura', 'Frigul și degerăturile', 'Arsurile', 'Echipați după vreme', 'Capcane', 'Drumeții și tabere', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

// ---------- tabla ----------
const START = [ob('s1', '☀️', null, 160, 120, 90), ob('s2', '❄️', null, 312, 120, 90), ob('s3', '💧', null, 464, 120, 90), et('s4', 'Soare, frig, apă', 312, 270, '#fde68a', 28)];
const STIM = [
  et('w0', 'Din clasa a III-a: călirea', 312, 40, '#bbf7d0', 24),
  et('w1', 'treptat: puțin câte puțin', 312, 110, '#ffffff', 21),
  et('w2', 'zilnic, fără pauze lungi', 312, 170, '#ffffff', 21),
  et('w3', 'cu măsură și cu acordul părinților', 312, 230, '#ffffff', 21),
  et('w4', 'pe frig: în straturi, ca o ceapă', 312, 290, '#ffffff', 21),
];
const FOLOS = [
  ob('o1', '☀️', 'lumina: oase sănătoase', 110, 120, 70), ob('o2', '🌬️', 'aerul curat: plămâni', 312, 120, 70), ob('o3', '🏊', 'apa: înot, spălare', 514, 120, 70),
  et('o4', 'cu măsură: ne îmbolnăvim mai greu', 312, 280, '#bbf7d0', 22),
];
const NOCIVE = coloanaCuv([['n1', '☀️ soarele puternic: arsuri, insolație'], ['n2', '🥵 căldura mare: ne lipsește apa'], ['n3', '❄️ frigul, vântul, umezeala: degerături'], ['n4', '🌊 apa adâncă sau rece: pericol']], 70, { m: 20, bg: '#fecdd3' }, 68);
const APA = [ob('w1', '🏊', null, 312, 100, 100), et('w2', 'doar unde e voie, cu un adult', 312, 220, '#bfdbfe', 22), et('w3', 'intrăm treptat, nu încinși de soare', 312, 280, '#ffffff', 20), et('w4', 'tremurăm? ieșim și ne ștergem', 312, 340, '#ffffff', 20)];
const SOARE = [
  ...rnd([['p1', '👒', 'pălărie'], ['p2', '👕', 'mâneci subțiri'], ['p3', '🕶️', 'ochelari'], ['p4', '🧴', 'cremă, cu un adult'], ['p5', '💧', 'apă']], 120, 60),
  et('p6', 'la mijlocul zilei: la umbră', 312, 270, '#fde68a', 22),
  et('p7', 'crema, pusă din nou după câteva ore și după baie', 312, 330, '#ffffff', 17),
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
  et('i5', 'adultul cheamă medicul (112)', 312, 330, '#bfdbfe', 20),
];
const SETE = [
  ...rnd([['t1', '👅', 'gura uscată'], ['t2', '🥱', 'oboseală'], ['t3', '🤕', 'durere de cap']], 110),
  et('t4', 'corpului îi lipsește apa', 312, 240, '#fecaca', 22),
  et('t5', 'bem apă des, înainte să ne fie sete', 312, 300, '#bbf7d0', 20),
];
const DEGER = [
  et('d0', 'DEGERĂTURA: frig mare, umezeală, vânt', 312, 45, '#bfdbfe', 21),
  ...rnd([['d1', '🖐️', 'degetele'], ['d2', '👃', 'nasul'], ['d3', '👂', 'urechile'], ['d4', '😊', 'obrajii']], 130, 60),
  et('d5', 'pielea: albă sau vineție, rece, amorțită', 312, 260, '#ffffff', 20),
  et('d6', 'apoi înțeapă și doare', 312, 320, '#ffffff', 20),
];
const EXPUS = coloanaCuv([['e1', '💦 mâini și picioare ude'], ['e2', '🌬️ vântul puternic'], ['e3', '🥾 ghete și mănuși strâmte'], ['e4', '🧍 stat mult nemișcat în frig']], 70, { m: 21, bg: '#fecdd3' }, 68);
const FRIG = [
  ...rnd([['r1', '🧥', 'straturi'], ['r2', '👂', 'urechi acoperite'], ['r3', '🧤', 'mănuși'], ['r4', '🧣', 'fular'], ['r5', '🥾', 'ghete largi']], 120, 60),
  et('r6', 'mănuși și șosete ude? le schimbăm!', 312, 270, '#fde68a', 21),
  et('r7', 'din când în când, la căldură', 312, 330, '#ffffff', 20),
];
const DEGER_FACEM = [
  et('x0', 'CE FACEM LA DEGERĂTURĂ', 312, 40, '#bfdbfe', 22),
  et('x1', 'intrăm la căldură, spunem unui adult', 312, 100, '#bbf7d0', 20),
  et('x2', 'scoatem hainele ude', 312, 155, '#bbf7d0', 20),
  et('x3', 'adultul încălzește încet, cu apă călduță', 312, 210, '#bbf7d0', 20),
  et('x4', 'ceai cald; medicul, la nevoie', 312, 265, '#bbf7d0', 20),
  et('x5', '🚫 fără zăpadă, fără sobă fierbinte', 312, 325, '#fecaca', 20),
];
const FOC = [
  ...rnd([['c1', '🔥', 'focul de tabără'], ['c2', '🍲', 'oala, aragazul'], ['c3', '☕', 'ceaiul fierbinte'], ['c4', '♨️', 'calorifer, sobă']], 110, 60),
  et('c5', 'stăm departe; nu ne jucăm cu focul', 312, 260, '#fde68a', 21),
];
const ARS_FACEM = [
  et('y0', 'CE FACE UN ADULT LA O ARSURĂ', 312, 45, '#fecaca', 22),
  et('y1', 'ține locul sub apă rece curgătoare, multe minute', 312, 115, '#bbf7d0', 18),
  et('y2', 'acoperă curat, ușor', 312, 175, '#bbf7d0', 20),
  et('y3', 'merge cu copilul la medic', 312, 235, '#bfdbfe', 20),
  et('y4', '🚫 fără gheață, ulei, unt, pastă de dinți', 312, 300, '#fecaca', 19),
];
const VREMI = [
  ob('v1', '🥵', 'caniculă', 90, 80, 56), ob('v2', '🌧️', 'ploaie rece', 240, 80, 56), ob('v3', '🌬️', 'ger cu vânt', 390, 80, 56), ob('v4', '🏔️', 'zăpadă la munte', 530, 80, 56),
];
const vreme = (k, randuri) => [...cu(VREMI, k, { lumina: true }), ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 200, { m: 20, bg: '#ffffff' }, 56)];
const CAPCANE = coloanaCuv([['k1', '„e înnorat, nu mă ard”'], ['k2', 'frecăm degerătura cu zăpadă'], ['k3', 'ne încălzim lipiți de sobă'], ['k4', 'ghete strâmte, cu două perechi de șosete'], ['k5', 'ulei sau pastă de dinți pe arsură'], ['k6', 'bem apă doar când ne e foarte sete']], 40, { m: 20, bg: '#fecdd3' }, 58);
const RUCSAC = coloanaCuv([['u1', '🎒 rucsac ușor, pe ambii umeri'], ['u2', '🥾 încălțăminte comodă, deja purtată'], ['u3', '🧥 straturi, pelerină, haine de schimb'], ['u4', '🧢 șapcă și o căciulă subțire'], ['u5', '💧 apă, gustări, cremă de soare'], ['u6', '🧼 trusa de igienă, pungă pentru rufe']], 40, { m: 20, bg: '#fef9c3' }, 58);
const TABARA = coloanaCuv([['b1', '👕 haine pentru fiecare zi + rezervă'], ['b2', '🩴 papuci, pijama, prosop'], ['b3', '🩳 costum de baie, dacă e cazul'], ['b4', '🔦 o lanternă mică'], ['b5', '📝 numărul de telefon al părinților']], 50, { m: 20, bg: '#fef9c3' }, 62);
const DRUM = coloanaCuv([['g1', 'nu ne despărțim de grup'], ['g2', 'mergem doar pe potecă'], ['g3', 'bem apă din sticla noastră'], ['g4', 'nu gustăm plante sau ciuperci'], ['g5', 'furtună? adăpost, nu sub copac singuratic']], 60, { m: 20, bg: '#bbf7d0' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre soare, frig și apă: cum ne ajută, când ne pot face rău, ce sunt arsurile și degerăturile și cum ne echipăm pentru drumeții și tabere.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu doar că vara mă ard pe nas. Asta e o arsură?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Da, și o să afli exact ce faci atunci. Întâi, ce știi deja. Călirea organismului înseamnă să obișnuim corpul, treptat, cu frigul, cu căldura și cu vântul.', s: { obiecte: STIM.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Ne călim treptat, zilnic, cu măsură și cu acordul părinților. Iar pe frig ne îmbrăcăm în straturi, ca o ceapă: când ne încălzim, scoatem un strat.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Cum se face corect călirea?', var: ['treptat, zilnic, cu măsură', 'tot deodată, cât mai mult', 'o dată pe an'], corect: 'treptat, zilnic, cu măsură', bine: 'Corect! Puțin câte puțin, în fiecare zi.', rau: 'Călirea se face treptat, zilnic și cu măsură, nu tot deodată.' }, s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Azi mergem mai departe. Aflăm ce se întâmplă când nu avem măsură: când stăm prea mult la soare sau în frig, și cum ne ajutăm.' },

  // Factorii de mediu
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele, aerul și apa sunt factori de mediu. Lumina soarelui ajută corpul să aibă oase sănătoase. Aerul curat ne întărește plămânii. Apa ne răcorește, ne curăță, iar înotul ne întărește tot corpul.', s: { obiecte: FOLOS } },
  { c: 'B', poza: 'arata', t: 'Dar au și influențe nocive, adică ne pot face rău. Soarele puternic arde pielea. Căldura mare ne lasă fără apă. Frigul, vântul și umezeala pot degera pielea. Iar apa adâncă sau foarte rece e periculoasă.', s: { obiecte: NOCIVE } },
  { c: 'B', poza: 'arata', t: 'Cu apa avem reguli clare. Intrăm doar unde e voie și doar cu un adult lângă noi. Intrăm treptat, nu încinși de soare. Când tremurăm sau ni se învinețesc buzele, ieșim și ne ștergem.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'Ce înseamnă influență nocivă?', var: ['ceva ce ne poate face rău', 'ceva ce ne face bine', 'o regulă de joc'], corect: 'ceva ce ne poate face rău', bine: 'Bravo! Soarele prea puternic sau frigul prea mare au influențe nocive.', rau: 'Nociv înseamnă dăunător. O influență nocivă e ceva ce ne poate face rău.' }, s: { obiecte: NOCIVE } },
  { c: 'B', q: { text: 'Vara, la lac, cum intri în apă?', var: ['cu un adult, unde e voie, treptat', 'singur, sărind direct', 'oriunde, dacă e cald'], corect: 'cu un adult, unde e voie, treptat', bine: 'Corect! Doar în locuri permise, cu un adult, intrând treptat.', rau: 'Apa poate fi adâncă sau rece. Intrăm doar unde e voie, cu un adult, treptat.' }, s: { obiecte: APA } },

  // Soarele și căldura
  { cap: 3, c: 'B', poza: 'arata', t: 'Ne ferim de soare așa: la mijlocul zilei stăm la umbră. Purtăm pălărie, haine subțiri cu mânecă și ochelari de soare. Un adult ne ajută cu crema de protecție, pusă din nou după câteva ore și după baie.', s: { obiecte: SOARE } },
  { c: 'B', poza: 'arata', t: 'Dacă pielea s-a înroșit, e fierbinte și ustură, avem o arsură solară. Mergem la umbră și spunem unui adult. El răcește pielea cu apă răcoroasă, iar noi bem apă. Bășicile nu le spargem: le vede medicul.', s: { obiecte: ARSURA } },
  { c: 'B', q: { text: 'Care sunt semnele unei arsuri solare?', var: ['piele roșie, fierbinte, care ustură', 'piele albă și rece', 'mâini ude'], corect: 'piele roșie, fierbinte, care ustură', bine: 'Bravo! Pielea arsă de soare e roșie, fierbinte și ustură.', rau: 'Pielea albă și rece arată frigul. Arsura solară face pielea roșie, fierbinte, cu usturime.' }, s: { obiecte: ARSURA } },
  { c: 'B', poza: 'arata', t: 'Când soarele bate mult timp în cap, poate apărea insolația: durere de cap, amețeală, greață, oboseală mare. Copilul stă la umbră, la răcoare, cu comprese reci pe frunte și pe ceafă, și bea apă în înghițituri mici. Adultul cheamă medicul sau sună la unu-unu-doi.', s: { obiecte: INSOLATIE } },
  { c: 'B', poza: 'arata', t: 'Pe căldură mare transpirăm mult și corpul pierde apă. Semnele: gura uscată, oboseala, durerea de cap. De aceea bem apă des, înainte să ne fie sete, și facem mișcare dimineața sau seara.', s: { obiecte: SETE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă beau o băutură cu gheață, mă răcoresc mai repede?' },
  { c: 'B', poza: 'arata', t: 'Cel mai bine e apa simplă, răcoroasă, nu cu gheață, băută în înghițituri mici. Băuturile foarte reci, date pe gât repede, nu ne fac bine după efort.' },
  { c: 'B', q: { text: 'Te doare capul și amețești după o zi lungă la soare. Ce faci?', var: ['merg la umbră și anunț un adult', 'mai alerg puțin', 'mă culc la soare'], corect: 'merg la umbră și anunț un adult', bine: 'Corect! Umbra, răcoarea, apa și un adult care cheamă medicul.', rau: 'Durerea de cap și amețeala după soare pot fi insolație. Mergem la umbră și anunțăm un adult.' }, s: { obiecte: INSOLATIE } },

  // Frigul și degerăturile
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum frigul. La frig mare, mai ales cu umezeală și vânt, pot apărea degerăturile, la degete, la nas, la urechi și pe obraji. Pielea devine albă sau vineție, rece și amorțită, apoi înțeapă și doare.', s: { obiecte: DEGER } },
  { c: 'B', poza: 'arata', t: 'Degerăturile apar mai ușor când mâinile și picioarele sunt ude, când bate vântul, când ghetele și mănușile strâng și când stăm mult nemișcați în frig.', s: { obiecte: EXPUS } },
  { c: 'B', q: { text: 'Când apare mai ușor o degerătură?', var: ['când mâinile sunt ude', 'când stăm la căldură', 'când purtăm mănuși uscate'], corect: 'când mâinile sunt ude', bine: 'Bravo! Umezeala răcește pielea mult mai repede.', rau: 'Căldura și mănușile uscate ne apără. Mâinile ude se răcesc repede și pot degera.' }, s: { obiecte: EXPUS } },
  { c: 'B', poza: 'arata', t: 'Le prevenim cu haine în straturi, căciulă trasă peste urechi, mănuși, fular și ghete care nu strâng și nu lasă apa să intre. Mănușile și șosetele ude le schimbăm imediat, iar din când în când intrăm la căldură.', s: { obiecte: FRIG } },
  { c: 'B', poza: 'arata', t: 'Dacă bănuim o degerătură, intrăm la căldură, scoatem hainele ude și spunem unui adult. El încălzește încet locul, cu apă călduță, iar copilul bea un ceai cald. La nevoie, mergem la medic.', s: { obiecte: DEGER_FACEM.slice(0, 5) } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul spunea că degetele înghețate se freacă cu zăpadă. Sau le punem lângă sobă?' },
  { c: 'B', poza: 'arata', t: 'Niciuna. Zăpada răcește și mai tare și zgârie pielea. Iar lângă soba fierbinte, pielea amorțită nu simte căldura și se poate arde. Încălzim încet, cu apă călduță.', s: { obiecte: DEGER_FACEM } },
  { c: 'B', q: { text: 'Cum încălzim degetele degerate?', var: ['încet, cu apă călduță', 'frecate cu zăpadă', 'lipite de soba fierbinte'], corect: 'încet, cu apă călduță', bine: 'Corect! Un adult încălzește încet locul, cu apă călduță.', rau: 'Zăpada răcește și mai tare, iar soba poate arde pielea amorțită. Încălzim încet, cu apă călduță.' }, s: { obiecte: DEGER_FACEM } },

  // Arsurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Arsuri putem face și de la focul de tabără, de la oala de pe aragaz, de la un ceai fierbinte sau de la o sobă. Le prevenim: stăm departe de ele și nu ne jucăm cu focul sau cu chibriturile.', s: { obiecte: FOC } },
  { c: 'B', poza: 'arata', t: 'Dacă totuși se întâmplă, chemăm imediat un adult. El ține locul ars sub apă rece curgătoare multe minute, îl acoperă curat și ne duce la medic. Nu se pun ulei, unt sau pastă de dinți, iar bășicile nu se sparg.', s: { obiecte: ARS_FACEM } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă pun gheață, nu se răcește mai repede?' },
  { c: 'B', poza: 'arata', t: 'Gheața pusă direct poate răni și ea pielea. Cel mai bine e apa rece de la robinet, care curge peste arsură.', s: { obiecte: cu(ARS_FACEM, 'y1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face un adult întâi, la o arsură cu ceai fierbinte?', var: ['ține locul sub apă rece curgătoare', 'pune unt pe arsură', 'sparge bășica'], corect: 'ține locul sub apă rece curgătoare', bine: 'Bravo! Apoi acoperă curat și merge cu copilul la medic.', rau: 'Untul ține căldura în piele, iar bășica nu se sparge. Întâi, apă rece curgătoare.' }, s: { obiecte: ARS_FACEM } },

  // Echipați după vreme
  { cap: 6, c: 'B', poza: 'arata', t: 'Echipamentul se alege după condițiile de mediu. Într-o zi de caniculă: haine subțiri, deschise la culoare, pălărie, ochelari, cremă și multă apă. Ne mișcăm dimineața sau seara.', s: { obiecte: vreme('v1', ['haine subțiri, deschise la culoare', 'pălărie, ochelari, cremă, apă', 'mișcare dimineața sau seara']) } },
  { c: 'B', poza: 'arata', t: 'Pe o ploaie rece de toamnă: geacă sau pelerină care nu lasă apa, încălțăminte care nu se udă și, în rucsac, șosete de schimb.', s: { obiecte: vreme('v2', ['geacă sau pelerină de ploaie', 'încălțăminte care nu se udă', 'șosete de schimb în rucsac']) } },
  { c: 'B', poza: 'arata', t: 'Pe ger cu vânt: straturi, căciulă peste urechi, mănuși, fular și ghete largi. Iar la munte, pe zăpadă, adăugăm ochelari de soare și cremă, pentru că zăpada strălucește și întoarce lumina soarelui spre noi.', s: { obiecte: vreme('v4', ['straturi, căciulă, mănuși, fular', 'ochelari de soare', 'cremă de soare, și iarna!']) } },
  { c: 'B', q: { text: 'De ce ne punem cremă de soare și pe pârtie, iarna?', var: ['zăpada întoarce lumina soarelui', 'crema ține de cald', 'ca să nu alunecăm'], corect: 'zăpada întoarce lumina soarelui', bine: 'Corect! Pe zăpadă, soarele ne poate arde fața chiar și iarna.', rau: 'Crema nu ține de cald. Zăpada întoarce lumina soarelui spre noi și ne putem arde.' } },
  { c: 'B', q: { text: 'Plouă rece, iar tu mergi la școală. Ce nu uiți?', var: ['pelerina și încălțămintea care nu se udă', 'șapca și sandalele', 'nimic, ploaia ne călește'], corect: 'pelerina și încălțămintea care nu se udă', bine: 'Bravo! Hainele ude pe frig ne răcesc repede.', rau: 'Ploaia rece udă hainele, iar hainele ude ne răcesc. Luăm pelerina și încălțăminte care nu se udă.' }, s: { obiecte: vreme('v2', ['?', '?', '?']) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. E înnorat, deci nu mă ard: greșit, razele trec și prin nori. Frecăm degerătura cu zăpadă sau o lipim de sobă: greșit. Ghetele strâmte, cu două perechi de șosete: piciorul strâns se răcește mai repede.', s: { obiecte: cu(CAPCANE, ['k1', 'k2', 'k3', 'k4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ulei sau pastă de dinți pe arsură: greșit, ele țin căldura în piele. Și bem apă doar când ne e foarte sete: greșit, bem des, înainte de sete.', s: { obiecte: cu(CAPCANE, ['k5', 'k6'], { lumina: true }) } },
  { c: 'B', q: { text: 'E înnorat, dar vara, la mare. Îți pui cremă?', var: ['da, razele trec prin nori', 'nu, nu e soare', 'doar dacă e cald'], corect: 'da, razele trec prin nori', bine: 'Corect! Și pe vreme înnorată pielea se poate arde.', rau: 'Razele soarelui trec și prin nori. Ne punem cremă și pe vreme înnorată.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'De ce sunt o capcană ghetele strâmte, iarna?', var: ['piciorul strâns se răcește repede', 'se rup repede', 'sunt prea ușoare'], corect: 'piciorul strâns se răcește repede', bine: 'Bravo! Ghetele trebuie să nu strângă, ca piciorul să rămână cald.', rau: 'Problema e frigul: piciorul strâns în gheată se răcește mai repede.' }, s: { obiecte: CAPCANE } },

  // Drumeții și tabere
  { cap: 8, c: 'B', poza: 'arata', t: 'Pentru o drumeție, rucsacul îl pregătim cu părinții. E ușor și stă pe ambii umeri. Încălțămintea e comodă și deja purtată. Luăm haine în straturi, pelerină, șapcă, apă, gustări, cremă de soare și trusa de igienă.', s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pentru tabără, lista e mai lungă: haine pentru fiecare zi și de rezervă, papuci, pijama, prosop, costum de baie dacă e cazul, o lanternă mică și numărul de telefon al părinților. Facem lista împreună și o bifăm.', s: { obiecte: TABARA } },
  { c: 'B', q: { text: 'Ce încălțăminte iei la o drumeție lungă?', var: ['comodă, deja purtată', 'nouă, cumpărată ieri', 'sandale de plajă'], corect: 'comodă, deja purtată', bine: 'Corect! Pantofii noi pot face bășici pe drum.', rau: 'Pantofii noi pot strânge și face bășici. Luăm încălțăminte comodă, deja purtată.' }, s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pe drum respectăm câteva reguli. Nu ne despărțim de grup și mergem doar pe potecă. Bem apă din sticla noastră și nu gustăm plante sau ciuperci. Iar la furtună cu fulgere, adulții ne duc la adăpost; nu stăm sub un copac singuratic.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! Mă echipez după vreme, mă feresc de arsuri și de degerături și, dacă se întâmplă ceva, chem un adult.' },
  { c: 'B', q: { text: 'Pe potecă vezi niște ciuperci frumoase. Ce faci?', var: ['nu le ating și nu le gust', 'le gust puțin', 'le culeg pentru cină'], corect: 'nu le ating și nu le gust', bine: 'Corect! Unele ciuperci sunt otrăvitoare. Doar le privim.', rau: 'Unele ciuperci și plante sunt otrăvitoare. Doar le privim, fără să le gustăm.' }, s: { obiecte: DRUM } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Soarele, aerul și apa ne călesc, dacă le folosim cu măsură.', 'Soare: umbră la prânz, pălărie, ochelari, cremă, apă.', 'Arsura solară: piele roșie, fierbinte; umbră, apă răcoroasă, un adult.', 'Insolația: durere de cap, amețeală; umbră, comprese reci, medicul.', 'Degerătura: piele albă, rece, amorțită; căldură încet, fără zăpadă.', 'Arsura de la foc: apă rece curgătoare, fără ulei; medicul.', 'Drumeție: rucsac ușor, pantofi purtați, straturi, apă, cremă.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['factori de mediu: soarele, aerul, apa, frigul', 'nociv: care face rău', 'insolație: rău de la prea mult soare pe cap', 'degerătură: piele rănită de frig', 'compresă: o bucată de pânză udă pusă pe piele', 'caniculă: căldură foarte mare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Soarele, aerul și apa sunt factori de mediu care ne călesc, dacă îi folosim treptat și cu măsură.',
    'Ne ferim de soarele puternic: la umbră la mijlocul zilei, pălărie, ochelari, cremă de protecție și apă.',
    'Arsura solară: pielea e roșie, fierbinte și ustură. Mergem la umbră, un adult răcește pielea cu apă; bășicile nu se sparg.',
    'Insolația: durere de cap, amețeală, greață. Umbră, răcoare, comprese reci, apă în înghițituri mici; adultul cheamă medicul.',
    'Degerătura apare la frig, umezeală și vânt: pielea e albă sau vineție, rece, amorțită. Intrăm la căldură; un adult încălzește încet locul, cu apă călduță. Fără zăpadă, fără sobă.',
    'La o arsură de la foc sau lichide fierbinți, adultul ține locul sub apă rece curgătoare multe minute și merge cu copilul la medic. Fără ulei sau pastă de dinți.',
    'În apă intrăm doar unde e voie, cu un adult, treptat.',
    'Pentru drumeții: rucsac ușor pe ambii umeri, încălțăminte deja purtată, haine în straturi, pelerină, apă, cremă de soare.',
  ],
  cuvinte: [
    { cuvant: 'factori de mediu', sens: 'soarele, aerul, apa, căldura și frigul din jurul nostru' },
    { cuvant: 'nociv', sens: 'care face rău' },
    { cuvant: 'insolație', sens: 'rău provocat de prea mult soare pe cap' },
    { cuvant: 'degerătură', sens: 'piele rănită de frigul mare' },
    { cuvant: 'compresă', sens: 'bucată de pânză udă pusă pe piele' },
    { cuvant: 'caniculă', sens: 'căldură foarte mare, vara' },
  ],
  intrebari: [
    { q: 'Numește trei lucruri care te apără de soarele puternic.', r: 'Pălăria, ochelarii de soare, crema de protecție (și umbra, apa).' },
    { q: 'De ce nu frecăm cu zăpadă o degerătură?', r: 'Zăpada răcește și mai tare și zgârie pielea. Încălzim încet, cu apă călduță.' },
    { q: 'Ce încălțăminte iei la o drumeție lungă?', r: 'Comodă, deja purtată, ca să nu facă bășici.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Soarele, aerul și apa ne călesc cu măsură. Ne ferim de soare și de frig cu echipament potrivit. Arsura se răcește cu apă, degerătura se încălzește încet; în ambele cazuri chemăm un adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Când e soarele cel mai puternic?', null, 'la mijlocul zilei', ['dimineața devreme', 'seara'], 'La mijlocul zilei stăm la umbră.'),
    e('Unde apar mai des degerăturile?', null, 'la degete, nas și urechi', ['pe burtă', 'pe spate'], 'Degetele, nasul, urechile și obrajii se răcesc cel mai repede.'),
    e('💧 Ce nu lipsește din rucsac într-o zi de caniculă?', 'Ce nu lipsește din rucsac într-o zi de caniculă?', 'apa', ['fularul gros', 'mănușile'], 'Pe căldură mare bem apă des.'),
    e('Cu cine intri în apă la lac?', null, 'cu un adult, unde e voie', ['singur', 'cu un coleg de vârsta mea'], 'Apa poate fi adâncă sau rece. Intrăm doar unde e voie, cu un adult.'),
    // mediu
    e('Cum arată pielea la o degerătură?', null, 'albă sau vineție, rece', ['roșie și fierbinte', 'bronzată'], 'Pielea degerată e albă sau vineție, rece și amorțită.'),
    e('Cum arată pielea la o arsură solară?', null, 'roșie, fierbinte, ustură', ['albă și rece', 'vineție'], 'Arsura solară face pielea roșie și fierbinte, cu usturime.'),
    e('Durere de cap, amețeală și greață după mult soare. Ce poate fi?', null, 'insolație', ['degerătură', 'oboseală de la teme'], 'Insolația apare când soarele bate mult în cap. Umbră, răcoare, apă și medicul.'),
    e('Cum se încălzesc degetele degerate?', null, 'încet, în apă călduță', ['lângă soba fierbinte', 'frecate cu zăpadă'], 'Adultul încălzește încet locul, cu apă călduță.'),
    e('🧤 Mănușile ți s-au udat la săniuș. Ce faci?', 'Mănușile ți s-au udat la săniuș. Ce faci?', 'le schimb cu altele uscate', ['le țin în continuare', 'rămân cu mâinile goale'], 'Umezeala răcește mâinile. Schimbăm mănușile ude imediat.'),
    // de gândire
    e('Ce se pune pe o arsură de la ceai fierbinte?', null, 'apă rece curgătoare', ['unt', 'pastă de dinți'], 'Untul și pasta de dinți țin căldura în piele. Adultul răcește arsura cu apă, apoi merge la medic.'),
    e('De ce ne punem cremă de soare și pe zăpadă?', null, 'zăpada întoarce lumina soarelui', ['crema ține de cald', 'ca să nu alunecăm'], 'Zăpada strălucește și întoarce lumina spre noi. Ne putem arde și iarna.'),
    e('De ce sunt o capcană ghetele strâmte, iarna?', null, 'piciorul strâns se răcește repede', ['se rup repede', 'sunt prea ușoare'], 'Ghetele trebuie să nu strângă, ca piciorul să rămână cald.'),
    e('Ai pantofi noi. Îi porți prima dată la o drumeție lungă?', null, 'nu, îi port întâi pe drumuri scurte', ['da, sunt cei mai buni', 'da, cu trei perechi de șosete'], 'Pantofii noi pot face bășici. Îi purtăm întâi pe drumuri scurte.'),
  ];
}
