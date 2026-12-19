// Educație fizică, clasa a III-a: Igiena înainte, în timpul și după ora de sport: gustarea la timp, apa în
// înghițituri, grija pentru materiale, revenirea după efort, spălatul și aerisirea sălii. Profesor: Iepu.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-igiena-inainte-dupa-efort', titlu: 'Igiena înainte, în timpul și după ora de sport', icon: '🧼', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-igiena-inainte-dupa-efort'] };
export const CAPITOLE = ['Pornim', 'Înainte de oră', 'În timpul orei', 'După oră', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 18) => ({ k, w, box: true, bg, m, x, y });
const X = [110, 312, 514];
const CAP = [et('h1', 'ÎNAINTE', X[0], 50, '#bfdbfe', 24), et('h2', 'ÎN TIMPUL', X[1], 50, '#fde68a', 24), et('h3', 'DUPĂ', X[2], 50, '#bbf7d0', 24)];
const COL = [
  [['a1', 'gustare ușoară'], ['a2', 'toaleta, vestiarul'], ['a3', 'sala aerisită']],
  [['b1', 'apă în înghițituri'], ['b2', 'strănutăm în cot'], ['b3', 'materialele la loc']],
  [['c1', 'mers și respirație'], ['c2', 'spălat, tricou uscat'], ['c3', 'sala strânsă']],
];
// organizatorul: până la coloana n se vede completat
const plan = (n, lum) => [...CAP.map((o, i) => (i === lum ? { ...o, lumina: true } : o)), ...COL.slice(0, n).flatMap((col, i) => col.map(([k, w], j) => et(k, w, X[i], 140 + j * 80)))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce punem în trusa de igienă. Azi facem un plan în trei părți: ce facem înainte, în timpul și după ora de sport, pentru corp, pentru materiale și pentru sală.', s: { obiecte: plan(0) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de oră, corpul are nevoie de energie, dar nu de o burtă plină. Mâncăm ceva ușor cu o oră sau două înainte: un fruct, un iaurt sau un sandviș mic.', s: { obiecte: [...rand([['m1', '🍎', 'fruct'], ['m2', '🥛', 'iaurt'], ['m3', '🥪', 'sandviș mic']], 130, { m: 76 }), et('ora', 'cu 1–2 ore înainte de sport', 312, 280, '#fef9c3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mănânc chiar înainte de oră? Sau dacă nu mănânc deloc?' },
  { c: 'B', poza: 'arata', t: 'Cu stomacul plin alergăm greu și ne poate fi rău. Fără nimic în stomac, ne lipsește puterea și putem ameți. De aceea alegem gustarea ușoară, la timp.' },
  { c: 'B', q: { text: 'Când e bine să mâncăm o gustare ușoară înainte de sport?', var: ['cu o oră înainte', 'chiar înainte de oră', 'deloc'], corect: 'cu o oră înainte', bine: 'Corect! Așa avem energie, iar stomacul nu e plin când alergăm.', rau: 'Gustarea ușoară o mâncăm cu o oră sau două înainte. Nici chiar înainte, nici deloc.' } },
  { c: 'B', poza: 'arata', t: 'Tot înainte de oră mergem la toaletă, ne schimbăm la vestiar și ne așezăm frumos hainele de stradă. Elevul de serviciu verifică dacă sala e aerisită și dacă nu sunt obiecte pe jos.', s: { obiecte: plan(1, 0) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În timpul orei, corpul pierde apă prin transpirație. În pauzele dintre exerciții bem câteva înghițituri de apă, din sticla noastră. Nu golim toată sticla deodată.', s: { obiecte: [{ k: 'apa', e: '💧', m: 120, x: 312, y: 150 }, et('inghit', 'câteva înghițituri, în pauze', 312, 300, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Ne ștergem fruntea cu prosopul nostru, nu cu mâneca. Când strănutăm sau tușim, o facem în cot. Și nu ne frecăm la ochi după ce am ținut mingea.' },
  { c: 'B', q: { text: 'Cum bem apă în timpul orei de sport?', var: ['câteva înghițituri', 'o sticlă întreagă', 'deloc'], corect: 'câteva înghițituri', bine: 'Bravo! Câteva înghițituri în pauze ajung, iar stomacul rămâne ușor.', rau: 'Bem câteva înghițituri în pauze. Prea multă apă deodată ne îngreunează.' } },
  { c: 'B', poza: 'arata', t: 'Materialele le folosim cu grijă. Nu ne așezăm pe minge, nu călcăm pe saltele cu pantofii de afară și nu aruncăm jaloanele. După fiecare exercițiu le punem la locul arătat.', s: { obiecte: plan(2, 1) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După efort nu ne oprim brusc. Mergem câteva minute, respirăm adânc și lăsăm inima să se liniștească. Abia apoi mergem la vestiar.', s: { obiecte: rand([['r1', '🏃', 'efort'], ['r2', '🚶', 'mers ușor'], ['r3', '😮‍💨', 'respirăm adânc']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'La vestiar ne spălăm pe mâini și pe față, ne ștergem bine și schimbăm tricoul ud cu unul uscat. Apoi ne pieptănăm, fiecare cu pieptenele lui.' },
  { c: 'B', q: { text: 'Ce facem imediat după un efort mare?', var: ['mergem ușor și respirăm', 'ne culcăm pe jos', 'bem apă cu gheață'], corect: 'mergem ușor și respirăm', bine: 'Corect! Mersul ușor și respirația adâncă liniștesc inima.', rau: 'Nu ne culcăm și nu bem apă cu gheață. Mergem ușor și respirăm adânc.' } },
  { c: 'B', poza: 'arata', t: 'Și sala are nevoie de igienă. La final, fiecare echipă strânge materialele: mingile în coș, saltelele stivuite, jaloanele în cutie. Apoi deschidem geamurile ca să intre aer curat.', s: { obiecte: rand([['s1', '🏀', 'mingile în coș'], ['s2', '🟦', 'saltelele stivuite'], ['s3', '🪟', 'geamuri deschise']], 150, { m: 76 }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și sala se pregătește pentru clasa următoare!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O sală curată și aerisită e mai sănătoasă pentru toți copiii care vin după noi.' },
  { c: 'B', q: { text: 'Ce facem cu sala la sfârșitul orei?', var: ['strângem și aerisim', 'plecăm repede', 'lăsăm mingile pe jos'], corect: 'strângem și aerisim', bine: 'Bravo! Materialele la locul lor și aer curat pentru clasa următoare.', rau: 'La final strângem materialele și aerisim sala, pentru cei care vin după noi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Uite planul nostru complet, în trei coloane. Îl poți copia în caiet și îl poți lipi lângă sacul de sport.', s: { obiecte: plan(3) } },
  { c: 'B', poza: 'arata', t: 'Ține minte: înainte ne pregătim, în timpul orei bem apă și avem grijă de materiale, iar după oră ne liniștim, ne spălăm și strângem sala.', s: { obiecte: [], card: { titlu: '⭐ Igiena la sport', randuri: ['Înainte: gustare ușoară cu o oră sau două înainte, vestiarul, sala aerisită', 'În timpul orei: apă în înghițituri, strănutăm în cot, materialele la loc', 'După: mers și respirație, spălat, tricou uscat', 'Sala: materialele strânse, geamurile deschise'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înainte de sport mâncăm ușor și la timp. În timpul orei bem puțin și des și avem grijă de materiale. După oră mergem ușor, ne spălăm, ne schimbăm și strângem sala.' });
  return [
    e('Ce gustare e potrivită înainte de sport?', null, 'un măr', ['o pizza mare', 'nimic']),
    e('Tușești în timpul orei. Unde tușești?', null, 'în cot', ['în palmă', 'spre colegi']),
    e('Pe saltele nu călcăm cu...', null, 'pantofii de afară', ['picioarele', 'șosetele curate']),
    e('După oră, tricoul ud îl...', null, 'schimbăm cu unul uscat', ['păstrăm pe noi', 'uscăm pe calorifer']),
    e('🪟 De ce aerisim sala la final?', 'De ce aerisim sala la final?', 'pentru aer curat', ['ca să plecăm', 'ca să fie frig']),
    e('Ai terminat ștafeta. Ce faci cu jalonul?', null, 'îl pun la loc', ['îl arunc', 'îl iau acasă']),
  ];
}
