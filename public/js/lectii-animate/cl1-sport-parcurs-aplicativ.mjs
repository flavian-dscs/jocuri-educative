// Educație fizică, clasa I: Parcursul aplicativ: echilibru, escaladare, cățărare, târâre, tracțiune; siguranța (cățărarea doar la sală). Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-parcurs-aplicativ', titlu: 'Parcursul aplicativ', icon: '🧗', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-catarare-escaladare-tarare'] };
export const CAPITOLE = ['Pornim', 'Echilibrul', 'Escaladarea și cățărarea', 'Târârea și tracțiunea', 'Regula'];

const statii = rand([['ech', '🤸', 'echilibru'], ['esc', '📦', 'escaladare'], ['cat', '🪜', 'cățărare'], ['tar', '🦎', 'târâre'], ['tra', '🦭', 'tracțiune']], 170, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un parcurs aplicativ e un traseu cu mai multe stații, iar la fiecare stație facem altă mișcare.', s: { obiecte: statii } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima stație e echilibrul. Mergem pe o linie trasată pe sol sau pe banca de gimnastică, cu brațele lateral. Mai greu: cu un săculeț pe cap!', s: { obiecte: cu(statii, 'ech', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă poți lipi pe podea o bandă de hârtie și mergi pe ea, cu călcâiul lipit de vârful celuilalt picior.', s: { obiecte: [{ k: 'linie', w: '━━━━━━━━━━━━', m: 34, x: 312, y: 200 }, { k: 'ech', e: '🤸', x: 312, y: 110, m: 80 }] } },
  { c: 'B', q: { text: 'Acasă, pe ce exersăm echilibrul?', var: ['pe podea', 'pe marginea patului', 'pe spătarul scaunului'], corect: 'pe podea', bine: 'Corect! Pe podea nu avem de unde cădea.', rau: 'Acasă exersăm echilibrul pe o linie lipită pe podea.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol, de exemplu peste lada de gimnastică. Urcăm cu sprijin pe mâini și coborâm ușor, pe partea cealaltă.', s: { obiecte: cu(statii, 'esc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cățărarea: urcăm pe scara fixă din sală, treaptă cu treaptă, ținându-ne bine cu mâinile. Coborâm la fel de încet și nu sărim de sus.', s: { obiecte: cu(statii, 'cat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cățărarea și escaladarea le facem doar la sala de sport, cu profesorul lângă noi și cu saltele pe jos. Acasă nu ne cățărăm pe mobilă, pe dulap sau pe pervaz!', s: { obiecte: rand([['sala', '🏫', 'doar la sală'], ['nu', '🚫', 'nu pe mobilă']], 170, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Nici pe raft, ca să ajung la jucării?' },
  { c: 'B', poza: 'bucuros', t: 'Nici acolo. Rafturile și dulapurile se pot răsturna. Rogi un adult să îți dea jucăria.' },
  { c: 'B', q: { text: 'Unde ne cățărăm?', var: ['pe scara fixă', 'pe dulap', 'pe raft'], corect: 'pe scara fixă', bine: 'Bravo! Și doar cu profesorul lângă noi.', rau: 'Ne cățărăm doar la sală, pe scara fixă, cu profesorul.' } },
  { c: 'B', q: { text: 'Cum coborâm de pe scara fixă?', var: ['încet, treaptă cu treaptă', 'sărind de sus', 'alunecând'], corect: 'încet, treaptă cu treaptă', bine: 'Corect! Mâinile se țin bine până jos.', rau: 'Coborâm încet, treaptă cu treaptă, fără să sărim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Târârea: trecem pe sub un obstacol jos, pe coate și genunchi, ca o șopârlă pe sub o creangă. Tracțiunea: culcați pe burtă pe bancă, ne tragem înainte cu brațele.', s: { obiecte: cu(statii, ['tar', 'tra'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi legăm stațiile într-un traseu. Trecem pe rând, câte unul, iar următorul copil pornește doar la semnal.', s: { obiecte: statii } },
  { c: 'C', poza: 'bucuros', t: 'Un parcurs e ca o aventură cu cinci stații!' },
  { c: 'B', q: { text: 'Cum trecem pe sub un obstacol jos?', var: ['pe coate și genunchi', 'sărind peste el', 'în picioare'], corect: 'pe coate și genunchi', bine: 'Bravo! Ca o șopârlă.', rau: 'Pe sub un obstacol jos trecem târâș, pe coate și genunchi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la parcurs trecem pe rând, cu grijă. Cățărarea și escaladarea le facem doar la sală, cu profesorul.', s: { obiecte: [], card: { titlu: '⭐ Parcursul aplicativ', randuri: ['Echilibru: pe linie, brațele lateral', 'Cățărare: doar la sală, cu profesorul', 'Târâre: pe sub obstacol'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Escaladăm lada, ne cățărăm pe scara fixă doar la sală, cu profesorul, ne târâm pe sub obstacole și trecem pe rând.' });
  return [
    e('📦 Trecem peste lada de gimnastică. Cum se numește?', 'Trecem peste lada de gimnastică. Cum se numește?', 'escaladare', ['târâre', 'înot']),
    e('🪜 Pe scara fixă din sală facem...', 'Pe scara fixă din sală ce facem?', 'cățărare', ['târâre', 'alergare']),
    e('Ne cățărăm doar...', null, 'la sală, cu profesorul', ['pe dulap', 'pe pervaz']),
    e('Pe coate și genunchi, pe sub obstacol, înaintăm...', null, 'târâș', ['în zbor', 'în salturi']),
    e('Acasă exersăm echilibrul pe...', null, 'o linie pe podea', ['marginea patului', 'balustradă']),
    e('Într-un parcurs aplicativ trecem...', null, 'pe rând, câte unul', ['toți deodată', 'împingându-ne']),
  ];
}
