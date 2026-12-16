// Comunicare în limba română, clasa a II-a: Cuvinte cu sens asemănător (sinonime). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sinonime', titlu: 'Cuvinte cu sens asemănător', icon: '🤝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: '2-romana-sinonime', joc: '/games/academia-cuvintelor/', programa: ['2-romana-sens-asemanator'] };
export const CAPITOLE = ['Pornim', 'Gemenii', 'Încearcă tu', 'Regula'];

// desenul la mijloc, iar sub el doi „gemeni”: cuvinte care înseamnă același lucru
const gemeni = (k, e, a, b) => [
  { k, e, x: 312, y: 100, m: 110 },
  { k: `${k}a`, w: a, box: true, bg: '#bfdbfe', m: 30, x: 190, y: 250 },
  { k: `${k}eq`, w: '=', m: 40, c: '#fff', x: 312, y: 250 },
  { k: `${k}b`, w: b, box: true, bg: '#bfdbfe', m: 30, x: 434, y: 250 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem cuvintele gemene: cuvinte diferite care înseamnă aproape același lucru.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvinte gemene? Seamănă între ele?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu se scriu la fel, dar spun același lucru. Uite: copilul este vesel. Putem spune și: copilul este bucuros.', s: { obiecte: gemeni('v', '😄', 'vesel', 'bucuros') } },
  { c: 'B', poza: 'arata', t: 'Încă o pereche: a merge repede înseamnă a merge iute.', s: { obiecte: gemeni('r', '🐇', 'repede', 'iute') } },
  { c: 'B', poza: 'arata', t: 'Aceste cuvinte se numesc sinonime. Le folosim ca să nu repetăm mereu același cuvânt.' },
  { c: 'B', q: { text: 'Ce înseamnă la fel cu „frumos”?', rostit: 'Ce cuvânt înseamnă la fel cu frumos?', var: ['urât', 'minunat', 'mic'], corect: 'minunat', bine: 'Bravo! Frumos și minunat sunt sinonime.', rau: 'Frumos și minunat spun aproape același lucru. Urât este opusul.' }, s: { obiecte: [{ k: 'fl', e: '🌺', x: 312, y: 130, m: 130 }] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Atunci casă și locuință sunt gemene!', s: { obiecte: gemeni('c', '🏡', 'casă', 'locuință') } },
  { c: 'B', q: { text: 'Ce înseamnă la fel cu „a vorbi”?', rostit: 'Ce cuvânt înseamnă la fel cu a vorbi?', var: ['a tăcea', 'a dormi', 'a spune'], corect: 'a spune', bine: 'Corect! A vorbi și a spune sunt sinonime.', rau: 'A vorbi înseamnă a spune ceva. A tăcea este opusul.' }, s: { obiecte: [{ k: 'vb', e: '🗣️', x: 312, y: 130, m: 130 }] } },
  { c: 'B', q: { text: 'Ce înseamnă la fel cu „isteț”?', rostit: 'Ce cuvânt înseamnă la fel cu isteț?', var: ['deștept', 'leneș', 'înalt'], corect: 'deștept', bine: 'Perfect! Isteț și deștept sunt sinonime.', rau: 'Un copil isteț este un copil deștept.' }, s: { obiecte: [{ k: 'is', e: '🦊', x: 312, y: 130, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Atenție! Sinonimele nu sunt opuse. Opusul lui vesel este trist, nu bucuros.', s: { obiecte: [{ k: 'o1', e: '😄', x: 200, y: 120, m: 100 }, { k: 'o2', e: '😢', x: 424, y: 120, m: 100 }, { k: 'o1w', w: 'vesel', box: true, m: 30, x: 200, y: 250 }, { k: 'o2w', w: 'trist', box: true, bg: '#fecaca', m: 30, x: 424, y: 250 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce sunt sinonimele.', s: { obiecte: [], card: { titlu: '⭐ Sinonimele', randuri: ['Cuvinte diferite, cu sens asemănător.', 'vesel = bucuros, repede = iute.', 'Ne ajută să nu repetăm același cuvânt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (cuv, corect, alte) => ({ q: `La fel cu „${cuv}”?`, rostit: `Ce cuvânt înseamnă la fel cu ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care spune același lucru, nu opusul.' });
  return [
    e('mare', 'uriaș', ['mic', 'rotund']),
    e('a privi', 'a se uita', ['a fugi', 'a asculta']),
    e('drum', 'cale', ['pom', 'casă']),
    e('a începe', 'a porni', ['a termina', 'a dormi']),
    e('harnic', 'muncitor', ['leneș', 'vesel']),
    e('a striga', 'a țipa', ['a șopti', 'a desena']),
  ];
}
