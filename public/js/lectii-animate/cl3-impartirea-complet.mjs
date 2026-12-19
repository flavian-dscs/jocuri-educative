// Matematică, clasa a III-a (varianta Completă): Împărțirea: termenii (deîmpărțit, împărțitor, cât), scăderea repetată (și cu zeci),
// împărțirea în părți egale și în grupe, operația inversă înmulțirii, cele două probe, aflarea deîmpărțitului și a împărțitorului,
// cazurile speciale (la 1, la el însuși, zero împărțit, împărțirea la zero nu are sens, ordinea nu se schimbă),
// „de câte ori mai puțin” față de „cu atât mai puțin”, probleme din viața reală. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-impartirea-complet', baza: 'cl3-impartirea', titlu: 'Împărțirea: scădere repetată și sora înmulțirii', icon: '➗', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-impartirea-scadere-repetata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
// termenii împărțirii: 20 : 4 = 5
const TERMENI = [
  { k: 'd', w: '20', m: 56, x: 140, y: 110 }, { k: 'op', w: ':', m: 56, x: 230, y: 110 }, { k: 'i', w: '4', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'cat', w: '5', m: 56, x: 470, y: 110, c: '#86efac' },
  { k: 'ld', w: 'deîmpărțitul', box: true, bg: '#fde68a', m: 20, x: 140, y: 200 },
  { k: 'li', w: 'împărțitorul', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lc', w: 'câtul', box: true, bg: '#bbf7d0', m: 20, x: 470, y: 200 },
];
const caseta = (k, w, l, y, bg) => ({ k, w, l, box: true, bg, m: 24, x: 312, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm împărțirea pe larg: ce înseamnă, cum se numesc termenii ei, cum facem proba și ce reguli speciale are.' },
  { c: 'C', poza: 'gandeste', t: 'Împărțirea o știu din tabla înmulțirii. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri frumoase! Începem cu numele. În douăzeci împărțit la patru egal cinci, douăzeci este deîmpărțitul, patru este împărțitorul, iar rezultatul, cinci, se numește cât.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Deîmpărțitul este numărul pe care îl împărțim. Împărțitorul ne spune la câți împărțim sau câte punem într-o grupă. Câtul este rezultatul.' },
  { c: 'B', q: { text: 'În 36 : 9 = 4, cum se numește 9?', rostit: 'În treizeci și șase împărțit la nouă egal patru, cum se numește numărul nouă?', var: ['împărțitorul', 'deîmpărțitul', 'câtul'], corect: 'împărțitorul', bine: 'Corect! Nouă stă după semnul împărțirii: este împărțitorul. Treizeci și șase este deîmpărțitul, iar patru este câtul.', rau: 'Numărul de după semnul împărțirii este împărțitorul. Primul număr, treizeci și șase, este deîmpărțitul, iar rezultatul, patru, este câtul.' }, s: { obiecte: [], creta: ['36 : 9 = 4'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul înțeles: împărțirea este o scădere repetată. Un iepuraș are cincisprezece morcovi și mănâncă trei pe zi. Scădem câte trei, până nu mai rămâne niciun morcov.', s: { obiecte: [...morcovi(5), axa(15, 3, 5)], creta: ['15 − 3 − 3 − 3 − 3 − 3 = 0'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Am scăzut trei de cinci ori, deci cincisprezece împărțit la trei egal cinci. Câtul ne arată de câte ori încape împărțitorul în deîmpărțit.', s: { creta: ['15 − 3 − 3 − 3 − 3 − 3 = 0', '!15 : 3 = 5'], cretaY: 280 } },
  { c: 'B', q: { text: 'De câte ori încape 6 în 24?', rostit: 'De câte ori putem scădea șase din douăzeci și patru, până ajungem la zero?', var: [4, 3, 18], corect: 4, bine: 'Bravo! Douăzeci și patru, optsprezece, doisprezece, șase, zero: patru sărituri. Deci douăzeci și patru împărțit la șase egal patru.', rau: 'Numărăm săriturile: douăzeci și patru, optsprezece, doisprezece, șase, zero. Sunt patru sărituri.' }, s: { obiecte: [axa(24, 6, 4)], creta: ['24 − 6 − 6 − … = 0'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Scăderea repetată merge și cu numere mai mari, dacă scădem zeci. Șaizeci împărțit la douăzeci: șaizeci, patruzeci, douăzeci, zero. Am scăzut de trei ori, deci câtul este trei.', s: { obiecte: [], creta: ['60 − 20 − 20 − 20 = 0', '!60 : 20 = 3'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Al doilea înțeles: împărțirea în părți egale. Optsprezece creioane la trei copii: fiecare primește șase. Și în grupe: optsprezece creioane în cutii de câte trei, ies șase cutii.', s: { obiecte: [caseta('i1', 'Cât primește fiecare?', '18 creioane la 3 copii → câte 6', 90, '#bfdbfe'), caseta('i2', 'Câte grupe ies?', '18 creioane, câte 3 în cutie → 6 cutii', 220, '#fde68a')], creta: [] } },
  { c: 'B', q: { text: 'Mama împarte 28 de nuci la 4 copii. Câte primește fiecare?', rostit: 'Mama împarte douăzeci și opt de nuci, în mod egal, la patru copii. Câte nuci primește fiecare?', var: [7, 24, 32], corect: 7, bine: 'Bravo! Douăzeci și opt împărțit la patru egal șapte, pentru că șapte ori patru fac douăzeci și opt.', rau: 'Împărțim în părți egale: douăzeci și opt împărțit la patru egal șapte. Verificăm: șapte ori patru fac douăzeci și opt.' }, s: { obiecte: [{ k: 'nuci', e: '🌰', m: 90, x: 312, y: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Al treilea înțeles: împărțirea este operația inversă înmulțirii. Din șase ori șapte egal patruzeci și doi obținem două împărțiri: patruzeci și doi împărțit la șapte egal șase și patruzeci și doi împărțit la șase egal șapte.', s: { obiecte: [], creta: ['6 × 7 = 42', '42 : 7 = 6', '42 : 6 = 7'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'De aceea, proba împărțirii o facem prin înmulțire: câtul ori împărțitorul trebuie să dea deîmpărțitul. Mai există și o probă prin împărțire: deîmpărțitul împărțit la cât dă împărțitorul.', s: { creta: ['42 : 7 = 6', 'proba prin înmulțire: 6 × 7 = 42 ✓', 'proba prin împărțire: 42 : 6 = 7 ✓'], cretaY: 110 } },
  { c: 'B', q: { text: '54 : 9 = 6. Proba: 6 × 9 = ?', rostit: 'Cincizeci și patru împărțit la nouă egal șase. Facem proba: șase ori nouă. Cât fac?', var: [54, 15, 63], corect: 54, bine: 'Corect! Am obținut deîmpărțitul, cincizeci și patru, deci împărțirea a fost bună.', rau: 'Șase ori nouă egal cincizeci și patru. E chiar deîmpărțitul, deci împărțirea a fost corectă.' }, s: { creta: ['54 : 9 = 6', 'proba: 6 × 9 = ?'], cretaY: 140 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum aflăm numere ascunse, împreună. Un număr împărțit la șapte dă opt. Care este deîmpărțitul? Spune tu.', s: { creta: ['? : 7 = 8'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Deîmpărțitul îl aflu cu înmulțirea: câtul ori împărțitorul. Opt ori șapte egal cincizeci și șase!', s: { creta: ['? : 7 = 8', '? = 8 × 7', '!? = 56'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Proba: cincizeci și șase împărțit la șapte egal opt. Acum lipsește împărțitorul: patruzeci împărțit la un număr dă cinci.', s: { creta: ['40 : ? = 5'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Caut în tabla înmulțirii: cinci ori opt egal patruzeci. Deci numărul este opt?' },
  { c: 'B', poza: 'arata', t: 'Corect! Și se poate și mai direct: împărțitorul îl aflăm împărțind deîmpărțitul la cât. Patruzeci împărțit la cinci egal opt.', s: { creta: ['40 : ? = 5', '? = 40 : 5', '!? = 8'], cretaY: 110 } },
  { c: 'B', q: { text: '63 : ? = 9', rostit: 'Șaizeci și trei împărțit la un număr dă nouă. Care este împărțitorul?', var: [7, 54, 72], corect: 7, bine: 'Bravo! Șaizeci și trei împărțit la nouă egal șapte. Proba: șapte ori nouă egal șaizeci și trei.', rau: 'Împărțim deîmpărțitul la cât: șaizeci și trei împărțit la nouă egal șapte. Proba: șaizeci și trei împărțit la șapte dă nouă.' }, s: { creta: ['63 : ? = 9'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva reguli speciale, la care mulți greșesc. Prima: un număr împărțit la unu rămâne același. Opt bomboane date unui singur copil: le primește pe toate opt.', s: { obiecte: [], creta: ['8 : 1 = 8'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A doua: un număr împărțit la el însuși dă unu. Opt bomboane la opt copii: fiecare primește câte una.', s: { creta: ['8 : 1 = 8', '8 : 8 = 1'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A treia: zero împărțit la orice număr dă zero. Dacă nu ai nicio bomboană, fiecare copil primește zero. Dar atenție: nu împărțim niciodată la zero! Împărțirea la zero nu are sens.', s: { creta: ['8 : 1 = 8', '8 : 8 = 1', '0 : 5 = 0', '5 : 0 → NU se poate!'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care împărțire NU se poate face?', rostit: 'Care dintre aceste împărțiri nu se poate face?', var: ['7 : 0', '0 : 7', '7 : 7'], corect: '7 : 0', bine: 'Corect! La zero nu împărțim niciodată. Zero împărțit la șapte dă zero, iar șapte împărțit la șapte dă unu.', rau: 'Împărțirea la zero nu are sens. Celelalte se pot face: zero împărțit la șapte dă zero, iar șapte împărțit la șapte dă unu.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: la înmulțire putem schimba ordinea factorilor, dar la împărțire nu! Doisprezece împărțit la trei egal patru, dar trei împărțit la doisprezece e cu totul altceva. Deîmpărțitul stă mereu primul.', s: { creta: ['4 × 3 = 3 × 4 ✓', '12 : 3 = 4', '3 : 12 → altceva!'], cretaY: 120 } },
  { c: 'B', q: { text: '0 : 9 = ?', rostit: 'Zero împărțit la nouă. Cât fac?', var: [0, 9, 1], corect: 0, bine: 'Bravo! Zero împărțit la orice număr dă zero: nu ai ce împărți.', rau: 'Dacă împarți nimic la nouă copii, fiecare primește nimic. Zero împărțit la nouă egal zero.' }, s: { creta: ['0 : 9 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În probleme, împărțirea se ascunde în expresia de câte ori mai puțin. Un ghiozdan costă șaizeci și patru de lei, iar un penar costă de opt ori mai puțin. De opt ori mai puțin înseamnă că împărțim la opt.', s: { obiecte: [{ k: 'g', e: '🎒', l: '64 de lei', m: 80, x: 200, y: 100 }, { k: 'pen', e: '✏️', l: 'de 8 ori mai puțin', m: 80, x: 430, y: 100 }], creta: ['64 : 8 = 8 lei'], cretaY: 260 } },
  { c: 'B', q: { text: 'Un raft are 45 de cărți, altul de 5 ori mai puține. Câte cărți are al doilea?', rostit: 'Un raft are patruzeci și cinci de cărți. Alt raft are de cinci ori mai puține. Câte cărți are al doilea raft?', var: [9, 40, 50], corect: 9, bine: 'Corect! De cinci ori mai puține înseamnă că împărțim la cinci: patruzeci și cinci împărțit la cinci egal nouă cărți.', rau: 'De cinci ori mai puține nu înseamnă să scădem cinci. Împărțim la cinci: patruzeci și cinci împărțit la cinci egal nouă.' }, s: { obiecte: [{ k: 'carti', e: '📚', m: 90, x: 312, y: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție la diferență! Cu cinci mai puține înseamnă că scădem cinci. De cinci ori mai puține înseamnă că împărțim la cinci.', s: { obiecte: [], creta: ['cu 5 mai puțin → scădem: 45 − 5 = 40', 'de 5 ori mai puțin → împărțim: 45 : 5 = 9'], cretaY: 140 } },
  { c: 'B', q: { text: '🚌 32 de copii merg în excursie, în grupe de câte 4. Câte grupe se formează?', rostit: 'La o excursie merg treizeci și doi de copii, în grupe de câte patru. Fiecare grupă are un ghid. Câte grupe se formează?', var: [8, 28, 36], corect: 8, bine: 'Bravo! Treizeci și doi împărțit la patru egal opt grupe, deci e nevoie de opt ghizi.', rau: 'Facem grupe egale de câte patru, deci împărțim: treizeci și doi împărțit la patru egal opt grupe.' }, s: { obiecte: [{ k: 'bus', e: '🚌', m: 90, x: 312, y: 110 }], creta: ['32 : 4 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împărțirea este scădere repetată și inversa înmulțirii, iar proba o fac cu înmulțirea. Și nu împart niciodată la zero!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce știm acum despre împărțire.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea', randuri: ['Termenii: deîmpărțitul, împărțitorul și câtul.', 'Scădere repetată: 15 − 3 − 3 − 3 − 3 − 3 = 0, deci 15 : 3 = 5.', 'Este inversa înmulțirii. Proba: câtul ori împărțitorul dă deîmpărțitul.', 'Un număr împărțit la 1 rămâne același; împărțit la el însuși dă 1.', '0 împărțit la orice număr dă 0. La 0 nu împărțim niciodată!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută înmulțirea potrivită sau numără de câte ori poți scădea împărțitorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('18 − 6 − 6 − 6 = 0, deci 18 : 6 = ?', 'Optsprezece minus șase minus șase minus șase egal zero. Cât face optsprezece împărțit la șase?', 3, [6, 12], 'Numără de câte ori ai scăzut șase.'),
    b('În 45 : 5 = 9, câtul este…', 'În patruzeci și cinci împărțit la cinci egal nouă, care este câtul?', 9, [5, 45], 'Câtul este rezultatul împărțirii.'),
    b('🍎 24 de mere la 6 copii. Câte primește fiecare?', 'Împărțim douăzeci și patru de mere, în mod egal, la șase copii. Câte mere primește fiecare?', 4, [18, 30]),
    // mediu
    e('Câtul este 5, împărțitorul este 9. Deîmpărțitul = ?', 'Câtul este cinci, iar împărțitorul este nouă. Care este deîmpărțitul?', 45, [14, 4], 'Deîmpărțitul este câtul ori împărțitorul.'),
    e('56 : ? = 8', 'Cincizeci și șase împărțit la un număr dă opt. Care este împărțitorul?', 7, [48, 64], 'Împarte deîmpărțitul la cât.'),
    e('17 : 1 = ?', 'Șaptesprezece împărțit la unu. Cât fac?', 17, [1, 0], 'Un număr împărțit la unu rămâne același.'),
    // de gândire
    e('Un tricou costă 36 de lei, o șapcă de 4 ori mai puțin. Cât costă șapca?', 'Un tricou costă treizeci și șase de lei. O șapcă costă de patru ori mai puțin. Cât costă șapca?', 9, [32, 40], 'De câte ori mai puțin înseamnă că împărțim.'),
    e('Care împărțire nu are sens?', null, '6 : 0', ['0 : 6', '6 : 6'], 'La zero nu împărțim niciodată.'),
  ];
}
