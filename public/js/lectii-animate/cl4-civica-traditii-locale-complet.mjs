// Educație civică, clasa a IV-a (varianta Completă): Tradiții locale, pe larg. Tradiția (obicei transmis din generație în
// generație) și moda; tradițiile locale: portul popular și ia, meșteșugurile (ceramica de Horezu, ouăle încondeiate din
// Bucovina, porțile sculptate din Maramureș), hora, mâncărurile, obiceiurile de peste an (colindul, capra, Mărțișorul,
// sărbătoarea satului); rolul lor: ne leagă de comunitate; exersăm: sortăm tradiție / nu e tradiție; capcane: tradițiile nu
// sunt „demodate”, nu sunt doar la sat, nicio tradiție nu e „mai bună”, nu le batjocorim; aplicăm: interviul cu bunicii,
// albumul tradițiilor clasei, copiii care locuiesc în altă țară. Întâmplare originală: „Atelierul de la muzeu”, de Bali.
// Varianta De bază: cl4-civica-traditii-locale. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-traditii-locale-complet', baza: 'cl4-civica-traditii-locale', titlu: 'Tradiții locale', icon: '🧺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-traditii-locale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MUZEU = [ob('m1', '🏛️', 'muzeul', 130, 140, 110), ob('m2', '👴', 'meșterul olar', 312, 140, 100), ob('m3', '🏺', 'oala de lut', 494, 140, 90)];
const GENERATII = [ob('g1', '👴', 'bunicul', 120, 130, 100), { k: 'g2', w: '➜', m: 44, x: 216, y: 130 }, ob('g3', '👨', 'tata', 312, 130, 100), { k: 'g4', w: '➜', m: 44, x: 408, y: 130 }, ob('g5', '🧒', 'copilul', 504, 130, 100),
  et('g6', 'Tradiția trece din generație în generație.', 312, 280, '#fde68a', 20)];
const MODA = [et('t1', 'TRADIȚIA', 160, 60, '#bbf7d0', 24), et('t2', 'MODA', 464, 60, '#bfdbfe', 24),
  ob('t3', '🧶', 'păstrată de zeci de ani', 160, 170, 90), ob('t4', '👟', 'vine și trece repede', 464, 170, 90)];
const LOCALE = [ob('l1', '👚', 'ia și portul', 110, 120, 80), ob('l2', '🏺', 'meșteșuguri', 250, 120, 80), ob('l3', '🎻', 'cântece, hora', 390, 120, 80), ob('l4', '🥘', 'mâncăruri', 530, 120, 80),
  et('l5', 'Fiecare zonă le are pe ale ei.', 312, 270, '#bbf7d0', 22)];
const ZONE = [
  et('z1', '🏺 Horezu: ceramica pictată', 312, 70, '#fde68a', 21), et('z2', '🥚 Bucovina: ouăle încondeiate', 312, 145, '#bbf7d0', 21),
  et('z3', '🚪 Maramureș: porțile de lemn sculptat', 312, 220, '#bfdbfe', 21), et('z4', 'Și localitatea ta are tradițiile ei!', 312, 300, '#fecaca', 21),
];
const AN = [ob('a1', '❄️', 'iarna: colindul, capra', 130, 120, 80), ob('a2', '🌸', 'primăvara: Mărțișorul', 312, 120, 80), ob('a3', '☀️', 'vara: sărbătoarea satului', 494, 120, 80),
  et('a4', 'Obiceiuri de peste an', 312, 270, '#fde68a', 22)];
const SORT = [
  et('f1', 'hora la sărbătoarea satului', 312, 60, '#e5e7eb', 20), et('f2', 'un joc nou pe calculator', 312, 120, '#e5e7eb', 20),
  et('f3', 'colindul din seara de Ajun', 312, 180, '#e5e7eb', 20), et('f4', 'o geacă la modă anul acesta', 312, 240, '#e5e7eb', 20),
  et('f5', 'ia cusută de bunica', 312, 300, '#e5e7eb', 20),
];
const SORTAT = cu(cu(SORT, ['f1', 'f3', 'f5'], { bg: '#bbf7d0' }), ['f2', 'f4'], { bg: '#fecaca' });
const ORAS = [ob('o1', '🏙️', 'zilele orașului', 130, 140, 90), ob('o2', '🎪', 'târgul de meșteșuguri', 312, 140, 90), ob('o3', '🎭', 'festivalul de folclor', 494, 140, 90),
  et('o4', 'Și orașele au tradiții!', 312, 280, '#bbf7d0', 22)];
const INTERVIU = ['Ce obiceiuri aveați când erați mici?', 'Ce cântec sau joc știți de atunci?', 'Ce meșteșug ați învățat?'];
const ALBUM = [ob('al', '📒', 'albumul tradițiilor clasei', 312, 120, 110), ob('al1', '🖍️', '', 150, 250, 60), ob('al2', '📷', '', 312, 250, 60), ob('al3', '✍️', '', 474, 250, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre tradițiile locale. Încep cu o vizită la muzeu.', s: { obiecte: [ob('s', '🧺', '', 312, 160, 140)] } },
  { c: 'B', poza: 'arata', t: 'Clasa Ilincăi a vizitat muzeul orașului. Acolo, un meșter olar învârtea roata și dintr-un bulgăre de lut a făcut, în câteva minute, o oală. Le-a spus copiilor că a învățat meseria de la tatăl lui, iar tatăl, de la bunicul.', s: { obiecte: MUZEU } },
  { c: 'C', poza: 'gandeste', t: 'Atunci oala aceea are în ea munca a trei generații!' },
  { c: 'B', poza: 'bucuros', t: 'Frumos spus! Asta este o tradiție: ceva ce se învață de la cei dinaintea noastră și se duce mai departe.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O tradiție este un obicei păstrat și transmis din generație în generație. O generație înseamnă oamenii de aceeași vârstă: bunicii sunt o generație, părinții alta, copiii alta.', s: { obiecte: GENERATII } },
  { c: 'B', poza: 'arata', t: 'Tradiția nu e același lucru cu moda. Moda vine și trece repede: un fel de pantofi, un joc nou. Tradiția rămâne zeci și sute de ani, pentru că oamenii o prețuiesc.', s: { obiecte: MODA } },
  { c: 'B', q: { text: 'Prin ce se deosebește tradiția de modă?', var: ['tradiția se păstrează mulți ani', 'tradiția ține o lună', 'nu se deosebesc'], corect: 'tradiția se păstrează mulți ani', bine: 'Corect! Moda trece repede, tradiția se păstrează și se transmite.', rau: 'Moda vine și trece repede. Tradiția se păstrează mulți ani și trece de la o generație la alta.' } },
  { c: 'B', poza: 'arata', t: 'Tradițiile locale sunt ale unei localități sau ale unei zone. Le vedem în portul popular, cu ia cusută de mână, în meșteșuguri, în cântece și dansuri, ca hora, și în mâncărurile pregătite la sărbători.', s: { obiecte: LOCALE } },
  { c: 'B', poza: 'arata', t: 'Câteva exemple: la Horezu se face ceramică pictată de mână. În Bucovina se încondeiază ouă cu modele fine. În Maramureș, meșterii sculptează porți mari de lemn. Și localitatea ta are tradițiile ei.', s: { obiecte: ZONE } },
  { c: 'B', poza: 'arata', t: 'Există și obiceiuri de peste an. Iarna se merge cu colindul și cu capra. Primăvara dăruim Mărțișorul. Vara, multe sate au sărbătoarea lor, cu horă, muzică și târg.', s: { obiecte: AN } },
  { c: 'B', q: { text: 'Pentru ce este cunoscută zona Maramureșului?', var: ['porțile de lemn sculptat', 'ceramica pictată de la Horezu', 'plajele de la mare'], corect: 'porțile de lemn sculptat', bine: 'Bravo! Porțile maramureșene sunt sculptate de mână, cu multă migală.', rau: 'Ceramica pictată este de la Horezu. Maramureșul este cunoscut pentru porțile mari de lemn sculptat.' }, s: { obiecte: ZONE } },
  { c: 'B', poza: 'arata', t: 'De ce sunt importante tradițiile? Ne arată de unde venim, ne fac să ne simțim acasă și îi adună pe oameni. La horă sau la colind, vecinii se întâlnesc, se bucură împreună și se simt o comunitate.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci lucruri. Spune-mi care sunt tradiții și care nu.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Hora, colindul și ia sunt tradiții. Jocul nou și geaca la modă nu sunt.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Jocul și geaca sunt lucruri noi, poate la modă. Hora, colindul și ia se păstrează de multe generații.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Care dintre acestea este o tradiție?', var: ['ia cusută de mână', 'o geacă cumpărată anul acesta', 'un telefon nou'], corect: 'ia cusută de mână', bine: 'Corect! Ia este parte din portul popular, păstrat din generație în generație.', rau: 'Geaca și telefonul sunt lucruri noi. Ia cusută de mână face parte din portul popular tradițional.' } },
  { c: 'B', q: { text: 'Ce obicei ține de iarnă?', var: ['mersul cu capra', 'dăruitul Mărțișorului', 'culesul viei'], corect: 'mersul cu capra', bine: 'Bravo! Capra, cu masca ei împodobită, umblă iarna, pe la sărbători.', rau: 'Mărțișorul este de primăvară, iar culesul viei, de toamnă. Capra umblă iarna, pe la sărbători.' }, s: { obiecte: AN } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că tradițiile sunt demodate. Unele lucruri vechi sunt foarte prețuite azi. Iile sunt purtate cu drag, iar ceramica tradițională e cumpărată chiar și de oameni din alte țări.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că tradițiile sunt doar la sat. Și orașele au tradițiile lor: zilele orașului, târguri de meșteșuguri, festivaluri de folclor.', s: { obiecte: ORAS } },
  { c: 'B', q: { text: 'Tradițiile există...', var: ['și la sat, și la oraș', 'doar la sat', 'doar în muzee'], corect: 'și la sat, și la oraș', bine: 'Corect! Orașele au și ele sărbători și obiceiuri păstrate de mulți ani.', rau: 'Tradițiile nu sunt doar la sat sau în muzee. Orașele au și ele zilele lor, târguri și festivaluri.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că tradiția ta e mai bună decât a altora. În țara noastră trăiesc și maghiari, romi, germani, ucraineni, turci și oameni din multe alte comunități. Fiecare are obiceiuri frumoase. Nicio tradiție nu e mai bună decât alta.' },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă un obicei al altcuiva mi se pare ciudat? Pot să râd puțin?' },
  { c: 'B', poza: 'arata', t: 'Pentru cine îl ține, obiceiul acela e drag, ca pentru tine colindul. Dacă ți se pare ciudat, întrebi: Ce înseamnă? Cum se face? Așa afli ceva nou, fără să rănești pe nimeni.', s: { obiecte: [{ ...et('r1', 'Ce ciudat! Ha-ha!', 312, 110, '#fecaca', 26), tai: true }, et('r2', 'Ce înseamnă? Cum se face?', 312, 240, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Un coleg dansează un dans tradițional pe care nu-l știi. Ce faci?', var: ['îl rog să mă învețe', 'râd de el', 'spun că dansul meu e mai bun'], corect: 'îl rog să mă învețe', bine: 'Foarte frumos! Înveți ceva nou, iar colegul se simte prețuit.', rau: 'Să râzi sau să te lauzi îl rănește. Îl rogi să te învețe și ai un dans nou.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Fă un mic interviu cu bunicii sau cu un vecin mai în vârstă. Iată câteva întrebări.', s: { obiecte: [ob('iv', '🎤', '', 312, 70, 80)], creta: INTERVIU, cretaY: 140 } },
  { c: 'C', poza: 'bucuros', t: 'Bunicul meu știe să cioplească lingurițe din lemn. Îl rog să-mi arate și mie!' },
  { c: 'B', poza: 'arata', t: 'Ce idee bună! Apoi, toată clasa poate face un album al tradițiilor locale: desene, fotografii, rețete, cântece. Fiecare aduce o pagină de acasă.', s: { obiecte: ALBUM, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă locuiești în altă țară, poți aduce în album și tradițiile familiei, și pe cele ale locului unde trăiești acum. Ai două comori, nu una. La fel, un coleg venit din altă țară ne poate arăta tradițiile lui.' },
  { c: 'B', q: { text: 'Cum ajuți o tradiție să nu se piardă?', var: ['o învăț și o arăt altora', 'o uit, că e veche', 'o păstrez doar pentru mine'], corect: 'o învăț și o arăt altora', bine: 'Bravo! Tradiția trăiește cât timp cineva o duce mai departe.', rau: 'O tradiție se pierde dacă nimeni n-o mai face. O înveți și o arăți altora.' } },
  { c: 'B', q: { text: 'Ce poate aduce în albumul clasei un copil care locuiește în altă țară?', var: ['tradițiile familiei și ale locului unde trăiește', 'nimic, nu are tradiții', 'doar o poză cu el'], corect: 'tradițiile familiei și ale locului unde trăiește', bine: 'Corect! El are de împărțit cu noi tradiții din două locuri.', rau: 'Orice copil are tradiții. Cel care trăiește în altă țară le poate aduce pe ale familiei și pe ale locului unde trăiește.' } },
  { c: 'B', poza: 'bucuros', t: 'Data viitoare când vezi un meșter, o horă sau o ie, gândește-te la oala de lut de la muzeu: în ea e munca multor generații, iar tu poți fi următoarea.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre tradițiile locale.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tradițiile locale', randuri: ['Tradiția: obicei transmis din generație în generație. Moda trece repede.', 'Tradițiile locale: portul, meșteșugurile, cântecele, hora, mâncărurile.', 'Fiecare zonă are tradițiile ei, și la sat, și la oraș.', 'Tradițiile ne leagă de comunitate și ne arată de unde venim.', 'Le păstrăm și le respectăm pe ale altora.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tradiția este un obicei transmis din generație în generație. Fiecare zonă are tradițiile ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O tradiție se transmite...', null, 'din generație în generație', ['doar într-o zi', 'doar la televizor']),
    b('Care este un dans tradițional?', null, 'hora', ['un joc video', 'înotul'], 'Hora este dansul tradițional în care oamenii se prind de mâini.'),
    b('Ce dăruim la începutul primăverii?', null, 'Mărțișorul', ['colacul de Crăciun', 'ouă de ciocolată'], 'Mărțișorul se dăruiește la începutul primăverii.'),
    // mediu
    e('Unde se încondeiază ouă cu modele fine?', null, 'în Bucovina', ['la mare', 'în Delta Dunării'], 'Ouăle încondeiate din Bucovina sunt foarte cunoscute.'),
    e('Prin ce se deosebește moda de tradiție?', null, 'moda trece repede', ['moda e mai veche', 'nu se deosebesc'], 'Tradiția se păstrează mulți ani, moda vine și trece.'),
    e('Care dintre acestea este o tradiție a orașelor?', null, 'zilele orașului', ['un magazin nou', 'o mașină nouă'], 'Orașele au și ele sărbătorile lor, păstrate de mulți ani.'),
    // de gândire
    e('Un obicei al unui coleg ți se pare ciudat. Ce faci?', null, 'întreb ce înseamnă', ['râd de el', 'îl imit ca să râdă alții'], 'Pentru cine îl ține, obiceiul e drag. Întrebi și afli ceva nou.'),
    e('O tradiție se pierde atunci când...', null, 'nimeni n-o mai duce mai departe', ['o învață copiii', 'o arătăm la școală'], 'Tradiția trăiește cât timp cineva o duce mai departe.'),
  ];
}
