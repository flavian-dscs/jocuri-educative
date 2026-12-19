// Limba și literatura română, clasa a IV-a (varianta Completă): notăm ce este important dintr-un scurt text de
// informare audiat, pe larg – termenii: textul de informare (informații adevărate), audiat (ascultat), notițele
// (însemnări scurte), elementele importante (ce răspunde scopului și întrebărilor: ce, cine, unde, când, cât, cum,
// de ce; nume, numere, date, cuvinte de specialitate); cei trei timpi: înainte (scopul, foaia cu rubrici), în timp ce
// ascultăm (cuvinte-cheie), după (recitim, completăm, întrebăm, povestim); trei forme de notițe (lista cu liniuțe,
// fișa cu rubrici, schema); scrisul rapid: cifre, prescurtări cunoscute (km, kg, nr.), semne (săgeata, egalul);
// capcane: vrem să scriem tot, notăm o părere sau o glumă, numerele care sună asemănător (paisprezece, patruzeci),
// prescurtări inventate; aplicăm: notițe în schemă și o scurtă prezentare orală din notițe.
// Varianta De bază: cl4-notam-ce-e-important. Texte de informare originale: anunțul excursiei, „Ariciul” (mamifer cu
// țepi, activ noaptea, mănâncă insecte, melci, râme, se strânge ghem, hibernează), „Licuriciul” (insectă care
// luminează, lumina aproape nu încălzește) și „Ziua Mondială a Apei” (22 martie; cea mai mare parte a apei de pe
// Pământ este sărată). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-notam-ce-e-important-complet', baza: 'cl4-notam-ce-e-important', titlu: 'Notăm ce este important dintr-un text audiat', icon: '📝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-notam-ce-e-important'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// sursa (emoji + etichetă) în stânga și foaia de notițe în dreapta (titlu + rânduri)
const sursa = (e, l, lumina = false) => ({ k: 'src', e, l, x: 90, y: 120, m: 66, ...(lumina ? { lumina: true } : {}) });
const foaie = (e, l, titlu, randuri, alt = {}) => [
  sursa(e, l),
  { k: 'ft', w: titlu, box: true, bg: '#fde68a', m: 22, x: 390, y: 50 },
  ...coloanaCuv(randuri.map((r, i) => [`n${i}`, r]), 110, { m: 18, bg: '#fefce8', ...alt }, 56, 390),
];
const ANUNT = ['vineri, excursie: Grădina Botanică', 'plecarea: ora 8:30, în fața școlii', 'luăm: apă, gustare, caiet'];
const TIMPI = coloanaCuv([
  ['t1', 'ÎNAINTE: scopul și foaia cu rubrici'],
  ['t2', 'ÎN TIMP CE ASCULTĂM: cuvinte-cheie'],
  ['t3', 'DUPĂ: recitim, completăm, povestim'],
], 110, { m: 21, bg: '#e0f2fe' }, 90);
const RUBRICI = ['Ce este?', 'Când e activ?', 'Ce mănâncă?', 'Cum se apără?', 'Iarna?'];
const ARICI = ['Ce este? mamifer mic, cu țepi', 'Când e activ? noaptea', 'Ce mănâncă? insecte, melci, râme', 'Cum se apără? se strânge ghem', 'Iarna? hibernează = doarme adânc'];
const FORME = [
  { k: 'fo1', w: 'lista cu liniuțe', box: true, bg: '#e0f2fe', m: 20, x: 110, y: 70 },
  { k: 'fo2', w: 'fișa cu rubrici', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 70 },
  { k: 'fo3', w: 'schema', box: true, bg: '#e0f2fe', m: 20, x: 514, y: 70 },
  ...['– stup', '– regină', '– miere'].map((w, i) => ({ k: `fo1${i}`, w, box: true, bg: '#fefce8', m: 18, x: 110, y: 150 + i * 50 })),
  ...['Ce? …', 'Unde? …', 'Când? …'].map((w, i) => ({ k: `fo2${i}`, w, box: true, bg: '#fefce8', m: 18, x: 312, y: 150 + i * 50 })),
  { k: 'fo3a', e: '🕸️', x: 514, y: 200, m: 70 },
  { k: 'fo3b', w: 'tema în mijloc', m: 16, c: '#fde68a', x: 514, y: 270 },
];
const SEMNE = [
  { k: 's1', w: 'cifre: 2 500, 22 martie', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 80 },
  { k: 's2', w: 'prescurtări cunoscute: km, kg, nr.', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 150 },
  { k: 's3', w: '➜ pentru ce urmează: nectar ➜ miere', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 220 },
  { k: 's4', w: '= pentru explicație: hibernează = doarme', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 290 },
];
const LICURICI_GRESIT = ['Licuriciul este o insectă care luminează noaptea.', 'lumina', 'vara'];
const LICURICI = ['insectă, luminează noaptea', 'lumina: rece, aproape nu încălzește', 'vara, în poieni umede', 'lumina ➜ se găsesc unii pe alții'];
const APA = [
  { k: 'c0', w: 'APA', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 200 },
  { k: 'c1', w: '22 martie: Ziua Mondială a Apei', box: true, bg: '#fefce8', m: 18, x: 312, y: 60 },
  { k: 'c2', w: 'cea mai mare parte: sărată, mări și oceane', box: true, bg: '#fefce8', m: 18, x: 312, y: 120 },
  { k: 'c3', w: 'apă dulce: puțină', box: true, bg: '#fefce8', m: 18, x: 140, y: 290 },
  { k: 'c4', w: 'economisim: închidem robinetul', box: true, bg: '#fefce8', m: 18, x: 450, y: 290 },
  { k: 'c5', w: 'reparăm robinetele care picură', box: true, bg: '#fefce8', m: 18, x: 450, y: 350 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să luăm notițe dintr-un text ascultat: ce notăm, cum scriem repede și cum folosim apoi notițele.' },
  { c: 'B', poza: 'arata', t: 'Ascultă un anunț. Vineri, clasa noastră merge în excursie la Grădina Botanică. Plecăm la ora opt și jumătate, din fața școlii. Fiecare ia o sticlă cu apă, o gustare și un caiet.', s: { obiecte: [sursa('📢', 'anunțul', true)] } },
  { c: 'C', poza: 'gandeste', t: 'Vineri… la ora opt și ceva… Și mai era ceva de luat, dar am uitat ce.' },
  { c: 'B', q: { text: 'Ce ar fi trebuit să notezi din anunț?', rostit: null, var: ['ziua, ora, locul, ce luăm', 'tot anunțul, cuvânt cu cuvânt', 'doar ziua'], corect: 'ziua, ora, locul, ce luăm', bine: 'Bravo! Acestea sunt elementele importante: fără ele, nu ajungi la timp și nu ai ce-ți trebuie.', rau: 'Tot anunțul e prea mult, iar doar ziua e prea puțin. Important este: ziua, ora, locul și ce luăm.' }, s: { obiecte: foaie('📢', 'anunțul', 'Excursia', ANUNT) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să numim exact. Un text de informare ne dă informații adevărate despre lume. Un text audiat este un text ascultat. Notițele sunt însemnări scurte, cu elementele importante.', s: { obiecte: [{ k: 'd1', w: 'TEXT DE INFORMARE = informații adevărate', box: true, bg: '#fde68a', m: 21, x: 312, y: 80 }, { k: 'd2', w: 'AUDIAT = ascultat', box: true, bg: '#e0f2fe', m: 21, x: 312, y: 180 }, { k: 'd3', w: 'NOTIȚE = însemnări scurte, cu ce e important', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Ce este important? Tot ce răspunde scopului nostru și întrebărilor: ce, cine, unde, când, cât, cum, de ce. Mai ales numele, numerele, datele și cuvintele de specialitate.' },
  { c: 'B', poza: 'arata', t: 'Luarea notițelor are trei timpi: înainte, în timp ce ascultăm și după. Fiecare are rostul lui.', s: { obiecte: TIMPI } },
  { c: 'B', poza: 'arata', t: 'Înainte: aflăm tema și ne pregătim foaia. Azi ascultăm la radio un text despre arici. Scriem rubricile, adică întrebările la care căutăm răspuns.', s: { obiecte: foaie('📻', 'la radio', 'Ariciul', RUBRICI) } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă. Ariciul este un mamifer mic, acoperit cu țepi. Iese la vânătoare noaptea și mănâncă insecte, melci și râme.', s: { obiecte: [sursa('📻', 'la radio', true), ...foaie('📻', 'la radio', 'Ariciul', RUBRICI).slice(1)] } },
  { c: 'B', poza: 'arata', t: 'Când e în pericol, ariciul se strânge ghem, iar țepii îl apără. Iarna hibernează: doarme adânc până în primăvară.' },
  { c: 'B', q: { text: 'Ce notezi la rubrica Ce mănâncă?', rostit: null, var: ['insecte, melci, râme', 'iese la vânătoare', 'noaptea'], corect: 'insecte, melci, râme', bine: 'Corect! Noaptea merge la altă rubrică: Când e activ? Fiecare informație își are locul ei pe fișă.', rau: 'La Ce mănâncă scriem hrana: insecte, melci, râme. Noaptea răspunde la altă rubrică.' }, s: { obiecte: foaie('📻', 'la radio', 'Ariciul', ARICI.slice(0, 3)) } },
  { c: 'B', q: { text: 'Hibernează este un cuvânt de specialitate. Îl notăm?', rostit: null, var: ['da, cu o explicație scurtă', 'nu, e prea greu'], corect: 'da, cu o explicație scurtă', bine: 'Bravo! Cuvintele de specialitate sunt importante. Lângă el scriem scurt ce înseamnă: doarme adânc.', rau: 'Cuvintele de specialitate sunt importante. Îl notăm, cu o explicație scurtă: hibernează înseamnă doarme adânc toată iarna.' }, s: { obiecte: foaie('📻', 'la radio', 'Ariciul', ARICI) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Notițele pot avea trei forme: lista cu liniuțe, fișa cu rubrici, ca la arici, și schema, cu tema în mijloc și informațiile în jur. Alegem forma care ne ajută cel mai mult.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Ca să scriem repede, folosim cifre, prescurtări cunoscute și câteva semne. Săgeata arată ce urmează, iar egalul arată o explicație.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Ascultă: Licuriciul este o insectă care luminează noaptea. Lumina lui este rece: aproape nu încălzește.', s: { obiecte: [sursa('📻', 'la radio', true), { k: 'ft', w: 'Licuriciul', box: true, bg: '#fde68a', m: 22, x: 390, y: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Licuricii se văd vara, în poienile umede. Lumina îi ajută să se găsească unii pe alții.' },
  { c: 'C', poza: 'gandeste', t: 'Am notat așa: Licuriciul este o insectă care luminează noaptea. Apoi lumina, apoi vara.', s: { obiecte: foaie('📻', 'la radio', 'Licuriciul', LICURICI_GRESIT) } },
  { c: 'B', poza: 'arata', t: 'Primul rând e o propoziție întreagă: cât timp l-ai scris, ai pierdut ce urma. Iar lumina, singur, nu spune nimic. Uite notițe mai bune: scurte, dar complete.', s: { obiecte: foaie('📻', 'la radio', 'Licuriciul', LICURICI) } },
  { c: 'B', q: { text: 'Care prescurtare e bună în notițe?', rostit: null, var: ['km pentru kilometri', 'p pentru pădure', 'l pentru licurici'], corect: 'km pentru kilometri', bine: 'Corect! Folosim doar prescurtări cunoscute, pe care le înțelegem și peste o săptămână.', rau: 'O literă singură, inventată, nu o mai înțelegi mai târziu. Prescurtarea km este cunoscută de toți.' }, s: { obiecte: SEMNE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: vrem să scriem tot. Cât scriem un rând întreg, vorbitorul a trecut mai departe. Notăm cuvinte-cheie și ascultăm în continuare.', s: { obiecte: [{ k: 'x1', e: '✍️', x: 200, y: 150, m: 80 }, { k: 'x2', e: '💨', x: 424, y: 150, m: 80 }, { k: 'x3', w: 'scriem tot ➜ pierdem ce urmează', box: true, bg: '#fecdd3', m: 21, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: notăm ce e interesant, dar nu important. Un salut, o glumă sau o părere a vorbitorului nu sunt informații despre temă.' },
  { c: 'B', q: { text: 'Prezentatorul spune: Ariciul e animalul meu preferat, are un năsuc tare drăguț! Notăm?', rostit: null, var: ['nu, e o părere', 'da, e o informație'], corect: 'nu, e o părere', bine: 'Bravo! E părerea prezentatorului, nu o informație despre arici. Nu o notăm.', rau: 'Animalul meu preferat este o părere. Un text de informare ne interesează pentru informații, nu pentru păreri.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele care sună asemănător, ca paisprezece și patruzeci. Ascultăm atent sfârșitul cuvântului. Dacă nu suntem siguri, întrebăm politicos.', s: { obiecte: [{ k: 'y1', w: '14 – paisprezece', box: true, bg: '#e0f2fe', m: 24, x: 190, y: 140 }, { k: 'y2', w: '40 – patruzeci', box: true, bg: '#e0f2fe', m: 24, x: 434, y: 140 }, { k: 'y3', e: '👂', x: 312, y: 290, m: 70 }] } },
  { c: 'B', q: { text: 'Ghidul spune: Muzeul are paisprezece săli. Ce notezi?', rostit: null, var: [14, 40, 4], corect: 14, bine: 'Corect! Paisprezece se termină în sprezece, deci e între zece și douăzeci.', rau: 'Ascultă sfârșitul: paisprezece, nu patruzeci. Notăm paisprezece, cu cifre.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: notițele pe care nu le mai înțelegem. Prescurtările inventate și scrisul prea grăbit ne încurcă a doua zi. De aceea recitim notițele imediat și completăm ce lipsește.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul. Ascultă o știre de la radio: Pe douăzeci și doi martie sărbătorim Ziua Mondială a Apei.', s: { obiecte: [sursa('📻', 'la radio', true)] } },
  { c: 'B', poza: 'arata', t: 'Cea mai mare parte a apei de pe Pământ este sărată, în mări și oceane. Doar o mică parte este apă dulce, bună de băut.' },
  { c: 'B', poza: 'arata', t: 'De aceea, apa trebuie economisită. Închidem robinetul când ne spălăm pe dinți și reparăm robinetele care picură.' },
  { c: 'B', q: { text: 'Ziua Mondială a Apei este în martie. Ce zi notezi?', rostit: null, var: [22, 2, 12], corect: 22, bine: 'Bravo! Notăm data scurt, cu cifre: douăzeci și doi martie.', rau: 'Știrea a spus: douăzeci și doi martie. Notăm data cu cifre.' } },
  { c: 'B', q: { text: 'Cât din apa de pe Pământ este sărată?', rostit: null, var: ['cea mai mare parte', 'o mică parte', 'jumătate'], corect: 'cea mai mare parte', bine: 'Corect! Apa sărată e în mări și oceane, iar apa dulce e doar o mică parte.', rau: 'Știrea a spus: cea mai mare parte a apei este sărată, iar apa dulce e doar o mică parte.' } },
  { c: 'B', poza: 'arata', t: 'De data aceasta facem notițele în schemă: tema în mijloc, informațiile în jur. Uite ce am păstrat din știre.', s: { obiecte: APA } },
  { c: 'C', poza: 'bucuros', t: 'Prezint din notițe: Pe douăzeci și doi martie este Ziua Mondială a Apei. Cea mai mare parte a apei este sărată, iar apa dulce e puțină. De aceea închidem robinetul și reparăm robinetele care picură.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai făcut o scurtă prezentare doar din notițe. Asta e proba notițelor bune: din ele poți reface textul.', s: { obiecte: cu(APA, 'c0', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum luăm notițe dintr-un text de informare ascultat.', s: { obiecte: [], card: { titlu: '⭐ Notițele din textul audiat', randuri: ['Înainte: tema, scopul și rubricile.', 'Notăm doar elementele importante.', 'Scriem repede: cifre, prescurtări, semne.', 'Fără păreri, glume sau propoziții întregi.', 'După: recitim, completăm și povestim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Notăm scurt doar elementele importante despre temă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce sunt notițele?', null, 'însemnări scurte', ['un text copiat', 'un desen'], 'Notițele păstrează doar ce e important.'),
    b('Ce înseamnă un text audiat?', null, 'un text ascultat', ['un text desenat', 'un text scris de mână']),
    b('Ai auzit: Ursul polar trăiește în ținuturile înghețate din nord. Ce notezi?', null, 'urs polar: nordul înghețat', ['trăiește în', 'un urs foarte mare']),
    // mediu
    e('Ce faci înainte să asculți textul?', null, 'pregătești foaia cu rubrici', ['scrii tot textul', 'închizi caietul'], 'Înainte de ascultare aflăm tema și scriem întrebările.'),
    e('Care rând de notițe este cel mai bun?', null, 'castorul: baraje din crengi', ['Castorul construiește baraje din crengi.', 'castorul, crengi, frumos'], 'Notițele sunt scurte, dar păstrează informația.'),
    e('Vorbitorul spune: Știrea de azi mi se pare cea mai interesantă! Notezi?', null, 'nu, e o părere', ['da, e important'], 'Păreri și glume nu sunt informații despre temă.'),
    // de gândire
    e('Ai auzit: În tabără vin șaptesprezece copii. Ce număr notezi?', null, 17, [70, 7], 'Ascultă sfârșitul cuvântului: sprezece înseamnă între zece și douăzeci.'),
    e('Cum verifici dacă notițele tale sunt bune?', null, 'povestești textul din ele', ['numeri rândurile', 'le arăți colegului'], 'Notițele bune te ajută să refaci textul.'),
  ];
}
