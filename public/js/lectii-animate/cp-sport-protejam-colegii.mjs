// Educație fizică, clasa pregătitoare: Ne protejăm pe noi și pe colegi. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-protejam-colegii', titlu: 'Ne protejăm pe noi și pe colegi', icon: '🛡️', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-protejam-colegii'] };
export const CAPITOLE = ['Pornim', 'Ne ferim de pericole', 'Când cineva se lovește', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Sportul e distractiv doar dacă e și sigur. Azi învățăm să avem grijă de noi și de colegi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu împingem, nu punem piedică și păstrăm distanța față de colegi când alergăm.', s: { obiecte: [{ k: 'd', e: '🚫', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Folosim aparatele doar cum ne arată profesorul. Nu ne cățărăm unde nu avem voie și strângem mingile de pe jos, ca să nu se calce pe ele.', s: { obiecte: rand([['minge', '⚽'], ['saltea', '🟦']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'De ce strângem mingile de pe jos?', var: ['ca să nu calce cineva pe ele', 'ca să le ascundem', 'ca să nu se mai joace nimeni'], corect: 'ca să nu calce cineva pe ele', bine: 'Corect! O minge pe jos poate face pe cineva să cadă.', rau: 'Strângem mingile ca să nu calce cineva pe ele și să cadă.' } },
  { c: 'B', q: { text: 'Ce nu facem niciodată în joacă?', var: ['nu punem piedică', 'nu ne încurajăm', 'nu ascultăm regulile'], corect: 'nu punem piedică', bine: 'Bravo! Piedica e periculoasă.', rau: 'Nu punem niciodată piedică.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă un coleg se lovește, ne oprim din joc și îl anunțăm imediat pe profesor. Nu-l ridicăm singuri.', s: { obiecte: [{ k: 'd', e: '📣', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să stau lângă el până vine profesorul?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Îi spui că vine ajutorul. Și dacă te doare pe tine ceva, spui imediat, nu ascunzi.' },
  { c: 'B', q: { text: 'Un coleg a căzut și plânge. Ce faci?', var: ['anunț profesorul', 'continui jocul', 'râd'], corect: 'anunț profesorul', bine: 'Corect! Profesorul știe cum să ajute.', rau: 'Anunțăm imediat profesorul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: jucăm cu grijă, folosim aparatele corect și anunțăm imediat un adult dacă cineva se lovește.', s: { obiecte: [], card: { titlu: '⭐ Siguranța la sport', randuri: ['Nu împing, nu pun piedică', 'Folosesc aparatele corect', 'Anunț profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Nu împingem și nu punem piedică. Dacă cineva se lovește, anunțăm imediat profesorul.' });
  return [
    e('Când alergăm, păstrăm față de colegi...', null, 'distanța', ['mingea', 'pantofii']),
    e('Aparatele de sport le folosim...', null, 'cum ne arată profesorul', ['cum vrem noi', 'pe întuneric']),
    e('Dacă mă doare ceva la sport, eu...', null, 'spun imediat', ['ascund', 'alerg mai tare']),
    e('Dacă un coleg s-a lovit, noi...', null, 'anunțăm profesorul', ['îl ridicăm singuri', 'plecăm']),
    e('⚽ Mingile de pe jos le...', 'Mingile de pe jos ce facem cu ele?', 'strângem', ['călcăm', 'aruncăm în colegi']),
  ];
}
