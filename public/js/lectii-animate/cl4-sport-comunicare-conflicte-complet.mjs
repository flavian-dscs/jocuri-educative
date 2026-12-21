// Educație fizică, clasa a IV-a (varianta Aprofundată): Comunicare civilizată, emoții și medierea conflictelor în joc.
// Comunicarea prin cuvinte și prin gesturi; cum vorbim cu coechipierii, adversarii, arbitrul și spectatorii; emoțiile
// din întreceri și cum le stăpânim (stop, respir, numesc emoția, aleg); acceptarea deciziilor arbitrului; exersăm un
// conflict pas cu pas: mesajul „eu”, soluțiile, mediatorul, când chemăm profesorul; capcanele (răzbunarea, ironia,
// scuzele, provocările din public); aplicăm: criteriile obiective în aprecierea partenerilor și adversarilor.
// Programa: 4-educatie-fizica-comunicare-conflicte. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comunicare-conflicte-complet', baza: 'cl4-sport-comunicare-conflicte', titlu: 'Vorbim frumos, rezolvăm conflictele', icon: '🕊️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-comunicare-conflicte'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const CINE = rand([['co', '🤝', 'coechipierii'], ['adv', '🏃', 'adversarii'], ['arb', '🧑‍⚖️', 'arbitrul'], ['sp', '👏', 'spectatorii']], 150, { m: 75, cls: 'ingust' });
const GESTURI = [
  ...rand([['g1', '👍', 'degetul mare'], ['g2', '✋', 'palma ridicată'], ['g3', '👏', 'aplauze'], ['g4', '🤝', 'strângem mâna']], 110, { m: 64, cls: 'ingust' }),
  ...rand([['u1', '🙄', 'ochii peste cap'], ['u2', '😒', 'mimica de dispreț'], ['u3', '😝', 'strâmbături']], 270, { m: 64, tai: true, cls: 'ingust' }),
];
const EMOTII = rand([['bu', '😀', 'bucurie'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['fr', '😣', 'frustrare'], ['de', '😞', 'dezamăgire']], 150, { m: 70, cls: 'ingust' });
const STOP = coloanaCuv([['o1', '✋ Stop!'], ['o2', '🌬️ Respir lent'], ['o3', '💬 Numesc emoția: Simt furie.'], ['o4', '✅ Aleg ce fac']], 80, { m: 23, bg: '#e0f2fe' }, 66);
const CEARTA = [
  { k: 'm', e: '😠', m: 85, x: 170, y: 150, l: 'Mihai' },
  { k: 'min', e: '🏀', m: 60, x: 312, y: 150 },
  { k: 'd', e: '😤', m: 85, x: 454, y: 150, l: 'Dan' },
];
const MESAJ = [
  { k: 'eu', w: 'M-am supărat când ai tras de minge.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 110, l: 'mesajul „eu”' },
  { k: 'tu', w: 'Tu mereu trișezi!', box: true, bg: '#fee2e2', m: 22, x: 312, y: 250, tai: true, l: 'mesajul „tu”, care acuză' },
];
const SOLUTII = coloanaCuv([['s1', '🔁 repetăm faza'], ['s2', '📘 aplicăm regula jocului'], ['s3', '🧑‍⚖️ întrebăm arbitrul'], ['s4', '🪙 tragem la sorți']], 80, { m: 23, bg: '#dcfce7' }, 66);
const GRESELI = coloanaCuv([['x1', '❌ mă răzbun cu un fault'], ['x2', '❌ iau partea prietenului'], ['x3', '❌ laud în bătaie de joc'], ['x4', '❌ caut scuze: Au avut noroc!'], ['x5', '❌ răspund provocărilor din public']], 60, { m: 21, bg: '#fee2e2' }, 62);
const CRITERII = coloanaCuv([['c1', '⏱️ rezultatul: timp, distanță, puncte'], ['c2', '🎯 tehnica: cât de corect execută'], ['c3', '💪 efortul și progresul'], ['c4', '⚽ ce face pentru echipă'], ['c5', '🤝 jocul corect']], 60, { m: 21, bg: '#dcfce7' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să-ți liniștești emoțiile și să-ți încurajezi colegii. Azi învățăm să vorbim civilizat cu toți cei din jurul jocului, să acceptăm deciziile arbitrului, să rezolvăm o ceartă și să apreciem corect cine a jucat bine.', s: { obiecte: CINE } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, la meci, doi colegi s-au certat pentru o minge. S-a oprit tot jocul.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des. Azi vei afla cum se rezolvă o astfel de ceartă, ca jocul să continue și toți să rămână prieteni.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Comunicăm prin cuvinte, dar și prin gesturi și prin felul în care privim. Gesturile bune sunt degetul mare ridicat, palma ridicată, aplauzele, strângerea mâinii. Ochii dați peste cap, mimica de dispreț sau strâmbăturile rănesc la fel ca vorbele urâte.', s: { obiecte: GESTURI } },
  { c: 'B', q: { text: 'Care gest îl încurajează pe un coleg?', var: ['degetul mare ridicat', 'ochii dați peste cap', 'o mimică de dispreț'], corect: 'degetul mare ridicat', bine: 'Corect! Un gest bun spune Bravo fără niciun cuvânt.', rau: 'Ochii dați peste cap și mimica de dispreț îl rănesc pe coleg. Degetul mare ridicat îl încurajează.' } },
  { c: 'B', poza: 'arata', t: 'Cu coechipierii vorbim scurt, clar și pe nume: Dan, sunt liber! Bună pasă, Ana! După o greșeală le spunem: Nu-i nimic, următoarea!', s: { obiecte: cu(CINE, 'co', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarul nu e un dușman, ci partenerul de întrecere. Nu-i dăm porecle, nu-l ironizăm și nu-l provocăm. Dacă a căzut, îl ajutăm să se ridice, iar la final îl felicităm.', s: { obiecte: cu(CINE, 'adv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu arbitrul vorbește doar căpitanul, la o oprire a jocului, politicos: Vă rog, ce s-a fluierat? Nu protestăm în cor și nu dăm din mâini.', s: { obiecte: cu(CINE, 'arb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Spectatorii își încurajează echipa și aplaudă fazele frumoase ale ambelor echipe. Nu jignesc, nu intră pe teren și nu aruncă nimic. Iar jucătorii nu răspund dacă cineva din public strigă urât.', s: { obiecte: cu(CINE, 'sp', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești spectator la meciul clasei. Ce faci?', var: ['aplaud fazele frumoase', 'strig porecle adversarilor', 'intru pe teren să ajut'], corect: 'aplaud fazele frumoase', bine: 'Bravo! Un spectator bun încurajează și respectă ambele echipe.', rau: 'Spectatorul nu jignește și nu intră pe teren. Aplaudă fazele frumoase, ale ambelor echipe.' } },
  { c: 'B', poza: 'arata', t: 'În întreceri simțim multe emoții: bucurie, teamă înainte de start, furie, dezamăgire. Mai e și frustrarea, când ceva nu ne iese de mai multe ori. Toate sunt firești. Contează ce facem cu ele.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Când o emoție e prea puternică, folosim patru pași. Stop! Respir lent. Numesc emoția în gând: Simt furie. Apoi aleg ce fac. Când îi spui pe nume, emoția se stăpânește mai ușor.', s: { obiecte: STOP } },
  { c: 'B', q: { text: 'Ai ratat la coș de trei ori și simți că te enervezi. Ce faci întâi?', var: ['mă opresc și respir', 'arunc mingea departe', 'ies din joc'], corect: 'mă opresc și respir', bine: 'Corect! Asta e frustrarea. Te oprești, respiri, o numești și încerci din nou.', rau: 'Aruncatul mingii sau ieșirea din joc nu ajută. Ne oprim și respirăm, apoi încercăm din nou.' } },
  { c: 'B', poza: 'arata', t: 'Acceptăm deciziile arbitrului. El vede faza din locul lui, nu ține cu nimeni și aplică regulile. Și arbitrul poate greși, dar decizia rămâne. Dacă fiecare jucător ar hotărî singur, jocul n-ar mai putea continua.', s: { obiecte: [{ k: 'arb', e: '🧑‍⚖️', m: 110, x: 312, y: 160, l: 'decizia arbitrului rămâne' }] } },
  { c: 'B', q: { text: 'Arbitrul a dat un gol pe care echipa ta îl crede greșit. Ce face căpitanul?', var: ['întreabă politicos, la o oprire', 'protestează cu toată echipa', 'oprește jocul și pleacă'], corect: 'întreabă politicos, la o oprire', bine: 'Corect! Căpitanul întreabă calm, iar echipa acceptă decizia și joacă mai departe.', rau: 'Protestul în cor și plecarea strică jocul. Căpitanul întreabă politicos, la o oprire, apoi toți acceptă decizia.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm un conflict. La minibaschet, Mihai și Dan prind mingea în același timp. Mihai strigă: E a noastră! Dan strigă: Ba e a noastră! Amândoi se înroșesc la față.', s: { obiecte: CEARTA } },
  { c: 'B', poza: 'arata', t: 'Pasul unu: ne oprim. Arbitrul oprește jocul, iar cei doi lasă mingea, fac un pas înapoi și respiră lent.', s: { obiecte: [...CEARTA.filter((o) => o.k !== 'min'), { k: 'st', e: '✋', m: 70, x: 312, y: 150, l: 'stop' }] } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: fiecare spune, pe rând, ce s-a întâmplat, iar celălalt ascultă fără să întrerupă. Folosim mesajul eu: spun ce s-a întâmplat și ce simt, fără să-l acuz pe celălalt.', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care este un mesaj „eu”?', rostit: 'Care este un mesaj de tip eu?', var: ['M-am supărat când ai luat mingea.', 'Tu mereu trișezi!', 'Ești un mincinos!'], corect: 'M-am supărat când ai luat mingea.', bine: 'Bravo! Spui ce simți și ce s-a întâmplat, fără să-l jignești pe celălalt.', rau: 'Mesajele care acuză sau jignesc aprind cearta. Mesajul eu spune ce simt eu: M-am supărat când ai luat mingea.' } },
  { c: 'B', poza: 'arata', t: 'Pasul trei: căutăm împreună soluții. Putem repeta faza, putem aplica regula jocului, îl putem întreba pe arbitru sau putem trage la sorți. Pasul patru: alegem soluția dreaptă pentru amândoi, ne strângem mâna și continuăm.', s: { obiecte: SOLUTII } },
  { c: 'B', q: { text: 'Care este o soluție dreaptă pentru amândoi?', var: ['repetăm faza', 'câștigă cine strigă mai tare', 'mingea e a celui mai mare'], corect: 'repetăm faza', bine: 'Corect! Nimeni nu pierde pe nedrept, iar jocul continuă.', rau: 'Strigătul sau vârsta nu sunt criterii drepte. Repetăm faza sau aplicăm regula jocului.' } },
  { c: 'B', poza: 'arata', t: 'Mediatorul poate fi căpitanul, un coleg care nu ține cu nimeni sau profesorul. El are grijă ca cei doi să vorbească pe rând, îi ascultă pe amândoi și nu caută vinovați. Îi ajută să găsească singuri soluția.', s: { obiecte: [{ k: 'a', e: '🙂', m: 80, x: 160, y: 170 }, { k: 'med', e: '🧑‍🏫', m: 90, x: 312, y: 150, l: 'mediatorul' }, { k: 'b', e: '🙂', m: 80, x: 464, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cearta nu se oprește?' },
  { c: 'B', poza: 'arata', t: 'Atunci chemi imediat profesorul. La fel faci dacă cineva e lovit sau jignit iar și iar. Nu te răzbuni niciodată, nici cu vorba, nici cu un fault.' },
  { c: 'B', q: { text: 'Un coleg te-a jignit de mai multe ori în timpul jocului. Ce faci?', var: ['spun profesorului', 'îl jignesc și eu', 'îi fac un fault'], corect: 'spun profesorului', bine: 'Bravo! Profesorul te poate ajuta. Răzbunarea ar face lucrurile mai rele.', rau: 'Jignirea sau faultul „înapoi” aprind și mai tare cearta. Când se repetă, spunem profesorului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Răzbunarea cu un fault. Luarea părții prietenului, chiar dacă el a greșit. Lauda în bătaie de joc, de exemplu Ce pasă grozavă! spus cu ironie. Toate aprind cearta.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O capcană ascunsă sunt scuzele: Au avut noroc! Arbitrul i-a ajutat! Așa nu recunoaștem valoarea adversarului și nici nu aflăm ce avem de exersat. Iar dacă cineva din public ne provoacă, nu răspundem.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Care este aprecierea corectă?', var: ['Au apărat mai bine decât noi.', 'Au avut doar noroc.', 'Arbitrul i-a ajutat.'], corect: 'Au apărat mai bine decât noi.', bine: 'Corect! Recunoști cinstit ce au făcut adversarii mai bine.', rau: 'Norocul și arbitrul sunt scuze. Aprecierea corectă spune o faptă: Au apărat mai bine decât noi.' } },
  { c: 'B', q: { text: 'Cineva din public strigă urât la tine. Ce faci?', var: ['nu răspund și joc mai departe', 'strig și eu la el', 'ies de pe teren'], corect: 'nu răspund și joc mai departe', bine: 'Bravo! Te concentrezi pe joc. Adulții se ocupă de public.', rau: 'Dacă răspunzi sau pleci, provocarea și-a atins scopul. Nu răspunzi și joci mai departe.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să apreciem corect partenerii și adversarii, folosim criterii obiective, adică fapte pe care le poate vedea sau măsura oricine: rezultatul, tehnica, efortul și progresul, ce face fiecare pentru echipă și jocul corect.', s: { obiecte: CRITERII } },
  { c: 'B', poza: 'arata', t: 'Un exemplu: un concurs de aruncare la țintă, cu câte zece aruncări. Ana, din cealaltă echipă, nimerește de șapte ori. Dan, prietenul tău, nimerește de cinci ori.', s: { obiecte: [{ k: 'tinta', e: '🎯', m: 90, x: 312, y: 90 }], creta: ['Ana: 7 din 10', 'Dan: 5 din 10'], cretaY: 200 } },
  { c: 'B', q: { text: 'Ana: 7 reușite din 10. Dan, prietenul tău: 5 din 10. Cine a fost mai precis?', rostit: 'Ana a avut șapte reușite din zece. Dan, prietenul tău, cinci din zece. Cine a fost mai precis?', var: ['Ana', 'Dan', 'au fost la fel'], corect: 'Ana', bine: 'Corect! Criteriul este numărul de reușite, nu prietenia.', rau: 'Șapte reușite sunt mai multe decât cinci. Ana a fost mai precisă, chiar dacă Dan îți e prieten.' } },
  { c: 'B', poza: 'arata', t: 'Apreciem și progresul. Un coleg care azi a sărit mai departe decât luna trecută a progresat, chiar dacă alții au sărit mai mult. Îi spunem asta, pe nume.', s: { obiecte: [{ k: 'med', e: '🏅', m: 100, x: 312, y: 160, l: 'progresul contează' }], creta: [] } },
  { c: 'B', q: { text: 'Vrei să alegi cel mai bun jucător al meciului. Pe ce te bazezi?', var: ['pe ce a făcut în joc', 'pe cine îmi e prieten', 'pe cine e mai înalt'], corect: 'pe ce a făcut în joc', bine: 'Bravo! Te uiți la fapte: puncte, pase, apărare, joc corect.', rau: 'Prietenia și înălțimea nu spun cum a jucat cineva. Ne bazăm pe ce a făcut în joc.' } },
  { c: 'B', poza: 'bucuros', t: 'La următorul joc cu prietenii sau cu familia, dacă apare o neînțelegere, fii tu mediatorul. Folosește cei patru pași și ajută-i să vorbească pe rând.', s: { obiecte: [{ k: 'med', e: '🕊️', m: 110, x: 312, y: 160, l: 'eu pot fi mediator' }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comunicăm, cum ne stăpânim emoțiile și cum rezolvăm conflictele.', s: { obiecte: [], card: { titlu: '⭐ Comunicare și conflicte', randuri: ['Vorbesc scurt, clar, pe nume; gesturile spun și ele ceva', 'Adversarul e partener de întrecere, nu dușman', 'Emoția puternică: stop, respir, o numesc, aleg', 'Decizia arbitrului rămâne; căpitanul întreabă politicos', 'Conflictul: ne calmăm, vorbim pe rând, căutăm soluții, alegem', 'Apreciez după fapte, nu după prietenie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vorbim scurt, clar și fără jigniri, iar gesturile spun și ele ceva. Acceptăm decizia arbitrului. Un conflict se rezolvă pe rând: ne calmăm, vorbim cu mesajul eu, căutăm soluții, alegem soluția dreaptă. Apreciem după fapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Adversarul este...', null, 'partenerul de întrecere', ['un dușman', 'un spectator'], 'Fără adversari n-ar exista întrecere. Îl respectăm și îl felicităm.'),
    b('Cu arbitrul vorbește în numele echipei...', null, 'căpitanul', ['toată echipa', 'publicul'], 'Căpitanul întreabă politicos, la o oprire a jocului.'),
    b('Un gest care încurajează este...', null, 'degetul mare ridicat', ['ochii dați peste cap', 'mimica de dispreț']),
    // mediu
    e('Când ceva nu-mi iese de mai multe ori, simt...', null, 'frustrare', ['plictiseală', 'mândrie'], 'Frustrarea apare când încercăm de mai multe ori și nu ne iese. O stăpânim cu Stop și respirație.'),
    e('Mesajul „eu” sună așa:', 'Cum sună un mesaj de tip eu?', 'M-am supărat când...', ['Tu mereu...', 'Ești un...'], 'Mesajul eu spune ce simt eu, fără să-l acuze pe celălalt.'),
    e('Cearta nu se oprește. Ce faci?', null, 'chem profesorul', ['mă răzbun', 'plec acasă'], 'Când cearta continuă sau cineva e lovit ori jignit iar și iar, chemăm profesorul.'),
    e('O soluție dreaptă într-un conflict este...', null, 'repetăm faza', ['câștigă cel mai mare', 'câștigă cine strigă'], 'Soluții drepte: repetăm faza, aplicăm regula, întrebăm arbitrul, tragem la sorți.'),
    // de gândire
    e('Ana: 8 reușite din 10. Ioana: 6 din 10. Cine a fost mai precisă?', 'Ana a avut opt reușite din zece, iar Ioana șase din zece. Cine a fost mai precisă?', 'Ana', ['Ioana', 'la fel'], 'Comparăm numărul de reușite: opt e mai mult decât șase.'),
    e('„Au avut noroc!” după o înfrângere este...', 'Ce este propoziția: Au avut noroc, spusă după o înfrângere?', 'o scuză', ['o apreciere corectă', 'un mesaj eu'], 'Aprecierea corectă spune o faptă: Au apărat mai bine decât noi.'),
  ];
}
