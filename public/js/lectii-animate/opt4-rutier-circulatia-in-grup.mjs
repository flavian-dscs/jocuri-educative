// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Mergem în grup
// (grupul organizat, mersul în coloană pe trotuar, traversarea străzii și deplasarea pe trecerea de pietoni). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-circulatia-in-grup', titlu: 'Mergem în grup: în coloană pe trotuar și la traversare', icon: '👫', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-circulatia-in-grup'] };
export const CAPITOLE = ['Pornim', 'Grupul organizat', 'Coloana pe trotuar', 'Traversarea în grup', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const COLOANA = [
  { k: 'inv', e: '👩‍🏫', l: 'adult în față', x: 80, y: 150, m: 80 },
  { k: 'p1', e: '👫', x: 200, y: 150, m: 70 },
  { k: 'p2', e: '👬', x: 300, y: 150, m: 70 },
  { k: 'p3', e: '👭', x: 400, y: 150, m: 70 },
  { k: 'ins', e: '🧑', l: 'adult în spate', x: 530, y: 150, m: 80 },
  et('trot', 'trotuar', 312, 260, '#e5e7eb', 22),
  et('str', 'carosabil', 312, 320, '#455a64', 22, '#fff'),
];
const TRAV = [
  { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 170, m: 50 },
  { k: 'sem', e: '🚦', x: 520, y: 90, m: 80 },
  { k: 'inv', e: '👩‍🏫', l: 'adultul verifică', x: 312, y: 70, m: 70 },
  { k: 'grup', e: '👫👬👭', x: 120, y: 170, m: 50 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm cum mergem pe stradă împreună cu toată clasa.', s: { obiecte: COLOANA } },
  { c: 'C', poza: 'gandeste', t: 'Săptămâna viitoare mergem cu clasa la bibliotecă, pe jos. Suntem mulți. Cum o să traversăm toți?' },
  { c: 'B', poza: 'arata', t: 'Un grup mare de copii are nevoie de reguli speciale. Pe stradă, un grup ocupă mult loc și se mișcă mai încet. Dacă fiecare merge cum vrea, grupul se împrăștie.', s: { obiecte: [{ k: 'grup', e: '👫👬👭👫', x: 312, y: 150, m: 70 }, et('loc', 'ocupăm mult loc, mergem mai încet', 312, 270, '#fde68a', 24)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un grup organizat are întotdeauna un adult care îl conduce, de obicei doamna învățătoare sau domnul învățător. Mai sunt și alți adulți care îi însoțesc pe copii.', s: { obiecte: [{ k: 'inv', e: '👩‍🏫', x: 200, y: 150, m: 110 }, et('cond', 'conduce grupul', 200, 270, '#bbf7d0', 22), { k: 'ins', e: '🧑', x: 430, y: 150, m: 110 }, et('ajut', 'adulți însoțitori', 430, 270, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Înainte de plecare, adultul ne spune regulile și ne numără. Fiecare are un coleg de pereche. Avem grijă unul de altul pe tot drumul.', s: { obiecte: [et('r1', '📋 ascultăm regulile', 312, 80, '#bfdbfe', 24), et('r2', '🔢 suntem numărați', 312, 170, '#bfdbfe', 24), et('r3', '🤝 am un coleg de pereche', 312, 260, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Cine conduce un grup organizat de copii?', var: ['un adult, de obicei învățătorul', 'copilul cel mai înalt', 'cine ajunge primul'], corect: 'un adult, de obicei învățătorul', bine: 'Corect! Adultul conduce grupul și ia deciziile pe stradă.', rau: 'Pe stradă, un grup de copii este condus mereu de un adult, de obicei de învățător.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe trotuar mergem în coloană, câte doi, unul în spatele altuia. Un adult merge în față, iar altul la capătul coloanei. Așa nu rămâne nimeni în urmă.', s: { obiecte: COLOANA } },
  { c: 'B', poza: 'arata', t: 'Ne ținem pe partea trotuarului dinspre clădiri, departe de bordură. Așa lăsăm loc și celorlalți pietoni să treacă.', s: { obiecte: cu(COLOANA, 'trot', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În coloană nu ieșim din rând, nu ne împingem, nu alergăm și nu ne oprim brusc. Păstrăm un pas de distanță față de perechea din față. Ghiozdanul stă pe spate, iar mâinile sunt libere.', s: { obiecte: [{ k: 'imp', e: '🤼', x: 130, y: 150, m: 90, tai: true }, { k: 'fuga', e: '🏃', x: 312, y: 150, m: 90, tai: true }, { k: 'pas', e: '🚶🚶', x: 494, y: 150, m: 80 }, et('dist', 'un pas distanță', 494, 260, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd ceva interesant într-o vitrină?' },
  { c: 'B', poza: 'arata', t: 'Nu te oprești singur. Spui adultului, iar el hotărăște dacă grupul face o pauză. Dacă te oprești, cei din spate se lovesc de tine sau coboară de pe trotuar ca să te ocolească.', s: { obiecte: [{ k: 'vitrina', e: '🏬', x: 200, y: 160, m: 110 }, et('spun', '🗣️ spun adultului', 440, 160, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Cum mergem în coloană pe trotuar?', var: ['câte doi, fără să ieșim din rând', 'fiecare cum vrea', 'pe marginea bordurii, în fugă'], corect: 'câte doi, fără să ieșim din rând', bine: 'Bravo! Așa grupul rămâne strâns și în siguranță.', rau: 'Dacă fiecare merge cum vrea, grupul se împrăștie. Mergem câte doi, în rând, departe de bordură.' }, s: { obiecte: COLOANA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La trecerea de pietoni, coloana se oprește pe trotuar, la un pas de bordură. Nimeni nu coboară pe carosabil până când adultul nu dă semnalul.', s: { obiecte: TRAV } },
  { c: 'B', poza: 'arata', t: 'Adultul se uită în ambele părți și verifică semaforul. La semafor, așteptăm verdele pentru pietoni. Acolo unde nu e semafor, așteptăm ca mașinile să oprească de tot.', s: { obiecte: cu(TRAV, ['inv', 'sem'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La semnal, traversăm toți odată, doar pe zebră, cu pas vioi, dar fără să alergăm. Nu ne oprim pe trecere și nu ne întoarcem din drum. Un adult stă lângă trecere până ajunge și ultimul copil pe trotuarul celălalt.', s: { obiecte: [...TRAV.slice(0, 3), { k: 'grup', e: '👫👬👭', x: 312, y: 170, m: 50 }, et('nu', 'nu ne oprim pe trecere', 312, 290, '#fde68a', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă suntem foarte mulți și verdele începe să clipească?' },
  { c: 'B', poza: 'arata', t: 'Cei care sunt deja pe trecere merg mai departe, liniștiți, până pe trotuar. Cei care n-au pornit rămân pe trotuar cu adultul și traversează la verdele următor. Grupurile mari traversează pe rând, în grupe mai mici.', s: { obiecte: [et('pe', '🚶 deja pe trecere: merg până pe trotuar', 312, 100, '#bbf7d0', 22), et('nu', '✋ n-am pornit: aștept următorul verde', 312, 200, '#fde68a', 22), et('mic', '👥 grupe mai mici', 312, 290, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'Grupul ajunge la trecere. Ce faceți?', var: ['ne oprim pe trotuar și așteptăm semnalul adultului', 'traversăm imediat, toți în fugă', 'coborâm pe carosabil să vedem mai bine'], corect: 'ne oprim pe trotuar și așteptăm semnalul adultului', bine: 'Corect! Adultul verifică strada și ne spune când pornim.', rau: 'Pe carosabil nu coborâm înainte de semnal. Ne oprim pe trotuar și așteptăm semnalul adultului.' }, s: { obiecte: TRAV } },
  { c: 'B', q: { text: 'Verdele începe să clipească, iar tu n-ai pornit. Ce faci?', var: ['aștept următorul verde cu adultul', 'fug după colegi', 'mă opresc la mijlocul străzii'], corect: 'aștept următorul verde cu adultul', bine: 'Bravo! Colegii te așteaptă pe celălalt trotuar, nu pleacă fără tine.', rau: 'Când verdele clipește, nu mai pornim. Rămâi cu adultul și traversați la verdele următor.' } },
  { c: 'B', poza: 'arata', t: 'Pe trotuarul celălalt, grupul se strânge din nou. Adultul ne numără, apoi pornim mai departe în coloană.', s: { obiecte: [{ k: 'grup', e: '👫👬👭', x: 220, y: 160, m: 60 }, et('nr', '🔢 suntem toți?', 450, 160, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Activitate: în curtea școlii, desenați cu creta o trecere de pietoni. Unul dintre voi joacă rolul semaforului. Exersați mersul în coloană, oprirea la bordură și traversarea la semnalul doamnei învățătoare.', s: { obiecte: [{ k: 'creta', e: '🖍️', x: 150, y: 160, m: 90 }, { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 330, y: 160, m: 40 }, { k: 'sem', e: '🚦', x: 510, y: 160, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu semaforul! Iar la bibliotecă o să ajungem toți împreună.' },
  { c: 'B', q: { text: 'Unde merg adulții care însoțesc coloana?', var: ['unul în față, unul în spate', 'amândoi în spate', 'nicăieri, copiii merg singuri'], corect: 'unul în față, unul în spate', bine: 'Corect! Așa văd tot grupul și nu rămâne nimeni în urmă.', rau: 'Adulții stau la capetele coloanei: unul în față și unul în spate.' }, s: { obiecte: COLOANA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile mersului în grup!', s: { obiecte: [], card: { titlu: '⭐ Mergem în grup', randuri: ['Un adult conduce grupul', 'Mergem în coloană, câte doi, departe de bordură', 'Nu ieșim din rând și nu ne oprim brusc', 'La trecere așteptăm semnalul adultului', 'Traversăm toți odată, pe zebră, fără să ne oprim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'În grup mergem în coloană, câte doi, și traversăm doar la semnalul adultului.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum mergem în grup pe trotuar?', 'în coloană, câte doi', ['împrăștiați', 'în fugă']),
    e('Cine conduce grupul?', 'un adult', ['cel mai grăbit copil', 'nimeni']),
    e('Pe ce parte a trotuarului mergem?', 'dinspre clădiri', ['pe marginea bordurii', 'pe carosabil']),
    e('Vrei să te uiți la o vitrină. Ce faci?', 'spun adultului', ['mă opresc brusc', 'ies din rând']),
    e('Când pornește grupul pe trecere?', 'la semnalul adultului', ['când vrea fiecare', 'când fuge primul']),
    e('Unde traversăm cu grupul?', 'pe trecerea de pietoni', ['printre mașini', 'pe unde e mai aproape']),
    e('Ne oprim pe trecerea de pietoni?', 'nu, mergem până pe trotuar', ['da, să așteptăm colegii', 'da, să ne odihnim']),
    e('Ce face adultul după traversare?', 'numără copiii', ['pleacă repede', 'oprește mașinile']),
    e('Cum se numește colegul cu care mergi alături?', 'coleg de pereche', ['conducătorul grupului', 'însoțitorul adult']),
    e('Grupul e foarte mare. Cum traversează?', 'pe rând, în grupe mai mici', ['toți în fugă', 'pe roșu']),
  ];
}
