// Ora de fotbal (opțional), clasa I: Lovirea mingii cu șiretul plin – unde e șiretul plin, cum lovim pas cu pas
// (elanul scurt, piciorul de sprijin lângă minge, vârful întins în jos, glezna fixă, genunchiul deasupra mingii) și
// când folosim lovitura (pentru distanță și putere), în siguranță. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-siretul-plin', titlu: 'Lovirea mingii cu șiretul plin', icon: '👟', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-siretul-plin'] };
export const CAPITOLE = ['Pornim', 'Unde e șiretul plin', 'Cum lovim', 'Când îl folosim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('gheata', '👟', 'șiretul plin', 200, 170, 120), ob('minge', '⚽', 'lovitură puternică', 440, 170, 90)];
const PARTI = [
  ob('gheata', '👟', '', 312, 170, 150),
  et('siret', 'șiretul plin = partea de sus a labei', 312, 300, '#bbf7d0', 21),
  et('lat', 'latul = partea dinăuntru', 312, 355, '#e5e7eb', 18),
];
const PASII = [
  et('p1', '1. câțiva pași de elan', 312, 70, '#fde68a', 19),
  et('p2', '2. piciorul de sprijin lângă minge', 312, 135, '#fde68a', 19),
  et('p3', '3. vârful întins în jos, glezna țeapănă', 312, 200, '#fde68a', 19),
  et('p4', '4. genunchiul deasupra mingii', 312, 265, '#fde68a', 19),
  et('p5', '5. lovesc mingea la mijloc, cu șiretul', 312, 330, '#fde68a', 19),
];
const COMPAR = [
  et('t1', 'latul', 170, 80, '#bfdbfe', 22), et('t2', 'șiretul plin', 454, 80, '#bbf7d0', 22),
  ob('a', '🎯', 'pasă precisă, aproape', 170, 200, 90),
  ob('b', '💨', 'lovitură puternică, departe', 454, 200, 90),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm o lovitură puternică: lovirea mingii cu șiretul plin.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Cu șiretul plin, mingea pleacă tare și ajunge departe. O folosim la șut și la pasele lungi.' },

  // Unde e șiretul plin
  { cap: 1, c: 'B', poza: 'arata', t: 'Uită-te la gheată. Șiretul plin este partea de sus a labei, acolo unde legăm șireturile.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Nu lovim cu vârful! Cu vârful, mingea pleacă strâmb și ne poate durea degetul.', s: { obiecte: cu(PARTI, 'siret', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde este șiretul plin?', var: ['sus, unde sunt șireturile', 'sub talpă', 'la călcâi'], corect: 'sus, unde sunt șireturile', bine: 'Corect! Partea de sus a labei.', rau: 'Șiretul plin este partea de sus a labei, unde sunt șireturile.' } },

  // Cum lovim
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul pas: facem câțiva pași de elan, drept spre minge. Al doilea pas: punem piciorul de sprijin lângă minge.', s: { obiecte: cu(PASII, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: întindem vârful piciorului care lovește în jos, spre pământ. Glezna rămâne țeapănă.', s: { obiecte: cu(PASII, 'p3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Vârful în jos, ca o balerină?' },
  { c: 'B', poza: 'bucuros', t: 'Da, chiar așa! Vârful întins arată spre pământ, iar șiretul lovește mingea.' },
  { c: 'B', poza: 'arata', t: 'Al patrulea pas: genunchiul vine deasupra mingii. Al cincilea pas: lovim mingea la mijloc, cu șiretul. Așa mingea zboară jos și drept.', s: { obiecte: cu(PASII, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stă vârful piciorului care lovește?', var: ['întins în jos', 'ridicat în sus', 'întors în lateral'], corect: 'întins în jos', bine: 'Bravo! Vârful întins, glezna țeapănă.', rau: 'La șiretul plin, vârful se întinde în jos, spre pământ.' } },
  { c: 'B', q: { text: 'Unde stă genunchiul când lovești?', var: ['deasupra mingii', 'mult în spate', 'pe pământ'], corect: 'deasupra mingii', bine: 'Corect! Așa mingea nu zboară prea sus.', rau: 'Genunchiul vine deasupra mingii.' } },

  // Când îl folosim
  { cap: 3, c: 'B', poza: 'arata', t: 'Latul e pentru pase scurte și precise. Șiretul plin e pentru lovituri puternice: șutul la poartă sau mingea trimisă departe.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Vrei să trimiți mingea departe. Cu ce lovești?', var: ['cu șiretul plin', 'cu călcâiul', 'cu vârful'], corect: 'cu șiretul plin', bine: 'Corect! Șiretul plin dă putere.', rau: 'Pentru distanță și putere folosim șiretul plin.' }, s: { obiecte: cu(COMPAR, 'b', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: lovim mingea, nu pământul. Nu șutăm spre colegi. Așteptăm ca drumul mingii să fie liber.' },
  { c: 'B', q: { text: 'În fața ta stă un coleg. Ce faci?', var: ['aștept să fie drumul liber', 'șutez tare spre el', 'șutez cu ochii închiși'], corect: 'aștept să fie drumul liber', bine: 'Bravo! Așa nu lovește mingea pe nimeni.', rau: 'Nu șutăm spre colegi. Așteptăm până e drumul liber.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lovim cu șiretul plin.', s: { obiecte: [], card: { titlu: '⭐ Șiretul plin', randuri: ['Lovim cu partea de sus a labei', 'Piciorul de sprijin lângă minge', 'Vârful întins în jos, glezna țeapănă', 'Genunchiul deasupra mingii', 'Nu lovim cu vârful, nu șutăm spre colegi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Șiretul plin este partea de sus a labei. Piciorul de sprijin stă lângă minge, vârful se întinde în jos, glezna e țeapănă, genunchiul vine deasupra mingii.' });
  return [
    e('👟 Șiretul plin este partea...', 'Ce parte a labei este șiretul plin?', 'de sus a labei', ['de sub talpă', 'din spate']),
    e('Cu șiretul plin, mingea pleacă...', null, 'tare și departe', ['foarte încet', 'înapoi']),
    e('Nu lovim cu vârful, pentru că...', null, 'mingea pleacă strâmb', ['e prea ușor', 'e interzis să alergi']),
    e('La lovire, glezna este...', null, 'țeapănă', ['moale', 'îndoită în sus']),
    e('🎯 Pentru o pasă scurtă și precisă folosim...', 'Pentru o pasă scurtă și precisă ce folosim?', 'latul', ['șiretul plin', 'genunchiul']),
    e('Înainte de șut ne uităm ca drumul mingii să fie...', null, 'liber', ['plin de colegi', 'întunecat']),
  ];
}
