// Matematică, clasa a III-a (varianta Completă): Localizarea într-o rețea – rândul și coloana (termenii), căsuța ca
// loc de întâlnire a unui rând cu o coloană, coordonatele (întâi litera coloanei, apoi numărul rândului), drumul invers
// (de la obiect la coordonate), ce au la fel căsuțele de pe același rând sau de pe aceeași coloană, traseul scris cu
// săgeți și în cuvinte, traseul cel mai scurt, capcanele (ordinea inversă, numărarea căsuței de plecare, sus și jos),
// aplicații (biletul de spectacol: rândul și locul, jocul „Vaporașele”). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-retea-complet', baza: 'cl3-retea', titlu: 'Harta comorii: coordonatele într-o rețea', icon: '🗺️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-localizare-retea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rețeaua 6 × 5: coloanele A–F (sus), rândurile 1–5 (în stânga, de sus în jos);
// se pot colora un rând și o coloană și se poate desena un traseu prin centrele căsuțelor
const LIT = ['A', 'B', 'C', 'D', 'E', 'F'];
const NC = 6, NR = 5, CEL = 54, M = 36;
const cx = (c) => M + (LIT.indexOf(c) + 0.5) * CEL;
const cy = (r) => M + (r - 0.5) * CEL;
const grila = ({ r = 0, c = '', drum = [] } = {}) => {
  const ci = LIT.indexOf(c) + 1;
  let s = '';
  if (r) s += `<rect x="${M}" y="${M + (r - 1) * CEL}" width="${NC * CEL}" height="${CEL}" fill="#fde68a" fill-opacity="0.35"/>`;
  if (ci) s += `<rect x="${M + (ci - 1) * CEL}" y="${M}" width="${CEL}" height="${NR * CEL}" fill="#93c5fd" fill-opacity="0.35"/>`;
  for (let i = 0; i <= NR; i++) s += `<line x1="${M}" y1="${M + i * CEL}" x2="${M + NC * CEL}" y2="${M + i * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  for (let i = 0; i <= NC; i++) s += `<line x1="${M + i * CEL}" y1="${M}" x2="${M + i * CEL}" y2="${M + NR * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  LIT.forEach((l, i) => (s += `<text x="${M + (i + 0.5) * CEL}" y="26" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#93c5fd">${l}</text>`));
  for (let i = 1; i <= NR; i++) s += `<text x="17" y="${M + (i - 0.5) * CEL + 8}" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${i}</text>`;
  if (drum.length > 1) s += `<polyline points="${drum.map(([c, rr]) => `${cx(c)},${cy(rr)}`).join(' ')}" fill="none" stroke="#86efac" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${M + NC * CEL + 4} ${M + NR * CEL + 4}">${s}</svg>`)}`;
};
// rețeaua stă cu centrul în (200, 205), deci colțul ei din stânga sus e în (18, 50); centrul căsuței din coloana c, rândul r:
const loc = (c, r) => ({ x: 18 + cx(c), y: 50 + cy(r) });
const retea = (sel) => ({ k: 'grila', img: grila(sel), x: 200, y: 205, m: M + NC * CEL + 4, h: M + NR * CEL + 4 });
const HARTA = [['casa', '🏠', 'B', 5], ['parc', '🌳', 'B', 2], ['fantana', '⛲', 'C', 3], ['magazin', '🏪', 'D', 4], ['scoala', '🏫', 'E', 1], ['biblioteca', '📚', 'F', 3]];
const harta = (lum = []) => HARTA.map(([k, e, c, r]) => ({ k, e, m: 36, ...loc(c, r), lumina: lum.includes(k) }));
const et = (w, y = 110, bg = '#fde68a', k = 'et') => ({ k, w, box: true, bg, m: 21, x: 505, y });
const LEGENDA = [et('🏠 casa  🌳 parcul', 110, '#fff', 'lg1'), et('⛲ fântâna  🏪 magazinul', 165, '#fff', 'lg2'), et('🏫 școala  📚 biblioteca', 220, '#fff', 'lg3')].map((o) => ({ ...o, m: 18 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să găsim locuri într-o rețea: cu rânduri, coloane și coordonate. Așa se citesc hărțile, planurile și chiar biletele de la teatru.' },
  { c: 'C', poza: 'gandeste', t: 'Pe biletul meu de la teatru scria rândul cinci, locul opt. Și am găsit imediat scaunul!', s: { obiecte: [{ k: 'bilet', e: '🎟️', m: 110, x: 200, y: 160 }, et('rândul 5, locul 8', 160, '#fde68a', 'b1')] } },
  { c: 'B', poza: 'arata', t: 'Ai folosit deja o rețea! O rețea are linii orizontale și verticale care formează căsuțe. Un șir de căsuțe de la stânga la dreapta se numește rând. Un șir de căsuțe de sus în jos se numește coloană.', s: { obiecte: [retea({ r: 2, c: 'D' }), et('rând: ⟷', 140, '#fde68a'), et('coloană: ↕', 200, '#bfdbfe', 'et2')] } },
  { c: 'B', q: { text: 'Cum se numește un șir de căsuțe așezate de sus în jos?', var: ['coloană', 'rând', 'traseu'], corect: 'coloană', bine: 'Bravo! Coloana merge de sus în jos, ca o coloană de la o clădire. Rândul merge de la stânga la dreapta.', rau: 'Gândește-te la coloanele unei clădiri: stau în picioare, de sus în jos. Rândul merge de la stânga la dreapta.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite harta orășelului lui Matei. Coloanele au litere, de la A la F. Rândurile au numere, de la unu la cinci, numărate de sus în jos.', s: { obiecte: [retea(), ...harta(), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Fiecare căsuță e locul unde se întâlnesc o coloană și un rând. Coloana C și rândul trei se întâlnesc într-o singură căsuță: C trei. Acolo este fântâna.', s: { obiecte: [retea({ c: 'C', r: 3 }), ...harta(['fantana']), et('C3', 110, '#bbf7d0', 'e1'), et('coloana C', 170, '#bfdbfe', 'e2'), et('rândul 3', 230, '#fde68a', 'e3')] } },
  { c: 'B', poza: 'arata', t: 'Litera și numărul care arată locul unei căsuțe se numesc coordonate. Le spunem mereu în aceeași ordine: întâi litera coloanei, apoi numărul rândului. Sunt ca o adresă: strada și numărul casei.', s: { obiecte: [retea(), ...harta(), et('1. litera coloanei', 140, '#bfdbfe', 'e1'), et('2. numărul rândului', 200, '#fde68a', 'e2')] } },
  { c: 'B', q: { text: 'Ce se află în căsuța E1?', rostit: 'Ce se află în căsuța E unu?', var: ['școala', 'biblioteca', 'magazinul'], corect: 'școala', bine: 'Corect! Coborâm pe coloana E și ne oprim pe rândul unu, primul de sus. Acolo este școala.', rau: 'Găsim întâi coloana E, apoi coborâm pe ea până la rândul unu, primul de sus. Acolo este școala.' }, s: { obiecte: [retea(), ...harta(), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Acum invers: știm locul și căutăm coordonatele. De la bibliotecă urcăm pe coloana ei până sus și citim litera F. Apoi mergem pe rândul ei spre stânga și citim numărul trei. Biblioteca este în F trei.', s: { obiecte: [retea({ c: 'F', r: 3 }), ...harta(['biblioteca']), et('F3', 110, '#bbf7d0', 'e1')] } },
  { c: 'B', q: { text: 'Pe ce rând se află magazinul?', var: [4, 3, 5], corect: 4, bine: 'Bravo! De la magazin mergem spre stânga, pe rândul lui, și citim patru. Coordonatele magazinului sunt D patru.', rau: 'Mergem de la magazin spre stânga, pe rândul lui, până la margine: acolo scrie patru. Magazinul este în D patru.' }, s: { obiecte: [retea(), ...harta(['magazin'])] } },
  { c: 'B', poza: 'arata', t: 'Uită-te la casă și la parc: amândouă sunt pe coloana B, deci au aceeași literă. Fântâna și biblioteca sunt pe rândul trei, deci au același număr.', s: { obiecte: [retea({ c: 'B', r: 3 }), ...harta(['casa', 'parc', 'fantana', 'biblioteca']), et('B5, B2: aceeași literă', 130, '#bfdbfe', 'e1'), et('C3, F3: același număr', 200, '#fde68a', 'e2')] } },
  { c: 'B', poza: 'arata', t: 'Pe hartă ne putem și deplasa. Drumul se notează cu săgeți: fiecare săgeată înseamnă o căsuță în direcția ei. Un drum scris așa se numește traseu.', s: { obiecte: [retea(), ...harta(), et('→  o căsuță la dreapta', 110, '#bbf7d0', 'e1'), et('←  o căsuță la stânga', 160, '#bbf7d0', 'e2'), et('↑  o căsuță în sus', 210, '#bbf7d0', 'e3'), et('↓  o căsuță în jos', 260, '#bbf7d0', 'e4')] } },
  { c: 'B', poza: 'arata', t: 'Matei pleacă de acasă, din B cinci, în parc. Traseul lui este: trei săgeți în sus. În cuvinte spunem: merge trei căsuțe în sus și ajunge în B doi.', s: { obiecte: [retea({ drum: [['B', 5], ['B', 2]] }), ...harta(['casa', 'parc']), et('B5 ↑ ↑ ↑ B2', 110, '#bbf7d0', 'e1')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu! Spune-mi coordonatele școlii. Ai grijă la ordine.', s: { obiecte: [retea(), ...harta(['scoala'])] } },
  { c: 'C', poza: 'gandeste', t: 'Școala e pe rândul unu și pe coloana E. Deci unu E!' },
  { c: 'B', poza: 'arata', t: 'Ai găsit locul bun, dar ai spus coordonatele invers. Întâi litera, apoi numărul: E unu. Dacă fiecare le-ar spune în altă ordine, nu ne-am mai înțelege.', s: { obiecte: [retea({ c: 'E', r: 1 }), ...harta(['scoala']), et('E1 ✔', 110, '#bbf7d0', 'e1'), et('1E ✘', 170, '#fecaca', 'e2')] } },
  { c: 'B', q: { text: 'De la fântână mergem: → ↓. Unde ajungem?', rostit: 'Pornim de la fântână. Mergem o căsuță la dreapta, apoi una în jos. Unde ajungem?', var: ['la magazin', 'la bibliotecă', 'în parc'], corect: 'la magazin', bine: 'Bravo! Din C trei mergem la dreapta în D trei, apoi coborâm în D patru, la magazin.', rau: 'Din C trei, o căsuță la dreapta ajungem în D trei. Una în jos: D patru, la magazin.' }, s: { obiecte: [retea({ drum: [['C', 3], ['D', 3], ['D', 4]] }), ...harta(['fantana'])] } },
  { c: 'B', poza: 'arata', t: 'Acum scrii tu un traseu. Matei vrea să meargă de acasă la magazin. Ce săgeți pune?', s: { obiecte: [retea(), ...harta(['casa', 'magazin'])] } },
  { c: 'C', poza: 'gandeste', t: 'Din B cinci merg două căsuțe la dreapta, până în D cinci. Apoi una în sus și ajung în D patru. Săgețile sunt: dreapta, dreapta, sus.', s: { obiecte: [retea({ drum: [['B', 5], ['D', 5], ['D', 4]] }), ...harta(['casa', 'magazin']), et('→ → ↑', 110, '#bbf7d0', 'e1')] } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Și alt traseu e bun: întâi în sus, apoi de două ori la dreapta. Ambele au trei săgeți, deci sunt la fel de scurte.', s: { obiecte: [retea({ drum: [['B', 5], ['B', 4], ['D', 4]] }), ...harta(['casa', 'magazin']), et('→ → ↑', 110, '#bbf7d0', 'e1'), et('↑ → →', 170, '#bbf7d0', 'e2')] } },
  { c: 'B', q: { text: 'Câte săgeți are cel mai scurt traseu de acasă până la școală?', var: [7, 4, 3], corect: 7, bine: 'Perfect! Din B cinci până în E unu mergem trei căsuțe la dreapta și patru în sus: șapte săgeți.', rau: 'Numărăm separat: de la coloana B la coloana E sunt trei căsuțe la dreapta. De la rândul cinci la rândul unu sunt patru căsuțe în sus. Trei plus patru fac șapte.' }, s: { obiecte: [retea({ drum: [['B', 5], ['E', 5], ['E', 1]] }), ...harta(['casa', 'scoala'])] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Ai văzut prima capcană: ordinea inversă. A doua capcană: numărăm și căsuța de plecare. Din A unu, trei căsuțe la dreapta înseamnă B, C, D. Căsuța A nu se numără, pentru că acolo stăm.', s: { obiecte: [retea({ r: 1, drum: [['A', 1], ['D', 1]] }), et('A1 → → → D1', 110, '#bbf7d0', 'e1'), et('nu numărăm A', 170, '#fecaca', 'e2')] } },
  { c: 'B', q: { text: 'Ești în C2 și mergi 3 căsuțe la dreapta. În ce coloană ajungi?', rostit: 'Ești în C doi și mergi trei căsuțe la dreapta. În ce coloană ajungi?', var: ['F', 'E', 'D'], corect: 'F', bine: 'Bravo! Numărăm doar căsuțele noi: D, E, F. Ajungem în F doi.', rau: 'Nu numărăm căsuța C, de unde plecăm. Mergem: D, E, F. Ajungem în coloana F.' }, s: { obiecte: [retea({ r: 2 })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: sus și jos. Pe harta noastră, rândul unu este sus. Când urcăm, numărul rândului scade. Când coborâm, numărul crește.', s: { obiecte: [retea({ c: 'C' }), et('↑ urcăm: 3, 2, 1', 140, '#bbf7d0', 'e1'), et('↓ coborâm: 3, 4, 5', 200, '#fde68a', 'e2')] } },
  { c: 'B', q: { text: 'Ești în C4 și urci 2 căsuțe. Pe ce rând ajungi?', rostit: 'Ești în C patru și urci două căsuțe. Pe ce rând ajungi?', var: [2, 6, 3], corect: 2, bine: 'Corect! Urcăm: rândul trei, apoi rândul doi. Ajungem în C doi.', rau: 'Pe harta noastră, când urcăm numărul scade. Din rândul patru urcăm în rândul trei, apoi în rândul doi.' }, s: { obiecte: [retea({ c: 'C', drum: [['C', 4], ['C', 2]] })] } },
  { c: 'C', poza: 'gandeste', t: 'Deci spun întâi litera, nu număr căsuța de plecare și mă uit bine în ce parte cresc numerele.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Rețelele sunt peste tot. Într-o sală de spectacol, scaunele sunt așezate pe rânduri, iar fiecare scaun are un număr: locul. Pe bilet scrie rândul și locul, adică tot două coordonate.', s: { obiecte: [{ k: 'sala', e: '🎭', m: 100, x: 312, y: 110 }, et('Maria: rândul 4, locul 7', 220, '#fde68a', 'b1'), et('Dan: rândul 4, locul 8', 280, '#bfdbfe', 'b2')] } },
  { c: 'B', q: { text: 'Maria are rândul 4, locul 7. Dan are rândul 4, locul 8. Unde stau?', rostit: 'Maria are bilet la rândul patru, locul șapte. Dan are bilet la rândul patru, locul opt. Unde stau unul față de altul?', var: ['unul lângă altul', 'unul în spatele altuia', 'departe unul de altul'], corect: 'unul lângă altul', bine: 'Bravo! Sunt pe același rând, iar locurile șapte și opt sunt vecine. Stau unul lângă altul.', rau: 'Ambii au rândul patru, deci stau pe același rând. Locurile șapte și opt sunt vecine: stau unul lângă altul.' } },
  { c: 'B', poza: 'arata', t: 'Un joc pe rețea: Vaporașele. Fiecare jucător își ascunde vaporașele pe o rețea. Pe rând, spuneți câte o căsuță prin coordonate. Dacă ai nimerit o bucată de vapor, colegul spune: lovit!', s: { obiecte: [retea(), et('C1: apă 💧', 130, '#bfdbfe', 'e1'), et('C2: lovit 💥', 190, '#fecaca', 'e2'), et('C3: lovit 💥', 250, '#fecaca', 'e3'), { k: 'v1', e: '💧', m: 34, ...loc('C', 1) }, { k: 'v2', e: '💥', m: 34, ...loc('C', 2) }, { k: 'v3', e: '💥', m: 34, ...loc('C', 3) }] } },
  { c: 'B', q: { text: 'Vaporul are 3 căsuțe, pe coloana C. C1 e apă, C2 și C3 sunt lovite. Pe ce rând e a treia bucată?', rostit: 'Vaporul are trei căsuțe, toate pe coloana C. C unu e apă, iar C doi și C trei sunt lovite. Pe ce rând este a treia bucată de vapor?', var: [4, 1, 5], corect: 4, bine: 'Ai scufundat vaporul! Rândul unu e apă, deci a treia bucată nu poate fi deasupra. Este dedesubt, în C patru.', rau: 'Deasupra lui C doi este C unu, dar acolo e apă. Vaporul continuă în jos: după C trei urmează C patru.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot citi orice hartă: litera arată coloana, numărul arată rândul, iar săgețile arată drumul!', s: { obiecte: [retea(), ...harta()] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne orientăm într-o rețea.', s: { obiecte: [], card: { titlu: '⭐ Rețeaua și coordonatele', randuri: ['Rândul merge de la stânga la dreapta, coloana de sus în jos.', 'Coordonatele: întâi litera coloanei, apoi numărul rândului.', 'Pe aceeași coloană, aceeași literă. Pe același rând, același număr.', 'Traseul se scrie cu săgeți: fiecare săgeată înseamnă o căsuță.', 'Nu numărăm căsuța de plecare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Litera arată coloana, numărul arată rândul. Nu număra căsuța de unde pleci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un șir de căsuțe de la stânga la dreapta se numește…', 'Cum se numește un șir de căsuțe de la stânga la dreapta?', 'rând', ['coloană', 'traseu'], 'Rândul merge de la stânga la dreapta, coloana de sus în jos.'),
    b('Căsuțele de pe aceeași coloană au…', 'Ce au la fel căsuțele de pe aceeași coloană?', 'aceeași literă', ['același număr', 'aceeași culoare'], 'Coloanele sunt numite cu litere.'),
    b('Ce înseamnă o săgeată ↓ pe un traseu?', 'Ce înseamnă, pe un traseu, o săgeată care arată în jos?', 'o căsuță în jos', ['o căsuță în sus', 'două căsuțe în jos'], 'Fiecare săgeată înseamnă o singură căsuță, în direcția ei.'),
    // mediu
    e('Ești în B4 și mergi 3 căsuțe la dreapta. În ce coloană ajungi?', 'Ești în B patru și mergi trei căsuțe la dreapta. În ce coloană ajungi?', 'E', ['D', 'F']),
    e('Rândul 1 e sus. Ești în E5 și urci 4 căsuțe. Pe ce rând ajungi?', 'Rândul unu este sus. Ești în E cinci și urci patru căsuțe. Pe ce rând ajungi?', 1, [9, 2], 'Când urci, numărul rândului scade.'),
    e('Rândul 1 e sus. Pleci din A1: → → ↓ ↓ ↓. Pe ce rând ajungi?', 'Rândul unu este sus. Pleci din A unu, mergi două căsuțe la dreapta și trei în jos. Pe ce rând ajungi?', 4, [3, 5], 'Săgețile la dreapta nu schimbă rândul. Fiecare săgeată în jos îl crește cu unu.'),
    // de gândire
    e('Câte săgeți are cel mai scurt traseu de la A1 la D3?', 'Câte săgeți are cel mai scurt traseu de la A unu la D trei?', 5, [3, 7], 'Numără separat căsuțele la dreapta și căsuțele în jos, apoi adună-le.'),
    e('Rândurile se numără de la scenă. Tu ai rândul 6, locul 9. Prietenul are rândul 7, locul 9. Unde stă?', 'La teatru, rândurile se numără de la scenă. Tu ai rândul șase, locul nouă. Prietenul are rândul șapte, locul nouă. Unde stă prietenul?', 'chiar în spatele tău', ['lângă tine', 'în fața ta'], 'Același loc, dar rândul următor, mai departe de scenă.'),
  ];
}
