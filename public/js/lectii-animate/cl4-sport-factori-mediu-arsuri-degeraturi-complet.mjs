// Educație fizică, clasa a IV-a (varianta Aprofundată): factorii de mediu (soarele, aerul, apa) folosiți cu măsură în
// călire și influențele lor nocive; soarele (folosul, protecția), arsura solară și insolația (semne, ce facem), apa
// (doar unde e voie, cu un adult), căldura mare; frigul, vântul și umezeala: degerăturile (semne, prevenire, ce face un
// adult); arsurile de la foc și lichide fierbinți (prevenire, răcire cu apă, medic); exersăm echiparea pentru condiții
// variate (caniculă, ploaie rece, ger cu vânt, zăpadă la munte); capcane (norii, zăpada pe degerătură, soba, ghetele
// strâmte, pantofii noi, ulei pe arsură); aplicăm: rucsacul pentru tabăra de la munte și regulile drumeției. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-factori-mediu-arsuri-degeraturi-complet', baza: 'cl4-sport-factori-mediu-arsuri-degeraturi', titlu: 'Soare, frig, apă: arsuri, degerături și echipament de drumeție', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-factori-mediu-arsuri-degeraturi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const FACTORI = [
  ...rnd([['f1', '☀️', 'soarele'], ['f2', '🌬️', 'aerul'], ['f3', '💧', 'apa']], 110, 80),
  et('f4', 'cu măsură: ne călesc', 312, 240, '#bbf7d0', 22),
  et('f5', 'prea mult: ne fac rău', 312, 300, '#fecaca', 22),
];
const MASURA = coloanaCuv([['m1', 'treptat: puțin câte puțin'], ['m2', 'zilnic, fără pauze lungi'], ['m3', 'cu echipament potrivit'], ['m4', 'ne oprim la semnalele corpului']], 80, { m: 21, bg: '#bbf7d0' }, 66);
const FOLOS = [
  ob('o1', '☀️', 'lumina: oase sănătoase', 110, 120, 70), ob('o2', '🌬️', 'aerul curat: plămâni', 312, 120, 70), ob('o3', '🏊', 'apa: înot, spălare', 514, 120, 70),
  et('o4', 'și ne îmbolnăvim mai greu', 312, 280, '#bbf7d0', 22),
];
const NOCIVE = coloanaCuv([['n1', '☀️ soarele puternic: arsuri, insolație'], ['n2', '🥵 căldura mare: ne deshidratăm'], ['n3', '❄️ frigul, vântul, umezeala: degerături'], ['n4', '🌊 apa adâncă sau rece: pericol']], 70, { m: 20, bg: '#fecdd3' }, 68);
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
  et('x2', 'scoatem hainele ude', 312, 170, '#bbf7d0', 20),
  et('x3', 'adultul încălzește încet, cu apă călduță', 312, 230, '#bbf7d0', 20),
  et('x4', 'ceai cald; medicul, la nevoie', 312, 290, '#bbf7d0', 20),
];
const FOC = [
  ...rnd([['c1', '🔥', 'focul de tabără'], ['c2', '🍲', 'oala fierbinte'], ['c3', '☕', 'ceaiul fierbinte']], 110),
  et('c4', 'adultul: apă rece curgătoare, multe minute', 312, 240, '#bbf7d0', 20),
  et('c5', 'apoi acoperă curat și merge la medic', 312, 300, '#bfdbfe', 20),
];
const VREMI = [
  ob('v1', '🥵', 'caniculă', 90, 80, 56), ob('v2', '🌧️', 'ploaie rece', 240, 80, 56), ob('v3', '🌬️', 'ger cu vânt', 390, 80, 56), ob('v4', '🏔️', 'zăpadă la munte', 530, 80, 56),
];
const vreme = (k, randuri) => [...cu(VREMI, k, { lumina: true }), ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 200, { m: 20, bg: '#ffffff' }, 56)];
const CAPCANE = coloanaCuv([['k1', '„e înnorat, nu mă ard”'], ['k2', 'frecăm degerătura cu zăpadă'], ['k3', 'ne încălzim lipiți de sobă'], ['k4', 'ghete strâmte, cu două perechi de șosete'], ['k5', 'ulei sau pastă de dinți pe arsură'], ['k6', 'pantofi noi la drumeție']], 40, { m: 20, bg: '#fecdd3' }, 58);
const RUCSAC = coloanaCuv([['u1', '🎒 rucsac ușor, pe ambii umeri'], ['u2', '🥾 încălțăminte comodă, deja purtată'], ['u3', '🧥 straturi, pelerină, haine de schimb'], ['u4', '🧢 șapcă și o căciulă subțire'], ['u5', '💧 apă, gustări, cremă de soare'], ['u6', '🧼 trusa de igienă, pungă pentru rufe']], 40, { m: 20, bg: '#fef9c3' }, 58);
const DRUM = coloanaCuv([['g1', 'nu ne despărțim de grup'], ['g2', 'mergem doar pe potecă'], ['g3', 'bem apă din sticla noastră'], ['g4', 'nu gustăm plante sau ciuperci'], ['g5', 'ne odihnim la umbră, în pauze']], 60, { m: 21, bg: '#bbf7d0' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai aflat că soarele, aerul și apa ne călesc. Azi aflăm când pot să ne facă rău, cum recunoaștem arsurile și degerăturile, ce facem atunci și cum ne echipăm pentru drumeții și tabere.', s: { obiecte: FACTORI } },
  { c: 'B', poza: 'arata', t: 'Soarele, aerul și apa sunt factori de mediu. Folosiți cu măsură, ne călesc. Cu măsură înseamnă treptat, zilnic, cu echipament potrivit, oprindu-ne când corpul ne dă semnale.', s: { obiecte: MASURA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă sunt călit, pot să stau oricât la soare sau în zăpadă?' },
  { c: 'B', poza: 'arata', t: 'Nu. Un corp călit se apără mai bine, dar soarele puternic tot arde, iar gerul tot degeră. Călirea nu ne face de neînvins, ci ne ajută să rămânem sănătoși.', s: { obiecte: FACTORI } },
  { c: 'B', q: { text: 'Ce înseamnă să ne călim cu măsură?', var: ['treptat, zilnic, oprindu-ne la timp', 'cât mai mult, deodată', 'doar vara, o dată pe an'], corect: 'treptat, zilnic, oprindu-ne la timp', bine: 'Corect! Puțin câte puțin, în fiecare zi, ascultând corpul.', rau: 'Călirea se face treptat și zilnic, iar la semnalele corpului ne oprim.' }, s: { obiecte: MASURA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce ne dau acești factori? Lumina soarelui ajută corpul să aibă oase sănătoase. Aerul curat ne întărește plămânii. Apa ne răcorește, ne curăță, iar înotul ne întărește tot corpul.', s: { obiecte: FOLOS } },
  { c: 'B', poza: 'arata', t: 'Dar au și influențe nocive, adică ne pot face rău. Soarele puternic arde pielea. Căldura mare ne usucă de apă. Frigul, vântul și umezeala pot degera pielea. Iar apa adâncă sau foarte rece e periculoasă.', s: { obiecte: NOCIVE } },
  { c: 'B', poza: 'arata', t: 'Ne ferim de soare așa: la mijlocul zilei stăm la umbră. Purtăm pălărie, haine subțiri cu mânecă și ochelari de soare. Un adult ne ajută cu crema de protecție, pusă din nou după câteva ore sau după baie. Bem apă des.', s: { obiecte: SOARE } },
  { c: 'B', poza: 'arata', t: 'Dacă pielea s-a înroșit, e fierbinte și ustură, avem o arsură solară. Mergem la umbră și spunem unui adult. El răcește pielea cu apă răcoroasă, iar noi bem apă. Bășicile nu le spargem: le vede medicul.', s: { obiecte: ARSURA } },
  { c: 'B', q: { text: 'Care sunt semnele unei arsuri solare?', var: ['piele roșie, fierbinte, care ustură', 'piele albă și rece', 'mâini ude'], corect: 'piele roșie, fierbinte, care ustură', bine: 'Bravo! Pielea arsă de soare e roșie, fierbinte și ustură.', rau: 'Pielea albă și rece arată frigul. Arsura solară face pielea roșie, fierbinte, cu usturime.' }, s: { obiecte: ARSURA } },
  { c: 'B', poza: 'arata', t: 'Când soarele bate mult timp în cap, poate apărea insolația: durere de cap, amețeală, greață, oboseală mare. Copilul stă la umbră, la răcoare, cu comprese reci pe frunte și pe ceafă. Bea apă în înghițituri mici, iar adultul cheamă medicul.', s: { obiecte: INSOLATIE } },
  { c: 'B', poza: 'arata', t: 'Și apa are regulile ei. Intrăm în apă doar unde e voie și doar cu un adult lângă noi. Intrăm treptat, nu încinși de soare. Când tremurăm sau ni se învinețesc buzele, ieșim și ne ștergem.' },
  { c: 'B', poza: 'arata', t: 'Acum frigul. La frig mare, mai ales cu umezeală și vânt, pot apărea degerăturile, la degete, la nas, la urechi și pe obraji. Pielea devine albă sau vineție, rece și amorțită, apoi înțeapă și doare.', s: { obiecte: DEGER } },
  { c: 'B', poza: 'arata', t: 'Le prevenim cu haine în straturi, căciulă trasă peste urechi, mănuși, fular și ghete care nu strâng și nu lasă apa să intre. Mănușile și șosetele ude le schimbăm imediat, iar din când în când intrăm la căldură.', s: { obiecte: FRIG } },
  { c: 'B', poza: 'arata', t: 'Dacă bănuim o degerătură, intrăm la căldură, scoatem hainele ude și spunem unui adult. El încălzește încet locul, cu apă călduță, iar copilul bea un ceai cald. La nevoie, mergem la medic.', s: { obiecte: DEGER_FACEM } },
  { c: 'B', q: { text: 'Te înțeapă degetele de frig și nu le mai simți bine. Ce faci?', var: ['intru la căldură și spun unui adult', 'mai stau afară o oră', 'îmi scot mănușile'], corect: 'intru la căldură și spun unui adult', bine: 'Corect! Adultul încălzește încet degetele, cu apă călduță.', rau: 'Amorțeala și înțepăturile sunt semnale de degerătură. Intrăm la căldură și anunțăm un adult.' }, s: { obiecte: DEGER_FACEM } },
  { c: 'B', poza: 'arata', t: 'Arsuri putem face și de la focul de tabără, de la o oală sau de la un ceai fierbinte. Stăm departe de ele. Dacă se întâmplă, un adult ține locul sub apă rece curgătoare multe minute, apoi îl acoperă curat și ne duce la medic.', s: { obiecte: FOC } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să ne echipăm pentru patru vremi diferite. Prima: o zi de caniculă. Haine subțiri, deschise la culoare, pălărie, ochelari, cremă și multă apă. Ne mișcăm dimineața sau seara, nu la prânz.', s: { obiecte: vreme('v1', ['haine subțiri, deschise la culoare', 'pălărie, ochelari, cremă, apă', 'mișcare dimineața sau seara']) } },
  { c: 'B', poza: 'arata', t: 'A doua: o ploaie rece de toamnă. Geacă sau pelerină care nu lasă apa, încălțăminte care nu se udă și, în rucsac, șosete de schimb.', s: { obiecte: vreme('v2', ['geacă sau pelerină de ploaie', 'încălțăminte care nu se udă', 'șosete de schimb în rucsac']) } },
  { c: 'B', q: { text: 'E ger și bate vântul. Ce alegi?', var: ['straturi, căciulă pe urechi, mănuși, fular', 'tricou și șapcă', 'o singură bluză subțire'], corect: 'straturi, căciulă pe urechi, mănuși, fular', bine: 'Bravo! Straturile țin de cald, iar căciula și fularul apără urechile și fața de vânt.', rau: 'La ger cu vânt pierdem repede căldura. Purtăm straturi, căciulă pe urechi, mănuși și fular.' }, s: { obiecte: vreme('v3', ['?', '?', '?']) } },
  { c: 'C', poza: 'gandeste', t: 'Iar la munte, iarna, pe zăpadă, nu e nevoie de cremă de soare, nu?' },
  { c: 'B', poza: 'arata', t: 'Ba da! Zăpada strălucește și întoarce lumina soarelui spre noi. La munte, pe zăpadă, purtăm ochelari de soare și ne punem cremă, chiar dacă e frig.', s: { obiecte: vreme('v4', ['haine groase, în straturi', 'ochelari de soare', 'cremă de soare, și iarna!']) } },
  { c: 'B', q: { text: 'De ce purtăm ochelari de soare pe pârtie?', var: ['zăpada strălucește puternic', 'ne țin de cald', 'arată bine'], corect: 'zăpada strălucește puternic', bine: 'Corect! Lumina întoarsă de zăpadă obosește și poate răni ochii.', rau: 'Ochelarii nu țin de cald. Pe zăpadă îi purtăm pentru că strălucirea e foarte puternică.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: e înnorat, deci nu mă ard. Razele soarelui trec și prin nori. A doua: frecăm degerătura cu zăpadă. Zăpada răcește și mai tare și zgârie pielea.', s: { obiecte: cu(CAPCANE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne lipim de sobă sau de calorifer cu degetele degerate. Pielea amorțită nu simte căldura și se poate arde. A patra: ghetele strâmte, cu două perechi de șosete. Piciorul strâns se răcește mai repede.', s: { obiecte: cu(CAPCANE, ['k3', 'k4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: ulei, unt sau pastă de dinți pe o arsură. Ele țin căldura în piele; arsura se răcește doar cu apă. A șasea: pantofii noi la drumeție, care fac bășici pe drum.', s: { obiecte: cu(CAPCANE, ['k5', 'k6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce se răcește o arsură?', var: ['cu apă rece curgătoare', 'cu ulei', 'cu pastă de dinți'], corect: 'cu apă rece curgătoare', bine: 'Bravo! Un adult ține locul sub apă multe minute, apoi merge cu tine la medic.', rau: 'Uleiul și pasta de dinți țin căldura în piele. Arsura se răcește cu apă rece curgătoare.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'E înnorat, dar vara, la mare. Îți pui cremă?', var: ['da, razele trec prin nori', 'nu, nu e soare', 'doar dacă e cald'], corect: 'da, razele trec prin nori', bine: 'Corect! Și pe vreme înnorată pielea se poate arde.', rau: 'Razele soarelui trec și prin nori. Ne punem cremă și pe vreme înnorată.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Vara mergi cu clasa într-o tabără la munte. Ziua e cald, iar seara e răcoare. Ce pui în rucsac, împreună cu părinții?', s: { obiecte: RUCSAC.map((o) => ({ ...o, w: '?' })) } },
  { c: 'C', poza: 'bucuros', t: 'Încălțăminte comodă, deja purtată, haine în straturi, o pelerină și haine de schimb. Șapcă, dar și o căciulă subțire pentru seară. Apă, gustări, cremă de soare și trusa de igienă.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Mai adaugi o pungă pentru rufele murdare. Rucsacul îl porți pe ambii umeri, cu bretelele strânse, iar lista o bifați împreună.', s: { obiecte: RUCSAC } },
  { c: 'B', q: { text: 'De ce iei și o căciulă subțire în tabăra de vară, la munte?', var: ['seara la munte e răcoare', 'ca să nu te vadă nimeni', 'pentru ploaie'], corect: 'seara la munte e răcoare', bine: 'Bravo! La munte, seara se răcește repede.', rau: 'La munte, chiar vara, seara e răcoare. Căciula subțire ține de cald.' }, s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pe drum respectăm câteva reguli. Nu ne despărțim de grup și mergem doar pe potecă. Bem apă din sticla noastră și nu gustăm plante sau ciuperci. Ne odihnim la umbră, în pauze.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Pe potecă vezi niște ciuperci frumoase. Ce faci?', var: ['nu le ating și nu le gust', 'le gust puțin', 'le culeg pentru cină'], corect: 'nu le ating și nu le gust', bine: 'Corect! Unele ciuperci sunt otrăvitoare. Doar le privim.', rau: 'Unele ciuperci și plante sunt otrăvitoare. Doar le privim, fără să le gustăm.' }, s: { obiecte: DRUM } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: folosim soarele, aerul și apa cu măsură, recunoaștem arsurile și degerăturile, chemăm un adult și ne echipăm după vreme.', s: { obiecte: [], card: { titlu: '⭐ Soare, frig, apă', randuri: ['Soarele, aerul și apa ne călesc, dacă le folosim cu măsură.', 'Soare: umbră la prânz, pălărie, ochelari, cremă, apă.', 'Arsura: apă rece, un adult; fără ulei; bășicile le vede medicul.', 'Insolația: umbră, comprese reci, apă; adultul cheamă medicul.', 'Degerătura: căldură încet, cu un adult; fără zăpadă, fără sobă.', 'Drumeție: rucsac ușor, pantofi purtați, straturi, apă, cremă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Soarele, aerul și apa ne călesc dacă le folosim cu măsură. Ne ferim de soare și de frig cu echipament potrivit. La arsuri și degerături chemăm un adult: arsura se răcește cu apă, degerătura se încălzește încet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când e soarele cel mai puternic?', null, 'la mijlocul zilei', ['dimineața devreme', 'seara'], 'La mijlocul zilei stăm la umbră.'),
    b('Unde apar mai des degerăturile?', null, 'la degete, nas și urechi', ['pe burtă', 'pe spate'], 'Degetele, nasul, urechile și obrajii se răcesc cel mai repede.'),
    b('💧 Ce nu lipsește din rucsac într-o zi de caniculă?', 'Ce nu lipsește din rucsac într-o zi de caniculă?', 'apa', ['fularul gros', 'mănușile'], 'Pe căldură mare bem apă des.'),
    // mediu
    e('Cum arată pielea la o degerătură?', null, 'albă sau vineție, rece', ['roșie și fierbinte', 'bronzată'], 'Pielea degerată e albă sau vineție, rece și amorțită.'),
    e('Cum se încălzesc degetele degerate?', null, 'încet, în apă călduță', ['lângă soba fierbinte', 'frecate cu zăpadă'], 'Adultul încălzește încet locul, cu apă călduță.'),
    e('Durere de cap, amețeală și greață după mult soare. Ce poate fi?', null, 'insolație', ['degerătură', 'oboseală de la teme'], 'Insolația apare când soarele bate mult în cap. Umbră, răcoare, apă și medicul.'),
    // de gândire
    e('De ce ghetele strâmte sunt o capcană iarna?', null, 'piciorul strâns se răcește repede', ['se rup repede', 'sunt prea grele'], 'Piciorul strâns în gheată se răcește mai repede. Ghetele trebuie să nu strângă.'),
    e('Ai pantofi noi. Îi porți prima dată la o drumeție lungă?', null, 'nu, îi port întâi pe drumuri scurte', ['da, sunt cei mai buni', 'da, cu trei perechi de șosete'], 'Pantofii noi pot face bășici. Îi purtăm întâi pe drumuri scurte.'),
  ];
}
