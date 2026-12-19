// Educație fizică, clasa a III-a (varianta Completă): Jurnalul meu de mișcare și sănătate – pulsul la încheietură
// (jumătate de minut ori doi sau un sfert de minut ori patru), în repaus, după efort și după odihnă; respirația;
// testul vorbirii pentru efort ușor, mediu și intens; trei probe sigure de făcut acasă (genuflexiuni, echilibru lângă
// perete, flotări la perete), făcute mereu la fel; coloana Cum mă simt; obiceiurile (mișcare, somn, apă); capcanele
// (comparația cu colegii, durerea, numerele inventate). Fără cântăriri și fără comparații de înălțime sau greutate:
// jurnalul urmărește progresul la exerciții și starea copilului. Profesor: Iepu.
import { FINAL, coloanaCuv, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-jurnalul-personal-complet', baza: 'cl3-sport-jurnalul-personal', titlu: 'Jurnalul meu de sănătate', icon: '📓', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-jurnalul-personal'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SECTIUNI = coloanaCuv([['j1', '🫀 pulsul și respirația'], ['j2', '💪 exercițiile mele'], ['j3', '🙂 cum mă simt'], ['j4', '🌙 mișcare, somn, apă']], 80, { m: 23, bg: '#e0f2fe' }, 76);
const PULS = [{ k: 'inima', e: '🫀', m: 80, x: 312, y: 80 }, et('pu1', 'arătătorul și mijlociul, pe încheietură', 312, 180, '#fecdd3', 22), et('pu2', 'apăs ușor, fără degetul mare', 312, 250, '#fef9c3', 22)];
const MOMENTE = rand([['m1', '🧘', 'în repaus'], ['m2', '🏃', 'imediat după efort'], ['m3', '⏱️', 'după 2 minute de odihnă']], 150, { m: 76 });
const EFORT = coloanaCuv([['e1', 'ușor: pot să cânt'], ['e2', 'mediu: vorbesc, dar nu pot cânta'], ['e3', 'intens: spun doar câteva cuvinte']], 100, { m: 23 }, 85).map((o, i) => ({ ...o, bg: ['#bbf7d0', '#fde68a', '#fecaca'][i] }));
const PROBE = [
  { k: 'pr1', e: '🧎', m: 76, l: 'genuflexiuni în 30 s', x: 110, y: 130 },
  { k: 'pr2', e: '🦩', m: 76, l: 'echilibru lângă perete', x: 312, y: 130 },
  { k: 'pr3', e: '🧱', m: 76, l: 'flotări la perete în 30 s', x: 514, y: 130 },
];
const GRESELI = coloanaCuv([['x1', '❌ mă compar cu colegii'], ['x2', '❌ continui deși mă doare'], ['x3', '❌ sar peste încălzire'], ['x4', '❌ scriu numere inventate']], 80, { m: 22, bg: '#fee2e2' }, 74);

// pagina de jurnal: data, trei probe, pulsul în repaus și cum mă simt
const COLX = [0, 1, 2, 3, 4, 5].map((i) => 57 + i * 102);
const CAPT = ['data', 'genuflexiuni', 'echilibru', 'flotări perete', 'puls repaus', 'cum mă simt'];
const RANDURI = [
  ['1 oct', '12', '15 s', '9', '88', '😐'],
  ['1 nov', '14', '20 s', '12', '86', '🙂'],
  ['1 dec', '17', '26 s', '15', '84', '😀'],
];
const tabel = (lum) => [
  ...CAPT.map((w, i) => et(`h${i}`, w, COLX[i], 70, '#bfdbfe', 14)),
  ...RANDURI.flatMap((r, j) => r.map((w, i) => ({ ...et(`r${j}${i}`, w, COLX[i], 150 + j * 75, '#ffffff', i === 5 ? 30 : 18), ...([].concat(lum).includes(i) ? { lumina: true } : {}) }))),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Sportivii își țin un jurnal în care notează cum se antrenează și cum se simt. Azi îți faci și tu unul: urmărești pulsul, respirația, progresul la exerciții și starea ta.', s: { obiecte: [{ k: 'caiet', e: '📓', m: 120, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Jurnalul e un caiet doar al tău. Nu e o întrecere cu colegii, pentru că fiecare copil crește și învață în ritmul lui. Te compari doar cu tine, cu ce puteai face luna trecută.' },
  { c: 'C', poza: 'gandeste', t: 'Și ce scriu în jurnal? Doar numere?' },
  { c: 'B', poza: 'arata', t: 'Și numere, și cuvinte. Scrii ce poate face corpul tău la câteva exerciții și cum te simți. Pe acestea le îmbunătățești tu, prin mișcare, somn și odihnă.', s: { obiecte: SECTIUNI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pulsul ne arată cât de repede bate inima. Îl găsim la încheietura mâinii, pe partea degetului mare. Punem vârful arătătorului și al mijlociului și apăsăm ușor. Degetul mare nu-l folosim, pentru că are și el puls și ne încurcă.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Poți număra în două feluri. Numeri o jumătate de minut și dublezi. Sau numeri un sfert de minut, adică cincisprezece secunde, și înmulțești cu patru. Un adult urmărește ceasul și spune start și stop.', s: { obiecte: PULS, creta: ['30 de secunde: bătăile × 2', '15 secunde: bătăile × 4'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ai numărat 22 de bătăi în 15 secunde. Care e pulsul pe un minut?', rostit: 'Ai numărat douăzeci și două de bătăi în cincisprezece secunde. Care e pulsul pe un minut?', var: [88, 44, 66], corect: 88, bine: 'Bravo! Un minut are patru sferturi, deci douăzeci și două ori patru fac optzeci și opt.', rau: 'Cincisprezece secunde sunt un sfert de minut, deci înmulțim cu patru: douăzeci și două ori patru fac optzeci și opt.' } },
  { c: 'B', poza: 'arata', t: 'Pulsul îl măsurăm în trei momente. În repaus, după câteva minute fără mișcare. Imediat după un efort scurt. Și după două minute de odihnă, ca să vedem cât de repede se liniștește inima.', s: { obiecte: MOMENTE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'În repaus, la vârsta ta, inima bate cam între șaptezeci și o sută zece ori pe minut. După efort, pulsul crește mult. Cu cât coboară mai repede înapoi, cu atât inima e mai antrenată.', s: { obiecte: [et('n1', 'în repaus: cam 70–110 pe minut', 312, 110, '#bbf7d0', 24), et('n2', 'după efort: crește mult', 312, 190, '#fecdd3', 24), et('n3', 'după odihnă: coboară înapoi', 312, 270, '#e0f2fe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Respirațiile le numără un adult, privindu-ți pieptul, fără să-ți spună când începe. O inspirație și o expirație fac o respirație. În repaus, la vârsta ta, sunt cam între optsprezece și treizeci pe minut.', s: { obiecte: [{ k: 'resp', e: '😮‍💨', m: 90, x: 312, y: 110 }, et('re1', 'inspir + expir = o respirație', 312, 230, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Mai e un semn simplu, testul vorbirii. La efort ușor poți să cânți. La efort mediu poți vorbi, dar nu poți cânta. La efort intens spui doar câteva cuvinte, apoi trebuie să respiri.', s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'Alergi de câteva minute și poți vorbi cu colegul, dar nu poți cânta. Ce efort faci?', var: ['mediu', 'ușor', 'intens'], corect: 'mediu', bine: 'Corect! Efortul mediu e cel mai potrivit pentru o alergare lungă.', rau: 'Dacă poți vorbi, dar nu poți cânta, efortul e mediu. La efort ușor ai putea cânta.' }, s: { obiecte: cu(EFORT, 'e2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alegem probele jurnalului: trei exerciții simple, fără aparate, făcute după încălzire și cu un adult de față. Genuflexiuni în jumătate de minut, echilibru pe un picior lângă perete și flotări cu palmele pe perete.', s: { obiecte: PROBE } },
  { c: 'B', poza: 'arata', t: 'La genuflexiune, picioarele stau depărtate cât umerii, iar spatele rămâne drept. Coborâm ca și cum ne-am așeza pe un scaun, cu genunchii spre vârfurile picioarelor. Călcâiele rămân pe podea.', s: { obiecte: cu(PROBE, 'pr1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La echilibru stai lângă un perete, cu o mână aproape de el, ca să te poți sprijini oricând. Ridici un genunchi și numeri secundele până pui piciorul jos. Apoi încerci și pe celălalt picior.', s: { obiecte: cu(PROBE, 'pr2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La flotările la perete stai la un pas de el, cu palmele pe perete, în dreptul umerilor. Corpul rămâne drept ca o scândură, iar coatele se îndoaie și se întind. Numeri câte faci în jumătate de minut.', s: { obiecte: cu(PROBE, 'pr3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am încercat genuflexiunile! Am coborât foarte repede, cu spatele aplecat, și am făcut douăzeci și cinci.' },
  { c: 'B', poza: 'arata', t: 'Bravo că ai încercat! Dar în jurnal intră doar genuflexiunile corecte. Coboară mai încet, cu spatele drept și călcâiele pe podea. Poate vor fi mai puține azi, dar vor fi adevărate.', s: { obiecte: cu(PROBE, 'pr1', { lumina: true, l: 'încet, spatele drept' }) } },
  { c: 'B', q: { text: 'Ce notezi în jurnal la proba de genuflexiuni?', var: ['doar cele corecte', 'toate, oricum', 'cele mai rapide'], corect: 'doar cele corecte', bine: 'Corect! Mișcarea corectă te întărește și nu te rănește. Numărul corect arată progresul adevărat.', rau: 'Numărăm doar genuflexiunile făcute corect, cu spatele drept și călcâiele pe podea.' } },
  { c: 'B', poza: 'arata', t: 'Ca să poți compara de la o lună la alta, faci probele mereu la fel: după încălzire, cam la aceeași oră, cu același adult care numără. Altfel nu știi dacă ai progresat sau s-au schimbat doar condițiile.', s: { obiecte: [], creta: ['mereu la fel:', 'după încălzire', 'la aceeași oră', 'același adult numără'], cretaY: 110 } },
  { c: 'B', q: { text: 'De ce facem probele mereu în același fel?', var: ['ca să comparăm corect', 'ca să terminăm repede', 'ca să câștigăm'], corect: 'ca să comparăm corect', bine: 'Bravo! Dacă se schimbă doar condițiile, numerele nu mai spun adevărul despre progres.', rau: 'Facem probele la fel ca să comparăm corect: progresul trebuie să vină din exercițiu, nu din alte condiții.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Și jurnalul are capcanele lui. Să le vedem una câte una.', s: { obiecte: GRESELI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă la o probă simți durere, amețeală sau ți se taie respirația, te oprești imediat și îi spui adultului. Notezi ce s-a întâmplat și nu repeți proba până nu ai voie. Un număr mai mare nu merită o durere.', s: { obiecte: cu(GRESELI, ['x2', 'x3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La flotările la perete simți amețeală. Ce faci?', var: ['mă opresc și spun', 'mai fac câteva', 'mă grăbesc'], corect: 'mă opresc și spun', bine: 'Corect! Amețeala e un semnal al corpului. Ne oprim, ne așezăm și spunem unui adult.', rau: 'La amețeală ne oprim imediat și spunem unui adult. Nu continuăm proba.' } },
  { c: 'B', poza: 'arata', t: 'Jurnalul e sincer. Scrii exact ce ai făcut, chiar dacă azi a ieșit mai puțin. Uneori ai dormit prost sau ai răceală, iar numărul scade. E normal, iar jurnalul te ajută să înțelegi de ce.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg a făcut mai multe genuflexiuni decât tine. Ce înseamnă pentru jurnalul tău?', var: ['mă compar cu mine', 'am pierdut', 'renunț la jurnal'], corect: 'mă compar cu mine', bine: 'Bravo! Jurnalul tău urmărește doar progresul tău, de la o lună la alta.', rau: 'În jurnal ne comparăm doar cu noi înșine. Fiecare copil progresează în ritmul lui.' }, s: { obiecte: cu(GRESELI, 'x1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Uite o pagină de jurnal, completată la începutul fiecărei luni. Pe fiecare rând sunt data, cele trei probe, pulsul în repaus și o față care arată cum s-a simțit copilul în ziua aceea.', s: { obiecte: tabel([]) } },
  { c: 'B', poza: 'arata', t: 'Coloana cum mă simt e la fel de importantă ca numerele. Alegi o față, iar dedesubt poți scrie o propoziție: Azi am dormit bine și am avut chef de mișcare. Așa vezi ce te ajută să te simți bine.', s: { obiecte: tabel(5) } },
  { c: 'B', q: { text: 'Cu câte genuflexiuni a progresat copilul din octombrie până în decembrie?', rostit: 'Din octombrie până în decembrie, genuflexiunile au crescut de la douăsprezece la șaptesprezece. Cu câte a progresat copilul?', var: [5, 3, 17], corect: 5, bine: 'Corect! Șaptesprezece minus douăsprezece fac cinci genuflexiuni în plus.', rau: 'Citim coloana genuflexiunilor: douăsprezece, apoi șaptesprezece. Diferența este cinci.' }, s: { obiecte: tabel(1) } },
  { c: 'B', q: { text: 'La echilibru: 15 secunde în octombrie, 26 de secunde în decembrie. Cu câte secunde mai mult?', rostit: 'La echilibru, cincisprezece secunde în octombrie și douăzeci și șase de secunde în decembrie. Cu câte secunde mai mult?', var: [11, 9, 41], corect: 11, bine: 'Bravo! Douăzeci și șase minus cincisprezece fac unsprezece secunde.', rau: 'Facem diferența: douăzeci și șase minus cincisprezece fac unsprezece secunde.' }, s: { obiecte: tabel(2) } },
  { c: 'B', poza: 'arata', t: 'Pe ultima pagină a săptămânii notezi și obiceiurile: minutele de mișcare, orele de somn și paharele de apă. Copiii au nevoie de cel puțin o oră de mișcare pe zi și de nouă până la douăsprezece ore de somn.', s: { obiecte: rand([['o1', '🏃', 'o oră de mișcare pe zi'], ['o2', '🌙', '9–12 ore de somn'], ['o3', '💧', 'apă, nu suc']], 150, { m: 76 }) } },
  { c: 'B', q: { text: 'Luni: 20 de minute de mers pe jos și 40 de minute de joacă afară. Câte minute de mișcare?', rostit: 'Luni ai mers pe jos douăzeci de minute și te-ai jucat afară patruzeci de minute. Câte minute de mișcare ai adunat?', var: [60, 40, 20], corect: 60, bine: 'Corect! Douăzeci plus patruzeci fac șaizeci de minute, adică o oră întreagă.', rau: 'Adunăm: douăzeci plus patruzeci fac șaizeci de minute, adică o oră.' } },
  { c: 'B', poza: 'bucuros', t: 'Jurnalul îl arăți părinților și, dacă vrei, profesorului de sport. Nu-l arăți ca să te lauzi sau să te compari. E povestea progresului tău, scrisă chiar de tine.', s: { obiecte: [{ k: 'caiet', e: '📓', m: 120, x: 312, y: 160, l: 'povestea progresului meu' }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ții jurnalul de mișcare și sănătate.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul meu de sănătate', randuri: ['Pulsul: două degete pe încheietură, număr și înmulțesc', 'Îl măsor în repaus, după efort și după odihnă', 'Probele: mereu la fel, număr doar mișcările corecte', 'Notez cum mă simt, mișcarea, somnul și apa', 'Mă compar doar cu mine; la durere sau amețeală mă opresc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pulsul îl luăm cu arătătorul și mijlociul, numărăm și înmulțim. Probele le facem mereu la fel și numărăm doar mișcările corecte. În jurnal ne comparăm doar cu noi înșine, iar la durere sau amețeală ne oprim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pulsul îl găsim la încheietură, pe partea...', null, 'degetului mare', ['degetului mic', 'cotului'], 'Pulsul se simte la încheietura mâinii, pe partea degetului mare.'),
    b('O respirație înseamnă...', null, 'inspirație și expirație', ['doar o inspirație', 'un minut'], 'O inspirație și o expirație, împreună, fac o respirație.'),
    b('În jurnal mă compar cu...', null, 'mine', ['colegii', 'frații'], 'Jurnalul urmărește progresul tău. Fiecare copil are ritmul lui.'),
    // mediu
    e('Ai numărat 21 de bătăi în 15 secunde. Pulsul pe minut este...', 'Ai numărat douăzeci și una de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', 84, [42, 63], 'Cincisprezece secunde sunt un sfert de minut. Douăzeci și unu ori patru fac optzeci și patru.'),
    e('Pot vorbi, dar nu pot cânta. Efortul este...', null, 'mediu', ['ușor', 'intens'], 'La efort ușor poți cânta, la efort mediu doar vorbești, la efort intens spui câteva cuvinte.'),
    e('La o probă simt amețeală. Eu...', null, 'mă opresc și spun', ['continui', 'mă grăbesc'], 'La durere sau amețeală ne oprim imediat și spunem unui adult.'),
    // de gândire
    e('📓 Flotări la perete: 9 în octombrie, 15 în decembrie. Progresul este de...', 'Flotări la perete: nouă în octombrie, cincisprezece în decembrie. Cu câte flotări a crescut numărul?', 6, [24, 5], 'Facem diferența: cincisprezece minus nouă fac șase flotări.'),
    e('Ai dormit prost și azi ai făcut mai puține genuflexiuni. În jurnal scrii...', null, 'numărul adevărat', ['un număr mai mare', 'nimic'], 'Jurnalul e sincer. Numărul adevărat te ajută să înțelegi ce s-a întâmplat.'),
  ];
}
