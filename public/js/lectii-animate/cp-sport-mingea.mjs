// Educație fizică, clasa pregătitoare: Mingea: prinderea la piept și pasarea. Profesor: Iepu.
import { coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-mingea', titlu: 'Mingea: prindem și pasăm', icon: '🏀', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['0-educatie-fizica-mingea-prindere-pasare'] };
export const CAPITOLE = ['Pornim', 'Prinderea', 'Pasarea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Mingea e prietena noastră la multe jocuri. Azi învățăm să o prindem și să o pasăm.', s: { obiecte: [{ k: 'd', e: '🏐', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prinderea la piept: întindem brațele spre minge, cu degetele desfăcute ca un coșuleț, apoi o aducem la piept.', s: { obiecte: coloanaCuv([['p1', '1. Privesc mingea'], ['p2', '2. Palmele ca un coșuleț'], ['p3', '3. O aduc la piept']], 100) } },
  { c: 'B', q: { text: 'Cum ținem palmele ca să prindem mingea?', var: ['ca un coșuleț', 'strânse în pumn', 'la spate'], corect: 'ca un coșuleț', bine: 'Corect! Mingea intră în coșuleț.', rau: 'Palmele le ținem desfăcute, ca un coșuleț.' } },
  { c: 'B', poza: 'arata', t: 'Ne uităm mereu la minge, până ajunge în mâinile noastre.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasarea: ținem mingea la piept și o împingem cu ambele mâini spre colegul nostru, nu prea tare.' },
  { c: 'C', poza: 'bucuros', t: 'Eu îi strig numele colegului înainte să pasez!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Așa știe că mingea vine spre el și e pregătit.' },
  { c: 'B', q: { text: 'Cum pasăm mingea colegului?', var: ['de la piept, nu prea tare', 'cât de tare putem', 'în cap'], corect: 'de la piept, nu prea tare', bine: 'Bravo! Ca s-o poată prinde.', rau: 'Pasăm de la piept, nu prea tare.' } },
  { c: 'B', q: { text: 'Unde ne uităm când vine mingea?', var: ['la minge', 'la tavan', 'în altă parte'], corect: 'la minge', bine: 'Corect!', rau: 'Ne uităm la minge până o prindem.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: privim mingea, o prindem cu palmele ca un coșuleț și o pasăm de la piept, cu grijă.', s: { obiecte: [], card: { titlu: '⭐ Mingea', randuri: ['Privesc mingea', 'Prind la piept', 'Pasez cu ambele mâini'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Prindem mingea cu palmele ca un coșuleț, o aducem la piept și o pasăm cu ambele mâini, nu prea tare.' });
  return [
    e('🏐 Mingea prinsă o aducem la...', 'Mingea prinsă unde o aducem?', 'piept', ['genunchi', 'urechi']),
    e('Pasăm cu...', null, 'ambele mâini', ['un deget', 'capul']),
    e('Înainte să pasăm, putem spune...', null, 'numele colegului', ['o ghicitoare', 'nimic, niciodată']),
    e('Mingea o pasăm...', null, 'nu prea tare', ['cât mai tare', 'în fereastră']),
    e('Degetele, când prindem, sunt...', null, 'desfăcute', ['strânse', 'în buzunar']),
  ];
}
