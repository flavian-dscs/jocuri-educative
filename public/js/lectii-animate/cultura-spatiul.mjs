// Cultură generală („Știați că?”), clasa a II-a: Sistemul Solar. Profesor: Bufi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cultura-spatiul', titlu: 'Călătorie în Sistemul Solar', icon: '🪐', clasa: 2, materie: 'cultura', mascota: 'bufi', catalog: '2-cultura-spatiul', joc: '/games/quiz-arena/', programa: ['2-matematica-sistemul-solar'] };
export const CAPITOLE = ['Pornim', 'Soarele', 'Planetele', 'Regula'];

const SOARE = { k: 'soare', e: '☀️', l: 'Soarele', x: 70, y: 150, m: 120 };
const pl = (k, e, l, x, m = 54) => ({ k, e, l, x, y: 150, m });
const PLANETE = [SOARE, pl('mercur', '🌑', 'Mercur', 170, 34), pl('pamant', '🌍', 'Pământ', 250), pl('marte', '🔴', 'Marte', 330, 40), pl('jupiter', '🟠', 'Jupiter', 430, 80), pl('saturn', '🪐', 'Saturn', 550, 70)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Hai să zburăm împreună în spațiu!' },
  { c: 'C', poza: 'bucuros', t: 'Da! Îmi iau casca de astronaut!', s: { obiecte: [{ k: 'racheta', e: '🚀', x: 312, y: 150, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Știai că Soarele este o stea? Este cea mai apropiată stea de noi și ne dă lumină și căldură.', s: { obiecte: [{ ...SOARE, x: 312, m: 150 }] } },
  { c: 'B', q: { text: 'Ce este Soarele?', var: ['o stea', 'o planetă', 'un satelit'], corect: 'o stea', bine: 'Corect! Soarele este o stea.', rau: 'Soarele este o stea, cea mai apropiată de noi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În jurul Soarelui se învârt opt planete. Noi trăim pe planeta Pământ.', s: { obiecte: cu(PLANETE, 'pamant', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mercur este cel mai aproape de Soare. Marte se numește planeta roșie.', s: { obiecte: cu(PLANETE, ['mercur', 'marte'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jupiter este cea mai mare planetă, iar Saturn are inele frumoase în jurul lui.', s: { obiecte: cu(PLANETE, ['jupiter', 'saturn'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cea mai mare planetă?', var: ['Jupiter', 'Pământ', 'Mercur'], corect: 'Jupiter', bine: 'Bravo! Jupiter este uriaș.', rau: 'Cea mai mare planetă este Jupiter.' }, s: { obiecte: PLANETE } },
  { c: 'C', poza: 'gandeste', t: 'Și Luna? Ea ce este?' },
  { c: 'B', poza: 'arata', t: 'Luna este satelitul Pământului. Se învârte în jurul nostru. Și oamenii au pășit pe Lună!', s: { obiecte: [{ k: 'pamant', e: '🌍', l: 'Pământ', x: 230, y: 150, m: 110 }, { k: 'luna', e: '🌙', l: 'Luna', x: 430, y: 110, m: 70 }, { k: 'astronaut', e: '👨‍🚀', x: 430, y: 270, m: 70 }] } },
  { c: 'B', q: { text: 'Care planetă are inele?', var: ['Saturn', 'Marte', 'Pământ'], corect: 'Saturn', bine: 'Perfect! Saturn are inele.', rau: 'Saturn este planeta cu inele.' }, s: { obiecte: PLANETE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat în călătoria noastră!', s: { obiecte: [], card: { titlu: '⭐ Sistemul Solar', randuri: ['Soarele este o stea; 8 planete se învârt în jurul lui', 'Jupiter – cea mai mare; Saturn – are inele', 'Luna este satelitul Pământului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Soarele e o stea. 8 planete. Jupiter cea mai mare, Marte cea roșie, Luna satelitul Pământului.' });
  return [
    e('Câte planete are Sistemul Solar?', '8', ['5', '12']),
    e('Planeta roșie este...', 'Marte', ['Jupiter', 'Saturn']),
    e('Cea mai apropiată planetă de Soare este...', 'Mercur', ['Pământ', 'Saturn']),
    e('Luna este...', 'satelitul Pământului', ['o stea', 'o planetă']),
    e('Pe ce planetă trăim?', 'Pământ', ['Marte', 'Jupiter']),
    e('Soarele este...', 'o stea', ['o planetă', 'o cometă']),
  ];
}
