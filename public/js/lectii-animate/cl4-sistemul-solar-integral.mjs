// Științe ale naturii, clasa a IV-a (varianta Integrală): Planetele Sistemului Solar. Mișcările Pământului – toată lecția de
// la școală, spusă concis. Ce știm deja: Pământul are forma unei sfere (globul), Soarele ne dă lumină și căldură. Corpurile
// cerești (stea, planetă, satelit; corp luminos și corp luminat), Soarele (stea; cam 5 500 de grade la suprafață; cam 100 de
// Pământuri puse în linie), ce cuprinde Sistemul Solar (planete, sateliți, planete pitice, asteroizi, comete; orbita;
// „stelele căzătoare”). Ordinea planetelor (cu o propoziție-ajutor). Planetele stâncoase, una câte una (Mercur, Venus –
// Luceafărul, Pământul – planeta vieții, Marte – planeta roșie), centura de asteroizi, planetele gazoase (Jupiter – cea mai
// mare, Saturn – inelele, Uranus – culcată pe o parte, Neptun – cea mai îndepărtată). Luna (satelit natural, aceeași față,
// cam 384 000 km, fazele Lunii). Mișcările Pământului (rotația: ziua și noaptea; revoluția: anul). Capcane (Venus mai
// fierbinte decât Mercur, patru planete cu inele, Pluto, Soarele nu e planetă). Aplicăm: planetele văzute cu ochiul liber,
// omul pe Lună, roboții pe Marte. Varianta De bază: cl4-sistemul-solar. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sistemul-solar-integral', baza: 'cl4-sistemul-solar', titlu: 'Planetele Sistemului Solar', icon: '🪐', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-sistemul-solar'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Soarele și corpurile cerești', 'Planetele în ordine', 'Planetele stâncoase', 'Planetele gazoase', 'Luna', 'Mișcările Pământului', 'Capcane și aplicații', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m, ...alt }); // etichetele lungi se rup pe două rânduri

// Soarele în stânga și cele opt planete, în ordine (mărimile doar sugerate, nu la scară)
const PL = [
  ['mercur', '🌑', 'Mercur', 115, 22], ['venus', '🟡', 'Venus', 170, 32], ['pamant', '🌍', 'Pământ', 230, 34], ['marte', '🔴', 'Marte', 290, 28],
  ['jupiter', '🟠', 'Jupiter', 370, 62], ['saturn', '🪐', 'Saturn', 460, 56], ['uranus', '🔵', 'Uranus', 535, 42], ['neptun', '🔵', 'Neptun', 595, 40],
];
const planete = (lum = [], y = 130) => [
  ob('soare', '☀️', 'Soarele', 45, y, 100),
  ...PL.map(([k, e, l, x, m]) => ob(k, e, l, x, y, m, lum.includes(k) ? { lumina: true } : {})),
];
const CENTURA = { k: 'cent', w: '· · ·', l: 'asteroizi', x: 330, y: 130, m: 20, c: '#a8a29e' };

// ---------- tabla ----------
const STIM = [ob('g1', '🌍', 'Pământul: o sferă', 160, 130, 110), ob('g2', '☀️', 'Soarele: lumină, căldură', 464, 130, 110), et('g3', 'Pământul nu e singur: are o familie întreagă.', 312, 300, '#bbf7d0', 20)];
const CORPURI = [
  ob('c1', '☀️', '', 110, 110, 90), ob('c2', '🌍', '', 312, 110, 80), ob('c3', '🌕', '', 514, 110, 60),
  et('d1', 'STEA: are lumină proprie', 110, 230, '#fde68a', 17), et('d2', 'PLANETĂ: se învârte în jurul unei stele', 312, 290, '#bbf7d0', 17), et('d3', 'SATELIT: se învârte în jurul unei planete', 400, 350, '#e9d5ff', 17),
];
const LUMINOS = [
  et('h1', 'CORPURI LUMINOASE', 160, 50, '#fde68a', 20), et('h2', 'CORPURI LUMINATE', 464, 50, '#e9d5ff', 20),
  ob('l1', '☀️', 'Soarele', 100, 150, 64), ob('l2', '✨', 'stelele', 220, 150, 56),
  ob('d1', '🌕', 'Luna', 404, 150, 60), ob('d2', '🪐', 'planetele', 524, 150, 56),
  et('lz', 'Planetele și Luna strălucesc pentru că le luminează Soarele.', 312, 300, '#f8fafc', 17),
];
const SOARELE = [ob('soare', '☀️', 'Soarele', 170, 150, 200), et('s1', 'o stea: sferă de gaze fierbinți', 450, 90, '#fde68a', 18), et('s2', 'cam 5 500 de grade la suprafață', 450, 160, '#fecdd3', 18), et('s3', 'cam 100 de Pământuri în linie', 450, 230, '#bbf7d0', 18), et('s4', 'cea mai apropiată stea de noi', 450, 300, '#bfdbfe', 18)];
const CUPRINDE = [
  ob('soare', '☀️', '', 312, 60, 70),
  et('k1', '8 planete', 130, 150, '#bbf7d0', 20), et('k2', 'sateliții lor', 312, 150, '#e9d5ff', 20), et('k3', 'planete pitice', 494, 150, '#f8fafc', 20),
  et('k4', 'asteroizi: stânci', 200, 220, '#fed7aa', 19), et('k5', 'comete: gheață și praf', 440, 220, '#bfdbfe', 19),
  et('k6', 'orbita: drumul fiecăruia în jurul Soarelui', 312, 300, '#fef9c3', 19),
];
const STELE_CAZ = [ob('sc1', '☄️', 'cometa: o coadă luminoasă', 170, 130, 100), ob('sc2', '🌠', '„steaua căzătoare”: o pietricică', 454, 130, 100), et('sc3', 'pietricica se aprinde când intră în aer', 312, 300, '#fde68a', 20)];
const ORDINE = [...planete(['pamant']), et('fr', 'Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea.', 312, 270, '#bbf7d0', 20)];
const STANCOASE = [...planete(['mercur', 'venus', 'pamant', 'marte']), CENTURA, et('g1', 'STÂNCOASE: mici, din roci, cu suprafață tare', 312, 260, '#fed7aa', 19), et('g1b', 'niciunul, unul sau doi sateliți', 312, 315, '#f8fafc', 18)];
const MERCUR_VENUS = [ob('me', '🌑', 'Mercur', 160, 120, 80), ob('ve', '🟡', 'Venus', 464, 120, 100), et('m1', 'cea mai mică, cea mai apropiată', 160, 240, '#f8fafc', 17), et('m2', 'cratere, fără aer', 160, 295, '#f8fafc', 17), et('v1', 'nori groși, cea mai fierbinte', 464, 240, '#fecdd3', 17), et('v2', 'în popor: Luceafărul', 464, 295, '#fde68a', 17)];
const VIATA = [ob('pm', '🌍', 'Pământul: planeta albastră', 180, 150, 150), et('v1', '💧 apă lichidă', 470, 80, '#bfdbfe', 20), et('v2', '💨 aer cu oxigen', 470, 150, '#bbf7d0', 20), et('v3', '🌡️ nici prea cald, nici prea frig', 470, 220, '#fde68a', 18), et('v4', 'singura planetă cu viață cunoscută', 312, 330, '#fecdd3', 20)];
const MARTE = [ob('ma', '🔴', 'Marte', 170, 140, 120), et('a1', 'planeta roșie: praf ruginiu', 450, 90, '#fecdd3', 18), et('a2', 'doi sateliți mici', 450, 160, '#f8fafc', 18), et('a3', 'aer foarte subțire, frig', 450, 230, '#f8fafc', 18), et('a4', 'acolo lucrează roboți', 450, 300, '#bbf7d0', 18)];
const GAZOASE = [...planete(['jupiter', 'saturn', 'uranus', 'neptun']), CENTURA, et('g2', 'GAZOASE: uriașe, din gaze, fără suprafață tare', 312, 260, '#bfdbfe', 19), et('g2b', 'inele și mulți sateliți', 312, 315, '#f8fafc', 18)];
const JUP_SAT = [ob('ju', '🟠', 'Jupiter', 160, 120, 110), ob('sa', '🪐', 'Saturn', 464, 120, 110), et('j1', 'cea mai mare planetă', 160, 240, '#fed7aa', 18), et('j2', 'Pata Roșie: o furtună uriașă', 160, 295, '#f8fafc', 17), et('s1', 'inele strălucitoare', 464, 240, '#fde68a', 18), et('s2', 'din bucăți de gheață și rocă', 464, 295, '#f8fafc', 17)];
const URA_NEP = [ob('ur', '🔵', 'Uranus', 160, 120, 90), ob('ne', '🔵', 'Neptun', 464, 120, 90), et('u1', 'se rotește culcată pe o parte', 160, 240, '#bfdbfe', 17), et('n1', 'cea mai îndepărtată, foarte rece', 464, 240, '#bfdbfe', 17), et('n2', 'vânturi foarte puternice', 464, 295, '#f8fafc', 17)];
const LUNA = [
  ob('pm', '🌍', 'Pământul', 200, 150, 110), { k: 'orb', w: '↻', x: 200, y: 150, m: 240, c: '#fef9c3' }, ob('luna', '🌕', 'Luna', 470, 110, 50),
  et('l1', 'un ocol: cam 4 săptămâni', 470, 200, '#e9d5ff', 18), et('l2', 'ne arată mereu aceeași față', 470, 250, '#e9d5ff', 18), et('l3', 'cam 384 000 km de Pământ', 470, 300, '#e9d5ff', 18), et('l4', 'fără aer, cu cratere', 470, 350, '#f8fafc', 18),
];
const FAZE = [
  ob('f1', '🌑', 'luna nouă', 90, 130, 70), ob('f2', '🌓', 'primul pătrar', 240, 130, 70), ob('f3', '🌕', 'luna plină', 390, 130, 70), ob('f4', '🌗', 'ultimul pătrar', 540, 130, 70),
  et('f5', 'vedem o parte mai mare sau mai mică din fața luminată', 312, 290, '#f8fafc', 17), et('f6', 'totul se repetă în cam 4 săptămâni', 312, 340, '#e9d5ff', 18),
];
const SATELITI = [
  et('t1', 'Mercur, Venus: niciun satelit', 312, 60, '#f8fafc', 20), et('t2', 'Pământul: 1 satelit, Luna', 312, 120, '#bbf7d0', 20), et('t3', 'Marte: 2 sateliți mici', 312, 180, '#fecdd3', 20), et('t4', 'Jupiter, Saturn: foarte mulți', 312, 240, '#fed7aa', 20),
  ob('sa', '🛰️', 'sateliți artificiali, făcuți de oameni', 312, 320, 56),
];
const MISCARI = [
  ob('m0', '🌍', '', 312, 70, 80),
  et('r1', 'ROTAȚIA: în jurul axei', 160, 170, '#bbf7d0', 19), et('r2', 'cam 24 de ore', 160, 225, '#f8fafc', 19), et('r3', 'ziua și noaptea', 160, 280, '#fde68a', 19),
  et('v1', 'REVOLUȚIA: în jurul Soarelui', 464, 170, '#bfdbfe', 19), et('v2', '365 de zile și un sfert', 464, 225, '#f8fafc', 19), et('v3', 'anul', 464, 280, '#fde68a', 19),
];
const VENUS = [ob('me', '🌑', 'Mercur: fără aer', 170, 130, 70), ob('ve', '🟡', 'Venus: nori groși', 450, 130, 90), et('vz1', 'ziua fierbinte, noaptea înghețată', 170, 260, '#f8fafc', 18), et('vz2', 'peste 400 de grade, zi și noapte', 450, 260, '#fecdd3', 18), et('vz3', 'Norii țin căldura ca o pătură.', 312, 340, '#fde68a', 20)];
const INELE = [ob('j', '🟠', 'Jupiter', 100, 140, 70), ob('s', '🪐', 'Saturn', 250, 140, 80), ob('u', '🔵', 'Uranus', 390, 140, 60), ob('n', '🔵', 'Neptun', 520, 140, 60), et('in', 'Toate patru au inele. Ale lui Saturn se văd cel mai bine.', 312, 290, '#fde68a', 18)];
const PLUTO = [ob('pl', '🟤', 'Pluto', 200, 140, 40), ob('luna', '🌕', 'Luna', 420, 140, 60), et('p1', 'mai mic decât Luna', 200, 250, '#f8fafc', 20), et('p2', 'din 2006: planetă pitică', 420, 250, '#e9d5ff', 20)];
const MODEL = [
  et('m1', 'Pământul: o boabă de mazăre', 170, 70, '#bbf7d0', 18), et('m2', 'Jupiter: o portocală mare', 170, 140, '#fed7aa', 18),
  et('m3', 'Soarele: o minge de peste un metru', 460, 70, '#fde68a', 18), et('m4', 'Pământul: la cam 120 m de ea', 460, 140, '#bbf7d0', 18), et('m5', 'Neptun: la peste 3 km de ea', 460, 210, '#bfdbfe', 18),
  ob('mz', '🏟️', 'Sistemul Solar e uriaș!', 312, 300, 70),
];
const CERUL = [ob('ochi', '👀', 'cu ochiul liber', 160, 120, 90), ob('tel', '🔭', 'cu telescopul', 460, 120, 90), et('o1', 'Mercur, Venus, Marte, Jupiter, Saturn', 160, 260, '#bbf7d0', 16), et('o2', 'Uranus, Neptun', 460, 260, '#bfdbfe', 18)];
const OMUL = [ob('astr', '🧑‍🚀', 'pe Lună: anul 1969', 170, 140, 110), ob('rob', '🤖', 'pe Marte: roboți', 450, 140, 110), et('om', 'Oamenii au pășit doar pe Lună.', 312, 300, '#fef9c3', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre Sistemul Solar: Soarele, cele opt planete, una câte una, Luna cu fazele ei și cele două mișcări ale Pământului.', s: { obiecte: planete() } },
  { c: 'C', poza: 'gandeste', t: 'Noaptea văd pe cer Luna și o mulțime de puncte strălucitoare. Sunt toate stele?' },
  { c: 'B', poza: 'arata', t: 'Nu toate! Unele dintre ele sunt planete. Azi învățăm să le deosebim.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că Pământul are forma unei sfere, ca globul din clasă. Și știi că Soarele ne dă lumină și căldură. Dar Pământul nu e singur: are o familie întreagă în jurul Soarelui.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce formă are Pământul?', var: ['de sferă', 'de farfurie', 'de cub'], corect: 'de sferă', bine: 'Corect! Pământul e rotund ca o minge, adică are forma unei sfere. Globul este modelul lui.', rau: 'Pământul nu e plat și nici colțuros: are forma unei sfere, ca globul din clasă.' }, s: { obiecte: STIM } },

  // Soarele și corpurile cerești
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe cer vedem corpuri cerești de mai multe feluri. Steaua are lumina ei. Planeta se învârte în jurul unei stele. Satelitul se învârte în jurul unei planete.', s: { obiecte: CORPURI } },
  { c: 'B', poza: 'arata', t: 'Corpurile care produc lumină se numesc corpuri luminoase: Soarele și celelalte stele. Planetele și Luna sunt corpuri luminate: strălucesc doar pentru că le luminează Soarele.', s: { obiecte: LUMINOS } },
  { c: 'B', q: { text: 'Care corp ceresc are lumină proprie?', var: ['steaua', 'planeta', 'satelitul'], corect: 'steaua', bine: 'Bravo! Stelele, ca Soarele, produc singure lumină și căldură.', rau: 'Planetele și sateliții strălucesc doar pentru că îi luminează Soarele. Numai steaua are lumină proprie.' }, s: { obiecte: LUMINOS } },
  { c: 'B', poza: 'arata', t: 'Steaua noastră este Soarele, o sferă uriașă de gaze foarte fierbinți. La suprafață are cam cinci mii cinci sute de grade. Ca să-l acoperi de la o margine la alta, ți-ar trebui cam o sută de Pământuri puse în linie. Este cea mai apropiată stea de noi.', s: { obiecte: SOARELE } },
  { c: 'B', poza: 'arata', t: 'Soarele ține în jurul lui toată familia Sistemului Solar: opt planete, sateliții lor, câteva planete pitice, stânci numite asteroizi și comete, bulgări de gheață și praf. Fiecare se învârte pe drumul lui, numit orbită.', s: { obiecte: CUPRINDE } },
  { c: 'B', poza: 'arata', t: 'Când o cometă se apropie de Soare, îi crește o coadă luminoasă. Iar stelele căzătoare nu sunt stele: sunt pietricele din spațiu care se aprind când intră în aerul Pământului.', s: { obiecte: STELE_CAZ } },
  { c: 'B', q: { text: 'Cum se numește drumul unei planete în jurul Soarelui?', var: ['orbită', 'axă', 'centură'], corect: 'orbită', bine: 'Corect! Fiecare planetă are orbita ei în jurul Soarelui.', rau: 'Axa este linia în jurul căreia se rotește o planetă. Drumul în jurul Soarelui se numește orbită.' }, s: { obiecte: CUPRINDE } },

  // Planetele în ordine
  { cap: 3, c: 'B', poza: 'arata', t: 'Planetele, în ordine de la Soare, sunt: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus și Neptun. Ca să nu le încurci, folosește propoziția: Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Care planetă se află între Venus și Marte?', var: ['Pământul', 'Mercur', 'Jupiter'], corect: 'Pământul', bine: 'Corect! Pământul este a treia planetă de la Soare.', rau: 'Spune propoziția: Maria Vede Pe Munte. După Venus vine P, de la Pământ, apoi Marte.' }, s: { obiecte: planete(['venus', 'marte']) } },
  { c: 'C', poza: 'gandeste', t: 'Și cât de mari sunt planetele, una față de alta? Și cât de departe?' },
  { c: 'B', poza: 'arata', t: 'Facem un model. Dacă Pământul ar fi o boabă de mazăre, Jupiter ar fi o portocală mare, iar Soarele, o minge de peste un metru. Pământul ar sta la cam o sută douăzeci de metri de minge, iar Neptun, la peste trei kilometri!', s: { obiecte: MODEL } },

  // Planetele stâncoase
  { cap: 4, c: 'B', poza: 'arata', t: 'Primele patru planete sunt stâncoase. Sunt mici, sunt făcute din roci, au o suprafață tare și au puțini sateliți sau deloc.', s: { obiecte: STANCOASE } },
  { c: 'B', poza: 'arata', t: 'Mercur este cea mai mică planetă și cea mai apropiată de Soare. Nu are aer și e plin de cratere. Venus are nori groși și este cea mai fierbinte planetă. Seara sau dimineața strălucește tare pe cer: în popor i se spune Luceafărul.', s: { obiecte: MERCUR_VENUS } },
  { c: 'B', poza: 'arata', t: 'Pământul este numit planeta albastră, pentru că cea mai mare parte a lui e acoperită de apă. Are apă lichidă, aer cu oxigen și o temperatură potrivită. Este singura planetă pe care știm că există viață.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Marte este planeta roșie: solul ei e acoperit de un praf ruginiu. Are aer foarte subțire, e frig și are doi sateliți mici. Acolo lucrează roboți trimiși de pe Pământ.', s: { obiecte: MARTE } },
  { c: 'B', q: { text: 'Care este cea mai mică planetă?', var: ['Mercur', 'Marte', 'Pământul'], corect: 'Mercur', bine: 'Bravo! Mercur, prima planetă de la Soare, este și cea mai mică.', rau: 'Marte și Pământul sunt mai mari. Cea mai mică planetă este Mercur.' }, s: { obiecte: MERCUR_VENUS } },
  { c: 'B', q: { text: 'De ce este numită Marte planeta roșie?', var: ['are un praf ruginiu', 'e foarte fierbinte', 'e aproape de Soare'], corect: 'are un praf ruginiu', bine: 'Corect! Praful ruginiu de pe sol îi dă culoarea roșiatică.', rau: 'Marte e chiar rece și e departe de Soare. Culoarea roșie vine de la praful ruginiu de pe sol.' }, s: { obiecte: MARTE } },

  // Planetele gazoase
  { cap: 5, c: 'B', poza: 'arata', t: 'După Marte urmează centura de asteroizi, un inel larg de stânci. Ea desparte planetele stâncoase de cele gazoase. Ultimele patru planete sunt uriașe, făcute mai ales din gaze, fără o suprafață tare pe care să poți păși.', s: { obiecte: GAZOASE } },
  { c: 'B', poza: 'arata', t: 'Jupiter este cea mai mare planetă. Are o pată roșie, care este o furtună uriașă, mai mare decât Pământul. Saturn are cele mai mari și mai strălucitoare inele, făcute din nenumărate bucăți de gheață și rocă.', s: { obiecte: JUP_SAT } },
  { c: 'B', poza: 'arata', t: 'Planeta Uranus se rotește culcată pe o parte, ca o minge care se rostogolește. Neptun este cea mai îndepărtată planetă, foarte rece, cu vânturi foarte puternice.', s: { obiecte: URA_NEP } },
  { c: 'B', q: { text: 'Care este cea mai mare planetă?', var: ['Jupiter', 'Saturn', 'Pământul'], corect: 'Jupiter', bine: 'Bravo! Jupiter este cea mai mare planetă din Sistemul Solar.', rau: 'Saturn e mare, dar Jupiter e și mai mare: este cea mai mare planetă.' }, s: { obiecte: JUP_SAT } },
  { c: 'B', q: { text: 'Ce desparte planetele stâncoase de cele gazoase?', var: ['centura de asteroizi', 'Luna', 'Soarele'], corect: 'centura de asteroizi', bine: 'Corect! Între Marte și Jupiter se află centura de asteroizi.', rau: 'Între Marte, ultima planetă stâncoasă, și Jupiter, prima gazoasă, se află centura de asteroizi.' }, s: { obiecte: GAZOASE } },

  // Luna
  { cap: 6, c: 'B', poza: 'arata', t: 'Luna este satelitul natural al Pământului. Face un ocol în jurul nostru în cam patru săptămâni și ne arată mereu aceeași față. Se află la cam trei sute optzeci și patru de mii de kilometri. Nu are aer, nu are viață și e plină de cratere.', s: { obiecte: LUNA } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce Luna e uneori rotundă, iar alteori doar o seceră?' },
  { c: 'B', poza: 'arata', t: 'Soarele luminează mereu o jumătate a Lunii. Cât timp Luna ne înconjoară, noi vedem o parte mai mare sau mai mică din jumătatea luminată. Așa apar fazele Lunii: luna nouă, primul pătrar, luna plină și ultimul pătrar. Totul se repetă în cam patru săptămâni.', s: { obiecte: FAZE } },
  { c: 'B', q: { text: 'Cum se numește faza în care vedem Luna întreagă, rotundă?', var: ['luna plină', 'luna nouă', 'primul pătrar'], corect: 'luna plină', bine: 'Bravo! La luna plină vedem toată fața luminată a Lunii.', rau: 'La luna nouă Luna aproape nu se vede, iar la pătrar vedem jumătate. Luna rotundă este luna plină.' }, s: { obiecte: cu(FAZE, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce fel de corp ceresc este Luna?', var: ['satelit natural', 'stea', 'planetă'], corect: 'satelit natural', bine: 'Bravo! Luna se învârte în jurul Pământului: este satelitul lui natural.', rau: 'Luna nu are lumină proprie, deci nu e stea. Ea se învârte în jurul Pământului: este un satelit natural.' }, s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Și alte planete au sateliți naturali. Mercur și Venus nu au niciunul, Marte are doi, iar Jupiter și Saturn au foarte mulți. Oamenii au trimis în jurul Pământului și sateliți artificiali, pentru televiziune sau pentru prognoza vremii.', s: { obiecte: SATELITI } },

  // Mișcările Pământului
  { cap: 7, c: 'B', poza: 'arata', t: 'Pământul face două mișcări în același timp. Prima este rotația: se învârte în jurul axei sale, o linie închipuită care trece prin cei doi poli. O rotație durează cam douăzeci și patru de ore și ne dă ziua și noaptea.', s: { obiecte: cu(MISCARI, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua este revoluția: Pământul se învârte în jurul Soarelui, pe orbita lui. Un ocol complet durează trei sute șaizeci și cinci de zile și un sfert, adică un an. Despre ele afli mai multe în lecția despre zi și noapte.', s: { obiecte: cu(MISCARI, ['v1', 'v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce mișcare a Pământului ne dă ziua și noaptea?', var: ['rotația', 'revoluția'], corect: 'rotația', bine: 'Corect! Rotația în jurul axei, în cam douăzeci și patru de ore, ne dă ziua și noaptea.', rau: 'Revoluția, ocolul Soarelui, durează un an. Ziua și noaptea vin din rotația în jurul axei.' }, s: { obiecte: MISCARI } },
  { c: 'B', q: { text: 'Cât durează revoluția Pământului în jurul Soarelui?', var: ['un an', 'o zi', 'o lună'], corect: 'un an', bine: 'Corect! Un ocol complet în jurul Soarelui durează un an.', rau: 'O zi durează rotația. Ocolul în jurul Soarelui, revoluția, durează un an.' }, s: { obiecte: MISCARI } },
  { c: 'B', poza: 'arata', t: 'Și celelalte planete fac aceleași două mișcări. Cu cât o planetă e mai departe de Soare, cu atât drumul ei e mai lung și anul ei durează mai mult. Mercur face ocolul în mai puțin de trei luni, iar Neptun în cam o sută șaizeci și cinci de ani!', s: { obiecte: planete(['mercur', 'neptun']) } },

  // Capcane și aplicații
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: Mercur e cel mai aproape de Soare, dar cea mai fierbinte planetă este Venus! Norii ei groși țin căldura ca o pătură: acolo sunt peste patru sute de grade, și ziua, și noaptea. Mercur nu are aer, așa că noaptea se răcește foarte tare.', s: { obiecte: VENUS } },
  { c: 'B', q: { text: 'Care este cea mai fierbinte planetă?', var: ['Venus', 'Mercur', 'Marte'], corect: 'Venus', bine: 'Bravo! Nu ai căzut în capcană. Venus e mai fierbinte decât Mercur, datorită norilor groși.', rau: 'Ar părea că Mercur, cea mai apropiată de Soare. Dar Venus e cea mai fierbinte, pentru că norii ei țin căldura.' }, s: { obiecte: VENUS } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu doar Saturn are inele. Jupiter, Uranus și Neptun au și ele inele, dar subțiri și întunecate, greu de văzut.', s: { obiecte: INELE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Pluto nu mai este numit planetă. Este mai mic chiar decât Luna și, din anul două mii șase, astronomii îl numesc planetă pitică. Iar Soarele nu este o planetă, ci o stea.', s: { obiecte: PLUTO } },
  { c: 'B', q: { text: 'Câte planete are Sistemul Solar?', var: ['opt', 'nouă', 'șapte'], corect: 'opt', bine: 'Corect! Opt planete, de la Mercur la Neptun. Pluto e o planetă pitică.', rau: 'Pluto nu mai e socotit planetă, ci planetă pitică. Sistemul Solar are opt planete.' }, s: { obiecte: planete() } },
  { c: 'B', poza: 'arata', t: 'Într-o seară senină, cu un adult, poți vedea cu ochiul liber cinci planete: Mercur, Venus, Marte, Jupiter și Saturn. Uranus și Neptun sunt prea departe: le vedem doar cu telescopul.', s: { obiecte: CERUL } },
  { c: 'B', poza: 'arata', t: 'Oamenii au călătorit până la Lună: în anul o mie nouă sute șaizeci și nouă, primii astronauți au pășit pe suprafața ei. Pe Marte nu a ajuns încă niciun om, dar acolo lucrează roboți care fotografiază și studiază rocile.', s: { obiecte: OMUL } },
  { c: 'B', q: { text: 'Pe ce corp ceresc au pășit oamenii?', var: ['pe Lună', 'pe Marte', 'pe Venus'], corect: 'pe Lună', bine: 'Bravo! Astronauții au pășit pe Lună. Pe Marte au ajuns doar roboți.', rau: 'Pe Marte au ajuns doar roboți, iar pe Venus e mult prea fierbinte. Oamenii au pășit doar pe Lună.' }, s: { obiecte: OMUL } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Soarele este o stea: corp luminos. Planetele și Luna sunt corpuri luminate.', 'Ordinea: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.', 'Stâncoase: primele patru. Gazoase, cu inele: ultimele patru.', 'Mercur: cea mai mică. Venus: cea mai fierbinte. Jupiter: cea mai mare.', 'Luna: satelitul natural al Pământului, cu faze.', 'Rotația: o zi, ziua și noaptea. Revoluția: un an.', 'Pluto este o planetă pitică.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['stea: corp ceresc cu lumină proprie', 'planetă: se învârte în jurul unei stele', 'satelit: se învârte în jurul unei planete', 'orbită: drumul în jurul Soarelui sau al unei planete', 'asteroid: stâncă din spațiu', 'fazele Lunii: cum se vede Luna de-a lungul unei luni'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Soarele este o stea, un corp luminos. Planetele și sateliții sunt corpuri luminate.',
    'Sistemul Solar: Soarele, 8 planete, sateliții lor, planete pitice, asteroizi și comete.',
    'Ordinea planetelor: Mercur, Venus, Pământ, Marte (stâncoase), centura de asteroizi, Jupiter, Saturn, Uranus, Neptun (gazoase).',
    'Mercur este cea mai mică planetă, Venus cea mai fierbinte (Luceafărul), Jupiter cea mai mare, Saturn are cele mai mari inele.',
    'Pământul este singura planetă cunoscută cu viață: are apă lichidă, aer cu oxigen și temperatură potrivită.',
    'Luna este satelitul natural al Pământului; fazele ei: luna nouă, primul pătrar, luna plină, ultimul pătrar.',
    'Rotația Pământului (în jurul axei, cam 24 de ore) dă ziua și noaptea; revoluția (în jurul Soarelui, 365 de zile și un sfert) dă anul.',
  ],
  cuvinte: [
    { cuvant: 'stea', sens: 'corp ceresc cu lumină proprie (Soarele)' },
    { cuvant: 'planetă', sens: 'corp ceresc care se învârte în jurul unei stele' },
    { cuvant: 'satelit', sens: 'corp ceresc care se învârte în jurul unei planete' },
    { cuvant: 'orbită', sens: 'drumul unui corp ceresc în jurul altuia' },
    { cuvant: 'asteroid', sens: 'stâncă ce se învârte în jurul Soarelui' },
    { cuvant: 'fazele Lunii', sens: 'felurile în care vedem Luna: nouă, pătrar, plină' },
  ],
  intrebari: [
    { q: 'Scrie planetele în ordine, de la Soare.', r: 'Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.' },
    { q: 'Prin ce se deosebește o stea de o planetă?', r: 'Steaua are lumină proprie; planeta se învârte în jurul unei stele și e luminată de ea.' },
    { q: 'Ce ne dau cele două mișcări ale Pământului?', r: 'Rotația ne dă ziua și noaptea; revoluția ne dă anul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ordinea: Mercur, Venus, Pământ, Marte, apoi centura de asteroizi, apoi Jupiter, Saturn, Uranus, Neptun. Luna e satelitul Pământului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte planete are Sistemul Solar?', null, 8, [9, 7], 'Opt planete, de la Mercur la Neptun. Pluto e o planetă pitică.'),
    e('Ce este Soarele?', null, 'o stea', ['o planetă', 'un satelit'], 'Soarele are lumină proprie: este o stea.'),
    e('Ce este Luna?', null, 'satelitul Pământului', ['o planetă', 'o stea'], 'Luna se învârte în jurul Pământului: este satelitul lui natural.'),
    e('Care este cea mai mare planetă?', null, 'Jupiter', ['Pământul', 'Marte'], 'Jupiter, prima planetă gazoasă, este cea mai mare.'),
    // mediu
    e('Care planetă este a treia de la Soare?', null, 'Pământul', ['Venus', 'Marte'], 'Mercur, Venus, Pământ: Pământul este al treilea.'),
    e('Între ce planete se află centura de asteroizi?', null, 'Marte și Jupiter', ['Pământ și Marte', 'Saturn și Uranus'], 'Centura de asteroizi desparte planetele stâncoase de cele gazoase.'),
    e('Ce planetă este numită în popor Luceafărul?', null, 'Venus', ['Marte', 'Jupiter'], 'Punctul foarte strălucitor de seară sau de dimineață este planeta Venus.'),
    e('Ce sunt „stelele căzătoare”?', 'Ce sunt stelele căzătoare?', 'pietricele care se aprind în aer', ['stele care cad pe Pământ', 'sateliți artificiali'], 'Sunt pietricele din spațiu care se aprind când intră în aerul Pământului.'),
    e('Cum se numește faza în care Luna aproape nu se vede?', null, 'luna nouă', ['luna plină', 'primul pătrar'], 'La luna nouă, fața luminată a Lunii nu e îndreptată spre noi.'),
    e('Care planete sunt gazoase?', null, 'Jupiter, Saturn, Uranus, Neptun', ['Mercur, Venus, Pământ, Marte', 'doar Saturn'], 'Ultimele patru planete sunt uriașe, făcute mai ales din gaze.'),
    // de gândire
    e('De ce este Venus mai fierbinte decât Mercur?', null, 'norii ei țin căldura', ['e mai aproape de Soare', 'are inele'], 'Mercur e mai aproape de Soare, dar pătura groasă de nori a lui Venus ține căldura.'),
    e('Care planetă are cel mai lung an?', null, 'Neptun', ['Mercur', 'Pământul'], 'Cea mai îndepărtată planetă are drumul cel mai lung în jurul Soarelui.'),
    e('De ce vedem Luna noaptea, deși nu are lumină proprie?', null, 'o luminează Soarele', ['arde ca focul', 'o luminează becurile'], 'Luna este un corp luminat: reflectă lumina Soarelui.'),
    e('Ce mișcare durează 365 de zile și un sfert?', 'Ce mișcare a Pământului durează trei sute șaizeci și cinci de zile și un sfert?', 'revoluția', ['rotația', 'faza Lunii'], 'Ocolul complet în jurul Soarelui, revoluția, durează un an.'),
  ];
}
