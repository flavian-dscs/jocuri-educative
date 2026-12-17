// Comunicare în limba română, clasa pregătitoare: Propoziția și cuvintele. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-propozitia', titlu: 'Propoziția și cuvintele', icon: '💬', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-propozitia-cuvinte'] };
export const CAPITOLE = ['Pornim', 'Cuvintele', 'Încearcă tu', 'Regula'];

// propoziția pe cartonașe (un cartonaș = un cuvânt), sub desen
const prop = (p, cuvinte, y = 290, alt = {}) => {
  const m = 28;
  const lat = cuvinte.map((w) => w.length * m * 0.62 + 26); // lățimea aproximativă a cartonașului
  const tot = lat.reduce((a, b) => a + b, 0) + 16 * (cuvinte.length - 1);
  let x = 312 - tot / 2;
  return cuvinte.map((w, i) => {
    const o = { k: `${p}${i}`, w, box: true, m, x: Math.round(x + lat[i] / 2), y, ...alt };
    x += lat[i] + 16;
    return o;
  });
};
const desen = (lista, y = 130) => lista.map(([k, e], i) => ({ k, e, x: Math.round((624 * (i + 1)) / (lista.length + 1)), y, m: 100 }));
const luminat = (lista) => lista.map((o) => ({ ...o, lumina: true }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo, cartea care iubește cuvintele. Azi aflăm din ce este făcută o propoziție.' },
  { c: 'C', poza: 'gandeste', t: 'O propoziție? Ce înseamnă asta?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când spunem ceva care are înțeles, spunem o propoziție. Ascultă: Ana are o pisică.', s: { obiecte: [...desen([['ana', '👧'], ['pis', '🐱']]), ...prop('a', ['Ana', 'are', 'o', 'pisică.'])] } },
  { c: 'B', poza: 'arata', t: 'Propoziția este făcută din cuvinte. Le numărăm, bătând din palme: Ana, are, o, pisică. Sunt patru cuvinte.', s: { obiecte: [...desen([['ana', '👧'], ['pis', '🐱']]), ...luminat(prop('a', ['Ana', 'are', 'o', 'pisică.']))] } },
  { c: 'B', q: { text: 'Câte cuvinte are propoziția?', rostit: 'Câte cuvinte are propoziția: Câinele latră.', var: [1, 2, 3], corect: 2, bine: 'Bravo! Câinele, latră: două cuvinte.', rau: 'Batem din palme la fiecare cuvânt: câinele, latră. Sunt două cuvinte.' }, s: { obiecte: [...desen([['cai', '🐶']]), ...prop('b', ['Câinele', 'latră.'])] } },
  { c: 'C', poza: 'bucuros', t: 'Și eu știu o propoziție: Soarele strălucește!', s: { obiecte: [...desen([['soa', '☀️']]), ...prop('c', ['Soarele', 'strălucește!'])] } },
  { c: 'B', poza: 'arata', t: 'Foarte frumos! Fiecare cuvânt are locul lui. Primul cuvânt este: soarele. Al doilea cuvânt este: strălucește.', s: { obiecte: [...desen([['soa', '☀️']]), ...prop('c', ['Soarele', 'strălucește!']).map((o, i) => ({ ...o, lumina: i === 0 }))] } },
  { c: 'B', q: { text: 'Care este primul cuvânt?', rostit: 'Care este primul cuvânt din propoziția: Bunica face plăcinte.', var: ['Bunica', 'face', 'plăcinte'], corect: 'Bunica', bine: 'Corect! Primul cuvânt este bunica.', rau: 'Spunem rar: bunica, face, plăcinte. Primul cuvânt este bunica.' }, s: { obiecte: [...desen([['bun', '👵'], ['pla', '🥧']]), ...prop('f', ['Bunica', 'face', 'plăcinte.'])] } },
  { cap: 2, c: 'B', q: { text: 'Câte cuvinte are propoziția?', rostit: 'Acum încercați voi. Câte cuvinte are propoziția: Mama citește o carte.', var: [3, 4, 5], corect: 4, bine: 'Perfect! Mama, citește, o, carte: patru cuvinte.', rau: 'Batem din palme: mama, citește, o, carte. Sunt patru cuvinte.' }, s: { obiecte: [...desen([['mam', '👩'], ['car', '📖']]), ...prop('d', ['Mama', 'citește', 'o', 'carte.'])] } },
  { c: 'B', q: { text: 'Ce cuvânt lipsește?', rostit: 'Iepurașul mănâncă un... ce? Alegeți cuvântul potrivit.', var: ['🥕', '🚗', '⚽'], corect: '🥕', bine: 'Da! Iepurașul mănâncă un morcov. Acum propoziția are înțeles.', rau: 'Iepurașul mănâncă un morcov. Așa propoziția are înțeles.' }, s: { obiecte: [...desen([['iep', '🐰']]), ...prop('e', ['Iepurașul', 'mănâncă', 'un', '…'])] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: propoziția spune ceva care are înțeles și este făcută din cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Propoziția', randuri: ['Spune ceva care are înțeles.', 'Este făcută din cuvinte.', 'Fiecare cuvânt are locul lui.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q: `Câte cuvinte? ${q}`, rostit, var: [corect, ...alte], corect, ajutor: 'Bate din palme la fiecare cuvânt și numără bătăile.' });
  return [
    e('🐦 Pasărea zboară.', 'Câte cuvinte are propoziția: Pasărea zboară.', 2, [1, 3]),
    e('🍎 Mărul este roșu.', 'Câte cuvinte are propoziția: Mărul este roșu.', 3, [2, 4]),
    e('🐟 Peștele înoată.', 'Câte cuvinte are propoziția: Peștele înoată.', 2, [3, 4]),
    e('👦 Tudor are o minge.', 'Câte cuvinte are propoziția: Tudor are o minge.', 4, [3, 5]),
    e('🌧️ Plouă.', 'Câte cuvinte are propoziția: Plouă.', 1, [2, 3]),
    e('🐱 Pisica bea lapte.', 'Câte cuvinte are propoziția: Pisica bea lapte.', 3, [2, 4]),
  ];
}
