// Istorie, clasa a IV-a (varianta Completă): Locuri istorice din comunitate, pe larg. Locul istoric; monumentul istoric
// ocrotit prin lege; placa comemorativă; biserica veche și pisania (cine a ridicat-o și când); străzi istorice: Strada
// Sforii (Brașov), Calea Victoriei (fostul Pod al Mogoșoaiei, podit cu bârne pe vremea lui Constantin Brâncoveanu, numită
// așa după războiul de independență); case memoriale: Bojdeuca lui Ion Creangă (Iași), primul muzeu memorial din țară;
// monumentul eroilor; monumentele comunităților etnice: Biserica Neagră (numele, după un mare incendiu), Moscheea Carol I
// din Constanța, Sinagoga Coral din București, Biserica Sfântul Mihail din Cluj; exersăm: sortăm locurile, citim o placă
// (exemplu); capcane: nu tot ce e vechi e monument, un monument nou poate aminti un fapt vechi, numele Bisericii Negre;
// aplicăm: harta locurilor istorice din localitate, cu legendă și traseu.
// Varianta De bază: cl4-istorie-locuri-istorice-comunitate. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-locuri-istorice-comunitate-complet', baza: 'cl4-istorie-locuri-istorice-comunitate', titlu: 'Locuri istorice din comunitate', icon: '🏛️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-locuri-istorice-comunitate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const START = [ob('s1', '🏘️', 'localitatea mea', 200, 140, 100), ob('s2', '🔎', 'urme ale trecutului', 430, 140, 100), et('s3', 'istoria e chiar lângă noi', 312, 290, '#fde68a', 22)];
const TIPURI = [ob('t1', '⛪', 'mănăstiri și biserici vechi', 90, 130, 70), ob('t2', '🛣️', 'străzi istorice', 236, 130, 70), ob('t3', '🏠', 'case memoriale', 388, 130, 70), ob('t4', '🗿', 'monumentul eroilor', 535, 130, 70), et('t5', 'locuri istorice din comunitate', 312, 290, '#fde68a', 21)];

// Descoperim
const LOC = [ob('l1', '📜', 'o întâmplare din trecut', 112, 130, 80), ob('l2', '👤', 'un om important', 312, 130, 80), ob('l3', '🏚️', 'o clădire veche păstrată', 512, 130, 80), et('l4', 'LOC ISTORIC', 312, 290, '#fde68a', 24)];
const OCROTIT = [ob('o1', '🏛️', 'monument istoric', 170, 130, 90), ob('o2', '🪧', 'placă comemorativă', 460, 130, 90), et('o3', 'ocrotit prin lege, ca să rămână și pentru alții', 312, 290, '#bbf7d0', 19)];
const PISANIA = [ob('p1', '⛪', 'biserica veche a satului', 170, 130, 90), ob('p2', '🪨', 'pisania, deasupra ușii', 460, 130, 90), et('p3', 'PISANIA: cine a ridicat biserica și când', 312, 290, '#fde68a', 20)];
const STRAZI = [ob('r1', '↔️', 'Strada Sforii, Brașov', 170, 130, 90), ob('r2', '🛣️', 'Calea Victoriei, București', 460, 130, 90), et('r3', 'străzi care păstrează istoria orașului', 312, 290, '#fffbea', 20)];
const CALEA = [ob('v1', '🪵', 'Podul Mogoșoaiei: podit cu bârne', 170, 130, 90), ob('v2', '🏆', 'Calea Victoriei, după independență', 460, 130, 90), et('v3', 'un nume nou, pentru o victorie', 312, 290, '#bbf7d0', 21)];
const CREANGA = [ob('c1', '🏠', 'Bojdeuca lui Ion Creangă, Iași', 200, 130, 100), ob('c2', '📚', 'aici a scris povești', 430, 130, 100), et('c3', 'primul muzeu memorial din țară', 312, 290, '#bbf7d0', 21)];
const ETNII = [ob('e1', '⛪', 'Biserica Neagră, Brașov: sașii', 90, 130, 70), ob('e2', '🕌', 'Moscheea Carol I, Constanța', 236, 130, 70), ob('e3', '🕍', 'Sinagoga Coral, București', 388, 130, 70), ob('e4', '⛪', 'Sfântul Mihail, Cluj', 535, 130, 70), et('e5', 'monumente ale comunităților etnice', 312, 290, '#fde68a', 21)];

// Exersăm
const SORT = [et('o4', 'Strada Sforii', 160, 50, '#ffffff', 18), et('o5', 'Bojdeuca lui Creangă', 460, 50, '#ffffff', 18), et('o6', 'Moscheea Carol I', 160, 110, '#ffffff', 18), et('o7', 'Calea Victoriei', 460, 110, '#ffffff', 18), et('o8', 'STRĂZI', 120, 240, '#bfdbfe', 22), et('o9', 'CASE MEMORIALE', 312, 240, '#bbf7d0', 22), et('o10', 'COMUNITĂȚI', 510, 240, '#fde68a', 22)];
const PLACA = [et('a1', 'O placă, de exemplu:', 312, 60, '#fde68a', 19), et('a2', '„În această clădire a funcționat școala satului,', 312, 140, '#ffffff', 18), et('a3', 'între anii 1880 și 1920.”', 312, 190, '#ffffff', 18), et('a4', 'ce? unde? când?', 312, 290, '#bbf7d0', 24)];

// Capcane și Aplicăm
const CAPCANA = [ob('k1', '🏚️', 'un șopron vechi: nu e monument', 170, 130, 90), ob('k2', '🗿', 'o statuie nouă: amintește un fapt vechi', 460, 130, 90), et('k3', 'vechi ≠ istoric; nou ≠ fără istorie', 312, 290, '#fecaca', 21)];
const HARTA = [ob('h1', '🗺️', 'desenăm harta', 112, 130, 80), ob('h2', '🔣', 'legenda: un semn pentru fiecare loc', 312, 130, 80), ob('h3', '🚶', 'traseul de vizită', 512, 130, 80), et('h4', 'harta locurilor istorice din localitatea mea', 312, 290, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi devenim detectivi ai trecutului și căutăm istoria chiar în localitatea ta: pe străzi, pe ziduri, în biserici și în piețe.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum recunosc un loc istoric, dacă nu e un castel?' },
  { c: 'B', poza: 'arata', t: 'Locurile istorice sunt de multe feluri: mănăstiri și biserici vechi, străzi istorice, case în care au trăit oameni importanți, monumente ale eroilor și clădiri ale comunităților care trăiesc lângă noi.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi un loc istoric?', var: ['monumentul eroilor din sat', 'o parcare nouă', 'un magazin deschis ieri'], corect: 'monumentul eroilor din sat', bine: 'Corect! Monumentul eroilor păstrează amintirea unor oameni din trecut.', rau: 'Un loc istoric e legat de trecut. Parcarea și magazinul nou nu sunt. Monumentul eroilor, da.' }, s: { obiecte: TIPURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un loc istoric este legat de o întâmplare din trecut sau de un om important. Poate fi și o clădire veche, păstrată până azi, care ne arată cum trăiau oamenii de demult.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Clădirile vechi și valoroase sunt declarate monumente istorice și sunt ocrotite prin lege: nu pot fi dărâmate sau schimbate oricum. Pe multe case vezi o placă comemorativă, care spune cine a trăit acolo sau ce s-a întâmplat.', s: { obiecte: OCROTIT } },
  { c: 'B', poza: 'arata', t: 'Bisericile vechi au adesea, deasupra ușii, o piatră cu scris numită pisanie. Ea spune cine a ridicat biserica și în ce an. Este o sursă scrisă chiar pe zid!', s: { obiecte: PISANIA } },
  { c: 'B', q: { text: 'Ce ne spune pisania unei biserici?', var: ['cine a ridicat-o și când', 'cât costă o lumânare', 'programul de vizită'], corect: 'cine a ridicat-o și când', bine: 'Bravo! Pisania e o sursă scrisă, săpată în piatră.', rau: 'Pisania e o piatră cu scris, care spune cine a ridicat biserica și în ce an.' }, s: { obiecte: PISANIA } },
  { c: 'B', poza: 'arata', t: 'Unele străzi sunt și ele istorice. La Brașov, Strada Sforii este una dintre cele mai înguste străzi din Europa. La București, Calea Victoriei este una dintre cele mai vechi străzi ale orașului.', s: { obiecte: STRAZI } },
  { c: 'B', poza: 'arata', t: 'Pe vremea lui Constantin Brâncoveanu, Calea Victoriei se numea Podul Mogoșoaiei, pentru că era podită cu bârne de lemn. După războiul de independență, când armata s-a întors victorioasă, a primit numele de Calea Victoriei.', s: { obiecte: CALEA } },
  { c: 'B', q: { text: 'De ce se numea strada „Podul Mogoșoaiei”?', var: ['era podită cu bârne de lemn', 'trecea peste un râu mare', 'avea un pod de piatră'], corect: 'era podită cu bârne de lemn', bine: 'Corect! Pod însemna atunci și drum acoperit cu bârne de lemn.', rau: 'Strada nu trecea peste un râu. Se numea pod pentru că era podită cu bârne de lemn.' }, s: { obiecte: CALEA } },
  { c: 'B', poza: 'arata', t: 'Casele în care au trăit oameni importanți devin uneori case memoriale, adică muzee. Bojdeuca lui Ion Creangă, de la Iași, a fost primul muzeu memorial din țară. Acolo a scris Creangă multe dintre poveștile lui.', s: { obiecte: CREANGA } },
  { c: 'B', poza: 'arata', t: 'Comunitățile altor popoare din România au și ele locurile lor istorice. La Brașov, sașii au construit Biserica Neagră. La Constanța, Moscheea Carol I este locul de rugăciune al musulmanilor, turci și tătari, iar din minaretul ei se vede marea. La București este Sinagoga Coral, a comunității evreiești, iar la Cluj, Biserica Sfântul Mihail, legată de comunitatea maghiară.', s: { obiecte: ETNII } },
  { c: 'B', q: { text: 'Ce se vede din minaretul Moscheii Carol I din Constanța?', var: ['marea', 'munții Făgăraș', 'Delta Dunării'], corect: 'marea', bine: 'Bravo! Moscheea e aproape de țărm, iar din minaret se vede Marea Neagră.', rau: 'Constanța e la Marea Neagră, iar din minaretul moscheii se vede chiar marea.' }, s: { obiecte: cu(ETNII, 'e2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm locurile: străzi istorice, case memoriale și monumente ale comunităților.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Strada Sforii și Calea Victoriei sunt străzi. Bojdeuca e casă memorială. Moscheea Carol I e a unei comunități.' },
  { c: 'B', q: { text: 'Bojdeuca lui Creangă este:', var: ['o casă memorială', 'o stradă istorică', 'un monument al eroilor'], corect: 'o casă memorială', bine: 'Corect! Casa scriitorului a devenit muzeu.', rau: 'Bojdeuca e casa în care a trăit Creangă, devenită muzeu: o casă memorială.' }, s: { obiecte: cu(SORT, ['o5', 'o9'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum citim o placă, ca istoricii. Uite un exemplu de placă. Ne întrebăm: ce s-a întâmplat, unde și când?', s: { obiecte: PLACA } },
  { c: 'B', q: { text: 'Câți ani a funcționat școala de pe placă (1880 – 1920)?', rostit: 'Câți ani a funcționat școala de pe placă, de la o mie opt sute optzeci până la o mie nouă sute douăzeci?', var: [40, 20, 140], corect: 40, bine: 'Bravo! O mie nouă sute douăzeci minus o mie opt sute optzeci fac patruzeci de ani.', rau: 'Scădem: o mie nouă sute douăzeci minus o mie opt sute optzeci fac patruzeci de ani.' }, s: { obiecte: PLACA } },
  { c: 'B', q: { text: 'Pe placa din exemplu, ce ne spun cuvintele „în această clădire”?', var: ['unde s-a întâmplat', 'când s-a întâmplat', 'cine a scris placa'], corect: 'unde s-a întâmplat', bine: 'Corect! Placa stă chiar pe clădire, deci ne spune locul.', rau: 'Placa e pusă chiar pe clădirea despre care vorbește. Ea ne arată unde s-a întâmplat.' }, s: { obiecte: PLACA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce e vechi este un monument istoric. Un șopron vechi din curte nu e monument. Iar a doua: un monument poate fi nou, dar să amintească o întâmplare veche, de exemplu o statuie ridicată de curând în amintirea Marii Uniri.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'O statuie ridicată anul trecut, în amintirea Marii Uniri:', var: ['amintește o întâmplare istorică', 'nu are nicio legătură cu istoria'], corect: 'amintește o întâmplare istorică', bine: 'Bravo! Statuia e nouă, dar păstrează amintirea unei întâmplări vechi.', rau: 'Chiar dacă statuia e nouă, ea amintește o întâmplare istorică: Marea Unire.' }, s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Biserica Neagră nu a fost vopsită în negru. Acum mai bine de trei sute de ani, un mare incendiu i-a înnegrit zidurile, iar de atunci oamenii i-au spus Biserica Neagră.', s: { obiecte: cu(ETNII, 'e1', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde vine numele Bisericii Negre?', var: ['de la un incendiu care i-a înnegrit zidurile', 'a fost vopsită în negru', 'a fost construită noaptea'], corect: 'de la un incendiu care i-a înnegrit zidurile', bine: 'Corect! Zidurile înnegrite de incendiu i-au dat numele.', rau: 'Biserica nu a fost vopsită. Un mare incendiu i-a înnegrit zidurile, de aici numele.' }, s: { obiecte: cu(ETNII, 'e1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Desenează harta locurilor istorice din localitatea ta. Alege un semn pentru fiecare fel de loc și pune-l în legendă. Apoi trasează un drum care le leagă: acesta e traseul de vizită al clasei.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'bucuros', t: 'Pe harta mea pun biserica veche, monumentul eroilor și casa cu placă de pe strada școlii!' },
  { c: 'B', q: { text: 'La ce folosește legenda hărții?', var: ['arată ce înseamnă fiecare semn', 'spune o poveste cu zmei', 'arată ora'], corect: 'arată ce înseamnă fiecare semn', bine: 'Foarte bine! Fără legendă, nimeni n-ar ști ce înseamnă semnele de pe hartă.', rau: 'Legenda hărții nu e o poveste. Ea arată ce înseamnă fiecare semn.' }, s: { obiecte: cu(HARTA, 'h2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe traseu, observă, citește plăcuțele și pisaniile, întreabă oamenii mai în vârstă și notează. Și poartă-te cu respect: nu scrie pe ziduri și nu arunca nimic. Așa păstrăm locurile istorice și pentru cei care vin după noi.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre locurile istorice din comunitate.', s: { obiecte: [], card: { titlu: '⭐ Locuri istorice din comunitate', randuri: ['Locul istoric: legat de o întâmplare sau de un om din trecut.', 'Monumentele istorice sunt ocrotite prin lege; placa și pisania sunt surse.', 'Străzi istorice, case memoriale, biserici vechi, monumentul eroilor.', 'Biserica Neagră, Moscheea Carol I, Sinagoga Coral: ale comunităților, ale tuturor.', 'Nu tot ce e vechi e monument; un monument nou poate aminti ceva vechi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile istorice sunt chiar lângă noi: le cercetăm și le respectăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unde se află Strada Sforii?', null, 'la Brașov', ['la Iași', 'la Constanța'], 'Strada Sforii este la Brașov.'),
    b('Ce este o casă memorială?', null, 'casa unui om important, devenită muzeu', ['o casă nouă', 'un magazin'], 'Ca Bojdeuca lui Ion Creangă, de la Iași.'),
    b('Cum ne purtăm la un monument istoric?', null, 'cu respect', ['scriem pe ziduri', 'ne cățărăm pe el'], 'Monumentele sunt ocrotite și le respectăm.'),
    // mediu
    e('Cum se numea Calea Victoriei pe vremea lui Brâncoveanu?', null, 'Podul Mogoșoaiei', ['Strada Sforii', 'Calea Eroilor'], 'Era podită cu bârne de lemn: Podul Mogoșoaiei.'),
    e('Ce comunitate a construit Biserica Neagră?', null, 'sașii', ['tătarii', 'grecii'], 'Biserica Neagră a fost construită de sașii din Brașov.'),
    e('Cum se numește piatra cu scris de deasupra ușii unei biserici vechi?', null, 'pisanie', ['legendă', 'cronică'], 'Pisania spune cine a ridicat biserica și când.'),
    // de gândire
    e('Un șopron vechi din curte este monument istoric?', null, 'nu, nu orice lucru vechi e monument', ['da, orice lucru vechi e monument'], 'Monumentele sunt clădiri valoroase, legate de istorie, ocrotite prin lege.'),
    e('De ce a primit Calea Victoriei acest nume?', null, 'după victoria din războiul de independență', ['după o fată pe nume Victoria', 'pentru că e foarte lungă'], 'Armata s-a întors victorioasă din războiul de independență.'),
  ];
}
