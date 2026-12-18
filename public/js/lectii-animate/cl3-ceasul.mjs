// Matematică, clasa a III-a: Citim ceasul la minut; ziua de 24 de ore (ora 14 = 2 după-amiaza); ceasul digital; durata unei activități; secunda. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-ceasul', titlu: 'Citim ceasul la minut', icon: '🕰️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ceasul'] };
export const CAPITOLE = ['Pornim', 'La minut', 'Orele zilei', 'Cât durează', 'Regula'];

// ceasul cu cele 60 de liniuțe ale minutelor (limba mare albastră, limba mică roșie)
const ceas = (ora, min = 0) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  const a = ((ora % 12) + min / 60) * 30 * R, b = min * 6 * R;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (let i = 0; i < 60; i++) { const [x1, y1] = P(i % 5 ? 87 : 81, i * 6 * R), [x2, y2] = P(93, i * 6 * R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 ? '#94a3b8' : '#334155'}" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(66, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [mx, my] = P(80, b), [hx, hy] = P(48, a);
  s += `<line x1="120" y1="120" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="120" r="7" fill="#1e293b"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const C = (ora, min, x = 312, k = 'ceas', m = 260) => ({ k, img: ceas(ora, min), x, y: 165, m, h: m });
const digital = (w, x = 312, y = 170, k = 'dig') => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m: 64, x, y });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știi să citești ceasul din cinci în cinci minute. Azi îl citim la minut, învățăm orele de după-amiază și calculăm cât durează o activitate.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă limba mare stă între două cifre? Ce minut arată atunci?', s: { obiecte: [C(7, 23)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărăm din cinci în cinci până la ultima cifră pe lângă care a trecut limba mare, apoi adăugăm liniuțele mici. Aici a trecut de patru, adică de douăzeci de minute, și mai are trei liniuțe: douăzeci și trei de minute.', s: { obiecte: [C(7, 23, 230), et('e1', '20 + 3 = 23 min', 490, 165, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Limba mică a trecut de șapte. Deci ceasul arată ora șapte și douăzeci și trei de minute. Pe tablă scriem ora, două puncte și minutele.', s: { obiecte: [C(7, 23, 230), et('e1', '7:23', 490, 165, '#fde68a', 44)] } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['4 și 38', '4 și 35', '7 și 20'], corect: '4 și 38', bine: 'Bravo! Limba mică a trecut de patru. Limba mare a trecut de șapte, adică de treizeci și cinci, cu încă trei liniuțe: treizeci și opt.', rau: 'Limba mică a trecut de patru: ora patru. Limba mare: treizeci și cinci, la cifra șapte, plus trei liniuțe, fac treizeci și opt.' }, s: { obiecte: [C(4, 38)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O zi întreagă are douăzeci și patru de ore. Limba mică face două ture: una de la miezul nopții până la prânz și una de la prânz până la miezul nopții.', s: { obiecte: [{ k: 'soare', e: '🌞', m: 90, x: 200, y: 160 }, { k: 'luna', e: '🌙', m: 90, x: 424, y: 160 }], creta: ['1 zi = 24 de ore'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'După ora doisprezece, la prânz, orele merg mai departe: treisprezece, paisprezece, cincisprezece. Ora paisprezece este ora două după-amiaza. Ora douăzeci este ora opt seara.', s: { obiecte: [], creta: ['13 = 1 după-amiaza', '14 = 2 după-amiaza', '20 = 8 seara'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Deci când la radio se spune ora douăzeci, e opt seara, ora de culcare a frățiorului meu!' },
  { c: 'B', q: { text: 'Ora 15. Ce oră arată ceasul cu limbi?', rostit: 'Este ora cincisprezece. Ce oră arată ceasul cu limbi?', var: ['ora 3', 'ora 5', 'ora 1'], corect: 'ora 3', bine: 'Corect! Cincisprezece minus doisprezece fac trei: ora trei după-amiaza.', rau: 'Scădem doisprezece: cincisprezece minus doisprezece fac trei. Este ora trei după-amiaza.' }, s: { creta: ['15 - 12 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Ceasul digital ne arată direct cifrele: întâi ora, apoi, după cele două puncte, minutele. Aici scrie optsprezece și patruzeci și cinci de minute, adică șapte fără un sfert, seara.', s: { obiecte: [digital('18:45')], creta: [] } },
  { c: 'B', q: { text: 'Ceasul digital arată 21:10. Ce arată ceasul cu limbi?', rostit: 'Ceasul digital arată douăzeci și unu și zece minute. Ce arată ceasul cu limbi?', var: ['9 și 10', '10 și 21', '2 și 10'], corect: '9 și 10', bine: 'Bravo! Douăzeci și unu minus doisprezece fac nouă: nouă și zece minute, seara.', rau: 'Întâi ora: douăzeci și unu minus doisprezece fac nouă. Apoi minutele, după cele două puncte: zece. Nouă și zece.' }, s: { obiecte: [digital('21:10')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lecția începe la ora opt și se termină la opt și cincizeci. Cât a durat? Limba mare a mers de la doisprezece până la zece: cincizeci de minute.', s: { obiecte: [C(8, 0, 170, 'c1', 210), C(8, 50, 454, 'c2', 210)], creta: ['8:00 → 8:50 = 50 de minute'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Dacă trecem peste ora fixă, mergem în doi pași. De la nouă și patruzeci până la zece sunt douăzeci de minute. De la zece până la zece și cincisprezece, încă cincisprezece. În total, treizeci și cinci de minute.', s: { obiecte: [C(9, 40, 170, 'c1', 210), C(10, 15, 454, 'c2', 210)], creta: ['9:40 → 10:00 = 20 min', '10:00 → 10:15 = 15 min', '!20 + 15 = 35 min'], cretaY: 280 } },
  { c: 'B', q: { text: 'Filmul începe la ora 17 și durează o oră și jumătate. La ce oră se termină?', rostit: 'Filmul începe la ora șaptesprezece și durează o oră și jumătate. La ce oră se termină?', var: ['18 și 30', '17 și 30', '19'], corect: '18 și 30', bine: 'Bravo! O oră după șaptesprezece este optsprezece, plus o jumătate de oră: optsprezece și treizeci.', rau: 'Adunăm întâi ora: șaptesprezece plus unu fac optsprezece. Apoi jumătatea de oră, treizeci de minute: optsprezece și treizeci.' }, s: { obiecte: [digital('17:00')], creta: [] } },
  { c: 'B', q: { text: 'Câte minute trec de la 10:45 la 11:00?', rostit: 'Câte minute trec de la zece și patruzeci și cinci până la ora unsprezece?', var: [15, 45, 55], corect: 15, bine: 'Corect! De la patruzeci și cinci la șaizeci de minute sunt cincisprezece minute: un sfert de oră.', rau: 'O oră are șaizeci de minute. Șaizeci minus patruzeci și cinci fac cincisprezece minute.' }, s: { obiecte: [C(10, 45, 170, 'c1', 210), C(11, 0, 454, 'c2', 210)] } },
  { c: 'B', poza: 'arata', t: 'Mai există o unitate foarte scurtă: secunda. Un minut are șaizeci de secunde. Spune repede: unu, doi, trei! Au trecut cam trei secunde.', s: { obiecte: [{ k: 'cron', e: '⏱️', m: 120, x: 312, y: 150 }], creta: ['1 minut = 60 de secunde'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să citesc orice minut și să aflu cât durează o activitate!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim ceasul și cum socotim timpul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ceasul', randuri: ['O zi are 24 de ore. O oră are 60 de minute.', 'Un minut are 60 de secunde.', 'Ora 14 este ora două după-amiaza.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O oră = 60 de minute. După ora 12, scădem 12 ca să aflăm ora de pe ceasul cu limbi.' });
  return [
    e('Câte secunde are un minut?', null, 60, [100, 12]),
    e('Câte ore are o zi?', null, 24, [12, 60]),
    e('Ora 20. Ce oră arată ceasul cu limbi?', 'Este ora douăzeci. Ce oră arată ceasul cu limbi?', 'ora 8', ['ora 10', 'ora 2']),
    e('Câte minute trec de la 9:00 la 9:45?', 'Câte minute trec de la ora nouă până la nouă și patruzeci și cinci?', 45, [15, 30]),
    e('Este 16:20. Cât arată ceasul peste 30 de minute?', 'Este ora șaisprezece și douăzeci de minute. Cât va arăta ceasul peste treizeci de minute?', '16 și 50', ['16 și 30', '17 și 20']),
    e('Limba mare a trecut de cifra 6 cu încă 7 liniuțe. Câte minute arată?', 'Limba mare a trecut de cifra șase cu încă șapte liniuțe. Câte minute arată?', 37, [13, 67]),
  ];
}
