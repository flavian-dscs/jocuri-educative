// Arte vizuale și abilități practice, clasa a II-a: modelajul din cocă de sare (făcută cu un adult, nu se mănâncă),
// incizia cu bețișorul, armătura din sârmă moale sau scobitori, golul și plinul unei sculpturi. Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-coca', titlu: 'Modelaj din cocă: incizie și armătură', icon: '🥨', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-coca-incizie-armaturi'] };
export const CAPITOLE = ['Pornim', 'Coca', 'Incizia și armătura', 'Gol și plin', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am scobit, am ciupit și am îmbinat. Azi lucrăm cu coca și învățăm trei lucruri noi: incizia, armătura, golul și plinul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Coca o pregătim împreună cu un adult: două căni de făină, o cană de sare și apă, turnată puțin câte puțin. Frământăm până când coca e moale și nu se mai lipește de mâini.', s: { obiecte: rand([['faina', '🌾', 'făină'], ['sare', '🧂', 'sare'], ['apa', '💧', 'apă']], 120, { m: 80 }), creta: ['2 căni de făină · 1 cană de sare · apă puțin câte puțin'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Atenție: coca de sare nu se mănâncă! Are foarte multă sare. După lucru, strângem masa și ne spălăm pe mâini.' },
  { c: 'B', q: { text: 'Putem mânca figurinele din cocă de sare?', var: ['nu, nu se mănâncă', 'da, sunt dulci', 'doar la cină'], corect: 'nu, nu se mănâncă', bine: 'Corect! Coca de sare e doar pentru modelaj.', rau: 'Coca de sare are foarte multă sare. Nu se mănâncă!' } },
  { c: 'B', poza: 'arata', t: 'Lucrarea gata o lăsăm să se usuce la aer câteva zile, sau un adult o coace la cuptor, la foc mic. Apoi e tare și o putem picta.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Incizia înseamnă să desenăm în cocă, apăsând cu un bețișor sau cu o scobitoare. Așa facem solzii peștelui, nervurile frunzei sau penele bufniței.', s: { creta: [], obiecte: rand([['peste', '🐟', 'solzi'], ['frunza', '🍃', 'nervuri'], ['bufnita', '🦉', 'pene']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Apăsăm ușor, ca să iasă o linie, nu o gaură. Incizia zgârie doar fața cocii, nu o taie de tot.' },
  { c: 'B', q: { text: 'Cu ce facem incizii în cocă?', var: ['cu un bețișor', 'cu un ciocan', 'cu pensula udă'], corect: 'cu un bețișor', bine: 'Bravo! Bețișorul desenează linii în cocă.', rau: 'Inciziile le facem cu un bețișor sau cu o scobitoare.' } },
  { c: 'B', poza: 'arata', t: 'Armătura este scheletul figurinei. Un adult ne dă o sârmă moale sau câteva scobitori. Le punem înăuntru și le îmbrăcăm cu cocă, iar vârfurile rămân ascunse.', s: { obiecte: [{ k: 'girafa', e: '🦒', l: 'gât cu armătură', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se îndoaie gâtul girafei mele?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că e lung și subțire, iar coca e grea. Punem înăuntru o scobitoare și îl îmbrăcăm cu cocă. Acum gâtul stă drept!' },
  { c: 'B', q: { text: 'Ce punem într-un picior subțire, ca să nu se îndoaie?', var: ['o armătură', 'mai multă apă', 'o incizie'], corect: 'o armătură', bine: 'Corect! Armătura ține figurina dreaptă.', rau: 'Punem o armătură: o sârmă moale sau o scobitoare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O sculptură are plin și gol. Plinul este coca. Golul este spațiul liber prin lucrare sau dintre părțile ei, ca gaura covrigului sau toarta cănii.', s: { obiecte: rand([['covrig', '🥯', 'gol în mijloc'], ['cana', '☕', 'gol în toartă']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Golurile fac lucrarea mai ușoară și mai frumoasă, iar prin ele trece lumina. Le facem scobind sau lăsând spațiu între piese.' },
  { c: 'C', poza: 'bucuros', t: 'Am făcut un coșuleț din cocă. Prin toarta lui trece degetul!' },
  { c: 'B', q: { text: 'Gaura din mijlocul unui covrig de cocă este...', var: ['un gol', 'un plin', 'o armătură'], corect: 'un gol', bine: 'Bravo! Spațiul liber dintr-o sculptură este golul.', rau: 'Spațiul liber este golul, iar coca este plinul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: coca o facem cu un adult și nu o mâncăm. Desenăm în ea prin incizie, o sprijinim cu armătura și ne gândim la gol și plin.', s: { obiecte: [], card: { titlu: '⭐ Modelajul din cocă', randuri: ['Făină, sare, apă · nu se mănâncă', 'Incizia: desenez cu bețișorul', 'Armătura: scheletul din sârmă sau scobitori', 'Plinul e coca, golul e spațiul liber'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Coca: făină, sare și apă. Incizia desenează cu bețișorul. Armătura ține figurina dreaptă. Golul e spațiul liber.' });
  return [
    e('🧂 Coca de modelaj se face din făină, apă și...', 'Coca de modelaj se face din făină, apă și ce?', 'sare', ['zahăr', 'nisip']),
    e('🐟 Solzii peștelui îi desenăm în cocă prin...', 'Cum desenăm solzii peștelui în cocă?', 'incizie', ['armătură', 'pictură']),
    e('🦒 Scheletul din sârmă moale al figurinei se numește...', 'Cum se numește scheletul din sârmă moale al figurinei?', 'armătură', ['incizie', 'ramă']),
    e('Spațiul liber dintr-o sculptură se numește...', null, 'gol', ['plin', 'cadru']),
    e('Figurinele din cocă de sare...', null, 'nu se mănâncă', ['se mănâncă', 'se beau']),
    e('Lucrarea din cocă o coace la cuptor...', null, 'un adult', ['un copil singur', 'nimeni']),
  ];
}
