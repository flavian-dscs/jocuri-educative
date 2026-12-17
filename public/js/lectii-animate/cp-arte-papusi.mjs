// Arte vizuale și abilități practice, clasa pregătitoare: Păpuși pe băț și pe deget pentru o poveste. Profesor: Penso.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-papusi', titlu: 'Păpuși pentru o poveste', icon: '🧸', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-papusi-poveste'] };
export const CAPITOLE = ['Pornim', 'Păpușa pe băț', 'Păpușa pe deget', 'Spectacolul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi facem păpuși și jucăm o poveste, ca la teatrul de păpuși.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Păpușa pe băț: desenăm personajul pe carton, îl decupăm și îl lipim pe un bețișor. Îl ținem de băț și îl plimbăm.', s: { obiecte: coloanaCuv([['p1', '1. Desenez personajul'], ['p2', '2. Îl decupez'], ['p3', '3. Îl lipesc pe băț']], 100) } },
  { c: 'B', q: { text: 'Pe ce lipim personajul decupat?', var: ['pe un bețișor', 'pe geam', 'pe ușă'], corect: 'pe un bețișor', bine: 'Corect! Așa devine păpușă pe băț.', rau: 'Îl lipim pe un bețișor.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Păpușa pe deget: facem un inel din hârtie cât degetul nostru și îi lipim o căsuță cu ochi, urechi și mustăți.', s: { obiecte: rand([['iepure', '🐰'], ['soarece', '🐭'], ['vulpe', '🦊']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am un iepuraș pe un deget și o vulpe pe celălalt!' },
  { c: 'B', q: { text: 'Cât de mare facem inelul de hârtie?', var: ['cât degetul', 'cât capul', 'cât masa'], corect: 'cât degetul', bine: 'Bravo! Așa păpușa nu cade.', rau: 'Inelul trebuie să fie cât degetul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum spectacolul! Alegem o poveste cunoscută, de exemplu Ridichea uriașă. Fiecare personaj are o păpușă.', s: { obiecte: rand([['bunic', '👴'], ['bunica', '👵'], ['catel', '🐶'], ['pisica', '🐱']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Vorbim tare și clar, cu vocea personajului, și mișcăm păpușa când vorbește ea. Spectatorii ascultă și aplaudă la final.' },
  { c: 'B', q: { text: 'Când mișcăm păpușa?', var: ['când vorbește personajul ei', 'tot timpul, foarte tare', 'niciodată'], corect: 'când vorbește personajul ei', bine: 'Corect! Așa știe publicul cine vorbește.', rau: 'Mișcăm păpușa când vorbește personajul ei.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cu un carton, un băț și puțină imaginație, orice poveste prinde viață!', s: { obiecte: [], card: { titlu: '⭐ Teatrul de păpuși', randuri: ['Păpușa pe băț', 'Păpușa pe deget', 'Vorbesc clar, mișc păpușa'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Păpușa pe băț e un personaj lipit pe bețișor; păpușa pe deget e un inel de hârtie cât degetul.' });
  return [
    e('🐰 Păpușa pe deget o facem dintr-un inel de...', 'Păpușa pe deget o facem dintr-un inel de ce?', 'hârtie', ['fier', 'gheață']),
    e('La teatrul de păpuși vorbim...', null, 'tare și clar', ['în șoaptă', 'deloc']),
    e('Ce face publicul la finalul spectacolului?', null, 'aplaudă', ['pleacă supărat', 'doarme']),
    e('👴👵🐶 Bunicul, bunica și cățelul trag de...', 'Bunicul, bunica și cățelul trag de ce, în poveste?', 'ridiche', ['nor', 'casă']),
    e('Păpușa pe băț o ținem de...', null, 'băț', ['cap', 'picioare']),
  ];
}
