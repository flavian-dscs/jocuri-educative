// Matematică și explorarea mediului, clasa I: Soarele, sursă de căldură și lumină; ziua și noaptea, umbra, reguli de protecție. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-soarele', titlu: 'Soarele: sursă de căldură și lumină', icon: '☀️', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-soarele'] };
export const CAPITOLE = ['Pornim', 'Lumina', 'Căldura', 'Cu grijă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 24, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce Soarele este atât de important: el ne dă lumină și căldură.' },
  { c: 'C', poza: 'gandeste', t: 'Soarele pare mic pe cer, ca o minge. De ce?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pare mic pentru că este foarte, foarte departe. De fapt, Soarele este o stea uriașă, mult mai mare decât Pământul.', s: { obiecte: [{ k: 'sol', e: '☀️', l: 'Soarele', x: 220, y: 170, m: 200 }, { k: 'pam', e: '🌍', l: 'Pământul', x: 500, y: 200, m: 40 }] } },
  { c: 'B', poza: 'arata', t: 'Pământul se învârte ca un titirez. Partea noastră de Pământ, când e cu fața spre Soare, are zi. Când e întoarsă, are noapte.', s: { obiecte: [{ k: 'sol', e: '☀️', x: 120, y: 170, m: 120 }, { k: 'pam', e: '🌍', x: 380, y: 170, m: 130 }, { k: 'rot', w: '↻', x: 380, y: 170, m: 170, c: '#fef9c3' }, et('zi', '☀️ zi', 250, 320), et('no', '🌙 noapte', 520, 320, '#c7d2fe')] } },
  { c: 'B', q: { text: 'Când este zi la noi?', var: ['când ne luminează Soarele', 'când apare Luna', 'când plouă'], corect: 'când ne luminează Soarele', bine: 'Bravo! Ziua, partea noastră de Pământ stă spre Soare.', rau: 'E zi când partea noastră de Pământ e luminată de Soare.' } },
  { c: 'B', poza: 'arata', t: 'Când un lucru oprește lumina Soarelui, în spatele lui se face umbră. Vara, copacul ne face o umbră răcoroasă.', s: { obiecte: [{ k: 'sol', e: '☀️', x: 110, y: 90, m: 90 }, { k: 'cop', e: '🌳', x: 330, y: 170, m: 150 }, et('umb', 'umbra', 480, 300, '#cbd5e1')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele ne dă și căldură. El încălzește aerul, apa din lacuri și pământul. Vara, Soarele stă mai mult pe cer și e cald.', s: { obiecte: rand([['c1', '💨', 'aerul'], ['c2', '🌊', 'apa'], ['c3', '🟫', 'pământul']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Un experiment: punem la soare un tricou negru și unul alb. După o oră, cel negru e mai cald. Culorile închise se încălzesc mai tare.', s: { obiecte: [{ k: 't1', e: '👕', l: 'alb', x: 200, y: 160, m: 110 }, { k: 't2', w: 'TRICOU', box: true, bg: '#1f2937', c: '#ffffff', m: 26, l: 'negru', x: 424, y: 160 }] } },
  { c: 'B', q: { text: 'Ce tricou se încălzește mai tare la soare?', var: ['cel negru', 'cel alb'], corect: 'cel negru', bine: 'Corect! Culorile închise se încălzesc mai tare.', rau: 'Tricoul negru se încălzește mai tare decât cel alb.' } },
  { c: 'B', poza: 'arata', t: 'Fără lumina și căldura Soarelui, plantele n-ar crește. O plantă ținută la întuneric se îngălbenește și se ofilește.', s: { obiecte: rand([['p1', '🌱', 'la lumină'], ['p2', '🥀', 'la întuneric']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'De ce au nevoie plantele de la Soare?', var: ['de lumină', 'de zăpadă', 'de vânt'], corect: 'de lumină', bine: 'Bravo! Plantele cresc la lumină.', rau: 'Plantele au nevoie de lumina Soarelui ca să crească.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Soarele are o lumină foarte puternică. Nu ne uităm niciodată direct la el, nici măcar cu ochelari de soare. Ne poate răni ochii.', s: { obiecte: [{ k: 'sol', e: '☀️', x: 220, y: 160, m: 120 }, { k: 'och', e: '👀', x: 424, y: 160, m: 80, tai: true }] } },
  { c: 'B', q: { text: 'Putem privi direct la Soare?', var: ['nu, niciodată', 'da, puțin', 'da, cu ochelari'], corect: 'nu, niciodată', bine: 'Corect! Ochii noștri trebuie protejați.', rau: 'Nu privim niciodată direct la Soare, nici cu ochelari.' } },
  { c: 'B', poza: 'arata', t: 'Vara, la prânz, soarele arde puternic. Purtăm pălărie, ne dăm cu cremă de protecție, bem apă și stăm la umbră.', s: { obiecte: rand([['v1', '👒', 'pălărie'], ['v2', '🧴', 'cremă'], ['v3', '🚰', 'apă'], ['v4', '🌳', 'umbră']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce purtăm pe cap vara, la soare?', var: ['o pălărie', 'o căciulă de lână', 'nimic'], corect: 'o pălărie', bine: 'Bravo! Pălăria ne apără capul de soare.', rau: 'Vara purtăm pălărie sau șapcă, să nu ne ardă soarele.' } },
  { c: 'C', poza: 'bucuros', t: 'Vara îmi pun pălăria și mă joc la umbră!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Soarele ne dă lumină și căldură, dar ne ferim de razele lui prea puternice.', s: { obiecte: [], card: { titlu: '⭐ Soarele', randuri: ['O stea uriașă, foarte departe.', 'Ne dă lumină și căldură.', 'Nu privim direct la Soare!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Soarele este o stea care ne dă lumină și căldură. Nu ne uităm direct la el.' });
  return [
    e('Ce ne dă Soarele?', 'lumină și căldură', ['ploaie și zăpadă', 'doar vânt']),
    e('Ce este Soarele?', 'o stea', ['o planetă', 'un nor']),
    e('De ce pare Soarele mic?', 'e foarte departe', ['e foarte mic', 'e acoperit']),
    e('Ce se face în spatele unui copac, la soare?', 'umbră', ['curcubeu', 'ploaie']),
    e('Ce facem vara la prânz?', 'stăm la umbră', ['privim Soarele', 'nu bem apă']),
    e('Ce se întâmplă cu o plantă ținută la întuneric?', 'se îngălbenește', ['crește mai frumos', 'face fructe']),
  ];
}
