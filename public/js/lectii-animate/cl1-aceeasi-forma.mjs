// Comunicare în limba română, clasa I: Cuvinte cu aceeași formă și înțelesuri diferite (fără terminologie):
// broască, toc, lac, cheie, liliac, corn. Propoziția ne arată ce înțeles are cuvântul. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-aceeasi-forma', titlu: 'Același cuvânt, înțelesuri diferite', icon: '🔑', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-aceeasi-forma'] };
export const CAPITOLE = ['Pornim', 'Două înțelesuri', 'Propoziția ne ajută', 'Încearcă tu', 'Regula'];

// cuvântul sus, iar dedesubt cele două lucruri pe care le numește
const doua = (cuv, [e1, l1], [e2, l2], lumina = null) => [
  { k: 'cuv', w: cuv, box: true, bg: '#fde68a', m: 40, x: 312, y: 60 },
  { k: 'st', e: e1, l: l1, x: 170, y: 210, m: 110, lumina: lumina === 0 },
  { k: 'dr', e: e2, l: l2, x: 454, y: 210, m: 110, lumina: lumina === 1 },
];
const prop = (w) => ({ k: 'prop', w, box: true, m: 26, x: 312, y: 360 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți arăt cuvinte fermecate: se scriu la fel, dar numesc lucruri diferite.' },
  { c: 'C', poza: 'gandeste', t: 'Cum poate un cuvânt să însemne două lucruri?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite cuvântul broască. Poate fi broasca din baltă, care face oac. Dar poate fi și broasca ușii, în care răsucim cheia.', s: { obiecte: doua('broască', ['🐸', 'animalul'], ['🚪', 'broasca ușii']) } },
  { c: 'B', poza: 'arata', t: 'Cuvântul toc. Tocul pantofului este partea de jos, de la călcâi. Dar tocul este și un instrument vechi de scris, cu peniță.', s: { obiecte: doua('toc', ['👠', 'al pantofului'], ['🖋️', 'de scris']) } },
  { c: 'B', poza: 'arata', t: 'Cuvântul lac. Lacul este o apă mare, înconjurată de uscat. Dar lacul de unghii este vopseaua cu care mama își colorează unghiile.', s: { obiecte: doua('lac', ['🏞️', 'lacul cu apă'], ['💅', 'lacul de unghii']) } },
  { c: 'B', poza: 'arata', t: 'Și cuvântul cheie. Cu o cheie deschidem ușa. Dar la muzică, la începutul portativului, desenăm cheia sol.', s: { obiecte: doua('cheie', ['🔑', 'a ușii'], ['🎼', 'cheia sol']) } },
  { c: 'B', q: { text: 'Câte înțelesuri are cuvântul „lac”?', rostit: 'Câte înțelesuri are cuvântul lac?', var: ['două', 'unul', 'niciunul'], corect: 'două', bine: 'Bravo! Lacul cu apă și lacul de unghii.', rau: 'Lac are două înțelesuri: apa mare și lacul de unghii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum știm ce înțeles are cuvântul? Ne ajută propoziția. Citește: Broasca sare în baltă.', s: { obiecte: [...doua('broască', ['🐸', 'animalul'], ['🚪', 'broasca ușii'], 0), prop('Broasca sare în baltă.')] } },
  { c: 'C', poza: 'bucuros', t: 'Sare în baltă, deci e animalul! Broasca ușii nu sare!' },
  { c: 'B', q: { text: 'Tata a reparat broasca ușii. Care broască?', rostit: 'Tata a reparat broasca ușii. Despre ce broască este vorba?', var: ['broasca ușii', 'animalul'], corect: 'broasca ușii', bine: 'Corect! Tata a reparat încuietoarea ușii.', rau: 'Scrie broasca ușii, deci e încuietoarea, nu animalul.' }, s: { obiecte: [...doua('broască', ['🐸', 'animalul'], ['🚪', 'broasca ușii']), prop('Tata a reparat broasca ușii.')] } },
  { c: 'B', q: { text: 'Mi s-a rupt tocul de la sandală. Care toc?', rostit: 'Mi s-a rupt tocul de la sandală. Despre ce toc este vorba?', var: ['al pantofului', 'de scris'], corect: 'al pantofului', bine: 'Bravo! Sandala e o încălțăminte, deci e tocul pantofului.', rau: 'Sandala e o încălțăminte, deci e tocul de la pantof.' }, s: { obiecte: [...doua('toc', ['👠', 'al pantofului'], ['🖋️', 'de scris']), prop('Mi s-a rupt tocul de la sandală.')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Încă două cuvinte fermecate. Liliacul este un animal care zboară noaptea, dar și o floare mov care miroase frumos primăvara.', s: { obiecte: doua('liliac', ['🦇', 'animalul'], ['🪻', 'floarea']) } },
  { c: 'B', poza: 'arata', t: 'Cornul crește pe capul cerbului. Dar cornul este și un fel de pâine dulce, cu ciocolată sau cu gem.', s: { obiecte: doua('corn', ['🦌', 'al cerbului'], ['🥐', 'de mâncat']) } },
  { c: 'B', q: { text: 'Am mâncat un corn cu gem. Care corn?', rostit: 'Am mâncat un corn cu gem. Despre ce corn este vorba?', var: ['de mâncat', 'al cerbului'], corect: 'de mâncat', bine: 'Perfect! L-am mâncat, deci e cornul de la brutărie.', rau: 'Cornul cu gem se mănâncă. Cornul cerbului nu!' } },
  { c: 'B', q: { text: 'Am înotat în lac. Care lac?', rostit: 'Am înotat în lac. Despre ce lac este vorba?', var: ['lacul cu apă', 'lacul de unghii'], corect: 'lacul cu apă', bine: 'Bravo! Înotăm în apa lacului.', rau: 'Înotăm în apă, deci e lacul cu apă.' }, s: { obiecte: [...doua('lac', ['🏞️', 'lacul cu apă'], ['💅', 'lacul de unghii']), prop('Am înotat în lac.')] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: unele cuvinte se scriu la fel, dar au înțelesuri diferite. Propoziția ne arată care este înțelesul.', s: { obiecte: [], card: { titlu: '⭐ Același cuvânt', randuri: ['broască: animalul · broasca ușii', 'toc: al pantofului · de scris', 'lac: apa · lacul de unghii; cheie: a ușii · cheia sol'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citește toată propoziția: ea îți arată ce înțeles are cuvântul.' });
  return [
    e('Broasca a sărit în iaz. Care broască?', 'Broasca a sărit în iaz. Despre ce broască este vorba?', 'animalul', ['broasca ușii']),
    e('Am pierdut cheia de la casă. Care cheie?', 'Am pierdut cheia de la casă. Despre ce cheie este vorba?', 'a ușii', ['cheia sol']),
    e('Mama își dă cu lac pe unghii. Care lac?', 'Mama își dă cu lac pe unghii. Despre ce lac este vorba?', 'lacul de unghii', ['lacul cu apă']),
    e('Liliacul a înflorit în grădină. Care liliac?', 'Liliacul a înflorit în grădină. Despre ce liliac este vorba?', 'floarea', ['animalul']),
    e('Bunica a cumpărat cornuri calde de la brutărie. Care corn?', 'Bunica a cumpărat cornuri calde de la brutărie. Despre ce corn este vorba?', 'de mâncat', ['al cerbului']),
    e('Câte înțelesuri are „toc” în lecție?', 'Câte înțelesuri are cuvântul toc în lecția noastră?', 'două', ['unul', 'cinci']),
  ];
}
