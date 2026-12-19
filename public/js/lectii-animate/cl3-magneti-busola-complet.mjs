// Științe ale naturii, clasa a III-a (varianta Completă): Magneții și busola – reguli de siguranță (nu se înghit, departe
// de telefoane și carduri, ciupesc degetele); materialele magnetice (fier, oțel, nichel, cobalt) și cele care nu sunt
// atrase (aluminiu, cupru, aur, lemn, plastic, sticlă); formele magneților și polii; câmpul magnetic văzut cu pilitură
// închisă într-o cutie; forța magnetică trece prin sticlă, apă și hârtie; magnetizarea (lanțul de agrafe, acul de oțel);
// polii nu se despart; busola: Pământul ca un magnet uriaș, busola în castron, cadranul, cum ținem și cum orientăm busola;
// exersăm: punctele cardinale când ne întoarcem, orientarea după Soare; capcanele (busola lângă fier, mărimea nu arată
// puterea, nu tot ce e argintiu e atras); aplicăm: agrafele din nisip, electromagnetul, magneții din jurul nostru.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-magneti-busola-complet', baza: 'cl3-magneti-busola', titlu: 'Magneții și busola', icon: '🧭', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-magneti-busola'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// un magnet bară: polul nord roșu, polul sud albastru
const pol = (k, w, x, y, m = 30) => ({ k, w, box: true, m, x, y, bg: w === 'N' ? '#fca5a5' : '#93c5fd' });
const bara = (k, x, y, m = 30) => [pol(k + 'n', 'N', x - 30, y, m), pol(k + 's', 'S', x + 30, y, m)];

const START = [ob('mg', '🧲', 'magnetul', 200, 160, 110), ob('bs', '🧭', 'busola', 424, 160, 110)];
const SIGURANTA = [
  ob('s1', '👄', 'nu în gură', 110, 130, 76), ob('s2', '📱', 'departe de telefoane', 312, 130, 76), ob('s3', '💳', 'departe de carduri', 514, 130, 76),
  et('s4', 'Atenție la degete: magneții puternici ciupesc!', 312, 300, '#fecaca', 22),
];
const MATERIALE = [
  et('h1', 'ATRASE de magnet', 160, 55, '#bbf7d0', 24), et('h2', 'NEATRASE', 464, 55, '#fecaca', 24),
  et('a1', 'fierul', 160, 120, '#f8fafc'), et('a2', 'oțelul', 160, 180, '#f8fafc'), et('a3', 'nichelul', 160, 240, '#f8fafc'), et('a4', 'cobaltul', 160, 300, '#f8fafc'),
  et('n1', 'aluminiul, cuprul, aurul', 464, 120, '#f8fafc'), et('n2', 'lemnul, plasticul', 464, 180, '#f8fafc'), et('n3', 'sticla, hârtia', 464, 240, '#f8fafc'),
  et('def', 'materiale magnetice', 160, 360, '#bbf7d0', 20),
];
const FORME = [...bara('b', 110, 140), ob('pot', '🧲', '', 312, 140, 90), { k: 'in', w: '◯', x: 514, y: 140, m: 80, c: '#64748b' }, et('l1', 'bară', 110, 240), et('l2', 'potcoavă', 312, 240), et('l3', 'inel', 514, 240), et('pp', 'Orice magnet: pol nord și pol sud', 312, 330, '#bfdbfe', 22)];
const CAMP = [...bara('b', 312, 190, 34), { k: 'c1', w: '⌒⌒⌒⌒⌒', x: 312, y: 120, m: 44, c: '#475569' }, { k: 'c2', w: '⌣⌣⌣⌣⌣', x: 312, y: 260, m: 44, c: '#475569' }, et('cm', 'câmpul magnetic: cel mai puternic la poli', 312, 345, '#bbf7d0', 22), et('cut', 'pilitura stă în cutie închisă', 312, 45, '#f8fafc', 20)];
const PAHAR = [ob('ph', '🥛', 'pahar cu apă', 250, 150, 130), ob('ag', '📎', '', 250, 170, 40), ob('mg', '🧲', 'magnetul, pe afară', 430, 150, 80), et('tr', 'trece prin sticlă, apă și hârtie', 312, 320, '#bbf7d0', 22)];
const LANT = [ob('mg', '🧲', '', 160, 60, 80), ob('a1', '📎', '', 160, 140, 50), ob('a2', '📎', '', 160, 200, 50), ob('a3', '📎', '', 160, 260, 50), ob('ac', '🪡', 'acul de oțel', 450, 130, 90), et('fr', 'frecat în același sens', 450, 260, '#fde68a', 20)];
const RUPT = [...bara('x', 200, 160), ...bara('y', 424, 160), et('rp', 'un magnet rupt = doi magneți', 312, 290, '#fde68a', 24)];
const CASTRON = [ob('cs', '🥣', 'castron cu apă', 312, 180, 140), ob('ac', '🪡', '', 312, 120, 70), et('dp', 'acul stă pe un dop de plută care plutește', 312, 330, '#bbf7d0', 20)];
const ROZA = [
  { k: 'bus', e: '🧭', x: 312, y: 190, m: 120 },
  et('pn', 'N', 312, 60, '#fca5a5', 30), et('ps', 'S', 312, 325, '#93c5fd', 30),
  et('pe', 'E', 470, 190, '#e5e7eb', 30), et('pv', 'V', 154, 190, '#e5e7eb', 30),
];
const FOLOSIM = [
  et('f1', '1. O ținem orizontal, în palmă.', 312, 90, '#f8fafc', 22),
  et('f2', '2. Departe de fier și de magneți.', 312, 170, '#f8fafc', 22),
  et('f3', '3. Așteptăm să se oprească acul.', 312, 250, '#f8fafc', 22),
  et('f4', '4. Rotim busola: litera N sub vârful roșu.', 312, 330, '#bbf7d0', 22),
];
const COPIL = (spre) => [...ROZA, ob('cp', '🧍', 'privești spre ' + spre, 560, 330, 50)];
const SOARE = [ob('r', '🌅', 'dimineața: est', 110, 150, 90), ob('p', '☀️', 'la prânz: sud', 312, 150, 90), ob('a', '🌇', 'seara: vest', 514, 150, 90)];
const PUTERE = [ob('m1', '🧲', 'magnet mare: 3 agrafe', 180, 140, 110), ob('m2', '🧲', 'magnet mic: 8 agrafe', 444, 160, 50), et('pt', 'Puterea o aflăm încercând, nu după mărime.', 312, 310, '#fde68a', 22)];
const NISIP = [ob('ns', '🏖️', 'nisip cu agrafe', 170, 150, 100), ob('pg', '🛍️', 'magnetul în pungă', 454, 150, 90), et('sp', 'Scoatem magnetul din pungă: agrafele cad.', 312, 310, '#bbf7d0', 22)];
const IN_JUR = rand([['j1', '🚪', 'ușa frigiderului'], ['j2', '🎧', 'căștile'], ['j3', '🏗️', 'electromagnetul'], ['j4', '🚄', 'trenul pe magneți']], 150, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Din clasa a doua știi că magnetul atrage fierul și că are doi poli. Azi aflăm ce materiale atrage, cât de departe ajunge puterea lui și cum ne arată drumul, cu ajutorul busolei.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Îmi amintesc: polii diferiți se atrag, iar polii la fel se resping. Dar cum poate un magnet să ne arate drumul?' },
  { c: 'B', poza: 'arata', t: 'Vom descoperi îndată. Mai întâi, regulile de siguranță. Magneții mici nu se bagă niciodată în gură, pentru că sunt foarte periculoși dacă îi înghițim. Îi ținem departe de telefoane, tablete și carduri, pe care le pot strica, și avem grijă la degete.', s: { obiecte: SIGURANTA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Magnetul atrage fierul și oțelul, din care sunt făcute cuiele, agrafele și acele. Mai atrage nichelul și cobaltul. Aceste materiale se numesc materiale magnetice. Aluminiul, cuprul și aurul sunt și ele metale, dar magnetul nu le atrage.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Care obiect este atras de magnet?', var: ['un cui de oțel', 'o doză de aluminiu', 'o sârmă de cupru'], corect: 'un cui de oțel', bine: 'Bravo! Oțelul este făcut mai ales din fier, deci este un material magnetic.', rau: 'Aluminiul și cuprul sunt metale, dar magnetul nu le atrage. Cuiul de oțel, făcut mai ales din fier, este atras.' }, s: { obiecte: MATERIALE } },
  { c: 'B', poza: 'arata', t: 'Magneții au forme diferite: bară, potcoavă, inel sau disc, ca magneții de pe frigider. Oricare ar fi forma, fiecare magnet are un pol nord și un pol sud. La poli, magnetul atrage cel mai tare.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Puterea magnetului se simte și în jurul lui, fără să-l atingem. Locul acesta se numește câmpul magnetic. Îl vedem cu pilitură de fier, adică firicele mici de fier, închise într-o cutie de plastic. Punem cutia peste magnet, iar pilitura se așază în linii curbe, de la un pol la celălalt.', s: { obiecte: CAMP } },
  { c: 'B', poza: 'arata', t: 'Liniile sunt cele mai dese la poli, unde câmpul e cel mai puternic. Câmpul magnetic trece și prin multe materiale. Pune o agrafă într-un pahar cu apă și plimbă magnetul pe afară, lângă sticlă: agrafa îl urmează!', s: { obiecte: PAHAR } },
  { c: 'B', q: { text: 'Agrafa stă pe fundul unui pahar cu apă. O poate mișca magnetul prin sticlă?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Câmpul magnetic trece prin sticlă și prin apă. De aceea magnetul de frigider ține și un desen prins sub el.', rau: 'Câmpul magnetic trece prin sticlă, apă și hârtie. Agrafa urmează magnetul chiar dacă nu îl atinge.' } },
  { c: 'B', poza: 'arata', t: 'Un magnet poate face din fier un magnet. O agrafă lipită de magnet atrage altă agrafă, iar aceea pe următoarea: se formează un lanț. Cu ajutorul unui adult, frecăm și un ac de cusut cu un capăt al magnetului, de vreo treizeci de ori, mereu în același sens. Acul devine magnet și ridică singur o agrafă: l-am magnetizat.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Și dacă rupem un magnet în două? Nu obținem un pol nord separat de un pol sud. Obținem doi magneți mai mici, fiecare cu pol nord și pol sud. Polii unui magnet nu se pot despărți.', s: { obiecte: RUPT } },
  { c: 'B', q: { text: 'Rupem un magnet bară în două. Câți poli are fiecare bucată?', var: ['doi poli', 'un singur pol', 'niciun pol'], corect: 'doi poli', bine: 'Bravo! Fiecare bucată devine un magnet întreg, cu pol nord și pol sud.', rau: 'Polii nu se pot despărți. Fiecare bucată devine un magnet mai mic, cu doi poli: nord și sud.' }, s: { obiecte: RUPT } },
  { c: 'B', poza: 'arata', t: 'Acum busola. Pământul se poartă ca un magnet uriaș. De aceea, un ac magnetizat pus pe un dop de plută, care plutește într-un castron cu apă, se rotește și se oprește mereu pe direcția dintre nord și sud.', s: { obiecte: CASTRON } },
  { c: 'B', poza: 'arata', t: 'Busola adevărată are un ac magnetic ușor, cu vârful colorat, de obicei roșu, care arată spre nord. Sub ac este cadranul, cu punctele cardinale: litera N pentru nord, S pentru sud, E pentru est și V pentru vest.', s: { obiecte: ROZA } },
  { c: 'B', poza: 'arata', t: 'Cum folosim busola? O ținem orizontal, departe de fier și de magneți, și așteptăm să se oprească acul. Apoi rotim încet busola, până când litera N de pe cadran ajunge sub vârful roșu. Acum busola este orientată.', s: { obiecte: FOLOSIM } },
  { c: 'B', q: { text: 'Spre ce arată vârful colorat al acului busolei?', var: ['spre nord', 'spre sud', 'spre est'], corect: 'spre nord', bine: 'Corect! Vârful colorat arată nordul. Rotim busola până când litera N ajunge sub el.', rau: 'Vârful colorat al acului arată mereu spre nord, iar celălalt capăt spre sud.' }, s: { obiecte: ROZA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum te orientezi tu. Cu fața spre nord, ai sudul în spate, estul la dreapta și vestul la stânga. Dar dacă te întorci cu fața spre est, ce se schimbă?', s: { obiecte: COPIL('est') } },
  { c: 'C', poza: 'gandeste', t: 'Dacă privesc spre est, nordul e la stânga mea, iar sudul la dreapta. Vestul a rămas în spatele meu.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Când te întorci, punctele cardinale rămân pe loc. Se schimbă doar ce ai tu în față, în spate, la dreapta și la stânga.', s: { obiecte: cu(COPIL('est'), 'pe', { lumina: true }) } },
  { c: 'B', q: { text: 'Stai cu fața spre sud. Ce ai la dreapta?', var: ['vestul', 'estul', 'nordul'], corect: 'vestul', bine: 'Bravo! Cu fața spre sud, ai vestul la dreapta, estul la stânga și nordul în spate.', rau: 'Cu fața spre sud, totul se întoarce: la dreapta e vestul, la stânga estul, iar în spate nordul.' }, s: { obiecte: COPIL('sud') } },
  { c: 'B', poza: 'arata', t: 'Ne putem orienta și fără busolă, după Soare. Dimineața, Soarele răsare în partea de est, iar seara apune în partea de vest. La prânz, în țara noastră, Soarele se vede spre sud.', s: { obiecte: SOARE } },
  { c: 'B', q: { text: 'Dimineața privești spre Soarele care răsare. Încotro privești?', var: ['spre est', 'spre vest', 'spre nord'], corect: 'spre est', bine: 'Corect! Soarele răsare la est. Atunci vestul e în spatele tău, nordul la stânga, iar sudul la dreapta.', rau: 'Soarele răsare în partea de est și apune în partea de vest. Dimineața privești deci spre est.' }, s: { obiecte: SOARE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: busola greșește lângă fier și lângă magneți. Ține-o lângă un magnet sau lângă un cui și acul se întoarce spre ele, nu spre nord. De aceea o folosim departe de astfel de obiecte.', s: { obiecte: [ob('bs', '🧭', 'busola', 220, 150, 100), ob('mg', '🧲', 'magnet prea aproape', 420, 150, 80), et('gr', 'acul arată greșit', 312, 300, '#fecaca', 24)] } },
  { c: 'B', q: { text: 'Așezi busola chiar lângă un magnet. Ce se întâmplă?', var: ['arată greșit', 'arată mai bine', 'nu se schimbă nimic'], corect: 'arată greșit', bine: 'Bravo! Magnetul de lângă ea atrage acul busolei, care nu mai arată nordul.', rau: 'Acul busolei este un mic magnet. Un magnet apropiat îl atrage, așa că busola arată greșit.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un magnet mare nu este neapărat mai puternic. Un magnet mic poate ridica mai multe agrafe decât unul mare de frigider. Puterea o aflăm încercând: numărăm câte agrafe ridică fiecare.', s: { obiecte: PUTERE } },
  { c: 'B', q: { text: 'Cum aflăm care magnet este mai puternic?', var: ['numărăm agrafele ridicate', 'ne uităm la mărime', 'ne uităm la culoare'], corect: 'numărăm agrafele ridicate', bine: 'Corect! Mărimea și culoarea nu ne spun nimic. Magnetul care ridică mai multe agrafe este mai puternic.', rau: 'Un magnet mic poate fi mai puternic decât unul mare. Aflăm încercând: numărăm câte agrafe ridică fiecare.' }, s: { obiecte: PUTERE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu tot ce e argintiu și lucios este atras. O doză de aluminiu arată ca fierul, dar magnetul nu o atrage. Ca să afli dacă un obiect e din fier, nu te uiți la el: încerci cu magnetul.', s: { obiecte: [ob('dz', '🥫', 'doza de aluminiu: nu', 200, 150, 90), ob('cu', '🔩', 'șurubul de oțel: da', 424, 150, 90)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din viața reală. Mara a vărsat o cutie de agrafe în nisipul de la locul de joacă. Cum le strânge repede, fără să le caute una câte una?', s: { obiecte: NISIP.filter((o) => o.k === 'ns') } },
  { c: 'C', poza: 'gandeste', t: 'Cu un magnet! Îl plimb prin nisip, iar agrafele de oțel se lipesc de el. Nisipul nu e atras, deci rămâne jos.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un truc: pune magnetul într-o pungă de plastic și plimbă punga prin nisip. Deasupra cutiei, scoți magnetul din pungă, iar agrafele cad singure înăuntru.', s: { obiecte: NISIP } },
  { c: 'B', poza: 'arata', t: 'La fel lucrează centrele de reciclare. Electromagneții, magneți care funcționează doar cât trece curentul electric prin ei, ridică fierul vechi și îl separă de restul deșeurilor. Magneți sunt și în ușa frigiderului, în căști și chiar sub unele trenuri foarte rapide, care plutesc deasupra șinei.', s: { obiecte: IN_JUR } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Magnetul atrage doar unele metale, iar busola, ținută departe de fier, îmi arată nordul.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit azi despre magneți și busolă.', s: { obiecte: [], card: { titlu: '⭐ Magneții și busola', randuri: ['Magnetul atrage fierul, oțelul, nichelul și cobaltul, dar nu aluminiul sau cuprul.', 'Câmpul magnetic e cel mai puternic la poli și trece prin sticlă, apă și hârtie.', 'Un ac de oțel frecat cu magnetul devine magnet. Polii nu se pot despărți.', 'Vârful colorat al busolei arată nordul. Busola stă departe de fier și de magneți.', 'Magneții nu se bagă în gură și stau departe de telefoane și carduri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Magnetul atrage fierul și oțelul. Vârful colorat al busolei arată nordul. Cu fața spre nord, estul e la dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce material este atras de magnet?', null, 'fierul', ['lemnul', 'plasticul']),
    b('Spre ce punct cardinal arată vârful colorat al busolei?', null, 'spre nord', ['spre sud', 'spre est']),
    b('Cum se numește locul din jurul magnetului unde se simte puterea lui?', null, 'câmpul magnetic', ['polul nord', 'cadranul'], 'Câmpul magnetic este locul din jurul magnetului unde se simte puterea lui.'),
    // mediu
    e('Care metal nu este atras de magnet?', null, 'aluminiul', ['fierul', 'nichelul'], 'Fierul, oțelul, nichelul și cobaltul sunt atrase. Aluminiul, cuprul și aurul nu.'),
    e('Stai cu fața spre est. Ce ai în spate?', null, 'vestul', ['nordul', 'sudul'], 'Estul și vestul sunt opuse. Cu fața spre est, vestul este în spate.'),
    e('Ai amestecat cuie de oțel cu nasturi de plastic. Cum le separi repede?', null, 'cu un magnet', ['cu apă', 'cu o lupă'], 'Magnetul ridică doar cuiele de oțel. Nasturii de plastic rămân pe loc.'),
    // de gândire
    e('Un magnet mic ridică 9 agrafe, iar unul mare ridică 4. Care este mai puternic?', 'Un magnet mic ridică nouă agrafe, iar unul mare ridică patru. Care este mai puternic?', 'cel mic', ['cel mare', 'sunt la fel'], 'Puterea unui magnet nu depinde de mărime. Mai puternic este cel care ridică mai multe agrafe.'),
    e('Seara privești spre Soarele care apune. Ce ai la dreapta?', null, 'nordul', ['sudul', 'estul'], 'Soarele apune la vest. Cu fața spre vest, nordul e la dreapta, iar sudul la stânga.'),
  ];
}
