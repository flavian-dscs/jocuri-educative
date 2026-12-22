// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Respect și politețe pe stradă – comportamente corecte
// și politicoase față de comportamente nepoliticoase; scenete pieton – pieton, pieton – șofer. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-politete', titlu: 'Respect și politețe pe stradă', icon: '🤝', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-politete-in-trafic'] };
export const CAPITOLE = ['Pornim', 'Pieton cu pieton', 'Pieton și șofer', 'Scenete', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre cum ne purtăm frumos pe stradă.' },
  { c: 'C', poza: 'gandeste', t: 'Și pe stradă trebuie să fim politicoși? Credeam că doar la școală.' },
  { c: 'B', poza: 'arata', t: 'Politețea ne însoțește peste tot! Pe stradă, ea ne ajută să ne înțelegem și să fim toți în siguranță.', s: { obiecte: [{ k: 'mana', e: '🤝', x: 312, y: 170, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe trotuar nu ne împingem și nu alergăm printre oameni. Dacă atingem pe cineva din greșeală, spunem: „Scuzați-mă!”', s: { obiecte: [{ k: 'om1', e: '🧒', x: 220, y: 170, m: 100 }, { k: 'bal', w: 'Scuzați-mă!', box: true, bg: '#fff', c: '#333', x: 400, y: 120, m: 26 }] } },
  { c: 'B', poza: 'arata', t: 'Facem loc bunicilor, părinților cu cărucioare și persoanelor în scaun cu rotile.', s: { obiecte: [{ k: 'bunic', e: '👴', x: 150, y: 170, m: 100 }, { k: 'carucior', e: '👶', x: 312, y: 170, m: 90 }, { k: 'scaun', e: '🧑‍🦽', x: 474, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pe stradă nu strigăm, nu aruncăm gunoaie și nu ne jucăm printre oamenii care trec.', s: { obiecte: [{ k: 'strig', e: '📢', x: 160, y: 170, m: 90, tai: true }, { k: 'gunoi', e: '🥤', x: 312, y: 170, m: 90, tai: true }, { k: 'cos', e: '🗑️', x: 470, y: 170, m: 90, lumina: true }] } },
  { c: 'B', q: { text: 'Pe trotuar vine un bunic cu baston. Ce faci?', var: ['îi fac loc să treacă', 'trec în fugă pe lângă el', 'nu mă mișc din drum'], corect: 'îi fac loc să treacă', bine: 'Bravo! Așa arată respectul pentru cei mai în vârstă.', rau: 'Bunicul merge mai încet și are nevoie de loc. Îi facem loc să treacă.' }, s: { obiecte: [{ k: 'bunic', e: '👴', x: 312, y: 170, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Șoferii politicoși opresc la trecerea de pietoni și au răbdare. Pietonii politicoși respectă semaforul și traversează doar pe unde au voie.', s: { obiecte: [{ k: 'masina', e: '🚗', x: 160, y: 170, m: 100 }, { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 340, y: 170, m: 44 }, { k: 'om', e: '🚶', x: 500, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Când un șofer oprește ca să treci, îi poți mulțumi cu un zâmbet sau cu un semn din cap. Apoi traversezi fără să te joci pe trecere, ca să nu-l faci să aștepte degeaba.', s: { obiecte: [{ k: 'zambet', e: '🙂', x: 230, y: 170, m: 100 }, { k: 'masina', e: '🚗', x: 420, y: 170, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut pe cineva care traversa pe roșu, printre mașini.' },
  { c: 'B', poza: 'arata', t: 'Acela nu este un comportament corect. Nu respectă regulile și îi încurcă pe șoferi. Noi dăm exemplul bun!' },
  { c: 'B', q: { text: 'Un șofer a oprit ca să treci. Ce faci?', var: ['traversez și îi mulțumesc din cap', 'mă joc pe trecere', 'îi fac o grimasă'], corect: 'traversez și îi mulțumesc din cap', bine: 'Corect! Un semn din cap sau un zâmbet e un mulțumesc frumos.', rau: 'Șoferul a fost politicos cu noi. Traversăm fără joacă și îi mulțumim din cap.' }, s: { obiecte: [{ k: 'masina', e: '🚗', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Care comportament este corect?', var: ['aștept verdele cu răbdare', 'traversez pe roșu, că mă grăbesc', 'strig la șoferi'], corect: 'aștept verdele cu răbdare', bine: 'Bravo! Răbdarea și respectarea regulilor arată respect.', rau: 'Graba și strigătele nu ne ajută. Corect este să așteptăm verdele cu răbdare.' }, s: { obiecte: [{ k: 'sem', e: '🚦', x: 312, y: 170, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să facem o scenetă! Doi copii se întâlnesc pe un trotuar îngust. Ce fac?', s: { obiecte: [{ k: 'c1', e: '🧒', x: 200, y: 170, m: 100 }, { k: 'c2', e: '👧', x: 424, y: 170, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Unul se dă puțin la o parte și spune: „Poftim, treci!” Celălalt răspunde: „Mulțumesc!”' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Așa arată respectul pe stradă.' },
  { c: 'B', q: { text: 'Ce spui când atingi pe cineva din greșeală pe trotuar?', var: ['Scuzați-mă!', 'Nimic.', 'Dă-te la o parte!'], corect: 'Scuzați-mă!', bine: 'Corect! „Scuzați-mă” arată că ne pasă de ceilalți.', rau: 'Când greșim, ne cerem scuze frumos: „Scuzați-mă!”' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: jucați în clasă scenete. Un copil este pietonul, altul este șoferul, cu un volan din carton. Arătați, pe rând, cum se poartă un pieton politicos și un șofer politicos.', s: { obiecte: [{ k: 'volan', e: '🛞', x: 220, y: 170, m: 100 }, { k: 'om', e: '🚶', x: 420, y: 170, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm pe stradă!', s: { obiecte: [], card: { titlu: '⭐ Politețea pe stradă', randuri: ['Nu împing, nu strig, fac loc altora', 'Spun „Scuzați-mă!” și „Mulțumesc!”', 'Mulțumesc șoferului care oprește', 'Respect regulile și dau exemplul bun'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pe stradă suntem politicoși: facem loc, spunem „Scuzați-mă” și „Mulțumesc” și respectăm regulile.' });
  return [
    e('Pe trotuar, noi...', 'facem loc celorlalți', ['ne împingem', 'alergăm printre oameni']),
    e('Un părinte cu un cărucior vine spre tine. Tu...', 'îi faci loc', ['nu te miști', 'treci în fugă']),
    e('Un șofer a oprit ca să treci. Îi mulțumești...', 'cu un zâmbet sau din cap', ['strigând', 'cu o grimasă']),
    e('Pe stradă, gunoiul îl arunci...', 'la coș', ['pe trotuar', 'pe carosabil']),
    e('A traversa pe roșu este...', 'un comportament greșit', ['un comportament politicos', 'o joacă']),
    e('Când atingi pe cineva din greșeală, spui...', 'Scuzați-mă!', ['Nimic.', 'Dă-te!']),
    e('Pe stradă, noi...', 'vorbim liniștit', ['strigăm', 'țipăm la oameni']),
    e('Un pieton politicos...', 'respectă regulile', ['traversează pe unde vrea', 'se joacă pe trecere']),
    e('Pe un trotuar îngust, cineva îți face loc. Tu spui...', 'Mulțumesc!', ['Nimic.', 'Mișcă-te!']),
  ];
}
