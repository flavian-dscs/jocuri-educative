// Joc și mișcare, clasa a IV-a (varianta Completă): organizăm singuri un joc – responsabilitățile organizatorilor
// (terenul, materialele, echipele, arbitrul și timpul); alegerea jocului după spațiu, număr de copii și materiale;
// delimitarea terenului (jaloane, cretă, linii trasate) și zona de siguranță; amplasarea materialelor; echipe egale și
// amestecate (numărare, bilețele colorate), tragerea la sorți (banul, bețișorul scurt, Piatră, foarfecă, hârtie);
// explicarea regulilor (scurt, cu demonstrație, cu întrebări) și semnalele de start și de oprire; regulile simplificate
// și adaptate (efective diferite), revanșa; Uliul și porumbeii (terenul) și Păsărelele intră-n cuib, fără eliminare –
// variante de clasă; capcane (terenul lângă zid, materialele în teren, echipele dezechilibrate, regulile explicate pe
// jumătate sau schimbate în joc, materialele lăsate pe jos); aplicăm: jaloanele, echipele și cuiburile necesare
// (calcul) și un joc organizat în pauză sau la o aniversare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-organizam-un-joc-complet', baza: 'cl4-joc-organizam-un-joc', titlu: 'Organizăm singuri un joc: terenul, materialele, echipele, tragerea la sorți', icon: '📋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-organizam-un-joc'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['tr', '📐', 'terenul'], ['mat', '⚽', 'materialele'], ['ech', '🧑‍🤝‍🧑', 'echipele'], ['so', '🪙', 'tragerea la sorți']], 170, { m: 80 });
const ECHIPA_ORG = coloanaCuv([['r1', '📐 responsabilul cu terenul'], ['r2', '⚽ responsabilul cu materialele'], ['r3', '🧑‍🤝‍🧑 responsabilul cu echipele'], ['r4', '⏱️ arbitrul și cronometrorul']], 80, { m: 23, bg: '#bbf7d0' }, 66);
const ALEGERE = rand([['s', '📏', 'cât spațiu avem?'], ['n', '🔢', 'câți copii suntem?'], ['m', '🧺', 'ce materiale avem?']], 170, { m: 80 });
const TEREN = [
  ...[[110, 90], [514, 90], [110, 290], [514, 290], [312, 90], [312, 290]].map(([x, y], i) => ({ k: `j${i}`, e: '🔺', m: 40, x, y })),
  et('t', 'terenul, marcat cu jaloane', 312, 190, '#fde68a', 22),
  ob('zid', '🧱', 'zidul: la distanță', 590, 190, 40),
];
const MATERIALE = [
  ob('cos', '🧺', 'mingile în coș', 110, 300, 60),
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '⭕', m: 50, x: 250 + i * 110, y: 170 })),
  et('t', 'ce nu folosim: la margine', 312, 60, '#bbf7d0', 22),
];
const SORTI = rand([['ban', '🪙', 'banul'], ['bet', '🥢', 'bețișorul scurt'], ['pfh', '✊', 'Piatră, foarfecă, hârtie']], 170, { m: 80 });
const EXPLIC = coloanaCuv([['x1', '1. Numele jocului și scopul'], ['x2', '2. Regulile, pe scurt'], ['x3', '3. O demonstrație'], ['x4', '4. Aveți întrebări?'], ['x5', '5. Semnalul de start și de oprire']], 70, { m: 22, bg: '#bfdbfe' }, 58);
const ULIUL = [
  et('c1', 'CASA', 70, 190, '#bbf7d0', 22), et('c2', 'CASA', 554, 190, '#bbf7d0', 22),
  { k: 'l1', w: '┃', c: '#f59e0b', m: 220, x: 130, y: 190 }, { k: 'l2', w: '┃', c: '#f59e0b', m: 220, x: 494, y: 190 },
  ob('uliu', '🦅', 'uliul', 312, 190, 70),
  ...[0, 1, 2].map((i) => ({ k: `p${i}`, e: '🕊️', m: 36, x: 70, y: 100 + i * 90 })),
];
const CUIB = [
  ...[[150, 120], [312, 100], [474, 120], [200, 270], [424, 270]].map(([x, y], i) => ({ k: `c${i}`, e: '⭕', m: 70, x, y })),
  ...[[100, 200], [260, 190], [380, 200], [540, 220], [312, 320]].map(([x, y], i) => ({ k: `p${i}`, e: '🐦', m: 36, x, y })),
];
const GRESELI = coloanaCuv([['g1', '❌ terenul lângă zid sau stradă'], ['g2', '❌ mingile împrăștiate în teren'], ['g3', '❌ echipe dezechilibrate'], ['g4', '❌ reguli explicate pe jumătate'], ['g5', '❌ reguli schimbate în timpul jocului'], ['g6', '❌ materialele lăsate pe jos']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În clasa a patra sunteți destul de mari ca să organizați singuri un joc. Azi învățăm pe larg cum pregătim terenul, materialele, echipele și tragerea la sorți și cum explicăm regulile.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu multe jocuri, dar când le propun în pauză, ne certăm mereu cine începe și cine e în ce echipă.' },
  { c: 'B', poza: 'arata', t: 'Exact pentru asta învățăm organizarea. Treaba se împarte: un responsabil cu terenul, unul cu materialele, unul cu echipele, plus un arbitru care ține și timpul. Responsabilitățile se schimbă de la o oră la alta.', s: { obiecte: ECHIPA_ORG } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas: alegem jocul potrivit. Ne întrebăm cât spațiu avem, câți copii suntem și ce materiale avem. Un joc cu multă alergare nu se potrivește pe un hol îngust.', s: { obiecte: ALEGERE } },
  { c: 'B', q: { text: 'Sunteți doar șase copii, într-o curte mică. Ce faceți?', var: ['alegem un joc potrivit și micșorăm terenul', 'jucăm pe un teren uriaș', 'renunțăm la joc'], corect: 'alegem un joc potrivit și micșorăm terenul', bine: 'Corect! Jocul se potrivește după spațiu și după numărul de copii.', rau: 'Nu renunțăm. Alegem un joc potrivit și adaptăm terenul la câți suntem.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: delimităm terenul cu jaloane, cu creta pe asfalt sau folosim liniile deja trasate. Lăsăm o zonă de siguranță de câțiva pași până la ziduri, bănci și stâlpi. Și jucăm departe de stradă.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: așezăm materialele înainte de start. Mingile stau în coș, cercurile pe jos, la locul lor. Tot ce nu folosim punem la marginea terenului, nu în calea celor care aleargă.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'De ce lăsăm o zonă liberă până la zid?', var: ['ca nimeni să nu se lovească de zid', 'ca să aibă loc spectatorii', 'ca să arate frumos'], corect: 'ca nimeni să nu se lovească de zid', bine: 'Corect! Cine aleargă are nevoie de loc să se oprească.', rau: 'Copiii care aleargă au nevoie de spațiu să se oprească. Zona liberă îi ferește de zid.' }, s: { obiecte: cu(TEREN, 'zid', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea pas: formăm echipele, egale ca număr și amestecate. Ne numărăm unu, doi, sau tragem bilețele colorate dintr-un săculeț. Dacă rămâne un copil în plus, el poate fi arbitru sau intră prin rotație.', s: { obiecte: [ob('sac', '👝', 'bilețele colorate', 312, 150, 100), et('a', 'albastru', 200, 280, '#bfdbfe', 22), et('r', 'roșu', 424, 280, '#fecaca', 22)] } },
  { c: 'B', poza: 'arata', t: 'Al cincilea pas: tragem la sorți cine începe sau cine alege terenul. Dăm cu banul, tragem bețișorul scurt sau jucăm Piatră, foarfecă, hârtie. Rezultatul îl acceptăm toți, fără supărare.', s: { obiecte: SORTI } },
  { c: 'B', poza: 'arata', t: 'La urmă explicăm regulile: numele jocului și scopul lui, regulile pe scurt, o demonstrație, apoi întrebăm: Aveți întrebări? Stabilim și semnalele de start și de oprire.', s: { obiecte: EXPLIC } },
  { c: 'B', poza: 'arata', t: 'Semnalele le alegem simple: un fluier scurt pentru start, un fluier lung pentru oprire. Când se aude oprirea, toată lumea stă pe loc, chiar dacă jocul era în toi.' },
  { c: 'B', q: { text: 'Ce faci după ce ai explicat regulile?', var: ['întreb dacă sunt întrebări', 'pornesc imediat, fără să întreb', 'schimb regulile'], corect: 'întreb dacă sunt întrebări', bine: 'Bravo! Așa te asiguri că toți au înțeles.', rau: 'Dacă cineva n-a înțeles, jocul se strică. Întrebăm: Aveți întrebări?' }, s: { obiecte: cu(EXPLIC, 'x4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Să organizăm Uliul și porumbeii. Responsabilul cu terenul trasează două linii, la capete: casele porumbeilor. Între ele e câmpul, iar uliul stă la mijloc. Responsabilul cu echipele numără porumbeii și alege uliul prin tragere la sorți.', s: { obiecte: ULIUL } },
  { c: 'B', poza: 'arata', t: 'Porumbeii trec dintr-o casă în cealaltă când uliul strigă: Porumbeii, zburați! Porumbelul atins devine ajutor de uliu. Atingem ușor, cu palma, pe umăr sau pe spate, fără să împingem și fără să tragem de haine.', s: { obiecte: cu(ULIUL, 'uliu', { lumina: true }) } },
  { c: 'B', q: { text: 'La Uliul și porumbeii, cum atinge uliul un porumbel?', var: ['ușor, cu palma', 'împingându-l', 'trăgându-l de haine'], corect: 'ușor, cu palma', bine: 'Corect! O atingere ușoară ajunge, nimeni nu cade.', rau: 'Împinsul și trasul de haine pot face pe cineva să cadă. Atingem ușor, cu palma.' } },
  { c: 'B', poza: 'arata', t: 'Acum Păsărelele intră-n cuib, în varianta clasei. Responsabilul cu materialele pune pe jos cercuri, cuiburile, cu loc liber între ele. Păsărelele zboară printre cercuri, cu brațele întinse ca niște aripi.', s: { obiecte: CUIB } },
  { c: 'B', poza: 'arata', t: 'La semnalul În cuib!, fiecare intră într-un cerc. Apoi organizatorul ia un cerc. Nimeni nu iese din joc: păsărelele își împart cuiburile, câte două sau trei într-un cerc. Câștigă toată clasa dacă la final toți încap în cuiburile rămase.', s: { obiecte: cu(CUIB, ['c0', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci aici nu ne întrecem unii cu alții, ci încercăm împreună să încăpem toți!' },
  { c: 'B', poza: 'arata', t: 'Și adaptăm regulile după câți suntem. Cu toată clasa, folosim mai multe cercuri și un teren mare. În pauză, cu șase prieteni, ajung trei cercuri. Echipa care a pierdut la Uliul și porumbeii poate cere revanșa, iar câștigătorii o acordă cu plăcere.' },
  { c: 'B', q: { text: 'Echipa care a pierdut cere revanșa. Ce e frumos să facă cei care au câștigat?', var: ['să o accepte cu plăcere', 'să refuze și să plece', 'să râdă de ei'], corect: 'să o accepte cu plăcere', bine: 'Corect! Revanșa e o nouă șansă pentru toți.', rau: 'Refuzul sau râsul strică prietenia. Revanșa se acordă cu plăcere.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele organizatorului. Prima: alegem terenul lângă zid sau lângă stradă. A doua: lăsăm mingile împrăștiate pe teren, iar cineva calcă pe una și cade.', s: { obiecte: cu(GRESELI, ['g1', 'g2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: echipe dezechilibrate, de exemplu toți cei rapizi într-o echipă. A patra: explicăm regulile pe jumătate și apoi ne certăm în timpul jocului.', s: { obiecte: cu(GRESELI, ['g3', 'g4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Toți cei mai rapizi au ajuns în aceeași echipă. Ce face organizatorul?', var: ['reface echipele, ca să fie echilibrate', 'lasă așa, e noroc', 'le dă și mingea'], corect: 'reface echipele, ca să fie echilibrate', bine: 'Corect! Un joc echilibrat e frumos pentru toți.', rau: 'Un joc dezechilibrat nu e plăcut nici pentru cei care câștigă. Refacem echipele.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: schimbăm regulile în timpul jocului. Dacă o regulă nu merge, o schimbăm doar la pauză, cu acordul tuturor. A șasea: plecăm și lăsăm materialele pe jos. Organizatorul strânge totul la final.', s: { obiecte: cu(GRESELI, ['g5', 'g6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Jocul s-a terminat. Ce fac organizatorii?', var: ['strâng materialele la locul lor', 'pleacă primii', 'lasă totul pentru alții'], corect: 'strâng materialele la locul lor', bine: 'Bravo! Sala în ordine e ultimul pas al organizării.', rau: 'Organizarea nu se termină odată cu jocul. Strângem materialele și le ducem la locul lor.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să socotim ca niște organizatori. Pentru Păsărelele intră-n cuib sunt douăzeci și patru de copii. La final, vrem să încapă câte trei copii într-un cuib.', s: { obiecte: CUIB, creta: ['24 de copii', 'câte 3 într-un cuib'], cretaY: 330 } },
  { c: 'B', q: { text: 'De câte cuiburi avem nevoie la final?', rostit: 'Douăzeci și patru de copii, câte trei într-un cuib. De câte cuiburi avem nevoie la final?', var: [8, 6, 12], corect: 8, bine: 'Corect! Douăzeci și patru împărțit la trei fac opt cuiburi.', rau: 'Împărțim: douăzeci și patru la trei fac opt. Ne trebuie opt cuiburi.' } },
  { c: 'B', q: { text: 'Pentru un teren marcăm 4 colțuri și mijlocul a 2 laturi. Câte jaloane ne trebuie?', rostit: 'Pentru un teren marcăm cele patru colțuri și mijlocul a două laturi. Câte jaloane ne trebuie?', var: [6, 4, 8], corect: 6, bine: 'Corect! Patru jaloane la colțuri și două la mijloc fac șase.', rau: 'Patru jaloane la colțuri și încă două la mijlocul laturilor: patru plus doi fac șase.' }, s: { obiecte: TEREN, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'La aniversarea mea vom fi opt copii. Facem două echipe de câte patru, iar la Păsărelele ne trebuie la final doar trei cuiburi!' },
  { c: 'B', poza: 'arata', t: 'Acum organizează tu un joc, în pauză sau la o aniversare. Alege jocul după spațiu, împarte responsabilitățile cu prietenii, explică regulile pe scurt și nu uita: toată lumea joacă, iar la final strângeți totul.', s: { obiecte: [ob('pauza', '🔔', 'în pauză', 200, 170, 90), ob('ziua', '🎂', 'la o aniversare', 424, 170, 90)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum organizăm singuri un joc reușit.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Organizăm un joc', randuri: ['Împărțim responsabilitățile între organizatori', 'Alegem jocul după spațiu, copii și materiale', 'Terenul marcat, cu zonă de siguranță', 'Echipe egale și amestecate; tragem la sorți', 'Explicăm, demonstrăm, întrebăm; semnale clare', 'Adaptăm regulile, acordăm revanșa, strângem totul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem jocul după spațiu, numărul de copii și materiale. Marcăm terenul departe de ziduri și de stradă, punem materialele nefolosite la margine, formăm echipe egale și amestecate și tragem la sorți. Explicăm regulile, apoi întrebăm dacă sunt întrebări.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Materialele nefolosite le punem...', null, 'la marginea terenului', ['în mijloc', 'pe linia de start']),
    b('🪙 Cine începe jocul hotărâm prin...', 'Cum hotărâm cine începe jocul?', 'tragere la sorți', ['ceartă', 'cine strigă mai tare']),
    b('Revanșa este...', null, 'încă un joc', ['o pedeapsă', 'o ceartă']),
    // mediu
    e('Alegem jocul după...', null, 'spațiu, numărul de copii și materiale', ['culoarea tricourilor', 'ziua săptămânii'], 'Un joc potrivit ține cont de spațiu, de câți copii suntem și de materialele pe care le avem.'),
    e('După ce explicăm regulile, întrebăm...', null, 'Aveți întrebări?', ['Cine e cel mai bun?', 'Cine pleacă?'], 'Așa ne asigurăm că toți au înțeles regulile.'),
    e('O regulă nu merge bine. O schimbăm...', null, 'la pauză, cu acordul tuturor', ['în timpul jocului, cum vrem', 'niciodată'], 'Regulile se schimbă doar la pauză sau înainte de joc, cu acordul tuturor.'),
    // de gândire
    e('27 de copii, 3 echipe egale. Câți copii are o echipă?', 'Douăzeci și șapte de copii se împart în trei echipe egale. Câți copii are o echipă?', 9, [8, 7], 'Douăzeci și șapte împărțit la trei fac nouă.'),
    e('18 copii, câte 2 într-un cuib. Câte cuiburi trebuie?', 'Optsprezece copii, câte doi într-un cuib. Câte cuiburi trebuie?', 9, [6, 16], 'Optsprezece împărțit la doi fac nouă cuiburi.'),
    e('21 de copii, 2 echipe. Ce facem cu copilul în plus?', 'Douăzeci și unu de copii, două echipe. Ce facem cu copilul în plus?', 'e arbitru sau intră prin rotație', ['stă deoparte tot jocul', 'pleacă acasă'], 'Nimeni nu e lăsat pe dinafară: copilul în plus poate fi arbitru sau intră prin rotație.'),
  ];
}
