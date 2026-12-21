// Limba și literatura română, clasa a IV-a (varianta Integrală): harta și planul simplu de oraș, traseul turistic –
// toată lecția, spusă concis. Ce știm deja: textul funcțional, citit „cu privirea peste tot”; punctele cardinale.
// Harta (teritoriu mare, micșorat mult) și planul (loc mic, în amănunt). Cum citim un plan: titlul, desenul văzut de
// sus, legenda cu semnele convenționale, săgeata nordului, scara, rețeaua de pătrate cu litere și cifre, indexul.
// Cum spunem unde este un loc: strada, vecinii, punctele cardinale, reperele. Traseul turistic: obiectivele turistice,
// plecarea, opririle în ordine, sosirea, fișa traseului (lungime, durată), descrierea drumului cu cuvinte de ordine,
// marcajul turistic de pe munte, siguranța. Capcane: stânga și dreapta depind de direcția de mers, semnele ghicite,
// opririle sărite. Aplicăm: explicăm un drum unui prieten. Programa: „Textul: hartă și plan simplu de oraș/traseu
// turistic”. Orășelul de pe Lac este inventat. Variantele De bază și Completă: cl4-harta-si-planul(-complet).
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-harta-si-planul-integral', baza: 'cl4-harta-si-planul', titlu: 'Harta și planul simplu de oraș; traseul turistic', icon: '🗺️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-harta-si-planul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Harta și planul', 'Cum citim un plan', 'Unde este un loc', 'Traseul turistic', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const svg = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;

// Planul Orășelului de pe Lac: desen 330 × 330, cu o margine de 30 pentru litere și cifre; pe tablă, colțul la 25, 35.
// Pătratele au latura 100: coloanele A, B, C și rândurile 1, 2, 3. Străzile sunt pe liniile dintre pătrate:
// Strada Lacului (între rândurile 1 și 2), Strada Morii (între 2 și 3), Strada Florilor (între A și B), Strada Lungă (între B și C).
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
const TITLU = { k: 'tp', w: 'Planul Orășelului de pe Lac', box: true, bg: '#fde68a', m: 14, x: 190, y: 14 };
const PLAN = [plan(), TITLU, ...CLADIRI, ...LEGENDA];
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
const ROZA = [
  { k: 'rn', w: 'N', l: 'nord', box: true, bg: '#fde68a', m: 30, x: 312, y: 50 },
  { k: 'rs', w: 'S', l: 'sud', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 290 },
  { k: 're', w: 'E', l: 'est', box: true, bg: '#bbf7d0', m: 30, x: 470, y: 170 },
  { k: 'rv', w: 'V', l: 'vest', box: true, bg: '#fecdd3', m: 30, x: 154, y: 170 },
  { k: 'rc', e: '🧭', x: 312, y: 170, m: 80 },
  { k: 'rso', e: '🌅', x: 560, y: 90, m: 50 },
];
const DOUA = [
  { k: 'hh', e: '🗺️', x: 160, y: 100, m: 90 },
  { k: 'hp', e: '🏘️', x: 464, y: 100, m: 90 },
  { k: 'hw', w: 'harta', l: 'teritoriu mare, micșorat mult', box: true, bg: '#bfdbfe', m: 26, x: 160, y: 220 },
  { k: 'pw', w: 'planul', l: 'loc mic, cu străzi și clădiri', box: true, bg: '#bbf7d0', m: 26, x: 464, y: 220 },
  { k: 'h2', w: 'orașul = un punct', box: true, m: 18, x: 160, y: 320 },
  { k: 'p2', w: 'fiecare stradă, cu numele ei', box: true, m: 18, x: 464, y: 320 },
];
const FISA_TRASEU = [
  { k: 'ft', w: 'Traseul „Plimbare la lac”', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([
    ['f1', 'Plecare: autogara (C3)'],
    ['f2', 'Sosire: lacul (A1)'],
    ['f3', 'Opriri: 5'],
    ['f4', 'Lungime: aproximativ 700 m'],
    ['f5', 'Durata: aproximativ o oră, cu opriri'],
  ], 110, { m: 19, bg: '#f1f5f9' }, 58),
];
const DRUM = [
  { k: 'dt', w: 'Cuvintele drumului', x: 312, y: 35, m: 22, c: '#fde68a' },
  ...coloanaCuv([
    ['w1', 'ordinea: mai întâi, apoi, după aceea, la final'],
    ['w2', 'direcția: înainte, la stânga, la dreapta, spre nord'],
    ['w3', 'locul: pe strada…, lângă…, între…, în fața…'],
    ['w4', 'reperul: turnul cu ceas, podul, fântâna'],
  ], 100, { m: 18, bg: '#e0f2fe' }, 70),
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
const SIGUR = coloanaCuv([
  ['g1', '👨‍👩‍👧 Merg doar împreună cu un adult.'],
  ['g2', '🗺️ Am planul și apa la mine.'],
  ['g3', '🚸 Traversez doar pe trecerea de pietoni.'],
  ['g4', '🌲 Pe munte nu părăsesc traseul marcat.'],
], 90, { m: 20, bg: '#bbf7d0' }, 70);
const PRIETEN = [plan(SPRE_TEATRU), ...CLADIRI, ...LEGENDA];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre hartă și despre planul unui oraș: cum le citim, cum spunem unde este un loc și cum urmăm un traseu turistic.', s: { obiecte: [{ k: 'hh', e: '🗺️', x: 200, y: 170, m: 110 }, { k: 'hp', e: '🎒', x: 330, y: 180, m: 90 }, { k: 'hc', e: '🧭', x: 450, y: 170, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un plan e tot un text? Eu văd acolo mai mult desene și semne.' },
  { c: 'B', poza: 'arata', t: 'Da, este un text funcțional: îl folosim ca să ajungem undeva. Îl citim altfel decât o poveste. Privirea nu merge doar de la stânga la dreapta, ci caută peste tot.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja: punctele cardinale. Nordul, sudul, estul și vestul. Soarele răsare cam în est și apune cam în vest. Pe hărți și pe planuri, nordul este de obicei sus, sudul jos, estul la dreapta și vestul la stânga.', s: { obiecte: ROZA } },
  { c: 'B', q: { text: 'Ce punct cardinal este opus nordului?', var: ['sudul', 'estul', 'vestul'], corect: 'sudul', bine: 'Corect! Nordul e sus pe plan, iar sudul e jos, în partea opusă.', rau: 'Opus nordului este sudul. Pe plan, nordul e sus, iar sudul jos.' }, s: { obiecte: lum(ROZA, ['rn', 'rs']) } },

  // Harta și planul
  { cap: 2, c: 'B', poza: 'arata', t: 'Harta reprezintă un teritoriu mare, micșorat foarte mult: o țară, un județ, cu munți, râuri și orașe. Planul reprezintă un loc mic, mult mai în amănunt: o școală, un cartier, un oraș. Pe hartă, orașul e un punct; pe plan, vezi fiecare stradă.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Vrei să afli prin ce județe trece un râu mare. Ce folosești?', var: ['harta', 'planul orașului', 'planul școlii'], corect: 'harta', bine: 'Corect! Un râu mare străbate un teritoriu întins, iar teritoriul mare îl arată harta.', rau: 'Planul arată doar un loc mic. Ca să vezi județele prin care trece un râu, ai nevoie de hartă.' }, s: { obiecte: lum(DOUA, 'hw') } },
  { c: 'B', q: { text: 'Ești într-un oraș necunoscut și cauți muzeul. Ce folosești?', var: ['planul orașului', 'harta țării', 'un glob'], corect: 'planul orașului', bine: 'Bravo! Planul arată străzile și clădirile, deci și drumul spre muzeu.', rau: 'Pe harta țării, orașul e doar un punct. Străzile și muzeul le vezi pe planul orașului.' }, s: { obiecte: lum(DOUA, 'pw') } },

  // Cum citim un plan
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată planul Orășelului de pe Lac, un oraș inventat. Planul arată orașul văzut de sus, ca de o pasăre. Orice plan are părți fixe: titlul, desenul, legenda, săgeata nordului și scara.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Semnele mici de pe plan se numesc semne convenționale. Convențional înseamnă stabilit de comun acord: cine face planul și cine îl citește le dau același înțeles. Legenda le explică pe toate.', s: { obiecte: lum(PLAN, ['lt', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8']) } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul convențional?', var: ['stabilit de comun acord', 'desenat cu grijă', 'foarte vechi'], corect: 'stabilit de comun acord', bine: 'Bravo! Semnele convenționale au același înțeles pentru toți, de aceea oricine poate citi planul.', rau: 'Convențional înseamnă stabilit de comun acord. Toți dau semnului același înțeles, iar legenda ni-l spune.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Săgeata cu litera N arată nordul. La acest plan, ca la cele mai multe, nordul este sus. Lacul este sus, deci în nordul orașului. Autogara este jos, deci în sud.', s: { obiecte: lum(PLAN, ['nord', 'lac', 'auto']) } },
  { c: 'B', q: { text: 'Școala este jos pe plan. În ce parte a orașului este?', var: ['în sud', 'în nord', 'în est'], corect: 'în sud', bine: 'Corect! Nordul e sus, deci jos este sudul.', rau: 'Pe acest plan, nordul e sus. Școala e jos, deci în sudul orașului.' }, s: { obiecte: lum(PLAN, ['sc', 'nord']) } },
  { c: 'B', poza: 'arata', t: 'Planul este un desen micșorat. Scara ne spune cât înseamnă în realitate ce vedem pe hârtie. Aici, latura unui pătrat de pe plan înseamnă două sute de metri pe teren.', s: { obiecte: lum(PLAN, 'scara') } },
  { c: 'B', q: { text: 'Teatrul este la două pătrate deasupra autogării. Cam câți metri sunt între ele?', var: ['patru sute de metri', 'două sute de metri', 'doi metri'], corect: 'patru sute de metri', bine: 'Corect! Un pătrat înseamnă două sute de metri, deci două pătrate, patru sute.', rau: 'Un pătrat înseamnă două sute de metri. Două pătrate fac de două ori mai mult: patru sute de metri.' }, s: { obiecte: lum(PLAN, ['tea', 'auto', 'scara']) } },
  { c: 'B', poza: 'arata', t: 'Planul mai are o rețea de pătrate. Coloanele au litere, iar rândurile au cifre. Fiecare loc primește o adresă scurtă: muzeul este în pătratul B unu, adică în coloana B și pe rândul unu.', s: { obiecte: lum(PLAN, 'muz') } },
  { c: 'B', q: { text: 'În ce pătrat se află teatrul?', var: ['C unu', 'B unu', 'A trei'], corect: 'C unu', bine: 'Bravo! Teatrul e în coloana C, cea din dreapta, și pe rândul unu, cel de sus.', rau: 'Teatrul e în coloana C, cea din dreapta, și pe rândul unu, cel de sus: pătratul C unu.' }, s: { obiecte: lum(PLAN, ['tea', 'l3']) } },
  { c: 'B', poza: 'arata', t: 'Planurile mari au și un index: o listă cu numele locurilor, în ordine alfabetică, fiecare cu pătratul lui. Cauți numele, afli pătratul și găsești repede locul.', s: { obiecte: lum(INDEX, ['i5', 'turn']) } },

  // Unde este un loc
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să spui unde este un loc, folosești numele străzilor, vecinii și punctele cardinale. De exemplu: turnul cu ceas este între Strada Lacului și Strada Morii, la est de parc.', s: { obiecte: lum(PLAN, ['turn', 'parc']) } },
  { c: 'B', q: { text: 'Ce clădire se află la nord de turnul cu ceas, dincolo de Strada Lacului?', var: ['muzeul', 'școala', 'autogara'], corect: 'muzeul', bine: 'Corect! Nordul e sus. Deasupra turnului, peste Strada Lacului, este muzeul.', rau: 'Nordul e sus pe plan. Urcă de la turn, peste Strada Lacului: acolo este muzeul.' }, s: { obiecte: lum(PLAN, ['turn', 'nord']) } },
  { c: 'B', poza: 'arata', t: 'Când explicăm un drum, folosim cuvinte de ordine, de direcție și de loc. Și numim repere. Un reper este un loc ușor de recunoscut pe drum, cum e turnul cu ceas.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Ce este un reper?', var: ['un loc ușor de recunoscut', 'un semn de punctuație', 'numele traseului'], corect: 'un loc ușor de recunoscut', bine: 'Bravo! Un turn, o fântână sau un pod sunt repere bune: le vezi de departe.', rau: 'Reperul este un loc ușor de recunoscut, ca turnul cu ceas. Când îl vezi, știi că ești pe drumul cel bun.' }, s: { obiecte: lum(DRUM, 'w4') } },

  // Traseul turistic
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, traseul turistic. Este un drum ales dinainte, care leagă obiectivele turistice, adică locurile care merită văzute. Are un punct de plecare, opriri numerotate și un punct de sosire. Pe plan, îl vedem ca o linie punctată.', s: { obiecte: PLAN_TRASEU } },
  { c: 'B', poza: 'arata', t: 'Traseul are și o fișă: un text scurt cu informațiile esențiale. Numele traseului, de unde pleci, unde ajungi, câte opriri are, cât este de lung și cât durează.', s: { obiecte: FISA_TRASEU } },
  { c: 'B', q: { text: 'Cât durează traseul Plimbare la lac?', var: ['aproximativ o oră', 'o zi întreagă', 'cinci minute'], corect: 'aproximativ o oră', bine: 'Corect! Scrie pe ultimul rând al fișei: aproximativ o oră, cu opriri.', rau: 'Caută rândul care începe cu Durata: aproximativ o oră, cu opriri.' }, s: { obiecte: lum(FISA_TRASEU, 'f5') } },
  { c: 'B', poza: 'arata', t: 'Acum spune-mi tu drumul, oprire cu oprire. Pornești de la autogară, din pătratul C trei.', s: { obiecte: PLAN_TRASEU } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi, merg pe Strada Morii până la centrul de informare. Apoi trec prin piață, pe lângă turnul cu ceas, până la muzeu. La final, o iau pe Strada Lacului și ajung la lac.', s: { obiecte: lum(PLAN_TRASEU, ['o1', 'o2', 'o3', 'o4', 'o5']) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai folosit cuvinte de ordine, nume de străzi și repere. Textul și planul spun același lucru: unul în cuvinte, celălalt în desen.' },
  { c: 'B', q: { text: 'Care este oprirea a treia a traseului?', var: ['turnul cu ceas', 'muzeul', 'lacul'], corect: 'turnul cu ceas', bine: 'Bravo! După autogară și centrul de informare vine turnul cu ceas.', rau: 'Numără opririle: unu, autogara; doi, centrul de informare; trei, turnul cu ceas.' }, s: { obiecte: lum(PLAN_TRASEU, 'o3') } },
  { c: 'B', poza: 'arata', t: 'În afara orașului, pe munte, traseele au marcaje turistice: semne pictate pe un fond alb, pe copaci și pe pietre. De exemplu, o bandă roșie, o cruce albastră sau un punct galben. Urmezi mereu același semn.', s: { obiecte: MARCAJE } },
  { c: 'C', poza: 'bucuros', t: 'Deci marcajul e ca o legendă pictată pe copaci!' },
  { c: 'B', q: { text: 'Ai pornit pe traseul cu cruce albastră. Ce faci la o răscruce?', var: ['urmez tot crucea albastră', 'aleg alt semn', 'merg la întâmplare'], corect: 'urmez tot crucea albastră', bine: 'Corect! Același semn te duce de la plecare până la sosire.', rau: 'Pe un traseu marcat urmezi mereu același semn, aici crucea albastră.' }, s: { obiecte: lum(MARCAJE, 'mk2') } },
  { c: 'B', poza: 'arata', t: 'Și siguranța: mergi doar împreună cu un adult, ai planul și apa la tine, traversezi doar pe trecerea de pietoni, iar pe munte nu părăsești traseul marcat.', s: { obiecte: SIGUR } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: stânga și dreapta. Pe planul cu nordul sus, estul este mereu în dreapta. Dar pentru tine, pe stradă, stânga și dreapta depind de direcția în care mergi.', s: { obiecte: SUD } },
  { c: 'B', poza: 'gandeste', t: 'Când mergi spre nord, în sus pe plan, dreapta ta este și dreapta planului. Când mergi spre sud, în jos pe plan, totul se inversează. Un truc: întoarce planul în direcția în care mergi.' },
  { c: 'B', q: { text: 'Mergi pe Strada Lungă spre sud. Autogara este la est de stradă. De care parte a ta o vezi?', var: ['la stânga', 'la dreapta', 'în spate'], corect: 'la stânga', bine: 'Corect! Când mergi spre sud, estul ajunge în stânga ta.', rau: 'Întoarce planul cu sudul în față. Atunci estul, cu autogara, ajunge în stânga ta.' }, s: { obiecte: lum(SUD, ['auto', 'om']) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: ghicești semnele în loc să citești legenda. Un cerc albastru poate fi un lac, o fântână sau o piscină. Pe fiecare plan poate însemna altceva.', s: { obiecte: CAPCANA_SEMN } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: sari o oprire sau schimbi ordinea. Opririle sunt numerotate ca să le urmezi una după alta. Altfel faci drumuri în plus și pierzi un loc frumos.', s: { obiecte: lum(PLAN_TRASEU, ['o1', 'o2', 'o3', 'o4', 'o5']) } },
  { c: 'B', q: { text: 'Pe un plan nou vezi un semn pe care nu-l cunoști. Ce faci?', var: ['citesc legenda', 'ghicesc', 'îl sar'], corect: 'citesc legenda', bine: 'Bravo! Legenda spune exact ce înseamnă fiecare semn al acelui plan.', rau: 'Nu ghicim. Legenda explică semnele fiecărui plan.' }, s: { obiecte: CAPCANA_SEMN } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum aplici tot. Un prieten este la lac și vrea să ajungă la teatru. Spune-i drumul cu cuvinte de ordine, cu numele străzii și cu un reper. Linia mov te ajută.', s: { obiecte: lum(PRIETEN, ['lac', 'tea']) } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi, pornește de la lac pe Strada Lacului, spre est. Apoi trece pe lângă muzeu. La final, după colțul cu Strada Lungă, teatrul este în stânga lui.' },
  { c: 'B', q: { text: 'Prietenul merge spre est. Teatrul este la nord de stradă. De care parte îl vede?', var: ['la stânga', 'la dreapta'], corect: 'la stânga', bine: 'Bravo! Când mergi spre est, nordul este în stânga ta.', rau: 'Întoarce planul cu estul în față. Nordul ajunge atunci în stânga ta, deci teatrul se vede în stânga.' }, s: { obiecte: lum(PRIETEN, ['tea', 'muz']) } },
  { c: 'B', q: { text: 'Care este reperul din explicația dată prietenului?', var: ['muzeul', 'spre est', 'mai întâi'], corect: 'muzeul', bine: 'Corect! Muzeul se vede ușor, iar prietenul știe că e pe drumul bun.', rau: 'Mai întâi arată ordinea, iar spre est, direcția. Reperul este un loc ușor de recunoscut: muzeul.' }, s: { obiecte: lum(PRIETEN, 'muz') } },
  { c: 'B', poza: 'bucuros', t: 'Ai explicat un drum adevărat, cu ordine, străzi, direcții și reper. Așa vei citi orice plan: întâi titlul, legenda, nordul și scara, apoi drumul.', s: { obiecte: PRIETEN } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Harta arată un teritoriu mare; planul, un loc mic, în amănunt.', 'Legenda explică semnele convenționale.', 'Săgeata N arată nordul: de obicei sus; sudul jos, estul la dreapta, vestul la stânga.', 'Scara arată cât înseamnă în realitate distanțele de pe plan.', 'Pătratele cu litere și cifre, și indexul, ne ajută să găsim un loc.', 'Traseul turistic: plecare, opriri în ordine, sosire; fișa spune lungimea și durata.', 'Drumul îl explicăm cu cuvinte de ordine, străzi, direcții și repere.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['semne convenționale: semne cu același înțeles pentru toți', 'legenda: lista care explică semnele', 'scara: cât înseamnă pe teren o distanță de pe plan', 'obiectiv turistic: loc care merită văzut', 'reper: loc ușor de recunoscut pe drum', 'marcaj turistic: semn pictat care arată traseul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Harta reprezintă un teritoriu mare (o țară, un județ); planul reprezintă un loc mic (un oraș, o școală), în amănunt.',
    'Legenda explică semnele convenționale ale planului. Nu ghicim semnele.',
    'Săgeata N arată nordul, de obicei sus. Sudul e jos, estul la dreapta, vestul la stânga.',
    'Scara arată cât înseamnă pe teren o distanță de pe plan (de exemplu, 1 pătrat = 200 m).',
    'Pătratele cu litere (coloane) și cifre (rânduri), împreună cu indexul, ne ajută să găsim repede un loc.',
    'Traseul turistic are plecare, opriri în ordine și sosire; fișa traseului spune lungimea și durata.',
    'Descriem drumul cu cuvinte de ordine, nume de străzi, direcții și repere. Stânga și dreapta depind de direcția de mers.',
    'Pe munte urmăm mereu același marcaj turistic. Mergem doar cu un adult.',
  ],
  cuvinte: [
    { cuvant: 'plan', sens: 'desenul unui loc mic, văzut de sus, în amănunt' },
    { cuvant: 'semne convenționale', sens: 'semne care au același înțeles pentru toți, explicate în legendă' },
    { cuvant: 'scară', sens: 'arată cât înseamnă pe teren o distanță de pe plan' },
    { cuvant: 'obiectiv turistic', sens: 'loc care merită văzut' },
    { cuvant: 'reper', sens: 'loc ușor de recunoscut pe drum' },
    { cuvant: 'marcaj turistic', sens: 'semn pictat pe copaci și pietre, care arată traseul' },
  ],
  intrebari: [
    { q: 'Ce explică legenda unui plan?', r: 'semnele convenționale' },
    { q: 'Scara: 1 pătrat = 200 m. Cât înseamnă 3 pătrate?', r: '600 m' },
    { q: 'Mergi spre sud. De care parte a ta este estul?', r: 'la stânga' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legenda explică semnele, nordul este sus, iar scara arată distanțele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce explică legenda unui plan?', null, 'semnele convenționale', ['numele autorului', 'prețul planului']),
    e('Ce reprezintă planul unui oraș?', null, 'străzile și clădirile', ['toată țara', 'vremea de mâine'], 'Planul arată un loc mic, în amănunt.'),
    e('Unde este nordul pe cele mai multe planuri?', null, 'sus', ['jos', 'la dreapta'], 'Săgeata cu litera N arată nordul.'),
    e('Ce arată o hartă a țării?', null, 'un teritoriu mare', ['o singură stradă', 'o clasă'], 'Harta arată un teritoriu mare, micșorat mult.'),
    // mediu
    e('Scara arată că un pătrat înseamnă 200 m. Câți metri înseamnă 3 pătrate?', 'Scara arată că un pătrat înseamnă două sute de metri. Câți metri înseamnă trei pătrate?', 'șase sute de metri', ['trei sute de metri', 'două sute de metri'], 'Adunăm două sute de metri pentru fiecare pătrat.'),
    e('Muzeul este în pătratul B1. Ce arată litera B?', 'Muzeul este în pătratul B unu. Ce arată litera B?', 'coloana', ['rândul', 'strada'], 'Coloanele au litere, iar rândurile au cifre.'),
    e('Ce informație găsești în fișa unui traseu turistic?', null, 'lungimea și durata', ['vremea de mâine', 'prețul unei înghețate'], 'Fișa traseului spune plecarea, sosirea, opririle, lungimea și durata.'),
    e('Ce este un obiectiv turistic?', null, 'un loc care merită văzut', ['un semn de pe plan', 'un autobuz'], 'Traseul turistic leagă obiectivele turistice.'),
    e('Care cuvinte arată ordinea într-o descriere de drum?', null, 'mai întâi, apoi, la final', ['lângă, între, sub', 'mare, mic, frumos'], 'Cuvintele de ordine arată ce urmează.'),
    // de gândire
    e('Mergi spre sud. Parcul este la vest de tine. De care parte îl vezi?', null, 'la dreapta', ['la stânga', 'în față'], 'Când mergi spre sud, estul e în stânga ta, iar vestul în dreapta.'),
    e('Pe munte vezi pe un copac o cruce albastră pe fond alb. Ce este?', null, 'un marcaj turistic', ['un semn de circulație', 'o reclamă'], 'Marcajul turistic e pictat pe copaci și pe pietre.'),
    e('Cauți repede biblioteca pe un plan mare. Ce folosești?', null, 'indexul', ['scara', 'săgeata nordului'], 'Indexul îți spune în ce pătrat este fiecare loc.'),
    e('Ce poate fi un reper bun pe un drum?', null, 'un turn cu ceas', ['o mașină parcată', 'un nor'], 'Reperul stă pe loc și se recunoaște ușor.'),
  ];
}
