// Geografie, clasa a IV-a: Vegetația, animalele și solurile României. Vegetația așezată în etaje, de la câmpie la vârful
// munților (stepă și silvostepă, păduri de stejar, păduri de fag, păduri de conifere, pajiști alpine) și vegetația din
// Delta Dunării; animalele fiecărui etaj, ale Deltei și ale Mării Negre; solul – stratul afânat în care cresc plantele;
// cernoziomurile fertile din câmpii; ocrotirea naturii (parcuri naționale, Delta Dunării). Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-vegetatie-animale-soluri', titlu: 'Vegetația, animalele și solurile României', icon: '🌲', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-vegetatie-animale-soluri'] };
export const CAPITOLE = ['Pornim', 'Vegetația', 'Animalele', 'Solurile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', a = 'start') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="${a}">${t}</text>`;
// etajele de vegetație pe un munte, de jos în sus (desen 600 × 300)
const BENZI = [[30, 82, '#bef264', 'pajiști alpine', '#1f2937'], [82, 138, '#166534', 'păduri de conifere', '#ffffff'], [138, 194, '#15803d', 'păduri de fag', '#ffffff'], [194, 248, '#4ade80', 'păduri de stejar', '#1f2937'], [248, 300, '#fde68a', 'stepă și silvostepă (câmpie)', '#1f2937']];
const ETAJE = { k: 'etaje', img: svg(`<defs><clipPath id="m"><polygon points="0,300 0,40 70,30 600,300"/></clipPath></defs><rect width="600" height="300" fill="#bae6fd"/><g clip-path="url(#m)">${BENZI.map(([a, b, c]) => `<rect y="${a}" width="600" height="${b - a}" fill="${c}"/>`).join('')}</g>${BENZI.map(([a, b, , t, f]) => txt(12, (a + b) / 2 + 6, t, 15, f)).join('')}<text x="560" y="40" font-size="15" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="end">↑ tot mai sus, tot mai rece</text>`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const rand = (k, eticheta, emoji, nume, y, bg) => [et(k, eticheta, 140, y, bg, 16), ob(`${k}a`, emoji, nume, 430, y - 6, 34)];
const ANIMALE = [
  ...rand('r1', 'pajiști alpine', '🐐 🦅', 'capra neagră, acvila', 50, '#bef264'),
  ...rand('r2', 'păduri de conifere', '🐻 🦌', 'ursul, cerbul, râsul', 115, '#86efac'),
  ...rand('r3', 'păduri de fag', '🐺 🦊', 'lupul, vulpea', 180, '#86efac'),
  ...rand('r4', 'păduri de stejar', '🐗 🐿️', 'mistrețul, veverița, căprioara', 245, '#bbf7d0'),
  ...rand('r5', 'stepă (câmpie)', '🐇 🐦', 'iepurele, popândăul, prepelița', 310, '#fde68a'),
];
const DELTA = [ob('d1', '🦢', 'pelicani, lebede, egrete', 110, 140, 70), ob('d2', '🐟', 'crapul, știuca, somnul', 312, 140, 70), ob('d3', '🐬', 'delfinul, în Marea Neagră', 514, 140, 70), et('d4', 'Delta Dunării: stuf, papură, nuferi', 312, 280, '#99f6e4', 20)];
// floarea de colț: petale albe, pufoase, în formă de stea (desen 100 × 100)
const FLOARE = { k: 'o2', img: svg(`${Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="24" rx="9" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(${i * 45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="12" fill="#d9f99d" stroke="#65a30d" stroke-width="2"/>`, 100, 100), l: 'floarea de colț', x: 424, y: 150, m: 90 };
// solul, văzut în tăietură (desen 600 × 240)
const SOL = { k: 'sol', img: svg(`<rect width="600" height="40" fill="#bae6fd"/>${Array.from({ length: 30 }, (_, i) => `<line x1="${10 + i * 20}" y1="40" x2="${16 + i * 20}" y2="22" stroke="#16a34a" stroke-width="4"/>`).join('')}<rect y="40" width="600" height="90" fill="#3f2a14"/>${txt(300, 92, 'solul: strat afânat, cu humus', 18, '#fde68a', 'middle')}<rect y="130" width="600" height="110" fill="#9ca3af"/>${txt(300, 192, 'roca de dedesubt', 18, '#1f2937', 'middle')}`, 600, 240), x: 312, y: 170, m: 600, h: 240 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi pornim într-o drumeție de la câmpie până pe vârful muntelui și vedem cum se schimbă plantele și animalele pe drum.', s: { obiecte: [ob('a', '🌲', '', 200, 160, 110), ob('b', '🐻', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'La munte am văzut numai brazi, iar la bunici, la câmpie, numai lanuri. De ce?' },

  // Vegetația
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că, pe măsură ce urcăm, aerul e tot mai rece și plantele se schimbă. Vegetația e așezată în etaje, ca într-un bloc. Jos, la câmpie, e stepa, cu ierburi, iar mai sus, silvostepa, cu ierburi și pâlcuri de copaci.', s: { obiecte: [ETAJE] } },
  { c: 'B', poza: 'arata', t: 'Pe dealuri cresc păduri de stejar, iar mai sus, păduri de fag. Pe munți sunt păduri de conifere, cu brazi și molizi. Sus de tot, unde e prea frig pentru copaci, sunt pajiștile alpine.' },
  { c: 'B', q: { text: 'Ce vegetație crește cel mai sus pe munți?', var: ['pajiștile alpine', 'pădurile de stejar', 'stepa'], corect: 'pajiștile alpine', bine: 'Corect! Sus de tot e prea frig pentru copaci, așa că sunt pajiști.', rau: 'Stejarul și stepa sunt jos. Cel mai sus, unde e prea frig pentru copaci, sunt pajiștile alpine.' } },
  { c: 'B', q: { text: 'Ce copaci formează pădurile de conifere?', var: ['bradul și molidul', 'stejarul și teiul', 'salcia și plopul'], corect: 'bradul și molidul', bine: 'Bravo! Bradul și molidul au ace în loc de frunze și rămân verzi și iarna.', rau: 'Stejarul crește pe dealuri, iar salcia pe malul apelor. Coniferele de la munte sunt bradul și molidul.' } },

  // Animalele
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare etaj are animalele lui. Sus, capra neagră și acvila. În pădurile de conifere, ursul, cerbul și râsul. În pădurile de fag și de stejar, lupul, vulpea, mistrețul, căprioara și veverița. La câmpie, iepurele, popândăul și prepelița.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'În Delta Dunării cresc stuf, papură și nuferi. Aici trăiesc pelicani, lebede și multe alte păsări, iar în ape, pești ca crapul, știuca și somnul. În Marea Neagră trăiesc chiar și delfini.', s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Unde trăiește capra neagră?', var: ['sus, pe munți', 'în Delta Dunării', 'la câmpie'], corect: 'sus, pe munți', bine: 'Corect! Capra neagră sare printre stâncile de sus ale munților.', rau: 'Capra neagră trăiește sus, pe munți, printre stânci și pajiști alpine.' } },
  { c: 'B', q: { text: 'Ce pasăre mare trăiește în Delta Dunării?', var: ['pelicanul', 'acvila de munte', 'cocoșul de munte'], corect: 'pelicanul', bine: 'Bravo! Pelicanii pescuiesc în apele Deltei.', rau: 'Acvila și cocoșul de munte trăiesc la munte. În Deltă trăiesc pelicanii.' } },

  // Solurile
  { cap: 3, c: 'B', poza: 'arata', t: 'Plantele cresc în sol. Solul este stratul afânat de la suprafața pământului. Are în el humus, care se formează din resturile plantelor și ale animalelor și hrănește plantele.', s: { obiecte: [SOL] } },
  { c: 'B', poza: 'arata', t: 'Cele mai fertile soluri din România sunt cernoziomurile, negre și bogate în humus. Ele sunt în câmpii, în Câmpia Română, în Dobrogea și în Moldova. Acolo cresc cel mai bine grâul, porumbul și floarea-soarelui.', s: { obiecte: [ob('c1', '🌾', 'grâu', 140, 150, 70), ob('c2', '🌽', 'porumb', 312, 150, 70), ob('c3', '🌻', 'floarea-soarelui', 484, 150, 70), et('c4', 'cernoziom: sol negru, foarte fertil', 312, 280, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Ce sol este cel mai fertil în România?', var: ['cernoziomul', 'nisipul', 'piatra'], corect: 'cernoziomul', bine: 'Corect! Cernoziomul e negru și plin de humus.', rau: 'Pe nisip și pe piatră plantele cresc greu. Cel mai fertil sol e cernoziomul.' } },
  { c: 'B', poza: 'arata', t: 'Natura trebuie ocrotită. Delta Dunării și Munții Retezat sunt locuri ocrotite. Capra neagră și floarea de colț sunt ocrotite de lege: nu le vânăm și nu le culegem.', s: { obiecte: [ob('o1', '🐐', 'capra neagră', 200, 150, 80), FLOARE] } },
  { c: 'C', poza: 'bucuros', t: 'Atunci, la munte, fac doar poze florii de colț. Și nu las gunoaie în pădure!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte etajele naturii!', s: { obiecte: [], card: { titlu: '⭐ Vegetație, animale, soluri', randuri: ['De jos în sus: stepă, păduri de stejar, de fag, de conifere, pajiști alpine.', 'Animale: capra neagră sus, ursul în pădurile de conifere, iepurele la câmpie.', 'Delta Dunării: stuf, pelicani, pești. Marea Neagră: delfini.', 'Cernoziomul, în câmpii: cel mai fertil sol.', 'Ocrotim natura: parcuri naționale, specii ocrotite.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'De jos în sus: stepă, stejar, fag, conifere, pajiști alpine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde se află stepa?', null, 'la câmpie', ['sus, pe munți', 'în pădurea de brad']),
    e('Ce copac formează păduri între stejar și conifere?', null, 'fagul', ['bradul', 'salcia']),
    e('Unde trăiește ursul brun?', null, 'în pădurile de la munte', ['în stepă', 'în Marea Neagră']),
    e('Ce plantă acoperă mari suprafețe în Delta Dunării?', null, 'stuful', ['bradul', 'grâul']),
    e('Ce este solul?', null, 'stratul afânat de la suprafață', ['roca de dedesubt', 'apa subterană'], 'Solul e stratul afânat, cu humus, în care cresc plantele.'),
    e('Ce floare de munte este ocrotită de lege?', null, 'floarea de colț', ['păpădia', 'margareta']),
  ];
}
