// Educație pentru sănătate (opțional), clasa I: Ce înseamnă să fii sănătos? Starea de sănătate și boala. Profesor: Trusi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-sanatos-bolnav', titlu: 'Ce înseamnă să fii sănătos? Starea de sănătate și boala', icon: '🩺', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-sanatos-bolnav'] };
export const CAPITOLE = ['Pornim', 'Sănătos', 'Bolnav', 'Ne păzim sănătatea', 'Regula'];

const SANATOS = rand([['z', '😊', 'mă simt bine'], ['j', '⚽', 'am poftă de joacă'], ['m', '🍽️', 'am poftă de mâncare'], ['d', '😴', 'dorm liniștit']], 160, { m: 70 });
const SEMNE = coloanaCuv([['f', '🌡️ febră'], ['t', '😷 tuse'], ['n', '🤧 nasul curge'], ['d', '😣 dureri'], ['o', '🥱 oboseală']], 60, { m: 24, bg: '#fecdd3' }, 60);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre un lucru foarte prețios: sănătatea.', s: { obiecte: [{ k: 'trusa', e: '🩺', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să fii sănătos?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când ești sănătos, te simți bine. Ai poftă de mâncare și de joacă, dormi liniștit și ai putere să înveți.', s: { obiecte: SANATOS } },
  { c: 'B', poza: 'arata', t: 'Sănătatea nu ține doar de corp. Înseamnă și să fii liniștit, să ai prieteni și să te simți bine printre ceilalți.', s: { obiecte: rand([['c', '💪', 'corpul'], ['g', '🙂', 'gândurile'], ['p', '🤝', 'prietenii']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Care este un semn că ești sănătos?', var: ['am poftă de joacă și de mâncare', 'mă doare capul', 'am febră'], corect: 'am poftă de joacă și de mâncare', bine: 'Bravo! Pofta de joacă și de mâncare arată că ești sănătos.', rau: 'Febra și durerea de cap sunt semne de boală. Când ești sănătos, ai poftă de joacă și de mâncare.' }, s: { obiecte: SANATOS } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar uneori mă simt rău. Atunci sunt bolnav?' },
  { c: 'B', poza: 'arata', t: 'Poate. Boala ne trimite semne: febra, când corpul e foarte cald, tusea, nasul care curge, durerea de cap sau de burtă și oboseala.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Când ai astfel de semne, nu le ascunzi. Spui imediat unui adult: părinților sau doamnei învățătoare.', s: { obiecte: [{ k: 'adult', e: '🧑‍🏫', x: 220, y: 160, m: 110 }, { k: 'copil', e: '🧒', x: 404, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ai febră și te doare capul. Ce faci?', var: ['spun unui adult', 'tac și mă joc mai departe', 'iau singur un medicament'], corect: 'spun unui adult', bine: 'Corect! Un adult știe cum să te ajute.', rau: 'Nu ascundem boala și nu luăm singuri medicamente. Spunem imediat unui adult.' }, s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Adultul te poate duce la medic. Medicul te consultă și îți spune ce să faci ca să te vindeci.', s: { obiecte: [{ k: 'doc', e: '👩‍⚕️', x: 220, y: 160, m: 120 }, { k: 'st', e: '🩺', x: 404, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Medicamentele le iei doar de la un adult, așa cum a spus medicul. Niciodată singur!', s: { obiecte: [{ k: 'pastile', e: '💊', x: 312, y: 130, m: 110 }, { k: 'et', w: 'doar de la un adult', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Când ești bolnav, corpul are nevoie de odihnă și de multe lichide, cum sunt apa și ceaiul. Stai acasă, ca să nu-i îmbolnăvești și pe colegi.', s: { obiecte: rand([['pat', '🛏️', 'odihnă'], ['ceai', '🍵', 'ceai'], ['apa', '💧', 'apă'], ['casa', '🏠', 'acasă']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Cine îți dă medicamentele?', var: ['un adult, cum a spus medicul', 'le iau singur', 'un coleg'], corect: 'un adult, cum a spus medicul', bine: 'Bravo! Medicamentele le primim doar de la un adult.', rau: 'Medicamentele pot face rău dacă le luăm singuri. Ni le dă un adult, cum a spus medicul.' }, s: { obiecte: [{ k: 'pastile', e: '💊', x: 312, y: 160, m: 110 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Cum fac să fiu bolnav cât mai rar?' },
  { c: 'B', poza: 'arata', t: 'Ne păzim sănătatea în fiecare zi: ne spălăm pe mâini, mâncăm variat, bem apă, ne mișcăm afară și dormim destul.', s: { obiecte: rand([['s', '🧼', 'igienă'], ['h', '🥗', 'hrană'], ['a', '💧', 'apă'], ['m', '⚽', 'mișcare'], ['d', '😴', 'somn']], 160, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Mergem la medic și pentru control, chiar și când suntem sănătoși. Medicul ne spune și când facem vaccinurile, care ne apără de unele boli.', s: { obiecte: [{ k: 'doc', e: '👩‍⚕️', x: 220, y: 160, m: 120 }, { k: 'vac', e: '💉', x: 404, y: 160, m: 90 }] } },
  { c: 'B', q: { text: 'Ce ne ajută să rămânem sănătoși?', var: ['spălatul pe mâini', 'mâinile nespălate la masă', 'somnul foarte puțin'], corect: 'spălatul pe mâini', bine: 'Perfect! Mâinile curate ne apără de multe boli.', rau: 'Mâinile murdare și somnul puțin ne îmbolnăvesc mai ușor. Ne ajută spălatul pe mâini.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează pe o foaie un copil sănătos. În jurul lui, desenează trei lucruri care îl ajută să fie sănătos.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 230, y: 160, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez un săpun, un măr și o minge!' },
  { c: 'B', q: { text: 'Un coleg tușește și are febră. Unde e bine să stea?', var: ['acasă, să se odihnească', 'la școală, la ore', 'afară, la joacă'], corect: 'acasă, să se odihnească', bine: 'Corect! Acasă se vindecă mai repede și nu-i îmbolnăvește pe alții.', rau: 'Un copil bolnav are nevoie de odihnă. Stă acasă, ca să se vindece și să nu-i îmbolnăvească pe alții.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ai grijă de sănătatea ta!', s: { obiecte: [], card: { titlu: '⭐ Sănătatea mea', randuri: ['Sănătos – mă simt bine, am poftă de joacă', 'Mă simt rău – spun imediat unui adult', 'Medicamente – doar de la un adult', 'Mă păzesc: igienă, mișcare, hrană, somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Când mă simt rău, spun unui adult. Mă păzesc prin igienă, mișcare, hrană variată și somn.' });
  return [
    e('🌡️ Febra înseamnă că...', 'corpul e foarte cald', ['mi-e foame', 'am crescut']),
    e('Cine ne consultă când suntem bolnavi?', 'medicul', ['vânzătorul', 'șoferul']),
    e('💊 Medicamentele le iau...', 'doar de la un adult', ['singur, din dulap', 'de la un coleg']),
    e('Când ești bolnav, ai nevoie de...', 'odihnă și lichide', ['alergat mult', 'stat în frig']),
    e('Un copil sănătos are...', 'poftă de joacă', ['febră', 'dureri de cap']),
    e('💉 Vaccinurile ne apără de...', 'unele boli', ['ploaie', 'frig']),
    e('Te doare burta. Ce faci?', 'spun unui adult', ['ascund asta', 'mănânc bomboane']),
    e('Ce ne ajută să fim sănătoși?', 'mișcarea în aer liber', ['statul mult în casă', 'somnul puțin']),
    e('La medic mergem și pentru...', 'control, când suntem sănătoși', ['joacă', 'cumpărături']),
  ];
}
