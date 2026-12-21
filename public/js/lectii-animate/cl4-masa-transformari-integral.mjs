// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre unitățile de masă – ce știm deja (masa, cântărirea,
// kilogramul, gramul, jumătatea și sfertul de kilogram); submultiplii kilogramului (hectogramul, decagramul, gramul, apoi
// decigramul, centigramul, miligramul); multiplii (chintalul și tona: 1 q = 100 kg, 1 t = 10 q = 1 000 kg) și unde îi folosim;
// transformări (spre unități mai mici înmulțim, spre unități mai mari împărțim; masa rămâne aceeași); mase scrise cu două
// unități, în ambele sensuri; instrumentele (cântarele, balanța cu talere și masele marcate, echilibrul); capcane (chintalul nu
// e tona, zeroul care ține locul, comparăm în aceeași unitate, kilogramul de fier și kilogramul de puf); aplicații (camionul pe
// pod, pâinile). Programa: kilogramul, multiplii și submultiplii (inclusiv tona și chintalul); transformări în limita
// operațiilor cunoscute; cântarul, balanța. Variantele De bază și Completă: cl4-masa-transformari(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-masa-transformari-integral', baza: 'cl4-masa-transformari', titlu: 'Unități de masă: kilogramul, tona, chintalul', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-masa-tona-chintal'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Submultiplii kilogramului', 'Chintalul și tona', 'Transformăm', 'Mase cu două unități', 'Cântarul și balanța', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// rândul unităților: în stânga tona, în dreapta miligramul; deasupra, de câte ori e mai mare unitatea din stânga
const SCARA = [['t', 'tona'], ['q', 'chintalul'], ['kg', 'kilogramul'], ['hg', 'hectogramul'], ['dag', 'decagramul'], ['g', 'gramul'], ['dg', 'decigramul'], ['cg', 'centigramul'], ['mg', 'miligramul']];
const FACT = ['× 10', '× 100', '× 10', '× 10', '× 10', '× 10', '× 10', '× 10'];
const sx = (i) => 56 + i * 64;
const scara = (lum = [], fact = false, y = 100) => SCARA.flatMap(([p, n], i) => [
  { k: `u-${p}`, w: p, box: true, bg: p === 'kg' ? '#fde68a' : i < 2 ? '#fecaca' : '#bbf7d0', m: 24, x: sx(i), y, lumina: lum.includes(p) },
  { k: `n-${p}`, w: n, m: 13, c: '#e2e8f0', x: sx(i), y: y + (i % 2 ? 62 : 40) },
  ...(fact && i < SCARA.length - 1 ? [{ k: `f-${i}`, w: FACT[i], m: 15, c: '#fde68a', x: sx(i) + 32, y: y - 40 }] : []),
]);

// balanța (SVG 300 × 200); inclinare > 0: talerul din stânga coboară
const balanta = (t = 0) => {
  const L = 60 + t, R = 60 - t;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><path d="M${x - 48} ${y + 50} Q${x} ${y + 72} ${x + 48} ${y + 50} Z" fill="#fbbf24" stroke="#fff" stroke-width="2"/>`;
  const s = `<polygon points="130,192 170,192 154,64 146,64" fill="#94a3b8"/><line x1="60" y1="${L}" x2="240" y2="${R}" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="60" r="8" fill="#f59e0b"/>${taler(60, L)}${taler(240, R)}`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">${s}</svg>`)}`;
};
// balanța pe tablă (scara 1,4, colțul din stânga sus în 102, 60); obiectul pe talerul stâng, greutățile pe cel drept
const BAL = (t = 0) => ({ k: 'bal', img: balanta(t), x: 312, y: 200, m: 420, h: 280 });
const talerY = 60 + 110 * 1.4;
const greutati = (lista, dy = 0) => lista.map((w, i) => ({ k: `g${i}`, w, box: true, bg: '#cbd5e1', m: 18, x: 438, y: Math.round(talerY - 14 - i * 28 - dy) }));

const et = (k, w, x, y, bg = '#bfdbfe', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
const ecran = (k, w, x = 312, y = 230) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m: 40, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre unitățile de masă: kilogramul, unitățile mai mici, chintalul și tona, transformările, cântarul și balanța.', s: { obiecte: [ob('bal0', '⚖️', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe un pod scrie: cel mult zece tone. Pe punga de mere scrie: trei kilograme. Cum se leagă tonele de kilograme?', s: { obiecte: [et('pod', '🌉 cel mult 10 t', 200, 150, '#fecaca'), ob('mere', '🍎', '3 kg', 440, 150, 90)] } },
  { c: 'B', poza: 'bucuros', t: 'Asta aflăm azi! Toate unitățile de masă fac parte din aceeași familie, iar dintr-una în alta trecem prin transformări.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Masa ne spune cât de greu este un corp. O aflăm prin cântărire. Unitatea principală de măsură pentru masă este kilogramul. Știi deja că un kilogram are o mie de grame, iar o tonă are o mie de kilograme.', s: { obiecte: [et('kg', 'kilogramul: kg', 312, 70, '#fde68a', 30)], creta: ['1 kg = 1 000 g', '1 t = 1 000 kg'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Jumătate de kilogram înseamnă cinci sute de grame, iar un sfert de kilogram, două sute cincizeci de grame. Alegem unitatea după obiect: grame pentru o ciocolată, kilograme pentru un sac, tone pentru un camion.', s: { obiecte: [ob('a', '🍫', 'grame', 150, 100, 80), ob('b', '🌾', 'kilograme', 312, 100, 80), ob('c', '🚛', 'tone', 474, 100, 80)], creta: ['jumătate de kg = 500 g', 'un sfert de kg = 250 g'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce unitate este potrivită pentru masa unui elefant?', var: ['tona', 'gramul', 'miligramul'], corect: 'tona', bine: 'Corect! Un elefant este foarte greu, așa că îi spunem masa în tone.', rau: 'Pentru corpurile foarte grele, ca un elefant sau un camion, folosim tona.' }, s: { obiecte: [ob('el', '🐘', '', 312, 150, 120)], creta: [] } },
  { c: 'B', q: { text: 'Câte grame are jumătate de kilogram?', var: [500, 50, 250], corect: 500, bine: 'Bravo! Un kilogram are o mie de grame, iar jumătate din o mie este cinci sute.', rau: 'Un kilogram are o mie de grame. Jumătate din o mie înseamnă cinci sute de grame.' }, s: { obiecte: [] } },

  // Submultiplii kilogramului
  { cap: 2, c: 'B', poza: 'arata', t: 'Unitățile mai mici decât kilogramul se numesc submultipli. Primii sunt hectogramul, cu o sută de grame, decagramul, cu zece grame, și gramul.', s: { obiecte: scara(['kg', 'hg', 'dag', 'g']), creta: ['1 hg = 100 g', '1 dag = 10 g'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'La dreapta kilogramului, fiecare unitate este de zece ori mai mică decât vecina ei din stânga. Un kilogram are zece hectograme, o sută de decagrame și o mie de grame.', s: { obiecte: scara(['kg', 'hg', 'dag', 'g'], true), creta: ['1 kg = 10 hg = 100 dag = 1 000 g'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'După gram urmează unități și mai mici: decigramul, centigramul și miligramul. Un gram are o mie de miligrame. În miligrame scrie, de exemplu, pe cutia de vitamine, cât cântărește o tabletă.', s: { obiecte: scara(['g', 'dg', 'cg', 'mg'], true), creta: ['1 g = 10 dg = 100 cg = 1 000 mg'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Simbolurile se scriu cu litere mici și fără punct. Kilogramul se scrie cu literele K și G, gramul doar cu litera G, iar miligramul cu literele M și G.', s: { obiecte: scara(['kg', 'g', 'mg']), creta: [] } },
  { c: 'B', q: { text: 'Câte grame are un hectogram?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Hecto înseamnă o sută: un hectogram are o sută de grame.', rau: 'Hectogram, decagram, gram: două trepte. Înmulțim cu o sută: o sută de grame.' } },
  { c: 'B', q: { text: 'Câte miligrame are un gram?', var: [1000, 100, 10], corect: 1000, bine: 'Corect! Mili înseamnă a mia parte, deci un gram are o mie de miligrame.', rau: 'De la gram la miligram sunt trei trepte: decigram, centigram, miligram. Înmulțim cu o mie.' } },

  // Chintalul și tona
  { cap: 3, c: 'B', poza: 'arata', t: 'Unitățile mai mari decât kilogramul se numesc multipli. Folosim chintalul și tona. Un chintal are o sută de kilograme. O tonă are zece chintale, adică o mie de kilograme.', s: { obiecte: scara(['t', 'q', 'kg'], true), creta: ['1 q = 100 kg', '1 t = 10 q = 1 000 kg'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'De ce chintalul se scrie cu litera Q? Și de ce de la chintal la kilogram se înmulțește cu o sută, nu cu zece?' },
  { c: 'B', poza: 'arata', t: 'Litera Q vine din numele chintalului în alte limbi. Iar între chintal și kilogram ar fi o treaptă la mijloc, pe care nu o folosim. De aceea pasul este o sută. Chintalul se folosește la recolte, iar tona la camioane și vagoane.', s: { obiecte: [ob('a', '🌽', 'recolta: chintale', 200, 140, 90), ob('b', '🚂', 'vagonul: tone', 424, 140, 90)], creta: [] } },
  { c: 'B', q: { text: 'Câte kilograme are un chintal?', var: [100, 10, 1000], corect: 100, bine: 'Corect! Un chintal are o sută de kilograme.', rau: 'Chintalul are o sută de kilograme. O mie de kilograme are tona.' } },
  { c: 'B', q: { text: 'Câte chintale are o tonă?', var: [10, 100, 1000], corect: 10, bine: 'Bravo! O tonă are o mie de kilograme, iar un chintal o sută: zece chintale fac o tonă.', rau: 'O tonă are o mie de kilograme. Ca să ajungem la o mie din o sută în o sută, ne trebuie zece chintale.' } },

  // Transformăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mică, înmulțim: cu zece, cu o sută sau cu o mie, după câți pași facem spre dreapta. Șase chintale au șase sute de kilograme. Patru hectograme au patru sute de grame.', s: { obiecte: scara([], true, 70), creta: ['mai mare → mai mică: înmulțim', '6 q = 6 × 100 kg = 600 kg', '4 hg = 4 × 100 g = 400 g'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mare, împărțim. Douăzeci și cinci de mii de grame fac douăzeci și cinci de kilograme. Trei mii de kilograme fac trei tone.', s: { creta: ['mai mică → mai mare: împărțim', '25 000 g = (25 000 : 1 000) kg = 25 kg', '3 000 kg = (3 000 : 1 000) t = 3 t'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'După o transformare, masa obiectului rămâne aceeași. Se schimbă doar unitatea și numărul. Cu cât unitatea este mai mică, cu atât numărul este mai mare.', s: { obiecte: [ob('cam', '🚛', '', 312, 90, 100), et('m1', '3 t', 200, 220, '#fecaca', 34), { k: 'eg', w: '=', m: 40, c: '#fde68a', x: 312, y: 220 }, et('m2', '3 000 kg', 440, 220, '#fde68a', 34)], creta: [] } },
  { c: 'B', q: { text: '8 t = ? kg', rostit: 'Câte kilograme au opt tone?', var: ['8 000', '800', '80'], corect: '8 000', bine: 'Bravo! O tonă are o mie de kilograme, deci opt tone au opt mii.', rau: 'Tona e mai mare, deci înmulțim cu o mie: opt mii de kilograme.' }, s: { obiecte: [], creta: ['8 t = ? kg'], cretaY: 150 } },
  { c: 'B', q: { text: '700 kg = ? q', rostit: 'Câte chintale sunt în șapte sute de kilograme?', var: [7, 70, 700], corect: 7, bine: 'Corect! Chintalul e mai mare, deci împărțim la o sută: șapte chintale.', rau: 'Un chintal are o sută de kilograme. Șapte sute împărțit la o sută fac șapte.' }, s: { creta: ['700 kg = ? q'], cretaY: 150 } },
  { c: 'B', q: { text: '40 dag = ? g', rostit: 'Câte grame au patruzeci de decagrame?', var: [400, 4, 4000], corect: 400, bine: 'Bravo! Un decagram are zece grame, deci patruzeci au patru sute de grame.', rau: 'Spre gram coborâm o treaptă și înmulțim cu zece: patruzeci ori zece fac patru sute.' }, s: { creta: ['40 dag = ? g'], cretaY: 150 } },

  // Mase cu două unități
  { cap: 5, c: 'B', poza: 'arata', t: 'Unele mase se scriu cu două unități. Cinci tone și patruzeci de kilograme: cinci tone au cinci mii de kilograme, plus patruzeci, fac cinci mii patruzeci de kilograme.', s: { creta: ['5 t 40 kg = 5 000 kg + 40 kg', '!5 t 40 kg = 5 040 kg'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Și invers: două mii șapte sute cincizeci de grame. Desfacem numărul: două mii de grame fac două kilograme, iar șapte sute cincizeci de grame rămân.', s: { creta: ['2 750 g = 2 000 g + 750 g', '!2 750 g = 2 kg 750 g'], cretaY: 140 } },
  { c: 'B', q: { text: '3 kg 200 g = ? g', rostit: 'Câte grame au trei kilograme și două sute de grame?', var: ['3 200', '3 020', '320'], corect: '3 200', bine: 'Corect! Trei mii plus două sute fac trei mii două sute de grame.', rau: 'Trei kilograme au trei mii de grame. Plus două sute: trei mii două sute.' }, s: { creta: ['3 kg 200 g = ? g'], cretaY: 150 } },
  { c: 'B', q: { text: '7 040 kg = ? t și 40 kg', rostit: 'Șapte mii patruzeci de kilograme înseamnă câteva tone și încă patruzeci de kilograme. Câte tone?', var: [7, 70, 704], corect: 7, bine: 'Bravo! Șapte mii de kilograme fac șapte tone, iar patruzeci de kilograme rămân.', rau: 'Desfacem: șapte mii de kilograme și patruzeci de kilograme. Șapte mii împărțit la o mie fac șapte tone.' }, s: { creta: ['7 040 kg = 7 000 kg + 40 kg'], cretaY: 150 } },

  // Cântarul și balanța
  { cap: 6, c: 'B', poza: 'arata', t: 'Masa o aflăm cu instrumente de măsură. Cântarul de bucătărie arată grame, cântarul de persoane arată kilograme, iar bascula cântărește camioane întregi, în tone.', s: { obiecte: [ob('a', '🥣', 'de bucătărie', 110, 90, 70), ob('b', '🧍', 'de persoane', 312, 90, 70), ob('c', '🚛', 'bascula', 514, 90, 70), ecran('e1', '350 g', 110, 220), ecran('e2', '32 kg', 312, 220), ecran('e3', '12 t', 514, 220)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Balanța are două talere. Pe un taler punem obiectul, pe celălalt mase marcate, adică greutăți pe care scrie masa lor. Când brațul stă drept, este echilibru: ambele talere au aceeași masă.', s: { obiecte: [BAL(0), { k: 'pepene', e: '🍈', m: 52, x: 186, y: Math.round(talerY - 26) }, ...greutati(['1 kg', '200 g', '50 g'])] } },
  { c: 'B', q: { text: '1 kg + 200 g + 50 g = ? g', rostit: 'Pepenele stă în echilibru cu un kilogram, două sute de grame și cincizeci de grame. Câte grame are pepenele?', var: ['1 250', '1 025', '1 205'], corect: '1 250', bine: 'Corect! O mie plus două sute plus cincizeci fac o mie două sute cincizeci de grame.', rau: 'Aducem totul la grame: un kilogram are o mie. Apoi adunăm: o mie două sute cincizeci de grame.' } },
  { c: 'B', poza: 'arata', t: 'Dacă talerul cu obiectul coboară, obiectul este mai greu decât greutățile. Adăugăm mase marcate până când brațul stă drept.', s: { obiecte: [BAL(18), { k: 'pepene', e: '📦', m: 52, x: 186, y: Math.round(talerY - 26 + 25) }, ...greutati(['500 g'], 25)] } },
  { c: 'B', q: { text: 'Un pachet stă în echilibru cu 500 g, 200 g și 200 g. Ce masă are pachetul?', rostit: 'Un pachet stă în echilibru cu greutăți de cinci sute, două sute și două sute de grame. Ce masă are pachetul?', var: ['900 g', '700 g', '1 kg'], corect: '900 g', bine: 'Bravo! La echilibru, pachetul are cât greutățile: cinci sute plus două sute plus două sute fac nouă sute de grame.', rau: 'La echilibru, masa pachetului este suma greutăților: nouă sute de grame.' }, s: { obiecte: [BAL(0), { k: 'pepene', e: '📦', m: 52, x: 186, y: Math.round(talerY - 26) }, ...greutati(['500 g', '200 g', '200 g'])] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: chintalul nu este tona. Trei chintale nu au trei mii de kilograme, ci trei sute. Un chintal are doar o sută de kilograme.', s: { obiecte: [], creta: ['✘ 3 q = 3 000 kg', '✔ 3 q = 300 kg'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: zeroul care ține locul. Patru kilograme și cinci grame nu fac patruzeci și cinci de grame, ci patru mii cinci grame.', s: { creta: ['✘ 4 kg 5 g = 45 g', '✔ 4 kg 5 g = 4 005 g'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: comparăm doar în aceeași unitate. Trei kilograme sau două mii nouă sute de grame? Trei kilograme au trei mii de grame, deci sunt mai mult.', s: { creta: ['3 kg ? 2 900 g', '3 000 g > 2 900 g'], cretaY: 140 } },
  { c: 'B', q: { text: '8 q ? 1 t', rostit: 'Ce semn punem între opt chintale și o tonă?', var: ['<', '>', '='], corect: '<', bine: 'Corect! O tonă are zece chintale, iar opt este mai puțin decât zece.', rau: 'O tonă are zece chintale. Opt chintale sunt mai puțin decât zece, deci punem semnul mai mic.' }, s: { creta: ['8 q ? 1 t'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce este mai greu: un kilogram de fier sau un kilogram de puf?', var: ['au aceeași masă', 'fierul', 'puful'], corect: 'au aceeași masă', bine: 'Bravo! Un kilogram este un kilogram. Puful ocupă mai mult loc, dar masa este aceeași.', rau: 'Ambele au exact un kilogram. Puful ocupă mai mult loc, dar nu este mai ușor.' }, s: { obiecte: [ob('a', '🔩', '1 kg', 200, 150, 90), ob('b', '🪶', '1 kg', 424, 150, 90)], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. Podul suportă cel mult zece tone. Un camion gol are patru tone și cinci sute de kilograme. În el se încarcă șaizeci de saci a câte cincizeci de kilograme.', s: { obiecte: [et('pod', '🌉 POD: cel mult 10 t', 312, 60, '#fecaca'), ob('cam', '🚛', 'gol: 4 t 500 kg', 190, 170, 100), ob('sac', '🌾', '60 de saci × 50 kg', 434, 170, 90)] } },
  { c: 'B', q: { text: '60 × 50 kg = ? kg', rostit: 'Câte kilograme au cei șaizeci de saci, a câte cincizeci de kilograme?', var: ['3 000', '300', '30 000'], corect: '3 000', bine: 'Bravo! Șase ori cinci fac treizeci, plus două zerouri: trei mii de kilograme, adică trei tone.', rau: 'Șaizeci ori cincizeci: șase ori cinci fac treizeci, apoi adăugăm două zerouri. Trei mii de kilograme.' }, s: { creta: ['60 × 50 kg = ? kg'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Adunăm totul în kilograme: patru mii cinci sute și trei mii fac șapte mii cinci sute de kilograme, adică șapte tone și cinci sute de kilograme.', s: { creta: ['4 t 500 kg = 4 500 kg', '4 500 kg + 3 000 kg = 7 500 kg', '7 500 kg = 7 t 500 kg'], cretaY: 260 } },
  { c: 'B', q: { text: 'Poate trece camionul încărcat peste pod?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Șapte tone și cinci sute de kilograme sunt mai puțin decât zece tone.', rau: 'Camionul încărcat are șapte tone și cinci sute de kilograme, mai puțin decât zece tone. Poate trece.' } },
  { c: 'B', poza: 'arata', t: 'La brutărie, o pâine are cinci sute de grame. Treizeci de pâini au cincisprezece mii de grame, adică cincisprezece kilograme.', s: { obiecte: [ob('paine', '🍞', '500 g', 312, 110, 100)], creta: ['30 × 500 g = 15 000 g', '15 000 g = 15 kg'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg unitatea după obiect și, înainte de calcul, aduc totul la aceeași unitate.', s: { obiecte: scara([], true), creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Unitatea principală pentru masă este kilogramul.', 'Submultiplii: hectogramul, decagramul, gramul și unitățile mai mici. Multiplii: chintalul și tona.', 'Un chintal are 100 de kilograme. O tonă are 10 chintale, adică 1 000 de kilograme.', 'Un kilogram are 1 000 de grame. Un gram are 1 000 de miligrame.', 'Spre unități mai mici înmulțim, spre unități mai mari împărțim.', 'Cântărim cu cântarul sau cu balanța și masele marcate.', 'Comparăm masele doar în aceeași unitate.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Masa: cât de greu este un corp.', 'Chintalul: unitate de masă de o sută de kilograme.', 'Mase marcate: greutăți pe care scrie masa lor.', 'Echilibru: talerele balanței stau la aceeași înălțime.', 'Bascula: cântar mare pentru camioane.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Masa arată cât de greu este un corp. Unitatea principală pentru masă este kilogramul (kg).',
    'Submultiplii kilogramului: hectogramul (hg), decagramul (dag), gramul (g), decigramul (dg), centigramul (cg), miligramul (mg).',
    'Multiplii: chintalul (q) și tona (t). 1 q = 100 kg; 1 t = 10 q = 1 000 kg.',
    '1 kg = 10 hg = 100 dag = 1 000 g; 1 g = 1 000 mg.',
    'Spre o unitate mai mică înmulțim; spre o unitate mai mare împărțim. Masa rămâne aceeași.',
    'Mase cu două unități: 5 t 40 kg = 5 040 kg; 2 750 g = 2 kg 750 g.',
    'Cântărim cu cântarul sau cu balanța: la echilibru, obiectul are cât masele marcate.',
    'Comparăm masele doar după ce le scriem în aceeași unitate.',
  ],
  cuvinte: [
    { cuvant: 'masă', sens: 'cât de greu este un corp' },
    { cuvant: 'chintal', sens: 'unitate de masă egală cu 100 kg' },
    { cuvant: 'tonă', sens: 'unitate de masă egală cu 1 000 kg' },
    { cuvant: 'mase marcate', sens: 'greutăți pe care scrie masa lor, folosite la balanță' },
    { cuvant: 'echilibru', sens: 'talerele balanței stau la aceeași înălțime' },
    { cuvant: 'basculă', sens: 'cântar mare pentru camioane' },
  ],
  intrebari: [
    { q: '4 q = ? kg', r: '400 kg' },
    { q: '6 kg 50 g = ? g', r: '6 050 g' },
    { q: 'Ce semn punem: 2 t ? 18 q', r: '> (2 t = 20 q)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spre o unitate mai mică înmulțești, spre una mai mare împarți. Adu masele la aceeași unitate înainte de calcul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este unitatea principală pentru masă?', undefined, 'kilogramul', ['gramul', 'litrul'], 'Pe sacii de făină scrie: kg.'),
    e('1 q = ? kg', 'Câte kilograme are un chintal?', 100, [10, 1000], 'Chintalul are o sută de kilograme.'),
    e('5 t = ? kg', 'Câte kilograme au cinci tone?', '5 000', ['500', '50'], 'O tonă are o mie de kilograme.'),
    e('Cu ce cântărim un camion încărcat?', undefined, 'cu bascula', ['cu cântarul de bucătărie', 'cu cilindrul gradat'], 'Pentru camioane există un cântar foarte mare.'),
    // mediu
    e('9 kg = ? g', 'Câte grame au nouă kilograme?', '9 000', ['900', '90'], 'Un kilogram are o mie de grame.'),
    e('3 hg = ? g', 'Câte grame au trei hectograme?', 300, [30, 3000], 'Un hectogram are o sută de grame.'),
    e('2 g = ? mg', 'Câte miligrame au două grame?', '2 000', ['200', '20'], 'Un gram are o mie de miligrame.'),
    e('30 q = ? t', 'Câte tone sunt în treizeci de chintale?', 3, [30, 300], 'Zece chintale fac o tonă.'),
    e('6 t 25 kg = ? kg', 'Șase tone și douăzeci și cinci de kilograme. Câte kilograme sunt?', '6 025', ['625', '6 250'], 'Șase tone au șase mii de kilograme. Atenție la zeroul de la sute.'),
    e('4 kg ? 3 950 g', 'Ce semn punem între patru kilograme și trei mii nouă sute cincizeci de grame?', '>', ['<', '='], 'Transformă kilogramele în grame.'),
    // de gândire
    e('Pe balanță: un pachet = 1 kg + 500 g + 100 g. Câte grame are?', 'Un pachet stă în echilibru cu un kilogram, cinci sute de grame și o sută de grame. Câte grame are pachetul?', '1 600', ['1 501', '1 060'], 'Un kilogram are o mie de grame. Adună toate greutățile.'),
    e('Un sac are 50 kg. Câți saci fac o tonă?', 'Un sac are cincizeci de kilograme. Câți saci fac împreună o tonă?', 20, [2, 50], 'O tonă are o mie de kilograme.'),
    e('Liftul duce cel mult 6 q. Urcă 5 persoane a câte 80 kg. Câte kilograme mai pot urca?', 'Liftul duce cel mult șase chintale. Urcă cinci persoane a câte optzeci de kilograme. Câte kilograme mai pot urca?', 200, [100, 520], 'Șase chintale fac șase sute de kilograme.'),
    e('O ladă are 12 kg 400 g. Scoatem 2 kg 600 g. Câte grame rămân?', 'O ladă are douăsprezece kilograme și patru sute de grame. Scoatem două kilograme și șase sute de grame. Câte grame rămân?', '9 800', ['10 200', '9 200'], 'Scrie totul în grame, apoi scade.'),
  ];
}
