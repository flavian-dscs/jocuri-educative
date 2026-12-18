// Educație fizică, clasa I: Atletism: alergarea de rezistență, startul din picioare, aruncarea mingii de oină. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-atletism', titlu: 'Atletism: rezistență, start și oină', icon: '🏃', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-atletism'] };
export const CAPITOLE = ['Pornim', 'Rezistența', 'Startul', 'Mingea de oină', 'Regula'];

const COMENZI = coloanaCuv([['c1', 'Pe locuri!'], ['c2', 'Atenție!'], ['c3', 'Start!']], 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi intrăm pe pista de atletism: alergăm mult, pornim corect și aruncăm mingea de oină.' },
  { c: 'B', poza: 'arata', t: 'Atletismul e sportul alergărilor, săriturilor și aruncărilor. E unul dintre cele mai vechi sporturi din lume.', s: { obiecte: rand([['al', '🏃', 'alergări'], ['sa', '🦘', 'sărituri'], ['ar', '⚾', 'aruncări']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alergarea de rezistență: alergăm mai mult timp, dar mai încet, în același ritm de la început până la sfârșit.', s: { obiecte: [{ k: 'iep', e: '🐇', x: 200, y: 150, m: 110 }, { k: 'ritm', w: 'ușor și în ritm', box: true, m: 28, x: 420, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Cum știm că alergăm bine? Putem spune câteva cuvinte în timp ce alergăm. Respirăm liniștit, în ritmul pașilor.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă obosesc tare?' },
  { c: 'B', poza: 'bucuros', t: 'Încetinești sau mergi câțiva pași, apoi continui. Iar dacă te doare ceva, te oprești și îi spui profesorului.' },
  { c: 'B', q: { text: 'Cum alergăm la rezistență?', var: ['ușor, în același ritm', 'cât de repede putem', 'pe sărite'], corect: 'ușor, în același ritm', bine: 'Corect! Așa ne ajunge puterea până la capăt.', rau: 'La rezistență alergăm ușor, în același ritm.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Startul din picioare: la pe locuri punem un picior în față, chiar înainte de linie, fără s-o călcăm. Celălalt picior stă în spate.', s: { obiecte: cu(COMENZI, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La atenție ne aplecăm puțin înainte și stăm nemișcați. Brațul opus piciorului din față stă îndoit înainte, ca la mers.', s: { obiecte: cu(COMENZI, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Piciorul stâng e în față. Ce braț stă înainte?', var: ['dreptul', 'stângul', 'amândouă'], corect: 'dreptul', bine: 'Bravo! Brațul opus piciorului din față.', rau: 'Brațul opus stă înainte: piciorul stâng în față, brațul drept înainte.' } },
  { c: 'B', poza: 'arata', t: 'Cine pornește înainte de semnal face start greșit. Toți se întorc la linie și cursa se reia.', s: { obiecte: cu(COMENZI, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cineva pornește înainte de semnal. Ce se întâmplă?', var: ['cursa se reia', 'câștigă cursa', 'primește medalie'], corect: 'cursa se reia', bine: 'Corect! Pornim doar la semnal.', rau: 'Startul înainte de semnal e greșit, iar cursa se reia.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Oina e sportul național al României! Se joacă între două echipe, cu o minge mică și o bâtă de lemn.', s: { obiecte: [{ k: 'ro', e: '🇷🇴', x: 200, y: 140, m: 100 }, { k: 'oina', e: '⚾', x: 424, y: 140, m: 90, l: 'mingea de oină' }] } },
  { c: 'B', poza: 'arata', t: 'La atletism aruncăm mingea de oină cât mai departe: ducem brațul înapoi, pe sus, și o aruncăm înainte și în sus, pe deasupra umărului.', s: { obiecte: coloanaCuv([['o1', '1. Brațul înapoi, sus'], ['o2', '2. Piciorul opus în față'], ['o3', '3. Arunc înainte și în sus']], 110) } },
  { c: 'B', poza: 'arata', t: 'Aruncăm doar afară, pe teren, cu profesorul, iar colegii stau în spatele celui care aruncă. Acasă doar imităm mișcarea, cu mâna goală.' },
  { c: 'C', poza: 'bucuros', t: 'Fac mișcarea cu mâna goală: brațul înapoi, apoi înainte și în sus!' },
  { c: 'B', q: { text: 'Unde stau colegii când cineva aruncă mingea de oină?', var: ['în spatele aruncătorului', 'în fața aruncătorului', 'lângă minge'], corect: 'în spatele aruncătorului', bine: 'Corect! Așa nu îi lovește mingea.', rau: 'Colegii stau în spatele celui care aruncă, ca să nu fie loviți.' } },
  { c: 'B', q: { text: 'Care este sportul național al României?', var: ['oina', 'baschetul', 'tenisul'], corect: 'oina', bine: 'Bravo! Oina se joacă de sute de ani la noi.', rau: 'Sportul național al României este oina.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la rezistență alergăm ușor și în ritm, pornim doar la semnal și aruncăm mingea de oină doar afară, cu profesorul.', s: { obiecte: [], card: { titlu: '⭐ Atletism', randuri: ['Rezistență: ușor, în ritm', 'Start: pornesc doar la semnal', 'Oina: arunc departe, afară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La rezistență alergăm ușor și în ritm. La start pornim doar la semnal. Mingea de oină o aruncăm afară, cu colegii în spatele nostru.' });
  return [
    e('La alergarea de rezistență alergăm...', null, 'ușor, în ritm', ['cât mai repede', 'cu opriri dese']),
    e('Pe locuri, atenție... Ce urmează?', 'Pe locuri, atenție, și apoi ce comandă urmează?', 'start', ['stop', 'pauză']),
    e('🇷🇴 Sportul național al României este...', 'Care este sportul național al României?', 'oina', ['fotbalul', 'schiul']),
    e('⚾ Mingea de oină o aruncăm...', 'Unde aruncăm mingea de oină?', 'afară, cu profesorul', ['în casă', 'spre colegi']),
    e('Cine pornește înainte de semnal face...', null, 'start greșit', ['record', 'pauză']),
    e('Dacă mă doare ceva când alerg...', null, 'mă opresc și spun', ['alerg mai tare', 'nu spun nimic']),
  ];
}
