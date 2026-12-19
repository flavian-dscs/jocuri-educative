// Matematică, clasa a III-a: Adunarea și scăderea până la 10 000, cu trecere peste ordin, pe larg: termenii (termeni, sumă,
// descăzut, scăzător, diferență), adunarea în coloană cu mai multe treceri, scăderea cu desfacerea unui ordin și cu zerouri în descăzut,
// capcanele (așezarea greșită, scăderea cifrei mici din cea mare), proba adunării și a scăderii, estimarea prin rotunjire,
// probleme cu două operații și „cu … mai mult”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-cu-10000-complet', baza: 'cl3-adunare-scadere-cu-10000', titlu: 'Adunăm și scădem până la 10 000, cu trecere', icon: '🧮', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-cu-trecere-10000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// calculul în coloană, cu mii (M), sute (S), zeci (Z) și unități (U)
// sus = cifrele mici scrise deasupra (ce mutăm sau ce rămâne după ce desfacem); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['m', 's', 'z', 'u'];
const X = { m: 100, s: 160, z: 220, u: 280 };
const CUL = { m: '#86efac', s: '#f9a8d4', z: '#93c5fd', u: '#fde68a' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 50, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(4, ' '); return { m: c[0], s: c[1], z: c[2], u: c[3] }; };
const coloana = (a, b, semn, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 24, c: CUL[p], x: X[p], y: 24 })),
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 28, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', semn, 45, 160),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 290, h: 6, x: 180, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 475, y: 80 + i * 60 }));
// numele termenilor, sub o operație scrisă pe un rând
const termeni = (y, nume) => nume.map(([w, x, bg]) => ({ k: `t${w}${y}`, w, box: true, bg, m: 18, x, y }));
const OP = (k, w, y) => ({ k, w, m: 44, x: 312, y });

// adunarea 4587 + 2736 = 7323
const A1 = { sus: { z: 1, s: 1 }, r: { u: 3, z: 2 } };
const A2 = { sus: { z: 1, s: 1, m: 1 }, r: { u: 3, z: 2, s: 3, m: 7 } };
// scăderea 8213 − 4675 = 3538
const S1 = { sus: { z: 0, u: 13 }, tai: ['z', 'u'] };
const S2 = { sus: { s: 1, z: 10, u: 13 }, tai: ['s', 'z', 'u'] };
const S3 = { sus: { m: 7, s: 11, z: 10, u: 13 }, tai: ['m', 's', 'z', 'u'] };
// scăderea 7004 − 2386 = 4618
const Z1 = { sus: { m: 6, s: 10 }, tai: ['m', 's'] };
const Z2 = { sus: { m: 6, s: 9, z: 9, u: 14 }, tai: ['m', 's', 'z', 'u'] };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere de patru cifre cu trecere peste ordin. Învățăm și numele exacte ale numerelor, proba și estimarea.' },
  { c: 'C', poza: 'gandeste', t: 'Trecere peste ordin înseamnă atunci când o coloană trece de nouă?' },
  { c: 'B', poza: 'arata', t: 'Da. La adunare, zece dintr-un ordin se mută ca unu în ordinul din stânga. La scădere, când sus avem prea puțin, desfacem unu din ordinul din stânga în zece.', s: { obiecte: [], creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Acum numele. La adunare, numerele adunate se numesc termeni, iar rezultatul este suma. La scădere avem descăzutul, din care scădem, scăzătorul, pe care îl scădem, și diferența, adică rezultatul.', s: { obiecte: [OP('op1', '2500 + 1300 = 3800', 70), ...termeni(130, [['termen', 175, '#bfdbfe'], ['termen', 330, '#bfdbfe'], ['suma', 470, '#bbf7d0']]), OP('op2', '7000 − 2500 = 4500', 230), ...termeni(290, [['descăzut', 175, '#fde68a'], ['scăzător', 330, '#fbcfe8'], ['diferența', 470, '#bbf7d0']])], creta: [] } },
  { c: 'B', q: { text: 'În 7000 − 2500 = 4500, ce este 2500?', rostit: 'În scăderea șapte mii minus două mii cinci sute egal patru mii cinci sute, cum se numește două mii cinci sute?', var: ['scăzătorul', 'descăzutul', 'diferența'], corect: 'scăzătorul', bine: 'Corect! Două mii cinci sute este numărul pe care îl scădem, adică scăzătorul.', rau: 'Descăzutul este primul număr, din care scădem. Numărul pe care îl scădem este scăzătorul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi o adunare: patru mii cinci sute optzeci și șapte plus două mii șapte sute treizeci și șase. Scriem unitățile sub unități, zecile sub zeci și începem din dreapta.', s: { obiecte: coloana(4587, 2736, '+'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unități: șapte plus șase fac treisprezece. Scriem trei și mutăm o zece. Zeci: unu plus opt plus trei fac doisprezece. Scriem doi și mutăm o sută.', s: { obiecte: [...coloana(4587, 2736, '+', A1), ...pasi(['U: 7 + 6 = 13', 'Z: 1 + 8 + 3 = 12'])] } },
  { c: 'B', q: { text: 'Sute: 1 + 5 + 7 = ?', rostit: 'La sute: unu plus cinci plus șapte. Cât fac?', var: [13, 12, 3], corect: 13, bine: 'Bravo! Scriem trei la sute și mutăm o mie la mii, pentru că zece sute fac o mie.', rau: 'Nu uita suta mutată: unu plus cinci fac șase, plus șapte fac treisprezece. Scriem trei și mutăm unu la mii.' }, s: { obiecte: coloana(4587, 2736, '+', { ...A1, lum: 's' }) } },
  { c: 'B', poza: 'bucuros', t: 'La mii: unu plus patru plus doi fac șapte. Suma este șapte mii trei sute douăzeci și trei. Am trecut peste ordin de trei ori!', s: { obiecte: [...coloana(4587, 2736, '+', A2), ...pasi(['U: 7 + 6 = 13', 'Z: 1 + 8 + 3 = 12', 'S: 1 + 5 + 7 = 13', 'M: 1 + 4 + 2 = 7'])] } },
  { c: 'B', poza: 'arata', t: 'Acum o scădere: opt mii două sute treisprezece minus patru mii șase sute șaptezeci și cinci. La unități, din trei nu putem lua cinci. Desfacem o zece: zecile rămân zero, iar unitățile devin treisprezece. Treisprezece minus cinci fac opt.', s: { obiecte: [...coloana(8213, 4675, '−', { ...S1, r: { u: 8 } }), ...pasi(['Desfacem 1 zece', 'U: 13 − 5 = 8'])] } },
  { c: 'B', poza: 'arata', t: 'La zeci, din zero nu putem lua șapte. Desfacem o sută: sutele rămân una, iar zecile devin zece. Zece minus șapte fac trei.', s: { obiecte: [...coloana(8213, 4675, '−', { ...S2, r: { u: 8, z: 3 } }), ...pasi(['Desfacem 1 zece', 'U: 13 − 5 = 8', 'Desfacem 1 sută', 'Z: 10 − 7 = 3'])] } },
  { c: 'B', q: { text: 'Sute: 11 − 6 = ?', rostit: 'La sute, din unu nu putem lua șase, deci desfacem o mie. Unsprezece minus șase. Cât fac?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Scriem cinci la sute. La mii au rămas șapte.', rau: 'Din unsprezece luăm unu și ajungem la zece, apoi încă cinci: rămân cinci.' }, s: { obiecte: coloana(8213, 4675, '−', { ...S3, r: { u: 8, z: 3 }, lum: 's' }) } },
  { c: 'B', poza: 'arata', t: 'La mii, șapte minus patru fac trei. Diferența este trei mii cinci sute treizeci și opt.', s: { obiecte: coloana(8213, 4675, '−', { ...S3, r: { u: 8, z: 3, s: 5, m: 3 } }), creta: ['!8213 − 4675 = 3538'], cretaY: 300 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel mai greu caz are zerouri în descăzut. Șapte mii patru minus două mii trei sute optzeci și șase. Tu conduci, eu scriu. Ce facem la unități?', s: { obiecte: coloana(7004, 2386, '−', { lum: 'u' }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Din patru nu pot lua șase. La zeci și la sute e zero, deci merg până la mii. Desfac o mie: rămân șase mii, iar sutele devin zece.', s: { obiecte: coloana(7004, 2386, '−', Z1) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Din cele zece sute desfacem una: rămân nouă sute, iar zecile devin zece. Din cele zece zeci desfacem una: rămân nouă zeci, iar unitățile devin paisprezece.', s: { obiecte: [...coloana(7004, 2386, '−', Z2), ...pasi(['7 mii → 6 mii', '10 sute → 9 sute', '10 zeci → 9 zeci', '4 unități → 14'])] } },
  { c: 'B', q: { text: '7004 − 2386 = ?', rostit: 'Acum scazi: paisprezece minus șase, nouă minus opt, nouă minus trei, șase minus doi. Ce rezultat obții?', var: [4618, 5618, 4628], corect: 4618, bine: 'Bravo! Opt, unu, șase și patru: patru mii șase sute optsprezece.', rau: 'Paisprezece minus șase fac opt, nouă minus opt fac unu, nouă minus trei fac șase, șase minus doi fac patru. Patru mii șase sute optsprezece.' }, s: { obiecte: coloana(7004, 2386, '−', Z2) } },
  { c: 'B', poza: 'arata', t: 'Acum o adunare pe care o faci {singur}: o mie nouă sute nouăzeci și opt plus două mii opt sute șapte.', s: { obiecte: coloana(1998, 2807, '+'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Opt plus șapte fac cincisprezece: scriu cinci. Nouă plus zero fac nouă. Nouă plus opt fac șaptesprezece: scriu șapte și mut unu. La mii, unu plus doi plus unu fac patru. Patru mii șapte sute nouăzeci și cinci!', s: { obiecte: coloana(1998, 2807, '+', { sus: { m: 1 }, r: { u: 5, z: 9, s: 7, m: 4 } }) } },
  { c: 'B', poza: 'arata', t: 'Aproape! La unități ai scris cinci, dar ai uitat să muți zecea. La zeci: unu plus nouă plus zero fac zece, scriem zero și mutăm unu. La sute: unu plus nouă plus opt fac optsprezece. Rezultatul corect este patru mii opt sute cinci.', s: { obiecte: coloana(1998, 2807, '+', { sus: { z: 1, s: 1, m: 1 }, r: { u: 5, z: 0, s: 8, m: 4 } }), creta: ['!1998 + 2807 = 4805'], cretaY: 300 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: așezăm greșit numerele. Când adunăm un număr de patru cifre cu unul de trei cifre, unitățile stau sub unități. Numărul mai scurt începe mai la dreapta, nu sub mii!', s: { obiecte: coloana(3250, 475, '+'), creta: [] } },
  { c: 'B', q: { text: '3250 + 475 = ?', rostit: 'Trei mii două sute cincizeci plus patru sute șaptezeci și cinci. Cât fac?', var: [3725, 8000, 3625], corect: 3725, bine: 'Corect! Zero plus cinci fac cinci, cinci plus șapte fac doisprezece, iar la sute doi plus patru plus unu fac șapte. Trei mii șapte sute douăzeci și cinci.', rau: 'Zero plus cinci fac cinci, cinci plus șapte fac doisprezece, scriem doi și mutăm unu. Unu plus doi plus patru fac șapte. Trei mii șapte sute douăzeci și cinci.' }, s: { obiecte: coloana(3250, 475, '+', { sus: { s: 1 }, r: { u: 5, z: 2 } }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scădem cifra mică din cea mare, oricare ar fi sus. La patru mii trei sute cincizeci și doi minus o mie două sute șaptezeci și opt, unii scriu opt minus doi. Greșit! Sus e doi, deci desfacem o zece.', s: { obiecte: coloana(4352, 1278, '−', { lum: 'u' }), creta: ['greșit: 3126', '!corect: 3074'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Cum ne asigurăm că nu am greșit? Facem proba. Proba scăderii se face prin adunare: diferența plus scăzătorul dă descăzutul. Proba adunării se face prin scădere: suma minus un termen dă celălalt termen.', s: { obiecte: [], creta: ['4352 − 1278 = 3074', 'proba: 3074 + 1278 = 4352 ✔', '4587 + 2736 = 7323', 'proba: 7323 − 2736 = 4587 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'Proba adunării: 7323 − 4587 = ?', rostit: 'Facem proba adunării altfel: șapte mii trei sute douăzeci și trei minus patru mii cinci sute optzeci și șapte. Ce trebuie să obținem?', var: [2736, 2836, 3736], corect: 2736, bine: 'Bravo! Obținem celălalt termen, două mii șapte sute treizeci și șase. Adunarea a fost corectă.', rau: 'Suma minus un termen dă celălalt termen. Trebuie să obținem două mii șapte sute treizeci și șase.' } },
  { c: 'B', poza: 'arata', t: 'O verificare rapidă este estimarea. Rotunjim numerele la sute și calculăm în minte. Patru mii șase sute plus două mii șapte sute fac șapte mii trei sute, foarte aproape de suma noastră.', s: { obiecte: [], creta: ['4587 + 2736 = 7323', 'estimăm: 4600 + 2700 = 7300', '7300 e aproape de 7323 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Estimează la mii: 5980 + 2030 ≈ ?', rostit: 'Cinci mii nouă sute optzeci plus două mii treizeci. Rotunjește la mii. Cam cât face?', var: [8000, 7000, 9000], corect: 8000, bine: 'Bravo! Șase mii plus două mii fac opt mii. Suma exactă, opt mii zece, este foarte aproape.', rau: 'Cinci mii nouă sute optzeci e aproape de șase mii, iar două mii treizeci e aproape de două mii. Împreună, cam opt mii.' }, s: { creta: ['5980 + 2030 ≈ ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă cu două operații. O bibliotecă avea patru mii cinci sute de cărți. A primit în dar o mie trei sute șaptezeci și cinci de cărți, apoi a dat altei școli opt sute nouăzeci. Câte cărți are acum?', s: { obiecte: [{ k: 'carti', e: '📚', m: 100, x: 312, y: 100 }], creta: ['avea 4500, primește 1375, dă 890'], cretaY: 240 } },
  { c: 'B', q: { text: '4500 + 1375 = ?', rostit: 'Întâi aflăm câte cărți a avut după dar. Patru mii cinci sute plus o mie trei sute șaptezeci și cinci. Cât fac?', var: [5875, 5775, 5885], corect: 5875, bine: 'Corect! După dar, biblioteca avea cinci mii opt sute șaptezeci și cinci de cărți.', rau: 'Adunăm pe ordine: cinci unități, șapte zeci, opt sute și cinci mii. Cinci mii opt sute șaptezeci și cinci.' }, s: { creta: ['avea 4500, primește 1375, dă 890', '4500 + 1375 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '5875 − 890 = ?', rostit: 'Apoi a dat opt sute nouăzeci de cărți. Cinci mii opt sute șaptezeci și cinci minus opt sute nouăzeci. Cât fac?', var: [4985, 5085, 4885], corect: 4985, bine: 'Bravo! Biblioteca are acum patru mii nouă sute optzeci și cinci de cărți.', rau: 'La zeci, din șapte nu putem lua nouă, desfacem o sută. La sute, din șapte nu putem lua opt, desfacem o mie. Rezultatul este patru mii nouă sute optzeci și cinci.' }, s: { creta: ['4500 + 1375 = 5875', '5875 − 890 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'În probleme întâlnim des cu atât mai mult și cu atât mai puțin. Ana a strâns o mie două sute cincizeci de puncte într-un joc. Radu a strâns cu șase sute optzeci mai multe. Câte puncte are Radu?', s: { obiecte: [{ k: 'joc', e: '🎮', m: 100, x: 312, y: 100 }], creta: ['Ana: 1250', 'Radu: cu 680 mai multe'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Cu mai multe înseamnă că adun! O mie două sute cincizeci plus șase sute optzeci fac o mie nouă sute treizeci de puncte.', s: { creta: ['Ana: 1250', '!Radu: 1250 + 680 = 1930'], cretaY: 240 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem cu trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea și scăderea cu trecere', randuri: ['Adunare: termenii dau suma. Scădere: din descăzut luăm scăzătorul și obținem diferența.', 'Scriem unitățile sub unități și începem din dreapta.', 'La adunare, 10 dintr-un ordin fac 1 în ordinul din stânga.', 'La scădere desfacem din stânga; peste zerouri mergem mai departe: 7004 − 2386 = 4618.', 'Proba: 3074 + 1278 = 4352. Estimarea ne arată dacă rezultatul e potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La adunare, mută unu în ordinul din stânga când treci de nouă. La scădere, desfă din ordinul din stânga când sus e prea puțin.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('2475 + 3618 = ?', 'Două mii patru sute șaptezeci și cinci plus trei mii șase sute optsprezece. Cât fac?', 6093, [5093, 6083]),
    b('6342 − 2715 = ?', 'Șase mii trei sute patruzeci și doi minus două mii șapte sute cincisprezece. Cât fac?', 3627, [4433, 3637]),
    b('În 4800 − 1500 = 3300, ce este 3300?', 'În scăderea patru mii opt sute minus o mie cinci sute egal trei mii trei sute, cum se numește trei mii trei sute?', 'diferența', ['descăzutul', 'scăzătorul'], 'Rezultatul scăderii se numește diferență.'),
    // mediu
    e('9000 − 3478 = ?', 'Nouă mii minus trei mii patru sute șaptezeci și opt. Cât fac?', 5522, [6522, 5532], 'Sus ai doar zerouri: desfă o mie, apoi o sută, apoi o zece.'),
    e('3896 + 2507 = ?', 'Trei mii opt sute nouăzeci și șase plus două mii cinci sute șapte. Cât fac?', 6403, [5403, 6393]),
    e('Estimează la mii: 4870 + 3150 ≈ ?', 'Patru mii opt sute șaptezeci plus trei mii o sută cincizeci. Rotunjește la mii. Cam cât face?', 8000, [7000, 9000], 'Rotunjește fiecare număr la cea mai apropiată mie, apoi adună.'),
    // de gândire
    e('Ana are 1750 de puncte, Radu cu 860 mai multe. Câte au împreună?', 'Ana are o mie șapte sute cincizeci de puncte, iar Radu are cu opt sute șaizeci mai multe. Câte puncte au împreună?', 4360, [2610, 3360], 'Află întâi câte puncte are Radu, apoi adună punctele amândurora.'),
    e('? − 2650 = 3480', 'Din ce număr scădem două mii șase sute cincizeci ca să obținem trei mii patru sute optzeci?', 6130, [830, 6030], 'Descăzutul se află adunând diferența cu scăzătorul.'),
  ];
}
