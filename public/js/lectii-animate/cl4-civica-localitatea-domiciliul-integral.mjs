// Educație civică, clasa a IV-a (varianta Integrală): Localitatea și domiciliul — toată lecția de la școală, spusă concis.
// Ce știm deja: apartenența (faci parte dintr-un loc și te simți legat de el), locurile de apartenență, de la casă la țară.
// Localitatea: sat (mediul rural), oraș și municipiu (mediul urban), capitala București, cu cele șase sectoare. Comuna și
// satul de reședință, județul și reședința de județ (41 de județe și municipiul București). Cine conduce localitatea:
// primăria, primarul și consiliul local, aleși de locuitori; instituțiile localității; consăteni și concitadini; grija
// pentru localitate. Domiciliul și reședința, cartea de identitate (de la 14 ani), părțile adresei, codul poștal, plicul.
// Adresa în siguranță: o știm pe de rost, o spunem doar adulților care ne pot ajuta, nu necunoscuților și nu pe internet;
// drumul spre casă, 112. Capcane: satul nu e comuna, orașul nu e domiciliul, localitatea natală poate fi alta.
// Varianta De bază: cl4-civica-localitatea-domiciliul. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-localitatea-domiciliul-integral', baza: 'cl4-civica-localitatea-domiciliul', titlu: 'Localitatea și domiciliul meu', icon: '🏡', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-localitatea-domiciliul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Satul și orașul', 'Comuna, județul, țara', 'Cine conduce localitatea', 'Domiciliul și adresa', 'Adresa, în siguranță', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const START = [ob('s1', '🏘️', 'localitatea', 200, 150, 120), ob('s2', '🏡', 'domiciliul', 430, 150, 110)];
const APART = [
  et('a1', '🏡 casa mea, cu familia', 312, 45, '#e5e7eb', 21), et('a2', '🏘️ localitatea mea', 312, 105, '#bbf7d0', 21),
  et('a3', '🗺️ județul meu', 312, 165, '#fde68a', 21), et('a4', '🇷🇴 țara mea: România', 312, 225, '#bfdbfe', 21),
  et('a5', 'APARTENENȚĂ: fac parte și mă simt legat', 312, 305, '#fffbea', 19),
];

// Satul și orașul
const SAT = [ob('t1', '🏡', 'case cu curte', 110, 120, 76), ob('t2', '🌾', 'câmpuri', 250, 120, 76), ob('t3', '🐄', 'animale', 390, 120, 76), ob('t4', '🍎', 'livezi', 530, 120, 76),
  et('t5', 'SATELE: mediul rural', 312, 280, '#bbf7d0', 24)];
const ORAS = [ob('o1', '🏢', 'blocuri', 110, 120, 76), ob('o2', '🏭', 'fabrici', 250, 120, 76), ob('o3', '🏬', 'magazine', 390, 120, 76), ob('o4', '🏛️', 'instituții', 530, 120, 76),
  et('o5', 'ORAȘELE și MUNICIPIILE: mediul urban', 312, 280, '#bfdbfe', 22)];
const BUC = [ob('b1', '🏛️', 'București', 160, 140, 110), et('b2', 'capitala României', 440, 80, '#fde68a', 22), et('b3', 'municipiu', 440, 145, '#fffbea', 22), et('b4', 'împărțit în 6 sectoare', 440, 210, '#fffbea', 20),
  et('b5', 'CAPITALA: orașul de unde este condusă țara', 312, 305, '#bbf7d0', 18)];
const MEDII = [et('m1', 'RURAL', 160, 70, '#bbf7d0', 26), et('m2', 'URBAN', 464, 70, '#bfdbfe', 26), ob('m3', '🏡', 'sate', 160, 175, 90), ob('m4', '🏙️', 'orașe, municipii', 464, 175, 90)];

// Comuna, județul, țara
const COMUNA = [ob('c1', '🏡', 'un sat', 130, 110, 70), ob('c2', '🏛️', 'satul de reședință', 312, 110, 84), ob('c3', '🏡', 'alt sat', 494, 110, 70),
  et('c4', 'COMUNA: unul sau mai multe sate', 312, 255, '#bbf7d0', 21), et('c5', 'primăria comunei: în satul de reședință', 312, 315, '#fffbea', 18)];
const JUDET = [et('j1', 'JUDEȚUL: comune, orașe și municipii', 312, 60, '#fde68a', 21), et('j2', 'REȘEDINȚA DE JUDEȚ: orașul principal', 312, 130, '#fffbea', 19),
  et('j3', 'de aici este condus județul', 312, 185, '#fffbea', 18), et('j4', 'România: 41 de județe și municipiul București', 312, 270, '#bfdbfe', 19)];
const TREPTE = [
  et('p1', '🇷🇴 Țara: România', 312, 50, '#bfdbfe', 22), et('p2', '🗺️ Județul', 312, 115, '#fde68a', 22), et('p3', '🏘️ Localitatea: sat sau oraș', 312, 180, '#bbf7d0', 22),
  et('p4', '🛣️ Strada și numărul', 312, 245, '#fecaca', 22), et('p5', '🏡 Locuința mea', 312, 310, '#e5e7eb', 22),
];

// Cine conduce localitatea
const PRIMARIA = [ob('p1', '🏛️', 'primăria', 130, 130, 90), ob('p2', '🧑‍💼', 'primarul', 312, 130, 90), ob('p3', '👥', 'consiliul local', 494, 130, 90),
  et('p4', 'îi aleg locuitorii, prin vot', 312, 260, '#bbf7d0', 21), et('p5', 'străzi, parcuri, școli, curățenie, iluminat', 312, 315, '#fffbea', 17)];
const INSTITUTII = [
  ob('i1', '🏫', 'școala', 90, 80, 58), ob('i2', '🩺', 'dispensarul', 240, 80, 58), ob('i3', '👮', 'poliția', 390, 80, 58), ob('i4', '🚒', 'pompierii', 540, 80, 58),
  ob('i5', '📮', 'poșta', 90, 225, 58), ob('i6', '📚', 'biblioteca', 240, 225, 58), ob('i7', '🎭', 'casa de cultură', 390, 225, 58), ob('i8', '🌳', 'parcul', 540, 225, 58),
];
const LOCUITORI = [ob('l1', '👨‍🌾', 'consăteni: din același sat', 160, 130, 90), ob('l2', '👩‍💼', 'concitadini: din același oraș', 464, 130, 90),
  et('l3', 'zilele localității: sărbătoarea tuturor', 312, 290, '#fde68a', 19)];
const GRIJA = [ob('g1', '🗑️', 'gunoiul la coș', 130, 140, 80), ob('g2', '🌱', 'plantez', 312, 140, 80), ob('g3', '🪑', 'păstrez băncile', 494, 140, 80),
  et('g4', 'Localitatea e casa noastră, a tuturor.', 312, 280, '#bbf7d0', 21)];

// Domiciliul și adresa
const DOM_RES = [et('d1', 'DOMICILIUL', 160, 60, '#bbf7d0', 24), et('d2', 'REȘEDINȚA', 464, 60, '#bfdbfe', 24),
  ob('d3', '🏡', 'unde locuiesc de obicei', 160, 170, 100), ob('d4', '🧳', 'unde stau doar o vreme', 464, 170, 100)];
const FAM = [ob('f1', '👨‍👩‍👧', 'domiciliul copilului: la familie', 170, 140, 110), ob('f2', '🪪', 'cartea de identitate', 454, 140, 100),
  et('f3', 'cartea de identitate: de la 14 ani', 312, 300, '#fde68a', 20)];
const PLIC = [ob('pl', '✉️', '', 312, 70, 80)];
const ADRESA = ['Ana Ionescu', 'Str. Florilor nr. 12', 'Bl. A3, sc. 1, et. 2, ap. 9', 'Valea Mare, cod 123456', '(o adresă inventată)'];

// Adresa, în siguranță
const AJUTA = [ob('a1', '👮', 'polițistul', 130, 140, 90), ob('a2', '👩‍🏫', 'învățătoarea', 312, 140, 90), ob('a3', '🧑‍💼', 'vânzătorul din magazin', 494, 140, 90),
  et('a4', 'Lor le pot spune adresa, dacă m-am rătăcit.', 312, 290, '#bbf7d0', 20)];
const NU = [ob('n1', '🧍', 'un necunoscut amabil', 130, 130, 84), ob('n2', '💻', 'internetul', 312, 130, 84), ob('n3', '📸', 'poze cu strada', 494, 130, 84),
  { ...et('n4', 'Le spun adresa mea?', 312, 260, '#fecaca', 24), tai: true }, et('n5', 'NU!', 312, 320, '#fecaca', 22)];
const DRUM = [ob('dr1', '🏫', 'școala', 90, 120, 76), { k: 'dr2', w: '➜', m: 40, x: 210, y: 120 }, ob('dr3', '💊', 'farmacia', 320, 120, 76), { k: 'dr4', w: '➜', m: 40, x: 430, y: 120 }, ob('dr5', '🏡', 'acasă', 540, 120, 76),
  et('dr6', 'adresa + telefonul unui părinte', 312, 260, '#bbf7d0', 21), et('dr7', 'urgență adevărată: 112', 312, 315, '#fecaca', 21)];

// Capcane
const SAT_COM = [ob('k1', '🏡', 'satul', 160, 140, 100), { k: 'k2', w: '≠', m: 60, x: 312, y: 140 }, ob('k3', '🏞️', 'comuna', 464, 140, 100),
  et('k4', 'o comună poate avea mai multe sate', 312, 290, '#fde68a', 20)];
const ORAS_DOM = [ob('k1', '🏙️', 'orașul', 160, 140, 100), { k: 'k2', w: '≠', m: 60, x: 312, y: 140 }, ob('k3', '🏡', 'domiciliul', 464, 140, 100),
  et('k4', 'domiciliul: locuința exactă, cu stradă și număr', 312, 290, '#fde68a', 18)];
const NATAL = [et('n1', 'LOCALITATEA NATALĂ', 160, 60, '#fde68a', 21), et('n2', 'LOCALITATEA DE DOMICILIU', 464, 60, '#bbf7d0', 21),
  ob('n3', '👶', 'unde m-am născut', 160, 170, 90), ob('n4', '🏡', 'unde locuiesc acum', 464, 170, 90), et('n5', 'pot fi diferite', 312, 300, '#bfdbfe', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre localitate și domiciliu: ce fel de localități există, cine le conduce, ce este domiciliul și cum îți scrii corect adresa.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu drumul spre casă. Dar dacă mă întreabă cineva unde stau, nu știu exact ce să spun.' },
  { c: 'B', poza: 'arata', t: 'La sfârșitul lecției o să știi. Și o să știi și cui îi poți spune adresa ta, și cui nu.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că fiecare om face parte din mai multe grupuri: familia, clasa, grupul de prieteni. Dar aparținem și unor locuri: casa noastră, localitatea, județul, țara.', s: { obiecte: APART } },
  { c: 'B', poza: 'arata', t: 'Apartenența înseamnă că faci parte dintr-un loc sau dintr-un grup și te simți legat de el. Primele locuri cărora le aparținem sunt casa în care trăim și localitatea noastră.', s: { obiecte: cu(APART, ['a1', 'a2', 'a5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să aparții unui loc?', var: ['să faci parte din el și să te simți legat de el', 'să fii stăpânul lui', 'să-l vizitezi o singură dată'], corect: 'să faci parte din el și să te simți legat de el', bine: 'Corect! Aparții casei tale, localității tale și țării tale.', rau: 'Să aparții unui loc nu înseamnă să fii stăpânul lui. Înseamnă să faci parte din el și să te simți legat de el.' }, s: { obiecte: APART } },

  // Satul și orașul
  { cap: 2, c: 'B', poza: 'arata', t: 'Localitatea este așezarea în care trăiesc oamenii, cu casele, străzile și locurile lor. Fiecare localitate are un nume. Localitățile sunt de două feluri: sate și orașe.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Satele sunt localități mai mici, cu case cu curte, grădini și livezi. Mulți oameni de acolo lucrează pământul și cresc animale. Satele alcătuiesc mediul rural.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Orașele sunt localități mai mari, cu blocuri, fabrici, magazine și multe instituții. Ele alcătuiesc mediul urban. Orașele mari și importante se numesc municipii.', s: { obiecte: ORAS } },
  { c: 'C', poza: 'gandeste', t: 'Și Bucureștiul ce este? Oraș sau municipiu?' },
  { c: 'B', poza: 'arata', t: 'Bucureștiul este municipiu și este capitala țării, adică orașul de unde este condusă România. Este cel mai mare oraș din țară și este împărțit în șase sectoare.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Satele alcătuiesc mediul...', var: ['rural', 'urban'], corect: 'rural', bine: 'Bravo! Satele sunt mediul rural, iar orașele, mediul urban.', rau: 'Mediul urban este al orașelor. Satele alcătuiesc mediul rural.' }, s: { obiecte: MEDII } },
  { c: 'B', q: { text: 'Cum se numește un oraș mare și important?', var: ['municipiu', 'comună', 'sat'], corect: 'municipiu', bine: 'Corect! Bucureștiul, de exemplu, este municipiu.', rau: 'Comunele sunt formate din sate. Un oraș mare și important se numește municipiu.' }, s: { obiecte: MEDII } },

  // Comuna, județul, țara
  { cap: 3, c: 'B', poza: 'arata', t: 'Satele nu stau singure. Unul sau mai multe sate formează o comună. Satul în care se află primăria comunei se numește satul de reședință.', s: { obiecte: COMUNA } },
  { c: 'B', poza: 'arata', t: 'Comunele, orașele și municipiile sunt grupate în județe. Fiecare județ are un oraș principal, numit reședința de județ, de unde este condus județul. România are patruzeci și unu de județe și municipiul București.', s: { obiecte: JUDET } },
  { c: 'B', poza: 'arata', t: 'Le putem așeza ca pe niște cutii puse una în alta: țara cuprinde județele, județul cuprinde localitățile, localitatea cuprinde străzile, iar pe stradă se află locuința ta.', s: { obiecte: TREPTE } },
  { c: 'C', poza: 'bucuros', t: 'Deci eu locuiesc într-o localitate, care e într-un județ, care e în România!' },
  { c: 'B', q: { text: 'O comună este formată din...', var: ['unul sau mai multe sate', 'mai multe județe', 'mai multe orașe mari'], corect: 'unul sau mai multe sate', bine: 'Corect! Satele formează comune, iar comunele fac parte din județe.', rau: 'Comuna e mai mică decât județul. Ea este formată din unul sau mai multe sate.' }, s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Cum se numește orașul de unde este condus un județ?', var: ['reședința de județ', 'capitala', 'satul de reședință'], corect: 'reședința de județ', bine: 'Bravo! Capitala conduce țara, iar reședința de județ conduce județul.', rau: 'Capitala este orașul de unde e condusă țara. Orașul principal al unui județ se numește reședința de județ.' }, s: { obiecte: JUDET } },

  // Cine conduce localitatea
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare localitate are o primărie, condusă de primar, împreună cu consiliul local. Pe primar și pe consilieri îi aleg locuitorii, prin vot. Ei au grijă de străzi, de parcuri, de școli, de curățenie și de iluminat.', s: { obiecte: PRIMARIA } },
  { c: 'B', q: { text: 'Cine îl alege pe primar?', var: ['locuitorii localității, prin vot', 'directorul școlii', 'polițistul de pe stradă'], corect: 'locuitorii localității, prin vot', bine: 'Corect! Adulții din localitate merg la vot și își aleg primarul.', rau: 'Primarul nu e numit de director sau de polițist. Îl aleg locuitorii localității, prin vot.' }, s: { obiecte: cu(PRIMARIA, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În localitate mai sunt și alte instituții care ne ajută: școala, dispensarul sau spitalul, poliția, pompierii, poșta, biblioteca și casa de cultură sau căminul cultural.', s: { obiecte: INSTITUTII } },
  { c: 'B', q: { text: 'Unde mergi ca să împrumuți o carte?', var: ['la bibliotecă', 'la poștă', 'la pompieri'], corect: 'la bibliotecă', bine: 'Bravo! Biblioteca împrumută cărți tuturor locuitorilor.', rau: 'Poșta duce scrisori, pompierii sting incendii. Cărțile le împrumuți de la bibliotecă.' }, s: { obiecte: cu(INSTITUTII, 'i6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii care locuiesc în același sat se numesc consăteni. Cei care locuiesc în același oraș se numesc concitadini. Multe localități au și zilele lor, o sărbătoare la care se adună toată lumea.', s: { obiecte: LOCUITORI } },
  { c: 'B', q: { text: 'Cum se numesc oamenii care locuiesc în același oraș?', var: ['concitadini', 'consăteni', 'turiști'], corect: 'concitadini', bine: 'Corect! Concitadinii sunt din același oraș, consătenii din același sat.', rau: 'Consătenii sunt din același sat. Oamenii din același oraș se numesc concitadini.' }, s: { obiecte: LOCUITORI } },
  { c: 'B', poza: 'arata', t: 'Să aparții unei localități înseamnă și să ai grijă de ea: arunci gunoiul la coș, nu strici băncile și florile, participi cu clasa la o plantare de copaci.', s: { obiecte: GRIJA } },

  // Domiciliul și adresa
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, domiciliul. Domiciliul este locuința în care o persoană locuiește în mod obișnuit. Dacă stai doar o vreme în alt loc, acela se numește reședință.', s: { obiecte: DOM_RES } },
  { c: 'C', poza: 'gandeste', t: 'Și copiii au domiciliu, ca adulții?' },
  { c: 'B', poza: 'arata', t: 'Da. Domiciliul copilului este, de obicei, la părinți sau la adulții care au grijă de el. Adresa de domiciliu este scrisă în cartea de identitate, pe care o primești la paisprezece ani.', s: { obiecte: FAM } },
  { c: 'B', q: { text: 'Radu locuiește cu părinții la Iași. În vacanță stă două săptămâni la bunici, la Suceava. Unde are domiciliul?', var: ['la Iași, cu părinții', 'la Suceava, la bunici', 'în tabără'], corect: 'la Iași, cu părinții', bine: 'Bravo! Domiciliul e locul unde stă de obicei. La bunici stă doar o vreme.', rau: 'Domiciliul este locul unde locuiești de obicei. Radu locuiește cu părinții la Iași, deci acolo are domiciliul.' }, s: { obiecte: DOM_RES } },
  { c: 'B', poza: 'arata', t: 'Domiciliul îl scriem sub formă de adresă. Adresa are mai multe părți: strada și numărul. La bloc se adaugă blocul, scara, etajul și apartamentul. Apoi vin localitatea, codul poștal și județul.', s: { obiecte: PLIC, creta: ADRESA, cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Codul poștal este un număr de șase cifre, care ajută poșta să sorteze scrisorile. Pe plic scriem întâi numele persoanei, apoi adresa ei, de la mic la mare.' },
  { c: 'B', q: { text: 'Ce NU se scrie într-o adresă?', rostit: 'Ce nu se scrie într-o adresă?', var: ['culoarea casei', 'strada', 'codul poștal'], corect: 'culoarea casei', bine: 'Corect! Strada, numărul și codul poștal ajută poștașul. Culoarea casei nu se scrie.', rau: 'Strada și codul poștal sunt părți ale adresei. Culoarea casei nu se scrie în adresă.' } },
  { c: 'B', q: { text: 'Care este ordinea corectă într-o adresă, de la mic la mare?', var: ['stradă, localitate, județ', 'județ, stradă, localitate', 'localitate, județ, stradă'], corect: 'stradă, localitate, județ', bine: 'Bravo! Întâi strada și numărul, apoi localitatea, la urmă județul.', rau: 'Pornim de la cel mai mic: strada, apoi localitatea care o cuprinde, apoi județul.' }, s: { obiecte: TREPTE, creta: [] } },

  // Adresa, în siguranță
  { cap: 6, c: 'B', poza: 'arata', t: 'E bine să-ți știi adresa pe de rost, împreună cu numărul de telefon al unui părinte. Dacă te rătăcești, le spui unui polițist, doamnei învățătoare sau unui adult de încredere, de exemplu vânzătorului dintr-un magazin.', s: { obiecte: AJUTA } },
  { c: 'B', poza: 'arata', t: 'Dar adresa nu o spui oricui. Nu o spui necunoscuților, chiar dacă par amabili, și nu o scrii pe internet. Nici poze în care se vede numele străzii sau numărul blocului nu pui.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Cineva dintr-un joc online te întreabă unde locuiești. Ce faci?', var: ['nu-i spun și anunț un părinte', 'îi scriu adresa', 'îi trimit o poză cu blocul'], corect: 'nu-i spun și anunț un părinte', bine: 'Bravo! Adresa nu se spune pe internet, iar un părinte trebuie să afle de o asemenea întrebare.', rau: 'Pe internet nu știi cine e de fapt cel care scrie. Nu-i spui adresa și anunți un părinte.' }, s: { obiecte: NU } },
  { c: 'B', q: { text: 'Te-ai rătăcit într-un parc mare. Cui îi spui adresa?', var: ['unui polițist', 'unui copil necunoscut', 'nimănui, niciodată'], corect: 'unui polițist', bine: 'Corect! Polițistul te poate ajuta să ajungi acasă.', rau: 'Când te-ai rătăcit, ceri ajutorul unui polițist sau al unui adult de încredere. Lor le spui adresa.' }, s: { obiecte: AJUTA } },
  { c: 'B', poza: 'arata', t: 'Mai e ceva util: cunoaște-ți drumul spre casă și reperele de pe el, un magazin, o farmacie, un parc. Iar la o urgență adevărată se sună la unu-unu-doi, numărul unic de urgență.', s: { obiecte: DRUM } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: satul și comuna nu sunt același lucru. O comună poate avea mai multe sate, fiecare cu numele lui. Uneori, comuna poartă numele unuia dintre satele ei.', s: { obiecte: SAT_COM } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: orașul nu este domiciliul. Dacă spui doar numele orașului, nimeni nu-ți găsește casa. Domiciliul este locuința exactă, cu stradă și număr.', s: { obiecte: ORAS_DOM } },
  { c: 'B', q: { text: 'Andrei spune: „Domiciliul meu este orașul Brașov.” Are dreptate?', var: ['nu, domiciliul e locuința lui exactă', 'da, orașul este domiciliul'], corect: 'nu, domiciliul e locuința lui exactă', bine: 'Bravo! Brașovul este localitatea. Domiciliul are stradă și număr.', rau: 'Brașovul este localitatea în care stă. Domiciliul este locuința exactă, cu stradă și număr.' }, s: { obiecte: ORAS_DOM } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: localitatea în care te-ai născut și cea în care locuiești pot fi diferite. Iar dacă locuiești în altă țară, adresa are aceleași părți, scrise în limba acelei țări.', s: { obiecte: NATAL } },
  { c: 'B', q: { text: 'Maria s-a născut în Arad, dar acum locuiește cu familia în Sibiu. Unde are domiciliul?', var: ['în Sibiu', 'în Arad'], corect: 'în Sibiu', bine: 'Corect! Aradul este localitatea natală, iar Sibiul, cea de domiciliu.', rau: 'Maria s-a născut în Arad, dar locuiește de obicei în Sibiu. Acolo are domiciliul.' }, s: { obiecte: NATAL } },
  { c: 'C', poza: 'bucuros', t: 'Diseară îi spun mamei adresa pe de rost, ca să vadă dacă o știu!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre localitate și domiciliu.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Localitatea: sat (mediul rural) sau oraș (mediul urban).', 'Unul sau mai multe sate formează o comună. Orașele mari sunt municipii.', 'Localitățile sunt grupate în județe, iar județele formează țara.', 'Capitala României: municipiul București.', 'Localitatea e condusă de primar și de consiliul local, aleși prin vot.', 'Domiciliul: unde locuiesc de obicei. Reședința: unde stau doar o vreme.', 'Adresa: strada, numărul, blocul, apartamentul, localitatea, codul poștal, județul.', 'Adresa o spun doar adulților care mă pot ajuta, nu pe internet.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['apartenență: faptul că faci parte dintr-un loc sau grup', 'municipiu: oraș mare și important', 'reședință de județ: orașul de unde e condus județul', 'consăteni, concitadini: din același sat, din același oraș', 'domiciliu: locuința unde stai de obicei', 'cod poștal: număr care ajută poșta să sorteze scrisorile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Localitatea este satul sau orașul în care trăiesc oamenii. Satele sunt mediul rural, orașele sunt mediul urban.',
    'Unul sau mai multe sate formează o comună. Orașele mari și importante se numesc municipii.',
    'Localitățile sunt grupate în județe. România are 41 de județe și municipiul București, capitala țării.',
    'Fiecare județ are o reședință de județ, orașul de unde este condus.',
    'Localitatea este condusă de primar și de consiliul local, aleși de locuitori prin vot.',
    'Domiciliul este locuința unde stai de obicei; reședința este locul unde stai doar o vreme.',
    'Adresa: strada, numărul, (blocul, scara, etajul, apartamentul), localitatea, codul poștal, județul.',
    'Îmi știu adresa pe de rost, dar o spun doar adulților care mă pot ajuta, nu necunoscuților și nu pe internet.',
  ],
  cuvinte: [
    { cuvant: 'apartenență', sens: 'faptul că faci parte dintr-un loc sau dintr-un grup' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'reședință de județ', sens: 'orașul de unde este condus județul' },
    { cuvant: 'consăteni / concitadini', sens: 'oameni din același sat / din același oraș' },
    { cuvant: 'domiciliu', sens: 'locuința în care stai în mod obișnuit' },
    { cuvant: 'cod poștal', sens: 'număr de 6 cifre care ajută poșta să sorteze scrisorile' },
  ],
  intrebari: [
    { q: 'Ce este o comună?', r: 'O localitate formată din unul sau mai multe sate.' },
    { q: 'Prin ce se deosebește domiciliul de reședință?', r: 'Domiciliul e locul unde stai de obicei; reședința, locul unde stai doar o vreme.' },
    { q: 'Cui îi poți spune adresa ta?', r: 'Doar adulților care te pot ajuta: părinților, învățătoarei, unui polițist.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Localitatea este satul sau orașul. Domiciliul este locul unde locuiești de obicei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un sat sau un oraș se numește...', null, 'localitate', ['județ', 'țară']),
    e('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Iași'], 'Capitala țării noastre este municipiul București.'),
    e('Cine conduce primăria?', null, 'primarul', ['directorul școlii', 'poștașul'], 'Primăria este condusă de primar, ales de locuitori.'),
    e('Cum se numesc oamenii din același sat?', null, 'consăteni', ['concitadini', 'turiști'], 'Consătenii sunt din același sat, concitadinii din același oraș.'),
    // mediu
    e('Orașele alcătuiesc mediul...', null, 'urban', ['rural'], 'Orașele sunt mediul urban, satele sunt mediul rural.'),
    e('Unul sau mai multe sate formează...', null, 'o comună', ['un județ', 'un municipiu'], 'Comuna este formată din unul sau mai multe sate.'),
    e('Locul unde stai doar o vreme, nu de obicei, se numește...', null, 'reședință', ['domiciliu', 'județ'], 'Domiciliul e locul obișnuit; reședința, locul unde stai o vreme.'),
    e('Ce ajută poșta să sorteze scrisorile?', null, 'codul poștal', ['culoarea plicului', 'desenul de pe plic'], 'Codul poștal este un număr scris în adresă.'),
    e('Câte județe are România, pe lângă municipiul București?', null, 41, [14, 27], 'România are patruzeci și unu de județe și municipiul București.'),
    // de gândire
    e('Care este ordinea corectă, de la mare la mic?', null, 'țară, județ, localitate, stradă', ['stradă, județ, țară, localitate', 'localitate, țară, stradă, județ'], 'Țara cuprinde județe, județul cuprinde localități, localitatea cuprinde străzi.'),
    e('Andrei s-a născut în Arad și locuiește în Sibiu. Unde are domiciliul?', null, 'în Sibiu', ['în Arad', 'în ambele'], 'Domiciliul este acolo unde locuiești acum, de obicei.'),
    e('Un necunoscut amabil vrea să te conducă acasă. Ce faci?', null, 'nu plec și cer ajutorul unui polițist', ['îi spun adresa', 'plec cu el'], 'Oricât de amabil ar fi, unui necunoscut nu-i spui adresa și nu pleci cu el.'),
    e('Ce poză e mai bine să NU o pui pe internet?', 'Ce poză e mai bine să nu o pui pe internet?', 'eu, în fața blocului, cu numărul la vedere', ['un desen cu un cal', 'un apus de soare'], 'O poză cu numărul blocului sau numele străzii arată unde locuiești.'),
    e('De ce e bine să-ți știi adresa pe de rost?', null, 'ca să ajung acasă dacă mă rătăcesc', ['ca s-o scriu în jocuri', 'ca s-o spun tuturor'], 'Adresa te ajută să ajungi acasă, cu ajutorul unui adult de încredere.'),
  ];
}
