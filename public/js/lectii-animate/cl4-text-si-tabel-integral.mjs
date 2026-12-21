// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă „Din text în tabel și din tabel în
// text” – ce știm deja (tabelele din viața de zi cu zi, cuvintele-cheie); de ce folosim tabelul (ordonează, compară)
// și de ce textul (leagă ideile); părțile tabelului (titlul, capul de tabel, rândul, coloana, celula) și cum citim o
// informație (rândul + coloana); din text în tabel: pașii (rândurile = despre cine e vorba, coloanele = ce aflăm despre
// fiecare, cuvinte-cheie și cifre în celule, titlul), informațiile în altă ordine, celula fără răspuns (liniuța);
// din tabel în text: câte o propoziție întreagă pentru fiecare rând, propoziția de început și de încheiere, cuvintele
// de legătură (și, iar, dar, în schimb; mai întâi, apoi, la final), concluzia trasă dintr-o coloană; capcane
// (propoziția în celulă, textul telegrafic, informația inventată sau uitată; proba: refacem tabelul); aplicăm.
// Programa: CS 3.4 „transferarea informațiilor din text într-un tabel și dintr-un tabel într-un text”.
// Texte originale: „Ferma bunicului”, „Ce au citit colegii în noiembrie” și „Trei vârfuri din Carpați” (Moldoveanu
// 2544 m – Făgăraș, Omu 2505 m – Bucegi, Pietrosul Rodnei 2303 m – Rodnei), de Bipo. Profesor: Bipo.
// Variantele De bază și Completă: cl4-text-si-tabel(-complet).
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-text-si-tabel-integral', baza: 'cl4-text-si-tabel', titlu: 'Din text în tabel și din tabel în text', icon: '📋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-text-si-tabel'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Părțile tabelului', 'Din text în tabel: pașii', 'Completăm tabelul', 'Din tabel în text', 'Legăm propozițiile', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_A = '#bfdbfe', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const titlu = (w, k = 'tt') => ({ k, w, x: 312, y: 36, m: 24, c: C_G });

// un tabel desenat din cartonașe: cap = numele coloanelor; randuri = [cheie, ...celule]; gol = celule cu „?”, ascunse = celule cu „…”
function tabel(nume, xs, cap, randuri, { y0 = 95, dy = 56, gol = [], ascuns = false, m = 16, lum = [] } = {}) {
  return [
    titlu(nume),
    ...cap.map((w, i) => box(`h${i}`, w, y0, C_G, m, xs[i])),
    ...randuri.flatMap(([k, ...val], r) => val.map((w, i) => {
      const cheie = `${k}${i}`;
      const q = gol.includes(cheie);
      const o = { k: cheie, w: q ? '?' : i === 0 || !ascuns ? w : '…', box: true, m, x: xs[i], y: y0 + (r + 1) * dy };
      if (i === 0) o.bg = C_C; else if (q) o.bg = C_R;
      if (lum.includes(cheie)) Object.assign(o, { lumina: true, bg: C_G });
      return o;
    })),
  ];
}

const TABELE = [em('🗓️', 110, 120, 70, 'e1'), em('🍲', 250, 120, 70, 'e2'), em('🚆', 390, 120, 70, 'e3'), em('🏆', 520, 120, 70, 'e4'),
  { k: 'l', w: 'orarul • meniul • mersul trenurilor • clasamentul', m: 18, c: C_G, x: 312, y: 250 }];
const TERMENI = coloanaCuv([
  ['m1', 'titlul: spune despre ce este tabelul'],
  ['m2', 'capul de tabel: primul rând, cu numele coloanelor'],
  ['m3', 'rândul: merge de la stânga la dreapta'],
  ['m4', 'coloana: merge de sus în jos'],
  ['m5', 'celula: căsuța unde se întâlnesc rândul și coloana'],
], 70, { m: 18, bg: C_C }, 66);
const X3 = [130, 312, 494];
const ORAR_R = [['o1', '1', 'română', 'matematică'], ['o2', '2', 'matematică', 'științe'], ['o3', '3', 'engleză', 'muzică']];
const orar = (o = {}) => tabel('Orarul clasei', X3, ['ora', 'luni', 'marți'], ORAR_R, { y0: 110, dy: 62, m: 20, ...o });
const PASI5 = [
  { k: 'ph', w: 'Din text în tabel', m: 24, c: C_G, x: 312, y: 40 },
  ...coloanaCuv([
    ['s1', '1. Citesc tot textul, cu atenție.'],
    ['s2', '2. Despre cine e vorba? Acestea sunt rândurile.'],
    ['s3', '3. Ce aflu despre fiecare? Acestea sunt coloanele.'],
    ['s4', '4. Scriu cuvintele-cheie în celule.'],
    ['s5', '5. Dau un titlu tabelului.'],
  ], 100, { m: 18, bg: C_V }, 60),
];
const FERMA_T = [titlu('Ferma bunicului'), ...coloanaCuv([
  ['f0', 'Bunicul are la fermă vaci, oi și găini.'],
  ['f1', 'Cele 4 vaci stau în grajd și ne dau lapte.'],
  ['f2', 'Oile sunt 25. Ele ne dau lână și lapte și stau în țarc.'],
  ['f3', 'În coteț stau cele 30 de găini, care ne dau ouă.'],
], 100, { m: 17 }, 62)];
const X4 = [85, 225, 390, 550];
const CAP4 = ['animalul', 'câte sunt', 'folosul', 'unde stau'];
const FERMA = [['va', 'vaci', '4', 'lapte', 'grajd'], ['oi', 'oi', '25', 'lână, lapte', 'țarc'], ['ga', 'găini', '30', 'ouă', 'coteț']];
const CAI = ['ca', 'cai', '2', 'trag căruța', '–'];
const ferma = (o = {}) => tabel('Ferma bunicului', X4, CAP4, FERMA, o);
const CARTI_R = [['ma', 'Maria', 'o carte de basme', '120'], ['tu', 'Tudor', 'un atlas cu animale', '64'], ['io', 'Ioana', 'o carte despre planete', '90']];
const X3b = [110, 320, 520];
const carti = (o = {}) => tabel('Ce au citit colegii în noiembrie', X3b, ['elevul', 'cartea', 'pagini'], CARTI_R, { y0: 100, dy: 60, m: 18, ...o });
const prop = (w, bg = C_V) => box('prop', w, 340, bg, 18);
const LEG = [
  ...randCuv([['l1', 'și'], ['l2', 'iar'], ['l3', 'dar'], ['l4', 'în schimb']], 120, { m: 24, bg: C_V }),
  ...randCuv([['t1', 'mai întâi'], ['t2', 'apoi'], ['t3', 'după aceea'], ['t4', 'la final']], 250, { m: 20, bg: C_C }),
  { k: 'lt1', w: 'legăm și comparăm', m: 18, c: C_G, x: 312, y: 70 },
  { k: 'lt2', w: 'arătăm ordinea în timp', m: 18, c: C_G, x: 312, y: 200 },
];
const REVISTA = [titlu('Ce am citit în noiembrie'), ...coloanaCuv([
  ['x0', 'În noiembrie, trei colegi au citit câte o carte.'],
  ['x1', 'Maria a citit o carte de basme, de 120 de pagini.'],
  ['x2', 'Tudor a citit un atlas cu animale, de 64 de pagini,'],
  ['x3', 'iar Ioana, o carte despre planete, de 90 de pagini.'],
  ['x4', 'Cea mai lungă carte a citit-o Maria.'],
], 95, { m: 17, bg: C_C }, 56)];
const capcana = (rau, bine) => [
  { ...box('cr', rau, 130, C_R, 18), tai: true },
  em('⬇️', 312, 200, 40, 'cs'),
  box('cb', bine, 270, C_V, 24),
];
const VARF_T = [titlu('Trei vârfuri din Carpați'), ...coloanaCuv([
  ['v0', 'Cel mai înalt vârf este Moldoveanu (2 544 m),'],
  ['v1', 'din Munții Făgăraș.'],
  ['v2', 'Vârful Omu (2 505 m) se află în Munții Bucegi,'],
  ['v3', 'iar Pietrosul Rodnei (2 303 m), în Munții Rodnei.'],
], 100, { m: 17 }, 62), em('🏔️', 312, 340, 50, 'mt')];
const VARF_R = [['mo', 'Moldoveanu', 'Făgăraș', '2 544 m'], ['om', 'Omu', 'Bucegi', '2 505 m'], ['pr', 'Pietrosul Rodnei', 'Rodnei', '2 303 m']];
const varfuri = (o = {}) => tabel('Trei vârfuri din Carpați', [130, 330, 510], ['vârful', 'munții', 'înălțimea'], VARF_R, { y0: 100, dy: 62, m: 18, ...o });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre tabele: cum mutăm informațiile dintr-un text într-un tabel și dintr-un tabel într-un text.', s: { obiecte: [em('📋', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri am căutat în orar ce ore avem joi. Orarul e un tabel, nu-i așa?' },
  { c: 'B', poza: 'arata', t: 'Da! Tabelul ordonează informațiile pe rânduri și coloane și ne lasă să comparăm dintr-o privire. Textul, în schimb, leagă ideile în propoziții. Uneori avem nevoie de unul, alteori de celălalt.', s: { obiecte: [em('📋', 200, 150, 90, 'e1'), em('📄', 424, 150, 90, 'e2'), box('a', 'ordonează, compară', 280, C_V, 20, 200), box('b', 'leagă ideile', 280, C_A, 20, 424)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Întâlnești tabele peste tot: orarul clasei, meniul cantinei, mersul trenurilor, clasamentul unui campionat.', s: { obiecte: TABELE } },
  { c: 'B', poza: 'arata', t: 'Mai știi ce sunt cuvintele-cheie: cele mai importante cuvinte dintr-un text. Tocmai ele ajung în celulele tabelului.' },
  { c: 'B', q: { text: 'Care dintre acestea este un tabel?', var: ['orarul clasei', 'o poezie', 'o scrisoare'], corect: 'orarul clasei', bine: 'Corect! Orarul are rânduri și coloane: orele și zilele.', rau: 'Poezia și scrisoarea sunt texte. Orarul are rânduri și coloane, deci este un tabel.' }, s: { obiecte: TABELE } },
  { c: 'B', q: { text: 'Ce ne ajută tabelul să facem?', var: ['să comparăm repede informațiile', 'să rimăm versurile', 'să spunem o poveste'], corect: 'să comparăm repede informațiile', bine: 'Bravo! Informațiile stau în ordine, una lângă alta.', rau: 'Tabelul nu are rime și nu spune povești. El ordonează informațiile, ca să le comparăm repede.' } },

  // Părțile tabelului
  { cap: 2, c: 'B', poza: 'arata', t: 'Părțile tabelului. Titlul spune despre ce este. Capul de tabel este primul rând, cu numele coloanelor. Rândul merge de la stânga la dreapta, coloana de sus în jos. Celula este căsuța unde se întâlnesc.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Uite un tabel mic: orarul clasei, pentru luni și marți. Capul de tabel are: ora, luni, marți.', s: { obiecte: orar({ lum: [] }) } },
  { c: 'B', poza: 'arata', t: 'Ca să găsim o informație, căutăm rândul și coloana. Unde se întâlnesc, în celulă, e răspunsul. Ce oră avem marți, a doua? Rândul doi, coloana marți: științe.', s: { obiecte: orar({ lum: ['o22'] }) } },
  { c: 'B', q: { text: 'În orar: ce oră avem luni, a treia?', var: ['engleză', 'muzică', 'matematică'], corect: 'engleză', bine: 'Corect! Rândul trei, coloana luni: engleză.', rau: 'Caută rândul trei și coloana luni. Unde se întâlnesc scrie engleză.' }, s: { obiecte: orar() } },
  { c: 'B', q: { text: 'Cum se numește primul rând, cu numele coloanelor?', var: ['capul de tabel', 'celula', 'titlul'], corect: 'capul de tabel', bine: 'Bravo! Capul de tabel ne spune ce scriem în fiecare coloană.', rau: 'Titlul stă deasupra tabelului. Primul rând, cu numele coloanelor, este capul de tabel.' }, s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este celula?', var: ['căsuța unde se întâlnesc rândul și coloana', 'tot primul rând', 'titlul tabelului'], corect: 'căsuța unde se întâlnesc rândul și coloana', bine: 'Corect! În celulă scriem o informație scurtă.', rau: 'Celula este o singură căsuță: acolo unde se întâlnesc un rând și o coloană.' }, s: { obiecte: cu(TERMENI, 'm5', { lumina: true, bg: C_G }) } },

  // Din text în tabel: pașii
  { cap: 3, c: 'B', poza: 'arata', t: 'Din text în tabel lucrăm în cinci pași. Despre cine este vorba ne dă rândurile. Ce aflăm despre fiecare ne dă coloanele. Apoi scriem cuvintele-cheie în celule și dăm un titlu.', s: { obiecte: PASI5 } },
  { c: 'B', poza: 'arata', t: 'Citește textul cu mine. Bunicul are la fermă vaci, oi și găini. Cele patru vaci stau în grajd și ne dau lapte.', s: { obiecte: lumina(FERMA_T, ['f0', 'f1']) } },
  { c: 'B', poza: 'arata', t: 'Oile sunt douăzeci și cinci. Ele ne dau lână și lapte și stau în țarc. În coteț stau cele treizeci de găini, care ne dau ouă.', s: { obiecte: lumina(FERMA_T, ['f2', 'f3']) } },
  { c: 'B', q: { text: 'Despre cine este vorba în text? Acestea vor fi rândurile.', var: ['vaci, oi, găini', 'lapte, lână, ouă', 'grajd, țarc, coteț'], corect: 'vaci, oi, găini', bine: 'Corect! Textul vorbește despre trei animale: fiecare primește un rând.', rau: 'Laptele și grajdul sunt lucruri pe care le aflăm despre animale. Textul este despre vaci, oi și găini.' }, s: { obiecte: lumina(FERMA_T, 'f0') } },
  { c: 'B', q: { text: 'Ce aflăm despre fiecare animal? Acestea vor fi coloanele.', var: ['câte sunt, folosul, unde stau', 'doar numele lor', 'ce culoare au'], corect: 'câte sunt, folosul, unde stau', bine: 'Bravo! Acestea vor fi numele coloanelor, în capul de tabel.', rau: 'Textul nu spune ce culoare au. Despre fiecare aflăm câte sunt, ce folos aduc și unde stau.' }, s: { obiecte: FERMA_T } },
  { c: 'B', poza: 'arata', t: 'Capul de tabel va fi: animalul, câte sunt, folosul, unde stau. Fiecare animal primește un rând. Tabelul e gata de completat.', s: { obiecte: ferma({ ascuns: true }) } },

  // Completăm tabelul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum căutăm cuvintele-cheie. Atenție: informațiile nu vin mereu în aceeași ordine. La vaci, textul spune întâi câte sunt. La găini, spune întâi unde stau. Tabelul le așază pe toate la locul lor.', s: { obiecte: lumina(FERMA_T, ['f1', 'f3']) } },
  { c: 'B', q: { text: 'Ce scriem pe rândul oilor, în coloana „folosul”?', rostit: 'Ce scriem pe rândul oilor, în coloana folosul?', var: ['lână, lapte', 'ouă', 'țarc'], corect: 'lână, lapte', bine: 'Corect! Doar cuvintele-cheie, despărțite prin virgulă.', rau: 'Țarcul arată unde stau, iar ouăle sunt de la găini. Oile ne dau lână și lapte.' }, s: { obiecte: ferma({ ascuns: true, gol: ['oi2'] }) } },
  { c: 'B', q: { text: 'Ce scriem pe rândul găinilor, în coloana „câte sunt”?', rostit: 'Ce scriem pe rândul găinilor, în coloana câte sunt?', var: ['30', '25', '4'], corect: '30', bine: 'Bravo! Numărul îl scriem cu cifre.', rau: 'Textul spune: în coteț stau cele treizeci de găini. Scriem treizeci, cu cifre.' }, s: { obiecte: ferma({ ascuns: true, gol: ['ga1'] }) } },
  { c: 'B', poza: 'arata', t: 'Iată tabelul completat. În celule am scris doar cuvinte-cheie și numere cu cifre, nu propoziții întregi. Acum vezi dintr-o privire care animale ne dau lapte.', s: { obiecte: ferma({ lum: ['va2', 'oi2'] }) } },
  { c: 'B', poza: 'arata', t: 'Textul mai are o propoziție: Bunicul are și doi cai, care trag căruța. Dar nu spune unde stau caii.', s: { obiecte: tabel('Ferma bunicului', X4, CAP4, [...FERMA, CAI], { gol: ['ca4'] }) } },
  { c: 'B', q: { text: 'Textul nu spune unde stau caii. Ce scriem în celulă?', var: ['o liniuță', 'grajd', 'coteț'], corect: 'o liniuță', bine: 'Corect! Nu ghicim și nu inventăm. Liniuța arată că textul nu are informația.', rau: 'Poate stau în grajd, dar textul nu spune. Nu inventăm: punem o liniuță.' }, s: { obiecte: tabel('Ferma bunicului', X4, CAP4, [...FERMA, CAI], { gol: ['ca4'] }) } },

  // Din tabel în text
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum drumul invers. Iată tabelul: Ce au citit colegii în noiembrie. Din el scriem un text pentru revista clasei.', s: { obiecte: carti() } },
  { c: 'B', poza: 'arata', t: 'Fiecare rând devine o propoziție întreagă. Rândul Mariei devine: Maria a citit o carte de basme, de o sută douăzeci de pagini.', s: { obiecte: [...carti({ lum: ['ma0', 'ma1', 'ma2'] }), prop('Maria a citit o carte de basme, de 120 de pagini.')] } },
  { c: 'C', poza: 'bucuros', t: 'Încerc eu rândul lui Tudor: Tudor a citit un atlas cu animale, de șaizeci și patru de pagini.', s: { obiecte: [...carti({ lum: ['tu0', 'tu1', 'tu2'] }), prop('Tudor a citit un atlas cu animale, de 64 de pagini.')] } },
  { c: 'B', q: { text: 'Care propoziție este făcută corect din rândul Ioanei?', var: ['Ioana a citit o carte despre planete, de 90 de pagini.', 'Ioana, planete, 90.', 'Ioana a citit o carte despre animale.'], corect: 'Ioana a citit o carte despre planete, de 90 de pagini.', bine: 'Bravo! Ai folosit toate celulele rândului, într-o propoziție întreagă.', rau: 'Ioana, planete, nouăzeci sunt doar cuvinte puse unul lângă altul. Iar cartea despre animale e a lui Tudor.' }, s: { obiecte: carti({ lum: ['io0', 'io1', 'io2'] }) } },
  { c: 'B', poza: 'arata', t: 'Textul mai are o propoziție de început, care spune despre ce este vorba, și poate avea una de încheiere. Ele nu schimbă informațiile din tabel.', s: { obiecte: carti() } },
  { c: 'B', q: { text: 'Care poate fi propoziția de început a textului?', var: ['În noiembrie, trei colegi au citit câte o carte.', 'Ioana are o pisică.', 'Cartea are coperta roșie.'], corect: 'În noiembrie, trei colegi au citit câte o carte.', bine: 'Corect! Ea anunță despre ce va fi textul, fără să inventeze nimic.', rau: 'Tabelul nu spune nimic despre pisici sau coperte. Începutul anunță tema: trei colegi au citit câte o carte.' }, s: { obiecte: carti() } },

  // Legăm propozițiile
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca textul să curgă, legăm propozițiile cu cuvinte de legătură: și, iar, dar, în schimb. Când rândurile arată o ordine în timp, folosim: mai întâi, apoi, după aceea, la final.', s: { obiecte: LEG } },
  { c: 'B', q: { text: '„Tudor a citit 64 de pagini, … Ioana a citit 90.” Ce cuvânt potrivim?', rostit: 'Tudor a citit șaizeci și patru de pagini, ... Ioana a citit nouăzeci. Ce cuvânt potrivim?', var: ['iar', 'deci', 'pentru că'], corect: 'iar', bine: 'Bravo! Iar leagă două informații puse una lângă alta.', rau: 'Deci și pentru că arată o cauză sau o concluzie. Aici punem două informații alături: iar.' }, s: { obiecte: lumina(LEG, 'l2') } },
  { c: 'B', poza: 'arata', t: 'Tabelul ne ajută și să tragem o concluzie. Citim coloana pagini, de sus în jos: o sută douăzeci, șaizeci și patru, nouăzeci. Concluzia: Maria a citit cea mai lungă carte.', s: { obiecte: carti({ lum: ['ma2', 'tu2', 'io2'] }) } },
  { c: 'B', q: { text: 'Cine a citit cea mai scurtă carte?', var: ['Tudor', 'Maria', 'Ioana'], corect: 'Tudor', bine: 'Corect! Șaizeci și patru este cel mai mic număr din coloana pagini.', rau: 'Compară coloana pagini: șaizeci și patru este cel mai mic număr. E rândul lui Tudor.' }, s: { obiecte: carti({ lum: ['ma2', 'tu2', 'io2'] }) } },
  { c: 'B', poza: 'bucuros', t: 'Iată textul întreg pentru revistă: propoziția de început, câte o propoziție pentru fiecare rând, legate cu iar, și concluzia la sfârșit.', s: { obiecte: REVISTA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: copiem în celulă toată propoziția. În coloana câte sunt nu scriem: Cele patru vaci stau în grajd. Scriem doar patru, cu cifre.', s: { obiecte: capcana('Cele 4 vaci stau în grajd și ne dau lapte.', '4') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană apare la drumul invers: textul telegrafic. Tudor, atlas, șaizeci și patru sunt doar cuvintele din celule. Le facem propoziție întreagă.', s: { obiecte: capcana('Tudor, atlas, 64.', 'Tudor a citit un atlas.') } },
  { c: 'B', q: { text: 'Care rând de text NU este telegrafic?', var: ['Maria a citit o carte de basme.', 'Maria, basme, 120.', 'Maria – basme.'], corect: 'Maria a citit o carte de basme.', bine: 'Bravo! Este o propoziție întreagă, cu înțeles.', rau: 'Cuvintele puse unul lângă altul formează un text telegrafic. Propoziția întreagă este: Maria a citit o carte de basme.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: uităm ceva sau adăugăm ce nu e în tabel. Ca probă, refacem tabelul din textul nostru. Dacă iese la fel, textul e bun: nimic uitat, nimic inventat.', s: { obiecte: [em('🔍', 312, 120, 90, 'lupa'), box('pb', 'Proba: refac tabelul din text.', 270, C_V, 22)] } },
  { c: 'B', q: { text: 'Un coleg scrie: „Ioana a citit o carte despre planete, de 90 de pagini, și i-a plăcut mult.” Ce greșeală are?', rostit: 'Un coleg scrie: Ioana a citit o carte despre planete, de nouăzeci de pagini, și i-a plăcut mult. Ce greșeală are?', var: ['a adăugat ceva ce nu e în tabel', 'a uitat numărul de pagini', 'a schimbat numele'], corect: 'a adăugat ceva ce nu e în tabel', bine: 'Corect! Tabelul nu spune dacă i-a plăcut cartea. Asta e o invenție.', rau: 'Numărul de pagini și numele sunt bune. Dar tabelul nu spune dacă i-a plăcut cartea: aceasta e adăugată.' }, s: { obiecte: carti({ lum: ['io0', 'io1', 'io2'] }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici totul. Citește cu mine textul de pe tablă. Cel mai înalt vârf este Moldoveanu, din Munții Făgăraș. Vârful Omu se află în Munții Bucegi, iar Pietrosul Rodnei, în Munții Rodnei. Înălțimile le vezi scrise cu cifre.', s: { obiecte: VARF_T } },
  { c: 'B', poza: 'arata', t: 'Facem tabelul. Rândurile sunt cele trei vârfuri. Coloanele sunt munții din care fac parte și înălțimea lor.', s: { obiecte: varfuri({ ascuns: true }) } },
  { c: 'B', q: { text: 'Ce scrii pe rândul vârfului Omu, în coloana „munții”?', rostit: 'Ce scrii pe rândul vârfului Omu, în coloana munții?', var: ['Bucegi', 'Făgăraș', 'Rodnei'], corect: 'Bucegi', bine: 'Corect! Vârful Omu se află în Munții Bucegi.', rau: 'Textul spune: Vârful Omu se află în Munții Bucegi.' }, s: { obiecte: varfuri({ ascuns: true, gol: ['om1'] }) } },
  { c: 'B', q: { text: 'Ce înălțime scrii pe rândul vârfului Pietrosul Rodnei?', var: ['2 303 m', '2 505 m', '2 544 m'], corect: '2 303 m', bine: 'Bravo! Ai găsit numărul potrivit, chiar dacă în text era la sfârșit.', rau: 'Caută în text Pietrosul Rodnei: lângă el scrie două mii trei sute trei metri.' }, s: { obiecte: varfuri({ ascuns: true, gol: ['pr2'] }) } },
  { c: 'B', q: { text: 'Ce concluzie tragi din coloana „înălțimea”?', rostit: 'Ce concluzie tragi din coloana înălțimea?', var: ['Moldoveanu este cel mai înalt dintre cele trei', 'Omu este cel mai jos', 'toate au aceeași înălțime'], corect: 'Moldoveanu este cel mai înalt dintre cele trei', bine: 'Excelent! Ai comparat numerele din coloană, de sus în jos.', rau: 'Compară numerele din coloană: cel mai mare este la Moldoveanu, cel mai mic la Pietrosul Rodnei.' }, s: { obiecte: varfuri({ lum: ['mo2', 'om2', 'pr2'] }) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai trecut textul în tabel și ai tras o concluzie din el. Acum ai putea scrie și textul înapoi, din tabel, cu propoziții întregi.', s: { obiecte: varfuri() } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Tabelul ordonează informațiile; textul le leagă.', 'Părțile: titlul, capul de tabel, rândul, coloana, celula.', 'Din text în tabel: rândurile spun despre cine e vorba, coloanele ce aflăm.', 'În celule: cuvinte-cheie și cifre. Fără răspuns: o liniuță.', 'Din tabel în text: câte o propoziție întreagă pentru fiecare rând.', 'Legăm cu și, iar, dar, în schimb, apoi, la final.', 'Proba: nimic uitat, nimic inventat.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Capul de tabel: primul rând, cu numele coloanelor.', 'Rândul: de la stânga la dreapta.', 'Coloana: de sus în jos.', 'Celula: căsuța unde se întâlnesc rândul și coloana.', 'Text telegrafic: cuvinte puse unul lângă altul, fără propoziții.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Tabelul ordonează informațiile pe rânduri și coloane și ne ajută să comparăm. Textul leagă ideile în propoziții.',
    'Părțile tabelului: titlul, capul de tabel (primul rând), rândurile, coloanele, celulele.',
    'O informație o găsim acolo unde se întâlnesc rândul și coloana.',
    'Din text în tabel: rândurile = despre cine este vorba; coloanele = ce aflăm despre fiecare; în celule scriem cuvinte-cheie și cifre.',
    'Dacă textul nu are informația pentru o celulă, punem o liniuță. Nu inventăm.',
    'Din tabel în text: fiecare rând devine o propoziție întreagă; adăugăm o propoziție de început și una de încheiere.',
    'Legăm propozițiile cu „și”, „iar”, „dar”, „în schimb”, „mai întâi”, „apoi”, „la final”.',
    'Proba: refacem tabelul din textul scris – nimic uitat, nimic inventat.',
  ],
  cuvinte: [
    { cuvant: 'capul de tabel', sens: 'primul rând al tabelului, cu numele coloanelor' },
    { cuvant: 'rând', sens: 'șir de celule de la stânga la dreapta' },
    { cuvant: 'coloană', sens: 'șir de celule de sus în jos' },
    { cuvant: 'celulă', sens: 'căsuța unde se întâlnesc un rând și o coloană' },
    { cuvant: 'text telegrafic', sens: 'cuvinte puse unul lângă altul, fără propoziții întregi' },
  ],
  intrebari: [
    { q: 'Transformă în tabel: „Andrei are 9 ani și iubește înotul. Ilinca are 10 ani și iubește dansul.”', r: 'Cap de tabel: copilul | vârsta | sportul. Rânduri: Andrei | 9 | înot; Ilinca | 10 | dans.' },
    { q: 'Ce scrii într-o celulă când textul nu are informația?', r: 'o liniuță (–)' },
    { q: 'Scrie o propoziție întreagă din rândul: „luni | piscină | ora 16”.', r: 'De exemplu: Luni, la ora 16, merg la piscină.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rândurile spun despre cine e vorba, coloanele spun ce aflăm despre fiecare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește căsuța unde se întâlnesc rândul și coloana?', null, 'celula', ['titlul', 'capul de tabel'], 'Celula este o singură căsuță.'),
    e('Cum merge o coloană?', null, 'de sus în jos', ['de la stânga la dreapta', 'pe diagonală'], 'Rândul merge culcat, coloana în picioare.'),
    e('Ce scriem în capul de tabel?', null, 'numele coloanelor', ['tot textul', 'concluzia'], 'Capul de tabel este primul rând.'),
    e('Ce scriem în celulele tabelului?', null, 'cuvinte-cheie și cifre', ['propoziții lungi', 'desene'], 'În tabel scriem scurt.'),
    // mediu
    e('Textul: „Pisica Mița are 3 ani, iar cățelul Rex are 5 ani.” Ce scrii la vârsta lui Rex?', 'Textul spune: Pisica Mița are trei ani, iar cățelul Rex are cinci ani. Ce scrii la vârsta lui Rex?', '5', ['3', 'Mița'], 'Caută rândul lui Rex și coloana vârsta.'),
    e('Textul nu spune ce culoare are cățelul. Ce scrii în celulă?', null, 'o liniuță', ['maro', 'alb'], 'Nu inventăm: punem o liniuță.'),
    e('Care propoziție e făcută din rândul „marți | bibliotecă | șah”?', 'Care propoziție e făcută din rândul: marți, bibliotecă, șah?', 'Marți jucăm șah la bibliotecă.', ['Marți, bibliotecă, șah.', 'Joi jucăm șah la bibliotecă.'], 'Facem o propoziție întreagă, cu toate celulele rândului.'),
    e('Ce cuvânt de legătură potrivești: „Ana are 9 ani, … Dan are 10.”?', 'Ce cuvânt de legătură potrivești: Ana are nouă ani, ... Dan are zece?', 'iar', ['deci', 'deodată'], 'Iar pune două informații una lângă alta.'),
    e('Despre un text cu trei fructe, ce vor fi rândurile tabelului?', null, 'cele trei fructe', ['culorile', 'gusturile'], 'Rândurile sunt despre cine sau ce este vorba.'),
    // de gândire
    e('Un coleg scrie „Ioana, planete, 90.”. Ce greșeală are textul lui?', 'Un coleg scrie: Ioana, planete, nouăzeci. Ce greșeală are textul lui?', 'este telegrafic', ['are prea multe propoziții', 'are o informație inventată'], 'Din celule facem propoziții întregi.'),
    e('În tabel, Vlad a alergat 300 m, Mara 500 m, Ionuț 400 m. Cine a alergat cel mai mult?', 'În tabel, Vlad a alergat trei sute de metri, Mara cinci sute, iar Ionuț patru sute. Cine a alergat cel mai mult?', 'Mara', ['Vlad', 'Ionuț'], 'Compară numerele din coloană.'),
    e('Cum verifici textul scris dintr-un tabel?', null, 'refaci tabelul din text', ['numeri cuvintele', 'schimbi titlul'], 'Dacă tabelul iese la fel, textul e complet.'),
    e('Programul are rândurile: ora 8, ora 10, ora 12. Ce cuvinte de legătură folosești în text?', 'Programul are rândurile: ora opt, ora zece, ora douăsprezece. Ce cuvinte de legătură folosești în text?', 'mai întâi, apoi, la final', ['dar, iar, însă', 'deci, așadar'], 'Rândurile arată o ordine în timp.'),
    e('Textul: „Lucia citește 20 de pagini pe zi și îi place să deseneze.” Tabelul are coloanele: nume, pagini pe zi. Ce NU intră în tabel?', 'Textul: Lucia citește douăzeci de pagini pe zi și îi place să deseneze. Tabelul are coloanele: nume, pagini pe zi. Ce nu intră în tabel?', 'că îi place să deseneze', ['numele Luciei', 'numărul de pagini'], 'În tabel intră doar ce cere capul de tabel.'),
  ];
}
