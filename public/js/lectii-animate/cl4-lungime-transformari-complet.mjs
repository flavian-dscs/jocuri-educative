// Matematică, clasa a IV-a (varianta Completă): Unități de lungime – transformări, pe larg. Aceeași lungime scrisă în unități
// diferite; scara unităților (multipli și submultipli ai metrului), × 10 la fiecare treaptă în jos și : 10 în sus; tabelul
// unităților (completăm cu zerouri, citim lungimi cu două unități în ambele sensuri: 2 m 45 cm = 245 cm, 1 305 m = 1 km 305 m);
// compararea lungimilor (întâi aceeași unitate); adunare și scădere cu transformare; capcanele (direcția greșită, zeroul uitat,
// decametru / decimetru); proba prin drumul invers; instrumentele; probleme (drumul la școală, stofa). Doar numere naturale.
// Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-lungime-transformari-complet', baza: 'cl4-lungime-transformari', titlu: 'Unități de lungime: transformări', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-lungime-transformari'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
// scara în trepte, de sus-stânga (km) până jos-dreapta (mm); `sag` = 'ambele': × 10 la coborâre, : 10 la urcare
const scara = (lum = '', sag = '') => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 70 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) o.push({ k: `j${i}`, w: '× 10', m: 16, c: '#bbf7d0', x: X(i) + 26, y: 70 + i * 40 + 42 }, { k: `s${i}`, w: ': 10', m: 16, c: '#bfdbfe', x: X(i) + 58, y: 70 + i * 40 - 2 });
  if (sag) o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 40, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 90, '#bfdbfe', 20));
  return o;
};
// scara pe un rând, sus pe tablă (și capul de tabel al tabelului unităților)
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);
// tabelul unităților: cifre = 'm:2 dm:4 cm:5'; zerourile adăugate de noi se scriu cu * (galbene): 'km:3 hm:0* dam:0* m:0*'
const tabel = (lum, cifre) => [...rand7(lum), ...cifre.split(' ').map((c) => {
  const [u, v] = c.split(':');
  const nou = v.endsWith('*');
  return { k: `c${u}`, w: v.replace('*', ''), box: true, m: 40, x: X(UN.indexOf(u)), y: 115, bg: nou ? '#fde68a' : '#fffbea', lumina: nou };
})];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm pe larg cu unitățile de lungime: le transformăm, le comparăm, socotim cu ele și rezolvăm probleme din viața de zi cu zi.' },
  { c: 'C', poza: 'gandeste', t: 'La sport am alergat trei ture în jurul terenului. Antrenorul a spus o mie două sute de metri, iar tata a spus un kilometru și două sute de metri. Cine are dreptate?', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 100, x: 312, y: 110 }, et('a1', '1 200 m', 170, 260, '#bfdbfe', 34), et('a2', '1 km 200 m', 454, 260, '#bbf7d0', 34)] } },
  { c: 'B', poza: 'arata', t: 'Amândoi! Aceeași lungime se poate scrie în unități diferite. Trecerea dintr-o unitate în alta se numește transformare. Azi învățăm s-o facem fără greșeală.', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 100, x: 312, y: 110 }, et('a1', '1 200 m', 170, 260, '#bfdbfe', 34), et('eg', '=', 312, 260, '#fde68a', 34), et('a2', '1 km 200 m', 454, 260, '#bbf7d0', 34)] } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, scara unităților. Metrul este unitatea principală. Sub el stau submultiplii: decimetrul, centimetrul și milimetrul. Deasupra lui stau multiplii: decametrul, hectometrul și kilometrul.', s: { obiecte: [...scara('m'), et('mul', 'multiplii metrului', 450, 60, '#bbf7d0', 22), et('sub', 'submultiplii metrului', 170, 320, '#bfdbfe', 22)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Între oricare două trepte vecine, regula e aceeași: unitatea de sus este de zece ori mai mare decât cea de jos. De aceea, când coborâm o treaptă înmulțim cu zece, iar când urcăm o treaptă împărțim la zece.', s: { obiecte: scara('', 'ambele') } },
  { c: 'B', poza: 'arata', t: 'Când trecem peste mai multe trepte, înmulțim sau împărțim de mai multe ori cu zece. Peste două trepte folosim o sută, iar peste trei trepte folosim o mie.', s: { obiecte: rand7(), creta: ['1 treaptă → 10', '2 trepte → 100', '3 trepte → 1 000'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu lucrat: câți centimetri au cinci metri? De la metri la centimetri coborâm două trepte, deci înmulțim cu o sută. Cinci metri au cinci sute de centimetri.', s: { obiecte: [...rand7('m dm cm'), op('× 100', 'm', 'cm')], creta: ['5 m = ? cm', '5 × 100 = 500', '!5 m = 500 cm'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Un alt ajutor este tabelul unităților. Scriem ultima cifră a numărului în coloana unității date, apoi completăm cu zerouri până la unitatea cerută. Trei kilometri în metri: trei, zero, zero, zero, adică trei mii de metri.', s: { obiecte: tabel('km m', 'km:3 hm:0* dam:0* m:0*'), creta: ['3 km = 3 000 m'], cretaY: 190 } },
  { c: 'B', q: { text: '8 dm = ? mm', rostit: 'Câți milimetri au opt decimetri?', var: [800, 80, 8000], corect: 800, bine: 'Bravo! De la decimetri la milimetri coborâm două trepte, deci înmulțim cu o sută. În tabel: opt, zero, zero.', rau: 'Numără treptele: decimetru, centimetru, milimetru. Sunt două, deci înmulțim cu o sută: opt sute de milimetri.' }, s: { obiecte: rand7('dm cm mm'), creta: ['8 dm = ? mm'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum urcăm. Câți metri sunt în nouă sute de centimetri? De la centimetri la metri urcăm două trepte, deci împărțim la o sută. Obținem nouă metri.', s: { obiecte: [...rand7('m dm cm'), op(': 100', 'm', 'cm')], creta: ['900 cm = ? m', '900 : 100 = 9', '!900 cm = 9 m'], cretaY: 150 } },
  { c: 'B', q: { text: '15 000 m = ? km', rostit: 'Câți kilometri sunt în cincisprezece mii de metri?', var: [15, 150, 1500], corect: 15, bine: 'Corect! Urcăm trei trepte și împărțim la o mie, adică ștergem trei zerouri. Rămân cincisprezece kilometri.', rau: 'De la metri la kilometri urcăm trei trepte, deci împărțim la o mie. Cincisprezece mii împărțit la o mie fac cincisprezece.' }, s: { obiecte: rand7('km hm dam m'), creta: ['15 000 m = ? km'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cu tabelul transformăm ușor și lungimile scrise cu două unități. Doi metri și patruzeci și cinci de centimetri: doi stă la metri, iar patruzeci și cinci se termină la centimetri. Citim tot numărul: două sute patruzeci și cinci de centimetri.', s: { obiecte: tabel('m cm', 'm:2 dm:4 cm:5'), creta: ['2 m 45 cm = 245 cm'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Tabelul ne ajută și invers. Pentru o mie trei sute cinci metri, ultima cifră stă la metri. Cifra care trece în coloana kilometrilor ne spune câți kilometri avem: un kilometru și trei sute cinci metri.', s: { obiecte: tabel('km m', 'km:1 hm:3 dam:0 m:5'), creta: ['1 305 m = 1 km 305 m'], cretaY: 190 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Transformă în centimetri: patru metri și șapte centimetri.', s: { obiecte: rand7('m cm'), creta: ['4 m 7 cm = ? cm'], cretaY: 190 } },
  { c: 'C', poza: 'gandeste', t: 'Patru metri au patru sute de centimetri. Încă șapte… Patru sute șapte centimetri!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Ai pus un zero la decimetri, acolo unde nu era nimic. În tabel se vede bine: patru, zero, șapte.', s: { obiecte: tabel('m cm', 'm:4 dm:0* cm:7'), creta: ['4 m 7 cm = 407 cm'], cretaY: 190 } },
  { c: 'B', q: { text: '6 km 80 m = ? m', rostit: 'Șase kilometri și optzeci de metri. Câți metri sunt în total?', var: ['6 080', '6 800', '680'], corect: '6 080', bine: 'Bravo! Șase kilometri au șase mii de metri. Cu încă optzeci, fac șase mii optzeci. Zeroul stă la hectometri.', rau: 'După kilometri urmează trei coloane: hectometri, decametri, metri. Optzeci ocupă doar două, deci la hectometri scriem zero: șase mii optzeci.' }, s: { obiecte: rand7('km m'), creta: ['6 km 80 m = ? m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ca să comparăm lungimi scrise în unități diferite, le aducem întâi la aceeași unitate. Ce e mai lung: trei metri sau două sute nouăzeci de centimetri? Trei metri au trei sute de centimetri, iar trei sute e mai mult decât două sute nouăzeci.', s: { obiecte: [], creta: ['3 m ? 290 cm', '300 cm > 290 cm', '!3 m > 290 cm'], cretaY: 110 } },
  { c: 'B', q: { text: '4 km ? 3 900 m', rostit: 'Compară: patru kilometri și trei mii nouă sute de metri. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Patru kilometri înseamnă patru mii de metri, iar patru mii e mai mult decât trei mii nouă sute.', rau: 'Transformă întâi: patru kilometri sunt patru mii de metri. Patru mii e mai mare decât trei mii nouă sute, deci punem semnul mai mare.' }, s: { creta: ['4 km ? 3 900 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel adunăm și scădem. O scândură are un metru și șaizeci de centimetri, iar alta are nouăzeci de centimetri. Puse cap la cap, au o sută șaizeci plus nouăzeci, adică două sute cincizeci de centimetri: doi metri și cincizeci de centimetri.', s: { obiecte: [{ k: 'sc', e: '🪵', m: 70, x: 540, y: 60 }], creta: ['1 m 60 cm + 90 cm', '160 cm + 90 cm = 250 cm', '250 cm = 2 m 50 cm'], cretaY: 130 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: direcția greșită. Cineva a scris că șase sute de centimetri fac șaizeci de mii de metri. A înmulțit, deși trebuia să împartă! Verificarea rapidă: unitate mai mare, număr mai mic.', s: { obiecte: [], creta: ['✘ 600 cm = 60 000 m', '✔ 600 cm = 6 m'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care transformare este corectă?', var: ['7 km = 7 000 m', '7 m = 70 cm', '70 mm = 70 cm'], corect: '7 km = 7 000 m', bine: 'Corect! Un kilometru are o mie de metri, deci șapte kilometri au șapte mii de metri.', rau: 'Șapte metri au șapte sute de centimetri, nu șaptezeci. Șaptezeci de milimetri sunt doar șapte centimetri. Corect este: șapte kilometri egal șapte mii de metri.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zeroul uitat. Cinci kilometri și patruzeci de metri nu fac cinci sute patruzeci de metri, ci cinci mii patruzeci. După kilometri urmează trei cifre: zero, patru, zero.', s: { obiecte: tabel('km m', 'km:5 hm:0* dam:4 m:0'), creta: ['✘ 5 km 40 m = 540 m', '✔ 5 km 40 m = 5 040 m'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: decametrul și decimetrul. Deca arată o unitate mai mare: un decametru are zece metri. Deci arată o unitate mai mică: un metru are zece decimetri. Între ele sunt două trepte!', s: { obiecte: rand7('dam m dm'), creta: ['1 dam = 10 m', '1 m = 10 dm', '1 dam = 100 dm'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce lungime este mai mare: 5 dam sau 50 dm?', rostit: 'Ce lungime este mai mare: cinci decametri sau cincizeci de decimetri?', var: ['cinci decametri', 'cincizeci de decimetri', 'sunt egale'], corect: 'cinci decametri', bine: 'Bravo! Cinci decametri au cincizeci de metri. Cincizeci de decimetri sunt doar cinci metri.', rau: 'Cinci decametri înseamnă cincizeci de metri. Cincizeci de decimetri înseamnă doar cinci metri. Deci cinci decametri sunt mai mult.' } },
  { c: 'B', poza: 'arata', t: 'Cum verificăm o transformare? Facem drumul invers, ca la probă. Am aflat că doi kilometri au două mii de metri. Împărțim două mii la o mie și trebuie să obținem înapoi doi.', s: { obiecte: [], creta: ['2 km = 2 000 m', 'proba: 2 000 : 1 000 = 2'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Măsurăm cu instrumentul potrivit, apoi transformăm dacă e nevoie. Rigla arată centimetri și milimetri. Ruleta și metrul de tâmplărie arată metri și centimetri. Kilometrajul arată kilometri.', s: { obiecte: [{ k: 'i1', e: '📏', m: 64, x: 170, y: 90, l: 'rigla: cm, mm' }, { k: 'i2', e: '🧰', m: 64, x: 454, y: 90, l: 'ruleta: m, cm' }, { k: 'i3', e: '🪚', m: 64, x: 170, y: 260, l: 'metrul de tâmplărie: m, cm' }, { k: 'i4', e: '🚗', m: 64, x: 454, y: 260, l: 'kilometrajul: km' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O problemă. De acasă până la școală, Ioana merge pe jos un kilometru și două sute de metri. Dimineața merge la școală, iar după-amiaza se întoarce acasă, pe același drum.', s: { obiecte: [{ k: 'casa', e: '🏡', m: 90, x: 100, y: 110 }, et('d', '1 km 200 m', 312, 110, '#bbf7d0', 30), { k: 'scoala', e: '🏫', m: 90, x: 524, y: 110 }] } },
  { c: 'B', q: { text: 'Câți metri merge Ioana într-o zi?', var: ['2 400 m', '1 400 m', '1 200 m'], corect: '2 400 m', bine: 'Corect! Un kilometru și două sute de metri înseamnă o mie două sute de metri. Dus și întors, de două ori: două mii patru sute de metri.', rau: 'Întâi transformăm: o mie două sute de metri. Ioana face drumul de două ori, dus și întors: două mii patru sute de metri.' }, s: { creta: ['1 km 200 m = 1 200 m', '1 200 m × 2 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câți kilometri merge în 5 zile de școală?', rostit: 'Câți kilometri merge Ioana în cinci zile de școală?', var: ['12 km', '10 km', '6 km'], corect: '12 km', bine: 'Bravo! Cinci ori două mii patru sute fac douăsprezece mii de metri, adică doisprezece kilometri.', rau: 'Într-o zi merge două mii patru sute de metri. În cinci zile: douăsprezece mii de metri. Împărțim la o mie: doisprezece kilometri.' }, s: { creta: ['1 200 m × 2 = 2 400 m', '2 400 m × 5 = 12 000 m', '12 000 m = ? km'], cretaY: 200 } },
  { c: 'B', q: { text: '🧵 Mama are 3 m de stofă și taie 1 m 70 cm. Cât rămâne?', rostit: 'Mama are trei metri de stofă și taie din ea un metru și șaptezeci de centimetri pentru o față de masă. Cât rămâne?', var: ['1 m 30 cm', '2 m 30 cm', '1 m 70 cm'], corect: '1 m 30 cm', bine: 'Corect! Trei sute de centimetri minus o sută șaptezeci fac o sută treizeci de centimetri, adică un metru și treizeci de centimetri.', rau: 'Transformăm în centimetri: trei sute minus o sută șaptezeci fac o sută treizeci. Asta înseamnă un metru și treizeci de centimetri.' }, s: { obiecte: [{ k: 'stofa', e: '🧵', m: 90, x: 312, y: 100 }], creta: ['3 m = 300 cm', '1 m 70 cm = 170 cm', '300 cm − 170 cm = ?'], cretaY: 180 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: aduc lungimile la aceeași unitate, apoi socotesc. Și verific mereu: unitate mai mare, număr mai mic!', s: { obiecte: scara('', 'ambele'), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile transformărilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Transformări de lungime', randuri: ['În jos pe scară: înmulțim cu 10.', 'În sus pe scară: împărțim la 10.', 'Un kilometru are 1 000 de metri.', 'Unitate mai mare, număr mai mic.', 'Socotim în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adu lungimile la aceeași unitate. În jos pe scară înmulțești cu zece la fiecare treaptă, în sus împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('9 m = ? cm', 'Câți centimetri au nouă metri?', 900, [90, 9000], 'De la metri la centimetri cobori două trepte: înmulțești cu o sută.'),
    b('5 000 m = ? km', 'Câți kilometri sunt în cinci mii de metri?', 5, [50, 500], 'De la metri la kilometri urci trei trepte: împarți la o mie.'),
    b('6 cm = ? mm', 'Câți milimetri au șase centimetri?', 60, [600, 6], 'Un centimetru are zece milimetri.'),
    // mediu
    e('3 m 8 cm = ? cm', 'Câți centimetri au trei metri și opt centimetri?', 308, [38, 380], 'Trei metri au trei sute de centimetri. Adaugă cei opt și nu uita zeroul de la decimetri.'),
    e('2 km 450 m = ? m', 'Câți metri au doi kilometri și patru sute cincizeci de metri?', '2 450', ['2 045', '245'], 'Doi kilometri au două mii de metri. Adaugă restul de metri.'),
    e('7 km ? 6 950 m', 'Compară: șapte kilometri și șase mii nouă sute cincizeci de metri. Ce semn punem?', '>', ['<', '='], 'Transformă întâi kilometrii în metri, apoi compară numerele.'),
    // de gândire
    e('458 cm = ? m ? cm', 'Patru sute cincizeci și opt de centimetri. Câți metri și câți centimetri sunt?', '4 m 58 cm', ['45 m 8 cm', '4 m 5 cm'], 'Un metru are o sută de centimetri. Câte sute întregi sunt în patru sute cincizeci și opt?'),
    e('🏃 O pistă are 400 m. Matei aleargă 6 ture. Cât aleargă în total?', 'O pistă are patru sute de metri. Matei aleargă șase ture. Ce distanță aleargă în total?', '2 km 400 m', ['24 km', '2 km 40 m'], 'Înmulțește, apoi scrie metrii în kilometri și metri: o mie de metri fac un kilometru.'),
  ];
}
