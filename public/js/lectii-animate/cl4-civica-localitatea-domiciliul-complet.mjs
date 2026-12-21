// Educație civică, clasa a IV-a (varianta Completă): Localitatea și domiciliul, pe larg. Apartenența: mă simt „de-al
// locului”; localitatea (sat, oraș, municipiu), comuna, județul, capitala; primăria și primarul, zilele localității;
// consăteni și concitadini; domiciliul și reședința (unde stau doar o vreme); părțile adresei, de la mic la mare, și codul
// poștal; exersăm: ordonăm o adresă, scriem un plic; capcane: satul nu e același lucru cu comuna, domiciliul nu e tot
// orașul, adresa nu se spune unui necunoscut „drăguț”, pozele pot arăta unde stai; aplicăm: drumul spre casă, numărul de
// telefon al unui părinte, grija pentru localitate; copiii care locuiesc în altă țară. Varianta De bază:
// cl4-civica-localitatea-domiciliul. Întâmplare originală: „Scrisoarea pentru bunica”. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-localitatea-domiciliul-complet', baza: 'cl4-civica-localitatea-domiciliul', titlu: 'Localitatea și domiciliul meu', icon: '🏡', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-localitatea-domiciliul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '✉️', 'scrisoarea', 160, 150, 110), ob('s2', '👵', 'bunica', 460, 150, 110)];
const PLIC_GOL = [ob('pl', '✉️', '', 150, 150, 120), et('pl2', 'Unde ajunge scrisoarea?', 420, 150, '#fde68a', 22)];
const TIPURI = [ob('t1', '🏡', 'sat', 110, 110, 80), ob('t2', '🏞️', 'comună', 250, 110, 80), ob('t3', '🏙️', 'oraș', 390, 110, 80), ob('t4', '🏛️', 'municipiu', 530, 110, 80),
  et('t5', 'Comuna: unul sau mai multe sate.', 312, 240, '#bbf7d0', 20), et('t6', 'Municipiul: un oraș mare și important.', 312, 300, '#bfdbfe', 20)];
const TREPTE = [
  et('p1', '🇷🇴 Țara: România', 312, 50, '#bfdbfe', 22), et('p2', '🗺️ Județul', 312, 115, '#fde68a', 22), et('p3', '🏙️ Localitatea: sat sau oraș', 312, 180, '#bbf7d0', 22),
  et('p4', '🛣️ Strada și numărul', 312, 245, '#fecaca', 22), et('p5', '🏡 Locuința mea', 312, 310, '#e5e7eb', 22),
];
const PRIMARIA = [ob('pr', '🏛️', 'primăria', 160, 140, 110), ob('pm', '🧑‍💼', 'primarul', 330, 140, 90), ob('zi', '🎉', 'zilele localității', 500, 140, 90),
  et('pr2', 'Primarul îl aleg locuitorii, la vot.', 312, 290, '#bbf7d0', 20)];
const APARTIN = [ob('a1', '🏡', 'casa', 110, 130, 80), ob('a2', '🏫', 'școala', 250, 130, 80), ob('a3', '🌳', 'parcul', 390, 130, 80), ob('a4', '👋', 'vecinii', 530, 130, 80),
  et('a5', 'Mă simt „de-al locului”.', 312, 280, '#fde68a', 24)];
const DOM_RES = [
  et('d1', 'DOMICILIUL', 160, 60, '#bbf7d0', 24), et('d2', 'REȘEDINȚA', 464, 60, '#bfdbfe', 24),
  ob('d3', '🏡', 'unde locuiesc de obicei', 160, 170, 100), ob('d4', '🧳', 'unde stau doar o vreme', 464, 170, 100),
];
const ADRESA = ['Str. Florilor nr. 12', 'Bl. A3, sc. 1, ap. 9', 'Valea Mare, cod poștal 123456', '(o adresă inventată)'];
const AMESTEC = [
  et('m1', 'Valea Mare', 160, 70, '#e5e7eb', 22), et('m2', 'ap. 9', 464, 70, '#e5e7eb', 22),
  et('m3', 'Str. Florilor nr. 12', 160, 160, '#e5e7eb', 22), et('m4', 'Bl. A3, sc. 1', 464, 160, '#e5e7eb', 22),
  et('m5', 'Care e ordinea?', 312, 270, '#fde68a', 24),
];
const ORDINE = [
  et('m3', '1. Str. Florilor nr. 12', 312, 60, '#bbf7d0', 22), et('m4', '2. Bl. A3, sc. 1', 312, 125, '#bbf7d0', 22),
  et('m2', '3. ap. 9', 312, 190, '#bbf7d0', 22), et('m1', '4. Valea Mare + județul', 312, 255, '#bbf7d0', 22),
];
const POZA = [ob('cam', '📸', '', 170, 130, 100), ob('ind', '🪧', 'numele străzii', 330, 130, 80), ob('un', '👕', 'sigla școlii', 480, 130, 80),
  et('po', 'O poză poate arăta unde stai.', 312, 280, '#fecaca', 22)];
const DRUM = [ob('dr1', '🏫', 'școala', 90, 120, 80), { k: 'dr2', w: '➜', m: 40, x: 210, y: 120 }, ob('dr3', '🏪', 'magazinul', 320, 120, 80), { k: 'dr4', w: '➜', m: 40, x: 430, y: 120 }, ob('dr5', '🏡', 'acasă', 540, 120, 80),
  et('dr6', 'Știu drumul, adresa și telefonul unui părinte.', 312, 270, '#bbf7d0', 20)];
const GRIJA = [ob('g1', '🗑️', 'gunoiul la coș', 130, 140, 80), ob('g2', '🌱', 'plantez', 312, 140, 80), ob('g3', '🪑', 'păstrez băncile', 494, 140, 80),
  et('g4', 'Localitatea mea e și casa mea.', 312, 280, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre localitatea ta și despre domiciliu. Încep cu o întâmplare despre o scrisoare.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Luca a scris o scrisoare pentru bunica lui, care locuiește în alt oraș. A pus-o în plic și a scris pe el doar atât: Pentru bunica, lângă parc. Apoi a vrut s-o ducă la poștă.', s: { obiecte: PLIC_GOL } },
  { c: 'C', poza: 'gandeste', t: 'Dar poștașul nu știe cine e bunica lui Luca. Și sunt o mulțime de parcuri!' },
  { c: 'B', q: { text: 'Ce îi lipsește plicului lui Luca?', var: ['adresa bunicii', 'un timbru colorat', 'un desen'], corect: 'adresa bunicii', bine: 'Exact! Fără adresă, scrisoarea nu poate ajunge la bunica. Azi vedem din ce e făcută o adresă.', rau: 'Fără adresă, poștașul nu știe unde s-o ducă. Plicului îi lipsește adresa bunicii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, localitatea: așezarea în care trăiesc oamenii. Localitățile sunt sate sau orașe. Unul sau mai multe sate formează o comună. Orașele mari și importante se numesc municipii.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Localitățile sunt grupate în județe, iar județele alcătuiesc țara. Capitala țării noastre este municipiul București. De la mare la mic: țara, județul, localitatea, strada și locuința.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'O comună este formată din...', var: ['unul sau mai multe sate', 'mai multe județe', 'mai multe țări'], corect: 'unul sau mai multe sate', bine: 'Corect! Satele formează comune, iar comunele și orașele fac parte din județe.', rau: 'Comuna e mai mică decât județul. Ea este formată din unul sau mai multe sate.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare localitate are o primărie, condusă de primar. Pe primar îl aleg locuitorii, prin vot. Multe localități au și zilele lor, o sărbătoare cu spectacole, la care se adună toată lumea.', s: { obiecte: PRIMARIA } },
  { c: 'B', poza: 'arata', t: 'Localitatea nu e doar un nume pe hartă. E locul unde ai prieteni, vecini, școala ta, parcul tău. De aceea simți că îi aparții, că ești de-al locului. Oamenii din același sat sunt consăteni, iar cei din același oraș, concitadini.', s: { obiecte: APARTIN } },
  { c: 'B', poza: 'arata', t: 'Acum, domiciliul: locul unde locuiește cineva în mod obișnuit. Dacă stai doar o vreme în alt loc, de exemplu la bunici pe timpul școlii, acela se numește reședință. Domiciliul unui copil este, de obicei, la familia lui.', s: { obiecte: DOM_RES } },
  { c: 'B', q: { text: 'Ioana locuiește cu părinții, dar vara stă o lună la bunici. Unde are domiciliul?', var: ['la părinți', 'la bunici', 'în tabără'], corect: 'la părinți', bine: 'Bravo! Domiciliul e locul unde stai de obicei. La bunici stă doar o vreme.', rau: 'Domiciliul este locul unde locuiești de obicei. Ioana locuiește cu părinții, deci acolo are domiciliul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Domiciliul se scrie ca adresă. Pe tablă ai un exemplu inventat: strada și numărul, apoi blocul, scara și apartamentul, apoi localitatea, codul poștal și județul. Codul poștal este un număr care ajută poșta să sorteze scrisorile.', s: { obiecte: [ob('pl', '✉️', '', 312, 70, 80)], creta: ADRESA, cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Acum încerci tu. Părțile unei adrese s-au amestecat. Pe care o scriem prima?', s: { obiecte: AMESTEC, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Întâi strada și numărul. Apoi blocul și scara, apoi apartamentul. La sfârșit, localitatea și județul.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Pe plic scriem întâi numele persoanei, apoi adresa ei, de la mic la mare. Așa a refăcut și Luca plicul, cu ajutorul mamei, iar scrisoarea a ajuns la bunica.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce scriem pe plic înainte de adresă?', var: ['numele persoanei', 'vârsta ei', 'culoarea casei'], corect: 'numele persoanei', bine: 'Corect! Întâi numele, ca să știe poștașul cui îi dă scrisoarea, apoi adresa.', rau: 'Vârsta și culoarea casei nu se scriu pe plic. Întâi scriem numele persoanei, apoi adresa ei.' } },
  { c: 'B', q: { text: 'Care este ordinea corectă, de la mare la mic?', var: ['țară, județ, localitate, stradă', 'stradă, țară, județ, localitate', 'județ, țară, stradă, localitate'], corect: 'țară, județ, localitate, stradă', bine: 'Bravo! Fiecare parte o cuprinde pe următoarea, ca niște cutii puse una în alta.', rau: 'Țara cuprinde județe, județul cuprinde localități, iar localitatea cuprinde străzi.' }, s: { obiecte: TREPTE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: satul și comuna nu sunt același lucru. O comună poate avea mai multe sate, cu nume diferite. Uneori, un sat are același nume cu comuna din care face parte.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: domiciliul nu este tot orașul. Este locuința exactă, cu stradă și număr. Dacă spui doar numele orașului, nimeni nu știe unde e casa ta.', s: { obiecte: [ob('or', '🏙️', 'orașul', 200, 150, 110), ob('ca', '🏡', 'domiciliul', 430, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: necunoscutul drăguț. Un om pe care nu-l cunoști poate fi foarte amabil și poate spune că vrea să te conducă acasă. Nu-i spui adresa și nu pleci cu el. Ceri ajutorul unui polițist sau intri într-un magazin și vorbești cu un vânzător.', s: { obiecte: [ob('nc', '🧍', 'un necunoscut amabil', 170, 140, 100), ob('po', '👮', 'polițistul', 454, 140, 100), { ...et('t1', 'Te duc eu acasă!', 170, 280, '#fecaca', 20), tai: true }] } },
  { c: 'B', q: { text: 'Un adult necunoscut îți zâmbește și te întreabă pe ce stradă stai. Ce faci?', var: ['nu-i spun și merg la un adult cunoscut', 'îi spun, că pare drăguț', 'îi arăt blocul'], corect: 'nu-i spun și merg la un adult cunoscut', bine: 'Bravo! Un necunoscut nu are nevoie de adresa ta, oricât de amabil ar fi.', rau: 'Chiar dacă pare drăguț, un necunoscut nu trebuie să știe unde locuiești. Nu-i spui și mergi la un adult cunoscut.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: pozele. Pe internet nu scrii adresa, dar nici nu pui poze în care se vede numele străzii, numărul blocului sau sigla școlii. Din ele, cineva necunoscut poate afla unde stai.', s: { obiecte: POZA } },
  { c: 'B', q: { text: 'Care poză NU e bine s-o pui pe internet?', rostit: 'Care poză nu e bine s-o pui pe internet?', var: ['eu, lângă plăcuța cu numele străzii', 'un desen cu o pisică', 'o floare din grădină'], corect: 'eu, lângă plăcuța cu numele străzii', bine: 'Corect! Plăcuța arată unde locuiești. Asemenea poze le păstrezi doar pentru familie.', rau: 'Un desen sau o floare nu arată unde stai. Poza lângă plăcuța cu numele străzii, însă, spune tuturor unde locuiești.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Învață pe de rost adresa și numărul de telefon al unui părinte. Plimbă-te cu familia pe drumul de la școală spre casă și observă repere: un magazin, o farmacie, un parc.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'gandeste', t: 'Eu locuiesc la bloc. Trebuie să țin minte și scara, și apartamentul?' },
  { c: 'B', poza: 'arata', t: 'Da, toate. Dacă locuiești în altă țară, cu familia, adresa are aceleași părți: strada, numărul, localitatea și codul poștal, doar că sunt scrise în limba acelei țări. Și acolo o spui doar adulților care te pot ajuta.' },
  { c: 'B', q: { text: 'Te-ai rătăcit în piață. Ce informații îi spui polițistului?', var: ['numele, adresa și telefonul părintelui', 'doar ce culoare are blocul', 'nimic, plâng'], corect: 'numele, adresa și telefonul părintelui', bine: 'Perfect! Cu ele, polițistul îți poate găsi familia repede.', rau: 'Culoarea blocului nu ajunge. Polițistului îi spui numele tău, adresa și telefonul unui părinte, ca să te ajute.' } },
  { c: 'B', poza: 'arata', t: 'Să aparții unei localități înseamnă și să ai grijă de ea: arunci gunoiul la coș, nu strici băncile din parc, participi cu clasa la o plantare de copaci. Localitatea e un fel de casă mare, a tuturor.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Care faptă arată grijă față de localitatea ta?', var: ['plantez un copac cu clasa', 'scriu pe gardul parcului', 'arunc ambalajul pe jos'], corect: 'plantez un copac cu clasa', bine: 'Bravo! Așa localitatea devine mai frumoasă pentru toți.', rau: 'Să scrii pe garduri sau să arunci gunoaie strică localitatea tuturor. Grija înseamnă, de exemplu, să plantezi un copac.' } },
  { c: 'C', poza: 'bucuros', t: 'Diseară îi spun mamei adresa pe de rost, să vadă dacă o știu!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre localitate și domiciliu.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Localitatea și domiciliul', randuri: ['Localitatea: sat sau oraș. Satele formează comune.', 'Localitățile sunt grupate în județe, iar județele formează țara.', 'Domiciliul: unde locuiesc de obicei. Reședința: unde stau doar o vreme.', 'Adresa: stradă, număr, bloc, apartament, localitate, cod poștal, județ.', 'Îmi știu adresa, dar o spun doar adulților care mă pot ajuta, nu pe internet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Localitatea este satul sau orașul. Domiciliul este locul unde locuiești de obicei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un sat sau un oraș se numește...', null, 'localitate', ['județ', 'țară']),
    b('Cine conduce primăria?', null, 'primarul', ['directorul școlii', 'poștașul'], 'Primăria este condusă de primar, ales de locuitori.'),
    b('Cum se numesc oamenii din același sat?', null, 'consăteni', ['concitadini', 'turiști'], 'Consătenii sunt din același sat, concitadinii din același oraș.'),
    // mediu
    e('Locul unde stai doar o vreme, nu de obicei, se numește...', null, 'reședință', ['domiciliu', 'județ'], 'Domiciliul e locul obișnuit; reședința, locul unde stai o vreme.'),
    e('Ce ajută poșta să sorteze scrisorile?', null, 'codul poștal', ['culoarea plicului', 'desenul de pe plic'], 'Codul poștal este un număr scris în adresă.'),
    e('Care este ordinea corectă, de la mare la mic?', null, 'județ, localitate, stradă', ['stradă, județ, localitate', 'localitate, județ, stradă'], 'Județul cuprinde localități, iar localitatea cuprinde străzi.'),
    // de gândire
    e('Un necunoscut amabil vrea să te conducă acasă. Ce faci?', null, 'nu plec și cer ajutorul unui polițist', ['îi spun adresa', 'plec cu el'], 'Oricât de amabil ar fi, unui necunoscut nu-i spui adresa și nu pleci cu el.'),
    e('Ce poză e mai bine să NU o pui pe internet?', 'Ce poză e mai bine să nu o pui pe internet?', 'eu, în fața blocului, cu numărul la vedere', ['un desen cu un cal', 'un apus de soare'], 'O poză cu numărul blocului sau numele străzii arată unde locuiești.'),
  ];
}
