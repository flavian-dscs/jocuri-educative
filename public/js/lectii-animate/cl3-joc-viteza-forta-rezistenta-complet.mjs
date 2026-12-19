// Joc și mișcare, clasa a III-a (varianta Completă): jocuri pentru viteză, forță și rezistență – viteza de deplasare,
// și în relație cu un partener (jocul original Umbra); forța dinamică a trunchiului: ridicările de trunchi pentru
// abdomen și Bărcuța pentru spate, cu expirația la efort; rezistența generală (efort moderat, timp îndelungat, proba
// vorbirii); pulsul numărat cincisprezece secunde și înmulțit cu patru (calcul în repaus și după joc); jocurile
// tradiționale Năvodul și Leapșa pe ghemuite (cu o regulă de clasă), fără eliminare; capcane (viteza fără încălzire,
// pornirea prea tare, respirația ținută, colegul tras de haine, efortul continuat la amețeală); aplicăm: planul unei
// ore de joc pentru inimă și plămâni (calcul) și progresul comparat doar cu noi înșine. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-viteza-forta-rezistenta-complet', baza: 'cl3-joc-viteza-forta-rezistenta', titlu: 'Viteză, forță, rezistență: Uliul și porumbeii', icon: '🦅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-viteza-forta-rezistenta'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CALITATI = rand([['v', '⚡', 'viteză'], ['f', '💪', 'forță'], ['r', '🔋', 'rezistență']], 170, { m: 100 });
const ABDOMEN = [
  et('a0', 'Ridicări de trunchi', 312, 60, '#bbf7d0', 26),
  ...coloanaCuv([['a1', 'Culcat pe spate, pe saltea'], ['a2', 'Genunchii îndoiți, tălpile jos'], ['a3', 'Ridic încet umerii'], ['a4', 'Cobor încet']], 130, { m: 22, bg: '#f0fdf4' }, 62),
];
const BARCUTA = [
  et('b0', 'Bărcuța', 312, 60, '#bfdbfe', 26),
  { k: 'barca', e: '🛶', m: 90, x: 312, y: 160 },
  ...coloanaCuv([['b1', 'Culcat pe burtă'], ['b2', 'Ridic puțin brațele și picioarele'], ['b3', 'Țin două-trei secunde, cobor']], 240, { m: 22, bg: '#eff6ff' }, 56),
];
const NAVOD = [
  { k: 'n1', e: '🧒', m: 54, x: 270, y: 200 },
  { k: 'n2', e: '👧', m: 54, x: 330, y: 200 },
  { k: 'plasa', w: '🤝', m: 30, x: 300, y: 160 },
  ...[[90, 90], [520, 100], [150, 320], [480, 300], [560, 210], [80, 220]].map(([x, y], i) => ({ k: `p${i}`, e: '🐟', m: 40, x, y })),
];
const LEAPSA = [
  { k: 'lp', e: '🏃', m: 80, x: 200, y: 190, l: 'leapșa' },
  { k: 'gh', e: '🧎', m: 70, x: 330, y: 210, l: 'ghemuit: nu poate fi atins' },
  { k: 'fu', e: '🏃', m: 60, x: 500, y: 150 },
  et('lim', 'Regula clasei: cel mult de 3 ori pe tură', 312, 340, '#fef3c7', 20),
];
const PULS = [
  { k: 'inima', e: '❤️', m: 80, x: 120, y: 300 },
  { k: 'mana', e: '✌️', m: 70, x: 312, y: 300, l: 'două degete la încheietură' },
  { k: 'ceas', e: '⏱️', m: 70, x: 504, y: 300, l: '15 secunde' },
];
const UMBRA = [
  { k: 'u1', e: '🏃', m: 90, x: 250, y: 190, l: 'conduce' },
  { k: 'u2', e: '🏃', m: 70, x: 380, y: 220, l: 'umbra' },
  et('ur', 'La fluier, schimbăm rolurile', 312, 340, '#e0f2fe', 22),
];
const GRESELI = coloanaCuv([['x1', '❌ pornesc în viteză fără încălzire'], ['x2', '❌ alerg cu toată viteza de la început'], ['x3', '❌ îmi țin respirația la efort'], ['x4', '❌ trag colegul de haine'], ['x5', '❌ continui deși amețesc']], 70, { m: 22, bg: '#fee2e2' }, 66);
const PLAN = coloanaCuv([['o1', 'Încălzire: 5 minute'], ['o2', 'Umbra, Uliul și porumbeii, Năvodul: câte 8 minute'], ['o3', 'Două pauze cu apă: câte 2 minute'], ['o4', 'Revenire, mers liniștit: 5 minute']], 70, { m: 22, bg: '#f1f5f9' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja Uliul și porumbeii și ce face inima la efort. Azi învățăm două jocuri vechi, Năvodul și Leapșa pe ghemuite, întărim abdomenul și spatele și numărăm pulsul ca niște antrenori.', s: { obiecte: CALITATI } },
  { c: 'C', poza: 'gandeste', t: 'Pulsul îl știu: îl simt la încheietura mâinii!' },
  { c: 'B', poza: 'arata', t: 'Exact, iar azi îl și numărăm. Dar înainte de orice joc de viteză ne încălzim: mers, alergare ușoară și rotiri ale încheieturilor. Mușchii încălziți se mișcă repede fără să se rănească.' },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza de deplasare înseamnă să parcurgem o distanță într-un timp cât mai scurt. În joc o folosim și față de un partener: fugim de el, îl ajungem din urmă sau ținem pasul cu el.', s: { obiecte: cu(CALITATI, 'v', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța dinamică este forța pe care o folosim în mișcare. Mușchii trunchiului, adică ai abdomenului și ai spatelui, țin corpul drept când alergăm, sărim sau împingem, ca la Nu te lăsa, frate!, jocul nostru în perechi.', s: { obiecte: cu(CALITATI, 'f', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru abdomen facem ridicări de trunchi pe saltea. Stăm culcați pe spate, cu genunchii îndoiți și tălpile pe podea. Ne ridicăm încet umerii, privind spre genunchi, apoi coborâm încet. Mâinile nu trag de ceafă.', s: { obiecte: ABDOMEN } },
  { c: 'B', poza: 'arata', t: 'Pentru spate facem Bărcuța. Stăm culcați pe burtă, ridicăm puțin brațele și picioarele, ținem două-trei secunde și coborâm. Fără smucituri și fără să ne arcuim prea mult.', s: { obiecte: BARCUTA } },
  { c: 'B', q: { text: 'La ridicările de trunchi, cum stau genunchii?', var: ['îndoiți', 'întinși', 'ridicați la piept'], corect: 'îndoiți', bine: 'Corect! Cu genunchii îndoiți și tălpile pe podea, lucrează abdomenul, iar spatele e ferit.', rau: 'Genunchii stau îndoiți, cu tălpile pe podea. Așa lucrează abdomenul, nu spatele.' } },
  { c: 'B', poza: 'arata', t: 'Rezistența generală înseamnă un efort moderat, făcut timp îndelungat. Proba vorbirii ne ajută: dacă putem spune o propoziție scurtă în timp ce alergăm, ritmul e potrivit.', s: { obiecte: cu(CALITATI, 'r', { lumina: true }) } },
  { c: 'B', q: { text: 'Alergi și nu mai poți spune nici două cuvinte. Ce faci?', var: ['încetinesc', 'grăbesc pasul', 'mă opresc brusc'], corect: 'încetinesc', bine: 'Bravo! Încetinești până poți vorbi din nou. Oprirea bruscă nu e bună după efort.', rau: 'Dacă nu mai putem vorbi, ritmul e prea mare. Încetinim, fără să ne oprim brusc.' } },
  { c: 'B', poza: 'arata', t: 'Năvodul este un joc vechi. Doi copii se țin de mână și formează năvodul. Ceilalți sunt peștii și aleargă liber pe teren. Năvodul încearcă să încercuiască un pește, fără să-și desprindă mâinile.', s: { obiecte: NAVOD } },
  { c: 'B', poza: 'arata', t: 'Peștele prins se prinde de mână în năvod, care crește tot mai mult. Peștii nu au voie să rupă năvodul. Jocul se termină când toți peștii au fost prinși, iar de obicei ultimul pește prins pornește năvodul următor.', s: { obiecte: cu(NAVOD, 'p0', { x: 210, y: 200, e: '🧒' }) } },
  { c: 'B', q: { text: 'La Năvodul, ce face peștele prins?', var: ['intră în năvod', 'iese din joc', 'devine arbitru'], corect: 'intră în năvod', bine: 'Corect! Nimeni nu iese din joc: năvodul doar crește.', rau: 'Peștele prins nu iese din joc. Se prinde de mână în năvod și îl ajută.' } },
  { c: 'B', poza: 'arata', t: 'La Leapșa pe ghemuite, un copil este leapșa și încearcă să-i atingă pe ceilalți. Cine se ghemuiește la timp nu poate fi atins. Copilul atins devine el leapșa.', s: { obiecte: LEAPSA } },
  { c: 'B', poza: 'arata', t: 'Regula noastră de clasă: te poți ghemui de cel mult trei ori într-o tură și te ridici imediat ce leapșa s-a îndepărtat. Altfel toți ar sta jos, iar jocul n-ar mai lucra nici pentru inimă, nici pentru plămâni.', s: { obiecte: cu(LEAPSA, 'lim', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce te apără la Leapșa pe ghemuite?', var: ['mă ghemuiesc', 'mă ascund', 'închid ochii'], corect: 'mă ghemuiesc', bine: 'Corect! Ghemuit, nu poți fi atins, dar doar de câteva ori pe tură.', rau: 'La Leapșa pe ghemuite ne apără ghemuirea, făcută la timp și de puține ori.' } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm pulsul. Punem două degete la încheietură, sub degetul mare, și numărăm bătăile cât timp profesorul măsoară cincisprezece secunde. Ilinca a numărat douăzeci și două de bătăi, în repaus. Încearcă tu: câte bătăi face inima ei într-un minut?', s: { obiecte: PULS, creta: ['Un minut = 4 × 15 secunde', 'Repaus: 22 de bătăi în 15 secunde', '22 × 4 = ?'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Un minut are de patru ori câte cincisprezece secunde. Douăzeci și două ori patru fac optzeci și opt de bătăi pe minut!', s: { obiecte: PULS, creta: ['Un minut = 4 × 15 secunde', 'Repaus: 22 × 4 = 88 de bătăi pe minut'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Bravo! După Năvodul, Ilinca a numărat din nou: treizeci și cinci de bătăi în cincisprezece secunde.', s: { obiecte: PULS, creta: ['Repaus: 22 × 4 = 88 de bătăi pe minut', 'După joc: 35 × 4 = ?'], cretaY: 80 } },
  { c: 'B', q: { text: 'Câte bătăi pe minut are Ilinca după joc?', rostit: 'Treizeci și cinci de bătăi în cincisprezece secunde. Câte bătăi pe minut are Ilinca după joc?', var: [140, 120, 88], corect: 140, bine: 'Corect! Treizeci și cinci ori patru fac o sută patruzeci. Inima a lucrat mult mai repede pentru mușchi.', rau: 'Înmulțim cu patru: treizeci și cinci ori patru fac o sută patruzeci de bătăi pe minut.' } },
  { c: 'B', poza: 'arata', t: 'După câteva minute de mers liniștit, pulsul Ilincăi coboară din nou, aproape de cel din repaus. Fiecare inimă are ritmul ei, așa că ne comparăm pulsul doar cu al nostru, nu cu al colegilor.', s: { obiecte: PULS, creta: ['Repaus: 88', 'După joc: 140', 'După mers liniștit: aproape de 88'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Acum un joc inventat de noi, Umbra, pentru viteza cu un partener. Unul aleargă și schimbă direcția, iar umbra încearcă să rămână la un pas în spatele lui. La fluier, schimbăm rolurile.', s: { obiecte: UMBRA, creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'La Umbra privim tot timpul partenerul și reacționăm la mișcările lui. Cel care conduce nu face opriri bruște ca să-l păcălească pe celălalt, iar umbra nu îl atinge și nu îl împinge. Jucăm împreună, nu unul împotriva celuilalt.', s: { obiecte: cu(UMBRA, ['u1', 'u2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce antrenează jocul Umbra?', var: ['viteza cu partenerul', 'forța brațelor', 'echilibrul pe un picior'], corect: 'viteza cu partenerul', bine: 'Corect! Ne deplasăm repede, în funcție de mișcările partenerului.', rau: 'Umbra antrenează viteza de deplasare în relație cu un partener: fugim după mișcările lui.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: pornim în viteză fără încălzire. A doua: la jocurile lungi, alergăm cu toată viteza de la început și obosim după un minut. Rezistența cere un ritm pe care îl putem ține.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne ținem respirația la ridicările de trunchi. Expirăm când urcăm, adică la partea grea, și inspirăm când coborâm.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'La ridicarea de trunchi, când expirăm?', var: ['când urcăm', 'când coborâm', 'niciodată'], corect: 'când urcăm', bine: 'Corect! Expirăm la partea grea, când urcăm, și nu ne ținem respirația.', rau: 'Expirăm când urcăm, la partea grea, și inspirăm când coborâm.' } },
  { c: 'B', poza: 'arata', t: 'A patra e de fair-play: la Năvodul sau la leapșă tragem colegul de haine sau îl împingem. Atingem doar ușor, cu palma, pe umăr sau pe spate. Iar cine a fost atins recunoaște cinstit.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Leapșa te-a atins, dar nimeni n-a văzut. Ce faci?', var: ['recunosc', 'tac', 'fug mai repede'], corect: 'recunosc', bine: 'Bravo! Asta e fair-play. Un joc e frumos doar dacă e cinstit.', rau: 'Recunoaștem cinstit că am fost atinși. Fără cinste, jocul nu mai are farmec pentru nimeni.' } },
  { c: 'B', poza: 'arata', t: 'Ultima: continuăm deși amețim, ne doare pieptul sau nu ne mai ajunge aerul. Ne oprim imediat și îi spunem profesorului. Între jocuri bem câteva guri de apă.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să planificăm o oră de joc pentru inimă și plămâni. Cinci minute de încălzire, trei jocuri de câte opt minute, două pauze de câte două minute și cinci minute de revenire. Câte minute ne mișcăm în total?', s: { obiecte: PLAN, creta: ['5 + 3 × 8 + 2 × 2 + 5 = ?'], cretaY: 340 } },
  { c: 'C', poza: 'gandeste', t: 'Trei ori opt fac douăzeci și patru, iar două ori doi fac patru. Cinci plus douăzeci și patru plus patru plus cinci fac treizeci și opt de minute!', s: { obiecte: PLAN, creta: ['5 + 24 + 4 + 5 = 38 de minute'], cretaY: 340 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Restul orei îl folosim ca să ne aliniem, să explicăm jocurile și să formăm echipele prin numărare. La final ne strângem mâna și ne spunem un lucru bun: Ai fugit frumos! Ne-ai prins cinstit!', s: { obiecte: [{ k: 'mana', e: '🤝', m: 120, x: 312, y: 170 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi respirația liniștită, stând drept lângă un perete. Inspiri pe nas cât numeri în gând până la patru și expiri pe gură tot cât patru. Repetă de cinci ori.' },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte calitățile pe care le antrenăm și regulile jocului cinstit.', s: { obiecte: [], card: { titlu: '⭐ Viteză, forță, rezistență', randuri: ['Viteza: drum scurt în timp scurt, și față de un partener', 'Forța trunchiului: abdomen și spate, fără smucituri', 'Rezistența: efort moderat, timp îndelungat', 'Pulsul: bătăile din cincisprezece secunde, ori patru', 'Atingem ușor, recunoaștem cinstit, ne oprim la durere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Viteza înseamnă drum scurt în timp scurt, forța trunchiului o lucrăm cu abdomenul și spatele, iar rezistența cere efort moderat, timp îndelungat. La efort pulsul crește. La Năvodul peștele prins intră în năvod, iar la Leapșa pe ghemuite ne apără ghemuirea. Dacă amețim, ne oprim și anunțăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La efort, pulsul...', null, 'crește', ['scade', 'dispare']),
    b('La Năvodul, peștele prins...', null, 'intră în năvod', ['iese din joc', 'se ascunde']),
    b('Dacă amețesc în timpul jocului...', null, 'mă opresc și anunț', ['alerg mai repede', 'nu spun nimic']),
    // mediu
    e('La Leapșa pe ghemuite nu poți fi atins când ești...', null, 'ghemuit', ['în picioare', 'în alergare'], 'Cine se ghemuiește la timp nu poate fi atins, dar se ridică imediat ce leapșa s-a îndepărtat.'),
    e('La ridicarea de trunchi expirăm când...', null, 'urcăm', ['coborâm', 'stăm pe loc'], 'Expirăm la partea grea, când urcăm, și inspirăm când coborâm.'),
    e('Rezistența generală înseamnă efort moderat...', null, 'timp îndelungat', ['câteva secunde', 'doar la start'], 'Rezistența generală ne ajută să ne mișcăm mult timp, într-un ritm pe care îl putem ține.'),
    // de gândire
    e('Ai numărat 20 de bătăi în 15 secunde. Câte bătăi are inima ta într-un minut?', 'Ai numărat douăzeci de bătăi în cincisprezece secunde. Câte bătăi are inima ta într-un minut?', 80, [60, 35], 'Un minut are de patru ori câte cincisprezece secunde. Douăzeci ori patru fac optzeci.'),
    e('Încălzire 5 minute, 2 jocuri de câte 10 minute, revenire 5 minute. Câte minute în total?', 'Încălzire cinci minute, două jocuri de câte zece minute, revenire cinci minute. Câte minute în total?', 30, [25, 20], 'Două ori zece fac douăzeci. Cinci plus douăzeci plus cinci fac treizeci de minute.'),
  ];
}
