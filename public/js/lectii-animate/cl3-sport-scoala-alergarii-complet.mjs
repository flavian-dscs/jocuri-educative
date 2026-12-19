// Educație fizică, clasa a III-a (varianta Completă): de ce învățăm tehnica alergării; încălzirea; exercițiile
// școlii alergării (jocul de gleznă, genunchii sus, pendularea gambei înapoi, pasul săltat); lucrul brațelor;
// alergarea de viteză: poziția de start din picioare, comanda Pe locuri și semnalul, accelerarea, viteza maximă,
// sosirea, culoarul și startul greșit; alergarea de rezistență: ritm egal, proba vorbirii, alternarea cu mersul;
// capcane și siguranță (durere, amețeală, apă); revenirea după efort; exerciții sigure acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-scoala-alergarii-complet', baza: 'cl3-sport-scoala-alergarii', titlu: 'Școala alergării: viteză și rezistență', icon: '🏃', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-atletism-alergare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const SCOALA = coloanaCuv([['s1', 'Jocul de gleznă'], ['s2', 'Genunchii sus'], ['s3', 'Pendularea gambei înapoi'], ['s4', 'Pasul săltat']], 90, { m: 24, bg: '#bfdbfe' }, 70);
const INCALZIRE = coloanaCuv([['n1', 'mers, apoi alergare ușoară'], ['n2', 'rotiri de glezne și genunchi'], ['n3', 'rotiri de brațe și umeri'], ['n4', '5–10 minute']], 90, { m: 22, bg: '#fef9c3' }, 70);
const START = coloanaCuv([['p1', 'piciorul puternic în față, lângă linie'], ['p2', 'celălalt în spate, la o talpă-două'], ['p3', 'genunchii ușor îndoiți, trunchiul aplecat'], ['p4', 'brațul opus piciorului din față, înainte'], ['p5', 'privirea pe pistă, câțiva metri în față']], 70, { m: 19, bg: '#bbf7d0' }, 62);
const FAZE = [['f1', 'start'], ['f2', 'accelerare'], ['f3', 'viteză maximă'], ['f4', 'sosire']].map(([k, w], i) => ({ k, w, box: true, m: 19, bg: '#fde68a', x: 80 + i * 155, y: 110 }));
const PISTA = [
  ...[120, 312, 500].map((x, i) => ({ k: `cul${i}`, w: `culoarul ${i + 1}`, m: 20, c: '#e5e7eb', x, y: 225 })),
  { k: 'r1', e: '🏃', m: 54, x: 120, y: 290 },
  { k: 'r2', e: '🏃', m: 54, x: 312, y: 290 },
  { k: 'r3', e: '🏃', m: 54, x: 500, y: 290 },
];
const BRATE = [{ k: 'brat', e: '💪', m: 90, x: 140, y: 170 }, ...coloanaCuv([['b1', 'cotul îndoit, cam în unghi drept'], ['b2', 'înainte până la bărbie'], ['b3', 'înapoi până la șold'], ['b4', 'nu prin fața pieptului']], 90, { m: 19, bg: '#e0f2fe' }, 66, 400)];
const REZ = [{ k: 'rez', e: '🫁', m: 90, x: 312, y: 100 }, ...coloanaCuv([['z1', 'ritm egal, pași mai scurți'], ['z2', 'proba vorbirii: pot spune o propoziție'], ['z3', 'la nevoie: alergare, apoi mers, apoi alergare']], 210, { m: 19, bg: '#bbf7d0' }, 62)];
const GRESELI = coloanaCuv([['x1', '❌ la viteză alergăm pe călcâie'], ['x2', '❌ brațele trec prin fața pieptului'], ['x3', '❌ ne uităm înapoi după colegi'], ['x4', '❌ pornim prea tare la rezistență']], 80, { m: 20, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Alergi în fiecare zi: în pauză, în parc, după minge. Azi învățăm să alergi corect: repede pe distanțe scurte și cu răbdare pe distanțe lungi.', s: { obiecte: [{ k: 'om', e: '🏃', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar alergarea nu se învață. Toată lumea știe să alerge!' },
  { c: 'B', poza: 'arata', t: 'Toți alergăm, dar nu toți alergăm la fel de ușor. Cu o tehnică bună obosești mai puțin și te accidentezi mai rar. Pentru asta avem școala alergării.' },
  { c: 'B', poza: 'arata', t: 'Înainte de orice alergare ne încălzim cinci până la zece minute. Începem cu mers și alergare ușoară, apoi rotim gleznele, genunchii și brațele. Mușchii încălziți lucrează mai bine.', s: { obiecte: INCALZIRE } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Școala alergării are mai multe exerciții. Fiecare îmbunătățește o parte a pasului. Le facem pe distanțe scurte, de zece până la cincisprezece metri, cu pauză între ele.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Jocul de gleznă: pași mici și repezi, pe vârfuri, cu genunchii aproape întinși. Glezna lucrează ca un arc. Așa învățăm să alergăm pe partea din față a tălpii.', s: { obiecte: cu(SCOALA, 's1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'La genunchii sus, coapsa urcă până ajunge paralelă cu solul, iar trunchiul nu se lasă pe spate. La pendularea gambei înapoi, genunchii privesc în jos, iar călcâiul vine spre șezut.', s: { obiecte: cu(SCOALA, ['s2', 's3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'La care exercițiu genunchii privesc în jos, iar călcâiul vine spre șezut?', var: ['pendularea gambei înapoi', 'genunchii sus', 'jocul de gleznă'], corect: 'pendularea gambei înapoi', bine: 'Corect! Gamba pendulează înapoi, ca limba unui ceas, iar genunchii rămân orientați în jos.', rau: 'Acesta este exercițiul de pendulare a gambei înapoi. La genunchii sus, coapsa urcă înainte.' } },
  { c: 'B', poza: 'arata', t: 'Pasul săltat ne învață desprinderea de pe sol. Facem un pas, apoi un mic salt pe același picior, iar brațul opus urcă înainte. Ritmul sună ca o tobă: pas, salt, pas, salt.', s: { obiecte: cu(SCOALA, 's4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Brațele dau ritmul picioarelor. Le ținem îndoite din cot, cu palmele ușor închise. Merg înainte până la bărbie și înapoi până la șold, fără să treacă prin fața pieptului.', s: { obiecte: BRATE } },
  { c: 'B', q: { text: 'Piciorul stâng pășește înainte. Ce braț merge înainte odată cu el?', var: ['brațul drept', 'brațul stâng', 'niciunul'], corect: 'brațul drept', bine: 'Bravo! Brațele lucrează opus picioarelor. Așa corpul rămâne echilibrat și nu se răsucește.', rau: 'Brațele lucrează opus picioarelor: piciorul stâng înainte, brațul drept înainte.' } },
  { c: 'B', poza: 'arata', t: 'Acum, viteza. La startul din picioare, piciorul mai puternic stă în față, chiar lângă linie, fără s-o calce. Celălalt picior stă în spate, la o talpă sau două. Genunchii sunt ușor îndoiți, iar trunchiul e aplecat înainte.', s: { obiecte: cu(START, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațul opus piciorului din față stă înainte, iar privirea cade pe pistă, câțiva metri mai departe. Profesorul spune Pe locuri, apoi dă semnalul de plecare: un fluier, o bătaie din palme sau cuvântul Start.', s: { obiecte: cu(START, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La startul din picioare, unde așezi piciorul din față?', var: ['lângă linie', 'pe linie', 'peste linie'], corect: 'lângă linie', bine: 'Corect! Piciorul stă chiar lângă linie, fără s-o atingă. Așa startul e valabil.', rau: 'Piciorul din față stă lângă linie, fără s-o calce. Dacă o calci, startul nu e valabil.' } },
  { c: 'B', poza: 'arata', t: 'După start vine accelerarea: pașii devin tot mai lungi și mai repezi, iar trunchiul se ridică treptat. Urmează viteza maximă, pe pingea, apoi sosirea, pe care o trecem fără să încetinim.', s: { obiecte: [...cu(FAZE, 'f2', { lumina: true, bg: '#bbf7d0' }), { k: 'om', e: '🏃', m: 90, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Pe pistă, fiecare aleargă pe culoarul lui, de la start până după sosire. Nu tăiem calea colegului: așa e corect și sigur. Cine pleacă înainte de semnal face un start greșit, iar cursa se reia.', s: { obiecte: [...FAZE, ...PISTA] } },
  { c: 'B', poza: 'arata', t: 'Alergarea de rezistență e altfel: durează câteva minute, într-un ritm egal. Pornim mai încet decât credem că putem. Cine pleacă prea tare obosește la jumătate.', s: { obiecte: cu(REZ, 'z1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru ritm avem proba vorbirii: dacă poți spune o propoziție scurtă în timp ce alergi, ritmul e potrivit. La început putem alterna alergarea cu mersul, fără să ne oprim de tot.', s: { obiecte: cu(REZ, ['z2', 'z3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La alergarea de rezistență, după ce îți dai seama că ritmul e potrivit?', var: ['pot spune o propoziție', 'gâfâi foarte tare', 'nu mai pot vorbi'], corect: 'pot spune o propoziție', bine: 'Bravo! Dacă poți vorbi puțin, ai destul aer pentru încă multe minute de alergare.', rau: 'Când nu mai poți vorbi, alergi prea repede pentru rezistență. Ritmul e bun dacă poți spune o propoziție scurtă.' } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ai de alergat cincizeci de metri, cu start din picioare. Spune-mi cum pornești.', s: { obiecte: [{ k: 'om', e: '🏃', m: 90, x: 140, y: 200 }, { k: 'lin', w: 'linia de start', box: true, m: 20, bg: '#ffffff', x: 140, y: 300 }, { k: 'sos', e: '🏁', m: 70, l: 'sosirea', x: 500, y: 200 }], creta: ['50 m, start din picioare'], cretaY: 30 } },
  { c: 'C', poza: 'gandeste', t: 'Pun piciorul puternic în față, chiar pe linie, ca să câștig puțin loc. La semnal, mă ridic drept și alerg.' },
  { c: 'B', poza: 'arata', t: 'Am două lucruri de corectat. Piciorul stă lângă linie, nu pe ea, altfel startul nu e valabil. Și nu te ridici drept dintr-odată: trunchiul se ridică treptat, în timpul accelerării.', s: { obiecte: cu(START, ['p1', 'p3'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Ai trecut linia de sosire în viteză. Ce faci apoi?', var: ['încetinesc treptat', 'mă opresc brusc', 'mă arunc pe jos'], corect: 'încetinesc treptat', bine: 'Corect! Încetinim treptat, în câțiva pași, apoi mergem. O oprire bruscă ne poate dezechilibra.', rau: 'După sosire încetinim treptat, în câțiva pași. O oprire bruscă sau o aruncare pe jos ne pot lovi.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele alergării. Uită-te bine la ele: pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine se uită înapoi în timpul cursei pierde din viteză și poate ieși de pe culoar. Privirea rămâne spre sosire, iar capul nu se clatină în toate părțile.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Pornești în sprint o alergare de trei minute. Ce se întâmplă?', var: ['obosesc devreme', 'termin primul', 'nu contează'], corect: 'obosesc devreme', bine: 'Corect! Sprintul consumă repede puterea. La rezistență pornim liniștit și păstrăm un ritm egal.', rau: 'Un sprint la început te obosește înainte de jumătate. La rezistență pornim liniștit, în ritm egal.' }, s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă apare junghiul, încetinești și respiri adânc. Dar dacă simți durere în piept, amețeală sau greață, te oprești imediat și îi spui profesorului. În pauze bem apă, în înghițituri mici.', s: { obiecte: [{ k: 'apa', e: '💧', m: 90, x: 200, y: 170 }, { k: 'stop', e: '✋', m: 90, l: 'mă opresc și spun', x: 430, y: 170 }] } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Școala alergării te ajută și la joacă. La jocul de-a leapșa, pornirea rapidă vine din poziția de start. La un cros în parc, ajungi ușor la sosire dacă îți împarți puterea.', s: { obiecte: [{ k: 'j1', e: '👫', m: 90, l: 'leapșa', x: 190, y: 170 }, { k: 'j2', e: '🌳', m: 90, l: 'crosul în parc', x: 440, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'După efort urmează revenirea. Mergem câteva minute și respirăm liniștit, până când inima se calmează. Abia apoi facem câteva întinderi ușoare.' },
  { c: 'B', q: { text: 'Ai terminat alergarea de rezistență. Ce faci imediat după?', var: ['merg câteva minute', 'mă întind pe jos', 'beau apă cu gheață'], corect: 'merg câteva minute', bine: 'Bravo! Mersul ajută inima și respirația să se liniștească treptat.', rau: 'Imediat după efort mergem câteva minute. Așa inima și respirația revin treptat la normal.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă pot face jocul de gleznă și genunchii sus pe loc, câte zece secunde!' },
  { c: 'B', poza: 'bucuros', t: 'Da, pe loc, pe o podea care nu alunecă și departe de mobilă. Pentru alergarea adevărată ieși cu un adult în parc sau pe terenul de sport, niciodată pe stradă.', s: { obiecte: [{ k: 'casa', e: '🏠', m: 100, l: 'doar pe loc', x: 200, y: 170 }, { k: 'parc', e: '🏞️', m: 100, l: 'alergare cu un adult', x: 430, y: 170 }] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat la școala alergării.', s: { obiecte: [], card: { titlu: '⭐ Școala alergării', randuri: ['Exerciții: jocul de gleznă, genunchii sus, pendularea gambei, pasul săltat', 'Brațele: îndoite, opuse picioarelor, nu prin fața pieptului', 'Viteza: start, accelerare, viteză maximă, sosire', 'Startul: piciorul puternic lângă linie, trunchiul aplecat', 'Rezistența: ritm egal, pot spune o propoziție'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne încălzim întâi. La viteză: start din picioare, accelerare, viteză maximă pe pingea și sosire fără să încetinim. La rezistență: ritm egal, verificat cu proba vorbirii. Brațele lucrează opus picioarelor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce începe orice alergare?', null, 'cu încălzirea', ['cu un sprint', 'cu o pauză lungă']),
    b('Pași mici, pe vârfuri, cu glezna ca un arc. Ce exercițiu este?', null, 'jocul de gleznă', ['pasul săltat', 'genunchii sus'], 'La jocul de gleznă facem pași mici și repezi, pe vârfuri, cu genunchii aproape întinși.'),
    b('Pe ce culoar alergi la o cursă de viteză?', null, 'pe culoarul meu', ['pe oricare', 'pe al colegului'], 'Fiecare aleargă pe culoarul lui, de la start până după sosire.'),
    // mediu
    e('La genunchii sus, coapsa ajunge...', null, 'paralelă cu solul', ['lipită de piept', 'jos, lângă sol'], 'Coapsa urcă până ajunge paralelă cu solul, iar trunchiul stă drept.'),
    e('Ce fază urmează imediat după start?', null, 'accelerarea', ['sosirea', 'viteza maximă'], 'Fazele sunt: startul, accelerarea, viteza maximă și sosirea.'),
    e('Un copil pleacă înainte de semnal. Ce se întâmplă?', null, 'cursa se reia', ['câștigă cursa', 'continuă singur'], 'Plecarea înainte de semnal este un start greșit, iar cursa se reia.'),
    // de gândire
    e('Alergi de patru minute. Poți spune o propoziție, dar respiri repede. Ce faci?', null, 'păstrez ritmul', ['accelerez tare', 'mă opresc brusc'], 'Dacă poți spune o propoziție, ritmul e potrivit. Îl păstrezi până la final.'),
    e('Un coleg aleargă 50 m și încetinește înainte de sosire. Ce sfat îi dai?', 'Un coleg aleargă cincizeci de metri și încetinește înainte de sosire. Ce sfat îi dai?', 'treci linia în viteză', ['oprește-te pe linie', 'e bine așa'], 'La viteză trecem linia de sosire fără să încetinim și încetinim abia după ea.'),
  ];
}
