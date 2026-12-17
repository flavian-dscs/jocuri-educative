// Comunicare în limba română, clasa I: Cuvinte cu sens asemănător (fără terminologie) – le găsim în
// propoziții citite, înlocuim un cuvânt fără să schimbăm înțelesul, evităm repetarea. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-sens-asemanator', titlu: 'Cuvinte cu înțeles asemănător', icon: '🤝', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-sens-asemanator'] };
export const CAPITOLE = ['Pornim', 'Înlocuim', 'Fără repetare', 'Încearcă tu', 'Regula'];

// un desen, o propoziție și (opțional) cuvântul care poate lua locul celui luminat
const prop = (k, e, w, inloc = null) => [
  { k: `${k}e`, e, x: 312, y: 85, m: 90 },
  { k: `${k}p`, w, box: true, m: 30, x: 312, y: 210 },
  ...(inloc ? [{ k: `${k}i`, w: inloc, box: true, bg: '#bbf7d0', m: 30, x: 312, y: 310, lumina: true }] : []),
];
const pereche = (k, a, b, y) => randCuv([[`${k}a`, a], [`${k}b`, b]], y, { m: 26 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Îți amintești de cuvintele care spun aproape la fel? Azi le căutăm în propoziții pe care le citești {singur}.' },
  { c: 'C', poza: 'bucuros', t: 'Știu! Fuge și aleargă. Mic și mititel!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bravo! Citește: Afară cade neaua. Cuvântul nea are un înțeles asemănător cu zăpadă. Putem spune: Afară cade zăpada.', s: { obiecte: prop('nea', '❄️', 'Afară cade neaua.', 'zăpada') } },
  { c: 'B', poza: 'arata', t: 'Încă una: Elevul citește o carte. În loc de elev putem spune școlar. Înțelesul rămâne același.', s: { obiecte: prop('el', '🧒📖', 'Elevul citește o carte.', 'școlarul') } },
  { c: 'B', q: { text: 'Fata privește pe fereastră. Ce cuvânt poate lua locul lui „privește”?', rostit: 'Fata privește pe fereastră. Ce cuvânt poate lua locul cuvântului privește?', var: ['se uită', 'doarme', 'aleargă'], corect: 'se uită', bine: 'Corect! Fata se uită pe fereastră. Înțelesul e același.', rau: 'Privește și se uită au înțeles asemănător: Fata se uită pe fereastră.' }, s: { obiecte: prop('pr', '👧🪟', 'Fata privește pe fereastră.') } },
  { c: 'B', q: { text: 'Furnica este harnică. Ce cuvânt spune aproape la fel?', rostit: 'Furnica este harnică. Ce cuvânt spune aproape la fel ca harnică?', var: ['silitoare', 'leneșă', 'mică'], corect: 'silitoare', bine: 'Bravo! Harnică și silitoare au înțeles asemănător.', rau: 'Harnică înseamnă că muncește mult, ca o furnică silitoare. Leneșă spune pe dos.' }, s: { obiecte: prop('fu', '🐜', 'Furnica este harnică.') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori le folosim ca să nu repetăm același cuvânt. Ascultă: Băiatul e curajos. Prietenul lui e tot curajos.', s: { obiecte: [{ k: 'p1', w: 'Băiatul e curajos.', box: true, m: 28, x: 312, y: 120 }, { k: 'p2', w: 'Prietenul lui e tot curajos.', box: true, m: 28, x: 312, y: 210, lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Sună de două ori la fel. Pot spune altfel?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Prietenul lui e tot viteaz. Curajos și viteaz au înțeles asemănător, iar textul sună mai frumos.', s: { obiecte: [{ k: 'p1', w: 'Băiatul e curajos.', box: true, m: 28, x: 312, y: 120 }, { k: 'p2', w: 'Prietenul lui e tot viteaz.', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 210, lumina: true }] } },
  { cap: 3, c: 'B', q: { text: 'Găsește perechea lui „drum”.', rostit: 'Ce cuvânt are înțeles asemănător cu drum?', var: ['cale', 'casă', 'deal'], corect: 'cale', bine: 'Corect! Drum și cale au înțeles asemănător.', rau: 'Drum și cale spun aproape la fel: pe unde mergem.' }, s: { obiecte: [{ k: 'dr', e: '🛤️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Mașina merge repede. Ce cuvânt poate lua locul lui „repede”?', rostit: 'Mașina merge repede. Ce cuvânt poate lua locul cuvântului repede?', var: ['iute', 'încet', 'târziu'], corect: 'iute', bine: 'Bravo! Mașina merge iute.', rau: 'Repede și iute au înțeles asemănător. Încet spune pe dos.' }, s: { obiecte: prop('ma', '🚗', 'Mașina merge repede.') } },
  { c: 'B', poza: 'arata', t: 'Uite câteva perechi de citit. Spune fiecare propoziție cu un cuvânt, apoi cu celălalt.', s: { obiecte: [...pereche('a', 'nea', 'zăpadă', 70), ...pereche('b', 'elev', 'școlar', 150), ...pereche('c', 'harnic', 'silitor', 230), ...pereche('d', 'curajos', 'viteaz', 310)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: unele cuvinte au înțeles asemănător. Putem pune unul în locul celuilalt, fără să se schimbe ce spune propoziția.', s: { obiecte: [], card: { titlu: '⭐ Înțeles asemănător', randuri: ['nea – zăpadă · elev – școlar', 'a privi – a se uita · drum – cale', 'harnic – silitor · curajos – viteaz'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care poate lua locul celui dat, fără să schimbe înțelesul.' });
  return [
    e('Ce spune aproape la fel ca „nea”?', 'Ce cuvânt spune aproape la fel ca nea?', 'zăpadă', ['ploaie', 'soare']),
    e('Ce spune aproape la fel ca „elev”?', 'Ce cuvânt spune aproape la fel ca elev?', 'școlar', ['profesor', 'părinte']),
    e('Ce spune aproape la fel ca „harnic”?', 'Ce cuvânt spune aproape la fel ca harnic?', 'silitor', ['leneș', 'înalt']),
    e('Ce spune aproape la fel ca „viteaz”?', 'Ce cuvânt spune aproape la fel ca viteaz?', 'curajos', ['fricos', 'vesel']),
    e('Bunicul privește cerul. În loc de „privește” spunem…', 'Bunicul privește cerul. În loc de privește putem spune…', 'se uită la', ['ascultă', 'mănâncă']),
    e('Ce spune aproape la fel ca „cale”?', 'Ce cuvânt spune aproape la fel ca cale?', 'drum', ['pod', 'apă']),
  ];
}
