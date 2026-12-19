// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: rime trăsnite (originale) cu pantomimă – A frog on a log,
// A bee in a tree, A goat in a boat, A mouse in a house; o poezie scurtă (originală) recitată cu ritm și mișcări;
// ce contează la un concurs de recitare; capcanele: rima se aude la final, nu la început (cat – hat, nu cat – cup),
// rima se aude chiar dacă nu se scrie la fel (two – blue), on a log sau in a box; concursul pe echipe (Red team,
// Blue team), cu un strigăt original, runda de rime și jocul de rol după o scenă dintr-un desen animat inventat
// (Fox și Frog); numărăm stelele (grupate câte cinci) și spunem Well done! și echipei celeilalte. Profesor: Feni.
// Rima Hickory Dickory Dock (din domeniul public, din varianta De bază) e doar amintită; toate rimele de aici sunt originale.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-rime-concursuri-complet', baza: 'cl2-engleza-rime-concursuri', titlu: 'Hickory Dickory Dock: rime și concursuri', icon: '🕰️', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-cantece-rime-concursuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['A frog on a log, a bee in a tree, a goat in a boat, and a mouse in a house', 'A frog on a log, a bee in a tree, a goat in a', 'Red team, red team, one, two, three', 'A frog on a log, a bee in a tree', 'Frog: Let’s jump into the box', 'Sing with me and clap with me', 'house: A mouse in a house', 'in a box: A fox in a box', 'Let’s jump into the box', 'Hickory, dickory, dock', 'A mouse in a house', 'A goat in a boat', 'Fox: Hello, Frog', 'A bee in a tree', 'A frog on a log', 'A box in a fox', 'A fox in a box', 'A fox on a box', 'Hello, Frog', 'Look, a box', 'A mouse in a', 'Blue team', 'In a tree', 'two, blue', 'Very good', 'Well done', 'in a box', 'on a box', 'On a log', 'Red team', 'Rhymes', 'clock', 'Hello', 'house', 'mouse', 'three', 'blue', 'boat', 'dock', 'frog', 'goat', 'tree', 'Bee', 'box', 'Cat', 'cup', 'fox', 'hat', 'log', 'Two', 'Yes'];
export const CAPITOLE = ['Pornim', 'Rime trăsnite', 'Recităm cu mișcare', 'Capcane', 'Concursul', 'Regula'];

const mare = (k, e, alt = {}) => ({ k, e, x: 312, y: 140, m: 120, ...alt });
// o rimă trăsnită: animalul și locul, unul lângă altul
const rima = (k, a, b, l, x, y = 140, alt = {}) => ({ k, e: `${a}${b}`, l, x, y, m: 70, ...alt });
const POEZIE = ['A frog on a log,', 'A bee in a tree,', 'A goat in a boat,', 'And a mouse in a house!'];
const ECHIPE = (r, b) => [
  { k: 'rosu', w: 'Red team', box: true, bg: '#fca5a5', m: 28, x: 130, y: 110 },
  { k: 'albastru', w: 'Blue team', box: true, bg: '#93c5fd', m: 28, x: 130, y: 230 },
  ...(r ? [{ k: 'sr', e: '⭐'.repeat(r), m: 36, x: 410, y: 110 }] : []),
  ...(b ? [{ k: 'sb', e: '⭐'.repeat(b), m: 36, x: 410, y: 230 }] : []),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre rime și concursuri. Spunem rime trăsnite, le mimăm, apoi facem un concurs pe echipe, cu un joc de rol la final.', s: { obiecte: [mare('cupa', '🏆')], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Hickory, dickory, dock! Rima cu șoricelul și ceasul o știu deja.', s: { obiecte: [{ k: 'ceas', e: '🕰️', x: 312, y: 120, m: 110 }, { k: 'soarece', e: '🐭', x: 380, y: 60, m: 40 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acolo, dock și clock rimează: se termină la fel. Azi învățăm rime noi, scrise doar pentru noi, și le spunem cu ritm și cu mișcare.', s: { obiecte: randCuv([['r1', 'dock'], ['r2', 'clock']], 140, { m: 44 }), creta: ['dock – clock'], cretaY: 270 } },

  // Rime trăsnite
  { cap: 1, c: 'B', poza: 'arata', t: 'O rimă trăsnită e o propoziție caraghioasă, în care cuvintele rimează. Ascultă: A frog on a log! O broască pe un buștean.', s: { obiecte: [rima('frog', '🐸', '🪵', 'frog – log', 312, 130, { m: 100 })], creta: ['A frog on a log!'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Încă una: A bee in a tree! O albină într-un copac. Bee și tree rimează.', s: { obiecte: [rima('bee', '🐝', '🌳', 'bee – tree', 312, 130, { m: 100 })], creta: ['A bee in a tree!'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Și încă două: A goat in a boat! O capră într-o barcă. A mouse in a house! Un șoricel într-o casă.', s: { obiecte: [rima('goat', '🐐', '⛵', 'goat – boat', 170, 130, { m: 90 }), rima('mouse', '🐭', '🏠', 'mouse – house', 454, 130, { m: 90 })], creta: ['A goat in a boat!', 'A mouse in a house!'], cretaY: 270 } },
  { c: 'B', q: { text: '🏠 Ce rimează cu mouse?', rostit: 'Ce cuvânt rimează cu mouse?', var: ['house', 'goat', 'log'], corect: 'house', bine: 'Very good! Mouse și house se termină la fel: A mouse in a house!', rau: 'Mouse rimează cu house: A mouse in a house! Un șoricel într-o casă.' }, s: { obiecte: [mare('mouse', '🐭')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ascultă și cuvintele mici. On a log: pe buștean, deasupra. In a tree: în copac, înăuntru, printre crengi.', s: { obiecte: [rima('frog', '🐸', '🪵', 'on a log', 170, 140, { m: 90 }), rima('bee', '🐝', '🌳', 'in a tree', 454, 140, { m: 90 })], creta: [] } },
  { c: 'B', q: { text: '🐸 A frog on a log. Unde stă broasca?', rostit: 'A frog on a log. Unde stă broasca?', var: ['pe buștean', 'în copac', 'în barcă'], corect: 'pe buștean', bine: 'Well done! On a log înseamnă pe buștean.', rau: 'On a log înseamnă pe buștean. În copac ar fi in a tree.' }, s: { obiecte: [mare('frog', '🐸🪵')], creta: [] } },

  // Recităm cu mișcare
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum le punem pe toate într-o poezie scurtă. Ascultă: A frog on a log, a bee in a tree, a goat in a boat, and a mouse in a house!', s: { obiecte: [{ k: 'note', e: '🎵', x: 560, y: 60, m: 60 }], creta: POEZIE, cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Pantomimă înseamnă că arătăm cu corpul, fără vorbe. La frog sărim ca broasca. La bee fluturăm mâinile, ca aripile. La goat vâslim. La mouse ne facem mici.', s: { obiecte: rand([['frog', '🐸', 'sărim'], ['bee', '🐝', 'zburăm'], ['goat', '🐐', 'vâslim'], ['mouse', '🐭', 'ne facem mici']], 140, { m: 80 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'A frog on a log! Sar ca o broască! A bee in a tree! Zbor ca albina!' },
  { c: 'B', poza: 'arata', t: 'La un concurs de recitare contează trei lucruri. Spunem tare și clar. Păstrăm ritmul, bătând din palme. Și facem mișcările potrivite.', s: { obiecte: rand([['tare', '🗣️', 'tare și clar'], ['ritm', '👏', 'cu ritm'], ['miscare', '🤸', 'cu mișcare']], 140, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'A frog on a log, a bee in a tree, a goat in a … ?', rostit: 'A frog on a log, a bee in a tree, a goat in a... Ce urmează?', var: ['boat', 'house', 'tree'], corect: 'boat', bine: 'Yes! A goat in a boat! Goat și boat rimează.', rau: 'Capra e în barcă: A goat in a boat! Goat rimează cu boat.' }, s: { obiecte: [mare('goat', '🐐')], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rima se aude la final, nu la început. Cat și cup încep la fel, dar nu rimează. Cat și hat se termină la fel, deci rimează.', s: { obiecte: [{ k: 'p1', w: 'cat – cup', box: true, tai: true, m: 34, x: 170, y: 150 }, { k: 'p2', w: 'cat – hat', box: true, bg: '#bbf7d0', m: 34, x: 454, y: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rima se aude, chiar dacă nu se scrie la fel. Two și blue rimează, adică doi și albastru. Ascultă: two, blue!', s: { obiecte: randCuv([['p1', 'two'], ['p2', 'blue']], 140, { m: 44, bg: '#bfdbfe' }), creta: ['2 – 🟦'], cretaY: 270 } },
  { c: 'B', q: { text: 'Care pereche rimează?', var: ['bee și tree', 'bee și boat', 'frog și fox'], corect: 'bee și tree', bine: 'Very good! Bee și tree se termină la fel. Frog și fox doar încep la fel.', rau: 'Rima se aude la final: bee și tree rimează. Frog și fox doar încep la fel.' }, s: { obiecte: [mare('bee', '🐝🌳')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: on a box sau in a box? On a box: pe cutie, deasupra. In a box: în cutie, înăuntru. Dacă le încurci, rima devine și mai trăsnită!', s: { obiecte: [{ k: 'v1', e: '🦊', l: 'on a box', x: 170, y: 100, m: 70 }, { k: 'c1', e: '📦', x: 170, y: 170, m: 80 }, { k: 'v2', e: '🦊📦', l: 'in a box', x: 454, y: 150, m: 80 }], creta: [] } },
  { c: 'B', q: { text: '🦊 Vulpea e înăuntru, în cutie. Cum spui?', rostit: 'Vulpea e înăuntru, în cutie. Cum spui?', var: ['A fox in a box', 'A fox on a box', 'A box in a fox'], corect: 'A fox in a box', bine: 'Well done! In a box înseamnă în cutie. Fox și box rimează!', rau: 'Înăuntru, în cutie, se spune in a box: A fox in a box. On a box ar fi pe cutie.' }, s: { obiecte: [mare('v2', '🦊📦')], creta: [] } },

  // Concursul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, concursul! Clasa se împarte în două echipe: Red team și Blue team. Fiecare răspuns bun primește o stea.', s: { obiecte: ECHIPE(0, 0), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Fiecare echipă are un strigăt. Pe al nostru l-am inventat: Red team, red team, one, two, three! Sing with me and clap with me!', s: { obiecte: ECHIPE(0, 0), creta: ['Red team, red team,', 'one, two, three!', 'Sing with me', 'and clap with me!'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Runda întâi: recităm poezia, cu mișcări. Runda a doua: rimele. Eu spun un cuvânt, echipa spune unul care rimează. Eu spun cat, voi spuneți hat!', s: { obiecte: randCuv([['p1', 'cat'], ['p2', 'hat']], 150, { m: 44 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu spun two, iar echipa mea strigă: blue!' },
  { c: 'B', poza: 'arata', t: 'Runda a treia: jocul de rol. Privim o scenă dintr-un desen animat inventat. Fox vede o cutie mare. Fox: Hello, Frog! Look, a box! Frog: Let’s jump into the box!', s: { obiecte: [{ k: 'v1', e: '🦊', l: 'Fox', x: 110, y: 90, m: 70 }, { k: 'c1', e: '📦', x: 312, y: 90, m: 80 }, { k: 'frog', e: '🐸', l: 'Frog', x: 514, y: 90, m: 70 }], creta: ['Fox: Hello, Frog! Look, a box!', "Frog: Let's jump into the box!"], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce vrea să facă broasca?', var: ['să sară în cutie', 'să doarmă', 'să cânte'], corect: 'să sară în cutie', bine: 'Yes! Let’s jump into the box înseamnă hai să sărim în cutie.', rau: 'Broasca spune Let’s jump into the box! Adică: hai să sărim în cutie.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu joc rolul vulpii! Hello, Frog! Look, a box!' },
  { c: 'B', q: { text: '⭐ Numără stelele. Care echipă a câștigat?', rostit: 'Numără stelele de pe tablă. Care echipă a câștigat?', var: ['Blue team', 'Red team'], corect: 'Blue team', bine: 'Very good! Blue team are opt stele: cinci și încă trei. Red team are șapte: cinci și încă două.', rau: 'Numără din cinci în cinci. Blue team are cinci și încă trei, adică opt stele. Red team are doar șapte.' }, s: { obiecte: ECHIPE(7, 8), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, echipelor! La un concurs contează și cum ne purtăm. Spunem Well done! și echipei celeilalte.', s: { obiecte: [mare('cupa', '🏆', { lumina: true })], creta: ['Well done, Red team!', 'Well done, Blue team!'], cretaY: 280 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte, {nume}: cuvintele care rimează se termină la fel. Spune rimele tare, cu ritm și cu mișcare, și fă un concurs cu familia!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rhymes', randuri: ['Rimează: se termină la fel, ca goat și boat.', 'A frog on a log, a bee in a tree!', 'Rima se aude: two, blue', 'on a box: pe cutie, in a box: în cutie', 'Recităm tare, cu ritm și cu mișcare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuvintele rimează când se termină la fel: frog, log; bee, tree; goat, boat; mouse, house; two, blue. On înseamnă pe, in înseamnă în.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce rimează cu frog?', 'Ce cuvânt rimează cu frog?', 'log', ['bee', 'goat']),
    b('🐝 Bee înseamnă...', 'Ce înseamnă bee?', 'albină', ['broască', 'capră']),
    b('A mouse in a …', 'Cum continuă rima: A mouse in a...?', 'house', ['boat', 'tree']),
    // mediu
    e('Ce rimează cu two?', 'Ce cuvânt rimează cu two?', 'blue', ['three', 'tree'], 'Rima se aude la final, chiar dacă se scrie altfel: two, blue.'),
    e('On a log înseamnă...', 'Ce înseamnă on a log?', 'pe un buștean', ['într-un copac', 'într-o barcă'], 'On înseamnă pe, deasupra. In înseamnă în, înăuntru.'),
    e('Care pereche NU rimează?', 'Care pereche nu rimează?', 'cat și cup', ['cat și hat', 'goat și boat'], 'Cat și cup încep la fel, dar nu se termină la fel.'),
    // de gândire
    e('Fox: Look, a box! Ce a văzut vulpea?', 'Vulpea spune: Look, a box! Ce a văzut?', 'o cutie', ['o barcă', 'o broască'], 'Box înseamnă cutie. Fox și box rimează.'),
    e('Red team ⭐⭐⭐⭐⭐⭐⭐⭐⭐ · Blue team ⭐⭐⭐⭐⭐⭐ · Cine câștigă?', 'Red team are nouă stele, Blue team are șase stele. Cine câștigă?', 'Red team', ['Blue team', 'la egalitate'], 'Numără din cinci în cinci: nouă stele sunt mai multe decât șase.'),
  ];
}
