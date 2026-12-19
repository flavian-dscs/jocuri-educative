// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): quilling – numele (pana de gâscă), materialele
// (fâșii la fel de late, bețișor sau unealta cu crestătură, lipici puțin, foarfecă cu vârf rotund); rularea; spirala
// strânsă și rola liberă; mărimea rolei după lungimea fâșiei; formele: picătura, ochiul, pătratul, triunghiul; exersăm:
// floarea (petalele egale, vârfurile spre mijloc); capcane (prea mult lipici, rularea strâmbă, capătul lipit prea devreme);
// aplicăm: fluturele și lucrarea în relief pe felicitare. Varianta De bază: cl2-arte-quilling. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-quilling-complet', baza: 'cl2-arte-quilling', titlu: 'Quilling: fâșii de hârtie rulate', icon: '🌀', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-quilling'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MATERIALE = rand([['fasii', '🎀', 'fâșii la fel de late'], ['betisor', '🥢', 'bețișor'], ['lipici', '🧴', 'puțin lipici'], ['foarfeca', '✂️', 'foarfecă cu vârf rotund']], 150, { m: 70 });
const RULAM = coloanaCuv([['r1', '1. Prind capătul pe bețișor'], ['r2', '2. Rulez strâns, margine peste margine'], ['r3', '3. Scot ușor bețișorul'], ['r4', '4. Lipesc capătul fâșiei']], 80, { m: 22 }, 72);
const ROLE = [
  { k: 'strans', e: '🌀', l: 'spirala strânsă: lipită imediat', x: 170, y: 150, m: 60 },
  { k: 'liber', e: '🌀', l: 'rola liberă: lăsată să se desfacă', x: 454, y: 150, m: 110 },
];
const FORME = [
  { k: 'fpic', e: '💧', l: 'picătura: un vârf', x: 110, y: 120, m: 70 },
  { k: 'foch', e: '🍃', l: 'ochiul: două vârfuri', x: 312, y: 120, m: 70 },
  { k: 'fpat', e: '🔶', l: 'pătratul: patru colțuri', x: 514, y: 120, m: 70 },
  { k: 'ftri', e: '🔺', l: 'triunghiul: trei colțuri', x: 312, y: 280, m: 70 },
];
const FLOARE = [
  { k: 'mij', e: '🌀', l: 'mijlocul: 1 spirală strânsă', x: 312, y: 70, m: 60 },
  { k: 'pet', e: '💧💧💧💧💧', l: 'petalele: 5 picături', x: 312, y: 190, m: 50 },
  { k: 'fr', e: '🍃🍃', l: 'frunzele: 2 ochiuri', x: 312, y: 310, m: 50 },
];
const CAPCANE = coloanaCuv([['k1', 'prea mult lipici'], ['k2', 'rola rulată strâmb'], ['k3', 'capătul lipit prea devreme']], 100, { m: 24, bg: '#fee2e2' }, 90);
const FLUTURE = coloanaCuv([['l1', 'aripile de sus: 2 picături mari'], ['l2', 'aripile de jos: 2 picături mici'], ['l3', 'corpul: un ochi lung'], ['l4', 'antenele: fâșii rulate doar la vârf']], 80, { m: 22 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm pe larg quillingul. Rulăm fâșii subțiri de hârtie și din ele facem flori, fluturi și felicitări în relief.' },
  { c: 'B', poza: 'arata', t: 'Numele vine din limba engleză, de la cuvântul pentru pana de gâscă. Demult, fâșiile se rulau pe o pană. Noi folosim un bețișor sau o unealtă cu o crestătură la vârf.', s: { obiecte: rand([['pana', '🪶', 'pana de demult'], ['betisor', '🥢', 'bețișorul de azi'], ['floare', '🌸', 'floare din fâșii']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe masă avem fâșii lungi și înguste de hârtie colorată, un bețișor și puțin lipici. Foarfeca are vârful rotund. Lucrarea o lipim pe un carton.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Pe ce rulăm fâșia de hârtie?', var: ['pe un bețișor', 'pe un pahar', 'pe o minge'], corect: 'pe un bețișor', bine: 'Corect! Bețișorul ține fâșia, iar noi o rulăm în jurul lui.', rau: 'Fâșia o rulăm pe un bețișor subțire, ca pe o pană de demult.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fâșiile le tăiem drept, după o linie trasă cu rigla. Toate au aceeași lățime, cam cât grosimea unui creion. Așa formele ies la fel de înalte pe carton.' },
  { c: 'B', poza: 'arata', t: 'Prindem capătul fâșiei pe bețișor și rulăm strâns, fără grabă. Marginile stau una peste alta, ca la un sul de bandă. Apoi scoatem ușor bețișorul.', s: { obiecte: RULAM } },
  { c: 'B', poza: 'arata', t: 'Dacă lipim capătul imediat, rola rămâne mică și tare. Ea se numește spirală strânsă. Dacă o lăsăm liberă, se desface puțin și se face mai mare. Aceasta este rola liberă.', s: { obiecte: ROLE } },
  { c: 'B', q: { text: 'Vrem o rolă mare, din care să facem o petală. Ce facem după ce scoatem bețișorul?', var: ['o lăsăm să se desfacă', 'o strângem tare', 'o udăm'], corect: 'o lăsăm să se desfacă', bine: 'Bravo! Rola liberă se desface puțin și devine mai mare. Abia apoi lipim capătul.', rau: 'Rola strânsă rămâne mică. O lăsăm să se desfacă puțin și abia apoi lipim capătul.' }, s: { obiecte: cu(ROLE, 'liber', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai e un secret: cu cât fâșia e mai lungă, cu atât rola iese mai mare. Pentru petale la fel de mari, tăiem fâșii la fel de lungi.' },
  { c: 'B', poza: 'arata', t: 'Din rola liberă facem forme, ciupind-o cu degetele. Picătura: ciupim rola de o singură parte. Iese un vârf, ca la o picătură de apă.', s: { obiecte: cu(FORME, 'fpic', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ochiul: ciupim rola de ambele părți, una în fața celeilalte. Iese o formă cu două vârfuri, ca un ochi sau ca o frunză.', s: { obiecte: cu(FORME, 'foch', { lumina: true }) } },
  { c: 'B', q: { text: 'Ciupim rola liberă de ambele părți. Ce formă iese?', var: ['ochiul', 'picătura', 'spirala'], corect: 'ochiul', bine: 'Corect! Două vârfuri, unul în fața celuilalt, fac ochiul.', rau: 'Ciupită de o parte, rola devine picătură. Ciupită de ambele părți, devine ochi.' } },
  { c: 'B', poza: 'arata', t: 'Pătratul: facem întâi un ochi. Îl rotim, ca vârfurile să stea sus și jos. Apoi îl ciupim și în stânga, și în dreapta. Iese o formă cu patru colțuri.', s: { obiecte: cu(FORME, 'fpat', { lumina: true }) } },
  { c: 'B', q: { text: 'Ciupim rola liberă în trei locuri. Ce formă iese?', var: ['triunghiul', 'pătratul', 'picătura'], corect: 'triunghiul', bine: 'Bravo! Trei ciupituri fac trei colțuri, adică un triunghi.', rau: 'Fiecare ciupitură face un colț. Trei colțuri înseamnă un triunghi.' }, s: { obiecte: cu(FORME, 'ftri', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem împreună o floare. Pentru mijloc, o spirală strânsă. Pentru petale, cinci picături. Pentru frunze, două ochiuri.', s: { obiecte: FLOARE } },
  { c: 'C', poza: 'gandeste', t: 'Am făcut cinci picături, dar una a ieșit mult mai mică decât celelalte.', s: { obiecte: cu(FLOARE, 'pet', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Probabil ai ciupit-o înainte să se desfacă destul. Lăsăm toate rolele pentru petale să se desfacă la fel de mult, apoi le ciupim. Așa ies petale egale.' },
  { c: 'B', poza: 'arata', t: 'Așezăm petalele în jurul spiralei, cu vârfurile spre mijloc. Le lipim pe carton cu un strop mic de lipici, pus pe marginea de jos.' },
  { c: 'B', q: { text: 'Cum așezăm vârfurile petalelor picătură?', var: ['spre mijlocul florii', 'spre margine', 'în sus'], corect: 'spre mijlocul florii', bine: 'Corect! Vârfurile se adună la mijloc, în jurul spiralei, iar petalele se deschid în afară.', rau: 'Vârfurile picăturilor stau spre mijloc, în jurul spiralei. Partea rotundă iese în afară, ca la o floare adevărată.' } },
  { c: 'C', poza: 'bucuros', t: 'Floarea mea are cinci petale roz, un mijloc galben și două frunze verzi!', s: { obiecte: [{ k: 'floareF', e: '🌸', x: 312, y: 160, m: 140 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea mult lipici. Hârtia se udă, se înmoaie și se pătează. Un strop mic, pus cu vârful bețișorului, ajunge.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rulăm strâmb. Dacă marginile nu stau una peste alta, rola iese ca o pâlnie. Rulăm încet și ținem fâșia dreaptă.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lipim capătul prea devreme. Rola rămâne strânsă și nu mai putem face picătura. Întâi o lăsăm să se desfacă, apoi lipim capătul.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Hârtia s-a udat și s-a pătat. Ce greșeală am făcut?', var: ['prea mult lipici', 'fâșie prea lungă', 'prea puțin lipici'], corect: 'prea mult lipici', bine: 'Bravo! Lipiciul mult udă hârtia. Un strop mic e de ajuns.', rau: 'Hârtia se udă și se pătează de la prea mult lipici. Punem doar un strop mic.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un fluture. Două picături mari sunt aripile de sus, iar două picături mici sunt aripile de jos. Corpul este un ochi lung. Antenele sunt două fâșii scurte, rulate doar la vârf.', s: { obiecte: FLUTURE } },
  { c: 'B', q: { text: 'Din ce formă facem aripile fluturelui?', var: ['din picături', 'din spirale strânse', 'din pătrate'], corect: 'din picături', bine: 'Corect! Picăturile au un capăt rotund și un vârf, ca aripile.', rau: 'Aripile le facem din picături, două mari și două mici. Corpul este un ochi lung.' } },
  { c: 'B', poza: 'arata', t: 'Lucrarea gata este în relief: formele ies din carton și se văd și din lateral. O putem pune pe o felicitare, pe o ramă sau pe un semn de carte.', s: { obiecte: rand([['fel', '💌', 'felicitare'], ['rama', '🖼️', 'ramă'], ['semn', '🔖', 'semn de carte']], 150, { m: 90 }) } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit, punem capacul pe lipici și strângem fâșiile rămase în cutie. Ne spălăm mâinile de lipici.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre quilling.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Quilling', randuri: ['Rulez fâșia strâns pe bețișor', 'Spirala strânsă și rola liberă', 'Picătura: un vârf · Ochiul: două vârfuri', 'Pătratul: patru colțuri · Triunghiul: trei', 'Un strop mic de lipici ajunge'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spirala strânsă e lipită imediat. Rola liberă o ciupim: de o parte e picătura, de ambele părți e ochiul, în trei locuri e triunghiul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La quilling, fâșiile de hârtie le...', null, 'rulăm', ['pictăm', 'coasem'], 'Quilling înseamnă fâșii de hârtie rulate.'),
    b('🌀 Rola strânsă și lipită imediat este...', 'Cum se numește rola strânsă și lipită imediat?', 'spirala strânsă', ['picătura', 'ochiul']),
    b('Rola ciupită de o singură parte este...', null, 'picătura', ['ochiul', 'spirala']),
    // mediu
    e('Rola ciupită de ambele părți este...', null, 'ochiul', ['picătura', 'triunghiul']),
    e('Rola ciupită în trei locuri este...', null, 'triunghiul', ['pătratul', 'ochiul']),
    e('Ca rola să iasă mai mare, folosim o fâșie mai...', null, 'lungă', ['scurtă', 'udă'], 'Cu cât fâșia e mai lungă, cu atât rola e mai mare.'),
    // de gândire
    e('Hârtia s-a pătat și s-a înmuiat. Am pus prea mult...', null, 'lipici', ['hârtie', 'creion'], 'Un strop mic de lipici e de ajuns.'),
    e('🦋 Aripile fluturelui le facem din...', 'Din ce formă facem aripile fluturelui?', 'picături', ['spirale strânse', 'pătrate'], 'Picătura are un capăt rotund și un vârf, ca o aripă.'),
  ];
}
