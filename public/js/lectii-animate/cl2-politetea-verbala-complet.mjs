// Comunicare în limba română, clasa a II-a (varianta Completă): cuvintele politeții, pe larg – ce este politețea (când,
// cui, cum vorbim); salutul după momentul zilei, salutul colegilor și al adulților, cine salută primul, răspunsul la salut;
// rugămintea și porunca, cererea permisiunii (îmi permiteți, pot să…?), mulțumirea și răspunsul (cu plăcere), scuzele și
// răspunsul (nu-i nimic), refuzul politicos și tonul calm; forma de politețe dumneavoastră și cuvintele care se schimbă
// cu ea (aveți, vă rog, vă mulțumesc), capcana amestecului (dumneavoastră ai), formulele de adresare (doamnă, domnule);
// respectăm părerea celuilalt: ascultăm până la capăt, nu întrerupem, nu jignim; aplicăm: un dialog la bibliotecă.
// Varianta De bază: cl2-politetea-verbala. Dialoguri originale. Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-politetea-verbala-complet', baza: 'cl2-politetea-verbala', titlu: 'Cuvintele politeții: salutul, cererea, respectul', icon: '🎩', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-politetea-verbala'] };
export const CAPITOLE = ['Pornim', 'Salutul', 'Cerem și mulțumim', 'Tu sau dumneavoastră', 'Respectăm părerea', 'Regula'];

const scena = (e, w, m = 24) => [{ k: 'em', e, x: 312, y: 120, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const doua = (rau, bine, e) => [
  { k: 'em', e, x: 312, y: 60, m: 70 },
  { k: 'r1', w: rau, box: true, tai: true, m: 26, x: 312, y: 180 },
  { k: 'r2', w: bine, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 290 },
];
const CUM = randCuv([['q1', 'Când?'], ['q2', 'Cui?'], ['q3', 'Cum?']], 150, { m: 36, bg: '#fde68a' });
const ZIUA = rand([['z1', '🌅', 'Bună dimineața!'], ['z2', '☀️', 'Bună ziua!'], ['z3', '🌆', 'Bună seara!'], ['z4', '🌙', 'Noapte bună!']], 170, { m: 80 });
const CUI = [
  { k: 'h1', w: 'PRIETENILOR', box: true, bg: '#bfdbfe', m: 22, x: 170, y: 60 },
  { k: 'h2', w: 'ADULȚILOR', box: true, bg: '#fde68a', m: 22, x: 454, y: 60 },
  ...coloanaCuv([['a1', 'Salut! Bună!'], ['a2', 'Pa! Pe mâine!']], 160, { m: 24 }, 90, 170),
  ...coloanaCuv([['b1', 'Bună ziua!'], ['b2', 'La revedere!']], 160, { m: 24 }, 90, 454),
];
const MULT = [
  ...randCuv([['m1', 'Mulțumesc frumos!'], ['m2', 'Cu plăcere!']], 110, { m: 24, bg: '#bbf7d0' }),
  ...randCuv([['s1', 'Îmi pare rău!'], ['s2', 'Nu-i nimic!']], 250, { m: 24, bg: '#fde68a' }),
];
const TU_DV = [
  { k: 'tu', w: 'TU', box: true, bg: '#bfdbfe', m: 30, x: 208, y: 50 },
  { k: 'dv', w: 'DUMNEAVOASTRĂ', box: true, bg: '#fde68a', m: 22, x: 416, y: 50 },
  { k: 'tue', e: '🧒👨‍👩‍👧', x: 208, y: 130, m: 60 },
  { k: 'dve', e: '👩‍🏫👩‍⚕️', x: 416, y: 130, m: 60 },
  ...randCuv([['t1', 'Tu ai.'], ['d1', 'Dumneavoastră aveți.']], 220, { m: 21 }),
  ...randCuv([['t2', 'Te rog.'], ['d2', 'Vă rog.']], 285, { m: 21 }),
  ...randCuv([['t3', 'Îți mulțumesc.'], ['d3', 'Vă mulțumesc.']], 350, { m: 21 }),
];
const BIBLIO = coloanaCuv([
  ['b1', '— Bună ziua! Îmi puteți împrumuta o carte cu dinozauri, vă rog?'],
  ['b2', '— Sigur, poftim! O aduci înapoi peste două săptămâni.'],
  ['b3', '— Vă mulțumesc frumos! La revedere!'],
  ['b4', '— Cu plăcere! La revedere!'],
], 90, { m: 17 }, 70).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cuvintele politeții. Le folosim când salutăm, când cerem ceva, când mulțumim și când nu suntem de acord.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja cuvintele fermecate: te rog, mulțumesc, scuze. Mai am ce învăța?' },
  { c: 'B', poza: 'arata', t: 'Da! Politețea înseamnă să ne purtăm frumos cu ceilalți, și în fapte, și în vorbe. Contează când spunem cuvintele, cui le spunem și cum le spunem.', s: { obiecte: CUM } },

  // Salutul
  { cap: 1, c: 'B', poza: 'arata', t: 'Salutul se alege după momentul zilei. Dimineața spunem Bună dimineața, ziua Bună ziua, iar seara Bună seara. Noapte bună spunem doar la culcare sau când plecăm seara târziu.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Intri la prânz în magazinul de lângă bloc. Cum saluți?', var: ['Bună ziua!', 'Bună seara!', 'Noapte bună!'], corect: 'Bună ziua!', bine: 'Bravo! La prânz este ziuă, deci spunem Bună ziua.', rau: 'La prânz este ziuă. Spunem Bună ziua. Bună seara e pentru seară.' }, s: { obiecte: cu(ZIUA, 'z2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prietenilor și colegilor le putem spune Salut! sau Bună! Adulților le spunem Bună ziua! La plecare, prietenilor le spunem Pa!, iar adulților La revedere!', s: { obiecte: CUI } },
  { c: 'B', poza: 'arata', t: 'Cine salută primul? Cel care intră într-o încăpere îi salută pe cei dinăuntru. Iar un copil salută primul un adult, de exemplu pe vecina de pe scară.', s: { obiecte: scena('🚪👋', 'Cel care intră salută primul.') } },
  { c: 'B', q: { text: 'Intri în biblioteca școlii. Cine salută primul?', var: ['eu, care intru', 'bibliotecara', 'nimeni'], corect: 'eu, care intru', bine: 'Corect! Cel care intră salută primul: Bună ziua!', rau: 'Cel care intră îi salută pe cei dinăuntru. Deci tu saluți primul.' } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă cineva mă salută pe mine, îi răspund la fel: Bună ziua!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La un salut răspundem mereu. Ne uităm la persoana care ne salută și zâmbim. Să nu răspunzi la salut este o mare nepolitețe.' },

  // Cerem și mulțumim
  { cap: 2, c: 'B', poza: 'arata', t: 'Când cerem ceva, facem o rugăminte, nu o poruncă. Porunca sună așa: Dă-mi creionul! Rugămintea sună așa: Îmi dai, te rog, creionul?', s: { obiecte: doua('Dă-mi creionul!', 'Îmi dai, te rog, creionul?', '✏️') } },
  { c: 'B', poza: 'arata', t: 'Când vrem voie pentru ceva, cerem permisiunea. Spunem: Îmi permiteți să ies puțin? sau Pot să iau o carte, vă rog? Apoi așteptăm răspunsul.', s: { obiecte: scena('🙋', 'Îmi permiteți să ies, vă rog?') } },
  { c: 'B', q: { text: 'Vrei să deschizi geamul în clasă. Ce o întrebi pe doamna învățătoare?', var: ['Pot să deschid geamul?', 'Deschid geamul!', 'Fac ce vreau.'], corect: 'Pot să deschid geamul?', bine: 'Bravo! Ai cerut permisiunea. Întrebăm și așteptăm răspunsul.', rau: 'Cerem permisiunea cu o întrebare: Pot să deschid geamul, vă rog?' } },
  { c: 'B', poza: 'arata', t: 'După ce primim ajutor, mulțumim: Mulțumesc frumos! Iar când ne mulțumește cineva pe noi, răspundem: Cu plăcere! Când greșim, spunem: Îmi pare rău! Celălalt răspunde: Nu-i nimic!', s: { obiecte: MULT } },
  { c: 'B', q: { text: 'Colegul îți spune: Mulțumesc că m-ai ajutat! Ce răspunzi?', var: ['Cu plăcere!', 'Îmi pare rău!', 'Bună seara!'], corect: 'Cu plăcere!', bine: 'Perfect! La mulțumire răspundem cu Cu plăcere.', rau: 'Când cineva ne mulțumește, răspundem: Cu plăcere!' }, s: { obiecte: cu(MULT, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și un refuz poate fi politicos. Mulțumim, spunem de ce nu putem și propunem altceva: Mulțumesc, dar acum nu pot. Îmi fac temele. Poate mâine?', s: { obiecte: scena('🙅', 'Mulțumesc, dar acum nu pot. Poate mâine?', 22) } },
  { c: 'B', poza: 'arata', t: 'Atenție la ton! Cuvântul te rog, spus răstit, nu mai sună politicos. Vorbim calm, privim persoana și nu strigăm.', s: { obiecte: scena('🙂', 'Vorbim calm, fără să strigăm.') } },

  // Tu sau dumneavoastră
  { cap: 3, c: 'B', poza: 'arata', t: 'Colegilor, prietenilor și familiei le spunem tu. Doamnei învățătoare, medicului, vânzătoarei și adulților pe care nu îi cunoaștem bine le spunem dumneavoastră. Aceasta este forma de politețe.', s: { obiecte: TU_DV } },
  { c: 'B', poza: 'arata', t: 'Cu dumneavoastră se schimbă și cuvintele din jur. Tu ai, dar dumneavoastră aveți. Te rog devine vă rog. Îți mulțumesc devine vă mulțumesc.', s: { obiecte: cu(TU_DV, ['d1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['Dumneavoastră aveți dreptate.', 'Dumneavoastră ai dreptate.'], corect: 'Dumneavoastră aveți dreptate.', bine: 'Bravo! Dumneavoastră merge cu aveți. Nu amestecăm formele.', rau: 'Aceasta e o capcană: dumneavoastră merge cu aveți, nu cu ai.' } },
  { c: 'B', poza: 'arata', t: 'Unui adult ne adresăm cu doamnă sau domnule: Doamnă învățătoare, Domnule doctor. Nu îi strigăm de departe și nu îi spunem măi.', s: { obiecte: scena('👩‍🏫👨‍⚕️', 'Doamnă învățătoare, vă rog…') } },
  { c: 'B', q: { text: 'Cum începi când vorbești cu medicul?', var: ['Doamnă doctor', 'Măi, doctore', 'Hei, tu'], corect: 'Doamnă doctor', bine: 'Corect! Doamnă doctor, apoi spunem ce ne doare.', rau: 'Adulților ne adresăm cu doamnă sau domnule: Doamnă doctor.' }, s: { obiecte: [{ k: 'em', e: '👩‍⚕️', x: 312, y: 160, m: 130 }] } },

  // Respectăm părerea
  { cap: 4, c: 'B', poza: 'arata', t: 'Politețea înseamnă și să respectăm părerea celuilalt. Îl ascultăm până la capăt și nu îl întrerupem. Dacă vrem să spunem ceva, așteptăm să termine.', s: { obiecte: scena('👂', 'Ascult până la capăt.') } },
  { c: 'B', poza: 'arata', t: 'Când nu suntem de acord, spunem calm: Înțeleg ce spui, dar eu cred altfel, pentru că… Iar când celălalt are dreptate, o recunoaștem: Ai dreptate! Nu m-am gândit la asta.', s: { obiecte: randCuv([['p1', 'Eu cred altfel, pentru că…'], ['p2', 'Ai dreptate!']], 200, { m: 22, bg: '#e0f2fe' }) } },
  { c: 'B', poza: 'arata', t: 'Capcana este să râdem de părerea altuia sau să spunem: Vorbești prostii! Așa jignim. Putem să nu fim de acord, dar fără cuvinte urâte.', s: { obiecte: doua('Vorbești prostii!', 'Eu cred altfel, pentru că…', '💬') } },
  { c: 'B', q: { text: 'Colega spune că iarna e cel mai frumos anotimp. Ție îți place vara. Ce spui?', var: ['Înțeleg. Eu prefer vara.', 'Vorbești prostii!', 'Iarna e urâtă, gata!'], corect: 'Înțeleg. Eu prefer vara.', bine: 'Bravo! Ai respectat părerea ei și ai spus-o liniștit pe a ta.', rau: 'Respectăm părerea celuilalt: Înțeleg. Eu prefer vara, pentru că…' }, s: { obiecte: [{ k: 'em', e: '❄️☀️', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă un dialog la bibliotecă. Ana: Bună ziua! Îmi puteți împrumuta o carte cu dinozauri, vă rog? Bibliotecara: Sigur, poftim! Ana: Vă mulțumesc frumos! La revedere!', s: { obiecte: BIBLIO } },
  { c: 'B', q: { text: 'Ce cuvinte ale politeții a folosit Ana?', var: ['vă rog, vă mulțumesc', 'dă-mi, gata', 'măi, pa'], corect: 'vă rog, vă mulțumesc', bine: 'Corect! Ana a salutat, a cerut cu vă rog, a mulțumit și a spus La revedere.', rau: 'Ana a spus Bună ziua, vă rog, vă mulțumesc și La revedere. Toate sunt cuvinte ale politeții.' }, s: { obiecte: cu(BIBLIO, ['b1', 'b3'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cuvintele politeții.', s: { obiecte: [], card: { titlu: '⭐ Cuvintele politeții', randuri: ['Salutul după momentul zilei; cel care intră salută primul.', 'Cerem cu te rog sau vă rog; mulțumim; ne cerem scuze.', 'Adulților: dumneavoastră, aveți, vă rog, vă mulțumesc.', 'Refuzăm politicos: Mulțumesc, dar acum nu pot.', 'Ascultăm până la capăt: Înțeleg. Eu cred altfel.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem salutul după moment, cerem cu te rog, vorbim cu dumneavoastră adulților și respectăm părerea celuilalt.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce spui seara când intri la o vecină?', null, 'Bună seara!', ['Noapte bună!', 'Bună dimineața!'], 'Când ajungem seara, spunem Bună seara. Noapte bună e la plecare sau la culcare.'),
    b('Ce răspunzi când cineva îți mulțumește?', null, 'Cu plăcere!', ['Îmi pare rău!', 'Pa!'], 'La mulțumire răspundem: Cu plăcere!'),
    b('Cum o întrebi pe doamna învățătoare cum se simte?', null, 'Ce faceți?', ['Ce faci, măi?', 'Ce mai zici?'], 'Adulților le vorbim cu dumneavoastră: Ce faceți?'),
    // mediu
    e('Cine salută primul?', null, 'cel care intră', ['cel care stă', 'nimeni'], 'Cel care intră îi salută pe cei dinăuntru, iar copilul salută primul un adult.'),
    e('Care este o rugăminte?', null, 'Îmi dai, te rog, cartea?', ['Dă-mi cartea!', 'Cartea, acum!'], 'Rugămintea are te rog și este o întrebare, nu o poruncă.'),
    e('Tu ai. Dumneavoastră…?', 'Tu ai. Dumneavoastră?', 'aveți', ['ai', 'are'], 'Dumneavoastră merge cu aveți.'),
    // de gândire
    e('Un coleg te cheamă la joacă, dar ai teme. Ce spui?', null, 'Mulțumesc, dar acum nu pot.', ['Lasă-mă!', 'Nu vreau cu tine!'], 'Refuzăm politicos: mulțumim și spunem de ce nu putem.'),
    e('Colegul are altă părere decât tine. Ce faci?', null, 'îl ascult până la capăt', ['îl întrerup', 'râd de el'], 'Ascultăm până la capăt, apoi spunem: Înțeleg. Eu cred altfel, pentru că…'),
  ];
}
