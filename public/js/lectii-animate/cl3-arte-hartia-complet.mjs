// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): hârtia în patru tehnici – felurile de hârtie
// și foarfeca cu vârf rotunjit; origami (ori = a îndoi, kami = hârtie), pătratul scos dintr-o foaie dreptunghiulară,
// semnele schemei (vale, munte, îndoim, îndoim și desfacem, întoarcem foaia), pliul; tangramul (cele șapte piese,
// două triunghiuri mici = pătratul = triunghiul mijlociu = paralelogramul); quilling (rola strânsă și rola liberă);
// colajul (coller = a lipi; aproape și departe); paharul de origami citit după schemă; capcane (hârtia groasă,
// paralelogramul întors pe dos, prea mult lipici); aplicăm în tabloul „Marea de hârtie”. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-hartia-complet', baza: 'cl3-arte-hartia', titlu: 'Hârtia: origami, tangram, quilling și colaj', icon: '🌷', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-origami-tangram-quilling'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const HARTII = rand([['h1', '📄', 'hârtie de origami'], ['h2', '📦', 'carton'], ['h3', '🎀', 'hârtie creponată'], ['h4', '📰', 'hârtie de ziar']], 150, { m: 80 });
const FOARFECA = [
  { k: 'foarf', e: '✂️', l: 'foarfecă cu vârf rotunjit', x: 312, y: 100, m: 100 },
  ...coloanaCuv([['f1', 'tai cu degetele departe de lamă'], ['f2', 'o dau închisă, cu mânerul înainte']], 250, { m: 21, bg: '#dcfce7' }, 62),
];
const ORIGAMI = [
  { k: 'ori', w: 'ORI = a îndoi', box: true, bg: '#fde68a', m: 30, x: 312, y: 100 },
  { k: 'kami', w: 'KAMI = hârtie', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 190 },
  { k: 'jp', w: 'un cuvânt japonez', m: 22, x: 312, y: 290, c: '#fde68a' },
];
const PATRAT = coloanaCuv([
  ['pt1', '1. Duc colțul de sus pe latura de jos'],
  ['pt2', '2. Se formează un triunghi'],
  ['pt3', '3. Tai fâșia care rămâne'],
  ['pt4', '4. Desfac: am un pătrat!'],
], 80, { m: 22 }, 72);
const SEMNE = coloanaCuv([
  ['s1', '- - - - - - -   vale'],
  ['s2', '-·-·-·-·-·-   munte'],
  ['s3', '➜   îndoim încoace'],
  ['s4', '⇄   îndoim și desfacem'],
  ['s5', '↻   întoarcem foaia'],
], 60, { m: 22 }, 68);
const TANGRAM = [
  { k: 'tg', w: 'Tangramul: 7 piese', box: true, bg: '#fde68a', m: 26, x: 312, y: 45 },
  ...coloanaCuv([['tp1', '🔺 2 triunghiuri mari'], ['tp2', '🔺 1 triunghi mijlociu'], ['tp3', '🔺 2 triunghiuri mici'], ['tp4', '🟧 1 pătrat'], ['tp5', '▱ 1 paralelogram']], 115, { m: 22 }, 60),
];
const EGAL = [
  { k: 'tg', w: '2 triunghiuri mici acoperă exact:', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  ...coloanaCuv([['eq1', 'pătratul'], ['eq2', 'triunghiul mijlociu'], ['eq3', 'paralelogramul']], 150, { m: 24, bg: '#dcfce7' }, 75),
];
const QUILL = rand([['rs', '🍥', 'rola strânsă'], ['rl', '🌀', 'rola liberă'], ['pic', '💧', 'picătura'], ['och', '🍃', 'ochiul']], 150, { m: 80 });
const PLANURI = [
  { k: 'col', w: 'COLAJ, din franceză: coller = a lipi', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  { k: 'munte', e: '⛰️', l: 'departe: mic și sus', x: 170, y: 140, m: 60 },
  { k: 'casa', e: '🏠', l: 'aproape: mare și jos', x: 400, y: 250, m: 140 },
];
const PAHAR = coloanaCuv([
  ['ph1', '1. Pătratul îndoit pe diagonală, vârful sus'],
  ['ph2', '2. Colțul stâng, dus pe latura dreaptă'],
  ['ph3', '3. Colțul drept, dus pe latura stângă'],
  ['ph4', '4. Clapetele de sus: una în față, una în spate'],
], 70, { m: 20 }, 72);
const MAREA = rand([['cer', '☁️', 'cer: hârtie ruptă'], ['barca', '⛵', 'bărcuță: origami'], ['soare', '☀️', 'soare: quilling'], ['peste', '🐟', 'pește: tangram']], 150, { m: 80 });
const ORDINE = coloanaCuv([['o1', '1. Schița cu creionul'], ['o2', '2. Fundalul: cer, mare, nisip'], ['o3', '3. Formele mari'], ['o4', '4. Detaliile mici']], 80, { m: 22 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja să îndoi, să rulezi și să lipești hârtia. Azi lucrăm pe larg, ca niște meșteri: origami, tangram, quilling și colaj.' },
  { c: 'B', poza: 'arata', t: 'Hârtia se face din fibre de lemn, presate în foi subțiri. Dar nu orice hârtie e la fel. Hârtia de origami e subțire, cartonul e tare, iar hârtia creponată se întinde.', s: { obiecte: HARTII } },
  { c: 'C', poza: 'gandeste', t: 'Și contează ce hârtie aleg pentru o lucrare?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte mult! Pentru origami ne trebuie o hârtie subțire, care păstrează îndoitura. Pentru colaj, cartonul e un suport bun, pentru că nu se îndoaie sub lipici.', s: { obiecte: cu(HARTII, ['h1', 'h2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța mai întâi. Folosim o foarfecă cu vârf rotunjit și tăiem ținând degetele departe de lamă. Când o dăm unui coleg, o dăm închisă, cu mânerul înainte.', s: { obiecte: FOARFECA } },
  { c: 'B', q: { text: 'Cum îi dăm foarfeca unui coleg?', var: ['închisă, cu mânerul înainte', 'deschisă, cu vârful înainte', 'o aruncăm pe bancă'], corect: 'închisă, cu mânerul înainte', bine: 'Corect! Așa colegul o prinde de mâner și lama nu rănește pe nimeni.', rau: 'Foarfeca o dăm închisă, cu mânerul înainte. Vârful și lamele stau spre noi, nu spre coleg.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Origami este un cuvânt japonez. Ori înseamnă a îndoi, iar kami înseamnă hârtie. Deci origami este arta de a îndoi hârtia, de cele mai multe ori fără foarfecă și fără lipici.', s: { obiecte: ORIGAMI } },
  { c: 'B', poza: 'arata', t: 'Aproape orice model pornește de la un pătrat. Dacă ai doar o foaie dreptunghiulară, o așezi culcată, duci colțul de sus din stânga pe latura de jos și tai fâșia care rămâne. Când desfaci, ai un pătrat perfect.', s: { obiecte: PATRAT } },
  { c: 'B', poza: 'arata', t: 'Schema folosește semne. Liniuțele arată îndoitura vale, iar liniuțele cu puncte arată îndoitura munte. Săgeata simplă arată încotro îndoim. Săgeata care se duce și se întoarce cere să îndoim și să desfacem. Săgeata în buclă ne spune să întoarcem foaia.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Pe schemă vezi o săgeată care se duce și se întoarce. Ce faci?', var: ['îndoim și desfacem', 'întoarcem foaia', 'tăiem foaia'], corect: 'îndoim și desfacem', bine: 'Bravo! Îndoim, apoi desfacem. Pe hârtie rămâne o urmă care ne ajută mai târziu.', rau: 'Săgeata dus-întors înseamnă îndoim și desfacem. Săgeata în buclă înseamnă că întoarcem foaia.' }, s: { obiecte: cu(SEMNE, 's4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Urma lăsată de o îndoitură se numește pliu. Potrivim colțurile exact, apoi netezim pliul cu unghia. Un pliu precis face un model frumos.' },
  { c: 'B', poza: 'arata', t: 'Tangramul este un joc vechi din China. Are șapte piese tăiate dintr-un pătrat: cinci triunghiuri, de trei mărimi, un pătrat și un paralelogram.', s: { obiecte: TANGRAM } },
  { c: 'B', poza: 'arata', t: 'Un secret al tangramului: două triunghiuri mici acoperă exact pătratul. Tot ele pot forma triunghiul mijlociu sau paralelogramul. Aceste patru forme ocupă la fel de mult loc.', s: { obiecte: EGAL } },
  { c: 'B', poza: 'arata', t: 'La quilling rulăm fâșii înguste de hârtie. Dacă lipim capătul imediat, obținem rola strânsă, mică și tare. Dacă lăsăm rola să se desfacă puțin și apoi lipim, obținem rola liberă, pe care o ciupim în forme.', s: { obiecte: QUILL } },
  { c: 'B', q: { text: 'Vrei un mijloc de floare mic și tare. Ce rolă faci?', var: ['rola strânsă', 'rola liberă', 'o fâșie dreaptă'], corect: 'rola strânsă', bine: 'Corect! Rola strânsă rămâne mică și tare. Petalele le facem din role libere, ciupite.', rau: 'Rola strânsă, lipită imediat, rămâne mică și tare. Rola liberă e mai mare și se ciupește în forme.' }, s: { obiecte: cu(QUILL, 'rs', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Colajul vine din franceză, unde coller înseamnă a lipi. Ce e departe lipim mai mic și mai sus pe foaie, iar ce e aproape, mai mare și mai jos. Așa tabloul capătă adâncime.', s: { obiecte: PLANURI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim împreună schema unui pahar de origami. Pornim de la un pătrat îndoit pe diagonală, cu latura îndoită jos și vârful sus.', s: { obiecte: PAHAR } },
  { c: 'C', poza: 'gandeste', t: 'La pasul doi, colțul din stânga îl duc până sus, la vârf?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Colțul stâng îl ducem pe latura din dreapta, ca marginea lui de sus să stea orizontal. Apoi facem la fel cu colțul drept, pe latura din stânga.', s: { obiecte: cu(PAHAR, ['ph2', 'ph3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'La ultimul pas rămân sus două clapete. Ce facem cu ele?', var: ['față și spate', 'amândouă în față', 'le tăiem'], corect: 'față și spate', bine: 'Bravo! O clapetă coboară în față, cealaltă în spate, și paharul se deschide.', rau: 'O clapetă o îndoim în față, iar pe cealaltă în spate. Dacă le punem pe amândouă în față, paharul nu se mai deschide.' }, s: { obiecte: cu(PAHAR, 'ph4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'La tangram am rămas fără pătrat, l-am pierdut. Pot să-l înlocuiesc?' },
  { c: 'B', q: { text: 'Cu ce piese poți forma exact un pătrat de tangram?', var: ['două triunghiuri mici', 'un triunghi mare', 'paralelogramul'], corect: 'două triunghiuri mici', bine: 'Corect! Două triunghiuri mici, lipite pe latura lungă, formează exact pătratul.', rau: 'Două triunghiuri mici, alăturate pe latura cea mai lungă, formează exact pătratul.' }, s: { obiecte: cu(EGAL, 'eq1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: hârtia prea groasă. Cartonul nu ține un pliu ascuțit și crapă la îndoire. Pentru origami alegem mereu hârtie subțire.', s: { obiecte: cu(HARTII, 'h2', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană, la tangram: paralelogramul. Uneori nu se potrivește oricât l-ai roti. Atunci îl întorci pe dos, ca pe o clătită. E singura piesă care se schimbă așa.', s: { obiecte: cu(TANGRAM, 'tp5', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Paralelogramul nu se potrivește, oricât îl rotești. Ce încerci?', var: ['îl întorc pe dos', 'îl tai în două', 'renunț la el'], corect: 'îl întorc pe dos', bine: 'Bravo! Întors pe dos, paralelogramul se înclină în partea cealaltă și se potrivește.', rau: 'Paralelogramul se poate întoarce pe dos. Așa se înclină în partea cealaltă. Nu tăiem piese și le folosim pe toate șapte.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: prea mult lipici. La quilling, un strop pus cu scobitoarea ajunge. La colaj, lipiciul prea mult udă hârtia, iar ea se încrețește.' },
  { c: 'B', q: { text: 'Hârtia din colaj s-a încrețit după lipire. De ce?', var: ['prea mult lipici', 'prea puțină culoare', 'foarfeca era bontă'], corect: 'prea mult lipici', bine: 'Corect! Lipiciul ud înmoaie hârtia subțire. Punem puțin, mai ales pe margini.', rau: 'Hârtia se încrețește când primește prea mult lipici. Punem un strat subțire, mai ales pe margini.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum unim toate tehnicile în tabloul Marea de hârtie. Cerul și valurile sunt un colaj din hârtie ruptă. Pe mare plutește o bărcuță de origami, în apă înoată un pește din tangram, iar soarele e din quilling.', s: { obiecte: MAREA } },
  { c: 'B', poza: 'arata', t: 'Lucrăm în ordine. Facem o schiță ușoară, lipim fundalul, apoi formele mari, iar la sfârșit detaliile. Razele soarelui sunt picături de quilling, în jurul unei role strânse.', s: { obiecte: ORDINE } },
  { c: 'C', poza: 'bucuros', t: 'Am pus o a doua bărcuță, mai mică, sus, aproape de cer. Pare că e departe, în larg!' },
  { c: 'B', q: { text: 'De ce pare bărcuța cea mică mai departe?', var: ['e mică și sus', 'e mai colorată', 'e lipită mai bine'], corect: 'e mică și sus', bine: 'Bravo! Ce e departe pare mai mic și stă mai aproape de linia orizontului.', rau: 'Lucrurile depărtate par mai mici și stau mai sus pe foaie. Așa tabloul capătă adâncime.' }, s: { obiecte: cu(MAREA, 'barca', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit facem curat. Resturile de hârtie nu le aruncăm la gunoiul obișnuit: le punem în containerul albastru, ca să fie reciclate.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre hârtie.', s: { obiecte: [], card: { titlu: '⭐ Hârtia', randuri: ['Origami: hârtie îndoită, pornind de la un pătrat.', 'Schema: vale, munte, săgeți pentru îndoit, desfăcut și întors.', 'Tangram: șapte piese; două triunghiuri mici fac un pătrat.', 'Quilling: rola strânsă e mică, rola liberă se ciupește.', 'Colaj: fundal, forme mari, detalii; ce e departe e mic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Origami îndoaie hârtia, tangramul are șapte piese, quillingul rulează fâșii, colajul lipește hârtii diferite.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cuvântul origami înseamnă...', null, 'hârtie îndoită', ['hârtie tăiată', 'hârtie pictată'], 'Ori înseamnă a îndoi, kami înseamnă hârtie.'),
    b('Câte piese are tangramul?', null, 7, [5, 9], 'Tangramul are șapte piese tăiate dintr-un pătrat.'),
    b('✂️ Foarfeca o dăm colegului...', 'Cum dăm foarfeca unui coleg?', 'închisă, cu mânerul înainte', ['deschisă', 'cu vârful înainte'], 'Foarfeca o dăm închisă, cu mânerul spre coleg.'),
    // mediu
    e('Pe schema de origami, săgeata în buclă înseamnă...', null, 'întoarcem foaia', ['tăiem foaia', 'lipim foaia'], 'Săgeata în buclă ne cere să întoarcem foaia pe partea cealaltă.'),
    e('Ce piese de tangram formează exact pătratul?', null, 'două triunghiuri mici', ['un triunghi mare', 'două paralelograme'], 'Două triunghiuri mici, alăturate pe latura lungă, fac pătratul.'),
    e('🌼 Mijlocul mic și tare al unei flori de quilling este...', 'Ce rolă de quilling folosim pentru mijlocul mic și tare al unei flori?', 'rola strânsă', ['rola liberă', 'o fâșie dreaptă'], 'Rola strânsă se lipește imediat și rămâne mică și tare.'),
    // de gândire
    e('Ce piesă de tangram trebuie uneori întoarsă pe dos?', null, 'paralelogramul', ['pătratul', 'triunghiul mare'], 'Paralelogramul întors pe dos se înclină în partea cealaltă.'),
    e('Într-un colaj, o casă pare departe dacă o lipim...', null, 'mică și sus', ['mare și jos', 'mai colorată'], 'Ce e departe pare mai mic și stă mai sus pe foaie.'),
  ];
}
