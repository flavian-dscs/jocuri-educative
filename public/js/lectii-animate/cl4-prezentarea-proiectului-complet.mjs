// Limba și literatura română, clasa a IV-a (varianta Completă): prezentăm un proiect în ordine logică și cronologică,
// pe larg – termenii (proiectul, etapa, rezultatul, concluzia); firul timpului (axa timpului, cuvintele de timp) și
// firul ideilor (întrebarea, presupunerea, ce am făcut, ce am obținut, ce înseamnă; pentru că, de aceea, așadar,
// de exemplu); rezultatele într-un tabel; presupunerea confirmată sau neconfirmată; planul în trei părți, cu ce am
// face altfel; rolurile în echipă și posterul; capcane: etape sărite sau amestecate, amănunte fără legătură cu
// scopul, „a fost frumos” fără rezultate, presupunerea ascunsă; întrebările publicului; aplicăm: ordonăm un proiect
// nou. Varianta De bază: cl4-prezentarea-proiectului. Proiectele sunt originale: „Fasolea și lumina”, „Ziarul
// clasei”. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-prezentarea-proiectului-complet', baza: 'cl4-prezentarea-proiectului', titlu: 'Prezentăm un proiect în ordine logică și cronologică', icon: '📊', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-prezentarea-proiectului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });
const FIRE = [
  { k: 'h1', w: '⏳ firul timpului', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 55 },
  { k: 'h2', w: '🔗 firul ideilor', box: true, bg: '#bbf7d0', m: 22, x: 464, y: 55 },
  ...['mai întâi', 'apoi', 'după o săptămână', 'în cele din urmă'].map((w, i) => ({ k: `ft${i}`, w, box: true, m: 20, x: 160, y: 140 + i * 68 })),
  ...['pentru că', 'de aceea', 'așadar', 'de exemplu'].map((w, i) => ({ k: `fi${i}`, w, box: true, m: 20, x: 464, y: 140 + i * 68 })),
];
const TERMENI = coloanaCuv([
  ['m1', 'proiectul: activitate cu un scop, în etape, cu un rezultat'],
  ['m2', 'etapa: un pas al proiectului'],
  ['m3', 'rezultatul: ce am obținut sau ce am aflat'],
  ['m4', 'concluzia: ce înseamnă rezultatele'],
], 80, { m: 18, bg: '#e0f2fe' }, 80);
const titlu = { k: 'tt', w: 'Fasolea și lumina', m: 26, c: '#fde68a', x: 312, y: 40 };
const INTREB = [
  titlu,
  { k: 'fe', e: '🫘', x: 312, y: 110, m: 70 },
  ...coloanaCuv([
    ['i1', 'Întrebarea: Are nevoie fasolea de lumină ca să crească?'],
    ['i2', 'Presupunerea noastră: fără lumină nu va crește deloc.'],
    ['i3', 'Totul la fel, în afară de lumină.'],
  ], 200, { m: 17 }, 70),
];
const AXA = [
  titlu,
  ...[['z1', '🫘', 'Ziua 1', 'semănăm'], ['z2', '🌱', 'Ziua 7', 'răsar amândouă'], ['z3', '📏', 'Ziua 14', 'măsurăm']].flatMap(([k, e, w, l], i) => [
    { k: k + 'e', e, x: 110 + i * 202, y: 110, m: 54 },
    { k, w, l, box: true, bg: '#bfdbfe', m: 22, x: 110 + i * 202, y: 185 },
  ]),
  { k: 'ga', w: '🪟 ghiveciul A: la fereastră', box: true, bg: '#fef3c7', m: 18, x: 312, y: 290 },
  { k: 'gb', w: '🚪 ghiveciul B: într-un dulap închis', box: true, bg: '#fef3c7', m: 18, x: 312, y: 350 },
];
const TABEL = [
  titlu,
  { k: 'c1', w: 'la lumină', box: true, bg: '#bbf7d0', m: 20, x: 330, y: 95 },
  { k: 'c2', w: 'în întuneric', box: true, bg: '#e5e7eb', m: 20, x: 510, y: 95 },
  ...[['înălțimea', '12 cm', '20 cm'], ['culoarea', 'verde', 'galben-pal'], ['tulpina', 'groasă', 'subțire'], ['frunzele', 'mari', 'mici']].flatMap(([a, b, c], i) => [
    { k: `ta${i}`, w: a, m: 19, c: '#fde68a', x: 130, y: 160 + i * 60 },
    { k: `tb${i}`, w: b, box: true, m: 18, x: 330, y: 160 + i * 60 },
    { k: `tc${i}`, w: c, box: true, m: 18, x: 510, y: 160 + i * 60 },
  ]),
];
const CONCL = [
  titlu,
  ...coloanaCuv([
    ['k1', 'Presupunerea nu s-a confirmat întru totul.'],
    ['k2', 'Fasolea a răsărit și în întuneric.'],
    ['k3', 'Dar, fără lumină, a fost galbenă și slabă.'],
    ['k4', 'Așadar, ca să fie sănătoasă, are nevoie de lumină.'],
  ], 110, { m: 19 }, 70),
];
const PLAN = [
  { k: 'q1', w: 'Introducerea: titlul, echipa, întrebarea', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 80 },
  { k: 'q2', w: 'Cuprinsul: etapele pe axa timpului, apoi rezultatele', box: true, bg: '#fde68a', m: 19, x: 312, y: 180 },
  { k: 'q3', w: 'Încheierea: concluzia, ce am învățat,', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 280 },
  { k: 'q4', w: 'ce am face altfel, mulțumirea, întrebările', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 330 },
];
const POSTER = [
  { k: 'pe', e: '🖼️', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['o1', 'titlul, scris mare'],
    ['o2', 'axa timpului'],
    ['o3', 'tabelul cu rezultatele'],
    ['o4', 'fotografii cu cele două plante'],
  ], 130, { m: 20, bg: '#bbf7d0' }, 58),
  { k: 'o5', w: 'tot textul prezentării', box: true, tai: true, bg: '#fecdd3', m: 20, x: 312, y: 370 },
];
const DOUA = (e, w1, w2) => [
  { k: 'ce', e, x: 312, y: 70, m: 70 },
  { k: 'ca', w: w1, box: true, tai: true, bg: '#fecdd3', m: 18, x: 312, y: 190 },
  { k: 'cb', w: w2, box: true, bg: '#bbf7d0', m: 18, x: 312, y: 290 },
];
const DETALII = [
  { k: 'ce', e: '🔍', x: 312, y: 70, m: 70 },
  ...coloanaCuv([
    ['d1', 'Ghiveciul B a stat în întuneric.'],
    ['d2', 'Ghiveciul era albastru.'],
    ['d3', 'Radu a strănutat când a udat plantele.'],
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să prezentăm un proiect, așa cum își prezintă cercetătorii descoperirile.', s: { obiecte: [{ k: 'ic', e: '📊', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Noi am avut un proiect cu fasole. Dar am făcut atâtea lucruri, încât nu știu cu ce să încep.' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea ne trebuie ordine. O prezentare bună are două fire. Firul timpului spune ce s-a întâmplat, pe rând. Firul ideilor arată cum se leagă lucrurile între ele.', s: { obiecte: FIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, termenii. Proiectul este o activitate cu un scop, făcută în etape, care se încheie cu un rezultat. Etapa este un pas al proiectului. Concluzia spune ce înseamnă rezultatele.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Firul timpului este ordinea cronologică: etapele, în ordinea în care s-au petrecut. Îl țin împreună cuvintele de timp: mai întâi, apoi, după o săptămână, în cele din urmă.', s: { obiecte: lumina(FIRE, ['h1', 'ft0', 'ft1', 'ft2', 'ft3'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Firul ideilor este ordinea logică. Spunem ce am vrut să aflăm, ce am presupus, ce am făcut, ce am obținut și ce înseamnă asta. Ideile se leagă prin pentru că, de aceea, așadar, de exemplu.', s: { obiecte: lumina(FIRE, ['h2', 'fi0', 'fi1', 'fi2', 'fi3'], '#bbf7d0') } },
  { c: 'B', q: { text: 'Ce cuvânt leagă ideile în ordinea logică?', rostit: null, var: ['de aceea', 'apoi', 'mai întâi'], corect: 'de aceea', bine: 'Corect! De aceea arată o legătură între idei: un lucru se întâmplă din cauza altuia. Apoi și mai întâi arată doar timpul.', rau: 'Apoi și mai întâi sunt cuvinte de timp. De aceea leagă două idei, arătând cauza.' }, s: { obiecte: FIRE } },
  { c: 'B', poza: 'arata', t: 'Ascultă proiectul unei echipe, Fasolea și lumina. Echipa a vrut să afle dacă fasolea are nevoie de lumină ca să crească. Presupunerea lor era că, fără lumină, nu va crește deloc.', s: { obiecte: lumina(INTREB, ['i1', 'i2']) } },
  { c: 'B', poza: 'arata', t: 'Ca experimentul să fie corect, au schimbat un singur lucru: lumina. Același pământ, aceleași boabe, aceeași cantitate de apă. Altfel, n-ar fi știut ce anume a făcut diferența.', s: { obiecte: lumina(INTREB, 'i3') } },
  { c: 'B', poza: 'arata', t: 'Acum firul timpului. În prima zi au semănat câte trei boabe în două ghivece. Ghiveciul A a stat la fereastră, ghiveciul B într-un dulap închis. În ziua a șaptea, fasolea a răsărit în amândouă.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Ce etapă vine după ce fasolea a răsărit?', rostit: null, var: ['au măsurat plantele', 'au semănat boabele', 'au pus un ghiveci în dulap'], corect: 'au măsurat plantele', bine: 'Bravo! Pe axa timpului, după ziua a șaptea urmează ziua a paisprezecea, când au măsurat plantele.', rau: 'Semănatul și mutarea în dulap au fost în prima zi. După răsărire, în ziua a paisprezecea, au măsurat plantele.' }, s: { obiecte: lumina(AXA, ['z2', 'z3'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Rezultatele le arătăm într-un tabel. Planta de la lumină avea doisprezece centimetri, tulpina groasă, verde, cu frunze mari. Planta din dulap avea douăzeci de centimetri, dar era subțire, galben-pal, cu frunze mici.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Acum concluzia, legată de rezultate. Presupunerea nu s-a confirmat întru totul: fasolea a răsărit și în întuneric. Dar a fost galbenă și slabă. Așadar, ca să fie sănătoasă, are nevoie de lumină.', s: { obiecte: CONCL } },
  { c: 'B', q: { text: 'Ce arată rezultatele echipei?', rostit: null, var: ['fasolea are nevoie de lumină ca să fie sănătoasă', 'fasolea nu crește deloc în întuneric', 'lumina nu contează'], corect: 'fasolea are nevoie de lumină ca să fie sănătoasă', bine: 'Corect! A crescut și în întuneric, deci a doua variantă e greșită. Dar fără lumină a fost slabă, deci lumina contează.', rau: 'Planta din dulap a crescut, chiar mai înaltă, dar galbenă și slabă. Așadar, fasolea are nevoie de lumină ca să fie sănătoasă.' }, s: { obiecte: lumina(CONCL, 'k4') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum așezăm totul în plan. Introducerea: titlul, echipa și întrebarea. Cuprinsul: etapele pe axa timpului, apoi rezultatele. Încheierea: concluzia, ce am învățat, ce am face altfel, mulțumirea și întrebările.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ești în echipa Mugurașii. Începe tu introducerea.', s: { obiecte: lumina(PLAN, 'q1', '#bfdbfe') } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Suntem echipa Mugurașii și vă prezentăm proiectul Fasolea și lumina. Am vrut să aflăm dacă fasolea are nevoie de lumină ca să crească.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai spus titlul, echipa și întrebarea. Acum cuprinsul: spune etapele cu cuvinte de timp.', s: { obiecte: lumina(PLAN, 'q2') } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi am semănat câte trei boabe în două ghivece. Apoi am pus un ghiveci la fereastră și unul în dulap. După o săptămână, fasolea a răsărit în amândouă. În cele din urmă, am măsurat plantele.' },
  { c: 'B', poza: 'bucuros', t: 'Ai urmat perfect firul timpului. Acum încheierea: leagă rezultatele de concluzie cu un cuvânt al logicii.', s: { obiecte: lumina(PLAN, ['q3', 'q4'], '#bbf7d0') } },
  { c: 'C', poza: 'gandeste', t: 'Planta din dulap a crescut mai înaltă, dar galbenă și subțire. De aceea credem că fasolea are nevoie de lumină ca să fie sănătoasă. Data viitoare am pune și un ghiveci la umbră.' },
  { c: 'B', poza: 'arata', t: 'Într-o echipă, fiecare prezintă o parte: unul introducerea, altul etapele, altul rezultatele, altul concluzia. Iar pe un poster arătăm ce e mai important, ca să vadă toată clasa.', s: { obiecte: POSTER } },
  { c: 'B', q: { text: 'Ce nu scriem pe poster?', rostit: null, var: ['tot textul prezentării', 'tabelul cu rezultatele', 'axa timpului'], corect: 'tot textul prezentării', bine: 'Bravo! Posterul arată pe scurt: titlul, axa, tabelul, fotografiile. Textul îl spunem noi, privind colegii.', rau: 'Axa și tabelul sunt foarte utile pe poster. Nu scriem acolo tot textul: îl spunem noi, cu privirea la colegi.' }, s: { obiecte: lumina(POSTER, 'o5', '#fecdd3') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: sărim peste etape sau le amestecăm. Am măsurat plantele. A, dar înainte le-am pus în dulap! Colegii se încurcă. Ne ajută axa timpului, scrisă pe un cartonaș.', s: { obiecte: DOUA('🔀', 'Am măsurat. A, dar înainte le-am pus în dulap!', 'Mai întâi… Apoi… După o săptămână… În cele din urmă…') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ne pierdem în amănunte. Spunem doar ce ajută la scopul proiectului. Culoarea ghiveciului sau cine a strănutat nu ne spun nimic despre lumină.', s: { obiecte: DETALII } },
  { c: 'B', q: { text: 'Care amănunt este important pentru proiect?', rostit: null, var: ['Ghiveciul B a stat în întuneric.', 'Ghiveciul era albastru.', 'Radu a strănutat.'], corect: 'Ghiveciul B a stat în întuneric.', bine: 'Corect! Întunericul este exact lucrul pe care echipa l-a cercetat. Celelalte amănunte nu au legătură cu întrebarea.', rau: 'Întrebarea proiectului este despre lumină. De aceea contează că ghiveciul B a stat în întuneric, nu culoarea lui.' }, s: { obiecte: lumina(DETALII, 'd1', '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: spunem doar că a fost frumos. Colegii vor să afle ce ați obținut. Arătați rezultatele, cu cifre, și spuneți concluzia.', s: { obiecte: DOUA('📊', 'A fost un proiect frumos. Gata!', 'Planta de la lumină: 12 cm, verde și puternică.') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ascundem presupunerea care nu s-a confirmat. Echipa a crezut că fasolea nu va crește deloc în întuneric, și s-a înșelat. Nu e o rușine. E tot un rezultat, și chiar unul interesant.' },
  { c: 'B', q: { text: 'Presupunerea echipei nu s-a confirmat. Ce face echipa?', rostit: null, var: ['o spune sincer', 'o ascunde', 'schimbă măsurătorile'], corect: 'o spune sincer', bine: 'Bravo! Un cercetător spune ce a aflat cu adevărat. Și presupunerile greșite ne învață ceva.', rau: 'Nu ascundem și nu schimbăm rezultatele. Spunem sincer: am crezut altceva, dar am aflat că…' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La final vin întrebările colegilor. Ascultăm toată întrebarea, mulțumim și răspundem pe scurt. Un coleg întreabă: Ce s-ar întâmpla dacă ați scoate planta din dulap? Echipa nu a încercat asta.', s: { obiecte: [{ k: 'ic', e: '🙋❓', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Nu știi răspunsul la întrebarea colegului. Ce spui?', rostit: null, var: ['Nu știm încă, dar putem afla.', 'Asta nu contează.', 'Nu mai puneți întrebări!'], corect: 'Nu știm încă, dar putem afla.', bine: 'Perfect! E un răspuns sincer și politicos. Întrebarea colegului poate deveni chiar următorul vostru proiect.', rau: 'Spunem sincer și politicos: Nu știm încă, dar putem afla. Poate fi chiar ideea pentru un nou proiect.' } },
  { c: 'B', poza: 'arata', t: 'Acum aplici tot ce ai învățat. Altă clasă a făcut proiectul Ziarul clasei, dar propozițiile prezentării s-au amestecat. Le punem în ordine.', s: { obiecte: ZIAR_AM } },
  { c: 'B', q: { text: 'Cu ce propoziție începe prezentarea?', rostit: null, var: ['Am vrut ca părinții să afle ce facem la școală.', 'Am tipărit treizeci de exemplare.', 'Am scris articolele și am făcut desenele.'], corect: 'Am vrut ca părinții să afle ce facem la școală.', bine: 'Corect! Este scopul proiectului, iar scopul vine în introducere.', rau: 'Tipăritul și scrisul sunt etape. Prezentarea începe cu scopul: Am vrut ca părinții să afle ce facem la școală.' }, s: { obiecte: lumina(ZIAR_AM, 'z2', '#bfdbfe') } },
  { c: 'B', q: { text: 'Ce propoziție vine la sfârșit?', rostit: null, var: ['Așadar, ziarul i-a apropiat pe părinți de clasă.', 'Am împărțit rolurile: reporteri și desenatori.'], corect: 'Așadar, ziarul i-a apropiat pe părinți de clasă.', bine: 'Bravo! Este concluzia, iar așadar o anunță. Împărțirea rolurilor a fost chiar prima etapă.', rau: 'Împărțirea rolurilor a fost prima etapă. La sfârșit vine concluzia, cu așadar.' }, s: { obiecte: lumina(ZIAR_AM, 'z3', '#bbf7d0') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi scopul, apoi etapele în ordinea timpului, apoi rezultatul și, la sfârșit, concluzia cu așadar.', s: { obiecte: ZIAR_OK } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum prezentăm un proiect.', s: { obiecte: [], card: { titlu: '⭐ Prezentăm un proiect', randuri: ['Proiectul: un scop, etape, un rezultat și o concluzie.', 'Firul timpului: mai întâi, apoi, după o săptămână, în cele din urmă.', 'Firul ideilor: întrebarea, ce am făcut, rezultatele, ce înseamnă.', 'Rezultatele le arătăm în tabel, sincer, chiar dacă ne surprind.', 'Încheiem cu concluzia, ce am face altfel și întrebările.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prezentăm scopul, etapele în ordinea timpului, rezultatele și concluzia legată de ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă ordinea cronologică?', null, 'ordinea timpului', ['ordinea alfabetică', 'ordinea mărimii'], 'Spunem etapele în ordinea în care s-au petrecut.'),
    b('Care este un cuvânt de timp?', null, 'după aceea', ['așadar', 'pentru că']),
    b('Ce spune concluzia?', null, 'ce înseamnă rezultatele', ['ce culoare avea posterul', 'numele echipei'], 'Concluzia se sprijină pe rezultate și începe adesea cu așadar.'),
    // mediu
    e('Unde arătăm cel mai bine rezultatele cu cifre?', null, 'într-un tabel', ['într-o poezie', 'nicăieri'], 'Un tabel arată rezultatele dintr-o privire.'),
    e('Ce cuvânt leagă două idei, arătând cauza?', null, 'pentru că', ['mai întâi', 'apoi'], 'Pentru că și de aceea țin firul ideilor; mai întâi și apoi țin firul timpului.'),
    e('În ce parte spunem ce am face altfel data viitoare?', null, 'în încheiere', ['în introducere', 'la prima etapă']),
    // de gândire
    e('Ca experimentul să fie corect, câte lucruri schimbăm între cele două ghivece?', null, 'unul singur', ['toate', 'niciunul'], 'Schimbăm un singur lucru, ca să știm ce anume a făcut diferența.'),
    e('Un coleg spune doar: A fost un proiect frumos. Ce lipsește?', null, 'rezultatele și concluzia', ['salutul', 'titlul cărții'], 'Colegii vor să afle ce ați obținut și ce înseamnă asta.'),
  ];
}
