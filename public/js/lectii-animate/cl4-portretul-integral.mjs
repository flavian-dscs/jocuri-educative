// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre textul descriptiv de tip
// portret – ce știm deja (textul narativ povestește, textul descriptiv arată cum este cineva sau ceva; descrieri de
// peisaje, obiecte, ființe); ce este portretul (descrierea unei persoane sau a unui personaj; părțile lui:
// introducerea – cine este, cuprinsul – cum arată și cum este, încheierea – ce simte autorul); portretul fizic
// (statura, chipul, părul, ochii, îmbrăcămintea, gesturile, glasul; ordinea: de la întreg la amănunt; amănuntul
// deosebit); cuvintele care descriu (însușirile, adjectivele; comparația cu „ca”; portretul față de fișa cu date);
// portretul moral (trăsături spuse direct sau descoperite din fapte și vorbe; amănuntul fizic care spune ceva despre
// caracter); ochii autorului (cuvintele alese arată ce simte cel care scrie; planul portretului: Cine este? Cum
// arată? Cum este? Ce simt eu?); capcane (judecăm după înfățișare, confundăm ce simte autorul cu ce simte persoana,
// lista seacă de date); aplicăm: autoportretul (la persoana întâi, sincer) și portretul în versuri.
// Programa: „text descriptiv de tip portret”. Texte originale: „Domnul Toma, bibliotecarul” și autoportretul lui
// Matei, de Bipo. Variantele De bază și Completă: cl4-portretul(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul-integral', baza: 'cl4-portretul', titlu: 'Textul descriptiv de tip portret', icon: '🖼️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este portretul', 'Portretul fizic', 'Cuvintele care descriu', 'Portretul moral', 'Ochii autorului', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });
const ob = (k, e, l, x, y = 140, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const titlu = { k: 'tt', w: 'Domnul Toma, bibliotecarul', x: 312, y: 34, m: 26, c: C_G };
const T1 = [titlu, ...coloanaCuv([
  ['t0', 'Domnul Toma este bibliotecarul școlii noastre.'],
  ['t1', 'E înalt și subțire ca o trestie.'],
  ['t2', 'Are părul alb ca puful de păpădie și o barbă scurtă.'],
  ['t3', 'Ochelarii rotunzi îi alunecă mereu pe vârful nasului.'],
  ['t4', 'Poartă o vestă verde, cu buzunarele pline de semne de carte.'],
], 92, { m: 16 }, 56)];
const T2 = [titlu, ...coloanaCuv([
  ['t5', 'Vorbește încet, ca să nu trezească, spune el, cărțile care dorm.'],
  ['t6', 'E un om răbdător și glumeț.'],
  ['t7', 'Pentru fiecare copil găsește cartea potrivită'],
  ['t8', 'și lipește cu grijă fiecare pagină ruptă.'],
  ['t9', 'Când intru în bibliotecă, simt că mă așteaptă un prieten vechi.'],
], 92, { m: 16 }, 56)];

const PENSULA = [emoji('🎨', 160, 110, 90, 'pp'), emoji('✍️', 464, 110, 90, 'pc'), cutie('pw1', 'pictorul: culori', 160, 250, C_A, 22), cutie('pw2', 'scriitorul: cuvinte', 464, 250, C_V, 22)];
const DOUA = [
  cutie('d1', 'textul narativ', 160, 60, C_A, 22, 'ce se întâmplă'),
  cutie('d2', 'textul descriptiv', 464, 60, C_V, 22, 'cum este cineva sau ceva'),
  emoji('🎬', 160, 200, 70, 'd3'), emoji('🔍', 464, 200, 70, 'd4'),
];
const CE_DESCRIEM = [ob('c1', '🏞️', 'un peisaj', 100), ob('c2', '🏺', 'un obiect', 240), ob('c3', '🐕', 'un animal', 384), ob('c4', '🧓', 'o persoană', 524), cutie('c5', 'descrierea unei persoane = portret', 312, 290, C_G, 22)];
const PARTI = coloanaCuv([
  ['s1', '🚪 Introducerea: cine este?'],
  ['s2', '👀 Cuprinsul: cum arată? cum este?'],
  ['s3', '💛 Încheierea: ce simte autorul?'],
], 90, { m: 23, bg: C_C }, 100);
const FIZIC = [
  ob('f1', '📏', 'statura', 80), ob('f2', '🙂', 'chipul', 196), ob('f3', '💇', 'părul, ochii', 312), ob('f4', '🦺', 'îmbrăcămintea', 428), ob('f5', '🗣️', 'gesturi, glas', 544),
  cutie('f6', 'de la întreg ➜ la amănunt', 312, 290, C_G, 22),
];
const INSUSIRI = [
  cutie('i0', 'Cum este? Ce fel de …?', 312, 44, C_G, 24),
  cutie('i1', 'înalt', 110, 150, C_V, 22), cutie('i2', 'subțire', 312, 150, C_V, 22), cutie('i3', 'alb', 514, 150, C_V, 22),
  cutie('i4', 'rotunzi', 110, 240, C_V, 22), cutie('i5', 'verde', 312, 240, C_V, 22), cutie('i6', 'scurtă', 514, 240, C_V, 22),
  cutie('i7', 'adjective: arată însușiri', 312, 330, C_A, 20),
];
const COMPARATIA = [
  cutie('k1', 'părul', 120, 90, C_A, 26, 'ce comparăm'), cutie('k2', 'ca', 312, 90, C_G, 26), cutie('k3', 'puful de păpădie', 490, 90, C_V, 22, 'cu ce comparăm'),
  emoji('🌼', 312, 230, 70, 'k4'),
  cutie('k5', 'alb și moale, ușor', 312, 320, '#fff', 20),
];
const FISA_DATE = [
  cutie('fd0', 'Fișă', 160, 44, C_A, 24), cutie('fd00', 'Portret', 464, 44, C_V, 24),
  ...coloanaCuv([['fd1', 'Nume: Toma'], ['fd2', 'Înălțime: 1,90 m'], ['fd3', 'Păr: alb']], 130, { m: 17, bg: '#fff' }, 70, 160),
  ...coloanaCuv([['fd4', 'înalt ca o trestie'], ['fd5', 'păr ca puful de păpădie'], ['fd6', 'ochelari care alunecă']], 130, { m: 17, bg: '#fff' }, 70, 464),
];
const CAI = [
  cutie('u0', 'Cum aflu cum este?', 312, 44, C_G, 24),
  cutie('u1', 'spus direct', 160, 150, C_A, 24, 'E răbdător și glumeț.'),
  cutie('u2', 'descoperit din fapte', 464, 150, C_V, 24, 'lipește paginile rupte'),
  emoji('🗨️', 160, 290, 70, 'u3'), emoji('🔍', 464, 290, 70, 'u4'),
];
const PLAN = [
  cutie('q0', 'Planul portretului', 312, 40, C_G, 24),
  ...coloanaCuv([['q1', 'Cine este?'], ['q2', 'Cum arată?'], ['q3', 'Cum este?'], ['q4', 'Ce simt eu?']], 110, { m: 19, bg: C_A }, 72, 140),
  ...coloanaCuv([['a1', 'bibliotecarul școlii'], ['a2', 'înalt, păr alb, ochelari'], ['a3', 'răbdător, glumeț, atent'], ['a4', 'drag, prietenie']], 110, { m: 18, bg: C_V }, 72, 430),
];
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];
const AUTO = [
  { k: 'at', w: 'Eu, Matei', x: 312, y: 40, m: 26, c: C_G },
  ...coloanaCuv([
    ['m0', 'Mă numesc Matei și sunt în clasa a patra.'],
    ['m1', 'Sunt mai scund decât colegii mei, dar alerg repede ca vântul.'],
    ['m2', 'Am părul negru, mereu ciufulit, și un dinte știrbit.'],
    ['m3', 'Îmi place să repar jucăriile stricate ale fratelui meu.'],
    ['m4', 'Uneori vorbesc prea mult, dar mă țin de cuvânt.'],
  ], 100, { m: 16 }, 56),
];
const VERS = [
  { k: 'vt', w: 'Bunicul', x: 312, y: 60, m: 26, c: C_G },
  ...['Are mâini ca scoarța groasă', 'Și o vorbă ca de miere;', 'Când e trist cineva-n casă,', 'El găsește-o mângâiere.'].map((w, i) => ({ k: `v${i}`, w, x: 312, y: 130 + i * 48, m: 22, c: '#fff' })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre portret: ce este, cum ne arată el o persoană, pe dinafară și pe dinăuntru, și cum aflăm ce simte autorul.', s: { obiecte: [emoji('🖼️', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Portret? Ca tablourile de la muzeu?' },
  { c: 'B', poza: 'arata', t: 'Exact așa! Pictorul face portretul unui om cu pensula și culorile. Scriitorul face portretul cu ajutorul cuvintelor.', s: { obiecte: PENSULA } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Textul narativ povestește ce se întâmplă. Textul descriptiv ne arată cum este cineva sau ceva, ca și cum l-am vedea cu ochii noștri.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce fel de text este? „Lacul era liniștit și verde ca smaraldul.”', rostit: 'Ce fel de text este? Lacul era liniștit și verde ca smaraldul.', var: ['descriptiv', 'narativ'], corect: 'descriptiv', bine: 'Corect! Nu se întâmplă nimic: aflăm doar cum arată lacul.', rau: 'Nicio întâmplare, doar cum arată lacul: liniștit și verde. Este un text descriptiv.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Putem descrie un peisaj, un obiect, un animal sau o persoană. Când descriem o persoană, textul se numește portret.', s: { obiecte: CE_DESCRIEM } },
  { c: 'B', q: { text: 'Care text este un portret?', var: ['descrierea bunicii mele', 'descrierea unei păduri', 'povestea unei excursii'], corect: 'descrierea bunicii mele', bine: 'Bravo! Portretul descrie o persoană.', rau: 'Pădurea e un peisaj, iar excursia se povestește. Portretul descrie o persoană: bunica.' }, s: { obiecte: cu(CE_DESCRIEM, 'c4', { lumina: true }) } },

  // Ce este portretul
  { cap: 2, c: 'B', poza: 'arata', t: 'Portretul este textul descriptiv care prezintă o persoană sau un personaj. Ascultă portretul scris de mine: Domnul Toma, bibliotecarul. Domnul Toma este bibliotecarul școlii noastre. E înalt și subțire ca o trestie. Are părul alb ca puful de păpădie și o barbă scurtă.', s: { obiecte: lumina(T1, ['t0', 't1', 't2']) } },
  { c: 'B', poza: 'arata', t: 'Ochelarii rotunzi îi alunecă mereu pe vârful nasului. Poartă o vestă verde, cu buzunarele pline de semne de carte.', s: { obiecte: lumina(T1, ['t3', 't4']) } },
  { c: 'B', poza: 'arata', t: 'Vorbește încet, ca să nu trezească, spune el, cărțile care dorm. E un om răbdător și glumeț. Pentru fiecare copil găsește cartea potrivită și lipește cu grijă fiecare pagină ruptă. Când intru în bibliotecă, simt că mă așteaptă un prieten vechi.', s: { obiecte: T2 } },
  { c: 'C', poza: 'bucuros', t: 'Parcă îl văd! Și cărțile care dorm m-au făcut să zâmbesc.' },
  { c: 'B', poza: 'arata', t: 'Portretul are trei părți. Introducerea ne spune cine este persoana. Cuprinsul arată cum arată și cum este. Încheierea ne spune ce simte autorul pentru ea.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce aflăm din introducerea portretului?', var: ['cine este persoana', 'ce simte autorul', 'ce poartă persoana'], corect: 'cine este persoana', bine: 'Corect! Primul rând ne spune cine este: bibliotecarul școlii.', rau: 'Ce simte autorul aflăm la final, iar îmbrăcămintea în cuprins. Introducerea spune cine este persoana.' }, s: { obiecte: lumina(T1, 't0') } },

  // Portretul fizic
  { cap: 3, c: 'B', poza: 'arata', t: 'Portretul fizic adună trăsăturile care se văd: statura, chipul, părul și ochii, îmbrăcămintea, apoi gesturile și glasul.', s: { obiecte: FIZIC } },
  { c: 'B', poza: 'arata', t: 'Autorul ne conduce privirea. Întâi vedem omul întreg: înalt și subțire. Apoi ne apropiem: părul, barba, ochelarii. La sfârșit, vesta cu buzunarele ei. Mergem de la întreg la amănunt.', s: { obiecte: lumina(T1, ['t1', 't2', 't3', 't4']) } },
  { c: 'B', q: { text: 'Care rând face parte din portretul fizic?', var: ['Are părul alb și o barbă scurtă.', 'E un om răbdător și glumeț.', 'Simt că mă așteaptă un prieten.'], corect: 'Are părul alb și o barbă scurtă.', bine: 'Bravo! Părul și barba se văd cu ochii: sunt trăsături fizice.', rau: 'Răbdarea nu se vede, iar ultimul rând arată ce simte autorul. Părul și barba se văd: sunt portret fizic.' }, s: { obiecte: lumina(T1, 't2') } },
  { c: 'B', poza: 'arata', t: 'Un portret bun are și un amănunt deosebit, care îl face pe om de neconfundat. Aici, ochelarii care îi alunecă mereu pe vârful nasului.', s: { obiecte: lumina(T1, 't3') } },
  { c: 'B', q: { text: 'Care rând ne arată cum vorbește domnul Toma?', var: ['vorbește încet', 'are o barbă scurtă', 'poartă o vestă verde'], corect: 'vorbește încet', bine: 'Corect! Glasul și gesturile pun portretul în mișcare.', rau: 'Barba și vesta sunt nemișcate, ca într-o fotografie. Vorbește încet ne arată glasul lui.' }, s: { obiecte: lumina(T2, 't5') } },

  // Cuvintele care descriu
  { cap: 4, c: 'B', poza: 'arata', t: 'Cu ce cuvinte descriem? Mai ales cu cele care arată însușiri. Ele răspund la întrebările cum este și ce fel de și se numesc adjective: înalt, subțire, alb, rotunzi, verde.', s: { obiecte: INSUSIRI } },
  { c: 'B', q: { text: 'Care cuvânt arată o însușire în „ochelarii rotunzi”?', rostit: 'Care cuvânt arată o însușire în: ochelarii rotunzi?', var: ['rotunzi', 'ochelarii'], corect: 'rotunzi', bine: 'Bravo! Ce fel de ochelari? Rotunzi. Rotunzi este adjectiv.', rau: 'Cuvântul ochelarii este numele lucrului. Ce fel de ochelari? Rotunzi: aceasta este însușirea.' }, s: { obiecte: lumina(T1, 't3') } },
  { c: 'B', poza: 'arata', t: 'Autorul folosește și comparații. Părul alb ca puful de păpădie. Comparăm părul cu puful de păpădie, iar cuvântul ca le leagă. Comparația ne ajută să vedem mai bine: părul e alb, moale și ușor.', s: { obiecte: COMPARATIA } },
  { c: 'B', q: { text: 'Cu ce este comparat domnul Toma în rândul „E înalt și subțire ca o trestie”?', rostit: 'Cu ce este comparat domnul Toma în rândul: E înalt și subțire ca o trestie?', var: ['cu o trestie', 'cu o păpădie', 'cu o carte'], corect: 'cu o trestie', bine: 'Corect! Trestia e înaltă și subțire, ca domnul Toma.', rau: 'Caută cuvântul ca: subțire ca o trestie. Domnul Toma este comparat cu o trestie.' }, s: { obiecte: lumina(T1, 't1') } },
  { c: 'B', poza: 'arata', t: 'Ce deosebește un portret de o fișă cu date? Fișa spune doar numele, înălțimea, culoarea părului. Portretul alege cuvinte și comparații care ne fac să-l vedem pe om.', s: { obiecte: FISA_DATE } },
  { c: 'B', q: { text: 'Care rând este dintr-un portret, nu dintr-o fișă?', var: ['Ochii ei sunt negri ca mura.', 'Vârsta: nouă ani.', 'Clasa a patra.'], corect: 'Ochii ei sunt negri ca mura.', bine: 'Bravo! Comparația cu mura ne face să vedem ochii. Fișa doar înșiră date.', rau: 'Vârsta și clasa sunt date de fișă. Portretul folosește cuvinte alese: ochii negri ca mura.' }, s: { obiecte: FISA_DATE } },

  // Portretul moral
  { cap: 5, c: 'B', poza: 'arata', t: 'Portretul moral arată cum este omul: felul lui de a fi, adică trăsăturile de caracter. Ele nu se văd cu ochii. Ajung la noi pe două drumuri.', s: { obiecte: CAI } },
  { c: 'B', poza: 'arata', t: 'Uneori, autorul ni le spune direct: e un om răbdător și glumeț. Alteori le descoperim singuri, din fapte și din vorbe: lipește cu grijă fiecare pagină ruptă. Asta arată că e grijuliu.', s: { obiecte: lumina(T2, ['t6', 't7', 't8']) } },
  { c: 'B', q: { text: 'Ce trăsătură descoperim din faptul că găsește pentru fiecare copil cartea potrivită?', var: ['e atent la fiecare copil', 'e foarte înalt', 'e grăbit'], corect: 'e atent la fiecare copil', bine: 'Corect! Ca să găsești cartea potrivită, trebuie să-l cunoști pe fiecare copil. Fapta arată atenția lui.', rau: 'Înălțimea e o trăsătură fizică. Ca să alegi cartea potrivită, ești atent la fiecare copil.' }, s: { obiecte: lumina(T2, 't7') } },
  { c: 'B', poza: 'arata', t: 'Uneori, un amănunt fizic ne spune ceva despre caracter. Buzunarele pline de semne de carte ne arată că domnul Toma iubește cărțile.', s: { obiecte: lumina(T1, 't4') } },
  { c: 'B', q: { text: 'Domnul Toma vorbește încet, „ca să nu trezească cărțile care dorm”. Ce trăsătură arată vorba lui?', rostit: 'Domnul Toma vorbește încet, ca să nu trezească cărțile care dorm. Ce trăsătură arată vorba lui?', var: ['e glumeț', 'e supărat', 'e fricos'], corect: 'e glumeț', bine: 'Bravo! Cărțile nu dorm cu adevărat. Domnul Toma glumește, iar vorba lui confirmă ce spune autorul: e glumeț.', rau: 'Cărțile nu dorm. E o glumă a domnului Toma, care arată că e glumeț.' }, s: { obiecte: lumina(T2, 't5') } },
  { c: 'B', q: { text: '„Le dă porumbeilor firimituri în fiecare dimineață.” Ce trăsătură descoperim?', rostit: 'Le dă porumbeilor firimituri în fiecare dimineață. Ce trăsătură descoperim?', var: ['e grijuliu', 'e înalt', 'e grăbit'], corect: 'e grijuliu', bine: 'Corect! Fapta repetată, în fiecare dimineață, arată o trăsătură: grija pentru păsări.', rau: 'Înălțimea nu are legătură cu fapta. Cine hrănește porumbeii zi de zi e grijuliu.' } },

  // Ochii autorului
  { cap: 6, c: 'B', poza: 'arata', t: 'În încheiere, autorul ne spune ce simte: Când intru în bibliotecă, simt că mă așteaptă un prieten vechi. Pentru el, domnul Toma este un prieten drag.', s: { obiecte: lumina(T2, 't9') } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele alese ne arată ce simte autorul. Cine scrie puful de păpădie sau cărțile care dorm privește omul cu drag și cu zâmbetul pe buze.', s: { obiecte: lumina(T1, 't2') } },
  { c: 'B', q: { text: '„Pentru mine, bunica e ca o pâine caldă.” Ce simte autorul?', rostit: 'Pentru mine, bunica e ca o pâine caldă. Ce simte autorul?', var: ['drag și căldură', 'teamă', 'plictiseală'], corect: 'drag și căldură', bine: 'Bravo! Comparația aleasă arată dragostea autorului pentru bunica.', rau: 'Pâinea caldă înseamnă ceva bun, care te încălzește. Autorul simte drag pentru bunica.' } },
  { c: 'B', poza: 'arata', t: 'Ca să înțelegem sau să scriem un portret, folosim planul portretului, cu patru întrebări: Cine este? Cum arată? Cum este? Ce simt eu?', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Care întrebare din plan ține de portretul moral?', var: ['Cum este?', 'Cum arată?', 'Cine este?'], corect: 'Cum este?', bine: 'Corect! Cum este? cere trăsăturile de caracter.', rau: 'Cum arată? ține de portretul fizic. Portretul moral răspunde la întrebarea: Cum este?' }, s: { obiecte: cu(PLAN, ['q3', 'a3'], { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: judecăm un om după înfățișare. Un vecin cu sprâncene groase și glas aspru poate fi cel mai săritor om din bloc. Caracterul îl aflăm din fapte, nu din chip.', s: { obiecte: capcana('🧔', 'Un chip încruntat nu ne spune cum este omul.') } },
  { c: 'B', q: { text: '„Domnul Pop e mereu încruntat, dar i-a reparat lui Radu bicicleta, fără să-i ceară nimic.” Cum este domnul Pop?', rostit: 'Domnul Pop e mereu încruntat, dar i-a reparat lui Radu bicicleta, fără să-i ceară nimic. Cum este domnul Pop?', var: ['săritor', 'rău', 'supărat pe toți'], corect: 'săritor', bine: 'Bravo! Încruntarea ține de chip. Fapta lui arată un om săritor.', rau: 'Încruntarea ține doar de chip. Fapta contează: a reparat bicicleta fără plată. E un om săritor.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: confundăm ce simte autorul cu ce simte persoana descrisă. Prietenul vechi din ultimul rând este sentimentul celui care scrie. Ne întrebăm mereu: cine simte asta?', s: { obiecte: capcana('💛', 'Eu simt că mă așteaptă un prieten.', C_G) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: portretul ca o listă seacă. Are păr. Are ochi. Are vestă. Fără însușiri, fără comparații și fără ordine, nu vedem omul. Alegem cuvinte care îl fac viu.', s: { obiecte: capcana('📃', 'Are păr. Are ochi. Are vestă.') } },
  { c: 'B', q: { text: 'Care propoziție descrie mai bine?', var: ['Are ochii verzi și vioi, ca două frunze în soare.', 'Are ochi.', 'Ochii: verzi.'], corect: 'Are ochii verzi și vioi, ca două frunze în soare.', bine: 'Corect! Însușirile și comparația ne ajută să vedem ochii.', rau: 'Variantele Are ochi și Ochii: verzi sunt prea seci. Însușirile și comparația fac descrierea vie.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum un autoportret, adică portretul pe care și-l face cineva singur. Se scrie la persoana întâi: sunt, am, îmi place. Ascultă: Mă numesc Matei și sunt în clasa a patra. Sunt mai scund decât colegii mei, dar alerg repede ca vântul. Am părul negru, mereu ciufulit, și un dinte știrbit.', s: { obiecte: lumina(AUTO, ['m0', 'm1', 'm2']) } },
  { c: 'B', poza: 'arata', t: 'Îmi place să repar jucăriile stricate ale fratelui meu. Uneori vorbesc prea mult, dar mă țin de cuvânt. Ai observat? Matei spune și un lucru pe care vrea să-l îndrepte. Un autoportret bun e sincer.', s: { obiecte: lumina(AUTO, ['m3', 'm4']) } },
  { c: 'B', q: { text: 'De unde știm că textul este un autoportret?', var: ['Matei vorbește despre sine', 'are o comparație', 'are un titlu'], corect: 'Matei vorbește despre sine', bine: 'Bravo! Matei se descrie singur, la persoana întâi: mă numesc, am, îmi place.', rau: 'Comparații și titluri au și alte texte. Aici Matei vorbește despre sine, la persoana întâi.' } },
  { c: 'B', poza: 'arata', t: 'Un portret poate fi scris și în versuri. Ascultă poezia mea, Bunicul: Are mâini ca scoarța groasă și o vorbă ca de miere; când e trist cineva-n casă, el găsește-o mângâiere.', s: { obiecte: VERS } },
  { c: 'B', q: { text: 'Ce trăsătură morală a bunicului arată ultimele două versuri?', var: ['e bun și blând', 'e înalt', 'e grăbit'], corect: 'e bun și blând', bine: 'Corect! Cine îi mângâie pe cei triști are un suflet bun și blând.', rau: 'Înălțimea e trăsătură fizică. Bunicul îi mângâie pe cei triști: e bun și blând.' }, s: { obiecte: cu(VERS, ['v2', 'v3'], { lumina: true, c: C_G }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Textul descriptiv arată cum este cineva sau ceva.', 'Portretul este descrierea unei persoane sau a unui personaj.', 'Portretul fizic: cum arată, de la întreg la amănunt.', 'Portretul moral: cum este, spus direct sau descoperit din fapte.', 'Adjectivele și comparațiile fac portretul viu.', 'Încheierea arată ce simte autorul.', 'Autoportretul: cineva se descrie pe sine, la persoana întâi.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Portretul: descrierea unei persoane.', 'Trăsăturile fizice: cele care se văd.', 'Trăsăturile morale: felul de a fi.', 'Comparația: leagă două lucruri asemănătoare, cu ca.', 'Autoportretul: portretul propriu.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Textul descriptiv arată cum este cineva sau ceva. Textul narativ povestește ce se întâmplă.',
    'Portretul este textul descriptiv care prezintă o persoană sau un personaj.',
    'Părțile portretului: introducerea (cine este), cuprinsul (cum arată și cum este), încheierea (ce simte autorul).',
    'Portretul fizic: statura, chipul, părul, ochii, îmbrăcămintea, gesturile, glasul – de la întreg la amănunt.',
    'Portretul moral: trăsăturile de caracter, spuse direct de autor sau descoperite din fapte și vorbe.',
    'Adjectivele (însușirile) și comparațiile (cu „ca”) ne ajută să vedem persoana descrisă.',
    'Autoportretul este portretul pe care și-l face cineva singur, la persoana I.',
  ],
  cuvinte: [
    { cuvant: 'portret', sens: 'descrierea unei persoane sau a unui personaj' },
    { cuvant: 'trăsături fizice', sens: 'cele care se văd: statura, chipul, părul, îmbrăcămintea' },
    { cuvant: 'trăsături morale', sens: 'felul de a fi al unui om: răbdător, glumeț, harnic' },
    { cuvant: 'comparație', sens: 'asemănarea dintre două lucruri, legate prin „ca”' },
    { cuvant: 'autoportret', sens: 'portretul pe care și-l face cineva singur' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește portretul fizic de portretul moral?', r: 'Cel fizic arată cum arată persoana; cel moral arată cum este (caracterul).' },
    { q: 'Găsește comparația: „Avea obrajii roșii ca merele.”', r: 'obrajii roșii ca merele (obrajii sunt comparați cu merele)' },
    { q: 'Care sunt cele patru întrebări ale planului unui portret?', r: 'Cine este? Cum arată? Cum este? Ce simt eu?' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul fizic arată cum arată omul, iar portretul moral arată cum este.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește textul descriptiv care prezintă o persoană?', null, 'portret', ['scrisoare', 'reclamă'], 'Descrierea unei persoane se numește portret.'),
    e('„Are pistrui pe nas.” Ce fel de trăsătură este?', 'Are pistrui pe nas. Ce fel de trăsătură este?', 'fizică', ['morală'], 'Pistruii se văd cu ochii.'),
    e('Ce arată portretul moral?', null, 'cum este persoana', ['cum arată persoana', 'unde locuiește persoana']),
    e('Ce ne arată un text descriptiv?', null, 'cum este cineva sau ceva', ['ce s-a întâmplat', 'cum se face o prăjitură'], 'Textul narativ povestește; cel descriptiv arată.'),
    // mediu
    e('Cum se numește portretul în care cineva se descrie pe sine?', null, 'autoportret', ['fișă', 'reclamă'], 'Autoportretul se scrie la persoana întâi.'),
    e('Care cuvânt arată o însușire în „un pulover moale”?', 'Care cuvânt arată o însușire în: un pulover moale?', 'moale', ['pulover', 'un'], 'Ce fel de pulover? Răspunsul este adjectivul.'),
    e('În ce parte a portretului aflăm ce simte autorul?', null, 'în încheiere', ['în introducere', 'în titlu']),
    e('„Le dă porumbeilor firimituri în fiecare dimineață.” Ce trăsătură descoperim?', 'Le dă porumbeilor firimituri în fiecare dimineață. Ce trăsătură descoperim?', 'e grijuliu', ['e înalt', 'e grăbit'], 'Trăsătura morală o descoperim din faptă.'),
    e('Care rând este dintr-un portret, nu dintr-o fișă?', null, 'Ochii ei sunt negri ca mura.', ['Vârsta: nouă ani.', 'Clasa a patra.'], 'Portretul alege cuvinte și comparații care ne fac să vedem omul.'),
    // de gândire
    e('„E un om harnic.” Cum aflăm trăsătura?', 'E un om harnic. Cum aflăm trăsătura?', 'direct, ne-o spune autorul', ['indirect, din fapte'], 'Trăsătura e numită chiar în text.'),
    e('„Avea glasul aspru, dar ochii i se umezeau la fiecare poveste tristă.” Ce concluzie tragi?', 'Avea glasul aspru, dar ochii i se umezeau la fiecare poveste tristă. Ce concluzie tragi?', 'e sensibil', ['e rău', 'e plictisit'], 'Nu judecăm după glas: ochii umezi ne arată sufletul omului.'),
    e('„Avea mâinile mereu pătate de vopsea.” Ce aflăm despre acest om?', 'Avea mâinile mereu pătate de vopsea. Ce aflăm despre acest om?', 'îi place să picteze', ['e foarte înalt', 'e supărat'], 'Un amănunt fizic poate spune ceva despre om.'),
    e('În ce ordine descriem, de obicei, cum arată cineva?', null, 'de la întreg la amănunt', ['la întâmplare', 'de la amănunt la nimic'], 'Întâi omul întreg, apoi chipul și amănuntele.'),
    e('„Pentru mine, sora mea e o rază de soare.” Ce simte autorul?', 'Pentru mine, sora mea e o rază de soare. Ce simte autorul?', 'drag și bucurie', ['teamă', 'supărare'], 'Cuvintele alese de autor arată ce simte el.'),
  ];
}
