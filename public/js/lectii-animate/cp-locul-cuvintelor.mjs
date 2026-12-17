// Comunicare în limba română, clasa pregătitoare: Locul cuvintelor în propoziție (oral, 3-4 cuvinte). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-locul-cuvintelor', titlu: 'Fiecare cuvânt la locul lui', icon: '🧩', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-locul-cuvintelor'] };
export const CAPITOLE = ['Pornim', 'Primul, al doilea', 'Amestecate', 'Regula'];

// cartonașe pe un rând; `ordine` = pozițiile (1, 2, 3...) scrise sub ele; `lum` = cartonașul luminat
const rand = (cuv, { lum = -1, ordine = false, dupa = null } = {}) =>
  cuv.flatMap((w, i) => {
    const x = Math.round((624 * (i + 1)) / (cuv.length + 1));
    const k = dupa ? dupa[i] : w;
    return [{ k: `c-${k}`, w, box: true, m: 32, x, y: 200, lumina: i === lum }, ...(ordine ? [{ k: `n${i}`, w: String(i + 1), c: '#fde68a', m: 30, x, y: 270 }] : [])];
  });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi vedem că fiecare cuvânt din propoziție are locul lui.' },
  { c: 'C', poza: 'gandeste', t: 'Locul lui? Ca la noi, în bancă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ascultă: Ursul mănâncă miere. Primul cuvânt este ursul. Al doilea este mănâncă. Al treilea este miere.', s: { obiecte: [{ k: 'urs', e: '🐻🍯', x: 312, y: 80, m: 90 }, ...rand(['Ursul', 'mănâncă', 'miere.'], { ordine: true })] } },
  { c: 'B', q: { text: 'Care este al doilea cuvânt?', rostit: 'Ursul mănâncă miere. Care este al doilea cuvânt?', var: ['mănâncă', 'Ursul', 'miere'], corect: 'mănâncă', bine: 'Bravo! Ursul, apoi mănâncă: al doilea cuvânt.', rau: 'Primul este ursul, al doilea este mănâncă.' }, s: { obiecte: [{ k: 'urs', e: '🐻🍯', x: 312, y: 80, m: 90 }, ...rand(['Ursul', 'mănâncă', 'miere.'], { lum: 1 })] } },
  { c: 'B', q: { text: 'Care este ultimul cuvânt?', rostit: 'Fetița citește o carte. Care este ultimul cuvânt?', var: ['carte', 'Fetița', 'citește'], corect: 'carte', bine: 'Corect! Ultimul cuvânt este carte.', rau: 'Fetița citește o carte: ultimul cuvânt este carte.' }, s: { obiecte: [{ k: 'fe', e: '👧📖', x: 312, y: 80, m: 90 }, ...rand(['Fetița', 'citește', 'o', 'carte.'])] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă amestec cuvintele? În înoată apă peștele?', s: { obiecte: [{ k: 'pe', e: '🐟💧', x: 312, y: 80, m: 90 }, ...rand(['În', 'înoată', 'apă', 'peștele?'], { dupa: ['în', 'înoată', 'apă.', 'Peștele'] })] } },
  { c: 'B', poza: 'arata', t: 'Ha, ha! Nu se înțelege nimic. Punem fiecare cuvânt la locul lui: Peștele înoată în apă. Acum se înțelege!', s: { obiecte: [{ k: 'pe', e: '🐟💧', x: 312, y: 80, m: 90 }, ...rand(['Peștele', 'înoată', 'în', 'apă.'])] } },
  { c: 'B', q: { text: 'Care propoziție se înțelege?', var: ['Pisica stă pe canapea.', 'Pe stă pisica canapea.', 'Canapea pe pisica stă.'], corect: 'Pisica stă pe canapea.', bine: 'Perfect! Pisica stă pe canapea.', rau: 'Așa se înțelege: Pisica stă pe canapea.' }, s: { obiecte: [{ k: 'cin', e: '🐱🛋️', x: 312, y: 120, m: 110 }] } },
  { c: 'B', q: { text: 'Ce cuvânt vine primul? „pisica / bea / lapte”', rostit: 'Avem cuvintele: bea, lapte, pisica. Ce cuvânt punem primul?', var: ['Pisica', 'bea', 'lapte'], corect: 'Pisica', bine: 'Bravo! Pisica bea lapte.', rau: 'Spunem: Pisica bea lapte. Primul cuvânt este pisica.' }, s: { obiecte: [{ k: 'pis', e: '🐱🥛', x: 312, y: 80, m: 90 }, ...rand(['bea', 'lapte', 'pisica'])] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: în propoziție, cuvintele stau într-o anumită ordine, ca să ne înțelegem.', s: { obiecte: [], card: { titlu: '⭐ Locul cuvintelor', randuri: ['Fiecare cuvânt are locul lui.', 'Primul, al doilea, ultimul cuvânt.', 'Amestecate, nu se mai înțelege.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune propoziția cu voce tare și numără cuvintele pe degete.' });
  return [
    e('„Mama gătește supă.” Primul cuvânt?', 'Mama gătește supă. Care este primul cuvânt?', 'Mama', ['gătește', 'supă']),
    e('„Soarele răsare dimineața.” Al doilea?', 'Soarele răsare dimineața. Care este al doilea cuvânt?', 'răsare', ['Soarele', 'dimineața']),
    e('„Peștele înoată repede.” Ultimul?', 'Peștele înoată repede. Care este ultimul cuvânt?', 'repede', ['Peștele', 'înoată']),
    e('Care se înțelege?', 'Care propoziție se înțelege?', 'Copiii merg la școală.', ['La merg copiii școală.', 'Școală la copiii merg.']),
    e('Care se înțelege?', 'Care propoziție se înțelege?', 'Mingea este sub masă.', ['Sub este mingea masă.', 'Masă sub mingea este.']),
  ];
}
