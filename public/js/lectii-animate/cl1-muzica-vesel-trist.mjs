// Muzică și mișcare, clasa I: Caracterul muzicii (vesel, trist, liniștit, marș) și mișcarea potrivită fiecăruia. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-vesel-trist', titlu: 'Ne mișcăm după caracterul muzicii', icon: '🎭', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['1-muzica-vesel-trist'] };
export const CAPITOLE = ['Pornim', 'Caracterul muzicii', 'Ne mișcăm', 'Ghicim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Fiecare muzică are un caracter. Azi îl arătăm cu tot corpul!', s: { obiecte: rand([['vesel', '😄'], ['trist', '😢'], ['linistit', '🌙'], ['mars', '🥁']], 150, { m: 80 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja: muzica veselă e repede și săltăreață, iar cea tristă e rară și încetă. Dar mai sunt și altele.', s: { obiecte: rand([['vesel', '😄', 'veselă'], ['trist', '😢', 'tristă']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Muzica liniștită e lină, ca un leagăn. Marșul e hotărât și apăsat, ca pașii soldaților la paradă.', s: { obiecte: rand([['linistit', '🌙', 'liniștită'], ['mars', '🥁', 'marș']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum este un marș?', var: ['hotărât și apăsat', 'lin, ca un leagăn', 'fără ritm'], corect: 'hotărât și apăsat', bine: 'Corect! Marșul are pași apăsați, toți la fel.', rau: 'Marșul e hotărât și apăsat, ca pașii de la paradă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne mișcăm! Pe muzica veselă sărim ușor, ne învârtim și batem din palme.', s: { obiecte: rand([['iepure', '🐰', 'sărim'], ['palme', '👏', 'batem din palme']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Pe muzica tristă pășim încet, cu brațele moi, ca o frunză care cade.', s: { obiecte: [{ k: 'frunza', e: '🍂', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Pe muzica liniștită ne legănăm, ca bărcuța pe apă. Pe marș pășim apăsat: stâng, drept, stâng, drept!', s: { obiecte: rand([['barca', '⛵', 'ne legănăm'], ['soldat', '💂', 'stâng, drept']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pe marș, ridic genunchii sus și balansez brațele!' },
  { c: 'B', q: { text: 'Pe muzica tristă, cum ne mișcăm?', var: ['încet, cu brațele moi', 'sărind în sus', 'alergând'], corect: 'încet, cu brațele moi', bine: 'Bravo! Ca o frunză care cade.', rau: 'Pe muzica tristă pășim încet, cu brațele moi.' } },
  { c: 'B', q: { text: 'Muzica e lină, ca un leagăn. Ce facem?', var: ['ne legănăm', 'pășim apăsat', 'sărim'], corect: 'ne legănăm', bine: 'Corect! Ca bărcuța pe apă.', rau: 'Pe muzica liniștită ne legănăm ușor.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Joc de ghicit: un copil se mișcă fără să vorbească. Ceilalți ghicesc la ce fel de muzică se gândește.' },
  { c: 'C', poza: 'gandeste', t: 'Colegul meu sare și se învârte. E muzică veselă?' },
  { c: 'B', poza: 'bucuros', t: 'Ai ghicit! Corpul nostru poate spune ce simte muzica, fără niciun cuvânt.' },
  { c: 'B', q: { text: 'Un coleg pășește apăsat: stâng, drept. Ce muzică e?', var: ['un marș', 'un cântec de leagăn', 'o muzică tristă'], corect: 'un marș', bine: 'Corect! Pașii apăsați sunt pașii de marș.', rau: 'Pașii apăsați, stâng, drept, arată un marș.' }, s: { obiecte: [{ k: 'soldat', e: '💂', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ne mișcăm în locul nostru, fără să-i atingem pe colegi. Când muzica se oprește, ne oprim și noi, ca statuile.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm caracterul muzicii și îl arătăm prin mișcare.', s: { obiecte: [], card: { titlu: '⭐ Caracterul muzicii', randuri: ['Vesel: sărim, ne învârtim', 'Trist: pași rari, brațe moi', 'Marș: apăsat; leagăn: lin'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe muzica veselă sărim, pe cea tristă pășim încet, pe cea liniștită ne legănăm, iar pe marș pășim apăsat.' });
  return [
    e('Pe muzica veselă...', null, 'sărim ușor', ['dormim', 'plângem']),
    e('💂 Pe un marș pășim...', 'Cum pășim pe un marș?', 'apăsat', ['lin, legănat', 'în genunchi']),
    e('Muzica tristă ne face să ne mișcăm...', null, 'încet', ['repede', 'sărind']),
    e('⛵ Pe muzica liniștită ne...', 'Ce facem pe muzica liniștită?', 'legănăm', ['îmbrâncim', 'grăbim']),
    e('Când muzica se oprește, noi...', null, 'ne oprim', ['alergăm', 'strigăm']),
    e('Caracterul muzicii îl arătăm prin...', null, 'mișcare', ['somn', 'ceartă']),
  ];
}
