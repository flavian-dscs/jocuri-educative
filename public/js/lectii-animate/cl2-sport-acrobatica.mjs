// Educație fizică, clasa a II-a: Gimnastică acrobatică pas cu pas: mișcările de bază (îndoire, întindere, răsucire, balansare, întoarcere), cumpăna pe un genunchi, podul de jos, rulări, rostogolirea înainte din ghemuit în ghemuit. Doar pe saltea, cu profesorul; acasă le recunoaștem. Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-acrobatica', titlu: 'Acrobatica: rulări și rostogolirea înainte', icon: '🤸', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['2-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Mișcările de bază', 'Cumpăna și podul', 'Rulări și rostogolire', 'Regula'];

const SIGUR = [{ k: 'saltea', e: '🟦', x: 200, y: 130, m: 100, l: 'salteaua' }, { k: 'prof', e: '🧑‍🏫', x: 424, y: 130, m: 100, l: 'profesorul' }];
const BAZA = [
  { k: 'ind', w: 'îndoire', box: true, m: 28, x: 190, y: 110 },
  { k: 'int', w: 'întindere', box: true, m: 28, x: 434, y: 110 },
  { k: 'ras', w: 'răsucire', box: true, m: 28, x: 190, y: 220 },
  { k: 'bal', w: 'balansare', box: true, m: 28, x: 434, y: 220 },
];
const ROSTO = coloanaCuv([['r1', '1. Din ghemuit, palmele pe saltea'], ['r2', '2. Bărbia în piept'], ['r3', '3. Mă rostogolesc pe spatele rotund'], ['r4', '4. Ajung tot în ghemuit']], 80, {}, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am cunoscut cumpăna, podul și rostogolirea. Azi aflăm cum se fac pas cu pas.', s: { obiecte: [{ k: 'd', e: '🤸', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Regula rămâne aceeași: elementele acrobatice se fac doar pe saltea, la sala de sport, cu profesorul lângă noi. Acasă doar le recunoaștem și le învățăm numele.', s: { obiecte: SIGUR, creta: ['Doar pe saltea, la sală, cu profesorul!'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Și ce pot exersa acasă?' },
  { c: 'B', poza: 'bucuros', t: 'Mișcările de bază ale corpului, în picioare, într-un loc liber. Ele pregătesc corpul pentru acrobații.' },
  { c: 'B', q: { text: 'Unde facem rostogolirea înainte?', var: ['pe saltea, la sală', 'pe pat', 'pe covor, acasă'], corect: 'pe saltea, la sală', bine: 'Corect! Pe saltea și cu profesorul lângă noi.', rau: 'Rostogolirea o facem doar pe saltea, la sala de sport, cu profesorul.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Îndoirea: ne aplecăm sau îndoim genunchii. Întinderea: ne lungim cât mai mult, spre tavan. Răsucirea: rotim trunchiul spre stânga și spre dreapta, cu picioarele pe loc.', s: { creta: [], obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Balansarea: brațele se mișcă înainte și înapoi, ca pendulul unui ceas. Și încă o mișcare: întoarcerea pe loc, cu pași mici, ca să nu ne amețim.', s: { obiecte: cu(BAZA, 'bal', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce mișcare facem când rotim trunchiul, cu picioarele pe loc?', var: ['răsucirea', 'balansarea', 'întinderea'], corect: 'răsucirea', bine: 'Bravo! Picioarele stau, iar trunchiul se răsucește.', rau: 'Aceasta este răsucirea: rotim trunchiul, iar picioarele stau pe loc.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cumpăna pe un genunchi: pe saltea, cu sprijin pe palme și pe un genunchi, ridicăm celălalt picior întins, înapoi. Privim înainte, iar spatele stă drept.', s: { obiecte: [{ k: 'd', e: '🦵', x: 312, y: 140, m: 110, l: 'cumpăna pe un genunchi' }] } },
  { c: 'B', poza: 'arata', t: 'Podul de jos: din culcat pe spate, cu genunchii îndoiți și tălpile pe saltea, împingem în palme și în tălpi și ridicăm burta sus, ca un arc. Profesorul ne sprijină de spate.', s: { obiecte: [{ k: 'd', e: '🌉', x: 312, y: 140, m: 110, l: 'podul de jos' }] } },
  { c: 'B', q: { text: 'Pe ce ne sprijinim la cumpăna pe un genunchi?', var: ['palme și un genunchi', 'pe cap', 'pe un deget'], corect: 'palme și un genunchi', bine: 'Corect! Celălalt picior se ridică întins, înapoi.', rau: 'La cumpăna pe un genunchi ne sprijinim pe palme și pe un genunchi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rulările: din ghemuit, cu genunchii la piept și bărbia în piept, ne legănăm pe spatele rotund, înainte și înapoi. La rularea laterală, din culcat, ne rostogolim într-o parte, ca un creion.', s: { obiecte: [{ k: 'd', e: '🥚', x: 200, y: 140, m: 100, l: 'rularea din ghemuit' }, { k: 'cr', e: '✏️', x: 424, y: 140, m: 100, l: 'rularea laterală' }] } },
  { c: 'B', poza: 'arata', t: 'Acum rostogolirea înainte din ghemuit în ghemuit, pas cu pas.', s: { obiecte: ROSTO } },
  { c: 'B', poza: 'arata', t: 'Salteaua o atinge ceafa, apoi spatele rotund, niciodată creștetul capului. De aceea bărbia stă lipită de piept, iar profesorul ne ajută la fiecare încercare.', s: { obiecte: cu(ROSTO, 'r2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Încep din ghemuit și termin tot în ghemuit, rotund ca o minge!' },
  { c: 'B', q: { text: 'Ce parte a capului atinge salteaua la rostogolire?', var: ['ceafa', 'creștetul', 'fruntea'], corect: 'ceafa', bine: 'Bravo! Bărbia în piept, iar salteaua o atinge doar ceafa.', rau: 'Salteaua o atinge ceafa. Creștetul nu atinge niciodată salteaua, de aceea bărbia stă în piept.' } },
  { c: 'B', q: { text: 'În ce poziție terminăm rostogolirea înainte?', var: ['în ghemuit', 'pe burtă', 'în mâini'], corect: 'în ghemuit', bine: 'Corect! Pornim din ghemuit și ajungem tot în ghemuit.', rau: 'Rostogolirea înainte pornește din ghemuit și se termină tot în ghemuit.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: acrobațiile se fac doar pe saltea, la sală, cu profesorul. Acasă exersăm mișcările de bază, iar la rostogolire bărbia stă în piept.', s: { obiecte: [], card: { titlu: '⭐ Acrobatica, pas cu pas', randuri: ['Doar pe saltea, la sală, cu profesorul', 'Acasă: îndoire, întindere, răsucire, balansare', 'Rostogolire: bărbia în piept, din ghemuit în ghemuit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acrobațiile se fac doar pe saltea, la sală, cu profesorul. La rostogolire bărbia stă în piept, salteaua o atinge ceafa, iar noi pornim și ajungem în ghemuit.' });
  return [
    e('Rostogolirea înainte o facem...', null, 'pe saltea, cu profesorul', ['pe pat, acasă', 'pe asfalt']),
    e('La rostogolire bărbia stă...', null, 'în piept', ['sus', 'pe saltea']),
    e('Brațele merg înainte și înapoi, ca un pendul. Este...', null, 'balansarea', ['răsucirea', 'rularea']),
    e('🌉 Din culcat pe spate, ridicăm burta sus, ca un arc. Este...', 'Din culcat pe spate, ridicăm burta sus, ca un arc. Ce element este?', 'podul de jos', ['cumpăna', 'rularea']),
    e('✏️ Ne rostogolim într-o parte, ca un creion. Este rularea...', 'Ne rostogolim într-o parte, ca un creion. Ce fel de rulare este?', 'laterală', ['înainte', 'în sus']),
    e('Acasă putem exersa...', null, 'mișcările de bază', ['rostogolirea', 'podul']),
  ];
}
