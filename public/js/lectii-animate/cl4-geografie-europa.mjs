// Geografie, clasa a IV-a: Europa – un continent al planetei. Ce este un continent; limitele Europei (Oceanul Arctic la
// nord, Oceanul Atlantic la vest, Marea Mediterană la sud, Munții Ural, fluviul Ural și Marea Caspică la est); peninsulele;
// relieful (Alpii, Câmpia Europei de Est), apele (Volga – cel mai lung fluviu al Europei, Dunărea), clima (mai ales
// temperată); popoare și limbi; ce au în comun Europa și România (Carpații, Dunărea, Marea Neagră, clima temperată, limba
// de origine latină). Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-europa', titlu: 'Europa – un continent al planetei', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-europa'] };
export const CAPITOLE = ['Pornim', 'Limitele Europei', 'Relief, ape, climă', 'Europa și România', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const LIMITE = [
  et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34),
  et('ln', '⬆ Oceanul Arctic', 312, 45, '#bfdbfe', 19), et('lv', 'Oceanul Atlantic ⬅', 95, 180, '#bfdbfe', 17),
  et('ls', '⬇ Marea Mediterană', 312, 315, '#bfdbfe', 19), et('le', '➡ Munții Ural, Marea Caspică', 500, 180, '#fed7aa', 15),
];
const PENINSULE = [
  et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34), et('p1', 'Peninsula Scandinavă', 312, 70, '#fef3c7', 17),
  et('p2', 'Peninsula Iberică', 110, 280, '#fef3c7', 17), et('p3', 'Peninsula Italică', 312, 290, '#fef3c7', 17), et('p4', 'Peninsula Balcanică', 500, 280, '#fef3c7', 17),
];
const RELIEF = [ob('r1', '🏔️', 'Alpii: munți înalți', 110, 110, 66), ob('r2', '🌾', 'Câmpia Europei de Est: cea mai mare', 312, 110, 66), ob('r3', '💧', 'Volga: cel mai lung fluviu', 514, 110, 66), ob('r4', '🌊', 'Dunărea: prin 10 țări', 200, 260, 66), ob('r5', '🌤️', 'climă mai ales temperată', 424, 260, 66)];
const COMUN = [ob('c1', '⛰️', 'Carpații', 100, 120, 64), ob('c2', '🌊', 'Dunărea', 250, 120, 64), ob('c3', '⚓', 'Marea Neagră', 390, 120, 64), ob('c4', '🌤️', 'clima temperată', 530, 120, 64), et('c5', 'limba română: din latină, ca italiana, franceza, spaniola', 312, 260, '#fef3c7', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Uită-te la mine: uscatul este împărțit în bucăți mari, numite continente. Azi vizităm continentul pe care trăim: Europa.', s: { obiecte: [ob('s1', '🌍', 'Europa', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci România e în Europa, la fel cum casa mea e în localitatea mea?' },
  { c: 'B', poza: 'arata', t: 'Exact! Localitatea ta e în România, iar România e în Europa. Un continent este o întindere foarte mare de uscat, cu multe țări. Europa este unul dintre cele șapte continente ale lumii.', s: { obiecte: [et('a1', '🏡 localitatea mea', 312, 70, '#bbf7d0', 20), et('a2', '🇷🇴 România', 312, 140, '#fde68a', 20), et('a3', '🌍 Europa, un continent', 312, 210, '#bfdbfe', 20), et('a4', '🌐 Terra, planeta', 312, 280, '#e9d5ff', 20)] } },
  { c: 'B', q: { text: 'Ce este un continent?', var: ['o întindere foarte mare de uscat, cu multe țări', 'un oraș mare', 'un lac'], corect: 'o întindere foarte mare de uscat, cu multe țări', bine: 'Corect! Pe un continent sunt multe țări.', rau: 'Orașul e mult prea mic, iar lacul e apă. Continentul este o întindere foarte mare de uscat.' } },

  // Limitele Europei
  { cap: 1, c: 'B', poza: 'arata', t: 'Europa este înconjurată de ape pe trei părți. La nord este Oceanul Arctic, numit și Oceanul Înghețat. La vest este Oceanul Atlantic, iar la sud, Marea Mediterană.', s: { obiecte: cu(LIMITE, ['ln', 'lv', 'ls'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La est, Europa nu se oprește la o apă mare: ea se continuă cu Asia. Granița dintre ele trece pe Munții Ural, pe fluviul Ural și pe Marea Caspică.', s: { obiecte: cu(LIMITE, 'le', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ocean mărginește Europa la vest?', var: ['Oceanul Atlantic', 'Oceanul Arctic', 'Oceanul Indian'], corect: 'Oceanul Atlantic', bine: 'Bravo! La vest este Oceanul Atlantic.', rau: 'Oceanul Arctic e la nord, iar Oceanul Indian nu atinge Europa. La vest este Oceanul Atlantic.' }, s: { obiecte: LIMITE } },
  { c: 'B', poza: 'arata', t: 'Europa are multe peninsule, adică bucăți de uscat înconjurate de apă pe trei părți. Peninsula Scandinavă este în nord. În sud sunt Peninsula Iberică, Peninsula Italică și Peninsula Balcanică.', s: { obiecte: PENINSULE } },
  { c: 'B', q: { text: 'Ce este o peninsulă?', var: ['uscat înconjurat de apă pe trei părți', 'apă înconjurată de uscat', 'un munte foarte înalt'], corect: 'uscat înconjurat de apă pe trei părți', bine: 'Corect! Peninsula e legată de uscat doar pe o parte.', rau: 'Apa înconjurată de uscat e un lac. Peninsula este uscat înconjurat de apă pe trei părți.' } },

  // Relief, ape, climă
  { cap: 2, c: 'B', poza: 'arata', t: 'Europa are munți înalți, ca Alpii, cu vârful Mont Blanc, mereu acoperit de zăpadă. Are și câmpii întinse: cea mai mare este Câmpia Europei de Est.', s: { obiecte: cu(RELIEF, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel mai lung fluviu al Europei este Volga. Pe locul al doilea este Dunărea, care trece prin zece țări, printre care și România. Clima este mai ales temperată: mai rece în nord și mai caldă în sud.', s: { obiecte: cu(RELIEF, ['r3', 'r4', 'r5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cel mai lung fluviu al Europei?', var: ['Volga', 'Dunărea', 'Oltul'], corect: 'Volga', bine: 'Bravo! Volga este cel mai lung, iar Dunărea vine pe locul al doilea.', rau: 'Dunărea e al doilea ca lungime, iar Oltul e un râu al nostru. Cel mai lung fluviu al Europei este Volga.' } },
  { c: 'B', poza: 'arata', t: 'În Europa trăiesc multe popoare, care vorbesc multe limbi. Unele limbi seamănă între ele, pentru că se trag din aceeași limbă veche.', s: { obiecte: [ob('l1', '🗣️', 'multe popoare, multe limbi', 312, 150, 110)] } },

  // Europa și România
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce are România în comun cu restul Europei? Carpații continuă și în alte țări. Dunărea curge prin multe țări europene. Marea Neagră scaldă și țărmurile altor țări. Și clima noastră e temperată, ca în cea mai mare parte a Europei.', s: { obiecte: cu(COMUN, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Limba română vine din limba latină, vorbită de romani. Din aceeași limbă se trag și italiana, franceza, spaniola și portugheza. De aceea, multe cuvinte seamănă!', s: { obiecte: cu(COMUN, 'c5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am auzit un copil din Italia spunând „pane” pentru pâine și „lună” aproape la fel ca noi. Acum știu de ce!' },
  { c: 'B', q: { text: 'Din ce limbă veche se trage limba română?', var: ['din latină', 'din engleză', 'din chineză'], corect: 'din latină', bine: 'Corect! Româna vine din latina vorbită de romani, ca italiana, franceza și spaniola.', rau: 'Limba română vine din latina vorbită de romani. De aceea seamănă cu italiana și cu spaniola.' } },
  { c: 'B', q: { text: 'Ce munți din România continuă și în alte țări ale Europei?', var: ['Carpații', 'Alpii', 'Munții Ural'], corect: 'Carpații', bine: 'Bravo! Lanțul Carpaților trece prin mai multe țări europene.', rau: 'Alpii și Munții Ural nu sunt în România. Carpații noștri continuă și în alte țări.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Europa.', s: { obiecte: [], card: { titlu: '⭐ Europa', randuri: ['Europa este un continent: o întindere mare de uscat, cu multe țări.', 'Nord: Oceanul Arctic. Vest: Oceanul Atlantic. Sud: Marea Mediterană.', 'Est: Munții Ural, fluviul Ural, Marea Caspică.', 'Volga: cel mai lung fluviu. Dunărea: al doilea.', 'România și Europa: Carpații, Dunărea, clima, limba latină.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Nord: Oceanul Arctic. Vest: Oceanul Atlantic. Sud: Marea Mediterană. Est: Munții Ural.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce mărginește Europa la sud?', 'Marea Mediterană', ['Oceanul Arctic', 'Munții Ural']),
    e('Ce munți despart Europa de Asia?', 'Munții Ural', ['Munții Carpați', 'Munții Alpi']),
    e('Pe ce continent se află România?', 'Europa', ['Asia', 'Africa']),
    e('Ce fluviu european trece și prin România?', 'Dunărea', ['Volga', 'Nilul'], 'Dunărea trece prin zece țări, printre care și România.'),
    e('Peninsula Italică se află în:', 'sudul Europei', ['nordul Europei', 'estul Europei'], 'Italia este o peninsulă în sudul Europei, în Marea Mediterană.'),
    e('Ce limbă seamănă cu româna, pentru că vine tot din latină?', 'italiana', ['chineza', 'japoneza'], 'Italiana, franceza, spaniola și portugheza vin tot din latină.'),
  ];
}
