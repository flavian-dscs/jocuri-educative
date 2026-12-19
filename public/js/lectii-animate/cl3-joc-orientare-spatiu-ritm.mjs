// Joc și mișcare, clasa a III-a: orientarea în spațiu (direcții, stânga și dreapta colegului din față, repere,
// sensul acelor de ceasornic) și ritmul (bătăi rare și dese); Ocupă locul, Cercurile zburătoare. Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-orientare-spatiu-ritm', titlu: 'Orientare în spațiu și ritm: Ocupă locul', icon: '🧭', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-orientare-spatiu-ritm'] };
export const CAPITOLE = ['Pornim', 'Direcții și repere', 'Ocupă locul', 'În ritm, cu cercurile', 'Regula'];

const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 200, ry = 140) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const DIRECTII = [
  { k: 'om', e: '🧒', m: 90, x: 312, y: 200 },
  { k: 'in', w: '⬆ înainte', box: true, m: 22, x: 312, y: 60 },
  { k: 'ina', w: '⬇ înapoi', box: true, m: 22, x: 312, y: 340 },
  { k: 'st', w: '⬅ stânga', box: true, m: 22, x: 120, y: 200 },
  { k: 'dr', w: 'dreapta ➡', box: true, m: 22, x: 504, y: 200 },
];
const OCUPA = [...cerc(10), { k: 'alerg', e: '🏃', m: 54, x: 560, y: 60 }];
const RITM = coloanaCuv([['r1', 'Bătăi rare: mergem'], ['r2', 'Bătăi dese: alergăm ușor'], ['r3', 'O bătaie foarte tare: stop!']], 110, { m: 24 }, 80);
const CERCURI = [[110, 110], [250, 90], [400, 120], [530, 100], [150, 270], [300, 250], [460, 280]].map(([x, y], i) => ({ k: `h${i}`, w: '⭕', m: 60, x, y }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În joc trebuie să știi mereu unde ești, încotro alergi și în ce ritm. Azi ne orientăm în spațiu și ne mișcăm în ritm.', s: { obiecte: [{ k: 'om', e: '🧭', m: 120, x: 312, y: 170 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne mișcăm înainte, înapoi, lateral spre stânga sau spre dreapta. Când alergăm în cerc, mergem fie în sensul acelor de ceasornic, fie în sens invers.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Ne ajută reperele: un copac, poarta, un jalon colorat. Profesorul poate spune: Aleargă până la jalonul roșu, ocolește-l și revino la linie.', s: { obiecte: [{ k: 'om', e: '🧒', m: 70, x: 100, y: 220 }, { k: 'jr', e: '🔴', m: 50, x: 520, y: 220, l: 'jalonul roșu' }, { k: 'cop', e: '🌳', m: 80, x: 420, y: 90, l: 'reper' }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar stânga mea nu e și stânga colegului care stă cu fața la mine!' },
  { c: 'B', poza: 'bucuros', t: 'Bună observație! Mâna dreaptă a colegului din fața ta e în dreptul mâinii tale stângi. De aceea, în joc, ne gândim la stânga și la dreapta noastră și folosim reperele.', s: { obiecte: [{ k: 'eu', e: '🧒', m: 90, x: 200, y: 190, l: 'eu' }, { k: 'el', e: '👧', m: 90, x: 424, y: 190, l: 'colegul, cu fața la mine' }] } },
  { c: 'B', q: { text: 'Un coleg stă cu fața la tine și ridică mâna dreaptă. În dreptul cărei mâini a ta este?', var: ['stânga mea', 'dreapta mea'], corect: 'stânga mea', bine: 'Corect! Când stăm față în față, dreapta lui e în dreptul stângii noastre.', rau: 'Față în față, mâna dreaptă a colegului e în dreptul mâinii tale stângi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Ocupă locul stăm în cerc, cu fața spre interior. Un copil aleargă pe afară, în jurul cercului, și atinge ușor pe spate un coleg.', s: { obiecte: OCUPA } },
  { c: 'B', poza: 'arata', t: 'Cei doi pornesc în sensuri opuse: unul în sensul acelor de ceasornic, celălalt în sens invers. Cine ajunge primul la locul rămas liber îl ocupă. Celălalt continuă jocul.', s: { obiecte: cu(cu(OCUPA, 'c0', { lumina: true }), 'alerg', { x: 590, y: 200, lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și când ne întâlnim pe drum, de partea cealaltă a cercului?' },
  { c: 'B', poza: 'arata', t: 'Ne ocolim pe partea dreaptă, ca pe trotuar, fără să ne ciocnim. Și nu tăiem prin mijlocul cercului: alergăm doar pe afară.' },
  { c: 'B', q: { text: 'La Ocupă locul, cum aleargă cei doi copii?', var: ['în sensuri opuse', 'în același sens', 'prin mijloc'], corect: 'în sensuri opuse', bine: 'Bravo! Unul în sensul acelor de ceasornic, celălalt invers.', rau: 'Cei doi aleargă pe afară, în sensuri opuse.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ritmul înseamnă bătăi care se repetă: rare sau dese, tari sau încete. Profesorul bate tamburina, iar noi pășim exact pe fiecare bătaie: unu, doi, trei, patru.', s: { obiecte: [{ k: 'tob', e: '🥁', m: 110, x: 312, y: 150 }], creta: ['1 - 2 - 3 - 4'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Bătăile rare înseamnă mers, bătăile dese înseamnă alergare ușoară. O bătaie foarte tare înseamnă stop, ca o statuie!', s: { creta: [], obiecte: RITM } },
  { c: 'B', q: { text: 'Tamburina bate des. Ce facem?', var: ['alergăm ușor', 'mergem încet', 'ne oprim'], corect: 'alergăm ușor', bine: 'Corect! Bătăile dese cer pași repezi.', rau: 'Bătăile dese înseamnă alergare ușoară. La bătăi rare mergem.' }, s: { obiecte: cu(RITM, 'r2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Cercurile zburătoare, cercurile de gimnastică stau împrăștiate pe jos. Ne mișcăm printre ele în ritmul tamburinei, fără să le atingem.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'La semnalul Zburați!, fiecare intră într-un cerc liber și îl ridică deasupra capului, ca pe o farfurie zburătoare. Apoi profesorul ia un cerc. Cine rămâne fără cerc ține ritmul, bătând din palme.', s: { obiecte: cu(CERCURI, ['h1', 'h4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci trebuie să văd mereu unde sunt cercurile libere, chiar și când alerg!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta e orientarea în spațiu: privim în jur, nu doar la picioare. Așa nu ne ciocnim și găsim repede un loc liber.' },
  { c: 'B', q: { text: 'Ce ne ajută să găsim repede un cerc liber?', var: ['privim în jur', 'privim la picioare', 'închidem ochii'], corect: 'privim în jur', bine: 'Bravo! Ochii caută locul liber din timp.', rau: 'Privim în jur, nu doar la picioare, ca să vedem cercurile libere.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: știm direcțiile și folosim repere, la Ocupă locul alergăm pe afară, în sensuri opuse, iar ritmul tamburinei ne spune când mergem, când alergăm și când ne oprim.', s: { obiecte: [], card: { titlu: '⭐ Orientare și ritm', randuri: ['Înainte, înapoi, stânga, dreapta, lateral', 'Ne orientăm după repere', 'Ocupă locul: sensuri opuse, pe afară', 'Bătăi rare: mers. Bătăi dese: alergare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Când stăm față în față, dreapta colegului e în dreptul stângii noastre. Ne orientăm după repere, la Ocupă locul alergăm pe afară, în sensuri opuse, și ne ocolim pe dreapta. Bătăile rare înseamnă mers, cele dese alergare, iar o bătaie foarte tare înseamnă stop.' });
  return [
    e('Colegul din fața mea are mâna dreaptă în dreptul mâinii mele...', null, 'stângi', ['drepte']),
    e('Un copac sau un jalon colorat ne servește drept...', null, 'reper', ['minge', 'obstacol']),
    e('La Ocupă locul, cei doi aleargă în sensuri...', null, 'opuse', ['identice', 'încrucișate']),
    e('Când ne întâlnim pe drum, ne ocolim pe partea...', null, 'dreaptă', ['stângă', 'de sus']),
    e('🥁 Bătăile rare ale tamburinei înseamnă...', 'Ce înseamnă bătăile rare ale tamburinei?', 'mers', ['alergare', 'săritură']),
    e('O bătaie foarte tare înseamnă...', null, 'stop', ['săritură', 'strigăt']),
  ];
}
