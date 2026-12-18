// Limba și literatura română, clasa a III-a (varianta Completă): metoda Știu / Vreau să știu / Am învățat – citim
// cu un scop; cele trei momente (înainte de lectură: Știu și Vreau să știu; în timpul lecturii: căutăm și subliniem
// răspunsurile; după lectură: Am învățat); pornim de la titlu și imagine; ce nu știm sigur notăm cu semnul întrebării;
// întrebările cu cuvinte întrebătoare (ce, unde, când, cum, câți); răspunsul scurt, cu cuvintele noastre; bifăm ce
// s-a confirmat, tăiem și corectăm ce era greșit; în Am învățat scriem doar ce e nou; fără răspuns în text, căutăm în
// altă sursă (enciclopedie, bibliotecă, un adult); capcane: ghicim răspunsul, întrebarea cu da sau nu, părerea
// trecută drept informație; aplicăm pe un text nou, iar din ce am învățat apar întrebări noi.
// Texte informative originale: „Ariciul” și „Albinele” (fapte reale). Varianta De bază: cl3-stiu-vreau-am-invatat. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-stiu-vreau-am-invatat-complet', baza: 'cl3-stiu-vreau-am-invatat', titlu: 'Știu, vreau să știu, am învățat', icon: '📋', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-stiu-vreau-am-invatat'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// tabelul cu trei coloane
const X = [108, 312, 516];
const CAP = [
  { k: 'c1', w: 'ȘTIU', box: true, bg: '#bfdbfe', m: 22, x: X[0], y: 40 },
  { k: 'c2', w: 'VREAU SĂ ȘTIU', box: true, bg: '#fde68a', m: 22, x: X[1], y: 40 },
  { k: 'c3', w: 'AM ÎNVĂȚAT', box: true, bg: '#bbf7d0', m: 22, x: X[2], y: 40 },
];
const MOMENTE = [
  { k: 'm1', w: 'înainte de lectură', m: 17, x: X[0], y: 110, c: '#fde68a' },
  { k: 'm2', w: 'înainte de lectură', m: 17, x: X[1], y: 110, c: '#fde68a' },
  { k: 'm3', w: 'după lectură', m: 17, x: X[2], y: 110, c: '#fde68a' },
  { k: 'm4', w: 'În timpul lecturii: căutăm răspunsurile și le subliniem.', box: true, m: 18, x: 312, y: 230 },
];
const celula = (k, w, col, rand, alt = {}) => ({ k, w, box: true, m: 15, x: X[col], y: 110 + rand * 62, ...alt });
const STIU = [celula('s1', 'Are țepi.', 0, 0), celula('s2', 'Se face ghem.', 0, 1), celula('s3', 'Bea lapte?', 0, 2)];
const STIU_VERIF = [celula('s1', 'Are țepi. ✔', 0, 0), celula('s2', 'Se face ghem. ✔', 0, 1), celula('s3', 'Bea lapte?', 0, 2, { tai: true, bg: '#fecaca' })];
const VREAU = [celula('v1', 'Ce mănâncă?', 1, 0), celula('v2', 'Unde stă iarna?', 1, 1), celula('v3', 'Când caută hrană?', 1, 2), celula('v4', 'Câți țepi are?', 1, 3)];
const A1 = celula('a1', 'Insecte, râme, melci.', 2, 0);
const A2 = celula('a2', 'Hibernează în frunze.', 2, 1);
const A3 = celula('a3', 'Noaptea.', 2, 2);
const A4 = celula('a4', 'Câteva mii. 📚', 2, 3, { bg: '#e9d5ff' });
const A5 = celula('a5', 'Laptele îi face rău.', 0, 3, { bg: '#bbf7d0' }); // corectura, sub ideea tăiată
const TEXT = [
  { k: 'titlu', w: 'Ariciul', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ariciul este un mamifer mic, cu spatele acoperit de țepi.'],
    ['r1', 'Când se sperie, se strânge ghem și devine o minge cu țepi.'],
    ['r2', 'Ziua doarme, iar noaptea pleacă după hrană.'],
    ['r3', 'Mănâncă insecte, râme și melci, așa că ajută grădinarii.'],
    ['r4', 'Iarna hibernează: doarme adânc într-un cuib de frunze.'],
    ['r5', 'Laptele îi face rău. Dacă vrei să-l ajuți, pune-i un bol cu apă.'],
  ], 90, { m: 16 }, 50),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const ALBINE = [
  { k: 'titlu', w: 'Albinele', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['b0', 'Albinele trăiesc în stup, în familii foarte mari.'],
    ['b1', 'Fiecare familie are o singură regină, care depune ouăle.'],
    ['b2', 'Albinele lucrătoare adună nectar și polen din flori.'],
    ['b3', 'Din nectar, ele fac mierea.'],
    ['b4', 'Când găsește flori, o albină dansează în stup și le arată celorlalte drumul.'],
  ], 95, { m: 16 }, 56),
];
const luminaA = (chei) => cu(ALBINE, chei, { lumina: true, bg: '#fde68a' });
const TABEL_ALBINE = [
  ...CAP,
  celula('ab1', 'Fac miere.', 0, 0), celula('ab2', 'Au ac.', 0, 1),
  celula('av1', 'Ce face regina?', 1, 0), celula('av2', 'Cum găsesc florile?', 1, 1),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm o metodă care ne ajută să citim ca niște exploratori: Știu, vreau să știu, am învățat.' },
  { c: 'C', poza: 'gandeste', t: 'Ca niște exploratori? Ce explorăm într-un text?' },
  { c: 'B', poza: 'arata', t: 'Explorăm informațiile! Citim cu un scop: știm dinainte ce căutăm. Metoda are un tabel cu trei coloane, iar fiecare coloană se completează la momentul ei.', s: { obiecte: [...CAP, ...MOMENTE] } },
  { c: 'B', q: { text: 'Când completăm coloana Am învățat?', rostit: null, var: ['după lectură', 'înainte de lectură', 'înainte să alegem textul'], corect: 'după lectură', bine: 'Bravo! Abia după ce am citit putem spune ce am învățat. Știu și Vreau să știu se scriu înainte.', rau: 'Ca să știm ce am învățat, trebuie întâi să citim. Coloana Am învățat se completează după lectură.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas: ne uităm la titlu și la imagine. Textul nostru se numește Ariciul. Ce știi deja despre arici? Tot ce îți amintești scriem în coloana Știu.', s: { obiecte: [{ k: 'ar', e: '🦔', m: 120, x: 312, y: 150 }, { k: 'tt', w: 'Ariciul', box: true, bg: '#fde68a', m: 30, x: 312, y: 290 }] } },
  { c: 'C', poza: 'bucuros', t: 'Știu că ariciul are țepi și că se face ghem!', s: { obiecte: [...CAP, ...STIU.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine. Un coleg crede că ariciul bea lapte, dar nu e convins. Ce nu știm sigur scriem cu semnul întrebării. După lectură vom verifica.', s: { obiecte: [...CAP, ...STIU] } },
  { c: 'B', poza: 'arata', t: 'În coloana a doua scriem întrebări. Ne ajută cuvintele întrebătoare: ce, unde, când, cum, câți. Fiecare întrebare devine un scop al lecturii.', s: { obiecte: [...CAP, ...STIU, ...VREAU] } },
  { c: 'B', q: { text: 'Ce putem scrie în coloana Vreau să știu?', rostit: null, var: ['Cât trăiește ariciul?', 'Ariciul are țepi.', 'Textul a fost frumos.'], corect: 'Cât trăiește ariciul?', bine: 'Corect! În coloana a doua scriem întrebări, cu semnul întrebării la sfârșit.', rau: 'Coloana Vreau să știu are întrebări. Cât trăiește ariciul este o întrebare la care căutăm răspuns.' } },
  { c: 'B', poza: 'arata', t: 'Acum citim, cu creionul în mână. Ariciul este un mamifer mic, cu spatele acoperit de țepi. Când se sperie, se strânge ghem și devine o minge cu țepi. Ziua doarme, iar noaptea pleacă după hrană.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Mănâncă insecte, râme și melci, așa că ajută grădinarii. Iarna hibernează: doarme adânc într-un cuib de frunze. Laptele îi face rău. Dacă vrei să-l ajuți, pune-i un bol cu apă.', s: { obiecte: lumina(['r3', 'r4', 'r5']) } },
  { c: 'B', q: { text: 'Prima noastră întrebare: Ce mănâncă ariciul?', rostit: null, var: ['insecte, râme, melci', 'mere și pere', 'iarbă și frunze'], corect: 'insecte, râme, melci', bine: 'Bravo! Subliniem rândul acesta: el răspunde la întrebarea noastră.', rau: 'Al patrulea rând spune: Mănâncă insecte, râme și melci. Pe acesta îl subliniem.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', poza: 'arata', t: 'Răspunsurile găsite le trecem în coloana Am învățat. Scriem pe scurt, cu cuvintele noastre, nu copiem tot rândul. Ce mănâncă? Insecte, râme, melci. Când caută hrană? Noaptea.', s: { obiecte: [...CAP, ...STIU, ...VREAU, A1, A3] } },
  { c: 'B', poza: 'arata', t: 'Ne întoarcem și la coloana Știu. Ce s-a confirmat în text bifăm. Ce era greșit tăiem și corectăm, ca să nu rămânem cu o idee greșită.', s: { obiecte: [...CAP, ...STIU_VERIF, ...VREAU, A1, A3] } },
  { c: 'B', q: { text: 'Colegul se întreba: Bea ariciul lapte? Ce am aflat?', rostit: null, var: ['nu, laptele îi face rău', 'da, îi place mult', 'textul nu spune'], corect: 'nu, laptele îi face rău', bine: 'Perfect! Textul ne-a ajutat să corectăm o idee greșită. Ariciului îi dăm apă, nu lapte.', rau: 'Ultimul rând spune: Laptele îi face rău. Deci ideea colegului era greșită, iar noi o corectăm.' }, s: { obiecte: [...CAP, ...STIU_VERIF, ...VREAU, A1, A3, A5] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completezi tu, iar eu te ajut. A rămas întrebarea: Unde stă iarna? Caută răspunsul în text și spune-mi ce scrii.', s: { obiecte: [...CAP, ...STIU_VERIF, ...cu(VREAU, 'v2', { lumina: true }), A1, A3, A5] } },
  { c: 'C', poza: 'gandeste', t: 'Am găsit! Scriu în coloana a treia tot rândul: Iarna hibernează, doarme adânc într-un cuib de frunze. Și mai scriu că are țepi.', s: { obiecte: [...CAP, ...STIU_VERIF, ...VREAU, A1, A3, A5, { k: 'gres', w: 'Iarna hibernează: doarme adânc într-un cuib de frunze. Are țepi.', box: true, bg: '#fecaca', m: 15, x: 312, y: 372 }] } },
  { c: 'B', poza: 'arata', t: 'Ai găsit răspunsul corect! Dar scrie-l pe scurt: Hibernează în frunze. Iar că are țepi știai deja: e în coloana Știu. În Am învățat trecem doar lucrurile noi.', s: { obiecte: [...CAP, ...STIU_VERIF, ...VREAU, A1, { ...A2, lumina: true }, A3, A5] } },
  { c: 'B', q: { text: 'Ce trecem în coloana Am învățat?', rostit: null, var: ['doar ce am aflat nou', 'tot ce știam dinainte', 'întrebările noastre'], corect: 'doar ce am aflat nou', bine: 'Corect! Coloana a treia arată cât am crescut prin lectură: lucrurile noi.', rau: 'Ce știam dinainte e deja în coloana Știu, iar întrebările în Vreau să știu. În Am învățat trecem doar ce am aflat nou.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar la întrebarea Câți țepi are? n-am găsit nimic în text.', s: { obiecte: [...CAP, ...STIU_VERIF, ...cu(VREAU, 'v4', { lumina: true }), A1, A2, A3, A5] } },
  { c: 'B', poza: 'bucuros', t: 'Bună observație! Textul nu spune. Atunci căutăm în altă sursă: o enciclopedie, o carte despre animale, la bibliotecă sau întrebăm un adult. Într-o enciclopedie aflăm că ariciul are câteva mii de țepi!', s: { obiecte: [...CAP, ...STIU_VERIF, ...VREAU, A1, A2, A3, { ...A4, lumina: true }, A5] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: ghicim răspunsul. Dacă textul nu spune, nu inventăm. Un răspuns inventat poate fi greșit și ne încurcă.', s: { obiecte: [{ k: 'cp', e: '🤔', m: 110, x: 312, y: 150 }, { k: 'cpt', w: 'Textul nu spune? Căutăm, nu ghicim!', box: true, bg: '#fde68a', m: 24, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Textul nu spune cât trăiește ariciul. Ce facem?', rostit: null, var: ['căutăm în altă sursă', 'scriem un număr oarecare', 'ștergem întrebarea'], corect: 'căutăm în altă sursă', bine: 'Bravo! O enciclopedie sau un adult care știe ne dau răspunsul adevărat.', rau: 'Nu ghicim și nu renunțăm. Căutăm în altă sursă: o enciclopedie, biblioteca sau un adult.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întrebarea cu da sau nu. La întrebarea Ariciul mănâncă? răspunsul e doar da. Dar Ce mănâncă ariciul? ne aduce mult mai multe informații.', s: { obiecte: [{ k: 'cp', w: 'Ariciul mănâncă?', box: true, bg: '#fecaca', m: 24, x: 312, y: 130, tai: true }, { k: 'cpt', w: 'Ce mănâncă ariciul?', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care întrebare ne aduce mai multe informații?', rostit: null, var: ['Cum se apără ariciul?', 'Ariciul are țepi?', 'Ariciul doarme?'], corect: 'Cum se apără ariciul?', bine: 'Corect! La o întrebare cu cum, răspunsul ne explică ceva. Celelalte primesc doar da sau nu.', rau: 'La întrebările Are țepi? sau Doarme? răspundem doar cu da sau nu. Cum se apără ariciul? cere o explicație.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: trecem o părere în coloana Am învățat. Ariciul e cel mai drăguț animal este o părere, nu o informație din text. Acolo scriem doar fapte aflate din text.', s: { obiecte: [{ k: 'cp', w: 'Ariciul mănâncă melci.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 130, l: 'informație' }, { k: 'cpt', w: 'Ariciul e cel mai drăguț animal.', box: true, bg: '#fecaca', m: 22, x: 312, y: 250, l: 'părere' }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum folosești metoda pe un text nou, despre albine. Înainte de lectură: ce știi și ce vrei să afli?', s: { obiecte: [{ k: 'cp', e: '🐝', m: 120, x: 312, y: 150 }, { k: 'cpt', w: 'Albinele', box: true, bg: '#fde68a', m: 30, x: 312, y: 290 }] } },
  { c: 'C', poza: 'bucuros', t: 'Știu că albinele fac miere și că au ac. Vreau să știu ce face regina și cum găsesc florile.', s: { obiecte: TABEL_ALBINE } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acum citim. Albinele trăiesc în stup, în familii foarte mari. Fiecare familie are o singură regină, care depune ouăle. Albinele lucrătoare adună nectar și polen din flori. Din nectar, ele fac mierea. Când găsește flori, o albină dansează în stup și le arată celorlalte drumul.', s: { obiecte: ALBINE } },
  { c: 'B', q: { text: 'Ce face regina stupului?', rostit: null, var: ['depune ouăle', 'adună polen', 'păzește intrarea'], corect: 'depune ouăle', bine: 'Bravo! Al doilea rând răspunde la prima ta întrebare.', rau: 'Al doilea rând spune: o singură regină, care depune ouăle. Polenul îl adună albinele lucrătoare.' }, s: { obiecte: luminaA('b1') } },
  { c: 'B', q: { text: 'Cum le arată o albină celorlalte drumul spre flori?', rostit: null, var: ['dansează în stup', 'lasă semne pe drum', 'bâzâie foarte tare'], corect: 'dansează în stup', bine: 'Corect! Pare greu de crezut, dar albinele chiar dansează ca să arate drumul. Asta trecem în Am învățat.', rau: 'Ultimul rând spune: o albină dansează în stup și le arată celorlalte drumul.' }, s: { obiecte: luminaA('b4') } },
  { c: 'C', poza: 'gandeste', t: 'Acum mă întreb altceva: cât de departe zboară o albină după flori? Asta caut la bibliotecă!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Vezi? Metoda nu se termină niciodată. Din ce am învățat apar întrebări noi, iar noi căutăm mai departe.', s: { obiecte: [...TABEL_ALBINE, celula('aa1', 'Regina depune ouă.', 2, 0), celula('aa2', 'Prin dans.', 2, 1), celula('av3', 'Cât de departe zboară?', 1, 2, { lumina: true })] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum folosim metoda Știu, vreau să știu, am învățat.', s: { obiecte: [], card: { titlu: '⭐ Știu, vreau să știu, am învățat', randuri: ['Înainte de lectură: scriem ce știm și ce vrem să aflăm.', 'Întrebările încep cu ce, unde, când, cum, câți.', 'În timpul lecturii: căutăm și subliniem răspunsurile.', 'După lectură: scriem pe scurt doar ce e nou și corectăm ce era greșit.', 'Fără răspuns în text? Căutăm în altă sursă, nu ghicim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Știu: ce știm dinainte. Vreau să știu: întrebările. Am învățat: ce am aflat nou din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce coloană scrii ce știi dinainte?', null, 'Știu', ['Vreau să știu', 'Am învățat']),
    b('În ce coloană scrii întrebările tale?', null, 'Vreau să știu', ['Știu', 'Am învățat']),
    b('Când completăm coloana Am învățat?', null, 'după lectură', ['înainte de lectură', 'niciodată']),
    // mediu
    e('Ce faci în timpul lecturii?', null, 'subliniez răspunsurile', ['sar peste rânduri', 'ghicesc răspunsurile'], 'Citim cu creionul în mână și căutăm răspunsuri la întrebările noastre.'),
    e('O idee din coloana Știu s-a dovedit greșită. Ce faci?', null, 'o tai și o corectez', ['o las așa', 'o mut la întrebări'], 'Textul ne ajută să ne corectăm ideile greșite.'),
    e('Care întrebare aduce mai multe informații?', null, 'Unde își face cuibul?', ['Are cuib?', 'Doarme noaptea?'], 'Întrebările cu da sau nu aduc puține informații.'),
    // de gândire
    e('Rândul: „Iarna hibernează: doarme adânc într-un cuib de frunze.” Ce scrii pe scurt în Am învățat?', 'Rândul din text este: Iarna hibernează, doarme adânc într-un cuib de frunze. Ce scrii pe scurt în coloana Am învățat?', 'Hibernează în frunze.', ['Are țepi.', 'Ariciul e drăguț.'], 'Scriem pe scurt, cu cuvintele noastre, doar informația din rând.'),
    e('Care propoziție NU este o informație, ci o părere?', 'Care propoziție nu este o informație, ci o părere?', 'Ariciul e cel mai drăguț.', ['Ariciul mănâncă melci.', 'Ariciul hibernează.'], 'O părere spune ce credem noi, nu ce aflăm din text.'),
  ];
}
