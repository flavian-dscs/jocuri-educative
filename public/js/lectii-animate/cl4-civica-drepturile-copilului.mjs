// Educație civică, clasa a IV-a: Drepturile universale ale copilului și responsabilitățile mele – copilul (orice persoană
// sub 18 ani); Convenția ONU cu privire la drepturile copilului (1989), ratificată de România în 1990; drepturile sunt
// universale (pentru toți copiii, fără deosebire); drepturile: la nume și cetățenie, la familie, la educație, la sănătate,
// la joacă și odihnă, la protecție, la opinie; fiecărui drept îi corespunde o responsabilitate a mea.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-drepturile-copilului', titlu: 'Drepturile universale ale copilului și responsabilitățile mele', icon: '🧒', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-drepturile-copilului'] };
export const CAPITOLE = ['Pornim', 'Ce sunt drepturile copilului', 'Drepturile noastre', 'Responsabilitățile mele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const LUME = [ob('glob', '🌍', '', 312, 130, 130), ...rand([['c1', '👧', 'la munte'], ['c2', '🧒', 'la mare'], ['c3', '👦', 'în deșert'], ['c4', '👧', 'la oraș']], 290, { m: 60 })];
const CONV = [
  et('c', '📜 Convenția ONU cu privire la drepturile copilului', 312, 60, '#fde68a', 20),
  et('a', '1989: adoptată de ONU', 312, 150, '#bfdbfe', 24),
  et('r', '1990: ratificată de România', 312, 220, '#bbf7d0', 24),
  { k: 'n', w: 'Copil: orice persoană sub 18 ani.', m: 20, x: 312, y: 310, c: '#ffffff' },
];
const DREPTURI = [
  ...rand([['d1', '🪪', 'nume și cetățenie'], ['d2', '👨‍👩‍👧', 'familie'], ['d3', '📚', 'educație'], ['d4', '🩺', 'sănătate']], 100, { m: 62 }),
  ...rand([['d5', '⚽', 'joacă și odihnă'], ['d6', '🛡️', 'protecție'], ['d7', '💬', 'opinie']], 250, { m: 62 }),
];
const PERECHI = coloanaCuv([['p1', '📚 educație ➜ învăț, vin la școală'], ['p2', '🩺 sănătate ➜ mă spăl, mănânc sănătos'], ['p3', '💬 opinie ➜ îi ascult și pe alții'], ['p4', '⚽ joacă ➜ las și pe alții să se joace'], ['p5', '🪪 nume ➜ nu pun porecle']], 50, { m: 21, bg: '#dcfce7' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre ceva ce ai doar pentru că ești copil: drepturile copilului. Și despre responsabilitățile care merg alături de ele.', s: { obiecte: [ob('c', '🧒', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la copii din toată lumea: unul trăiește la munte, altul la mare, altul în deșert, altul într-un oraș mare. Vorbesc limbi diferite și au obiceiuri diferite. Dar de ce au nevoie toți ca să crească bine?', s: { obiecte: LUME } },
  { c: 'C', poza: 'gandeste', t: 'De o familie care să-i iubească. De mâncare, de o școală. Și de timp de joacă!' },

  // Ce sunt drepturile copilului
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Oamenii din toată lumea s-au gândit la asta. Organizația Națiunilor Unite, pe scurt ONU, a adoptat, în anul o mie nouă sute optzeci și nouă, Convenția cu privire la drepturile copilului. România a ratificat-o în o mie nouă sute nouăzeci, adică s-a obligat s-o respecte.', s: { obiecte: CONV } },
  { c: 'B', poza: 'arata', t: 'Convenția spune că este copil orice persoană care nu a împlinit optsprezece ani. Iar drepturile copilului sunt universale: sunt ale tuturor copiilor, oriunde ar trăi, fără nicio deosebire.', s: { obiecte: cu(CONV, 'n', { c: '#fde68a' }) } },
  { c: 'B', q: { text: 'Ce înseamnă că drepturile copilului sunt universale?', var: ['sunt ale tuturor copiilor', 'sunt doar ale copiilor cuminți', 'sunt doar pentru o țară'], corect: 'sunt ale tuturor copiilor', bine: 'Corect! Orice copil le are, oriunde ar trăi.', rau: 'Drepturile nu se câștigă prin purtare și nu țin de o singură țară. Universal înseamnă: ale tuturor copiilor.' } },

  // Drepturile noastre
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată câteva dintre drepturile copilului: dreptul la nume și cetățenie, la familie, la educație, la sănătate, la joacă și odihnă, la protecție și dreptul de a-și spune părerea.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Dreptul la nume și cetățenie înseamnă că fiecare copil primește un nume și aparține unei țări. Dreptul la familie: să crească alături de cei care îl iubesc și îl îngrijesc. Dreptul la educație: să meargă la școală.', s: { obiecte: cu(DREPTURI, ['d1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dreptul la sănătate: să fie îngrijit de medic când e bolnav. Dreptul la joacă și odihnă: să aibă timp liber. Dreptul la protecție: nimeni nu are voie să-i facă rău. Iar dreptul la opinie: să-și spună părerea și să fie ascultat.', s: { obiecte: cu(DREPTURI, ['d4', 'd5', 'd6', 'd7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mersul la școală ține de dreptul la:', var: ['educație', 'joacă', 'cetățenie'], corect: 'educație', bine: 'Corect! Fiecare copil are dreptul să învețe.', rau: 'Școala ține de dreptul la educație.' }, s: { obiecte: cu(DREPTURI, 'd3', { lumina: true }) } },
  { c: 'B', q: { text: 'Clasa hotărăște unde merge în excursie, iar fiecare copil își poate spune părerea. Ce drept este respectat?', var: ['dreptul la opinie', 'dreptul la sănătate', 'dreptul la nume'], corect: 'dreptul la opinie', bine: 'Bravo! Copiii își spun părerea și sunt ascultați.', rau: 'Când copiii își spun părerea și sunt ascultați, este respectat dreptul la opinie.' } },
  { c: 'C', poza: 'gandeste', t: 'Și cine are grijă ca drepturile astea să fie respectate?' },
  { c: 'B', poza: 'arata', t: 'Întâi, familia. Apoi școala. Și statul, prin legi și prin oameni care lucrează pentru protecția copiilor. Toți adulții din jurul tău au datoria să-ți respecte drepturile.', s: { obiecte: rand([['f', '👨‍👩‍👧', 'familia'], ['s', '🏫', 'școala'], ['st', '🏛️', 'statul']], 160, { m: 90 }) } },

  // Responsabilitățile mele
  { cap: 3, c: 'B', poza: 'arata', t: 'Drepturile vin împreună cu responsabilități. Ai dreptul la educație, deci ai responsabilitatea să înveți. Ai dreptul la opinie, deci îi asculți și pe ceilalți. Ai dreptul la nume, deci respecți și numele altora, fără porecle.', s: { obiecte: PERECHI } },
  { c: 'C', poza: 'gandeste', t: 'Adică fiecare drept are o pereche? Ca o monedă cu două fețe?' },
  { c: 'B', poza: 'arata', t: 'Frumos spus! Și încă ceva: toți copiii au aceleași drepturi. Dacă eu am dreptul la joacă, îl are și colegul meu. De aceea, când mă joc, îl las și pe el să se joace.', s: { obiecte: [ob('m', '🪙', 'drept ⇄ responsabilitate', 312, 160, 120)] } },
  { c: 'B', q: { text: 'Ai dreptul la sănătate. Care este responsabilitatea ta?', var: ['mă spăl și mănânc sănătos', 'mănânc doar dulciuri', 'nu mă duc la medic'], corect: 'mă spăl și mănânc sănătos', bine: 'Corect! Ai grijă de sănătatea ta, iar adulții te ajută.', rau: 'Dulciurile multe și ocolirea medicului nu te ajută. Responsabilitatea ta: te speli și mănânci sănătos.' } },
  { c: 'B', q: { text: 'Ai dreptul să-ți spui părerea. Ce responsabilitate vine odată cu el?', var: ['îi ascult și pe ceilalți', 'vorbesc doar eu', 'strig ca să fiu auzit'], corect: 'îi ascult și pe ceilalți', bine: 'Bravo! Și ceilalți au același drept, deci îi asculți.', rau: 'Toți copiii au dreptul la opinie. Responsabilitatea ta e să-i asculți și pe ceilalți.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre drepturile copilului.', s: { obiecte: [], card: { titlu: '⭐ Drepturile copilului', randuri: ['Convenția ONU cu privire la drepturile copilului: 1989. România: 1990.', 'Drepturile sunt universale: ale tuturor copiilor.', 'Nume și cetățenie, familie, educație, sănătate.', 'Joacă și odihnă, protecție, opinie.', 'Fiecare drept vine cu o responsabilitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drepturile copilului sunt universale: le are fiecare copil, oriunde ar trăi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine a adoptat Convenția cu privire la drepturile copilului?', null, 'ONU', ['o școală', 'un singur oraș'], 'ONU înseamnă Organizația Națiunilor Unite.'),
    e('În ce an a fost adoptată Convenția?', null, 1989, [1990, 1918], 'Convenția a fost adoptată în o mie nouă sute optzeci și nouă.'),
    e('Până la ce vârstă ești copil, după Convenție?', null, 'până la 18 ani', ['până la 10 ani', 'până la 14 ani'], 'Este copil orice persoană care nu a împlinit optsprezece ani.'),
    e('Timpul liber ține de dreptul la:', null, 'joacă și odihnă', ['nume', 'cetățenie'], 'Fiecare copil are dreptul la joacă și odihnă.'),
    e('Ai dreptul la educație. Responsabilitatea ta este:', null, 'să învăț', ['să lipsesc', 'să rup manualele'], 'Fiecare drept vine cu o responsabilitate.'),
    e('Universal înseamnă:', null, 'pentru toți', ['pentru câțiva', 'pentru nimeni'], 'Drepturile copilului sunt ale tuturor copiilor.'),
  ];
}
