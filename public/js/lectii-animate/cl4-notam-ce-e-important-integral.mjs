// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre notarea elementelor
// importante dintr-un scurt text de informare audiat – ce știm deja (textul de informare, cuvintele-cheie,
// întrebările ce, cine, unde, când, cât, cum, de ce); de ce luăm notițe (textul audiat nu se poate reasculta);
// ce este important (ce răspunde scopului și întrebărilor: nume, numere, date, cuvinte de specialitate) și ce nu
// notăm (salutul, glumele, părerile, ce nu ține de temă); cei trei timpi: înainte (tema, foaia cu titlu și rubrici),
// în timp ce ascultăm (cuvinte-cheie, cifre, nume proprii cu literă mare, prescurtări cunoscute, semnele ➜ și =),
// după (recitim, completăm, întrebăm politicos, povestim din notițe); formele notițelor (listă, fișă cu rubrici,
// schemă); capcane (scriem tot, părerea, numerele care sună asemănător, prescurtările inventate); aplicăm.
// Programa: CS 1.4 „notarea unor elemente considerate importante dintr-un scurt text de informare audiat”.
// Texte de informare originale: anunțul bibliotecii, „Barza albă” (pene albe și negre, cioc și picioare roșii,
// cuib pe stâlpi, acoperișuri, copaci; broaște, pești mici, insecte, șoareci; migratoare, iernează în Africa),
// vârful Moldoveanu (2544 m, Munții Făgăraș) și „Ziua Pământului” (22 aprilie). Profesor: Bipo.
// Variantele De bază și Completă: cl4-notam-ce-e-important(-complet).
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-notam-ce-e-important-integral', baza: 'cl4-notam-ce-e-important', titlu: 'Notăm ce este important dintr-un text audiat', icon: '📝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-notam-ce-e-important'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De ce luăm notițe', 'Ce este important', 'Înainte de ascultare', 'În timp ce ascultăm', 'După ascultare', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_A = '#bfdbfe', C_R = '#fecdd3', C_C = '#e0f2fe', C_F = '#fefce8';
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
// sursa (emoji + etichetă) în stânga și foaia de notițe în dreapta (titlu + rânduri)
const sursa = (e, l, lumina = false) => ({ k: 'src', e, l, x: 90, y: 120, m: 66, ...(lumina ? { lumina: true } : {}) });
const foaie = (e, l, titlu, randuri, lum = false) => [
  sursa(e, l, lum),
  box('ft', titlu, 50, C_G, 22, 390),
  ...coloanaCuv(randuri.map((r, i) => [`n${i}`, r]), 110, { m: 18, bg: C_F }, 56, 390),
];
const ATELIER = ['sâmbătă, ora 10', 'biblioteca orașului', 'atelier de benzi desenate', 'gratuit', 'aduc: creioane colorate'];
const STIM = [
  box('s1', 'textul de informare: informații adevărate', 80, C_A, 21),
  box('s2', 'cuvintele-cheie: cele mai importante cuvinte', 160, C_V, 21),
  box('s3', 'ce? cine? unde? când? cât? cum? de ce?', 250, C_G, 22),
];
const DEF = [
  box('d1', 'NOTIȚE = însemnări scurte, cu ce e important', 90, C_V, 21),
  box('d2', 'AUDIAT = ascultat', 180, C_C, 24),
  em('👂', 200, 290, 60, 'u'), em('✍️', 424, 290, 60, 'sc'),
];
const IMP = [
  box('i0', '✅ Notăm', 50, C_V, 24, 160),
  ...coloanaCuv([['i1', 'nume, locuri'], ['i2', 'numere, date'], ['i3', 'cuvinte de specialitate'], ['i4', 'răspunsuri la întrebări']], 120, { m: 18, bg: C_F }, 58, 160),
];
const NU = [
  box('x0', '❌ Nu notăm', 50, C_R, 24, 464),
  ...coloanaCuv([['x1', 'salutul'], ['x2', 'glumele'], ['x3', 'părerile vorbitorului'], ['x4', 'ce nu ține de temă']], 120, { m: 18, bg: C_F }, 58, 464),
];
const TIMPI = coloanaCuv([
  ['t1', 'ÎNAINTE: tema și foaia cu rubrici'],
  ['t2', 'ÎN TIMP CE ASCULTĂM: cuvinte-cheie'],
  ['t3', 'DUPĂ: recitim, completăm, povestim'],
], 110, { m: 21, bg: C_C }, 90);
const RUBRICI = ['Cum arată?', 'Unde își face cuibul?', 'Ce mănâncă?', 'Toamna?'];
const BARZA = ['Cum arată? mare, pene albe și negre', 'Cuibul? stâlpi, acoperișuri, copaci', 'Ce mănâncă? broaște, pești, insecte', 'Toamna? ➜ Africa', 'migratoare = pleacă în țări calde'];
const SEMNE = [
  box('s1', 'cuvinte-cheie, nu propoziții', 60, C_C, 20),
  box('s2', 'cifre: 2 544 m, 22 aprilie', 125, C_C, 20),
  box('s3', 'literă mare: Africa, Moldoveanu', 190, C_C, 20),
  box('s4', 'prescurtări cunoscute: km, kg, m, nr.', 255, C_C, 20),
  box('s5', '➜ ce urmează   = explicație', 320, C_C, 20),
];
const VARF = ['vârful Moldoveanu', 'cel mai înalt din România', 'Munții Făgăraș', '2 544 m'];
const FORME = [
  box('fo1', 'lista cu liniuțe', 70, C_C, 20, 110), box('fo2', 'fișa cu rubrici', 70, C_C, 20, 312), box('fo3', 'schema', 70, C_C, 20, 514),
  ...['– barza', '– cuib', '– Africa'].map((w, i) => box(`fo1${i}`, w, 150 + i * 50, C_F, 18, 110)),
  ...['Cum? …', 'Unde? …', 'Ce? …'].map((w, i) => box(`fo2${i}`, w, 150 + i * 50, C_F, 18, 312)),
  em('🕸️', 514, 200, 70, 'fo3a'), { k: 'fo3b', w: 'tema în mijloc', m: 16, c: C_G, x: 514, y: 270 },
];
const capcana = (e, w, bg = C_R) => [em(e, 312, 110, 90, 'cpe'), box('cpw', w, 260, bg, 20)];
const PAMANT = [
  box('c0', 'Ziua Pământului', 200, C_A, 26),
  box('c1', '22 aprilie', 60, C_F, 20, 160),
  box('c2', 'plantăm copaci', 60, C_F, 20, 464),
  box('c3', 'strângem gunoaiele', 130, C_F, 18, 160),
  box('c4', 'reciclăm: hârtie, plastic, sticlă', 290, C_F, 18),
  box('c5', '➜ containere separate', 350, C_F, 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre notițe: cum notăm ce este important dintr-un text pe care îl ascultăm.', s: { obiecte: [em('📝', 312, 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Ascultă un anunț de la radio. Biblioteca orașului organizează sâmbătă, la ora zece, un atelier de benzi desenate pentru copii. Intrarea este gratuită. Aduceți creioane colorate.', s: { obiecte: [sursa('📻', 'la radio', true)] } },
  { c: 'C', poza: 'gandeste', t: 'Sâmbătă… la bibliotecă… Dar la ce oră? Și ce trebuia să aduc?' },
  { c: 'B', poza: 'arata', t: 'Vezi? Când ascultăm, cuvintele trec repede, iar memoria nu le păstrează pe toate. Dacă notai câteva cuvinte, le aveai pe toate. Uite!', s: { obiecte: foaie('📻', 'la radio', 'Atelierul', ATELIER) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Textul de informare ne dă informații adevărate despre lume. Cuvintele-cheie sunt cele mai importante cuvinte dintr-un text.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi întrebările care ne ajută să înțelegem un text: ce, cine, unde, când, cât, cum și de ce.', s: { obiecte: cu(STIM, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ne oferă un text de informare?', var: ['informații adevărate despre lume', 'o întâmplare inventată', 'o poezie cu rimă'], corect: 'informații adevărate despre lume', bine: 'Corect! Despre animale, locuri, oameni sau întâmplări reale.', rau: 'Întâmplările inventate sunt în textele literare. Textul de informare ne dă informații adevărate.' }, s: { obiecte: STIM } },
  { c: 'B', q: { text: '„Pinguinii imperiali trăiesc în Antarctica, unde e foarte frig.” Care sunt cuvintele-cheie?', rostit: 'Pinguinii imperiali trăiesc în Antarctica, unde e foarte frig. Care sunt cuvintele-cheie?', var: ['pinguinii, Antarctica, frig', 'trăiesc, unde, e', 'foarte, în, unde'], corect: 'pinguinii, Antarctica, frig', bine: 'Bravo! Din aceste trei cuvinte îți amintești toată propoziția.', rau: 'Cuvintele mici, ca în, unde, foarte, nu poartă informația. Cheia: pinguinii, Antarctica, frig.' }, s: { obiecte: [em('🐧', 312, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci la notițe scriem doar cuvintele-cheie?' },

  // De ce luăm notițe
  { cap: 2, c: 'B', poza: 'arata', t: 'Aproape. Notițele sunt însemnări scurte, cu elementele importante dintr-un text. Un text audiat este un text ascultat. Pe el nu-l putem da înapoi ca pe o carte.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Notițele sunt pentru noi. Din ele trebuie să putem povesti apoi tot textul. Nu scriem propoziții întregi și frumoase, ci scurt și clar.', s: { obiecte: foaie('📻', 'la radio', 'Atelierul', ATELIER) } },
  { c: 'B', q: { text: 'Ce sunt notițele?', var: ['însemnări scurte, cu ce e important', 'tot textul, copiat cuvânt cu cuvânt', 'un desen frumos'], corect: 'însemnări scurte, cu ce e important', bine: 'Corect! Notițele păstrează doar ce e important.', rau: 'Nu copiem tot textul. Notițele sunt însemnări scurte, doar cu ce e important.' }, s: { obiecte: DEF } },
  { c: 'B', q: { text: 'De ce luăm notițe când ascultăm un text?', var: ['nu putem reasculta, iar memoria uită', 'ca să avem caietul plin', 'ca să nu mai ascultăm'], corect: 'nu putem reasculta, iar memoria uită', bine: 'Bravo! Notițele ne ajută să păstrăm ce am auzit.', rau: 'Un text ascultat trece repede și nu-l putem da înapoi. Notițele ne ajută să nu uităm.' } },

  // Ce este important
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce este important? Tot ce răspunde scopului nostru și întrebărilor ce, cine, unde, când, cât, cum, de ce. Mai ales numele, numerele, datele și cuvintele de specialitate.', s: { obiecte: IMP } },
  { c: 'B', poza: 'arata', t: 'Ce nu notăm? Salutul, glumele, părerile vorbitorului și tot ce nu ține de temă.', s: { obiecte: [...IMP, ...NU] } },
  { c: 'B', q: { text: 'Prezentatorul spune: „Bună dimineața, dragi ascultători!” Notăm?', rostit: 'Prezentatorul spune: Bună dimineața, dragi ascultători! Notăm?', var: ['nu, nu ține de temă', 'da, e important'], corect: 'nu, nu ține de temă', bine: 'Corect! Salutul nu este o informație despre temă.', rau: 'Salutul e politicos, dar nu e o informație despre temă. Nu îl notăm.' }, s: { obiecte: [...IMP, ...cu(NU, 'x1', { lumina: true })] } },
  { c: 'B', q: { text: 'Ce notăm dintr-un text despre ursul brun?', var: ['mănâncă fructe, miere și pește', 'prezentatorul iubește urșii', 'emisiunea a fost lungă'], corect: 'mănâncă fructe, miere și pește', bine: 'Bravo! Aceasta este o informație despre urs.', rau: 'Ce iubește prezentatorul e o părere, iar lungimea emisiunii nu e despre urs. Notăm ce mănâncă ursul.' }, s: { obiecte: [em('🐻', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Ce e important depinde și de scop. Pentru atelier, ne trebuie ziua, ora, locul și ce aducem. Restul poate lipsi.', s: { obiecte: foaie('📻', 'la radio', 'Atelierul', ATELIER) } },

  // Înainte de ascultare
  { cap: 4, c: 'B', poza: 'arata', t: 'Luarea notițelor are trei timpi: înainte de ascultare, în timp ce ascultăm și după.', s: { obiecte: TIMPI } },
  { c: 'B', poza: 'arata', t: 'Înainte, aflăm tema și pregătim foaia. Azi, la radio, se vorbește despre barza albă. Scriem titlul și rubricile, adică întrebările la care căutăm răspuns.', s: { obiecte: foaie('📻', 'la radio', 'Barza albă', RUBRICI) } },
  { c: 'B', q: { text: 'Ce scrii pe foaie înainte să asculți?', var: ['titlul și rubricile', 'tot textul', 'nimic'], corect: 'titlul și rubricile', bine: 'Corect! Rubricile îți arată ce informații să pândești.', rau: 'Înainte de ascultare, pregătim foaia: titlul și rubricile, adică întrebările.' }, s: { obiecte: cu(TIMPI, 't1', { lumina: true, bg: C_G }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu rubricile, știu ce să pândesc când ascult!' },

  // În timp ce ascultăm
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum ascultă. Barza albă este o pasăre mare, cu pene albe și negre. Are ciocul lung și picioarele roșii. Își face cuibul pe stâlpi, pe acoperișuri sau în copaci înalți.', s: { obiecte: foaie('📻', 'la radio', 'Barza albă', RUBRICI, true) } },
  { c: 'B', q: { text: 'Ce notezi la rubrica „Unde își face cuibul?”', rostit: 'Ce notezi la rubrica: Unde își face cuibul?', var: ['stâlpi, acoperișuri, copaci', 'pene albe și negre', 'cioc lung'], corect: 'stâlpi, acoperișuri, copaci', bine: 'Bravo! Penele și ciocul merg la rubrica Cum arată.', rau: 'Penele și ciocul arată cum e barza. Cuibul și-l face pe stâlpi, acoperișuri și copaci.' }, s: { obiecte: foaie('📻', 'la radio', 'Barza albă', [BARZA[0], RUBRICI[1], RUBRICI[2], RUBRICI[3]]) } },
  { c: 'B', poza: 'arata', t: 'Mai departe. Barza se hrănește cu broaște, pești mici, insecte și șoareci. Toamna pleacă în Africa, unde e cald. Primăvara se întoarce, adesea la același cuib. Este o pasăre migratoare.', s: { obiecte: foaie('📻', 'la radio', 'Barza albă', [BARZA[0], BARZA[1], RUBRICI[2], RUBRICI[3]], true) } },
  { c: 'B', q: { text: 'Ce notezi la rubrica „Toamna?”', rostit: 'Ce notezi la rubrica: Toamna?', var: ['pleacă în Africa', 'mănâncă broaște', 'are picioare roșii'], corect: 'pleacă în Africa', bine: 'Corect! Și scriem Africa cu literă mare, e un nume propriu.', rau: 'La rubrica Toamna scriem ce face barza toamna: pleacă în Africa.' }, s: { obiecte: foaie('📻', 'la radio', 'Barza albă', [...BARZA.slice(0, 3), RUBRICI[3]]) } },
  { c: 'B', poza: 'arata', t: 'Migratoare este un cuvânt de specialitate. Îl notăm, cu o explicație scurtă după semnul egal: pleacă toamna în țări calde.', s: { obiecte: foaie('📻', 'la radio', 'Barza albă', BARZA) } },
  { c: 'B', poza: 'arata', t: 'Ca să scriem repede, notăm cuvinte-cheie, nu propoziții. Numerele le scriem cu cifre, numele proprii cu literă mare. Folosim prescurtări cunoscute și semne: săgeata pentru ce urmează, egalul pentru o explicație.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Exersăm cu un număr. Ascultă: Cel mai înalt vârf din România este vârful Moldoveanu, din Munții Făgăraș. Are două mii cinci sute patruzeci și patru de metri.', s: { obiecte: [sursa('📻', 'la radio', true), box('ft', 'Vârful', 50, C_G, 22, 390)] } },
  { c: 'B', q: { text: 'Cum notezi repede înălțimea vârfului Moldoveanu?', var: ['2 544 m', 'două mii cinci sute patruzeci și patru de metri', 'foarte înalt'], corect: '2 544 m', bine: 'Bravo! Cu cifre și cu prescurtarea m, de la metri. Repede și exact.', rau: 'Cu litere durează prea mult, iar foarte înalt nu spune cât. Scriem cu cifre și cu prescurtarea m, de la metri.' }, s: { obiecte: foaie('📻', 'la radio', 'Vârful', VARF) } },

  // După ascultare
  { cap: 6, c: 'B', poza: 'arata', t: 'După ascultare, recitim notițele imediat și completăm ce am scris în grabă. Dacă ne lipsește ceva, întrebăm politicos: Puteți repeta, vă rog?', s: { obiecte: cu(TIMPI, 't3', { lumina: true, bg: C_G }) } },
  { c: 'B', poza: 'arata', t: 'Notițele pot avea mai multe forme: lista cu liniuțe, fișa cu rubrici, ca la barză, sau schema, cu tema în mijloc și informațiile în jur.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Proba notițelor bune: putem povesti textul doar din ele. Încearcă tu, din notițele despre barză.', s: { obiecte: foaie('📝', 'notițele', 'Barza albă', BARZA) } },
  { c: 'C', poza: 'bucuros', t: 'Barza albă este o pasăre mare, cu pene albe și negre. Își face cuibul pe stâlpi, pe acoperișuri sau în copaci. Mănâncă broaște, pești și insecte. Este migratoare: toamna pleacă în Africa.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Din câteva rânduri scurte ai refăcut tot textul. Asta înseamnă notițe bune.' },
  { c: 'B', q: { text: 'Cum verifici dacă notițele tale sunt bune?', var: ['povestești textul din ele', 'numeri cuvintele', 'le scrii cu litere frumoase'], corect: 'povestești textul din ele', bine: 'Corect! Notițele bune te ajută să refaci textul.', rau: 'Nu contează câte cuvinte sunt sau cât de frumos scrii. Notițele bune te ajută să povestești textul.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: vrem să scriem tot. Cât scriem o propoziție întreagă, vorbitorul a trecut mai departe și pierdem ce urmează.', s: { obiecte: [em('✍️', 200, 150, 80, 'x1'), em('💨', 424, 150, 80, 'x2'), box('x3', 'scriem tot ➜ pierdem ce urmează', 290, C_R, 21)] } },
  { c: 'B', q: { text: 'Care rând de notițe este cel mai bun?', var: ['barza: cuib pe stâlpi, acoperișuri', 'Barza albă își face cuibul pe stâlpi și pe acoperișuri.', 'barza, frumos, mare'], corect: 'barza: cuib pe stâlpi, acoperișuri', bine: 'Bravo! Scurt, dar păstrează informația.', rau: 'Propoziția întreagă durează prea mult, iar frumos, mare nu spune nimic important. Notițele sunt scurte și clare.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: notăm o părere sau o glumă. Dacă vorbitorul spune: Barza e pasărea mea preferată!, aceasta nu e o informație despre barză.', s: { obiecte: capcana('💭', 'Barza e pasărea mea preferată!') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: numerele care sună asemănător, ca șaisprezece și șaizeci. Ascultăm atent sfârșitul cuvântului. Dacă nu suntem siguri, întrebăm.', s: { obiecte: [box('y1', '16 – șaisprezece', 140, C_C, 24, 190), box('y2', '60 – șaizeci', 140, C_C, 24, 434), em('👂', 312, 290, 70, 'y3')] } },
  { c: 'B', q: { text: 'Ghidul spune: Cetatea are șaisprezece turnuri. Ce număr notezi?', var: ['16', '60', '6'], corect: '16', bine: 'Corect! Șaisprezece se termină în sprezece, deci e între zece și douăzeci.', rau: 'Ascultă sfârșitul: șaisprezece, nu șaizeci. Notăm șaisprezece, cu cifre.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: prescurtările inventate. Dacă scriu doar b pentru barză, peste o săptămână nu mai știu ce înseamnă. Folosim doar prescurtări cunoscute, ca km, kg, m sau nr.', s: { obiecte: capcana('❓', 'b. = ??? ', C_G) } },
  { c: 'B', q: { text: 'Care prescurtare este bună în notițe?', var: ['kg pentru kilograme', 'b pentru barză', 'p pentru pește'], corect: 'kg pentru kilograme', bine: 'Bravo! Prescurtarea kg o înțelege oricine, oricând.', rau: 'O literă inventată nu o mai înțelegi mai târziu. Prescurtarea kg este cunoscută de toți.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici totul. Tema: Ziua Pământului. Ascultă. Ziua Pământului se sărbătorește în fiecare an pe douăzeci și doi aprilie. În această zi, oamenii plantează copaci și strâng gunoaiele din parcuri.', s: { obiecte: [sursa('📻', 'la radio', true), box('ft', 'Ziua Pământului', 50, C_G, 22, 390)] } },
  { c: 'B', poza: 'arata', t: 'Copiii învață să recicleze: hârtia, plasticul și sticla se pun în containere separate. Așa, din ele se pot face lucruri noi.' },
  { c: 'B', q: { text: 'Ce dată notezi?', var: ['22 aprilie', '2 aprilie', '22 august'], corect: '22 aprilie', bine: 'Corect! Data o notăm scurt, cu cifre.', rau: 'Ai auzit: douăzeci și doi aprilie. Notăm data cu cifre.' } },
  { c: 'B', q: { text: 'Ce notezi despre reciclare?', var: ['hârtie, plastic, sticlă ➜ containere separate', 'oamenii sunt harnici', 'e o zi frumoasă'], corect: 'hârtie, plastic, sticlă ➜ containere separate', bine: 'Bravo! Cuvinte-cheie și o săgeată: scurt și clar.', rau: 'Oamenii sunt harnici și e o zi frumoasă sunt păreri. Notăm: hârtie, plastic, sticlă, în containere separate.' } },
  { c: 'B', poza: 'arata', t: 'De data aceasta facem notițele în schemă: tema în mijloc, informațiile în jur. Uite ce am păstrat.', s: { obiecte: PAMANT } },
  { c: 'C', poza: 'bucuros', t: 'Prezint din notițe: Pe douăzeci și doi aprilie este Ziua Pământului. Oamenii plantează copaci și strâng gunoaiele. Hârtia, plasticul și sticla se pun în containere separate.', s: { obiecte: cu(PAMANT, 'c0', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Notițele: însemnări scurte, cu ce e important.', 'Important: nume, numere, date, cuvinte de specialitate.', 'Nu notăm salutul, glumele sau părerile.', 'Înainte: tema și foaia cu rubrici.', 'În timp ce ascult: cuvinte-cheie, cifre, prescurtări, semne.', 'După: recitesc, completez, întreb politicos.', 'Proba: pot povesti textul din notițe.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Notițe: însemnări scurte.', 'Text audiat: text ascultat.', 'Rubrică: întrebarea de pe foaia de notițe.', 'Cuvânt de specialitate: cuvânt dintr-un anumit domeniu.', 'Schemă: tema în mijloc, informațiile în jur.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Notițele sunt însemnări scurte, cu elementele importante dintr-un text.',
    'Un text audiat este un text ascultat; nu-l putem da înapoi, de aceea luăm notițe.',
    'Notăm numele, numerele, datele, cuvintele de specialitate și răspunsurile la întrebări (ce, cine, unde, când, cât, cum, de ce).',
    'Nu notăm salutul, glumele, părerile vorbitorului și ce nu ține de temă.',
    'Înainte de ascultare: aflăm tema și pregătim foaia cu titlu și rubrici.',
    'În timp ce ascultăm: cuvinte-cheie, numere cu cifre, nume proprii cu literă mare, prescurtări cunoscute (km, kg, m, nr.), semne (➜, =).',
    'După ascultare: recitim, completăm, întrebăm politicos și povestim textul din notițe.',
    'Notițele pot fi o listă cu liniuțe, o fișă cu rubrici sau o schemă.',
  ],
  cuvinte: [
    { cuvant: 'notițe', sens: 'însemnări scurte, cu ce este important' },
    { cuvant: 'audiat', sens: 'ascultat' },
    { cuvant: 'rubrică', sens: 'întrebarea sau titlul unei părți de pe foaia de notițe' },
    { cuvant: 'cuvânt de specialitate', sens: 'cuvânt dintr-un anumit domeniu (de exemplu: migratoare)' },
    { cuvant: 'migratoare', sens: '(pasăre) care pleacă toamna în țări calde și se întoarce primăvara' },
  ],
  intrebari: [
    { q: 'Ce scrii pe foaie înainte să asculți un text?', r: 'Titlul (tema) și rubricile, adică întrebările la care caut răspuns.' },
    { q: 'Notează scurt: „Delfinul este un mamifer care trăiește în mări și oceane.”', r: 'delfin: mamifer, mări și oceane' },
    { q: 'Cum verifici dacă notițele tale sunt bune?', r: 'Încerc să povestesc textul doar din notițe.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Notăm scurt doar elementele importante despre temă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce sunt notițele?', null, 'însemnări scurte', ['un text copiat', 'un desen'], 'Notițele păstrează doar ce e important.'),
    e('Ce înseamnă un text audiat?', null, 'un text ascultat', ['un text desenat', 'un text scris de mână']),
    e('Cum scriem numerele în notițe?', null, 'cu cifre', ['cu litere', 'nu le scriem'], 'Cu cifre scriem mai repede.'),
    e('Notăm salutul vorbitorului?', null, 'nu', ['da'], 'Salutul nu este o informație despre temă.'),
    // mediu
    e('Ce faci înainte să asculți textul?', null, 'pregătești foaia cu rubrici', ['scrii tot textul', 'închizi caietul'], 'Înainte de ascultare aflăm tema și scriem întrebările.'),
    e('Care rând de notițe este cel mai bun?', null, 'veverița: alune, ghinde', ['Veverița mănâncă alune și ghinde.', 'veverița, drăguță, mică'], 'Notițele sunt scurte, dar păstrează informația.'),
    e('Vorbitorul spune: Mi se pare cea mai frumoasă pasăre! Notezi?', null, 'nu, e o părere', ['da, e important'], 'Păreri și glume nu sunt informații despre temă.'),
    e('Cum scrii în notițe numele „Dunărea”?', 'Cum scrii în notițe numele Dunărea?', 'cu literă mare', ['cu literă mică', 'nu îl scriu'], 'Numele proprii se scriu cu literă mare și în notițe.'),
    e('Care prescurtare este cunoscută?', null, 'km', ['dr. pentru drum', 'p. pentru pădure'], 'Folosim doar prescurtări pe care le înțelege oricine.'),
    // de gândire
    e('Ai auzit: În tabără vin șaptesprezece copii. Ce număr notezi?', null, '17', ['70', '7'], 'Ascultă sfârșitul cuvântului: sprezece înseamnă între zece și douăzeci.'),
    e('La ce rubrică notezi „iarna doarme în bârlog”?', 'La ce rubrică notezi: iarna doarme în bârlog?', 'Iarna?', ['Ce mănâncă?', 'Cum arată?'], 'Fiecare informație își are locul ei pe fișă.'),
    e('Ce semn folosești pentru o explicație scurtă: „migratoare … pleacă în țări calde”?', 'Ce semn folosești pentru o explicație scurtă între migratoare și pleacă în țări calde?', 'egalul (=)', ['săgeata (➜)', 'semnul întrebării'], 'Săgeata arată ce urmează, egalul arată o explicație.'),
    e('Cum verifici dacă notițele tale sunt bune?', null, 'povestești textul din ele', ['numeri rândurile', 'le arăți colegului'], 'Notițele bune te ajută să refaci textul.'),
    e('Nu ai auzit bine ora de plecare. Ce faci?', null, 'întreb politicos: Puteți repeta, vă rog?', ['scriu o oră la întâmplare', 'las rubrica goală și uit'], 'După ascultare, completăm ce lipsește.'),
  ];
}
