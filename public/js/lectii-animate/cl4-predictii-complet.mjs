// Limba și literatura română, clasa a IV-a (varianta Completă): predicțiile, pe larg – termenii (predicția,
// indiciul, a confirma, a infirma); detectivul și ghicitorul; cele trei momente (înainte de lectură: titlul și
// imaginea; în timpul lecturii: la opriri; după lectură: ce s-ar putea întâmpla mai departe); mai multe predicții
// la aceeași oprire; predicția infirmată e tot bună, dacă are indiciu; predicții și la textul informativ;
// tabelul predicțiilor (Ce cred / De ce cred / Ce s-a întâmplat); capcane: ghicitul fără indiciu, repovestirea în
// locul predicției, predicția care uită felul de a fi al personajului, ținutul morțiș de o predicție; aplicăm pe o
// întâmplare nouă, cu predicție de după lectură. Varianta De bază: cl4-predictii.
// Texte originale: „Vizitatorul de noapte”, „De ce cad frunzele toamna?” și „Biletul din carte”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-predictii-complet', baza: 'cl4-predictii', titlu: 'Ce se va întâmpla mai departe? Facem predicții', icon: '🔮', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-predictii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const DETECTIV = [
  { k: 'det', e: '🕵️', x: 160, y: 110, m: 90 },
  { k: 'zar', e: '🎲', x: 464, y: 110, m: 90 },
  { k: 'd1', w: 'detectivul: caută indicii', box: true, bg: '#bbf7d0', m: 20, x: 160, y: 250 },
  { k: 'd2', w: 'ghicitorul: la noroc', box: true, bg: '#fecdd3', m: 20, x: 464, y: 250 },
];
const TERMENI = coloanaCuv([
  ['m1', 'predicția: ce cred că va urma în text'],
  ['m2', 'indiciul: informația din text pe care mă sprijin'],
  ['m3', 'a confirma: textul îmi dă dreptate'],
  ['m4', 'a infirma: textul arată altceva'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const MOMENTE = [
  { k: 'mo1', w: 'înainte de lectură', l: 'titlul, imaginea', box: true, bg: '#bfdbfe', m: 20, x: 110, y: 110 },
  { k: 'mo2', w: 'în timpul lecturii', l: 'la fiecare oprire', box: true, bg: '#fde68a', m: 20, x: 312, y: 110 },
  { k: 'mo3', w: 'după lectură', l: 'ce ar putea urma', box: true, bg: '#bbf7d0', m: 20, x: 514, y: 110 },
  { k: 'ce1', e: '📕', x: 110, y: 260, m: 70 }, { k: 'ce2', e: '📖', x: 312, y: 260, m: 70 }, { k: 'ce3', e: '💭', x: 514, y: 260, m: 70 },
];
const COPERTA = [
  { k: 'luna', e: '🌙', x: 230, y: 110, m: 90 }, { k: 'frunze', e: '🍂', x: 394, y: 120, m: 80 },
  { k: 'tt', w: 'Vizitatorul de noapte', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 270 },
];
const titlu = { k: 'tt', w: 'Vizitatorul de noapte', x: 312, y: 40, m: 26, c: '#fde68a' };
const I1 = [titlu, ...coloanaCuv([
  ['i0', 'În fiecare seară, Ilinca lăsa pe treapta casei'],
  ['i0b', 'o farfurie cu mere tăiate.'],
  ['i1', 'Dimineața, farfuria era goală, iar în noroi erau urme mici.'],
  ['i2', 'Într-o seară, Ilinca a luat lanterna și s-a ascuns după perdea.'],
], 100, { m: 17 }, 60)];
const I2 = [titlu, ...coloanaCuv([
  ['i3', 'Pe la miezul nopții, în frunze s-a auzit un foșnet.'],
  ['i4', 'Din întuneric a ieșit un ghem cu țepi, care adulmeca aerul.'],
], 120, { m: 17 }, 70), { k: 'ar', e: '🦔', x: 312, y: 300, m: 80 }];
const DOUA = [
  { k: 'ar', e: '🦔', x: 312, y: 90, m: 80 },
  { k: 'p1', w: 'Cred că Ilinca va aprinde lanterna.', box: true, bg: '#fde68a', m: 20, x: 312, y: 210 },
  { k: 'p2', w: 'Cred că ariciul se va speria și va fugi.', box: true, bg: '#fde68a', m: 20, x: 312, y: 290 },
];
const I3 = [titlu, ...coloanaCuv([
  ['i5', 'Ilinca a aprins lanterna.'],
  ['i5b', 'Ariciul s-a strâns ghem și a rămas nemișcat.'],
  ['i6', 'Atunci ea a stins lumina și a așteptat în liniște.'],
  ['i7', 'Încet, ariciul s-a desfăcut și a ronțăit toate merele.'],
], 100, { m: 17 }, 60)];
const titluF = { k: 'tf', w: 'De ce cad frunzele toamna?', x: 312, y: 40, m: 26, c: '#fde68a' };
const FRUNZE_T = [{ ...titluF, box: true, bg: '#bbf7d0', m: 28, y: 270, c: undefined }, { k: 'fr', e: '🍁', x: 230, y: 120, m: 90 }, { k: 'cop', e: '🌳', x: 394, y: 120, m: 90 }];
const FRUNZE = [titluF, ...coloanaCuv([
  ['f0', 'Toamna, zilele se scurtează și se răcește.'],
  ['f1', 'Iarna, din pământul înghețat, copacul nu poate lua destulă apă.'],
  ['f2', 'La baza fiecărei frunze se formează un strat care oprește apa.'],
  ['f3', 'Frunza se îngălbenește, se usucă și cade.'],
], 100, { m: 17 }, 60)];
const TABEL = [
  { k: 'h1', w: 'Ce cred', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 60 },
  { k: 'h2', w: 'De ce cred', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 60 },
  { k: 'h3', w: 'Ce s-a întâmplat', box: true, bg: '#bfdbfe', m: 22, x: 514, y: 60 },
  { k: 'a1', w: 'Ilinca va pândi', box: true, m: 17, x: 110, y: 150 },
  { k: 'a2', w: 'lanterna, perdeaua', box: true, m: 17, x: 312, y: 150 },
  { k: 'a3', w: '✅ a pândit', box: true, bg: '#bbf7d0', m: 17, x: 514, y: 150 },
  { k: 'b1', w: 'ariciul va fugi', box: true, m: 17, x: 110, y: 230 },
  { k: 'b2', w: 'lumina îl sperie', box: true, m: 17, x: 312, y: 230 },
  { k: 'b3', w: '❌ s-a făcut ghem', box: true, bg: '#fecdd3', m: 17, x: 514, y: 230 },
  { k: 'c1', w: 'vântul rupe frunzele', box: true, m: 17, x: 110, y: 310 },
  { k: 'c2', w: 'toamna bate vântul', box: true, m: 17, x: 312, y: 310 },
  { k: 'c3', w: '❌ un strat oprește apa', box: true, bg: '#fecdd3', m: 17, x: 514, y: 310 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const titluB = { k: 'tb', w: 'Biletul din carte', x: 312, y: 40, m: 26, c: '#fde68a' };
const B1 = [titluB, ...coloanaCuv([
  ['b0', 'Matei a împrumutat de la bibliotecă o carte despre stele.'],
  ['b1', 'Între pagini a găsit un bilet scris cu creionul:'],
  ['b2', '„Privește cerul vineri, la ora nouă seara!”'],
  ['b3', 'Vineri, cerul era senin.'],
], 100, { m: 17 }, 60), { k: 'stele', e: '✨', x: 312, y: 350, m: 50 }];
const B2 = [titluB, ...coloanaCuv([
  ['b4', 'La ora nouă, un punct luminos a traversat cerul încet,'],
  ['b4b', 'fără să clipească.'],
  ['b5', 'Era Stația Spațială Internațională!'],
], 110, { m: 17 }, 60), { k: 'stele', e: '🛰️', x: 312, y: 320, m: 70 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să facem predicții. Le faci și în viața de zi cu zi: când vezi nori negri, spui că va ploua.' },
  { c: 'C', poza: 'gandeste', t: 'Adică știu dinainte ce urmează? Ca un ghicitor?' },
  { c: 'B', poza: 'arata', t: 'Nu ca un ghicitor, ci ca un detectiv. Ghicitorul spune ce-i trece prin minte. Detectivul caută întâi indicii și abia apoi spune ce crede.', s: { obiecte: DETECTIV } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Predicția este o presupunere despre ce va urma într-un text. Indiciul este informația din text pe care ne sprijinim. Citind mai departe, predicția se confirmă sau se infirmă.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce înseamnă că o predicție s-a infirmat?', rostit: null, var: ['textul arată altceva', 'textul îi dă dreptate', 'nu am citit textul'], corect: 'textul arată altceva', bine: 'Corect! A infirma este opusul lui a confirma: textul merge în altă direcție decât am crezut.', rau: 'A confirma înseamnă a da dreptate. A infirma este opusul: textul arată altceva decât am crezut.' }, s: { obiecte: cu(TERMENI, 'm4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem predicții în trei momente. Înainte de lectură, după titlu și imagine. În timpul lecturii, la fiecare oprire. Și după lectură, când ne întrebăm ce s-ar mai putea întâmpla.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Începem înainte de lectură. Povestea se numește Vizitatorul de noapte, iar pe copertă sunt o lună și niște frunze. Cine crezi că este vizitatorul?', s: { obiecte: COPERTA } },
  { c: 'C', poza: 'gandeste', t: 'Cred că e un animal, pentru că vine noaptea și se ascunde prin frunze.' },
  { c: 'B', poza: 'bucuros', t: 'O predicție cu indicii! Acum ascultă primele rânduri. În fiecare seară, Ilinca lăsa pe treapta casei o farfurie cu mere tăiate. Dimineața, farfuria era goală, iar în noroi erau urme mici.', s: { obiecte: lumina(I1, ['i0', 'i0b', 'i1']) } },
  { c: 'B', poza: 'arata', t: 'Într-o seară, Ilinca a luat lanterna și s-a ascuns după perdea. Aici facem o oprire. Lanterna și ascunzătoarea sunt indicii despre planul ei.', s: { obiecte: lumina(I1, 'i2') } },
  { c: 'B', q: { text: 'Ce crezi că va face Ilinca?', rostit: null, var: ['va pândi vizitatorul', 'se va culca devreme', 'va arunca merele'], corect: 'va pândi vizitatorul', bine: 'Bravo! Cine se ascunde cu o lanternă vrea să vadă ceva fără să fie văzut. Ilinca vrea să afle cine îi golește farfuria.', rau: 'Indiciile sunt lanterna și ascunzătoarea după perdea. Ilinca va pândi, ca să afle cine îi golește farfuria.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă continuarea. Pe la miezul nopții, în frunze s-a auzit un foșnet. Din întuneric a ieșit un ghem cu țepi, care adulmeca aerul.', s: { obiecte: lumina(I2, ['i3', 'i4']) } },
  { c: 'C', poza: 'bucuros', t: 'E un arici! Predicția mea de la început s-a confirmat: vizitatorul e un animal.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Acum, a doua oprire. La aceeași oprire putem face mai multe predicții. Una: Ilinca va aprinde lanterna. Alta: ariciul se va speria de lumină și va fugi.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Ascultă finalul. Ilinca a aprins lanterna. Ariciul s-a strâns ghem și a rămas nemișcat.', s: { obiecte: lumina(I3, ['i5', 'i5b']) } },
  { c: 'B', poza: 'arata', t: 'Atunci ea a stins lumina și a așteptat în liniște. Încet, ariciul s-a desfăcut și a ronțăit toate merele.', s: { obiecte: lumina(I3, ['i6', 'i7']) } },
  { c: 'B', q: { text: 'Care predicție s-a infirmat?', rostit: null, var: ['ariciul va fugi', 'Ilinca va aprinde lanterna'], corect: 'ariciul va fugi', bine: 'Bravo! Ariciul nu a fugit, ci s-a strâns ghem. Predicția avea un motiv bun, dar textul ne-a surprins.', rau: 'Ilinca chiar a aprins lanterna, deci aceea s-a confirmat. Ariciul însă nu a fugit, ci s-a strâns ghem.' }, s: { obiecte: lumina(I3, 'i5b') } },
  { c: 'B', poza: 'arata', t: 'Ai observat? O predicție infirmată este tot una bună, dacă are un indiciu. Ba chiar am aflat ceva nou: când se sperie, ariciul nu fuge, ci se face ghem.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem predicții și la textele informative. Titlul este o întrebare: De ce cad frunzele toamna? Ce crezi că vom afla? Spune și motivul.', s: { obiecte: FRUNZE_T } },
  { c: 'C', poza: 'gandeste', t: 'Cred că vom afla că vântul rupe frunzele, pentru că toamna bate vântul tare.' },
  { c: 'B', poza: 'arata', t: 'Ai dat și un motiv, foarte bine. Acum verificăm. Toamna, zilele se scurtează și se răcește. Iarna, din pământul înghețat, copacul nu poate lua destulă apă.', s: { obiecte: lumina(FRUNZE, ['f0', 'f1']) } },
  { c: 'B', poza: 'arata', t: 'De aceea, la baza fiecărei frunze se formează un strat care oprește drumul apei. Frunza se îngălbenește, se usucă și cade. Vântul doar o ajută să se desprindă mai repede.', s: { obiecte: lumina(FRUNZE, ['f2', 'f3']) } },
  { c: 'B', q: { text: 'S-a confirmat predicția cu vântul?', rostit: null, var: ['nu, motivul e altul', 'da, întocmai'], corect: 'nu, motivul e altul', bine: 'Corect! Copacul oprește singur apa spre frunze, ca s-o păstreze pentru iarnă. Predicția s-a infirmat, dar am învățat ceva nou.', rau: 'Textul spune că un strat de la baza frunzei oprește apa. Vântul doar ajută frunza să cadă. Deci predicția s-a infirmat.' }, s: { obiecte: lumina(FRUNZE, 'f2') } },
  { c: 'B', poza: 'arata', t: 'Ca să nu uităm predicțiile, le scriem într-un tabel cu trei coloane: Ce cred, De ce cred și Ce s-a întâmplat. Dintr-o privire vedem care s-au confirmat și care nu.', s: { obiecte: TABEL } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: predicția fără motiv. Dacă spui că va apărea un dragon, dar textul nu are niciun indiciu despre dragoni, doar ghicești la noroc.', s: { obiecte: capcana('🐉', 'Cred că va apărea un dragon. De ce? Nu știu.') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: repovestirea. Dacă spui ce s-a întâmplat deja, nu faci o predicție. Predicția privește mereu ce urmează.', s: { obiecte: capcana('🔦', 'Ilinca a luat lanterna.', '#fde68a') } },
  { c: 'B', q: { text: 'Ilinca a luat lanterna și s-a ascuns. Care este o predicție?', rostit: null, var: ['Ilinca va pândi', 'Ilinca a luat lanterna', 'Ilinca lăsa mere'], corect: 'Ilinca va pândi', bine: 'Bravo! Doar aceasta privește ce va urma. Celelalte două spun ce s-a întâmplat deja.', rau: 'Ilinca a luat lanterna și Ilinca lăsa mere spun ce s-a întâmplat deja. Predicția privește ce urmează: Ilinca va pândi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uităm cum este personajul. Felul de a fi al unui personaj este și el un indiciu. Dacă Dan se teme de apă adâncă, nu ne așteptăm să sară primul de pe trambulină.', s: { obiecte: capcana('🏊', 'Dan se teme de apă adâncă.', '#bfdbfe') } },
  { c: 'B', q: { text: '„Sonia are mare grijă de lucrurile ei.” Ea împrumută o carte. Ce va face probabil?', rostit: 'Sonia are mare grijă de lucrurile ei. Ea împrumută o carte. Ce va face probabil?', var: ['o va returna curată', 'o va pierde', 'o va rupe'], corect: 'o va returna curată', bine: 'Bravo! Ai ținut seama de felul de a fi al Soniei. Cine are grijă de lucruri are grijă și de cele împrumutate.', rau: 'Indiciul este felul de a fi al Soniei: are mare grijă de lucruri. Probabil va returna cartea curată.' }, s: { obiecte: capcana('📘', 'Sonia are mare grijă de lucrurile ei.', '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să ții morțiș la o predicție. Când apar indicii noi, cititorul bun își schimbă predicția. Nu pierde nimic, ci gândește mai bine.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici tot ce ai învățat. Matei a împrumutat de la bibliotecă o carte despre stele. Între pagini a găsit un bilet: Privește cerul vineri, la ora nouă seara! Vineri, cerul era senin.', s: { obiecte: lumina(B1, ['b1', 'b2']) } },
  { c: 'C', poza: 'gandeste', t: 'Cred că Matei va ieși afară și va vedea ceva deosebit pe cer, pentru că biletul îl trimite la cer, iar cartea e despre stele.' },
  { c: 'B', poza: 'bucuros', t: 'O predicție excelentă, cu două indicii! Ascultă finalul. La ora nouă, un punct luminos a traversat cerul încet, fără să clipească. Era Stația Spațială Internațională!', s: { obiecte: lumina(B2, ['b4', 'b4b', 'b5']) } },
  { c: 'B', q: { text: 'Povestea s-a terminat. Ce predicție poți face după lectură?', rostit: null, var: ['Matei va vrea s-o mai vadă', 'Matei nu va mai citi', 'stelele vor dispărea'], corect: 'Matei va vrea s-o mai vadă', bine: 'Bravo! Este o predicție de după lectură. Indiciul: Matei iubește stelele, iar ce a văzut l-a uimit.', rau: 'După lectură ne întrebăm ce ar putea urma. Matei citește despre stele și a fost uimit, deci probabil va vrea s-o mai vadă.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem predicții.', s: { obiecte: [], card: { titlu: '⭐ Facem predicții', randuri: ['Predicția: ce cred că va urma în text.', 'O sprijin pe indicii: titlu, imagine, fapte, personaje.', 'Spun ce cred și de ce: cred că, pentru că.', 'Citind mai departe, se confirmă sau se infirmă.', 'Cu indicii noi, fac o predicție nouă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Predicția spune ce va urma și se sprijină pe indiciile din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o predicție?', null, 'ce cred că va urma', ['ce s-a întâmplat deja', 'numele autorului']),
    b('Pe ce se sprijină o predicție bună?', null, 'pe indicii din text', ['pe noroc', 'pe ce îmi doresc']),
    b('Textul îmi dă dreptate. Ce s-a întâmplat cu predicția mea?', null, 's-a confirmat', ['s-a infirmat', 's-a pierdut'], 'A confirma înseamnă a da dreptate.'),
    // mediu
    e('Când facem o predicție după titlu și imagine?', null, 'înainte de lectură', ['după lectură', 'niciodată'], 'Titlul și imaginea le vedem înainte să citim.'),
    e('Cerul s-a întunecat, iar vântul îndoaie copacii. Ana e în parc, fără umbrelă. Ce urmează probabil?', null, 'Ana se va grăbi acasă', ['Ana va face plajă', 'Ana va face un om de zăpadă'], 'Norii și vântul anunță furtuna.'),
    e('Care dintre acestea nu este o predicție?', null, 'Ana a fost în parc.', ['Cred că va ploua.', 'Ana va alerga acasă.'], 'Predicția privește ce urmează, nu ce s-a întâmplat deja.'),
    // de gândire
    e('Radu e mereu grăbit și nu citește niciodată instrucțiunile. Primește un joc de construit. Ce se va întâmpla probabil?', null, 'va greși la montaj', ['va citi totul de trei ori', 'va construi totul perfect'], 'Felul de a fi al personajului este și el un indiciu.'),
    e('Ai prezis că pisica va prinde șoarecele, dar textul spune că șoarecele a intrat în gaură. Ce faci?', null, 'fac o predicție nouă', ['țin la prima predicție', 'nu mai citesc'], 'Cu indicii noi, cititorul bun face o predicție nouă.'),
  ];
}
