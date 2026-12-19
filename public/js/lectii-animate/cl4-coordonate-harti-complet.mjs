// Matematică, clasa a IV-a (varianta Completă): Localizarea în rețea, pe hărți și pe planuri, pe larg – termenii (rețea,
// rând, coloană, căsuță, coordonate); harta unui parc de aventură cu rândul 1 jos și legendă; deplasarea scrisă cu
// numere și săgeți (4 →, 2 ↑) și calculată (câte litere, diferența rândurilor); deplasarea dintre două locuri; lungimea
// celui mai scurt traseu (pătrățele orizontale + verticale), mai multe trasee la fel de scurte, ocolirea unui obstacol;
// capcanele (unde e rândul 1, căsuța de plecare, ordinea inversă, spre stânga literele merg înapoi); aplicații: scara
// planului (1 pătrățel = 10 m), un traseu real desenat pe plan, un traseu imaginar scris ca program pentru un robot.
// Parcul și cartierul sunt inventate. Varianta De bază: cl4-coordonate-harti. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-coordonate-harti-complet', baza: 'cl4-coordonate-harti', titlu: 'Coordonate în rețea, planuri și hărți', icon: '🧭', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-localizare-harti'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să găsim locuri pe hărți și planuri, să ne deplasăm pe o rețea, să alegem traseul cel mai scurt și să desenăm trasee adevărate sau inventate.', s: { obiecte: [{ k: 'busola', e: '🧭', m: 110, x: 220, y: 170 }, { k: 'harta', e: '🗺️', m: 100, x: 420, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am găsit o comoară cu coordonate. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Să recapitulăm termenii. O rețea are rânduri, de la stânga la dreapta, și coloane, de sus în jos. O coloană și un rând se întâlnesc într-o singură căsuță. Litera coloanei și numărul rândului sunt coordonatele căsuței.', s: { obiecte: [PRC.desen({ c: 'C', r: 2 }), et('e1', 'coloana C', 120, '#bfdbfe'), et('e2', 'rândul 2', 180, '#fde68a'), et('e3', 'căsuța C2', 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Știu: întâi litera, apoi numărul. Căsuța colorată de două ori este C doi!' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată harta unui parc de aventură inventat. Legenda din dreapta explică fiecare semn. Lacul ocupă două căsuțe, iar pe apă nu putem merge.', s: { obiecte: [...parc(), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Uită-te la numerele rândurilor: pe această hartă, rândul unu este jos, ca la tabla de șah. Când urcăm, numărul rândului crește. Când coborâm, scade.', s: { obiecte: [...parc({ r: 1 }), et('e1', '↑ urcăm: 1, 2, 3…', 120), et('e2', '↓ coborâm: 5, 4, 3…', 190, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce se află în căsuța F4?', rostit: 'Ce se află în căsuța F patru?', var: ['caruselul', 'roata mare', 'înghețata'], corect: 'caruselul', bine: 'Bravo! Pe coloana F urcăm până la rândul patru: acolo este caruselul.', rau: 'Găsim coloana F, apoi urcăm de jos, de la rândul unu, până la rândul patru. Acolo este caruselul.' }, s: { obiecte: [...parc(), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'O deplasare o scriem scurt, cu numere și săgeți. De la casa de bilete, din A unu, mergem patru pătrățele la dreapta și două în sus. Scriem: patru, săgeată la dreapta, două, săgeată în sus.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'A1: 4 →, 2 ↑', 120), et('e2', 'ajungem în E3', 190, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Putem calcula unde ajungem, fără să desenăm. Pe litere, numărăm înainte de la A: B, C, D, E. Pe rânduri, adunăm: unu plus doi fac trei. Ajungem în E trei, la înghețată.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'litera: A → B, C, D, E', 120, '#bfdbfe', 17), et('e2', 'rândul: 1 + 2 = 3', 180, '#fde68a'), et('e3', 'A1 → E3', 240)] } },
  { c: 'B', q: { text: 'De la castel (B5): 4 pătrățele la dreapta, 1 în jos. Unde ajungi?', rostit: 'Pleci de la castel, din B cinci. Mergi patru pătrățele la dreapta și unul în jos. Unde ajungi?', var: ['la carusel', 'la roata mare', 'la tobogan'], corect: 'la carusel', bine: 'Corect! Literele: C, D, E, F. Rândul: cinci minus unu fac patru. Ești în F patru, la carusel.', rau: 'Pe litere numărăm patru după B: C, D, E, F. În jos, rândul scade: din cinci în patru. F patru este caruselul.' }, s: { obiecte: [...parc({}, ['castel']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Acum invers: aflăm deplasarea dintre două locuri. De la casa de bilete, din A unu, la roata mare, din G doi. Pe litere, de la A la G sunt șase pătrățele la dreapta. Pe rânduri, doi minus unu: un pătrățel în sus.', s: { obiecte: [...parc({ drum: [['A', 1], ['G', 1], ['G', 2]] }, ['bilete', 'roata']), et('e1', 'A1 → G2', 120), et('e2', '6 →, 1 ↑', 190, '#fde68a')] } },
  { c: 'B', q: { text: 'De la castel (B5) la roata mare (G2): câte pătrățele mergi în jos?', rostit: 'De la castel, din B cinci, la roata mare, din G doi: câte pătrățele mergi în jos?', var: [3, 2, 5], corect: 3, bine: 'Bravo! Rândul scade de la cinci la doi: cinci minus doi fac trei pătrățele în jos.', rau: 'Facem diferența rândurilor: cinci minus doi fac trei. Coborâm trei pătrățele: patru, trei, doi.' }, s: { obiecte: [...parc({}, ['castel', 'roata']), ...LEGENDA] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum dai tu indicațiile. Prietenul tău este la tobogan, în D cinci, și vrea să ajungă la cort, în E unu. Ce deplasare îi spui?', s: { obiecte: [...parc({}, ['tobogan', 'cort']), ...LEGENDA] } },
  { c: 'C', poza: 'gandeste', t: 'De la D la E e un pătrățel la dreapta. De la rândul cinci la rândul unu sunt patru în jos. Deci: un pătrățel la dreapta și patru în jos.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Verificăm pe hartă: din D cinci, la dreapta, în E cinci. Apoi coborâm: E patru, E trei, pe la înghețată, E doi și E unu. Am ajuns la cort.', s: { obiecte: [...parc({ drum: [['D', 5], ['E', 5], ['E', 1]] }, ['tobogan', 'cort']), et('e1', 'D5: 1 →, 4 ↓', 120), et('e2', 'ajunge în E1 ✔', 190, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Câte pătrățele are traseul cel mai scurt? Adunăm pătrățelele la dreapta cu cele în sus. De la A unu la E trei: patru plus doi fac șase. Fie că urcăm întâi, fie că mergem întâi la dreapta, tot șase pătrățele.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]], drum2: [['A', 1], ['A', 2], ['E', 2], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', '4 + 2 = 6 pătrățele', 120), et('e2', 'două trasee la fel de scurte', 190, '#fde68a', 17)] } },
  { c: 'B', q: { text: 'Câte pătrățele are cel mai scurt traseu de la casa de bilete (A1) la carusel (F4)?', rostit: 'Câte pătrățele are cel mai scurt traseu de la casa de bilete, din A unu, la carusel, în F patru?', var: [8, 5, 15], corect: 8, bine: 'Bravo! De la A la F sunt cinci pătrățele la dreapta. De la rândul unu la rândul patru, trei în sus. Cinci plus trei fac opt.', rau: 'Numărăm separat: de la A la F, cinci pătrățele. De la rândul unu la rândul patru, trei pătrățele. Le adunăm: opt.' }, s: { obiecte: [...parc({}, ['bilete', 'carusel']), ...LEGENDA] } },
  { c: 'B', poza: 'arata', t: 'Uneori drumul drept e blocat. De la copac, din B trei, la înghețată, în E trei, ar fi trei pătrățele la dreapta. Dar între ele e lacul! Îl ocolim: urcăm unul, mergem trei la dreapta și coborâm unul.', s: { obiecte: [...parc({ drum: [['B', 3], ['B', 4], ['E', 4], ['E', 3]] }, ['copac', 'inghetata', 'lac1', 'lac2']), et('e1', '1 ↑, 3 →, 1 ↓', 120)] } },
  { c: 'B', q: { text: 'Câte pătrățele are traseul care ocolește lacul?', rostit: null, var: [5, 3, 4], corect: 5, bine: 'Corect! Unul în sus, trei la dreapta și unul în jos: cinci pătrățele. Ocolul e cu două pătrățele mai lung.', rau: 'Adunăm toate bucățile: unul în sus, trei la dreapta, unul în jos. Unu plus trei plus unu fac cinci.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unde este rândul unu? Pe harta comorii de anul trecut, rândul unu era sus, iar când urcai, numerele scădeau. Înainte să citești orice hartă, uită-te unde este rândul unu.', s: { obiecte: [...parc({ r: 1 }), et('e1', 'anul trecut: rândul 1 sus', 120, '#fde68a', 18), et('e2', 'azi: rândul 1 jos', 190, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Pe o hartă cu rândul 1 sus, ești în C4 și urci 2 pătrățele. Pe ce rând ajungi?', rostit: 'Pe o hartă cu rândul unu sus, ești în C patru și urci două pătrățele. Pe ce rând ajungi?', var: [2, 6, 3], corect: 2, bine: 'Bravo! Rândul unu este sus, deci când urcăm numerele scad: trei, apoi doi.', rau: 'Pe această hartă, rândul unu e sus, deci urcând numerele scad. Din patru urcăm în trei, apoi în doi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: numărăm și căsuța de plecare. Din B doi, trei pătrățele la dreapta înseamnă C, D, E, nu B, C, D. A treia capcană: ordinea inversă. Scriem E doi, nu doi E.', s: { obiecte: [...parc({ r: 2, drum: [['B', 2], ['E', 2]] }), et('e1', 'B2, 3 →: C, D, E ✔', 120), et('e2', 'B, C, D ✘', 180, '#fecaca'), et('e3', 'E2 ✔   2E ✘', 240, '#fde68a')] } },
  { c: 'B', q: { text: 'Ești în B2 și mergi 3 pătrățele la dreapta. Unde ajungi?', rostit: 'Ești în B doi și mergi trei pătrățele la dreapta. Unde ajungi?', var: ['E doi', 'D doi', 'doi E'], corect: 'E doi', bine: 'Corect! Ai numărat doar pătrățelele noi și ai spus întâi litera: E doi.', rau: 'Nu numărăm B, de unde plecăm: C, D, E. Și spunem întâi litera: E doi.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: spre stânga, literele merg înapoi în alfabet. De la roata mare, din G doi, patru pătrățele la stânga: F, E, D, C. Ajungem în C doi.', s: { obiecte: [...parc({ r: 2, drum: [['G', 2], ['C', 2]] }, ['roata']), et('e1', 'G2, 4 ←: F, E, D, C', 120), et('e2', 'ajungem în C2', 190, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci: mă uit unde e rândul unu, nu număr căsuța de plecare, spun întâi litera, iar la stânga merg înapoi în alfabet.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Harta e un desen micșorat. Scara ne spune cât înseamnă în realitate: pe harta parcului, latura unui pătrățel înseamnă zece metri. Traseul de la casa de bilete la înghețată are șase pătrățele.', s: { obiecte: [...parc({ drum: [['A', 1], ['E', 1], ['E', 3]] }, ['bilete', 'inghetata']), et('e1', 'scara: 1 pătrățel = 10 m', 120, '#fde68a', 18), et('e2', 'traseul: 6 pătrățele', 190, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: '1 pătrățel = 10 m. Câți metri are traseul de 6 pătrățele?', rostit: 'Un pătrățel înseamnă zece metri. Câți metri are traseul de șase pătrățele?', var: ['60 m', '6 m', '16 m'], corect: '60 m', bine: 'Bravo! Șase ori zece fac șaizeci. Până la înghețată sunt șaizeci de metri.', rau: 'Fiecare pătrățel înseamnă zece metri. Șase pătrățele: șase ori zece, adică șaizeci de metri.' } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm un traseu adevărat. Ana povestește: ies din casă și merg trei pătrățele la dreapta. Apoi urc patru, pe lângă parc. La final, încă unul la dreapta, și am ajuns la școală.', s: { obiecte: [...cartier({ drum: [['A', 1], ['D', 1], ['D', 5], ['E', 5]] }, ['casa', 'parcul', 'magazin', 'scoala'], ['casa']), et('e1', 'A1: 3 →, 4 ↑, 1 →', 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe litere: B, C, D și încă unul, E. Pe rânduri: unu plus patru fac cinci. Școala Anei este în E cinci!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Putem desena și trasee inventate. Robotul de jucărie primește un program de săgeți: fiecare săgeată înseamnă un pătrățel. Pleacă din B doi și trebuie să ajungă la balon.', s: { obiecte: [...cartier({}, ['robot', 'balon'], ['robot']), et('e1', '→ → ↑ ↑ ↑ ←', 120, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Robotul pleacă din B2: → → ↑ ↑ ↑ ←. Unde ajunge?', rostit: 'Robotul pleacă din B doi. Merge două pătrățele la dreapta, trei în sus și unul la stânga. Unde ajunge?', var: ['C cinci', 'D cinci', 'C patru'], corect: 'C cinci', bine: 'Corect! Din B doi la dreapta în D doi, urcă până în D cinci, apoi un pas la stânga: C cinci, la balon.', rau: 'Urmăm săgețile: două la dreapta, din B în D. Trei în sus, din rândul doi în rândul cinci. Una la stânga, din D în C. Robotul e în C cinci.' }, s: { obiecte: [...cartier({ drum: [['B', 2], ['D', 2], ['D', 5], ['C', 5]] }, ['robot', 'balon']), et('e1', '→ → ↑ ↑ ↑ ←', 120, '#fde68a', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot citi o hartă, pot calcula o deplasare și pot desena orice traseu, adevărat sau inventat!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne orientăm pe rețele, planuri și hărți.', s: { obiecte: [], card: { titlu: '⭐ Coordonate, deplasări, trasee', randuri: ['Coordonatele: întâi litera coloanei, apoi numărul rândului.', 'Verifică unde este rândul unu: jos sau sus.', 'Deplasarea: câte pătrățele orizontal și câte vertical.', 'Cel mai scurt traseu: orizontalele plus verticalele.', 'Legenda explică semnele, scara arată distanțele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Litera arată coloana, numărul arată rândul. Nu număra căsuța de unde pleci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce arată litera din coordonatele D3?', 'Ce arată litera din coordonatele D trei?', 'coloana', ['rândul', 'traseul'], 'Litera arată coloana, numărul arată rândul.'),
    b('Ești în B3 și mergi 2 pătrățele la dreapta. În ce coloană ajungi?', 'Ești în B trei și mergi două pătrățele la dreapta. În ce coloană ajungi?', 'D', ['C', 'E'], 'Numără doar pătrățelele noi: C, D.'),
    b('Rândul 1 e jos. Ești în A2 și urci 3 pătrățele. Pe ce rând ajungi?', 'Rândul unu este jos. Ești în A doi și urci trei pătrățele. Pe ce rând ajungi?', 5, [4, 6], 'Când rândul unu e jos, urcând, numărul crește: doi plus trei.'),
    // mediu
    e('Rândul 1 e jos. Pleci din C5: 2 pătrățele la stânga, 3 în jos. Unde ajungi?', 'Rândul unu este jos. Pleci din C cinci, mergi două pătrățele la stânga și trei în jos. Unde ajungi?', 'A doi', ['E doi', 'A unu'], 'La stânga literele merg înapoi: B, A. În jos numărul scade: cinci minus trei.'),
    e('Câte pătrățele are cel mai scurt traseu de la B1 la F4?', 'Câte pătrățele are cel mai scurt traseu de la B unu la F patru?', 7, [4, 12], 'Adună pătrățelele la dreapta cu cele în sus.'),
    e('Pe plan, 1 pătrățel = 100 m. Traseul are 7 pătrățele. Câți metri are?', 'Pe plan, un pătrățel înseamnă o sută de metri. Traseul are șapte pătrățele. Câți metri are?', '700 m', ['70 m', '107 m'], 'Înmulțește numărul de pătrățele cu o sută de metri.'),
    // de gândire
    e('Rândul 1 e jos. Ce deplasare duce de la D2 la B5?', 'Rândul unu este jos. Ce deplasare duce de la D doi la B cinci?', 'două stânga, trei sus', ['două dreapta, trei sus', 'trei stânga, două sus'], 'De la D la B mergi înapoi în alfabet. De la doi la cinci, rândul crește.'),
    e('Rândul 1 e jos. Robotul pleacă din A1: → → ↑ ↑ → ↑. Unde ajunge?', 'Rândul unu este jos. Robotul pleacă din A unu și merge: două la dreapta, două în sus, una la dreapta, una în sus. Unde ajunge?', 'D patru', ['C patru', 'D trei'], 'Fiecare săgeată înseamnă un pătrățel. Numără separat săgețile orizontale și pe cele verticale.'),
  ];
}
