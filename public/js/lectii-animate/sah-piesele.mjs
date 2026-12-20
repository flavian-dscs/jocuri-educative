// Șah, clasa a II-a: Piesele de șah. Profesor: Poni (replicile înregistrate încă spun „Eu sunt Pioni”: se refac odată cu vocile).
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'sah-piesele', titlu: 'Piesele de șah', icon: '♟️', clasa: 2, materie: 'sah', mascota: 'poni', catalog: '2-sah-piesele', joc: '/games/atelierul-logicii/' };
export const CAPITOLE = ['Pornim', 'Piesele', 'Câte sunt', 'Regula'];

const P = (k, w, l) => [k, w, l];
const PIESE = [P('rege', '♔', 'regele'), P('regina', '♕', 'regina'), P('turn', '♖', 'turnul'), P('nebun', '♗', 'nebunul'), P('cal', '♘', 'calul'), P('pion', '♙', 'pionul')]
  .map(([k, w, l], i) => ({ k, w, l, x: Math.round((624 * (i + 1)) / 7), y: 140, m: 88 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Pioni. Azi îți prezint armata de pe tabla de șah!' },
  { c: 'C', poza: 'gandeste', t: 'Șahul e un joc greu?' },
  { c: 'B', poza: 'arata', t: 'Nu, dacă îl înveți pas cu pas! Doi jucători se înfruntă: unul are piesele albe, celălalt piesele negre.', s: { obiecte: rand([['alb', '♔', 'albe'], ['negru', '♚', 'negre']], 150, { m: 110 }).map((o) => ({ ...o, w: o.e, e: undefined })) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare jucător are șase feluri de piese: regele, regina, turnul, nebunul, calul și pionul.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Regele este cea mai importantă piesă. Dacă regele e prins, adică primește șah mat, jocul s-a terminat.', s: { obiecte: cu(PIESE, 'rege', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regina este cea mai puternică: se mută în orice direcție, cât de departe vrea.', s: { obiecte: cu(PIESE, 'regina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Calul sare în formă de L și este singura piesă care poate sări peste altele.', s: { obiecte: cu(PIESE, 'cal', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cea mai importantă piesă?', var: ['regele', 'pionul', 'calul'], corect: 'regele', bine: 'Corect! Regele trebuie apărat cu orice preț.', rau: 'Cea mai importantă piesă este regele.' }, s: { obiecte: PIESE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare jucător are 16 piese: un rege, o regină, două turnuri, doi nebuni, doi cai și opt pioni.', s: { obiecte: PIESE, creta: ['1+1+2+2+2+8 = 16'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Opt pioni! Ei sunt soldățeii din față.' },
  { c: 'B', q: { text: 'Câți pioni are fiecare jucător?', var: ['8', '2', '16'], corect: '8', bine: 'Bravo! Fiecare jucător are 8 pioni.', rau: 'Fiecare jucător are 8 pioni.' }, s: { creta: [], obiecte: cu(PIESE, 'pion', { lumina: true }) } },
  { c: 'B', q: { text: 'Care piesă sare în formă de L?', var: ['calul', 'turnul', 'regina'], corect: 'calul', bine: 'Perfect! Calul sare în L.', rau: 'Calul este piesa care sare în formă de L.' }, s: { obiecte: PIESE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte piesele și ești gata de prima partidă!', s: { obiecte: [], card: { titlu: '⭐ Piesele de șah', randuri: ['Rege, regină, turn, nebun, cal, pion', '16 piese pentru fiecare jucător, din care 8 pioni', 'Regele e cel mai important; calul sare în L'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: '♔ rege, ♕ regină, ♖ turn, ♗ nebun, ♘ cal, ♙ pion. 16 piese, 8 pioni.' });
  return [
    e('♘ Cum se numește piesa?', 'Cum se numește piesa în formă de cal?', 'calul', ['turnul', 'nebunul']),
    e('♖ Cum se numește piesa?', 'Cum se numește piesa în formă de turn?', 'turnul', ['regele', 'pionul']),
    e('Câte piese are un jucător la început?', 'Câte piese are un jucător la început?', '16', ['8', '32']),
    e('Cea mai puternică piesă este...', 'Cea mai puternică piesă este...', 'regina', ['pionul', 'calul']),
    e('Când regele e prins, se spune...', 'Când regele e prins, se spune...', 'șah mat', ['remiză', 'pas']),
    e('Câți cai are un jucător?', 'Câți cai are un jucător?', '2', ['1', '4']),
  ];
}
