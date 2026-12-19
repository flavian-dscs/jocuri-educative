// Matematică, clasa a III-a: Împărțirea ca scădere repetată (pe axa numerelor) și ca operație inversă înmulțirii: cele două înțelesuri, proba împărțirii, aflarea deîmpărțitului. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-impartirea', titlu: 'Împărțirea: scădere repetată și sora înmulțirii', icon: '➗', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-impartirea-scadere-repetata'] };
export const CAPITOLE = ['Pornim', 'Scădem', 'Sora înmulțirii', 'Încearcă tu', 'Regula'];

// axa numerelor de la 0 la `max`, cu `salturi` sărituri înapoi, câte `pas` fiecare, pornind de la `max`
const axa = (max, pas, salturi) => {
  const X = (v) => 30 + (v * 540) / max;
  let c = '<line x1="20" y1="80" x2="580" y2="80" stroke="#fff" stroke-width="3"/>';
  for (let v = 0; v <= max; v++) c += `<line x1="${X(v)}" y1="${v % pas ? 74 : 68}" x2="${X(v)}" y2="${v % pas ? 86 : 92}" stroke="#fff" stroke-width="2"/>`;
  for (let v = 0; v <= max; v += pas) c += `<text x="${X(v)}" y="114" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">${v}</text>`;
  for (let j = 0; j < salturi; j++) {
    const a = X(max - j * pas), b = X(max - (j + 1) * pas);
    c += `<path d="M${a},70 Q${(a + b) / 2},${10} ${b},70" fill="none" stroke="#f97316" stroke-width="4"/><circle cx="${b}" cy="70" r="5" fill="#f97316"/>`;
  }
  return { k: 'axa', img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120">${c}</svg>`)}`, m: 600, h: 120, x: 312, y: 185 };
};
const MORCOVI = Array.from({ length: 15 }, (_, i) => ({ k: `m${i}`, e: '🥕', m: 30, x: 50 + i * 32 + Math.floor(i / 3) * 16, y: 60 }));
const morcovi = (mancati) => MORCOVI.map((o, i) => (i >= 15 - mancati * 3 ? { ...o, tai: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi privim împărțirea cu alți ochi: ca pe o scădere repetată și ca pe sora înmulțirii.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja să împart cu tabla înmulțirii. Mai e ceva de aflat?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Azi afli de ce funcționează împărțirea. Și înveți cum să verifici {singur} orice împărțire.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un iepuraș are cincisprezece morcovi. În fiecare zi mănâncă trei. În câte zile termină morcovii?', s: { obiecte: [...morcovi(0), axa(15, 3, 0)], creta: ['15 : 3 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Scădem câte trei, până nu mai rămâne nimic. Cincisprezece minus trei, doisprezece. Minus trei, nouă. Minus trei, șase. Minus trei, trei. Minus trei, zero.', s: { obiecte: [...morcovi(5), axa(15, 3, 5)], creta: ['15 − 3 − 3 − 3 − 3 − 3 = 0'] } },
  { c: 'B', poza: 'bucuros', t: 'Am scăzut trei de cinci ori. Deci cincisprezece împărțit la trei egal cinci. Iepurașul termină morcovii în cinci zile.', s: { creta: ['15 − 3 − 3 − 3 − 3 − 3 = 0', '!15 : 3 = 5'], cretaY: 280 } },
  { c: 'B', q: { text: 'De câte ori scădem 4 din 20, până la 0?', rostit: 'De câte ori putem scădea patru din douăzeci, până ajungem la zero?', var: [5, 4, 6], corect: 5, bine: 'Bravo! Douăzeci, șaisprezece, doisprezece, opt, patru, zero: de cinci ori. Deci douăzeci împărțit la patru egal cinci.', rau: 'Numărăm săriturile: douăzeci, șaisprezece, doisprezece, opt, patru, zero. Sunt cinci sărituri.' }, s: { obiecte: [axa(20, 4, 5)], creta: ['20 − 4 − 4 − … = 0'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Împărțirea răspunde la două întrebări. Prima: cât primește fiecare? Douăzeci de bomboane la patru copii, fiecare primește cinci. A doua: câte grupe ies? Douăzeci de bomboane în pungi de câte patru, ies cinci pungi.', s: { obiecte: [{ k: 'i1', w: 'Cât primește fiecare?', l: '20 la 4 copii → câte 5', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 90 }, { k: 'i2', w: 'Câte grupe de câte 4?', l: '20 în pungi de câte 4 → 5 pungi', box: true, bg: '#fde68a', m: 26, x: 312, y: 220 }], creta: [] } },
  { c: 'B', q: { text: '🥚 24 de ouă în cofraje de câte 6. Ce operație?', rostit: 'Avem douăzeci și patru de ouă și le punem în cofraje de câte șase. Ce operație ne arată câte cofraje ne trebuie?', var: ['24 : 6', '24 − 6', '24 × 6'], corect: '24 : 6', bine: 'Corect! Căutăm câte grupe de câte șase ies din douăzeci și patru: patru cofraje.', rau: 'Facem grupe egale de câte șase, deci împărțim: douăzeci și patru împărțit la șase egal patru.' }, s: { obiecte: [{ k: 'ou', e: '🥚', m: 90, x: 312, y: 140 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum gândește-te invers. Dacă cinci ori trei fac cincisprezece, atunci cincisprezece împărțit la trei fac cinci. Înmulțirea și împărțirea se desfac una pe alta.', s: { obiecte: [], creta: ['5 × 3 = 15', '15 : 3 = 5', '15 : 5 = 3'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'De aceea, o împărțire o verificăm cu o înmulțire. Înmulțim câtul cu împărțitorul și trebuie să obținem deîmpărțitul. Această verificare se numește proba.', s: { creta: ['56 : 7 = 8', 'proba: 8 × 7 = 56 ✓'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ana a scris 42 : 6 = 8. Facem proba. Este corect?', rostit: 'Ana a scris: patruzeci și doi împărțit la șase egal opt. Facem proba: opt ori șase. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Opt ori șase egal patruzeci și opt, nu patruzeci și doi. Rezultatul corect este șapte.', rau: 'Opt ori șase egal patruzeci și opt, nu patruzeci și doi. Deci Ana a greșit: corect este șapte, pentru că șapte ori șase egal patruzeci și doi.' }, s: { creta: ['42 : 6 = 8 ?', 'proba: 8 × 6 = ?'] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu știu numărul pe care îl împart?', s: { creta: ['? : 4 = 6'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Îl aflăm tot cu înmulțirea! Un număr împărțit la patru dă șase. Atunci numărul este șase ori patru, adică douăzeci și patru. Proba: douăzeci și patru împărțit la patru egal șase.', s: { creta: ['? : 4 = 6', '? = 6 × 4', '!? = 24'], cretaY: 100 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Folosește scăderea repetată sau înmulțirea, cum îți vine mai ușor.', s: { creta: [] } },
  { c: 'B', q: { text: '? : 5 = 9', rostit: 'Un număr împărțit la cinci dă nouă. Care este numărul?', var: [45, 14, 4], corect: 45, bine: 'Perfect! Nouă ori cinci egal patruzeci și cinci. Proba: patruzeci și cinci împărțit la cinci egal nouă.', rau: 'Înmulțim: nouă ori cinci egal patruzeci și cinci. Acesta este numărul.' }, s: { creta: ['? : 5 = 9'], cretaY: 150 } },
  { c: 'B', q: { text: '🍪 18 biscuiți, câte 3 pe farfurie. Câte farfurii?', rostit: 'Avem optsprezece biscuiți și punem câte trei pe o farfurie. De câte farfurii avem nevoie?', var: [6, 15, 21], corect: 6, bine: 'Corect! Optsprezece împărțit la trei egal șase farfurii.', rau: 'Scădem câte trei: optsprezece, cincisprezece, doisprezece, nouă, șase, trei, zero. De șase ori, deci șase farfurii.' }, s: { obiecte: [{ k: 'bi', e: '🍪', m: 90, x: 312, y: 120 }], creta: ['18 : 3 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împărțirea este o scădere repetată, iar proba o fac cu înmulțirea.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele două fețe ale împărțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea', randuri: ['Scădere repetată: 15 − 3 − 3 − 3 − 3 − 3 = 0, deci 15 : 3 = 5.', 'Împărțirea este operația inversă înmulțirii.', 'Proba: câtul ori împărțitorul dă deîmpărțitul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numără de câte ori poți scădea împărțitorul. Sau caută înmulțirea potrivită.' });
  return [
    e('12 − 4 − 4 − 4 = 0, deci 12 : 4 = ?', 'Doisprezece minus patru minus patru minus patru egal zero. Cât face doisprezece împărțit la patru?', 3, [4, 8]),
    e('35 : 7 = 5. Proba: 5 × 7 = ?', 'Treizeci și cinci împărțit la șapte egal cinci. Facem proba: cinci ori șapte. Cât fac?', 35, [12, 5]),
    e('? : 3 = 8', 'Un număr împărțit la trei dă opt. Care este numărul?', 24, [11, 5]),
    e('🎈 30 de baloane, câte 5 într-un buchet. Câte buchete?', 'Avem treizeci de baloane și facem buchete de câte cinci. Câte buchete ies?', 6, [25, 35]),
    e('Proba împărțirii se face prin…', null, 'înmulțire', ['adunare', 'scădere']),
    e('72 : 8 = ?', 'Șaptezeci și doi împărțit la opt. Cât fac?', 9, [8, 7]),
  ];
}
