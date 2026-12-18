// Arte vizuale și abilități practice, clasa pregătitoare: Fire, mărgele și noduri: înșirare, croit și cusut. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-fire-margele', titlu: 'Fire, mărgele și noduri', icon: '📿', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-fire-margele-cusut'] };
export const CAPITOLE = ['Pornim', 'Înșirăm', 'Nodul', 'Coasem', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi lucrăm cu fire: sfoară, lână și ață colorată.', s: { obiecte: rand([['sfoara', '🧵'], ['lana', '🧶']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înșirăm mărgele pe un șiret: una câte una, prin gaura din mijloc. Așa facem brățări și coliere.', s: { obiecte: [{ k: 'd', e: '📿', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Putem face un model care se repetă: roșu, galben, roșu, galben.', s: { obiecte: randCuv([['m', '🔴 🟡 🔴 🟡 ?']], 150) } },
  { c: 'B', q: { text: 'Roșu, galben, roșu, galben. Ce mărgea urmează?', var: ['roșie', 'verde', 'albastră'], corect: 'roșie', bine: 'Corect! Modelul se repetă.', rau: 'După galben vine din nou roșu.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să nu fugă mărgelele, facem un nod la capătul firului: facem o buclă, trecem capătul prin ea și tragem.' },
  { c: 'C', poza: 'gandeste', t: 'De ce facem nod?' },
  { c: 'B', q: { text: 'De ce facem nod la capătul firului?', var: ['ca să nu cadă mărgelele', 'ca să fie mai lung', 'ca să se rupă'], corect: 'ca să nu cadă mărgelele', bine: 'Bravo! Nodul le ține pe fir.', rau: 'Nodul oprește mărgelele să cadă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Coasem pe un carton cu găurele: trecem șiretul printr-o gaură, apoi prin următoarea, pe deasupra și pe dedesubt. Iese un contur cusut!', s: { obiecte: [{ k: 'd', e: '🪡', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acul adevărat e ascuțit: îl folosim doar împreună cu un adult. Noi coasem cu șiretul, pe carton.' },
  { c: 'B', q: { text: 'Cu ce coasem noi pe cartonul cu găuri?', var: ['cu un șiret', 'cu un ac mare, singuri', 'cu un creion'], corect: 'cu un șiret', bine: 'Corect! Șiretul e sigur pentru noi.', rau: 'Pe cartonul cu găuri coasem cu un șiret.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: înșirăm cu răbdare, facem nod la capăt și coasem pe deasupra și pe dedesubt.', s: { obiecte: [], card: { titlu: '⭐ Fire și mărgele', randuri: ['Înșir mărgelele', 'Fac nod la capăt', 'Cos pe carton cu șiretul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înșirăm mărgelele prin gaura din mijloc, facem nod la capăt și coasem cu șiretul pe carton.' });
  return [
    e('📿 Din mărgele înșirate facem o...', 'Din mărgele înșirate, ce facem?', 'brățară', ['supă', 'pernă']),
    e('Mărgeaua o înșirăm prin...', null, 'gaura din mijloc', ['margine', 'culoare']),
    e('🔵 🟢 🔵 🟢 🔵 ... Ce urmează?', 'Albastru, verde, albastru, verde, albastru. Ce urmează?', 'verde', ['albastru', 'roșu']),
    e('Acul ascuțit îl folosim...', null, 'doar cu un adult', ['singuri', 'ca jucărie']),
    e('Când coasem, firul trece pe deasupra și pe...', null, 'dedesubt', ['lângă', 'departe']),
  ];
}
