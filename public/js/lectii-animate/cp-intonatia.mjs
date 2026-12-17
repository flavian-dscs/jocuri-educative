// Comunicare în limba română, clasa pregătitoare: Spunem, întrebăm, ne bucurăm – același mesaj cu altă intonație (. ? !). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-intonatia', titlu: 'Spunem, întrebăm, ne bucurăm: intonația', icon: '❓', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-spunem-intrebam-ne-miram'] };
export const CAPITOLE = ['Pornim', 'Spunem', 'Întrebăm', 'Ne bucurăm', 'Regula'];

const SPUNEM = '. spunem';
const INTREBAM = '? întrebăm';
const BUCURAM = '! ne bucurăm';
const VAR = [SPUNEM, INTREBAM, BUCURAM];
const mesaj = (w, e, bg = '#fef9c3') => [{ k: 'e', e, x: 312, y: 110, m: 100 }, { k: 'w', w, box: true, m: 40, x: 312, y: 250, bg }];
const SEMNE = [
  { k: 's1', w: '.', box: true, m: 48, x: 180, y: 160, bg: '#fef9c3' },
  { k: 's2', w: '?', box: true, m: 48, x: 312, y: 160, bg: '#dbeafe' },
  { k: 's3', w: '!', box: true, m: 48, x: 444, y: 160, bg: '#bbf7d0' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descoperim ceva fermecat: aceleași cuvinte pot suna altfel, după cum le spunem.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică? Aceleași cuvinte?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă. Când doar spun ceva, vocea mea e liniștită și coboară la sfârșit: Plouă.', s: { obiecte: mesaj('Plouă.', '🌧️') } },
  { c: 'B', poza: 'arata', t: 'Când spunem ceva, la scris punem la sfârșit un punct.', s: { obiecte: mesaj('Plouă.', '🌧️'), creta: ['. = spunem'], cretaY: 340 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum întreb. Vocea mea urcă la sfârșit: Plouă?', s: { obiecte: mesaj('Plouă?', '🌧️', '#dbeafe'), creta: ['? = întrebăm'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Da, plouă! Am văzut pe geam.' },
  { c: 'B', poza: 'arata', t: 'Când întrebăm, la scris punem semnul întrebării.', s: { obiecte: SEMNE.filter((o) => o.k !== 's3'), creta: [] } },
  { cap: 3, c: 'B', poza: 'bucuros', t: 'Și acum mă bucur, cu putere în glas: Plouă! În sfârșit, florile au apă!', s: { obiecte: mesaj('Plouă!', '🌧️', '#bbf7d0'), creta: ['! = ne bucurăm'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Când ne bucurăm, ne mirăm sau strigăm, punem semnul exclamării. Iată toate trei semnele!', s: { obiecte: SEMNE, creta: [] } },
  { c: 'B', q: { text: 'Vine bunica?', rostit: 'Ascultă: Vine bunica? Ce facem?', var: VAR, corect: INTREBAM, bine: 'Bravo! Vocea urcă: întrebăm.', rau: 'Vine bunica? Vocea urcă, deci întrebăm.' }, s: { obiecte: mesaj('Vine bunica?', '👵', '#dbeafe') } },
  { c: 'B', q: { text: 'Am câștigat!', rostit: 'Ascultă: Am câștigat! Ce facem?', var: VAR, corect: BUCURAM, bine: 'Corect! Ne bucurăm.', rau: 'Am câștigat! Spunem cu bucurie.' }, s: { obiecte: mesaj('Am câștigat!', '🏆', '#bbf7d0') } },
  { c: 'B', q: { text: 'Pisica doarme.', rostit: 'Ascultă: Pisica doarme. Ce facem?', var: VAR, corect: SPUNEM, bine: 'Bravo! Doar spunem ceva, liniștit.', rau: 'Pisica doarme. Doar spunem, cu voce liniștită.' }, s: { obiecte: mesaj('Pisica doarme.', '🐱') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: același mesaj poate fi spus, întrebat sau strigat cu bucurie. Ascultă cum urcă și coboară vocea.', s: { obiecte: [], card: { titlu: '⭐ Intonația', randuri: ['.  spunem, liniștit', '?  întrebăm, vocea urcă', '!  ne bucurăm, ne mirăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect) => ({ q, rostit: `Ascultă: ${q} Ce facem?`, var: VAR, corect, ajutor: 'Punct: spunem. Semnul întrebării: întrebăm. Semnul exclamării: ne bucurăm.' });
  return [
    e('Unde e mingea?', INTREBAM),
    e('Ce frumos ninge!', BUCURAM),
    e('Eu am un frate.', SPUNEM),
    e('Mergem în parc?', INTREBAM),
    e('Ura, e ziua mea!', BUCURAM),
    e('Soarele strălucește.', SPUNEM),
  ];
}
