// Educație fizică, clasa a III-a (varianta Completă): linia și coloana (unul lângă altul, unul în spatele
// altuia); termenii front, flancul drept și flancul stâng, capul coloanei, intervalul și distanța; linia după
// înălțime (fără întrecere); linia pe două rânduri după numărătoare (variantă simplă pentru clasă); coloana
// câte unul, câte doi, câte trei, câte patru; formarea cercului din coloană și întoarcerea spre centru;
// semicercul; alinierea La dreapta și La stânga, încheiată cu Drepți; capcane; aplicația: deplasarea clasei
// pe trotuar, în coloană câte doi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-formatii-aliniere-complet', baza: 'cl3-sport-formatii-aliniere', titlu: 'Formații de adunare și alinierea', icon: '📏', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-formatii-aliniere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
// linia pe un rând, privită din față: flancul drept al copiilor e în stânga tablei
const INALT = [64, 60, 56, 52, 48, 46];
const linie = (y = 200, stramb = false) => INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: 100 + i * 85, y: y + (stramb && i % 2 ? 24 : 0) }));
const COL = [0, 1, 2, 3].map((i) => ({ k: `c${i}`, e: '🧍', m: 46, x: 480, y: 90 + i * 70 }));
const DOUA = [
  ...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: 100 + i * 85, y: 150 })),
  ...[0, 1, 2, 3, 4, 5].map((i) => et(`n${i}`, i % 2 ? '2' : '1', 100 + i * 85, 80, i % 2 ? '#bfdbfe' : '#fde68a', 24)),
];
const DOUA_RANDURI = [0, 1, 2, 3, 4, 5].map((i) => {
  const p = Math.floor(i / 2);
  return { k: `c${i}`, e: '🧍', m: INALT[i], x: 140 + p * 170, y: i % 2 ? 150 : 260 };
});
const cerc = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: `c${i}`, e: '🧍', m: 44, x: Math.round(312 + 160 * Math.cos((i * Math.PI) / 4)), y: Math.round(205 + 140 * Math.sin((i * Math.PI) / 4)) }));
const semicerc = [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 44, x: Math.round(312 - 210 * Math.cos((i * Math.PI) / 5)), y: Math.round(110 + 200 * Math.sin((i * Math.PI) / 5)) }));
const PROF = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 52, x: 312, y: 110 };
const GRESELI = coloanaCuv([['x1', '❌ confundăm intervalul cu distanța'], ['x2', '❌ întoarcem capul prea devreme'], ['x3', '❌ rămânem cu capul întors după Drepți'], ['x4', '❌ în coloană privim în lateral']], 80, { m: 20, bg: '#fee2e2' }, 72);
// coloana câte doi pe trotuar, cu un adult în față și unul la coadă
const TROTUAR = [
  { k: 'a1', e: '🧑‍🏫', l: 'adult', m: 46, x: 80, y: 200 },
  ...[0, 1, 2, 3].flatMap((p) => [0, 1].map((r) => ({ k: `c${p * 2 + r}`, e: '🧍', m: 42, x: 175 + p * 90, y: 165 + r * 75 }))),
  { k: 'a2', e: '🧑‍🏫', l: 'adult', m: 46, x: 545, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La sport, la serbări sau în excursii, adulții ne cer des să ne așezăm în linie sau în coloană. Azi învățăm numele exacte ale formațiilor și cum ne aliniem fără greș.', s: { obiecte: [{ k: 'tren', e: '🚂', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Linie, coloană... Nu sunt același lucru?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! În linie stăm unul lângă altul, umăr lângă umăr. În coloană stăm unul în spatele altuia, ca vagoanele unui tren.', s: { obiecte: [...linie(130).slice(0, 4).map((o) => ({ ...o, m: 46, x: o.x - 30 })), et('tl', 'linia: unul lângă altul', 175, 230, '#bbf7d0'), ...COL.map((o) => ({ ...o, k: `c${Number(o.k[1]) + 4}` })), et('tc', 'coloana: unul în spatele altuia', 420, 370, '#bfdbfe')] } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Partea spre care privesc toți copiii din linie se numește front. Capetele liniei se numesc flancuri: flancul drept și flancul stâng. Le numim după dreapta și stânga copiilor din linie.', s: { obiecte: [...linie(), et('fd', 'flancul drept', 100, 300), et('fs', 'flancul stâng', 525, 300), et('fr', 'frontul: privim spre tine', 312, 70, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'La adunare, linia se face după înălțime, începând de la flancul drept. E doar un fel de a ne așeza, nu o întrecere. Fiecare dintre noi crește în ritmul lui.', s: { obiecte: [...linie(), et('fd', 'flancul drept', 100, 300), et('fs', 'flancul stâng', 525, 300)] } },
  { c: 'B', q: { text: 'Copiii din linie privesc spre tine. Flancul lor drept este în partea ta...', rostit: 'Copiii din linie privesc spre tine. Flancul lor drept este în partea ta stângă sau în cea dreaptă?', var: ['stângă', 'dreaptă'], corect: 'stângă', bine: 'Corect! Când stai față în față cu cineva, dreapta lui e în stânga ta. De aceea pe tablă flancul drept apare în stânga.', rau: 'Când stai față în față cu cineva, dreapta lui e în stânga ta. Ridică mâna dreaptă în fața oglinzii și vei vedea.' } },
  { c: 'B', poza: 'arata', t: 'Spațiul dintre doi copii așezați unul lângă altul se numește interval. De obicei îl facem cât o palmă. Spațiul dintre cel din față și cel din spate se numește distanță și e cât un braț întins.', s: { obiecte: [...linie(130).slice(0, 4).map((o) => ({ ...o, m: 46, x: o.x - 30 })), et('ti', 'intervalul: lateral, o palmă', 175, 230, '#bbf7d0'), ...COL.map((o) => ({ ...o, k: `c${Number(o.k[1]) + 4}` })), et('td', 'distanța: față-spate, un braț', 420, 370, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Stai în coloană. Cum se numește spațiul dintre tine și colegul din față?', var: ['distanța', 'intervalul', 'frontul'], corect: 'distanța', bine: 'Bravo! Față-spate avem distanța, cât un braț. Intervalul e spațiul dintre doi colegi așezați unul lângă altul.', rau: 'Intervalul e lateral, între doi colegi așezați unul lângă altul. Între cel din față și cel din spate avem distanța.' } },
  { c: 'B', poza: 'arata', t: 'Linia poate fi pe un rând sau pe două rânduri. Coloana poate fi câte unul, câte doi, câte trei sau câte patru. Primul copil dintr-o coloană se află la capul coloanei, iar ultimul la coada ei.', s: { obiecte: coloanaCuv([['f1', 'linie pe un rând sau pe două rânduri'], ['f2', 'coloană câte 1, câte 2, câte 3, câte 4'], ['f3', 'capul coloanei și coada coloanei']], 110, { m: 22, bg: '#e0f2fe' }, 90) } },
  { c: 'B', poza: 'arata', t: 'Ca să trecem pe două rânduri, întâi numărăm câte doi. Începem de la flancul drept. Fiecare spune unu sau doi și întoarce scurt capul spre colegul din stânga, ca să-l audă, apoi privește iar înainte.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'În clasă facem trecerea într-un fel simplu: numerele doi fac un pas înapoi și se așază în spatele colegului cu numărul unu de lângă ei. Acum avem o linie pe două rânduri.', s: { obiecte: DOUA_RANDURI } },
  { c: 'B', q: { text: 'La numărătoare, spre cine întorci scurt capul?', var: ['spre colegul din stânga', 'spre colegul din dreapta', 'spre spate'], corect: 'spre colegul din stânga', bine: 'Corect! Numărătoarea merge de la flancul drept spre cel stâng, așa că îi spunem numărul colegului din stânga.', rau: 'Numărăm de la flancul drept spre cel stâng. De aceea îi spunem numărul colegului din stânga noastră.' } },
  { c: 'B', poza: 'arata', t: 'Cercul se poate forma din coloana câte unul. Mergem pe un drum rotund până când capul coloanei ajunge în spatele ultimului copil. Apoi ne întoarcem cu fața spre centru și potrivim intervalele.', s: { obiecte: cerc } },
  { c: 'B', q: { text: 'Mergi în cerc, iar centrul lui e în stânga ta. Ce întoarcere faci ca să privești spre centru?', var: ['La stânga', 'La dreapta', 'Stânga împrejur'], corect: 'La stânga', bine: 'Bravo! Centrul e în stânga ta, deci un sfert de cerc spre stânga te aduce cu fața spre el.', rau: 'Centrul e în stânga ta. Un sfert de cerc spre stânga, adică La stânga, te aduce cu fața spre el.' } },
  { c: 'B', poza: 'arata', t: 'În semicerc, profesorul stă în centru, iar copiii sunt la aceeași depărtare de el. Așa toți aud la fel de bine și văd exercițiul din față.', s: { obiecte: [...semicerc, PROF] } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm alinierea. Linia de pe tablă e strâmbă. La comanda La dreapta, aliniați, ce faci tu?', s: { obiecte: [...linie(200, true), et('fd', 'flancul drept', 100, 320)], creta: ['La dreapta... aliniați!'], cretaY: 30 } },
  { c: 'C', poza: 'gandeste', t: 'Întorc capul spre stânga și mă uit la colegul de la capăt.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Capul se întoarce spre flancul drept, adică spre dreapta ta. Apoi faci pași mici, înainte sau înapoi, până când vârfurile tălpilor tale sunt în linie cu ale colegului din dreapta.', s: { obiecte: [...linie(200), { ...et('fd', 'flancul drept', 100, 320), lumina: true }], creta: ['La dreapta... aliniați!'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Există și comanda La stânga, aliniați. Atunci ne aliniem după flancul stâng și întoarcem capul spre stânga. Orice aliniere se încheie cu comanda Drepți, când privim din nou înainte.', s: { obiecte: [...linie(200), { ...et('fs', 'flancul stâng', 525, 320), lumina: true }], creta: ['La stânga... aliniați!', 'Drepți!'], cretaY: 20 } },
  { c: 'B', q: { text: 'La comanda „La stânga... aliniați!”, după cine ne aliniem?', rostit: 'La comanda La stânga, aliniați, după cine ne aliniem?', var: ['flancul stâng', 'flancul drept', 'colegul din spate'], corect: 'flancul stâng', bine: 'Corect! Comanda ne spune singură direcția: ne aliniem după flancul stâng, cu capul întors spre stânga.', rau: 'Comanda începe cu La stânga. Întoarcem capul spre stânga și ne aliniem după flancul stâng.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, câteva capcane. Prima: confundăm intervalul cu distanța. Ține minte așa: intervalul e lateral, iar distanța e față-spate.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Alte greșeli: unii întorc capul înainte de cuvântul de execuție. Alții rămân cu capul întors și după Drepți. Iar în coloană, unii privesc în lateral, nu spre ceafa colegului.', s: { obiecte: cu(GRESELI, ['x2', 'x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'În coloană, colegul din față e prea aproape și nu poți întinde brațul. Ce faci?', var: ['fac un pas mic înapoi', 'îl împing ușor', 'rămân așa'], corect: 'fac un pas mic înapoi', bine: 'Corect! Ne potrivim noi distanța, cu un pas mic, fără să-l împingem pe celălalt.', rau: 'Nu împingem colegul. Facem noi un pas mic înapoi, până când brațul întins abia îi atinge umărul.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Formațiile ne ajută și în afara sălii. În excursie, clasa merge pe trotuar în coloană câte doi, cu un adult în față și unul la coada coloanei.', s: { obiecte: TROTUAR } },
  { c: 'B', poza: 'arata', t: 'La trecerea de pietoni, capul coloanei se oprește și așteaptă semnalul adultului. Traversăm toți odată, fără să alergăm și fără să rupem coloana.', s: { obiecte: [...TROTUAR, { k: 'trec', e: '🚸', m: 50, x: 312, y: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă perechea mea merge mai încet decât mine?' },
  { c: 'B', poza: 'bucuros', t: 'Îți potrivești pasul cu al perechii tale. O coloană merge în același ritm, așa încât nimeni să nu rămână în urmă. Așa ne purtăm într-o echipă.' },
  { c: 'B', q: { text: 'Ce formație folosește clasa pe trotuar, într-o excursie?', var: ['coloana câte doi', 'linia pe un rând', 'cercul'], corect: 'coloana câte doi', bine: 'Bravo! Coloana câte doi ocupă puțin loc pe trotuar și ne ține împreună.', rau: 'Pe trotuar mergem în coloană câte doi. O linie ar ocupa tot trotuarul, iar un cerc nu poate înainta.' } },
  { c: 'B', poza: 'bucuros', t: 'Un joc pentru acasă: cu familia, faceți pe hol o linie, apoi o coloană. Cine dă comanda verifică intervalul cu palma și distanța cu brațul. Alegeți un loc fără obiecte pe jos.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'formații în familie', m: 110, x: 312, y: 170 }] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte numele formațiilor și regulile alinierii.', s: { obiecte: [], card: { titlu: '⭐ Formații și aliniere', randuri: ['Linia: unul lângă altul. Coloana: unul în spatele altuia', 'Frontul, flancul drept și flancul stâng; capul și coada coloanei', 'Intervalul, lateral, cât o palmă; distanța, față-spate, cât un braț', 'Numărătoarea începe de la flancul drept', 'Alinierea La dreapta sau La stânga se încheie cu Drepți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În linie stăm unul lângă altul, în coloană unul în spatele altuia. Intervalul e lateral, cât o palmă, iar distanța e față-spate, cât un braț. Numărătoarea și linia după înălțime încep de la flancul drept.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Copiii așezați unul lângă altul formează...', null, 'o linie', ['o coloană', 'un cerc']),
    b('Primul copil dintr-o coloană se află la...', null, 'capul coloanei', ['coada coloanei', 'flancul stâng']),
    b('Spațiul lateral dintre doi colegi se numește...', null, 'interval', ['distanță', 'front']),
    // mediu
    e('Partea spre care privește o linie se numește...', null, 'front', ['flanc', 'coadă']),
    e('La numărătoare, primul care spune numărul stă la...', null, 'flancul drept', ['flancul stâng', 'mijloc']),
    e('În semicerc, profesorul stă...', null, 'în centru', ['la un capăt', 'în spatele copiilor'], 'În semicerc, profesorul stă în centru, iar copiii sunt la aceeași depărtare de el.'),
    // de gândire
    e('Stai față în față cu o linie. Flancul ei drept e în partea ta...', null, 'stângă', ['dreaptă', 'din spate'], 'Când stai față în față cu cineva, dreapta lui e în stânga ta.'),
    e('O linie de 8 copii numără câte doi. Câți copii trec în rândul al doilea?', 'O linie de opt copii numără câte doi. Câți copii trec în rândul al doilea?', 4, [2, 8], 'În rândul al doilea trec numerele doi, adică jumătate dintre copii: patru din opt.'),
  ];
}
