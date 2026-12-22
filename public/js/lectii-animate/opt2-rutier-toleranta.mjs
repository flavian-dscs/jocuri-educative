// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Toleranță și întrajutorare, nu agresivitate –
// comportamente care ajută siguranța circulației (răbdare, spirit civic, ajutor) și comportamente greșite
// (îmbrânceli, jigniri, aruncarea obiectelor). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-toleranta', titlu: 'Toleranță și întrajutorare, nu agresivitate', icon: '🤝', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-toleranta-intrajutorare'] };
export const CAPITOLE = ['Pornim', 'Toleranța', 'Întrajutorarea', 'Agresivitatea', 'Regula'];

const daNu = (k, w, bun, x, y = 170) => ({ k, w, box: true, bg: bun ? '#2e7d32' : '#c62828', c: '#fff', x, y, m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre cum ne purtăm unii cu alții pe stradă, ca toată lumea să fie în siguranță.', s: { obiecte: [{ k: 'mana', e: '🤝', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce legătură are purtarea cu siguranța?' },
  { c: 'B', poza: 'arata', t: 'Una mare! Când oamenii sunt răbdători și se ajută, circulația e liniștită. Când se ceartă și se grăbesc, apar pericolele.', s: { obiecte: [daNu('rabdare', '😊 răbdare', true, 200), daNu('cearta', '😠 ceartă', false, 424)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Toleranța înseamnă să ai răbdare cu ceilalți și să-i accepți, chiar dacă sunt diferiți de tine sau merg mai încet.' },
  { c: 'B', poza: 'arata', t: 'Un bunic traversează încet. Un copil mic se oprește des. Un om în scaun cu rotile are nevoie de mai mult loc. Pietonul tolerant are răbdare și le face loc.', s: { obiecte: [{ k: 'bunic', e: '👴', x: 140, y: 170, m: 100 }, { k: 'copil', e: '🧒', x: 312, y: 190, m: 80 }, { k: 'scaun', e: '🧑‍🦽', x: 484, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'În fața ta, pe trotuar, o doamnă merge încet, cu un cărucior. Ce faci?', var: ['am răbdare și o ocolesc cu grijă', 'o împing să se grăbească', 'strig la ea'], corect: 'am răbdare și o ocolesc cu grijă', bine: 'Bravo! Așa arată toleranța.', rau: 'Doamna are nevoie de timp și de loc. Avem răbdare și o ocolim cu grijă, fără grabă.' }, s: { obiecte: [{ k: 'carucior', e: '👩‍🍼', x: 312, y: 170, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Întrajutorarea înseamnă să ne ajutăm unii pe alții. Pe stradă putem ajuta în multe feluri.' },
  { c: 'B', poza: 'arata', t: 'Putem ține ușa unei persoane cu bagaje. Putem să-i spunem unui coleg să-și lege șireturile înainte să traverseze. Îl ținem de mână pe fratele mai mic.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 140, y: 170, m: 90 }, { k: 'siret', e: '👟', x: 312, y: 170, m: 90 }, { k: 'frati', e: '🧑‍🤝‍🧑', x: 484, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă un bunic are nevoie de ajutor să traverseze, chemăm un adult să-l însoțească. Copiii ajută cu un cuvânt bun, iar adulții ajută la traversare.', s: { obiecte: [{ k: 'bunic', e: '👴', x: 200, y: 170, m: 110 }, { k: 'adult', e: '🧑', x: 424, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut un copil mic care plângea, singur, pe trotuar. Ce trebuie să fac?' },
  { c: 'B', poza: 'arata', t: 'Anunți imediat un adult de încredere sau un polițist. Ei îl ajută să-și găsească familia.', s: { obiecte: [{ k: 'pol', e: '👮', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Ce înseamnă întrajutorare?', var: ['ne ajutăm unii pe alții', 'fiecare pentru el', 'ne certăm'], corect: 'ne ajutăm unii pe alții', bine: 'Corect! Împreună suntem mai în siguranță.', rau: 'Întrajutorare înseamnă că ne ajutăm unii pe alții.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Agresivitatea este opusul. Înseamnă să împingi, să lovești, să strigi urât sau să jignești.', s: { obiecte: [daNu('imping', 'împing', false, 140), daNu('strig', 'strig urât', false, 312), daNu('jignesc', 'jignesc', false, 484)] } },
  { c: 'B', poza: 'arata', t: 'Pe stradă, agresivitatea e periculoasă. Un copil împins pe trotuar poate ajunge pe carosabil. Un pieton care se ceartă nu mai este atent la mașini.' },
  { c: 'B', poza: 'arata', t: 'Nu aruncăm nimic spre mașini sau spre oameni: nici pietre, nici bulgări de zăpadă, nici gunoaie. Un șofer speriat nu mai poate fi atent la drum.', s: { obiecte: [{ k: 'piatra', e: '🪨', x: 200, y: 170, m: 90, tai: true }, { k: 'bulgare', e: '❄️', x: 312, y: 170, m: 90, tai: true }, { k: 'masina', e: '🚗', x: 460, y: 170, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva mă jignește pe stradă?' },
  { c: 'B', poza: 'arata', t: 'Nu răspunzi cu jigniri. Te îndepărtezi liniștit și îi povestești unui adult. Așa rămâi în siguranță.' },
  { c: 'B', q: { text: 'Care comportament este agresiv?', var: ['îmbrâncesc un coleg lângă stradă', 'țin ușa unei doamne', 'aștept la semafor'], corect: 'îmbrâncesc un coleg lângă stradă', bine: 'Corect! Îmbrânceala e agresivă și periculoasă lângă stradă.', rau: 'Să ții ușa și să aștepți la semafor sunt fapte bune. Îmbrânceala este agresivă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cineva te jignește pe stradă. Ce faci?', var: ['mă îndepărtez și spun unui adult', 'îl jignesc și eu', 'îl împing'], corect: 'mă îndepărtez și spun unui adult', bine: 'Bravo! Rămâi calm și în siguranță.', rau: 'Nu răspundem cu rău. Ne îndepărtăm liniștit și îi spunem unui adult.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: faceți pe tablă două coloane: „Așa da” și „Așa nu”. Scrieți sau desenați comportamente de pe stradă. Apoi alegeți o faptă bună pe care o faceți săptămâna aceasta.', s: { obiecte: [daNu('da', '✅ Așa da', true, 200, 120), daNu('nu', '❌ Așa nu', false, 424, 120)] } },
  { c: 'C', poza: 'bucuros', t: 'Fapta mea bună: îl țin de mână pe frățiorul meu când mergem pe stradă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm pe stradă!', s: { obiecte: [], card: { titlu: '⭐ Pe stradă, împreună', randuri: ['Am răbdare cu cei care merg încet', 'Fac loc și ajut cu un cuvânt bun', 'Nu împing, nu strig, nu jignesc', 'Nu arunc nimic spre mașini sau oameni', 'Când am o problemă, anunț un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pe stradă avem răbdare, ne ajutăm și nu suntem agresivi. Când avem o problemă, anunțăm un adult.' });
  return [
    e('Toleranța înseamnă...', 'să ai răbdare cu ceilalți', ['să te grăbești', 'să te cerți']),
    e('Întrajutorarea înseamnă...', 'să ne ajutăm unii pe alții', ['fiecare pentru el', 'să râdem de alții']),
    e('Care faptă este bună?', 'îl țin de mână pe fratele mic', ['împing colegii', 'arunc cu bulgări în mașini']),
    e('Un bunic merge încet pe trotuar. Ce faci?', 'am răbdare', ['îl împing', 'strig la el']),
    e('Lângă stradă, îmbrânceala este...', 'periculoasă', ['amuzantă', 'un joc bun']),
    e('Arunci bulgări de zăpadă spre mașini?', 'nu, niciodată', ['da, e distractiv', 'doar iarna']),
    e('Cineva te jignește. Ce faci?', 'mă îndepărtez și spun unui adult', ['îl jignesc', 'îl lovesc']),
    e('Un copil mic plânge singur pe stradă. Ce faci?', 'anunț un adult sau un polițist', ['plec', 'râd de el']),
    e('Pe trotuar, o persoană în scaun cu rotile are nevoie de...', 'loc să treacă', ['grabă', 'claxon']),
  ];
}
