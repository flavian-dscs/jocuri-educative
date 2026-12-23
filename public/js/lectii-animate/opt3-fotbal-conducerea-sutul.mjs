// Ora de fotbal (opțional), clasa a III-a: conducerea mingii (cu interiorul, cu exteriorul și cu șiretul plin; atingeri
// scurte, mingea aproape, privirea ridicată din când în când); șutul la poartă de pe loc și din deplasare (cu șiretul
// plin, piciorul de sprijin lângă minge, privirea la poartă înainte de șut); probele de evaluare: conducerea pe 5 m
// urmată de șut la poartă din deplasare și conducerea printre 5 jaloane aflate la 2 m, urmată de șut.
// Programa: 3-ora-de-fotbal-conducerea-printre-jaloane. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-conducerea-sutul', titlu: 'Conducerea mingii printre jaloane și șutul la poartă', icon: '🥅', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-conducerea-printre-jaloane'] };
export const CAPITOLE = ['Pornim', 'Conducerea mingii', 'Șutul la poartă', 'Probele de evaluare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('c', '🧒', '', 80, 200, 70), ob('m', '⚽', '', 130, 220, 34), ...[0, 1, 2, 3, 4].map((i) => ob(`j${i}`, '🔺', '', 200 + i * 70, 200, 40)), ob('p', '🥅', 'poarta', 570, 190, 100)];
const CONDUCERE = coloanaCuv([['c1', '👣 atingeri scurte, mingea la un pas de mine'], ['c2', '🦶 cu interiorul, cu exteriorul sau cu șiretul plin'], ['c3', '👀 privesc mingea, dar ridic și ochii spre teren'], ['c4', '🐢 întâi încet, apoi tot mai repede']], 80, { m: 20, bg: '#dcfce7' }, 68);
const FETE = [
  et('i', 'interiorul: schimbăm direcția spre interior', 312, 90, '#bbf7d0', 20),
  et('e', 'exteriorul: ocolim spre exterior, din mers', 312, 170, '#fecaca', 20),
  et('s', 'șiretul plin: pe linie dreaptă, repede', 312, 250, '#bfdbfe', 20),
];
const SUT = coloanaCuv([['s1', '1. ridic privirea: unde e poarta, unde e portarul?'], ['s2', '2. piciorul de sprijin lângă minge'], ['s3', '3. lovesc cu șiretul plin, glezna fixă'], ['s4', '4. țintesc colțurile, departe de portar']], 80, { m: 20, bg: '#dbeafe' }, 68);
const PROBA1 = [ob('c', '🧒', '', 80, 200, 70), ob('m', '⚽', '', 130, 220, 34), { k: 'd', w: '⟶  5 m  ⟶', c: '#ffffff', m: 26, x: 280, y: 200 }, et('z', 'de aici: șut din mers', 430, 300, '#fef9c3', 18), ob('p', '🥅', 'poarta', 560, 190, 100)];
const PROBA2 = [ob('c', '🧒', '', 60, 200, 60), ob('m', '⚽', '', 100, 220, 30), ...[0, 1, 2, 3, 4].map((i) => ob(`j${i}`, '🔺', i === 0 ? '2 m' : '', 160 + i * 70, 200, 40)), { k: 'z', w: '〰️ slalom printre jaloane', c: '#ffffff', m: 20, x: 300, y: 300 }, ob('p', '🥅', 'poarta', 570, 190, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să ducem mingea cu noi, printre jaloane, și s-o trimitem în poartă. Exact asta vei face și la probele de evaluare.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt jaloanele?' },
  { c: 'B', poza: 'bucuros', t: 'Jaloanele sunt conuri de plastic, puse pe teren. Le folosim ca să marcăm un traseu sau ca adversari „de exercițiu”.', s: { obiecte: cu(START, ['j0', 'j1', 'j2', 'j3', 'j4'], { lumina: true }) } },

  // Conducerea mingii
  { cap: 1, c: 'B', poza: 'arata', t: 'Conducerea mingii înseamnă să alergi cu mingea la picior. O atingem des și ușor, ca mingea să rămână la un pas de noi. Dacă o împingem prea tare, fuge de noi și o ia adversarul.', s: { obiecte: CONDUCERE } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la minge, dar ridicăm din când în când privirea, ca să vedem colegii, adversarii și poarta. Întâi exersăm încet, apoi tot mai repede.', s: { obiecte: cu(CONDUCERE, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum atingem mingea când o conducem?', var: ['des și ușor', 'rar și foarte tare', 'doar cu vârful'], corect: 'des și ușor', bine: 'Corect! Așa mingea rămâne aproape.', rau: 'Atingerile scurte și dese țin mingea la un pas de noi.' } },
  { c: 'B', poza: 'arata', t: 'Conducem mingea cu trei părți ale labei. Cu interiorul, când schimbăm direcția spre interior. Cu exteriorul, când ocolim spre exterior, din mers. Cu șiretul plin, când alergăm repede, în linie dreaptă.', s: { obiecte: FETE } },
  { c: 'B', q: { text: 'Ai drum liber, drept înainte. Cu ce conduci mingea ca să mergi repede?', var: ['cu șiretul plin', 'cu talpa', 'cu genunchiul'], corect: 'cu șiretul plin', bine: 'Bravo! Pe linie dreaptă, șiretul plin e cel mai rapid.', rau: 'În linie dreaptă, repede, conducem mingea cu șiretul plin.' }, s: { obiecte: cu(FETE, 's', { lumina: true }) } },

  // Șutul la poartă
  { cap: 2, c: 'B', poza: 'arata', t: 'Șutul este lovitura spre poartă. Înainte de șut ridicăm privirea: unde e poarta, unde stă portarul? Apoi privim mingea și lovim cu șiretul plin, cu piciorul de sprijin lângă minge.', s: { obiecte: SUT } },
  { c: 'B', poza: 'arata', t: 'Șutăm de pe loc, cu mingea oprită, sau din deplasare, adică din mers, după ce am condus mingea. Din mers, ultimul pas înainte de șut e mai lung, ca piciorul de sprijin să ajungă lângă minge.', s: { obiecte: cu(SUT, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Țintim colțurile porții, departe de portar. Un șut precis valorează mai mult decât unul foarte tare, dar trimis drept în brațele portarului.', s: { obiecte: cu(SUT, 's4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci chiar înainte de șut?', var: ['mă uit unde e poarta și portarul', 'închid ochii', 'mă întorc cu spatele'], corect: 'mă uit unde e poarta și portarul', bine: 'Corect! Întâi vezi ținta, apoi privești mingea și lovești.', rau: 'Înainte de șut ridici privirea, ca să vezi poarta și portarul.' } },
  { c: 'B', q: { text: 'Unde e bine să țintești?', var: ['spre colțurile porții', 'drept în portar', 'peste poartă'], corect: 'spre colțurile porții', bine: 'Bravo! Colțurile sunt cel mai greu de apărat.', rau: 'Portarul apără cel mai ușor mijlocul. Țintim colțurile.' } },

  // Probele de evaluare
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima probă: conduci mingea pe 5 metri, apoi, fără să te oprești, șutezi la poartă din deplasare. Contează ca mingea să rămână aproape și ca șutul să fie precis.', s: { obiecte: PROBA1 } },
  { c: 'B', poza: 'arata', t: 'A doua probă: 5 jaloane așezate în linie, la 2 metri unul de altul. Conduci mingea printre ele, în slalom, fără să le dărâmi, apoi șutezi la poartă.', s: { obiecte: PROBA2 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă dărâm un jalon?' },
  { c: 'B', poza: 'bucuros', t: 'Nu-i nimic, îl pui la loc și continui. La slalom ajută atingerile mici, cu interiorul și cu exteriorul, ca să schimbi direcția la fiecare jalon. Viteza vine cu exercițiul.' },
  { c: 'B', q: { text: 'La a doua probă, câte jaloane sunt și la ce distanță?', var: ['5 jaloane, la 2 metri', '2 jaloane, la 5 metri', '10 jaloane, lipite'], corect: '5 jaloane, la 2 metri', bine: 'Corect! Slalom printre 5 jaloane, apoi șut la poartă.', rau: 'Proba are 5 jaloane, la 2 metri unul de altul.' }, s: { obiecte: PROBA2 } },
  { c: 'B', q: { text: 'Ce urmează după conducerea mingii pe 5 metri?', var: ['șutul la poartă, din mers', 'o pauză de un minut', 'o pasă înapoi'], corect: 'șutul la poartă, din mers', bine: 'Bravo! Fără oprire, șutezi din deplasare.', rau: 'După cei 5 metri de conducere urmează șutul la poartă, din deplasare.' }, s: { obiecte: PROBA1 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum conducem mingea și cum șutăm.', s: { obiecte: [], card: { titlu: '⭐ Conducere și șut', randuri: ['Atingeri scurte, mingea la un pas', 'Interior, exterior sau șiret plin, după direcție', 'Ridic privirea din când în când', 'Șut: privesc poarta, apoi mingea; lovesc cu șiretul plin', 'Probe: 5 m + șut; slalom printre 5 jaloane la 2 m + șut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Conducem mingea cu atingeri scurte, cu interiorul, exteriorul sau șiretul plin. Înainte de șut privim poarta; șutăm cu șiretul plin spre colțuri.' });
  return [
    e('Conducerea mingii înseamnă...', null, 'să alergi cu mingea la picior', ['să arunci mingea cu mâna', 'să stai pe minge']),
    e('Jaloanele sunt...', null, 'conuri care marchează traseul', ['mingi mici', 'porți de fotbal']),
    e('Șutul din deplasare se face...', null, 'din mers', ['cu mingea în mână', 'stând jos']),
    e('Mingea condusă prea tare...', null, 'fuge de noi', ['rămâne lipită', 'se oprește singură']),
    e('La slalom schimbăm direcția cu...', null, 'interiorul și exteriorul', ['călcâiul și genunchiul', 'mâinile']),
    e('La șut, e bine să țintim...', null, 'colțurile porții', ['drept în portar', 'peste poartă']),
  ];
}
