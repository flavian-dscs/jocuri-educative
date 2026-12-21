// Geografie, clasa a IV-a: Hărți ale orizontului local. Harta față de plan (cuprinde un loc mai mare, micșorat mult
// mai mult); elementele hărții: titlul, legenda cu semnele convenționale (puncte, linii, suprafețe colorate), scara și
// săgeata nordului; citim harta Văii Florilor (localitate inventată); scara: 1 cm pe hartă = 1 km în realitate.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-harta-semne-conventionale', titlu: 'Harta orizontului local: semne convenționale și scara', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-harta-semne-conventionale'] };
export const CAPITOLE = ['Pornim', 'Harta și elementele ei', 'Semnele convenționale', 'Scara', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

// harta Văii Florilor (desen 420 × 300)
const HARTA_SVG = svg(`<rect width="420" height="300" fill="#fefce8" stroke="#374151" stroke-width="4"/>
${txt(210, 24, 'Valea Florilor și împrejurimile', 16)}
<ellipse cx="95" cy="95" rx="75" ry="45" fill="#4ade80"/>${txt(95, 100, 'Pădurea Mare', 13)}
<path d="M0 185 C 90 160, 160 215, 250 180 S 360 140, 420 150" fill="none" stroke="#2563eb" stroke-width="6"/>${txt(330, 140, 'Râul Lin', 13, '#1d4ed8')}
<ellipse cx="310" cy="245" rx="48" ry="24" fill="#60a5fa"/>${txt(310, 250, 'lac', 13)}
<polygon points="345,55 365,90 325,90" fill="#92400e"/>${txt(345, 108, 'Dealul Mare', 13)}
<line x1="170" y1="220" x2="380" y2="210" stroke="#374151" stroke-width="5"/>
<line x1="20" y1="265" x2="230" y2="125" stroke="#111827" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => { const x = 35 + i * 25, y = 255 - i * 16.7; return `<line x1="${x - 5}" y1="${y - 8}" x2="${x + 5}" y2="${y + 7}" stroke="#111827" stroke-width="3"/>`; }).join('')}
<circle cx="170" cy="220" r="11" fill="#dc2626" stroke="#111827" stroke-width="3"/>${txt(140, 250, 'Valea Florilor', 14)}
<circle cx="380" cy="210" r="7" fill="#dc2626" stroke="#111827" stroke-width="2"/>${txt(385, 195, 'Poienița', 13)}
<line x1="20" y1="288" x2="80" y2="288" stroke="#111827" stroke-width="4"/>${txt(50, 282, '1 km', 12)}`, 420, 300);
const HARTA = { k: 'harta', img: HARTA_SVG, x: 225, y: 180, m: 420, h: 300 };
const leg = (k, w, y, bg = '#ffffff') => et(k, w, 535, y, bg, 17);
const LEGENDA = [
  leg('lt', 'Legenda', 30, '#e0f2fe'), leg('l1', '🔴 localitate', 68), leg('l2', '〰 râu (albastru)', 104), leg('l3', '🟦 lac', 140),
  leg('l4', '🟩 pădure', 176), leg('l5', '━ drum', 212), leg('l6', '┼┼┼ cale ferată', 248), leg('l7', '▲ deal', 284), leg('n', 'N ↑', 330, '#bfdbfe'),
];
const ELEMENTE = [ob('e1', '🏷️', 'titlul', 90, 130, 60), ob('e2', '📋', 'legenda', 240, 130, 60), ob('e3', '📏', 'scara', 390, 130, 60), ob('e4', '🧭', 'nordul', 540, 130, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Pe planul unei clase încap băncile. Dar cum desenăm o localitate întreagă, cu râuri, păduri și drumuri? Pentru asta avem harta!', s: { obiecte: [ob('g', '🗺️', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum desenezi o pădure întreagă? Copac cu copac?' },

  // Harta și elementele ei
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu, ar dura o veșnicie! Harta arată un loc mult mai mare decât planul, micșorat de foarte multe ori. De aceea, în loc de desene, folosim semne simple, numite semne convenționale.', s: { obiecte: [HARTA] } },
  { c: 'B', poza: 'arata', t: 'Orice hartă are patru elemente: titlul spune ce arată harta, legenda explică semnele, scara arată de câte ori a fost micșorat locul, iar săgeata arată nordul.', s: { obiecte: ELEMENTE } },
  { c: 'B', q: { text: 'Ce element al hărții ne spune ce înseamnă semnele?', var: ['legenda', 'titlul', 'scara'], corect: 'legenda', bine: 'Corect! Legenda explică semnele convenționale.', rau: 'Titlul spune ce arată harta, iar scara, cât e de micșorată. Semnele le explică legenda.' }, s: { obiecte: cu(ELEMENTE, 'e2', { lumina: true }) } },

  // Semnele convenționale
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată harta Văii Florilor, o localitate inventată, cu legenda ei. Localitățile sunt cerculețe roșii, râul este o linie albastră, iar lacul, o pată albastră. Pădurea e o suprafață verde.', s: { obiecte: [HARTA, ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Drumul e o linie groasă, iar calea ferată, o linie cu liniuțe care o taie, ca traversele de sub șine. Triunghiul maro arată vârful unui deal.', s: { obiecte: [HARTA, ...cu(LEGENDA, ['l5', 'l6', 'l7'], { lumina: true })] } },
  { c: 'B', q: { text: 'Cum este desenat râul pe hartă?', var: ['ca o linie albastră', 'ca un cerculeț roșu', 'ca un triunghi maro'], corect: 'ca o linie albastră', bine: 'Bravo! Apele sunt albastre, iar râul curge ca o linie.', rau: 'Cerculețul roșu e o localitate, iar triunghiul, un deal. Râul e o linie albastră.' } },
  { c: 'B', q: { text: 'Ce se află în nord-vestul hărții?', var: ['Pădurea Mare', 'lacul', 'Poienița'], corect: 'Pădurea Mare', bine: 'Corect! Sus e nordul și stânga e vestul: acolo e pădurea.', rau: 'Nord-vestul e sus, în stânga. Acolo este Pădurea Mare. Lacul e în sud-est.' } },

  // Scara
  { cap: 3, c: 'B', poza: 'arata', t: 'Scara ne spune cât de mult a fost micșorat locul. Pe harta noastră, un centimetru pe hartă înseamnă un kilometru în realitate. Linia de jos, din stânga, arată această lungime.', s: { obiecte: [HARTA, et('sc', 'scara: 1 cm pe hartă = 1 km în realitate', 312, 345, '#fde68a', 17)] } },
  { c: 'B', poza: 'arata', t: 'Pe o hartă tipărită, drumul de la Valea Florilor la Poienița are patru centimetri. Deci, în realitate, are patru kilometri.', s: { obiecte: [HARTA, et('sc', 'scara: 1 cm pe hartă = 1 km în realitate', 312, 345, '#fde68a', 17), et('r1', '1 cm → 1 km', 535, 130, '#ffffff', 20), et('r2', '4 cm → 4 km', 535, 190, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'La aceeași scară, pădurea are 3 cm pe hartă. Cât are în realitate?', rostit: 'La aceeași scară, pădurea are trei centimetri pe hartă. Cât are în realitate?', var: ['3 km', '3 m', '30 km'], corect: '3 km', bine: 'Bravo! Fiecare centimetru înseamnă un kilometru, deci trei kilometri.', rau: 'Un centimetru pe hartă înseamnă un kilometru. Trei centimetri înseamnă trei kilometri.' } },
  { c: 'C', poza: 'bucuros', t: 'Cu scara pot afla cât de departe e un loc, fără să merg până acolo!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim o hartă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Harta', randuri: ['Harta arată un loc mare, micșorat foarte mult.', 'Elementele: titlul, legenda, scara, nordul.', 'Semnele convenționale: puncte, linii, suprafețe colorate.', 'Scara: 1 cm pe hartă = 1 km în realitate (de exemplu).'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legenda explică semnele. Scara arată cât de micșorat e locul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce element al hărții spune ce arată harta?', null, 'titlul', ['scara', 'legenda'], 'Titlul spune ce arată harta.'),
    e('Pe hartă, apele sunt colorate în:', null, 'albastru', ['roșu', 'galben'], 'Râurile și lacurile sunt albastre.'),
    e('Ce arată scara hărții?', null, 'cât de micșorat e locul', ['ce înseamnă semnele', 'unde e nordul'], 'Scara leagă distanțele de pe hartă de cele reale.'),
    e('Scara: 1 cm = 1 km. Pe hartă, 5 cm înseamnă:', 'Scara: un centimetru înseamnă un kilometru. Pe hartă, cinci centimetri înseamnă:', '5 km', ['5 m', '1 km'], 'Fiecare centimetru înseamnă un kilometru.'),
    e('Ce cuprinde un loc mai mare?', null, 'harta', ['planul clasei', 'planul locuinței'], 'Harta arată locuri mari, micșorate foarte mult.'),
    e('Cum se numesc semnele de pe hartă explicate în legendă?', null, 'semne convenționale', ['semne de punctuație', 'semne de circulație'], 'Pe hartă folosim semne convenționale.'),
  ];
}
