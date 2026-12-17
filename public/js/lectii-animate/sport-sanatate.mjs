// Educație fizică, clasa a II-a: Respirația, încălzirea și odihna activă. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'sport-sanatate', titlu: 'Respirația, încălzirea și odihna activă', icon: '⚽', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: '2-sport-sanatate', joc: '/games/statuile/', programa: ['2-educatie-fizica-respiratie-efort-odihna'] };
export const CAPITOLE = ['Pornim', 'Încălzirea', 'Respirația', 'Efort și odihnă', 'Regula'];

const INCALZIRE = rand([['brate', '🙆', 'rotim brațele'], ['genu', '🏋️', 'genuflexiuni'], ['sar', '🦘', 'sărim ușor']], 160, { m: 80 });
const RESPIRATIE = [{ k: 'nas', e: '👃', l: 'inspirăm pe nas', x: 190, y: 150, m: 100 }, { k: 'gura', e: '😮‍💨', l: 'expirăm pe gură', x: 434, y: 150, m: 100 }];
const EFORT = { k: 'efort', e: '🏃', l: 'efort', x: 190, y: 150, m: 110 };
const REPAUS = { k: 'repaus', e: '🚶', l: 'repaus: mers ușor', x: 434, y: 150, m: 110 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hopa, {nume}! Eu sunt Iepu, cel mai sportiv iepuraș. Azi învățăm cum ne pregătim pentru efort și cum ne odihnim.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să alerg și să sar!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Super! Dar înainte de efort ne pregătim corpul: facem încălzirea. Rotim brațele, facem genuflexiuni și sărim ușor.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Încălzirea trezește mușchii și inima. Așa nu ne accidentăm.', s: { obiecte: [{ k: 'incalzire', e: '🤸', l: 'încălzirea', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce facem înainte de efort?', var: ['încălzirea', 'dormim', 'mâncăm mult'], corect: 'încălzirea', bine: 'Bravo! Încălzirea ne ferește de accidentări.', rau: 'Înainte de efort facem încălzirea.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când alergăm, respirăm mai repede. Inspirăm aerul pe nas și îl expirăm pe gură.', s: { obiecte: RESPIRATIE } },
  { c: 'B', poza: 'arata', t: 'Respirația ne dă putere în timpul efortului și ne ajută să ne refacem după el.', s: { obiecte: RESPIRATIE } },
  { c: 'B', q: { text: 'Pe unde inspirăm aerul când alergăm?', var: ['pe nas', 'pe urechi', 'nu respirăm'], corect: 'pe nas', bine: 'Corect! Inspirăm pe nas și expirăm pe gură.', rau: 'Inspirăm pe nas și expirăm pe gură.' }, s: { obiecte: RESPIRATIE } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă obosesc tare după ce alerg?' },
  { c: 'B', poza: 'arata', t: 'După efort vine repausul. Nu ne oprim brusc și nu ne culcăm: mergem ușor și respirăm adânc.', s: { obiecte: [EFORT, REPAUS] } },
  { c: 'B', poza: 'arata', t: 'Asta se numește odihnă activă: ne odihnim mișcându-ne încet, până ne liniștim respirația.', s: { obiecte: [EFORT, { ...REPAUS, lumina: true }] } },
  { c: 'B', q: { text: 'Ce facem după o alergare obositoare?', var: ['mergem ușor și respirăm adânc', 'alergăm și mai tare', 'ne culcăm pe jos'], corect: 'mergem ușor și respirăm adânc', bine: 'Perfect! Asta e odihna activă.', rau: 'După efort mergem ușor și respirăm adânc: odihna activă.' }, s: { obiecte: [EFORT, REPAUS] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: întâi încălzirea, apoi efortul, apoi odihna activă. Și acum, hai la joacă!', s: { obiecte: [], card: { titlu: '⭐ Efort și odihnă', randuri: ['Înainte de efort: încălzirea', 'Inspirăm pe nas, expirăm pe gură', 'După efort: mers ușor, respirăm adânc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Încălzirea, efortul, apoi odihna activă. Inspirăm pe nas, expirăm pe gură.' });
  return [
    e('Încălzirea ne ajută să...', 'nu ne accidentăm', ['obosim', 'ne plictisim']),
    e('Înainte de efort facem...', 'încălzirea', ['un pui de somn', 'o pauză lungă']),
    e('Când alergăm, inspirăm aerul...', 'pe nas', ['pe urechi', 'deloc']),
    e('După alergare, odihna activă înseamnă...', 'mers ușor', ['să ne culcăm', 'sprint']),
    e('Când suntem obosiți după efort, respirăm...', 'adânc', ['deloc', 'cu gura închisă']),
  ];
}
