// Matematică și explorarea mediului, clasa pregătitoare: Lungime; unități nonstandard (palma, creionul, pasul); comparăm lungimi. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-lungime', titlu: 'Mai lung, mai scurt: măsurăm cu palma', icon: '✋', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-lungime-nonstandard'] };
export const CAPITOLE = ['Pornim', 'Comparăm', 'Cu palma', 'Cu pașii', 'Regula'];

// o „panglică” din pătrățele egale, pornind de la același capăt (x0), ca să se vadă care e mai lungă
const bara = (k, e, n, y, { x0 = 110, pas = 46, m = 40 } = {}) => Array.from({ length: n }, (_, i) => ({ k: `${k}${i}`, e, x: x0 + i * pas, y, m }));
const eticheta = (k, w, y) => ({ k, w, box: true, m: 20, x: 50, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm lucrurile fără riglă: cu palma, cu creionul și cu pașii!' },
  { c: 'C', poza: 'gandeste', t: 'Cu palma? Cum așa?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi comparăm. Așezăm două panglici una sub alta, pornind din același loc. Panglica roșie este mai lungă. Panglica albastră este mai scurtă.', s: { obiecte: [...bara('r', '🟥', 9, 110), ...bara('a', '🟦', 5, 200)] } },
  { c: 'B', q: { text: 'Care panglică este mai lungă?', var: ['panglica galbenă', 'panglica verde'], corect: 'panglica galbenă', bine: 'Bravo! Panglica galbenă merge mai departe: este mai lungă.', rau: 'Uită-te unde se termină fiecare panglică: cea galbenă e mai lungă.' }, s: { obiecte: [...bara('v', '🟩', 4, 110), ...bara('g', '🟨', 7, 200)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum măsurăm banca. Așezăm palmele una lângă alta, fără goluri: una, două, trei, patru, cinci. Banca are cinci palme.', s: { obiecte: [...bara('b', '🟫', 5, 120, { x0: 172, pas: 70, m: 64 }), ...bara('p', '✋', 5, 220, { x0: 172, pas: 70, m: 56 })] } },
  { c: 'B', poza: 'arata', t: 'Putem măsura și cu creionul. Creionul e mai mic decât palma, așa că încap mai multe creioane: banca are șapte creioane.', s: { obiecte: [...bara('b', '🟫', 5, 120, { x0: 172, pas: 70, m: 64 }), ...bara('p', '✋', 5, 220, { x0: 172, pas: 70, m: 56 })], creta: ['5 palme = 7 creioane'], cretaY: 320 } },
  { c: 'B', q: { text: 'Câte palme are covorul?', rostit: 'Numără palmele. Câte palme are covorul?', var: [5, 6, 7], corect: 6, bine: 'Corect! Covorul are șase palme.', rau: 'Numără palmele una câte una: sunt șase.' }, s: { obiecte: [...bara('c', '🟪', 6, 120, { x0: 137, pas: 70, m: 64 }), ...bara('q', '✋', 6, 220, { x0: 137, pas: 70, m: 56 })], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lucrurile mari le măsurăm cu pașii. De la ușă până la catedră sunt opt pași.', s: { obiecte: [{ k: 'u', e: '🚪', x: 60, y: 150, m: 90 }, { k: 'cat', e: '🧑‍🏫', x: 570, y: 150, m: 90 }, ...bara('s', '👣', 8, 160, { x0: 135, pas: 50, m: 38 })] } },
  { c: 'B', q: { text: 'Ce măsurăm mai ușor cu pașii?', var: ['curtea școlii', 'o gumă', 'un creion'], corect: 'curtea școlii', bine: 'Bravo! Curtea e mare: o măsurăm cu pașii.', rau: 'Pașii sunt pentru lucruri mari, cum e curtea școlii.' } },
  { c: 'B', q: { text: 'Panglica verde are 4 palme. Panglica galbenă are 6 palme. Care este mai lungă?', rostit: 'Panglica verde are patru palme. Panglica galbenă are șase palme. Care este mai lungă?', var: ['cea galbenă', 'cea verde'], corect: 'cea galbenă', bine: 'Corect! Șase palme sunt mai multe decât patru.', rau: 'Mai multe palme înseamnă mai lung: șase e mai mult decât patru.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: când măsurăm, așezăm palmele, creioanele sau pașii unul lângă altul, fără goluri, și îi numărăm.', s: { obiecte: [], card: { titlu: '⭐ Măsurăm lungimea', randuri: ['Mai lung sau mai scurt?', 'Măsurăm cu palma, creionul, pasul.', 'Unul lângă altul, fără goluri!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Comparăm pornind din același loc. Măsurăm cu palme sau pași puși unul lângă altul.' });
  return [
    e('Ce este mai lung?', null, '🚂 un tren', ['✏️ un creion', '🥄 o lingură']),
    e('Ce este mai scurt?', null, '✏️ creionul', ['🚪 ușa', '🛏️ patul']),
    e('Masa are 5 palme. Banca are 3 palme. Ce este mai lung?', 'Masa are cinci palme. Banca are trei palme. Ce este mai lung?', 'masa', ['banca']),
    e('Cu ce măsurăm lungimea clasei?', null, 'cu pașii', ['cu o gumă', 'cu un nasture']),
    e('🟥🟥🟥 Câte pătrățele are panglica?', 'Câte pătrățele are panglica roșie?', 3, [2, 4]),
    e('Când măsurăm cu palma, palmele se așază:', 'Când măsurăm cu palma, cum se așază palmele?', 'una lângă alta, fără goluri', ['cu goluri mari între ele', 'una peste alta']),
  ];
}
