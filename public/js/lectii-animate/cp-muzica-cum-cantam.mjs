// Muzică și mișcare, clasa pregătitoare: Cum cântăm frumos: poziția, tonul și semnalul de început. Profesor: Noti.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-cum-cantam', titlu: 'Cum cântăm frumos', icon: '🎤', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-cum-cantam'] };
export const CAPITOLE = ['Pornim', 'Poziția', 'Tonul și semnalul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti, nota muzicală. Azi învățăm cum cântăm frumos, toți împreună.' },
  { c: 'C', poza: 'gandeste', t: 'Cântatul se învață?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Ca la orice joc, și la cântat sunt câteva reguli.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi poziția: stăm drept, cu umerii relaxați și capul sus. Dacă stăm pe scaun, spatele e lipit de spătar.', s: { obiecte: [{ k: 'd', e: '🧍', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Respirăm liniștit pe nas, ca și cum am mirosi o floare, apoi cântăm.', s: { obiecte: [{ k: 'd', e: '🌷', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum stăm când cântăm?', var: ['drept, cu capul sus', 'cocoșați', 'culcați pe bancă'], corect: 'drept, cu capul sus', bine: 'Corect! Așa vocea iese ușor.', rau: 'Când cântăm stăm drept, cu capul sus.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Doamna învățătoare ne dă tonul: cântă primul sunet, ca să pornim toți la fel de sus.' },
  { c: 'B', poza: 'arata', t: 'Apoi dă semnalul de început: ridică mâna sau numără: unu, doi, trei! Abia atunci începem toți deodată.', s: { obiecte: coloanaCuv([['p1', '1. Ascult tonul'], ['p2', '2. Aștept semnalul'], ['p3', '3. Cântăm împreună']], 100) } },
  { c: 'B', q: { text: 'Când începem să cântăm?', var: ['la semnalul de început', 'oricând vreau eu', 'după ce pleacă toți'], corect: 'la semnalul de început', bine: 'Bravo! Așa cântăm toți deodată.', rau: 'Începem doar la semnal, ca să cântăm împreună.' } },
  { c: 'B', q: { text: 'Cum cântăm în cor?', var: ['frumos, fără să strigăm', 'cât de tare putem', 'fiecare alt cântec'], corect: 'frumos, fără să strigăm', bine: 'Corect! Cântatul nu e strigat.', rau: 'Cântăm frumos, fără să strigăm, și ne ascultăm colegii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: stăm drept, ascultăm tonul, așteptăm semnalul și cântăm frumos, împreună.', s: { obiecte: [], card: { titlu: '⭐ Cântăm frumos', randuri: ['Stau drept, respir liniștit', 'Ascult tonul', 'Încep la semnal'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stăm drept, respirăm pe nas, ascultăm tonul și începem la semnal. Nu strigăm.' });
  return [
    e('Primul sunet, pe care îl cântă învățătoarea, se numește...', null, 'ton', ['pauză', 'clopoțel']),
    e('Pe unde respirăm înainte să cântăm?', null, 'pe nas', ['pe urechi', 'nu respirăm']),
    e('Unu, doi, trei! este...', null, 'semnalul de început', ['finalul cântecului', 'o ceartă']),
    e('Când cântăm, ne ascultăm și...', null, 'colegii', ['televizorul', 'mașinile']),
    e('Cântatul frumos înseamnă...', null, 'fără să strigăm', ['cât mai tare', 'fără să respirăm']),
  ];
}
