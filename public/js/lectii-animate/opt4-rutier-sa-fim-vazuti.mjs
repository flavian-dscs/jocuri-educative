// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Să fim văzuți
// (mijloace de protecție personală, accesorii reflectorizante pentru pieton, echiparea bicicletei pentru noapte). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-sa-fim-vazuti', titlu: 'Să fim văzuți: accesorii reflectorizante pentru pieton și bicicletă', icon: '🦺', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-sa-fim-vazuti'] };
export const CAPITOLE = ['Pornim', 'Cum strălucesc', 'Pietonul vizibil', 'Bicicleta echipată', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const ACCESORII = [
  { k: 'vesta', e: '🦺', l: 'vesta', x: 90, y: 140, m: 80 },
  { k: 'banda', e: '🎗️', l: 'banda pe braț', x: 237, y: 140, m: 80 },
  { k: 'ghioz', e: '🎒', l: 'benzi pe ghiozdan', x: 387, y: 140, m: 80 },
  { k: 'breloc', e: '⭐', l: 'brelocul', x: 534, y: 140, m: 80 },
];
const BICI = [
  { k: 'bici', e: '🚲', x: 312, y: 170, m: 170 },
  et('fata', '⚪ lumină albă în față', 150, 60, '#ffffff', 20),
  et('spate', '🔴 lumină roșie în spate', 474, 60, '#fecdd3', 20),
  et('cat', '🔴 catadioptru roșu în spate', 470, 300, '#fecdd3', 18),
  et('roti', '🟠 catadioptri pe roți, pedale', 180, 300, '#fed7aa', 18),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm cum ne facem văzuți pe stradă, mai ales seara și pe vreme rea.', s: { obiecte: [{ k: 'vesta', e: '🦺', x: 220, y: 170, m: 120 }, { k: 'bici', e: '🚲', x: 420, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă eu văd bine mașina, nu înseamnă că și șoferul mă vede pe mine?' },
  { c: 'B', poza: 'arata', t: 'Nu întotdeauna. Mașina are faruri mari, care se văd de departe. Un copil pe întuneric, fără nimic care să lumineze, se vede foarte greu. De aceea trebuie să ne facem noi văzuți.', s: { obiecte: [{ k: 'masina', e: '🚗', x: 160, y: 160, m: 110 }, et('eu', 'eu o văd ✅', 160, 280, '#bbf7d0', 22), { k: 'copil', e: '🧒', x: 460, y: 160, m: 90 }, et('el', 'mă vede el? ❓', 460, 280, '#fde68a', 22)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Materialele reflectorizante au un secret: trimit lumina farurilor înapoi, spre șofer. Așa, în întuneric, ele strălucesc puternic și șoferul te observă de mult mai departe.', s: { obiecte: [{ k: 'masina', e: '🚗', x: 130, y: 170, m: 110 }, et('raza', '💡 ➡️ ➡️ ➡️', 300, 120, '#fde68a', 26), et('inapoi', '⬅️ ⬅️ ⬅️ ✨', 300, 220, '#bbf7d0', 26), { k: 'vesta', e: '🦺', x: 490, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Culorile fluorescente, ca galbenul aprins sau portocaliul aprins, se văd foarte bine ziua și la amurg. Noaptea însă ajută doar ce este reflectorizant sau ce are lumină proprie.', s: { obiecte: [et('zi', '☀️ ziua: culori fluorescente', 312, 110, '#fef08a', 26), et('noapte', '🌙 noaptea: reflectorizant sau lumină', 312, 230, '#1e293b', 26, '#fff')] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o geacă galbenă aprinsă se vede și noaptea?' },
  { c: 'B', poza: 'arata', t: 'Pe întuneric, fără o bandă reflectorizantă pe ea, nu chiar. De aceea, cele mai bune geci și ghiozdane au și culori aprinse, și benzi reflectorizante.', s: { obiecte: [{ k: 'geaca', e: '🧥', x: 200, y: 170, m: 120 }, et('plus', 'culoare aprinsă ➕ bandă reflectorizantă', 312, 300, '#bbf7d0', 22), { k: 'ghioz', e: '🎒', x: 430, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Cum ne ajută un material reflectorizant?', var: ['trimite lumina farurilor înapoi spre șofer', 'ne încălzește iarna', 'oprește mașinile singur'], corect: 'trimite lumina farurilor înapoi spre șofer', bine: 'Corect! Așa strălucește în întuneric și șoferul te vede de departe.', rau: 'Un material reflectorizant nu oprește mașinile. El trimite lumina farurilor înapoi, ca șoferul să te vadă din timp.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru pietoni sunt multe accesorii: vesta reflectorizantă, banda pe braț sau pe gleznă, benzile de pe ghiozdan și de pe geacă, brelocurile și abțibildurile reflectorizante.', s: { obiecte: ACCESORII } },
  { c: 'B', poza: 'arata', t: 'Le așezăm așa încât să se vadă din față, din spate și din lateral. O bandă pe gleznă sau pe încheietură se mișcă odată cu noi și atrage privirea șoferului.', s: { obiecte: [{ k: 'copil', e: '🚶', x: 312, y: 170, m: 150 }, et('f', 'din față', 120, 90, '#bbf7d0'), et('s', 'din spate', 504, 90, '#bbf7d0'), et('l', 'din lateral', 120, 260, '#bbf7d0'), et('m', 'banda care se mișcă', 504, 260, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Ghiozdanul meu are o bandă reflectorizantă doar în spate.' },
  { c: 'B', poza: 'arata', t: 'Atunci, cu ajutorul unui adult, mai poți pune o bandă pe mâneca gecii sau o brățară reflectorizantă pe braț. Și nu uita: hainele deschise la culoare se văd mai bine decât cele închise.', s: { obiecte: cu(ACCESORII, ['banda', 'ghioz'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e bine să ai accesorii reflectorizante?', var: ['în față, în spate și în lateral', 'doar în buzunar', 'doar sub geacă'], corect: 'în față, în spate și în lateral', bine: 'Bravo! Așa te vede orice șofer, din orice parte ar veni.', rau: 'Un accesoriu ascuns în buzunar nu strălucește. Le punem să se vadă din toate părțile.' }, s: { obiecte: ACCESORII } },
  { c: 'B', poza: 'arata', t: 'Mijloacele de protecție personală ne apără corpul. Pe bicicletă, pe role sau pe trotinetă purtăm cască. La role ajută și genunchierele, cotierele și protecțiile pentru încheieturi.', s: { obiecte: [{ k: 'casca', e: '⛑️', x: 130, y: 160, m: 100 }, { k: 'role', e: '🛼', x: 312, y: 160, m: 100 }, { k: 'trot', e: '🛴', x: 494, y: 160, m: 100 }, et('prot', 'casca se poartă mereu, bine prinsă', 312, 290, '#bbf7d0', 22)] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Bicicleta mea are nevoie și ea de lucruri care strălucesc?' },
  { c: 'B', poza: 'arata', t: 'Da! Pentru drum pe timp de noapte, bicicleta are în față o lumină albă și în spate o lumină roșie. Mai are în spate un catadioptru roșu, iar pe roți și pe pedale are reflectorizante galbene sau portocalii.', s: { obiecte: BICI } },
  { c: 'B', poza: 'arata', t: 'O bicicletă bine echipată are și frâne bune și sonerie. Biciclistul poartă cască și, seara, o vestă reflectorizantă.', s: { obiecte: [...BICI.slice(0, 1), et('frana', '✋ frâne bune', 150, 60, '#bfdbfe', 22), et('son', '🔔 sonerie', 474, 60, '#bfdbfe', 22), et('casca', '⛑️ cască', 150, 300, '#bbf7d0', 22), et('vesta', '🦺 vestă seara', 474, 300, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Ce lumină are bicicleta în spate?', var: ['roșie', 'albă', 'verde'], corect: 'roșie', bine: 'Corect! În față lumina e albă, iar în spate e roșie.', rau: 'Lumina albă este în față. În spate, bicicleta are lumină roșie și un catadioptru roșu.' }, s: { obiecte: cu(BICI, ['spate', 'cat'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ține minte: pe drumurile publice, legea dă voie să meargă cu bicicleta doar copiilor de la paisprezece ani în sus. Până atunci, pedalezi în parc sau pe aleile pentru bicicliști, cu un adult. Și acolo, seara, luminile te ajută să fii văzut.', s: { obiecte: [et('lege', '🚲 pe drumul public: de la 14 ani', 312, 110, '#fde68a', 26), et('acum', '🌳 acum: în parc, cu un adult', 312, 230, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am zece ani. Deci deocamdată pedalez în parc, cu un adult, și port casca.' },
  { c: 'B', q: { text: 'Ce trebuie să aibă bicicleta în față, ca să fie văzută noaptea?', var: ['o lumină albă', 'un steag verde', 'un clopoțel mare'], corect: 'o lumină albă', bine: 'Bravo! Lumina albă din față luminează drumul și te face văzut.', rau: 'Steagul și clopoțelul nu se văd în întuneric. În față, bicicleta are o lumină albă.' }, s: { obiecte: cu(BICI, 'fata', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, verificați seara geaca și ghiozdanul tău. Stingeți lumina într-o cameră și luminați-le cu o lanternă, de la ușă. Ce strălucește? Unde ar mai fi nevoie de o bandă reflectorizantă?', s: { obiecte: [{ k: 'lanterna', e: '🔦', x: 160, y: 170, m: 100 }, et('ce', '✨ ce strălucește?', 430, 120, '#fde68a', 24), et('unde', '➕ unde mai pun o bandă?', 430, 220, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi pun un breloc reflectorizant pe ghiozdan și o brățară pe braț. Așa mă vede oricine!' },
  { c: 'B', q: { text: 'Care accesoriu te face mai vizibil noaptea?', var: ['brățara reflectorizantă', 'o căciulă neagră', 'o geacă bleumarin'], corect: 'brățara reflectorizantă', bine: 'Perfect! Brățara strălucește în lumina farurilor.', rau: 'Culorile închise nu se văd în întuneric. O brățară reflectorizantă strălucește în lumina farurilor.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile celor care vor să fie văzuți!', s: { obiecte: [], card: { titlu: '⭐ Să fim văzuți', randuri: ['Port haine deschise și accesorii reflectorizante', 'Le pun să se vadă din față, din spate și din lateral', 'Bicicleta: lumină albă în față, roșie în spate', 'Catadioptri pe roți și pe pedale', 'Port cască pe bicicletă, role și trotinetă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Accesoriile reflectorizante strălucesc în lumina farurilor. Bicicleta are lumină albă în față și roșie în spate.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un material reflectorizant strălucește în...', 'lumina farurilor', ['întuneric total', 'apă']),
    e('Ce culoare are lumina din față a bicicletei?', 'albă', ['roșie', 'verde']),
    e('Ce culoare are catadioptrul din spate al bicicletei?', 'roșie', ['albastră', 'verde']),
    e('Unde mai punem reflectorizante pe bicicletă?', 'pe roți și pe pedale', ['doar pe sonerie', 'nicăieri']),
    e('Ce purtăm mereu pe bicicletă?', 'casca', ['ochelari de soare', 'căciula']),
    e('Ce haine se văd mai bine seara?', 'cele deschise la culoare', ['cele negre', 'cele maro']),
    e('Care este un accesoriu reflectorizant?', 'vesta reflectorizantă', ['fularul de lână', 'mănușile negre']),
    e('De la ce vârstă poți merge cu bicicleta pe drumul public?', 'de la paisprezece ani', ['de la șase ani', 'de la opt ani'], 'Pe drumurile publice, legea dă voie copiilor să meargă cu bicicleta de la paisprezece ani.'),
    e('Culorile fluorescente se văd bine mai ales...', 'ziua și la amurg', ['noaptea, fără lumină', 'sub pătură']),
    e('De unde trebuie să se vadă accesoriile reflectorizante?', 'din toate părțile', ['doar din spate', 'doar de sus']),
  ];
}
