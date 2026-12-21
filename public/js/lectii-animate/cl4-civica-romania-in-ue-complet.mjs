// Educație civică, clasa a IV-a (varianta Completă): România, membră a Uniunii Europene, pe larg. Europa, continentul cu
// multe țări; cum a început Uniunea (după al Doilea Război Mondial, din dorința de pace; cele șase țări de la început:
// Franța, Germania, Italia, Belgia, Țările de Jos, Luxemburg); Bruxelles, Parlamentul European; 27 de țări membre, fiecare cu
// limba, drapelul și tradițiile ei; România membră din 1 ianuarie 2007 (cu Bulgaria); cetățenia europeană; ce înseamnă
// pentru noi; exersăm: vecinii României din Uniune (Ungaria, Bulgaria); capcane: Europa nu e același lucru cu Uniunea
// (Elveția, Norvegia, Serbia), țara nu-și pierde limba și drapelul, în România plătim în lei, Uniunea nu e o țară;
// aplicăm: unde vedem Uniunea în jurul nostru (plăcuța de înmatriculare, clădiri construite cu bani europeni).
// Întâmplare originală: „Stelele de pe plăcuța mașinii”, de Bali. Varianta De bază: cl4-civica-romania-in-ue.
// Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-romania-in-ue-complet', baza: 'cl4-civica-romania-in-ue', titlu: 'România, membră a Uniunii Europene', icon: '🇪🇺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-romania-in-ue'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const cerc = (cx, cy, R, r) => Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<polygon points="${stea(cx + R * Math.sin(a), cy - R * Math.cos(a), r)}" fill="#ffcc00"/>`; }).join('');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${cerc(75, 50, 33, 6.5)}`, 150, 100);
const RO = svg('<rect width="50" height="100" fill="#002b7f"/><rect x="50" width="50" height="100" fill="#fcd116"/><rect x="100" width="50" height="100" fill="#ce1126"/>', 150, 100);
// plăcuța de înmatriculare: banda albastră cu stelele și literele RO, apoi un număr inventat
const PLACUTA = svg(`<rect x="1" y="1" width="298" height="68" rx="8" fill="#ffffff" stroke="#111" stroke-width="3"/><rect x="3" y="3" width="44" height="64" rx="6" fill="#003399"/>${cerc(25, 24, 13, 3)}<text x="25" y="60" font-size="16" font-family="Arial" font-weight="700" fill="#ffffff" text-anchor="middle">RO</text><text x="172" y="49" font-size="34" font-family="Arial" font-weight="700" fill="#111" text-anchor="middle">B 00 ABC</text>`, 300, 70);
const steag = (k, img, x, y, m = 150, l) => ({ k, img, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });
const placuta = (x, y, m = 300) => ({ k: 'pl', img: PLACUTA, x, y, m, h: Math.round((m * 70) / 300) });

const START = [ob('car', '🚗', 'mașina familiei', 170, 140, 110), placuta(430, 140, 280)];
const UNIUNE = [steag('ue', UE, 150, 120, 160), et('u1', 'țări din Europa', 440, 70, '#bfdbfe', 21), et('u2', 'care lucrează împreună', 440, 130, '#bfdbfe', 21), et('u3', 'pentru pace și o viață mai bună', 440, 190, '#bfdbfe', 19),
  et('u4', '27 de țări membre', 312, 290, '#fde68a', 24)];
const INCEPUT = [ob('pa', '🕊️', 'pace după război', 130, 120, 90),
  et('i1', 'La început, șase țări:', 420, 50, '#fde68a', 20), et('i2', 'Franța, Germania, Italia,', 420, 105, '#ffffff', 19), et('i3', 'Belgia, Țările de Jos, Luxemburg', 420, 155, '#ffffff', 19),
  et('i4', 'Apoi au venit tot mai multe țări.', 312, 260, '#bbf7d0', 21)];
const BRUX = [ob('br', '🏛️', 'Bruxelles, Belgia', 170, 140, 110), ob('pe', '🗳️', 'Parlamentul European', 454, 140, 100),
  et('b1', 'Cetățenii aleg Parlamentul European.', 312, 290, '#bfdbfe', 20)];
const INTRARE = [steag('ro', RO, 170, 130, 150), { k: 's', w: '➜', m: 44, x: 312, y: 130 }, steag('ue', UE, 454, 130, 150), et('i1', '1 ianuarie 2007, cu Bulgaria', 312, 270, '#fde68a', 26)];
const NOI = [ob('n1', '🚌', 'călătorim ușor', 110, 120, 80), ob('n2', '🎓', 'învățăm', 250, 120, 80), ob('n3', '🛣️', 'drumuri, școli', 390, 120, 80), ob('n4', '🕊️', 'pace', 530, 120, 80),
  et('n5', 'Românii sunt și cetățeni europeni.', 312, 270, '#bbf7d0', 22)];
const VECINI = [
  et('v1', '🇭🇺 Ungaria', 160, 60, '#e5e7eb', 22), et('v2', '🇺🇦 Ucraina', 464, 60, '#e5e7eb', 22),
  et('v3', '🇲🇩 Republica Moldova', 160, 140, '#e5e7eb', 22), et('v4', '🇧🇬 Bulgaria', 464, 140, '#e5e7eb', 22),
  et('v5', '🇷🇸 Serbia', 312, 220, '#e5e7eb', 22), et('v6', 'Care vecini sunt în Uniune?', 312, 310, '#fde68a', 22),
];
const VECINI_OK = [...cu(cu(VECINI, ['v1', 'v4'], { bg: '#bbf7d0' }), ['v2', 'v3', 'v5'], { bg: '#fecaca' }).filter((o) => o.k !== 'v6'), et('v7', 'În Uniune: Ungaria și Bulgaria', 312, 310, '#bbf7d0', 22)];
const EUROPA = [ob('eu', '🌍', 'Europa: continentul', 170, 140, 110), steag('ue', UE, 454, 140, 140, 'Uniunea: o parte din țări'),
  et('eu1', 'Elveția, Norvegia, Serbia: în Europa, dar nu în Uniune', 312, 300, '#fde68a', 17)];
const DOUA = [steag('ro', RO, 200, 140, 150, 'drapelul României'), steag('ue', UE, 424, 140, 150, 'drapelul Uniunii'), et('d1', 'Flutură unul lângă altul.', 312, 290, '#bbf7d0', 22)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din Uniune', 170, 140, 100), ob('b2', '🪙', 'leul: în România', 454, 140, 100)];
const ARATA = [placuta(170, 110, 260), ob('a2', '🏫', 'școală renovată cu bani europeni', 470, 110, 90), steag('a3', UE, 312, 260, 120, 'pe clădirile publice')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre România și Uniunea Europeană. Încep cu o întrebare pusă de Sara, în parcare.', s: { obiecte: [steag('ue0', UE, 312, 160, 200)] } },
  { c: 'B', poza: 'arata', t: 'Sara s-a uitat la plăcuța cu numărul mașinii familiei. În stânga avea o bandă albastră, cu un cerc de stele aurii și literele R și O. Sara a întrebat: De ce are mașina noastră stele?', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'R și O vin de la România, cred. Dar stelele?' },
  { c: 'B', poza: 'arata', t: 'Ai ghicit literele! Stelele ne duc la Uniunea Europeană. Să aflăm ce este.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Europa este continentul pe care trăim, cu multe țări. Uniunea Europeană este o uniune de țări din Europa care au hotărât să lucreze împreună, pentru pace, prietenie și o viață mai bună. Acum are douăzeci și șapte de țări membre.', s: { obiecte: UNIUNE } },
  { c: 'B', poza: 'arata', t: 'Totul a pornit după al Doilea Război Mondial. Oamenii voiau ca în Europa să fie pace. La început, șase țări au început să lucreze împreună: Franța, Germania, Italia, Belgia, Țările de Jos și Luxemburg. Apoi au venit tot mai multe.', s: { obiecte: INCEPUT } },
  { c: 'C', poza: 'gandeste', t: 'Deci Uniunea s-a născut din dorința de pace. Ca atunci când doi colegi certați hotărăsc să lucreze la același proiect.' },
  { c: 'B', q: { text: 'De ce au început țările Europei să lucreze împreună?', var: ['ca să fie pace', 'ca să aibă aceeași limbă', 'ca să facă o singură țară'], corect: 'ca să fie pace', bine: 'Corect! Pacea a fost primul gând al celor care au pornit Uniunea.', rau: 'Țările nu au vrut o singură limbă sau o singură țară. Au vrut, înainte de toate, pace.' } },
  { c: 'B', poza: 'arata', t: 'Multe instituții ale Uniunii se află la Bruxelles, în Belgia. Cetățenii din toate țările membre, deci și din România, aleg prin vot Parlamentul European, care hotărăște, împreună cu guvernele țărilor, legile Uniunii.', s: { obiecte: BRUX } },
  { c: 'B', poza: 'arata', t: 'România a devenit membră a Uniunii pe întâi ianuarie două mii șapte, în aceeași zi cu Bulgaria. De atunci, cetățenii români sunt și cetățeni europeni.', s: { obiecte: INTRARE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat pe 1 ianuarie 2007?', rostit: 'Ce s-a întâmplat pe întâi ianuarie două mii șapte?', var: ['România a intrat în Uniunea Europeană', 'Marea Unire', 'Unirea Principatelor'], corect: 'România a intrat în Uniunea Europeană', bine: 'Bravo! Și Bulgaria a intrat în aceeași zi.', rau: 'Marea Unire și Unirea Principatelor sunt mult mai vechi. Pe întâi ianuarie două mii șapte, România a intrat în Uniunea Europeană.' } },
  { c: 'B', poza: 'arata', t: 'Ce înseamnă să fii cetățean european? Poți călători, învăța și lucra mai ușor în celelalte țări ale Uniunii. Iar Uniunea ajută cu bani la construirea unor drumuri, școli și spitale.', s: { obiecte: NOI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cei cinci vecini ai României. Care dintre ei sunt în Uniunea Europeană?', s: { obiecte: VECINI } },
  { c: 'C', poza: 'gandeste', t: 'Bulgaria, sigur, a intrat odată cu noi. Și Ungaria, cred.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Ungaria și Bulgaria sunt membre. Ucraina, Republica Moldova și Serbia nu sunt, deocamdată, în Uniune, dar sunt vecinii și prietenii noștri.', s: { obiecte: VECINI_OK } },
  { c: 'B', q: { text: 'Care vecin al României este în Uniunea Europeană?', var: ['Ungaria', 'Serbia', 'Ucraina'], corect: 'Ungaria', bine: 'Bravo! Ungaria și Bulgaria sunt vecinii noștri din Uniune.', rau: 'Serbia și Ucraina nu sunt membre ale Uniunii. Ungaria este.' }, s: { obiecte: VECINI_OK } },
  { c: 'B', q: { text: 'Unde se află multe instituții ale Uniunii Europene?', var: ['la Bruxelles', 'la București', 'la Sofia'], corect: 'la Bruxelles', bine: 'Corect! Bruxelles este capitala Belgiei.', rau: 'București și Sofia sunt capitale ale unor țări membre. Multe instituții ale Uniunii sunt la Bruxelles.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că Europa și Uniunea Europeană sunt același lucru. Europa este continentul. Uniunea cuprinde doar o parte din țările lui. Elveția, Norvegia sau Serbia sunt în Europa, dar nu sunt în Uniune.', s: { obiecte: EUROPA } },
  { c: 'B', q: { text: 'Elveția este în Europa. Este și în Uniunea Europeană?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Nu toate țările Europei sunt în Uniune. Elveția nu este membră.', rau: 'Să fii în Europa nu înseamnă să fii în Uniune. Elveția nu este membră a Uniunii Europene.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că o țară care intră în Uniune își pierde limba sau drapelul. Nu! România vorbește tot româna și are tot tricolorul. Pe clădiri, drapelul României stă alături de cel al Uniunii.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: moneda. Multe țări din Uniune plătesc în euro, dar România folosește încă leul. Și a patra: Uniunea nu e o țară mare, ci o echipă de țări, fiecare cu conducătorii ei.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Cu ce bani plătești la magazin, în România?', var: ['cu lei', 'cu euro', 'cu dolari'], corect: 'cu lei', bine: 'Bravo! Moneda României este leul.', rau: 'Euro se folosește în alte țări din Uniune. În România plătim cu lei.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci Uniunea e ca o echipă în care fiecare jucător își păstrează numele și tricoul!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună comparație! Și deviza Uniunii spune la fel: Unită în diversitate. Adică împreună, deși suntem diferiți.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Uniunea se vede și în jurul nostru: pe plăcuțele mașinilor, pe clădirile publice, unde flutură drapelul ei, și pe panourile de la școlile sau drumurile făcute cu bani europeni.', s: { obiecte: ARATA } },
  { c: 'B', q: { text: 'Ce înseamnă stelele de pe plăcuța mașinii Sarei?', var: ['că România e în Uniunea Europeană', 'că mașina e nouă', 'că mașina e foarte rapidă'], corect: 'că România e în Uniunea Europeană', bine: 'Corect! Acum Sara știe de ce are mașina ei stele.', rau: 'Stelele nu arată cât de nouă sau de rapidă e mașina. Ele arată că România face parte din Uniunea Europeană.' }, s: { obiecte: [placuta(312, 150, 400)] } },
  { c: 'B', poza: 'arata', t: 'Clasa ta poate face un proiect european: alegeți câteva țări din Uniune și aflați capitala, limba, drapelul și o tradiție a fiecăreia. Poate chiar corespondați cu o clasă dintr-o altă țară.' },
  { c: 'B', q: { text: 'Un copil din Italia vrea să-ți fie prieten de corespondență. Ce aflați unul despre altul?', var: ['limba, tradițiile și școala celuilalt', 'nimic, suntem prea diferiți', 'doar cine e mai bun'], corect: 'limba, tradițiile și școala celuilalt', bine: 'Bravo! Așa se construiește prietenia între țări, de la copii.', rau: 'Diferențele nu ne despart. Aflați unul de la altul despre limbă, tradiții și școală.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș alege Grecia! Acolo merg vara la mare.' },
  { c: 'B', poza: 'bucuros', t: 'Alegere bună! Grecia este și ea membră a Uniunii. Află care este capitala ei, ce limbă se vorbește acolo și ce drapel are. Apoi prezintă-le colegilor.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre România și Uniunea Europeană.', s: { obiecte: [], card: { titlu: '⭐ România în Uniunea Europeană', randuri: ['Uniunea Europeană: țări din Europa care lucrează împreună, pentru pace.', 'A început cu șase țări. Acum are 27.', 'România este membră din 1 ianuarie 2007, cu Bulgaria.', 'Fiecare țară își păstrează limba, drapelul și tradițiile.', 'Europa e continentul; nu toate țările ei sunt în Uniune.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uniunea Europeană este o uniune de țări din Europa. România este membră din două mii șapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce an a intrat România în Uniunea Europeană?', null, 2007, [1918, 2017]),
    b('Uniunea Europeană este...', null, 'o uniune de țări', ['o singură țară', 'un oraș'], 'Uniunea este o echipă de țări din Europa.'),
    b('Care monedă se folosește în România?', null, 'leul', ['euro', 'dolarul'], 'Multe țări din Uniune folosesc euro, dar România folosește leul.'),
    // mediu
    e('Câte țări au pornit Uniunea, la început?', null, 'șase', ['douăzeci și șapte', 'două'], 'La început au fost șase țări: Franța, Germania, Italia, Belgia, Țările de Jos, Luxemburg.'),
    e('Care vecin al României este în Uniunea Europeană?', null, 'Bulgaria', ['Serbia', 'Republica Moldova'], 'Vecinii din Uniune: Ungaria și Bulgaria.'),
    e('Pe cine aleg cetățenii europeni prin vot?', null, 'Parlamentul European', ['regele Europei', 'directorul școlii'], 'Cetățenii din toate țările membre aleg Parlamentul European.'),
    // de gândire
    e('Norvegia este în Europa. Este și membră a Uniunii?', null, 'nu', ['da'], 'Nu toate țările Europei sunt în Uniune.'),
    e('Când a intrat în Uniune, România...', null, 'și-a păstrat limba și drapelul', ['și-a schimbat limba', 'și-a pierdut drapelul'], 'Fiecare țară membră își păstrează limba, drapelul și tradițiile.'),
  ];
}
