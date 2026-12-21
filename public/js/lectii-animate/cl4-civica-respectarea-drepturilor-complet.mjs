// Educație civică, clasa a IV-a (varianta Completă): Când sunt respectate și când sunt încălcate drepturile copilului.
// Consiliul copiilor – drept respectat și drept încălcat; exemple pe fiecare drept (educație, sănătate, joacă și odihnă,
// protecție, opinie, tratament egal, nume); drepturile pot fi încălcate și de alți copii; ce face copilul: spune unui
// adult de încredere (părinte, învățător, consilierul școlii, medic), dacă nu e ascultat spune altuia, nu e vina lui,
// la pericol adultul sună la 112; reprezentanții: simularea alegerii reprezentantului clasei (candidați, propuneri,
// campanie corectă, vot secret, numărarea voturilor, majoritatea), consiliul elevilor, consiliul copiilor din unele
// orașe; exersăm: sortăm situații, ordinea pașilor alegerii; capcane: o limită pusă de părinți nu e o încălcare,
// secretul care te apasă, votul dat doar prietenului, promisiunile imposibile, respectăm rezultatul; aplicăm: alegerile
// din clasa ta. Varianta De bază: cl4-civica-respectarea-drepturilor. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respectarea-drepturilor-complet', baza: 'cl4-civica-respectarea-drepturilor', titlu: 'Când sunt respectate și când sunt încălcate drepturile copilului. Consiliul copiilor', icon: '🗳️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respectarea-drepturilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DREPTURI = [
  ...rand([['d1', '🪪', 'nume'], ['d2', '👨‍👩‍👧', 'familie'], ['d3', '📚', 'educație'], ['d4', '🩺', 'sănătate']], 100, { m: 62 }),
  ...rand([['d5', '⚽', 'joacă și odihnă'], ['d6', '🛡️', 'protecție'], ['d7', '💬', 'opinie']], 250, { m: 62 }),
];
const DEF = [et('r', 'Respectat: copilul primește ce i se cuvine.', 312, 120, '#bbf7d0', 22), et('i', 'Încălcat: dreptul îi e luat sau nu i se dă.', 312, 220, '#fecaca', 22)];
const DOUA = [
  et('r', 'RESPECTAT ✅', 160, 50, '#bbf7d0'), et('i', 'ÎNCĂLCAT ❌', 464, 50, '#fecaca'),
  ...coloanaCuv([['r1', 'merge la școală'], ['r2', 'e dus la medic'], ['r3', 'are timp de joacă'], ['r4', 'e ascultat']], 120, { m: 19, bg: '#dcfce7' }, 60, 160),
  ...coloanaCuv([['i1', 'e pus să muncească greu'], ['i2', 'e jignit sau lovit'], ['i3', 'e lăsat deoparte'], ['i4', 'nu e ascultat niciodată']], 120, { m: 19, bg: '#fee2e2' }, 60, 464),
];
const ADULTI = rand([['p', '👨‍👩‍👧', 'părinții'], ['inv', '👩‍🏫', 'învățătoarea'], ['cons', '🧑‍💼', 'consilierul școlii'], ['med', '🧑‍⚕️', 'medicul']], 150, { m: 70 });
const PASII_VOT = coloanaCuv([['v1', '1. 🙋 Candidații se anunță.'], ['v2', '2. 📢 Își spun propunerile.'], ['v3', '3. 🗳️ Votăm secret.'], ['v4', '4. 🔢 Numărăm voturile.'], ['v5', '5. 🏅 Câștigă cine are cele mai multe.']], 50, { m: 21, bg: '#fffbea' }, 62);
const CANDIDATI = [
  ...rand([['c1', '👧', 'Ana: raft cu cărți'], ['c2', '🧒', 'Luca: turneu de șah'], ['c3', '👧', 'Sara: flori în curte']], 120, { m: 70 }),
  ob('urna', '🗳️', 'vot secret', 312, 270, 70),
];
const REZULTAT = [
  et('t', 'Rezultatul: 24 de voturi', 312, 50, '#fde68a', 24),
  et('a', 'Ana: 11', 312, 130, '#bbf7d0', 26), et('l', 'Luca: 9', 312, 200, '#fffbea', 26), et('s', 'Sara: 4', 312, 270, '#fffbea', 26),
];
const SORTARE = coloanaCuv([
  ['s1', 'Mihai are timp liber după teme.'],
  ['s2', 'Colegii îi spun Iuliei mereu o poreclă urâtă.'],
  ['s3', 'Medicul îi explică Dariei tratamentul.'],
  ['s4', 'Lui Petru nu i se dă voie să joace pentru că e nou.'],
], 70, { m: 20 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vedem pe larg când sunt respectate și când sunt încălcate drepturile copilului, ce poate face un copil atunci și cum își spun copiii părerea prin reprezentanți aleși.', s: { obiecte: [ob('v', '🗳️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Îți amintești drepturile? La nume și cetățenie, la familie, la educație, la sănătate, la joacă și odihnă, la protecție și la opinie.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Un drept este respectat când copilul primește ce i se cuvine. Este încălcat când cineva i-l ia sau nu i-l dă.', s: { obiecte: DEF } },
  { c: 'C', poza: 'gandeste', t: 'Doar adulții pot încălca drepturile unui copil?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim imediat la întrebarea ta. Întâi, exemple. Respectat: copilul merge la școală, e dus la medic când e bolnav, are timp de joacă și e ascultat. Încălcat: e pus să muncească greu în loc să învețe, e jignit sau lovit, e lăsat deoparte pentru că e altfel, nu e ascultat niciodată.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Un copil nu e dus la medic, deși e bolnav de mai multe zile. Ce drept îi este încălcat?', var: ['dreptul la sănătate', 'dreptul la opinie', 'dreptul la nume'], corect: 'dreptul la sănătate', bine: 'Corect. Orice copil bolnav are dreptul să fie îngrijit.', rau: 'Când un copil bolnav nu e îngrijit, îi este încălcat dreptul la sănătate.' } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul tău. Drepturile pot fi încălcate și de alți copii. Un copil care jignește sau lovește mereu un coleg îi încalcă dreptul la protecție. Un grup care nu primește pe cineva pentru că e altfel îi încalcă dreptul de a fi tratat la fel.', s: { obiecte: cu(DOUA, ['i2', 'i3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegii nu-l cheamă pe Petru la jocurile lor pentru că se mișcă într-un scaun cu rotile. Ce se întâmplă cu drepturile lui?', var: ['sunt încălcate', 'sunt respectate', 'nu au legătură'], corect: 'sunt încălcate', bine: 'Corect. Petru e tratat mai rău pentru că e altfel. Toți copiii au aceleași drepturi.', rau: 'Când un copil e lăsat deoparte pentru că e altfel, drepturile lui sunt încălcate.' } },
  { c: 'B', poza: 'arata', t: 'Ce faci dacă simți că un drept al tău sau al altui copil e încălcat? Spui unui adult de încredere: părinților, doamnei învățătoare, consilierului școlii sau medicului. Ei știu cum să ajute și pe cine să cheme.', s: { obiecte: ADULTI } },
  { c: 'B', poza: 'arata', t: 'Dacă primul adult nu te ascultă, spui altuia, până găsești pe cineva care te ajută. Copilul căruia îi e încălcat un drept nu e niciodată vinovat. Iar dacă e un pericol mare, adultul sună la unu-unu-doi.', s: { obiecte: [et('n', 'Nu e vina ta.', 312, 90, '#bbf7d0', 30), et('a', 'Nu te ascultă? Spune altui adult.', 312, 180, '#bfdbfe', 24), et('u', '⭐ Pericol: 112', 312, 270, '#fecaca', 28)] } },
  { c: 'B', q: { text: 'Ai spus doamnei învățătoare că un coleg e lovit des, dar era grăbită și n-a reținut. Ce faci?', var: ['spun din nou sau altui adult', 'renunț', 'rezolv singur, cu forța'], corect: 'spun din nou sau altui adult', bine: 'Corect! Nu renunți. Spui din nou sau mergi la alt adult de încredere.', rau: 'Să renunți îl lasă pe coleg singur, iar forța face și mai mult rău. Spui din nou sau altui adult.' } },
  { c: 'B', poza: 'arata', t: 'Acum, partea a doua. Ai dreptul să-ți spui părerea. Dar când într-o școală sunt sute de copii, cum îi asculți pe toți? Copiii aleg reprezentanți: colegi care vorbesc în numele lor.', s: { obiecte: [ob('m', '👥', 'mulți copii', 200, 150, 100), ob('r', '🙋', 'un reprezentant', 430, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Alegerile au cinci pași. Candidații se anunță. Își spun propunerile. Votăm secret. Numărăm voturile. Câștigă cel care are cele mai multe voturi.', s: { obiecte: PASII_VOT } },
  { c: 'B', poza: 'arata', t: 'Hai să simulăm alegerile în clasa Anei. Trei colegi candidează. Ana propune un raft cu cărți în clasă. Luca, un turneu de șah. Sara, să plantăm flori în curte. Votul e secret: fiecare scrie un nume pe un bilet și îl pune în urnă.', s: { obiecte: CANDIDATI } },
  { c: 'B', poza: 'arata', t: 'Numărăm voturile. Clasa are douăzeci și patru de elevi. Ana are unsprezece voturi, Luca nouă, iar Sara patru. Ana are cele mai multe voturi, deci ea este reprezentanta clasei.', s: { obiecte: cu(REZULTAT, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'Luca are 9 voturi, iar Sara 4. Câte voturi are Luca mai mult decât Sara?', rostit: 'Luca are nouă voturi, iar Sara patru. Câte voturi are Luca mai mult decât Sara?', var: [5, 4, 13], corect: 5, bine: 'Corect! Nouă minus patru fac cinci.', rau: 'Scădem: nouă minus patru fac cinci voturi.' }, s: { obiecte: cu(REZULTAT, ['l', 's'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Reprezentantul clasei îi ascultă pe toți colegii, nu doar pe prieteni. Duce propunerile mai departe, de pildă la consiliul elevilor din școală. Apoi le spune colegilor ce s-a hotărât.', s: { obiecte: rand([['a', '👂', 'ascultă'], ['d', '📨', 'duce propunerile'], ['s', '📣', 'le spune ce s-a hotărât']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'În unele orașe există și un consiliu al copiilor. Copiii aleși acolo le spun adulților de la primărie ce cred despre parcuri, terenuri de joacă sau școli. Așa, părerea copiilor ajunge până la cei care iau hotărâri.', s: { obiecte: rand([['cl', '🏫', 'clasa'], ['sc', '🏢', 'consiliul elevilor'], ['or', '🏛️', 'consiliul copiilor']], 160, { m: 85 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru situații. În care sunt respectate drepturile și în care sunt încălcate?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia: drepturi respectate. A doua și a patra: drepturi încălcate. Porecla urâtă și jocul interzis pentru că e nou.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La a treia, medicul îi explică Dariei tratamentul: îi respectă și dreptul la sănătate, și dreptul de a ști ce se întâmplă cu ea.', s: { obiecte: cu(SORTARE, ['s1', 's3'], { bg: '#bbf7d0' }).map((o) => (['s2', 's4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'Care este ordinea corectă la alegeri?', var: ['propuneri, vot, numărare', 'numărare, vot, propuneri', 'vot, propuneri, numărare'], corect: 'propuneri, vot, numărare', bine: 'Corect! Întâi auzim propunerile, apoi votăm, apoi numărăm.', rau: 'Ca să votezi bine, trebuie să auzi întâi propunerile. Apoi votezi, iar la sfârșit se numără.' }, s: { obiecte: PASII_VOT } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că orice limită îți încalcă drepturile. Când părinții îți limitează timpul la ecran sau când telefonul stă închis la ore, nu-ți încalcă niciun drept. Ei au grijă de sănătatea și de educația ta.', s: { obiecte: [ob('ec', '📵', 'o limită pentru binele meu', 312, 150, 110)] } },
  { c: 'B', q: { text: 'Părinții îți spun să te culci la ora nouă, ca să fii odihnit. Îți încalcă un drept?', var: ['nu, îmi respectă dreptul la odihnă', 'da, dreptul la joacă'], corect: 'nu, îmi respectă dreptul la odihnă', bine: 'Corect! Ora de culcare te ajută să crești sănătos.', rau: 'O oră de culcare nu încalcă nimic. Dimpotrivă, îți respectă dreptul la odihnă și la sănătate.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: secretul care te apasă. Dacă cineva, chiar și un adult, îți cere să ții secret ceva care te sperie sau te face să te simți rău, acela nu e un secret bun. Poți să-l spui unui adult de încredere.', s: { obiecte: [et('s1', 'Surpriza: te bucură. O păstrezi.', 312, 120, '#bbf7d0', 24), et('s2', 'Secretul care te apasă: îl spui.', 312, 220, '#fecaca', 24)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să votezi doar cu prietenul tău, fără să asculți propunerile. Votul e o alegere pentru toată clasa. Te întrebi: cine va face cel mai mult bine pentru toți?', s: { obiecte: CANDIDATI } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: promisiunile imposibile. Un candidat strigă: Dacă mă alegeți, nu mai avem teme niciodată! Dar reprezentantul clasei nu poate hotărî asta. O propunere bună e una care chiar se poate face.', s: { obiecte: [et('p1', 'Nu mai avem teme niciodată!', 312, 110, '#fee2e2', 26), et('p2', 'Un raft cu cărți în clasă.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Care propunere a unui candidat se poate face cu adevărat?', var: ['un turneu de șah în pauze', 'vacanță tot anul', 'note de zece pentru toți'], corect: 'un turneu de șah în pauze', bine: 'Corect! E o propunere pe care clasa o poate face, cu ajutorul doamnei învățătoare.', rau: 'Vacanța tot anul și notele pentru toți nu țin de reprezentantul clasei. Turneul de șah se poate face.' } },
  { c: 'C', poza: 'gandeste', t: 'Și Luca și Sara, care au pierdut? Ideile lor se pierd?' },
  { c: 'B', poza: 'arata', t: 'Nu! A cincea capcană: să crezi că cine pierde nu mai contează. Respectăm rezultatul votului, iar Ana poate duce mai departe și ideile lui Luca și ale Sarei. Clasa Anei a primit raftul cu cărți și a organizat și turneul de șah.', s: { obiecte: rand([['r', '📚', 'raftul'], ['s', '♟️', 'turneul'], ['f', '🌷', 'florile, la primăvară']], 160, { m: 85 }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, alegerile în clasa ta. Cu doamna învățătoare, stabiliți cine candidează. Fiecare candidat spune o propunere care se poate face. Pregătiți biletele și urna. Votați secret, apoi doi colegi numără voturile cu voce tare.', s: { obiecte: PASII_VOT } },
  { c: 'B', q: { text: 'De ce numără voturile doi colegi, cu voce tare?', var: ['ca numărătoarea să fie corectă pentru toți', 'ca să termine mai repede', 'ca să aleagă ei câștigătorul'], corect: 'ca numărătoarea să fie corectă pentru toți', bine: 'Corect! Toată clasa vede și aude. Așa toți au încredere în rezultat.', rau: 'Ei nu aleg câștigătorul. Numără cu voce tare ca toată clasa să aibă încredere în rezultat.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș candida! Aș propune o cutie în care colegii să lase idei pentru clasă.' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună: o cutie a propunerilor! Așa reprezentantul îi poate asculta pe toți, chiar și pe cei mai timizi. Și așa se respectă dreptul la opinie al fiecărui copil.', s: { obiecte: [ob('cut', '📮', 'cutia propunerilor', 312, 160, 120)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Drepturi respectate. Consiliul copiilor', randuri: ['Drepturile pot fi încălcate de adulți și de copii.', 'Încălcat? Spun unui adult de încredere. Nu e vina mea.', 'La pericol, un adult sună la 112.', 'Alegeri: propuneri, vot secret, numărare, majoritate.', 'Reprezentantul îi ascultă pe toți și duce propunerile mai departe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Când un drept e încălcat, spunem unui adult de încredere. Părerea o spunem și prin reprezentanți aleși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un copil bolnav e dus la medic. Dreptul la sănătate este:', null, 'respectat', ['încălcat']),
    b('Cui spui dacă un drept îți este încălcat?', null, 'unui adult de încredere', ['nimănui', 'unui necunoscut de pe internet']),
    b('Cine câștigă alegerile?', null, 'cel cu cele mai multe voturi', ['cel care strigă mai tare', 'cel mai mare de vârstă']),
    // mediu
    e('Un coleg e jignit mereu de alți copii. Ce drept îi este încălcat?', null, 'dreptul la protecție', ['dreptul la nume', 'dreptul la cetățenie'], 'Și copiii pot încălca drepturile altor copii.'),
    e('Primul adult nu te-a ascultat. Ce faci?', null, 'spun altui adult', ['renunț', 'tac pentru totdeauna'], 'Spui până găsești pe cineva care te ajută.'),
    e('Votul secret înseamnă că:', null, 'nimeni nu vede ce votezi', ['nu se află rezultatul', 'votează doar unul'], 'Așa fiecare votează după cum crede.'),
    // de gândire
    e('Telefonul stă închis la ore. Îți încalcă un drept?', null, 'nu, e o regulă pentru educația mea', ['da, dreptul la joacă'], 'O limită pusă pentru binele tău nu e o încălcare.'),
    e('Un candidat promite: Nu mai avem teme niciodată! Ce e greșit?', null, 'nu poate face asta', ['nimic, e o propunere bună'], 'O propunere bună e una care chiar se poate face.'),
  ];
}
