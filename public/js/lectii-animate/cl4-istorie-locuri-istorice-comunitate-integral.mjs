// Istorie, clasa a IV-a (varianta Integrală): Locuri istorice din comunitate — toată lecția de la școală, spusă concis.
// Ce știm deja: comunitatea locală; sursele istorice (scrise, nescrise, orale). Locul istoric (legat de o întâmplare sau de
// un om din trecut; clădirea veche păstrată), monumentul istoric ocrotit prin lege (lista monumentelor istorice), placa
// comemorativă. Mănăstiri și biserici vechi: mănăstirea (biserică, chilii, zid), școli și cărți copiate, pisania, tabloul
// votiv. Străzi istorice: Strada Sforii (Brașov), Calea Victoriei (fostul Pod al Mogoșoaiei, numele după războiul de
// independență), Lipscani (negustorii cu mărfuri de la Lipsca), numele străzilor ca sursă; case istorice și case memoriale
// (Bojdeuca lui Ion Creangă – primul muzeu memorial; Ipotești – casa copilăriei lui Eminescu). Monumentele eroilor: în
// aproape fiecare sat și oraș, cu numele eroilor din cele două războaie mondiale; Ziua Eroilor; Mausoleul de la Mărășești,
// Arcul de Triumf. Comunitățile etnice și monumentele lor: Biserica Neagră (sașii, Brașov), Moscheea Carol I (Constanța),
// Sinagoga Coral (București), Biserica Sfântul Mihail (Cluj). Exersăm și capcane (vechi ≠ monument; monument nou pentru un
// fapt vechi; numele Bisericii Negre). Cercetăm un loc istoric: pașii, harta cu legendă și traseu, cum ne purtăm.
// Varianta De bază: cl4-istorie-locuri-istorice-comunitate. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-locuri-istorice-comunitate-integral', baza: 'cl4-istorie-locuri-istorice-comunitate', titlu: 'Locuri istorice din comunitate', icon: '🏛️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-locuri-istorice-comunitate'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un loc istoric', 'Mănăstiri și biserici vechi', 'Străzi și case istorice', 'Monumentele eroilor', 'Monumentele comunităților etnice', 'Exersăm și capcane', 'Cercetăm un loc istoric', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim și Ce știm deja
const START = [ob('s1', '🏘️', 'localitatea mea', 200, 140, 100), ob('s2', '🔎', 'urme ale trecutului', 430, 140, 100), et('s3', 'istoria e chiar lângă noi', 312, 290, '#fde68a', 22)];
const TIPURI = [ob('t1', '⛪', 'mănăstiri și biserici vechi', 90, 130, 70), ob('t2', '🛣️', 'străzi și case istorice', 236, 130, 70), ob('t3', '🗿', 'monumentele eroilor', 388, 130, 70), ob('t4', '🕌', 'monumentele comunităților', 535, 130, 70), et('t5', 'locuri istorice din comunitate', 312, 290, '#fde68a', 21)];
const COMUNITATE = [ob('c1', '🏡', 'satul sau orașul', 170, 130, 90), ob('c2', '👨‍👩‍👧', 'oamenii care trăiesc împreună', 460, 130, 90), et('c3', 'COMUNITATEA LOCALĂ', 312, 290, '#bbf7d0', 23)];
const SURSE = [ob('u1', '📜', 'scrise: documente, plăci', 112, 130, 80), ob('u2', '🏚️', 'nescrise: clădiri, obiecte', 312, 130, 80), ob('u3', '👵', 'orale: amintiri povestite', 512, 130, 80), et('u4', 'surse istorice', 312, 290, '#fde68a', 23)];

// Ce este un loc istoric
const LOC = [ob('l1', '📜', 'o întâmplare din trecut', 112, 130, 80), ob('l2', '👤', 'un om important', 312, 130, 80), ob('l3', '🏚️', 'o clădire veche păstrată', 512, 130, 80), et('l4', 'LOC ISTORIC', 312, 290, '#fde68a', 24)];
const OCROTIT = [ob('o1', '🏛️', 'monument istoric', 170, 130, 90), ob('o2', '📋', 'lista monumentelor istorice', 460, 130, 90), et('o3', 'ocrotit prin lege: nu se dărâmă, nu se schimbă oricum', 312, 290, '#bbf7d0', 18)];
const PLACA = [et('a1', 'O placă comemorativă, de exemplu:', 312, 60, '#fde68a', 19), et('a2', '„În această casă a locuit învățătorul satului,', 312, 140, '#ffffff', 18), et('a3', 'între anii 1880 și 1920.”', 312, 190, '#ffffff', 18), et('a4', 'cine? ce? unde? când?', 312, 290, '#bbf7d0', 24)];

// Mănăstiri și biserici vechi
const MANASTIRE = [ob('m1', '⛪', 'biserica', 90, 130, 70), ob('m2', '🏠', 'chiliile călugărilor', 236, 130, 70), ob('m3', '🧱', 'zidul din jur', 388, 130, 70), ob('m4', '📚', 'școli și cărți copiate', 535, 130, 70), et('m5', 'o mănăstire de demult', 312, 290, '#fde68a', 22)];
const PISANIA = [ob('p1', '🪨', 'pisania, deasupra ușii', 170, 130, 90), ob('p2', '🖼️', 'tabloul votiv, pe perete', 460, 130, 90), et('p3', 'ne spun cine a ridicat biserica și când', 312, 290, '#bbf7d0', 20)];

// Străzi și case istorice
const STRAZI = [ob('r1', '↔️', 'Strada Sforii, Brașov', 170, 130, 90), ob('r2', '🛣️', 'Calea Victoriei, București', 460, 130, 90), et('r3', 'străzi care păstrează istoria orașului', 312, 290, '#fffbea', 20)];
const CALEA = [ob('v1', '🪵', 'Podul Mogoșoaiei: podit cu bârne', 170, 130, 90), ob('v2', '🏆', 'Calea Victoriei, după independență', 460, 130, 90), et('v3', 'un nume nou, pentru o victorie', 312, 290, '#bbf7d0', 21)];
const NUME = [et('n1', 'Strada Lipscani: negustorii cu mărfuri de la Lipsca', 312, 70, '#fffbea', 17), et('n2', 'Strada Unirii, Strada Eroilor', 312, 130, '#fffbea', 18), et('n3', 'Strada Mihai Viteazul, Strada 1 Decembrie 1918', 312, 190, '#fffbea', 17), et('n4', 'numele străzii e și el o sursă', 312, 290, '#bbf7d0', 22)];
const CASE = [ob('h1', '🏠', 'Bojdeuca lui Ion Creangă, Iași', 170, 130, 90), ob('h2', '🏡', 'Ipotești: casa copilăriei lui Eminescu', 460, 130, 90), et('h3', 'CASĂ MEMORIALĂ: casa unui om important, devenită muzeu', 312, 290, '#bbf7d0', 17)];

// Monumentele eroilor
const EROI = [ob('e1', '🗿', 'monumentul din sat', 112, 130, 80), ob('e2', '📜', 'numele eroilor, săpate în piatră', 312, 130, 80), ob('e3', '💐', 'flori de Ziua Eroilor', 512, 130, 80), et('e4', 'în amintirea celor care au apărat țara', 312, 290, '#fde68a', 20)];
const MARI = [ob('g1', '🏛️', 'Mausoleul de la Mărășești', 170, 130, 90), ob('g2', '🏟️', 'Arcul de Triumf, București', 460, 130, 90), et('g3', 'monumente ale eroilor din Primul Război Mondial', 312, 290, '#fffbea', 18)];

// Monumentele comunităților etnice
const POPOARE = [ob('k1', '🇷🇴', 'români', 90, 130, 70), ob('k2', '🤝', 'maghiari, germani, romi', 236, 130, 70), ob('k3', '🤝', 'ucraineni, lipoveni, sârbi', 388, 130, 70), ob('k4', '🤝', 'turci, tătari, evrei, armeni', 535, 130, 70), et('k5', 'COMUNITĂȚI ETNICE: oameni din alte neamuri, care trăiesc aici', 312, 290, '#fde68a', 16)];
const ETNII = [ob('x1', '⛪', 'Biserica Neagră, Brașov: sașii', 90, 130, 70), ob('x2', '🕌', 'Moscheea Carol I, Constanța', 236, 130, 70), ob('x3', '🕍', 'Sinagoga Coral, București', 388, 130, 70), ob('x4', '⛪', 'Sfântul Mihail, Cluj', 535, 130, 70), et('x5', 'monumente ale comunităților etnice', 312, 290, '#fde68a', 21)];

// Exersăm și capcane
const SORT = [et('y1', 'Strada Sforii', 160, 50, '#ffffff', 18), et('y2', 'Bojdeuca lui Creangă', 460, 50, '#ffffff', 18), et('y3', 'Moscheea Carol I', 160, 110, '#ffffff', 18), et('y4', 'Mausoleul de la Mărășești', 460, 110, '#ffffff', 18), et('y5', 'STRĂZI', 90, 240, '#bfdbfe', 19), et('y6', 'CASE MEMORIALE', 236, 240, '#bbf7d0', 17), et('y7', 'EROI', 388, 240, '#fecaca', 19), et('y8', 'COMUNITĂȚI', 535, 240, '#fde68a', 17)];
const CAPCANA = [ob('q1', '🏚️', 'un șopron vechi: nu e monument', 170, 130, 90), ob('q2', '🗿', 'o statuie nouă: amintește un fapt vechi', 460, 130, 90), et('q3', 'vechi ≠ istoric; nou ≠ fără istorie', 312, 290, '#fecaca', 21)];

// Cercetăm un loc istoric
const PASII = [et('w1', '1. observ și fotografiez', 312, 40, '#ffffff', 19), et('w2', '2. citesc plăcuțele și pisania', 312, 95, '#ffffff', 19), et('w3', '3. întreb oamenii mai în vârstă', 312, 150, '#ffffff', 19), et('w4', '4. caut la bibliotecă sau la muzeu', 312, 205, '#ffffff', 19), et('w5', '5. notez și prezint clasei', 312, 260, '#ffffff', 19), et('w6', 'cercetăm ca istoricii', 312, 320, '#bbf7d0', 22)];
const HARTA = [ob('z1', '🗺️', 'desenăm harta', 112, 130, 80), ob('z2', '🔣', 'legenda: un semn pentru fiecare loc', 312, 130, 80), ob('z3', '🚶', 'traseul de vizită', 512, 130, 80), et('z4', 'harta locurilor istorice din localitatea mea', 312, 290, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre locurile istorice din comunitate. Devenim detectivi ai trecutului și căutăm istoria chiar în localitatea ta: pe străzi, pe ziduri, în biserici și în piețe.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar în orașul meu nu e niciun castel. Tot am locuri istorice?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Locurile istorice sunt de multe feluri: mănăstiri și biserici vechi, străzi și case istorice, monumente ale eroilor și monumente ale comunităților care trăiesc lângă noi.', s: { obiecte: TIPURI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: comunitatea locală înseamnă oamenii care trăiesc împreună în același sat sau oraș. Ei au o istorie comună, iar urmele ei se văd în locurile din jur.', s: { obiecte: COMUNITATE } },
  { c: 'B', poza: 'arata', t: 'Mai știm că istoria o aflăm din surse. Sursele scrise sunt documentele, cărțile, plăcile cu scris. Sursele nescrise sunt clădirile și obiectele. Iar sursele orale sunt amintirile povestite de oameni.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'O clădire veche din sat este o sursă:', var: ['nescrisă', 'scrisă', 'orală'], corect: 'nescrisă', bine: 'Corect! Clădirea nu are text, dar ne arată cum se construia de demult.', rau: 'Clădirea nu e un text și nu e o amintire povestită. Este o sursă nescrisă.' }, s: { obiecte: cu(SURSE, 'u2', { lumina: true }) } },

  // Ce este un loc istoric
  { cap: 2, c: 'B', poza: 'arata', t: 'Un loc istoric este un loc legat de o întâmplare din trecut sau de un om important. Poate fi și o clădire veche, păstrată până azi, care ne arată cum trăiau oamenii de demult.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Clădirile și locurile cele mai valoroase sunt declarate monumente istorice și sunt trecute pe lista monumentelor istorice a țării. Ele sunt ocrotite prin lege: nu pot fi dărâmate sau schimbate oricum, ca să rămână și pentru cei care vin după noi.', s: { obiecte: OCROTIT } },
  { c: 'B', poza: 'arata', t: 'Pe multe case vezi o placă comemorativă. Ea spune cine a trăit acolo sau ce s-a întâmplat în acel loc. Când o citim, ne întrebăm ca istoricii: cine, ce, unde și când?', s: { obiecte: PLACA } },
  { c: 'B', q: { text: 'Ce înseamnă că un monument istoric este ocrotit prin lege?', var: ['nu poate fi dărâmat sau schimbat oricum', 'nu poate fi vizitat', 'poate fi vândut oricui'], corect: 'nu poate fi dărâmat sau schimbat oricum', bine: 'Bravo! Legea îl păzește, ca să rămână și pentru alții.', rau: 'Monumentele se pot vizita. Ocrotit prin lege înseamnă că nu pot fi dărâmate sau schimbate oricum.' }, s: { obiecte: OCROTIT } },
  { c: 'B', q: { text: 'Pe placa din exemplu, ce ne spun cuvintele „în această casă”?', var: ['unde s-a întâmplat', 'când s-a întâmplat', 'cine a scris placa'], corect: 'unde s-a întâmplat', bine: 'Corect! Placa stă chiar pe casă, deci ne arată locul.', rau: 'Placa e pusă chiar pe casa despre care vorbește. Ea ne arată unde s-a întâmplat.' }, s: { obiecte: PLACA } },

  // Mănăstiri și biserici vechi
  { cap: 3, c: 'B', poza: 'arata', t: 'În multe sate și orașe, cea mai veche clădire este biserica. O mănăstire are o biserică, chilii, adică locuințele călugărilor, și un zid de jur împrejur. Pe vremuri, în mănăstiri erau școli, se copiau cărți de mână și se tipăreau cărți.', s: { obiecte: MANASTIRE } },
  { c: 'B', poza: 'arata', t: 'Bisericile vechi au adesea, deasupra ușii, o piatră cu scris, numită pisanie. Ea spune cine a ridicat biserica și în ce an. Pe un perete din interior poate fi pictat tabloul votiv: cel care a ridicat biserica, ținând-o în mâini.', s: { obiecte: PISANIA } },
  { c: 'C', poza: 'gandeste', t: 'Deci pisania e ca o carte de vizită a bisericii, scrisă în piatră!' },
  { c: 'B', q: { text: 'Ce ne spune pisania unei biserici?', var: ['cine a ridicat-o și când', 'cât costă o lumânare', 'programul de vizită'], corect: 'cine a ridicat-o și când', bine: 'Bravo! Pisania e o sursă scrisă, săpată în piatră.', rau: 'Pisania e o piatră cu scris, care spune cine a ridicat biserica și în ce an.' }, s: { obiecte: PISANIA } },
  { c: 'B', q: { text: 'Ce se făcea, pe vremuri, în mănăstiri?', var: ['școli și cărți copiate de mână', 'meciuri de fotbal', 'fabrici de mașini'], corect: 'școli și cărți copiate de mână', bine: 'Corect! Mănăstirile erau și locuri de învățătură.', rau: 'Mănăstirile erau și locuri de învățătură: aveau școli, iar acolo se copiau și se tipăreau cărți.' }, s: { obiecte: cu(MANASTIRE, 'm4', { lumina: true }) } },

  // Străzi și case istorice
  { cap: 4, c: 'B', poza: 'arata', t: 'Și străzile pot fi istorice. La Brașov, Strada Sforii este una dintre cele mai înguste străzi din Europa. La București, Calea Victoriei este una dintre cele mai vechi străzi ale orașului.', s: { obiecte: STRAZI } },
  { c: 'B', poza: 'arata', t: 'Pe vremea lui Constantin Brâncoveanu, Calea Victoriei se numea Podul Mogoșoaiei, pentru că era podită cu bârne de lemn. După războiul de independență, când armata s-a întors victorioasă, strada a primit numele de Calea Victoriei.', s: { obiecte: CALEA } },
  { c: 'B', poza: 'arata', t: 'Numele străzilor ne spun și ele istorie. Strada Lipscani, din București, amintește de negustorii care aduceau mărfuri de la Lipsca, un oraș din Germania. Iar străzile Unirii, Eroilor sau Mihai Viteazul amintesc fapte și oameni din trecut.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'De ce se numea strada „Podul Mogoșoaiei”?', var: ['era podită cu bârne de lemn', 'trecea peste un râu mare', 'avea un pod de piatră'], corect: 'era podită cu bârne de lemn', bine: 'Corect! Pod însemna atunci și drum acoperit cu bârne de lemn.', rau: 'Strada nu trecea peste un râu. Se numea pod pentru că era podită cu bârne de lemn.' }, s: { obiecte: CALEA } },
  { c: 'B', poza: 'arata', t: 'Casele vechi ne arată cum locuiau oamenii. Cele în care au trăit oameni importanți devin uneori case memoriale, adică muzee. Bojdeuca lui Ion Creangă, de la Iași, a fost primul muzeu memorial din țară. La Ipotești poți vizita casa copilăriei lui Mihai Eminescu.', s: { obiecte: CASE } },
  { c: 'B', q: { text: 'Ce este o casă memorială?', var: ['casa unui om important, devenită muzeu', 'o casă construită anul trecut', 'un magazin de suveniruri'], corect: 'casa unui om important, devenită muzeu', bine: 'Bravo! Ca Bojdeuca lui Creangă sau casa de la Ipotești.', rau: 'O casă memorială este casa în care a trăit un om important, transformată în muzeu.' }, s: { obiecte: CASE } },

  // Monumentele eroilor
  { cap: 5, c: 'B', poza: 'arata', t: 'În aproape fiecare sat și oraș există un monument al eroilor. Pe el sunt săpate numele oamenilor din localitate care au luptat pentru țară în cele două războaie mondiale și nu s-au mai întors acasă.', s: { obiecte: EROI } },
  { c: 'B', poza: 'arata', t: 'În fiecare an, de Ziua Eroilor, oamenii se adună la monument, aduc flori și păstrează un moment de liniște. Așa le arătăm recunoștință celor care au apărat țara.', s: { obiecte: cu(EROI, 'e3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Există și monumente mari ale eroilor, pentru toată țara. Mausoleul de la Mărășești și Arcul de Triumf din București amintesc de curajul ostașilor români din Primul Război Mondial, care a dus la Marea Unire.', s: { obiecte: MARI } },
  { c: 'C', poza: 'gandeste', t: 'Pe monumentul din satul bunicilor e chiar numele străbunicului meu!' },
  { c: 'B', q: { text: 'Ce este săpat, de obicei, pe monumentul eroilor dintr-un sat?', var: ['numele eroilor din localitate', 'prețurile din piață', 'o poveste cu zmei'], corect: 'numele eroilor din localitate', bine: 'Corect! Așa nu le uităm numele.', rau: 'Pe monumentul eroilor sunt săpate numele oamenilor din localitate care au luptat pentru țară.' }, s: { obiecte: EROI } },
  { c: 'B', q: { text: 'Cum ne purtăm la monumentul eroilor?', var: ['cu respect și liniște', 'ne cățărăm pe el', 'lipim afișe pe el'], corect: 'cu respect și liniște', bine: 'Bravo! Monumentul păstrează amintirea unor oameni curajoși.', rau: 'La monumentul eroilor stăm cu respect și în liniște.' }, s: { obiecte: EROI } },

  // Monumentele comunităților etnice
  { cap: 6, c: 'B', poza: 'arata', t: 'În România, alături de români, trăiesc de sute de ani oameni din alte neamuri: maghiari, germani, romi, ucraineni, ruși lipoveni, sârbi, turci, tătari, evrei, armeni și alții. Ei formează comunități etnice și și-au lăsat și ei urmele în localitățile noastre.', s: { obiecte: POPOARE } },
  { c: 'B', poza: 'arata', t: 'La Brașov, sașii, o comunitate germană, au construit Biserica Neagră. La Constanța, Moscheea Carol Întâi este locul de rugăciune al musulmanilor, turci și tătari, iar din minaretul ei se vede marea. La București este Sinagoga Coral, a comunității evreiești, iar la Cluj, Biserica Sfântul Mihail, legată de comunitatea maghiară.', s: { obiecte: ETNII } },
  { c: 'B', poza: 'arata', t: 'Aceste monumente fac parte din istoria tuturor. Le vizităm cu același respect ca pe ale noastre, pentru că suntem vecini și am construit împreună țara.', s: { obiecte: ETNII } },
  { c: 'B', q: { text: 'Ce comunitate a construit Biserica Neagră din Brașov?', var: ['sașii', 'tătarii', 'grecii'], corect: 'sașii', bine: 'Corect! Sașii sunt o comunitate germană din Transilvania.', rau: 'Biserica Neagră a fost construită de sașii din Brașov, o comunitate germană.' }, s: { obiecte: cu(ETNII, 'x1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se vede din minaretul Moscheii Carol I din Constanța?', rostit: 'Ce se vede din minaretul Moscheii Carol Întâi din Constanța?', var: ['marea', 'munții Făgăraș', 'Delta Dunării'], corect: 'marea', bine: 'Bravo! Moscheea e aproape de țărm, iar din minaret se vede Marea Neagră.', rau: 'Constanța e la Marea Neagră, iar din minaretul moscheii se vede chiar marea.' }, s: { obiecte: cu(ETNII, 'x2', { lumina: true }) } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum sortăm locurile: străzi istorice, case memoriale, monumente ale eroilor și monumente ale comunităților.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Strada Sforii e stradă. Bojdeuca e casă memorială. Mausoleul de la Mărășești e al eroilor. Moscheea Carol Întâi e a unei comunități.' },
  { c: 'B', q: { text: 'Mausoleul de la Mărășești este:', var: ['un monument al eroilor', 'o casă memorială', 'o stradă istorică'], corect: 'un monument al eroilor', bine: 'Corect! Amintește de eroii din Primul Război Mondial.', rau: 'Mausoleul de la Mărășești păstrează amintirea eroilor din Primul Război Mondial.' }, s: { obiecte: cu(SORT, ['y4', 'y7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce e vechi este un monument istoric. Un șopron vechi din curte nu e monument. A doua: un monument poate fi nou, dar să amintească o întâmplare veche, de exemplu o statuie ridicată de curând în amintirea Marii Uniri.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'O statuie ridicată anul trecut, în amintirea Marii Uniri:', var: ['amintește o întâmplare istorică', 'nu are nicio legătură cu istoria'], corect: 'amintește o întâmplare istorică', bine: 'Bravo! Statuia e nouă, dar păstrează amintirea unei întâmplări vechi.', rau: 'Chiar dacă statuia e nouă, ea amintește o întâmplare istorică: Marea Unire.' }, s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Biserica Neagră nu a fost vopsită în negru. Acum mai bine de trei sute de ani, un mare incendiu i-a înnegrit zidurile, iar de atunci oamenii i-au spus Biserica Neagră.', s: { obiecte: cu(ETNII, 'x1', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde vine numele Bisericii Negre?', var: ['de la un incendiu care i-a înnegrit zidurile', 'a fost vopsită în negru', 'a fost construită noaptea'], corect: 'de la un incendiu care i-a înnegrit zidurile', bine: 'Corect! Zidurile înnegrite i-au dat numele.', rau: 'Biserica nu a fost vopsită. Un mare incendiu i-a înnegrit zidurile, de aici numele.' }, s: { obiecte: cu(ETNII, 'x1', { lumina: true }) } },

  // Cercetăm un loc istoric
  { cap: 8, c: 'B', poza: 'arata', t: 'Cum cercetăm un loc istoric din localitatea noastră? Întâi îl observăm și îl fotografiem. Citim plăcuțele și pisania. Îi întrebăm pe oamenii mai în vârstă ce știu. Căutăm informații la bibliotecă sau la muzeul local. La sfârșit, notăm și le prezentăm colegilor.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Apoi desenăm harta locurilor istorice din localitate. Alegem un semn pentru fiecare fel de loc și îl trecem în legendă. Trasăm un drum care le leagă: acesta e traseul de vizită al clasei.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'bucuros', t: 'Pe harta mea pun biserica veche, monumentul eroilor și casa cu placă de pe strada școlii!' },
  { c: 'B', q: { text: 'La ce folosește legenda hărții?', var: ['arată ce înseamnă fiecare semn', 'spune o poveste cu zmei', 'arată ora'], corect: 'arată ce înseamnă fiecare semn', bine: 'Foarte bine! Fără legendă, nimeni n-ar ști ce înseamnă semnele.', rau: 'Legenda hărții nu e o poveste. Ea arată ce înseamnă fiecare semn.' }, s: { obiecte: cu(HARTA, 'z2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ține minte regula vizitei: mergem pe alei, nu scriem pe ziduri, nu atingem picturile, nu aruncăm nimic și vorbim încet. Așa păstrăm locurile istorice pentru cei care vin după noi.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre locurile istorice din comunitate.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Locul istoric: legat de o întâmplare sau de un om din trecut.', 'Monumentele istorice sunt ocrotite prin lege.', 'Placa comemorativă și pisania sunt surse scrise.', 'Mănăstiri și biserici vechi; străzi istorice; case memoriale.', 'Monumentul eroilor: numele celor care au apărat țara.', 'Biserica Neagră, Moscheea din Constanța, Sinagoga Coral: ale comunităților.', 'Cercetăm: observăm, citim, întrebăm, notăm, cu respect.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['monument istoric: loc sau clădire valoroasă, ocrotită prin lege', 'placă comemorativă: placă ce amintește un om sau o întâmplare', 'pisanie: piatra cu scris de deasupra ușii unei biserici', 'chilie: locuința unui călugăr', 'casă memorială: casa unui om important, devenită muzeu', 'comunitate etnică: oameni din alt neam, care trăiesc aici'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un loc istoric este legat de o întâmplare din trecut sau de un om important.',
    'Monumentele istorice sunt ocrotite prin lege: nu pot fi dărâmate sau schimbate oricum.',
    'Plăcile comemorative și pisaniile bisericilor sunt surse scrise: ne spun cine, ce, unde și când.',
    'Locuri istorice din comunitate: mănăstiri și biserici vechi, străzi istorice, case memoriale, monumentele eroilor.',
    'Monumentul eroilor păstrează numele celor care au apărat țara. De Ziua Eroilor, oamenii aduc flori.',
    'Comunitățile etnice au și ele monumente: Biserica Neagră (Brașov), Moscheea Carol I (Constanța), Sinagoga Coral (București).',
    'Cercetăm un loc istoric observând, citind, întrebând și notând, și ne purtăm cu respect.',
  ],
  cuvinte: [
    { cuvant: 'monument istoric', sens: 'loc sau clădire valoroasă, ocrotită prin lege' },
    { cuvant: 'placă comemorativă', sens: 'placă ce amintește un om sau o întâmplare' },
    { cuvant: 'pisanie', sens: 'piatra cu scris de deasupra ușii unei biserici' },
    { cuvant: 'chilie', sens: 'locuința unui călugăr' },
    { cuvant: 'casă memorială', sens: 'casa unui om important, devenită muzeu' },
    { cuvant: 'comunitate etnică', sens: 'grup de oameni dintr-un alt neam, care trăiesc într-o țară' },
  ],
  intrebari: [
    { q: 'Ce este un monument istoric?', r: 'Un loc sau o clădire valoroasă din trecut, ocrotită prin lege.' },
    { q: 'Ce găsim pe monumentul eroilor dintr-un sat?', r: 'Numele oamenilor din localitate care au luptat pentru țară.' },
    { q: 'Numește un monument al unei comunități etnice din România.', r: 'De exemplu: Biserica Neagră din Brașov sau Moscheea Carol I din Constanța.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile istorice sunt chiar lângă noi: le cercetăm și le respectăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Unde se află Strada Sforii?', null, 'la Brașov', ['la Iași', 'la Constanța'], 'Strada Sforii este la Brașov.'),
    e('Ce este o casă memorială?', null, 'casa unui om important, devenită muzeu', ['o casă nouă', 'un magazin'], 'Ca Bojdeuca lui Ion Creangă, de la Iași.'),
    e('Cum ne purtăm la un monument istoric?', null, 'cu respect', ['scriem pe ziduri', 'ne cățărăm pe el'], 'Monumentele sunt ocrotite și le respectăm.'),
    e('În ce oraș este Moscheea Carol I?', 'În ce oraș este Moscheea Carol Întâi?', 'Constanța', ['Cluj', 'Suceava'], 'Moscheea Carol Întâi este la Constanța, lângă mare.'),
    // mediu
    e('Cum se numește piatra cu scris de deasupra ușii unei biserici vechi?', null, 'pisanie', ['legendă', 'chilie'], 'Pisania spune cine a ridicat biserica și când.'),
    e('Cum se numea Calea Victoriei pe vremea lui Brâncoveanu?', null, 'Podul Mogoșoaiei', ['Strada Sforii', 'Strada Lipscani'], 'Era podită cu bârne de lemn: Podul Mogoșoaiei.'),
    e('Ce a fost Bojdeuca lui Ion Creangă?', null, 'primul muzeu memorial din țară', ['o cetate dacică', 'o moschee'], 'Casa lui Creangă din Iași a devenit primul muzeu memorial.'),
    e('Ce sunt chiliile unei mănăstiri?', null, 'locuințele călugărilor', ['clopotele', 'porțile'], 'Chiliile sunt camerele în care locuiesc călugării.'),
    e('Ce comunitate are Sinagoga Coral din București?', null, 'comunitatea evreiască', ['comunitatea maghiară', 'comunitatea sașilor'], 'Sinagoga Coral este a comunității evreiești.'),
    // de gândire
    e('Un șopron vechi din curte este monument istoric?', null, 'nu, nu orice lucru vechi e monument', ['da, orice lucru vechi e monument'], 'Monumentele sunt clădiri valoroase, legate de istorie, ocrotite prin lege.'),
    e('De ce a primit Calea Victoriei acest nume?', null, 'după victoria din războiul de independență', ['după o fată pe nume Victoria', 'pentru că e foarte lungă'], 'Armata s-a întors victorioasă din războiul de independență.'),
    e('Ce ne spune numele străzii Lipscani?', null, 'acolo erau negustori cu mărfuri de la Lipsca', ['acolo se făceau lipii', 'strada era foarte lipicioasă'], 'Numele străzilor sunt și ele surse istorice.'),
    e('O placă spune: „Aici a funcționat școala satului, între 1880 și 1920”. Câți ani a funcționat?', 'O placă spune: aici a funcționat școala satului, între o mie opt sute optzeci și o mie nouă sute douăzeci. Câți ani a funcționat?', 40, [20, 140], 'O mie nouă sute douăzeci minus o mie opt sute optzeci fac patruzeci.'),
    e('Primul pas când cercetăm un loc istoric este:', null, 'observăm cu atenție locul', ['scriem pe zid că am fost acolo', 'luăm o piatră acasă'], 'Observăm, citim, întrebăm, căutăm, notăm.'),
  ];
}
