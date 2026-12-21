// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre timp – ce știm deja (ceasul cu ace și cel electronic,
// orele de după-amiază scrise de la 13 la 24, jumătatea, sfertul și trei sferturile de oră); unitățile de timp (secunda,
// minutul, ora, ziua, săptămâna, luna, anul obișnuit și bisect, deceniul, secolul, mileniul) și prescurtările s, min, h;
// transformări din unități mai mari în unități mai mici (și peste două trepte; durate cu două unități); intervalul de timp
// (momentul de început, momentul de sfârșit, durata), calculat pe bucăți, prin orele fixe; ora de sfârșit și ora de început,
// cu proba; ceasul și cronometrul (minute și secunde; timpul mai mic câștigă); capcane (ora nu are 100 de minute, scăderea
// orelor ca numere obișnuite, miezul nopții); aplicație: programul școlii. Programa: calculul unor intervale temporale,
// transformări din unități mai mari în unități mai mici; ceasul, cronometrul. Variantele De bază și Completă:
// cl4-timp-transformari(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-timp-transformari-integral', baza: 'cl4-timp-transformari', titlu: 'Timpul: transformări, intervale, ceasul și cronometrul', icon: '⏱️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-timp-transformari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Unitățile de timp', 'Transformăm', 'Intervalul de timp', 'Ora de început și de sfârșit', 'Ceasul și cronometrul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// ecranul unui ceas electronic sau al cronometrului
const digital = (k, w, x = 312, y = 230, m = 44) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m, x, y });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
// un rând de unități, de la cea mai mică (stânga) la cea mai mare (dreapta); deasupra, câte unități mici are cea din dreapta
const rand = (p, unitati, factori, y = 100) => {
  const pas = 624 / (unitati.length + 1);
  return unitati.flatMap(([u, l], i) => [
    { k: `${p}u${i}`, w: u, ...(l ? { l } : {}), box: true, bg: '#bfdbfe', m: 26, x: Math.round(pas * (i + 1)), y },
    ...(i ? [{ k: `${p}f${i}`, w: factori[i - 1], m: 15, c: '#fde68a', x: Math.round(pas * (i + 0.5)), y: y - 36 }] : []),
  ]);
};
const SCURTE = () => rand('s', [['s', 'secunda'], ['min', 'minutul'], ['h', 'ora'], ['zi', 'ziua']], ['× 60', '× 60', '× 24'], 80);
const LUNGI = () => rand('l', [['anul'], ['deceniul'], ['secolul'], ['mileniul']], ['× 10', '× 10', '× 10'], 210);

// ceasul cu ace (SVG): ora h și minutul m
const ceas = (h, m) => {
  const ug = (f) => (f * 2 * Math.PI) - Math.PI / 2;
  const ac = (a, L, w, c) => `<line x1="100" y1="100" x2="${(100 + L * Math.cos(a)).toFixed(1)}" y2="${(100 + L * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const nr = Array.from({ length: 12 }, (_, i) => { const a = ug((i + 1) / 12); return `<text x="${(100 + 74 * Math.cos(a)).toFixed(1)}" y="${(100 + 74 * Math.sin(a) + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 1}</text>`; }).join('');
  const s = `<circle cx="100" cy="100" r="94" fill="#fffbea" stroke="#1e293b" stroke-width="6"/>${nr}${ac(ug(((h % 12) + m / 60) / 12), 46, 8, '#1e293b')}${ac(ug(m / 60), 70, 5, '#dc2626')}<circle cx="100" cy="100" r="7" fill="#1e293b"/>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${s}</svg>`)}`;
};
const CEAS = (k, h, m, x, y, d = 150) => ({ k, img: ceas(h, m), m: d, h: d, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre timp: unitățile lui, transformările, intervalele de timp, ceasul și cronometrul.', s: { obiecte: [ob('ceas', '🕰️', '', 230, 160, 100), ob('cron', '⏱️', '', 400, 160, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'Autobuzul pleacă la ora opt și un sfert. Cursa mea de înot a durat un minut și opt secunde. Amândouă sunt timp, dar parcă nu e același lucru.' },
  { c: 'B', poza: 'bucuros', t: 'Ai observat bine! Ora opt și un sfert este un moment. Un minut și opt secunde este o durată, adică un interval de timp. Azi le învățăm pe amândouă.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ceasul cu ace are pe cadran numerele de la unu la doisprezece. Acul mic arată ora, iar acul mare arată minutele. De la un număr la următorul, acul mare parcurge cinci minute. Aici ceasul arată ora trei și jumătate.', s: { obiecte: [CEAS('c1', 3, 30, 200, 170, 220), et('e1', 'acul mic: ora', 460, 120, '#e2e8f0', 22), et('e2', 'acul mare: minutele', 460, 200, '#fecaca', 22)] } },
  { c: 'B', poza: 'arata', t: 'O zi are douăzeci și patru de ore, așa că acul mic face două ture. După-amiaza numărăm mai departe: ora trei după-amiaza este ora cincisprezece. Ceasul electronic arată ora și minutele despărțite prin două puncte.', s: { obiecte: [CEAS('c1', 3, 30, 170, 150, 180), digital('d1', '15:30', 454, 150, 48)], creta: ['3 după-amiaza = ora 15'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Ține minte: o jumătate de oră are treizeci de minute, un sfert de oră are cincisprezece minute, iar trei sferturi de oră au patruzeci și cinci de minute.', s: { obiecte: [CEAS('a', 12, 30, 110, 120, 130), CEAS('b', 12, 15, 312, 120, 130), CEAS('c', 12, 45, 514, 120, 130)], creta: ['jumătate de oră = 30 min', 'un sfert de oră = 15 min', 'trei sferturi de oră = 45 min'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ceasul electronic arată 17:00. Cum spunem pe ceasul cu ace?', rostit: 'Ceasul electronic arată ora șaptesprezece. Cum spunem pe ceasul cu ace?', var: ['ora cinci după-amiaza', 'ora șapte seara', 'ora unu'], corect: 'ora cinci după-amiaza', bine: 'Corect! Șaptesprezece minus doisprezece fac cinci: ora cinci după-amiaza.', rau: 'După ora douăsprezece, scădem doisprezece: șaptesprezece minus doisprezece fac cinci. Este ora cinci după-amiaza.' }, s: { obiecte: [digital('d1', '17:00', 312, 150, 56)], creta: [] } },
  { c: 'B', q: { text: 'Câte minute au trei sferturi de oră?', var: [45, 30, 75], corect: 45, bine: 'Bravo! Un sfert are cincisprezece minute, iar trei sferturi au patruzeci și cinci.', rau: 'Un sfert de oră are cincisprezece minute. Trei sferturi: cincisprezece, treizeci, patruzeci și cinci.' }, s: { obiecte: [CEAS('c', 12, 45, 312, 150, 180)] } },

  // Unitățile de timp
  { cap: 2, c: 'B', poza: 'arata', t: 'Unitățile scurte de timp, de la mică la mare: secunda, minutul, ora și ziua. Șaizeci de secunde fac un minut, șaizeci de minute fac o oră, iar douăzeci și patru de ore fac o zi.', s: { obiecte: SCURTE(), creta: ['1 min = 60 s', '1 h = 60 min', '1 zi = 24 h'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Pe tablă le scriem prescurtat, fără punct: secunda cu litera S, minutul cu primele trei litere, iar ora cu litera H.', s: { obiecte: [et('ps', 's = secunda', 115, 150, '#bbf7d0', 24), et('pm', 'min = minutul', 312, 150, '#bbf7d0', 24), et('ph', 'h = ora', 509, 150, '#bbf7d0', 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai lungi: o săptămână are șapte zile. O lună are douăzeci și opt, douăzeci și nouă, treizeci sau treizeci și una de zile. Un an are douăsprezece luni: trei sute șaizeci și cinci de zile, iar anul bisect, trei sute șaizeci și șase.', s: { obiecte: [ob('cal', '📅', '', 312, 80, 80)], creta: ['1 săptămână = 7 zile', '1 lună = 28, 29, 30 sau 31 de zile', '1 an = 12 luni = 365 sau 366 de zile'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade foarte lungi: zece ani formează un deceniu, o sută de ani un secol, iar o mie de ani un mileniu.', s: { obiecte: LUNGI(), creta: ['1 deceniu = 10 ani', '1 secol = 100 de ani', '1 mileniu = 1 000 de ani'], cretaY: 60 } },
  { c: 'B', q: { text: 'Câți ani are un secol?', var: [100, 10, 1000], corect: 100, bine: 'Corect! Un secol are o sută de ani. Zece ani fac un deceniu, o mie, un mileniu.', rau: 'Secolul are o sută de ani. Deceniul are zece, iar mileniul o mie.' } },
  { c: 'B', q: { text: 'Ce unitate de timp se scrie prescurtat „h”?', rostit: 'Ce unitate de timp se scrie prescurtat cu litera H?', var: ['ora', 'secunda', 'minutul'], corect: 'ora', bine: 'Bravo! H înseamnă ora. Secunda se scrie cu S, minutul cu min.', rau: 'Litera H este prescurtarea orei. Secunda are litera S, iar minutul primele trei litere.' }, s: { obiecte: [], creta: [] } },

  // Transformăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Din unități mai mari în unități mai mici transformăm prin înmulțire: înmulțim cu câte unități mici are o unitate mare. Trei zile au trei ori douăzeci și patru, adică șaptezeci și două de ore.', s: { obiecte: SCURTE(), creta: ['mai mare → mai mică: înmulțim', '3 zile = 3 × 24 h = 72 h'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Uneori facem doi pași. O oră are șaizeci de minute, iar fiecare minut are șaizeci de secunde. Șaizeci ori șaizeci fac trei mii șase sute de secunde.', s: { creta: ['1 h = 60 min', '60 min = 60 × 60 s = 3 600 s', '!1 h = 3 600 s'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Când durata are două unități, transformăm partea mare și adunăm partea mică. Trei ore și douăzeci și cinci de minute: o sută optzeci de minute plus douăzeci și cinci fac două sute cinci minute.', s: { obiecte: [], creta: ['3 h 25 min = 3 × 60 min + 25 min', '= 180 min + 25 min', '!3 h 25 min = 205 min'], cretaY: 130 } },
  { c: 'B', q: { text: '5 min = ? s', rostit: 'Câte secunde au cinci minute?', var: [300, 500, 65], corect: 300, bine: 'Bravo! Cinci ori șaizeci fac trei sute de secunde.', rau: 'Un minut are șaizeci de secunde, nu o sută. Cinci ori șaizeci fac trei sute.' }, s: { creta: ['5 min = ? s'], cretaY: 150 } },
  { c: 'B', q: { text: '2 h 40 min = ? min', rostit: 'Două ore și patruzeci de minute. Câte minute sunt?', var: [160, 240, 140], corect: 160, bine: 'Corect! O sută douăzeci de minute plus patruzeci fac o sută șaizeci.', rau: 'Două ore au o sută douăzeci de minute. Adunăm patruzeci: o sută șaizeci.' }, s: { creta: ['2 h 40 min = ? min'], cretaY: 150 } },
  { c: 'B', q: { text: '2 zile 6 h = ? h', rostit: 'Două zile și șase ore. Câte ore sunt?', var: [54, 26, 48], corect: 54, bine: 'Bravo! Două zile au patruzeci și opt de ore, plus șase fac cincizeci și patru.', rau: 'O zi are douăzeci și patru de ore. Două zile au patruzeci și opt, plus șase: cincizeci și patru.' }, s: { creta: ['2 zile 6 h = ? h'], cretaY: 150 } },

  // Intervalul de timp
  { cap: 4, c: 'B', poza: 'arata', t: 'Un interval de timp este timpul care trece de la un moment la altul. Are un moment de început, un moment de sfârșit și o durată.', s: { obiecte: [et('i1', 'începutul', 130, 110, '#bbf7d0'), { k: 'sag', w: '⟶', m: 50, c: '#fde68a', x: 312, y: 110 }, et('i2', 'sfârșitul', 494, 110, '#fecaca'), et('i3', 'durata = cât a trecut', 312, 210, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Trenul pleacă la ora opt și patruzeci și ajunge la ora unsprezece și cincisprezece. Mergem pe bucăți, prin orele fixe: douăzeci de minute până la nouă, două ore până la unsprezece și încă cincisprezece minute.', s: { obiecte: [digital('d1', '8:40', 150, 60, 34), ob('tren', '🚆', '', 312, 60, 60), digital('d2', '11:15', 474, 60, 34)], creta: ['8:40 → 9:00: 20 min', '9:00 → 11:00: 2 h', '11:00 → 11:15: 15 min'], cretaY: 140 } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm bucățile: douăzeci și cincisprezece fac treizeci și cinci de minute, plus două ore. Călătoria durează două ore și treizeci și cinci de minute.', s: { creta: ['8:40 → 9:00: 20 min', '9:00 → 11:00: 2 h', '11:00 → 11:15: 15 min', '!2 h 35 min'], cretaY: 140 } },
  { c: 'B', q: { text: 'Spectacolul: de la 17:30 la 19:10. Câte minute durează?', rostit: 'Spectacolul începe la ora șaptesprezece și treizeci și se termină la ora nouăsprezece și zece. Câte minute durează?', var: [100, 180, 80], corect: 100, bine: 'Bravo! Treizeci de minute până la optsprezece, o oră până la nouăsprezece, încă zece minute: o sută de minute.', rau: 'Pe bucăți: treizeci de minute, apoi șaizeci, apoi zece. Treizeci plus șaizeci plus zece fac o sută.' }, s: { obiecte: [ob('teatru', '🎭', '', 312, 70, 70)], creta: ['17:30 → 18:00 → 19:00 → 19:10'], cretaY: 160 } },
  { c: 'B', q: { text: 'Lecția: de la 10:15 la 10:50. Cât durează?', rostit: 'O lecție începe la ora zece și cincisprezece și se termină la ora zece și cincizeci. Cât durează?', var: ['35 min', '50 min', '65 min'], corect: '35 min', bine: 'Corect! Ora este aceeași, deci scădem minutele: cincizeci minus cincisprezece fac treizeci și cinci.', rau: 'Ora nu se schimbă, așa că scădem doar minutele: cincizeci minus cincisprezece fac treizeci și cinci de minute.' }, s: { obiecte: [digital('d1', '10:15', 200, 150, 40), digital('d2', '10:50', 424, 150, 40)], creta: [] } },

  // Ora de început și de sfârșit
  { cap: 5, c: 'B', poza: 'arata', t: 'Dacă știm când începe o activitate și cât durează, aflăm când se termină: adunăm durata. Antrenamentul începe la ora șaisprezece și patruzeci și cinci și durează o oră și jumătate.', s: { obiecte: [ob('inot', '🏊', '', 312, 70, 70)], creta: ['16:45 + 1 h = 17:45', '17:45 + 30 min = ?'], cretaY: 160 } },
  { c: 'B', q: { text: 'La ce oră se termină antrenamentul?', var: ['18 și 15', '17 și 75', '18 și 45'], corect: '18 și 15', bine: 'Corect! Cincisprezece minute ne duc la optsprezece fix, iar încă cincisprezece, la optsprezece și cincisprezece.', rau: 'O oră nu are șaptezeci și cinci de minute. De la șaptesprezece și patruzeci și cinci, cincisprezece minute ne duc la optsprezece, iar încă cincisprezece, la optsprezece și cincisprezece.' } },
  { c: 'B', poza: 'arata', t: 'Și drumul invers: filmul s-a terminat la ora douăzeci și zece și a durat o oră și patruzeci și cinci de minute. Scădem întâi ora întreagă, apoi minutele, trecând prin ora fixă. A început la optsprezece și douăzeci și cinci. Proba: adunăm durata și ajungem înapoi la douăzeci și zece.', s: { obiecte: [ob('film', '🎬', '', 312, 60, 60)], creta: ['20:10 − 1 h = 19:10', '19:10 − 10 min = 19:00', '19:00 − 35 min = 18:25', 'proba: 18:25 + 1 h 45 min = 20:10 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Filmul se termină la 21:05 și a durat 1 h 50 min. La ce oră a început?', rostit: 'Filmul se termină la ora douăzeci și unu și cinci minute și a durat o oră și cincizeci de minute. La ce oră a început?', var: ['19 și 15', '20 și 15', '19 și 55'], corect: '19 și 15', bine: 'Bravo! O oră înapoi ajungem la cinci minute după ora douăzeci. Încă cincizeci de minute înapoi: nouăsprezece și cincisprezece.', rau: 'Scădem întâi ora: ajungem la cinci minute după ora douăzeci. Apoi cinci minute până la douăzeci fix și încă patruzeci și cinci: nouăsprezece și cincisprezece.' }, s: { creta: ['21:05 − 1 h = ?', '? − 50 min = ?'], cretaY: 140 } },

  // Ceasul și cronometrul
  { cap: 6, c: 'B', poza: 'arata', t: 'Ceasul ne arată momentul, adică cât este ora. Cronometrul măsoară durata: îl pornim la start, îl oprim la sosire și citim timpul. Pe ecran apar întâi minutele, apoi, după două puncte, secundele.', s: { obiecte: [ob('ceas', '🕰️', 'Cât este ora?', 170, 110, 90), ob('cron', '⏱️', 'Cât a durat?', 454, 110, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aici cronometrul arată un minut și douăzeci și cinci de secunde. În secunde: șaizeci plus douăzeci și cinci fac optzeci și cinci de secunde.', s: { obiecte: [ob('cron', '⏱️', '', 140, 110, 80), digital('d1', '01:25', 400, 110, 56)], creta: ['01:25 = 1 min 25 s', '60 s + 25 s = 85 s'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'La o cursă, câștigă cine are timpul cel mai mic, pentru că a ajuns primul. Ca să comparăm doi timpi, îi scriem în aceeași unitate, de obicei în secunde.', s: { obiecte: [ob('a', '🏃', 'Ana: 01:05', 200, 120, 80), ob('b', '🏃‍♂️', 'Radu: 00:58', 424, 120, 80)], creta: [] } },
  { c: 'B', q: { text: 'Ana: 1 min 5 s. Radu: 58 s. Cine a alergat mai repede?', rostit: 'Ana a alergat într-un minut și cinci secunde, iar Radu în cincizeci și opt de secunde. Cine a alergat mai repede?', var: ['Radu', 'Ana', 'la fel'], corect: 'Radu', bine: 'Corect! Ana are șaizeci și cinci de secunde, Radu cincizeci și opt. Timpul mai mic câștigă: Radu.', rau: 'Transformăm: Ana are șaizeci și cinci de secunde. Radu are cincizeci și opt, mai puțin, deci a fost mai rapid.' } },
  { c: 'B', q: { text: 'Cu ce măsurăm cât durează o cursă de alergare?', var: ['cronometrul', 'calendarul', 'cântarul'], corect: 'cronometrul', bine: 'Bravo! Cronometrul pornește la start și se oprește la sosire.', rau: 'Durata unei curse o măsurăm cu cronometrul. Calendarul arată zilele, iar cântarul, masa.' }, s: { obiecte: [ob('cron', '⏱️', '', 312, 150, 110)] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: o oră nu are o sută de minute. Două ore și treizeci de minute nu fac două sute treizeci de minute, ci o sută douăzeci plus treizeci, adică o sută cincizeci.', s: { obiecte: [], creta: ['✘ 2 h 30 min = 230 min', '✔ 2 h 30 min = 120 min + 30 min = 150 min'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: nu scădem orele ca pe numere obișnuite. De la șaptesprezece și treizeci la nouăsprezece și zece nu trec o sută optzeci de minute. Mergem prin orele fixe: o oră și patruzeci de minute.', s: { creta: ['✘ 1910 − 1730 = 180', '✔ 17:30 → 18:00 → 19:00 → 19:10', '30 min + 1 h + 10 min = 1 h 40 min'], cretaY: 120 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: miezul nopții. Mihai se culcă la ora douăzeci și unu și se trezește la ora șapte. Până la miezul nopții sunt trei ore, apoi încă șapte. A dormit zece ore.', s: { obiecte: [ob('somn', '😴', '', 312, 60, 60)], creta: ['21:00 → 24:00: 3 h', '0:00 → 7:00: 7 h', '!3 h + 7 h = 10 h'], cretaY: 140 } },
  { c: 'B', q: { text: '1 min 5 s = ? s', rostit: 'Un minut și cinci secunde. Câte secunde sunt?', var: [65, 15, 105], corect: 65, bine: 'Corect! Șaizeci de secunde plus cinci fac șaizeci și cinci.', rau: 'Un minut are șaizeci de secunde. Șaizeci plus cinci fac șaizeci și cinci, nu cincisprezece.' }, s: { obiecte: [], creta: ['1 min 5 s = ? s'], cretaY: 150 } },
  { c: 'B', q: { text: 'Aluatul dospește de la 22:00 la 5:00. Câte ore?', rostit: 'Aluatul dospește de la ora douăzeci și două până la ora cinci dimineața. Câte ore dospește?', var: [7, 17, 27], corect: 7, bine: 'Bravo! Două ore până la miezul nopții și încă cinci: șapte ore.', rau: 'Trecem peste miezul nopții: două ore până la douăzeci și patru, apoi încă cinci. În total, șapte ore.' }, s: { obiecte: [ob('paine', '🍞', '', 312, 60, 60)], creta: ['22:00 → 24:00 → 5:00'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Programul școlii. Prima oră începe la ora opt. Avem trei ore de câte cincizeci de minute, iar între ele, două pauze de câte zece minute. La ce oră se termină a treia oră?', s: { obiecte: [['o1', 'ora 1: 50 min'], ['p1', 'pauză: 10 min'], ['o2', 'ora 2: 50 min'], ['p2', 'pauză: 10 min'], ['o3', 'ora 3: 50 min']].map(([k, w], i) => et(k, w, 312, 36 + i * 38, i % 2 ? '#bbf7d0' : '#bfdbfe', 18)), creta: ['3 × 50 min + 2 × 10 min = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '3 × 50 min + 2 × 10 min = ? min', rostit: 'Trei ore de câte cincizeci de minute și două pauze de câte zece minute. Câte minute sunt în total?', var: [170, 160, 180], corect: 170, bine: 'Corect! O sută cincizeci de minute de ore și douăzeci de minute de pauze fac o sută șaptezeci.', rau: 'Trei ori cincizeci fac o sută cincizeci. Două ori zece fac douăzeci. Împreună, o sută șaptezeci de minute.' } },
  { c: 'B', poza: 'arata', t: 'O sută șaptezeci de minute înseamnă două ore, adică o sută douăzeci de minute, și încă cincizeci. Pornind de la ora opt, a treia oră se termină la ora zece și cincizeci.', s: { creta: ['170 min = 120 min + 50 min = 2 h 50 min', '!8:00 + 2 h 50 min = 10:50'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cu ceasul aflu momentul, cu cronometrul durata. Înainte de calcul aduc totul la aceeași unitate și nu uit că o oră are șaizeci de minute.', s: { obiecte: [ob('ceas', '🕰️', 'ceasul', 200, 160, 100), ob('cron', '⏱️', 'cronometrul', 424, 160, 100)], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Un minut are 60 de secunde. O oră are 60 de minute. O zi are 24 de ore.', 'O săptămână are 7 zile. Un an are 12 luni, adică 365 sau 366 de zile.', 'Deceniul are 10 ani, secolul 100 de ani, mileniul 1 000 de ani.', 'Din unitatea mare în cea mică înmulțim, apoi adunăm restul.', 'Durata o calculăm pe bucăți, prin orele fixe.', 'Sfârșitul: începutul plus durata. Începutul: sfârșitul minus durata.', 'Ceasul arată momentul, cronometrul măsoară durata.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Interval de timp: timpul dintre două momente.', 'Durată: cât ține o activitate.', 'Cronometru: instrument care măsoară durata.', 'Deceniu: zece ani. Secol: o sută de ani. Mileniu: o mie de ani.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    '1 min = 60 s; 1 h = 60 min = 3 600 s; 1 zi = 24 h.',
    '1 săptămână = 7 zile; 1 lună = 28, 29, 30 sau 31 de zile; 1 an = 12 luni = 365 de zile (anul bisect: 366).',
    '1 deceniu = 10 ani; 1 secol = 100 de ani; 1 mileniu = 1 000 de ani.',
    'Din unități mai mari în unități mai mici înmulțim: 3 h 25 min = 3 × 60 min + 25 min = 205 min.',
    'Intervalul de timp are început, sfârșit și durată. Durata o calculăm pe bucăți, prin orele fixe.',
    'Sfârșitul = începutul + durata; începutul = sfârșitul − durata (proba prin adunare).',
    'Ceasul arată momentul; cronometrul măsoară durata (minute:secunde). La cursă, timpul mai mic câștigă.',
  ],
  cuvinte: [
    { cuvant: 'interval de timp', sens: 'timpul care trece de la un moment la altul' },
    { cuvant: 'durată', sens: 'cât ține o activitate' },
    { cuvant: 'cronometru', sens: 'instrument care măsoară durata' },
    { cuvant: 'deceniu', sens: 'perioadă de 10 ani' },
    { cuvant: 'secol', sens: 'perioadă de 100 de ani' },
    { cuvant: 'mileniu', sens: 'perioadă de 1 000 de ani' },
  ],
  intrebari: [
    { q: '4 h 10 min = ? min', r: '250 min' },
    { q: 'Cât durează o excursie de la 8:45 la 12:15?', r: '3 h 30 min' },
    { q: 'Cronometrul arată 01:40. Câte secunde sunt?', r: '100 s' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O oră are șaizeci de minute, nu o sută. Mergi pe bucăți, prin orele fixe, și adună bucățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('1 min = ? s', 'Câte secunde are un minut?', 60, [100, 10], 'Secundarul face o tură într-un minut.'),
    e('4 h = ? min', 'Câte minute au patru ore?', 240, [400, 64], 'O oră are șaizeci de minute.'),
    e('6 săptămâni = ? zile', 'Câte zile au șase săptămâni?', 42, [36, 60], 'O săptămână are șapte zile.'),
    e('Cu ce măsurăm durata unei curse?', undefined, 'cronometrul', ['calendarul', 'rigla'], 'Îl pornim la start și îl oprim la sosire.'),
    // mediu
    e('3 milenii = ? ani', 'Câți ani au trei milenii?', '3 000', ['300', '30'], 'Un mileniu are o mie de ani.'),
    e('2 h 45 min = ? min', 'Două ore și patruzeci și cinci de minute. Câte minute sunt?', 165, [245, 145], 'Două ore au o sută douăzeci de minute.'),
    e('3 zile 4 h = ? h', 'Trei zile și patru ore. Câte ore sunt?', 76, [34, 72], 'O zi are douăzeci și patru de ore.'),
    e('5 ani = ? luni', 'Câte luni au cinci ani?', 60, [50, 17], 'Un an are douăsprezece luni.'),
    e('Excursia: de la 9:45 la 13:20. Câte minute?', 'Excursia începe la ora nouă și patruzeci și cinci și se termină la ora treisprezece și douăzeci. Câte minute durează?', 215, [375, 195]),
    e('Cronometrul arată 02:10. Câte secunde sunt?', 'Cronometrul arată două minute și zece secunde. Câte secunde sunt?', 130, [210, 70], 'Două minute au o sută douăzeci de secunde.'),
    // de gândire
    e('Ora de desen începe la 11:20 și durează 50 min. Când se termină?', 'Ora de desen începe la unsprezece și douăzeci și durează cincizeci de minute. Când se termină?', '12 și 10', ['11 și 70', '12 și 20'], 'Patruzeci de minute te duc la ora fixă, apoi mai adaugi zece.'),
    e('Filmul se termină la 18:20 și a durat 1 h 35 min. Când a început?', 'Filmul se termină la ora optsprezece și douăzeci și a durat o oră și treizeci și cinci de minute. Când a început?', '16 și 45', ['17 și 45', '16 și 55'], 'Scade ora întreagă, apoi minutele, trecând prin ora fixă.'),
    e('Elena: 1 min 12 s. Dan: 75 s. Cu câte secunde a fost Elena mai rapidă?', 'Elena a înotat într-un minut și douăsprezece secunde, iar Dan în șaptezeci și cinci de secunde. Cu câte secunde a fost Elena mai rapidă?', 3, [63, 13], 'Transformă timpul Elenei în secunde.'),
    e('Câte minute are o zi?', undefined, '1 440', ['2 400', '240'], 'O zi are douăzeci și patru de ore, fiecare de câte șaizeci de minute.'),
  ];
}
