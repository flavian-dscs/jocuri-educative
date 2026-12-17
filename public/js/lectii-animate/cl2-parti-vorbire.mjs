// Limba și literatura română, clasa a III-a (introducere în părțile de vorbire): Cuvinte care denumesc obiecte, însușiri și acțiuni. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-parti-vorbire', titlu: 'Obiecte, însușiri și acțiuni', icon: '🏷️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Trei familii', 'Încearcă tu', 'Regula'];

const CUL = { obiect: '#bfdbfe', insusire: '#fde68a', actiune: '#bbf7d0' };
const familii = (lumina) => [['obiect', 'Ce este?'], ['insusire', 'Cum este?'], ['actiune', 'Ce face?']].map(([k, w], i) => ({ k: `f${k}`, w, box: true, bg: CUL[k], m: 28, x: 130 + i * 182, y: 60, lumina: lumina === k }));
// propoziția, cu fiecare cuvânt colorat după familia lui
const prop = (p, cuvinte, y = 260) => {
  const m = 30, l = cuvinte.map(([w]) => w.length * m * 0.6 + 30), tot = l.reduce((a, b) => a + b, 0) + 16 * (cuvinte.length - 1);
  let x = 312 - tot / 2;
  return cuvinte.map(([w, f], i) => { const o = { k: `${p}${i}`, w, box: true, m, bg: f ? CUL[f] : null, x: Math.round(x + l[i] / 2), y }; x += l[i] + 16; return o; });
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți arăt că, în propoziție, cuvintele fac parte din familii diferite.' },
  { c: 'C', poza: 'gandeste', t: 'Familii de cuvinte? Ca familiile de oameni?', s: { obiecte: familii() } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cam așa! Prima familie: cuvintele care denumesc ființe și lucruri. Răspund la întrebarea ce este? sau cine este? Uite: mingea, pisica, copacul.', s: { obiecte: [...familii('obiect'), { k: 'a', e: '⚽', x: 160, y: 170, m: 80 }, { k: 'b', e: '🐈', x: 312, y: 170, m: 80 }, { k: 'c', e: '🌳', x: 464, y: 170, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'A doua familie: cuvintele care arată cum este ceva, adică însușirile. Mingea este roșie, pisica este pufoasă, copacul este înalt.', s: { obiecte: [...familii('insusire'), ...prop('i', [['roșie', 'insusire'], ['pufoasă', 'insusire'], ['înalt', 'insusire']], 190)] } },
  { c: 'B', poza: 'arata', t: 'A treia familie: cuvintele care arată ce face cineva, adică acțiunile. Pisica doarme, copilul aleargă, pasărea zboară.', s: { obiecte: [...familii('actiune'), ...prop('a', [['doarme', 'actiune'], ['aleargă', 'actiune'], ['zboară', 'actiune']], 190)] } },
  { c: 'B', poza: 'arata', t: 'Uite-le pe toate într-o propoziție: Pisica albă doarme. Pisica: ce este? Albă: cum este? Doarme: ce face?', s: { obiecte: [...familii(), ...prop('p', [['Pisica', 'obiect'], ['albă', 'insusire'], ['doarme.', 'actiune']])] } },
  { cap: 2, c: 'B', q: { text: 'Ce arată cuvântul „cântă”?', rostit: 'Ce arată cuvântul cântă?', var: ['ființă sau lucru', 'o însușire', 'o acțiune'], corect: 'o acțiune', bine: 'Bravo! Cântă ne spune ce face cineva: este o acțiune.', rau: 'Cântă răspunde la întrebarea ce face? Deci arată o acțiune.' }, s: { obiecte: [...familii(), { k: 'q', w: 'cântă', box: true, m: 40, x: 312, y: 200 }] } },
  { c: 'B', q: { text: 'Ce arată cuvântul „dulce”?', rostit: 'Ce arată cuvântul dulce?', var: ['ființă sau lucru', 'o însușire', 'o acțiune'], corect: 'o însușire', bine: 'Corect! Dulce ne spune cum este ceva: este o însușire.', rau: 'Dulce răspunde la întrebarea cum este? Deci arată o însușire.' }, s: { obiecte: [...familii(), { k: 'q', w: 'dulce', box: true, m: 40, x: 312, y: 200 }] } },
  { c: 'B', q: { text: 'Ce arată cuvântul „ghiozdan”?', rostit: 'Ce arată cuvântul ghiozdan?', var: ['ființă sau lucru', 'o însușire', 'o acțiune'], corect: 'ființă sau lucru', bine: 'Perfect! Ghiozdan denumește un lucru.', rau: 'Ghiozdan răspunde la întrebarea ce este? Deci denumește un obiect.' }, s: { obiecte: [...familii(), { k: 'q', w: 'ghiozdan', box: true, m: 40, x: 312, y: 200 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum fac și eu una: Cățelul mic latră!', s: { obiecte: [...familii(), ...prop('c', [['Cățelul', 'obiect'], ['mic', 'insusire'], ['latră!', 'actiune']])] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele trei familii de cuvinte și întrebările lor.', s: { obiecte: [], card: { titlu: '⭐ Trei familii de cuvinte', randuri: ['Ce este? Cine este? Ființe și lucruri: pisica, masa.', 'Cum este? Însușiri: albă, mare, dulce.', 'Ce face? Acțiuni: doarme, aleargă, cântă.'] } } },
  FINAL,
];

export function exercitii() {
  const V = ['ființă sau lucru', 'însușire', 'acțiune'];
  const e = (cuv, corect) => ({ q: `„${cuv}” arată…`, rostit: `Ce arată cuvântul ${cuv}?`, var: [corect, ...V.filter((v) => v !== corect)], corect, ajutor: 'Ce este? Cum este? Ce face?' });
  return [
    e('floare', 'ființă sau lucru'),
    e('înoată', 'acțiune'),
    e('verde', 'însușire'),
    e('profesor', 'ființă sau lucru'),
    e('scrie', 'acțiune'),
    e('rece', 'însușire'),
  ];
}
