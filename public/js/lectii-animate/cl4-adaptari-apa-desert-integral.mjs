// Științe ale naturii, clasa a IV-a (varianta Integrală): Adaptări ale viețuitoarelor la râu, mare și deșert — toată lecția
// de la școală, spusă concis. Ce știm deja: mediul de viață, adaptarea, adaptări ale corpului și de comportament (pădurea și
// pajiștea). Condițiile celor trei medii (apă dulce care curge; apă sărată, valuri, adâncuri; lipsa apei, zile fierbinți,
// nopți reci). Râul: peștele (corp ca un fus, solzi ca țiglele, mucus, linia laterală, branhii sub capace), nufărul (codițe
// cu canale de aer, porii pe fața de sus), rața și vidra (membrane, pene unse, blană deasă). Marea: delfinul (mamifer, nara
// de pe creștet, coada culcată, grăsime), midia (valve, fire de ancorare, filtrarea apei), hamsia (bancuri). Deșertul:
// cactusul (rădăcini întinse, tulpina cu apă și strat ca de ceară, țepii, tulpina verde face hrana), cămila (blană, tălpi
// late, gene duble, nări care se închid, cocoașa cu grăsime), animalele de noapte (fenecul, jerboa, scorpionul). Capcane
// (delfinul nu e pește, cocoașa, adaptările nu apar peste noapte, morunul care urcă pe Dunăre). Aplicăm: modelul cu bureți
// și apele curate. Variantele De bază și Completă: cl4-adaptari-apa-desert(-complet). Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-adaptari-apa-desert-integral', baza: 'cl4-adaptari-apa-desert', titlu: 'Adaptări ale viețuitoarelor: râul, marea și deșertul', icon: '🐬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-adaptari-rau-mare-desert'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Trei medii, trei greutăți', 'Viața în râu', 'Viața în mare', 'Viața în deșert', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '🏞️', 'râul', 112, 140, 90), ob('s2', '🌊', 'marea', 312, 140, 90), ob('s3', '🏜️', 'deșertul', 512, 140, 90), et('s4', 'Cum trăiesc viețuitoarele aici?', 312, 300, '#fde68a', 22)];
const FELURI = [
  et('f1', 'adaptări ale corpului', 165, 60, '#bbf7d0', 22),
  et('f2', 'adaptări de comportament', 460, 60, '#bfdbfe', 22),
  et('f1a', 'forma, pielea, blana', 165, 140, '#f0fdf4', 19),
  et('f1b', 'frunzele, rădăcinile', 165, 210, '#f0fdf4', 19),
  et('f2a', 'ce face viețuitoarea', 460, 140, '#eff6ff', 19),
  et('f2b', 'iese noaptea, se ascunde', 460, 210, '#eff6ff', 19),
  et('fd', 'adaptarea ajută viețuitoarea să trăiască în mediul ei', 312, 320, '#fde68a', 18),
];
// tabelul celor trei medii: coloana și rândurile cu condițiile
const XM = [112, 312, 512];
const CONDITII = [
  ...[['🏞️', 'râul'], ['🌊', 'marea'], ['🏜️', 'deșertul']].map(([e, l], i) => ob(`h${i}`, e, l, XM[i], 60, 60)),
  ...[['apă dulce', 'apă sărată', 'apă foarte puțină'], ['apa curge', 'valuri', 'ziua: foarte cald'], ['curent puternic', 'adâncuri întunecate', 'noaptea: frig']]
    .flatMap((r, j) => r.map((w, i) => et(`r${j}${i}`, w, XM[i], 160 + j * 70, ['#dbeafe', '#bfdbfe', '#fde68a'][i], 19))),
];
const PESTE = [
  ob('pe', '🐟', '', 160, 190, 160),
  et('p1', 'corp ca un fus', 455, 60, '#bfdbfe'),
  et('p2', 'solzi ca țiglele, cu mucus', 455, 130, '#bfdbfe'),
  et('p3', 'linia laterală: simte curenții', 455, 200, '#bfdbfe'),
  et('p4', 'branhii sub capace', 455, 270, '#bfdbfe'),
  et('p5', 'apa: intră pe gură, iese pe sub capace', 312, 350, '#e0f2fe', 18),
];
const NUFAR = [
  ob('nf', '🪷', 'nufărul', 160, 150, 140),
  et('n1', 'ape liniștite: bălți, lacuri, râuri lente', 440, 60, '#bbf7d0', 18),
  et('n2', 'rădăcini în mâl', 440, 125, '#bbf7d0', 19),
  et('n3', 'codițe moi, cu canale de aer', 440, 190, '#bbf7d0', 19),
  et('n4', 'porii: pe fața de sus a frunzei', 440, 255, '#bbf7d0', 19),
];
const MAL = [
  ob('ra', '🦆', 'rața', 160, 120, 100), et('ra1', 'membrane între degete', 160, 240, '#fde68a', 18), et('ra2', 'pene unse: nu se udă', 160, 295, '#fde68a', 18),
  ob('vi', '🦦', 'vidra', 464, 120, 100), et('vi1', 'blană foarte deasă', 464, 240, '#fde68a', 18), et('vi2', 'nări și urechi care se închid', 464, 295, '#fde68a', 18),
];
const DELFIN = [
  ob('df', '🐬', 'delfinul', 160, 170, 150),
  et('d1', 'mamifer: plămâni, pui cu lapte', 450, 60, '#fecdd3'),
  et('d2', 'nara pe creștetul capului', 450, 130, '#fecdd3'),
  et('d3', 'coada culcată: bate sus-jos', 450, 200, '#bfdbfe'),
  et('d4', 'strat gros de grăsime', 450, 270, '#fde68a'),
];
const MIDIA = [
  ob('mi', '🦪', 'midia', 160, 160, 130),
  et('mi1', 'două valve tari', 450, 80, '#e5e7eb'),
  et('mi2', 'fire de ancorare pe stâncă', 450, 160, '#e5e7eb'),
  et('mi3', 'filtrează apa ca o sită', 450, 240, '#e5e7eb'),
];
const HAMSIA = [ob('ha1', '🐟', '', 230, 130, 60), ob('ha2', '🐟', '', 312, 110, 60), ob('ha3', '🐟', '', 394, 130, 60), ob('ha4', '🐟', '', 270, 190, 60), ob('ha5', '🐟', '', 354, 190, 60), et('ha6', 'hamsia: în bancuri mari, corp ca un fus', 312, 300, '#bfdbfe', 19)];
const CACTUS = [
  ob('ca', '🌵', 'cactusul', 160, 170, 150),
  et('c1', 'rădăcini întinse, aproape de suprafață', 445, 60, '#bbf7d0', 18),
  et('c2', 'tulpina groasă păstrează apa', 445, 125, '#bbf7d0', 19),
  et('c3', 'strat ca de ceară', 445, 190, '#bbf7d0', 19),
  et('c4', 'frunzele: țepi', 445, 255, '#bbf7d0', 19),
  et('c5', 'tulpina verde face hrana', 445, 320, '#d9f99d', 19),
];
const CAMILA = [
  ob('cm', '🐫', 'cămila', 160, 170, 150),
  et('cm1', 'blană deasă: umbră și căldură', 450, 60, '#fde68a'),
  et('cm2', 'tălpi late', 450, 130, '#fde68a'),
  et('cm3', 'două rânduri de gene', 450, 200, '#fde68a'),
  et('cm4', 'nări care se închid', 450, 270, '#fde68a'),
];
const NOAPTEA = [
  ob('lu', '🌙', '', 560, 50, 56),
  ob('no1', '🦊', 'fenecul', 112, 150, 90), ob('no2', '🐁', 'jerboa', 312, 150, 90), ob('no3', '🦂', 'scorpionul', 512, 150, 90),
  et('no4', 'ziua în vizuini răcoroase, noaptea după hrană', 312, 300, '#bfdbfe', 19),
];
const COMPARA = [
  ob('k1', '🐟', 'pește: coada în picioare, branhii', 170, 140, 110),
  ob('k2', '🐬', 'delfin: coada culcată, plămâni', 454, 140, 110),
  et('k3', 'același mediu, aceeași formă de fus', 312, 300, '#bfdbfe', 20),
];
const MORUN = [
  ob('mo', '🐟', 'morunul', 160, 160, 140),
  et('mo1', 'trăiește în Marea Neagră', 450, 100, '#bfdbfe'),
  et('mo2', 'urcă pe Dunăre', 450, 180, '#dbeafe'),
  et('mo3', 'icrele: în apă dulce', 450, 260, '#dbeafe'),
];
const BURETI = [
  ob('b1', '🧽', 'burete ud, neînvelit', 170, 140, 110),
  ob('b2', '🧽', 'burete ud, învelit în folie', 454, 140, 110),
  ob('so', '☀️', '', 312, 60, 60),
  et('b3', 'o zi la soare, apoi comparăm', 312, 300, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm toată lecția despre adaptările viețuitoarelor din trei medii: râul, marea și deșertul. Aflăm ce greutăți are fiecare mediu și cum le înving plantele și animalele de acolo.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că peștele trăiește în apă și cactusul în deșert. Dar de ce nu invers?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare are adaptările lui. Hai să le descoperim.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Din lecția despre pădure și pajiște știi că o adaptare este o însușire a corpului sau un comportament care ajută viețuitoarea să trăiască în mediul ei.', s: { obiecte: FELURI.slice(-1) } },
  { c: 'B', poza: 'arata', t: 'Adaptările sunt de două feluri. Unele țin de corp: forma, pielea, blana, frunzele sau rădăcinile. Altele țin de comportament, adică de ce face viețuitoarea: de exemplu, iese doar noaptea.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Care dintre acestea este o adaptare de comportament?', var: ['iese doar noaptea', 'are blana deasă', 'are tălpi late'], corect: 'iese doar noaptea', bine: 'Bravo! A ieși noaptea este ceva ce face animalul. Blana și tălpile țin de corpul lui.', rau: 'Blana și tălpile sunt părți ale corpului. A ieși doar noaptea este un comportament.' }, s: { obiecte: cu(FELURI, 'f2b', { lumina: true }) } },

  // Trei medii, trei greutăți
  { cap: 2, c: 'B', poza: 'arata', t: 'Comparăm cele trei medii. Râul are apă dulce, care curge, uneori cu un curent puternic. Marea are apă sărată, valuri și adâncuri întunecate. Deșertul are foarte puțină apă, zile fierbinți și nopți reci.', s: { obiecte: CONDITII } },
  { c: 'B', q: { text: 'Care este cea mai mare greutate a viețuitoarelor din deșert?', var: ['lipsa apei', 'valurile', 'curentul apei'], corect: 'lipsa apei', bine: 'Corect! În deșert plouă foarte rar, iar apa e greu de găsit.', rau: 'Valurile sunt la mare, iar curentul, la râu. În deșert, greutatea cea mai mare este lipsa apei.' }, s: { obiecte: cu(CONDITII, 'r02', { lumina: true }) } },
  { c: 'B', q: { text: 'Prin ce se deosebește apa mării de apa râului?', var: ['e sărată', 'e mai caldă', 'nu are valuri'], corect: 'e sărată', bine: 'Bravo! Râul are apă dulce, marea are apă sărată.', rau: 'Râul are apă dulce. Apa mării este sărată și are valuri.' }, s: { obiecte: cu(CONDITII, ['r00', 'r01'], { lumina: true }) } },

  // Viața în râu
  { cap: 3, c: 'B', poza: 'arata', t: 'În râu, greutatea cea mai mare este curentul. Peștele are corpul ca un fus: gros la mijloc și subțiat la capete. Apa alunecă ușor pe lângă el, așa că peștele cheltuie puțină putere când înoată.', s: { obiecte: PESTE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Solzii se suprapun ca țiglele de pe acoperiș, iar deasupra lor e un strat lunecos de mucus. Pe fiecare parte a corpului, peștele are linia laterală. Cu ea simte mișcarea apei și curenții, chiar și pe întuneric.', s: { obiecte: PESTE.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Peștele respiră prin branhii, ascunse sub capacele de pe părțile capului. Apa intră pe gură și iese pe sub capace, iar branhiile iau din ea aerul dizolvat.', s: { obiecte: PESTE } },
  { c: 'B', q: { text: 'Cu ce simte peștele curenții apei?', var: ['cu linia laterală', 'cu solzii', 'cu branhiile'], corect: 'cu linia laterală', bine: 'Corect! Linia laterală îl anunță cum se mișcă apa în jurul lui.', rau: 'Solzii îl apără, iar branhiile îl ajută să respire. Curenții îi simte cu linia laterală.' }, s: { obiecte: cu(PESTE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nufărul crește în ape liniștite: bălți, lacuri, porțiunile lente ale râurilor. Rădăcinile lui stau în mâl. Codițele lungi ale frunzelor au înăuntru canale cu aer, care duc aerul până jos și țin frunzele să plutească.', s: { obiecte: NUFAR.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Porii prin care frunza respiră sunt pe fața de sus, nu pe cea de jos, cum au plantele de pe uscat. Fața de jos stă pe apă.', s: { obiecte: NUFAR } },
  { c: 'B', q: { text: 'De ce are frunza nufărului porii pe fața de sus?', var: ['fața de jos stă în apă', 'ca să prindă insecte', 'ca să fie mai grea'], corect: 'fața de jos stă în apă', bine: 'Bravo! Aerul intră doar prin fața de sus, care e în aer.', rau: 'Frunza plutește, iar fața ei de jos stă în apă. Ca să ia aer, nufărul are porii pe fața de sus.' }, s: { obiecte: cu(NUFAR, 'n4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe malul râului trăiesc animale care înoată. Rața are membrane între degete, ca niște vâsle, și își unge penele cu o grăsime din corpul ei, așa că nu se udă. Vidra are blană foarte deasă, iar nările și urechile i se închid când se scufundă.', s: { obiecte: MAL } },
  { c: 'B', q: { text: 'Ce le ajută pe rață și pe vidră să înoate?', var: ['membranele dintre degete', 'ochii mari', 'cocoașa'], corect: 'membranele dintre degete', bine: 'Corect! Membranele fac din labe adevărate vâsle.', rau: 'Membranele dintre degete transformă labele în vâsle. Asta le ajută să înoate.' }, s: { obiecte: cu(MAL, ['ra1'], { lumina: true }) } },

  // Viața în mare
  { cap: 4, c: 'B', poza: 'arata', t: 'Trecem la mare. Delfinul din Marea Neagră are tot corp de fus și înotătoare, dar este mamifer. Respiră cu plămâni, așa că urcă la suprafață și ia aer printr-o nară de pe creștetul capului.', s: { obiecte: DELFIN.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Coada delfinului este așezată culcat și bate în sus și în jos. Sub piele are un strat gros de grăsime, care îl ține la cald în apa rece. Puii se nasc vii și sunt hrăniți cu lapte.', s: { obiecte: DELFIN } },
  { c: 'B', q: { text: 'Prin ce respiră delfinul?', var: ['prin plămâni', 'prin branhii', 'prin solzi'], corect: 'prin plămâni', bine: 'Bravo! Delfinul este mamifer: urcă la suprafață și ia aer în plămâni.', rau: 'Branhiile le au peștii. Delfinul este mamifer și respiră prin plămâni, la suprafață.' }, s: { obiecte: cu(DELFIN, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe stâncile de lângă țărm trăiesc midiile. Corpul lor moale e închis între două cochilii, numite valve. Midia se prinde de piatră cu fire subțiri și tari, ca valurile să n-o ia, și își ia hrana filtrând apa, ca o sită.', s: { obiecte: MIDIA } },
  { c: 'B', q: { text: 'Cum se hrănește midia?', var: ['filtrează apa', 'vânează pești', 'roade alge de pe mal'], corect: 'filtrează apa', bine: 'Corect! Midia trece apa prin corp și păstrează bucățelele mici de hrană.', rau: 'Midia stă prinsă de stâncă și nu poate vâna. Își ia hrana filtrând apa, ca printr-o sită.' }, s: { obiecte: cu(MIDIA, 'mi3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hamsia este un pește mic din Marea Neagră, cu corp ca un fus. Hamsiile înoată în bancuri mari, adică în grupuri de foarte mulți pești. Așa, fiecare pește e mai greu de prins: un comportament care le apără.', s: { obiecte: HAMSIA } },

  // Viața în deșert
  { cap: 5, c: 'B', poza: 'arata', t: 'În deșert, lupta este cu lipsa apei. Cactusul are rădăcini întinse aproape de suprafață, care adună repede apa unei ploi scurte. Tulpina groasă păstrează apa, iar pielea ei are un strat ca de ceară, care nu lasă apa să se evapore.', s: { obiecte: CACTUS.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Frunzele cactusului s-au transformat în țepi, care pierd foarte puțină apă și îl apără de animale. Hrana o face tulpina: ea e verde și lucrează la lumină, cum fac frunzele la alte plante.', s: { obiecte: CACTUS } },
  { c: 'B', q: { text: 'Unde își păstrează cactusul apa?', var: ['în tulpină', 'în țepi', 'în flori'], corect: 'în tulpină', bine: 'Corect! Tulpina groasă păstrează apa de la o ploaie la alta.', rau: 'Țepii sunt frunzele transformate. Apa stă în tulpina groasă.' }, s: { obiecte: cu(CACTUS, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cămila are pe spate o blană deasă, care o apără de soarele arzător ziua și de frig noaptea. Tălpile late nu se afundă în nisip. Are două rânduri de gene, iar nările se pot închide în furtunile de nisip. Când găsește apă, poate bea foarte mult deodată.', s: { obiecte: CAMILA } },
  { c: 'B', q: { text: 'De ce nu se afundă cămila în nisip?', var: ['are tălpi late', 'are cocoașă', 'are gene lungi'], corect: 'are tălpi late', bine: 'Bravo! Tălpile late îi împart greutatea pe o suprafață mare de nisip.', rau: 'Genele o apără de nisip în ochi. Tălpile late o țin să nu se afunde.' }, s: { obiecte: cu(CAMILA, 'cm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe animale ale deșertului au o adaptare de comportament: ziua stau în vizuini adânci și răcoroase, iar noaptea ies după hrană. Așa fac fenecul, o vulpe mică cu urechi uriașe, jerboa, un șoricel care sare ca un cangur, și scorpionul.', s: { obiecte: NOAPTEA } },
  { c: 'B', q: { text: 'Fenecul are urechi foarte mari. Cum îl ajută?', var: ['se răcorește și aude', 'înoată mai bine', 'ține apa în ele'], corect: 'se răcorește și aude', bine: 'Bravo! Prin urechile mari, corpul scapă de căldură. Tot cu ele aude insectele din nisip.', rau: 'Urechile mari ale fenecului îl ajută să scape de căldură și să audă insectele din nisip.' }, s: { obiecte: cu(NOAPTEA, 'no1', { lumina: true }) } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: delfinul seamănă cu peștii, dar nu este pește. Forma de fus vine din același mediu, apa. Deosebirile arată cine este: plămânii, puii hrăniți cu lapte și coada culcată.', s: { obiecte: COMPARA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cocoașa cămilei nu este plină cu apă, ci cu grăsime. Când nu găsește hrană, cămila folosește grăsimea, iar cocoașa se micșorează.', s: { obiecte: [ob('cc', '🐫', 'cocoașa: grăsime, nu apă', 312, 160, 150)] } },
  { c: 'B', q: { text: 'Ce se află în cocoașa cămilei?', var: ['grăsime', 'apă', 'nisip'], corect: 'grăsime', bine: 'Corect! Cocoașa e o rezervă de grăsime pentru zilele fără hrană.', rau: 'Mulți cred că e apă, dar cocoașa e plină cu grăsime, o rezervă pentru zilele fără hrană.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o viețuitoare nu se poate adapta peste noapte. Un cactus plantat în mâlul unei bălți nu-și poate schimba rădăcinile, iar ele putrezesc. Adaptările s-au format foarte încet, de-a lungul multor generații.', s: { obiecte: [ob('cb', '🌵', 'în baltă: rădăcinile putrezesc', 312, 160, 140)] } },
  { c: 'B', q: { text: 'Un pește de râu este scos pe mal. Poate să-și schimbe repede branhiile în plămâni?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Branhiile lui iau aer doar din apă. Adaptările nu se schimbă de la o zi la alta.', rau: 'Nu poate. Branhiile iau aer doar din apă, iar adaptările s-au format în foarte mult timp.' } },
  { c: 'B', poza: 'arata', t: 'Și un caz special: unele animale folosesc două medii. Morunul trăiește în Marea Neagră, dar urcă pe Dunăre ca să-și depună icrele în apă dulce. Apoi puii coboară spre mare.', s: { obiecte: MORUN } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Facem un model al stratului ca de ceară al cactusului, împreună cu un adult. Udăm la fel doi bureți. Pe unul îl învelim în folie de plastic, apoi îi lăsăm o zi la soare.', s: { obiecte: BURETI } },
  { c: 'C', poza: 'bucuros', t: 'A doua zi, buretele învelit e tot ud, iar celălalt s-a uscat!' },
  { c: 'B', poza: 'arata', t: 'Exact! Folia nu lasă apa să se evapore, la fel ca stratul ceros al cactusului. Un model este o copie simplă a unui lucru din natură, care ne ajută să-l înțelegem.', s: { obiecte: cu(BURETI, 'b2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce parte a cactusului seamănă cu folia din experiment?', var: ['stratul ca de ceară', 'țepii', 'rădăcinile'], corect: 'stratul ca de ceară', bine: 'Bravo! Stratul ca de ceară păstrează apa înăuntru, ca folia.', rau: 'Folia ține apa în burete. La cactus, același lucru îl face stratul ca de ceară de pe tulpină.' } },
  { c: 'B', q: { text: 'Un animal din mare are plămâni, coada culcată și își hrănește puii cu lapte. Ce este?', var: ['delfinul', 'hamsia', 'midia'], corect: 'delfinul', bine: 'Corect! Plămânii și laptele pentru pui arată un mamifer: delfinul.', rau: 'Hamsia e pește, iar midia are valve. Plămânii și laptele pentru pui arată delfinul, un mamifer.' }, s: { obiecte: COMPARA } },
  { c: 'B', poza: 'arata', t: 'Adaptările nu le apără însă de gunoaie și de murdărie. Un delfin poate înghiți o pungă de plastic, iar într-un râu murdar peștii nu mai găsesc destul aer. De aceea păstrăm curate apele, plajele și malurile.', s: { obiecte: [ob('z1', '🐬', 'mare curată', 200, 150, 100), ob('z2', '🚯', 'fără gunoaie', 424, 150, 90)] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Adaptările țin de corp sau de comportament.', 'Râul: peștele are corp ca un fus, linia laterală și branhii.', 'Nufărul are codițe cu canale de aer și porii pe fața de sus a frunzei.', 'Marea: delfinul e mamifer și ia aer la suprafață; midia filtrează apa.', 'Deșertul: cactusul păstrează apa în tulpină; frunzele lui sunt țepi.', 'Cămila: tălpi late, gene duble; cocoașa are grăsime.', 'Multe animale din deșert ies doar noaptea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['branhii: organele prin care respiră peștii', 'linia laterală: simte mișcarea apei', 'valve: cele două cochilii ale midiei', 'a filtra: a trece apa ca printr-o sită', 'banc: grup mare de pești care înoată împreună'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Adaptarea este o însușire a corpului sau un comportament care ajută viețuitoarea să trăiască în mediul ei.',
    'Râul (apă dulce, curent): peștele are corp ca un fus, solzi cu mucus, linia laterală și branhii; nufărul are canale cu aer și porii pe fața de sus a frunzei.',
    'Marea (apă sărată, valuri): delfinul e mamifer, respiră prin plămâni, are coada culcată și grăsime; midia se prinde de stânci și filtrează apa.',
    'Deșertul (lipsa apei, zile fierbinți, nopți reci): cactusul păstrează apa în tulpină, are strat ca de ceară și țepi în loc de frunze.',
    'Cămila are tălpi late, gene duble, nări care se închid; cocoașa ei are grăsime, nu apă.',
    'Multe animale din deșert stau ziua în vizuini și ies noaptea (fenecul, jerboa, scorpionul).',
    'Adaptările se formează în foarte mult timp; o viețuitoare nu se poate muta oricum în alt mediu.',
  ],
  cuvinte: [
    { cuvant: 'branhii', sens: 'organele prin care peștii respiră aerul dizolvat în apă' },
    { cuvant: 'linia laterală', sens: 'linie pe părțile corpului peștelui, cu care simte mișcarea apei' },
    { cuvant: 'valve', sens: 'cele două cochilii tari ale midiei' },
    { cuvant: 'a filtra', sens: 'a trece apa ca printr-o sită, păstrând bucățelele de hrană' },
    { cuvant: 'banc de pești', sens: 'grup mare de pești care înoată împreună' },
  ],
  intrebari: [
    { q: 'Numește două adaptări ale peștelui la viața în râu.', r: 'Corpul ca un fus și linia laterală (sau branhiile, solzii cu mucus).' },
    { q: 'De ce nu este delfinul un pește?', r: 'Respiră prin plămâni și își hrănește puii cu lapte: este mamifer.' },
    { q: 'Cum se apără cactusul de lipsa apei?', r: 'Păstrează apa în tulpina groasă, are strat ca de ceară și țepi în loc de frunze.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'O adaptare este o însușire a corpului sau un comportament care ajută viețuitoarea să trăiască în mediul ei.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește potrivirea dintre o viețuitoare și mediul ei?', 'adaptare', ['poluare', 'reciclare']),
    e('Prin ce respiră peștele?', 'prin branhii', ['prin plămâni', 'prin solzi'], 'Branhiile, de sub capace, iau aerul dizolvat în apă.'),
    e('Prin ce respiră delfinul?', 'prin plămâni', ['prin branhii', 'prin piele'], 'Delfinul este mamifer: urcă la suprafață și ia aer în plămâni.'),
    e('Unde își păstrează cactusul apa?', 'în tulpină', ['în țepi', 'în flori'], 'Tulpina groasă a cactusului păstrează apa de la o ploaie la alta.'),
    // mediu
    e('Ce formă are corpul peștelui?', 'ca un fus', ['ca un cub', 'ca o sferă'], 'Corpul de fus alunecă ușor prin apă.'),
    e('Unde are frunza nufărului porii prin care respiră?', 'pe fața de sus', ['pe fața de jos', 'pe rădăcini'], 'Fața de jos a frunzei stă pe apă, deci porii sunt pe fața de sus.'),
    e('Cu ce se prinde midia de stâncă?', 'cu fire tari', ['cu rădăcini', 'cu ventuze'], 'Midia se ancorează cu fire subțiri și tari, ca valurile să n-o ia.'),
    e('Ce adaptare de comportament au multe animale din deșert?', 'ies noaptea', ['au blană deasă', 'au tălpi late'], 'Blana și tălpile țin de corp. Ieșitul noaptea este un comportament.'),
    e('În ce s-au transformat frunzele cactusului?', 'în țepi', ['în flori', 'în rădăcini'], 'Țepii pierd foarte puțină apă și îl apără de animale.'),
    // de gândire
    e('Un animal din mare are plămâni, coada culcată și își hrănește puii cu lapte. Ce este?', 'delfinul', ['hamsia', 'midia'], 'Plămânii și laptele pentru pui arată un mamifer: delfinul.'),
    e('Ce se află în cocoașa cămilei?', 'grăsime', ['apă', 'aer'], 'Cocoașa este o rezervă de grăsime.'),
    e('Morunul trăiește în mare. Unde își depune icrele?', 'în Dunăre', ['pe plajă', 'în deșert'], 'Morunul urcă pe Dunăre și își depune icrele în apă dulce.'),
    e('De ce putrezesc rădăcinile unui cactus plantat într-o baltă?', 'e adaptat la uscăciune', ['apa e sărată', 'balta e prea rece'], 'Adaptările ajută doar în mediul potrivit; ele nu se schimbă peste noapte.'),
  ];
}
