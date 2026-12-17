// Educație fizică, clasa I: Sporturile cu racheta (tenis, tenis de masă, badminton) și sporturile anotimpurilor, cu regulile lor de siguranță. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-racheta-anotimpuri', titlu: 'Racheta și sporturile anotimpurilor', icon: '🏸', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-racheta-sporturi-sezon'] };
export const CAPITOLE = ['Pornim', 'Cu racheta', 'Iarna', 'Vara, primăvara, toamna', 'Regula'];

const RACHETA = rand([['tenis', '🎾', 'tenis'], ['masa', '🏓', 'tenis de masă'], ['bad', '🏸', 'badminton']], 140, { m: 90 });
const IARNA = rand([['sanie', '🛷', 'săniuș'], ['schi', '⛷️', 'schi'], ['patine', '⛸️', 'patinaj']], 140, { m: 90 });
const VARA = rand([['inot', '🏊', 'înot'], ['bici', '🚴', 'ciclism'], ['role', '🛼', 'role']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi descoperim sporturile cu racheta și sporturile fiecărui anotimp.', s: { obiecte: [{ k: 'd', e: '🏸', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Trei sporturi cu racheta: tenisul de câmp, tenisul de masă și badmintonul. Mingea sau fluturașul trec peste fileu, de la un jucător la altul.', s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'La tenisul de masă racheta mică se numește paletă. La badminton nu lovim o minge, ci un fluturaș ușor, cu pene.', s: { obiecte: cu(RACHETA, 'bad', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce lovim cu racheta la badminton?', var: ['fluturașul', 'mingea de fotbal', 'pucul'], corect: 'fluturașul', bine: 'Corect! Fluturașul zboară ușor, ca o pană.', rau: 'La badminton lovim fluturașul.' } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu sigur pentru acasă: ținem o minge ușoară pe paletă și mergem încet, fără s-o scăpăm. Ne uităm la minge.' },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc cu o lingură și o minge de ping-pong!' },
  { c: 'B', poza: 'bucuros', t: 'Da! E un joc de îndemânare. Mergi încet, pe un drum liber, fără jucării pe jos.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare anotimp are sporturile lui. Iarna, pe zăpadă și pe gheață: săniușul, schiul și patinajul.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Patinăm doar pe patinoar, niciodată pe un lac sau pe un râu înghețat: gheața se poate rupe. Cu sania ne dăm doar pe pante fără drum și fără copaci în cale.', s: { obiecte: cu(IARNA, 'patine', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde patinăm în siguranță?', var: ['pe patinoar', 'pe lacul înghețat', 'pe râu'], corect: 'pe patinoar', bine: 'Bravo! Pe lacuri gheața se poate rupe.', rau: 'Patinăm doar pe patinoar.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vara: înotul și ciclismul. Primăvara și toamna: alergarea în parc, bicicleta și rolele.', s: { obiecte: VARA } },
  { c: 'B', poza: 'arata', t: 'Înotăm doar cu un adult lângă noi, unde scăldatul e permis. Pe bicicletă și pe role purtăm cască, iar pe role și genunchiere.', s: { obiecte: [...VARA, { k: 'casca', e: '⛑️', x: 312, y: 290, m: 80, l: 'casca', lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Casca o port chiar și pe o distanță mică?' },
  { c: 'B', poza: 'bucuros', t: 'Da, de fiecare dată! O căzătură se poate întâmpla oricând, chiar și lângă casă.' },
  { c: 'B', q: { text: 'Ce purtăm pe cap când mergem cu bicicleta?', var: ['cască', 'coroană', 'eșarfă'], corect: 'cască', bine: 'Corect! Casca ne apără capul.', rau: 'Pe bicicletă purtăm mereu cască.' } },
  { c: 'B', q: { text: 'Care este un sport de iarnă?', var: ['schiul', 'înotul', 'tenisul'], corect: 'schiul', bine: 'Bravo! Schiul se face pe zăpadă.', rau: 'Schiul este un sport de iarnă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: racheta lovește mingea sau fluturașul peste fileu, iar la sporturile anotimpurilor avem grijă: patinoar, adult lângă noi și cască.', s: { obiecte: [], card: { titlu: '⭐ Racheta și anotimpurile', randuri: ['Tenis, tenis de masă, badminton', 'Iarna: sanie, schi, patine', 'Înot cu un adult, cască pe bicicletă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cu racheta jucăm tenis, tenis de masă și badminton. Iarna: sanie, schi, patine. Vara: înot cu un adult și bicicletă cu cască.' });
  return [
    e('🏓 Racheta de la tenisul de masă se numește...', 'Cum se numește racheta de la tenisul de masă?', 'paletă', ['bâtă', 'crosă']),
    e('🏸 La badminton lovim...', 'Ce lovim la badminton?', 'fluturașul', ['pucul', 'mingea de baschet']),
    e('⛸️ Patinăm în siguranță pe...', 'Unde patinăm în siguranță?', 'patinoar', ['lac înghețat', 'râu înghețat']),
    e('Înotăm doar...', null, 'cu un adult', ['singuri, oriunde', 'noaptea']),
    e('Pe bicicletă purtăm mereu...', null, 'cască', ['ochelari de soare', 'mănuși de bucătărie']),
    e('Care este un sport de vară?', null, 'înotul', ['săniușul', 'schiul']),
  ];
}
