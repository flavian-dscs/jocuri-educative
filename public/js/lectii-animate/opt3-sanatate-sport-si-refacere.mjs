// Educație pentru sănătate (opțional), clasa a III-a: Sportul ne ajută să creștem armonios (rolul educației fizice și sportive în dezvoltarea armonioasă a organismului; refacerea după efort). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-sport-si-refacere', titlu: 'Sportul ne ajută să creștem armonios; refacerea după efort', icon: '⚽', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-sport-si-refacere'] };
export const CAPITOLE = ['Pornim', 'Ce face sportul', 'Creștem armonios', 'Refacerea după efort', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const FOLOASE = [
  { k: 'mu', e: '💪', l: 'mușchi puternici', x: 120, y: 130, m: 80 },
  { k: 'os', e: '🦴', l: 'oase solide', x: 250, y: 130, m: 80 },
  { k: 'in', e: '🫀', l: 'inimă sănătoasă', x: 380, y: 130, m: 80 },
  { k: 'bu', e: '😄', l: 'bună dispoziție', x: 510, y: 130, m: 80 },
];
const REFACERE = coloanaCuv([['r1', '🚶 mers ușor și respirații adânci'], ['r2', '🙆 întinderi blânde ale mușchilor'], ['r3', '💧 apă, cu înghițituri mici'], ['r4', '🚿 duș și tricou uscat'], ['r5', '😴 hrană bună și somn']], 50, { m: 22, bg: '#bbf7d0' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum ne ajută sportul să creștem frumos și ce facem după efort, ca să ne refacem puterile.' },
  { c: 'C', poza: 'gandeste', t: 'Ora de educație fizică e preferata mea! Dar la ce ne ajută, de fapt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când facem sport, mușchii lucrează și devin mai puternici. Oasele se fac mai solide. Inima și plămânii lucrează mai bine.', s: { obiecte: FOLOASE } },
  { c: 'B', poza: 'arata', t: 'Mișcarea ne aduce și bună dispoziție. După joacă, ne simțim mai veseli, ne concentrăm mai ușor la lecții și dormim mai bine.', s: { obiecte: cu(FOLOASE, 'bu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În sporturile de echipă învățăm să respectăm regulile, să ne ajutăm colegii și să pierdem frumos. Așa ne facem și prieteni noi.', s: { obiecte: rand([['e', '🤝', 'echipă'], ['r', '📏', 'reguli'], ['p', '🫂', 'prieteni']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face sportul pentru corpul nostru?', var: ['face mușchii puternici și oasele solide', 'ne face mereu obosiți', 'nu ajută la nimic'], corect: 'face mușchii puternici și oasele solide', bine: 'Corect! Iar inima și plămânii lucrează mai bine.', rau: 'Mișcarea întărește mușchii și oasele și ajută inima și plămânii.' }, s: { obiecte: FOLOASE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A crește armonios înseamnă că toate părțile corpului se dezvoltă frumos și echilibrat: brațele, picioarele, spatele, burta. De aceea e bine să facem mișcări variate.', s: { obiecte: rand([['a', '🏃', 'alergăm'], ['s', '🤸', 'sărim'], ['i', '🏊', 'înotăm'], ['b', '🚴', 'pedalăm']], 150, { m: 85 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu port un ghiozdan greu. Mă ajută sportul și la asta?' },
  { c: 'B', poza: 'arata', t: 'Sportul ne ajută să ținem spatele drept. Mușchii spatelui și ai burții, când sunt puternici, ne susțin corpul când stăm în bancă și când purtăm ghiozdanul.', s: { obiecte: [{ k: 'sp', e: '🧍', x: 200, y: 150, m: 130 }, et('dr', 'spatele drept', 430, 150, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'Ca să ajutăm spatele, purtăm ghiozdanul pe amândoi umerii și punem în el doar ce ne trebuie în ziua aceea.', s: { obiecte: [{ k: 'g', e: '🎒', x: 312, y: 150, m: 140, l: 'pe amândoi umerii' }] } },
  { c: 'B', poza: 'arata', t: 'Medicii spun că un copil are nevoie de cel puțin o oră de mișcare în fiecare zi. Pot fi ora de sport, joaca în curte, mersul pe jos sau pe bicicletă.', s: { obiecte: [{ k: 'c', e: '⏰', x: 312, y: 120, m: 120 }, et('o', 'cel puțin 1 oră de mișcare pe zi', 312, 270, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'De ce e bine să facem mișcări variate?', var: ['ca tot corpul să crească armonios', 'ca să obosim mai repede', 'ca să avem mai puțini prieteni'], corect: 'ca tot corpul să crească armonios', bine: 'Bravo! Mișcările variate lucrează toate părțile corpului.', rau: 'Mișcările variate ajută toate părțile corpului să se dezvolte echilibrat.' } },
  { c: 'B', poza: 'arata', t: 'Înainte de efort facem încălzirea: mișcări ușoare, ca mușchii să se pregătească. Folosim echipament potrivit: încălțăminte sport și haine lejere.', s: { obiecte: rand([['i', '🙆', 'încălzirea'], ['t', '👟', 'pantofi sport'], ['h', '👕', 'haine lejere']], 150, { m: 90 }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'După ce alerg mult, transpir și obosesc. Ce fac atunci?' },
  { c: 'B', poza: 'arata', t: 'După efort, corpul are nevoie de refacere, adică să-și revină și să-și refacă puterile. Iată cum îl ajutăm.', s: { obiecte: REFACERE } },
  { c: 'B', poza: 'arata', t: 'Nu ne oprim brusc. Mergem încet câteva minute și respirăm adânc, ca inima să se liniștească. Apoi facem întinderi blânde ale mușchilor.', s: { obiecte: cu(REFACERE, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai terminat o cursă. Ce faci imediat?', var: ['merg încet și respir adânc', 'mă așez direct pe pământul rece', 'încep imediat altă cursă'], corect: 'merg încet și respir adânc', bine: 'Corect! Așa inima se liniștește încet.', rau: 'După efort nu ne oprim brusc și nu stăm transpirați la rece. Mergem încet și respirăm adânc.' } },
  { c: 'B', poza: 'arata', t: 'Bem apă, cu înghițituri mici, nu foarte rece. Ne schimbăm tricoul transpirat și nu stăm transpirați în curent. Acasă facem un duș.', s: { obiecte: cu(REFACERE, ['r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce bem după efort?', var: ['apă, cu înghițituri mici', 'suc foarte rece, dintr-o suflare', 'nimic toată ziua'], corect: 'apă, cu înghițituri mici', bine: 'Perfect! Apa înlocuiește ce am pierdut prin transpirație.', rau: 'Prin transpirație pierdem apă. O bem încet, cu înghițituri mici, nu foarte rece.' }, s: { obiecte: REFACERE } },
  { c: 'B', poza: 'arata', t: 'Refacerea continuă cu o masă sănătoasă și cu un somn bun. În somn, mușchii se refac și cresc. După o zi cu mult efort, alegem o activitate liniștită.', s: { obiecte: cu(REFACERE, 'r5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ajută mușchii să se refacă după o zi cu mult sport?', var: ['un somn bun', 'jocul pe tabletă până târziu', 'încă un antrenament seara'], corect: 'un somn bun', bine: 'Bravo! În somn, mușchii se refac și cresc.', rau: 'Tableta și antrenamentele în plus obosesc corpul. Mușchii se refac în somn.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: după joaca de azi, fă exercițiul de revenire. Mergi încet prin cameră. Inspiră pe nas cât numeri în gând până la patru, apoi expiră încet pe gură. Repetă de cinci ori, apoi bea un pahar cu apă.', s: { obiecte: rand([['m', '🚶', 'merg încet'], ['r', '🌬️', 'inspir, expir'], ['a', '💧', 'un pahar cu apă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut exercițiul! Inima mea bate iar liniștit.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mișcare în fiecare zi și refacere după efort!', s: { obiecte: [], card: { titlu: '⭐ Sport și refacere', randuri: ['Sportul întărește mușchii, oasele, inima', 'Mișcări variate: creștem armonios', 'Încălzire înainte, revenire după efort', 'Apă, tricou uscat, hrană bună, somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sportul ne ajută să creștem armonios. După efort ne refacem: mers ușor, apă, haine uscate, somn.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('💪 Sportul face mușchii...', 'mai puternici', ['mai slabi', 'mai mici']),
    e('A crește armonios înseamnă...', 'toate părțile corpului se dezvoltă echilibrat', ['doar picioarele cresc', 'nu ne mișcăm deloc']),
    e('Câtă mișcare îi trebuie zilnic unui copil?', 'cel puțin o oră', ['cinci minute', 'deloc'], 'Medicii spun: cel puțin o oră de mișcare în fiecare zi.'),
    e('Înainte de efort facem...', 'încălzirea', ['un pui de somn', 'temele']),
    e('După o cursă, ne oprim...', 'treptat, mergând încet', ['brusc, pe pământul rece', 'niciodată']),
    e('💧 După efort bem...', 'apă, cu înghițituri mici', ['suc foarte rece, repede', 'nimic']),
    e('👕 După sport, tricoul transpirat îl...', 'schimbăm cu unul uscat', ['păstrăm toată ziua', 'udăm și mai tare']),
    e('😴 În somn, mușchii...', 'se refac', ['obosesc mai tare', 'dispar']),
    e('Sporturile de echipă ne învață să...', 'respectăm regulile', ['ne certăm', 'nu ne ajutăm']),
    e('Mușchii puternici ai spatelui ne ajută să...', 'stăm drepți', ['stăm cocoșați', 'ne doară spatele']),
  ];
}
