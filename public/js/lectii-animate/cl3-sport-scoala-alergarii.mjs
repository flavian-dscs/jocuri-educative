// Educație fizică, clasa a III-a: Școala alergării (genunchii sus, pendularea gambei, pasul săltat), mișcarea brațelor, fazele alergării de viteză cu start din picioare și alergarea de rezistență (ritm, respirație, junghiul). Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-scoala-alergarii', titlu: 'Școala alergării: viteză și rezistență', icon: '🏃', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-atletism-alergare'] };
export const CAPITOLE = ['Pornim', 'Școala alergării', 'Viteza', 'Rezistența', 'Regula'];

const SCOALA = coloanaCuv([['g', 'Genunchii sus'], ['c', 'Călcâiele la șezut'], ['p', 'Pasul săltat']], 110);
const FAZE = coloanaCuv([['f1', '1. Startul din picioare'], ['f2', '2. Accelerarea'], ['f3', '3. Viteza maximă'], ['f4', '4. Sosirea']], 80, {}, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să pornești din picioare, să accelerezi și să-ți împarți puterea la alergarea lungă. Azi învățăm exercițiile școlii alergării și fazele unei curse de viteză.', s: { obiecte: [{ k: 'd', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ca la orice alergare, ne încălzim întâi: mers, alergare ușoară, rotiri de glezne și de genunchi. Alergăm pe terenul de sport sau în parc, nu pe stradă, iar acasă exersăm doar pe loc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Școala alergării are exerciții care ne învață pașii corecți. Primul: alergarea cu genunchii sus. Ridicăm pe rând genunchii până la nivelul șoldului, stăm pe vârfuri, cu spatele drept.', s: { obiecte: cu(SCOALA, 'g', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: alergarea cu pendularea gambei înapoi. Ducem pe rând călcâiele spre șezut, cu genunchii orientați în jos. Al treilea: pasul săltat. Facem un pas și o mică săritură pe același picior, apoi schimbăm piciorul.', s: { obiecte: cu(SCOALA, ['c', 'p'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe care dintre ele le pot face acasă?' },
  { c: 'B', poza: 'bucuros', t: 'Pe toate, pe loc, câte zece secunde, pe un covor care nu alunecă, departe de mobilă. Între ele faci o pauză scurtă și respiri liniștit.' },
  { c: 'B', q: { text: 'La alergarea cu genunchii sus, până unde ridicăm genunchii?', var: ['la nivelul șoldului', 'până la bărbie', 'puțin de tot'], corect: 'la nivelul șoldului', bine: 'Bravo! Genunchiul urcă la nivelul șoldului, iar spatele rămâne drept.', rau: 'Ridicăm genunchii până la nivelul șoldului, cu spatele drept.' } },
  { c: 'B', poza: 'arata', t: 'Și brațele aleargă! Sunt îndoite din cot, cam în unghi drept, și se mișcă înainte și înapoi, pe lângă corp. Brațul stâng merge înainte odată cu piciorul drept. Umerii stau relaxați.', s: { obiecte: [{ k: 'brat', e: '💪', x: 312, y: 150, m: 110, l: 'cotul îndoit' }] } },
  { c: 'B', q: { text: 'Cum se mișcă brațele la alergare?', var: ['înainte și înapoi', 'în cerc', 'peste piept'], corect: 'înainte și înapoi', bine: 'Corect! Pe lângă corp, ca niște pendule.', rau: 'Brațele îndoite se mișcă înainte și înapoi, pe lângă corp, nu prin fața pieptului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O cursă de viteză are patru faze: startul din picioare, accelerarea, alergarea cu viteză maximă și sosirea.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'La viteză alergăm pe partea din față a tălpii, adică pe pingea, nu pe călcâie. Pașii sunt repezi și elastici, iar privirea merge înainte, spre linia de sosire.', s: { obiecte: cu(FAZE, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sosire nu încetinim! Trecem linia în viteză maximă și încetinim abia după ea, treptat. Alergătorii buni își aruncă pieptul înainte chiar pe linie.', s: { obiecte: cu(FAZE, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce parte a tălpii alergăm la viteză?', var: ['pe pingea', 'pe călcâie', 'pe marginea tălpii'], corect: 'pe pingea', bine: 'Bravo! Pe partea din față a tălpii pașii sunt repezi și elastici.', rau: 'La viteză alergăm pe pingea, adică pe partea din față a tălpii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La rezistență alergăm mai încet, dar mult timp fără oprire, de exemplu câteva minute. Pașii sunt mai scurți, iar piciorul calcă moale, pe toată talpa.', s: { obiecte: [{ k: 'rez', e: '🫁', x: 312, y: 150, m: 110, l: 'ritm egal' }] } },
  { c: 'B', poza: 'arata', t: 'Respirația ne ajută: inspirăm pe nas și expirăm pe gură, în ritmul pașilor. De exemplu, trei pași inspirăm și trei pași expirăm.', s: { obiecte: [{ k: 'rez', e: '🫁', x: 312, y: 120, m: 100, l: 'ritm egal' }], creta: ['inspir pe nas, expir pe gură'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: 'Uneori mă înțeapă în coastă când alerg. Ce fac?', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acela e un junghi. Încetinești, respiri adânc și apeși ușor locul cu palma. De obicei trece repede. Dacă te doare tare sau amețești, te oprești și îi spui profesorului.' },
  { c: 'B', q: { text: 'Ai un junghi în timpul alergării. Ce faci mai întâi?', var: ['încetinesc și respir adânc', 'alerg mai repede', 'mă așez brusc'], corect: 'încetinesc și respir adânc', bine: 'Corect! Încetinim și respirăm adânc, iar junghiul trece.', rau: 'Încetinim, respirăm adânc și apăsăm ușor locul. Nu grăbim pasul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: exersăm școala alergării, mișcăm brațele înainte și înapoi, la viteză alergăm pe pingea și trecem linia fără să încetinim, iar la rezistență respirăm în ritmul pașilor.', s: { obiecte: [], card: { titlu: '⭐ Școala alergării', randuri: ['Genunchii sus, călcâiele la șezut, pas săltat', 'Brațele: îndoite, înainte și înapoi', 'Viteza: pe pingea, trec linia în viteză', 'Rezistența: ritm egal, nas și gură', 'Junghi: încetinesc și respir adânc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Școala alergării: genunchii sus, călcâiele la șezut și pasul săltat. Brațele merg înainte și înapoi, opus picioarelor. La viteză trecem linia fără să încetinim, iar la rezistență inspirăm pe nas și expirăm pe gură.' });
  return [
    e('Exercițiul în care ducem călcâiele spre șezut se numește...', null, 'pendularea gambei', ['genunchii sus', 'pasul săltat']),
    e('Pas, mică săritură pe același picior, apoi schimb. Este...', null, 'pasul săltat', ['pasul lateral', 'pasul V']),
    e('Brațul stâng merge înainte odată cu piciorul...', null, 'drept', ['stâng', 'niciunul']),
    e('Prima fază a cursei de viteză este...', null, 'startul', ['sosirea', 'accelerarea']),
    e('🏁 La o cursă de viteză, încetinim abia...', 'La o cursă de viteză, când încetinim?', 'după linia de sosire', ['înainte de linie', 'la jumătatea cursei']),
    e('La alergarea de rezistență, inspirăm pe...', null, 'nas', ['gură']),
  ];
}
