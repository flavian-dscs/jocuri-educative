// Educație fizică, clasa a II-a: Postura corectă în mișcare: la mers și la alergare, cu ghiozdanul, în bancă;
// proba peretelui (cele patru puncte de sprijin). Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-postura-miscare', titlu: 'Postura corectă în mișcare', icon: '🚶', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-postura-in-miscare'] };
export const CAPITOLE = ['Pornim', 'Când mergem și alergăm', 'Ghiozdanul și banca', 'Proba peretelui', 'Regula'];

const MERS = coloanaCuv([['m1', 'Capul sus, privirea înainte'], ['m2', 'Umerii relaxați, jos'], ['m3', 'Brațele se balansează'], ['m4', 'Talpa: de pe călcâi pe vârf']], 80, { m: 24 }, 75);
const BANCA = coloanaCuv([['b1', 'Tălpile pe podea'], ['b2', 'Spatele drept, sprijinit'], ['b3', 'Caietul: de la cot până la degete']], 110, { m: 24 }, 80);
const PERETE = rand([['p1', '👤', 'ceafa'], ['p2', '🦴', 'omoplații'], ['p3', '🩳', 'fesele'], ['p4', '🦶', 'călcâiele']], 170, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat pozițiile de bază și cum stăm la ecran. Azi aflăm cum ne ținem corpul drept și atunci când ne mișcăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La mers, capul e sus și privim înainte, nu în pământ. Umerii stau relaxați, nu ridicați spre urechi.', s: { obiecte: cu(MERS, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele se balansează pe lângă corp, în opoziție cu picioarele: când pășește piciorul drept, vine înainte brațul stâng.', s: { obiecte: cu(MERS, 'm3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar asta o fac fără să mă gândesc!' },
  { c: 'B', poza: 'bucuros', t: 'Exact, corpul știe singur. Iar talpa se derulează: atinge solul cu călcâiul și se desprinde de pe vârf.', s: { obiecte: cu(MERS, 'm4', { lumina: true }) } },
  { c: 'B', q: { text: 'Pășești cu piciorul drept. Ce braț vine înainte?', var: ['stângul', 'dreptul', 'niciunul'], corect: 'stângul', bine: 'Corect! Brațul și piciorul opus merg împreună.', rau: 'Când pășește piciorul drept, vine înainte brațul stâng.' }, s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'La alergare, corpul se apleacă puțin înainte. Brațele, îndoite din cot, se mișcă pe lângă corp, nu prin fața pieptului.', s: { obiecte: [{ k: 'om', e: '🏃', l: 'brațele îndoite din cot', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'La alergare, cum țin brațele?', var: ['îndoite din cot', 'întinse sus', 'în buzunare'], corect: 'îndoite din cot', bine: 'Bravo! Și le mișc pe lângă corp.', rau: 'La alergare brațele sunt îndoite din cot și se mișcă pe lângă corp.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ghiozdanul e și el o probă de postură. Îl purtăm pe ambii umeri, cu bretelele strânse, ca să stea lipit de spate.', s: { obiecte: rand([['g1', '🎒', 'pe ambii umeri'], ['g2', '🚫', 'nu pe un umăr']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Pe un singur umăr, ghiozdanul trage corpul într-o parte, iar spatele se strâmbă. Și punem în el doar ce ne trebuie în ziua aceea, ca să nu fie prea greu.' },
  { c: 'B', q: { text: 'Cum purtăm ghiozdanul?', var: ['pe ambii umeri', 'pe un singur umăr', 'târât pe jos'], corect: 'pe ambii umeri', bine: 'Corect! Așa greutatea se împarte egal.', rau: 'Ghiozdanul îl purtăm pe ambii umeri, lipit de spate.' } },
  { c: 'B', poza: 'arata', t: 'În bancă, la scris: tălpile pe podea, spatele drept și sprijinit. Între ochi și caiet păstrăm distanța de la cot până la vârful degetelor.', s: { obiecte: BANCA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, proba peretelui! Găsește un perete liber, fără mobilă în jur, și sprijină-te cu spatele de el.', s: { obiecte: PERETE, creta: ['Proba peretelui'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Când spatele e drept, peretele atinge patru locuri: ceafa, omoplații, fesele și călcâiele. Apoi faci un pas în față și păstrezi poziția, ca o statuie.', s: { obiecte: cu(PERETE, ['p1', 'p2', 'p3', 'p4'], { lumina: true }), creta: ['Proba peretelui'], cretaY: 330 } },
  { c: 'C', poza: 'bucuros', t: 'Am încercat! Ceafa, omoplații, fesele și călcâiele ating peretele.' },
  { c: 'B', q: { text: 'La proba peretelui, ce atinge peretele?', var: ['ceafa și călcâiele', 'doar nasul', 'doar palmele'], corect: 'ceafa și călcâiele', bine: 'Bravo! Și omoplații, și fesele: patru locuri.', rau: 'Peretele atinge patru locuri: ceafa, omoplații, fesele și călcâiele.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la mers capul e sus și brațele se balansează, ghiozdanul stă pe ambii umeri, iar peretele ne arată dacă spatele e drept.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Postura în mișcare', randuri: ['Mers: capul sus, brațele în opoziție', 'Ghiozdanul pe ambii umeri', 'Proba peretelui: 4 locuri ating peretele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La mers privim înainte și balansăm brațul opus piciorului. Ghiozdanul stă pe ambii umeri. La proba peretelui se ating ceafa, omoplații, fesele și călcâiele.' });
  return [
    e('La mers, privirea este...', null, 'înainte', ['în pământ', 'în spate']),
    e('Când pășește piciorul stâng, vine înainte brațul...', null, 'drept', ['stâng', 'niciunul']),
    e('🎒 Ghiozdanul îl purtăm pe...', 'Pe unde purtăm ghiozdanul?', 'ambii umeri', ['un umăr', 'cap']),
    e('La alergare, brațele sunt îndoite din...', null, 'cot', ['genunchi', 'gât']),
    e('Între ochi și caiet păstrăm distanța de la cot până la...', null, 'vârful degetelor', ['umăr', 'genunchi']),
    e('🧍 La proba peretelui, câte locuri ating peretele?', 'La proba peretelui, câte locuri ating peretele?', 'patru', ['două', 'unul']),
  ];
}
