// Joc și mișcare, clasa a IV-a (varianta Integrală): organizăm singuri un joc — toată lecția, spusă concis.
// Ce știm deja: rolurile din joc (căpitanul, arbitrul, conducătorul jocului), echipele egale. Responsabilitățile
// rolurilor de organizare (terenul, materialele, echipele, arbitrul și timpul), schimbate pe rând. Alegerea jocului
// după spațiu, număr de copii și materiale; delimitarea terenului (jaloane, cretă, liniile trasate), zona de siguranță,
// departe de stradă; amplasarea materialelor. Constituirea echipelor (egale, amestecate; numărare, bilețele colorate;
// copilul în plus) și tragerile la sorți (banul, bețișorul scurt, Piatră, foarfecă, hârtie). Explicarea regulilor
// (numele și scopul, regulile pe scurt, demonstrația, întrebările) și semnalele de start și de oprire. Jocurile din
// programă, din ochii organizatorului: Uliul și porumbeii, Păsărelele intră-n cuib (fără eliminare), Năvodul,
// Coșulețul cu două toarte (doar numit). Jocuri cu efective și reguli diferite (simplificate, adaptate), revanșa,
// strângerea materialelor. Capcane și calcule de organizator. Varianta De bază: cl4-joc-organizam-un-joc. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-organizam-un-joc-integral', baza: 'cl4-joc-organizam-un-joc', titlu: 'Organizăm singuri un joc: terenul, materialele, echipele, tragerea la sorți', icon: '📋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-organizam-un-joc'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rolurile organizatorilor', 'Terenul și materialele', 'Echipele și tragerea la sorți', 'Explicăm regulile', 'Jocurile pe care le organizăm', 'Adaptăm jocul și revanșa', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['tr', '📐', 'terenul'], ['mat', '⚽', 'materialele'], ['ech', '🧑‍🤝‍🧑', 'echipele'], ['so', '🪙', 'tragerea la sorți']], 170, { m: 80, cls: 'ingust' });
const STIM = rand([['cap', '🧢', 'căpitanul'], ['arb', '🧑‍⚖️', 'arbitrul'], ['con', '📣', 'conducătorul jocului']], 170, { m: 90, cls: 'ingust' });
const ECHIPA_ORG = coloanaCuv([['r1', '📐 responsabilul cu terenul'], ['r2', '⚽ responsabilul cu materialele'], ['r3', '🧑‍🤝‍🧑 responsabilul cu echipele'], ['r4', '⏱️ arbitrul și cronometrorul']], 80, { m: 23, bg: '#bbf7d0' }, 66);
const ALEGERE = rand([['s', '📏', 'cât spațiu avem?'], ['n', '🔢', 'câți copii suntem?'], ['m', '🧺', 'ce materiale avem?']], 170, { m: 80, cls: 'ingust' });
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
const SORTI = rand([['ban', '🪙', 'banul'], ['bet', '🥢', 'bețișorul scurt'], ['pfh', '✊', 'Piatră, foarfecă, hârtie']], 170, { m: 80, cls: 'ingust' });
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
const NAVOD = [
  ob('n1', '🧒', '', 260, 170, 54), ob('n2', '👧', '', 330, 170, 54),
  { k: 'mana', w: '🤝', m: 30, x: 295, y: 215 },
  et('t', 'năvodul: copiii se țin de mână', 295, 60, '#bfdbfe', 21),
  ...[[110, 110], [520, 130], [140, 290], [480, 290], [600, 220]].map(([x, y], i) => ({ k: `f${i}`, e: '🐟', m: 38, x, y })),
];
const ADAPT = [
  et('m', 'puțini copii, loc mic: teren mic, mai puține cercuri', 312, 110, '#bbf7d0', 20),
  et('l', 'toată clasa: teren mare, mai mulți ulii sau mai multe cercuri', 312, 200, '#bfdbfe', 20),
  et('s', 'cei mici: reguli simplificate', 312, 290, '#fde68a', 20),
];
const GRESELI = coloanaCuv([['g1', '❌ terenul lângă zid sau stradă'], ['g2', '❌ mingile împrăștiate în teren'], ['g3', '❌ echipe dezechilibrate'], ['g4', '❌ reguli explicate pe jumătate'], ['g5', '❌ reguli schimbate în timpul jocului'], ['g6', '❌ materialele lăsate pe jos']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În clasa a patra sunteți destul de mari ca să organizați singuri un joc. Azi învățăm toată lecția: cum pregătim terenul, materialele, echipele și tragerea la sorți, cum explicăm regulile și cum adaptăm jocul.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu multe jocuri, dar când le propun în pauză, ne certăm mereu cine începe și cine e în ce echipă.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact pentru asta învățăm organizarea. Întâi ne amintim rolurile din joc: căpitanul conduce echipa, arbitrul urmărește regulile, iar conducătorul jocului pornește și oprește jocul.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știm că echipele trebuie să fie egale și amestecate, iar regulile se anunță înainte de joc. Azi nu mai pregătește profesorul totul: pregătiți voi.' },
  { c: 'B', q: { text: 'Cine pornește și oprește jocul?', var: ['conducătorul jocului', 'un spectator', 'oricine strigă primul'], corect: 'conducătorul jocului', bine: 'Corect! El are grijă și de timp.', rau: 'Dacă oricine ar porni jocul, ar fi haos. Jocul îl pornește și îl oprește conducătorul jocului.' }, s: { obiecte: STIM } },

  // Rolurile organizatorilor
  { cap: 2, c: 'B', poza: 'arata', t: 'Organizarea se împarte. Responsabilul cu terenul îl delimitează. Responsabilul cu materialele le aduce și le așază. Responsabilul cu echipele le formează. Arbitrul urmărește regulile și ține timpul.', s: { obiecte: ECHIPA_ORG } },
  { c: 'B', poza: 'arata', t: 'Responsabil înseamnă că tu ai grijă de acel lucru și răspunzi de el. Responsabilitățile se schimbă de la o oră la alta, ca fiecare să învețe să organizeze.' },
  { c: 'B', q: { text: 'Cine are grijă să fie așezate mingile și cercurile?', var: ['responsabilul cu materialele', 'responsabilul cu echipele', 'arbitrul'], corect: 'responsabilul cu materialele', bine: 'Corect! El le aduce, le așază și la final le strânge.', rau: 'Fiecare organizator are treaba lui. De mingi și cercuri se ocupă responsabilul cu materialele.' }, s: { obiecte: cu(ECHIPA_ORG, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce schimbăm responsabilitățile de la o oră la alta?', var: ['ca fiecare să învețe să organizeze', 'ca să nu mai jucăm', 'ca să organizeze mereu aceiași'], corect: 'ca fiecare să învețe să organizeze', bine: 'Bravo! Toți ajung, pe rând, organizatori.', rau: 'Dacă organizează mereu aceiași, ceilalți nu învață. Prin rotație, fiecare ajunge organizator.' } },

  // Terenul și materialele
  { cap: 3, c: 'B', poza: 'arata', t: 'Primul pas: alegem jocul potrivit. Ne întrebăm cât spațiu avem, câți copii suntem și ce materiale avem. Un joc cu multă alergare nu se potrivește pe un hol îngust.', s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'Apoi delimităm terenul, adică îi stabilim marginile: cu jaloane, cu creta pe asfalt sau cu liniile deja trasate. Lăsăm o zonă de siguranță de câțiva pași până la ziduri, bănci și stâlpi. Și jucăm departe de stradă.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Așezăm materialele înainte de start. Mingile stau în coș, cercurile pe jos, la locul lor. Tot ce nu folosim punem la marginea terenului, nu în calea celor care aleargă.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'De ce lăsăm o zonă liberă până la zid?', var: ['ca nimeni să nu se lovească de zid', 'ca să aibă loc spectatorii', 'ca să arate frumos'], corect: 'ca nimeni să nu se lovească de zid', bine: 'Corect! Cine aleargă are nevoie de loc să se oprească.', rau: 'Copiii care aleargă au nevoie de spațiu să se oprească. Zona liberă îi ferește de zid.' }, s: { obiecte: cu(TEREN, 'zid', { lumina: true }) } },
  { c: 'B', q: { text: 'Sunteți doar șase copii, într-o curte mică. Ce faceți?', var: ['alegem un joc potrivit și micșorăm terenul', 'jucăm pe un teren uriaș', 'renunțăm la joc'], corect: 'alegem un joc potrivit și micșorăm terenul', bine: 'Corect! Jocul se potrivește după spațiu și după numărul de copii.', rau: 'Nu renunțăm. Alegem un joc potrivit și adaptăm terenul la câți suntem.' }, s: { obiecte: ALEGERE } },

  // Echipele și tragerea la sorți
  { cap: 4, c: 'B', poza: 'arata', t: 'Formăm echipele, egale ca număr și amestecate. Ne numărăm unu, doi, sau tragem bilețele colorate dintr-un săculeț. Dacă rămâne un copil în plus, el poate fi arbitru sau intră prin rotație.', s: { obiecte: [ob('sac', '👝', 'bilețele colorate', 312, 150, 100), et('a', 'albastru', 200, 280, '#bfdbfe', 22), et('r', 'roșu', 424, 280, '#fecaca', 22)] } },
  { c: 'B', poza: 'arata', t: 'Tragem la sorți cine începe, cine alege terenul sau cine e uliul. Dăm cu banul, tragem bețișorul scurt sau jucăm Piatră, foarfecă, hârtie. Rezultatul îl acceptăm toți, fără supărare.', s: { obiecte: SORTI } },
  { c: 'C', poza: 'gandeste', t: 'De ce tragem la sorți? N-ar fi mai simplu să înceapă cel mai bun?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sorții sunt cinstiți: fiecare are aceeași șansă. Nimeni nu poate spune că a fost nedreptățit.' },
  { c: 'B', q: { text: 'Cine începe jocul hotărâm prin...', var: ['tragere la sorți', 'ceartă', 'cine strigă mai tare'], corect: 'tragere la sorți', bine: 'Corect! Sorții dau aceeași șansă tuturor.', rau: 'Cearta și strigătul nu sunt cinstite. Tragem la sorți: cu banul, cu bețișorul sau cu Piatră, foarfecă, hârtie.' }, s: { obiecte: SORTI } },
  { c: 'B', q: { text: 'Sunt 21 de copii și două echipe. Ce facem cu copilul în plus?', rostit: 'Sunt douăzeci și unu de copii și două echipe. Ce facem cu copilul în plus?', var: ['e arbitru sau intră prin rotație', 'stă deoparte tot jocul', 'pleacă acasă'], corect: 'e arbitru sau intră prin rotație', bine: 'Bravo! Nimeni nu e lăsat pe dinafară.', rau: 'Toți au dreptul să participe. Copilul în plus poate fi arbitru sau intră prin rotație.' } },

  // Explicăm regulile
  { cap: 5, c: 'B', poza: 'arata', t: 'Organizatorul explică regulile în cinci pași: spune numele jocului și scopul lui, spune regulile pe scurt, face o demonstrație, întreabă: Aveți întrebări? și anunță semnalele de start și de oprire.', s: { obiecte: EXPLIC } },
  { c: 'B', poza: 'arata', t: 'Semnalele le alegem simple: un fluier scurt pentru start, un fluier lung pentru oprire. Când se aude oprirea, toată lumea stă pe loc, chiar dacă jocul era în toi.', s: { obiecte: cu(EXPLIC, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci după ce ai explicat regulile?', var: ['întreb dacă sunt întrebări', 'pornesc imediat, fără să întreb', 'schimb regulile'], corect: 'întreb dacă sunt întrebări', bine: 'Bravo! Așa te asiguri că toți au înțeles.', rau: 'Dacă cineva n-a înțeles, jocul se strică. Întrebăm: Aveți întrebări?' }, s: { obiecte: cu(EXPLIC, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce facem o demonstrație?', var: ['ca toți să vadă cum se joacă', 'ca să pierdem timpul', 'ca să se laude organizatorul'], corect: 'ca toți să vadă cum se joacă', bine: 'Corect! Ce vedem înțelegem mai repede decât ce auzim.', rau: 'Demonstrația nu e o laudă. O facem ca toți să vadă cum se joacă, înainte de start.' }, s: { obiecte: cu(EXPLIC, 'x3', { lumina: true }) } },

  // Jocurile pe care le organizăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Uliul și porumbeii. Responsabilul cu terenul trasează două linii, la capete: casele porumbeilor. Între ele e câmpul, iar uliul, tras la sorți, stă la mijloc.', s: { obiecte: ULIUL } },
  { c: 'B', poza: 'arata', t: 'Când uliul strigă: Porumbeii, zburați!, porumbeii trec dintr-o casă în cealaltă. Porumbelul atins devine ajutor de uliu. Atingem ușor, cu palma, pe umăr sau pe spate, fără să împingem.', s: { obiecte: cu(ULIUL, 'uliu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Păsărelele intră-n cuib, în varianta clasei. Responsabilul cu materialele pune pe jos cercuri, cuiburile, cu loc liber între ele. Păsărelele zboară printre cercuri, iar la semnalul În cuib!, fiecare intră într-un cerc.', s: { obiecte: CUIB } },
  { c: 'B', poza: 'arata', t: 'Apoi organizatorul ia un cerc. Nimeni nu iese din joc: păsărelele își împart cuiburile, câte două sau trei într-un cerc. Câștigă toată clasa dacă toți încap în cuiburile rămase.', s: { obiecte: cu(CUIB, ['c0', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Năvodul. Doi copii se țin de mână: ei sunt năvodul. Ceilalți sunt peștii și aleargă liber pe terenul delimitat. Peștele prins de năvod se prinde și el de mână în năvod, așa că năvodul tot crește.', s: { obiecte: NAVOD } },
  { c: 'B', poza: 'arata', t: 'Mai organizăm și un joc vechi, Coșulețul cu două toarte. Regulile lui vi le arată profesorul, dar pregătirea e aceeași: terenul delimitat, rolurile trase la sorți, regulile explicate și semnalele stabilite.' },
  { c: 'B', q: { text: 'La Uliul și porumbeii, cum atinge uliul un porumbel?', var: ['ușor, cu palma', 'împingându-l', 'trăgându-l de haine'], corect: 'ușor, cu palma', bine: 'Corect! O atingere ușoară ajunge, nimeni nu cade.', rau: 'Împinsul și trasul de haine pot face pe cineva să cadă. Atingem ușor, cu palma.' } },
  { c: 'B', q: { text: 'La Năvodul, ce face peștele prins?', var: ['intră în năvod', 'iese din joc', 'devine arbitru'], corect: 'intră în năvod', bine: 'Corect! Nimeni nu iese din joc: năvodul doar crește.', rau: 'Peștele prins nu iese din joc. Se prinde de mână în năvod și îl ajută.' }, s: { obiecte: NAVOD } },

  // Adaptăm jocul și revanșa
  { cap: 7, c: 'B', poza: 'arata', t: 'Același joc se poate juca cu efective diferite, adică cu un număr diferit de copii. Cu puțini copii, micșorăm terenul și punem mai puține cercuri. Cu toată clasa, mărim terenul sau alegem doi ulii în loc de unul.', s: { obiecte: ADAPT } },
  { c: 'B', poza: 'arata', t: 'Putem și simplifica regulile, de exemplu pentru colegii mai mici: mai puține reguli, un teren mai mic, un joc mai scurt. Regulile adaptate le anunțăm toate înainte de start.', s: { obiecte: cu(ADAPT, 's', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă plouă și jucăm în sală, nu afară?' },
  { c: 'B', poza: 'arata', t: 'Adaptăm din nou: terenul se micșorează, folosim mingi moi, iar zona de siguranță o lăsăm până la pereți și la aparatele din sală.' },
  { c: 'B', poza: 'arata', t: 'Revanșa este încă un joc, cerut de echipa care a pierdut, ca să mai încerce o dată. Câștigătorii o acordă cu plăcere. La final, organizatorii strâng toate materialele și le duc la locul lor.' },
  { c: 'B', q: { text: 'Echipa care a pierdut cere revanșa. Ce e frumos să facă cei care au câștigat?', var: ['să o accepte cu plăcere', 'să refuze și să plece', 'să râdă de ei'], corect: 'să o accepte cu plăcere', bine: 'Corect! Revanșa e o nouă șansă pentru toți.', rau: 'Refuzul sau râsul strică prietenia. Revanșa se acordă cu plăcere.' } },
  { c: 'B', q: { text: 'La Păsărelele intră-n cuib sunt 24 de copii. La final vrem câte 3 într-un cuib. Câte cuiburi lăsăm?', rostit: 'La Păsărelele intră-n cuib sunt douăzeci și patru de copii. La final vrem câte trei într-un cuib. Câte cuiburi lăsăm?', var: [8, 6, 12], corect: 8, bine: 'Corect! Douăzeci și patru împărțit la trei fac opt cuiburi.', rau: 'Împărțim: douăzeci și patru la trei fac opt. Ne trebuie opt cuiburi.' }, s: { obiecte: CUIB, creta: ['24 de copii', 'câte 3 într-un cuib'], cretaY: 330 } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, capcanele organizatorului. Prima: alegem terenul lângă zid sau lângă stradă. A doua: lăsăm mingile împrăștiate pe teren, iar cineva calcă pe una și cade.', s: { obiecte: cu(GRESELI, ['g1', 'g2'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia: echipe dezechilibrate, de exemplu toți cei rapizi într-o echipă. A patra: explicăm regulile pe jumătate și apoi ne certăm în timpul jocului.', s: { obiecte: cu(GRESELI, ['g3', 'g4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: schimbăm regulile în timpul jocului. O regulă care nu merge o schimbăm doar la pauză, cu acordul tuturor. A șasea: plecăm și lăsăm materialele pe jos.', s: { obiecte: cu(GRESELI, ['g5', 'g6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Toți cei mai rapizi au ajuns în aceeași echipă. Ce face organizatorul?', var: ['reface echipele, ca să fie echilibrate', 'lasă așa, e noroc', 'le dă și mingea'], corect: 'reface echipele, ca să fie echilibrate', bine: 'Corect! Un joc echilibrat e frumos pentru toți.', rau: 'Un joc dezechilibrat nu e plăcut nici pentru cei care câștigă. Refacem echipele.' } },
  { c: 'B', q: { text: 'Pentru un teren marcăm 4 colțuri și mijlocul a 2 laturi. Câte jaloane ne trebuie?', rostit: 'Pentru un teren marcăm cele patru colțuri și mijlocul a două laturi. Câte jaloane ne trebuie?', var: [6, 4, 8], corect: 6, bine: 'Corect! Patru jaloane la colțuri și două la mijloc fac șase.', rau: 'Patru jaloane la colțuri și încă două la mijlocul laturilor: patru plus doi fac șase.' }, s: { obiecte: TEREN } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi ca să organizezi singur un joc.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Împărțim responsabilitățile: terenul, materialele, echipele, arbitrul', 'Alegem jocul după spațiu, numărul de copii și materiale', 'Delimităm terenul, cu zonă de siguranță, departe de stradă', 'Materialele la locul lor; ce nu folosim, la margine', 'Echipe egale și amestecate; tragem la sorți', 'Explicăm: numele, regulile, demonstrația, întrebările, semnalele', 'Adaptăm regulile, acordăm revanșa, strângem totul'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['a delimita: a stabili marginile terenului', 'responsabil: cel care are grijă de un lucru', 'tragere la sorți: hotărâre lăsată la noroc', 'efectiv: numărul de copii care joacă', 'regulă adaptată: schimbată înainte de joc', 'revanșă: încă un joc, ca să mai încercăm'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Organizatorii își împart responsabilitățile: terenul, materialele, echipele, arbitrul și timpul. Ele se schimbă pe rând.',
    'Alegem jocul după spațiul pe care îl avem, după numărul de copii și după materiale.',
    'Delimităm terenul cu jaloane, cu cretă sau cu liniile trasate, lăsăm o zonă de siguranță până la ziduri și jucăm departe de stradă.',
    'Materialele se așază înainte de start; ce nu folosim punem la marginea terenului. La final strângem totul.',
    'Echipele sunt egale ca număr și amestecate. Tragem la sorți cu banul, cu bețișorul scurt sau cu Piatră, foarfecă, hârtie.',
    'Explicăm regulile: numele și scopul jocului, regulile pe scurt, demonstrația, întrebările, semnalele de start și de oprire.',
    'Jocurile se pot adapta la numărul de copii și la spațiu, iar regulile se pot simplifica, dar numai înainte de joc. Revanșa se acordă cu plăcere.',
  ],
  cuvinte: [
    { cuvant: 'a delimita', sens: 'a stabili marginile terenului' },
    { cuvant: 'responsabil', sens: 'cel care are grijă de un lucru și răspunde de el' },
    { cuvant: 'tragere la sorți', sens: 'hotărâre lăsată la noroc, cu aceeași șansă pentru toți' },
    { cuvant: 'efectiv', sens: 'numărul de copii care participă la joc' },
    { cuvant: 'revanșă', sens: 'încă un joc, cerut de cei care au pierdut' },
  ],
  intrebari: [
    { q: 'După ce alegem jocul potrivit?', r: 'După spațiul pe care îl avem, după numărul de copii și după materialele pe care le avem.' },
    { q: 'Numește trei feluri de tragere la sorți.', r: 'Cu banul, cu bețișorul scurt, cu Piatră, foarfecă, hârtie.' },
    { q: 'Când putem schimba o regulă a jocului?', r: 'Doar înainte de joc sau la pauză, cu acordul tuturor.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem jocul după spațiu, numărul de copii și materiale. Marcăm terenul departe de ziduri și de stradă, punem materialele nefolosite la margine, formăm echipe egale și amestecate și tragem la sorți. Explicăm regulile, apoi întrebăm dacă sunt întrebări.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Materialele nefolosite le punem...', null, 'la marginea terenului', ['în mijloc', 'pe linia de start']),
    e('🪙 Cine începe jocul hotărâm prin...', 'Cum hotărâm cine începe jocul?', 'tragere la sorți', ['ceartă', 'cine strigă mai tare']),
    e('Revanșa este...', null, 'încă un joc', ['o pedeapsă', 'o ceartă'], 'Revanșa e încă un joc, cerut de echipa care a pierdut.'),
    e('Terenul îl delimităm cu...', null, 'jaloane sau cretă', ['ghiozdane aruncate', 'nimic'], 'Jaloanele, creta sau liniile trasate arată marginile terenului.'),
    // mediu
    e('Alegem jocul după...', null, 'spațiu, numărul de copii și materiale', ['culoarea tricourilor', 'ziua săptămânii'], 'Un joc potrivit ține cont de spațiu, de câți copii suntem și de materialele pe care le avem.'),
    e('După ce explicăm regulile, întrebăm...', null, 'Aveți întrebări?', ['Cine e cel mai bun?', 'Cine pleacă?'], 'Așa ne asigurăm că toți au înțeles regulile.'),
    e('O regulă nu merge bine. O schimbăm...', null, 'la pauză, cu acordul tuturor', ['în timpul jocului, cum vrem', 'niciodată'], 'Regulile se schimbă doar la pauză sau înainte de joc, cu acordul tuturor.'),
    e('La Năvodul, năvodul este format din...', null, 'copii care se țin de mână', ['o plasă adevărată', 'un cerc pe jos'], 'Copiii prinși intră și ei în năvod, ținându-se de mână.'),
    e('„Efectiv” înseamnă, la joc...', 'Ce înseamnă efectiv, la joc?', 'numărul de copii care joacă', ['mingea de joc', 'scorul final'], 'Jocul se adaptează după efectiv, adică după câți copii suntem.'),
    // de gândire
    e('27 de copii, 3 echipe egale. Câți copii are o echipă?', 'Douăzeci și șapte de copii se împart în trei echipe egale. Câți copii are o echipă?', 9, [8, 7], 'Douăzeci și șapte împărțit la trei fac nouă.'),
    e('18 copii, câte 2 într-un cuib. Câte cuiburi trebuie?', 'Optsprezece copii, câte doi într-un cuib. Câte cuiburi trebuie?', 9, [6, 16], 'Optsprezece împărțit la doi fac nouă cuiburi.'),
    e('Joacă toată clasa la Uliul și porumbeii, pe un teren mare. Cum adaptăm?', null, 'alegem doi ulii în loc de unul', ['scoatem jumătate din copii', 'renunțăm la case'], 'Cu mai mulți copii, mărim terenul sau punem mai mulți uli.'),
    e('Ce face organizatorul la sfârșitul jocului?', null, 'strânge materialele la locul lor', ['pleacă primul', 'lasă totul pentru alții'], 'Organizarea se termină abia când materialele sunt la locul lor.'),
  ];
}
