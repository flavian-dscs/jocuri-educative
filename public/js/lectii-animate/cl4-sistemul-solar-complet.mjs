// Științe ale naturii, clasa a IV-a (varianta Completă): Planetele Sistemului Solar, pe larg – corpurile cerești (stea, planetă,
// satelit), Soarele (stea, cam 5 500 de grade la suprafață, cam 100 de Pământuri puse în linie), ce cuprinde Sistemul Solar
// (planete, sateliți, planete pitice, centura de asteroizi), ordinea planetelor, planete stâncoase și gazoase, Pământul – planeta
// vieții, Luna (satelit natural, aceeași față, cam 384 000 km) și sateliții altor planete; exersăm: distanțele față de Soare,
// anul fiecărei planete, modelul la scară (mazărea, portocala, rigla, Neptun la peste 3 km); capcanele (Venus e mai fierbinte decât
// Mercur, Luceafărul e planeta Venus, patru planete au inele, Pluto); aplicăm: planetele văzute cu ochiul liber, omul pe Lună,
// roboții pe Marte. Varianta De bază: cl4-sistemul-solar. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-sistemul-solar-complet', baza: 'cl4-sistemul-solar', titlu: 'Planetele Sistemului Solar', icon: '🪐', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-sistemul-solar'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

// Soarele în stânga și cele opt planete, în ordine (mărimile doar sugerate, nu la scară)
const PL = [
  ['mercur', '🌑', 'Mercur', 115, 22], ['venus', '🟡', 'Venus', 170, 32], ['pamant', '🌍', 'Pământ', 230, 34], ['marte', '🔴', 'Marte', 290, 28],
  ['jupiter', '🟠', 'Jupiter', 370, 62], ['saturn', '🪐', 'Saturn', 460, 56], ['uranus', '🔵', 'Uranus', 535, 42], ['neptun', '🔵', 'Neptun', 595, 40],
];
const planete = (lum = [], y = 130) => [
  ob('soare', '☀️', 'Soarele', 45, y, 100),
  ...PL.map(([k, e, l, x, m]) => ob(k, e, l, x, y, m, lum.includes(k) ? { lumina: true } : {})),
];

const CORPURI = [
  ob('c1', '☀️', '', 110, 110, 90), ob('c2', '🌍', '', 312, 110, 80), ob('c3', '🌕', '', 514, 110, 60),
  et('d1', 'STEA: are lumină proprie', 110, 230, '#fde68a', 17), et('d2', 'PLANETĂ: se învârte în jurul unei stele', 312, 290, '#bbf7d0', 17), et('d3', 'SATELIT: se învârte în jurul unei planete', 470, 350, '#e9d5ff', 17),
];
const SOARELE = [ob('soare', '☀️', 'Soarele', 170, 150, 200), et('s1', 'sferă de gaze foarte fierbinți', 450, 90, '#fde68a', 18), et('s2', 'cam 5 500 de grade la suprafață', 450, 160, '#fecdd3', 18), et('s3', 'cam 100 de Pământuri puse în linie', 450, 230, '#bbf7d0', 18), et('s4', 'peste 1 000 000 de Pământuri în el', 450, 300, '#bfdbfe', 18)];
const CUPRINDE = [
  ob('soare', '☀️', '', 312, 70, 80),
  et('k1', '8 planete', 130, 170, '#bbf7d0', 20), et('k2', 'sateliții lor', 312, 170, '#e9d5ff', 20), et('k3', 'planete pitice', 494, 170, '#f8fafc', 20),
  et('k4', 'asteroizi: stânci care se învârt în jurul Soarelui', 312, 250, '#fed7aa', 18), et('k5', 'orbita: drumul fiecăruia în jurul Soarelui', 312, 320, '#fef9c3', 18),
];
const ORDINE = [...planete(['pamant']), et('fr', 'Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea.', 312, 270, '#bbf7d0', 20)];
const CENTURA = { k: 'cent', w: '· · ·', l: 'asteroizi', x: 330, y: 130, m: 20, c: '#a8a29e' };
const DOUA_GRUPE = [
  ...planete(['mercur', 'venus', 'pamant', 'marte']), CENTURA,
  et('g1', 'STÂNCOASE: mici, tari, din roci', 170, 250, '#fed7aa', 18), et('g1b', 'niciunul, unul sau doi sateliți', 170, 300, '#f8fafc', 16),
];
const DOUA_GRUPE2 = [
  ...planete(['jupiter', 'saturn', 'uranus', 'neptun']), CENTURA,
  et('g1', 'STÂNCOASE: mici, tari, din roci', 170, 250, '#fed7aa', 18), et('g1b', 'niciunul, unul sau doi sateliți', 170, 300, '#f8fafc', 16),
  et('g2', 'GAZOASE: uriașe, din gaze', 470, 250, '#bfdbfe', 18), et('g2b', 'inele și mulți sateliți', 470, 300, '#f8fafc', 16),
];
const VIATA = [ob('pm', '🌍', 'Pământul: planeta albastră', 180, 150, 150), et('v1', '💧 apă lichidă', 470, 80, '#bfdbfe', 20), et('v2', '💨 aer cu oxigen', 470, 150, '#bbf7d0', 20), et('v3', '🌡️ nici prea cald, nici prea frig', 470, 220, '#fde68a', 18), et('v4', 'singura planetă cu viață cunoscută', 312, 330, '#fecdd3', 20)];
const LUNA = [
  ob('pm', '🌍', 'Pământul', 200, 150, 110), { k: 'orb', w: '↻', x: 200, y: 150, m: 240, c: '#fef9c3' }, ob('luna', '🌕', 'Luna', 470, 110, 50),
  et('l1', 'un ocol: cam 4 săptămâni', 470, 200, '#e9d5ff', 18), et('l2', 'ne arată mereu aceeași față', 470, 250, '#e9d5ff', 18), et('l3', 'cam 384 000 km de Pământ', 470, 300, '#e9d5ff', 18), et('l4', 'fără aer, fără viață', 470, 350, '#f8fafc', 18),
];
const SATELITI = [
  et('t1', 'Mercur, Venus: niciun satelit', 312, 60, '#f8fafc', 20), et('t2', 'Pământul: 1 satelit, Luna', 312, 120, '#bbf7d0', 20), et('t3', 'Marte: 2 sateliți mici', 312, 180, '#fecdd3', 20), et('t4', 'Jupiter, Saturn: foarte mulți', 312, 240, '#fed7aa', 20),
  ob('sa', '🛰️', 'sateliți artificiali, făcuți de oameni', 312, 330, 60),
];
const XD = [90, 245, 400, 550];
const DIST = [
  et('dh', 'Cât de departe e fiecare planetă de Soare (cam):', 312, 40, '#fef9c3', 18),
  ...[['Mercur', '58'], ['Venus', '108'], ['Pământ', '150'], ['Marte', '228']].map(([n, d], i) => et(`d${i}`, `${n}: ${d}`, XD[i], 110, '#fed7aa', 18)),
  ...[['Jupiter', '778'], ['Saturn', '1 430'], ['Uranus', '2 870'], ['Neptun', '4 500']].map(([n, d], i) => et(`d${i + 4}`, `${n}: ${d}`, XD[i], 180, '#bfdbfe', 18)),
  et('du', 'milioane de kilometri', 312, 245, '#f8fafc', 18),
];
const ANI = [
  ob('soare', '☀️', '', 60, 160, 90),
  et('a1', 'Mercur: un ocol în 88 de zile', 360, 70, '#fed7aa', 20), et('a2', 'Pământul: un ocol în 365 de zile', 360, 150, '#bbf7d0', 20), et('a3', 'Neptun: un ocol în cam 165 de ani', 360, 230, '#bfdbfe', 20),
  et('a4', 'mai departe = drum mai lung = an mai lung', 312, 330, '#fef9c3', 20),
];
const MODEL = [
  et('m1', 'Pământul: o boabă de mazăre', 170, 60, '#bbf7d0', 18), et('m2', 'Luna: o gămălie de ac, la o riglă distanță', 170, 130, '#e9d5ff', 16), et('m3', 'Jupiter: o portocală mare', 170, 200, '#fed7aa', 18),
  et('m4', 'Soarele: o minge de peste un metru', 460, 60, '#fde68a', 18), et('m5', 'Pământul: la cam 120 de metri de ea', 460, 130, '#bbf7d0', 18), et('m6', 'Neptun: la peste 3 km de ea', 460, 200, '#bfdbfe', 18),
  ob('mz', '🏟️', 'mai mult decât un teren de fotbal', 312, 310, 80),
];
const VENUS = [ob('me', '🌑', 'Mercur: fără aer', 170, 130, 70), ob('ve', '🟡', 'Venus: nori groși', 450, 130, 90), et('vz1', 'ziua fierbinte, noaptea înghețată', 170, 260, '#f8fafc', 18), et('vz2', 'peste 400 de grade, zi și noapte', 450, 260, '#fecdd3', 18), et('vz3', 'Norii țin căldura ca o pătură.', 312, 340, '#fde68a', 20)];
const LUCEAFAR = [ob('ce', '🌆', 'seara, spre apus', 160, 140, 110), ob('lu', '✨', 'Luceafărul = planeta Venus', 450, 140, 90), et('lc', 'cel mai strălucitor punct după Lună', 312, 300, '#fef9c3', 20)];
const INELE = [ob('j', '🟠', 'Jupiter', 100, 140, 70), ob('s', '🪐', 'Saturn', 250, 140, 80), ob('u', '🔵', 'Uranus', 390, 140, 60), ob('n', '🔵', 'Neptun', 520, 140, 60), et('in', 'Toate patru au inele. Ale lui Saturn se văd cel mai bine.', 312, 290, '#fde68a', 18)];
const PLUTO = [ob('pl', '🟤', 'Pluto', 200, 140, 40), ob('luna', '🌕', 'Luna', 420, 140, 60), et('p1', 'mai mic decât Luna', 200, 250, '#f8fafc', 20), et('p2', 'din 2006: planetă pitică', 420, 250, '#e9d5ff', 20)];
const CERUL = [ob('ochi', '👀', 'cu ochiul liber', 160, 120, 90), ob('tel', '🔭', 'cu telescopul', 460, 120, 90), et('o1', 'Mercur, Venus, Marte, Jupiter, Saturn', 160, 260, '#bbf7d0', 16), et('o2', 'Uranus, Neptun', 460, 260, '#bfdbfe', 18)];
const OMUL = [ob('astr', '🧑‍🚀', 'pe Lună: anul 1969', 170, 140, 110), ob('rob', '🤖', 'pe Marte: roboți', 450, 140, 110), et('om', 'Oamenii au pășit doar pe Lună.', 312, 300, '#fef9c3', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim pe larg prin Sistemul Solar: aflăm ce cuprinde, cum arată fiecare planetă, cât de departe sunt și ce capcane ne întind.', s: { obiecte: planete() } },
  { c: 'C', poza: 'gandeste', t: 'Noaptea văd pe cer Luna și o mulțime de puncte strălucitoare. Sunt toate stele?' },
  { c: 'B', poza: 'arata', t: 'Nu toate! Pe cer vedem corpuri cerești de mai multe feluri. Steaua are lumina ei. Planeta se învârte în jurul unei stele, iar satelitul se învârte în jurul unei planete. Planetele și sateliții nu au lumină proprie: îi vedem pentru că îi luminează Soarele.', s: { obiecte: CORPURI } },
  { c: 'B', q: { text: 'Care corp ceresc are lumină proprie?', var: ['steaua', 'planeta', 'satelitul'], corect: 'steaua', bine: 'Bravo! Stelele, ca Soarele, produc singure lumină și căldură. Planetele și sateliții doar sunt luminați.', rau: 'Planetele și sateliții strălucesc doar pentru că îi luminează Soarele. Numai steaua are lumină proprie.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Steaua noastră este Soarele, o sferă uriașă de gaze foarte fierbinți. La suprafață are cam cinci mii cinci sute de grade. Ca să-l acoperi de la o margine la alta, ți-ar trebui cam o sută de Pământuri puse în linie, iar înăuntrul lui ar încăpea peste un milion.', s: { obiecte: SOARELE } },
  { c: 'B', poza: 'arata', t: 'Soarele ține în jurul lui toată familia Sistemului Solar: opt planete, sateliții lor, câteva planete pitice și o mulțime de stânci numite asteroizi. Fiecare se învârte pe drumul lui, numit orbită.', s: { obiecte: CUPRINDE } },
  { c: 'B', poza: 'arata', t: 'Planetele, în ordine de la Soare, sunt: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus și Neptun. Ca să nu le încurci, folosește propoziția: Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Care planetă se află între Venus și Marte?', var: ['Pământul', 'Mercur', 'Jupiter'], corect: 'Pământul', bine: 'Corect! Pământul este a treia planetă, între Venus, a doua, și Marte, a patra.', rau: 'Spune propoziția: Maria Vede Pe Munte. După Venus vine P, de la Pământ, apoi Marte.' } },
  { c: 'B', poza: 'arata', t: 'Primele patru planete sunt stâncoase. Sunt mici, au o suprafață tare, din roci, și au puțini sateliți sau deloc. După Marte urmează centura de asteroizi, un inel larg de stânci care desparte cele două grupe.', s: { obiecte: DOUA_GRUPE } },
  { c: 'B', poza: 'arata', t: 'Ultimele patru planete sunt gazoase. Sunt uriașe și sunt făcute mai ales din gaze, fără o suprafață tare pe care să poți păși. Toate au inele și mulți sateliți.', s: { obiecte: DOUA_GRUPE2 } },
  { c: 'B', q: { text: 'Ce desparte planetele stâncoase de cele gazoase?', var: ['centura de asteroizi', 'Luna', 'Soarele'], corect: 'centura de asteroizi', bine: 'Bravo! Între Marte și Jupiter se află centura de asteroizi, un inel larg de stânci.', rau: 'Între Marte, ultima planetă stâncoasă, și Jupiter, prima gazoasă, se află centura de asteroizi.' } },
  { c: 'B', poza: 'arata', t: 'Pământul este numit planeta albastră, pentru că cea mai mare parte a suprafeței lui e acoperită de apă. Are apă lichidă, aer cu oxigen și o temperatură potrivită. Este singura planetă pe care știm că există viață.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Luna este satelitul natural al Pământului. Face un ocol în jurul nostru în cam patru săptămâni și ne arată mereu aceeași față. Se află la cam trei sute optzeci și patru de mii de kilometri, nu are aer și nu are viață.', s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Și alte planete au sateliți naturali. Mercur și Venus nu au niciunul, Marte are doi foarte mici, iar Jupiter și Saturn au foarte mulți. Oamenii au trimis în jurul Pământului și sateliți artificiali, pentru televiziune, pentru prognoza vremii sau ca să ne găsim drumul cu telefonul.', s: { obiecte: SATELITI } },
  { c: 'B', q: { text: 'Care planete nu au niciun satelit?', var: ['Mercur și Venus', 'Jupiter și Saturn', 'Pământul și Marte'], corect: 'Mercur și Venus', bine: 'Corect! Mercur și Venus, cele mai apropiate de Soare, nu au niciun satelit.', rau: 'Pământul are Luna, Marte are doi sateliți, iar planetele gazoase au foarte mulți. Mercur și Venus nu au niciunul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm cu un tabel. Iată cam cât de departe este fiecare planetă de Soare, în milioane de kilometri. Uită-te la Pământ și la Neptun: de câte ori e mai departe Neptun?', s: { obiecte: DIST } },
  { c: 'C', poza: 'gandeste', t: 'Pământul e la o sută cincizeci, Neptun la patru mii cinci sute. Patru mii cinci sute împărțit la o sută cincizeci fac treizeci. Neptun e de treizeci de ori mai departe!', s: { obiecte: DIST, creta: ['4 500 : 150 = 30'], cretaY: 320 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! De aceea, pe Neptun e un frig cumplit și o lumină slabă. Lumina Soarelui ajunge la Pământ în cam opt minute, dar până la Neptun face cam patru ore.' },
  { c: 'B', poza: 'arata', t: 'Cu cât o planetă e mai departe, cu atât drumul ei în jurul Soarelui e mai lung, iar anul ei durează mai mult. Mercur face un ocol în optzeci și opt de zile, Pământul în trei sute șaizeci și cinci, iar Neptun în cam o sută șaizeci și cinci de ani!', s: { obiecte: ANI, creta: [] } },
  { c: 'B', q: { text: 'Care planetă face cel mai repede ocolul Soarelui?', var: ['Mercur', 'Neptun', 'Pământul'], corect: 'Mercur', bine: 'Bravo! Mercur e cel mai aproape de Soare, are drumul cel mai scurt și anul cel mai scurt: doar optzeci și opt de zile.', rau: 'Cea mai apropiată planetă are drumul cel mai scurt. Mercur face ocolul Soarelui în doar optzeci și opt de zile.' } },
  { c: 'B', poza: 'arata', t: 'Ca să ne închipuim mărimile, facem un model. Dacă Pământul ar fi o boabă de mazăre, Luna ar fi o gămălie de ac, cam la o riglă distanță. Jupiter ar fi o portocală mare, iar Soarele, o minge de peste un metru. Pământul ar sta la cam o sută douăzeci de metri de minge, iar Neptun, la peste trei kilometri!', s: { obiecte: MODEL } },
  { c: 'B', q: { text: 'În model, Pământul e o boabă de mazăre. Cât ar fi Jupiter?', var: ['o portocală mare', 'o boabă de fasole', 'o casă'], corect: 'o portocală mare', bine: 'Corect! Jupiter e de cam unsprezece ori mai lat decât Pământul, ca o portocală mare față de o boabă de mazăre.', rau: 'Jupiter e de cam unsprezece ori mai lat decât Pământul. Lângă o boabă de mazăre, el ar fi cât o portocală mare.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Mercur e cel mai aproape de Soare, dar cea mai fierbinte planetă este Venus! Venus are un strat gros de aer și nori care ține căldura ca o pătură: acolo sunt peste patru sute de grade, și ziua, și noaptea. Mercur nu are aer, așa că noaptea se răcește foarte tare.', s: { obiecte: VENUS } },
  { c: 'B', q: { text: 'Care este cea mai fierbinte planetă?', var: ['Venus', 'Mercur', 'Marte'], corect: 'Venus', bine: 'Bravo! Nu ai căzut în capcană. Venus e mai fierbinte decât Mercur, datorită păturii groase de aer și nori.', rau: 'Ar părea că Mercur, cea mai apropiată de Soare. Dar Venus e cea mai fierbinte, pentru că norii ei groși țin căldura.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: punctul foarte strălucitor pe care îl vezi uneori seara, spre apus, sau dimineața, spre răsărit, nu este o stea. Este planeta Venus, numită în popor Luceafărul. După Lună, este cel mai strălucitor corp de pe cerul nopții.', s: { obiecte: LUCEAFAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu doar Saturn are inele. Jupiter, Uranus și Neptun au și ele inele, dar subțiri și întunecate, greu de văzut.', s: { obiecte: INELE } },
  { c: 'B', q: { text: 'Câte planete din Sistemul Solar au inele?', var: ['patru', 'una', 'opt'], corect: 'patru', bine: 'Corect! Toate cele patru planete gazoase au inele. Inelele lui Saturn sunt doar cele mai ușor de văzut.', rau: 'Saturn nu e singura. Toate cele patru planete gazoase, Jupiter, Saturn, Uranus și Neptun, au inele.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Pluto nu mai este numit planetă. Este mai mic chiar și decât Luna noastră și, din anul două mii șase, astronomii îl numesc planetă pitică. De aceea, Sistemul Solar are opt planete, nu nouă.', s: { obiecte: PLUTO } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Poți observa și tu planetele, într-o seară senină, cu un adult. Cinci dintre ele se văd cu ochiul liber: Mercur, Venus, Marte, Jupiter și Saturn. Uranus și Neptun sunt prea departe și prea slab luminate, de aceea le căutăm cu telescopul.', s: { obiecte: CERUL } },
  { c: 'B', poza: 'arata', t: 'Oamenii au călătorit până la Lună. În anul o mie nouă sute șaizeci și nouă, primii astronauți au pășit pe suprafața ei. Pe Marte nu a ajuns încă niciun om, dar acolo lucrează roboți trimiși de pe Pământ, care fotografiază și studiază rocile.', s: { obiecte: OMUL } },
  { c: 'B', q: { text: 'Pe ce corp ceresc au pășit oamenii?', var: ['pe Lună', 'pe Marte', 'pe Venus'], corect: 'pe Lună', bine: 'Bravo! Astronauții au pășit pe Lună. Pe Marte au ajuns, deocamdată, doar roboți.', rau: 'Pe Marte au ajuns doar roboți, iar pe Venus e mult prea fierbinte. Oamenii au pășit doar pe Lună.' } },
  { c: 'C', poza: 'bucuros', t: 'Diseară mă uit spre apus, cu familia. Dacă văd un punct foarte strălucitor, știu că poate fi Luceafărul, adică planeta Venus!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Sistemul Solar.', s: { obiecte: [], card: { titlu: '⭐ Sistemul Solar', randuri: ['Soarele este o stea; planetele și sateliții sunt luminați de el.', 'Mercur, Venus, Pământ, Marte: planete stâncoase.', 'Jupiter, Saturn, Uranus, Neptun: planete gazoase, cu inele.', 'Luna este satelitul natural al Pământului.', 'Cu cât o planetă e mai departe, cu atât anul ei e mai lung.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ordinea: Mercur, Venus, Pământ, Marte, apoi centura de asteroizi, apoi Jupiter, Saturn, Uranus, Neptun. Luna e satelitul Pământului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte planete are Sistemul Solar?', null, 8, [9, 7], 'Opt planete, de la Mercur la Neptun. Pluto e o planetă pitică.'),
    b('Care este cea mai mică planetă?', null, 'Mercur', ['Marte', 'Venus'], 'Mercur, prima planetă de la Soare, este și cea mai mică.'),
    b('Ce este Luna?', null, 'satelitul Pământului', ['o planetă', 'o stea'], 'Luna se învârte în jurul Pământului: este satelitul lui natural.'),
    // mediu
    e('Între ce planete se află centura de asteroizi?', null, 'Marte și Jupiter', ['Pământ și Marte', 'Saturn și Uranus'], 'Centura de asteroizi desparte planetele stâncoase de cele gazoase.'),
    e('Ce planetă este numită în popor Luceafărul?', null, 'Venus', ['Marte', 'Jupiter'], 'Punctul foarte strălucitor de seară sau de dimineață este planeta Venus.'),
    e('Care planetă are cel mai lung an?', null, 'Neptun', ['Mercur', 'Jupiter'], 'Cea mai îndepărtată planetă are drumul cel mai lung în jurul Soarelui.'),
    // de gândire
    e('De ce este Venus mai fierbinte decât Mercur?', null, 'norii ei țin căldura', ['e mai aproape de Soare', 'are inele'], 'Mercur e mai aproape de Soare, dar pătura groasă de aer și nori a lui Venus ține căldura.'),
    e('Cât face lumina de la Soare la Neptun, dacă la Pământ face cam 8 minute?', 'Cât face lumina de la Soare la Neptun, dacă până la Pământ face cam opt minute?', 'cam patru ore', ['cam opt minute', 'cam un minut'], 'Neptun e de treizeci de ori mai departe decât Pământul, deci lumina face mult mai mult: cam patru ore.'),
  ];
}
