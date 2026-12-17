// Arte vizuale și abilități practice, clasa pregătitoare: Ce ne spune o imagine? Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-imaginea', titlu: 'Ce ne spune o imagine?', icon: '🖼️', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-ce-spune-imaginea'] };
export const CAPITOLE = ['Pornim', 'Citim imaginea', 'Povestim prin desen', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso, pensula cea veselă. Azi aflăm ce ne spune o imagine.' },
  { c: 'C', poza: 'gandeste', t: 'O imagine poate să vorbească?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu cu vorbe, ci cu desene și culori! Privește: un copil, o minge și un soare mare.', s: { obiecte: rand([['copil', '🧒'], ['minge', '⚽'], ['soare', '☀️']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când privim o imagine, ne întrebăm: cine este acolo, ce face, unde și când se petrece.', s: { obiecte: randCuv([['cine', 'Cine?'], ['ce', 'Ce face?'], ['unde', 'Unde?'], ['cand', 'Când?']], 150) } },
  { c: 'B', q: { text: 'Soarele strălucește pe cer. Când se petrece întâmplarea?', var: ['ziua', 'noaptea', 'seara târziu'], corect: 'ziua', bine: 'Corect! Soarele ne arată că e zi.', rau: 'Soarele strălucește ziua.' }, s: { obiecte: [{ k: 'd', e: '☀️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'În imagine e un copil cu mingea pe un teren. Ce face copilul?', var: ['se joacă', 'doarme', 'mănâncă'], corect: 'se joacă', bine: 'Bravo! Mingea ne spune că se joacă.', rau: 'Copilul cu mingea se joacă.' }, s: { obiecte: rand([['copil', '🧒'], ['minge', '⚽']], 150, { m: 100 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și noi putem povesti prin desen. Desenăm ce ni s-a întâmplat: o plimbare, o zi de naștere, o joacă.', s: { obiecte: rand([['tort', '🎂'], ['copac', '🌳'], ['balon', '🎈']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez ziua mea, cu tort și baloane!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Desenul tău spune o poveste fără niciun cuvânt.' },
  { c: 'B', q: { text: 'Ce desenăm ca să arătăm o zi de naștere?', var: ['un tort cu lumânări', 'o umbrelă', 'o lopată'], corect: 'un tort cu lumânări', bine: 'Bravo! Tortul cu lumânări ne spune că e o zi de naștere.', rau: 'La o zi de naștere avem tort cu lumânări.' }, s: { obiecte: [{ k: 'd', e: '🎂', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: o imagine spune o poveste. Privește atent și află cine, ce, unde și când.', s: { obiecte: [], card: { titlu: '⭐ Imaginea povestește', randuri: ['Cine este? Ce face?', 'Unde? Când?', 'Desenez o întâmplare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Privește imaginea și întreabă-te: cine este, ce face, unde și când.' });
  return [
    e('🌙⭐ Pe cer sunt luna și stelele. Când e?', 'Pe cer sunt luna și stelele. Când se petrece?', 'noaptea', ['ziua', 'la prânz']),
    e('⛄❄️ Copiii fac un om de zăpadă. Ce anotimp e?', 'Copiii fac un om de zăpadă. Ce anotimp este?', 'iarna', ['vara', 'primăvara']),
    e('🏖️ Copilul face castele de nisip. Unde este?', 'Copilul face castele de nisip. Unde este?', 'la mare', ['la școală', 'în pădure']),
    e('🍰🎈 Ce sărbătoare arată desenul?', 'Desenul are tort și baloane. Ce sărbătoare arată?', 'o zi de naștere', ['o zi de școală', 'o furtună']),
    e('Ca să povestim prin desen, desenăm...', null, 'ce s-a întâmplat', ['doar linii', 'nimic']),
  ];
}
