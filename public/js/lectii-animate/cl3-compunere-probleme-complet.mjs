// Matematică, clasa a III-a (varianta Completă): Compunerea și transformarea problemelor: părțile problemei (enunțul cu
// datele și legătura, întrebarea), cuvintele care arată operația, compunerea după imagini, cu început dat, cu întrebare dată,
// după o schemă cu date pe scurt, după un exercițiu și cu operații date (ordinea operațiilor contează), capcanele (date
// lipsă, date în plus, probleme fără sens), transformarea unei probleme din viața reală (schimbăm datele, schimbăm
// întrebarea, problema inversă) și o problemă compusă de copil. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-compunere-probleme-complet', baza: 'cl3-compunere-probleme', titlu: 'Compunem și transformăm probleme', icon: '✍️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-compunere-probleme'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un text pe un cartonaș lat, cu eticheta dedesubt
const fraza = (k, w, y, l, bg = '#bfdbfe') => ({ k, w, l, box: true, bg, m: 22, x: 312, y });
const PARTI = [
  fraza('p1', 'Într-un autobuz erau 36 de călători.', 70, 'enunțul: datele'),
  fraza('p2', 'La stație au coborât 12 călători.', 165, 'enunțul: datele și legătura'),
  fraza('p3', 'Câți călători au rămas în autobuz?', 260, 'întrebarea', '#fde68a'),
];
const COSURI = [0, 1, 2, 3].map((i) => ({ k: `cos${i}`, e: '🧺', l: '6 ouă', m: 70, x: 120 + i * 128, y: 110 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devii autor de probleme. Compunem probleme în multe feluri, le verificăm și le transformăm.' },
  { c: 'C', poza: 'gandeste', t: 'Un autor de probleme? Ce trebuie să știe ca să scrie o problemă bună?' },
  { c: 'B', poza: 'arata', t: 'Întâi, părțile problemei. Enunțul ne dă datele, adică numerele cunoscute, și legătura dintre ele. Întrebarea ne spune ce trebuie să aflăm. Fără întrebare avem doar o poveste.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Autorul alege cu grijă cuvintele, pentru că ele arată operația. Cu atât mai mult cere adunare, cu atât mai puțin cere scădere. De atâtea ori mai mult cere înmulțire, iar împărțirea în părți egale cere împărțire.', s: { obiecte: [], creta: ['cu … mai mult → adunare', 'cu … mai puțin → scădere', 'de … ori mai mult → înmulțire', 'în părți egale → împărțire'], cretaY: 100 } },
  { c: 'B', q: { text: 'Mihai are 18 bile și le împarte în mod egal la 3 prieteni. Ce operație folosim?', rostit: 'Mihai are optsprezece bile și le împarte în mod egal la trei prieteni. Ce operație folosim?', var: ['împărțirea', 'scăderea', 'înmulțirea'], corect: 'împărțirea', bine: 'Bravo! În mod egal înseamnă părți egale: optsprezece împărțit la trei egal șase bile pentru fiecare.', rau: 'Când împărțim ceva în mod egal, folosim împărțirea. Optsprezece împărțit la trei egal șase.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel: compunem după o imagine. Ce vezi pe tablă? Patru coșuri cu câte șase ouă. Problema poate fi: Bunica are patru coșuri cu câte șase ouă. Câte ouă are în total?', s: { obiecte: COSURI, creta: ['4 coșuri, câte 6 ouă', 'Câte ouă în total?'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ce exercițiu rezolvă problema bunicii?', var: ['4 × 6', '4 + 6', '6 − 4'], corect: '4 × 6', bine: 'Corect! Patru grupe egale de câte șase: patru ori șase egal douăzeci și patru de ouă.', rau: 'Avem patru coșuri la fel, cu câte șase ouă. Grupele egale cer înmulțire: patru ori șase egal douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel: compunem cu început dat. Începutul este: Într-o livadă sunt o sută douăzeci de meri și cu treizeci și cinci mai puțini peri. Noi alegem întrebarea. Dacă întrebăm câți pomi sunt în total, problema are două operații.', s: { obiecte: [{ k: 'livada', e: '🌳', m: 90, x: 312, y: 90 }], creta: ['meri: 120', 'peri: cu 35 mai puțini', 'Câți pomi în total?'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câți pomi sunt în total în livadă?', rostit: 'O sută douăzeci de meri și cu treizeci și cinci mai puțini peri. Câți pomi sunt în total?', var: [205, 155, 85], corect: 205, bine: 'Bravo! Peri sunt o sută douăzeci minus treizeci și cinci, adică optzeci și cinci. Împreună: două sute cinci pomi.', rau: 'Întâi aflăm perii: o sută douăzeci minus treizeci și cinci egal optzeci și cinci. Apoi adunăm: o sută douăzeci plus optzeci și cinci egal două sute cinci.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea fel: compunem cu întrebare dată. Întrebarea este: Câți lei a primit rest? Ne trebuie două date: cât a dat și cât a costat. Ioana dă cincizeci de lei pe o carte care costă treizeci și doi de lei. Câți lei primește rest? Optsprezece.', s: { obiecte: [{ k: 'carte', e: '📕', l: '32 de lei', m: 90, x: 312, y: 90 }], creta: ['Câți lei primește rest?', '50 − 32 = 18'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Al patrulea fel: compunem după o schemă, cu datele scrise pe scurt. Din schema de pe tablă iese problema: Ana a citit luni douăzeci și patru de pagini, iar marți de două ori mai multe. Câte pagini a citit în cele două zile?', s: { obiecte: [], creta: ['luni: 24 de pagini', 'marți: de 2 ori mai multe', 'în total: ?'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câte pagini a citit Ana în cele două zile?', rostit: 'Luni douăzeci și patru de pagini, marți de două ori mai multe. Câte pagini a citit în total?', var: [72, 48, 26], corect: 72, bine: 'Bravo! Marți: douăzeci și patru ori doi egal patruzeci și opt. Total: douăzeci și patru plus patruzeci și opt egal șaptezeci și două de pagini.', rau: 'Marți a citit de două ori mai mult: patruzeci și opt de pagini. În total: douăzeci și patru plus patruzeci și opt, adică șaptezeci și două.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu compui, iar eu verific. Pornim de la un exercițiu: cinci ori opt, plus cincisprezece. Ce poveste se potrivește?', s: { obiecte: [{ k: 'autor', e: '✍️', m: 90, x: 312, y: 100 }], creta: ['5 × 8 + 15 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'La o petrecere sunt cinci mese cu câte opt pahare. Mai aducem cincisprezece pahare. Câte pahare sunt în total?', s: { obiecte: [{ k: 'autor', e: '🥤', m: 90, x: 312, y: 100 }] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Verificăm rezolvând: cinci ori opt egal patruzeci, plus cincisprezece egal cincizeci și cinci de pahare. Povestea respectă și ordinea: întâi grupele egale, apoi ce adăugăm.', s: { creta: ['5 × 8 = 40', '40 + 15 = 55'] } },
  { c: 'B', poza: 'arata', t: 'Acum compunem cu operații date: întâi o scădere, apoi o împărțire. Avem numerele treizeci, șase și patru. Încearcă!', s: { obiecte: [], creta: ['întâi: 30 − 6', 'apoi: rezultatul : 4'], cretaY: 140 } },
  { c: 'C', poza: 'gandeste', t: 'Un pachet are treizeci de bomboane. Mama le împarte în mod egal la patru copii, apoi ia șase pentru ea.', s: { creta: ['30 : 4 = ?', 'apoi − 6'] } },
  { c: 'B', poza: 'arata', t: 'Ai pus operațiile în altă ordine, și nu merge: treizeci nu se împarte exact la patru. Ordinea contează! Mama ia întâi șase bomboane, iar restul îl împarte în mod egal la patru copii.', s: { creta: ['întâi: 30 − 6 = 24', 'apoi: 24 : 4 = ?'] } },
  { c: 'B', q: { text: 'Câte bomboane primește fiecare copil?', rostit: 'Mama ia șase bomboane din treizeci, iar restul îl împarte în mod egal la patru copii. Câte bomboane primește fiecare?', var: [6, 7, 4], corect: 6, bine: 'Corect! Treizeci minus șase egal douăzeci și patru, iar douăzeci și patru împărțit la patru egal șase.', rau: 'Întâi scădem: treizeci minus șase egal douăzeci și patru. Apoi împărțim: douăzeci și patru împărțit la patru egal șase.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană a autorului: uită o dată. Un caiet costă șase lei. Câți lei costă caietele cumpărate de Ion? Nu putem rezolva!', s: { obiecte: [fraza('c1', 'Un caiet costă 6 lei.', 110, 'datele'), fraza('c2', 'Câți lei costă caietele lui Ion?', 220, 'întrebarea', '#fde68a')], creta: [] } },
  { c: 'B', q: { text: 'Ce lipsește din problema cu caietele lui Ion?', var: ['câte caiete cumpără', 'prețul caietului', 'întrebarea'], corect: 'câte caiete cumpără', bine: 'Bravo! Știm prețul și avem întrebarea, dar nu știm câte caiete cumpără Ion. Fără acest număr, problema nu se poate rezolva.', rau: 'Prețul este șase lei, iar întrebarea există. Lipsește numărul caietelor cumpărate de Ion.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: datele în plus. Maria are nouă ani și paisprezece creioane. Primește șase creioane. Câte creioane are? Vârsta Mariei nu ne trebuie. Un autor bun pune doar datele de care are nevoie.', s: { obiecte: [fraza('c1', 'Maria are 9 ani și 14 creioane.', 90, 'o dată este în plus'), fraza('c2', 'Primește 6 creioane.', 180, 'datele'), fraza('c3', 'Câte creioane are acum?', 270, 'întrebarea', '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: problema trebuie să aibă sens. Nu poți da douăsprezece mere dacă ai doar opt. Numerele trebuie să fie și potrivite: un elev nu are nouă sute de caiete, iar o pisică nu cântărește cincizeci de kilograme.', s: { obiecte: [{ k: 'mar', e: '🍎', l: '8 mere', m: 80, x: 200, y: 120 }, { k: 'pisica', e: '🐈', l: '50 kg?', m: 80, x: 424, y: 120 }], creta: ['8 − 12 = ? nu se poate!'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ana are 15 lei. Cumpără o carte de 40 de lei. Câți lei îi rămân?', rostit: 'Ana are cincisprezece lei. Cumpără o carte de patruzeci de lei. Câți lei îi rămân?', var: ['nu are sens', '25 de lei', '55 de lei'], corect: 'nu are sens', bine: 'Bravo! Ana nu are destui bani pentru carte. Problema nu are sens, chiar dacă patruzeci minus cincisprezece se poate calcula.', rau: 'Cincisprezece lei nu ajung pentru o carte de patruzeci de lei. Problema nu are sens, așa că trebuie schimbate datele.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum transformăm o problemă din viața reală. Șase copii de la cercul de teatru merg la un spectacol. Un bilet costă nouă lei. Cât costă toate biletele? Șase ori nouă egal cincizeci și patru de lei.', s: { obiecte: [{ k: 'teatru', e: '🎭', m: 90, x: 312, y: 90 }], creta: ['6 copii, un bilet: 9 lei', '6 × 9 = 54 de lei'], cretaY: 220 } },
  { c: 'B', q: { text: 'Schimbăm datele: biletul costă 8 lei. Cât costă cele 6 bilete?', rostit: 'Schimbăm datele: biletul costă opt lei. Cât costă cele șase bilete?', var: [48, 54, 14], corect: 48, bine: 'Corect! Șase ori opt egal patruzeci și opt de lei. Am schimbat un număr și am obținut o problemă nouă.', rau: 'Acum un bilet costă opt lei. Șase ori opt egal patruzeci și opt de lei.' }, s: { creta: ['6 copii, un bilet: 8 lei', '6 × 8 = ?'] } },
  { c: 'B', q: { text: 'Schimbăm întrebarea: copiii au 100 de lei. Câți lei le rămân după biletele de 54 de lei?', rostit: 'Schimbăm întrebarea: copiii au o sută de lei. Câți lei le rămân după ce plătesc biletele de cincizeci și patru de lei?', var: [46, 56, 154], corect: 46, bine: 'Bravo! O sută minus cincizeci și patru egal patruzeci și șase de lei. O întrebare nouă a adus încă o operație.', rau: 'Din bani scădem prețul biletelor: o sută minus cincizeci și patru egal patruzeci și șase de lei.' }, s: { creta: ['au 100 de lei, biletele: 54 de lei', '100 − 54 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Ultima transformare este problema inversă. Rezultatul devine dată, iar o dată devine necunoscută. Șase copii au plătit împreună cincizeci și patru de lei. Cât costă un bilet? Cincizeci și patru împărțit la șase egal nouă lei.', s: { creta: ['problema: 6 × 9 = 54', 'inversa: 54 : 6 = 9'] } },
  { c: 'C', poza: 'bucuros', t: 'Acum compun una din viața mea! Am strâns treizeci de lei, iar bunicii îmi mai dau douăzeci. Vreau o minge de șaizeci de lei. Câți lei îmi mai trebuie?', s: { obiecte: [{ k: 'minge', e: '⚽', l: '60 de lei', m: 90, x: 312, y: 90 }], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Ce problemă frumoasă! Are date, o legătură între ele și o întrebare, iar numerele au sens. O rezolvăm: treizeci plus douăzeci fac cincizeci, iar șaizeci minus cincizeci fac zece lei.', s: { creta: ['30 + 20 = 50', '60 − 50 = 10 lei'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte secretele unui autor de probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem și transformăm probleme', randuri: ['O problemă are enunț, cu date și legătura dintre ele, și o întrebare.', 'Compunem după imagini, scheme, exerciții, cu început sau cu întrebare dată.', 'Cuvintele arată operația, iar ordinea operațiilor contează.', 'Verificăm: nu lipsește nicio dată și problema are sens.', 'Transformăm: schimbăm datele, întrebarea sau facem problema inversă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O problemă are date și o întrebare. Gândește-te ce operație cer cuvintele din enunț.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧺 3 coșuri cu câte 7 mere. Ce exercițiu se potrivește?', 'Sunt trei coșuri cu câte șapte mere. Ce exercițiu se potrivește?', '3 × 7', ['3 + 7', '7 − 3'], 'Grupele egale cer înmulțire.'),
    b('Partea problemei care spune ce trebuie să aflăm se numește…', 'Cum se numește partea problemei care spune ce trebuie să aflăm?', 'întrebarea', ['datele', 'rezolvarea']),
    b('„De 4 ori mai mult” cere…', 'Ce operație cere expresia de patru ori mai mult?', 'înmulțirea', ['adunarea', 'scăderea'], 'De atâtea ori mai mult înseamnă înmulțire.'),
    // mediu
    e('Ce lipsește? „Un pix costă 4 lei. Cât costă pixurile Mariei?”', 'Ce lipsește din problema: Un pix costă patru lei. Cât costă pixurile Mariei?', 'câte pixuri are', ['prețul pixului', 'întrebarea'], 'Caută numărul fără de care nu poți calcula.'),
    e('Ce dată este în plus? „Dan are 10 ani și 30 de timbre. Primește 12 timbre. Câte timbre are?”', 'Ce dată este în plus în problema: Dan are zece ani și treizeci de timbre. Primește douăsprezece timbre. Câte timbre are?', '10 ani', ['30 de timbre', '12 timbre'], 'Caută numărul care nu ajută la întrebare.'),
    e('Dan are 6 bile, Ion de 3 ori mai multe. Ce întrebare cere două operații?', 'Dan are șase bile, iar Ion de trei ori mai multe. Ce întrebare cere două operații?', 'Câte au împreună?', ['Câte are Ion?'], 'Pentru total trebuie să afli întâi câte bile are Ion.'),
    // de gândire
    e('Problema inversă: Ion a primit 20 de lei și acum are 65 de lei. Câți lei avea?', 'Problema inversă: Ion a primit douăzeci de lei și acum are șaizeci și cinci de lei. Câți lei avea la început?', 45, [85, 35], 'Ce a primit scazi din ce are acum.'),
    e('4 rafturi cu câte 9 cărți. Se mai pun 6 cărți. Ce exercițiu se potrivește?', 'Sunt patru rafturi cu câte nouă cărți. Se mai pun șase cărți. Ce exercițiu se potrivește?', '4 × 9 + 6', ['4 + 9 + 6', '4 × 9 − 6'], 'Întâi grupele egale, apoi cărțile adăugate.'),
  ];
}
