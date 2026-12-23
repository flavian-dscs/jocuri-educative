// Ora de fotbal (opțional), clasa a III-a: lovirea mingii cu piciorul în patru feluri. Cu interiorul labei
// piciorului (latul: pasa precisă, la distanțe scurte); cu șiretul plin (lovitura puternică, la distanță sau la poartă);
// cu exteriorul labei piciorului (pasa în lateral, pe direcția piciorului care lovește); cu vârful labei piciorului
// (lovitura rapidă, puțin precisă). Comun: piciorul de sprijin lângă minge, glezna fixată, privirea pe minge.
// Programa: 3-ora-de-fotbal-lovirea-varf-exterior. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-lovirea-mingii', titlu: 'Patru feluri de a lovi mingea cu piciorul', icon: '🦶', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-lovirea-varf-exterior'] };
export const CAPITOLE = ['Pornim', 'Cu latul', 'Cu șiretul plin', 'Exteriorul și vârful', 'Când folosim fiecare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PICIOR = [
  ob('p', '🦶', '', 312, 200, 150),
  et('lat', 'interiorul (latul)', 120, 120, '#bbf7d0', 20), et('sir', 'șiretul plin (deasupra)', 312, 50, '#bfdbfe', 20),
  et('ext', 'exteriorul', 504, 120, '#fecaca', 20), et('vf', 'vârful', 312, 330, '#fde68a', 20),
];
const LATUL = coloanaCuv([['l1', '1. piciorul de sprijin lângă minge, vârful spre țintă'], ['l2', '2. laba piciorului care lovește, întoarsă în afară'], ['l3', '3. glezna fixată, lovim mijlocul mingii'], ['l4', '4. piciorul merge mai departe spre țintă']], 80, { m: 19, bg: '#dcfce7' }, 68);
const SIRET = coloanaCuv([['s1', '1. elan scurt, din spate și puțin din lateral'], ['s2', '2. piciorul de sprijin lângă minge'], ['s3', '3. vârful întins în jos, glezna fixă'], ['s4', '4. genunchiul deasupra mingii, lovim cu șiretul']], 80, { m: 19, bg: '#dbeafe' }, 68);
const EXT_VF = [
  ob('e', '↗️', 'exteriorul: vârful întors puțin înăuntru', 170, 160, 80),
  ob('v', '👉', 'vârful: repede, dar puțin precis', 454, 160, 80),
  et('n', 'exteriorul trimite mingea în lateral, fără să ne întoarcem', 312, 310, '#fee2e2', 18),
];
const CAND = [
  et('c1', 'pasă scurtă și precisă → latul', 312, 80, '#bbf7d0', 21),
  et('c2', 'șut puternic la poartă → șiretul plin', 312, 150, '#bfdbfe', 21),
  et('c3', 'pasă în lateral, din mers → exteriorul', 312, 220, '#fecaca', 21),
  et('c4', 'mingea departe, trebuie atinsă repede → vârful', 312, 290, '#fde68a', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Laba piciorului are mai multe „fețe” cu care putem lovi mingea. Azi învățăm patru: latul, șiretul plin, exteriorul și vârful.', s: { obiecte: PICIOR } },
  { c: 'B', poza: 'arata', t: 'Oricum am lovi, trei lucruri rămân la fel: piciorul de sprijin stă lângă minge, glezna piciorului care lovește e fixată, iar privirea e pe minge în clipa loviturii.', s: { obiecte: PICIOR } },
  { c: 'B', q: { text: 'Unde stă piciorul de sprijin când lovim mingea?', var: ['lângă minge', 'departe, în spatele mingii', 'pe minge'], corect: 'lângă minge', bine: 'Corect! Lângă minge, ca să lovim drept și să nu ne dezechilibrăm.', rau: 'Piciorul de sprijin stă lângă minge, la o palmă de ea.' } },

  // Cu latul
  { cap: 1, c: 'B', poza: 'arata', t: 'Latul este partea interioară a labei piciorului, dinspre celălalt picior. E suprafața cea mai mare, de aceea pasa cu latul este cea mai precisă.', s: { obiecte: cu(PICIOR, 'lat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pas cu pas: piciorul de sprijin lângă minge, cu vârful spre țintă. Laba celuilalt picior o întoarcem în afară, ca o crosă. Cu glezna fixată lovim mijlocul mingii, iar piciorul continuă mișcarea spre țintă.', s: { obiecte: LATUL } },
  { c: 'C', poza: 'gandeste', t: 'De ce lovim mijlocul mingii?' },
  { c: 'B', poza: 'bucuros', t: 'Dacă lovim mijlocul, mingea merge pe jos, drept la coleg. Dacă lovim partea de jos a mingii, ea se ridică în aer.' },
  { c: 'B', q: { text: 'Pentru o pasă scurtă și precisă lovim mingea cu...', var: ['latul', 'vârful', 'călcâiul'], corect: 'latul', bine: 'Bravo! Latul are suprafața cea mai mare, deci e cel mai precis.', rau: 'Pasa scurtă și precisă se face cu latul, adică interiorul labei piciorului.' } },

  // Cu șiretul plin
  { cap: 2, c: 'B', poza: 'arata', t: 'Șiretul plin este partea de sus a labei piciorului, acolo unde sunt șireturile. Cu el dăm lovituri puternice: pase lungi și șuturi la poartă.', s: { obiecte: cu(PICIOR, 'sir', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pas cu pas: venim cu un elan scurt. Piciorul de sprijin stă lângă minge. Vârful piciorului care lovește e întins în jos și glezna e fixă. Genunchiul e deasupra mingii, ca mingea să plece jos și puternic.', s: { obiecte: SIRET } },
  { c: 'B', q: { text: 'La lovirea cu șiretul plin, vârful piciorului care lovește este...', var: ['întins în jos', 'ridicat în sus', 'întors în afară'], corect: 'întins în jos', bine: 'Corect! Așa lovim mingea cu partea de sus a labei.', rau: 'La șiretul plin, vârful e întins în jos și glezna e fixă.' }, s: { obiecte: cu(SIRET, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e genunchiul ca mingea să plece jos, nu în tribună?', var: ['deasupra mingii', 'în spatele mingii, departe', 'lângă umăr'], corect: 'deasupra mingii', bine: 'Bravo! Genunchiul deasupra mingii o ține jos.', rau: 'Când genunchiul e deasupra mingii, ea pleacă jos. Când ne lăsăm pe spate, mingea zboară sus.' } },

  // Exteriorul și vârful
  { cap: 3, c: 'B', poza: 'arata', t: 'Exteriorul este partea dinafară a labei piciorului. Întoarcem vârful puțin înăuntru și lovim mingea cu marginea dinafară. Mingea pleacă în lateral, spre partea piciorului care lovește, fără să ne întoarcem tot corpul.', s: { obiecte: EXT_VF } },
  { c: 'B', poza: 'arata', t: 'Vârful labei piciorului îl folosim rar: când mingea e departe și trebuie atinsă repede. Lovitura cu vârful e rapidă, dar puțin precisă, pentru că atingem mingea doar într-un punct mic.', s: { obiecte: cu(EXT_VF, 'v', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce lovitura cu vârful este puțin precisă?', var: ['atingem mingea într-un punct mic', 'vârful e prea moale', 'mingea nu se mișcă'], corect: 'atingem mingea într-un punct mic', bine: 'Corect! Suprafața mică face ca mingea să plece greu de controlat.', rau: 'Cu vârful atingem mingea doar într-un punct mic, de aceea direcția e greu de controlat.' } },

  // Când folosim fiecare
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare lovitură are rostul ei. Latul pentru pase scurte și precise. Șiretul plin pentru putere. Exteriorul pentru pase în lateral, din mers. Vârful când trebuie să atingem mingea foarte repede.', s: { obiecte: CAND } },
  { c: 'B', poza: 'arata', t: 'Exersăm cu ambele picioare, întâi încet și precis, apoi mai tare. La perete sau cu un coleg, de la câțiva metri. Precizia vine prima, puterea după.', s: { obiecte: cu(CAND, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să trimiți mingea puternic, la poartă. Ce folosești?', var: ['șiretul plin', 'latul, încet', 'genunchiul'], corect: 'șiretul plin', bine: 'Bravo! Șiretul plin dă cea mai mare putere.', rau: 'Pentru putere, ca la un șut la poartă, lovim cu șiretul plin.' } },
  { c: 'B', q: { text: 'Mergi cu mingea și vrei s-o dai în lateral, fără să te întorci. Cu ce lovești?', var: ['cu exteriorul', 'cu vârful', 'cu călcâiul'], corect: 'cu exteriorul', bine: 'Corect! Exteriorul trimite mingea în lateral, din mers.', rau: 'Exteriorul labei trimite mingea în lateral fără să ne întoarcem.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele patru lovituri.', s: { obiecte: [], card: { titlu: '⭐ Lovirea mingii', randuri: ['Latul: pasa scurtă și precisă', 'Șiretul plin: putere, pentru șut și pasă lungă', 'Exteriorul: pasa în lateral, din mers', 'Vârful: rapid, dar puțin precis', 'Piciorul de sprijin lângă minge, glezna fixă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Latul: pase precise. Șiretul plin: putere. Exteriorul: pase în lateral. Vârful: rapid, dar puțin precis. Piciorul de sprijin stă lângă minge.' });
  return [
    e('Latul este partea... a labei piciorului.', null, 'interioară', ['exterioară', 'de sub călcâi']),
    e('Șiretul plin este partea... a labei piciorului.', null, 'de sus', ['de jos', 'din spate']),
    e('Cea mai precisă pasă se face cu...', null, 'latul', ['vârful', 'exteriorul, din spate']),
    e('Lovim mijlocul mingii ca ea să meargă...', null, 'pe jos', ['în sus', 'înapoi']),
    e('Glezna piciorului care lovește este...', null, 'fixată', ['moale', 'îndoită la maximum']),
    e('Lovitura cu vârful este...', null, 'rapidă, dar puțin precisă', ['lentă și foarte precisă', 'interzisă']),
  ];
}
