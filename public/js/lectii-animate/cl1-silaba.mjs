// Comunicare în limba română, clasa I: Silaba – despărțim cuvintele în silabe, prima și ultima silabă,
// construim cuvinte din silabe (jocul „fazan”). Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-silaba', titlu: 'Silaba: despărțim cuvintele în silabe', icon: '🧩', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/fazan/', programa: ['1-romana-silaba'] };
export const CAPITOLE = ['Pornim', 'Silabele', 'Prima și ultima', 'Construim cuvinte', 'Regula'];

// desenul cuvântului și silabele lui pe cartonașe (cele din „lumina” pulsează)
const cuvant = (k, e, silabe, lumina = []) => [
  { k, e, x: 312, y: 105, m: 110 },
  ...randCuv(silabe.map((s, i) => [`${k}s${i}`, s]), 250, { m: 34 }).map((o, i) => (lumina.includes(i) ? { ...o, bg: '#fde68a', lumina: true } : o)),
];
// un șir de cuvinte pentru fazan: desen sus, cuvântul despărțit în silabe dedesubt
const sir = (lista) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y: 120, m: 80 }, { k: `${k}w`, w, box: true, m: 24, x, y: 230 }];
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi despărțim cuvintele în silabe și construim cuvinte noi din silabe.' },
  { c: 'C', poza: 'gandeste', t: 'Silabele sunt bucățelele pe care le batem din palme?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Când spunem un cuvânt rar, gura se deschide la fiecare silabă. Ascultă: pă-pu-șă. Trei bucățele, trei silabe.', s: { obiecte: cuvant('papusa', '🪆', ['pă', 'pu', 'șă']) } },
  { c: 'B', poza: 'arata', t: 'Un truc: pune mâna sub bărbie și spune cuvântul rar. De câte ori coboară bărbia, atâtea silabe are cuvântul. Ba-na-nă: trei silabe!', s: { obiecte: cuvant('banana', '🍌', ['ba', 'na', 'nă']) } },
  { c: 'B', q: { text: '🌷 Câte silabe are cuvântul „lalea”?', rostit: 'Pune mâna sub bărbie și spune rar: lalea. Câte silabe are?', var: [1, 2, 3], corect: 2, bine: 'Bravo! La-lea: două silabe.', rau: 'Spune rar: la-lea. Bărbia coboară de două ori: două silabe.' }, s: { obiecte: [{ k: 'q1', e: '🌷', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: '🐘 Câte silabe are cuvântul „elefant”?', rostit: 'Spune rar: elefant. Câte silabe are?', var: [2, 3, 4], corect: 3, bine: 'Corect! E-le-fant: trei silabe.', rau: 'Spune rar: e-le-fant. Sunt trei silabe.' }, s: { obiecte: [{ k: 'q2', e: '🐘', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare cuvânt are o primă silabă și o ultimă silabă. La cuvântul ca-pră, prima silabă este ca, iar ultima este pră.', s: { obiecte: cuvant('capra', '🐐', ['ca', 'pră'], [0, 1]) } },
  { c: 'C', poza: 'gandeste', t: 'Și la pi-si-că? Prima este pi, iar ultima este că!', s: { obiecte: cuvant('pisica', '🐱', ['pi', 'si', 'că'], [0, 2]) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Iar silaba din mijloc este si.', s: { obiecte: cuvant('pisica', '🐱', ['pi', 'si', 'că'], [1]) } },
  { c: 'B', q: { text: '🌙 Care este prima silabă din cuvântul „lună”?', rostit: 'Care este prima silabă din cuvântul lună?', var: ['lu', 'nă', 'la'], corect: 'lu', bine: 'Corect! Lu-nă începe cu silaba lu.', rau: 'Spune rar: lu-nă. Prima silabă este lu.' }, s: { obiecte: [{ k: 'q3', e: '🌙', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: '🛞 Care este ultima silabă din cuvântul „roată”?', rostit: 'Care este ultima silabă din cuvântul roată?', var: ['roa', 'tă', 'ta'], corect: 'tă', bine: 'Bravo! Roa-tă se termină cu silaba tă.', rau: 'Spune rar: roa-tă. Ultima silabă este tă.' }, s: { obiecte: [{ k: 'q4', e: '🛞', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din silabe putem construi cuvinte. Lipim silaba ca de silaba să și obținem ca-să.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 312, y: 105, m: 110 }, { k: 'cs0', w: 'ca', box: true, m: 34, x: 230, y: 250 }, { k: 'cs1', w: 'să', box: true, m: 34, x: 394, y: 250 }, { k: 'csw', w: 'casă', box: true, bg: '#fde68a', m: 34, x: 312, y: 340 }] } },
  { c: 'B', poza: 'arata', t: 'Acum un joc: fazan! Ultima silabă a unui cuvânt devine prima silabă a cuvântului următor. Pi-si-că, că-mi-lă, lă-mâ-ie!', s: { obiecte: sir([['f1', '🐱', 'pi-si-că'], ['f2', '🐫', 'că-mi-lă'], ['f3', '🍋', 'lă-mâ-ie']]) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Lă-mâ-ie, ie-pu-re!', s: { obiecte: sir([['f2', '🐫', 'că-mi-lă'], ['f3', '🍋', 'lă-mâ-ie'], ['f4', '🐰', 'ie-pu-re']]) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Ie-pu-re începe cu ie, ultima silabă din lă-mâ-ie.' },
  { c: 'B', q: { text: 'Fazan! Ce cuvânt începe cu ultima silabă din „iepure”?', rostit: 'Fazan! Ce cuvânt începe cu ultima silabă din iepure?', var: ['rechin', 'urs', 'minge'], corect: 'rechin', bine: 'Perfect! Ie-pu-re se termină cu re, iar re-chin începe cu re.', rau: 'Ultima silabă din ie-pu-re este re. Re-chin începe cu re.' }, s: { obiecte: sir([['f4', '🐰', 'ie-pu-re'], ['f5', '❓', '?']]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim silabele unui cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Silaba', randuri: ['Spunem cuvântul rar: ba-na-nă.', 'De câte ori se deschide gura, atâtea silabe.', 'Lipim silabele și facem cuvinte: ca-să.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pune mâna sub bărbie și spune cuvântul rar, pe silabe.' });
  return [
    e('🍓 Câte silabe are cuvântul „căpșună”?', 'Câte silabe are cuvântul căpșună?', 3, [2, 4]),
    e('🐻 Câte silabe are cuvântul „urs”?', 'Câte silabe are cuvântul urs?', 1, [2, 3]),
    e('🦊 Care este prima silabă din „vulpe”?', 'Care este prima silabă din cuvântul vulpe?', 'vul', ['pe', 'vu']),
    e('🌳 Care este ultima silabă din „copac”?', 'Care este ultima silabă din cuvântul copac?', 'pac', ['co', 'ac']),
    e('Lipește silabele: ma-și-nă. Ce cuvânt obții?', null, 'mașină', ['mătură', 'mamă']),
    e('Fazan! Ce cuvânt începe cu ultima silabă din „pisică”?', 'Fazan! Ce cuvânt începe cu ultima silabă din pisică?', 'cățel', ['minge', 'soare']),
  ];
}
