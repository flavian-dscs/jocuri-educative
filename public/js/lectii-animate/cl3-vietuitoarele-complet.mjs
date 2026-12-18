// Științe ale naturii, clasa a III-a (varianta Completă): Ce au în comun viețuitoarele – viu și neviu; caracteristicile
// viețuitoarelor (se hrănesc, respiră, cresc, se înmulțesc, reacționează la schimbări, au o durată a vieții); nevoile de
// bază; respirația (plămâni, branhii, frunze); hrana plantelor (lumină, apă, aer; din sol apă și săruri minerale);
// creșterea fără transformări și cu metamorfoză (broasca: icre, mormoloc, broscuță); înmulțirea (ouă cu coajă, icre,
// pui vii la mamifere; semințe, tuberculi, bulbi, butași, stoloni); capcanele (ce se mișcă nu e neapărat viu, sămânța
// uscată e vie, plantele nu mănâncă pământ, delfinul și liliacul sunt mamifere); aplicăm: experimentul cu fasolea
// (apă, aer, căldură; predicție și concluzie). Reacțiile pe larg sunt în cl3-plantele-reactioneaza și
// cl3-animalele-reactioneaza. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-vietuitoarele-complet', baza: 'cl3-vietuitoarele', titlu: 'Viețuitoarele: nevoi, creștere, înmulțire', icon: '🦋', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-caracteristici-vietuitoare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const INTRO = rand([['v1', '🐜', 'furnica'], ['v2', '🌳', 'stejarul'], ['v3', '🐟', 'peștele'], ['v4', '🌻', 'floarea-soarelui']], 160, { m: 84 });
const VIU = rand([['x1', '🐈', 'pisica'], ['x2', '🌷', 'floarea'], ['x3', '🪨', 'piatra'], ['x4', '🚗', 'mașinuța']], 160, { m: 84 });
const CARACT = [
  et('ct', 'Caracteristicile viețuitoarelor', 312, 40, '#bbf7d0', 24),
  ...coloanaCuv([['k1', '🍎 se hrănesc'], ['k2', '💨 respiră'], ['k3', '📏 cresc']], 120, { m: 24, bg: '#f8fafc' }, 80, 170),
  ...coloanaCuv([['k4', '🐣 se înmulțesc'], ['k5', '👀 reacționează'], ['k6', '⏳ îmbătrânesc']], 120, { m: 24, bg: '#f8fafc' }, 80, 454),
];
const NEVOI = [
  et('nt', 'Nevoile de bază', 312, 40, '#bbf7d0', 24),
  ...coloanaCuv([['n1', '💨 aer'], ['n2', '💧 apă'], ['n3', '🍎 hrană']], 120, { m: 24, bg: '#bfdbfe' }, 80, 170),
  ...coloanaCuv([['n4', '🏠 adăpost, spațiu'], ['n5', '🌡️ căldură potrivită'], ['n6', '☀️ lumină, la plante']], 120, { m: 22, bg: '#fde68a' }, 80, 454),
];
const RESPIRA = rand([['r1', '🧒', 'omul: plămâni'], ['r2', '🐕', 'câinele: plămâni'], ['r3', '🐟', 'peștele: branhii'], ['r4', '🌿', 'planta: frunze']], 160, { m: 80 });
const HRANA = [
  ob('h1', '🌻', '', 170, 110, 100), et('h1t', 'își face hrana: lumină, apă, aer', 170, 250, '#bbf7d0', 18),
  ob('h2', '🐇', '', 454, 110, 100), et('h2t', 'își caută hrana: plante, animale', 454, 250, '#fecdd3', 18),
];
const REACTII = rand([['e1', '🪴', 'se întoarce spre lumină'], ['e2', '🐈', 'fuge de zgomot'], ['e3', '🦔', 'doarme toată iarna']], 160, { m: 84 });
// ciclul broaștei, ca un cerc: icre (sus), mormoloc (dreapta), broscuță cu coadă (jos), broască (stânga)
const BROASCA = [
  ob('b1', '🫧', 'icrele, în apă', 312, 70, 60),
  et('b2', 'mormolocul', 500, 190, '#bbf7d0', 22),
  et('b3', 'broscuța cu coadă', 312, 320, '#d9f99d', 22),
  ob('b4', '🐸', 'broasca', 124, 190, 70),
  { k: 'bs', w: '🔄', x: 312, y: 190, m: 50 },
];
const URMASI = [
  et('o0', 'ouă cu coajă tare', 110, 60, '#fde68a', 18), ob('o1', '🐔', 'găina', 110, 170, 60), ob('o2', '🦆', 'rața', 110, 290, 60),
  et('i0', 'icre, depuse în apă', 312, 60, '#bfdbfe', 18), ob('i1', '🐟', 'peștele', 312, 170, 60), ob('i2', '🐸', 'broasca', 312, 290, 60),
  et('m0', 'pui vii, cu lapte', 514, 60, '#bbf7d0', 18), ob('m1', '🐄', 'vaca', 514, 170, 60), ob('m2', '🐈', 'pisica', 514, 290, 60),
];
const PLANTE = rand([['p1', '🌻', 'semințe'], ['p2', '🥔', 'tubercul'], ['p3', '🧅', 'bulb'], ['p4', '🪴', 'butaș'], ['p5', '🍓', 'stoloni']], 160, { m: 70 });
const EXERSAM = [ob('u1', '🐥', 'puiul de găină', 130, 160, 84), et('u2', 'mormolocul', 312, 160, '#bbf7d0', 24), ob('u3', '🐖', 'purcelul', 494, 160, 84)];
const PAHARE = [
  ob('a1', '🥛', '', 130, 100, 80), et('a1t', 'A: vată uscată, dulap', 130, 210, '#f8fafc', 18),
  ob('a2', '🥛', '', 312, 100, 80), et('a2t', 'B: vată umedă, dulap', 312, 210, '#f8fafc', 18),
  ob('a3', '🥛', '', 494, 100, 80), et('a3t', 'C: vată umedă, frigider', 494, 210, '#f8fafc', 18),
];
const REZULTAT = [
  ...PAHARE,
  et('a1r', '❌ nu încolțește', 130, 300, '#fecdd3', 20),
  { ...et('a2r', '🌱 încolțește', 312, 300, '#bbf7d0', 20), lumina: true },
  et('a3r', '❌ nu încolțește', 494, 300, '#fecdd3', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi răspundem la o întrebare de cercetător: ce face ca un lucru să fie viu? Aflăm ce au în comun toate viețuitoarele, de la furnică până la stejar.', s: { obiecte: INTRO } },
  { c: 'C', poza: 'gandeste', t: 'Viețuitoarele sunt plantele, animalele și oamenii. Dar cum le deosebim de lucrurile care nu sunt vii?' },
  { c: 'B', poza: 'arata', t: 'Le cercetăm ca într-un laborator. Pe tablă sunt o pisică, o floare, o piatră și o mașinuță. Gândește-te: care dintre ele se hrănește, crește și are urmași?', s: { obiecte: VIU } },
  { c: 'B', q: { text: 'Care dintre acestea este o viețuitoare?', var: ['floarea', 'piatra', 'mașinuța'], corect: 'floarea', bine: 'Bravo! Floarea se hrănește, crește și face semințe. Piatra și mașinuța nu fac nimic din toate acestea.', rau: 'Floarea este vie: crește, se hrănește și face semințe. Piatra și mașinuța nu cresc și nu au urmași.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Toate viețuitoarele au câteva însușiri comune, numite caracteristici. Ele se hrănesc, respiră, cresc, se înmulțesc și reacționează la schimbările din jur. Iar viața lor are o durată: se nasc, cresc, îmbătrânesc și mor.', s: { obiecte: CARACT } },
  { c: 'B', poza: 'arata', t: 'Ca să trăiască, au nevoie de câteva lucruri, numite nevoi de bază: aer, apă și hrană. Mai au nevoie de spațiu, de adăpost și de o temperatură potrivită. Plantele au nevoie și de lumină.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Respiră toate viețuitoarele, și plantele, și animalele, ziua și noaptea. Omul și câinele respiră cu plămânii. Peștele respiră aerul dizolvat în apă, cu ajutorul branhiilor.', s: { obiecte: RESPIRA } },
  { c: 'B', q: { text: 'Cu ce respiră peștele?', var: ['cu branhiile', 'cu plămânii', 'cu solzii'], corect: 'cu branhiile', bine: 'Corect! Branhiile iau aerul dizolvat în apă. De aceea peștele nu poate trăi mult pe uscat.', rau: 'Peștele respiră cu branhiile. Plămâni au omul, câinele și păsările, care respiră aerul din atmosferă.' } },
  { c: 'B', poza: 'arata', t: 'Plantele își fac singure hrana, în frunze. Pentru asta folosesc lumina soarelui, apa luată de rădăcini și aerul. Animalele nu pot face asta: ele mănâncă plante sau alte animale.', s: { obiecte: HRANA } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele simt schimbările din jur și reacționează. Planta de pe pervaz își întoarce frunzele spre lumină. Pisica fuge când aude un zgomot puternic, iar ariciul doarme toată iarna.', s: { obiecte: REACTII } },
  { c: 'B', poza: 'arata', t: 'Toate cresc, dar în feluri diferite. Pisoiul seamănă cu părinții de când se naște și doar se face mai mare. Broasca însă se schimbă de tot: din icre ies mormolocii, care trăiesc în apă, au coadă și respiră prin branhii.', s: { obiecte: cu(BROASCA, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mormolocului îi cresc întâi picioarele din spate, apoi cele din față. Coada se micșorează până dispare, iar broscuța iese pe uscat. O schimbare atât de mare a corpului se numește metamorfoză.', s: { obiecte: cu(BROASCA, ['b3', 'b4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce iese din icrele broaștei?', var: ['mormolocii', 'broaștele mari', 'omizile'], corect: 'mormolocii', bine: 'Bravo! Din icre ies mormolocii, care trăiesc în apă. Abia după metamorfoză devin broaște.', rau: 'Din icre ies mormolocii. Omizile ies din ouăle de fluture, iar broasca mare apare la sfârșit.' }, s: { obiecte: BROASCA } },
  { c: 'B', poza: 'arata', t: 'A se înmulți înseamnă a avea urmași. Păsările fac ouă cu coajă tare și le clocesc. Peștii și broaștele depun în apă ouă moi, numite icre.', s: { obiecte: URMASI.filter((o) => !o.k.startsWith('m')) } },
  { c: 'B', poza: 'arata', t: 'Alte animale nasc pui vii și îi hrănesc la început cu lapte. Ele se numesc mamifere. Vaca, pisica, iepurele și chiar omul sunt mamifere.', s: { obiecte: cu(URMASI, ['m0', 'm1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Plantele se înmulțesc mai ales prin semințe, aflate în fructe. Dar o plantă nouă poate crește și dintr-o parte a plantei: din tuberculul de cartof, din bulbul de ceapă sau din butașul de mușcată.', s: { obiecte: PLANTE } },
  { c: 'B', poza: 'arata', t: 'Căpșunul are o metodă a lui. Din el pornesc tulpini lungi, care se târăsc pe pământ și se numesc stoloni. Unde ating solul, stolonii fac rădăcini și cresc căpșuni noi.', s: { obiecte: cu(PLANTE, 'p5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Am trei urmași: un pui de găină, un mormoloc și un purcel. Spune-mi cum s-a născut fiecare.', s: { obiecte: EXERSAM } },
  { c: 'C', poza: 'gandeste', t: 'Puiul de găină a ieșit dintr-un ou. Mormolocul a ieșit din icre. Și purcelul a ieșit tot dintr-un ou!' },
  { c: 'B', poza: 'arata', t: 'Primele două sunt corecte. Purcelul însă nu iese din ou: scroafa îl naște viu și îl hrănește cu lapte. Deci porcul este un mamifer.', s: { obiecte: cu(EXERSAM, 'u3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numesc animalele care nasc pui vii și îi hrănesc cu lapte?', var: ['mamifere', 'păsări', 'pești'], corect: 'mamifere', bine: 'Corect! Mamiferele nasc pui vii și îi hrănesc cu lapte, ca vaca, porcul sau omul.', rau: 'Păsările și peștii fac ouă. Animalele care nasc pui vii și îi hrănesc cu lapte sunt mamifere.' } },
  { c: 'B', q: { text: 'Cum face căpșunul plante noi, fără semințe?', var: ['prin stoloni', 'prin bulbi', 'prin icre'], corect: 'prin stoloni', bine: 'Bravo! Stolonii sunt tulpini târâtoare care prind rădăcini și fac plante noi.', rau: 'Căpșunul se înmulțește prin stoloni: tulpini lungi care se târăsc și prind rădăcini. Bulbi are ceapa, iar icre fac peștii.' }, s: { obiecte: PLANTE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce se mișcă este viu. Mașina se mișcă, dar nu crește și nu are urmași. Iar copacul nu pleacă din loc, dar este viu: se hrănește, crește și face semințe.', s: { obiecte: [ob('z1', '🚗', 'se mișcă, dar nu e viu', 170, 150, 100), ob('z2', '🌳', 'stă pe loc, dar e viu', 454, 150, 100)] } },
  { c: 'B', q: { text: 'Un nor se mișcă pe cer și se face tot mai mare. Este viu?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Norul nu se hrănește, nu respiră și nu are urmași. Doar e purtat de vânt.', rau: 'Norul nu este viu. Se mișcă purtat de vânt, dar nu se hrănește, nu respiră și nu are urmași.' }, s: { obiecte: [ob('z3', '☁️', 'norul', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sămânța uscată de fasole pare un pietricel, dar este vie. Ea stă liniștită și așteaptă condiții potrivite ca să încolțească.', s: { obiecte: [ob('z4', '🫘', 'sămânța uscată e vie', 200, 150, 100), ob('z5', '🪨', 'pietricica nu e vie', 424, 150, 70)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: plantele nu mănâncă pământ. Din sol, rădăcinile iau doar apă și unele substanțe numite săruri minerale. Hrana și-o fac singure, în frunze, cu ajutorul luminii.', s: { obiecte: [ob('z6', '🌱', '', 312, 110, 110), et('z7', 'în frunze: hrana, cu lumină', 312, 230, '#bbf7d0', 22), et('z8', 'din sol: apă și săruri minerale', 312, 300, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: locul în care trăiește un animal nu ne spune cum are pui. Delfinul trăiește în mare, ca peștii, dar respiră cu plămâni și naște pui vii. Liliacul zboară, ca păsările, dar este și el mamifer.', s: { obiecte: [ob('z9', '🐬', 'delfinul: mamifer', 200, 150, 100), ob('z10', '🦇', 'liliacul: mamifer', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Delfinul trăiește în mare. Cum își are puii?', var: ['naște pui vii', 'depune icre', 'face ouă cu coajă'], corect: 'naște pui vii', bine: 'Bravo! Delfinul este mamifer: naște pui vii și îi hrănește cu lapte, chiar dacă trăiește în apă.', rau: 'Delfinul nu este pește, ci mamifer. Naște pui vii și îi hrănește cu lapte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un experiment adevărat: de ce are nevoie o sămânță ca să încolțească? Punem câte trei boabe de fasole în trei pahare cu vată. Pe fiecare pahar scriem ce condiții are.', s: { obiecte: PAHARE } },
  { c: 'B', poza: 'arata', t: 'Paharul A are vată uscată și stă într-un dulap. Paharul B are vată umedă și stă tot în dulap. Paharul C are vată umedă, dar stă în frigider. Ce crezi că se va întâmpla?', s: { obiecte: cu(PAHARE, ['a1t', 'a2t', 'a3t'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că vor încolți toate, pentru că toate au aer.' },
  { c: 'B', poza: 'arata', t: 'Ce ai spus tu se numește predicție: ce crezi că se va întâmpla. După o săptămână verificăm. Fasolea a încolțit doar în paharul B, unde are apă, aer și căldură potrivită.', s: { obiecte: REZULTAT } },
  { c: 'B', q: { text: 'De ce nu a încolțit fasolea din paharul A?', var: ['lipsește apa', 'lipsește lumina', 'e prea frig'], corect: 'lipsește apa', bine: 'Bravo! Vata era uscată. Fără apă, sămânța nu poate încolți. În paharul C, problema era frigul.', rau: 'Paharele A și B stăteau amândouă în dulap, deci aveau aceeași căldură. Diferența era apa: în A, vata era uscată.' }, s: { obiecte: REZULTAT } },
  { c: 'B', poza: 'bucuros', t: 'Și încă o descoperire: paharul B a stat în întuneric și tot a încolțit. Pentru încolțire, sămânța are nevoie de apă, aer și căldură. De lumină are nevoie mai târziu, când îi apar frunzele.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce au în comun toate viețuitoarele.', s: { obiecte: [], card: { titlu: '⭐ Viețuitoarele', randuri: ['Se hrănesc, respiră, cresc, se înmulțesc și reacționează la schimbări.', 'Au nevoie de aer, apă, hrană, adăpost și căldură. Plantele, și de lumină.', 'Unele cresc asemănătoare părinților, altele trec prin metamorfoză.', 'Animalele fac ouă sau nasc pui vii. Mamiferele își hrănesc puii cu lapte.', 'Plantele se înmulțesc prin semințe, tuberculi, bulbi, butași sau stoloni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Viețuitoarele se hrănesc, respiră, cresc, se înmulțesc și reacționează la schimbări.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care dintre acestea este o viețuitoare?', null, 'o albină', ['o piatră', 'un nor'], 'Albina se hrănește, respiră, crește și are urmași.'),
    b('Ce iau rădăcinile plantei din sol?', null, 'apă și săruri minerale', ['hrană gata făcută', 'lumină'], 'Hrana o face planta în frunze. Din sol ia apă și săruri minerale.'),
    b('Cum se numesc ouăle moi pe care peștii le depun în apă?', null, 'icre', ['bulbi', 'stoloni'], 'Peștii și broaștele depun în apă icre.'),
    // mediu
    e('Ce urmează după mormoloc, în viața broaștei?', null, 'broscuța cu coadă', ['icrele', 'omida'], 'Icre, mormoloc, broscuță cu coadă, broască: aceasta este metamorfoza broaștei.'),
    e('Care dintre aceste animale este mamifer?', null, 'liliacul', ['vrabia', 'crapul'], 'Liliacul zboară, dar naște pui vii și îi hrănește cu lapte.'),
    e('Cartoful crește dintr-un cartof pus în pământ, numit...', null, 'tubercul', ['bulb', 'stolon'], 'Cartoful se înmulțește prin tuberculi, ceapa prin bulbi, căpșunul prin stoloni.'),
    // de gândire
    e('O boabă de fasole stă pe vată umedă, într-un dulap întunecat și cald. Va încolți?', null, 'da', ['nu'], 'Pentru încolțire, sămânța are nevoie de apă, aer și căldură. Lumina îi trebuie mai târziu.'),
    e('Un animal trăiește în apă, respiră cu plămâni și naște pui vii. Ce poate fi?', null, 'delfinul', ['crapul', 'știuca'], 'Peștii respiră cu branhii și depun icre. Delfinul este mamifer.'),
  ];
}
