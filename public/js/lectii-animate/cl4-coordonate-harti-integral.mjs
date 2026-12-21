// Matematică, clasa a IV-a (varianta Integrală): Coordonate în rețea, planuri și hărți – toată lecția de la școală, spusă
// concis. Ce știm deja: direcțiile (stânga, dreapta, sus, jos), ordinea literelor în alfabet. Rețeaua: rânduri, coloane,
// căsuțe; coordonatele (întâi litera coloanei, apoi numărul rândului); unde e rândul 1. Harta: desen micșorat, văzut de sus;
// legenda, nordul sus, scara; rețeaua de pe hărțile orașelor. Deplasări scrise cu numere și săgeți (4 →, 2 ↑), calculate
// (litere înainte sau înapoi, rândul crește sau scade) și deplasarea dintre două locuri. Trasee: cel mai scurt (orizontalele
// + verticalele), mai multe trasee la fel de scurte, ocolirea unui obstacol. Planul (clasa văzută de sus, cu legendă; cum
// desenăm planul camerei). Capcane (rândul 1 sus sau jos, căsuța de plecare, ordinea inversă, spre stânga literele merg
// înapoi). Aplicații: scara planului, un traseu real desenat pe plan, un traseu imaginar scris ca program pentru un robot.
// Parcul, cartierul și clasa sunt inventate. Profesor: Cifo. Variantele De bază și Completă: cl4-coordonate-harti(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-coordonate-harti-integral', baza: 'cl4-coordonate-harti', titlu: 'Coordonate în rețea, planuri și hărți', icon: '🧭', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-localizare-harti'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rețeaua și coordonatele', 'Harta și legenda', 'Deplasări pe rețea', 'Trasee', 'Planul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// ---------- rețeaua: coloanele cu litere (jos), rândurile cu numere (în stânga), rândul 1 JOS, ca la tabla de șah ----------
const LIT = 'ABCDEFG';
const svg = (c, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${c}</svg>`)}`;
// o rețea de NC coloane × NR rânduri, cu latura căsuței CEL, așezată pe tablă cu colțul din stânga sus în (X0, Y0)
const reteaua = (NC, NR, CEL, X0, Y0) => {
  const M = 36, W = M + NC * CEL + 4, H = NR * CEL + 4 + M;
  const cx = (c) => M + (LIT.indexOf(c) + 0.5) * CEL, cy = (r) => 4 + (NR - r + 0.5) * CEL;
  // sel: r = rândul colorat, c = coloana colorată, drum = [[litera, rândul], …] (linie punctată), drum2 = un al doilea drum
  const desen = ({ r = 0, c = '', drum = [], drum2 = [] } = {}) => {
    let s = '';
    if (r) s += `<rect x="${M}" y="${4 + (NR - r) * CEL}" width="${NC * CEL}" height="${CEL}" fill="#fde68a" fill-opacity="0.35"/>`;
    if (c) s += `<rect x="${M + LIT.indexOf(c) * CEL}" y="4" width="${CEL}" height="${NR * CEL}" fill="#93c5fd" fill-opacity="0.35"/>`;
    for (let i = 0; i <= NR; i++) s += `<line x1="${M}" y1="${4 + i * CEL}" x2="${M + NC * CEL}" y2="${4 + i * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
    for (let i = 0; i <= NC; i++) s += `<line x1="${M + i * CEL}" y1="4" x2="${M + i * CEL}" y2="${4 + NR * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
    for (let i = 0; i < NC; i++) s += `<text x="${M + (i + 0.5) * CEL}" y="${NR * CEL + 30}" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#93c5fd">${LIT[i]}</text>`;
    for (let i = 1; i <= NR; i++) s += `<text x="17" y="${cy(i) + 8}" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${i}</text>`;
    [[drum, '#86efac'], [drum2, '#f9a8d4']].forEach(([d, cul]) => {
      if (d.length < 2) return;
      s += `<polyline points="${d.map(([l, rr]) => `${cx(l)},${cy(rr)}`).join(' ')}" fill="none" stroke="${cul}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>`;
      const [l, rr] = d[d.length - 1];
      s += `<circle cx="${cx(l)}" cy="${cy(rr)}" r="9" fill="${cul}"/>`;
    });
    return { k: 'grila', img: svg(s, W, H), x: X0 + W / 2, y: Y0 + H / 2, m: W, h: H };
  };
  const loc = (c, r) => ({ x: X0 + cx(c), y: Y0 + cy(r) });
  return { desen, loc };
};

// harta parcului de aventură: 7 coloane (A–G) × 5 rânduri; lacul ocupă C3 și D3
const PRC = reteaua(7, 5, 50, 12, 50);
const LOCURI = [['bilete', '🎫', 'A', 1, 'casa de bilete'], ['cort', '🎪', 'E', 1, 'cortul'], ['roata', '🎡', 'G', 2, 'roata mare'], ['copac', '🌳', 'B', 3, 'copacul'], ['lac1', '🌊', 'C', 3, 'lacul'], ['lac2', '🌊', 'D', 3, ''], ['inghetata', '🍦', 'E', 3, 'înghețata'], ['carusel', '🎠', 'F', 4, 'caruselul'], ['castel', '🏰', 'B', 5, 'castelul'], ['tobogan', '🛝', 'D', 5, 'toboganul']];
const parc = (sel, lum = []) => [PRC.desen(sel), ...LOCURI.map(([k, e, c, r]) => ({ k, e, m: 34, ...PRC.loc(c, r), lumina: lum.includes(k) }))];
const leg = (k, w, y, bg = '#fff', m = 16) => ({ k, w, box: true, bg, m, x: 520, y });
const LEGENDA = [leg('lt', 'Legenda', 50, '#e0f2fe', 17), ...LOCURI.filter((l) => l[4]).map(([k, e, , , nume], i) => leg(`l${i}`, `${e} ${nume}`, 88 + i * 35))];
const et = (k, w, y, bg = '#bbf7d0', m = 20) => ({ k, w, box: true, bg, m, x: 520, y });

// planul cartierului Anei: 6 coloane (A–F) × 5 rânduri
const CRT = reteaua(6, 5, 54, 18, 40);
const CASE = [['casa', '🏠', 'A', 1], ['parcul', '🌳', 'C', 3], ['magazin', '🏪', 'F', 2], ['scoala', '🏫', 'E', 5], ['balon', '🎈', 'C', 5], ['robot', '🤖', 'B', 2]];
const cartier = (sel, chei, lum = []) => [CRT.desen(sel), ...CASE.filter(([k]) => chei.includes(k)).map(([k, e, c, r]) => ({ k, e, m: 36, ...CRT.loc(c, r), lumina: lum.includes(k) }))];

// planul clasei: 5 coloane (A–E) × 4 rânduri; tabla e sus, pe rândul 4
const CLS = reteaua(5, 4, 62, 25, 55);
const OBIECTE_CLASA = [['tabla', '🟩', 'C', 4], ['catedra', '🧑‍🏫', 'E', 4], ['planta', '🪴', 'A', 4], ['usa', '🚪', 'A', 1], ...['B', 'C', 'D'].flatMap((c) => [1, 2].map((r) => [`banca${c}${r}`, '🪑', c, r]))];
const clasa = (sel, lum = []) => [CLS.desen(sel), ...OBIECTE_CLASA.map(([k, e, c, r]) => ({ k, e, m: 38, ...CLS.loc(c, r), lumina: lum.includes(k) }))];
const legC = (k, w, y, bg = '#fff') => ({ k, w, box: true, bg, m: 18, x: 508, y });
const LEG_CLASA = [legC('lt', 'Legenda', 80, '#e0f2fe'), legC('l0', '🟩 tabla', 126), legC('l1', '🧑‍🏫 catedra', 170), legC('l2', '🪑 o bancă', 214), legC('l3', '🚪 ușa', 258), legC('l4', '🪴 planta', 302)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre localizare: coordonatele unei căsuțe dintr-o rețea, hărțile și planurile, deplasările și traseele, adevărate sau inventate.', s: { obiecte: [{ k: 'busola', e: '🧭', m: 110, x: 220, y: 170 }, { k: 'harta', e: '🗺️', m: 100, x: 420, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Vreau să-i explic unui prieten cum ajunge la mine acasă, fără să se rătăcească. Se poate cu matematică?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că se poate! Pornim de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi direcțiile: la dreapta și la stânga, pe orizontală; în sus și în jos, pe verticală. Mai știi ordinea literelor în alfabet: A, B, C, D, E, F, G. Le vom folosi pe amândouă.', s: { obiecte: [{ k: 'd1', e: '⬅️', m: 60, x: 110, y: 120 }, { k: 'd2', e: '➡️', m: 60, x: 210, y: 120 }, { k: 'd3', e: '⬆️', m: 60, x: 410, y: 90 }, { k: 'd4', e: '⬇️', m: 60, x: 510, y: 150 }], creta: ['A  B  C  D  E  F  G'], cretaY: 240 } },
  { c: 'B', q: { text: 'Care dintre aceste deplasări este pe orizontală?', var: ['la dreapta', 'în sus', 'în jos'], corect: 'la dreapta', bine: 'Corect! La dreapta și la stânga ne mișcăm pe orizontală.', rau: 'În sus și în jos ne mișcăm pe verticală. Pe orizontală mergem la dreapta sau la stânga.' } },
  { c: 'B', q: { text: 'Ce literă vine după D în alfabet?', var: ['E', 'C', 'F'], corect: 'E', bine: 'Bravo! După D vine E. Iar înainte de D este C.', rau: 'Spunem alfabetul: A, B, C, D, E. După D vine E.' }, s: { obiecte: [], creta: [] } },

  // Rețeaua și coordonatele
  { cap: 2, c: 'B', poza: 'arata', t: 'O rețea are rânduri, de la stânga la dreapta, și coloane, de sus în jos. Coloanele au litere, rândurile au numere. O coloană și un rând se întâlnesc într-o singură căsuță.', s: { obiecte: [PRC.desen({ c: 'C', r: 2 }), et('e1', 'coloana C', 120, '#bfdbfe'), et('e2', 'rândul 2', 180, '#fde68a'), et('e3', 'căsuța C2', 240)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Litera coloanei și numărul rândului sunt coordonatele căsuței. Le spunem mereu în aceeași ordine: întâi litera, apoi numărul. Căsuța colorată de două ori este C doi. Pe această rețea, rândul unu este jos, ca la tabla de șah.', s: { obiecte: [PRC.desen({ c: 'C', r: 2 }), et('e1', 'întâi litera', 110, '#fde68a'), et('e2', 'apoi numărul', 170, '#fde68a'), et('e3', 'C2 ✔   2C ✘', 240, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce se află în căsuța F4?', rostit: 'Ce se află în căsuța F patru?', var: ['caruselul', 'roata mare', 'înghețata'], corect: 'caruselul', bine: 'Bravo! Pe coloana F urcăm până la rândul patru: acolo este caruselul.', rau: 'Găsim coloana F, apoi urcăm de jos, de la rândul unu, până la rândul patru. Acolo este caruselul.' }, s: { obiecte: [...parc(), ...LEGENDA] } },
  { c: 'B', q: { text: 'Care sunt coordonatele roții mari?', var: ['G doi', 'doi G', 'F doi'], corect: 'G doi', bine: 'Corect! Coloana G, rândul doi. Spunem întâi litera: G doi.', rau: 'Roata e pe coloana G și pe rândul doi. Spunem întâi litera, apoi numărul: G doi.' }, s: { obiecte: [...parc({}, ['roata']), ...LEGENDA] } },

  // Harta și legenda
  { cap: 3, c: 'B', poza: 'arata', t: 'O hartă este un desen micșorat al unui loc, văzut de sus, ca din avion. Pe ea, lucrurile sunt desenate cu semne. Legenda, din dreapta, explică ce înseamnă fiecare semn.', s: { obiecte: [...parc(), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Pe hărți, de obicei, nordul este sus, sudul jos, estul la dreapta și vestul la stânga. Scara hărții ne spune cât înseamnă în realitate o bucată de pe desen. Hărțile orașelor au și ele o rețea, ca să găsim repede o stradă după literă și număr.', s: { obiecte: [{ k: 'b', e: '🧭', m: 90, x: 160, y: 150 }, { ...et('n1', 'N: sus    S: jos', 110, '#fde68a', 20), x: 420 }, { ...et('n2', 'E: dreapta    V: stânga', 170, '#fde68a', 20), x: 420 }, { ...et('n3', 'scara: cât e în realitate', 240, '#bbf7d0', 18), x: 420 }] } },
  { c: 'B', q: { text: 'Ce ne explică legenda unei hărți?', var: ['ce înseamnă semnele', 'cât costă biletul', 'cine a desenat harta'], corect: 'ce înseamnă semnele', bine: 'Corect! Legenda e ca un mic dicționar al semnelor de pe hartă.', rau: 'Legenda arată fiecare semn al hărții și ce înseamnă el.' }, s: { obiecte: [...parc(), ...LEGENDA] } },
  { c: 'B', q: { text: 'Pe o hartă obișnuită, unde este nordul?', var: ['sus', 'jos', 'la stânga'], corect: 'sus', bine: 'Bravo! Nordul este de obicei sus, iar sudul jos.', rau: 'Pe hărți, de obicei, nordul este sus, sudul jos, estul la dreapta și vestul la stânga.' }, s: { obiecte: [{ k: 'b', e: '🧭', m: 100, x: 312, y: 160 }] } },

  // Deplasări pe rețea
  { cap: 4, c: 'B', poza: 'arata', t: 'O deplasare o scriem scurt, cu numere și săgeți. De la casa de bilete, din A unu, mergem patru pătrățele la dreapta și două în sus. Scriem: patru, săgeată la dreapta; două, săgeată în sus.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'A1: 4 →, 2 ↑', 120), et('e2', 'ajungem în E3', 190, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Putem calcula unde ajungem, fără să desenăm. La dreapta sau la stânga se schimbă doar litera: numărăm înainte de la A, adică B, C, D, E. În sus sau în jos se schimbă doar numărul: unu plus doi fac trei. Ajungem în E trei, la înghețată.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'litera: B, C, D, E', 120, '#bfdbfe', 17), et('e2', 'rândul: 1 + 2 = 3', 180, '#fde68a'), et('e3', 'A1 → E3', 240)] } },
  { c: 'B', q: { text: 'De la castel (B5): 4 pătrățele la dreapta, 1 în jos. Unde ajungi?', rostit: 'Pleci de la castel, din B cinci. Mergi patru pătrățele la dreapta și unul în jos. Unde ajungi?', var: ['la carusel', 'la roata mare', 'la tobogan'], corect: 'la carusel', bine: 'Corect! Literele: C, D, E, F. Rândul: cinci minus unu, patru. Ești în F patru, la carusel.', rau: 'Pe litere numărăm patru după B: C, D, E, F. În jos, rândul scade: din cinci în patru. F patru este caruselul.' }, s: { obiecte: [...parc({}, ['castel']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Acum invers: aflăm deplasarea dintre două locuri. De la casa de bilete, din A unu, la roata mare, din G doi. De la A la G sunt șase pătrățele la dreapta. Pe rânduri, doi minus unu: un pătrățel în sus.', s: { obiecte: [...parc({ drum: [['A', 1], ['G', 1], ['G', 2]] }, ['bilete', 'roata']), et('e1', 'A1 → G2', 120), et('e2', '6 →, 1 ↑', 190, '#fde68a')] } },
  { c: 'B', q: { text: 'De la castel (B5) la roata mare (G2): câte pătrățele mergi în jos?', rostit: 'De la castel, din B cinci, la roata mare, din G doi: câte pătrățele mergi în jos?', var: [3, 2, 5], corect: 3, bine: 'Bravo! Rândul scade de la cinci la doi: trei pătrățele în jos.', rau: 'Facem diferența rândurilor: cinci minus doi fac trei. Coborâm trei pătrățele.' }, s: { obiecte: [...parc({}, ['castel', 'roata']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Dai tu indicațiile. Prietenul tău este la tobogan, în D cinci, și vrea la cort, în E unu. Ce deplasare îi spui?', s: { obiecte: [...parc({}, ['tobogan', 'cort']), ...LEGENDA] } },
  { c: 'C', poza: 'gandeste', t: 'De la D la E, un pătrățel la dreapta. De la rândul cinci la rândul unu, patru în jos. Deci: unul la dreapta și patru în jos.', s: { obiecte: [...parc({ drum: [['D', 5], ['E', 5], ['E', 1]] }, ['tobogan', 'cort']), et('e1', 'D5: 1 →, 4 ↓', 120), et('e2', 'ajunge în E1 ✔', 190, '#fde68a')] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Pe hartă se vede: din D cinci la dreapta, în E cinci, apoi coborâm pe lângă înghețată până la cort, în E unu.' },

  // Trasee
  { cap: 5, c: 'B', poza: 'arata', t: 'Un traseu este drumul de la un loc la altul. Câte pătrățele are traseul cel mai scurt? Adunăm pătrățelele pe orizontală cu cele pe verticală. De la A unu la E trei: patru plus doi, șase. Fie că urcăm întâi, fie că mergem întâi la dreapta, tot șase.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]], drum2: [['A', 1], ['A', 2], ['E', 2], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', '4 + 2 = 6 pătrățele', 120, '#bbf7d0', 18), et('e2', '2 trasee la fel de scurte', 190, '#fde68a', 16)] } },
  { c: 'B', q: { text: 'Câte pătrățele are cel mai scurt traseu de la casa de bilete (A1) la carusel (F4)?', rostit: 'Câte pătrățele are cel mai scurt traseu de la casa de bilete, din A unu, la carusel, în F patru?', var: [8, 5, 15], corect: 8, bine: 'Bravo! Cinci pătrățele la dreapta și trei în sus: opt.', rau: 'Numărăm separat: de la A la F, cinci; de la rândul unu la rândul patru, trei. Le adunăm: opt.' }, s: { obiecte: [...parc({}, ['bilete', 'carusel']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Uneori drumul drept e blocat. De la copac, din B trei, la înghețată, în E trei, ar fi trei pătrățele la dreapta. Dar între ele e lacul! Îl ocolim: urcăm unul, mergem trei la dreapta și coborâm unul.', s: { obiecte: [...parc({ drum: [['B', 3], ['B', 4], ['E', 4], ['E', 3]] }, ['copac', 'inghetata', 'lac1', 'lac2']), et('e1', '1 ↑, 3 →, 1 ↓', 120)] } },
  { c: 'B', q: { text: 'Câte pătrățele are traseul care ocolește lacul?', var: [5, 3, 4], corect: 5, bine: 'Corect! Unul în sus, trei la dreapta, unul în jos: cinci. Ocolul e cu două pătrățele mai lung.', rau: 'Adunăm toate bucățile: unul în sus, trei la dreapta, unul în jos. Unu plus trei plus unu fac cinci.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci când e un obstacol, traseul cel mai scurt nu mai e doar orizontalele plus verticalele?' },
  { c: 'B', poza: 'bucuros', t: 'Exact. Atunci căutăm ocolul cel mai mic și numărăm toate pătrățelele lui.' },

  // Planul
  { cap: 6, c: 'B', poza: 'arata', t: 'Un plan este un desen micșorat al unei încăperi sau al unei clădiri, văzut de sus. Iată planul unei clase, pe o rețea. Legenda explică semnele: tabla, catedra, băncile, ușa și planta. Tabla este sus, pe rândul patru.', s: { obiecte: [...clasa(), ...LEG_CLASA] } },
  { c: 'B', q: { text: 'Maria stă în banca din C2. Dan stă chiar în spatele ei, mai departe de tablă. Unde stă Dan?', rostit: 'Maria stă în banca din C doi. Dan stă chiar în spatele ei, mai departe de tablă. Care sunt coordonatele băncii lui Dan?', var: ['C unu', 'C trei', 'B doi'], corect: 'C unu', bine: 'Bravo! Tabla e sus, deci în spate înseamnă mai jos pe plan: C unu.', rau: 'Tabla este pe rândul patru, sus. Mai departe de tablă înseamnă mai jos pe plan: din C doi în C unu.' }, s: { obiecte: [...clasa({ c: 'C', r: 2 }, ['bancaC2']), ...LEG_CLASA] } },
  { c: 'B', poza: 'arata', t: 'Desenăm un traseu pe plan. De la ușă, din A unu, la tablă, în C patru, fără să trecem prin bănci. Urcăm două pătrățele, mergem două la dreapta și încă unul în sus.', s: { obiecte: [...clasa({ drum: [['A', 1], ['A', 3], ['C', 3], ['C', 4]] }, ['usa', 'tabla']), legC('e1', '2 ↑, 2 →, 1 ↑', 150, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte pătrățele are traseul de la ușă la tablă?', var: [5, 4, 6], corect: 5, bine: 'Corect! Doi plus doi plus unu fac cinci pătrățele.', rau: 'Adunăm toate bucățile traseului: două în sus, două la dreapta, unul în sus. Cinci.' } },
  { c: 'B', poza: 'arata', t: 'Cum desenezi planul camerei tale? Îți închipui camera văzută de sus. Alegi o scară, de exemplu un pătrățel pentru o jumătate de metru. Desenezi pereții, apoi mobila cu semne simple, și la final faci legenda.', s: { obiecte: [{ k: 'p1', e: '📐', m: 70, x: 120, y: 150 }, { k: 'p2', e: '✏️', m: 70, x: 250, y: 150 }], creta: ['1. văzută de sus', '2. alegi scara', '3. pereții și mobila, cu semne', '4. legenda'], cretaY: 90 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: unde este rândul unu? Pe unele hărți, rândul unu este sus, iar când urci, numerele scad. Înainte să citești o hartă, uită-te unde este rândul unu.', s: { obiecte: [...parc({ r: 1 }), et('e1', 'aici: rândul 1 jos', 120, '#bbf7d0', 18), et('e2', 'uneori: rândul 1 sus', 190, '#fde68a', 18)], creta: [] } },
  { c: 'B', q: { text: 'Pe o hartă cu rândul 1 sus, ești în C4 și urci 2 pătrățele. Pe ce rând ajungi?', rostit: 'Pe o hartă cu rândul unu sus, ești în C patru și urci două pătrățele. Pe ce rând ajungi?', var: [2, 6, 3], corect: 2, bine: 'Bravo! Rândul unu e sus, deci urcând numerele scad: trei, apoi doi.', rau: 'Pe această hartă, urcând, numerele scad. Din patru urcăm în trei, apoi în doi.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numărăm și căsuța de plecare. Din B doi, trei pătrățele la dreapta înseamnă C, D, E, nu B, C, D. A treia: ordinea inversă. Scriem E doi, nu doi E.', s: { obiecte: [...parc({ r: 2, drum: [['B', 2], ['E', 2]] }), et('e1', 'B2, 3 →: C, D, E ✔', 120), et('e2', 'B, C, D ✘', 180, '#fecaca'), et('e3', 'E2 ✔   2E ✘', 240, '#fde68a')] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: spre stânga, literele merg înapoi în alfabet. De la roata mare, din G doi, patru pătrățele la stânga: F, E, D, C. Ajungem în C doi.', s: { obiecte: [...parc({ r: 2, drum: [['G', 2], ['C', 2]] }, ['roata']), et('e1', 'G2, 4 ←: F, E, D, C', 120), et('e2', 'ajungem în C2', 190, '#fde68a')] } },
  { c: 'B', q: { text: 'Ești în F3 și mergi 3 pătrățele la stânga. Unde ajungi?', rostit: 'Ești în F trei și mergi trei pătrățele la stânga. Unde ajungi?', var: ['C trei', 'D trei', 'I trei'], corect: 'C trei', bine: 'Corect! Spre stânga literele merg înapoi: E, D, C. Rândul rămâne trei.', rau: 'Nu număra căsuța de plecare și mergi înapoi în alfabet: E, D, C. Ajungi în C trei.' }, s: { obiecte: [...parc({ r: 3 }), ...LEGENDA] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Scara planului: pe harta parcului, latura unui pătrățel înseamnă zece metri în realitate. Traseul de la casa de bilete la înghețată are șase pătrățele.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'scara: 1 pătrățel = 10 m', 120, '#fde68a', 16), et('e2', 'traseul: 6 pătrățele', 190, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: '1 pătrățel = 10 m. Câți metri are traseul de 6 pătrățele?', rostit: 'Un pătrățel înseamnă zece metri. Câți metri are traseul de șase pătrățele?', var: ['60 m', '6 m', '16 m'], corect: '60 m', bine: 'Bravo! Șase ori zece fac șaizeci de metri.', rau: 'Fiecare pătrățel înseamnă zece metri. Șase pătrățele: șase ori zece, șaizeci de metri.' } },
  { c: 'B', poza: 'arata', t: 'Un traseu adevărat. Ana povestește: ies din casă și merg trei pătrățele la dreapta. Apoi urc patru, pe lângă parc. La final, încă unul la dreapta, și am ajuns la școală.', s: { obiecte: [...cartier({ drum: [['A', 1], ['D', 1], ['D', 5], ['E', 5]] }, ['casa', 'parcul', 'magazin', 'scoala'], ['casa']), et('e1', 'A1: 3 →, 4 ↑, 1 →', 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe litere: B, C, D și încă unul, E. Pe rânduri: unu plus patru fac cinci. Școala Anei este în E cinci!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Și un traseu inventat. Robotul de jucărie primește un program de săgeți: fiecare săgeată înseamnă un pătrățel. Pleacă din B doi și trebuie să ajungă la balon.', s: { obiecte: [...cartier({}, ['robot', 'balon'], ['robot']), et('e1', '→ → ↑ ↑ ↑ ←', 120, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Robotul pleacă din B2: → → ↑ ↑ ↑ ←. Unde ajunge?', rostit: 'Robotul pleacă din B doi. Merge două pătrățele la dreapta, trei în sus și unul la stânga. Unde ajunge?', var: ['C cinci', 'D cinci', 'C patru'], corect: 'C cinci', bine: 'Corect! Din B doi în D doi, urcă până în D cinci, apoi un pas la stânga: C cinci, la balon.', rau: 'Urmăm săgețile: două la dreapta, din B în D. Trei în sus, din doi în cinci. Una la stânga, din D în C: C cinci.' }, s: { obiecte: [...cartier({ drum: [['B', 2], ['D', 2], ['D', 5], ['C', 5]] }, ['robot', 'balon']), et('e1', '→ → ↑ ↑ ↑ ←', 120, '#fde68a', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Acum îi pot desena prietenului meu un plan cu legendă și îi pot scrie traseul cu săgeți!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Coordonatele unei căsuțe: întâi litera coloanei, apoi numărul rândului.', 'Verifică unde este rândul unu: jos sau sus.', 'Harta și planul sunt desene micșorate, văzute de sus; legenda explică semnele.', 'Pe hartă, de obicei, nordul este sus; scara arată distanțele adevărate.', 'Deplasarea: câte pătrățele pe orizontală și câte pe verticală.', 'Spre dreapta literele merg înainte, spre stânga înapoi; nu numărăm căsuța de plecare.', 'Cel mai scurt traseu: orizontalele plus verticalele, dacă nu e niciun obstacol.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Într-o rețea, coloanele au litere și rândurile au numere. Coordonatele: întâi litera, apoi numărul (C2, nu 2C).',
    'Înainte de a citi o hartă, verificăm unde este rândul 1 (jos sau sus).',
    'Harta și planul sunt desene micșorate, văzute de sus. Legenda explică semnele; scara arată cât înseamnă în realitate.',
    'Pe hărți, de obicei: nordul sus, sudul jos, estul la dreapta, vestul la stânga.',
    'Deplasarea se scrie cu numere și săgeți (4 →, 2 ↑). La dreapta/stânga se schimbă litera, în sus/jos se schimbă numărul.',
    'Cel mai scurt traseu (fără obstacole) = pătrățelele pe orizontală + pătrățelele pe verticală.',
    'Cu scara 1 pătrățel = 10 m, un traseu de 6 pătrățele are 6 × 10 = 60 m.',
  ],
  cuvinte: [
    { cuvant: 'coordonate', sens: 'litera și numărul care arată locul unei căsuțe' },
    { cuvant: 'legendă', sens: 'explicația semnelor de pe o hartă sau un plan' },
    { cuvant: 'plan', sens: 'desen micșorat al unei încăperi sau clădiri, văzut de sus' },
    { cuvant: 'scară', sens: 'cât înseamnă în realitate o bucată de pe desen' },
    { cuvant: 'traseu', sens: 'drumul de la un loc la altul' },
  ],
  intrebari: [
    { q: 'Rândul 1 e jos. Pleci din B2, mergi 3 pătrățele la dreapta și 2 în sus. Unde ajungi?', r: 'în E4' },
    { q: 'Câte pătrățele are cel mai scurt traseu de la A1 la D5 (fără obstacole)?', r: '3 + 4 = 7 pătrățele' },
    { q: 'Ce ne arată legenda unei hărți?', r: 'ce înseamnă semnele de pe hartă' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Litera arată coloana, numărul arată rândul. Nu număra căsuța de unde pleci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce arată litera din coordonatele D3?', 'Ce arată litera din coordonatele D trei?', 'coloana', ['rândul', 'traseul'], 'Litera arată coloana, numărul arată rândul.'),
    e('Cum scriem coordonatele căsuței de pe coloana B și rândul 4?', 'Cum scriem coordonatele căsuței de pe coloana B și rândul patru?', 'B4', ['4B', 'B5'], 'Întâi litera, apoi numărul.'),
    e('Ce explică legenda unei hărți?', null, 'ce înseamnă semnele', ['cât de mare e țara', 'cine a făcut harta'], 'Legenda e dicționarul semnelor.'),
    e('Ești în B3 și mergi 2 pătrățele la dreapta. În ce coloană ajungi?', 'Ești în B trei și mergi două pătrățele la dreapta. În ce coloană ajungi?', 'D', ['C', 'E'], 'Numără doar pătrățelele noi: C, D.'),
    e('Rândul 1 e jos. Ești în A2 și urci 3 pătrățele. Pe ce rând ajungi?', 'Rândul unu este jos. Ești în A doi și urci trei pătrățele. Pe ce rând ajungi?', 5, [4, 6], 'Când rândul unu e jos, urcând, numărul crește.'),
    // mediu
    e('Pe o hartă obișnuită, estul este…', 'Pe o hartă obișnuită, unde este estul?', 'la dreapta', ['la stânga', 'jos'], 'Nordul sus, sudul jos; estul și vestul pe orizontală.'),
    e('Rândul 1 e jos. Pleci din C5: 2 pătrățele la stânga, 3 în jos. Unde ajungi?', 'Rândul unu este jos. Pleci din C cinci, mergi două pătrățele la stânga și trei în jos. Unde ajungi?', 'A doi', ['E doi', 'A unu'], 'La stânga literele merg înapoi: B, A. În jos numărul scade.'),
    e('Câte pătrățele are cel mai scurt traseu de la B1 la F4?', 'Câte pătrățele are cel mai scurt traseu de la B unu la F patru?', 7, [4, 12], 'Adună pătrățelele la dreapta cu cele în sus.'),
    e('Pe plan, 1 pătrățel = 100 m. Traseul are 7 pătrățele. Câți metri are?', 'Pe plan, un pătrățel înseamnă o sută de metri. Traseul are șapte pătrățele. Câți metri are?', '700 m', ['70 m', '107 m'], 'Înmulțește numărul de pătrățele cu o sută de metri.'),
    e('Pe o hartă cu rândul 1 sus, ești în D2 și cobori 3 pătrățele. Unde ajungi?', 'Pe o hartă cu rândul unu sus, ești în D doi și cobori trei pătrățele. Unde ajungi?', 'D cinci', ['D unu', 'G doi'], 'Când rândul unu e sus, coborând, numărul crește.'),
    // de gândire
    e('Rândul 1 e jos. Ce deplasare duce de la D2 la B5?', 'Rândul unu este jos. Ce deplasare duce de la D doi la B cinci?', 'două stânga, trei sus', ['două dreapta, trei sus', 'trei stânga, două sus'], 'De la D la B mergi înapoi în alfabet. De la doi la cinci, rândul crește.'),
    e('Rândul 1 e jos. Robotul pleacă din A1: → → ↑ ↑ → ↑. Unde ajunge?', 'Rândul unu este jos. Robotul pleacă din A unu și merge: două la dreapta, două în sus, una la dreapta, una în sus. Unde ajunge?', 'D patru', ['C patru', 'D trei'], 'Numără separat săgețile orizontale și pe cele verticale.'),
    e('Drumul drept de 4 pătrățele e blocat; ocolești cu 1 sus și 1 jos. Câte pătrățele are ocolul?', 'Drumul drept de patru pătrățele este blocat. Îl ocolești: urci unul, mergi patru, cobori unul. Câte pătrățele are ocolul?', 6, [4, 5], 'Adună toate bucățile traseului.'),
    e('Scara: 1 pătrățel = 50 m. Un traseu are 4 pătrățele dus și tot atâtea întors. Câți metri parcurgi?', 'Pe plan, un pătrățel înseamnă cincizeci de metri. Un traseu are patru pătrățele dus și tot atâtea întors. Câți metri parcurgi?', '400 m', ['200 m', '54 m'], 'Dus și întors: opt pătrățele a câte cincizeci de metri.'),
  ];
}
