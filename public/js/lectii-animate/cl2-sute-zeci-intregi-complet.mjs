// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Adunăm și scădem sute întregi și zeci întregi, pe larg:
// zece zeci fac o sută, zece sute fac o mie; termenii adunării (termeni, sumă) și ai scăderii (descăzut, scăzător, diferență);
// sute cu sute, zeci cu zeci, partea care rămâne neschimbată; proba adunării prin scădere; schimbarea ordinii termenilor;
// capcanele (zecile puse la sute, partea uitată, o mie); probleme cu bani și cu „mai mult” / „mai puțin”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sute-zeci-intregi-complet', baza: 'cl2-sute-zeci-intregi', titlu: 'Adunăm și scădem sute și zeci întregi', icon: '🧮', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-sute-zeci-intregi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// cartonașele de numărat stau în grupe de câte 5: până la 9 pe un rând, cu un spațiu după al cincilea;
// zece se așază pe două rânduri de câte 5, ca pe o tablă de zece.
// ultimele `noi` sunt cele adăugate (galbene, luminate), ultimele `tai` sunt cele luate (tăiate)
const GOL = 22;
const sir = (p, cate, pas, o, y, noi = 0, tai = 0) => Array.from({ length: cate }, (_, i) => {
  let x, yy = y;
  if (cate > 9) { x = 312 + ((i % 5) - 2) * pas; yy = y + Math.floor(i / 5) * 56; }
  else x = Math.round(312 - ((cate - 1) * pas + (cate > 5 ? GOL : 0)) / 2 + i * pas + (i >= 5 ? GOL : 0));
  return { k: `${p}${i}`, ...o, x, y: yy, ...(i >= cate - noi ? { bg: '#fde68a', lumina: true } : {}), tai: i >= cate - tai };
});
// sutele („100”, albastre) și zecile („10”, albastru deschis)
const sute = (n, noi = 0, tai = 0, y = 60) => sir('s', n, 80, { w: '100', box: true, bg: '#93c5fd', m: 26 }, y, noi, tai);
const zeci = (n, noi = 0, tai = 0, y = 140) => sir('z', n, 62, { w: '10', box: true, bg: '#bfdbfe', m: 24 }, y, noi, tai);
// o operație cu numele termenilor dedesubt
const termeni = (a, semn, b, c, nume, y = 110) => [
  { k: 'n1', w: String(a), m: 52, x: 120, y }, { k: 'semn', w: semn, m: 52, x: 210, y }, { k: 'n2', w: String(b), m: 52, x: 300, y },
  { k: 'eg', w: '=', m: 52, x: 390, y }, { k: 'n3', w: String(c), m: 52, x: 490, y, c: '#86efac' },
  { k: 'l1', w: nume[0], box: true, bg: '#bfdbfe', m: 20, x: 120, y: y + 76 },
  { k: 'l2', w: nume[1], box: true, bg: '#fde68a', m: 20, x: 300, y: y + 76 },
  { k: 'l3', w: nume[2], box: true, bg: '#bbf7d0', m: 20, x: 490, y: y + 76 },
];
const PUSCULITA = [{ k: 'pusc', e: '🐷', l: '750 de lei', m: 76, x: 190, y: 100 }, { k: 'trot', e: '🛴', l: '300 de lei', m: 76, x: 434, y: 100 }];
const CAPACE = [{ k: 'mihai', e: '👦', l: 'Mihai: 420 de capace', m: 70, x: 160, y: 90 }, { k: 'ioana', e: '👧', l: 'Ioana: cu 30 mai multe', m: 70, x: 464, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi socotim în minte cu sute întregi și cu zeci întregi. Învățăm pe larg cum adunăm, cum scădem și cum ne verificăm.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că trei plus doi fac cinci. Dar trei sute plus două sute? Și trei sute cincizeci plus douăzeci?', s: { obiecte: [], creta: ['3 + 2 = 5', '300 + 200 = ?', '350 + 20 = ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Ce știi deja te ajută! Ne amintim: zece unități fac o zece, zece zeci fac o sută, iar zece sute fac o mie. Sutele întregi se termină cu două zerouri, ca trei sute. Zecile întregi se termină cu un zero, ca patruzeci.', s: { creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 120 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Trei sute înseamnă trei cartonașe de câte o sută. Mai punem două. Numărăm sutele ca pe niște mere: trei și încă două fac cinci. Cinci sute!', s: { obiecte: sute(5, 2), creta: ['3 sute + 2 sute = 5 sute', '!300 + 200 = 500'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Numerele pe care le adunăm se numesc termeni. Rezultatul adunării se numește sumă. În trei sute plus două sute egal cinci sute, suma este cinci sute.', s: { obiecte: termeni(300, '+', 200, 500, ['termen', 'termen', 'sumă']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La scădere, numărul din care scădem se numește descăzut. Cel pe care îl scădem se numește scăzător, iar rezultatul se numește diferență. Din șapte sute luăm patru sute: diferența este trei sute.', s: { obiecte: [...sute(7, 0, 4, 40), ...termeni(700, '−', 400, 300, ['descăzut', 'scăzător', 'diferență'], 150)] } },
  { c: 'B', q: { text: '800 − 500 = ?', rostit: 'Opt sute minus cinci sute. Cât face diferența?', var: [300, 200, 1300], corect: 300, bine: 'Bravo! Opt sute minus cinci sute: diferența este trei sute.', rau: 'Din opt sute luăm cinci sute. Opt minus cinci fac trei, deci diferența este trei sute.' }, s: { obiecte: sute(8, 0, 5), creta: ['800 − 500 = ?'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Cu zecile întregi facem la fel. Șaizeci înseamnă șase zeci. Șase zeci și încă trei zeci fac nouă zeci, adică nouăzeci.', s: { obiecte: zeci(9, 3, 0, 100), creta: ['6 zeci + 3 zeci = 9 zeci', '!60 + 30 = 90'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Când numărul are și sute, și zeci, socotim fiecare la locul ei. Trei sute cincizeci plus douăzeci: adunăm zecile, cinci și cu două fac șapte zeci. Sutele rămân pe loc. Rezultatul este trei sute șaptezeci.', s: { obiecte: [...sute(3), ...zeci(7, 2)], creta: ['5 zeci + 2 zeci = 7 zeci', '!350 + 20 = 370'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Și invers: trei sute cincizeci plus două sute. Acum adunăm sutele: trei și cu două fac cinci sute. Zecile rămân pe loc. Rezultatul este cinci sute cincizeci.', s: { obiecte: [...sute(5, 2), ...zeci(5)], creta: ['3 sute + 2 sute = 5 sute', '!350 + 200 = 550'], cretaY: 200 } },
  { c: 'B', q: { text: '470 − 30 = ?', rostit: 'Patru sute șaptezeci minus treizeci. Cât fac?', var: [440, 170, 400], corect: 440, bine: 'Corect! Șapte zeci minus trei zeci fac patru zeci. Sutele rămân: patru sute patruzeci.', rau: 'Treizeci are doar zeci, deci scădem din zeci: șapte minus trei fac patru. Sutele rămân: patru sute patruzeci.' }, s: { obiecte: [...sute(4), ...zeci(7, 0, 3)], creta: ['470 − 30 = ?'], cretaY: 200 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotești tu, iar eu scriu. Șase sute patruzeci plus trei sute. Ce aduni cu ce?', s: { obiecte: [], creta: ['640 + 300 = ?'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Trei sute are doar sute, deci adun sutele: șase și cu trei fac nouă. Cele patru zeci rămân. Nouă sute patruzeci!', s: { creta: ['6 sute + 3 sute = 9 sute', '!640 + 300 = 940'], cretaY: 120 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum facem proba. Proba adunării se face prin scădere: din sumă scădem un termen și trebuie să obținem celălalt termen.', s: { creta: ['!640 + 300 = 940', 'proba: 940 − 300 = 640'], cretaY: 120 } },
  { c: 'B', q: { text: 'Proba pentru 520 + 400 = 920: 920 − 400 = ?', rostit: 'Facem proba pentru cinci sute douăzeci plus patru sute egal nouă sute douăzeci. Nouă sute douăzeci minus patru sute. Cât fac?', var: [520, 500, 120], corect: 520, bine: 'Perfect! Am obținut iar primul termen, cinci sute douăzeci. Adunarea a fost corectă.', rau: 'Din nouă sute douăzeci luăm patru sute: nouă minus patru fac cinci sute, iar cele două zeci rămân. Cinci sute douăzeci, chiar primul termen.' }, s: { creta: ['520 + 400 = 920', 'proba: 920 − 400 = ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Încă un ajutor: la adunare putem schimba ordinea termenilor, iar suma rămâne aceeași. Douăzeci plus șase sute e la fel cu șase sute plus douăzeci: șase sute douăzeci.', s: { creta: ['20 + 600 = 620', '600 + 20 = 620'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Și la scădere pot schimba ordinea?' },
  { c: 'B', poza: 'arata', t: 'Nu! La scădere, ordinea contează. Din cinci sute putem lua două sute, dar din două sute nu putem lua cinci sute. Descăzutul stă mereu primul și este cel mai mare.', s: { creta: ['500 − 200 = 300', '200 − 500 nu se poate'], cretaY: 120 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: punem zecile la sute. Două sute patruzeci plus treizeci nu fac cinci sute patruzeci! Treizeci înseamnă trei zeci, nu trei sute. Corect este două sute șaptezeci.', s: { obiecte: [...sute(2), ...zeci(7, 3)], creta: ['greșit: 240 + 30 = 540', 'corect: 240 + 30 = 270'], cretaY: 200 } },
  { c: 'B', q: { text: '530 + 40 = ?', rostit: 'Cinci sute treizeci plus patruzeci. Cât fac?', var: [570, 930, 534], corect: 570, bine: 'Bravo! Trei zeci și cu patru zeci fac șapte zeci. Cinci sute șaptezeci.', rau: 'Patruzeci înseamnă patru zeci, deci îl adunăm la zeci: trei și cu patru fac șapte. Rezultatul este cinci sute șaptezeci.' }, s: { obiecte: [], creta: ['530 + 40 = ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: uităm partea care nu se schimbă. Cinci sute șaizeci minus două sute nu fac trei sute! Cele șase zeci rămân pe loc. Corect este trei sute șaizeci.', s: { obiecte: [...sute(5, 0, 2), ...zeci(6)], creta: ['greșit: 560 − 200 = 300', 'corect: 560 − 200 = 360'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zece sute. Șase sute plus patru sute fac zece sute, adică o mie, nu o sută. La fel, șase zeci și cu patru zeci fac zece zeci, adică o sută.', s: { obiecte: sute(10, 4), creta: ['600 + 400 = 1000', '60 + 40 = 100'], cretaY: 200 } },
  { c: 'B', q: { text: '1000 − 600 = ?', rostit: 'O mie minus șase sute. Cât fac?', var: [400, 600, 940], corect: 400, bine: 'Super! O mie are zece sute. Zece sute minus șase sute fac patru sute.', rau: 'O mie înseamnă zece sute. Luăm șase și rămân patru: patru sute.' }, s: { obiecte: sute(10, 0, 6), creta: ['1000 − 600 = ?'], cretaY: 200 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum la cumpărături. Ana are în pușculiță șapte sute cincizeci de lei. Își cumpără o trotinetă de trei sute de lei. Câți lei îi rămân?', s: { obiecte: PUSCULITA, creta: ['750 − 300 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câți lei îi rămân Anei?', rostit: 'Șapte sute cincizeci minus trei sute. Câți lei îi rămân Anei?', var: [450, 720, 1050], corect: 450, bine: 'Bravo! Șapte sute minus trei sute fac patru sute, iar cincizeci rămân. Îi rămân patru sute cincizeci de lei.', rau: 'Scădem sutele: șapte minus trei fac patru sute. Cele cinci zeci rămân. Îi rămân patru sute cincizeci de lei.' } },
  { c: 'B', poza: 'arata', t: 'În probleme apar des cuvintele mai mult și mai puțin. Mihai a strâns patru sute douăzeci de capace. Ioana a strâns cu treizeci mai multe. Câte capace are Ioana?', s: { obiecte: CAPACE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Cu mai multe înseamnă că adun! Patru sute douăzeci plus treizeci fac patru sute cincizeci de capace.', s: { creta: ['cu 30 mai multe: adunăm', '!420 + 30 = 450'], cretaY: 210 } },
  { c: 'B', q: { text: 'Dan are cu 200 mai puține capace decât Mihai. Câte are Dan?', rostit: 'Mihai are patru sute douăzeci de capace. Dan are cu două sute mai puține. Câte capace are Dan?', var: [220, 620, 400], corect: 220, bine: 'Corect! Cu mai puține înseamnă că scădem: patru sute douăzeci minus două sute fac două sute douăzeci.', rau: 'Mai puține înseamnă că scădem. Patru sute minus două sute fac două sute, iar zecile rămân: două sute douăzeci.' }, s: { creta: ['cu 200 mai puține: scădem', '420 − 200 = ?'], cretaY: 210 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum socotim cu sute și zeci întregi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sute și zeci întregi', randuri: ['Sute cu sute: 300 + 200 = 500.', 'Zeci cu zeci: 350 + 20 = 370.', 'Ce nu adunăm și nu scădem rămâne neschimbat.', 'Zece sute fac o mie: 600 + 400 = 1000.', 'Proba adunării: 940 − 300 = 640.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună sau scade sutele cu sutele și zecile cu zecile. Ce nu se schimbă rămâne pe loc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('200 + 700 = ?', 'Două sute plus șapte sute. Cât fac?', 900, [500, 270]),
    b('900 − 400 = ?', 'Nouă sute minus patru sute. Cât fac?', 500, [400, 600]),
    b('50 + 40 = ?', 'Cincizeci plus patruzeci. Cât fac?', 90, [10, 900]),
    // mediu
    e('630 + 200 = ?', 'Șase sute treizeci plus două sute. Cât fac?', 830, [650, 850]),
    e('580 − 60 = ?', 'Cinci sute optzeci minus șaizeci. Cât fac?', 520, [510, 640]),
    e('1000 − 700 = ?', 'O mie minus șapte sute. Cât fac?', 300, [700, 930], 'O mie înseamnă zece sute.'),
    // de gândire
    e('? + 300 = 750', 'Un număr plus trei sute egal șapte sute cincizeci. Care este numărul?', 450, [1050, 400], 'Din sumă scazi termenul cunoscut.'),
    e('Ioana are 240 de lei. Mihai are cu 50 de lei mai mult. Câți lei are Mihai?', 'Ioana are două sute patruzeci de lei. Mihai are cu cincizeci de lei mai mult. Câți lei are Mihai?', 290, [190, 740], 'Cu mai mult înseamnă că aduni.'),
  ];
}
