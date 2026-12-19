// Limba și literatura română, clasa a IV-a: harta și planul simplu de oraș, traseul turistic – un text funcțional,
// citit cu privirea peste tot; harta (loc mare) și planul (loc mic, în amănunt); planul văzut de sus, străzile cu nume,
// legenda care explică semnele, nordul sus; cum spunem unde este un loc (strada și vecinii); traseul turistic: drum
// ales, cu linie punctată și opriri numerotate, și textul lui cu cuvintele de ordine; siguranța pe traseu.
// Orășelul cu Tei este inventat. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-harta-si-planul', titlu: 'Harta și planul simplu de oraș; traseul turistic', icon: '🗺️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-harta-si-planul'] };
export const CAPITOLE = ['Pornim', 'Planul orașului', 'Legenda și nordul', 'Traseul turistic', 'Regula'];

// Planul Orășelului cu Tei (desen 400 × 330, așezat pe tablă cu colțul la 15, 35).
const svg = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;
const TRASEU = '<polyline points="335,75 290,75 290,100 110,100 110,215 290,215 290,288" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="10 7" stroke-linejoin="round"/>';
const desen = (cuTraseu) => svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 330" font-family="Arial, sans-serif">
<rect width="400" height="330" rx="12" fill="#fefce8"/>
<path d="M0 270 C 80 256, 160 292, 240 274 S 360 262, 400 276 L400 308 C 340 294, 260 314, 200 304 S 60 292, 0 304 Z" fill="#7dd3fc"/>
<rect x="125" y="115" width="150" height="85" rx="10" fill="#86efac"/>
<g fill="#d1d5db"><rect x="0" y="91" width="400" height="18"/><rect x="0" y="206" width="400" height="18"/><rect x="101" y="0" width="18" height="262"/><rect x="281" y="0" width="18" height="330"/></g>
<g font-size="11" fill="#374151" text-anchor="middle"><text x="50" y="104">Strada Mare</text><text x="348" y="219">Strada Teilor</text>
<text transform="translate(114 48) rotate(-90)">Strada Școlii</text><text transform="translate(294 158) rotate(-90)">Strada Gării</text></g>
<text x="120" y="296" font-size="12" font-style="italic" fill="#0369a1">râul Limpede</text>
${cuTraseu ? TRASEU : ''}</svg>`);
const ob = (k, e, sx, sy) => ({ k, e, x: sx + 15, y: sy + 35, m: 34 });
const CLADIRI = [
  ob('bis', '⛪', 55, 50), ob('muz', '🏛️', 200, 50), ob('gara', '🚉', 345, 50),
  ob('sc', '🏫', 55, 157), ob('fant', '⛲', 200, 157), ob('bib', '📚', 345, 157), ob('pod', '🌉', 325, 290),
];
const leg = (k, w, y) => ({ k, w, box: true, m: 16, x: 522, y });
const LEGENDA = [
  { k: 'nord', w: '⬆ N', l: 'nordul', m: 24, c: '#fde68a', x: 522, y: 38 },
  { k: 'lt', w: 'Legenda', box: true, bg: '#e0f2fe', m: 18, x: 522, y: 100 },
  leg('l1', '🚉 gara', 140), leg('l2', '🏛️ muzeul', 175), leg('l3', '⛪ biserica', 210), leg('l4', '🏫 școala', 245),
  leg('l5', '📚 biblioteca', 280), leg('l6', '⛲ parcul', 315), leg('l7', '🌉 podul', 350),
];
const PLAN = [{ k: 'plan', img: desen(false), x: 215, y: 200, m: 400, h: 330 }, ...CLADIRI];
const PLAN_LEG = [...PLAN, ...LEGENDA];
const opr = (k, w, sx, sy) => ({ k, w, box: true, bg: '#ef4444', c: '#ffffff', m: 14, x: sx + 15, y: sy + 35 });
const OPRIRI = [opr('o1', '1', 372, 40), opr('o2', '2', 228, 40), opr('o3', '3', 83, 40), opr('o4', '4', 228, 147), opr('o5', '5', 352, 284)];
const PLAN_TRASEU = [{ k: 'plan', img: desen(true), x: 215, y: 200, m: 400, h: 330 }, ...CLADIRI, ...LEGENDA, ...OPRIRI];
const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const DOUA = [
  { k: 'hh', e: '🗺️', x: 160, y: 110, m: 90 },
  { k: 'hp', e: '🏘️', x: 464, y: 110, m: 90 },
  { k: 'hw', w: 'harta', l: 'un loc mare: o țară, un județ', box: true, bg: '#bfdbfe', m: 26, x: 160, y: 250 },
  { k: 'pw', w: 'planul', l: 'un loc mic, în amănunt: un oraș, o școală', box: true, bg: '#bbf7d0', m: 26, x: 464, y: 250 },
];
const TEXT_TRASEU = [
  { k: 'tt', w: 'Traseul „Comorile Orășelului cu Tei”', box: true, bg: '#fde68a', m: 22, x: 312, y: 45 },
  ...coloanaCuv([
    ['r1', 'Mai întâi, pornești de la gară spre muzeu.'],
    ['r2', 'Apoi mergi pe Strada Mare până la biserica veche.'],
    ['r3', 'După aceea, cobori spre parc și te odihnești la fântână.'],
    ['r4', 'La final, ajungi la podul de piatră de pe râu.'],
  ], 120, { m: 18 }, 68),
];
const ordine = (chei) => cu(TEXT_TRASEU, chei, { lumina: true, bg: '#bbf7d0' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim un text care nu spune o poveste, ci te ajută să nu te rătăcești: planul unui oraș și un traseu turistic.', s: { obiecte: [{ k: 'hh', e: '🗺️', x: 230, y: 170, m: 120 }, { k: 'hp', e: '🧭', x: 400, y: 170, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un plan e tot un text? Eu văd acolo mai mult desene și semne.' },
  { c: 'B', poza: 'arata', t: 'Da, este un text funcțional: îl folosim ca să facem ceva, aici ca să găsim drumul. Îl citim altfel decât o poveste. Privirea nu merge doar de la stânga la dreapta, ci caută peste tot.' },
  { c: 'B', poza: 'arata', t: 'Întâi deosebim două cuvinte. Harta arată un loc mare, de exemplu o țară sau un județ, cu munți, râuri și orașe. Planul arată în amănunt un loc mic: o școală, un cartier sau un oraș, cu străzi și clădiri.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce folosești ca să găsești muzeul într-un oraș necunoscut?', rostit: null, var: ['planul orașului', 'harta țării', 'un dicționar'], corect: 'planul orașului', bine: 'Corect! Pe harta țării, orașul este doar un punct. Planul orașului îți arată fiecare stradă și fiecare clădire.', rau: 'Pe harta țării, orașul e doar un punct mic. Ca să găsești o clădire, ai nevoie de planul orașului, cu străzile lui.' } },

  // Planul orașului
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată planul Orășelului cu Tei, un oraș inventat de mine. Planul arată orașul văzut de sus, ca de o pasăre. Benzile gri sunt străzile, iar fiecare are numele scris pe ea.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Albastrul de jos este râul Limpede, iar verdele din mijloc este parcul. Clădirile importante sunt desenate cu semne mici. Dar cum afli ce înseamnă fiecare semn?' },
  { c: 'C', poza: 'gandeste', t: 'Pe unele le recunosc după desen. Pe altele însă nu le știu.' },

  // Legenda și nordul
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru asta, planul are legenda: căsuța care explică semnele. Semnul cu trenul este gara, cel cu coloane este muzeul, iar cărțile arată biblioteca.', s: { obiecte: lum(PLAN_LEG, ['lt', 'l1', 'l2', 'l5']) } },
  { c: 'B', q: { text: 'Ce clădire se află pe Strada Gării, între Strada Mare și Strada Teilor, la dreapta străzii?', rostit: null, var: ['biblioteca', 'școala', 'biserica'], corect: 'biblioteca', bine: 'Bravo! Ai găsit semnul cu cărți și l-ai căutat în legendă: este biblioteca.', rau: 'Caută locul pe plan, între cele două străzi, la dreapta Străzii Gării. Acolo e semnul cu cărți, iar legenda spune că este biblioteca.' }, s: { obiecte: lum(PLAN_LEG, ['bib', 'l5']) } },
  { c: 'B', poza: 'arata', t: 'Mai e un semn important: săgeata cu litera N. Ea arată nordul. De obicei, pe planuri și pe hărți, nordul este sus, sudul jos, estul la dreapta și vestul la stânga.', s: { obiecte: lum(PLAN_LEG, 'nord') } },
  { c: 'B', q: { text: 'Râul Limpede curge prin partea de jos a planului. În ce parte a orașului este?', rostit: null, var: ['în sud', 'în nord', 'în est'], corect: 'în sud', bine: 'Corect! Nordul este sus, deci partea de jos a planului este sudul.', rau: 'Săgeata arată că nordul este sus. Opusul lui, jos, este sudul. Râul curge prin sudul orașului.' }, s: { obiecte: PLAN_LEG } },
  { c: 'B', poza: 'arata', t: 'Ca să spui unde este un loc, folosești numele străzii și vecinii lui. De exemplu: școala este pe Strada Școlii, între Strada Mare și Strada Teilor, la vest de parc.', s: { obiecte: lum(PLAN_LEG, ['sc', 'fant']) } },

  // Traseul turistic
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, traseul turistic. Este un drum ales dinainte, care trece pe la locurile de văzut ale unui oraș. Pe plan, îl desenăm cu o linie punctată și cu opriri numerotate.', s: { obiecte: PLAN_TRASEU } },
  { c: 'B', poza: 'arata', t: 'Traseul pornește de la gară: oprirea unu. Mergem pe Strada Mare până la muzeu, oprirea doi, și apoi până la biserica veche, oprirea trei.', s: { obiecte: lum(PLAN_TRASEU, ['o1', 'o2', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Coborâm pe Strada Școlii, o luăm pe Strada Teilor și intrăm în parc, la fântână: oprirea patru. Ultima oprire, a cincea, este podul de piatră de pe râul Limpede.', s: { obiecte: lum(PLAN_TRASEU, ['o4', 'o5']) } },
  { c: 'B', q: { text: 'Care este oprirea dinaintea parcului?', rostit: null, var: ['biserica', 'muzeul', 'podul'], corect: 'biserica', bine: 'Bravo! Parcul este oprirea patru, iar înaintea lui vine oprirea trei: biserica veche.', rau: 'Urmărește numerele: parcul are numărul patru. Oprirea dinainte, cu numărul trei, este biserica.' }, s: { obiecte: lum(PLAN_TRASEU, ['o3', 'o4']) } },
  { c: 'B', poza: 'arata', t: 'Traseul are și un text scurt, ca o fișă de drum. Observă cuvintele care arată ordinea: mai întâi, apoi, după aceea, la final. Fără ele, turistul s-ar încurca.', s: { obiecte: ordine(['r1', 'r2', 'r3', 'r4']) } },
  { c: 'C', poza: 'bucuros', t: 'Deci textul și planul spun același lucru: unul în cuvinte, celălalt în desen!' },
  { c: 'B', q: { text: 'Ce cuvinte arată ultima oprire a traseului?', rostit: null, var: ['la final', 'mai întâi', 'apoi'], corect: 'la final', bine: 'Corect! La final anunță ultima oprire, podul de piatră. Mai întâi arată prima oprire.', rau: 'Mai întâi arată începutul, iar apoi arată ce urmează. Ultima oprire este anunțată de cuvintele la final.' }, s: { obiecte: ordine('r4') } },
  { c: 'B', q: { text: 'Un turist vrea să termine traseul la pod. Pe ce stradă coboară spre râu?', rostit: null, var: ['Strada Gării', 'Strada Școlii', 'Strada Mare'], corect: 'Strada Gării', bine: 'Bravo! Linia roșie coboară spre râu pe Strada Gării și trece râul pe pod.', rau: 'Urmărește linia roșie după parc: o ia pe Strada Teilor spre dreapta, apoi coboară spre râu pe Strada Gării.' }, s: { obiecte: lum(PLAN_TRASEU, ['o5', 'pod']) } },
  { c: 'B', poza: 'arata', t: 'Un sfat pentru traseele adevărate: mergi împreună cu un adult, ține planul la îndemână și traversează doar pe trecerea de pietoni.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim un plan și un traseu turistic.', s: { obiecte: [], card: { titlu: '⭐ Planul și traseul turistic', randuri: ['Harta: un loc mare. Planul: un loc mic, în amănunt.', 'Legenda explică semnele de pe plan.', 'Nordul este sus, iar sudul jos.', 'Traseul turistic: un drum ales, cu opriri în ordine.', 'Mai întâi, apoi, la final arată ordinea opririlor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul arată un loc mic în amănunt, iar legenda explică semnele lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce arată planul unui oraș?', null, 'străzile și clădirile', ['munții țării', 'vremea de mâine']),
    e('Ce explică legenda unui plan?', null, 'ce înseamnă semnele', ['cine a desenat planul', 'cât costă planul']),
    e('Unde este, de obicei, nordul pe un plan?', null, 'sus', ['jos', 'la stânga'], 'Săgeata cu litera N arată nordul, de obicei sus.'),
    e('Ce este un traseu turistic?', null, 'un drum cu opriri de văzut', ['o hartă a lumii', 'un bilet de tren'], 'Traseul turistic trece, în ordine, pe la locurile de văzut.'),
    e('Ce cuvinte arată ordinea opririlor?', null, 'mai întâi, apoi', ['sus, jos', 'mare, mic'], 'Cuvintele de ordine sunt: mai întâi, apoi, după aceea, la final.'),
    e('Ce folosești ca să vezi munții și râurile unei țări?', null, 'harta', ['planul școlii', 'legenda unui afiș'], 'Harta arată un loc mare, de exemplu o țară.'),
  ];
}
