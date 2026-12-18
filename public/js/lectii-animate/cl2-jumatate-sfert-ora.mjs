// Matematică și explorarea mediului, clasa a II-a: Jumătatea de oră (30 de minute) și sfertul de oră (15 minute); „și un sfert”, „fără un sfert”. Profesor: Cifo.
import { FINAL } from './comun.mjs';
import { ceas } from './cl2-ora-minutul.mjs';

export const LECTIE = { id: 'cl2-jumatate-sfert-ora', titlu: 'Jumătatea de oră și sfertul de oră', icon: '🕞', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-jumatate-sfert-ora'] };
export const CAPITOLE = ['Pornim', 'Jumătatea', 'Sfertul', 'Fără un sfert', 'Regula'];

// ceasul pe tablă; arc = drumul făcut de limba mare, colorat
const pe = (ora, min = 0, arc = true) => ({ k: 'ceas', img: ceas(ora, min, { arc }), x: 312, y: 160, m: 250, h: 250 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim ora în bucăți, ca pe o pizza: în jumătăți și în sferturi.' },
  { c: 'C', poza: 'gandeste', t: 'O pizza tăiată în patru are patru felii. Ora se taie la fel?', s: { obiecte: [{ k: 'pz', e: '🍕', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne amintim jumătatea. Limba mare pleacă de la doisprezece și coboară până la șase. A făcut o jumătate de tur: au trecut treizeci de minute.', s: { obiecte: [pe(3, 30)], creta: ['1/2 oră = 30 de minute'], cretaY: 345 } },
  { c: 'B', q: { text: 'Câte minute are o jumătate de oră?', var: [30, 15, 50], corect: 30, bine: 'Corect! Șaizeci de minute împărțite în două părți egale: treizeci și treizeci.', rau: 'O oră are șaizeci de minute. Jumătate din șaizeci este treizeci.' }, s: { creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum împărțim ora în patru părți egale. Fiecare parte este un sfert de oră. Limba mare merge de la doisprezece până la trei: cincisprezece minute.', s: { obiecte: [pe(3, 15)], creta: ['1/4 oră = 15 minute'], cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'Când limba mare arată spre trei, spunem: și un sfert. Ceasul acesta arată ora trei și un sfert, adică trei și cincisprezece minute.' },
  { c: 'B', q: { text: 'Câte minute are un sfert de oră?', var: [15, 25, 4], corect: 15, bine: 'Bravo! Și patru sferturi de câte cincisprezece minute fac șaizeci: o oră întreagă.', rau: 'Ora are patru sferturi. Un sfert are cincisprezece minute.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două sferturi fac o jumătate de oră: treizeci de minute. Trei sferturi fac patruzeci și cinci de minute. Patru sferturi fac o oră întreagă.', s: { obiecte: [pe(3, 45)], creta: ['15 + 15 = 30', '15 + 15 + 15 = 45', '15 + 15 + 15 + 15 = 60'], cretaY: 330 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când limba mare arată spre nouă, mai e doar un sfert până la ora următoare. De aceea spunem: fără un sfert. Ceasul acesta arată patru fără un sfert.', s: { obiecte: [pe(3, 45)], creta: ['4 fără un sfert = 3 și 45 de minute'], cretaY: 345 } },
  { c: 'C', poza: 'gandeste', t: 'Dar limba mică e aproape de patru, nu chiar pe patru.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Încă nu e ora patru: mai lipsesc cincisprezece minute. De aceea spunem patru fără un sfert.' },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['șapte și un sfert', 'șapte fără un sfert', 'șapte și jumătate'], corect: 'șapte și un sfert', bine: 'Bravo! Limba mare arată spre trei: și un sfert.', rau: 'Limba mare arată spre trei, deci a trecut un sfert de oră: șapte și un sfert.' }, s: { obiecte: [pe(7, 15, false)], creta: [] } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['zece fără un sfert', 'nouă și un sfert', 'nouă fără un sfert'], corect: 'zece fără un sfert', bine: 'Perfect! Limba mare e la nouă, deci mai e un sfert până la ora zece.', rau: 'Limba mare arată spre nouă: mai e un sfert de oră până la zece. Spunem zece fără un sfert.' }, s: { obiecte: [pe(9, 45, false)] } },
  { c: 'B', q: { text: 'Drumul la bunici ține o jumătate de oră și încă un sfert de oră. Câte minute ține drumul?', var: [45, 30, 15], corect: 45, bine: 'Corect! Treizeci plus cincisprezece fac patruzeci și cinci de minute.', rau: 'Jumătatea de oră are treizeci de minute, sfertul cincisprezece. Treizeci plus cincisprezece fac patruzeci și cinci.' }, s: { obiecte: [{ k: 'ma', e: '🚗', x: 312, y: 140, m: 120 }], creta: ['30 + 15 = ?'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu cât înseamnă când aud: mai ai un sfert de oră de joacă!', s: { obiecte: [], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte jumătatea și sfertul de oră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jumătatea și sfertul de oră', randuri: ['O jumătate de oră are 30 de minute.', 'Un sfert de oră are 15 minute.', 'Limba mare la 3: și un sfert. La 9: fără un sfert.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un sfert de oră are cincisprezece minute, o jumătate de oră are treizeci de minute.' });
  return [
    e('Câte minute are un sfert de oră?', null, 15, [30, 4]),
    e('Câte sferturi are o oră?', null, 4, [2, 15]),
    e('Limba mare arată spre 6. Ce spunem?', 'Limba mare arată spre șase. Ce spunem?', 'și jumătate', ['și un sfert', 'fără un sfert']),
    e('Limba mare arată spre 3. Ce spunem?', 'Limba mare arată spre trei. Ce spunem?', 'și un sfert', ['și jumătate', 'fără un sfert']),
    e('Ora 5 fără un sfert înseamnă…', 'Ora cinci fără un sfert înseamnă:', '4 și 45', ['5 și 45', '5 și 15']),
    e('Câte minute au trei sferturi de oră?', null, 45, [30, 3]),
  ];
}
