// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): modelajul din cocă de sare – rețeta făcută cu un
// adult, coca nu se mănâncă (nici de oameni, nici de animalele de companie); incizia (desen zgâriat cu bețișorul)
// și diferența față de amprentă (obiect apăsat); armătura din sârmă moale sau scobitori, cu vârfurile ascunse; plinul și
// golul; exersăm: peștele de agățat și cățelul în picioare; capcane (coca prea udă sau prea uscată, piesele lipite doar
// apăsat, figurina prea groasă, uscarea prea repede, cuptorul doar pentru adult); aplicăm: pictura cu tempera și
// ornamentele de iarnă cu goluri. Varianta De bază: cl2-arte-coca. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-coca-complet', baza: 'cl2-arte-coca', titlu: 'Modelaj din cocă: incizie și armătură', icon: '🥨', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-coca-incizie-armaturi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const RETETA = rand([['faina', '🌾', 'făină'], ['sare', '🧂', 'sare fină'], ['apa', '💧', 'apă']], 110, { m: 80 });
const SIGURANTA = rand([['nu', '🚫', 'nu se mănâncă'], ['catel', '🐕', 'nici de animale'], ['sapun', '🧼', 'ne spălăm pe mâini']], 150, { m: 80 });
const INCIZIA = [
  { k: 'def', w: 'incizia = desen zgâriat în cocă', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  ...rand([['peste', '🐟', 'solzi'], ['frunza', '🍃', 'nervuri'], ['bufnita', '🦉', 'pene']], 210, { m: 90 }),
];
const DOUA = [
  { k: 'inc', w: 'incizia: desenez o linie', box: true, bg: '#bbf7d0', m: 22, x: 170, y: 70 },
  { k: 'amp', w: 'amprenta: apăs un obiect', box: true, bg: '#bfdbfe', m: 22, x: 454, y: 70 },
  { k: 'incE', e: '🥢', l: 'vârful bețișorului', x: 170, y: 200, m: 90 },
  { k: 'ampE', e: '🔘', l: 'un nasture apăsat', x: 454, y: 200, m: 90 },
];
const ARMATURA = [
  { k: 'def2', w: 'armătura = scheletul figurinei', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'girafa', e: '🦒', l: 'gâtul are armătură', x: 200, y: 210, m: 110 },
  { k: 'sarma', e: '🪢', l: 'sârmă moale sau scobitori', x: 440, y: 210, m: 90 },
];
const GOL = rand([['covrig', '🥯', 'gol în mijloc'], ['cana', '☕', 'gol în toartă'], ['cos', '🧺', 'gol între nuiele']], 150, { m: 90 });
const PESTE = coloanaCuv([['p1', '1. Întind coca, groasă cât un deget'], ['p2', '2. Tai conturul peștelui'], ['p3', '3. Desenez solzii prin incizie'], ['p4', '4. Fac o gaură pentru ață']], 80, { m: 22 }, 72);
const CAPCANE = coloanaCuv([['c1', 'coca prea udă sau prea uscată'], ['c2', 'piese lipite doar apăsat'], ['c3', 'figurina prea groasă'], ['c4', 'uscarea prea repede']], 80, { m: 22, bg: '#fee2e2' }, 72);
const ORNAMENTE = rand([['stea', '⭐', 'steluță'], ['clopot', '🔔', 'clopoțel'], ['brad', '🌲', 'brăduț']], 150, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lucrăm pe larg cu coca de sare. Aflăm cum o pregătim, cum desenăm în ea, cum o sprijinim și cum o uscăm.' },
  { c: 'B', poza: 'arata', t: 'Coca o pregătim împreună cu un adult. Ne trebuie făină, sare fină și apă. Le măsurăm cu aceeași cană: două căni de făină și o cană de sare.', s: { obiecte: RETETA, creta: ['2 căni de făină', '1 cană de sare', 'apă, puțin câte puțin'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Amestecăm întâi făina cu sarea. Apoi turnăm apa puțin câte puțin și frământăm. Coca e bună când e moale și nu se mai lipește de mâini.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să gust puțin din cocă?' },
  { c: 'B', poza: 'arata', t: 'Nu! Coca de sare nu se mănâncă, are foarte multă sare. Nici cățelul sau pisica nu au voie s-o mănânce. După lucru, ne spălăm pe mâini.', s: { obiecte: SIGURANTA, creta: [] } },
  { c: 'B', q: { text: 'Din ce facem coca de sare?', var: ['făină, sare și apă', 'zahăr și lapte', 'nisip și apă'], corect: 'făină, sare și apă', bine: 'Corect! Făina, sarea și apa, frământate împreună, fac o cocă moale.', rau: 'Coca de sare se face din făină, sare și apă. Nu se mănâncă, e doar pentru modelaj.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul cuvânt nou este incizia. Incizia înseamnă să desenăm în cocă, apăsând cu vârful bețișorului. Bețișorul zgârie doar fața cocii și lasă o linie adâncită.', s: { obiecte: INCIZIA } },
  { c: 'B', poza: 'arata', t: 'Cu incizii facem solzii peștelui, nervurile frunzei sau penele bufniței. Apăsăm ușor și la fel peste tot, ca liniile să iasă egale.' },
  { c: 'B', poza: 'arata', t: 'Mai putem face urme și altfel: apăsăm în cocă un nasture sau o frunză. Asta este o amprentă, nu o incizie. Incizia o desenăm, amprenta o apăsăm.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Desenăm cu bețișorul penele unei păsări. Ce tehnică folosim?', var: ['incizia', 'amprenta', 'armătura'], corect: 'incizia', bine: 'Bravo! Când desenăm linii cu vârful bețișorului, facem o incizie.', rau: 'Liniile desenate cu bețișorul sunt incizii. Amprenta apare când apăsăm un obiect în cocă.' }, s: { obiecte: cu(DOUA, ['inc', 'incE'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea cuvânt nou este armătura, adică scheletul figurinei. O facem din sârmă moale sau din scobitori, pe care ni le dă un adult. O îmbrăcăm cu cocă, iar vârfurile rămân ascunse înăuntru.', s: { obiecte: ARMATURA } },
  { c: 'B', poza: 'arata', t: 'Punem armătură în părțile lungi și subțiri: gâtul girafei, picioarele unui cal, coada unei pisici. Fără ea, coca grea le îndoaie sau le rupe.' },
  { c: 'B', poza: 'arata', t: 'O sculptură are plin și gol. Plinul este coca din care e făcută. Golul este spațiul liber prin lucrare, ca gaura covrigului sau locul din toarta cănii.', s: { obiecte: GOL } },
  { c: 'B', q: { text: 'Ce este plinul unei sculpturi din cocă?', var: ['coca din lucrare', 'spațiul liber', 'scheletul de sârmă'], corect: 'coca din lucrare', bine: 'Corect! Plinul este materialul, iar golul este spațiul liber dintre părți.', rau: 'Plinul este coca, adică materialul din care e făcută lucrarea. Spațiul liber este golul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună un pește de agățat. Întindem coca, groasă cât un deget. Tăiem conturul peștelui cu un cuțit de plastic, fără vârf.', s: { obiecte: PESTE } },
  { c: 'C', poza: 'gandeste', t: 'Am desenat solzii cu bețișorul, dar am apăsat prea tare și am făcut o gaură!', s: { obiecte: cu(PESTE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu-i nimic! Netezim locul cu degetul umed și încercăm din nou, mai ușor. Incizia zgârie doar fața cocii, nu o străpunge.' },
  { c: 'B', q: { text: 'Prin capul peștelui facem o gaură pentru ață. Ce este gaura?', var: ['un gol', 'un plin', 'o incizie'], corect: 'un gol', bine: 'Bravo! Gaura este un spațiu liber, deci un gol. Prin el trece ața.', rau: 'Gaura este un spațiu liber prin lucrare, adică un gol.' }, s: { obiecte: cu(PESTE, 'p4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Acum vreau un cățel care stă în picioare. Dar picioarele lui se îndoaie.', s: { obiecte: [{ k: 'catelF', e: '🐕', l: 'cățelul din cocă', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Le punem armătură. Un adult rupe o scobitoare în bucăți, iar noi punem câte o bucată în fiecare picior și o îmbrăcăm cu cocă. Picioarele le facem mai groase jos, ca să stea bine.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: coca prea udă se lipește de mâini, iar coca prea uscată crapă. Dacă se lipește, adăugăm puțină făină. Dacă se crapă, adăugăm câteva picături de apă.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Coca se lipește de degete. Ce facem?', var: ['adăugăm puțină făină', 'turnăm multă apă', 'o punem la soare'], corect: 'adăugăm puțină făină', bine: 'Corect! Puțină făină o face mai tare, iar coca nu se mai lipește.', rau: 'Coca lipicioasă are prea multă apă. Adăugăm puțină făină și frământăm din nou.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: piesele care cad. Coca nu se lipește doar apăsată. Umezim puțin locul cu degetul ud, apoi apăsăm ușor piesa și netezim marginea.', s: { obiecte: cu(CAPCANE, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: figurina prea groasă. Se usucă greu și poate crăpa. O facem mai subțire sau o scobim pe dedesubt. Golul o face și mai ușoară.', s: { obiecte: cu(CAPCANE, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: uscarea prea repede. Nu punem lucrarea pe calorifer. O lăsăm la aer câteva zile, sau un adult o coace la cuptor, la foc mic. La foc mare, coca se umflă.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine pune lucrarea din cocă în cuptor?', var: ['doar un adult', 'copilul, fără ajutor', 'colegul de bancă'], corect: 'doar un adult', bine: 'Bravo! Cuptorul este fierbinte, de aceea îl folosește doar un adult.', rau: 'Cuptorul e fierbinte și ne putem arde. Lucrarea o pune la cuptor doar un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Când lucrarea e tare, o pictăm cu tempera. Apoi un adult o poate acoperi cu lac, ca să strălucească și să țină mult.', s: { obiecte: rand([['pens', '🖌️', 'pensulă'], ['temp', '🎨', 'tempera'], ['lac', '✨', 'lac, pus de adult']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Fac ornamente de iarnă: o steluță, un clopoțel și un brăduț, fiecare cu o gaură pentru ață!', s: { obiecte: ORNAMENTE } },
  { c: 'B', q: { text: 'Vrem un ornament ușor, prin care să treacă lumina. Ce lăsăm în el?', var: ['goluri', 'mai multă cocă', 'o armătură groasă'], corect: 'goluri', bine: 'Corect! Golurile fac ornamentul mai ușor, iar prin ele trece lumina.', rau: 'Lumina trece prin spațiile libere. Lăsăm goluri, iar ornamentul devine și mai ușor.' } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit, coca rămasă o păstrăm într-o pungă închisă, ca să nu se usuce. Ștergem masa și ne spălăm pe mâini.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre modelajul din cocă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Modelajul din cocă', randuri: ['Făină, sare și apă: nu se mănâncă', 'Incizia: desenez cu bețișorul', 'Armătura: scheletul din sârmă sau scobitori', 'Plinul e coca, golul e spațiul liber', 'Uscăm încet, iar cuptorul e doar pentru adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Incizia desenează cu bețișorul, amprenta apasă un obiect. Armătura ține figurina dreaptă. Golul e spațiul liber.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧂 Coca de modelaj se face din făină, apă și...', 'Coca de modelaj se face din făină, apă și ce?', 'sare', ['zahăr', 'nisip'], 'Coca de sare are făină, sare și apă.'),
    b('Figurinele din cocă de sare...', null, 'nu se mănâncă', ['se mănâncă', 'se beau'], 'Coca de sare are foarte multă sare. E doar pentru modelaj.'),
    b('🦒 Scheletul din sârmă moale al figurinei se numește...', 'Cum se numește scheletul din sârmă moale al figurinei?', 'armătură', ['incizie', 'amprentă'], 'Armătura stă ascunsă în cocă și ține figurina dreaptă.'),
    // mediu
    e('🐟 Solzii desenați cu bețișorul sunt făcuți prin...', 'Solzii desenați cu bețișorul sunt făcuți prin ce tehnică?', 'incizie', ['amprentă', 'armătură']),
    e('Un nasture apăsat în cocă lasă o...', null, 'amprentă', ['incizie', 'armătură'], 'Amprenta este urma unui obiect apăsat.'),
    e('Coca crapă când o modelăm. Adăugăm...', null, 'câteva picături de apă', ['multă făină', 'mai multă sare'], 'Coca uscată are nevoie de puțină apă.'),
    // de gândire
    e('O figurină groasă o scobim pe dedesubt, ca să...', null, 'nu crape', ['fie mai grea', 'se lipească'], 'Figurina groasă se usucă greu și poate crăpa.'),
    e('Gaura prin care trece ața ornamentului este un...', null, 'gol', ['plin', 'schelet'], 'Spațiul liber dintr-o sculptură este golul.'),
  ];
}
