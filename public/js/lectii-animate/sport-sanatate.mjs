// Sport și olimpism, clasa a II-a: Mișcarea și sănătatea. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'sport-sanatate', titlu: 'Mișcare și sănătate', icon: '⚽', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: '2-sport-sanatate', joc: '/games/statuile/', programa: ['2-educatie-fizica-respiratie-efort-odihna'] };
export const CAPITOLE = ['Pornim', 'Mișcarea', 'Obiceiuri', 'Regula'];

const OBICEIURI = rand([['apa', '💧', 'apă'], ['fructe', '🍎', 'fructe'], ['somn', '😴', 'somn']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hopa, {nume}! Eu sunt Iepu, cel mai sportiv iepuraș. Azi aflăm de ce ne face bine mișcarea!' },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să alerg și să sar!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Super! Mișcarea ne face mușchii puternici, inima sănătoasă și ne pune buna dispoziție.', s: { obiecte: rand([['muschi', '💪', 'mușchi'], ['inima', '❤️', 'inimă'], ['zambet', '😄', 'voie bună']], 140, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Copiii au nevoie de cel puțin o oră de mișcare pe zi: alergat, bicicletă, înot, joacă afară.', s: { obiecte: [{ k: 'ceas', e: '⏰', l: '1 oră pe zi', x: 312, y: 90, m: 80 }, ...rand([['alerg', '🏃', ''], ['bici', '🚴', ''], ['inot', '🏊', ''], ['minge', '⚽', '']], 270, { m: 70 })] } },
  { c: 'B', q: { text: 'Cât timp ar trebui să ne mișcăm în fiecare zi?', var: ['cel puțin o oră', 'cinci minute', 'deloc'], corect: 'cel puțin o oră', bine: 'Corect! Cel puțin o oră de mișcare pe zi.', rau: 'Copiii au nevoie de cel puțin o oră de mișcare pe zi.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Înainte de sport facem încălzirea: rotim brațele, facem genuflexiuni și sărim ușor. Așa nu ne accidentăm.', s: { obiecte: [{ k: 'incalzire', e: '🤸', l: 'încălzirea', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să fim sănătoși, mai avem nevoie de trei prieteni: apa, fructele și legumele, și un somn bun.', s: { obiecte: OBICEIURI } },
  { c: 'C', poza: 'gandeste', t: 'Și sucurile? Ele nu sunt bune după sport?' },
  { c: 'B', poza: 'arata', t: 'Cea mai bună băutură după sport este apa! Sucurile au mult zahăr.', s: { obiecte: [{ k: 'apa', e: '💧', l: 'apă', x: 200, y: 150, m: 110, lumina: true }, { k: 'suc', e: '🥤', l: 'suc', x: 424, y: 150, m: 100, tai: true }] } },
  { c: 'B', q: { text: 'Ce facem înainte de sport?', var: ['încălzirea', 'dormim', 'mâncăm mult'], corect: 'încălzirea', bine: 'Bravo! Încălzirea ne ferește de accidentări.', rau: 'Înainte de sport facem încălzirea.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce bem după sport?', var: ['apă', 'suc dulce', 'nimic'], corect: 'apă', bine: 'Perfect! Apa e cea mai bună.', rau: 'După sport bem apă.' }, s: { obiecte: OBICEIURI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte rețeta sănătății. Și acum, hai la joacă!', s: { obiecte: [], card: { titlu: '⭐ Mișcare și sănătate', randuri: ['Cel puțin o oră de mișcare pe zi', 'Încălzirea înainte de sport', 'Apă, fructe și legume, somn bun'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'O oră de mișcare, încălzire, apă, fructe și legume, somn bun.' });
  return [
    e('Mișcarea face inima...', 'sănătoasă', ['bolnavă', 'tristă']),
    e('Cea mai bună băutură după sport este...', 'apa', ['sucul', 'cafeaua']),
    e('Încălzirea ne ajută să...', 'nu ne accidentăm', ['obosim', 'ne plictisim']),
    e('Care este o gustare sănătoasă?', 'un măr', ['chipsuri', 'bomboane']),
    e('Pentru a crește sănătos, un copil are nevoie de...', 'somn bun', ['ecran toată noaptea', 'mult zahăr']),
  ];
}
