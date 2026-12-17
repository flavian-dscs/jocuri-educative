// Educație fizică, clasa pregătitoare: Aerul, soarele și respirația corectă. Profesor: Iepu.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-aer-respiratie', titlu: 'Aerul, soarele și respirația', icon: '🌬️', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-aer-soare-respiratie'] };
export const CAPITOLE = ['Pornim', 'Aerul curat', 'Soarele', 'Respirăm corect', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Aerul curat, soarele și apa sunt prietenii sănătății noastre.', s: { obiecte: rand([['aer', '🌬️'], ['soare', '☀️'], ['apa', '💧']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mișcarea în aer liber, în parc sau în curte, ne face mai puternici. Și în clasă aerisim des, deschizând fereastra.', s: { obiecte: rand([['parc', '🌳'], ['fereastra', '🪟']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Unde e cel mai curat aerul pentru joacă?', var: ['în parc', 'lângă o stradă aglomerată', 'într-o cameră închisă'], corect: 'în parc', bine: 'Corect! Copacii ne dau aer curat.', rau: 'Aerul cel mai curat e în parc, printre copaci.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele ne face bine, dar puțin câte puțin. Vara ne punem șapcă și cremă, și stăm la umbră la prânz.', s: { obiecte: rand([['sapca', '🧢'], ['crema', '🧴'], ['umbra', '🌳']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce purtăm vara, la soare?', var: ['șapcă', 'fular gros', 'căciulă de iarnă'], corect: 'șapcă', bine: 'Bravo!', rau: 'La soare purtăm șapcă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Respirația corectă: tragem aerul pe nas, umflăm burtica ca un balon, apoi îl dăm afară încet pe gură.', s: { obiecte: coloanaCuv([['p1', '1. Inspir pe nas'], ['p2', '2. Burtica se umflă'], ['p3', '3. Expir încet pe gură']], 100) } },
  { c: 'C', poza: 'bucuros', t: 'Mă prefac că miros o floare, apoi suflu într-o lumânare!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Floare, lumânare. Asta ne liniștește după alergare.' },
  { c: 'B', q: { text: 'Pe unde tragem aerul în piept?', var: ['pe nas', 'pe urechi', 'nu respirăm'], corect: 'pe nas', bine: 'Corect! Nasul încălzește și curăță aerul.', rau: 'Inspirăm pe nas.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: aer curat, soare cu măsură și respirație pe nas, ca la floare și lumânare.', s: { obiecte: [], card: { titlu: '⭐ Aer, soare, respirație', randuri: ['Mă mișc în aer liber', 'Soarele, cu măsură', 'Inspir pe nas, expir pe gură'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne mișcăm în aer liber, stăm la soare cu măsură și respirăm pe nas, dând aerul afară încet pe gură.' });
  return [
    e('🪟 Ca să avem aer curat în clasă, ...', 'Ca să avem aer curat în clasă, ce facem?', 'aerisim', ['închidem ușa', 'stingem lumina']),
    e('Aerul îl dăm afară, încet, pe...', null, 'gură', ['urechi', 'ochi']),
    e('🌸 Mirosim floarea înseamnă că...', 'Când mirosim floarea, ce facem?', 'inspirăm', ['expirăm', 'tușim']),
    e('La prânz, vara, stăm la...', null, 'umbră', ['soare puternic', 'foc']),
    e('🧴 Vara, pe piele, punem...', 'Vara, pe piele, ce punem?', 'cremă de soare', ['pastă de dinți', 'lipici']),
  ];
}
