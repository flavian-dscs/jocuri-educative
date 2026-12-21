// Educație civică, clasa a IV-a (varianta Completă): Cum ne comportăm cu prietenii și în locuri publice – viața morală
// de zi cu zi; prietenia și grupul de prieteni (încredere, sprijin, sinceritate, respect); cum ne purtăm cu prietenii
// (ascultăm, împărțim, ne ținem cuvântul, ne cerem iertare, primim pe cel nou, spunem adevărul cu blândețe); presiunea
// grupului și refuzul („Nu, asta nu fac.”); locurile publice și regulile lor (politețe, liniște, rând, curățenie,
// semnele, bunurile publice, siguranța); exersăm: sortăm comportamente, piscina, vizita la spital; capcane: „aici nu mă
// cunoaște nimeni”, „dacă face prietenul meu, fac și eu”, „prietenii nu-și spun nu”, „prietenul meu e doar al meu”;
// aplicăm: regulile excursiei la muzeu. Întâmplare originală: „Ziua lui Rareș”.
// Varianta De bază: cl4-civica-comportament-prieteni-locuri-publice. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-prieteni-locuri-publice-complet', baza: 'cl4-civica-comportament-prieteni-locuri-publice', titlu: 'Cum ne comportăm cu prietenii și în locuri publice', icon: '🎭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-prieteni-locuri-publice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ZIUA = [ob('r', '🎂', 'ziua lui Rareș', 110, 150, 90), ob('p', '👫', 'Cezar, Tudora, Ioana', 270, 150, 90), ob('t', '🎭', 'teatrul de păpuși', 430, 110, 70), ob('pa', '🎠', 'apoi, caruselul', 430, 260, 60)];
const PRIETENIE = rand([['i', '🤝', 'încredere'], ['s', '💪', 'sprijin'], ['si', '🗣️', 'sinceritate'], ['r', '💛', 'respect']], 130, { m: 75 });
const CUM = coloanaCuv([['c1', '👂 ascult și împart'], ['c2', '🤞 mă țin de cuvânt'], ['c3', '🙏 îmi cer iertare'], ['c4', '🙋 îl primesc pe cel nou'], ['c5', '🗣️ spun adevărul, cu blândețe']], 50, { m: 22, bg: '#dcfce7' }, 62);
const PRESIUNE = [
  ob('grup', '👥', 'Hai, toți facem așa!', 200, 140, 100),
  ob('eu', '🧒', 'eu', 430, 140, 90),
  et('nu', 'Nu, asta nu fac.', 312, 290, '#bfdbfe', 28),
];
const PUBLICE = rand([['str', '🛣️', 'strada'], ['parc', '🌳', 'parcul'], ['teatru', '🎭', 'teatrul'], ['muzeu', '🏛️', 'muzeul'], ['spital', '🏥', 'spitalul'], ['pisc', '🏊', 'piscina']], 120, { m: 58 });
const REGULI = coloanaCuv([['r1', '👋 politețe: salut, te rog, mulțumesc'], ['r2', '🤫 liniște unde e nevoie'], ['r3', '🚶 aștept la rând'], ['r4', '🗑️ curățenie: gunoiul la coș'], ['r5', '🪧 respect semnele și bunurile tuturor']], 50, { m: 21, bg: '#dcfce7' }, 62);
const SEMNE = rand([['s1', '🤫', 'liniște'], ['s2', '🚫', 'nu atingeți'], ['s3', '🔕', 'fără sonor'], ['s4', '🚷', 'accesul interzis']], 150, { m: 75 });
const SORTARE = coloanaCuv([
  ['s1', 'O chem pe Tudora, colega nouă, în joc.'],
  ['s2', 'Lipesc guma de mestecat sub scaunul din sală.'],
  ['s3', 'Îi spun vânzătoarei: Bună ziua! și Mulțumesc!'],
  ['s4', 'Îi spun prietenului: Nu-ți mai dau caietul!'],
], 70, { m: 20 }, 75);
const EXCURSIE = coloanaCuv([['e1', '🚌 În autocar: stau la locul meu.'], ['e2', '🏛️ În muzeu: privesc, nu ating.'], ['e3', '👂 Ascult ghidul până la capăt.'], ['e4', '👫 Rămân lângă grupul meu.'], ['e5', '🗑️ Las fiecare loc curat.']], 50, { m: 21, bg: '#fffbea' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre cum ne purtăm cu prietenii și în locurile publice, acolo unde suntem împreună cu mulți oameni pe care nu-i cunoaștem.', s: { obiecte: rand([['pr', '👫', 'prietenii'], ['oras', '🏙️', 'locurile publice']], 160, { m: 120 }) } },
  { c: 'B', poza: 'arata', t: 'Rareș își serbează ziua cu trei prieteni: Cezar, Ioana și Tudora, care e nouă în grup. Tatăl lui îi duce la teatrul de păpuși, apoi în parc, la carusel.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'La teatru, Cezar vorbește tare și râde de rochia Tudorei. La carusel, coada e lungă. Cezar zice: Hai să trecem pe sub bandă, în față! Toți facem așa!', s: { obiecte: cu(ZIUA, 'p', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cezar e prietenul lor. Dacă nu-l ascultă, se supără. Ce ar trebui să facă ceilalți?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, prietenia. Prietenii au încredere unul în altul, se sprijină, își spun adevărul și se respectă. Prietenia nu se cumpără și nu se poruncește. Se construiește în timp, prin fapte.', s: { obiecte: PRIETENIE } },
  { c: 'B', poza: 'arata', t: 'Cu prietenii ascultăm și împărțim. Ne ținem de cuvânt. Ne cerem iertare când greșim. Îl primim pe cel nou în grup. Și ne spunem adevărul, dar cu blândețe.', s: { obiecte: CUM } },
  { c: 'B', q: { text: 'Tudora e nouă în grup și stă deoparte. Ce face un grup de prieteni buni?', var: ['o cheamă lângă ei', 'o lasă deoparte', 'râde de ea'], corect: 'o cheamă lângă ei', bine: 'Corect! Un grup bun de prieteni îl primește pe cel nou.', rau: 'Dacă o lași deoparte sau râzi de ea, se simte singură. Grupul bun o cheamă lângă el.' } },
  { c: 'B', poza: 'arata', t: 'Uneori simți că trebuie să faci ce fac ceilalți, ca să fii primit în grup. Asta se numește presiunea grupului. Când Cezar a spus Toți facem așa, voia tocmai să-i convingă pe ceilalți.', s: { obiecte: PRESIUNE } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Ioana a spus: Nu, asta nu fac. E rândul celor care așteaptă. Rareș a fost de acord, iar Cezar a rămas cu ei la coadă. Un prieten adevărat nu te pune să faci ceva nedrept.', s: { obiecte: cu(PRESIUNE, 'nu', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este presiunea grupului?', var: ['simți că trebuie să faci ce fac alții', 'un joc cu mingea', 'o regulă a școlii'], corect: 'simți că trebuie să faci ce fac alții', bine: 'Corect! Poți să-i spui nu, mai ales când grupul vrea să facă ceva greșit.', rau: 'Presiunea grupului este când simți că trebuie să faci ce fac alții, ca să fii primit. Îi poți spune nu.' } },
  { c: 'B', poza: 'arata', t: 'Acum, locurile publice. Sunt locuri folosite de toți: strada, parcul, teatrul, muzeul, spitalul, piscina. Acolo nu suntem singuri, așa că ne purtăm astfel încât să fie bine pentru toată lumea.', s: { obiecte: PUBLICE } },
  { c: 'B', poza: 'arata', t: 'Regulile din locurile publice se aseamănă: suntem politicoși, păstrăm liniștea unde e nevoie, așteptăm la rând, aruncăm gunoiul la coș, respectăm semnele și bunurile tuturor.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Multe reguli sunt arătate prin semne: păstrați liniștea, nu atingeți, telefonul fără sonor, accesul interzis. Semnele vorbesc pentru toți, chiar și pentru cei care nu știu limba noastră.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut la piscină un semn cu un om care aleargă, tăiat cu o linie roșie. Înseamnă că nu ai voie să alergi!' },
  { c: 'B', q: { text: 'La intrarea în muzeu vezi semnul 🚫 lângă vitrine. Ce înseamnă?', var: ['nu atingeți', 'aici se mănâncă', 'aici se aleargă'], corect: 'nu atingeți', bine: 'Corect! Exponatele sunt fragile și trebuie păstrate pentru cei care vin după noi.', rau: 'Semnul acesta arată ceva interzis. Lângă vitrine înseamnă: nu atingeți.' }, s: { obiecte: cu(SEMNE, 's2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru comportamente. Care sunt potrivite și care nu?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia sunt potrivite. A doua nu, pentru că strică scaunul și murdărește. A patra... e puțin cam urât spusă.' },
  { c: 'B', poza: 'arata', t: 'Bine gândit! La a patra, poate prietenul chiar copia. Dar adevărul se poate spune cu blândețe: Hai să facem exercițiul împreună, să-l înțelegi și tu. Așa rămâneți prieteni și îl ajuți cu adevărat.', s: { obiecte: cu(SORTARE, ['s1', 's3'], { bg: '#bbf7d0' }).map((o) => (o.k === 's2' ? { ...o, bg: '#fecaca' } : o.k === 's4' ? { ...o, bg: '#fde68a' } : o)) } },
  { c: 'B', q: { text: 'La piscină, ce e potrivit?', var: ['merg încet pe margine', 'alerg pe margine', 'îi împing pe alții în apă'], corect: 'merg încet pe margine', bine: 'Corect! Marginea udă e alunecoasă. Mergem încet, ca să nu se lovească nimeni.', rau: 'Pe marginea udă se alunecă ușor, iar împinsul e periculos. Mergi încet.' } },
  { c: 'B', q: { text: 'O vizitezi pe bunica la spital. Cum te porți?', var: ['vorbesc încet', 'mă joc cu mingea pe hol', 'pornesc muzica tare'], corect: 'vorbesc încet', bine: 'Bravo! La spital, oamenii bolnavi au nevoie de liniște ca să se odihnească.', rau: 'La spital sunt oameni bolnavi care au nevoie de odihnă. Vorbești încet.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Aici nu mă cunoaște nimeni, deci pot face ce vreau. Dar oamenii din jur sunt la fel de importanți, chiar dacă nu-i cunoști. Purtarea frumoasă nu e doar pentru cei cunoscuți.', s: { obiecte: [et('n1', 'Aici nu mă cunoaște nimeni!', 312, 110, '#fee2e2', 26), et('n2', 'Toți oamenii contează.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Dacă face prietenul meu, fac și eu. Când Cezar a râs de rochia Tudorei, ceilalți puteau să râdă și ei, ca să nu iasă din grup. Dar o faptă urâtă rămâne urâtă, oricine ar face-o.', s: { obiecte: [et('n3', 'Dacă face el, fac și eu.', 312, 110, '#fee2e2', 26), et('n4', 'Eu aleg ce fac.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Prietenul tău râde de un copil. Ce faci?', var: ['nu râd și îi spun să se oprească', 'râd și eu', 'filmez ca să râdă și alții'], corect: 'nu râd și îi spun să se oprească', bine: 'Corect! Tu alegi ce faci, nu grupul. Și poate și prietenul tău se oprește.', rau: 'Dacă râzi sau filmezi, faci și tu același rău. Nu râzi și îi spui să se oprească.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Prietenii nu-și spun nu. Ba da! Un prieten adevărat îți spune nu când vrei să faci ceva greșit. Și tu poți să-i spui nu lui. Prietenia rezistă la un nu spus la timp.', s: { obiecte: [et('nu', 'Nu, asta nu fac.', 312, 120, '#bfdbfe', 30), ob('pr', '🤝', 'prietenia rămâne', 312, 250, 70)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci Ioana a fost o prietenă bună pentru Cezar tocmai când i-a spus nu. L-a oprit să facă o nedreptate.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Prietenul meu e doar al meu. Unii copii se supără dacă prietenul lor se joacă și cu altcineva. Dar prietenia nu e o cușcă. Poți avea mai mulți prieteni, iar el, la fel.', s: { obiecte: [ob('c', '🔒', 'doar al meu?', 200, 150, 90), ob('l', '👫👫', 'mai mulți prieteni', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Prietena ta cea mai bună se joacă azi cu o colegă nouă. Ce faci?', var: ['mă alătur și eu jocului', 'mă supăr și nu mai vorbesc cu ea', 'îi cer să aleagă între noi'], corect: 'mă alătur și eu jocului', bine: 'Bravo! Prietenia nu se micșorează când mai vine cineva. Poate câștigi și tu o prietenă.', rau: 'Supărarea și alegerea forțată strică prietenia. Te alături jocului, iar prietenia rămâne.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, un plan pentru o excursie a clasei la muzeu. Scrieți împreună regulile, ca să fie bine pentru toți: în autocar, în muzeu și pe drum.', s: { obiecte: EXCURSIE } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș mai adăuga: îi mulțumim ghidului la sfârșit. Și șoferului de autocar!' },
  { c: 'B', q: { text: 'În muzeu, te-ai pierdut de grup. Ce faci?', var: ['rămân pe loc și cer ajutorul unui angajat', 'plec singur acasă', 'ies afară să caut grupul'], corect: 'rămân pe loc și cer ajutorul unui angajat', bine: 'Corect! Angajații muzeului te pot ajuta să-ți găsești grupul. Nu pleci singur.', rau: 'Să pleci singur e periculos. Rămâi pe loc și ceri ajutorul unui angajat al muzeului.' } },
  { c: 'B', poza: 'bucuros', t: 'Și ziua lui Rareș? La sfârșit, Cezar i-a spus Tudorei: Îmi pare rău pentru ce am zis la teatru. Rochia ta e frumoasă. Iar Tudora a devenit și ea o prietenă a grupului.', s: { obiecte: [ob('gr', '👫👫', 'prietenii', 312, 150, 120), ob('t', '🎂', '', 312, 290, 60)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne comportăm cu prietenii și în locurile publice.', s: { obiecte: [], card: { titlu: '⭐ Cu prietenii și în locuri publice', randuri: ['Prietenia: încredere, sprijin, sinceritate, respect.', 'Îl primesc pe cel nou și spun adevărul cu blândețe.', 'La presiunea grupului pot spune: Nu, asta nu fac.', 'În locuri publice: politețe, liniște, rând, curățenie, semne.', 'Toți oamenii contează, chiar dacă nu-i cunosc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cu prietenii și în locurile publice ne purtăm așa încât să fie bine pentru toți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă un loc public?', null, 'un loc folosit de toți', ['camera mea', 'un loc secret']),
    b('Pe ce se sprijină prietenia?', null, 'pe încredere', ['pe cadouri scumpe', 'pe porunci']),
    b('La spital:', null, 'vorbim încet', ['strigăm', 'ne jucăm cu mingea']),
    // mediu
    e('Simți că trebuie să faci ce fac ceilalți ca să fii primit. Aceasta este:', null, 'presiunea grupului', ['prietenia', 'politețea'], 'La presiunea grupului poți spune nu.'),
    e('Semnul 🔕 înseamnă:', null, 'telefonul fără sonor', ['telefonul tare', 'aici se cântă'], 'Semnele arată regulile pentru toți.'),
    e('Un prieten copiază mereu tema ta. Cum îi spui adevărul cu blândețe?', null, 'Hai s-o facem împreună!', ['Ești leneș!', 'Nu mai ești prietenul meu!'], 'Adevărul spus cu blândețe ajută și păstrează prietenia.'),
    // de gândire
    e('Într-un oraș străin nu te cunoaște nimeni. Cum te porți?', null, 'la fel de frumos', ['cum vreau eu', 'mai urât'], 'Toți oamenii contează, chiar dacă nu-i cunoști.'),
    e('Prietenul tău se joacă și cu alți copii. E bine?', null, 'da, putem avea mai mulți prieteni', ['nu, e doar al meu'], 'Prietenia nu e o cușcă.'),
  ];
}
