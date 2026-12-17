// Matematică și explorarea mediului, clasa pregătitoare: Anotimpurile (denumire, ordonare, diferențierea două câte două). Profesor: Cifo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cp-anotimpuri', titlu: 'Cele patru anotimpuri', icon: '🍂', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-anotimpurile'] };
export const CAPITOLE = ['Pornim', 'Anotimpurile', 'În ordine', 'Comparăm', 'Regula'];

const ANOT = rand([['a1', '🌸', 'primăvara'], ['a2', '☀️', 'vara'], ['a3', '🍂', 'toamna'], ['a4', '⛄', 'iarna']], 130, { m: 84 });
const ascuns = (k) => cu(ANOT, k, { e: '❓', l: '?' });
const unul = (e) => [{ k: 'd', e, x: 312, y: 150, m: 120 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi călătorim prin cele patru anotimpuri ale anului.' },
  { c: 'C', poza: 'bucuros', t: 'Primăvara, vara, toamna și iarna!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Primăvara înfloresc pomii. Vara e cald și mergem la mare. Toamna cad frunzele. Iarna ninge.', s: { obiecte: ANOT } },
  { c: 'B', q: { text: '⛄ Copiii fac un om de zăpadă. Ce anotimp este?', rostit: 'Copiii fac un om de zăpadă. Ce anotimp este?', var: ['iarna', 'vara', 'primăvara'], corect: 'iarna', bine: 'Bravo! Iarna ninge și facem oameni de zăpadă.', rau: 'Zăpada vine iarna.' }, s: { obiecte: unul('⛄') } },
  { c: 'B', q: { text: '🍎🍇 Culegem mere și struguri, iar frunzele se îngălbenesc. Ce anotimp este?', rostit: 'Culegem mere și struguri, iar frunzele se îngălbenesc. Ce anotimp este?', var: ['toamna', 'primăvara', 'vara'], corect: 'toamna', bine: 'Corect! Toamna culegem fructele și cad frunzele.', rau: 'Frunzele galbene și strugurii sunt semne de toamnă.' }, s: { obiecte: unul('🍁') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Anotimpurile vin mereu în aceeași ordine: după primăvară vine vara, după vară toamna, după toamnă iarna, apoi iar primăvara.', s: { obiecte: ANOT, creta: ['primăvara → vara →', 'toamna → iarna'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ce anotimp vine după vară?', var: ['toamna', 'iarna', 'primăvara'], corect: 'toamna', bine: 'Bravo! După vară vine toamna.', rau: 'Primăvara, vara, toamna: după vară vine toamna.' }, s: { obiecte: ascuns('a3'), creta: [] } },
  { c: 'B', q: { text: 'Ce anotimp vine după iarnă?', var: ['primăvara', 'toamna', 'vara'], corect: 'primăvara', bine: 'Corect! După iarnă vine iar primăvara.', rau: 'Anul se rotește: după iarnă vine iar primăvara.' }, s: { obiecte: ascuns('a1') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să comparăm două anotimpuri. Vara e cald, zilele sunt lungi și purtăm haine subțiri. Iarna e frig, zilele sunt scurte și purtăm haine groase.', s: { obiecte: [
    { k: 'v', e: '☀️', l: 'vara', x: 190, y: 110, m: 80 }, { k: 'v2', e: '🩳👕', x: 190, y: 260, m: 56 },
    { k: 'i', e: '❄️', l: 'iarna', x: 434, y: 110, m: 80 }, { k: 'i2', e: '🧥🧣', x: 434, y: 260, m: 56 }] } },
  { c: 'B', q: { text: 'Ce haine purtăm iarna?', var: ['🧥 haine groase', '🩳 haine subțiri', '👙 costum de baie'], corect: '🧥 haine groase', bine: 'Bravo! Iarna ne îmbrăcăm gros.', rau: 'Iarna e frig: purtăm haine groase.' } },
  { c: 'B', q: { text: '🌸 Primăvara pomii înfloresc. Ce se întâmplă toamna?', rostit: 'Primăvara pomii înfloresc. Ce se întâmplă toamna?', var: ['frunzele cad', 'pomii înfloresc', 'ne scăldăm în mare'], corect: 'frunzele cad', bine: 'Corect! Toamna frunzele se îngălbenesc și cad.', rau: 'Toamna frunzele se îngălbenesc și cad din pomi.' }, s: { obiecte: [{ k: 'p', e: '🌸', l: 'primăvara', x: 190, y: 130, m: 90 }, { k: 't', e: '🍂', l: 'toamna', x: 434, y: 130, m: 90 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: anul are patru anotimpuri, care vin mereu în aceeași ordine.', s: { obiecte: [], card: { titlu: '⭐ Anotimpurile', randuri: ['🌸 primăvara → ☀️ vara →', '🍂 toamna → ⛄ iarna', 'Apoi iar primăvara!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Primăvara, vara, toamna, iarna, apoi iar primăvara.' });
  return [
    e('🌷 Înfloresc ghioceii și lalelele. Ce anotimp este?', 'Înfloresc ghioceii și lalelele. Ce anotimp este?', 'primăvara', ['toamna', 'iarna']),
    e('🏖️ Ne scăldăm în mare. Ce anotimp este?', 'Ne scăldăm în mare. Ce anotimp este?', 'vara', ['iarna', 'toamna']),
    e('Ce anotimp vine după toamnă?', null, 'iarna', ['vara', 'primăvara']),
    e('Ce anotimp vine înainte de vară?', null, 'primăvara', ['toamna', 'iarna']),
    e('🛷 Ne dăm cu sania. Ce anotimp este?', 'Ne dăm cu sania. Ce anotimp este?', 'iarna', ['vara', 'primăvara']),
    e('Câte anotimpuri are un an?', null, 4, [3, 12]),
  ];
}
