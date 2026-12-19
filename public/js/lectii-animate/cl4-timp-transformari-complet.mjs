// Matematică, clasa a IV-a (varianta Completă): Timpul, pe larg – ceasul arată momentul, cronometrul măsoară intervalul;
// unitățile scurte (secunda, minutul, ora, ziua) și lungi (săptămâna, luna, anul obișnuit și bisect, deceniul, secolul,
// mileniul), prescurtările s, min, h; transformări din unități mai mari în unități mai mici, și peste două trepte
// (1 h = 3 600 s; o zi = 1 440 min), durate cu două unități (3 h 25 min = 205 min); intervalul calculat pe bucăți, prin
// orele fixe; ora de început aflată mergând înapoi și proba prin adunare; capcanele (ora nu are 100 de minute, 1 min 5 s,
// trecerea peste miezul nopții, lunile nu au toate 30 de zile); aplicații (programul școlii, ștafeta cronometrată). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-timp-transformari-complet', baza: 'cl4-timp-transformari', titlu: 'Timpul: transformări, intervale, ceasul și cronometrul', icon: '⏱️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-timp-transformari'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ecranul unui ceas digital sau al cronometrului
const digital = (k, w, x = 312, y = 230, m = 44) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m, x, y });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
// un rând de unități, de la cea mai mică (stânga) la cea mai mare (dreapta); deasupra, câte unități mici are cea din dreapta;
// [prescurtarea sau numele, eticheta mică de dedesubt]
const rand = (p, unitati, factori, y = 100) => {
  const pas = 624 / (unitati.length + 1);
  return unitati.flatMap(([u, l], i) => [
    { k: `${p}u${i}`, w: u, ...(l ? { l } : {}), box: true, bg: '#bfdbfe', m: 26, x: Math.round(pas * (i + 1)), y },
    ...(i ? [{ k: `${p}f${i}`, w: factori[i - 1], m: 15, c: '#fde68a', x: Math.round(pas * (i + 0.5)), y: y - 36 }] : []),
  ]);
};
const SCURTE = () => rand('s', [['s', 'secunda'], ['min', 'minutul'], ['h', 'ora'], ['zi', 'ziua']], ['× 60', '× 60', '× 24'], 80);
const LUNGI = () => rand('l', [['anul'], ['deceniul'], ['secolul'], ['mileniul']], ['× 10', '× 10', '× 10'], 195);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem o lecție mare despre timp: toate unitățile lui, transformările, intervalele de la o oră la alta, ceasul și cronometrul.' },
  { c: 'C', poza: 'gandeste', t: 'La concursul de înot, crainicul a spus: un minut și opt secunde. Cu ce s-a măsurat timpul acela?', s: { obiecte: [ob('inot', '🏊', '', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Cu un cronometru. Ceasul ne spune cât este ora, adică momentul. Cronometrul ne spune cât a durat ceva, adică intervalul de timp. Două instrumente pentru două întrebări diferite.', s: { obiecte: [ob('ceas', '🕰️', '', 170, 120, 100), et('qc', 'Cât este ora?', 170, 240, '#bfdbfe', 24), ob('cron', '⏱️', '', 454, 120, 100), et('qr', 'Cât a durat?', 454, 240, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Cu ce măsurăm cât durează o cursă de alergare?', var: ['cronometrul', 'calendarul', 'cântarul'], corect: 'cronometrul', bine: 'Corect! Cronometrul pornește la start și se oprește la sosire. Calendarul arată zilele, iar cântarul, masa.', rau: 'Durata unei curse o măsurăm cu cronometrul: îl pornim la start și îl oprim la sosire.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Unitățile scurte de timp, de la mică la mare: secunda, minutul, ora și ziua. Șaizeci de secunde fac un minut, șaizeci de minute fac o oră, iar douăzeci și patru de ore fac o zi.', s: { obiecte: SCURTE(), creta: ['1 min = 60 s', '1 h = 60 min', '1 zi = 24 h'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Pe cartonașe ai văzut prescurtările. Secunda se scrie cu litera S, minutul cu primele trei litere ale cuvântului, iar ora cu litera H, de la cuvântul latinesc pentru oră. Toate se scriu fără punct.', s: { obiecte: SCURTE().map((o) => (o.k === 'su0' || o.k === 'su1' || o.k === 'su2' ? { ...o, lumina: true } : o)), creta: ['1 min = 60 s', '1 h = 60 min', '1 zi = 24 h'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Unitățile lungi: o săptămână are șapte zile, iar un an are douăsprezece luni. Zece ani formează un deceniu, zece decenii, adică o sută de ani, un secol, iar zece secole, adică o mie de ani, un mileniu.', s: { obiecte: [...SCURTE(), ...LUNGI()], creta: ['1 săptămână = 7 zile · 1 an = 12 luni', '1 secol = 100 de ani · 1 mileniu = 1 000 de ani'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Un an obișnuit are trei sute șaizeci și cinci de zile, iar anul bisect, care vine o dată la patru ani, are trei sute șaizeci și șase. Lunile au douăzeci și opt, douăzeci și nouă, treizeci sau treizeci și una de zile, așa că zilele unei luni le citim din calendar.', s: { obiecte: [ob('cal', '📅', '', 312, 90, 90)], creta: ['1 an = 365 de zile', '1 an bisect = 366 de zile', 'o lună: 28, 29, 30 sau 31 de zile'], cretaY: 190 } },
  { c: 'B', q: { text: '3 ani = ? luni', rostit: 'Câte luni au trei ani?', var: [36, 15, 30], corect: 36, bine: 'Bravo! Un an are douăsprezece luni, iar trei ori doisprezece fac treizeci și șase.', rau: 'Fiecare an are douăsprezece luni. Trei ani au trei ori doisprezece, adică treizeci și șase de luni.' }, s: { obiecte: [], creta: ['1 an = 12 luni', '3 ani = ? luni'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Transformăm din unități mai mari în unități mai mici. Regula: înmulțim numărul cu câte unități mici încap într-o unitate mare. Trei zile au trei ori douăzeci și patru, adică șaptezeci și două de ore.', s: { creta: ['mai mare → mai mică: înmulțim', '3 zile = 3 × 24 h = 72 h'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Uneori facem doi pași. Câte secunde are o oră? O oră are șaizeci de minute, iar fiecare minut are șaizeci de secunde. Șaizeci ori șaizeci fac trei mii șase sute de secunde.', s: { obiecte: SCURTE(), creta: ['1 h = 60 min', '60 min = 60 × 60 s = 3 600 s', '!1 h = 3 600 s'], cretaY: 170 } },
  { c: 'B', q: { text: '1 zi = ? min', rostit: 'Câte minute are o zi întreagă?', var: ['1 440', '2 400', '84'], corect: '1 440', bine: 'Bravo! O zi are douăzeci și patru de ore, fiecare de câte șaizeci de minute. Douăzeci și patru ori șaizeci fac o mie patru sute patruzeci.', rau: 'Facem doi pași: o zi are douăzeci și patru de ore, iar o oră are șaizeci de minute. Douăzeci și patru ori șaizeci fac o mie patru sute patruzeci de minute.' }, s: { creta: ['1 zi = 24 h', '24 h = 24 × 60 min = ? min'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Când durata are două unități, transformăm partea mare și adunăm partea mică. Trei ore și douăzeci și cinci de minute: o sută optzeci de minute plus douăzeci și cinci fac două sute cinci minute.', s: { obiecte: [], creta: ['3 h 25 min = 3 × 60 min + 25 min', '= 180 min + 25 min', '!3 h 25 min = 205 min'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu, iar eu verific. Câte minute au două ore și treizeci de minute?', s: { creta: ['2 h 30 min = ? min'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Două sute treizeci de minute!' },
  { c: 'B', poza: 'arata', t: 'Aproape, dar ai lipit cifrele, ca și cum o oră ar avea o sută de minute. O oră are șaizeci. Două ore au o sută douăzeci de minute, plus treizeci: o sută cincizeci de minute.', s: { creta: ['2 h 30 min ≠ 230 min', '2 h 30 min = 120 min + 30 min = 150 min'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Acum un interval. Ana pleacă la bunici la ora nouă și cincizeci și ajunge la ora douăsprezece și douăzeci. Mergem pe bucăți, prin orele fixe.', s: { obiecte: [digital('d1', '9:50', 150, 70, 34), ob('masina', '🚗', '', 312, 70, 60), digital('d2', '12:20', 474, 70, 34)], creta: ['9:50 → 10:00: 10 min', '10:00 → 12:00: 2 h', '12:00 → 12:20: 20 min'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte minute a durat drumul Anei?', rostit: 'Câte minute a durat drumul Anei, de la nouă și cincizeci până la douăsprezece și douăzeci?', var: [150, 270, 130], corect: 150, bine: 'Bravo! Zece minute, plus două ore, adică o sută douăzeci, plus douăzeci de minute: o sută cincizeci de minute, adică două ore și jumătate.', rau: 'Adunăm bucățile: zece minute, apoi două ore, adică o sută douăzeci de minute, apoi încă douăzeci. Zece plus o sută douăzeci plus douăzeci fac o sută cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Și drumul invers: aflăm când a început ceva. Filmul s-a terminat la ora douăzeci și zece și a durat o oră și patruzeci și cinci de minute. Scădem întâi ora întreagă: nouăsprezece și zece.', s: { obiecte: [ob('film', '🎬', '', 312, 70, 70)], creta: ['20:10 − 1 h = 19:10', '19:10 − 45 min = ?'], cretaY: 160 } },
  { c: 'C', poza: 'gandeste', t: 'Acum scad patruzeci și cinci de minute. Zece minute mă duc la ora nouăsprezece fix și mai am de scăzut treizeci și cinci. Filmul a început la optsprezece și douăzeci și cinci!', s: { creta: ['20:10 − 1 h = 19:10', '19:10 − 10 min = 19:00', '19:00 − 35 min = 18:25'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Facem și proba, adunând: de la optsprezece și douăzeci și cinci, o oră și patruzeci și cinci de minute ne duc exact la douăzeci și zece. Rezultatul este bun.', s: { creta: ['proba: 18:25 + 1 h = 19:25', '19:25 + 45 min = 20:10 ✔'], cretaY: 160 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu scădem orele ca pe numere obișnuite. De la șaptesprezece și treizeci la nouăsprezece și zece nu trec o sută optzeci de minute. Mergem prin orele fixe și obținem o oră și patruzeci de minute.', s: { obiecte: [], creta: ['1910 − 1730 = 180 ✘', '17:30 → 18:00 → 19:00 → 19:10', '30 min + 1 h + 10 min = 1 h 40 min ✔'], cretaY: 120 } },
  { c: 'B', q: { text: '1 min 5 s = ? s', rostit: 'Un minut și cinci secunde. Câte secunde sunt?', var: [65, 15, 105], corect: 65, bine: 'Corect! Șaizeci de secunde plus cinci fac șaizeci și cinci de secunde.', rau: 'Un minut are șaizeci de secunde. Șaizeci plus cinci fac șaizeci și cinci, nu cincisprezece.' }, s: { creta: ['1 min 5 s = ? s'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: miezul nopții. Mihai se culcă la ora douăzeci și unu și se trezește la ora șapte. Până la miezul nopții sunt trei ore, apoi de la zero la șapte, încă șapte ore. A dormit zece ore.', s: { obiecte: [ob('somn', '😴', '', 312, 70, 70)], creta: ['21:00 → 24:00: 3 h', '0:00 → 7:00: 7 h', '!3 h + 7 h = 10 h'], cretaY: 150 } },
  { c: 'B', q: { text: '🍞 Aluatul dospește de la 22:00 la 5:00. Câte ore?', rostit: 'Bunica lasă aluatul la dospit de la ora douăzeci și două până la ora cinci dimineața. Câte ore dospește?', var: [7, 17, 27], corect: 7, bine: 'Bravo! Două ore până la miezul nopții, apoi încă cinci până la ora cinci. Două plus cinci fac șapte ore.', rau: 'Trecem peste miezul nopții: de la douăzeci și două la douăzeci și patru sunt două ore, apoi de la zero la cinci, încă cinci. În total, șapte ore.' }, s: { obiecte: [], creta: ['22:00 → 24:00 → 5:00'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lunile nu au toate același număr de zile. Două luni nu înseamnă mereu șaizeci de zile: iulie și august au împreună șaizeci și două de zile. Când ne trebuie zilele exacte, ne uităm în calendar.', s: { creta: ['iulie: 31 de zile · august: 31 de zile', '31 + 31 = 62 de zile'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Programul școlii. Prima oră începe la ora opt. Avem trei ore de câte cincizeci de minute, iar între ele, două pauze de câte zece minute. La ce oră se termină a treia oră?', s: { obiecte: [['o1', 'ora 1: 50 min'], ['p1', 'pauză: 10 min'], ['o2', 'ora 2: 50 min'], ['p2', 'pauză: 10 min'], ['o3', 'ora 3: 50 min']].map(([k, w], i) => et(k, w, 312, 36 + i * 38, i % 2 ? '#bbf7d0' : '#bfdbfe', 18)), creta: ['3 × 50 min + 2 × 10 min = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '3 × 50 min + 2 × 10 min = ? min', rostit: 'Trei ore de câte cincizeci de minute și două pauze de câte zece minute. Câte minute sunt în total?', var: [170, 160, 180], corect: 170, bine: 'Corect! O sută cincizeci de minute de ore și douăzeci de minute de pauze fac o sută șaptezeci de minute.', rau: 'Trei ori cincizeci fac o sută cincizeci. Două ori zece fac douăzeci. Împreună, o sută șaptezeci de minute.' } },
  { c: 'B', poza: 'arata', t: 'O sută șaptezeci de minute înseamnă două ore, adică o sută douăzeci de minute, și încă cincizeci. Pornind de la ora opt, a treia oră se termină la zece și cincizeci.', s: { creta: ['170 min = 120 min + 50 min = 2 h 50 min', '!8:00 + 2 h 50 min = 10:50'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'La ștafetă aleargă patru copii, unul după altul. Cronometrul a arătat: Ioana, cincizeci și cinci de secunde; Matei, un minut și două secunde; Sara, cincizeci și opt de secunde; Luca, un minut și cinci secunde.', s: { obiecte: [['ioana', 'Ioana', '00:55'], ['matei', 'Matei', '01:02'], ['sara', 'Sara', '00:58'], ['luca', 'Luca', '01:05']].flatMap(([k, n, t], i) => [ob(k, i % 2 ? '🏃' : '🏃‍♀️', n, 90 + i * 148, 80, 60), digital(`d${k}`, t, 90 + i * 148, 170, 28)]), creta: ['55 s + 62 s + 58 s + 65 s = ?'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte secunde a durat toată ștafeta?', var: [240, 180, 220], corect: 240, bine: 'Bravo! Cincizeci și cinci plus șaizeci și doi plus cincizeci și opt plus șaizeci și cinci fac două sute patruzeci de secunde, adică exact patru minute.', rau: 'Întâi transformăm: un minut și două secunde fac șaizeci și două, iar un minut și cinci secunde, șaizeci și cinci. Apoi adunăm toți timpii: două sute patruzeci de secunde.' } },
  { c: 'B', q: { text: 'Cine a alergat cel mai repede?', var: ['Ioana', 'Luca', 'Sara', 'Matei'], corect: 'Ioana', bine: 'Corect! Ioana are cel mai mic timp, cincizeci și cinci de secunde. La cronometru, timpul cel mai mic câștigă.', rau: 'La cronometru, câștigă timpul cel mai mic. Cel mai mic timp îl are Ioana: cincizeci și cinci de secunde.' }, s: { creta: ['55 s + 62 s + 58 s + 65 s = 240 s = 4 min'] } },
  { c: 'C', poza: 'bucuros', t: 'Cu ceasul aflu când încep și când termin, iar cu cronometrul aflu cât am alergat. Și înainte de calcul aduc totul la aceeași unitate!', s: { obiecte: [ob('ceas', '🕰️', 'ceasul', 200, 160, 100), ob('cron', '⏱️', 'cronometrul', 424, 160, 100)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unitățile de timp, transformările și intervalele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Unitățile de timp', randuri: ['Un minut = 60 de secunde. O oră = 60 de minute = 3 600 de secunde.', 'O zi = 24 de ore. O săptămână = 7 zile. Un an = 12 luni.', 'Deceniu: 10 ani. Secol: 100 de ani. Mileniu: 1 000 de ani.', 'Din unitatea mare în cea mică înmulțim, apoi adunăm restul.', 'Intervalul îl calculăm pe bucăți, prin orele fixe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O oră are șaizeci de minute, nu o sută. Mergi pe bucăți, prin orele fixe, și adună bucățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 h = ? min', 'Câte minute au patru ore?', 240, [400, 64], 'O oră are șaizeci de minute. Înmulțește cu patru.'),
    b('6 săptămâni = ? zile', 'Câte zile au șase săptămâni?', 42, [36, 60], 'O săptămână are șapte zile.'),
    b('3 milenii = ? ani', 'Câți ani au trei milenii?', '3 000', ['300', '30'], 'Un mileniu are o mie de ani.'),
    // mediu
    e('2 h 45 min = ? min', 'Două ore și patruzeci și cinci de minute. Câte minute sunt?', 165, [245, 145], 'Două ore au o sută douăzeci de minute. Adună cele patruzeci și cinci.'),
    e('2 zile 5 h = ? h', 'Două zile și cinci ore. Câte ore sunt?', 53, [25, 29], 'O zi are douăzeci și patru de ore. Transformă zilele, apoi adună cele cinci ore.'),
    e('🚌 Excursia: de la 9:45 la 13:20. Câte minute durează?', 'Excursia începe la ora nouă și patruzeci și cinci și se termină la ora treisprezece și douăzeci. Câte minute durează?', 215, [375, 195]),
    // de gândire
    e('🎬 Filmul se termină la 21:05 și a durat 1 h 50 min. La ce oră a început?', 'Filmul se termină la ora douăzeci și unu și cinci minute și a durat o oră și cincizeci de minute. La ce oră a început?', '19 și 15', ['20 și 15', '19 și 55'], 'Mergi înapoi: scade întâi ora întreagă, apoi cele cincizeci de minute, trecând prin ora fixă.'),
    e('⏱️ Elena: 1 min 12 s. Dan: 75 s. Cu câte secunde a fost Elena mai rapidă?', 'La înot, cronometrul arată pentru Elena un minut și douăsprezece secunde, iar pentru Dan șaptezeci și cinci de secunde. Cu câte secunde a fost Elena mai rapidă?', 3, [63, 13], 'Transformă timpul Elenei în secunde, apoi fă diferența.'),
  ];
}
