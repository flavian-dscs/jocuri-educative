// Limba și literatura română, clasa a III-a (varianta Completă): ascultăm și urmăm instrucțiuni – părțile unei
// instrucțiuni (scopul, materialele, pașii numerotați, rezultatul); verbele care ne îndeamnă (îndoaie, ține,
// desenează); cuvintele de loc și direcție (pe diagonală, în jos, deasupra, la dreapta); cuvintele de ordine;
// o figurină origami (cățelul din hârtie); regulile unui joc nou, cu cazurile lui („sau”); capcane: începem
// prea repede, stânga și dreapta, întrebarea neclară; un test de ascultare cu verificare; aplicăm: dăm chiar
// noi instrucțiuni. Varianta De bază: cl3-instructiuni. Instrucțiuni și joc originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-instructiuni-complet', baza: 'cl3-instructiuni', titlu: 'Ascultăm și urmăm instrucțiuni', icon: '🎀', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-instructiuni-audiate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const STRUCTURA = coloanaCuv([
  ['s1', '🎯 Scopul: ce obținem la sfârșit'],
  ['s2', '🧰 Materialele: ce ne trebuie'],
  ['s3', '🔢 Pașii, în ordine'],
  ['s4', '✅ Rezultatul: verificăm ce a ieșit'],
], 70, { m: 22, bg: '#e0f2fe' }, 85);
const MATERIALE = [
  { k: 'tit', w: 'Cățelul din hârtie: ne trebuie', box: true, bg: '#fde68a', m: 22, x: 312, y: 45 },
  ...rand([['m1', '🟧', 'o foaie pătrată'], ['m2', '✏️', 'un creion negru']], 180, { m: 90 }),
  { k: 'nu', w: 'fără foarfecă, fără lipici', box: true, bg: '#fecaca', m: 20, x: 312, y: 330 },
];
const PASII = [
  { k: 'tit', w: 'Cum facem un cățel din hârtie', box: true, bg: '#fde68a', m: 22, x: 312, y: 35 },
  ...coloanaCuv([
    ['o1', '1. Îndoaie pătratul pe diagonală: iese un triunghi.'],
    ['o2', '2. Ține triunghiul cu vârful în jos.'],
    ['o3', '3. Îndoaie colțurile de sus în jos: sunt urechile.'],
    ['o4', '4. Îndoaie puțin vârful de jos în sus: e botul.'],
    ['o5', '5. Desenează ochii și nasul cu creionul negru.'],
  ], 95, { m: 17, bg: '#e0f2fe' }, 66),
];
const lumina = (chei) => cu(PASII, chei, { lumina: true, bg: '#fde68a' });
const VERBE = [
  { k: 'vt', w: 'Verbe care ne îndeamnă:', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 50 },
  ...['îndoaie', 'ține', 'desenează'].map((w, i) => ({ k: `v${i}`, w, box: true, m: 26, x: 130 + i * 182, y: 130 })),
  { k: 'dt', w: 'Cuvinte de loc și direcție:', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 220 },
  ...['pe diagonală', 'în jos', 'în sus', 'la dreapta'].map((w, i) => ({ k: `d${i}`, w, box: true, m: 20, x: 90 + i * 148, y: 300 })),
];
const ORDINE = [
  ...['întâi', 'apoi', 'după aceea', 'la sfârșit'].map((w, i) => ({ k: `r${i}`, w, box: true, bg: '#fde68a', m: 22, x: 90 + i * 148, y: 200 })),
  { k: 'ro', w: '1 → 2 → 3 → 4', m: 30, x: 312, y: 100, c: '#fde68a' },
];
const JOC = [
  { k: 'jt', w: 'Mingea animalelor', box: true, bg: '#fde68a', m: 22, x: 312, y: 32 },
  ...coloanaCuv([
    ['j1', 'Jucătorii: cel puțin patru copii, în cerc.'],
    ['j2', 'Ne trebuie: o minge moale.'],
    ['j3', 'Cine are mingea spune un animal și o aruncă.'],
    ['j4', 'Cine o prinde spune un animal nou, nespus încă.'],
    ['j5', 'Cine scapă mingea sau repetă un animal iese din cerc.'],
    ['j6', 'Câștigă ultimul jucător rămas în cerc.'],
  ], 85, { m: 17, bg: '#e0f2fe' }, 55),
];
const joc = (chei) => cu(JOC, chei, { lumina: true, bg: '#fde68a' });
const CASA = [
  { k: 'acop', e: '🔺', x: 280, y: 110, m: 110 },
  { k: 'zid', e: '🟦', x: 280, y: 240, m: 130 },
  { k: 'soare', e: '☀️', x: 470, y: 240, m: 70 },
];
const SPALAT = [
  { k: 'sp', e: '🧼', x: 312, y: 45, m: 60 },
  ...coloanaCuv([
    ['w0', 'Scopul: mâini curate. Ne trebuie: apă, săpun.'],
    ['w1', 'Întâi, udă-ți mâinile.'],
    ['w2', 'Apoi, freacă-le cu săpun cât numeri până la 20.'],
    ['w3', 'După aceea, clătește-le bine.'],
    ['w4', 'La sfârșit, șterge-le cu prosopul.'],
  ], 115, { m: 18, bg: '#e0f2fe' }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ascultăm instrucțiuni și să le urmăm pas cu pas. Le întâlnești peste tot: la un joc nou, la abilități practice, chiar și în bucătărie.' },
  { c: 'C', poza: 'gandeste', t: 'Eu ascult, dar uneori tot îmi iese altceva decât trebuia.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des! Instrucțiunile se ascultă altfel decât o poveste. Aici fiecare cuvânt contează: un singur cuvânt scăpat schimbă rezultatul.', s: { obiecte: [{ k: 'ur', e: '👂', x: 312, y: 140, m: 120 }, { k: 'fc', w: 'Fiecare cuvânt contează!', box: true, bg: '#fde68a', m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'bucuros', t: 'Azi facem trei lucruri: o figurină din hârtie, un joc nou și un test de ascultare. La final, schimbăm rolurile și vei da chiar tu instrucțiuni.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O instrucțiune ne spune cum să facem ceva. Una bună are patru părți: scopul, materialele, pașii în ordine și rezultatul, pe care îl verificăm la sfârșit.', s: { obiecte: STRUCTURA } },
  { c: 'B', poza: 'arata', t: 'Scopul îl aflăm chiar de la început, ca să știm spre ce lucrăm. Al nostru este: facem un cățel din hârtie.', s: { obiecte: cu(STRUCTURA, 's1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Arta de a îndoi hârtia ca să obții figurine se numește origami. Pentru cățel ne trebuie doar o foaie pătrată de hârtie colorată și un creion negru. Nu tăiem și nu lipim nimic.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Ce nu ne trebuie pentru cățelul din hârtie?', rostit: null, var: ['lipiciul', 'foaia pătrată', 'creionul negru'], corect: 'lipiciul', bine: 'Bravo! La origami doar îndoim hârtia, fără lipici și fără foarfecă.', rau: 'Ne trebuie doar o foaie pătrată și un creion negru. Lipiciul nu ne trebuie: la origami doar îndoim hârtia.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă pașii. Întâi, îndoaie pătratul pe diagonală, adică de la un colț la colțul opus. Iese un triunghi. Apoi, ține triunghiul cu vârful în jos.', s: { obiecte: lumina(['o1', 'o2']) } },
  { c: 'B', poza: 'arata', t: 'După aceea, îndoaie colțurile de sus în jos: ele sunt urechile. Îndoaie puțin vârful de jos în sus: acesta e botul. La sfârșit, desenează ochii și nasul.', s: { obiecte: lumina(['o3', 'o4', 'o5']) } },
  { c: 'B', poza: 'arata', t: 'Observă cuvintele care ne spun ce să facem: îndoaie, ține, desenează. Sunt verbe care ne îndeamnă, adică ne cer să facem ceva. De obicei, stau la începutul pasului.', s: { obiecte: VERBE.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Apoi sunt cuvintele de loc și de direcție: pe diagonală, în jos, în sus, la dreapta. Dacă le scapi, cățelul iese cu urechile în sus, ca un iepure!', s: { obiecte: VERBE } },
  { c: 'B', q: { text: 'Ce faci cu colțurile de sus ale triunghiului?', rostit: null, var: ['le îndoi în jos', 'le tai', 'le colorezi'], corect: 'le îndoi în jos', bine: 'Corect! Colțurile îndoite în jos devin urechile cățelului.', rau: 'Pasul al treilea spune: îndoaie colțurile de sus în jos. Ele devin urechile.' }, s: { obiecte: lumina('o3') } },
  { c: 'B', poza: 'arata', t: 'Pe hârtie, pașii sunt numerotați: unu, doi, trei. Când instrucțiunile sunt spuse cu voce tare, auzim în locul numerelor cuvinte de ordine: întâi, apoi, după aceea, la sfârșit.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce faci imediat după ce ții triunghiul cu vârful în jos?', rostit: null, var: ['îndoi urechile', 'desenez ochii', 'îndoi botul'], corect: 'îndoi urechile', bine: 'Bravo! Pasul al treilea vine după al doilea: urechile, apoi botul, apoi desenul.', rau: 'După pasul al doilea vine pasul al treilea: îndoim colțurile de sus, adică urechile.' }, s: { obiecte: PASII } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Și regulile unui joc sunt instrucțiuni! Ne spun câți jucători sunt, ce ne trebuie, cum se joacă și cine câștigă. Ascultă regulile unui joc nou, Mingea animalelor.', s: { obiecte: JOC } },
  { c: 'B', poza: 'arata', t: 'Jucătorii sunt cel puțin patru copii, așezați în cerc. Ne trebuie o minge moale. Cine are mingea spune un animal și o aruncă.', s: { obiecte: joc(['j1', 'j2', 'j3']) } },
  { c: 'B', poza: 'arata', t: 'Cine o prinde spune un animal nou, nespus încă. Cine scapă mingea sau repetă un animal iese din cerc. Câștigă ultimul jucător rămas. Spune-mi tu: cine iese din joc?', s: { obiecte: joc(['j4', 'j5', 'j6']) } },
  { c: 'C', poza: 'gandeste', t: 'Iese cine scapă mingea.' },
  { c: 'B', poza: 'arata', t: 'Ai prins doar o parte! Regula are două cazuri: iese și cine scapă mingea, și cine spune un animal deja spus. Cuvântul sau ne arată că sunt două situații.', s: { obiecte: joc('j5') } },
  { c: 'B', q: { text: 'Colegul prinde mingea și spune pisică, dar pisica a mai fost spusă. Ce se întâmplă?', rostit: null, var: ['iese din cerc', 'câștigă jocul', 'aruncă din nou'], corect: 'iese din cerc', bine: 'Corect! A repetat un animal, deci iese din cerc, chiar dacă a prins mingea.', rau: 'Regula spune: cine scapă mingea sau repetă un animal iese din cerc. El a repetat un animal.' }, s: { obiecte: joc('j5') } },
  { c: 'B', q: { text: 'Cine câștigă jocul Mingea animalelor?', rostit: null, var: ['ultimul rămas în cerc', 'cine aruncă primul', 'cel mai înalt'], corect: 'ultimul rămas în cerc', bine: 'Bravo! Ultima regulă ne spune cine câștigă: jucătorul rămas singur în cerc.', rau: 'Ultima regulă spune: câștigă ultimul jucător rămas în cerc.' }, s: { obiecte: joc('j6') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: începem prea repede. Unii copii încep să îndoaie după primul pas și nu mai aud restul. Ascultăm tot, ca să știm de la început ce trebuie să obținem.', s: { obiecte: [{ k: 'gr', e: '🏃', x: 312, y: 130, m: 110 }, { k: 'gt', w: 'Încep după primul pas', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: stânga și dreapta, sus și jos. Dacă le încurci, oprește-te o clipă și arată direcția cu mâna înainte să faci pasul. Hai să facem un test de ascultare: ascultă tot, apoi desenează în gând.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Desenează un pătrat mare. Deasupra pătratului, desenează un triunghi, ca un acoperiș. În dreapta pătratului, desenează un soare mic.' },
  { c: 'B', q: { text: 'Ce ai desenat?', rostit: null, var: ['o casă, cu soarele la dreapta', 'o casă, cu soarele deasupra', 'un copac și un soare'], corect: 'o casă, cu soarele la dreapta', bine: 'Bravo! Pătratul cu triunghiul deasupra e o căsuță, iar soarele stă în dreapta ei.', rau: 'Triunghiul stă deasupra pătratului, ca un acoperiș, iar soarele stă în dreapta.' } },
  { c: 'B', poza: 'arata', t: 'Iată cum trebuia să arate. Dacă desenul tău e altfel, nu-i nimic: caută pasul la care te-ai încurcat. Așa verificăm rezultatul.', s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întrebarea neclară. Dacă spui doar Ce?, adultul nu știe ce n-ai înțeles. Întreabă precis: Unde punem soarele, vă rog? sau Puteți repeta pasul al doilea?', s: { obiecte: [{ k: 'q1', w: 'Ce?', box: true, bg: '#fecaca', tai: true, m: 30, x: 312, y: 110 }, { k: 'q2', w: 'Unde punem soarele, vă rog?', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 220 }, { k: 'q3', w: 'Puteți repeta pasul al doilea?', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Nu ai auzit cât de mare trebuie să fie pătratul. Ce întrebi?', rostit: null, var: ['Cât de mare să fie pătratul?', 'Ce?', 'Mai spuneți ceva?'], corect: 'Cât de mare să fie pătratul?', bine: 'Perfect! O întrebare precisă primește un răspuns precis.', rau: 'Întrebăm exact ce nu am înțeles: Cât de mare să fie pătratul, vă rog?' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum schimbăm rolurile: tu dai instrucțiunile. Spune-i unui frățior cum se spală pe mâini. Nu uita scopul, materialele, verbele care îndeamnă și cuvintele de ordine.', s: { obiecte: [{ k: 'sp', e: '🧼', x: 312, y: 180, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Ca să ai mâinile curate, îți trebuie apă și săpun. Întâi, udă-ți mâinile. Apoi, freacă-le cu săpun cât numeri până la douăzeci. După aceea, clătește-le bine. La sfârșit, șterge-le cu prosopul.', s: { obiecte: SPALAT } },
  { c: 'B', poza: 'bucuros', t: 'Foarte clar! Ai spus scopul și materialele, apoi pașii în ordine, fiecare cu verbul lui: udă, freacă, clătește, șterge. Frățiorul tău poate lucra fără să te mai întrebe nimic.', s: { obiecte: cu(SPALAT, ['w1', 'w2', 'w3', 'w4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla dacă ar șterge mâinile înainte să le clătească?', rostit: null, var: ['ar rămâne săpun pe ele', 'ar fi mai curate', 'nimic'], corect: 'ar rămâne săpun pe ele', bine: 'Exact! Săpunul ar rămâne pe mâini. Ordinea pașilor contează.', rau: 'Fără clătire, săpunul rămâne pe mâini. De aceea pașii se fac în ordine.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum urmăm o instrucțiune.', s: { obiecte: [], card: { titlu: '⭐ Instrucțiunile', randuri: ['Au scop, materiale, pași în ordine și un rezultat.', 'Ascultăm până la capăt, apoi lucrăm pas cu pas.', 'Verbele ne spun ce facem: îndoaie, taie, desenează.', 'Atenție la loc și direcție: sus, jos, stânga, dreapta.', 'Întrebăm precis, apoi verificăm rezultatul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm până la capăt și facem pașii în ordine, atenți la fiecare cuvânt.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne spune scopul unei instrucțiuni?', null, 'ce obținem la sfârșit', ['cine a scris-o', 'cât durează pauza']),
    b('Cum se numește arta de a îndoi hârtia?', null, 'origami', ['pictură', 'modelaj']),
    b('Care cuvânt ne cere să facem ceva?', null, 'îndoaie', ['hârtia', 'pătrată'], 'Verbele ca îndoaie, taie, desenează ne spun ce să facem.'),
    // mediu
    e('Pune creionul la dreapta caietului. Unde este creionul?', null, 'lângă caiet, la dreapta', ['pe caiet', 'la stânga caietului'], 'Ascultă cuvintele de loc: la dreapta caietului.'),
    e('Nu ai auzit cât de lungă e fâșia. Ce întrebare e precisă?', null, 'Cât de lungă să fie?', ['Ce?', 'Mai spuneți ceva?'], 'Întrebăm exact ce nu am înțeles.'),
    e('Cine scapă mingea sau repetă un animal iese. Ana a repetat un animal. Ce face Ana?', null, 'iese din joc', ['câștigă', 'aruncă iar'], 'Cuvântul sau arată că sunt două cazuri.'),
    // de gândire
    e('Desenează un cerc. Sub cerc, desenează un pătrat. Ce este sus?', null, 'cercul', ['pătratul', 'nimic'], 'Pătratul stă sub cerc, deci cercul este deasupra.'),
    e('Figurina ta nu seamănă cu modelul. Ce faci?', null, 'caut pasul greșit', ['o arunc', 'o las așa'], 'Verificăm rezultatul și ne întoarcem la pasul unde ne-am încurcat.'),
  ];
}
