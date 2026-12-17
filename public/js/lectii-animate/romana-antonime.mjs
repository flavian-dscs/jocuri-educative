// Limba română, clasa a II-a: Cuvinte cu sens opus (antonime). Profesor: Bipo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'romana-antonime', titlu: 'Cuvinte cu sens opus', icon: '📖', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: '2-romana-antonime', joc: '/games/academia-cuvintelor/', programa: ['2-romana-sens-opus'] };
export const CAPITOLE = ['Pornim', 'Antonimele', 'Încearcă tu', 'Regula'];

const ZI = rand([['zi', '☀️', 'zi'], ['noapte', '🌙', 'noapte']], 110, { m: 96 });
const MARE = rand([['mare', '🐘', 'mare'], ['mic', '🐭', 'mic']], 110, { m: 96 });
const CALD = rand([['cald', '🔥', 'cald'], ['rece', '❄️', 'rece']], 110, { m: 96 });
const SUS = rand([['sus', '🎈', 'sus'], ['jos', '⚓', 'jos']], 110, { m: 96 });
const VESEL = rand([['vesel', '😄', 'vesel'], ['trist', '😢', '?']], 110, { m: 96 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo, cartea care iubește cuvintele. Azi descoperim cuvintele cu sens opus.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvinte cu sens opus? Ce înseamnă asta?' },
  { c: 'B', poza: 'arata', t: 'Uite: ziua este lumină, iar noaptea este întuneric. Zi și noapte au sensuri opuse.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'La fel și aici: elefantul este mare, iar șoricelul este mic. Mare și mic sunt cuvinte cu sens opus.', s: { obiecte: MARE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvintele cu sens opus se numesc antonime. Ele spun lucruri contrare.', s: { obiecte: [], creta: ['zi — noapte', 'mare — mic'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care este opusul cuvântului „cald”?', rostit: 'Care este opusul cuvântului cald?', var: ['rece', 'fierbinte', 'călduț'], corect: 'rece', bine: 'Corect! Cald și rece sunt antonime.', rau: 'Fierbinte înseamnă tot cald. Opusul lui cald este rece.' }, s: { creta: [], obiecte: cu(CALD, 'rece', { l: '?' }) } },
  { c: 'B', poza: 'arata', t: 'Așa e: cald și rece. Focul e cald, zăpada e rece.', s: { obiecte: CALD } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Sus și jos sunt tot cuvinte cu sens opus!', s: { obiecte: SUS } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Balonul zboară sus, ancora stă jos.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {nume}. Găsește perechea potrivită.', s: { obiecte: VESEL } },
  { c: 'B', q: { text: 'Care este opusul cuvântului „vesel”?', rostit: 'Care este opusul cuvântului vesel?', var: ['trist', 'bucuros', 'zâmbitor'], corect: 'trist', bine: 'Bravo! Vesel și trist au sens opus.', rau: 'Bucuros și zâmbitor înseamnă tot vesel. Opusul este trist.' } },
  { c: 'B', q: { text: 'Care este opusul lui „a urca”?', rostit: 'Care este opusul lui a urca?', var: ['a coborî', 'a sări', 'a merge'], corect: 'a coborî', bine: 'Perfect! Urcăm scările, apoi le coborâm.', rau: 'Opusul lui a urca este a coborî.' }, s: { obiecte: rand([['urc', '⬆️', 'a urca'], ['cobor', '⬇️', '?']], 110, { m: 96 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: cuvintele cu sens opus spun lucruri contrare și se numesc antonime.', s: { obiecte: [], card: { titlu: '⭐ Cuvinte cu sens opus', randuri: ['Spun lucruri contrare.', 'zi — noapte, mare — mic', 'Se numesc antonime.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (cuvant, corect, alte) => ({ q: `Opusul lui „${cuvant}”`, rostit: `Care este opusul cuvântului ${cuvant}?`, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care spune exact contrariul.' });
  return [
    e('bun', 'rău', ['frumos', 'blând']),
    e('înalt', 'scund', ['mare', 'lung']),
    e('plin', 'gol', ['greu', 'mult']),
    e('repede', 'încet', ['iute', 'grăbit']),
    e('vechi', 'nou', ['bătrân', 'rupt']),
    e('a deschide', 'a închide', ['a intra', 'a trage']),
    e('a intra', 'a ieși', ['a veni', 'a pleca']),
  ];
}
