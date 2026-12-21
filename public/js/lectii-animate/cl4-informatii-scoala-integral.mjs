// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre cum oferim informații despre
// universul școlii și despre activitățile extrașcolare – ce știm deja (ascultăm întrebarea, răspundem complet:
// ce? unde? când? cine? cum?); informația, sursa, universul școlii pe categorii (locuri, program, oameni, reguli,
// activități), activitățile extrașcolare; sursele sigure (orarul, avizierul și data anunțului, doamna învățătoare,
// secretariatul); faptul și părerea; de la general la particular; reperele și cuvintele de poziție; programul exact,
// cu un mic calcul; prezentăm o activitate (ce? când? unde? cine poate veni? ce aducem?); vorbim potrivit cu cine
// ascultă (coleg, adult necunoscut, copil mic); capcane (prea multe deodată, zvonul, datele personale ale altora,
// „Nu știu sigur” cu îndrumare); aplicăm: ghid la Ziua porților deschise și fișa unui atelier din cartier.
// Programa: „Oferirea de informații referitoare la universul școlii sau extrașcolar” (CS 2.3, 2.5). Situațiile sunt
// originale. Variantele De bază și Completă: cl4-informatii-scoala(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-informatii-scoala-integral', baza: 'cl4-informatii-scoala', titlu: 'Oferim informații despre școală și activitățile noastre', icon: '🏫', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-informatii-scoala'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Universul școlii', 'Surse sigure', 'Locuri și program', 'Prezentăm o activitate', 'Pentru cine vorbim', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const capcana = (e, w, alt = {}) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg: '#fecdd3', m: 20, x: 312, y: 270, ...alt }];

const INTREB = [
  { k: 'qe', e: '❓', x: 312, y: 70, m: 70 },
  ...[['q1', 'Ce?'], ['q2', 'Unde?'], ['q3', 'Când?'], ['q4', 'Cine?'], ['q5', 'Cum?']]
    .map(([k, w], i) => ({ k, w, box: true, bg: '#bfdbfe', m: 22, x: 72 + i * 120, y: 180 })),
  { k: 'qw', w: 'Răspund complet, la ce m-a întrebat.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 290 },
];
const RASPUNS = [
  { k: 'r0', w: 'Unde e biblioteca?', box: true, bg: '#e5e7eb', m: 20, x: 312, y: 60 },
  { k: 'r1', w: 'Acolo.', box: true, bg: '#fecaca', m: 20, x: 312, y: 160, tai: true },
  { k: 'r2', w: 'Biblioteca e la etajul 1, vizavi de scară.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 },
];
const TERMENI = coloanaCuv([
  ['m1', 'informația: un lucru sigur, care se poate verifica'],
  ['m2', 'sursa: de unde o știm (orar, avizier, un adult)'],
  ['m3', 'universul școlii: tot ce ține de școala noastră'],
], 110, { m: 17, bg: '#e0f2fe' }, 90);
const HARTA = [
  { k: 'hc', w: 'Școala noastră', box: true, bg: '#fde68a', m: 26, x: 312, y: 200 },
  { k: 'h1', w: 'locurile', box: true, bg: '#bfdbfe', m: 21, x: 312, y: 60 },
  { k: 'h2', w: 'programul', box: true, bg: '#bbf7d0', m: 21, x: 520, y: 130 },
  { k: 'h3', w: 'oamenii', box: true, bg: '#fecdd3', m: 21, x: 520, y: 300 },
  { k: 'h4', w: 'regulile', box: true, bg: '#e9d5ff', m: 21, x: 104, y: 300 },
  { k: 'h5', w: 'activitățile', box: true, bg: '#fed7aa', m: 21, x: 104, y: 130 },
];
const EXTRA = [
  { k: 'ex', w: 'Activități extrașcolare', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'e1', e: '🏊', l: 'clubul de înot', x: 90, y: 200, m: 64, cls: 'ingust' },
  { k: 'e2', e: '📚', l: 'biblioteca din cartier', x: 240, y: 200, m: 64, cls: 'ingust' },
  { k: 'e3', e: '⛺', l: 'tabăra', x: 384, y: 200, m: 64 },
  { k: 'e4', e: '🏛️', l: 'atelierul de la muzeu', x: 534, y: 200, m: 64, cls: 'ingust' },
  { k: 'e5', w: 'în afara orelor sau în afara școlii', m: 18, x: 312, y: 330 },
];
const SURSE = [
  { k: 'st', w: 'Surse sigure la școală', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['s1', '🗓️ orarul clasei'],
    ['s2', '📌 avizierul de pe hol'],
    ['s3', '👩‍🏫 doamna învățătoare'],
    ['s4', '🏢 secretariatul școlii'],
  ], 100, { m: 21, bg: '#e0f2fe' }, 64),
];
const ORAR = [
  { k: 'ot', w: 'Orarul clasei a IV-a B', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['o1', 'Luni: română, matematică, engleză, muzică'],
    ['o2', 'Marți: matematică, română, științe, arte'],
    ['o3', 'Miercuri: română, istorie, matematică, educație civică'],
    ['o4', 'Joi: educație fizică, română, geografie, matematică'],
    ['o5', 'Vineri: română, matematică, engleză, educație fizică'],
  ], 95, { m: 17 }, 60),
];
const AVIZIER = [
  { k: 'av', w: '📌 Avizierul școlii', x: 312, y: 36, m: 24, c: '#fde68a' },
  { k: 'azi', w: 'Azi: 3 noiembrie', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 95 },
  { k: 'a1', w: 'Cercul de teatru începe pe 10 noiembrie.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 190 },
  { k: 'a2', w: 'Înscrieri la cros: până pe 20 octombrie.', box: true, bg: '#fecdd3', m: 19, x: 312, y: 280 },
];
const FP = [
  { k: 'fa', w: 'faptul', l: 'se poate verifica', box: true, bg: '#bfdbfe', m: 26, x: 160, y: 90 },
  { k: 'pa', w: 'părerea', l: 'ce gândesc eu', box: true, bg: '#fde68a', m: 26, x: 464, y: 90 },
  { k: 'fa1', w: 'Cercul de șah e joia.', box: true, m: 18, x: 160, y: 230 },
  { k: 'pa1', w: 'E cel mai interesant cerc.', box: true, m: 18, x: 464, y: 230 },
  { k: 'pa2', w: 'Mie îmi place mult!', l: 'părerea, anunțată', box: true, bg: '#bbf7d0', m: 18, x: 464, y: 320 },
];
const ETAJE = [
  { k: 'et', w: 'Școala: parter și două etaje', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['et2', 'Etajul 2: clasele III–IV, laboratorul'],
    ['et1', 'Etajul 1: clasele I–II, biblioteca'],
    ['et0', 'Parter: secretariat, cabinet medical, cantină, sala de sport'],
  ], 120, { m: 17, bg: '#e0f2fe' }, 85),
  { k: 'sc', e: '🏫', x: 312, y: 360, m: 50 },
];
const PARTER = [
  { k: 'et', w: 'Parterul', x: 312, y: 40, m: 24, c: '#fde68a' },
  { k: 'pa1', w: 'secretariatul', box: true, bg: '#bfdbfe', m: 19, x: 115, y: 160 },
  { k: 'pa2', w: 'cabinetul medical', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 160 },
  { k: 'pa3', w: 'cantina', box: true, bg: '#bfdbfe', m: 19, x: 509, y: 160 },
  { k: 'pa4', e: '🚪', l: 'intrarea', x: 115, y: 290, m: 56 },
  { k: 'pa5', w: 'sala de sport', l: 'la capătul holului', box: true, bg: '#bbf7d0', m: 19, x: 509, y: 290 },
  { k: 'pa6', w: '← hol →', m: 18, x: 312, y: 230, c: '#e0f2fe' },
];
const POZITIE = [
  ...[['p1', 'lângă'], ['p2', 'vizavi de'], ['p3', 'între'], ['p4', 'la capătul holului'], ['p5', 'prima ușă pe stânga']]
    .map(([k, w], i) => ({ k, w, box: true, bg: '#fef3c7', m: 20, x: i < 3 ? 110 + i * 202 : 190 + (i - 3) * 250, y: i < 3 ? 120 : 220 })),
  { k: 'pw', w: 'Reperul: un loc ușor de recunoscut', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 320 },
];
const PROGRAM = [
  { k: 'pr', w: 'Programul', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['pr1', 'Ora 1: 8:00 – 8:50'],
    ['pr2', 'Pauză: 10 minute'],
    ['pr3', 'Ora 2: începe la … ?'],
  ], 120, { m: 22, bg: '#e0f2fe' }, 80),
];
const FISA_SAH = [
  { k: 'ft', w: '♟️ Cercul de șah', box: true, bg: '#fde68a', m: 26, x: 312, y: 50 },
  ...coloanaCuv([
    ['f1', 'Când? Joia, de la 13:00 la 14:00'],
    ['f2', 'Unde? Sala 12, etajul 1'],
    ['f3', 'Cine poate veni? Elevii claselor III–IV'],
    ['f4', 'Ce aduci? Un caiet'],
  ], 130, { m: 19, bg: '#e0f2fe' }, 66),
];
const ASCULT = [
  { k: 'as1', e: '👦', l: 'un coleg', x: 110, y: 100, m: 70 },
  { k: 'as2', e: '👩', l: 'un adult necunoscut', x: 312, y: 100, m: 70 },
  { k: 'as3', e: '🧒', l: 'un copil de grădiniță', x: 514, y: 100, m: 70 },
  { k: 'aw1', w: 'prietenos', box: true, bg: '#bbf7d0', m: 20, x: 110, y: 260 },
  { k: 'aw2', w: 'politicos: dumneavoastră', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 260 },
  { k: 'aw3', w: 'simplu și pe scurt', box: true, bg: '#fde68a', m: 18, x: 514, y: 260 },
];
const PLAN = [
  { k: 'pl', w: 'Planul ghidului', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['g1', '1. Salutul și cine sunt'],
    ['g2', '2. Școala, pe scurt'],
    ['g3', '3. Locurile, cu repere'],
    ['g4', '4. Programul'],
    ['g5', '5. O activitate'],
    ['g6', '6. Aveți întrebări?'],
  ], 85, { m: 19, bg: '#e0f2fe' }, 55),
];
const BIBLIO = [
  { k: 'fb', w: '📚 Biblioteca din cartier', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['b1', 'Atelier de benzi desenate'],
    ['b2', 'Sâmbăta, 10:00 – 12:00'],
    ['b3', 'Pentru copii de 8–11 ani • Gratuit'],
    ['b4', 'Înscrierea: împreună cu un părinte'],
  ], 110, { m: 20, bg: '#e0f2fe' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Săptămâna viitoare, școala ta are Ziua porților deschise, iar clasa ta îi va ghida pe vizitatori. Azi învățăm toată lecția despre cum oferim informații despre școală și despre activitățile noastre.', s: { obiecte: [{ k: 'ic', e: '🏫', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Școala o știu pe de rost. Dar de unde încep, când sunt atâtea de spus?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la ce știi. Când cineva cere o informație, ascultăm întrebarea până la capăt. Ea începe des cu ce, unde, când, cine sau cum. Răspundem complet, exact la ce ne-a întrebat.', s: { obiecte: INTREB } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva întreabă unde e biblioteca, răspunsul acolo nu ajută: cel care întreabă nu vede unde arăți. Răspunsul complet este: biblioteca e la etajul întâi, vizavi de scară.', s: { obiecte: RASPUNS } },
  { c: 'B', q: { text: 'Un coleg te întreabă: „Când avem serbarea?” Ce vrea să afle?', rostit: 'Un coleg te întreabă: Când avem serbarea? Ce vrea să afle?', var: ['un moment', 'un loc', 'o persoană'], corect: 'un moment', bine: 'Corect! Întrebarea când cere un moment: o zi, o oră.', rau: 'Întrebarea când cere un moment, o zi sau o oră. Întrebarea unde cere un loc, iar întrebarea cine, o persoană.' }, s: { obiecte: lumina(INTREB, 'q3') } },
  { c: 'B', q: { text: 'Care răspuns este complet la întrebarea „Unde e cantina?”', rostit: 'Care răspuns este complet la întrebarea: Unde e cantina?', var: ['La parter, la capătul holului.', 'Pe acolo.', 'Nu e departe.'], corect: 'La parter, la capătul holului.', bine: 'Bravo! Răspunsul spune exact locul, cu un reper.', rau: 'Pe acolo și Nu e departe nu ajută. Răspunsul complet spune locul exact: la parter, la capătul holului.' } },

  // Universul școlii
  { cap: 2, c: 'B', poza: 'arata', t: 'Câțiva termeni ne ajută. Informația este un lucru sigur, care se poate verifica. Sursa este locul de unde o știm. Universul școlii înseamnă tot ce ține de școala noastră.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Ca să nu amestecăm totul, așezăm informațiile pe categorii. Locurile: unde sunt sălile. Programul: când încep și când se termină orele. Oamenii care ne ajută. Regulile. Și activitățile.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Orele încep la ora opt. În ce categorie așezi această informație?', rostit: 'Orele încep la ora opt. În ce categorie așezi această informație?', var: ['programul', 'locurile', 'oamenii'], corect: 'programul', bine: 'Corect! Ora la care încep cursurile ține de program.', rau: 'Locurile spun unde, oamenii spun cine. Ora la care încep cursurile ține de program.' }, s: { obiecte: lumina(HARTA, 'h2') } },
  { c: 'B', poza: 'arata', t: 'Activitățile extrașcolare se petrec în afara orelor sau în afara școlii: clubul de înot, biblioteca din cartier, tabăra, atelierele de la muzeu. Și despre ele putem oferi informații.', s: { obiecte: EXTRA } },
  { c: 'B', q: { text: 'Care este o activitate extrașcolară?', var: ['atelierul de la muzeu', 'ora de matematică', 'ora de română'], corect: 'atelierul de la muzeu', bine: 'Corect! Orele de curs fac parte din programul școlii, atelierul nu.', rau: 'Orele de matematică și de română sunt în programul școlii. Atelierul de la muzeu este o activitate extrașcolară.' }, s: { obiecte: lumina(EXTRA, 'e4') } },

  // Surse sigure
  { cap: 3, c: 'B', poza: 'arata', t: 'Informațiile exacte le luăm din surse sigure. La școală, acestea sunt orarul clasei, avizierul de pe hol, doamna învățătoare și secretariatul școlii.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Uite orarul clasei a patra B. Dacă un coleg nou întreabă când are educație fizică, nu ghicim: ne uităm în orar.', s: { obiecte: ORAR } },
  { c: 'B', q: { text: 'Uită-te în orar. În ce zile are clasa educație fizică?', var: ['joi și vineri', 'luni și marți', 'doar miercuri'], corect: 'joi și vineri', bine: 'Corect! Ai căutat în orar, nu ai ghicit.', rau: 'Caută cuvintele educație fizică în orar. Le găsești joi și vineri.' }, s: { obiecte: lumina(ORAR, ['o4', 'o5']) } },
  { c: 'B', poza: 'arata', t: 'Avizierul ne spune noutățile. Anunțurile au o dată, ca să știm dacă mai sunt valabile. Un anunț expirat nu mai este o informație bună.', s: { obiecte: AVIZIER } },
  { c: 'B', q: { text: 'Azi este 3 noiembrie. Care anunț nu mai este valabil?', rostit: 'Azi este trei noiembrie. Care anunț nu mai este valabil?', var: ['înscrierile la cros', 'cercul de teatru'], corect: 'înscrierile la cros', bine: 'Corect! Înscrierile s-au terminat pe douăzeci octombrie.', rau: 'Înscrierile la cros au fost până pe douăzeci octombrie, adică înainte de azi. Cercul de teatru abia urmează.' }, s: { obiecte: lumina(AVIZIER, 'a2') } },
  { c: 'B', poza: 'arata', t: 'Despărțim faptele de păreri. Faptul se poate verifica: cercul de șah e joia. Părerea este ce gândim noi: e cel mai interesant cerc. O părere o spunem cinstit, ca părere: mie îmi place mult!', s: { obiecte: FP } },
  { c: 'B', q: { text: 'Care propoziție este un fapt, nu o părere?', var: ['Cercul de teatru e vinerea.', 'Teatrul e cel mai frumos.', 'Șahul e plictisitor.'], corect: 'Cercul de teatru e vinerea.', bine: 'Bravo! Ziua cercului se poate verifica.', rau: 'Cel mai frumos și plictisitor sunt păreri. Faptul se poate verifica: cercul de teatru e vinerea.' }, s: { obiecte: FP } },

  // Locuri și program
  { cap: 4, c: 'B', poza: 'arata', t: 'Când prezentăm școala, mergem de la general la particular. Întâi spunem pe scurt ce este: o clădire cu parter și două etaje. Apoi dăm amănuntele, nivel cu nivel.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'Ca să arătăm un loc, folosim repere, adică locuri ușor de recunoscut, și cuvinte de poziție: lângă, vizavi de, între, la capătul holului, prima ușă pe stânga.', s: { obiecte: POZITIE } },
  { c: 'B', q: { text: 'Uită-te la plan. Ce se află între secretariat și cantină?', var: ['cabinetul medical', 'sala de sport', 'biblioteca'], corect: 'cabinetul medical', bine: 'Bravo! Cuvântul între ne-a ajutat să găsim locul exact.', rau: 'Pe plan, în mijloc, între secretariat și cantină, este cabinetul medical.' }, s: { obiecte: lumina(PARTER, ['pa1', 'pa3']) } },
  { c: 'B', poza: 'arata', t: 'Programul îl dăm exact. Prima oră începe la ora opt și durează cincizeci de minute. Urmează o pauză de zece minute. Socotește tu când începe a doua oră.', s: { obiecte: PROGRAM } },
  { c: 'B', q: { text: 'La ce oră începe a doua oră?', var: ['la ora nouă', 'la opt și cincizeci', 'la ora zece'], corect: 'la ora nouă', bine: 'Corect! Prima oră se termină la opt și cincizeci, iar după zece minute de pauză e ora nouă.', rau: 'Prima oră se termină la opt și cincizeci. Adăugăm zece minute de pauză și ajungem la ora nouă.' }, s: { obiecte: lumina(PROGRAM, 'pr3') } },

  // Prezentăm o activitate
  { cap: 5, c: 'B', poza: 'arata', t: 'Când prezentăm o activitate, răspundem la cinci întrebări. Ce este? Când? Unde? Cine poate veni? Ce trebuie să aducă? Iată fișa cercului de șah.', s: { obiecte: FISA_SAH } },
  { c: 'C', poza: 'bucuros', t: 'La noi există un cerc de șah. Se ține joia, de la ora treisprezece la ora paisprezece, în sala doisprezece, la etajul întâi. Pot veni elevii din clasele a treia și a patra. Aduceți un caiet!', s: { obiecte: lumina(FISA_SAH, ['f1', 'f2', 'f3', 'f4']) } },
  { c: 'B', q: { text: 'Ce trebuie să aducă un elev la cercul de șah?', var: ['un caiet', 'o tablă de șah', 'nimic'], corect: 'un caiet', bine: 'Corect! Ai citit exact ultimul rând al fișei.', rau: 'Citește rândul Ce aduci? Pe fișă scrie: un caiet.' }, s: { obiecte: lumina(FISA_SAH, 'f4') } },
  { c: 'B', q: { text: 'Care întrebare NU e pe lista unei activități?', var: ['Ce culoare are ușa sălii?', 'Când are loc?', 'Cine poate veni?'], corect: 'Ce culoare are ușa sălii?', bine: 'Bravo! Culoarea ușii nu ajută pe nimeni să participe.', rau: 'Când are loc și Cine poate veni sunt pe listă. Culoarea ușii nu este o informație utilă.' } },

  // Pentru cine vorbim
  { cap: 6, c: 'B', poza: 'arata', t: 'Aceeași informație o spunem altfel, după cine ascultă. Unui coleg îi vorbim prietenos. Unui adult necunoscut, politicos, cu dumneavoastră. Unui copil mic, cu cuvinte simple și puține.', s: { obiecte: ASCULT } },
  { c: 'C', poza: 'gandeste', t: 'Un părinte m-a întrebat unde e secretariatul și i-am zis: E acolo, în stânga. Du-te pe hol și îl vezi.', s: { obiecte: lumina(ASCULT, 'as2') } },
  { c: 'B', poza: 'arata', t: 'Informația e bună, dar ai vorbit ca unui coleg. Unui adult necunoscut îi spunem: Bună ziua! Secretariatul este la parter, prima ușă pe stânga, lângă intrare. Vă pot conduce, dacă doriți.', s: { obiecte: lumina(PARTER, ['pa1', 'pa4']) } },
  { c: 'B', q: { text: 'Un bunic care vizitează școala caută cantina. Cum îi răspunzi?', var: ['Vă arăt eu drumul, poftiți!', 'Hai, vino după mine!', 'Caută singur.'], corect: 'Vă arăt eu drumul, poftiți!', bine: 'Bravo! Îi vorbești politicos, cu dumneavoastră.', rau: 'Unui adult necunoscut îi vorbim politicos, cu dumneavoastră: Vă arăt eu drumul, poftiți!' }, s: { obiecte: lumina(ASCULT, 'aw2') } },
  { c: 'B', poza: 'arata', t: 'Un copil de la grădiniță întreabă: Ce faceți voi la școală? Pentru el alegem puține lucruri, spuse simplu: învățăm să citim povești, socotim și ne jucăm în curte, în pauze.', s: { obiecte: lumina(ASCULT, 'as3') } },
  { c: 'B', q: { text: 'Ce răspuns i se potrivește unui copil de la grădiniță?', var: ['Citim povești și desenăm.', 'Avem cinci ore pe zi.', 'Dăm teste la matematică.'], corect: 'Citim povești și desenăm.', bine: 'Corect! Cuvinte simple, despre lucruri care îl bucură.', rau: 'Orarul și testele nu-i spun nimic unui copil mic. Îi vorbim simplu: citim povești și desenăm.' }, s: { obiecte: lumina(ASCULT, 'aw3') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: prea multe informații deodată. Dacă vizitatorul întreabă doar unde e cantina, nu îi povestim istoria școlii. Răspundem la întrebare, apoi întrebăm: Vă mai pot ajuta cu ceva?', s: { obiecte: capcana('🌊', 'Școala a fost construită… are 30 de săli… iar cantina…', { m: 17 }) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: zvonul. Am auzit pe hol că mâine nu avem ore! O informație auzită de la cineva, care a auzit-o de la altcineva, nu e sigură. O verificăm la sursă.', s: { obiecte: capcana('👂', 'Am auzit că mâine nu avem ore!') } },
  { c: 'B', q: { text: 'Un coleg spune că excursia s-a amânat. Ce faci înainte să le spui altora?', var: ['verific la doamna învățătoare', 'trimit vestea tuturor', 'mai adaug și eu ceva'], corect: 'verific la doamna învățătoare', bine: 'Corect! Doamna învățătoare este sursa sigură.', rau: 'Un zvon nu e o informație sigură. Întâi verificăm la sursă, la doamna învățătoare.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: datele personale ale altora. Despre colegi și profesori oferim doar informații despre școală. Nu dăm mai departe adresa, telefonul sau parola nimănui și nu punem pe internet fotografii cu colegii fără acordul lor.', s: { obiecte: capcana('🔒', 'adresa • telefonul • parola • fotografii cu colegii') } },
  { c: 'B', poza: 'arata', t: 'Și când nu știm? Spunem sincer: Nu știu sigur. Apoi îndrumăm spre cine știe: Vă poate răspunde doamna de la secretariat. Și asta este o informație utilă.', s: { obiecte: lumina(SURSE, 's4') } },
  { c: 'B', q: { text: 'Un vizitator întreabă dacă școala are bazin de înot, iar tu nu știi. Ce spui?', var: ['Nu știu, întrebați la secretariat.', 'Da, sigur are.', 'Nu are, cred.'], corect: 'Nu știu, întrebați la secretariat.', bine: 'Bravo! Spui adevărul și îndrumi spre cineva care știe sigur.', rau: 'Nu ghicim. Spunem sincer că nu știm și îndrumăm spre secretariat.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum ești ghid la Ziua porților deschise. Iată planul: salutul și cine ești, școala pe scurt, locurile cu repere, programul, o activitate. La final, întrebi dacă vizitatorii mai vor să afle ceva.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Sunt în clasa a patra și astăzi vă sunt ghid. Școala noastră are parter și două etaje. Clasele mici sunt la etajul întâi, lângă bibliotecă. Orele încep la ora opt. După ore, puteți alege cercul de șah sau de lectură. Mie îmi place cel mai mult cel de lectură. Aveți întrebări?', s: { obiecte: lumina(PLAN, ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai mers de la general la particular și ai dat repere și ore exacte. Ți-ai spus părerea, dar ai anunțat-o. Și ai încheiat cu o întrebare pentru vizitatori.' },
  { c: 'B', poza: 'arata', t: 'O mamă întreabă despre o activitate din cartier. Pe fișa bibliotecii scrie: atelier de benzi desenate, sâmbăta, de la zece la douăsprezece, pentru copii de opt până la unsprezece ani. Este gratuit, iar înscrierea se face împreună cu un părinte.', s: { obiecte: BIBLIO } },
  { c: 'B', q: { text: 'Ce informație îi dai mamei despre înscriere?', var: ['se face împreună cu un părinte', 'copilul vine singur', 'costă zece lei'], corect: 'se face împreună cu un părinte', bine: 'Corect! Ai luat informația exact de pe fișă. Atelierul este și gratuit.', rau: 'Citește ultimul rând al fișei: înscrierea se face împreună cu un părinte. Și atelierul este gratuit.' }, s: { obiecte: lumina(BIBLIO, 'b4') } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ascult întrebarea și răspund complet, exact la ce m-a întrebat.', 'Iau informațiile din surse sigure: orarul, avizierul, învățătoarea.', 'Ordonez de la general la particular, pe categorii.', 'Arăt locurile cu repere: lângă, vizavi de, între.', 'O activitate: ce, când, unde, cine poate veni, ce aducem.', 'Vorbesc potrivit: coleg, adult necunoscut, copil mic.', 'Despart faptul de părere; când nu știu, îndrum spre cine știe.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Sursa: locul de unde știm o informație.', 'Universul școlii: tot ce ține de școala noastră.', 'Activitate extrașcolară: în afara orelor sau a școlii.', 'Reperul: un loc ușor de recunoscut.', 'Zvonul: o veste neverificată.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O informație bună este utilă (răspunde la ce s-a întrebat), exactă și ordonată.',
    'Universul școlii: locurile, programul, oamenii, regulile și activitățile. Activitățile extrașcolare au loc în afara orelor sau a școlii.',
    'Surse sigure: orarul clasei, avizierul (atenție la data anunțului), doamna învățătoare, secretariatul.',
    'Faptul se poate verifica; părerea o anunțăm: „Mie îmi place…”.',
    'Prezentăm de la general la particular și arătăm locurile cu repere și cuvinte de poziție: lângă, vizavi de, între, la capătul holului.',
    'O activitate se prezintă după întrebările: Ce? Când? Unde? Cine poate veni? Ce aducem?',
    'Vorbim prietenos cu un coleg, politicos (dumneavoastră) cu un adult necunoscut, simplu cu un copil mic.',
    'Nu răspândim zvonuri, nu dăm datele personale ale altora; când nu știm, spunem sincer și îndrumăm spre cine știe.',
  ],
  cuvinte: [
    { cuvant: 'sursă', sens: 'locul sau persoana de la care știm o informație' },
    { cuvant: 'universul școlii', sens: 'tot ce ține de școală: locuri, program, oameni, reguli, activități' },
    { cuvant: 'activitate extrașcolară', sens: 'activitate în afara orelor sau în afara școlii' },
    { cuvant: 'reper', sens: 'un loc ușor de recunoscut, după care găsim alt loc' },
    { cuvant: 'zvon', sens: 'o veste auzită de la alții, neverificată' },
  ],
  intrebari: [
    { q: 'La ce întrebări răspunzi când prezinți o activitate?', r: 'Ce este? Când? Unde? Cine poate veni? Ce trebuie să aducă?' },
    { q: 'Ai auzit de la un coleg că mâine nu sunt ore. Ce faci?', r: 'verific la o sursă sigură: doamna învățătoare sau avizierul' },
    { q: 'Cum îi răspunzi unui adult necunoscut care caută secretariatul?', r: 'politicos, cu dumneavoastră, cu un reper: „Secretariatul este la parter, lângă intrare.”' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O informație bună este utilă, exactă, ordonată și potrivită pentru cine ascultă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este sursa unei informații?', null, 'locul de unde o știm', ['o părere', 'o întrebare'], 'Sursa poate fi orarul, avizierul sau un adult care știe.'),
    e('Care informație ține de programul școlii?', null, 'Orele încep la ora opt.', ['Biblioteca e la etajul întâi.', 'Doamna asistentă e la cabinet.'], 'Programul spune când.'),
    e('Cum îi vorbești unui adult necunoscut?', null, 'politicos, cu dumneavoastră', ['ca unui frate', 'cu glume']),
    e('Care este o activitate extrașcolară?', null, 'clubul de înot', ['ora de română', 'ora de istorie'], 'Activitățile extrașcolare sunt în afara orelor.'),
    // mediu
    e('Ce înseamnă să mergi de la general la particular?', null, 'întâi pe scurt, apoi amănuntele', ['întâi amănuntele', 'doar amănuntele'], 'Spunem întâi ce este, apoi dăm amănuntele.'),
    e('Care propoziție este o părere?', null, 'Cantina e cea mai bună din oraș.', ['Cantina e la parter.', 'Masa e la ora doisprezece.'], 'Părerea nu se poate verifica; faptul, da.'),
    e('Ce cuvânt de poziție folosești pentru un loc aflat în fața altuia, peste hol?', null, 'vizavi de', ['sub', 'deasupra'], 'Vizavi înseamnă în față, de partea cealaltă.'),
    e('Ai auzit pe hol că mâine nu sunt ore. Ce faci?', null, 'verific la învățătoare', ['spun tuturor', 'nu mai vin la școală'], 'Un zvon se verifică la sursă.'),
    e('Ora începe la 10:00 și durează 50 de minute. Când se termină?', 'Ora începe la ora zece și durează cincizeci de minute. Când se termină?', 'la zece și cincizeci', ['la ora unsprezece', 'la zece și jumătate'], 'Adunăm cincizeci de minute la ora zece.'),
    // de gândire
    e('Anunțul spune: „Înscrieri până pe 5 mai.” Azi e 9 mai. Ce îi spui colegului?', 'Anunțul spune: Înscrieri până pe cinci mai. Azi e nouă mai. Ce îi spui colegului?', 'înscrierile s-au terminat', ['se poate înscrie azi', 'mai are o săptămână'], 'Anunțul are o dată: verificăm dacă mai e valabil.'),
    e('Un copil de la grădiniță întreabă ce faceți la școală. Ce răspuns i se potrivește?', null, 'Citim povești și ne jucăm.', ['Avem cinci ore pe zi.', 'Dăm teste la matematică.'], 'Unui copil mic îi vorbim simplu, despre lucruri care îl bucură.'),
    e('Cineva necunoscut îți cere numărul de telefon al unei colege. Ce faci?', null, 'nu i-l dau', ['i-l dau imediat', 'îi dau doar o parte'], 'Datele personale ale altora nu le dăm mai departe.'),
  ];
}
