// Comunicare în limba română, clasa pregătitoare: Povestim după imagini (Mai întâi, apoi, la sfârșit). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-povestim-imagini', titlu: 'Povestim după imagini', icon: '🖼️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-povestirea-dupa-imagini'] };
export const CAPITOLE = ['Pornim', 'Imaginile', 'Povestim', 'În ordine', 'Regula'];

const X = [130, 312, 494];
const cadru = (i, e, l, extra = {}) => ({ k: `c${i}`, e, l, x: X[i], y: 150, m: 96, ...extra });
const nr = (i, w) => ({ k: `n${i}`, w, box: true, m: 24, x: X[i], y: 290, bg: '#fef9c3' });
const OM = [cadru(0, '🌨️', 'ninge'), cadru(1, '⛄', 'omul de zăpadă'), cadru(2, '💧', 's-a topit')];
const CUV = [nr(0, 'Mai întâi'), nr(1, 'Apoi'), nr(2, 'La sfârșit')];
const SEM = [cadru(0, '🌰', 'sămânța'), cadru(1, '🌱', 'răsare'), cadru(2, '🌻', 'floarea')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi povestim după imagini. Imaginile ne spun o poveste, dacă le privim cu atenție.' },
  { c: 'C', poza: 'gandeste', t: 'Dar imaginile nu vorbesc. Cum ne spun o poveste?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Privim fiecare imagine și ne întrebăm: cine este acolo, ce face și unde. Uite prima imagine: afară ninge.', s: { obiecte: [OM[0]] } },
  { c: 'B', poza: 'arata', t: 'În a doua imagine, copiii au făcut un om de zăpadă. În a treia, a ieșit soarele și omul de zăpadă s-a topit.', s: { obiecte: OM } },
  { c: 'B', q: { text: 'Ce s-a întâmplat cu omul de zăpadă la sfârșit?', rostit: 'Ce s-a întâmplat cu omul de zăpadă la sfârșit?', var: ['s-a topit', 'a crescut', 'a plecat la școală'], corect: 's-a topit', bine: 'Bravo! A ieșit soarele și s-a topit.', rau: 'În ultima imagine e doar apă: omul de zăpadă s-a topit.' }, s: { obiecte: OM } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să povestim în ordine, folosim cuvinte ajutătoare: mai întâi, apoi, la sfârșit.', s: { obiecte: [...OM, ...CUV] } },
  { c: 'C', poza: 'bucuros', t: 'Mai întâi a nins. Apoi copiii au făcut un om de zăpadă. La sfârșit, soarele l-a topit!', s: { obiecte: [...OM, ...CUV].map((o) => ({ ...o, lumina: o.k.startsWith('n') })) } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai povestit totul, în ordine, cu propoziții întregi.', s: { obiecte: [...OM, ...CUV] } },
  { c: 'B', q: { text: 'Ce cuvinte folosim la începutul poveștii?', rostit: 'Ce cuvinte folosim la începutul poveștii?', var: ['Mai întâi', 'La sfârșit', 'Apoi'], corect: 'Mai întâi', bine: 'Corect! Începem cu: Mai întâi.', rau: 'Povestea începe cu: Mai întâi.' }, s: { obiecte: [...OM, ...CUV] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum altă poveste, dar imaginile s-au amestecat! Le punem în ordine: sămânța, apoi firul care răsare, apoi floarea.', s: { obiecte: [cadru(0, '🌻', 'floarea'), cadru(1, '🌰', 'sămânța'), cadru(2, '🌱', 'răsare')] } },
  { c: 'B', q: { text: 'Ce vine mai întâi?', rostit: 'Ce vine mai întâi?', var: ['🌻', '🌰', '🌱'], corect: '🌰', bine: 'Bravo! Mai întâi punem sămânța în pământ.', rau: 'Totul începe cu sămânța.' }, s: { obiecte: [cadru(0, '🌻', 'floarea'), cadru(1, '🌰', 'sămânța'), cadru(2, '🌱', 'răsare')] } },
  { c: 'B', q: { text: 'Ce vine la sfârșit?', rostit: 'Și ce vine la sfârșit?', var: ['🌱', '🌰', '🌻'], corect: '🌻', bine: 'Corect! La sfârșit, floarea s-a deschis.', rau: 'La sfârșit apare floarea.' }, s: { obiecte: SEM } },
  { c: 'B', poza: 'bucuros', t: 'Acum imaginile sunt în ordine: mai întâi sămânța, apoi răsare, la sfârșit floarea.', s: { obiecte: [...SEM, ...CUV] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: privim fiecare imagine, le punem în ordine și povestim cu mai întâi, apoi, la sfârșit.', s: { obiecte: [], card: { titlu: '⭐ Povestim după imagini', randuri: ['Privim: cine? ce face? unde?', 'Punem imaginile în ordine.', 'Mai întâi... Apoi... La sfârșit...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gândește-te ce se întâmplă mai întâi, apoi și la sfârșit.' });
  return [
    e('🥚 → 🐣 → 🐔 Ce vine mai întâi?', '🥚', ['🐔', '🐣']),
    e('🥚 → 🐣 → 🐔 Ce vine la sfârșit?', '🐔', ['🥚', '🐣']),
    e('🛏️ → 🪥 → 🎒 Copilul se trezește, se spală pe dinți, apoi...', 'pleacă la școală', ['se culcă', 'visează']),
    e('Ce cuvânt folosim la mijlocul poveștii?', 'Apoi', ['Mai întâi', 'La sfârșit']),
    e('🍎 → 🔪 → 🥧 Ce s-a făcut la sfârșit din mere?', 'o plăcintă', ['un copac', 'o minge']),
    e('Ce privim într-o imagine?', 'cine este și ce face', ['doar culoarea', 'nimic']),
  ];
}
