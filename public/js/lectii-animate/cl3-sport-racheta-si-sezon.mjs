// Educație fizică, clasa a III-a: Sporturi cu racheta (priza, poziția de așteptare, lovitura de dreapta și de stânga, serviciul la tenisul de masă, exerciții pentru acasă) și sporturile de sezon, practicate în siguranță. Profesor: Iepu.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-racheta-si-sezon', titlu: 'Racheta în mână și sporturile de sezon', icon: '🏸', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-sporturi-racheta-sezon'] };
export const CAPITOLE = ['Pornim', 'Priza și poziția', 'Loviturile și serviciul', 'Sporturi de sezon', 'Regula'];

const LOVITURI = randCuv([['dr', 'de dreapta'], ['st', 'de stânga']], 150);
const SEZON = rand([['iarna', '⛷️', 'iarna'], ['prim', '🚲', 'primăvara'], ['vara', '🏊', 'vara'], ['toamna', '🥾', 'toamna']], 140, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi regulile de bază la badminton, tenis și tenis de masă, dar și regulile de pe pârtie, de pe patinoar și de la piscină. Azi ținem corect racheta, învățăm loviturile și ne facem un plan de sport pentru fiecare anotimp.', s: { obiecte: [{ k: 'd', e: '🏸', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Priza este felul în care ținem racheta. La tenis și la badminton o prindem ca atunci când strângem mâna cuiva: degetele cuprind mânerul, fără să-l strângă prea tare.', s: { obiecte: [{ k: 'mana', e: '🤝', x: 200, y: 150, m: 100, l: 'strângere de mână' }, { k: 'rac', e: '🏸', x: 440, y: 150, m: 100, l: 'racheta' }] } },
  { c: 'B', poza: 'arata', t: 'La tenisul de masă, paleta se ține tot ca la o strângere de mână, iar degetul arătător stă întins pe spatele paletei.', s: { obiecte: [{ k: 'mana', e: '🤝', x: 200, y: 150, m: 100, l: 'strângere de mână' }, { k: 'rac', e: '🏓', x: 440, y: 150, m: 100, l: 'paleta' }] } },
  { c: 'B', poza: 'arata', t: 'Poziția de așteptare: picioarele depărtate cât umerii, genunchii puțin îndoiți, greutatea pe partea din față a tălpilor, racheta în față. Din ea pornim repede în orice parte.' },
  { c: 'B', q: { text: 'Cum ținem racheta? Ca la o...', var: ['strângere de mână', 'pumn strâns', 'lingură'], corect: 'strângere de mână', bine: 'Bravo! Degetele cuprind mânerul, fără să-l strângă prea tare.', rau: 'Racheta o ținem ca atunci când strângem mâna cuiva.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lovitura de dreapta: dacă ținem racheta în mâna dreaptă, lovim mingea venită în partea dreaptă a corpului, cu palma spre minge. Lovitura de stânga: lovim mingea venită în partea cealaltă, cu dosul palmei spre minge.', s: { obiecte: LOVITURI } },
  { c: 'B', poza: 'arata', t: 'La ambele lovituri ne întoarcem puțin cu umărul spre fileu, ducem racheta înapoi, lovim mingea în fața corpului și continuăm mișcarea înainte.' },
  { c: 'B', q: { text: 'Ții racheta în dreapta, iar mingea vine în stânga ta. Ce lovitură faci?', var: ['lovitura de stânga', 'lovitura de dreapta', 'nicio lovitură'], corect: 'lovitura de stânga', bine: 'Corect! Mingea din partea cealaltă o lovim cu lovitura de stânga.', rau: 'Mingea venită în partea opusă mâinii cu racheta se lovește cu lovitura de stânga.' }, s: { obiecte: cu(LOVITURI, 'st', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Serviciul la tenisul de masă: ținem mingea pe palma deschisă, o aruncăm drept în sus și o lovim când coboară. Mingea sare întâi o dată pe partea noastră de masă, apoi pe partea adversarului.', s: { obiecte: [{ k: 'masa', e: '🏓', x: 312, y: 150, m: 110, l: 'întâi pe partea mea' }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum exersez acasă, fără masă de tenis?' },
  { c: 'B', poza: 'bucuros', t: 'Ții mingea de ping-pong pe paletă și o lovești ușor în sus de multe ori, fără s-o scapi. Apoi încerci cu cealaltă față a paletei. Cu un fluturaș și o rachetă faci la fel, dar afară sau într-o cameră mare și liberă.' },
  { c: 'B', q: { text: 'Unde sare mingea întâi la serviciul de la tenisul de masă?', var: ['pe partea mea', 'pe partea adversarului', 'pe jos'], corect: 'pe partea mea', bine: 'Bravo! Întâi pe partea ta, apoi peste fileu, pe partea adversarului.', rau: 'La serviciu mingea sare întâi pe partea ta de masă, apoi pe a adversarului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Sporturile de sezon le alegem după anotimp. Iarna: schi, sanie, patinaj. Primăvara și toamna: alergare în parc, drumeții, bicicletă. Vara: înot, bicicletă și badminton în aer liber.', s: { obiecte: SEZON } },
  { c: 'B', poza: 'arata', t: 'Cu bicicleta, copiii nu merg singuri pe stradă, printre mașini. Pedalăm în parc, pe alei sau pe pista pentru biciclete, cu cască și cu un adult. La drumeții mergem doar cu adulții, pe trasee marcate.', s: { obiecte: cu(SEZON, 'prim', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iarna, afară, ne încălzim mai mult și ne îmbrăcăm în straturi. Vara evităm efortul la amiază, când soarele e cel mai puternic, și bem apă des.', s: { obiecte: cu(SEZON, ['iarna', 'vara'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde pedalăm cu bicicleta, împreună cu un adult?', var: ['în parc, pe alei', 'pe stradă', 'printre mașini'], corect: 'în parc, pe alei', bine: 'Corect! În parc, pe alei sau pe pista pentru biciclete, cu cască.', rau: 'Copiii pedalează în parc, pe alei sau pe pista pentru biciclete, nu printre mașini.' } },
  { c: 'C', poza: 'bucuros', t: 'Iarna patinez, vara înot, iar toamna merg la drumeții cu familia!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ținem racheta ca la o strângere de mână, lovim de dreapta și de stânga, la serviciu mingea sare întâi pe partea noastră, iar sportul de sezon îl facem în siguranță, cu un adult.', s: { obiecte: [], card: { titlu: '⭐ Racheta și anotimpurile', randuri: ['Priza: ca o strângere de mână', 'Așteptare: genunchii îndoiți, racheta în față', 'Lovitura de dreapta și de stânga', 'Serviciul: întâi pe partea mea', 'Sport în fiecare anotimp, în siguranță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Racheta o ținem ca la o strângere de mână. Mingea din partea mâinii cu racheta se lovește de dreapta, cealaltă de stânga. La tenisul de masă servim aruncând mingea drept în sus, iar cu bicicleta mergem în parc, cu un adult.' });
  return [
    e('Felul în care ținem racheta se numește...', null, 'priza', ['serviciul', 'fileul']),
    e('La tenisul de masă, degetul arătător stă pe...', null, 'spatele paletei', ['vârful paletei', 'masă']),
    e('În poziția de așteptare, genunchii sunt...', null, 'puțin îndoiți', ['întinși', 'pe jos']),
    e('Lovim cu dosul palmei spre minge. Este lovitura de...', null, 'stânga', ['dreapta', 'serviciu']),
    e('🏓 La serviciu, mingea o aruncăm...', 'Cum aruncăm mingea la serviciul de la tenisul de masă?', 'drept în sus', ['spre adversar', 'în fileu']),
    e('Cu bicicleta, copiii pedalează...', null, 'în parc, pe alei', ['singuri, pe stradă', 'pe autostradă']),
  ];
}
