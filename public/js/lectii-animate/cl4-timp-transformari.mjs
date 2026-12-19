// Matematică, clasa a IV-a: Timpul – unitățile (secunda, minutul, ora, ziua, săptămâna, luna, anul, deceniul, secolul,
// mileniul) și prescurtările s, min, h; transformări din unități mai mari în unități mai mici (înmulțim; 2 h 15 min = 135 min);
// intervalul de timp calculat pe bucăți, prin orele fixe; ora de sfârșit (început + durată); cronometrul (minute și secunde,
// timpul mai mic câștigă). Pas înainte față de cl3-ceasul și cl3-timpul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-timp-transformari', titlu: 'Timpul: transformări, intervale, ceasul și cronometrul', icon: '⏱️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-timp-transformari'] };
export const CAPITOLE = ['Pornim', 'Unități și transformări', 'Intervale de timp', 'Cronometrul', 'Regula'];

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
const C = (ora, min, x, k, m = 150, y = 110) => ({ k, img: ceas(ora, min), x, y, m, h: m });
// ecranul unui ceas digital sau al cronometrului
const digital = (k, w, x = 312, y = 230, m = 44) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m, x, y });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim stăpânii timpului! Transformăm ore în minute și zile în ore, calculăm cât durează o activitate și învățăm să folosim cronometrul.' },
  { c: 'C', poza: 'gandeste', t: 'Excursia clasei durează trei ore. Câte minute înseamnă asta?', s: { obiecte: [ob('bus', '🚌', 'excursia: 3 ore', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Asta este o transformare: aceeași durată, scrisă în altă unitate. O oră are șaizeci de minute, deci trei ore au trei ori șaizeci, adică o sută optzeci de minute.', s: { obiecte: [ob('bus', '🚌', 'excursia: 3 ore', 312, 100, 100)], creta: ['1 h = 60 min', '3 h = 3 × 60 min = 180 min'], cretaY: 220 } },

  // Unități și transformări
  { cap: 1, c: 'B', poza: 'arata', t: 'Să punem în ordine unitățile scurte. Un minut are șaizeci de secunde. O oră are șaizeci de minute. O zi are douăzeci și patru de ore, iar o săptămână are șapte zile.', s: { obiecte: [], creta: ['1 min = 60 s', '1 h = 60 min', '1 zi = 24 h', '1 săptămână = 7 zile'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Pe tablă scriem prescurtat: secunda, cu litera S, minutul, cu primele trei litere, iar ora, cu litera H. Le scriem fără punct.', s: { obiecte: [et('ps', 's = secunda', 115, 180, '#bbf7d0', 26), et('pm', 'min = minutul', 318, 180, '#bfdbfe', 26), et('ph', 'h = ora', 522, 180, '#fde68a', 26)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade lungi folosim anul, care are douăsprezece luni. Zece ani formează un deceniu, o sută de ani, un secol, iar o mie de ani, un mileniu.', s: { obiecte: [], creta: ['1 an = 12 luni', '1 deceniu = 10 ani', '1 secol = 100 de ani', '1 mileniu = 1 000 de ani'], cretaY: 90 } },
  { c: 'B', q: { text: '2 milenii = ? ani', rostit: 'Câți ani au două milenii?', var: ['2 000', '200', '20'], corect: '2 000', bine: 'Bravo! Un mileniu are o mie de ani, deci două milenii au două mii de ani.', rau: 'Un mileniu are o mie de ani. Două milenii au două ori o mie, adică două mii de ani.' }, s: { creta: ['1 mileniu = 1 000 de ani', '2 milenii = ? ani'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Regula: când trecem dintr-o unitate mai mare într-una mai mică, înmulțim cu câte unități mici are una mare. Patru zile au patru ori douăzeci și patru de ore, adică nouăzeci și șase de ore.', s: { creta: ['mai mare → mai mică: înmulțim', '4 zile = 4 × 24 h = 96 h'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Și când durata are două unități? Două ore și cincisprezece minute: transformăm întâi orele, o sută douăzeci de minute, apoi adăugăm cele cincisprezece. În total, o sută treizeci și cinci de minute.', s: { creta: ['2 h 15 min = 2 × 60 min + 15 min', '!2 h 15 min = 135 min'], cretaY: 130 } },
  { c: 'B', q: { text: '5 min = ? s', rostit: 'Câte secunde au cinci minute?', var: [300, 500, 65], corect: 300, bine: 'Bravo! Cinci ori șaizeci fac trei sute de secunde.', rau: 'Un minut are șaizeci de secunde, nu o sută. Cinci ori șaizeci fac trei sute de secunde.' }, s: { creta: ['5 min = ? s'], cretaY: 150 } },
  { c: 'B', q: { text: '1 h 40 min = ? min', rostit: 'O oră și patruzeci de minute. Câte minute sunt?', var: [100, 140, 41], corect: 100, bine: 'Corect! Șaizeci de minute plus patruzeci fac o sută de minute.', rau: 'O oră are șaizeci de minute, nu o sută. Șaizeci plus patruzeci fac o sută de minute.' }, s: { creta: ['1 h 40 min = ? min'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc cu șaizeci, cu douăzeci și patru, cu șapte sau cu doisprezece, după unitate. Apoi adun ce a mai rămas.', s: { creta: [] } },

  // Intervale de timp
  { cap: 2, c: 'B', poza: 'arata', t: 'Un interval de timp este timpul care trece de la un moment până la altul. Trenul spre munte pleacă la ora opt și patruzeci și ajunge la ora unsprezece și cincisprezece. Cât durează călătoria?', s: { obiecte: [C(8, 40, 170, 'c1'), digital('d1', '8:40', 170, 230, 36), ob('tren', '🚆', '', 312, 110, 70), C(11, 15, 454, 'c2'), digital('d2', '11:15', 454, 230, 36)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mergem pe bucăți, prin orele fixe. De la opt și patruzeci până la nouă sunt douăzeci de minute. De la nouă la unsprezece, două ore. De la unsprezece la unsprezece și cincisprezece, încă cincisprezece minute.', s: { obiecte: [digital('d1', '8:40', 120, 60, 30), digital('d2', '11:15', 504, 60, 30)], creta: ['8:40 → 9:00: 20 min', '9:00 → 11:00: 2 h', '11:00 → 11:15: 15 min'], cretaY: 140 } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm bucățile: douăzeci și cincisprezece fac treizeci și cinci de minute, plus cele două ore. Călătoria durează două ore și treizeci și cinci de minute.', s: { creta: ['8:40 → 9:00: 20 min', '9:00 → 11:00: 2 h', '11:00 → 11:15: 15 min', '!2 h 35 min'], cretaY: 120 } },
  { c: 'B', q: { text: '🎭 Spectacolul: de la 17:30 la 19:10. Câte minute durează?', rostit: 'Spectacolul începe la ora șaptesprezece și treizeci și se termină la ora nouăsprezece și zece. Câte minute durează?', var: [100, 180, 80], corect: 100, bine: 'Bravo! Treizeci de minute până la ora optsprezece, o oră până la nouăsprezece și încă zece minute. Treizeci plus șaizeci plus zece fac o sută de minute.', rau: 'Pe bucăți: de la șaptesprezece și treizeci la optsprezece, treizeci de minute. Apoi o oră, adică șaizeci. Apoi încă zece. În total, o sută de minute.' }, s: { obiecte: [digital('d1', '17:30', 170, 120, 40), digital('d2', '19:10', 454, 120, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă știm când începe o activitate și cât durează, aflăm când se termină. Antrenamentul de înot începe la ora șaisprezece și patruzeci și cinci și durează o oră și jumătate.', s: { obiecte: [ob('inot', '🏊', '', 312, 90, 80), digital('d1', '16:45', 312, 190, 44)], creta: ['16:45 + 1 h 30 min = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'La ce oră se termină antrenamentul?', var: ['18 și 15', '17 și 75', '18 și 45'], corect: '18 și 15', bine: 'Corect! O oră după șaisprezece și patruzeci și cinci este șaptesprezece și patruzeci și cinci. Încă cincisprezece minute ne duc la ora optsprezece, iar alte cincisprezece, la optsprezece și cincisprezece.', rau: 'O oră are doar șaizeci de minute, deci nu există șaptesprezece și șaptezeci și cinci. Adunăm o oră: șaptesprezece și patruzeci și cinci. Apoi treizeci de minute trec peste ora fixă: optsprezece și cincisprezece.' } },

  // Cronometrul
  { cap: 3, c: 'B', poza: 'arata', t: 'Ceasul ne arată cât este ora. Cronometrul măsoară cât durează ceva: îl pornim la start, îl oprim la sosire și citim timpul. Pe ecran apar întâi minutele, apoi, după două puncte, secundele.', s: { obiecte: [ob('cron', '⏱️', '', 312, 100, 110), digital('d1', '01:25', 312, 230, 56)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aici cronometrul arată un minut și douăzeci și cinci de secunde. În secunde: șaizeci plus douăzeci și cinci fac optzeci și cinci de secunde.', s: { obiecte: [ob('cron', '⏱️', '', 140, 90, 80), digital('d1', '01:25', 400, 90, 44)], creta: ['01:25 = 1 min 25 s', '1 min 25 s = 60 s + 25 s = 85 s'], cretaY: 200 } },
  { c: 'B', q: { text: '🏃 Ana: 1 min 5 s. Radu: 58 s. Cine a alergat mai repede?', rostit: 'La alergare, cronometrul arată pentru Ana un minut și cinci secunde, iar pentru Radu cincizeci și opt de secunde. Cine a alergat mai repede?', var: ['Radu', 'Ana', 'la fel de repede'], corect: 'Radu', bine: 'Bravo! Ana a avut nevoie de șaizeci și cinci de secunde, Radu doar de cincizeci și opt. Timpul mai mic înseamnă mai rapid.', rau: 'Transformăm în secunde: Ana, șaizeci plus cinci, adică șaizeci și cinci. Radu, cincizeci și opt. Radu a avut nevoie de mai puțin timp, deci a fost mai rapid.' }, s: { obiecte: [ob('ana', '🏃‍♀️', 'Ana', 170, 100, 80), digital('da', '01:05', 170, 210, 40), ob('radu', '🏃', 'Radu', 454, 100, 80), digital('dr', '00:58', 454, 210, 40)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'La cronometru câștigă timpul cel mai mic, nu numărul cel mai mare!', s: { creta: ['Ana: 60 s + 5 s = 65 s', 'Radu: 58 s', '!58 s < 65 s: Radu a fost mai rapid'], cretaY: 270 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unitățile de timp și cum socotim cu ele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Timpul și unitățile lui', randuri: ['Un minut = 60 de secunde. O oră = 60 de minute.', 'O zi = 24 de ore. O săptămână = 7 zile. Un an = 12 luni.', 'Deceniu: 10 ani. Secol: 100 de ani. Mileniu: 1 000 de ani.', 'Din unitatea mare în cea mică: înmulțim.', 'Intervalul de timp: pe bucăți, prin orele fixe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un minut are șaizeci de secunde, o oră are șaizeci de minute, iar o zi are douăzeci și patru de ore. Din unitatea mare în cea mică, înmulțești.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('2 h = ? min', 'Câte minute au două ore?', 120, [200, 60]),
    e('3 săptămâni = ? zile', 'Câte zile au trei săptămâni?', 21, [30, 24], 'O săptămână are șapte zile.'),
    e('1 h 20 min = ? min', 'O oră și douăzeci de minute. Câte minute sunt?', 80, [120, 70], 'O oră are șaizeci de minute. Adună cele douăzeci.'),
    e('3 secole = ? ani', 'Câți ani au trei secole?', '300', ['30', '3 000'], 'Un secol are o sută de ani.'),
    e('📚 Lecția: de la 10:15 la 11:05. Câte minute durează?', 'Lecția începe la ora zece și cincisprezece și se termină la ora unsprezece și cinci. Câte minute durează?', 50, [90, 60], 'Mergi pe bucăți: întâi până la ora unsprezece fix, apoi mai departe.'),
    e('⏱️ Cronometrul arată 02:10. Câte secunde au trecut?', 'Cronometrul arată două minute și zece secunde. Câte secunde au trecut?', 130, [210, 70], 'Două minute au o sută douăzeci de secunde. Adună cele zece.'),
  ];
}
