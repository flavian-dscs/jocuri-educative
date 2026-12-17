// Matematică și explorarea mediului, clasa pregătitoare: Universul – Pământul, Soarele și Luna; recunoaștere în modele simple. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-pamant-soare-luna', titlu: 'Pământul, Soarele și Luna', icon: '🌍', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-pamantul-soarele-luna'] };
export const CAPITOLE = ['Pornim', 'Pământul', 'Soarele', 'Luna', 'Regula'];

const unul = (e, l, m = 140) => [{ k: 'd', e, l, x: 312, y: 160, m }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi privim spre cer și cunoaștem Pământul, Soarele și Luna.' },
  { c: 'C', poza: 'bucuros', t: 'Noaptea văd Luna pe cer!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Noi trăim pe Pământ. Pământul este rotund, ca o minge uriașă. Pe glob, albastrul arată apa, iar verdele și maroul, uscatul.', s: { obiecte: unul('🌍', 'Pământul') } },
  { c: 'B', q: { text: 'Ce formă are Pământul?', var: ['rotundă, ca o minge', 'pătrată, ca o cutie', 'ca un triunghi'], corect: 'rotundă, ca o minge', bine: 'Bravo! Pământul este rotund.', rau: 'Pământul este rotund, ca o minge uriașă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele este o stea foarte mare și fierbinte. Ne dă lumină și căldură. Fără el, plantele, animalele și oamenii n-ar putea trăi.', s: { obiecte: unul('☀️', 'Soarele') } },
  { c: 'B', poza: 'arata', t: 'Atenție: nu privim niciodată direct în Soare, pentru că ne poate răni ochii.', s: { obiecte: [{ k: 'd', e: '☀️', l: 'Soarele', x: 220, y: 160, m: 120 }, { k: 'o', e: '👀', x: 424, y: 160, m: 80, tai: true }] } },
  { c: 'B', q: { text: 'Ce ne dă Soarele?', var: ['lumină și căldură', 'zăpadă', 'ploaie'], corect: 'lumină și căldură', bine: 'Corect! Soarele ne dă lumină și căldură.', rau: 'Soarele ne luminează și ne încălzește.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Luna se învârte în jurul Pământului. O vedem mai ales noaptea. Uneori pare rotundă, alteori ca o seceră.', s: { obiecte: [{ k: 'l1', e: '🌕', l: 'lună plină', x: 200, y: 160, m: 100 }, { k: 'l2', e: '🌙', l: 'ca o seceră', x: 424, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Când vedem Luna mai ales?', var: ['noaptea', 'numai la prânz'], corect: 'noaptea', bine: 'Bravo! Noaptea Luna strălucește pe cer.', rau: 'Luna se vede cel mai bine noaptea.' } },
  { c: 'B', poza: 'arata', t: 'Uite un model: Soarele în mijloc. Pământul se învârte în jurul Soarelui, iar Luna se învârte în jurul Pământului.', s: { obiecte: [{ k: 's', e: '☀️', l: 'Soarele', x: 250, y: 180, m: 110 }, { k: 'p', e: '🌍', l: 'Pământul', x: 450, y: 180, m: 60 }, { k: 'l', e: '🌙', l: 'Luna', x: 520, y: 110, m: 34 }, { k: 'orb', w: '↻', x: 450, y: 180, m: 120, c: '#fef9c3' }] } },
  { c: 'B', q: { text: 'Ce se învârte în jurul Pământului?', var: ['Luna', 'Soarele'], corect: 'Luna', bine: 'Corect! Luna se învârte în jurul Pământului.', rau: 'Luna se învârte în jurul Pământului, iar Pământul în jurul Soarelui.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: trăim pe Pământ, Soarele ne dă lumină și căldură, iar Luna ne luminează noaptea.', s: { obiecte: [], card: { titlu: '⭐ Pământul, Soarele, Luna', randuri: ['🌍 Pământul: casa noastră, rotund', '☀️ Soarele: lumină și căldură', '🌙 Luna: se învârte în jurul Pământului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Trăim pe Pământ. Soarele e o stea fierbinte. Luna se învârte în jurul Pământului.' });
  return [
    e('Pe ce trăim noi?', 'pe Pământ', ['pe Lună', 'pe Soare']),
    e('Ce este Soarele?', 'o stea mare și fierbinte', ['o bucată de gheață', 'un nor']),
    e('🌙 Ce vedem noaptea pe cer?', 'Luna și stelele', ['curcubeul', 'Soarele de la prânz']),
    e('Pe glob, culoarea albastră arată:', 'apa', ['munții', 'pădurile']),
    e('Putem privi direct în Soare?', 'nu, ne rănește ochii', ['da, oricât']),
    e('Luna se învârte în jurul:', 'Pământului', ['unui nor', 'unui copac']),
  ];
}
