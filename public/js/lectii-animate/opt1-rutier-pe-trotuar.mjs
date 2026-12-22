// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Pietonul merge pe trotuar – unde și cum mergem
// pe trotuar; ce facem când drumul nu are trotuar (marginea din stânga, în șir, cu un adult). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-pe-trotuar', titlu: 'Pietonul merge pe trotuar', icon: '🚶', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-pe-trotuar'] };
export const CAPITOLE = ['Pornim', 'Locul pietonului', 'Cum mergem', 'Fără trotuar', 'Regula'];

const STRADA = [
  { k: 'case', w: '🏠  🏡  🏫  🏠', x: 312, y: 50, m: 46 },
  { k: 'trot', w: 'trotuar', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 135, m: 30 },
  { k: 'bord', w: 'bordură', box: true, bg: '#fff', c: '#333', x: 312, y: 200, m: 20 },
  { k: 'caros', w: '🚗   carosabil   🚌', box: true, bg: '#455a64', c: '#fff', x: 312, y: 270, m: 28 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm cum mergem corect pe trotuar.' },
  { c: 'C', poza: 'gandeste', t: 'Pe trotuar merg oricum. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Sunt câteva reguli care te țin în siguranță. Hai să le aflăm!', s: { obiecte: STRADA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pietonii merg pe trotuar. Carosabilul este pentru mașini, așa că nu coborâm pe el.', s: { obiecte: cu(STRADA, 'trot', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe trotuar mergem mai departe de bordură, spre case. Așa suntem cât mai departe de mașini.', s: { obiecte: [...STRADA, { k: 'om', e: '🧒', x: 470, y: 100, m: 56, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Când mergi cu un adult, îl ții de mână. Tu mergi pe partea dinspre case, iar adultul, pe partea dinspre stradă.', s: { obiecte: [...STRADA, { k: 'om', e: '👩‍👧', x: 470, y: 120, m: 64 }] } },
  { c: 'B', q: { text: 'Pe ce parte a trotuarului mergi?', var: ['spre case, departe de stradă', 'chiar pe marginea bordurii', 'pe carosabil'], corect: 'spre case, departe de stradă', bine: 'Corect! Mergem spre case, cât mai departe de mașini.', rau: 'Bordura este prea aproape de mașini, iar carosabilul e al lor. Mergem pe partea dinspre case.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe trotuar mergem, nu alergăm. Nu ne împingem și nu ne jucăm cu mingea, pentru că am putea ajunge pe carosabil.', s: { obiecte: [{ k: 'alerg', e: '🏃', x: 160, y: 170, m: 90, tai: true }, { k: 'minge', e: '⚽', x: 312, y: 170, m: 80, tai: true }, { k: 'merg', e: '🚶', x: 470, y: 170, m: 90, lumina: true }] } },
  { c: 'B', q: { text: 'De ce nu ne jucăm cu mingea pe trotuar?', var: ['am putea ajunge pe carosabil', 'mingea se murdărește', 'mingea se supără'], corect: 'am putea ajunge pe carosabil', bine: 'Corect! În joacă, putem ajunge pe carosabil fără să ne dăm seama.', rau: 'Mingea nu e problema. În joacă, am putea ajunge pe carosabil, printre mașini. Ne jucăm în parc sau în curte.' } },
  { c: 'B', poza: 'arata', t: 'Suntem atenți la porțile curților și la ieșirile din garaje. De acolo pot ieși mașini.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 200, y: 150, m: 110 }, { k: 'masina', e: '🚗', x: 380, y: 210, m: 80, lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă suntem mai mulți colegi?' },
  { c: 'B', poza: 'arata', t: 'Atunci nu ocupăm tot trotuarul. Mergem câte doi, liniștiți, ca să aibă loc și ceilalți oameni.', s: { obiecte: [{ k: 'g1', e: '👫', x: 200, y: 170, m: 90 }, { k: 'g2', e: '👬', x: 420, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Mergi cu colegii pe trotuar. Ce faceți?', var: ['mergem câte doi, liniștiți', 'ne împingem în joacă', 'ne jucăm cu mingea'], corect: 'mergem câte doi, liniștiți', bine: 'Bravo! Așa e loc pentru toți, iar noi suntem în siguranță.', rau: 'Joaca și îmbrânceala ne pot scoate pe carosabil. Mergem câte doi, liniștiți.' } },
  { c: 'B', poza: 'arata', t: 'Dacă trotuarul este blocat, de exemplu de o lucrare, nu cobori singur pe carosabil. Cauți alt drum, împreună cu un adult.', s: { obiecte: [{ k: 'lucrari', e: '🚧', x: 220, y: 170, m: 110 }, { k: 'adult', e: '👩‍👧', x: 430, y: 170, m: 90 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'La bunici, la țară, strada nu are trotuar. Pe unde merg?', s: { obiecte: [{ k: 'sat', e: '🏡', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă drumul are o margine de pământ sau de iarbă lângă carosabil, mergi pe ea. Se numește acostament.', s: { obiecte: [{ k: 'iarba', w: 'acostament', box: true, bg: '#a5d6a7', c: '#1b5e20', x: 312, y: 120, m: 26 }, { k: 'drum', w: 'carosabil', box: true, bg: '#455a64', c: '#fff', x: 312, y: 210, m: 28 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă nu este nici acostament, mergi pe marginea din stânga a drumului. Așa vezi mașinile care vin spre tine.', s: { obiecte: [{ k: 'masina', e: '🚗', l: 'vine spre tine', x: 312, y: 110, m: 80 }, { k: 'drum', w: 'drum fără trotuar', box: true, bg: '#455a64', c: '#fff', x: 312, y: 210, m: 24 }, { k: 'om', e: '🚶', l: 'pe stânga', x: 110, y: 290, m: 60, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Dacă sunteți mai mulți, mergeți unul după altul, în șir, nu unul lângă altul. Și mergi acolo doar împreună cu un adult.', s: { obiecte: [{ k: 'sir', e: '🚶🧒🧒', l: 'în șir', x: 312, y: 170, m: 80 }] } },
  { c: 'B', q: { text: 'Drumul nu are trotuar și nici acostament. Pe ce parte mergi?', var: ['pe marginea din stânga', 'pe mijlocul drumului', 'pe marginea din dreapta'], corect: 'pe marginea din stânga', bine: 'Corect! Pe stânga vezi mașinile care vin spre tine.', rau: 'Pe mijloc este periculos. Mergem pe marginea din stânga, ca să vedem mașinile care vin din față.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: în curtea școlii, desenați cu creta un trotuar, o bordură și o stradă. Exersați: mergem pe trotuar, departe de bordură, câte doi, fără să alergăm.', s: { obiecte: [{ k: 'creta', e: '🖍️', x: 220, y: 170, m: 100 }, { k: 'g', e: '👫', x: 420, y: 170, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile pietonului!', s: { obiecte: [], card: { titlu: '⭐ Pe trotuar', randuri: ['Merg pe trotuar, nu pe carosabil', 'Merg spre case, departe de bordură', 'Nu alerg și nu mă joc lângă stradă', 'Fără trotuar: pe stânga, în șir, cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pietonul merge pe trotuar, spre case. Fără trotuar, merge pe marginea din stânga, în șir, cu un adult.' });
  return [
    e('Pietonul merge...', 'pe trotuar', ['pe carosabil', 'pe mijlocul străzii']),
    e('Pe trotuar, mergi mai aproape de...', 'case', ['bordură', 'mașini']),
    e('Pe trotuar, noi...', 'mergem liniștiți', ['alergăm', 'ne împingem']),
    e('Cu colegii, pe trotuar, mergem...', 'câte doi', ['toți unul lângă altul', 'în fugă']),
    e('Trotuarul este blocat de o lucrare. Ce faci?', 'caut alt drum cu un adult', ['cobor singur pe carosabil', 'sar peste lucrare']),
    e('Marginea de pământ sau iarbă de lângă drum se numește...', 'acostament', ['bordură', 'zebră']),
    e('Fără trotuar, mergi pe marginea...', 'din stânga', ['din dreapta', 'din mijloc']),
    e('Pe drumul fără trotuar, mergem...', 'în șir, unul după altul', ['unul lângă altul', 'în zigzag']),
    e('Cu un adult, tu mergi pe partea dinspre...', 'case', ['stradă', 'mașini']),
  ];
}
