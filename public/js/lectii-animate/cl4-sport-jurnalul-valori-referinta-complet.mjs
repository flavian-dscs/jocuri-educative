// Educație fizică, clasa a IV-a (varianta Aprofundată): jurnalul de sănătate. Indicatorii morfologici (înălțimea,
// greutatea, perimetrul toracic în repaus, inspirație și expirație, elasticitatea toracelui) și funcționali (pulsul,
// respirația, capacitatea vitală măsurată la cabinet); cum se măsoară corect; pulsul și respirația după efort, revenirea;
// valorile de referință (interval larg, pentru vârstă și gen, citite de medic); exemple de calcul; capcane (comparația cu
// colegii, măsurători făcute diferit, pulsul luat prea târziu sau cu degetul mare, dietele, numerele inventate);
// aplicăm: pagina de jurnal și responsabilitatea față de propria sănătate. Toate cifrele sunt exemple. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jurnalul-valori-referinta-complet', baza: 'cl4-sport-jurnalul-valori-referinta', titlu: 'Jurnalul de sănătate: mă compar cu valorile vârstei mele; pulsul după efort', icon: '📈', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-jurnalul-valori-referinta'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const OGLINDA = [
  ob('o1', '🪞', 'oglinda: cum arăt', 170, 120, 90),
  ob('o2', '📓', 'jurnalul: cum cresc, cum lucrează inima', 454, 120, 90),
  et('o3', 'Numerele arată ce ochiul nu vede.', 312, 300, '#bbf7d0', 22),
];
const INDICATORI = [
  et('m0', 'morfologici: cum e construit corpul', 312, 45, '#bfdbfe', 21),
  ob('m1', '📏', 'înălțimea', 130, 125, 66), ob('m2', '⚖️', 'greutatea', 312, 125, 66), ob('m3', '🎗️', 'perimetrul toracic', 494, 125, 66),
  et('f0', 'funcționali: cum lucrează organele', 312, 230, '#fecdd3', 21),
  ob('f1', '🫀', 'pulsul', 130, 305, 66), ob('f2', '😮‍💨', 'respirația', 312, 305, 66), ob('f3', '🎈', 'capacitatea vitală', 494, 305, 66),
];
const INALTIME = [
  ob('i0', '🧍', null, 110, 180, 140),
  ...coloanaCuv([['i1', 'desculț, lângă perete'], ['i2', 'călcâie, fese, omoplați lipiți'], ['i3', 'privirea înainte'], ['i4', 'o carte pe cap, un semn']], 80, { m: 21, bg: '#bbf7d0' }, 66, 390),
];
const GREUTATE = [
  ob('g0', '⚖️', null, 110, 160, 120),
  ...coloanaCuv([['g1', 'dimineața, același cântar'], ['g2', 'haine ușoare, desculț'], ['g3', 'o notez cu părinții'], ['g4', 'e o informație personală']], 80, { m: 21, bg: '#bfdbfe' }, 66, 390),
];
const TORACE = [
  ob('t0', '🎗️', 'centimetrul de croitorie', 140, 140, 100),
  ...coloanaCuv([['t1', 'în repaus'], ['t2', 'după o inspirație adâncă'], ['t3', 'după o expirație completă']], 90, { m: 22, bg: '#bfdbfe' }, 70, 410),
  et('t4', 'inspirație − expirație = elasticitatea toracelui', 312, 320, '#fef9c3', 19),
];
const PULS = [
  ob('p1', '✋', 'la încheietură', 170, 110, 90),
  ob('p2', '🙂', 'pe o parte a gâtului, ușor', 454, 110, 90),
  et('p3', 'arătătorul și mijlociul, nu degetul mare', 312, 260, '#fecdd3', 21),
  et('p4', '15 secunde × 4  sau  30 de secunde × 2', 312, 320, '#fef9c3', 21),
];
const REFERINTA = [
  et('r1', 'valori de referință: intervalul în care', 312, 50, '#ffffff', 21),
  et('r2', 'se află cei mai mulți copii', 312, 105, '#ffffff', 21),
  et('r3', 'de aceeași vârstă și de același gen', 312, 160, '#ffffff', 21),
  et('r4', 'puls în repaus: cam 70–110 pe minut', 312, 240, '#bbf7d0', 21),
  et('r5', 'respirații în repaus: cam 18–30 pe minut', 312, 300, '#bbf7d0', 21),
];
const MOMENTE = [
  ob('m1', '🧘', 'în repaus', 110, 110, 76), ob('m2', '🏃', 'imediat după efort', 312, 110, 76), ob('m3', '⏱️', 'după 1 și 2 minute', 514, 110, 76),
  et('m4', 'crește la efort, revine în câteva minute', 312, 280, '#bbf7d0', 21),
];
const PULS_EX = ['repaus: 22 în 15 s', 'imediat după: 32 în 15 s', 'după 1 minut: 26 în 15 s', 'după 2 minute: 23 în 15 s'];
const CAPCANE = coloanaCuv([
  ['k1', 'mă compar cu colegii, îi tachinez'],
  ['k2', 'măsor de fiecare dată altfel'],
  ['k3', 'iau pulsul târziu sau cu degetul mare'],
  ['k4', 'țin diete singur'],
  ['k5', 'scriu numere inventate'],
], 60, { m: 21, bg: '#fecdd3' }, 60);
const COLX = [70, 190, 312, 434, 556];
const CAPT = ['data', 'înălțimea', 'perim. toracic', 'puls repaus', 'puls după efort'];
const RANDURI = [['sept.', '136 cm', '66 cm', '88', '128'], ['mai', '140 cm', '68 cm', '84', '120']];
const tabel = (lum = []) => [
  ...CAPT.map((w, i) => et(`h${i}`, w, COLX[i], 70, '#bfdbfe', 15)),
  ...RANDURI.flatMap((r, j) => r.map((w, i) => ({ ...et(`r${j}${i}`, w, COLX[i], 150 + j * 80, '#ffffff', 19), ...(lum.includes(i) ? { lumina: true } : {}) }))),
  et('nt', 'exemplu · greutatea o notez cu părinții', 312, 325, '#fef9c3', 19),
];
const OBICEIURI = [
  ob('o1', '🏃', 'mișcare zilnică', 90, 120, 70), ob('o2', '🌙', 'somn destul', 240, 120, 70), ob('o3', '💧', 'apă', 390, 120, 70), ob('o4', '🥗', 'hrană variată', 530, 120, 70),
  et('o5', 'controlul la medic, la timp', 312, 290, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La clasa a treia ți-ai început jurnalul de sănătate. Azi aflăm ce indicatori are corpul, cum îi măsurăm corect, cum se schimbă pulsul după efort și cum ne comparăm cu valorile vârstei noastre.', s: { obiecte: [ob('j', '📓', 'jurnalul meu', 312, 150, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să mă măsor, dacă mă văd în oglindă?' },
  { c: 'B', poza: 'arata', t: 'Oglinda îți arată cum arăți azi. Jurnalul îți arată cum crești de la o lună la alta și cum lucrează inima ta. Numerele arată ce ochiul nu vede.', s: { obiecte: OGLINDA } },
  { c: 'B', q: { text: 'Ce ne arată jurnalul de sănătate?', var: ['cum creștem și cum lucrează corpul', 'cine e cel mai înalt din clasă', 'ce note avem'], corect: 'cum creștem și cum lucrează corpul', bine: 'Corect! Jurnalul urmărește schimbările corpului tău, în timp.', rau: 'Jurnalul nu e o întrecere. El arată cum crești tu și cum lucrează corpul tău.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Indicatorii morfologici arată cum e construit corpul: înălțimea, greutatea, perimetrul toracic. Indicatorii funcționali arată cum lucrează organele: pulsul, respirația și capacitatea vitală.', s: { obiecte: INDICATORI } },
  { c: 'B', poza: 'arata', t: 'Înălțimea se măsoară desculț, lângă perete. Călcâiele, fesele și omoplații ating peretele, iar privirea e înainte. Un adult pune o carte pe cap, face un semn și măsoară cu ruleta.', s: { obiecte: INALTIME } },
  { c: 'B', poza: 'arata', t: 'Greutatea se măsoară dimineața, pe același cântar, în haine ușoare. Este o informație personală: o notezi împreună cu părinții și nu o compari cu a colegilor.', s: { obiecte: GREUTATE } },
  { c: 'B', poza: 'arata', t: 'Perimetrul toracic se măsoară cu centimetrul de croitorie, trecut pe sub brațe, de trei ori: în repaus, după o inspirație adâncă și după o expirație completă. Diferența dintre inspirație și expirație arată cât de elastic e pieptul.', s: { obiecte: TORACE } },
  { c: 'B', q: { text: 'Care sunt indicatori morfologici?', var: ['înălțimea și greutatea', 'pulsul și respirația', 'viteza și forța'], corect: 'înălțimea și greutatea', bine: 'Bravo! Ele arată cum e construit corpul.', rau: 'Pulsul și respirația sunt funcționali. Înălțimea și greutatea arată cum e construit corpul: sunt morfologici.' }, s: { obiecte: INDICATORI } },
  { c: 'B', poza: 'arata', t: 'Pulsul îl găsești la încheietură, pe partea degetului mare, sau pe o parte a gâtului, sub falcă, apăsând ușor. Folosești arătătorul și mijlociul. Numeri cincisprezece secunde și înmulțești cu patru, sau o jumătate de minut și înmulțești cu doi.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Respirațiile le numără un adult, privindu-ți pieptul, fără să-ți spună când începe. Capacitatea vitală e cât aer poți da afară după o inspirație adâncă. Se măsoară cu un aparat, la cabinetul medical.', s: { obiecte: cu(INDICATORI, ['f2', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Valorile de referință arată intervalul în care se află cei mai mulți copii de aceeași vârstă și de același gen. De exemplu, în repaus, la vârsta ta, inima bate cam între șaptezeci și o sută zece ori pe minut, iar respirațiile sunt cam între optsprezece și treizeci pe minut.', s: { obiecte: REFERINTA } },
  { c: 'C', poza: 'gandeste', t: 'De ce contează dacă ești fată sau băiat?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fetele și băieții cresc în ritmuri diferite. Pe la vârsta ta, multe fete încep să crească mai repede, iar băieții le ajung din urmă mai târziu. De aceea medicul folosește tabele separate.' },
  { c: 'B', q: { text: 'Ce arată valorile de referință?', var: ['intervalul celor mai mulți copii de vârsta mea', 'nota pe care o iau la sport', 'cât de bun sunt față de colegi'], corect: 'intervalul celor mai mulți copii de vârsta mea', bine: 'Corect! E un interval larg, pentru vârstă și gen, nu o notă.', rau: 'Valorile de referință nu sunt note și nici clasamente. Ele arată între ce limite se află cei mai mulți copii de aceeași vârstă și gen.' }, s: { obiecte: REFERINTA } },
  { c: 'B', poza: 'arata', t: 'Pulsul îl măsurăm în trei momente: în repaus, imediat după efort și după unul sau două minute de odihnă. La efort pulsul crește, iar în odihnă revine în câteva minute. Cu cât revine mai repede, cu atât inima e mai antrenată.', s: { obiecte: MOMENTE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să citim un exemplu. Un copil a numărat pulsul câte cincisprezece secunde: în repaus, imediat după o jumătate de minut de genuflexiuni, apoi după un minut și după două minute de odihnă.', s: { obiecte: [ob('ex', '🫀', null, 312, 70, 70)], creta: PULS_EX, cretaY: 140 } },
  { c: 'B', q: { text: 'În repaus a numărat 22 de bătăi în 15 secunde. Cât e pulsul pe un minut?', rostit: 'În repaus a numărat douăzeci și două de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', var: [88, 44, 37], corect: 88, bine: 'Bravo! Douăzeci și două ori patru fac optzeci și opt.', rau: 'Înmulțim cu patru: douăzeci și două ori patru fac optzeci și opt de bătăi pe minut.' } },
  { c: 'B', q: { text: 'Imediat după efort a numărat 32 de bătăi în 15 secunde. Cât e pulsul pe un minut?', rostit: 'Imediat după efort a numărat treizeci și două de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', var: [128, 64, 96], corect: 128, bine: 'Corect! Treizeci și două ori patru fac o sută douăzeci și opt.', rau: 'Treizeci și două ori patru: treizeci ori patru fac o sută douăzeci, plus opt, fac o sută douăzeci și opt.' } },
  { c: 'C', poza: 'gandeste', t: 'După două minute a numărat douăzeci și trei. E aproape cât în repaus!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Douăzeci și trei ori patru fac nouăzeci și doi, aproape de optzeci și opt. Pulsul a revenit repede: semn bun pentru inima lui.' },
  { c: 'B', poza: 'arata', t: 'Acum perimetrul toracic, tot un exemplu. După inspirație, șaptezeci de centimetri. După expirație, șaizeci și patru. Diferența ne arată cât se lărgește pieptul când respirăm adânc.', s: { obiecte: [ob('ct', '🎗️', null, 312, 70, 70)], creta: ['inspirație: 70 cm', 'expirație: 64 cm', 'diferența: ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Inspirație: 70 cm, expirație: 64 cm. Cât este diferența?', rostit: 'După inspirație, șaptezeci de centimetri; după expirație, șaizeci și patru. Cât este diferența?', var: ['6 cm', '134 cm', '4 cm'], corect: '6 cm', bine: 'Bravo! Șaptezeci minus șaizeci și patru fac șase centimetri.', rau: 'Scădem: șaptezeci minus șaizeci și patru fac șase centimetri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Jurnalul are și capcane. Le vedem pe rând.', s: { obiecte: CAPCANE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prima: ne comparăm cu colegii sau îi tachinăm. Fiecare copil crește în ritmul lui, iar corpul fiecăruia e treaba lui. Nu comentăm înălțimea sau greutatea altora.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: măsurăm de fiecare dată altfel, o dată cu pantofi, o dată desculț. A treia: luăm pulsul după ce ne-am odihnit deja sau cu degetul mare. După efort numărăm imediat, pentru că pulsul coboară repede.', s: { obiecte: cu(CAPCANE, ['k2', 'k3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când numeri pulsul după efort?', var: ['imediat după efort', 'după ce te-ai odihnit', 'a doua zi'], corect: 'imediat după efort', bine: 'Corect! Pulsul începe să coboare imediat ce te oprești.', rau: 'Pulsul coboară repede în odihnă. Ca să-l prinzi pe cel de după efort, numeri imediat.' } },
  { c: 'B', poza: 'arata', t: 'A patra: țin diete singur, ca să slăbesc sau să mă îngraș. Copiii au nevoie de hrană variată; doar medicul și părinții hotărăsc dacă trebuie schimbat ceva. A cincea: scriu numere inventate. Jurnalul e sincer.', s: { obiecte: cu(CAPCANE, ['k4', 'k5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg râde de înălțimea altui copil. Ce îi spui?', var: ['fiecare crește în ritmul lui', 'are dreptate', 'să-l măsoare și el'], corect: 'fiecare crește în ritmul lui', bine: 'Bravo! Nu comentăm corpul altora. Fiecare copil crește în ritmul lui.', rau: 'Corpul fiecăruia e treaba lui, iar copiii cresc în ritmuri diferite. Nu râdem de nimeni.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Iată o pagină de jurnal, cu valori date ca exemplu, măsurate în septembrie și în mai, mereu la fel.', s: { obiecte: tabel() } },
  { c: 'B', q: { text: 'Cu câți centimetri a crescut copilul din septembrie până în mai?', rostit: 'În septembrie avea o sută treizeci și șase de centimetri, în mai o sută patruzeci. Cu câți centimetri a crescut?', var: ['4 cm', '6 cm', '276 cm'], corect: '4 cm', bine: 'Corect! O sută patruzeci minus o sută treizeci și șase fac patru centimetri.', rau: 'Scădem: o sută patruzeci minus o sută treizeci și șase fac patru centimetri.' }, s: { obiecte: tabel([1]) } },
  { c: 'B', poza: 'arata', t: 'Uită-te și la puls. După efort, în mai a fost mai mic decât în septembrie, la același exercițiu. Inima lucrează mai ușor: e un semn că mișcarea de peste an l-a ajutat.', s: { obiecte: tabel([3, 4]) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul îl arăți părinților și medicului. Ei compară valorile tale cu cele de referință. Tu ai grijă de obiceiuri: mișcare în fiecare zi, somn destul, apă și hrană variată.', s: { obiecte: OBICEIURI } },
  { c: 'B', q: { text: 'Ce face un copil responsabil față de sănătatea lui?', var: ['se mișcă zilnic, doarme destul, bea apă', 'sare peste micul dejun', 'stă toată ziua la ecran'], corect: 'se mișcă zilnic, doarme destul, bea apă', bine: 'Bravo! Obiceiurile bune se văd, în timp, și în jurnal.', rau: 'Ecranele și mesele sărite nu ajută corpul. Mișcarea, somnul, apa și hrana variată ne țin sănătoși.' }, s: { obiecte: OBICEIURI } },
  { c: 'B', poza: 'bucuros', t: 'Și nu uita: dacă la efort simți amețeală, durere în piept sau inima bate prea tare, te oprești imediat și spui unui adult.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce măsurăm și cum ne comparăm.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul de sănătate', randuri: ['Morfologici: înălțimea, greutatea, perimetrul toracic.', 'Funcționali: pulsul, respirația, capacitatea vitală.', 'Măsurăm mereu la fel; pulsul după efort, imediat.', 'Pulsul crește la efort și revine în câteva minute.', 'Valorile de referință: un interval pentru vârstă și gen.', 'Mă compar cu mine; rezultatele le citește medicul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Indicatorii morfologici arată cum e construit corpul, cei funcționali cum lucrează organele. Pulsul îl numărăm cincisprezece secunde și înmulțim cu patru. Ne comparăm cu noi înșine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Perimetrul toracic este un indicator...', null, 'morfologic', ['funcțional'], 'Perimetrul toracic arată cum e construit pieptul, deci e morfologic.'),
    b('Pulsul arată...', null, 'cât de repede bate inima', ['cât de înalt sunt', 'cât de lat e pieptul'], 'Pulsul e numărul bătăilor inimii într-un minut.'),
    b('Înălțimea o măsurăm...', null, 'desculț, lângă perete', ['în pantofi', 'pe vârfuri'], 'Desculț și lipit de perete, măsurătoarea e corectă.'),
    // mediu
    e('Ai numărat 24 de bătăi în 15 secunde. Pulsul pe minut este...', 'Ai numărat douăzeci și patru de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', 96, [48, 39], 'Cincisprezece secunde sunt un sfert de minut. Douăzeci și patru ori patru fac nouăzeci și șase.'),
    e('Ai numărat 45 de bătăi într-o jumătate de minut. Pulsul pe minut este...', 'Ai numărat patruzeci și cinci de bătăi într-o jumătate de minut. Cât e pulsul pe un minut?', 90, [180, 75], 'O jumătate de minut ori doi face un minut. Patruzeci și cinci ori doi fac nouăzeci.'),
    e('Capacitatea vitală se măsoară...', null, 'cu un aparat, la cabinetul medical', ['cu centimetrul', 'cu cântarul'], 'Capacitatea vitală arată cât aer dăm afară după o inspirație adâncă.'),
    e('De ce folosește medicul tabele separate pentru fete și băieți?', null, 'cresc în ritmuri diferite', ['fetele sunt mai bune', 'băieții sunt mai buni'], 'Fetele și băieții cresc în ritmuri diferite, de aceea valorile se compară separat.'),
    // de gândire
    e('Inspirație: 68 cm, expirație: 63 cm. Diferența este...', 'După inspirație, șaizeci și opt de centimetri; după expirație, șaizeci și trei. Cât este diferența?', '5 cm', ['131 cm', '15 cm'], 'Scădem: șaizeci și opt minus șaizeci și trei.'),
    e('După efort, pulsul tău revine tot mai repede de la o lună la alta. Ce arată asta?', null, 'inima e mai antrenată', ['sunt bolnav', 'n-am făcut efort'], 'O inimă antrenată se liniștește mai repede după efort.'),
  ];
}
