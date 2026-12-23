// Ora de fotbal (opțional), clasa a II-a: noțiuni de regulament: faulturile (împins, ținut, piedică, lovirea
// adversarului, atingerea intenționată a mingii cu mâna) și comportamentul incorect; lovitura liberă directă (din
// locul greșelii, se poate marca direct, adversarii stau la distanță); lovitura de pedeapsă de la 7 metri (fault în
// careul propriu: doar portarul apără); cartonașul galben (avertisment) și cartonașul roșu (eliminare). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-faulturi-cartonase', titlu: 'Faulturi, lovituri libere și cartonașe', icon: '🟨', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-faulturi-lovituri-libere'] };
export const CAPITOLE = ['Pornim', 'Faulturile', 'Lovitura liberă', 'Lovitura de la 7 m', 'Cartonașele'];

const START = rand([['fl', '📣', 'fluierul'], ['ll', '⚽', 'lovitura liberă'], ['ca', '🟨', 'cartonașele']], 170, { m: 90 });
const FAULTURI = coloanaCuv([
  ['f1', 'împingem sau ținem adversarul'],
  ['f2', 'îi punem piedică sau îl lovim'],
  ['f3', 'sărim pe el sau îl călcăm'],
  ['f4', 'atingem mingea cu mâna, intenționat'],
], 90, { m: 24 }, 70);
const PEDEAPSA = [
  { k: 'po', e: '🥅', m: 110, x: 312, y: 90 },
  { k: 'port', e: '🧤', m: 46, x: 312, y: 140, l: 'portarul, pe linia porții' },
  { k: 'pct', e: '⚽', m: 36, x: 312, y: 250, l: 'punctul de la 7 m' },
  { k: 'exe', e: '🧒', m: 60, x: 360, y: 320, l: 'executantul' },
  { k: 'altii', w: 'ceilalți: în afara careului', box: true, bg: '#fde68a', m: 20, x: 312, y: 370 },
];
const CARTONASE = rand([['gal', '🟨', 'galben: avertisment'], ['ros', '🟥', 'roșu: eliminare']], 170, { m: 110 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fotbalul are reguli, ca să jucăm corect și să nu ne lovim. Azi aflăm ce e un fault și ce se întâmplă după el: lovitura liberă, lovitura de la 7 metri și cartonașele.', s: { obiecte: START } },

  // Faulturile
  { cap: 1, c: 'B', poza: 'arata', t: 'Faultul e o greșeală împotriva adversarului: îl împingem, îl ținem, îi punem piedică, îl lovim, sărim pe el. Tot greșeală e și atingerea intenționată a mingii cu mâna, de un jucător de câmp.', s: { obiecte: FAULTURI } },
  { c: 'B', q: { text: 'Care dintre acestea este fault?', var: ['piedica pusă adversarului', 'pasa la un coleg', 'șutul la poartă'], corect: 'piedica pusă adversarului', bine: 'Corect! Piedica e fault și e periculoasă.', rau: 'Piedica pusă adversarului este fault. Pasa și șutul sunt mișcări corecte.' }, s: { obiecte: cu(FAULTURI, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când vede un fault, arbitrul fluieră și oprește jocul. Echipa care a greșit pierde mingea. Echipa faultată primește o lovitură liberă.' },
  { c: 'B', q: { text: 'Un jucător de câmp oprește mingea cu mâna, intenționat. E voie?', var: ['nu, e greșeală', 'da, oricând', 'da, dacă e rapid'], corect: 'nu, e greșeală', bine: 'Bravo! Doar portarul folosește mâinile, în careul lui.', rau: 'Atingerea intenționată a mingii cu mâna e greșeală pentru jucătorii de câmp.' }, s: { obiecte: cu(FAULTURI, 'f4', { lumina: true }) } },

  // Lovitura liberă
  { cap: 2, c: 'B', poza: 'arata', t: 'Lovitura liberă directă se bate din locul unde s-a făcut faultul. Mingea stă pe loc. Din ea se poate marca direct, fără să mai atingă altcineva mingea.' },
  { c: 'B', poza: 'arata', t: 'Adversarii se depărtează de minge, la distanța cerută de arbitru, și așteaptă fluierul. Nu stăm lângă minge ca să încurcăm.' },
  { c: 'B', q: { text: 'De unde se bate lovitura liberă directă?', var: ['din locul faultului', 'de la centrul terenului', 'din colț'], corect: 'din locul faultului', bine: 'Corect! Mingea se așază unde s-a greșit.', rau: 'Lovitura liberă directă se bate din locul unde s-a făcut faultul.' } },
  { c: 'C', poza: 'gandeste', t: 'Și se poate da gol direct din lovitura liberă?' },
  { c: 'B', poza: 'bucuros', t: 'Da! De aceea se numește directă: mingea poate intra direct în poartă.' },

  // Lovitura de la 7 m
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă faultul e făcut de un apărător în careul propriu, arbitrul dă lovitură de pedeapsă. La jocul nostru, ea se bate de la 7 metri de poartă.', s: { obiecte: PEDEAPSA } },
  { c: 'B', poza: 'arata', t: 'Mingea stă pe punctul de la 7 metri. Executantul șutează. Doar portarul apără, de pe linia porții. Ceilalți jucători stau în afara careului până pleacă mingea.', s: { obiecte: cu(PEDEAPSA, ['port', 'altii'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când se dă lovitura de pedeapsă de la 7 m?', var: ['la un fault în careul propriu', 'la orice aut', 'la începutul meciului'], corect: 'la un fault în careul propriu', bine: 'Bravo! Faultul în careu e pedepsit cel mai aspru.', rau: 'Lovitura de la 7 metri se dă când un apărător faultează în careul propriu.' } },
  { c: 'B', q: { text: 'Cine apără la lovitura de la 7 m?', var: ['doar portarul', 'toți fundașii', 'nimeni'], corect: 'doar portarul', bine: 'Corect! Ceilalți așteaptă în afara careului.', rau: 'La lovitura de pedeapsă apără doar portarul, de pe linia porții.' } },

  // Cartonașele
  { cap: 4, c: 'B', poza: 'arata', t: 'Pentru un joc periculos sau un comportament incorect, arbitrul arată un cartonaș. Cartonașul galben e un avertisment: „Atenție, nu mai repeta!”', s: { obiecte: cu(CARTONASE, 'gal', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cartonașul roșu înseamnă eliminare: jucătorul iese din joc. Se dă pentru un fault foarte grav sau pentru o purtare foarte urâtă. Două cartonașe galbene în același meci aduc și ele un cartonaș roșu.', s: { obiecte: cu(CARTONASE, 'ros', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă cartonașul galben?', var: ['avertisment', 'eliminare', 'gol valabil'], corect: 'avertisment', bine: 'Corect! E o atenționare.', rau: 'Cartonașul galben e un avertisment. Cel roșu înseamnă eliminare.' } },
  { c: 'B', q: { text: 'Ce înseamnă cartonașul roșu?', var: ['eliminare', 'avertisment', 'pauză'], corect: 'eliminare', bine: 'Bravo! Jucătorul eliminat iese din joc.', rau: 'Cartonașul roșu înseamnă eliminare: jucătorul iese din joc.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte regulile despre faulturi.', s: { obiecte: [], card: { titlu: '⭐ Faulturi și pedepse', randuri: ['Fault: împins, ținut, piedică, lovit, mâna', 'Lovitura liberă directă: din locul faultului', 'Fault în careul propriu: lovitură de la 7 m', 'La 7 m apără doar portarul', 'Galben: avertisment; roșu: eliminare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Faultul e o greșeală împotriva adversarului. După fault, echipa faultată bate o lovitură liberă directă din locul greșelii. Faultul în careul propriu aduce lovitură de pedeapsă de la 7 metri. Galbenul e avertisment, roșul e eliminare.' });
  return [
    e('Împinsul adversarului este...', null, 'fault', ['pasă', 'gol']),
    e('Lovitura liberă directă se bate...', null, 'din locul faultului', ['din tribună', 'din vestiar']),
    e('Lovitura de pedeapsă, la noi, se bate de la...', null, '7 metri', ['70 de metri', 'un pas']),
    e('🟨 Cartonașul galben înseamnă...', 'Ce înseamnă cartonașul galben?', 'avertisment', ['eliminare', 'pauză']),
    e('🟥 Cartonașul roșu înseamnă...', 'Ce înseamnă cartonașul roșu?', 'eliminare', ['avertisment', 'gol']),
    e('La lovitura de la 7 m apără...', null, 'doar portarul', ['toată echipa', 'arbitrul']),
  ];
}
