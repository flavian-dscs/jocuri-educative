// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Pe ceață, noaptea, pe vânt și ploaie
// (vizibilitatea redusă, riscurile pe timp de noapte, pe ceață, pe ploaie și pe vânt puternic). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-conditii-speciale', titlu: 'Pe ceață, noaptea, pe vânt și ploaie: riscuri pe drum', icon: '🌫️', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-conditii-speciale'] };
export const CAPITOLE = ['Pornim', 'Noaptea', 'Ceața', 'Ploaia și vântul', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const VREMI = [
  { k: 'noapte', e: '🌙', l: 'noaptea', x: 90, y: 150, m: 80 },
  { k: 'ceata', e: '🌫️', l: 'ceața', x: 237, y: 150, m: 80 },
  { k: 'ploaie', e: '🌧️', l: 'ploaia', x: 387, y: 150, m: 80 },
  { k: 'vant', e: '💨', l: 'vântul', x: 534, y: 150, m: 80 },
];
const NOAPTE = [{ k: 'masina', e: '🚗', x: 130, y: 190, m: 110 }, et('far', '💡 farurile', 130, 90, '#fde68a', 22), { k: 'inchis', e: '🧍', x: 360, y: 190, m: 90 }, et('negru', 'haine închise: se vede târziu', 360, 300, '#374151', 20, '#fff'), { k: 'deschis', e: '🦺', x: 520, y: 190, m: 90 }, et('alb', 'se vede devreme', 520, 300, '#bbf7d0', 20)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre drum pe vreme grea: noaptea, pe ceață, pe ploaie și pe vânt puternic.', s: { obiecte: VREMI } },
  { c: 'C', poza: 'gandeste', t: 'Iarna, când plec de la școală, deja se întunecă. Este mai greu pe stradă atunci?' },
  { c: 'B', poza: 'arata', t: 'Da. Noaptea, ceața, ploaia puternică și ninsoarea aduc vizibilitate redusă. Asta înseamnă că vedem mai greu în jur și că și ceilalți ne văd mai greu.', s: { obiecte: [...VREMI, et('viz', '👀 vedem mai puțin, suntem văzuți mai puțin', 312, 290, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Ce înseamnă vizibilitate redusă?', var: ['vedem și suntem văzuți mai greu', 'drumul devine mai scurt', 'mașinile nu mai circulă'], corect: 'vedem și suntem văzuți mai greu', bine: 'Corect! Pe vreme grea vedem mai puțin și suntem văzuți mai târziu.', rau: 'Drumul și mașinile rămân la fel. Doar că vedem mai puțin și ceilalți ne văd mai greu.' }, s: { obiecte: VREMI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Noaptea, șoferul vede bine doar ce luminează farurile. Un pieton îmbrăcat în haine închise la culoare se vede abia când mașina e foarte aproape.', s: { obiecte: NOAPTE } },
  { c: 'B', poza: 'arata', t: 'Un pieton cu haine deschise la culoare și cu ceva reflectorizant se vede de mult mai departe. Șoferul are timp să încetinească.', s: { obiecte: cu(NOAPTE, ['deschis', 'alb'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și noi vedem mai greu pe întuneric: o groapă, o bordură, o bicicletă fără lumini. Iar farurile mașinilor care vin din față ne pot orbi pentru o clipă.', s: { obiecte: [{ k: 'groapa', e: '🕳️', x: 130, y: 160, m: 90 }, { k: 'bici', e: '🚲', x: 312, y: 160, m: 90 }, { k: 'far2', e: '🔦', x: 494, y: 160, m: 90 }, et('g', 'groapa', 130, 270, '#e5e7eb'), et('b', 'bicicleta fără lumini', 312, 270, '#e5e7eb'), et('o', 'lumina care orbește', 494, 270, '#e5e7eb')] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă trebuie să merg pe stradă seara?' },
  { c: 'B', poza: 'arata', t: 'Seara mergi împreună cu un adult, pe trotuar, pe străzi bine luminate. Porți haine deschise la culoare și un accesoriu reflectorizant. Traversezi doar pe trecerea de pietoni.', s: { obiecte: [et('s1', '🧑 cu un adult', 312, 70, '#bbf7d0', 24), et('s2', '💡 pe străzi luminate', 312, 140, '#bbf7d0', 24), et('s3', '🦺 haine deschise, reflectorizante', 312, 210, '#bbf7d0', 24), et('s4', '🦓 doar pe trecerea de pietoni', 312, 280, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'De ce este în pericol noaptea un pieton îmbrăcat în negru?', var: ['șoferul îl vede prea târziu', 'mașinile nu au faruri', 'trotuarul nu se vede'], corect: 'șoferul îl vede prea târziu', bine: 'Bravo! Hainele închise la culoare nu se văd în întuneric, iar șoferul nu mai are timp să încetinească.', rau: 'Mașinile au faruri, dar hainele închise la culoare se văd foarte târziu. De aceea purtăm haine deschise și ceva reflectorizant.' }, s: { obiecte: NOAPTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ceața este ca un nor coborât lângă pământ. Prin ceață vedem doar puțin în față. Mașinile par să apară dintr-odată, iar șoferii ne zăresc și ei târziu.', s: { obiecte: [{ k: 'ceata', e: '🌫️', x: 312, y: 110, m: 140 }, { k: 'masina', e: '🚙', x: 470, y: 230, m: 80 }, { k: 'om', e: '🧒', x: 160, y: 230, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Pe ceață, înainte să traversăm, ne oprim pe trotuar și așteptăm puțin mai mult. Ne uităm atent și ascultăm. Traversăm doar pe trecerea de pietoni, la semafor dacă este unul, mergând repede, dar fără să alergăm.', s: { obiecte: [et('c1', '✋ mă opresc', 312, 80, '#fde68a', 26), et('c2', '👀 privesc și 👂 ascult', 312, 170, '#fde68a', 26), et('c3', '🦓 trec pe zebră, fără să alerg', 312, 260, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Este ceață. Cum traversezi strada?', var: ['pe trecere, după ce privesc și ascult', 'repede, pe unde e mai aproape', 'printre mașinile oprite'], corect: 'pe trecere, după ce privesc și ascult', bine: 'Perfect! Pe ceață avem nevoie de mai multă răbdare și atenție.', rau: 'Prin ceață, șoferii ne văd târziu. Traversăm doar pe trecerea de pietoni, după ce ne uităm și ascultăm atent.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe ploaie, carosabilul devine alunecos. O mașină frânează mai greu pe drumul ud și are nevoie de mai mult loc ca să se oprească.', s: { obiecte: [{ k: 'ploaie', e: '🌧️', x: 160, y: 120, m: 110 }, { k: 'masina', e: '🚗', x: 400, y: 150, m: 110 }, et('fr', 'pe ud, oprește mai greu', 400, 270, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Umbrela și gluga ne pot ascunde mașinile care vin din lateral. Înainte să traversăm, ridicăm umbrela și întoarcem bine capul în ambele părți. Și stăm departe de bordură, ca să nu fim stropiți.', s: { obiecte: [{ k: 'umbrela', e: '☂️', x: 200, y: 160, m: 110 }, et('u1', '↔️ întorc bine capul', 440, 120, '#fde68a', 24), et('u2', 'departe de bordură', 440, 220, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Vântul puternic ne poate împinge și ne poate smulge umbrela din mână. Poate rupe crengi sau poate dărâma obiecte. Pe vânt puternic, ne ferim de copacii mari, de schele și de panourile mari.', s: { obiecte: [{ k: 'vant', e: '💨', x: 130, y: 160, m: 100 }, { k: 'copac', e: '🌳', x: 312, y: 160, m: 100 }, { k: 'schela', e: '🏗️', x: 494, y: 160, m: 100 }, et('fer', 'mă feresc de ele', 403, 280, '#fecdd3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Mie mi-a zburat odată șapca pe stradă, din cauza vântului.' },
  { c: 'B', poza: 'arata', t: 'Atunci nu alergi după ea pe carosabil, niciodată. Rămâi pe trotuar și rogi un adult să te ajute. O șapcă se poate înlocui oricând.', s: { obiecte: [{ k: 'sapca', e: '🧢', x: 200, y: 160, m: 90 }, { k: 'fuga', e: '🏃', x: 330, y: 160, m: 90, tai: true }, et('adult', '🧑 chem un adult', 480, 160, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Vântul îți smulge umbrela și o duce pe stradă. Ce faci?', var: ['rămân pe trotuar și chem un adult', 'fug după ea pe carosabil', 'sar repede de pe bordură'], corect: 'rămân pe trotuar și chem un adult', bine: 'Bravo! Siguranța ta e mai importantă decât orice umbrelă.', rau: 'Când alergi după un lucru, nu mai vezi mașinile. Rămâi pe trotuar și cere ajutorul unui adult.' } },
  { c: 'B', q: { text: 'De ce frânează mai greu o mașină pe ploaie?', var: ['drumul ud este alunecos', 'ploaia împinge mașina', 'șoferul nu vede semaforul'], corect: 'drumul ud este alunecos', bine: 'Corect! Pe drumul ud, roțile alunecă mai ușor și mașina se oprește mai greu.', rau: 'Ploaia face drumul alunecos. De aceea mașina are nevoie de mai mult loc ca să se oprească.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: într-o seară, împreună cu un adult, privește strada de la fereastră. Observă care oameni se văd bine și care abia se văd. Ce haine poartă cei care se văd bine?', s: { obiecte: [{ k: 'fereastra', e: '🪟', x: 200, y: 160, m: 120 }, et('a1', 'se văd bine: ...', 440, 120, '#bbf7d0', 24), et('a2', 'abia se văd: ...', 440, 220, '#e5e7eb', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu deja: cei cu haine albe și cu benzi care strălucesc se văd cel mai bine!' },
  { c: 'B', q: { text: 'Care dintre acestea aduce vizibilitate redusă?', var: ['ceața', 'o zi senină', 'soarele de dimineață'], corect: 'ceața', bine: 'Bravo! Ceața, noaptea, ploaia puternică și ninsoarea reduc vizibilitatea.', rau: 'Într-o zi senină vedem bine. Ceața este cea care ne acoperă privirea.' }, s: { obiecte: VREMI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile pentru vreme grea!', s: { obiecte: [], card: { titlu: '⭐ Pe vreme grea', randuri: ['Noaptea: haine deschise și ceva reflectorizant', 'Pe ceață: mă opresc, privesc și ascult', 'Pe ploaie: mașinile frânează mai greu', 'Pe vânt: mă feresc de copaci și schele', 'Nu alerg niciodată pe stradă după un lucru'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Pe vreme grea vedem mai puțin și suntem văzuți mai greu. Suntem mai atenți și mai răbdători.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă vizibilitate redusă?', 'vedem mai greu în jur', ['vedem mai departe', 'drumul e liber']),
    e('Ce haine se văd cel mai bine noaptea?', 'deschise, cu benzi reflectorizante', ['negre', 'gri închis'], 'Hainele deschise și benzile reflectorizante se văd în lumina farurilor.'),
    e('Cu cine mergi pe stradă seara?', 'cu un adult', ['singur', 'cu un frate mai mic']),
    e('Pe ceață, înainte să traversezi...', 'privești și asculți atent', ['alergi repede', 'închizi ochii']),
    e('Pe ploaie, o mașină se oprește...', 'mai greu', ['mai ușor', 'pe loc'], 'Drumul ud este alunecos, iar mașina are nevoie de mai mult loc ca să se oprească.'),
    e('Ce poate ascunde mașinile care vin din lateral?', 'umbrela și gluga', ['vesta reflectorizantă', 'ghetele']),
    e('Pe vânt puternic, de ce ne ferim?', 'de copacii mari și de schele', ['de trecerea de pietoni', 'de trotuar']),
    e('Vântul îți duce șapca pe stradă. Ce faci?', 'chem un adult', ['alerg după ea', 'sar în stradă'], 'Nu alergăm niciodată pe carosabil după un lucru. Cerem ajutorul unui adult.'),
    e('Unde traversăm pe vreme grea?', 'pe trecerea de pietoni', ['pe unde e mai aproape', 'printre mașini']),
    e('Pe ce străzi mergem seara?', 'pe străzi bine luminate', ['pe străzi întunecate', 'pe scurtături pustii']),
  ];
}
