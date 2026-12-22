// Opțional „De-a arhitectura”, clasa a III-a: Pe măsura mea – proporțiile omului (brațele întinse cât înălțimea,
// capul față de corp la copil și la adult) și ergonomia (scaunul, masa, treptele, clanța; mobila din camera mea și măsurile mele). Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-proportii', titlu: 'Pe măsura mea: proporțiile omului și ergonomia', icon: '🪑', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-proportii-ergonomie'] };
export const CAPITOLE = ['Pornim', 'Proporțiile corpului', 'Ergonomia', 'Camera mea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const BRATE = [{ k: 'om', e: '🙆', x: 312, y: 150, m: 170 }, et('lat', '↔ brațele întinse', 312, 290, '#bfdbfe', 24), et('inalt', '↕ înălțimea', 110, 150, '#bbf7d0', 24)];
const SCAUN = [
  { k: 'sc', e: '🪑', x: 170, y: 160, m: 150 },
  et('s1', '👣 tălpile pe podea', 440, 80, '#bbf7d0', 22),
  et('s2', '🦵 genunchii îndoiți', 440, 150, '#bbf7d0', 22),
  et('s3', '🔙 spatele sprijinit', 440, 220, '#bbf7d0', 22),
  et('s4', '💪 coatele la masă', 440, 290, '#bbf7d0', 22),
];
const PE_MASURA = [{ k: 'trepte', e: '🪜', l: 'trepte joase', x: 130, y: 150, m: 100 }, { k: 'clanta', e: '🚪', l: 'clanța la îndemână', x: 312, y: 150, m: 100 }, { k: 'chiuveta', e: '🚰', l: 'chiuveta la înălțime', x: 494, y: 150, m: 100 }];
const MOBILA = [
  { k: 'pat', e: '🛏️', l: 'patul', x: 120, y: 140, m: 90 }, { k: 'birou', e: '🪑', l: 'scaunul și masa', x: 312, y: 140, m: 90 }, { k: 'raft', e: '📚', l: 'raftul', x: 504, y: 140, m: 90 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știai că ușile, scaunele și scările au mărimea lor datorită corpului nostru? Azi descoperim cum se potrivesc clădirile cu oamenii.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică? O ușă e doar o ușă.' },
  { c: 'B', poza: 'arata', t: 'Gândește-te: o ușă mai joasă decât un om ar fi incomodă. O masă înaltă cât un dulap n-ar fi bună de nimic. Arhitecții pornesc mereu de la măsurile omului.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 220, y: 150, m: 160 }, { k: 'om', e: '🧍', x: 400, y: 170, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, un secret al corpului. Întinde-ți brațele în lături. Distanța de la vârful degetelor unei mâini până la vârful degetelor celeilalte este cam cât înălțimea ta!', s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'Un pictor și inventator de demult, Leonardo da Vinci, a desenat un om cu brațele întinse, într-un cerc și într-un pătrat, ca să arate cum se potrivesc măsurile corpului.', s: { obiecte: [{ k: 'cerc', w: '◯', x: 312, y: 170, m: 300, c: '#fde68a' }, { k: 'om', e: '🙆', x: 312, y: 170, m: 150 }] } },
  { c: 'B', q: { text: 'Dacă îți întinzi brațele, distanța de la un vârf de deget la celălalt este cam...', var: ['cât înălțimea ta', 'cât un creion', 'de zece ori înălțimea ta'], corect: 'cât înălțimea ta', bine: 'Corect! Brațele întinse măsoară cam cât înălțimea noastră.', rau: 'Încearcă cu un coleg și o sfoară: brațele întinse sunt cam cât înălțimea ta.' }, s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Și la mine, și la bunicul e la fel?' },
  { c: 'B', poza: 'arata', t: 'Da, la aproape toți oamenii. Dar unele proporții se schimbă cu vârsta. La un copil, capul este mare față de corp. Pe măsură ce crești, corpul se lungește mai mult decât capul.', s: { obiecte: [{ k: 'copil', e: '🧒', l: 'copil', x: 220, y: 200, m: 100 }, { k: 'adult', e: '🧑', l: 'adult', x: 420, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Proporția înseamnă cum se potrivesc mărimile unor părți între ele. Și corpul nostru, și o clădire frumoasă au părți bine potrivite.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ergonomia este știința care potrivește obiectele și locurile cu corpul omului, ca să le folosim ușor, fără să obosim și fără să ne doară spatele.', s: { obiecte: [et('erg', 'ergonomia', 312, 90, '#fde68a', 40), et('erg2', 'obiectele potrivite cu corpul', 312, 200, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'Uite cum stai bine la masă. Tălpile ating podeaua. Genunchii sunt îndoiți cam ca un colț de carte. Spatele se sprijină de spătar, iar coatele ajung ușor pe masă.', s: { obiecte: SCAUN } },
  { c: 'B', q: { text: 'Cum stai bine pe scaun?', var: ['cu tălpile pe podea și spatele sprijinit', 'cu picioarele atârnând în aer', 'ghemuit pe marginea scaunului'], corect: 'cu tălpile pe podea și spatele sprijinit', bine: 'Bravo! Așa poți lucra mult fără să obosești.', rau: 'Când picioarele atârnă sau stai pe margine, obosești repede. Stai cu tălpile pe podea și spatele sprijinit.' }, s: { obiecte: SCAUN } },
  { c: 'B', poza: 'arata', t: 'Ergonomia e peste tot. Treptele sunt joase, ca să urcăm ușor. Clanța este la îndemâna mâinii. Chiuveta e la o înălțime bună pentru spălat pe mâini.', s: { obiecte: PE_MASURA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce la grădiniță mesele și scaunele erau atât de mici?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că au fost gândite pe măsura copiilor mici! Mobilierul unei grădinițe e mai mic decât cel dintr-un birou pentru adulți.', s: { obiecte: [{ k: 'mic', e: '🪑', l: 'grădiniță', x: 220, y: 200, m: 70 }, { k: 'mare', e: '🪑', l: 'birou', x: 420, y: 170, m: 140 }] } },
  { c: 'B', q: { text: 'De ce sunt mai mici mesele și scaunele la grădiniță?', var: ['sunt pe măsura copiilor mici', 'nu era loc', 'așa e moda'], corect: 'sunt pe măsura copiilor mici', bine: 'Corect! Mobilierul se potrivește cu corpul celor care îl folosesc.', rau: 'Nu e vorba de loc sau de modă. Mobilierul se face pe măsura celor care îl folosesc.' } },
  { c: 'B', q: { text: 'Ce studiază ergonomia?', var: ['cum potrivim obiectele cu corpul', 'cum cresc plantele', 'cum zboară păsările'], corect: 'cum potrivim obiectele cu corpul', bine: 'Perfect! Ergonomia potrivește obiectele și locurile cu corpul omului.', rau: 'Plantele și păsările le studiază alte științe. Ergonomia potrivește obiectele cu corpul omului.' }, s: { obiecte: PE_MASURA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o activitate de acasă. Cere ajutorul unui adult și măsoară-ți înălțimea. Apoi măsurați împreună înălțimea scaunului, a mesei la care scrii și a patului tău.', s: { obiecte: MOBILA, creta: ['Eu: ... cm', 'Scaunul: ... cm · Masa: ... cm'] } },
  { c: 'B', poza: 'arata', t: 'Apoi așază-te la masă. Ating tălpile podeaua? Ajung coatele ușor pe masă? Ajungi {singur} la raftul cu cărți fără să te urci pe ceva?' },
  { c: 'C', poza: 'bucuros', t: 'La mine picioarele nu ating podeaua! Pot să pun o cutie sau un scăunel sub ele?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un suport sub picioare e o soluție bună de ergonomie. Spune-le părinților ce ai descoperit. Poate mutați împreună cărțile pe un raft mai jos.', s: { obiecte: [{ k: 'sc', e: '🪑', x: 250, y: 140, m: 130 }, { k: 'cut', e: '📦', l: 'suport', x: 380, y: 250, m: 60 }], creta: [] } },
  { c: 'B', q: { text: 'Picioarele tale atârnă când stai la masă. Ce soluție alegi?', var: ['pun un suport sub picioare', 'stau în picioare toată ziua', 'nu fac nimic'], corect: 'pun un suport sub picioare', bine: 'Bravo! Cu un suport, tălpile se sprijină și stai mai bine.', rau: 'Stând așa, obosești. Un suport sub picioare rezolvă problema.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: casele și obiectele bune sunt pe măsura omului!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pe măsura mea', randuri: ['Brațele întinse sunt cam cât înălțimea mea.', 'Ergonomia potrivește obiectele cu corpul omului.', 'Stau la masă cu tălpile pe podea și spatele sprijinit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ergonomia potrivește obiectele și locurile cu corpul omului.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Brațele întinse măsoară cam cât...', 'înălțimea ta', ['un pix', 'jumătate din înălțimea ta'], 'Încearcă cu o sfoară: brațele întinse sunt cam cât înălțimea ta.'),
    e('Proporția arată cum se potrivesc...', 'mărimile părților între ele', ['culorile cu sunetele', 'zilele săptămânii'], 'Proporția: cum se potrivesc mărimile părților unui întreg.'),
    e('La un copil, capul față de corp este...', 'mai mare decât la adult', ['mai mic decât la adult', 'la fel ca un pumn'], 'La copii, capul e mare față de corp. Corpul crește mai mult.'),
    e('Ergonomia potrivește obiectele cu...', 'corpul omului', ['vremea de afară', 'culoarea pereților']),
    e('Când stai bine la masă, tălpile...', 'ating podeaua', ['atârnă în aer', 'stau pe masă'], 'Tălpile pe podea, spatele sprijinit, coatele ușor pe masă.'),
    e('Treptele unei scări bune sunt...', 'joase, ușor de urcat', ['cât un scaun de înalte', 'fiecare de altă mărime'], 'Treptele joase și egale se urcă ușor.'),
    e('De ce e chiuveta din grădiniță mai joasă?', 'ca să ajungă copiii mici', ['ca să curgă apa mai repede', 'ca să fie mai frumoasă'], 'Obiectele sunt pe măsura celor care le folosesc.'),
    e('Picioarele nu ating podeaua. Ce ajută?', 'un suport sub picioare', ['un scaun mai înalt', 'o pernă pe masă'], 'Un suport sub picioare te ajută să stai bine.'),
    e('O ușă mai joasă decât omul ar fi...', 'incomodă', ['foarte ergonomică', 'mai sigură pentru toți'], 'Arhitecții pornesc de la măsurile omului.'),
  ];
}
