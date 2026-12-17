// Limba modernă 1 (engleză), clasa pregătitoare: Comenzi simple: Stand up! Sit down! Touch your nose! Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-comenzi', titlu: 'Stand up! Sit down! Comenzi simple', icon: '🧍', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/statuile/', programa: ['0-limba-moderna-comenzi-simple'] };
export const STRAINE = ['Come here', 'Stand up', 'Sit down', 'Touch your nose', 'Clap your hands', 'Jump', 'Very good', 'Yes', 'Hello'];
export const CAPITOLE = ['Pornim', 'Stand up, sit down', 'Touch, clap, jump', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi ne jucăm cu comenzi în engleză. Eu spun, tu faci!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Stand up! înseamnă ridică-te. Sit down! înseamnă stai jos.', s: { obiecte: [{ k: 'sus', e: '🧍', x: 220, y: 120, m: 100 }, { k: 'jos', e: '🪑', x: 404, y: 120, m: 100 }], creta: ['Stand up!  Sit down!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Come here! înseamnă vino aici. Facem semn cu mâna.', s: { obiecte: [{ k: 'd', e: '🫴', x: 312, y: 120, m: 110 }], creta: ['Come here!'], cretaY: 280 } },
  { c: 'B', q: { text: 'Feni spune: Sit down! Ce faci?', var: ['stau jos', 'mă ridic', 'sar'], corect: 'stau jos', bine: 'Very good! Sit down înseamnă stai jos.', rau: 'Sit down înseamnă stai jos.' }, s: { obiecte: [{ k: 'd', e: '🪑', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Touch your nose! înseamnă atinge-ți nasul. Clap your hands! înseamnă bate din palme. Jump! înseamnă sari.', s: { obiecte: [{ k: 'nas', e: '👃', x: 160, y: 120, m: 90 }, { k: 'palme', e: '👏', x: 312, y: 120, m: 90 }, { k: 'sari', e: '🐇', x: 464, y: 120, m: 90 }], creta: ['Touch your nose!  Clap your hands!  Jump!'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Jump! Jump! E ca la sport!' },
  { c: 'B', q: { text: 'Clap your hands! Ce faci?', var: ['bat din palme', 'îmi ating nasul', 'stau jos'], corect: 'bat din palme', bine: 'Yes! Clap your hands!', rau: 'Clap your hands înseamnă bate din palme.' }, s: { obiecte: [{ k: 'd', e: '👏', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: 'Cum spui în engleză: ridică-te?', var: ['Stand up!', 'Sit down!', 'Jump!'], corect: 'Stand up!', bine: 'Very good!', rau: 'Ridică-te se spune Stand up.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte comenzile și joacă-te cu familia: unul spune, ceilalți fac!', s: { obiecte: [], card: { titlu: '⭐ Comenzi', randuri: ['Stand up! Sit down!', 'Come here! Jump!', 'Touch your nose! Clap your hands!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stand up: ridică-te. Sit down: stai jos. Jump: sari. Clap your hands: bate din palme. Touch your nose: atinge-ți nasul.' });
  return [
    e('Jump!', 'Jump! Ce faci?', 'sar', ['dorm', 'stau jos']),
    e('Touch your nose!', 'Touch your nose! Ce faci?', 'îmi ating nasul', ['bat din palme', 'sar']),
    e('Come here!', 'Come here! Ce înseamnă?', 'vino aici', ['pleacă', 'stai jos']),
    e('🪑 Cum spui: stai jos?', 'Cum spui în engleză: stai jos?', 'Sit down!', ['Stand up!', 'Jump!']),
    e('👏 Cum spui: bate din palme?', 'Cum spui în engleză: bate din palme?', 'Clap your hands!', ['Touch your nose!', 'Come here!']),
  ];
}
