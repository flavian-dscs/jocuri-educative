// Ora de fotbal (opțional), clasa a II-a: lovirea mingii cu piciorul în trei feluri: cu interiorul labei (latul,
// pentru pase scurte și precise), cu șiretul plin (vârful întins în jos, glezna fixă, pentru pase lungi și șuturi)
// și cu exteriorul labei (laba întoarsă spre interior); piciorul de sprijin lângă minge; proba de evaluare: lovirea
// cu șiretul plin către un partener. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-lovirea-mingii', titlu: 'Trei feluri de a lovi mingea', icon: '⚽', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-lovirea-mingii-trei-feluri'] };
export const CAPITOLE = ['Pornim', 'Cu latul', 'Cu șiretul plin', 'Cu exteriorul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const START = rand([['lat', '🦶', 'latul'], ['sir', '👟', 'șiretul plin'], ['ext', '↗️', 'exteriorul']], 170, { m: 90 });
const LATUL = coloanaCuv([
  ['l1', 'piciorul de sprijin lângă minge'],
  ['l2', 'laba întoarsă în afară, ca un L'],
  ['l3', 'lovim mingea la mijloc, cu latul'],
], 110, { m: 24 }, 70);
const SIRETUL = coloanaCuv([
  ['s1', 'vârful întins în jos, glezna fixă'],
  ['s2', 'genunchiul deasupra mingii'],
  ['s3', 'lovim cu partea de sus, unde sunt șireturile'],
], 110, { m: 24 }, 70);
const PROBA = [
  { k: 'eu', e: '🧒', m: 70, x: 110, y: 200, l: 'eu' },
  { k: 'mg', e: '⚽', m: 40, x: 190, y: 220 },
  { k: 'dr', w: '→ → → → →', c: '#ffffff', m: 26, x: 330, y: 220 },
  { k: 'pt', e: '👧', m: 70, x: 520, y: 200, l: 'partenerul' },
  et('t', 'Proba: pasă cu șiretul plin la partener', 312, 60, '#bbf7d0', 22),
];
const EXTERIOR = rand([['e1', '🦶', 'laba întoarsă spre interior'], ['e2', '↗️', 'mingea pleacă în lateral']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Mingea se poate lovi în mai multe feluri. Azi învățăm trei: cu latul, cu șiretul plin și cu exteriorul labei piciorului.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pentru orice lovitură, piciorul de sprijin stă lângă minge, iar privirea e pe minge. Brațele ne țin echilibrul.' },

  // Cu latul
  { cap: 1, c: 'B', poza: 'arata', t: 'Latul este partea dinăuntru a labei piciorului. Punem piciorul de sprijin lângă minge. Întoarcem în afară laba celuilalt picior, ca un L. Lovim mingea la mijloc.', s: { obiecte: LATUL } },
  { c: 'B', poza: 'arata', t: 'Cu latul facem pase scurte și precise, la un coleg aproape. Suprafața e mare, așa că mingea pleacă exact unde vrem.', s: { obiecte: cu(LATUL, 'l3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului lovim „cu latul”?', var: ['cu interiorul labei', 'cu vârful', 'cu călcâiul'], corect: 'cu interiorul labei', bine: 'Corect! Latul e partea dinăuntru a labei piciorului.', rau: 'Latul este interiorul labei piciorului, partea dinăuntru.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci pentru o pasă scurtă și sigură, aleg latul!' },
  { c: 'B', q: { text: 'Unde stă piciorul de sprijin la o pasă cu latul?', var: ['lângă minge', 'departe, în spate', 'peste minge'], corect: 'lângă minge', bine: 'Bravo! Lângă minge, cu vârful spre coleg.', rau: 'Piciorul de sprijin stă lângă minge. Așa pasa iese dreaptă.' }, s: { obiecte: cu(LATUL, 'l1', { lumina: true }) } },

  // Cu șiretul plin
  { cap: 2, c: 'B', poza: 'arata', t: 'Șiretul plin este partea de sus a labei, unde sunt șireturile. Întindem vârful în jos și ținem glezna fixă. Genunchiul stă deasupra mingii.', s: { obiecte: SIRETUL } },
  { c: 'B', poza: 'arata', t: 'Lovitura cu șiretul plin e puternică. O folosim la pase lungi și la șut. Dacă vârful nu e întins, mingea pleacă strâmb și ne poate durea piciorul.', s: { obiecte: cu(SIRETUL, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'La lovitura cu șiretul plin, vârful piciorului stă...', var: ['întins în jos', 'ridicat spre cer', 'întors în afară'], corect: 'întins în jos', bine: 'Corect! Vârful întins și glezna fixă.', rau: 'La șiretul plin, vârful e întins în jos și glezna e fixă.' } },
  { c: 'B', poza: 'arata', t: 'Proba de evaluare: îi trimitem partenerului o pasă cu șiretul plin. Mingea trebuie să ajungă la el, nu pe lângă. Partenerul o oprește și ne-o trimite înapoi.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'La probă, cui îi trimitem mingea cu șiretul plin?', var: ['partenerului', 'în tribună', 'în poarta goală'], corect: 'partenerului', bine: 'Bravo! Mingea trebuie să ajungă exact la partener.', rau: 'La probă trimitem mingea cu șiretul plin către un partener.' }, s: { obiecte: cu(PROBA, 'pt', { lumina: true }) } },

  // Cu exteriorul
  { cap: 3, c: 'B', poza: 'arata', t: 'Exteriorul este partea dinafară a labei piciorului. Întoarcem laba puțin spre interior și lovim mingea cu partea dinafară. Mingea pleacă în lateral.', s: { obiecte: EXTERIOR } },
  { c: 'B', poza: 'arata', t: 'Cu exteriorul trimitem mingea unui coleg aflat în lateral, fără să ne întoarcem tot corpul. E o lovitură mai grea, așa că o exersăm încet, la început.' },
  { c: 'B', q: { text: 'La lovitura cu exteriorul, laba se întoarce...', var: ['spre interior', 'în afară, ca un L', 'în sus'], corect: 'spre interior', bine: 'Corect! Așa lovim mingea cu partea dinafară.', rau: 'La exterior, laba se întoarce puțin spre interior, iar mingea e lovită cu partea dinafară.' }, s: { obiecte: cu(EXTERIOR, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe scurt: latul pentru pase scurte și precise, șiretul plin pentru pase lungi și șuturi, exteriorul pentru un coleg din lateral.' },
  { c: 'B', q: { text: 'Vrei să șutezi tare la poartă. Ce alegi?', var: ['șiretul plin', 'călcâiul', 'vârful degetelor'], corect: 'șiretul plin', bine: 'Bravo! Șiretul plin dă mingii putere.', rau: 'Pentru un șut puternic alegem șiretul plin.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei lovituri.', s: { obiecte: [], card: { titlu: '⭐ Trei feluri de a lovi mingea', randuri: ['Piciorul de sprijin lângă minge, privirea pe minge', 'Latul: pase scurte și precise', 'Șiretul plin: vârful întins, glezna fixă, pase lungi și șut', 'Exteriorul: laba spre interior, mingea în lateral', 'Proba: pasă cu șiretul plin la partener'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Latul este interiorul labei, pentru pase scurte. Șiretul plin este partea de sus a labei: vârful întins, glezna fixă, pentru pase lungi și șut. Exteriorul este partea dinafară a labei. Piciorul de sprijin stă lângă minge.' });
  return [
    e('Pentru o pasă scurtă și precisă folosim...', null, 'latul', ['călcâiul', 'genunchiul']),
    e('Șiretul plin este partea de...', null, 'sus a labei', ['sub talpă', 'la călcâi']),
    e('La șiretul plin, glezna este...', null, 'fixă', ['moale', 'răsucită']),
    e('Piciorul de sprijin stă...', null, 'lângă minge', ['pe minge', 'departe de minge']),
    e('👟 La lovitura cu exteriorul, mingea pleacă...', 'La lovitura cu exteriorul, unde pleacă mingea?', 'în lateral', ['înapoi, la noi', 'în sus, vertical']),
    e('La proba de evaluare, lovim cu șiretul plin spre...', null, 'un partener', ['tavan', 'arbitru']),
  ];
}
