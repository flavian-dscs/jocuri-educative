// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre prezentarea unui proiect în
// ordine logică și cronologică – ce știm deja (prezentarea unei persoane, a unei cărți, a unei activități; introducerea,
// cuprinsul, încheierea; cuvintele de timp); ce este un proiect (scopul, etapele, rezultatul, concluzia, produsul
// final; individual sau în echipă); ordinea cronologică (cuvântul cronologic, axa timpului, cuvintele de timp, etapele
// amestecate); ordinea logică (de ce am început, ce am presupus, ce am făcut, ce am obținut, ce am învățat; rezultatele
// cu cifre, în tabel; concluzia legată de rezultate cu așadar, de aceea; pentru că); planul prezentării; cum prezentăm
// (rolurile în echipă, posterul, privim publicul, întrebările publicului); capcane (etape sărite sau amestecate,
// amănunte fără legătură cu scopul, „a fost frumos” fără rezultate, presupunerea neconfirmată ascunsă); aplicăm:
// ordonăm prezentarea unui proiect nou. Programa: „Prezentarea (unor rezultate/proiecte); CS 2.3: prezentarea ordonată
// logic și cronologic a unui proiect/a unei activități”. Proiectele sunt originale: „Hrănitori pentru păsări”,
// „Ziarul clasei”. Variantele De bază și Completă: cl4-prezentarea-proiectului(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-prezentarea-proiectului-integral', baza: 'cl4-prezentarea-proiectului', titlu: 'Prezentăm un proiect în ordine logică și cronologică', icon: '📊', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-prezentarea-proiectului'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un proiect', 'Ordinea cronologică', 'Ordinea logică', 'Planul prezentării', 'Cum prezentăm', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });

const STIM = [
  { k: 's1', e: '🧑', l: 'o persoană', x: 130, y: 90, m: 64 },
  { k: 's2', e: '📖', l: 'o carte', x: 312, y: 90, m: 64 },
  { k: 's3', e: '🎨', l: 'o activitate', x: 494, y: 90, m: 64 },
  { k: 'p1', w: 'introducerea', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 240 },
  { k: 'p2', w: 'cuprinsul', box: true, bg: '#fde68a', m: 20, x: 312, y: 240 },
  { k: 'p3', w: 'încheierea', box: true, bg: '#bbf7d0', m: 20, x: 494, y: 240 },
  { k: 'pw', w: 'mai întâi • apoi • după aceea • la sfârșit', m: 18, x: 312, y: 330, c: '#fde68a' },
];
const PROIECT = [
  { k: 'p1', w: '🎯 un scop', box: true, bg: '#bfdbfe', m: 22, x: 90, y: 150 },
  { k: 'p2', w: '🪜 etape', box: true, bg: '#fde68a', m: 22, x: 248, y: 150 },
  { k: 'p3', w: '🏆 un rezultat', box: true, bg: '#bbf7d0', m: 22, x: 400, y: 150 },
  { k: 'p4', w: '💡 o concluzie', box: true, bg: '#e9d5ff', m: 22, x: 550, y: 150 },
  { k: 'pf', w: 'Produsul final: afiș, poster, machetă, album, ziar', box: true, bg: '#f8fafc', m: 18, x: 312, y: 280 },
];
const HRAN = [
  { k: 'he', e: '🐦🏠🌨️', x: 312, y: 90, m: 80 },
  { k: 'ht', w: 'Proiectul: Hrănitori pentru păsări', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 210 },
  { k: 'hs', w: 'Scopul: să ajutăm păsările iarna', box: true, bg: '#fde68a', m: 20, x: 312, y: 280 },
  { k: 'hq', w: 'și să aflăm ce păsări vin în curtea școlii', box: true, bg: '#fde68a', m: 18, x: 312, y: 335 },
];
const CRONO = [
  { k: 'c1', w: 'cronos', l: 'timp, în limba greacă veche', box: true, bg: '#fde68a', m: 26, x: 312, y: 90 },
  { k: 'c2', w: 'ordinea cronologică', l: 'etapele, în ordinea în care s-au petrecut', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 230 },
];
const AXA = [
  { k: 'ax', w: 'Axa timpului', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['e1', 'Mai întâi: am adunat cutii de lapte și sfoară.'],
    ['e2', 'Apoi: am construit hrănitorile, ajutați de un adult.'],
    ['e3', 'După aceea: le-am atârnat și am observat păsările.'],
    ['e4', 'La sfârșit: am făcut un afiș cu rezultatele.'],
  ], 110, { m: 18, bg: '#f8fafc' }, 80),
];
const AMESTEC = coloanaCuv([
  ['a1', 'Am atârnat hrănitorile în copac.'],
  ['a2', 'Am adunat cutii de lapte.'],
  ['a3', 'Am construit hrănitorile.'],
], 110, { m: 22, bg: '#fecdd3' }, 90);
const LANT = coloanaCuv([
  ['l1', '🎯 De ce am început? Scopul'],
  ['l2', '🤔 Ce am presupus? Presupunerea'],
  ['l3', '🔨 Ce am făcut? Etapele'],
  ['l4', '📊 Ce am obținut? Rezultatele'],
  ['l5', '💡 Ce am învățat? Concluzia'],
], 50, { m: 21, bg: '#e0f2fe' }, 70);
const REZ = [
  { k: 'rt', w: 'Vizite la hrănitori, în ultima săptămână', m: 21, c: '#fde68a', x: 312, y: 45 },
  ...[['vrăbii', '25'], ['pițigoi', '14'], ['porumbei', '6']].flatMap(([a, n], i) => [
    { k: `ra${i}`, w: a, box: true, bg: '#f8fafc', m: 22, x: 230, y: 120 + i * 70 },
    { k: `rn${i}`, w: n, box: true, bg: '#bbf7d0', m: 22, x: 400, y: 120 + i * 70 },
  ]),
  { k: 'rs', w: 'Pițigoii au ales semințele de floarea-soarelui.', box: true, bg: '#fde68a', m: 18, x: 312, y: 350 },
];
const LEGAT = [
  { k: 'lt', w: 'Cuvinte care leagă ideile', m: 24, c: '#fde68a', x: 312, y: 40 },
  { k: 'g1', w: 'pentru că', l: 'arată cauza', box: true, bg: '#bbf7d0', m: 22, x: 165, y: 140 },
  { k: 'g2', w: 'de aceea', l: 'arată urmarea', box: true, bg: '#bbf7d0', m: 22, x: 460, y: 140 },
  { k: 'g3', w: 'așadar', l: 'anunță concluzia', box: true, bg: '#bbf7d0', m: 22, x: 165, y: 260 },
  { k: 'g4', w: 'de exemplu', l: 'aduce o dovadă', box: true, bg: '#bbf7d0', m: 22, x: 460, y: 260 },
];
const PLAN = [
  { k: 'q1', w: 'Introducerea: salutul, titlul, echipa, scopul', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 80 },
  { k: 'q2', w: 'Cuprinsul: etapele în ordine, apoi rezultatele', box: true, bg: '#fde68a', m: 19, x: 312, y: 180 },
  { k: 'q3', w: 'Încheierea: concluzia, ce am învățat,', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 280 },
  { k: 'q4', w: 'ce am face altfel, mulțumirea, întrebările', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 330 },
];
const POSTER = [
  { k: 'pe', e: '🖼️', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['o1', 'titlul, scris mare'],
    ['o2', 'axa timpului'],
    ['o3', 'tabelul cu rezultatele'],
    ['o4', 'fotografii sau desene'],
  ], 130, { m: 20, bg: '#bbf7d0' }, 58),
  { k: 'o5', w: 'tot textul prezentării', box: true, tai: true, bg: '#fecdd3', m: 20, x: 312, y: 370 },
];
const VORBIM = [
  { k: 'v1', e: '👥', l: 'fiecare are o parte', x: 130, y: 120, m: 70, cls: 'ingust' },
  { k: 'v2', e: '👀', l: 'privim publicul', x: 312, y: 120, m: 70 },
  { k: 'v3', e: '🐢', l: 'rar și clar', x: 494, y: 120, m: 70 },
  { k: 'v4', e: '👉', l: 'arătăm pe poster', x: 130, y: 270, m: 70 },
  { k: 'v5', e: '🙋', l: 'ascultăm întrebările', x: 312, y: 270, m: 70, cls: 'ingust' },
  { k: 'v6', e: '🙏', l: 'mulțumim', x: 494, y: 270, m: 70 },
];
const DOUA = (e, w1, w2) => [
  { k: 'ce', e, x: 312, y: 70, m: 70 },
  { k: 'ca', w: w1, box: true, tai: true, bg: '#fecdd3', m: 18, x: 312, y: 190 },
  { k: 'cb', w: w2, box: true, bg: '#bbf7d0', m: 18, x: 312, y: 290 },
];
const DETALII = [
  { k: 'ce', e: '🔍', x: 312, y: 70, m: 70 },
  ...coloanaCuv([
    ['d1', 'Pițigoii au ales semințele de floarea-soarelui.'],
    ['d2', 'Sfoara era verde.'],
    ['d3', 'Andrei a strănutat când a urcat pe scară.'],
  ], 170, { m: 20, bg: '#f8fafc' }, 70),
];
const ZIAR_AM = [
  { k: 'zt', w: 'Ziarul clasei: propozițiile s-au amestecat', m: 21, c: '#fde68a', x: 312, y: 35 },
  ...coloanaCuv([
    ['z1', 'Am tipărit treizeci de exemplare.'],
    ['z2', 'Am vrut ca părinții să afle ce facem la școală.'],
    ['z3', 'Așadar, ziarul i-a apropiat pe părinți de clasă.'],
    ['z4', 'Am scris articolele și am făcut desenele.'],
    ['z5', 'Am împărțit rolurile: reporteri și desenatori.'],
  ], 95, { m: 18, bg: '#f8fafc' }, 64),
];
const ZIAR_OK = [
  { k: 'zt', w: 'Ziarul clasei, în ordine', m: 21, c: '#fde68a', x: 312, y: 35 },
  ...coloanaCuv([
    ['z2', 'Am vrut ca părinții să afle ce facem la școală.'],
    ['z5', 'Am împărțit rolurile: reporteri și desenatori.'],
    ['z4', 'Am scris articolele și am făcut desenele.'],
    ['z1', 'Am tipărit treizeci de exemplare.'],
    ['z3', 'Așadar, ziarul i-a apropiat pe părinți de clasă.'],
  ], 95, { m: 18, bg: '#bbf7d0' }, 64),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cum prezentăm un proiect: în ordine cronologică și în ordine logică, astfel încât colegii să ne urmărească ușor.', s: { obiecte: [{ k: 'ic', e: '📊', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Clasa noastră a făcut hrănitori pentru păsări. Dar am făcut atâtea lucruri, încât nu știu cu ce să încep.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la ce știi. Anul trecut ai prezentat o persoană, o carte și o activitate. Orice prezentare are trei părți: introducerea, cuprinsul și încheierea. Iar întâmplările le legăm cu mai întâi, apoi, după aceea, la sfârșit.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'În ce parte a prezentării salutăm și spunem despre ce vorbim?', var: ['în introducere', 'în cuprins', 'în încheiere'], corect: 'în introducere', bine: 'Corect! Introducerea îi pregătește pe ascultători.', rau: 'Cuprinsul are partea cea mai mare, iar încheierea vine la final. Salutul și tema vin în introducere.' }, s: { obiecte: lumina(STIM, 'p1', '#bfdbfe') } },
  { c: 'B', q: { text: 'Care este un cuvânt de timp?', var: ['după aceea', 'frumos', 'pentru'], corect: 'după aceea', bine: 'Bravo! După aceea arată ce a urmat.', rau: 'Frumos arată o însușire, iar pentru nu arată timpul. După aceea este un cuvânt de timp.' }, s: { obiecte: lumina(STIM, 'pw') } },
  { c: 'C', poza: 'gandeste', t: 'Și ce e diferit la un proiect?' },

  // Ce este un proiect
  { cap: 2, c: 'B', poza: 'arata', t: 'Un proiect este o activitate făcută cu un scop, în mai multe etape, care se încheie cu un rezultat. Scopul este ce vrem să obținem. Etapele sunt pașii. Concluzia spune ce înseamnă rezultatul.', s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Proiectul se poate face singur sau în echipă. La sfârșit, are adesea un produs final, pe care îl arătăm: un afiș, un poster, o machetă, un album sau un ziar.', s: { obiecte: lumina(PROIECT, 'pf', '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'Proiectul clasei a patra se numește Hrănitori pentru păsări. Scopul lui: să ajutăm păsările în timpul iernii și să aflăm ce păsări vin în curtea școlii.', s: { obiecte: HRAN } },
  { c: 'B', q: { text: 'Ce este scopul unui proiect?', var: ['ce vrem să obținem', 'ultima etapă', 'numele echipei'], corect: 'ce vrem să obținem', bine: 'Corect! Scopul ne spune de ce facem proiectul.', rau: 'Scopul nu este o etapă și nici numele echipei. Scopul este ce vrem să obținem.' }, s: { obiecte: lumina(HRAN, ['hs', 'hq']) } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi produsul final al unui proiect?', var: ['un poster', 'o pauză', 'un salut'], corect: 'un poster', bine: 'Bravo! Posterul arată pe scurt ce am lucrat.', rau: 'Pauza și salutul nu sunt produse. Un poster, o machetă sau un album pot fi produsul final.' }, s: { obiecte: lumina(PROIECT, 'pf', '#bbf7d0') } },

  // Ordinea cronologică
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvântul cronologic vine de la un cuvânt din greaca veche care înseamnă timp. În ordinea cronologică, spunem etapele exact în ordinea în care s-au petrecut.', s: { obiecte: CRONO } },
  { c: 'B', poza: 'arata', t: 'Le putem așeza pe o axă a timpului. Mai întâi am adunat cutii de lapte și sfoară. Apoi am construit hrănitorile, ajutați de un adult. După aceea le-am atârnat și am observat păsările. La sfârșit am făcut un afiș.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Ce înseamnă să prezinți în ordine cronologică?', var: ['în ordinea în care s-au petrecut', 'de la cel mai ușor la cel mai greu', 'în ordine alfabetică'], corect: 'în ordinea în care s-au petrecut', bine: 'Bravo! Cronologic înseamnă după timp.', rau: 'Cronologic vine de la cuvântul care înseamnă timp. Spunem etapele în ordinea în care s-au petrecut.' }, s: { obiecte: CRONO } },
  { c: 'B', poza: 'arata', t: 'Un coleg și-a notat etapele pe cartonașe, dar ele s-au amestecat. Le punem din nou în ordinea timpului.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Etapele s-au amestecat. Care a fost prima?', var: ['Am adunat cutii de lapte.', 'Am construit hrănitorile.', 'Am atârnat hrănitorile în copac.'], corect: 'Am adunat cutii de lapte.', bine: 'Corect! Fără cutii, nu aveam din ce construi.', rau: 'Nu poți construi sau atârna ceva fără materiale. Prima etapă: am adunat cutii de lapte.' }, s: { obiecte: lumina(AMESTEC, 'a2', '#bbf7d0') } },
  { c: 'B', q: { text: 'Ce etapă vine imediat după construirea hrănitorilor?', var: ['le-am atârnat în copac', 'am adunat cutii', 'am făcut afișul'], corect: 'le-am atârnat în copac', bine: 'Bravo! Abia după ce le-am atârnat, am putut observa păsările.', rau: 'Cutiile s-au adunat înainte, iar afișul la sfârșit. După construire, hrănitorile au fost atârnate în copac.' }, s: { obiecte: lumina(AXA, 'e3') } },

  // Ordinea logică
  { cap: 4, c: 'B', poza: 'arata', t: 'Ordinea logică leagă ideile între ele, ca verigile unui lanț. Spunem de ce am început, ce am presupus, ce am făcut, ce am obținut și ce am învățat. Fiecare idee o pregătește pe următoarea.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Presupunerea este ce credem că se va întâmpla, înainte de a afla. Clasa a presupus că la hrănitori vor veni mai ales vrăbii.', s: { obiecte: lumina(LANT, 'l2') } },
  { c: 'B', poza: 'arata', t: 'Rezultatele le arătăm cu cifre, într-un tabel. În ultima săptămână, clasa a numărat douăzeci și cinci de vizite ale vrăbiilor, paisprezece ale pițigoilor și șase ale porumbeilor.', s: { obiecte: REZ } },
  { c: 'B', q: { text: 'S-a confirmat presupunerea clasei, că vor veni mai ales vrăbii?', var: ['da, vrăbiile au venit cel mai des', 'nu, au venit mai mulți porumbei', 'nu putem ști'], corect: 'da, vrăbiile au venit cel mai des', bine: 'Corect! Douăzeci și cinci de vizite este cel mai mare număr din tabel.', rau: 'Uită-te în tabel: vrăbiile au cele mai multe vizite, douăzeci și cinci. Presupunerea s-a confirmat.' }, s: { obiecte: lumina(REZ, ['ra0', 'rn0']) } },
  { c: 'B', poza: 'arata', t: 'Ideile se leagă prin cuvinte ale logicii. Pentru că arată cauza. De aceea arată urmarea. De exemplu aduce o dovadă. Iar așadar anunță concluzia. Păsările au venit în fiecare zi. Așadar, hrănitorile chiar le-au ajutat.', s: { obiecte: LEGAT } },
  { c: 'B', q: { text: 'Care propoziție este o concluzie?', var: ['Așadar, hrănitorile au ajutat păsările.', 'Mai întâi am adunat cutii.', 'Sfoara era lungă.'], corect: 'Așadar, hrănitorile au ajutat păsările.', bine: 'Bravo! Concluzia spune ce înseamnă rezultatele, iar așadar o anunță.', rau: 'Mai întâi descrie o etapă, iar sfoara e un amănunt. Concluzia începe cu așadar: hrănitorile au ajutat păsările.' }, s: { obiecte: lumina(LEGAT, 'g3') } },
  { c: 'B', q: { text: 'Ce cuvânt leagă ideile în ordinea logică, nu în ordinea timpului?', var: ['de aceea', 'apoi', 'mai întâi'], corect: 'de aceea', bine: 'Corect! De aceea arată o legătură între idei. Apoi și mai întâi arată doar timpul.', rau: 'Apoi și mai întâi sunt cuvinte de timp. De aceea leagă două idei.' }, s: { obiecte: lumina(LEGAT, 'g2') } },

  // Planul prezentării
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum punem totul într-un plan. În introducere: salutul, titlul, echipa și scopul. În cuprins: etapele în ordine cronologică, apoi rezultatele. În încheiere: concluzia, ce am învățat, ce am face altfel, mulțumirea și întrebările.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Noi suntem clasa a patra și vă prezentăm proiectul Hrănitori pentru păsări. Am vrut să ajutăm păsările în timpul iernii și să aflăm ce păsări vin în curtea școlii.', s: { obiecte: lumina(PLAN, 'q1', '#bfdbfe') } },
  { c: 'B', poza: 'bucuros', t: 'O introducere foarte bună! Ai salutat, ai spus titlul, echipa și scopul. Încheierea ar putea suna așa: Așadar, hrănitorile au ajutat păsările. Data viitoare am pune și semințe de alte feluri. Vă mulțumim! Aveți întrebări?', s: { obiecte: lumina(PLAN, ['q3', 'q4'], '#bbf7d0') } },
  { c: 'B', q: { text: 'În ce parte a prezentării spui ce ai face altfel data viitoare?', var: ['în încheiere', 'în introducere', 'la prima etapă'], corect: 'în încheiere', bine: 'Corect! După concluzie, spunem ce am învățat și ce am îmbunătăți.', rau: 'În introducere spunem scopul. Ce am face altfel spunem în încheiere, după concluzie.' }, s: { obiecte: lumina(PLAN, 'q4', '#bbf7d0') } },

  // Cum prezentăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Într-o echipă, fiecare prezintă o parte: unul introducerea, altul etapele, altul rezultatele, altul concluzia. Privim publicul, vorbim rar și clar și arătăm pe poster ce spunem.', s: { obiecte: VORBIM } },
  { c: 'B', poza: 'arata', t: 'Pe poster punem ce e mai important, ca să vadă toată clasa: titlul, axa timpului, tabelul și câteva fotografii sau desene. Nu scriem tot textul: pe acela îl spunem noi.', s: { obiecte: POSTER } },
  { c: 'B', q: { text: 'Ce nu scriem pe poster?', var: ['tot textul prezentării', 'tabelul cu rezultatele', 'axa timpului'], corect: 'tot textul prezentării', bine: 'Bravo! Textul îl spunem noi, privind colegii.', rau: 'Axa și tabelul sunt foarte utile pe poster. Nu scriem acolo tot textul.' }, s: { obiecte: lumina(POSTER, 'o5', '#fecdd3') } },
  { c: 'B', poza: 'arata', t: 'La final vin întrebările publicului. Ascultăm toată întrebarea, mulțumim și răspundem pe scurt. Dacă nu știm, spunem sincer: Nu știm încă, dar putem afla.', s: { obiecte: lumina(VORBIM, ['v5', 'v6']) } },
  { c: 'B', q: { text: 'Un coleg întreabă ceva ce n-ați cercetat. Ce spui?', var: ['Nu știm încă, dar putem afla.', 'Asta nu contează.', 'Nu mai puneți întrebări!'], corect: 'Nu știm încă, dar putem afla.', bine: 'Perfect! E un răspuns sincer și politicos. Întrebarea poate deveni un nou proiect.', rau: 'Spunem sincer și politicos: Nu știm încă, dar putem afla.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: sărim peste etape sau le amestecăm. La sfârșit am făcut un afiș. A, nu, mai întâi am adunat cutii! Colegii se încurcă. Ne ajută axa timpului, scrisă pe un cartonaș.', s: { obiecte: DOUA('🔀', 'Am făcut afișul. A, nu, mai întâi am adunat cutii!', 'Mai întâi… Apoi… După aceea… La sfârșit…') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: ne pierdem în amănunte. Spunem doar ce ajută la scopul proiectului. Culoarea sforii sau cine a strănutat nu ne spun nimic despre păsări.', s: { obiecte: DETALII } },
  { c: 'B', q: { text: 'Care amănunt este important pentru proiect?', var: ['Pițigoii au ales semințele de floarea-soarelui.', 'Sfoara era verde.', 'Andrei a strănutat.'], corect: 'Pițigoii au ales semințele de floarea-soarelui.', bine: 'Corect! Ne spune ceva despre păsări, adică despre scopul proiectului.', rau: 'Scopul este să aflăm despre păsări. Contează ce semințe au ales pițigoii, nu culoarea sforii.' }, s: { obiecte: lumina(DETALII, 'd1', '#bbf7d0') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: spunem doar că a fost frumos. Colegii vor să afle ce ați obținut. Arătați rezultatele, cu cifre, și spuneți concluzia.', s: { obiecte: DOUA('📊', 'A fost un proiect frumos. Gata!', 'Vrăbii: 25 de vizite. Așadar, hrănitorile au ajutat.') } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: ascundem presupunerea care nu s-a confirmat. Dacă am crezut altceva decât am aflat, o spunem sincer. Nu e o rușine: e tot un rezultat, și adesea unul interesant.' },
  { c: 'B', q: { text: 'Presupunerea unei echipe nu s-a confirmat. Ce face echipa?', var: ['o spune sincer', 'o ascunde', 'schimbă rezultatele'], corect: 'o spune sincer', bine: 'Bravo! Și presupunerile greșite ne învață ceva.', rau: 'Nu ascundem și nu schimbăm rezultatele. Spunem sincer: am crezut altceva, dar am aflat că…' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici tot ce ai învățat. Altă clasă a făcut proiectul Ziarul clasei, dar propozițiile prezentării s-au amestecat. Le punem în ordine.', s: { obiecte: ZIAR_AM } },
  { c: 'B', q: { text: 'Cu ce propoziție începe prezentarea?', var: ['Am vrut ca părinții să afle ce facem la școală.', 'Am tipărit treizeci de exemplare.', 'Am scris articolele și am făcut desenele.'], corect: 'Am vrut ca părinții să afle ce facem la școală.', bine: 'Corect! Este scopul proiectului, iar scopul vine în introducere.', rau: 'Tipăritul și scrisul sunt etape. Prezentarea începe cu scopul.' }, s: { obiecte: lumina(ZIAR_AM, 'z2', '#bfdbfe') } },
  { c: 'B', q: { text: 'Care este prima etapă a proiectului?', var: ['Am împărțit rolurile.', 'Am scris articolele.', 'Am tipărit exemplarele.'], corect: 'Am împărțit rolurile.', bine: 'Bravo! Întâi fiecare a aflat ce are de făcut.', rau: 'Nu poți scrie sau tipări înainte să știi cine ce face. Prima etapă: am împărțit rolurile.' }, s: { obiecte: lumina(ZIAR_AM, 'z5', '#bfdbfe') } },
  { c: 'B', q: { text: 'Ce propoziție vine la sfârșit?', var: ['Așadar, ziarul i-a apropiat pe părinți de clasă.', 'Am împărțit rolurile: reporteri și desenatori.'], corect: 'Așadar, ziarul i-a apropiat pe părinți de clasă.', bine: 'Bravo! Este concluzia, iar așadar o anunță.', rau: 'Împărțirea rolurilor a fost prima etapă. La sfârșit vine concluzia, cu așadar.' }, s: { obiecte: lumina(ZIAR_AM, 'z3', '#bbf7d0') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi scopul, apoi etapele în ordinea timpului, apoi rezultatul și, la sfârșit, concluzia cu așadar.', s: { obiecte: ZIAR_OK } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Proiectul: un scop, etape, un rezultat și o concluzie.', 'Ordinea cronologică: etapele, în ordinea în care s-au petrecut.', 'Cuvinte de timp: mai întâi, apoi, după aceea, la sfârșit.', 'Ordinea logică: scopul, presupunerea, etapele, rezultatele, concluzia.', 'Cuvinte ale logicii: pentru că, de aceea, de exemplu, așadar.', 'Rezultatele, cu cifre, într-un tabel; spuse sincer.', 'Planul: introducere, cuprins, încheiere, apoi întrebările.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Etapa: un pas al proiectului.', 'Cronologic: în ordinea timpului.', 'Presupunerea: ce credem că se va întâmpla.', 'Rezultatul: ce am obținut sau am aflat.', 'Concluzia: ce înseamnă rezultatele.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Proiectul este o activitate cu un scop, făcută în etape, care se încheie cu un rezultat și o concluzie. Poate avea un produs final: afiș, poster, machetă, album.',
    'Ordinea cronologică: spunem etapele în ordinea în care s-au petrecut, pe axa timpului.',
    'Cuvinte de timp: mai întâi, apoi, după aceea, la sfârșit.',
    'Ordinea logică: de ce am început (scopul), ce am presupus, ce am făcut, ce am obținut (rezultatele), ce am învățat (concluzia).',
    'Cuvinte ale logicii: pentru că (cauza), de aceea (urmarea), de exemplu (dovada), așadar (concluzia).',
    'Rezultatele le arătăm cu cifre, într-un tabel; spunem sincer dacă presupunerea s-a confirmat sau nu.',
    'Planul: introducerea (salut, titlu, echipă, scop), cuprinsul (etape, rezultate), încheierea (concluzie, ce am face altfel, mulțumire, întrebări).',
    'Nu amestecăm etapele, nu ne pierdem în amănunte fără legătură cu scopul și nu spunem doar „a fost frumos”.',
  ],
  cuvinte: [
    { cuvant: 'etapă', sens: 'un pas al proiectului' },
    { cuvant: 'cronologic', sens: 'în ordinea timpului' },
    { cuvant: 'logic', sens: 'cu ideile legate între ele, una din alta' },
    { cuvant: 'presupunere', sens: 'ce credem că se va întâmpla, înainte să aflăm' },
    { cuvant: 'rezultat', sens: 'ce am obținut sau ce am aflat' },
    { cuvant: 'concluzie', sens: 'ce înseamnă rezultatele; o anunțăm cu „așadar”' },
  ],
  intrebari: [
    { q: 'Ce înseamnă să prezinți un proiect în ordine cronologică?', r: 'să spui etapele în ordinea în care s-au petrecut' },
    { q: 'Ce spui în introducerea prezentării unui proiect?', r: 'salutul, titlul proiectului, echipa și scopul' },
    { q: 'Cu ce cuvânt anunți concluzia?', r: '„așadar” (sau „de aceea”)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prezentăm scopul, etapele în ordinea timpului, rezultatele și concluzia legată de ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă ordinea cronologică?', null, 'ordinea timpului', ['ordinea alfabetică', 'ordinea mărimii'], 'Spunem etapele în ordinea în care s-au petrecut.'),
    e('Care este un cuvânt de timp?', null, 'după aceea', ['așadar', 'pentru că']),
    e('Ce spune concluzia?', null, 'ce înseamnă rezultatele', ['ce culoare avea posterul', 'numele echipei'], 'Concluzia se sprijină pe rezultate și începe adesea cu așadar.'),
    e('Cum se numește un pas al proiectului?', null, 'etapă', ['scop', 'concluzie'], 'Proiectul se face în mai multe etape.'),
    // mediu
    e('Unde arătăm cel mai bine rezultatele cu cifre?', null, 'într-un tabel', ['într-o poezie', 'nicăieri'], 'Un tabel arată rezultatele dintr-o privire.'),
    e('Ce cuvânt leagă două idei, arătând cauza?', null, 'pentru că', ['mai întâi', 'apoi'], 'Pentru că și de aceea țin firul ideilor; mai întâi și apoi țin firul timpului.'),
    e('În ce parte spunem ce am face altfel data viitoare?', null, 'în încheiere', ['în introducere', 'la prima etapă']),
    e('Ce este presupunerea?', null, 'ce credem că se va întâmpla', ['ce am obținut', 'numele proiectului'], 'O spunem înainte de a afla rezultatele.'),
    e('Ce punem pe posterul proiectului?', null, 'titlul, axa timpului și tabelul', ['tot textul prezentării', 'nimic'], 'Posterul arată pe scurt ce e mai important.'),
    // de gândire
    e('Un coleg spune doar: A fost un proiect frumos. Ce lipsește?', null, 'rezultatele și concluzia', ['salutul', 'titlul cărții'], 'Colegii vor să afle ce ați obținut și ce înseamnă asta.'),
    e('„Am semănat, am udat, am măsurat.” Ce ordine respectă?', 'Am semănat, am udat, am măsurat. Ce ordine respectă?', 'cronologică', ['alfabetică', 'de la mic la mare'], 'Etapele sunt spuse în ordinea în care s-au petrecut.'),
    e('Presupunerea echipei nu s-a confirmat. Ce face echipa în prezentare?', null, 'o spune sincer', ['o ascunde', 'schimbă rezultatele'], 'Și presupunerea neconfirmată este un rezultat.'),
  ];
}
