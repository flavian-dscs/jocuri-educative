// Matematică, clasa a IV-a (varianta Completă): Unitățile de masă, pe larg – kilogramul (unitatea principală), multiplii
// (chintalul, tona) și toți submultiplii (hectogramul, decagramul, gramul, decigramul, centigramul, miligramul) pe rândul
// unităților; transformarea (masa rămâne aceeași, se schimbă unitatea și numărul): în jos înmulțim cu 10, 100, 1 000, în sus
// împărțim; mase scrise cu două unități, în ambele sensuri (5 t 40 kg = 5 040 kg; 2 750 g = 2 kg 750 g); balanța cu mase
// marcate de unități diferite; capcanele (zeroul care ține locul, chintalul nu e tona, comparăm în aceeași unitate, direcția
// transformării) și proba prin transformarea înapoi; aplicații (camionul pe pod, pâinile de la brutărie). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-masa-transformari-complet', baza: 'cl4-masa-transformari', titlu: 'Unități de masă: kilogramul, tona, chintalul', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-masa-tona-chintal'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rândul complet al unităților: în stânga tona, în dreapta miligramul; între ele, de câte ori e mai mare unitatea din stânga
const SCARA = [['t', 'tona'], ['q', 'chintalul'], ['kg', 'kilogramul'], ['hg', 'hectogramul'], ['dag', 'decagramul'], ['g', 'gramul'], ['dg', 'decigramul'], ['cg', 'centigramul'], ['mg', 'miligramul']];
const FACT = ['× 10', '× 100', '× 10', '× 10', '× 10', '× 10', '× 10', '× 10'];
const sx = (i) => 56 + i * 64;
// un rând: prescurtările în cartonașe, numele dedesubt (pe două rânduri, alternativ), factorii deasupra, între cartonașe
const scara = (lum = [], fact = false) => SCARA.flatMap(([p, n], i) => [
  { k: `u-${p}`, w: p, box: true, bg: p === 'kg' ? '#fde68a' : i < 2 ? '#fecaca' : '#bbf7d0', m: 24, x: sx(i), y: 100, lumina: lum.includes(p) },
  { k: `n-${p}`, w: n, m: 13, c: '#e2e8f0', x: sx(i), y: i % 2 ? 162 : 140 },
  ...(fact && i < SCARA.length - 1 ? [{ k: `f-${i}`, w: FACT[i], m: 15, c: '#fde68a', x: sx(i) + 32, y: 60 }] : []),
]);

// balanța (SVG 300 × 200); inclinare > 0: talerul din stânga coboară
const balanta = (t = 0) => {
  const L = 60 + t, R = 60 - t;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><path d="M${x - 48} ${y + 50} Q${x} ${y + 72} ${x + 48} ${y + 50} Z" fill="#fbbf24" stroke="#fff" stroke-width="2"/>`;
  const s = `<polygon points="130,192 170,192 154,64 146,64" fill="#94a3b8"/><line x1="60" y1="${L}" x2="240" y2="${R}" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="60" r="8" fill="#f59e0b"/>${taler(60, L)}${taler(240, R)}`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">${s}</svg>`)}`;
};
// balanța pe tablă (scara 1,4, colțul din stânga sus în 102, 60); obiectul pe talerul stâng, greutățile una peste alta pe cel drept
const BAL = { k: 'bal', img: balanta(0), x: 312, y: 200, m: 420, h: 280 };
const talerY = 60 + 110 * 1.4;
const greutati = (lista) => lista.map((w, i) => ({ k: `g${i}`, w, box: true, bg: '#cbd5e1', m: 18, x: 438, y: Math.round(talerY - 14 - i * 28) }));

const et = (k, w, x, y, bg = '#bfdbfe', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem o lecție mare despre masă: toate unitățile ei, cum trecem de la una la alta, cum cântărim și cum rezolvăm probleme cu tone, chintale și grame.' },
  { c: 'C', poza: 'gandeste', t: 'Pe punga de făină scrie un kilogram, iar pe cutia de bomboane, cinci sute de grame. Care este mai grea?', s: { obiecte: [ob('faina', '🛍️', 'făină: 1 kg', 200, 160, 100), ob('bomb', '🍬', 'bomboane: 500 g', 424, 160, 100)] } },
  { c: 'B', poza: 'arata', t: 'Ca să le comparăm, le scriem în aceeași unitate. Un kilogram are o mie de grame, iar o mie este mai mult decât cinci sute. Schimbarea unei unități de măsură în alta se numește transformare.', s: { creta: ['1 kg = 1 000 g', '1 000 g > 500 g'], cretaY: 290 } },
  { c: 'B', q: { text: 'După o transformare, masa obiectului…', rostit: 'După o transformare a unității de măsură, ce se întâmplă cu masa obiectului?', var: ['rămâne aceeași', 'crește', 'scade'], corect: 'rămâne aceeași', bine: 'Corect! Se schimbă doar unitatea și numărul scris, nu cât de greu este obiectul.', rau: 'O transformare nu face obiectul mai greu sau mai ușor. Masa rămâne aceeași, doar o scriem în altă unitate.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Unitatea principală pentru masă este kilogramul. Multiplii lui sunt unitățile mai mari: chintalul și tona. Submultiplii sunt cele mai mici: hectogramul, decagramul, gramul, apoi decigramul, centigramul și miligramul.', s: { obiecte: scara(['kg']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prescurtările se scriu cu litere mici și fără punct. Tona se scrie cu litera T, chintalul cu litera Q, iar kilogramul cu literele K și G. Gramul se scrie doar cu litera G.', s: { obiecte: scara(['t', 'q', 'kg', 'g']) } },
  { c: 'B', poza: 'arata', t: 'La dreapta kilogramului, fiecare unitate este de zece ori mai mică decât vecina ei din stânga. Un kilogram are zece hectograme. Un hectogram are zece decagrame. Un decagram are zece grame.', s: { obiecte: scara(['kg', 'hg', 'dag', 'g'], true), creta: ['1 kg = 10 hg = 100 dag = 1 000 g'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'La stânga kilogramului, pașii sunt altfel. O tonă are zece chintale, iar un chintal are o sută de kilograme. Deci o tonă are o mie de kilograme.', s: { obiecte: scara(['t', 'q', 'kg'], true), creta: ['1 t = 10 q = 1 000 kg', '1 q = 100 kg'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'La capătul din dreapta stă miligramul. Un gram are o mie de miligrame. În miligrame scrie, de exemplu, pe cutia de vitamine, cât cântărește o tabletă.', s: { obiecte: scara(['g', 'dg', 'cg', 'mg'], true), creta: ['1 g = 10 dg = 100 cg = 1 000 mg'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte chintale are o tonă?', var: ['10', '100', '1 000'], corect: '10', bine: 'Bravo! O tonă are o mie de kilograme, iar un chintal are o sută. Zece chintale fac o tonă.', rau: 'Un chintal are o sută de kilograme. Ca să ajungem la o mie de kilograme, ne trebuie zece chintale.' } },
  { c: 'B', poza: 'arata', t: 'Regula transformărilor. De la o unitate mai mare la una mai mică, înmulțim cu zece, cu o sută sau cu o mie, după câți pași facem spre dreapta. Rezultatul este un număr mai mare.', s: { obiecte: [], creta: ['mai mare → mai mică: înmulțim', '6 q = 6 × 100 kg = 600 kg', '4 hg = 4 × 100 g = 400 g'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'De la o unitate mai mică la una mai mare, împărțim, iar rezultatul este un număr mai mic. Douăzeci și cinci de mii de grame împărțit la o mie fac douăzeci și cinci de kilograme.', s: { creta: ['mai mică → mai mare: împărțim', '25 000 g = (25 000 : 1 000) kg = 25 kg'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Masa o aflăm cu cântarul sau cu balanța. La balanță, pe un taler stă pepenele, iar pe celălalt punem mase marcate, adică greutăți pe care scrie masa lor: un kilogram, două sute de grame și cincizeci de grame.', s: { obiecte: [BAL, { k: 'pepene', e: '🍈', m: 52, x: 186, y: Math.round(talerY - 26) }, ...greutati(['1 kg', '200 g', '50 g'])], creta: [] } },
  { c: 'B', q: { text: '1 kg + 200 g + 50 g = ? g', rostit: 'Pepenele stă în echilibru cu un kilogram, două sute de grame și cincizeci de grame. Câte grame are pepenele?', var: ['1 250 g', '1 025 g', '1 205 g'], corect: '1 250 g', bine: 'Corect! Un kilogram are o mie de grame. O mie plus două sute plus cincizeci fac o mie două sute cincizeci de grame.', rau: 'Întâi aducem totul la grame: un kilogram are o mie de grame. Apoi adunăm: o mie plus două sute plus cincizeci fac o mie două sute cincizeci de grame.' }, s: { creta: ['1 kg + 200 g + 50 g = ? g'], cretaY: 24 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu verific. Câte kilograme au trei chintale?', s: { obiecte: [], creta: ['3 q = ? kg'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Trei mii de kilograme!' },
  { c: 'B', poza: 'arata', t: 'Atenție, ai înmulțit cu o mie, ca la tone. Chintalul are doar o sută de kilograme. Trei ori o sută fac trei sute de kilograme.', s: { creta: ['3 q = 3 × 100 kg = 300 kg', '3 q = 3 000 kg ✘'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Acum o masă scrisă cu două unități: cinci tone și patruzeci de kilograme. Câte kilograme are în total?', s: { creta: ['5 t 40 kg = ? kg'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Cinci tone au cinci mii de kilograme. Adaug patruzeci: cinci mii patruzeci de kilograme.', s: { creta: ['5 t 40 kg = 5 000 kg + 40 kg', '!5 t 40 kg = 5 040 kg'], cretaY: 140 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și drumul invers: două mii șapte sute cincizeci de grame. Desfacem numărul: două mii de grame fac două kilograme, iar șapte sute cincizeci de grame rămân.', s: { creta: ['2 750 g = 2 000 g + 750 g', '!2 750 g = 2 kg 750 g'], cretaY: 140 } },
  { c: 'B', q: { text: '7 040 kg = ? t și 40 kg', rostit: 'Șapte mii patruzeci de kilograme înseamnă câteva tone și încă patruzeci de kilograme. Câte tone?', var: [7, 70, 704], corect: 7, bine: 'Bravo! Șapte mii de kilograme fac șapte tone, iar patruzeci de kilograme rămân: șapte tone și patruzeci de kilograme.', rau: 'Desfacem: șapte mii de kilograme plus patruzeci de kilograme. Șapte mii împărțit la o mie fac șapte tone.' }, s: { creta: ['7 040 kg = 7 000 kg + 40 kg', '7 040 kg = ? t și 40 kg'], cretaY: 140 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zeroul care ține locul. Patru kilograme și cinci grame nu fac patruzeci și cinci de grame. Patru kilograme au patru mii de grame, plus cinci: patru mii cinci grame.', s: { creta: ['4 kg 5 g ≠ 45 g', '4 kg 5 g = 4 000 g + 5 g = 4 005 g'], cretaY: 140 } },
  { c: 'B', q: { text: '9 kg 30 g = ? g', rostit: 'Nouă kilograme și treizeci de grame. Câte grame sunt?', var: ['9 030 g', '930 g', '9 300 g'], corect: '9 030 g', bine: 'Bravo! Nouă mii de grame plus treizeci fac nouă mii treizeci de grame. Zeroul de la sute ține locul gol.', rau: 'Nouă kilograme au nouă mii de grame. Adăugăm treizeci: nouă mii treizeci. La sute nu avem nimic, așa că scriem zero.' }, s: { creta: ['9 kg 30 g = ? g'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comparăm doar în aceeași unitate. Trei kilograme sau două mii nouă sute de grame? Numărul două mii nouă sute pare mai mare, dar trei kilograme au trei mii de grame.', s: { creta: ['3 kg ? 2 900 g', '3 000 g > 2 900 g', '!3 kg > 2 900 g'], cretaY: 120 } },
  { c: 'B', q: { text: '8 q ? 1 t', rostit: 'Opt chintale și o tonă. Ce semn punem între ele?', var: ['<', '>', '='], corect: '<', bine: 'Corect! O tonă are zece chintale, iar opt este mai puțin decât zece.', rau: 'Aducem la chintale: o tonă are zece chintale. Opt chintale sunt mai puțin decât zece chintale, deci punem semnul mai mic.' }, s: { creta: ['8 q ? 1 t'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: direcția. Când treci la o unitate mai mică, numărul trebuie să crească. Dacă din două tone ți-au ieșit două kilograme, ai împărțit în loc să înmulțești.', s: { creta: ['2 t = 2 000 kg ✔', '2 t = 2 kg ✘'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Ca să fii sigur, fă proba: transformă înapoi. Șapte mii de grame fac șapte kilograme. Proba: șapte ori o mie fac din nou șapte mii de grame, deci am lucrat bine.', s: { creta: ['7 000 g = (7 000 : 1 000) kg = 7 kg', 'proba: 7 kg = 7 × 1 000 g = 7 000 g ✔'], cretaY: 140 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din viața reală. La intrarea pe un pod scrie: cel mult zece tone. Un camion gol are patru tone și cinci sute de kilograme. În el se încarcă șaizeci de saci a câte cincizeci de kilograme.', s: { obiecte: [et('pod', '🌉 POD: cel mult 10 t', 312, 60, '#fecaca', 26), ob('cam', '🚛', 'gol: 4 t 500 kg', 190, 170, 100), ob('sac', '🌾', '60 de saci × 50 kg', 434, 170, 90)], creta: [] } },
  { c: 'B', q: { text: '60 × 50 kg = ? kg', rostit: 'Câte kilograme au cei șaizeci de saci, a câte cincizeci de kilograme?', var: ['3 000 kg', '300 kg', '30 000 kg'], corect: '3 000 kg', bine: 'Bravo! Șase ori cinci fac treizeci, iar cu cele două zerouri obținem trei mii de kilograme, adică trei tone.', rau: 'Înmulțim șaizeci cu cincizeci: șase ori cinci fac treizeci, apoi adăugăm două zerouri. Trei mii de kilograme.' }, s: { creta: ['60 × 50 kg = ? kg'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Adunăm totul în kilograme. Camionul gol are patru mii cinci sute, sacii trei mii. Împreună, șapte mii cinci sute de kilograme, adică șapte tone și cinci sute de kilograme.', s: { creta: ['4 t 500 kg = 4 500 kg', '4 500 kg + 3 000 kg = 7 500 kg', '7 500 kg = 7 t 500 kg'], cretaY: 260 } },
  { c: 'B', q: { text: 'Poate trece camionul încărcat peste pod?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Șapte tone și cinci sute de kilograme sunt mai puțin decât zece tone.', rau: 'Camionul încărcat are șapte tone și cinci sute de kilograme. Este mai puțin decât zece tone, deci poate trece.' } },
  { c: 'B', poza: 'arata', t: 'Încă una, de la brutărie. O pâine are cinci sute de grame. Câte kilograme au treizeci de pâini? Treizeci ori cinci sute fac cincisprezece mii de grame, adică cincisprezece kilograme.', s: { obiecte: [ob('paine', '🍞', '500 g', 312, 110, 100)], creta: ['30 × 500 g = 15 000 g', '15 000 g = (15 000 : 1 000) kg = 15 kg'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Deci aleg unitatea după obiect: grame pentru pâine, kilograme pentru saci, tone pentru camioane. Și înainte de calcul, aduc totul la aceeași unitate!', s: { obiecte: [ob('a', '🍞', 'grame', 150, 160, 90), ob('b', '🌾', 'kilograme', 312, 160, 90), ob('c', '🚛', 'tone', 474, 160, 90)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unitățile de masă, transformările și proba.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Unitățile de masă și transformările', randuri: ['Kilogramul: unitatea principală. Multiplii: chintalul și tona.', 'O tonă = 10 chintale = 1 000 de kilograme.', 'Un kilogram = 1 000 de grame. Un gram = 1 000 de miligrame.', 'Spre unități mai mici înmulțim, spre unități mai mari împărțim.', 'Comparăm și adunăm masele doar în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spre o unitate mai mică înmulțești, spre una mai mare împarți. Adu masele la aceeași unitate înainte de calcul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('8 t = ? kg', 'Câte kilograme au opt tone?', '8 000 kg', ['800 kg', '80 kg'], 'O tonă are o mie de kilograme.'),
    b('4 q = ? kg', 'Câte kilograme au patru chintale?', '400 kg', ['4 000 kg', '40 kg'], 'Un chintal are o sută de kilograme.'),
    b('6 kg = ? g', 'Câte grame au șase kilograme?', '6 000 g', ['600 g', '60 g'], 'Un kilogram are o mie de grame.'),
    // mediu
    e('2 t 75 kg = ? kg', 'Două tone și șaptezeci și cinci de kilograme. Câte kilograme sunt?', '2 075 kg', ['275 kg', '2 750 kg'], 'Două tone au două mii de kilograme. Adună șaptezeci și cinci și ai grijă la zeroul de la sute.'),
    e('36 000 g = ? kg', 'Câte kilograme sunt treizeci și șase de mii de grame?', '36', ['360', '3 600'], 'Urci de la grame la kilograme: împarte la o mie, adică șterge trei zerouri.'),
    e('5 g = ? mg', 'Câte miligrame au cinci grame?', '5 000', ['500', '50'], 'Un gram are o mie de miligrame.'),
    // de gândire
    e('3 kg 400 g ? 3 040 g', 'Trei kilograme și patru sute de grame, față de trei mii patruzeci de grame. Ce semn punem între ele?', '>', ['<', '='], 'Transformă totul în grame: trei kilograme și patru sute de grame fac trei mii patru sute de grame.'),
    e('🛗 Liftul duce cel mult 6 q. Urcă 5 persoane a câte 80 kg și o cutie de 150 kg. Câte kilograme mai pot urca?', 'Liftul poate duce cel mult șase chintale. În el urcă cinci persoane a câte optzeci de kilograme și o cutie de o sută cincizeci de kilograme. Câte kilograme mai pot urca?', '50 kg', ['150 kg', '250 kg'], 'Șase chintale fac șase sute de kilograme. Află cât au persoanele și cutia, apoi scade.'),
  ];
}
