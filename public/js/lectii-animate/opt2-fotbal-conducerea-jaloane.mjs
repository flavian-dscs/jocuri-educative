// Ora de fotbal (opțional), clasa a II-a: conducerea mingii cu interiorul labei și cu șiretul plin (atingeri mici,
// mingea aproape, privirea ridicată din când în când); șutul la poartă de pe loc și din deplasare; proba de evaluare:
// conducerea mingii printre 3 jaloane aflate la 2 metri unul de celălalt, urmată de șutul la poartă din deplasare.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-conducerea-jaloane', titlu: 'Conducerea mingii printre jaloane și șutul', icon: '🔺', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-conducerea-printre-jaloane'] };
export const CAPITOLE = ['Pornim', 'Conducerea', 'Printre jaloane', 'Șutul la poartă', 'Regula'];

const START = rand([['con', '🏃', 'conducem mingea'], ['jal', '🔺', 'printre jaloane'], ['sut', '🥅', 'șut la poartă']], 170, { m: 90 });
const CONDUCERE = coloanaCuv([
  ['c1', 'atingeri mici: mingea rămâne aproape'],
  ['c2', 'cu interiorul: control bun la ocolire'],
  ['c3', 'cu șiretul plin: în linie dreaptă, mai repede'],
  ['c4', 'privim mingea, dar ridicăm des ochii'],
], 90, { m: 22 }, 70);
const TRASEU = [
  { k: 'eu', e: '🧒', m: 60, x: 60, y: 250 },
  { k: 'mg', e: '⚽', m: 34, x: 105, y: 275 },
  { k: 'j1', e: '🔺', m: 48, x: 190, y: 260 },
  { k: 'j2', e: '🔺', m: 48, x: 290, y: 260 },
  { k: 'j3', e: '🔺', m: 48, x: 390, y: 260 },
  { k: 'po', e: '🥅', m: 100, x: 560, y: 240 },
  { k: 'd1', w: '2 m', c: '#ffffff', m: 22, x: 240, y: 320 },
  { k: 'd2', w: '2 m', c: '#ffffff', m: 22, x: 340, y: 320 },
  { k: 'z', w: '〰〰〰〰〰', c: '#fde68a', m: 26, x: 290, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi ducem mingea cu piciorul, ocolim jaloanele și șutăm la poartă. Asta e chiar proba noastră de evaluare!', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'A conduce mingea înseamnă să alergi cu ea, atingând-o ușor cu piciorul, ca să rămână mereu lângă tine.' },

  // Conducerea
  { cap: 1, c: 'B', poza: 'arata', t: 'Secretul sunt atingerile mici. Împingem mingea puțin, câte un pas, nu o lovim departe. Dacă fuge prea departe, un adversar ne-o poate lua.', s: { obiecte: cu(CONDUCERE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu interiorul labei controlăm bine mingea când ocolim ceva. Cu șiretul plin, cu vârful puțin în jos, alergăm mai repede, în linie dreaptă.', s: { obiecte: cu(CONDUCERE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum atingem mingea când o conducem?', var: ['ușor, cu atingeri mici', 'cât putem de tare', 'cu mâna'], corect: 'ușor, cu atingeri mici', bine: 'Corect! Așa mingea rămâne aproape de noi.', rau: 'O conducem cu atingeri mici, ca să rămână lângă noi.' } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la minge, dar ridicăm des privirea. Așa vedem colegii, adversarii și poarta.', s: { obiecte: cu(CONDUCERE, 'c4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă mă uit doar la minge, mă pot ciocni de cineva!' },
  { c: 'B', q: { text: 'Vrei să alergi repede, drept înainte, cu mingea. Ce folosești?', var: ['șiretul plin', 'călcâiul', 'genunchiul'], corect: 'șiretul plin', bine: 'Bravo! În linie dreaptă, șiretul plin e mai rapid.', rau: 'În linie dreaptă conducem mingea cu șiretul plin. La ocolire, cu interiorul.' } },

  // Printre jaloane
  { cap: 2, c: 'B', poza: 'arata', t: 'La probă, trei jaloane stau în linie, la 2 metri unul de altul. Conducem mingea în zigzag: pe lângă primul, pe partea cealaltă a celui de-al doilea, apoi iar pe partea cealaltă a celui de-al treilea.', s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'Lângă jalon încetinim puțin și împingem mingea cu interiorul spre partea cealaltă. Nu atingem jaloanele și nu lăsăm mingea să fugă.', s: { obiecte: cu(TRASEU, ['j1', 'j2', 'j3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte jaloane sunt la probă?', var: ['trei', 'zece', 'unul'], corect: 'trei', bine: 'Corect! Trei jaloane, la 2 metri unul de altul.', rau: 'La probă sunt trei jaloane, așezate la 2 metri unul de altul.' } },
  { c: 'B', q: { text: 'Cum trecem printre jaloane?', var: ['în zigzag', 'drept peste ele', 'pe lângă toate, pe aceeași parte'], corect: 'în zigzag', bine: 'Bravo! Ocolim jaloanele pe rând, prin stânga și prin dreapta.', rau: 'Trecem în zigzag: un jalon prin stânga, următorul prin dreapta.' }, s: { obiecte: cu(TRASEU, 'z', { lumina: true }) } },

  // Șutul la poartă
  { cap: 3, c: 'B', poza: 'arata', t: 'Șutul de pe loc: mingea stă pe loc, ne luăm un elan scurt, punem piciorul de sprijin lângă minge și lovim cu șiretul plin, cu vârful întins și glezna fixă.' },
  { c: 'B', poza: 'arata', t: 'Șutul din deplasare: conducem mingea și, fără să ne oprim, o împingem puțin înainte, punem piciorul de sprijin lângă ea și șutăm. Privim poarta, apoi mingea.', s: { obiecte: cu(TRASEU, 'po', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă șutul din deplasare?', var: ['șutăm fără să oprim mingea', 'oprim mingea, apoi șutăm', 'aruncăm mingea cu mâna'], corect: 'șutăm fără să oprim mingea', bine: 'Corect! Șutăm din mers, după conducere.', rau: 'Din deplasare înseamnă că șutăm din mers, fără să oprim mingea.' } },
  { c: 'B', poza: 'arata', t: 'Țintim colțurile porții, unde portarul ajunge mai greu. Șutăm doar când portarul e gata și nimeni nu stă în calea mingii.' },
  { c: 'B', q: { text: 'Când șutăm la poartă?', var: ['când portarul e gata', 'când portarul se leagă la șiret', 'când e cineva în fața mingii'], corect: 'când portarul e gata', bine: 'Bravo! Șutăm în siguranță.', rau: 'Șutăm doar când portarul e pregătit și nimeni nu e în calea mingii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proba: conducere printre jaloane și șut din deplasare.', s: { obiecte: [], card: { titlu: '⭐ Conducerea și șutul', randuri: ['Atingeri mici, mingea aproape', 'Interiorul la ocolire, șiretul plin în linie dreaptă', 'Privirea ridicată din când în când', 'Proba: 3 jaloane la 2 m, în zigzag', 'Apoi șut din deplasare, cu șiretul plin'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Conducem mingea cu atingeri mici: cu interiorul la ocolire, cu șiretul plin în linie dreaptă. La probă trecem în zigzag printre 3 jaloane, la 2 metri unul de altul, și șutăm din deplasare.' });
  return [
    e('A conduce mingea înseamnă...', null, 'a alerga cu ea la picior', ['a o ține în mână', 'a o lovi în tribună']),
    e('La probă, jaloanele sunt la...', null, '2 metri unul de altul', ['20 de metri', 'un pas mic']),
    e('🔺 Printre jaloane trecem...', 'Cum trecem printre jaloane?', 'în zigzag', ['peste ele', 'cu spatele']),
    e('La ocolirea jalonului folosim...', null, 'interiorul labei', ['călcâiul', 'genunchiul']),
    e('După jaloane urmează...', null, 'șutul la poartă', ['pauza de masă', 'aruncarea de la margine']),
    e('Când conducem mingea, privirea...', null, 'se ridică des', ['stă doar în jos', 'e închisă']),
  ];
}
