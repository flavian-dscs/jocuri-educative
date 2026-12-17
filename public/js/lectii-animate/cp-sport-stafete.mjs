// Educație fizică, clasa pregătitoare: Ștafete și jocuri dinamice: respectăm regulile, ne încurajăm. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-stafete', titlu: 'Ștafete și jocuri de echipă', icon: '🏃‍♀️', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['0-educatie-fizica-stafete-jocuri-reguli'] };
export const CAPITOLE = ['Pornim', 'Ștafeta', 'Fair-play', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne jucăm în echipe. Cel mai frumos e când jucăm cinstit și ne încurajăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La ștafetă, fiecare echipă stă în coloană. Primul aleargă până la jalon și înapoi, apoi atinge palma următorului.', s: { obiecte: rand([['a', '🧒'], ['b', '👧'], ['jalon', '🔺']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Când pornește următorul copil la ștafetă?', var: ['când îi atinge palma colegul', 'oricând vrea', 'la sfârșitul zilei'], corect: 'când îi atinge palma colegul', bine: 'Corect! Atingerea palmei e semnalul.', rau: 'Următorul pornește când colegul îi atinge palma.' } },
  { c: 'B', poza: 'arata', t: 'Echipa câștigă împreună și pierde împreună. Nu există un singur câștigător într-o echipă.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fair-play înseamnă să joci cinstit: respecți regulile, nu împingi, nu trișezi și dai mâna cu cealaltă echipă la final.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă echipa mea pierde?' },
  { c: 'B', poza: 'bucuros', t: 'Îi felicităm pe câștigători și ne bucurăm că ne-am jucat. Data viitoare poate câștigăm noi!' },
  { c: 'B', q: { text: 'Colegul tău aleargă mai încet. Ce faci?', var: ['îl încurajez', 'râd de el', 'îl cert'], corect: 'îl încurajez', bine: 'Bravo! Încurajarea ne dă putere.', rau: 'Colegii se încurajează: Hai, poți!' } },
  { c: 'B', q: { text: 'Ce facem la finalul jocului?', var: ['dăm mâna cu cealaltă echipă', 'ne certăm', 'plecăm supărați'], corect: 'dăm mâna cu cealaltă echipă', bine: 'Corect! Asta e fair-play.', rau: 'La final dăm mâna cu cealaltă echipă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: respectăm regulile, ne încurajăm colegii și jucăm cinstit, câștigăm sau pierdem.', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Respect regulile', 'Îmi încurajez colegii', 'Dau mâna la final'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La ștafetă pornim când ne atinge colegul palma. Fair-play înseamnă să jucăm cinstit și să ne încurajăm.' });
  return [
    e('🤝 Să joci cinstit se numește...', 'Să joci cinstit cum se numește?', 'fair-play', ['trișat', 'pauză']),
    e('La ștafetă stăm în...', null, 'coloană', ['bancă', 'pat']),
    e('Hai, poți! este o...', null, 'încurajare', ['ceartă', 'regulă']),
    e('Când echipa noastră pierde, îi...', null, 'felicităm pe câștigători', ['certăm pe câștigători', 'ignorăm pe toți']),
    e('O echipă câștigă...', null, 'împreună', ['doar cu un copil', 'trișând']),
  ];
}
