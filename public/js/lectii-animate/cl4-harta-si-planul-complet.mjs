// Limba și literatura română, clasa a IV-a (varianta Completă): harta și planul de oraș, traseul turistic, pe larg –
// harta (teritoriu mare, micșorat mult) și planul (loc mic, în amănunt); părțile fixe ale unui plan: titlul, desenul,
// legenda cu semnele convenționale, săgeata nordului, scara (cât înseamnă în realitate) și rețeaua de pătrate cu litere
// și cifre, plus indexul; traseul turistic: obiective turistice, plecare, opriri în ordine, sosire, fișa traseului
// (lungime, durată); descrierea drumului cu cuvinte de ordine, nume de străzi și repere; capcane: stânga și dreapta
// depind de direcția de mers, semnele ghicite fără legendă, opririle sărite; marcajul turistic de pe munte; siguranța;
// aplicăm: scriem un traseu pentru un prieten. Varianta De bază: cl4-harta-si-planul.
// Orășelul de pe Lac este inventat. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-harta-si-planul-complet', baza: 'cl4-harta-si-planul', titlu: 'Harta și planul simplu de oraș; traseul turistic', icon: '🗺️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-harta-si-planul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const svg = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;

// Planul Orășelului de pe Lac: desen 330 × 330, cu o margine de 30 pentru litere și cifre; pe tablă, colțul la 25, 35.
// Pătratele au latura 100: coloanele A, B, C și rândurile 1, 2, 3. Străzile sunt pe liniile dintre pătrate.
const TRASEU = '<polyline points="280,262 280,230 180,230 180,130 80,130 80,104" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="10 7" stroke-linejoin="round"/>';
const SPRE_TEATRU = '<polyline points="80,104 80,130 245,130 245,100" fill="none" stroke="#7c3aed" stroke-width="5" stroke-dasharray="10 7" stroke-linejoin="round"/>';
const desen = (extra = '') => svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 330" font-family="Arial, sans-serif">
<rect width="330" height="330" rx="10" fill="#f8fafc"/>
<rect x="30" y="30" width="300" height="300" fill="#fefce8" stroke="#1e3a8a" stroke-width="2"/>
<ellipse cx="80" cy="72" rx="42" ry="30" fill="#7dd3fc"/>
<rect x="42" y="142" width="76" height="76" rx="10" fill="#86efac"/>
<rect x="142" y="142" width="76" height="76" rx="10" fill="#e7e5e4"/>
<g fill="#cbd5e1"><rect x="248" y="150" width="22" height="18"/><rect x="290" y="150" width="22" height="18"/><rect x="248" y="192" width="22" height="18"/><rect x="290" y="192" width="22" height="18"/></g>
<g fill="#d1d5db"><rect x="30" y="122" width="300" height="16"/><rect x="30" y="222" width="300" height="16"/><rect x="122" y="30" width="16" height="300"/><rect x="222" y="30" width="16" height="300"/></g>
<g stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 4"><line x1="130" y1="30" x2="130" y2="330"/><line x1="230" y1="30" x2="230" y2="330"/><line x1="30" y1="130" x2="330" y2="130"/><line x1="30" y1="230" x2="330" y2="230"/></g>
<g font-size="16" font-weight="bold" fill="#1e3a8a" text-anchor="middle"><text x="80" y="22">A</text><text x="180" y="22">B</text><text x="280" y="22">C</text><text x="15" y="86">1</text><text x="15" y="186">2</text><text x="15" y="286">3</text></g>
<g font-size="10" fill="#374151" text-anchor="middle"><text x="285" y="128">Str. Lacului</text><text x="80" y="228">Str. Morii</text>
<text transform="translate(127 285) rotate(-90)">Str. Florilor</text><text transform="translate(227 70) rotate(-90)">Str. Lungă</text></g>
${extra}</svg>`);
const ob = (k, e, sx, sy) => ({ k, e, x: sx + 25, y: sy + 35, m: 32 });
const CLADIRI = [
  ob('lac', '🦆', 80, 72), ob('muz', '🏛️', 180, 82), ob('tea', '🎭', 280, 82),
  ob('parc', '🌳', 80, 180), ob('turn', '🕰️', 180, 180),
  ob('sc', '🏫', 80, 282), ob('info', 'ℹ️', 180, 282), ob('auto', '🚌', 280, 285),
];
const plan = (extra) => ({ k: 'plan', img: desen(extra), x: 190, y: 200, m: 330, h: 330 });
const leg = (k, w, y) => ({ k, w, box: true, m: 15, x: 500, y });
const LEGENDA = [
  { k: 'nord', w: '⬆ N', l: 'nordul', m: 22, c: '#fde68a', x: 450, y: 34 },
  { k: 'lt', w: 'Legenda', box: true, bg: '#e0f2fe', m: 17, x: 560, y: 34 },
  leg('l1', '🦆 lacul', 90), leg('l2', '🏛️ muzeul', 122), leg('l3', '🎭 teatrul', 154), leg('l4', '🌳 parcul', 186),
  leg('l5', '🕰️ turnul cu ceas', 218), leg('l6', '🏫 școala', 250), leg('l7', 'ℹ️ informare turistică', 282), leg('l8', '🚌 autogara', 314),
  { k: 'scara', w: '1 pătrat = 200 m', l: 'scara', box: true, bg: '#fde68a', m: 15, x: 500, y: 360 },
];
const PLAN = [plan(), ...CLADIRI, ...LEGENDA];
const opr = (k, w, sx, sy) => ({ k, w, box: true, bg: '#ef4444', c: '#ffffff', m: 13, x: sx + 25, y: sy + 35 });
const OPRIRI = [opr('o1', '1', 307, 262), opr('o2', '2', 205, 255), opr('o3', '3', 205, 163), opr('o4', '4', 205, 62), opr('o5', '5', 112, 50)];
const PLAN_TRASEU = [plan(TRASEU), ...CLADIRI, ...LEGENDA, ...OPRIRI];
const INDEX = [
  plan(), ...CLADIRI,
  { k: 'nord', w: '⬆ N', l: 'nordul', m: 22, c: '#fde68a', x: 450, y: 34 },
  { k: 'lt', w: 'Index', box: true, bg: '#e0f2fe', m: 17, x: 560, y: 34 },
  ...coloanaCuv([
    ['i1', 'Autogara ......... C3'], ['i2', 'Lacul ............... A1'], ['i3', 'Muzeul ............. B1'],
    ['i4', 'Teatrul ............ C1'], ['i5', 'Turnul cu ceas ... B2'],
  ], 100, { m: 15, bg: '#f1f5f9' }, 50, 500),
];
const DOUA = [
  { k: 'hh', e: '🗺️', x: 160, y: 100, m: 90 },
  { k: 'hp', e: '🏘️', x: 464, y: 100, m: 90 },
  { k: 'hw', w: 'harta', l: 'teritoriu mare, micșorat mult', box: true, bg: '#bfdbfe', m: 26, x: 160, y: 220 },
  { k: 'pw', w: 'planul', l: 'loc mic, cu străzi și clădiri', box: true, bg: '#bbf7d0', m: 26, x: 464, y: 220 },
  { k: 'h2', w: 'orașul = un punct', box: true, m: 18, x: 160, y: 320 },
  { k: 'p2', w: 'fiecare stradă, cu numele ei', box: true, m: 18, x: 464, y: 320 },
];
const FISA = [
  { k: 'ft', w: 'Traseul „Plimbare la lac”', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([
    ['f1', 'Plecare: autogara (C3)'],
    ['f2', 'Sosire: lacul (A1)'],
    ['f3', 'Opriri: 5'],
    ['f4', 'Lungime: aproximativ 700 m'],
    ['f5', 'Durata: aproximativ o oră, cu opriri'],
  ], 110, { m: 19, bg: '#f1f5f9' }, 58),
];
const SUD = [plan(), ...CLADIRI, ...LEGENDA, { k: 'om', e: '🚶', x: 255, y: 170, m: 34 }, { k: 'sag', e: '⬇️', x: 255, y: 220, m: 30 }];
const CAPCANA_SEMN = [
  { k: 'c1', e: '🔵', x: 312, y: 100, m: 80 },
  { k: 'c2', w: 'lac?', box: true, bg: '#bfdbfe', m: 22, x: 150, y: 230 },
  { k: 'c3', w: 'fântână?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 230 },
  { k: 'c4', w: 'piscină?', box: true, bg: '#bfdbfe', m: 22, x: 474, y: 230 },
  { k: 'c5', w: 'Citește întâi legenda!', box: true, bg: '#fde68a', m: 22, x: 312, y: 330 },
];
const MARCAJ = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 100">
<g fill="#ffffff" stroke="#9ca3af" stroke-width="2"><rect x="10" y="10" width="80" height="80" rx="6"/><rect x="125" y="10" width="80" height="80" rx="6"/><rect x="240" y="10" width="80" height="80" rx="6"/><rect x="355" y="10" width="80" height="80" rx="6"/></g>
<rect x="10" y="37" width="80" height="26" fill="#dc2626"/>
<rect x="157" y="20" width="16" height="60" fill="#2563eb"/><rect x="135" y="42" width="60" height="16" fill="#2563eb"/>
<circle cx="280" cy="50" r="22" fill="#eab308"/>
<polygon points="395,22 423,78 367,78" fill="#dc2626"/></svg>`);
const MARCAJE = [
  { k: 'brad', e: '🌲⛰️🌲', x: 312, y: 60, m: 50 },
  { k: 'marc', img: MARCAJ, x: 312, y: 190, m: 520, h: 118 },
  { k: 'mk1', w: 'bandă roșie', m: 16, x: 107, y: 275 }, { k: 'mk2', w: 'cruce albastră', m: 16, x: 243, y: 275 },
  { k: 'mk3', w: 'punct galben', m: 16, x: 378, y: 275 }, { k: 'mk4', w: 'triunghi roșu', m: 16, x: 513, y: 275 },
  { k: 'mk5', w: 'pictate pe copaci și pe pietre', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 350 },
];
const PRIETEN = [plan(SPRE_TEATRU), ...CLADIRI, ...LEGENDA];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să citim planul unui oraș și să urmăm un traseu turistic, ca niște ghizi adevărați.', s: { obiecte: [{ k: 'hh', e: '🗺️', x: 200, y: 170, m: 110 }, { k: 'hp', e: '🎒', x: 330, y: 180, m: 90 }, { k: 'hc', e: '🧭', x: 450, y: 170, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut harta din telefonul părinților. Seamănă cu un plan?' },
  { c: 'B', poza: 'arata', t: 'Seamănă! Și acolo vezi străzile de sus. Dar azi învățăm să citim un plan pe hârtie, fără ca cineva să ne spună pe unde s-o luăm. Planul este un text funcțional: îl citim ca să ajungem undeva.' },
  { c: 'B', poza: 'arata', t: 'Întâi, termenii. Harta reprezintă un teritoriu mare, micșorat foarte mult: o țară, un județ. Planul reprezintă un loc mic, mult mai în amănunt. Pe hartă, orașul e doar un punct; pe plan, vezi fiecare stradă.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Vrei să afli prin ce județe trece un râu mare. Ce folosești?', rostit: null, var: ['harta', 'planul orașului', 'planul școlii'], corect: 'harta', bine: 'Corect! Un râu mare străbate un teritoriu întins, iar teritoriul mare îl arată harta.', rau: 'Planul arată doar un loc mic, de exemplu un oraș. Ca să vezi județele prin care trece un râu, ai nevoie de hartă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată planul Orășelului de pe Lac, un oraș inventat. Orice plan are câteva părți fixe: titlul, desenul, legenda, săgeata nordului și scara. Le luăm pe rând.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Semnele mici de pe plan se numesc semne convenționale. Convențional înseamnă stabilit de comun acord: cine face planul și cine îl citește le dau același înțeles. Legenda le explică pe toate.', s: { obiecte: lum(PLAN, ['lt', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8']) } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul convențional?', rostit: null, var: ['stabilit de comun acord', 'desenat cu grijă', 'foarte vechi'], corect: 'stabilit de comun acord', bine: 'Bravo! Semnele convenționale au același înțeles pentru toți, de aceea oricine poate citi planul.', rau: 'Convențional înseamnă stabilit de comun acord. Toți dau semnului același înțeles, iar legenda ni-l spune.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Săgeata cu litera N arată nordul. La acest plan, ca la cele mai multe, nordul este sus. Așa poți spune că lacul este în nordul orașului, iar autogara în sud.', s: { obiecte: lum(PLAN, ['nord', 'lac', 'auto']) } },
  { c: 'B', poza: 'arata', t: 'Planul este un desen micșorat. Scara ne spune cât înseamnă în realitate ce vedem pe hârtie. Aici, latura unui pătrat de pe plan înseamnă două sute de metri pe teren.', s: { obiecte: lum(PLAN, 'scara') } },
  { c: 'B', q: { text: 'Teatrul este la două pătrate deasupra autogării. Cam câți metri sunt între ele?', rostit: null, var: ['patru sute de metri', 'două sute de metri', 'doi metri'], corect: 'patru sute de metri', bine: 'Corect! Un pătrat înseamnă două sute de metri, deci două pătrate înseamnă patru sute de metri.', rau: 'Scara spune că un pătrat înseamnă două sute de metri. Două pătrate fac de două ori mai mult: patru sute de metri.' }, s: { obiecte: lum(PLAN, ['tea', 'auto', 'scara']) } },
  { c: 'B', poza: 'arata', t: 'Planul mai are o rețea de pătrate. Coloanele au litere, iar rândurile au cifre. Fiecare loc primește o adresă scurtă: muzeul este în pătratul B unu, adică în coloana B și pe rândul unu.', s: { obiecte: lum(PLAN, 'muz') } },
  { c: 'B', q: { text: 'În ce pătrat se află teatrul?', rostit: null, var: ['C unu', 'B unu', 'A trei'], corect: 'C unu', bine: 'Bravo! Teatrul e în coloana C, cea din dreapta, și pe rândul unu, cel de sus.', rau: 'Caută semnul teatrului: e în coloana C, cea din dreapta, și pe rândul unu, cel de sus. Deci în pătratul C unu.' }, s: { obiecte: lum(PLAN, ['tea', 'l3']) } },
  { c: 'B', poza: 'arata', t: 'Planurile mari au și un index: o listă cu numele locurilor, în ordine alfabetică, fiecare cu pătratul lui. Cauți numele în listă, afli pătratul și găsești repede locul pe plan.', s: { obiecte: lum(INDEX, ['i5', 'turn']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, traseul turistic. Este un drum ales dinainte, care leagă obiectivele turistice, adică locurile care merită văzute. Are un punct de plecare, opriri în ordine și un punct de sosire.', s: { obiecte: PLAN_TRASEU } },
  { c: 'B', poza: 'arata', t: 'Traseul are și o fișă, un text scurt cu informațiile esențiale: numele traseului, de unde pleci, unde ajungi, câte opriri are, cât este de lung și cât durează.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Cât durează traseul Plimbare la lac?', rostit: null, var: ['aproximativ o oră', 'o zi întreagă', 'cinci minute'], corect: 'aproximativ o oră', bine: 'Corect! Informația e pe ultimul rând al fișei: aproximativ o oră, cu tot cu opriri.', rau: 'Caută rândul care începe cu Durata. Acolo scrie: aproximativ o oră, cu opriri.' }, s: { obiecte: lum(FISA, 'f5') } },
  { c: 'B', poza: 'arata', t: 'Acum spune-mi tu drumul, oprire cu oprire. Pornești de la autogară, din pătratul C trei.', s: { obiecte: PLAN_TRASEU } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi, merg pe Strada Morii până la centrul de informare. Apoi trec prin piață, pe lângă turnul cu ceas, până la muzeu. La final, o iau pe Strada Lacului și ajung la lac.', s: { obiecte: lum(PLAN_TRASEU, ['o1', 'o2', 'o3', 'o4', 'o5']) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai folosit cuvintele de ordine, numele străzilor și reperele. Un reper este un loc ușor de recunoscut pe drum, cum e turnul cu ceas. Reperul îi arată turistului că e pe drumul cel bun.' },
  { c: 'B', q: { text: 'Ce este un reper?', rostit: null, var: ['un loc ușor de recunoscut', 'un semn de punctuație', 'numele traseului'], corect: 'un loc ușor de recunoscut', bine: 'Bravo! Un turn, o fântână sau un pod mare sunt repere bune: le vezi de departe și nu le confunzi.', rau: 'Reperul este un loc ușor de recunoscut, ca turnul cu ceas. Când îl vezi, știi că ești pe drumul cel bun.' }, s: { obiecte: lum(PLAN_TRASEU, 'turn') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: stânga și dreapta. Pe plan, estul este mereu în dreapta. Dar pentru tine, care mergi pe stradă, stânga și dreapta depind de direcția în care mergi.', s: { obiecte: SUD } },
  { c: 'B', poza: 'arata', t: 'Când mergi spre nord, în sus pe plan, dreapta ta este și dreapta planului. Când mergi spre sud, în jos pe plan, totul se inversează. Un truc: întoarce planul în direcția în care mergi.' },
  { c: 'B', q: { text: 'Mergi pe Strada Lungă spre sud, în jos pe plan. Autogara este la est de stradă. De care parte a ta o vezi?', rostit: null, var: ['la stânga', 'la dreapta', 'în spate'], corect: 'la stânga', bine: 'Corect! Când mergi spre sud, estul ajunge în stânga ta. Pe plan, autogara e în dreapta, dar pentru tine e în stânga.', rau: 'Întoarce planul în direcția de mers, cu sudul în față. Atunci estul, cu autogara, ajunge în stânga ta.' }, s: { obiecte: lum(SUD, ['auto', 'om']) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ghicești semnele în loc să citești legenda. Un cerc albastru poate fi un lac, o fântână sau o piscină. Pe fiecare plan poate însemna altceva, așa că citești întâi legenda.', s: { obiecte: CAPCANA_SEMN } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: sari o oprire sau schimbi ordinea. Opririle sunt numerotate ca să le urmezi una după alta. Altfel faci drumuri în plus și poți pierde un loc frumos.', s: { obiecte: lum(PLAN_TRASEU, ['o1', 'o2', 'o3', 'o4', 'o5']) } },
  { c: 'B', q: { text: 'Care este oprirea a treia a traseului Plimbare la lac?', rostit: null, var: ['turnul cu ceas', 'muzeul', 'lacul'], corect: 'turnul cu ceas', bine: 'Bravo! După autogară și centrul de informare vine turnul cu ceas, oprirea trei.', rau: 'Numără opririle: unu, autogara; doi, centrul de informare; trei, turnul cu ceas.' }, s: { obiecte: lum(PLAN_TRASEU, 'o3') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În afara orașului, pe munte, traseele au marcaje turistice: semne pictate pe un fond alb, pe copaci și pe pietre. De exemplu, o bandă roșie, o cruce albastră sau un punct galben. Urmezi mereu același semn, de la plecare până la sosire.', s: { obiecte: MARCAJE } },
  { c: 'C', poza: 'bucuros', t: 'Deci marcajul e ca o legendă pictată pe copaci!' },
  { c: 'B', poza: 'arata', t: 'Exact! Și pe munte, și în oraș, mergi doar împreună cu un adult, ai apă și planul la tine și nu părăsești traseul marcat. În oraș, traversezi doar pe trecerea de pietoni.' },
  { c: 'B', poza: 'arata', t: 'Acum aplici tot. Un prieten este la lac și vrea să ajungă la teatru. Spune-i drumul cu cuvinte de ordine, cu numele străzii și cu un reper. Linia mov de pe plan te ajută.', s: { obiecte: lum(PRIETEN, ['lac', 'tea']) } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi, pornește de la lac pe Strada Lacului, spre est. Apoi trece pe lângă muzeu. La final, după colțul cu Strada Lungă, teatrul este în stânga lui.' },
  { c: 'B', q: { text: 'Prietenul merge spre est. Teatrul este la nord de stradă. De care parte îl vede?', rostit: null, var: ['la stânga', 'la dreapta'], corect: 'la stânga', bine: 'Bravo! Când mergi spre est, nordul este în stânga ta. Ai dat un drum corect, cu ordine, stradă și reper.', rau: 'Întoarce planul cu estul în față. Nordul ajunge atunci în stânga ta, deci teatrul se vede în stânga.' }, s: { obiecte: lum(PRIETEN, ['tea', 'muz']) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim un plan și cum urmăm un traseu turistic.', s: { obiecte: [], card: { titlu: '⭐ Planul și traseul turistic', randuri: ['Harta: loc mare. Planul: loc mic, în amănunt.', 'Legenda explică semnele convenționale.', 'Nordul e sus; scara arată distanțele.', 'Pătratele cu litere și cifre ajută la căutare.', 'Traseul: plecare, opriri în ordine, sosire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legenda explică semnele, nordul este sus, iar scara arată distanțele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce explică legenda unui plan?', null, 'semnele convenționale', ['numele autorului', 'prețul planului']),
    b('Ce reprezintă planul unui oraș?', null, 'străzile și clădirile', ['toată țara', 'vremea de mâine'], 'Planul arată un loc mic, în amănunt.'),
    b('Unde este nordul pe cele mai multe planuri?', null, 'sus', ['jos', 'la dreapta'], 'Săgeata cu litera N arată nordul.'),
    // mediu
    e('Scara arată că un pătrat înseamnă 200 m. Câți metri înseamnă 3 pătrate?', 'Scara arată că un pătrat înseamnă două sute de metri. Câți metri înseamnă trei pătrate?', 'șase sute de metri', ['trei sute de metri', 'două sute de metri'], 'Adunăm două sute de metri pentru fiecare pătrat.'),
    e('Muzeul este în pătratul B1. Ce arată litera B?', 'Muzeul este în pătratul B unu. Ce arată litera B?', 'coloana', ['rândul', 'strada'], 'Coloanele au litere, iar rândurile au cifre.'),
    e('Ce informație găsești în fișa unui traseu turistic?', null, 'lungimea și durata', ['vremea de mâine', 'prețul unei înghețate'], 'Fișa traseului spune plecarea, sosirea, opririle, lungimea și durata.'),
    // de gândire
    e('Mergi spre sud. Parcul este la vest de tine. De care parte îl vezi?', null, 'la dreapta', ['la stânga', 'în față'], 'Când mergi spre sud, estul e în stânga ta, iar vestul în dreapta.'),
    e('Pe munte vezi pe un copac o cruce albastră pe fond alb. Ce este?', null, 'un marcaj turistic', ['un semn de circulație', 'o reclamă'], 'Marcajul turistic e pictat pe copaci și pe pietre; urmezi mereu același semn.'),
  ];
}
