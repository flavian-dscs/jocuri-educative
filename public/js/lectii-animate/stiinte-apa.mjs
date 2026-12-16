// Explorarea mediului, clasa a II-a: Apa și stările ei. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'stiinte-apa', titlu: 'Apa și stările ei', icon: '💧', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: '2-explorare-apa-2', joc: '/games/quiz-arena/', programa: ['1-matematica-topire-solidificare', '1-matematica-evaporare-condensare'] };
export const CAPITOLE = ['Pornim', 'Trei stări', 'Ploaia', 'Regula'];

const APA = { k: 'apa', e: '💧', l: 'apă', x: 312, y: 110, m: 96 };
const GHEATA = { k: 'gheata', e: '🧊', l: 'gheață', x: 120, y: 110, m: 96 };
const VAPORI = { k: 'vapori', e: '☁️', l: 'vapori', x: 504, y: 110, m: 96 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Labo. Azi facem un experiment cu cel mai important lucru de pe Pământ: apa!' },
  { c: 'C', poza: 'gandeste', t: 'Apa? Dar apa e doar... apă!' },
  { c: 'B', poza: 'arata', t: 'Ei bine, apa poate avea trei forme, numite stări. Acum e lichidă: curge și ia forma vasului.', s: { obiecte: [APA] } },
  { c: 'B', poza: 'arata', t: 'Dacă o punem la congelator, se răcește și îngheață. Devine gheață, adică apă în stare solidă.', s: { obiecte: [APA, GHEATA] } },
  { c: 'B', poza: 'arata', t: 'Iar dacă o încălzim până fierbe, apa se transformă în vapori. Asta este starea gazoasă.', s: { obiecte: [APA, GHEATA, VAPORI] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Deci apa are trei stări: solidă, lichidă și gazoasă.', s: { creta: ['solidă · lichidă · gazoasă'], cretaY: 250 } },
  { c: 'B', q: { text: 'În ce stare este gheața?', var: ['solidă', 'lichidă', 'gazoasă'], corect: 'solidă', bine: 'Corect! Gheața este apă în stare solidă.', rau: 'Gheața e tare și nu curge: este apă în stare solidă.' }, s: { obiecte: cu([APA, GHEATA, VAPORI], 'gheata', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când gheața stă la căldură, se topește și devine din nou apă lichidă.', s: { creta: [], obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 70, m: 70 }, { ...GHEATA, x: 170, y: 160 }, { k: 'sageata', w: '→', x: 312, y: 160, m: 60 }, { ...APA, x: 454, y: 160 }] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu un țurțure la soare?', var: ['se topește', 'îngheață', 'fierbe'], corect: 'se topește', bine: 'Exact! Țurțurele se topește și curge apă.', rau: 'La căldură, gheața se topește.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci și zăpada care se topește primăvara devine tot apă!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Exact! Iar apa din bălți se încălzește la soare, se ridică în aer ca vapori și formează norii.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 90, y: 70, m: 70 }, { ...APA, x: 150, y: 300, l: 'baltă' }, { k: 'sus', w: '↑', x: 230, y: 200, m: 60 }, { ...VAPORI, x: 330, y: 80, l: 'nor' }] } },
  { c: 'B', poza: 'arata', t: 'Când norii se răcesc, picăturile se adună și cad înapoi pe pământ ca ploaie. Iarna, când e foarte frig, cad ca zăpadă.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 90, y: 70, m: 70 }, { ...APA, x: 150, y: 300, l: 'baltă' }, { k: 'sus', w: '↑', x: 230, y: 200, m: 60 }, { ...VAPORI, x: 330, y: 80, l: 'nor' }, { k: 'ploaie', e: '🌧️', x: 470, y: 200, m: 80, l: 'ploaie' }, { k: 'zapada', e: '❄️', x: 560, y: 300, m: 60, l: 'zăpadă' }] } },
  { c: 'B', q: { text: 'Ce cade din nori iarna, când e foarte frig?', var: ['zăpada', 'vaporii', 'nisipul'], corect: 'zăpada', bine: 'Bravo! Iarna, apa din nori cade ca zăpadă.', rau: 'Când e foarte frig, din nori cade zăpada.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: apa are trei stări, și trece mereu dintr-una în alta.', s: { obiecte: [], card: { titlu: '⭐ Apa are trei stări', randuri: ['Solidă: gheață, zăpadă', 'Lichidă: apă, ploaie', 'Gazoasă: vapori'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Gândește-te: e tare, curge sau plutește în aer?') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Apa din pahar este în stare...', 'lichidă', ['solidă', 'gazoasă']),
    e('Aburul de la ceainic este în stare...', 'gazoasă', ['solidă', 'lichidă']),
    e('Zăpada este apă în stare...', 'solidă', ['lichidă', 'gazoasă']),
    e('Ce face apa la congelator?', 'îngheață', ['fierbe', 'se topește'], 'La rece, apa îngheață.'),
    e('Când fierbe, apa se transformă în...', 'vapori', ['gheață', 'nisip'], 'La fierbere apar aburii, adică vaporii.'),
    e('Ploaia cade din...', 'nori', ['copaci', 'munți'], 'Picăturile se adună în nori.'),
    e('Gheața la căldură...', 'se topește', ['îngheață', 'crește'], 'La căldură, gheața se face apă.'),
  ];
}
