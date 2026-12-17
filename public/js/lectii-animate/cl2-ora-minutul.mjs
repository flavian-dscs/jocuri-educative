// Matematică și explorarea mediului, clasa a II-a: Ora și minutele; 1 oră = 60 de minute; citim minutele din 5 în 5. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-ora-minutul', titlu: 'Ora și minutele, din 5 în 5', icon: '🕰️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ora-minutul'] };
export const CAPITOLE = ['Pornim', 'Minutele', 'Din 5 în 5', 'Citim ceasul', 'Regula'];

// un ceas desenat (SVG), ca la clasa I, cu cele 60 de liniuțe ale minutelor;
// minute: scrie cu albastru, pe margine, minutele din 5 în 5; arc: colorează drumul făcut de limba mare
export const ceas = (ora, min = 0, { minute = false, arc = false } = {}) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  const a = ((ora % 12) + min / 60) * 30 * R, b = min * 6 * R;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  if (arc && min > 0) { const [x, y] = P(90, b); s += `<path d="M120 120 L120 30 A90 90 0 ${min > 30 ? 1 : 0} 1 ${x} ${y} Z" fill="#bfdbfe"/>`; }
  for (let i = 0; i < 60; i++) { const [x1, y1] = P(i % 5 ? 87 : 81, i * 6 * R), [x2, y2] = P(93, i * 6 * R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 ? '#94a3b8' : '#334155'}" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(66, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  if (minute) for (let i = 1; i <= 12; i++) { const [x, y] = P(112, i * 30 * R); s += `<text x="${x}" y="${(+y + 5).toFixed(1)}" font-size="13" font-family="Arial" font-weight="700" text-anchor="middle" fill="#2563eb">${i * 5}</text>`; }
  const [mx, my] = P(80, b), [hx, hy] = P(50, a);
  s += `<line x1="120" y1="120" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="120" r="7" fill="#1e293b"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const pe = (ora, min = 0, opt = {}) => ({ k: 'ceas', img: ceas(ora, min, opt), x: 312, y: 165, m: 260, h: 260 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știi deja ora fixă și jumătatea de oră. Azi citim ceasul la minut, numărând din cinci în cinci.' },
  { c: 'C', poza: 'gandeste', t: 'Ce face limba mare cât timp trece o oră?', s: { obiecte: [pe(9)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Limba mare face un tur întreg al ceasului, de la doisprezece înapoi la doisprezece. Un tur durează o oră, adică șaizeci de minute.', s: { obiecte: [pe(9, 0)], creta: ['1 oră = 60 de minute'], cretaY: 350 } },
  { c: 'B', poza: 'arata', t: 'Pe marginea cadranului sunt șaizeci de liniuțe mici. Când limba mare trece de la o liniuță la următoarea, a trecut un minut.', s: { obiecte: [pe(9, 1)] } },
  { c: 'B', q: { text: 'Câte minute are o oră?', var: [60, 100, 12], corect: 60, bine: 'Bravo! O oră are șaizeci de minute: un tur întreg al limbii mari.', rau: 'Limba mare face un tur întreg într-o oră și trece prin șaizeci de liniuțe: șaizeci de minute.' }, s: { creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Între două cifre mari sunt cinci minute. De aceea, numărăm minutele din cinci în cinci. Când limba mare arată spre unu, au trecut cinci minute. Spre doi, zece minute. Spre trei, cincisprezece minute.', s: { obiecte: [pe(9, 15, { minute: true, arc: true })] } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe: spre patru sunt douăzeci de minute, spre cinci douăzeci și cinci, spre șase treizeci. Și tot așa, până la doisprezece, unde se face o oră întreagă.', s: { obiecte: [pe(9, 30, { minute: true, arc: true })], creta: ['5, 10, 15, 20, 25, 30, …, 60'], cretaY: 350 } },
  { c: 'B', q: { text: 'Limba mare arată spre 8. Câte minute au trecut de la ora fixă?', rostit: 'Limba mare arată spre opt. Câte minute au trecut de la ora fixă?', var: [40, 8, 30], corect: 40, bine: 'Corect! Opt ori cinci fac patruzeci: au trecut patruzeci de minute.', rau: 'Numărăm din cinci în cinci până la opt: cinci, zece, cincisprezece, douăzeci, douăzeci și cinci, treizeci, treizeci și cinci, patruzeci.' }, s: { obiecte: [pe(2, 40)], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim tot ceasul. Întâi limba mică: a trecut de trei, deci ora este trei. Apoi limba mare: arată spre doi, adică zece minute. Este ora trei și zece minute.', s: { obiecte: [pe(3, 10)], creta: ['ora 3 și 10 minute'], cretaY: 350 } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['7 și 25', '5 și 35', '7 și 5'], corect: '7 și 25', bine: 'Bravo! Limba mică a trecut de șapte, iar limba mare arată spre cinci: douăzeci și cinci de minute.', rau: 'Limba mică a trecut de șapte: ora șapte. Limba mare arată spre cinci: cinci ori cinci fac douăzeci și cinci de minute.' }, s: { obiecte: [pe(7, 25)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție la limba mică! Ea merge încet spre cifra următoare. Cât timp n-a ajuns la cifra următoare, citim tot ora dinainte.' },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['4 și 50', '5 și 50', '10 și 20'], corect: '4 și 50', bine: 'Perfect! Limba mică e aproape de cinci, dar n-a ajuns încă: ora patru. Limba mare arată spre zece: cincizeci de minute.', rau: 'Limba mică n-a ajuns încă la cinci, deci e ora patru. Limba mare arată spre zece: cincizeci de minute. Patru și cincizeci.' }, s: { obiecte: [pe(4, 50)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi citesc ora la limba mică, apoi număr din cinci în cinci la limba mare.' },
  { c: 'B', q: { text: 'Filmul începe la ora 5 și 10 minute. Acum este ora 5 fix. Câte minute mai așteptăm?', rostit: 'Filmul începe la ora cinci și zece minute. Acum este ora cinci fix. Câte minute mai așteptăm?', var: [10, 5, 50], corect: 10, bine: 'Corect! Limba mare trebuie să meargă de la doisprezece până la doi: zece minute.', rau: 'De la ora cinci fix până la cinci și zece trec zece minute.' }, s: { obiecte: [pe(5, 0)], creta: ['acum: ora 5', 'filmul: ora 5 și 10 minute'], cretaY: 340 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim ora și minutele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ora și minutele', randuri: ['O oră are 60 de minute.', 'De la o cifră la alta: 5 minute.', 'Întâi ora, la limba mică. Apoi minutele, la limba mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O oră are șaizeci de minute. Limba mare: numărăm din cinci în cinci.' });
  return [
    e('Câte minute are o oră?', null, 60, [30, 100]),
    e('Limba mare arată spre 3. Câte minute au trecut de la ora fixă?', 'Limba mare arată spre trei. Câte minute au trecut de la ora fixă?', 15, [3, 30]),
    e('Limba mare arată spre 9. Câte minute au trecut de la ora fixă?', 'Limba mare arată spre nouă. Câte minute au trecut de la ora fixă?', 45, [9, 40]),
    e('Limba mică e între 6 și 7. Limba mare arată spre 4. Cât arată ceasul?', 'Limba mică este între șase și șapte. Limba mare arată spre patru. Cât arată ceasul?', '6 și 20', ['7 și 20', '4 și 30']),
    e('Ce arată limba mare a ceasului?', null, 'minutele', ['ora', 'ziua']),
    e('Pauza ține 10 minute. Începe la ora 9 și 50 de minute. La ce oră se termină?', 'Pauza ține zece minute. Începe la ora nouă și cincizeci de minute. La ce oră se termină?', 'ora 10', ['ora 9', '9 și 40']),
  ];
}
