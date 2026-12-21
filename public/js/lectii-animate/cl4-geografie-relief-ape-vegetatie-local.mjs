// Geografie, clasa a IV-a: Orizontul local – relief, ape, vegetație. Formele de relief (munte, deal, câmpie, podiș,
// vale, depresiune); apele (izvor, pârâu, râu, lac, apele din pământ) și drumul unui râu de la izvor la vărsare;
// vegetația (pădure, pajiște, plante cultivate, plantele de lângă apă). Peisajul Văii Florilor este inventat; copilul e
// invitat să-și observe propriul orizont. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relief-ape-vegetatie-local', titlu: 'Orizontul local: relief, ape, vegetație', icon: '⛰️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relief-ape-vegetatie-local'] };
export const CAPITOLE = ['Pornim', 'Relieful', 'Apele', 'Vegetația', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// peisajul Văii Florilor, văzut din față (desen 600 × 300)
const copaci = [[420, 170], [450, 150], [480, 140], [510, 134], [540, 131], [570, 131], [455, 185], [500, 170], [545, 165]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#15803d"/>`).join('');
const PEISAJ = { k: 'peisaj', img: svg(`<rect width="600" height="300" fill="#bae6fd"/><polygon points="0,190 60,60 120,140 170,40 250,190" fill="#94a3b8"/><polygon points="60,60 73,86 47,86" fill="#ffffff"/><polygon points="170,40 185,68 155,68" fill="#ffffff"/><rect y="188" width="600" height="112" fill="#86efac"/><polygon points="0,195 245,195 265,300 0,300" fill="#facc15"/>${[215, 235, 255, 275].map((y) => `<line x1="0" y1="${y}" x2="${250 + (y - 195) / 5}" y2="${y}" stroke="#ca8a04" stroke-width="2"/>`).join('')}<path d="M330 300 Q 440 90 600 118 L600 300 Z" fill="#4ade80"/>${copaci}<polygon points="262,300 340,300 304,192 298,192" fill="#3b82f6"/>`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const ETIC = [
  et('munte', '⛰️ munți', 120, 50, '#e5e7eb', 18), et('deal', 'deal', 510, 105, '#bbf7d0', 18), et('vale', 'vale cu râu', 300, 205, '#bfdbfe', 18),
  et('campie', 'câmpie cu grâu', 110, 300, '#fef08a', 18), et('padure', 'pădure', 515, 200, '#86efac', 18), et('pajiste', 'pajiște', 395, 320, '#dcfce7', 18),
];
const FORME = [ob('f1', '🏔️', 'munte: înalt, cu vârfuri', 105, 110, 64), ob('f2', '⛰️', 'deal: mai jos, rotunjit', 312, 110, 64), ob('f3', '🌾', 'câmpie: joasă și netedă', 519, 110, 64), ob('f4', '🏞️', 'vale: pe aici curge apa', 200, 250, 64), ob('f5', '🟫', 'podiș: înalt, dar neted', 424, 250, 64)];
const APE = [ob('a1', '💧', 'izvorul', 80, 150, 56), { k: 's1', w: '➜', x: 158, y: 150, m: 28, c: '#bfdbfe' }, ob('a2', '🌊', 'pârâul', 236, 150, 56), { k: 's2', w: '➜', x: 314, y: 150, m: 28, c: '#bfdbfe' }, ob('a3', '🏞️', 'râul', 392, 150, 56), { k: 's3', w: '➜', x: 470, y: 150, m: 28, c: '#bfdbfe' }, ob('a4', '🌀', 'vărsarea', 548, 150, 56)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi ieșim din clasă cu ochii larg deschiși și observăm natura din jurul localității: formele pământului, apele și plantele.', s: { obiecte: [PEISAJ] } },
  { c: 'C', poza: 'gandeste', t: 'Dar fiecare copil locuiește în alt loc. La mine e câmpie, la verișoara mea sunt munți!' },
  { c: 'B', poza: 'arata', t: 'Așa este! Orizontul local e diferit pentru fiecare. Noi studiem azi Valea Florilor, o localitate inventată. Tu gândește-te mereu la locul tău.' },

  // Relieful
  { cap: 1, c: 'B', poza: 'arata', t: 'Formele pe care le are suprafața pământului alcătuiesc relieful. În Valea Florilor se văd munți în depărtare, un deal acoperit de pădure, o vale prin care curge râul și o câmpie cu grâu.', s: { obiecte: [PEISAJ, ...ETIC] } },
  { c: 'B', poza: 'arata', t: 'Munții sunt cei mai înalți, cu vârfuri și stânci. Dealurile sunt mai joase și rotunjite. Câmpiile sunt joase și netede. Podișurile sunt mai înalte, dar tot netede, iar văile sunt adâncituri pe unde curg apele.', s: { obiecte: FORME } },
  { c: 'B', q: { text: 'Care formă de relief este cea mai înaltă?', var: ['muntele', 'dealul', 'câmpia'], corect: 'muntele', bine: 'Corect! Munții sunt cei mai înalți, cu vârfuri și stânci.', rau: 'Câmpia e joasă, dealul e mai înalt, dar muntele e cel mai înalt dintre ele.' } },
  { c: 'B', q: { text: 'Cum se numește adâncitura prin care curge un râu?', var: ['vale', 'deal', 'podiș'], corect: 'vale', bine: 'Bravo! Râul curge printr-o vale.', rau: 'Dealul și podișul sunt înălțimi. Adâncitura prin care curge apa este valea.' } },

  // Apele
  { cap: 2, c: 'B', poza: 'arata', t: 'Apele orizontului local sunt izvoarele, pâraiele, râurile și lacurile. Râul pornește dintr-un izvor, adună pâraie și se varsă într-un râu mai mare, într-un lac sau în mare.', s: { obiecte: APE } },
  { c: 'B', poza: 'arata', t: 'Există și ape ascunse în pământ, numite ape subterane. Din ele scoatem apă cu fântânile. Unele lacuri sunt naturale, altele sunt făcute de oameni, ca iazurile.', s: { obiecte: [ob('f', '🪣', 'fântâna', 200, 150, 80), ob('l', '🏞️', 'lacul', 424, 150, 80)] } },
  { c: 'B', q: { text: 'Cum se numește locul de unde pornește un râu?', var: ['izvor', 'vărsare', 'lac'], corect: 'izvor', bine: 'Corect! Râul pornește de la izvor.', rau: 'Vărsarea e locul unde râul se termină. Râul pornește de la izvor.' }, s: { obiecte: cu(APE, 'a1', { lumina: true }) } },

  // Vegetația
  { cap: 3, c: 'B', poza: 'arata', t: 'Plantele care cresc într-un loc formează vegetația. Pe dealul nostru este o pădure, iar la poalele lui, o pajiște cu iarbă și flori. Pe câmpie, oamenii cultivă grâu și porumb.', s: { obiecte: cu([PEISAJ, ...ETIC], ['padure', 'pajiste', 'campie'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe malul apelor cresc sălcii și plopi, iar în bălți, stuf și papură. Fiecare plantă crește acolo unde îi priește.', s: { obiecte: [ob('v1', '🌳', 'sălcii, plopi', 200, 150, 80), ob('v2', '🌾', 'stuf, papură', 424, 150, 80)] } },
  { c: 'B', q: { text: 'Ce plante cresc de obicei pe malul unui râu?', var: ['sălcii', 'cactuși', 'palmieri'], corect: 'sălcii', bine: 'Bravo! Salcia iubește apa și crește pe maluri.', rau: 'Cactușii și palmierii nu cresc în natură la noi. Pe malul râurilor cresc sălcii și plopi.' } },
  { c: 'B', q: { text: 'Grâul de pe câmpie este o plantă:', var: ['cultivată de oameni', 'care crește singură în pădure', 'de apă'], corect: 'cultivată de oameni', bine: 'Corect! Grâul îl seamănă și îl recoltează oamenii.', rau: 'Grâul nu crește singur: oamenii îl seamănă pe câmp și îl recoltează vara.' } },
  { c: 'C', poza: 'bucuros', t: 'În jurul localității mele e câmpie, un râu cu sălcii pe mal și multe lanuri de porumb!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Privește orizontul tău și ține minte!', s: { obiecte: [], card: { titlu: '⭐ Natura orizontului local', randuri: ['Relieful: munți, dealuri, podișuri, câmpii, văi.', 'Apele: izvoare, pâraie, râuri, lacuri, ape subterane.', 'Râul pornește din izvor și se varsă în altă apă.', 'Vegetația: păduri, pajiști, culturi, plante de lângă ape.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Munții sunt cei mai înalți, câmpiile cele mai joase. Râul pornește din izvor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce formă de relief este joasă și netedă?', null, 'câmpia', ['muntele', 'dealul']),
    e('Dealul față de munte este:', null, 'mai jos', ['mai înalt', 'la fel de înalt']),
    e('Din ce scoatem apă subterană?', null, 'din fântână', ['din nor', 'din pădure'], 'Fântâna ajunge până la apele din pământ.'),
    e('Locul unde un râu se termină se numește:', null, 'vărsare', ['izvor', 'vale'], 'Râul se varsă într-un râu mai mare, într-un lac sau în mare.'),
    e('Ce formă de vegetație are mulți copaci?', null, 'pădurea', ['pajiștea', 'lanul de grâu'], 'Pădurea are mulți copaci; pajiștea are iarbă.'),
    e('Ce cuprinde relieful?', null, 'formele pământului', ['plantele', 'animalele'], 'Relieful înseamnă formele suprafeței pământului.'),
  ];
}
