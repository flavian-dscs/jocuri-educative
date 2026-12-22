// Opțional „Comunicare relațională”, clasa a IV-a: Eul în dialog – scenarizarea conversației;
// tehnica poziționării în dialog (confirmare, feedback, ascultare, înțelegere, poziționare, acționare). Profesor: Inimi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-eul-in-dialog', titlu: 'Eu în dialog: scenariul conversației și poziționarea', icon: '💬', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-eul-in-dialog'] };
export const CAPITOLE = ['Pornim', 'Scenariul', 'Primesc mesajul', 'Mă poziționez', 'Exersăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SCENARIU = coloanaCuv([['s1', '🎯 Ce vreau să obțin?'], ['s2', '👤 Cu cine vorbesc?'], ['s3', '🕖 Când și unde?'], ['s4', '👋 Cum încep?'], ['s5', '🤔 Ce mi-ar putea răspunde?'], ['s6', '🏁 Cum închei?']], 45, { m: 22, bg: '#bfdbfe' }, 54);
const POZ = [
  et('conf', '1. Confirmare', 170, 80, '#e5e7eb', 24),
  et('feed', '2. Feedback', 454, 80, '#e5e7eb', 24),
  et('asc', '3. Ascultare', 170, 180, '#e5e7eb', 24),
  et('int', '4. Înțelegere', 454, 180, '#e5e7eb', 24),
  et('poz', '5. Poziționare', 170, 280, '#e5e7eb', 24),
  et('act', '6. Acționare', 454, 280, '#e5e7eb', 24),
];
const verde = (lista, k) => cu(lista, k, { bg: '#bbf7d0', lumina: true });
const IOANA = [{ k: 'io', e: '👧', l: 'Ioana', x: 90, y: 150, m: 90 }, et('ioz1', 'Nu mai vreau să fiu în echipă cu Radu.', 375, 120, '#fecdd3', 18), et('ioz2', 'Ia singur toate deciziile!', 375, 190, '#fecdd3', 18)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Ți s-a întâmplat să vrei să spui ceva important și, când a venit momentul, să nu-ți mai găsești cuvintele?' },
  { c: 'C', poza: 'gandeste', t: 'Da! Voiam să-i cer mamei să merg în tabără, dar am început pe hol, în grabă, și n-a ieșit bine.' },
  { c: 'B', poza: 'arata', t: 'Azi învățăm două unelte pentru dialog. Prima este scenariul conversației. A doua sunt pașii poziționării, adică felul în care primesc ce spune celălalt și îi răspund.', s: { obiecte: [{ k: 'sc', e: '🎬', l: 'scenariul', x: 200, y: 150, m: 110 }, { k: 'pz', e: '🧭', l: 'poziționarea', x: 424, y: 150, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un film bun are un scenariu. Și o conversație importantă poate avea unul. Înainte să vorbești, îți pui câteva întrebări.', s: { obiecte: [{ k: 'sc', e: '🎬', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Ce vreau să obțin? Cu cine vorbesc? Când și unde e momentul potrivit? Cum încep? Ce mi-ar putea răspunde celălalt? Cum închei discuția?', s: { obiecte: SCENARIU } },
  { c: 'B', poza: 'arata', t: 'Pentru tabără, scenariul poate arăta așa. Vorbesc cu mama seara, după cină, când e liniștită. Încep cu: Mamă, am ceva important să te întreb. Ai câteva minute pentru mine?', s: { obiecte: cu(SCENARIU, ['s3', 's4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mama îmi spune că tabăra e prea scumpă?' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea te gândești dinainte la răspunsurile posibile. Poți pregăti o propunere: Pot pune și eu bani din pușculița mea. Așa, discuția nu se oprește la primul nu.', s: { obiecte: cu(SCENARIU, 's5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este momentul potrivit pentru o discuție importantă?', var: ['când celălalt are timp și e liniștit', 'când se grăbește spre ușă', 'în mijlocul unei certuri'], corect: 'când celălalt are timp și e liniștit', bine: 'Corect! Momentul potrivit face jumătate din succesul unei discuții.', rau: 'Când celălalt se grăbește sau e supărat, nu ne poate asculta. Alegem un moment liniștit.' }, s: { obiecte: SCENARIU } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, a doua unealtă. Într-un dialog, nu doar vorbesc, ci și primesc ce spune celălalt. Pașii poziționării sunt șase: confirmare, feedback, ascultare, înțelegere, poziționare și acționare.', s: { obiecte: POZ } },
  { c: 'B', poza: 'arata', t: 'Confirmarea: îi arăt celuilalt că sunt acolo pentru el. Las ce fac, îl privesc și spun: Da, te ascult. Spune-mi.', s: { obiecte: verde(POZ, 'conf') } },
  { c: 'B', poza: 'arata', t: 'Feedbackul: în timp ce vorbește, îi trimit mici semne că mesajul ajunge. Dau din cap, spun: Aha. Și apoi? Celălalt simte că nu vorbește singur.', s: { obiecte: verde(POZ, 'feed') } },
  { c: 'B', poza: 'arata', t: 'Ascultarea: îl las să termine. Nu-l întrerup și nu mă gândesc deja la ce răspund eu. Ascult cuvintele, dar și vocea și corpul lui.', s: { obiecte: verde(POZ, 'asc') } },
  { c: 'B', q: { text: 'Un coleg îți povestește ceva. Ce înseamnă să asculți cu adevărat?', var: ['îl las să termine, fără să-l întrerup', 'mă gândesc doar la ce răspund eu', 'mă uit în altă parte'], corect: 'îl las să termine, fără să-l întrerup', bine: 'Bravo! Ascultarea adevărată îi lasă celuilalt loc să spună tot.', rau: 'Când ne gândim doar la răspunsul nostru, pierdem ce spune celălalt. Îl lăsăm să termine.' }, s: { obiecte: verde(POZ, 'asc') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Înțelegerea: verific dacă am înțeles bine. Am înțeles bine? Tu spui că te-ai supărat pentru că n-ai fost întrebat. Dacă am greșit, celălalt mă corectează.', s: { obiecte: verde(POZ, 'int') } },
  { c: 'B', poza: 'arata', t: 'Abia acum vine poziționarea: spun ce cred eu, vorbind despre mine. Eu văd lucrurile puțin altfel. Pentru mine e important ca toți să fim ascultați.', s: { obiecte: verde(POZ, 'poz') } },
  { c: 'B', poza: 'arata', t: 'Ultimul pas este acționarea: hotărâm ce facem. Hai să vorbim împreună cu el, la pauză. Un dialog bun se termină cu un pas spre ceva.', s: { obiecte: verde(POZ, 'act') } },
  { c: 'B', q: { text: 'Care propoziție arată pasul de înțelegere?', var: ['Am înțeles bine? Tu spui că...', 'Lasă, nu contează.', 'Eu am dreptate și gata!'], corect: 'Am înțeles bine? Tu spui că...', bine: 'Perfect! Verifici dacă ai înțeles, înainte să răspunzi.', rau: 'Pasul de înțelegere este o verificare: Am înțeles bine? Tu spui că...' }, s: { obiecte: POZ } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu sar direct la ce cred eu. Întâi primesc, apoi răspund.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă sari direct la poziționare, celălalt simte că nu l-ai auzit. Când treci prin toți pașii, se simte respectat și te ascultă și el.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să exersăm. Ioana vine la tine și îți spune: Nu mai vreau să fiu în echipă cu Radu. Ia singur toate deciziile!', s: { obiecte: IOANA } },
  { c: 'B', q: { text: 'Ce îi spui întâi Ioanei, ca să confirmi că ești acolo pentru ea?', var: ['Te ascult. Spune-mi ce s-a întâmplat.', 'Și ce dacă?', 'Stai, că am și eu o problemă!'], corect: 'Te ascult. Spune-mi ce s-a întâmplat.', bine: 'Bravo! Ioana știe acum că o asculți.', rau: 'Confirmarea îi arată celuilalt că ești acolo pentru el: Te ascult. Spune-mi.' }, s: { obiecte: IOANA } },
  { c: 'B', q: { text: 'Ioana a terminat de povestit, iar tu ai verificat că ai înțeles. Care este pasul de poziționare?', var: ['Eu cred că ar fi bine să-i spui și lui ce simți.', 'Ai înțeles tu greșit tot.', 'Nu mă interesează.'], corect: 'Eu cred că ar fi bine să-i spui și lui ce simți.', bine: 'Minunat! Ți-ai spus părerea, vorbind despre tine: Eu cred...', rau: 'Poziționarea înseamnă să spui ce crezi tu, cu blândețe: Eu cred că...' }, s: { obiecte: IOANA } },
  { c: 'B', poza: 'arata', t: 'Activitate pentru acasă: alege o discuție pe care vrei s-o ai săptămâna aceasta. Scrie-i scenariul pe o foaie: ce vrei, cu cine vorbești, când, cum începi, ce ți-ar putea răspunde și cum închei.', s: { obiecte: SCENARIU } },
  { c: 'C', poza: 'bucuros', t: 'Eu scriu scenariul pentru discuția despre tabără. De data asta aleg momentul potrivit!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: îmi pregătesc discuția, primesc ce spune celălalt și abia apoi mă poziționez.', s: { obiecte: [], card: { titlu: '⭐ Eu în dialog', randuri: ['🎬 Îmi fac scenariul: ce, cu cine, când, cum', '👂 Confirm, dau feedback, ascult până la capăt', '🤔 Verific dacă am înțeles', '🗣️ Spun ce cred eu, apoi hotărâm ce facem'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Îmi pregătesc scenariul. În dialog: confirm, dau feedback, ascult, verific dacă am înțeles, mă poziționez și acționăm.' });
  return [
    e('Scenariul conversației te ajută să...', 'îți pregătești discuția', ['vorbești cât mai repede', 'nu mai asculți']),
    e('Care întrebare face parte din scenariu?', 'Cu cine vorbesc?', ['Cine e mai tare?', 'Cum câștig cearta?']),
    e('Când e bine să începi o discuție importantă?', 'când celălalt are timp', ['când pleacă pe ușă', 'când e supărat']),
    e('Confirmarea sună așa:', 'Da, te ascult. Spune-mi.', ['Acum n-am chef.', 'Grăbește-te!']),
    e('Feedbackul din timpul ascultării înseamnă...', 'dau din cap și spun aha', ['îl întrerup', 'mă uit în telefon']),
    e('Am înțeles bine? Tu spui că... Ce pas este?', 'înțelegerea', ['acționarea', 'confirmarea']),
    e('Poziționarea înseamnă să...', 'spun ce cred eu', ['tac mereu', 'îl jignesc pe celălalt']),
    e('Cu ce pas se încheie un dialog bun?', 'acționarea', ['ascultarea', 'confirmarea']),
    e('De ce nu sar direct la părerea mea?', 'ca celălalt să se simtă auzit', ['ca să termin repede', 'ca să am eu dreptate']),
  ];
}
