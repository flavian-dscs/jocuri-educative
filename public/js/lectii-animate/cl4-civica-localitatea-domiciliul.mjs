// Educație civică, clasa a IV-a: Apartenența locală – localitatea și domiciliul. Localitatea (sat, oraș, municipiu),
// comuna, județul, capitala; consătenii și concitadinii; ce are fiecare localitate (primărie, școală, parc); domiciliul
// (locul unde locuim de obicei) și părțile adresei; de ce e bine să-ți știi adresa (te poți rătăci) și cui o spui:
// doar adulților care te pot ajuta, NU necunoscuților și NU pe internet. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-localitatea-domiciliul', titlu: 'Localitatea și domiciliul meu', icon: '🏡', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-localitatea-domiciliul'] };
export const CAPITOLE = ['Pornim', 'Localitatea mea', 'Domiciliul și adresa', 'Adresa, în siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🏘️', 'localitatea', 200, 160, 120), ob('s2', '🏡', 'casa mea', 430, 160, 110)];
const TIPURI = [ob('t1', '🏡', 'sat', 110, 120, 80), ob('t2', '🏞️', 'comună', 250, 120, 80), ob('t3', '🏙️', 'oraș', 390, 120, 80), ob('t4', '🏛️', 'municipiu', 530, 120, 80),
  et('t5', 'Comuna: unul sau mai multe sate.', 312, 270, '#bbf7d0', 20)];
const TREPTE = [
  et('p1', '🇷🇴 Țara: România', 312, 50, '#bfdbfe', 22), et('p2', '🗺️ Județul', 312, 115, '#fde68a', 22), et('p3', '🏙️ Localitatea: sat sau oraș', 312, 180, '#bbf7d0', 22),
  et('p4', '🛣️ Strada și numărul', 312, 245, '#fecaca', 22), et('p5', '🏡 Casa mea', 312, 310, '#e5e7eb', 22),
];
const LOCURI = [ob('l1', '🏫', 'școala', 110, 130, 70), ob('l2', '🏛️', 'primăria', 250, 130, 70), ob('l3', '📚', 'biblioteca', 390, 130, 70), ob('l4', '🌳', 'parcul', 530, 130, 70),
  et('l5', 'consăteni: din același sat', 312, 250, '#fde68a', 19), et('l6', 'concitadini: din același oraș', 312, 310, '#fde68a', 19)];
const PLIC = [ob('pl', '✉️', '', 312, 80, 90)];
const ADRESA = ['Str. Florilor nr. 12', 'Bl. A3, sc. 1, ap. 9', 'Localitatea Valea Mare', '(o adresă inventată)'];
const AJUTA = [ob('a1', '👮', 'polițistul', 130, 140, 90), ob('a2', '👩‍🏫', 'învățătoarea', 312, 140, 90), ob('a3', '👨‍👩‍👧', 'părinții', 494, 140, 90),
  et('a4', 'Lor le pot spune adresa.', 312, 290, '#bbf7d0', 22)];
const NU = [ob('n1', '🧍', 'un necunoscut', 170, 130, 90), ob('n2', '💻', 'internetul', 454, 130, 90),
  { ...et('n3', 'Le spun adresa mea?', 312, 260, '#fecaca', 24), tai: true }, et('n4', 'NU!', 312, 325, '#fecaca', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre locul tău: localitatea în care trăiești și casa ta, adică domiciliul. Sunt primele locuri cărora le aparținem.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu drumul până acasă. Dar n-aș ști să-i explic altcuiva exact unde stau.' },

  // Localitatea mea
  { cap: 1, c: 'B', poza: 'arata', t: 'Asta învățăm azi. Întâi, localitatea: este așezarea în care trăiesc oamenii. Localitățile sunt sate sau orașe. Unul sau mai multe sate formează o comună, iar orașele mai mari și mai importante se numesc municipii.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Localitățile sunt grupate în județe, iar județele formează țara. Capitala țării noastre este municipiul București. Așa ne găsim locul pe hartă: țara, județul, localitatea, strada și casa.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care dintre acestea este cel mai mare?', var: ['județul', 'comuna', 'satul'], corect: 'județul', bine: 'Corect! Un județ cuprinde multe comune și orașe, iar o comună cuprinde unul sau mai multe sate.', rau: 'Satul face parte dintr-o comună, iar comuna face parte dintr-un județ. Județul este cel mai mare.' }, s: { obiecte: cu(TREPTE, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare localitate are un nume și locuri importante pentru toți: școala, primăria, biblioteca, un parc. Oamenii din același sat se numesc consăteni, iar cei din același oraș, concitadini.', s: { obiecte: LOCURI } },
  { c: 'C', poza: 'bucuros', t: 'Deci eu și vecinii mei suntem concitadini. Sau consăteni, dacă stăm la sat!' },
  { c: 'B', q: { text: 'Cum se numesc oamenii care locuiesc în același sat?', var: ['consăteni', 'concitadini', 'colegi'], corect: 'consăteni', bine: 'Bravo! Consătenii sunt din același sat, iar concitadinii, din același oraș.', rau: 'Cei din același sat sunt consăteni. Concitadinii sunt oamenii din același oraș.' }, s: { obiecte: cu(LOCURI, 'l5', { lumina: true }) } },

  // Domiciliul și adresa
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, domiciliul. Domiciliul este locul unde locuiește cineva în mod obișnuit. Ca să-l găsim printre mii de case, îl scriem sub forma unei adrese.', s: { obiecte: PLIC, creta: [] } },
  { c: 'B', poza: 'arata', t: 'O adresă are mai multe părți: strada și numărul casei. La bloc se adaugă blocul, scara și apartamentul. Apoi vin localitatea și județul. Pe tablă ai un exemplu inventat.', s: { obiecte: PLIC, creta: ADRESA, cretaY: 150 } },
  { c: 'B', q: { text: 'Ce NU face parte dintr-o adresă?', rostit: 'Ce nu face parte dintr-o adresă?', var: ['culoarea casei', 'strada', 'numărul casei'], corect: 'culoarea casei', bine: 'Corect! Strada și numărul ajută poștașul să găsească locuința. Culoarea casei nu se scrie în adresă.', rau: 'Strada și numărul sunt părți ale adresei. Culoarea casei nu se scrie în adresă.' } },
  { c: 'C', poza: 'gandeste', t: 'Și copiii au domiciliu, ca adulții?' },
  { c: 'B', poza: 'arata', t: 'Da. Domiciliul unui copil este, de obicei, la părinți sau la adulții care au grijă de el. Adresa de domiciliu a adulților este scrisă în actul lor de identitate.', s: { obiecte: [ob('fam', '👨‍👩‍👧', 'domiciliul copilului: la familie', 312, 150, 120)], creta: [] } },

  // Adresa, în siguranță
  { cap: 3, c: 'B', poza: 'arata', t: 'E bine să-ți știi adresa pe de rost. Dacă te rătăcești, o poți spune unui polițist, doamnei învățătoare sau unui adult de încredere, care te ajută să ajungi acasă.', s: { obiecte: AJUTA } },
  { c: 'B', poza: 'arata', t: 'Dar atenție! Adresa ta nu o spui oricui. Nu o spui unor necunoscuți și nu o scrii pe internet: în jocuri, în comentarii sau în mesaje către oameni pe care nu-i cunoști.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Cineva dintr-un joc online te întreabă unde locuiești. Ce faci?', var: ['nu-i spun și anunț un părinte', 'îi scriu adresa', 'îi trimit o poză cu blocul'], corect: 'nu-i spun și anunț un părinte', bine: 'Bravo! Adresa nu se spune pe internet. Iar un părinte trebuie să afle de o asemenea întrebare.', rau: 'Pe internet nu știi cine e de fapt cel care scrie. Nu-i spui adresa și nici nu trimiți poze, ci anunți un părinte.' } },
  { c: 'B', q: { text: 'Te-ai rătăcit într-un parc mare. Cui îi spui adresa?', var: ['unui polițist', 'unui copil necunoscut', 'nimănui, niciodată'], corect: 'unui polițist', bine: 'Corect! Polițistul te poate ajuta să ajungi acasă, la familie.', rau: 'Când te-ai rătăcit, ceri ajutorul unui polițist sau al unui adult de încredere, de exemplu un vânzător dintr-un magazin. Lor le spui adresa.' }, s: { obiecte: AJUTA } },
  { c: 'C', poza: 'bucuros', t: 'Atunci o învăț pe de rost, dar o spun doar celor care mă pot ajuta!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre locul tău.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Localitatea și domiciliul', randuri: ['Localitatea: satul sau orașul în care trăiesc.', 'Satele formează comune. Localitățile sunt grupate în județe.', 'Domiciliul: locul unde locuiesc de obicei. Îl scriem ca adresă.', 'Îmi știu adresa, dar o spun doar adulților care mă pot ajuta.', 'Nu scriu adresa pe internet și nu o spun necunoscuților.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Localitatea este satul sau orașul. Domiciliul este locul unde locuiești de obicei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o localitate?', null, 'un sat sau un oraș', ['o stradă', 'o țară']),
    e('Unul sau mai multe sate formează...', null, 'o comună', ['un județ', 'o țară'], 'Comuna este formată din unul sau mai multe sate.'),
    e('Cum se numesc oamenii din același oraș?', null, 'concitadini', ['consăteni', 'străini'], 'Concitadinii sunt din același oraș, consătenii din același sat.'),
    e('Domiciliul este...', null, 'locul unde locuiesc de obicei', ['școala mea', 'orașul bunicilor'], 'Domiciliul este locuința în care stai în mod obișnuit.'),
    e('Cui îi poți spune adresa ta?', null, 'unui polițist, dacă m-am rătăcit', ['unui necunoscut din joc', 'tuturor, pe internet'], 'Adresa o spui doar adulților care te pot ajuta.'),
    e('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Iași'], 'Capitala țării noastre este municipiul București.'),
  ];
}
