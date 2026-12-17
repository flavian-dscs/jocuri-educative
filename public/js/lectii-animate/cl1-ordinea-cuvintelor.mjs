// Comunicare în limba română, clasa I: Cuvântul și ordinea cuvintelor în propoziție. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-ordinea-cuvintelor', titlu: 'Cuvintele își caută locul', icon: '🧩', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-cuvantul', joc: '/games/academia-cuvintelor/', programa: ['1-romana-propozitia', '1-romana-cuvantul-sunete-inteles'] };
export const CAPITOLE = ['Pornim', 'În ordine', 'Încearcă tu', 'Regula'];

// cartonașe așezate după lățimea estimată a cuvintelor
const rand = (p, cuvinte, y = 200, bg = null) => {
  const m = 30, l = cuvinte.map((w) => w.length * m * 0.6 + 30), tot = l.reduce((a, b) => a + b, 0) + 16 * (cuvinte.length - 1);
  let x = 312 - tot / 2;
  return cuvinte.map((w, i) => { const o = { k: `${p}${i}`, w, box: true, m, bg, x: Math.round(x + l[i] / 2), y }; x += l[i] + 16; return o; });
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu cuvintele și le ajutăm să-și găsească locul în propoziție.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvintele au un loc al lor?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite ce s-a întâmplat: cuvintele s-au amestecat. Câinele mingea aleargă după. Nu are sens!', s: { obiecte: [{ k: 'c', e: '🐕', x: 220, y: 90, m: 90 }, { k: 'm', e: '⚽', x: 400, y: 100, m: 60 }, ...rand('a', ['câinele', 'mingea', 'aleargă', 'după'], 230, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'Le punem în ordine: Câinele aleargă după minge. Acum înțelegem tot!', s: { obiecte: [{ k: 'c', e: '🐕', x: 220, y: 90, m: 90 }, { k: 'm', e: '⚽', x: 400, y: 100, m: 60 }, ...rand('b', ['Câinele', 'aleargă', 'după', 'minge.'], 230, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Fiecare cuvânt înseamnă ceva. Când le punem în ordinea bună, formează o propoziție.' },
  { c: 'B', q: { text: 'Care propoziție are sens?', var: ['Pisica bea lapte.', 'Lapte pisica bea.', 'Pisica lapte.'], corect: 'Pisica bea lapte.', bine: 'Bravo! Pisica bea lapte.', rau: 'Cine? Pisica. Ce face? Bea lapte. Pisica bea lapte.' }, s: { obiecte: [{ k: 'p', e: '🐈', x: 250, y: 130, m: 110 }, { k: 'l', e: '🥛', x: 390, y: 140, m: 80 }] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Am un truc: întâi spun cine, apoi ce face!' },
  { c: 'B', q: { text: 'Ce cuvânt lipsește? Ana … o carte.', rostit: 'Ce cuvânt lipsește din propoziție? Ana, ceva, o carte.', var: ['citește', 'măr', 'repede'], corect: 'citește', bine: 'Corect! Ana citește o carte.', rau: 'Ana ce face cu o carte? O citește. Ana citește o carte.' }, s: { obiecte: [{ k: 'ana', e: '👧', x: 230, y: 110, m: 100 }, { k: 'cart', e: '📖', x: 400, y: 120, m: 80 }, ...rand('c', ['Ana', '…', 'o carte.'], 260)] } },
  { c: 'B', q: { text: 'Câte cuvinte are? Soarele răsare dimineața.', rostit: 'Câte cuvinte are propoziția: Soarele răsare dimineața?', var: [2, 3, 4], corect: 3, bine: 'Perfect! Soarele, răsare, dimineața: trei cuvinte.', rau: 'Le numărăm: soarele, răsare, dimineața. Sunt trei cuvinte.' }, s: { obiecte: [{ k: 's', e: '🌅', x: 312, y: 110, m: 110 }, ...rand('d', ['Soarele', 'răsare', 'dimineața.'], 260)] } },
  { c: 'B', poza: 'arata', t: 'Între cuvinte lăsăm mereu un spațiu, ca să nu se lipească unele de altele.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum facem o propoziție bună.', s: { obiecte: [], card: { titlu: '⭐ Cuvântul în propoziție', randuri: ['Fiecare cuvânt înseamnă ceva.', 'Punem cuvintele în ordine: cine, apoi ce face.', 'Între cuvinte lăsăm un spațiu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi cine, apoi ce face. Citește cu voce tare și vezi dacă are sens.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care are sens?', 'Care propoziție are sens?', 'Bunicul citește ziarul.', ['Ziarul de bunicul citește.', 'Bunicul ziarul.']),
    e('Câte cuvinte? Ploaia udă florile.', 'Câte cuvinte are propoziția: Ploaia udă florile?', 3, [2, 4]),
    e('Ce lipsește? Pasărea … în cuib.', 'Ce cuvânt lipsește? Pasărea, ceva, în cuib.', 'doarme', ['albastru', 'lapte']),
    e('Care are sens?', 'Care propoziție are sens?', 'Copiii se joacă afară.', ['Afară copiii joacă se.', 'Se copiii afară.']),
    e('Câte cuvinte? Ion are un cățel.', 'Câte cuvinte are propoziția: Ion are un cățel?', 4, [3, 5]),
    e('Ce lipsește? Peștele … în apă.', 'Ce cuvânt lipsește? Peștele, ceva, în apă.', 'înoată', ['zboară', 'doarme']),
  ];
}
