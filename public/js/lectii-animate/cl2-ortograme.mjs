// Comunicare în limba română, clasa a II-a: Scrierea corectă: sa / s-a, sau / s-au. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-ortograme', titlu: 'Sa sau s-a? Sau sau s-au?', icon: '✍️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: '2-romana-ortograme-2', joc: '/games/academia-cuvintelor/', programa: ['2-romana-sa-s-a-sau-s-au'] };
export const CAPITOLE = ['Pornim', 'sa și s-a', 'sau și s-au', 'Regula'];

const doua = (a, b, ca, cb) => [
  { k: 'a', w: a, box: true, bg: ca, m: 54, x: 180, y: 90 },
  { k: 'b', w: b, box: true, bg: cb, m: 54, x: 444, y: 90 },
];
const prop = (w, y = 230, alt = {}) => ({ k: `p${y}`, w, box: true, m: 28, x: 312, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți arăt doi frați care se aud la fel, dar se scriu diferit.' },
  { c: 'C', poza: 'gandeste', t: 'Se aud la fel? Atunci cum știu pe care să-l scriu?', s: { obiecte: doua('sa', 's-a', '#bfdbfe', '#fde68a') } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel fără liniuță înseamnă a lui sau a ei. Ana și-a luat geanta sa, adică geanta ei.', s: { obiecte: [...doua('sa', 's-a', '#bfdbfe', '#fde68a'), prop('Ana și-a luat geanta sa.', 230, { bg: '#bfdbfe' })] } },
  { c: 'B', poza: 'arata', t: 'Cel cu liniuță arată ceva ce s-a întâmplat. Pisica s-a ascuns sub pat. Truc: îl putem înlocui cu s-au, la mai mulți: pisicile s-au ascuns.', s: { obiecte: [...doua('sa', 's-a', '#bfdbfe', '#fde68a'), prop('Pisica s-a ascuns.', 210, { bg: '#fde68a' }), prop('Pisicile s-au ascuns.', 280)] } },
  { c: 'B', q: { text: 'Copilul … trezit devreme.', rostit: 'Cum scriem: copilul, ceva, trezit devreme? Cu liniuță sau fără?', var: ['s-a', 'sa'], corect: 's-a', bine: 'Bravo! Copilul s-a trezit: este ceva ce s-a întâmplat.', rau: 'Putem spune: copiii s-au trezit. Deci scriem cu liniuță.' }, s: { obiecte: [...doua('sa', 's-a', '#bfdbfe', '#fde68a'), prop('Copilul … trezit devreme.')] } },
  { c: 'B', q: { text: 'Mihai își iubește sora … .', rostit: 'Cum scriem: Mihai își iubește sora, ceva? Cu liniuță sau fără?', var: ['s-a', 'sa'], corect: 'sa', bine: 'Corect! Sora sa înseamnă sora lui.', rau: 'Sora sa înseamnă sora lui. Se scrie fără liniuță.' }, s: { obiecte: [...doua('sa', 's-a', '#bfdbfe', '#fde68a'), prop('Mihai își iubește sora … .')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Încă o pereche de frați: sau și s-au. Fără liniuță înseamnă ori: vrei mere sau pere?', s: { obiecte: [...doua('sau', 's-au', '#bbf7d0', '#fecaca'), prop('Vrei mere sau pere?', 230, { bg: '#bbf7d0' })] } },
  { c: 'B', poza: 'arata', t: 'Cu liniuță arată ceva ce s-a întâmplat cu mai mulți: copiii s-au jucat. Putem spune și: copilul s-a jucat.', s: { obiecte: [...doua('sau', 's-au', '#bbf7d0', '#fecaca'), prop('Copiii s-au jucat.', 230, { bg: '#fecaca' })] } },
  { c: 'B', q: { text: 'Mergem la mare … la munte?', rostit: 'Cum scriem: mergem la mare, ceva, la munte? Cu liniuță sau fără?', var: ['sau', 's-au'], corect: 'sau', bine: 'Perfect! Aici înseamnă ori: la mare ori la munte.', rau: 'Putem spune: la mare ori la munte. Se scrie fără liniuță.' }, s: { obiecte: [...doua('sau', 's-au', '#bbf7d0', '#fecaca'), prop('Mergem la mare … la munte?')] } },
  { c: 'B', q: { text: 'Florile … deschis.', rostit: 'Cum scriem: florile, ceva, deschis? Cu liniuță sau fără?', var: ['sau', 's-au'], corect: 's-au', bine: 'Bravo! Florile s-au deschis; floarea s-a deschis.', rau: 'Putem spune: floarea s-a deschis. Deci scriem cu liniuță: s-au.' }, s: { obiecte: [...doua('sau', 's-au', '#bbf7d0', '#fecaca'), prop('Florile … deschis.')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru frații care se aud la fel.', s: { obiecte: [], card: { titlu: '⭐ Scriem corect', randuri: ['sa = a lui, a ei. s-a = ceva s-a întâmplat.', 'sau = ori. s-au = s-a întâmplat cu mai mulți.', 'Încearcă să înlocuiești: s-a ↔ s-au.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'sa = a lui/a ei; sau = ori; s-a și s-au = ceva s-a întâmplat.' });
  return [
    e('Bunica … dus la piață.', 'Bunica, ceva, dus la piață. Cum scriem?', 's-a', ['sa']),
    e('Vrei lapte … ceai?', 'Vrei lapte, ceva, ceai? Cum scriem?', 'sau', ['s-au']),
    e('Păsările … întors.', 'Păsările, ceva, întors. Cum scriem?', 's-au', ['sau']),
    e('Ioana și-a adus cartea … .', 'Ioana și-a adus cartea, ceva. Cum scriem?', 'sa', ['s-a']),
    e('Băieții … împrietenit.', 'Băieții, ceva, împrietenit. Cum scriem?', 's-au', ['sau']),
    e('Câinele … culcat.', 'Câinele, ceva, culcat. Cum scriem?', 's-a', ['sa']),
  ];
}
