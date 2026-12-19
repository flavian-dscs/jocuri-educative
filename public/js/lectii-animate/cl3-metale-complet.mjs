// Științe ale naturii, clasa a III-a (varianta Completă): Metalele – de unde vin (minereuri); proprietățile: luciul
// metalic, conducerea căldurii (izolatoarele termice, de ce metalul pare rece), conducerea electricității (fără
// experimente cu priza), maleabilitatea și ductilitatea, sunetul metalic; topirea (aluminiul și fierul), mercurul
// otrăvitor; aliajele (oțel, bronz, alamă, oțel inoxidabil); ruginirea și protecția (vopsea, ulei, zinc), patina verde a
// cuprului, aurul care nu se schimbă; exersăm: lingurițele în apă caldă de la robinet, testul de detectiv; capcanele (nu
// tot ce lucește e metal, nu toate metalele sunt grele sau atrase de magnet); aplicăm: alegem metalul potrivit, reciclarea
// aluminiului. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-metale-complet', baza: 'cl3-metale', titlu: 'Metalele: proprietăți și folosințe', icon: '🔩', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-metale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['o1', '🔑', 'cheia'], ['o2', '🪙', 'moneda'], ['o3', '🥄', 'lingura'], ['o4', '🔔', 'clopoțelul']], 160, { m: 80 });
const MINA = [...rand([['d1', '⛏️', 'mina'], ['d2', '🪨', 'minereul'], ['d3', '🏭', 'fabrica'], ['d4', '🔩', 'metalul']], 140, { m: 76 }), et('mn', 'minereul: rocă din care se scoate metalul', 312, 300, '#fde68a', 22)];
const PROPR = [
  et('p1', 'luciu metalic', 312, 50, '#fef08a', 22),
  et('p2', 'conduc căldura', 312, 110, '#fecaca', 22),
  et('p3', 'conduc electricitatea', 312, 170, '#bfdbfe', 22),
  et('p4', 'se bat în foi, se trag în fire', 312, 230, '#bbf7d0', 22),
  et('p5', 'sună când sunt lovite', 312, 290, '#e9d5ff', 22),
  et('p6', 'se topesc la temperaturi foarte mari', 312, 350, '#fed7aa', 22),
];
const pana = (n) => PROPR.slice(0, n).map((o, i) => (i === n - 1 ? { ...o, lumina: true } : o));
const RECE = [ob('lm', '🥄', 'metal: pare rece', 200, 140, 90), ob('ll', '🪵', 'lemn: pare cald', 424, 140, 90), et('t', 'Amândouă au temperatura camerei!', 312, 300, '#fde68a', 22)];
const FOI = [ob('f1', '🔨', 'lovit: foi subțiri', 130, 140, 80), ob('f2', '📃', 'maleabil', 312, 140, 80), ob('f3', '➰', 'ductil: fire lungi', 494, 140, 80), et('sp', 'Sticla lovită s-ar sparge.', 312, 300, '#fecaca', 22)];
const TOPIRE = [et('h1', 'Metalul', 180, 70, '#bfdbfe', 24), et('h2', 'Se topește la', 444, 70, '#bfdbfe', 24), et('a1', 'aluminiul', 180, 140, '#f8fafc'), et('a2', 'peste 600 de grade', 444, 140, '#f8fafc'), et('b1', 'fierul', 180, 210, '#f8fafc'), et('b2', 'peste 1500 de grade', 444, 210, '#f8fafc'), et('c1', 'mercurul', 180, 280, '#fecaca'), et('c2', 'lichid în cameră!', 444, 280, '#fecaca')];
const ALIAJE = [
  et('h', 'ALIAJ = metal topit împreună cu alte materiale', 312, 50, '#fde68a', 20),
  et('a1', 'oțelul = fier + puțin carbon', 312, 120, '#f8fafc'),
  et('a2', 'bronzul = cupru + cositor', 312, 180, '#f8fafc'),
  et('a3', 'alama = cupru + zinc', 312, 240, '#f8fafc'),
  et('a4', 'oțelul inoxidabil: nu ruginește ușor', 312, 300, '#bbf7d0'),
];
const RUGINA = [ob('r1', '⛓️', 'fier ud: rugină', 110, 140, 80), ob('r2', '🖌️', 'vopsea', 260, 140, 70), ob('r3', '🛢️', 'ulei', 380, 140, 70), ob('r4', '🍴', 'oțel inoxidabil', 514, 140, 70), et('ap', 'apa + aerul fac rugina', 312, 300, '#fecaca', 22)];
const PATINA = [ob('st', '🗽', 'cuprul se înverzește: patina', 200, 150, 100), ob('au', '💍', 'aurul rămâne strălucitor', 424, 150, 90)];
const CANA = [ob('cn', '☕', 'apă caldă de la robinet', 312, 230, 100), ob('l1', '🥄', 'metal', 180, 110, 60), ob('l2', '🪵', 'lemn', 312, 90, 60), ob('l3', '🧃', 'plastic', 444, 110, 60)];
const DETECTIV = [
  et('d1', '1. Are luciu metalic?', 312, 70, '#f8fafc'),
  et('d2', '2. Pare rece la atingere?', 312, 140, '#f8fafc'),
  et('d3', '3. Sună când îl ciocănești ușor?', 312, 210, '#f8fafc'),
  et('d4', '4. Îl atrage magnetul? Atunci are fier.', 312, 280, '#bbf7d0'),
];
const LUCIOS = [ob('gl', '🎄', 'glob de plastic', 200, 150, 100), ob('ph', '🥛', 'pahar de sticlă', 424, 150, 100), et('nu', 'Lucesc, dar nu sunt metale.', 312, 300, '#fecaca', 22)];
const TABEL = [
  et('h1', 'Obiectul', 160, 50, '#bfdbfe', 24), et('h2', 'Metalul ales', 450, 50, '#bfdbfe', 24),
  et('a1', 'firele electrice', 160, 115, '#f8fafc'), et('a2', 'cupru', 450, 115, '#f8fafc'),
  et('b1', 'bicicleta ușoară', 160, 175, '#f8fafc'), et('b2', 'aluminiu', 450, 175, '#f8fafc'),
  et('c1', 'oala', 160, 235, '#f8fafc'), et('c2', 'oțel inoxidabil', 450, 235, '#f8fafc'),
  et('d1', 'podul', 160, 295, '#f8fafc'), et('d2', 'oțel vopsit', 450, 295, '#f8fafc'),
  et('e1', 'verigheta', 160, 355, '#f8fafc'), et('e2', 'aur', 450, 355, '#f8fafc'),
];
const tabel = (n) => TABEL.filter((o) => /^h/.test(o.k) || ['a', 'b', 'c', 'd', 'e'].slice(0, n).includes(o.k[0]));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în atelierul metalelor. Aflăm cum recunoaștem un metal, ce proprietăți are și de ce alegem un anumit metal pentru fiecare obiect.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cheia, moneda și lingura mea sunt din metal. Dar de unde vin metalele?' },
  { c: 'B', poza: 'arata', t: 'Cele mai multe metale stau în pământ, amestecate în roci numite minereuri. Oamenii scot minereul din mine. În fabrici, îl încălzesc foarte tare, ca să despartă metalul de rocă.', s: { obiecte: MINA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima proprietate a metalelor: luciul metalic. Un metal lustruit strălucește și reflectă lumina, aproape ca o oglindă. Cu timpul, unele metale se pătează, dar își recapătă luciul dacă le lustruim.', s: { obiecte: pana(1) } },
  { c: 'B', poza: 'arata', t: 'A doua: metalele sunt bune conducătoare de căldură, adică lasă căldura să treacă repede prin ele. De aceea oalele sunt din metal. Materialele prin care căldura trece greu, ca lemnul și plasticul, se numesc izolatoare termice.', s: { obiecte: pana(2) } },
  { c: 'B', poza: 'arata', t: 'De aici vine o ciudățenie: metalul ni se pare rece. O lingură de metal și una de lemn, din aceeași cameră, au aceeași temperatură. Dar metalul ia repede căldura din palma ta, așa că îl simți mai rece.', s: { obiecte: RECE } },
  { c: 'B', q: { text: 'Lingura de metal și cea de lemn stau pe aceeași masă. De ce pare mai rece cea de metal?', var: ['ia repede căldura mâinii', 'este mai rece', 'este mai grea'], corect: 'ia repede căldura mâinii', bine: 'Bravo! Amândouă au aceeași temperatură, dar metalul conduce căldura și o ia repede din palma ta.', rau: 'Lingurile au aceeași temperatură. Metalul conduce bine căldura și o ia repede din mâna ta, de aceea pare mai rece.' }, s: { obiecte: RECE } },
  { c: 'B', poza: 'arata', t: 'A treia: metalele conduc electricitatea. Firele din cabluri sunt din cupru, iar învelișul lor e din plastic, care nu conduce. Nu facem niciodată experimente cu priza sau cu cablurile: electricitatea din casă este foarte periculoasă.', s: { obiecte: pana(3) } },
  { c: 'B', poza: 'arata', t: 'A patra: metalele se pot modela fără să se spargă. Lovite cu ciocanul, se turtesc în foi subțiri: spunem că sunt maleabile. Trase prin găuri mici, se lungesc în fire: spunem că sunt ductile.', s: { obiecte: FOI } },
  { c: 'B', poza: 'arata', t: 'A cincea: metalele sună frumos când sunt lovite. Clopotele, triunghiul muzical și gongul sunt din metal. Ascultă: o linguriță de metal ciocănită ușor sună limpede, una de lemn doar bufnește.', s: { obiecte: pana(5) } },
  { c: 'B', q: { text: 'Din aluminiu se face folia subțire din bucătărie. Ce proprietate folosim?', var: ['se bate în foi', 'conduce electricitatea', 'sună frumos'], corect: 'se bate în foi', bine: 'Corect! Aluminiul este maleabil: poate fi bătut și presat în foi foarte subțiri.', rau: 'Folia se face din aluminiu turtit în foi subțiri. Proprietatea aceasta se numește maleabilitate.' }, s: { obiecte: pana(5) } },
  { c: 'B', poza: 'arata', t: 'A șasea: la temperaturi foarte mari, metalele se topesc. Aluminiul se topește la peste șase sute de grade, iar fierul la peste o mie cinci sute, mult mai fierbinte decât orice cuptor de bucătărie. În turnătorii, metalul topit e turnat în forme și se întărește la răcire.', s: { obiecte: TOPIRE.filter((o) => o.k[0] !== 'c') } },
  { c: 'B', poza: 'arata', t: 'Există o excepție: mercurul este singurul metal lichid la temperatura camerei. Era folosit în termometrele vechi, dar este otrăvitor. Dacă se sparge un astfel de termometru, nu atingem bilele argintii, ieșim din cameră și chemăm un adult.', s: { obiecte: TOPIRE } },
  { c: 'B', q: { text: 'S-a spart un termometru vechi cu mercur. Ce faci?', var: ['chem un adult', 'strâng bilele cu mâna', 'îl arunc la gunoi'], corect: 'chem un adult', bine: 'Bravo! Mercurul este otrăvitor. Nu îl atingem, ieșim din cameră și chemăm un adult.', rau: 'Mercurul este otrăvitor, nu se atinge. Ieșim din cameră și chemăm imediat un adult.' } },
  { c: 'B', poza: 'arata', t: 'Metalele se pot topi împreună cu alte materiale. Amestecul obținut se numește aliaj. Oțelul este fier cu puțin carbon și e mai rezistent decât fierul. Bronzul este cupru cu cositor, iar alama, din care se fac trompetele, este cupru cu zinc.', s: { obiecte: ALIAJE.slice(0, 4) } },
  { c: 'B', q: { text: 'Ce este oțelul?', var: ['fier cu puțin carbon', 'cupru cu zinc', 'aluminiu curat'], corect: 'fier cu puțin carbon', bine: 'Corect! Oțelul este un aliaj de fier cu puțin carbon. E mai tare și mai rezistent decât fierul.', rau: 'Cuprul cu zinc dă alama. Oțelul este un aliaj de fier cu puțin carbon.' }, s: { obiecte: ALIAJE.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Fierul are un dușman: apa împreună cu aerul. La umezeală, el se acoperă cu rugină, un strat maroniu care se fărâmițează și roade încet obiectul. Îl apărăm cu vopsea, cu ulei sau cu un strat subțire de zinc. Tacâmurile sunt din oțel inoxidabil, un aliaj care nu ruginește ușor.', s: { obiecte: RUGINA } },
  { c: 'B', poza: 'arata', t: 'Și alte metale se schimbă în timp. Acoperișurile vechi de cupru și statuile de bronz capătă un strat verde, numit patină. Aurul, în schimb, rămâne strălucitor sute de ani.', s: { obiecte: PATINA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum faci un experiment sigur, cu un adult. Ai trei lingurițe: de metal, de lemn și de plastic. Adultul pune într-o cană apă caldă de la robinet, nu fierbinte. Pui lingurițele în cană și aștepți un minut.', s: { obiecte: CANA } },
  { c: 'C', poza: 'gandeste', t: 'Cred că lingurița de metal va avea coada cea mai caldă, pentru că metalul conduce căldura.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Coada linguriței de metal se încălzește, iar cele de lemn și de plastic rămân aproape reci. Ai dovedit că metalul conduce căldura, iar lemnul și plasticul sunt izolatoare.', s: { obiecte: cu(CANA, 'l1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un test de detectiv. Ca să recunoști un metal, verifici mai multe lucruri: are luciu, pare rece, sună când îl ciocănești ușor. La sfârșit încerci cu magnetul: dacă îl atrage, obiectul conține fier.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'gandeste', t: 'O doză de suc: e lucioasă, pare rece, sună când o ciocănesc, dar magnetul nu o atrage. Atunci e din metal, dar nu din fier. E din aluminiu!' },
  { c: 'B', q: { text: 'Un obiect lucios, rece la atingere, este atras de magnet. Din ce e făcut, probabil?', var: ['din fier sau oțel', 'din aluminiu', 'din cupru'], corect: 'din fier sau oțel', bine: 'Bravo! Are proprietățile unui metal, iar magnetul îl atrage. Deci conține fier.', rau: 'Aluminiul și cuprul nu sunt atrase de magnet. Un metal atras de magnet este, de obicei, fier sau oțel.' }, s: { obiecte: DETECTIV } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce lucește este metal. Un glob de brad din plastic sau un pahar de sticlă lucesc și ele. Dar nu par reci ca metalul și nu se pot bate în foi. De aceea verificăm mai multe proprietăți, nu doar una.', s: { obiecte: LUCIOS } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toate metalele sunt grele. Aluminiul este atât de ușor încât din el se fac piese de avion. Și nu toate metalele sunt atrase de magnet sau ruginesc: aurul, de exemplu, nu face nici una, nici alta.', s: { obiecte: rand([['u1', '✈️', 'aluminiul: ușor'], ['u2', '💍', 'aurul: nu ruginește'], ['u3', '🥫', 'doza: nu e atrasă']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['unele metale sunt ușoare', 'toate metalele ruginesc', 'toate metalele sunt atrase'], corect: 'unele metale sunt ușoare', bine: 'Corect! Aluminiul este ușor. Aurul nu ruginește, iar aluminiul și cuprul nu sunt atrase de magnet.', rau: 'Nu toate metalele ruginesc sau sunt atrase de magnet. Adevărat este că unele metale, ca aluminiul, sunt ușoare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: vopseaua apără fierul doar cât e întreagă. Dacă se zgârie, apa ajunge din nou la fier, iar rugina începe chiar de acolo. De aceea gardurile și podurile se revopsesc din când în când.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un inginer alege metalul după ce trebuie să facă obiectul. Hai să alegem și noi! Firele electrice sunt din cupru, care conduce foarte bine electricitatea. O bicicletă ușoară poate fi din aluminiu, iar oala din oțel inoxidabil, cu mâner de plastic.', s: { obiecte: tabel(3) } },
  { c: 'B', poza: 'arata', t: 'Podul are nevoie de rezistență: îl facem din oțel și îl vopsim. Verigheta trebuie să strălucească mereu: o facem din aur, care nu ruginește.', s: { obiecte: tabel(5) } },
  { c: 'B', q: { text: 'Construim un avion. Ce metal alegem, ca să fie ușor?', var: ['aluminiul', 'fierul', 'aurul'], corect: 'aluminiul', bine: 'Bravo! Aluminiul este ușor, rezistent și nu ruginește ca fierul. De aceea e bun pentru avioane.', rau: 'Fierul este greu, iar aurul este rar și scump. Pentru un avion ușor alegem aluminiul.' } },
  { c: 'B', poza: 'arata', t: 'Metalele se pot recicla de nenumărate ori. Doza de aluminiu aruncată în containerul galben poate redeveni doză. Ca să faci aluminiu din doze vechi, folosești mult mai puțină energie decât ca să-l scoți din minereu.', s: { obiecte: rand([['c1', '🥫', 'doza veche'], ['c2', '♻️', 'containerul galben'], ['c3', '🥫', 'doza nouă']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Metalele lucesc, conduc căldura și electricitatea și se pot modela. Pentru fiecare obiect alegem metalul potrivit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce au în comun metalele și cum le folosim.', s: { obiecte: [], card: { titlu: '⭐ Metalele', randuri: ['Au luciu metalic și sună când sunt lovite.', 'Conduc bine căldura și electricitatea. Lemnul și plasticul sunt izolatoare.', 'Sunt maleabile și ductile: se bat în foi și se trag în fire.', 'Aliajele: oțelul, bronzul, alama. Fierul ruginește, aurul nu.', 'Mercurul e lichid și otrăvitor. Metalele se reciclează de multe ori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Metalele lucesc, conduc căldura și electricitatea și se pot bate în foi. Fierul ruginește, aurul nu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce proprietate au metalele?', null, 'luciu metalic', ['sunt transparente', 'sunt moi ca plastilina']),
    b('Cum se numește stratul maroniu care apare pe fierul ud?', null, 'rugină', ['patină', 'vopsea'], 'Apa și aerul fac fierul să ruginească.'),
    b('Care material este un izolator termic?', null, 'lemnul', ['cuprul', 'fierul'], 'Căldura trece greu prin lemn și plastic: ele sunt izolatoare termice.'),
    // mediu
    e('Cum se numește aliajul de cupru și cositor?', null, 'bronz', ['oțel', 'alamă'], 'Bronzul este cupru cu cositor, alama este cupru cu zinc, iar oțelul este fier cu puțin carbon.'),
    e('Ce culoare capătă în timp un acoperiș de cupru?', null, 'verde', ['albastru', 'galben'], 'Cuprul se acoperă în timp cu un strat verde, numit patină.'),
    e('De ce tacâmurile sunt din oțel inoxidabil?', null, 'nu ruginesc ușor', ['sunt mai grele', 'sunt magnetice'], 'Oțelul inoxidabil este un aliaj care rezistă la rugină.'),
    // de gândire
    e('Un obiect lucios și rece nu este atras de magnet. Ce putem spune?', null, 'poate fi din aluminiu', ['sigur e din fier', 'sigur nu e metal'], 'Aluminiul, cuprul și aurul sunt metale, dar magnetul nu le atrage.'),
    e('Fierul se topește la peste 1500 de grade, aluminiul la 660 de grade. Care se topește mai ușor?', 'Fierul se topește la peste o mie cinci sute de grade, iar aluminiul la șase sute șaizeci de grade. Care se topește mai ușor?', 'aluminiul', ['fierul', 'la fel de ușor'], 'Se topește mai ușor metalul care are nevoie de o temperatură mai mică.'),
  ];
}
