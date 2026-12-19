// Matematică, clasa a IV-a: Localizarea în rețea – coordonatele (întâi litera coloanei, apoi numărul rândului) pe planul
// unui cartier, cu rândul 1 jos (ca la tabla de șah); deplasări pe rețea („2 pătrățele la dreapta, 1 în sus”): ce se
// schimbă, litera sau numărul; deplasarea dintre două locuri; planul clasei cu legendă și un traseu care ocolește
// băncile. Cartierul este inventat. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-coordonate-harti', titlu: 'Coordonate în rețea, planuri și hărți', icon: '🧭', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-localizare-harti'] };
export const CAPITOLE = ['Pornim', 'Coordonatele', 'Deplasări', 'Planul clasei', 'Regula'];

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

// planul cartierului: 6 coloane (A–F) × 5 rânduri
const CART = reteaua(6, 5, 54, 18, 40);
const LOCURI = [['casa', '🏠', 'B', 1, 'casa lui Radu'], ['scoala', '🏫', 'C', 4, 'școala'], ['parc', '🌳', 'A', 3, 'parcul'], ['joaca', '🛝', 'D', 2, 'locul de joacă'], ['magazin', '🏪', 'E', 2, 'magazinul'], ['biblioteca', '📚', 'F', 3, 'biblioteca']];
const cartier = (sel, lum = []) => [CART.desen(sel), ...LOCURI.map(([k, e, c, r]) => ({ k, e, m: 36, ...CART.loc(c, r), lumina: lum.includes(k) }))];
const leg = (k, w, y, bg = '#fff', m = 18) => ({ k, w, box: true, bg, m, x: 508, y });
const LEGENDA = [leg('lt', 'Legenda', 62, '#e0f2fe'), ...LOCURI.map(([k, e, , , nume], i) => leg(`l${i}`, `${e} ${nume}`, 108 + i * 44))];
const et = (k, w, y, bg = '#bbf7d0') => ({ k, w, box: true, bg, m: 21, x: 508, y });

// planul clasei: 5 coloane (A–E) × 4 rânduri; tabla e sus, pe rândul 4
const CLS = reteaua(5, 4, 62, 25, 55);
const OBIECTE_CLASA = [['tabla', '🟩', 'C', 4], ['catedra', '🧑‍🏫', 'E', 4], ['planta', '🪴', 'A', 4], ['usa', '🚪', 'A', 1], ...['B', 'C', 'D'].flatMap((c) => [1, 2].map((r) => [`banca${c}${r}`, '🪑', c, r]))];
const clasa = (sel, lum = []) => [CLS.desen(sel), ...OBIECTE_CLASA.map(([k, e, c, r]) => ({ k, e, m: 38, ...CLS.loc(c, r), lumina: lum.includes(k) }))];
const LEG_CLASA = [leg('lt', 'Legenda', 80, '#e0f2fe'), leg('l0', '🟩 tabla', 126), leg('l1', '🧑‍🏫 catedra', 170), leg('l2', '🪑 o bancă', 214), leg('l3', '🚪 ușa', 258), leg('l4', '🪴 planta', 302)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai găsit locuri pe o hartă cu coordonate. Azi mergem mai departe: ne deplasăm pe rețea, citim un plan cu legendă și desenăm trasee.', s: { obiecte: [{ k: 'busola', e: '🧭', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o să pot explica unui prieten pe unde să meargă, fără să se rătăcească?' },

  // Coordonatele
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Iată planul cartierului lui Radu, așezat pe o rețea. Coloanele au litere, de la A la F. Rândurile au numere, de la unu la cinci. Atenție: aici rândul unu este jos, ca la tabla de șah.', s: { obiecte: [...cartier({ r: 1 }), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Coordonatele unei căsuțe se spun mereu în aceeași ordine: întâi litera coloanei, apoi numărul rândului. Școala este pe coloana C și pe rândul patru, deci în C patru.', s: { obiecte: [...cartier({ c: 'C', r: 4 }, ['scoala']), et('e1', 'C4: coloana C, rândul 4', 110), et('e2', 'întâi litera, apoi numărul', 180, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce se află în căsuța E2?', rostit: 'Ce se află în căsuța E doi?', var: ['magazinul', 'locul de joacă', 'biblioteca'], corect: 'magazinul', bine: 'Bravo! Pe coloana E urcăm până la rândul doi: acolo este magazinul.', rau: 'Găsim coloana E, apoi urcăm de jos până la rândul doi. Acolo este magazinul. Locul de joacă e alături, în D doi.' }, s: { obiecte: [...cartier(), ...LEGENDA] } },
  { c: 'B', q: { text: 'Care sunt coordonatele parcului?', rostit: null, var: ['A trei', 'trei A', 'C unu'], corect: 'A trei', bine: 'Corect! Parcul e pe coloana A și pe rândul trei. Spunem întâi litera: A trei.', rau: 'Coborâm de la parc până la litere: coloana A. Mergem spre stânga până la numere: rândul trei. Întâi litera, deci A trei.' }, s: { obiecte: [...cartier({}, ['parc']), ...LEGENDA] } },

  // Deplasări
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe rețea ne putem deplasa. Radu pleacă de acasă, din B unu. Merge două pătrățele la dreapta, până în D unu, apoi unul în sus. Ajunge în D doi, la locul de joacă.', s: { obiecte: [...cartier({ drum: [['B', 1], ['D', 1], ['D', 2]] }, ['casa', 'joaca']), et('e1', 'B1: 2 →, 1 ↑', 110), et('e2', 'ajunge în D2', 180, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Uită-te ce s-a schimbat. La dreapta sau la stânga se schimbă doar litera: B, C, D. În sus sau în jos se schimbă doar numărul. Pe planul nostru, în sus numărul crește: unu, doi.', s: { obiecte: [...cartier({ drum: [['B', 1], ['D', 1], ['D', 2]] }, ['casa', 'joaca']), et('e1', '→ ←: se schimbă litera', 110), et('e2', '↑ ↓: se schimbă numărul', 180, '#fde68a')] } },
  { c: 'B', q: { text: 'De la școală: 3 pătrățele la dreapta, apoi 1 în jos. Unde ajungi?', rostit: 'Pleci de la școală. Mergi trei pătrățele la dreapta, apoi unul în jos. Unde ajungi?', var: ['la bibliotecă', 'la magazin', 'în parc'], corect: 'la bibliotecă', bine: 'Bravo! Din C patru mergi la dreapta: D, E, F. Apoi cobori pe rândul trei. Ești în F trei, la bibliotecă.', rau: 'Din C patru, trei pătrățele la dreapta: D, E, F. Un pătrățel în jos: din rândul patru în rândul trei. F trei este biblioteca.' }, s: { obiecte: [...cartier({}, ['scoala']), ...LEGENDA] } },
  { c: 'B', q: { text: 'Ești la magazin, în E2, și mergi 2 pătrățele la stânga. Unde ajungi?', rostit: 'Ești la magazin, în E doi, și mergi două pătrățele la stânga. Unde ajungi?', var: ['C doi', 'D doi', 'E patru'], corect: 'C doi', bine: 'Corect! Spre stânga literele merg înapoi: D, apoi C. Rândul rămâne doi. Ajungi în C doi.', rau: 'Nu numărăm căsuța de plecare. Primul pas la stânga duce în D, al doilea în C. Rândul nu se schimbă: C doi.' }, s: { obiecte: [...cartier({ r: 2 }, ['magazin'])] } },
  { c: 'B', poza: 'arata', t: 'Acum invers: știm de unde plecăm și unde ajungem, și căutăm deplasarea. De acasă, din B unu, la școală, în C patru: o coloană la dreapta, de la B la C. Și trei rânduri în sus, de la unu la patru.', s: { obiecte: [...cartier({ drum: [['B', 1], ['C', 1], ['C', 4]] }, ['casa', 'scoala']), et('e1', 'B1 → C4', 110), et('e2', '1 →, 3 ↑', 180, '#fde68a')] } },
  { c: 'B', q: { text: 'De acasă (B1) la bibliotecă (F3): câte pătrățele mergi la dreapta?', rostit: 'De acasă, din B unu, la bibliotecă, în F trei: câte pătrățele mergi la dreapta?', var: [4, 5, 3], corect: 4, bine: 'Bravo! De la B la F trecem prin C, D, E și F: patru pătrățele.', rau: 'Numărăm literele de după B: C, D, E, F. Sunt patru pătrățele la dreapta.' }, s: { obiecte: [...cartier({}, ['casa', 'biblioteca']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Și în sus? De la rândul unu la rândul trei sunt două pătrățele. Deci deplasarea este: patru pătrățele la dreapta și două în sus.', s: { obiecte: [...cartier({ drum: [['B', 1], ['F', 1], ['F', 3]] }, ['casa', 'biblioteca']), et('e1', 'B1 → F3', 110), et('e2', '4 →, 2 ↑', 180, '#fde68a')] } },
  { c: 'C', poza: 'bucuros', t: 'Pentru litere număr coloanele, iar pentru numere număr rândurile!' },

  // Planul clasei
  { cap: 3, c: 'B', poza: 'arata', t: 'Rețeaua ne ajută și pe un plan mic. Iată planul unei clase, desenat văzut de sus. Legenda explică semnele: tabla, catedra, băncile, ușa și planta. Tabla este sus, pe rândul patru.', s: { obiecte: [...clasa(), ...LEG_CLASA] } },
  { c: 'B', poza: 'arata', t: 'Maria stă în banca din C doi. Colegul ei, Dan, stă chiar în spatele ei, adică un rând mai departe de tablă.', s: { obiecte: [...clasa({ c: 'C', r: 2 }, ['bancaC2']), ...LEG_CLASA] } },
  { c: 'B', q: { text: 'Dan stă chiar în spatele Mariei (C2). Care sunt coordonatele băncii lui?', rostit: 'Dan stă chiar în spatele Mariei, care e în C doi. Care sunt coordonatele băncii lui Dan?', var: ['C unu', 'C trei', 'B doi'], corect: 'C unu', bine: 'Bravo! Tabla e sus, deci în spate înseamnă mai jos pe plan. Pe aceeași coloană, rândul unu: C unu.', rau: 'Tabla este sus, pe rândul patru. Mai departe de tablă înseamnă mai jos pe plan: din rândul doi în rândul unu. Dan e în C unu.' }, s: { obiecte: [...clasa({ c: 'C' }, ['bancaC2']), ...LEG_CLASA] } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm un traseu. De la ușă, din A unu, mergem la tablă, în C patru, fără să trecem prin bănci. Urcăm două pătrățele, mergem două la dreapta, apoi încă unul în sus.', s: { obiecte: [...clasa({ drum: [['A', 1], ['A', 3], ['C', 3], ['C', 4]] }, ['usa', 'tabla']), et('e1', '2 ↑, 2 →, 1 ↑', 110)] } },
  { c: 'B', q: { text: 'Câte pătrățele are traseul de la ușă la tablă?', rostit: null, var: [5, 4, 6], corect: 5, bine: 'Corect! Două în sus, două la dreapta și unul în sus: cinci pătrățele.', rau: 'Adunăm toate bucățile traseului: două în sus, două la dreapta, unul în sus. Doi plus doi plus unu fac cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot desena pe plan drumul meu prin clasă și îl pot scrie cu săgeți!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne orientăm pe o rețea, pe un plan sau pe o hartă.', s: { obiecte: [], card: { titlu: '⭐ Coordonate și deplasări', randuri: ['Coordonatele: întâi litera coloanei, apoi numărul rândului.', 'Verifică unde este rândul unu: jos sau sus.', 'La dreapta sau la stânga se schimbă litera.', 'În sus sau în jos se schimbă numărul.', 'Legenda explică semnele de pe plan.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi litera coloanei, apoi numărul rândului. Nu număra căsuța de unde pleci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('La coordonatele E4, ce arată litera E?', 'La coordonatele E patru, ce arată litera E?', 'coloana', ['rândul', 'traseul'], 'Litera arată coloana, numărul arată rândul.'),
    e('Rândul 1 e jos. Ești în C1 și urci 2 pătrățele. Unde ajungi?', 'Rândul unu este jos. Ești în C unu și urci două pătrățele. Unde ajungi?', 'C trei', ['C doi', 'E unu'], 'În sus se schimbă doar numărul și, aici, crește.'),
    e('Ești în B4 și mergi 3 pătrățele la dreapta. Unde ajungi?', 'Ești în B patru și mergi trei pătrățele la dreapta. Unde ajungi?', 'E patru', ['D patru', 'B unu'], 'La dreapta se schimbă doar litera: C, D, E.'),
    e('Ce explică legenda unui plan?', null, 'ce înseamnă semnele', ['cine l-a desenat', 'cât costă planul'], 'Legenda arată ce înseamnă fiecare semn de pe plan.'),
    e('De la A2 la D2: câte pătrățele mergi la dreapta?', 'De la A doi la D doi: câte pătrățele mergi la dreapta?', 3, [4, 2], 'Numără literele de după A: B, C, D.'),
    e('Traseul: 2 pătrățele la dreapta, apoi 3 în sus. Câte pătrățele are?', 'Un traseu are două pătrățele la dreapta, apoi trei în sus. Câte pătrățele are în total?', 5, [6, 1], 'Adună pătrățelele din fiecare bucată a traseului.'),
  ];
}
