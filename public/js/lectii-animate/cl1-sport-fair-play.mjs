// Educație fizică, clasa I: Rolurile din echipă și fair-play: combativ, dar nu agresiv; respectăm arbitrul și adversarul. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-fair-play', titlu: 'Roluri în echipă și fair-play', icon: '🤝', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['1-educatie-fizica-roluri-fair-play'] };
export const CAPITOLE = ['Pornim', 'Rolurile', 'Combativ, nu agresiv', 'Arbitrul', 'Regula'];

const ROLURI = rand([['cap', '🎖️', 'căpitan'], ['port', '🧤', 'portar'], ['ap', '🛡️', 'apărător'], ['at', '⚽', 'atacant']], 140, { m: 80 });
const DOUA = [{ k: 'comb', w: 'combativ', box: true, bg: '#bbf7d0', m: 32, x: 190, y: 150 }, { k: 'agr', w: 'agresiv', box: true, bg: '#fecdd3', m: 32, x: 434, y: 150 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce e jocul cinstit. Azi aflăm ce roluri avem într-o echipă și cum luptăm pentru victorie, corect.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-o echipă, fiecare are un rol: căpitanul, portarul, apărătorii, atacanții și rezervele.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Căpitanul încurajează echipa și vorbește cu arbitrul. Apărătorii își apără poarta, iar atacanții încearcă să marcheze.', s: { obiecte: cu(ROLURI, 'cap', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și rezervele nu fac nimic?' },
  { c: 'B', poza: 'bucuros', t: 'Ba fac! Rezervele intră în joc odihnite și își încurajează colegii de pe margine. Fiecare rol e important, iar rolurile le schimbăm pe rând.' },
  { c: 'B', q: { text: 'Cine apără poarta?', var: ['portarul', 'arbitrul', 'spectatorul'], corect: 'portarul', bine: 'Corect! Portarul e ultimul apărător.', rau: 'Poarta o apără portarul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Combativ înseamnă să lupți pentru minge cu toată puterea, să alergi până la capăt și să nu renunți.', s: { obiecte: cu(DOUA, 'comb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Agresiv înseamnă să împingi, să lovești sau să jignești. La sport suntem combativi, dar niciodată agresivi.', s: { obiecte: cu(DOUA, 'agr', { tai: true }) } },
  { c: 'B', q: { text: 'Care faptă este combativă?', var: ['alerg după minge', 'împing colegul', 'strig urât'], corect: 'alerg după minge', bine: 'Bravo! Lupți pentru minge, dar corect.', rau: 'Combativ înseamnă să alergi după minge și să nu renunți, fără să împingi.' } },
  { c: 'B', q: { text: 'Ai atins mingea cu mâna la fotbal, iar arbitrul nu a văzut. Ce faci?', var: ['recunosc greșeala', 'tac', 'mă cert'], corect: 'recunosc greșeala', bine: 'Minunat! Asta înseamnă fair-play.', rau: 'Jucătorul cinstit își recunoaște greșeala, chiar dacă arbitrul nu a văzut.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Arbitrul are grijă să fie respectate regulile. Când fluieră, ne oprim. Îi acceptăm decizia, chiar dacă nu ne place.', s: { obiecte: rand([['mana', '✋', 'oprim jocul'], ['galben', '🟨', 'avertisment']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un adversar cade, ne oprim și îl întrebăm dacă e bine. Dacă s-a lovit, chemăm profesorul.' },
  { c: 'C', poza: 'bucuros', t: 'Și la final strângem mâna tuturor, chiar dacă am pierdut!' },
  { c: 'B', q: { text: 'Arbitrul a fluierat. Ce facem?', var: ['ne oprim', 'continuăm', 'fugim cu mingea'], corect: 'ne oprim', bine: 'Corect! Fluierul oprește jocul.', rau: 'Când arbitrul fluieră, ne oprim.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare rol e important, luptăm cu toată puterea, dar cinstit, și respectăm arbitrul și adversarul.', s: { obiecte: [], card: { titlu: '⭐ Echipa și fair-play', randuri: ['Fiecare rol e important', 'Combativ, dar nu agresiv', 'Respect arbitrul și adversarul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare rol din echipă e important. Suntem combativi, dar nu agresivi, și respectăm arbitrul și adversarul.' });
  return [
    e('🧤 Poarta o apără...', 'Cine apără poarta?', 'portarul', ['atacantul', 'spectatorul']),
    e('Să lupți pentru minge până la capăt înseamnă să fii...', null, 'combativ', ['agresiv', 'leneș']),
    e('Să împingi sau să lovești înseamnă să fii...', null, 'agresiv', ['combativ', 'atent']),
    e('Decizia arbitrului o...', null, 'acceptăm', ['contestăm strigând', 'ignorăm']),
    e('Rezervele își încurajează colegii de...', null, 'pe margine', ['acasă', 'pe teren, jucând']),
    e('Un adversar a căzut. Noi...', null, 'întrebăm dacă e bine', ['râdem', 'jucăm mai departe']),
  ];
}
