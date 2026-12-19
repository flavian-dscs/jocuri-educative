// Educație fizică, clasa a III-a: Exerciții corective pentru spate, umeri și tălpi (avionul, apropierea omoplaților,
// cartea pe cap, mersul pe vârfuri și pe călcâie) și complexul zilnic de înviorare, cu un exercițiu corectiv. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-exercitii-corective-inviorare', titlu: 'Exerciții corective și înviorarea de fiecare zi', icon: '🌅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-exercitii-corective-inviorare'] };
export const CAPITOLE = ['Pornim', 'Pentru spate și umeri', 'Pentru tălpi', 'Complexul zilnic', 'Regula'];

const SPATE = rand([['s1', '✈️', 'avionul'], ['s2', '🌰', 'nuca între omoplați'], ['s3', '📘', 'cartea pe cap']], 140, { m: 80 });
const TALPI = rand([['t1', '🦶', 'pe vârfuri'], ['t2', '👣', 'pe călcâie'], ['t3', '✏️', 'creionul cu degetele']], 140, { m: 80 });
const COMPLEX = coloanaCuv([
  ['c1', '1. mers pe loc, fereastra deschisă'],
  ['c2', '2. capul: aplecări ușoare'],
  ['c3', '3. brațele: cercuri mari'],
  ['c4', '4. trunchiul: aplecări laterale'],
  ['c5', '5. picioarele: genuflexiuni'],
  ['c6', '6. corectiv: avionul'],
  ['c7', '7. tălpile: mers pe vârfuri'],
  ['c8', '8. respirații adânci'],
], 36, { m: 18, bg: '#fef9c3' }, 47);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Data trecută am cunoscut abaterile de la postura corectă. Azi învățăm exerciții corective, care întăresc spatele și tălpile, și le punem în gimnastica de înviorare de fiecare zi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exercițiile corective îndreaptă corpul încet, cu răbdare. Le facem rar, fără grabă, și le repetăm în fiecare zi. O dată pe săptămână nu ajunge.', s: { obiecte: SPATE.map((o) => ({ ...o, l: '?' })) } },
  { c: 'B', poza: 'arata', t: 'Avionul: culcat pe burtă, cu brațele lateral, ridicăm puțin capul, pieptul și brațele de pe saltea. Privim în jos, ținem câteva secunde, apoi coborâm. Întărește mușchii spatelui.', s: { obiecte: [{ ...SPATE[0], lumina: true }, { ...SPATE[1], l: '?' }, { ...SPATE[2], l: '?' }] } },
  { c: 'B', poza: 'arata', t: 'Nuca între omoplați: stând, cu coatele îndoite la înălțimea umerilor, ducem coatele înapoi, ca și cum am strânge o nucă între omoplați. Ajută umerii care fug înainte.', s: { obiecte: [SPATE[0], { ...SPATE[1], lumina: true }, { ...SPATE[2], l: '?' }] } },
  { c: 'C', poza: 'gandeste', t: 'Și mersul cu o carte pe cap? L-am văzut într-un film.' },
  { c: 'B', poza: 'bucuros', t: 'E un exercițiu foarte bun! Cartea nu cade doar dacă stai drept, cu capul sus și bărbia ușor trasă înapoi. Folosim o carte subțire, cu copertă moale, și mergem încet, într-un loc liber.', s: { obiecte: cu(SPATE, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'La exercițiul avionul, cum stăm?', var: ['culcat pe burtă', 'culcat pe spate', 'în picioare'], corect: 'culcat pe burtă', bine: 'Corect! Pe burtă ridicăm ușor capul, pieptul și brațele.', rau: 'Avionul se face culcat pe burtă, ridicând ușor capul, pieptul și brațele.' }, s: { obiecte: SPATE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și tălpile au nevoie de exerciții. Partea scobită a tălpii se numește bolta tălpii. Ea ne ajută la mers și la sărituri, ca un arc. Dacă se turtește, obosim mai repede.', s: { obiecte: [{ k: 'bolta', e: '🦶', l: 'bolta tălpii', m: 120, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Mergem pe vârfuri, apoi pe călcâie, apoi pe partea din afară a tălpii, câte puțin. Desculți, pe covor, fără să alunecăm.', s: { obiecte: cu(TALPI, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și un joc pentru tălpi: așezat pe scaun, apucăm un creion sau o batistă de pe podea cu degetele de la picioare și le ducem într-o cutie.', s: { obiecte: cu(TALPI, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce exercițiu întărește tălpile?', var: ['mersul pe vârfuri', 'statul pe scaun', 'somnul'], corect: 'mersul pe vârfuri', bine: 'Bravo! Mersul pe vârfuri și pe călcâie face tălpile puternice.', rau: 'Tălpile se întăresc prin mișcare: mers pe vârfuri, pe călcâie și jocul cu creionul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum construim complexul de înviorare pentru clasa a treia. Are opt exerciții și durează cam zece minute. Fiecare exercițiu se repetă de câteva ori, numărând timpii.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Exercițiul corectiv vine după cele pentru picioare, când corpul e deja încălzit. La sfârșit, respirațiile adânci liniștesc inima.', s: { obiecte: cu(COMPLEX, ['c6', 'c7'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să schimb exercițiile, ca să nu mă plictisesc?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Păstrezi ordinea de sus în jos, dar poți schimba exercițiul pentru brațe sau pentru trunchi de la o săptămână la alta. Exercițiul corectiv rămâne în fiecare zi.', s: { obiecte: COMPLEX } },
  { c: 'B', q: { text: 'Unde punem exercițiul corectiv în complexul de înviorare?', var: ['după cele pentru picioare', 'chiar la început', 'nicăieri'], corect: 'după cele pentru picioare', bine: 'Corect! Când corpul e încălzit, exercițiul corectiv se face mai bine.', rau: 'Corectivul vine după exercițiile pentru picioare, când corpul e deja încălzit.' } },
  { c: 'B', poza: 'arata', t: 'Și regula de aur: exercițiile nu trebuie să doară. Dacă simți durere, te oprești și îi spui unui adult. Iar dacă medicul ți-a dat exerciții speciale, pe acelea le faci cu prioritate.' },
  { c: 'B', q: { text: 'Simți durere la un exercițiu. Ce faci?', var: ['mă opresc și spun', 'continui mai tare', 'repet de zece ori'], corect: 'mă opresc și spun', bine: 'Bravo! Exercițiile trebuie să ne facă bine. Durerea e un semnal de oprire.', rau: 'Când ne doare, ne oprim și îi spunem unui adult.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: exercițiile corective se fac încet și în fiecare zi, iar în complexul de înviorare punem mereu unul.', s: { obiecte: [], card: { titlu: '⭐ Corective și înviorare', randuri: ['Pentru spate: avionul, nuca între omoplați, cartea pe cap', 'Pentru tălpi: mers pe vârfuri, pe călcâie, creionul cu degetele', 'Înviorarea: opt exerciții, de sus în jos, cam zece minute', 'Corectivul în fiecare zi; dacă doare, ne oprim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Exercițiile corective se fac rar, fără grabă și în fiecare zi. Avionul și nuca între omoplați ajută spatele și umerii, iar mersul pe vârfuri și pe călcâie ajută tălpile. Dacă doare, ne oprim.' });
  return [
    e('Umerii fug înainte. Ce exercițiu ajută?', null, 'nuca între omoplați', ['mersul pe călcâie', 'genuflexiunile']),
    e('📘 Mersul cu cartea pe cap ne învață să ținem...', 'Mersul cu cartea pe cap ne învață să ținem ce?', 'capul sus', ['ochii închiși', 'brațele sus']),
    e('Partea scobită a tălpii se numește...', null, 'bolta tălpii', ['călcâi', 'gleznă']),
    e('Exercițiile corective le facem...', null, 'în fiecare zi', ['o dată pe lună', 'doar la școală']),
    e('Cu ce încheiem complexul de înviorare?', null, 'respirații adânci', ['un sprint', 'avionul']),
    e('Cum facem mișcările la exercițiile corective?', null, 'rar, fără grabă', ['foarte repede', 'cu smucituri']),
  ];
}
