// Matematică și explorarea mediului, clasa I: Organele corpului: plămânii (respirația), stomacul (digestia) și rinichii (curăță sângele). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-plamanii-stomacul', titlu: 'Plămânii, stomacul și rinichii', icon: '🫁', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-plamanii-stomacul-rinichii'] };
export const CAPITOLE = ['Pornim', 'Plămânii', 'Stomacul', 'Rinichii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 24, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cunoaștem încă trei organe: plămânii, stomacul și rinichii.' },
  { c: 'C', poza: 'gandeste', t: 'Când respir adânc, pieptul mi se umflă. De ce?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că aerul intră în plămâni! Avem doi plămâni, în piept, apărați de coaste.', s: { obiecte: [{ k: 'pl', e: '🫁', l: 'plămânii', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Când inspirăm, aerul curat intră pe nas și ajunge în plămâni. Corpul ia din el ce îi trebuie. Când expirăm, scoatem afară aerul folosit.', s: { obiecte: [{ k: 'pl', e: '🫁', x: 312, y: 150, m: 130 }, et('in', '⬇ inspirăm', 150, 300, '#bbf7d0'), et('ex', '⬆ expirăm', 474, 300, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Cu ce organe respirăm?', var: ['cu plămânii', 'cu stomacul', 'cu rinichii'], corect: 'cu plămânii', bine: 'Bravo! Respirăm cu plămânii, zi și noapte.', rau: 'Aerul intră în plămâni: cu ei respirăm.' } },
  { c: 'B', poza: 'arata', t: 'Plămânii iubesc aerul curat. Aerisim camera, ne jucăm afară, în parc, și stăm departe de fum.', s: { obiecte: rand([['a1', '🪟', 'aerisim'], ['a2', '🌳', 'în parc'], ['a3', '🚭', 'fără fum']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Unde găsim aer curat?', var: ['în parc', 'lângă un foc', 'în camera închisă'], corect: 'în parc', bine: 'Corect! În parc, printre copaci, aerul e curat.', rau: 'Fumul și camera neaerisită nu sunt bune. În parc aerul e curat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, stomacul. Întâi mestecăm bine mâncarea cu dinții. Apoi ea coboară prin gât până în stomac, în burtă.', s: { obiecte: rand([['d1', '🍎', 'mâncarea'], ['d2', '🦷', 'mestecăm'], ['d3', '⬇', 'înghițim']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În stomac, mâncarea este frământată și amestecată cu niște sucuri speciale. Apoi merge mai departe, în intestine, iar ce e bun din ea trece în sânge. Asta este digestia.', s: { obiecte: [et('g1', 'gura', 312, 70), et('g2', 'stomacul', 312, 170, '#fecdd3'), et('g3', 'intestinele', 312, 270), { k: 'sg1', w: '⬇', x: 312, y: 120, m: 30 }, { k: 'sg2', w: '⬇', x: 312, y: 220, m: 30 }], creta: ['digestia'], cretaY: 350 } },
  { c: 'B', q: { text: 'Unde ajunge mâncarea după ce o înghițim?', var: ['în stomac', 'în plămâni', 'în creier'], corect: 'în stomac', bine: 'Bravo! Mâncarea coboară în stomac.', rau: 'Mâncarea înghițită coboară în stomac.' } },
  { c: 'C', poza: 'bucuros', t: 'De aceea trebuie să mestec bine!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rinichii sunt doi, în partea de jos a spatelui. Au forma unor boabe de fasole.', s: { obiecte: [{ k: 'r1', e: '🫘', x: 250, y: 160, m: 110 }, { k: 'r2', e: '🫘', x: 374, y: 160, m: 110 }, et('re', 'rinichii', 312, 290)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Rinichii curăță sângele, ca un filtru. Din apă și din ce nu-i trebuie corpului, ei fac urina, pe care o eliminăm la toaletă.', s: { obiecte: [et('s1', '🩸 sânge', 120, 160, '#fecdd3'), { k: 'sa', w: '➜', x: 230, y: 160, m: 40 }, { k: 'r1', e: '🫘', x: 312, y: 160, m: 90, lumina: true }, { k: 'sb', w: '➜', x: 394, y: 160, m: 40 }, et('s2', 'sânge curat', 504, 160, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce fac rinichii?', var: ['curăță sângele', 'pompează sângele', 'fac hrana'], corect: 'curăță sângele', bine: 'Corect! Rinichii curăță sângele.', rau: 'Inima pompează sângele, iar rinichii îl curăță.' } },
  { c: 'B', poza: 'arata', t: 'Ca să lucreze ușor, rinichii au nevoie de apă. Bem apă de mai multe ori pe zi, mai ales când e cald.', s: { obiecte: [{ k: 'apa', e: '🚰', l: 'bem apă', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce bem ca să ne ajutăm rinichii?', var: ['apă', 'suc foarte dulce', 'nimic'], corect: 'apă', bine: 'Bravo! Apa ajută rinichii să curețe sângele.', rau: 'Rinichii au nevoie de apă curată.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: plămânii respiră, stomacul digeră hrana, iar rinichii curăță sângele.', s: { obiecte: [], card: { titlu: '⭐ Organele corpului', randuri: ['🫁 Plămânii: respirația.', 'Stomacul: digestia hranei.', 'Rinichii: curăță sângele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Plămânii respiră, stomacul digeră hrana, rinichii curăță sângele.' });
  return [
    e('Câți plămâni avem?', 2, [1, 4]),
    e('Ce organ frământă mâncarea?', 'stomacul', ['plămânul', 'rinichiul']),
    e('Unde se află stomacul?', 'în burtă', ['în cap', 'în picior']),
    e('Ce organe curăță sângele?', 'rinichii', ['plămânii', 'dinții']),
    e('Ce e bun pentru plămâni?', 'aerul curat', ['fumul', 'praful']),
    e('Ce facem cu mâncarea înainte să o înghițim?', 'o mestecăm bine', ['o înghițim întreagă', 'o aruncăm']),
  ];
}
