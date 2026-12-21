// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre comunicare, emoții și conflicte în
// joc, spusă concis. Ce știm deja (emoțiile și respirația în pătrat, Următoarea fază, încurajarea precisă, Joc frumos).
// Comunicăm cu toți: cuvinte, ton și gesturi; coechipierii, adversarii, arbitrul, spectatorii. Emoțiile în întreceri:
// înainte, în timpul și după; semnele din corp; stop, respir, numesc, aleg; emoțiile colegilor. Deciziile arbitrului: de
// ce le acceptăm, ce facem când nu suntem de acord, când suntem noi arbitri. Conflictele: ce sunt, cauze, trei feluri de
// a reacționa, cei patru pași, mesajul „eu”, soluțiile, mediatorul, când chemăm profesorul. Cum apreciem corect:
// criterii obiective și subiective, valoarea adversarului, progresul. Capcane. Aplicăm: o ceartă la ștafetă. Variantele:
// cl4-sport-comunicare-conflicte (De bază) și -complet (Aprofundată). Programa: 4-educatie-fizica-comunicare-conflicte.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comunicare-conflicte-integral', baza: 'cl4-sport-comunicare-conflicte', titlu: 'Vorbim frumos, rezolvăm conflictele', icon: '🕊️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-comunicare-conflicte'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Comunicăm cu toți', 'Emoțiile în întreceri', 'Deciziile arbitrului', 'Conflictele și medierea', 'Cum apreciem corect', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const CINE = rand([['co', '🤝', 'coechipierii'], ['adv', '🏃', 'adversarii'], ['arb', '🧑‍⚖️', 'arbitrul'], ['sp', '👏', 'spectatorii']], 150, { m: 75, cls: 'ingust' });
const STIM = coloanaCuv([['k1', '🌬️ respirația în pătrat'], ['k2', '⚽ Am greșit? Următoarea fază!'], ['k3', '📣 Bună pasă, Ana!'], ['k4', '🤝 Joc frumos!'], ['k5', '🏅 recordul personal']], 70, { m: 22, bg: '#e0f2fe' }, 62);
const GESTURI = [
  ...rand([['g1', '👍', 'degetul mare'], ['g2', '✋', 'palma ridicată'], ['g3', '👏', 'aplauze'], ['g4', '🤝', 'strângem mâna']], 110, { m: 64, cls: 'ingust' }),
  ...rand([['u1', '🙄', 'ochii peste cap'], ['u2', '😒', 'mimica de dispreț'], ['u3', '😝', 'strâmbături']], 270, { m: 64, tai: true, cls: 'ingust' }),
];
const MOMENTE = coloanaCuv([['t1', '🏁 Înainte: teamă, trac'], ['t2', '⚽ În joc: bucurie, furie, frustrare'], ['t3', '🏆 După: bucurie sau dezamăgire']], 90, { m: 23, bg: '#fef9c3' }, 85);
const CORP = rand([['c1', '💓', 'inima bate tare'], ['c2', '😳', 'fața se înroșește'], ['c3', '✊', 'pumnii se strâng'], ['c4', '📢', 'vocea crește']], 150, { m: 70, cls: 'ingust' });
const STOP = coloanaCuv([['o1', '✋ Stop!'], ['o2', '🌬️ Respir lent'], ['o3', '💬 Numesc emoția: Simt furie.'], ['o4', '✅ Aleg ce fac']], 80, { m: 23, bg: '#e0f2fe' }, 66);
const ARB = [{ k: 'arb', e: '🧑‍⚖️', m: 100, x: 312, y: 110 }, ...coloanaCuv([['a1', 'vede faza din locul lui'], ['a2', 'nu ține cu nimeni'], ['a3', 'aplică regulile']], 210, { m: 21, bg: '#f1f5f9' }, 52)];
const CAUZE = coloanaCuv([['z1', '👀 o fază văzută diferit'], ['z2', '🔢 cine începe'], ['z3', '⚽ cine primește mingea'], ['z4', '🗯️ o vorbă urâtă'], ['z5', '💥 un joc prea dur']], 60, { m: 22, bg: '#fef3c7' }, 62);
const REACTII = [
  { k: 'r1', e: '😡', m: 80, x: 140, y: 150, l: 'atacăm', tai: true },
  { k: 'r2', e: '🏃', m: 80, x: 312, y: 150, l: 'fugim', tai: true },
  { k: 'r3', e: '🗣️', m: 80, x: 484, y: 150, l: 'discutăm', lumina: true },
];
const PASI4 = coloanaCuv([['p1', '1. Ne oprim și ne calmăm'], ['p2', '2. Fiecare spune, pe rând, ce s-a întâmplat'], ['p3', '3. Căutăm împreună soluții'], ['p4', '4. Alegem soluția dreaptă și continuăm']], 80, { m: 21, bg: '#dcfce7' }, 70);
const MESAJ = [
  { k: 'eu', w: 'M-am supărat când ai tras de minge.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 110, l: 'mesajul „eu”' },
  { k: 'tu', w: 'Tu mereu trișezi!', box: true, bg: '#fee2e2', m: 22, x: 312, y: 250, tai: true, l: 'mesajul „tu”, care acuză' },
];
const SOLUTII = coloanaCuv([['s1', '🔁 repetăm faza'], ['s2', '📘 aplicăm regula jocului'], ['s3', '🧑‍⚖️ întrebăm arbitrul'], ['s4', '🪙 tragem la sorți']], 80, { m: 23, bg: '#dcfce7' }, 66);
const MEDIATOR = [{ k: 'a', e: '🙂', m: 80, x: 160, y: 170 }, { k: 'med', e: '🧑‍🏫', m: 90, x: 312, y: 150, l: 'mediatorul' }, { k: 'b', e: '🙂', m: 80, x: 464, y: 170 }];
const CRITERII = [
  { k: 'da', w: 'Obiective: fapte', box: true, bg: '#bbf7d0', m: 22, x: 165, y: 60 },
  ...coloanaCuv([['d1', '⏱️ rezultatul'], ['d2', '🎯 tehnica'], ['d3', '💪 efortul, progresul'], ['d4', '⚽ ajutorul pentru echipă'], ['d5', '🤝 jocul corect']], 120, { m: 19, bg: '#dcfce7' }, 52, 165),
  { k: 'nu', w: 'Subiective: NU', box: true, bg: '#fecaca', m: 22, x: 460, y: 60 },
  ...coloanaCuv([['n1', '❌ prietenia'], ['n2', '❌ cum arată cineva'], ['n3', '❌ fată sau băiat']], 120, { m: 19, bg: '#fee2e2' }, 52, 460),
];
const GRESELI = coloanaCuv([['x1', '❌ mă răzbun cu un fault'], ['x2', '❌ iau partea prietenului'], ['x3', '❌ laud în bătaie de joc'], ['x4', '❌ caut scuze: Au avut noroc!'], ['x5', '❌ răspund provocărilor din public']], 60, { m: 21, bg: '#fee2e2' }, 62);
const STAFETA = [
  { k: 'e1', e: '🏃', m: 70, x: 180, y: 150, l: 'echipa noastră' },
  { k: 'fin', e: '🏁', m: 70, x: 312, y: 150 },
  { k: 'e2', e: '🏃', m: 70, x: 444, y: 150, l: 'cealaltă echipă' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre cum ne purtăm în joc: cum vorbim cu cei din jur, ce facem cu emoțiile, de ce acceptăm deciziile arbitrului, cum rezolvăm o ceartă și cum apreciem corect.', s: { obiecte: CINE } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, la meci, doi colegi s-au certat pentru o minge. S-a oprit tot jocul.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des, chiar și la sportivii mari. Azi vei învăța cum se rezolvă o astfel de ceartă, ca jocul să continue și toți să rămână prieteni.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Toți sportivii au emoții. Înainte de start ne liniștim cu respirația în pătrat: inspir, țin aerul, expir și aștept, câte patru timpi fiecare.', s: { obiecte: cu(STIM, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După o greșeală ne spunem: Următoarea fază! Încurajăm precis, pe nume: Bună pasă, Ana! La final ne strângem mâna: Joc frumos! Și ne comparăm cu noi înșine, prin recordul personal.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care încurajare este precisă?', var: ['Bună apărare, Ioana!', 'Hai odată!', 'Iar ai greșit!'], corect: 'Bună apărare, Ioana!', bine: 'Corect! Spune numele colegei și fapta ei bună.', rau: 'Încurajarea precisă spune numele și fapta: Bună apărare, Ioana!' } },
  { c: 'B', q: { text: 'La respirația în pătrat, cât durează fiecare parte?', var: ['patru timpi', 'un timp', 'zece timpi'], corect: 'patru timpi', bine: 'Bravo! Inspir patru, țin patru, expir patru, aștept patru.', rau: 'Fiecare parte durează patru timpi: inspir, țin, expir și aștept.' } },

  // Comunicăm cu toți
  { cap: 2, c: 'B', poza: 'arata', t: 'Comunicăm prin cuvinte, prin tonul vocii și prin gesturi. Degetul mare ridicat, aplauzele și strângerea mâinii spun ceva bun. Ochii dați peste cap, mimica de dispreț sau strâmbăturile rănesc la fel ca vorbele urâte.', s: { obiecte: GESTURI } },
  { c: 'B', poza: 'arata', t: 'Cu coechipierii vorbim scurt, clar și pe nume: Dan, sunt liber! După o greșeală le spunem: Nu-i nimic, următoarea! Sfaturile le dăm la pauză, cu blândețe, nu strigând în timpul fazei.', s: { obiecte: cu(CINE, 'co', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarul e partenerul de întrecere, nu un dușman. Fără porecle, fără ironii, fără provocări. Dacă a căzut, îl ajutăm să se ridice. La final îl felicităm, oricare ar fi scorul.', s: { obiecte: cu(CINE, 'adv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu arbitrul vorbește doar căpitanul, la o oprire a jocului: Vă rog, ce s-a fluierat? Jucătorii nu protestează în cor, nu dau din mâini și nu-l jignesc. La final îi mulțumim.', s: { obiecte: cu(CINE, 'arb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Spectatorii își încurajează echipa și aplaudă fazele frumoase ale ambelor echipe. Nu jignesc, nu intră pe teren și nu aruncă nimic. Când ești tu spectator, te porți la fel. Iar ca jucător, nu răspunzi la strigătele din public.', s: { obiecte: cu(CINE, 'sp', { lumina: true }) } },
  { c: 'B', q: { text: 'Care gest îl încurajează pe un coleg?', var: ['degetul mare ridicat', 'ochii dați peste cap', 'o strâmbătură'], corect: 'degetul mare ridicat', bine: 'Corect! Un gest bun spune Bravo fără niciun cuvânt.', rau: 'Ochii dați peste cap și strâmbăturile îl rănesc pe coleg. Degetul mare ridicat îl încurajează.' }, s: { obiecte: GESTURI } },
  { c: 'B', q: { text: 'Ești căpitan și nu ai înțeles un fluier. Ce îi spui arbitrului, la oprire?', var: ['Vă rog, ce s-a fluierat?', 'Ați greșit iar!', 'Nu știți regulile!'], corect: 'Vă rog, ce s-a fluierat?', bine: 'Bravo! O întrebare politicoasă primește un răspuns liniștit.', rau: 'Acuzațiile îl jignesc pe arbitru și nu schimbă nimic. Întrebăm politicos: Vă rog, ce s-a fluierat?' }, s: { obiecte: cu(CINE, 'arb', { lumina: true }) } },

  // Emoțiile în întreceri
  { cap: 3, c: 'B', poza: 'arata', t: 'Emoțiile apar în trei momente. Înainte de start simțim teamă sau trac, adică emoția de dinaintea concursului. În joc simțim bucurie, furie sau frustrare, adică supărarea când ceva nu ne iese de mai multe ori. După final simțim bucuria victoriei sau dezamăgirea.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Emoțiile se văd în corp și în purtare: inima bate tare, fața se înroșește, pumnii se strâng, vocea crește. Dacă observi devreme aceste semne, te poți opri înainte să faci ceva ce regreți.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Când o emoție e prea puternică, folosim patru pași. Stop! Respir lent. Numesc emoția în gând: Simt furie. Apoi aleg ce fac. Când îi spui pe nume, emoția se stăpânește mai ușor.', s: { obiecte: STOP } },
  { c: 'B', poza: 'arata', t: 'Observăm și emoțiile celorlalți. Un coechipier trist după o greșeală are nevoie de o vorbă bună: Se întâmplă oricui! Un adversar dezamăgit are nevoie de respect, nu de râsete.' },
  { c: 'C', poza: 'gandeste', t: 'Și când câștigăm, am voie să mă bucur?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Bucuria e frumoasă. Te bucuri cu echipa, dar fără să-i umilești pe cei care au pierdut. Apoi mergi și le strângi mâna.', s: { obiecte: [{ k: 'cupa', e: '🏆', m: 90, x: 200, y: 160 }, { k: 'mana', e: '🤝', m: 90, x: 430, y: 160, l: 'Joc frumos!' }] } },
  { c: 'B', q: { text: 'Ai ratat la coș de trei ori și simți că te enervezi. Ce faci întâi?', var: ['mă opresc și respir', 'arunc mingea departe', 'ies din joc'], corect: 'mă opresc și respir', bine: 'Corect! Asta e frustrarea. Te oprești, respiri, o numești și încerci din nou.', rau: 'Aruncatul mingii sau ieșirea din joc nu ajută. Ne oprim și respirăm, apoi încercăm din nou.' }, s: { obiecte: STOP } },
  { c: 'B', q: { text: 'Un jucător din echipa care a pierdut plânge după meci. Ce faci?', var: ['îi spun că a jucat bine', 'râd de el', 'îi arăt scorul'], corect: 'îi spun că a jucat bine', bine: 'Bravo! O vorbă bună de la un adversar se ține minte mult timp.', rau: 'Râsetele și scorul arătat îl rănesc. Îi spunem o vorbă bună, de exemplu că a jucat bine.' } },

  // Deciziile arbitrului
  { cap: 4, c: 'B', poza: 'arata', t: 'De ce acceptăm deciziile arbitrului? Pentru că el vede faza din locul lui, nu ține cu nicio echipă și aplică regulile. Dacă fiecare jucător ar hotărî singur, jocul s-ar opri la fiecare fază.', s: { obiecte: ARB } },
  { c: 'B', poza: 'arata', t: 'Și arbitrul poate greși, ca orice om. Dar decizia lui rămâne. Accepți și te gândești la faza următoare. Dacă ceva nu e clar, căpitanul întreabă politicos, iar după meci putem vorbi calm cu profesorul.' },
  { c: 'B', poza: 'arata', t: 'Când ești tu arbitru, fluieri clar, arăți decizia cu brațul și rămâi calm dacă cineva protestează. Ești la fel de drept cu ambele echipe, chiar dacă într-una joacă prietenul tău.', s: { obiecte: [{ k: 'fl', e: '🧑‍⚖️', m: 100, x: 312, y: 150, l: 'clar, calm, drept' }] } },
  { c: 'B', q: { text: 'Arbitrul a dat aut, dar tu crezi că mingea era în teren. Ce faci?', var: ['accept și joc mai departe', 'mă cert cu el', 'iau mingea și plec'], corect: 'accept și joc mai departe', bine: 'Corect! Accepți decizia și te gândești la faza următoare.', rau: 'Cearta oprește jocul, iar plecarea lasă echipa singură. Acceptăm decizia și jucăm mai departe.' } },
  { c: 'B', q: { text: 'Ești arbitru, iar câțiva jucători protestează în cor. Ce faci?', var: ['rămân calm și reiau jocul', 'mă cert cu ei', 'îmi schimb decizia de frică'], corect: 'rămân calm și reiau jocul', bine: 'Bravo! Arbitrul calm și hotărât e respectat de toți.', rau: 'Arbitrul nu se ceartă și nu hotărăște după cine strigă mai tare. Rămâne calm și reia jocul.' } },

  // Conflictele și medierea
  { cap: 5, c: 'B', poza: 'arata', t: 'Un conflict este o neînțelegere între doi sau mai mulți oameni care vor lucruri diferite sau văd altfel aceeași situație. În joc, cauzele des întâlnite sunt: o fază văzută diferit, cine începe, cine primește mingea, o vorbă urâtă sau un joc prea dur.', s: { obiecte: CAUZE } },
  { c: 'B', poza: 'arata', t: 'Putem reacționa în trei feluri. Atacăm, cu țipete sau jigniri, și cearta crește. Fugim, plecând supărați, și problema rămâne. Sau discutăm. Doar așa se rezolvă cu adevărat.', s: { obiecte: REACTII } },
  { c: 'B', poza: 'arata', t: 'Discuția are patru pași. Unu: ne oprim și ne calmăm. Doi: fiecare spune, pe rând, ce s-a întâmplat, iar celălalt ascultă fără să întrerupă. Trei: căutăm împreună soluții. Patru: alegem soluția dreaptă pentru amândoi și continuăm jocul.', s: { obiecte: PASI4 } },
  { c: 'B', poza: 'arata', t: 'La pasul doi folosim mesajul eu: spun ce s-a întâmplat și ce simt, fără să-l acuz pe celălalt. De exemplu: M-am supărat când ai tras de minge. Nu: Tu mereu trișezi!', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care este un mesaj „eu”?', rostit: 'Care este un mesaj de tip eu?', var: ['M-am supărat când ai luat mingea.', 'Tu mereu trișezi!', 'Ești un mincinos!'], corect: 'M-am supărat când ai luat mingea.', bine: 'Bravo! Spui ce simți și ce s-a întâmplat, fără să-l jignești pe celălalt.', rau: 'Mesajele care acuză sau jignesc aprind cearta. Mesajul eu spune ce simt eu: M-am supărat când ai luat mingea.' } },
  { c: 'B', poza: 'arata', t: 'La pasul trei, soluțiile pot fi: repetăm faza, aplicăm regula jocului, îl întrebăm pe arbitru sau tragem la sorți. La pasul patru alegem soluția dreaptă pentru amândoi, ne strângem mâna și continuăm.', s: { obiecte: SOLUTII } },
  { c: 'B', poza: 'arata', t: 'Uneori ajută un mediator: căpitanul, un coleg care nu ține cu nimeni sau profesorul. El are grijă ca cei doi să vorbească pe rând, îi ascultă pe amândoi și nu caută vinovați. Îi ajută să găsească singuri soluția.', s: { obiecte: MEDIATOR } },
  { c: 'B', poza: 'arata', t: 'Chemi imediat profesorul dacă cearta nu se oprește, dacă cineva e lovit sau dacă cineva e jignit iar și iar. Nu te răzbuni niciodată, nici cu vorba, nici cu un fault.', s: { obiecte: [{ k: 'prof', e: '🧑‍🏫', m: 110, x: 312, y: 160, l: 'chem profesorul' }] } },
  { c: 'B', q: { text: 'Ce face un mediator bun?', var: ['îi ajută pe amândoi să se asculte', 'ține cu prietenul lui', 'hotărăște cine e vinovat'], corect: 'îi ajută pe amândoi să se asculte', bine: 'Corect! Mediatorul nu ține cu nimeni și nu caută vinovați.', rau: 'Mediatorul nu ia partea nimănui și nu judecă. Îi ajută pe amândoi să se asculte și să găsească o soluție.' }, s: { obiecte: MEDIATOR } },
  { c: 'B', q: { text: 'Un coleg te-a jignit de mai multe ori în timpul jocului. Ce faci?', var: ['spun profesorului', 'îl jignesc și eu', 'îi fac un fault'], corect: 'spun profesorului', bine: 'Bravo! Profesorul te poate ajuta. Răzbunarea ar face lucrurile mai rele.', rau: 'Jignirea sau faultul „înapoi” aprind și mai tare cearta. Când se repetă, spunem profesorului.' } },

  // Cum apreciem corect
  { cap: 6, c: 'B', poza: 'arata', t: 'Criteriile obiective sunt fapte pe care le poate vedea sau măsura oricine: rezultatul, tehnica, efortul și progresul, ajutorul dat echipei și jocul corect. Criteriile subiective țin doar de ce ne place nouă, de exemplu prietenia. Pe acestea nu le folosim.', s: { obiecte: CRITERII } },
  { c: 'B', poza: 'arata', t: 'Un exemplu: un concurs de aruncare la țintă, cu câte zece aruncări. Ana, din cealaltă echipă, nimerește de șapte ori. Dan, prietenul tău, nimerește de cinci ori.', s: { obiecte: [{ k: 'tinta', e: '🎯', m: 90, x: 312, y: 90 }], creta: ['Ana: 7 din 10', 'Dan: 5 din 10'], cretaY: 200 } },
  { c: 'B', q: { text: 'Ana: 7 reușite din 10. Dan, prietenul tău: 5 din 10. Cine a fost mai precis?', rostit: 'Ana a avut șapte reușite din zece. Dan, prietenul tău, cinci din zece. Cine a fost mai precis?', var: ['Ana', 'Dan', 'au fost la fel'], corect: 'Ana', bine: 'Corect! Criteriul este numărul de reușite, nu prietenia.', rau: 'Șapte reușite sunt mai multe decât cinci. Ana a fost mai precisă, chiar dacă Dan îți e prieten.' } },
  { c: 'B', poza: 'arata', t: 'Recunoaștem cinstit valoarea adversarilor: Au pasat mai repede decât noi. Și apreciem progresul: un coleg care azi a sărit mai departe decât luna trecută a progresat, chiar dacă alții au sărit mai mult.', s: { obiecte: [{ k: 'med', e: '🏅', m: 100, x: 312, y: 160, l: 'fapte și progres' }], creta: [] } },
  { c: 'B', q: { text: 'Vrei să alegi cel mai bun jucător al meciului. Pe ce te bazezi?', var: ['pe ce a făcut în joc', 'pe cine îmi e prieten', 'pe cine e mai înalt'], corect: 'pe ce a făcut în joc', bine: 'Bravo! Te uiți la fapte: puncte, pase, apărare, joc corect.', rau: 'Prietenia și înălțimea nu spun cum a jucat cineva. Ne bazăm pe ce a făcut în joc.' }, s: { obiecte: CRITERII } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Răzbunarea cu un fault. Luarea părții prietenului, chiar dacă el a greșit. Lauda în bătaie de joc, de exemplu Ce pasă grozavă! spus cu ironie. Toate aprind cearta.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O capcană ascunsă sunt scuzele: Au avut noroc! Arbitrul i-a ajutat! Așa nu recunoaștem valoarea adversarului și nici nu aflăm ce avem de exersat. Iar dacă cineva din public ne provoacă, nu răspundem.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Care este aprecierea corectă?', var: ['Au apărat mai bine decât noi.', 'Au avut doar noroc.', 'Arbitrul i-a ajutat.'], corect: 'Au apărat mai bine decât noi.', bine: 'Corect! Recunoști cinstit ce au făcut adversarii mai bine.', rau: 'Norocul și arbitrul sunt scuze. Aprecierea corectă spune o faptă: Au apărat mai bine decât noi.' } },
  { c: 'B', q: { text: 'Cineva din public strigă urât la tine. Ce faci?', var: ['nu răspund și joc mai departe', 'strig și eu la el', 'ies de pe teren'], corect: 'nu răspund și joc mai departe', bine: 'Bravo! Te concentrezi pe joc. De public se ocupă adulții.', rau: 'Dacă răspunzi sau pleci, provocarea și-a atins scopul. Nu răspunzi și joci mai departe.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Să punem totul cap la cap. La ștafeta clasei, echipa voastră pierde la mustață. Un coleg strigă: Ei au plecat înainte de semnal! Copiii din cealaltă echipă strigă înapoi.', s: { obiecte: STAFETA } },
  { c: 'C', poza: 'bucuros', t: 'Mai întâi ne oprim și respirăm. Căpitanul îl întreabă politicos pe arbitru dacă startul a fost corect. Ce hotărăște el, acceptăm.' },
  { c: 'B', q: { text: 'Arbitrul spune că startul a fost corect. Ce faceți?', var: ['acceptăm și îi felicităm', 'cerem să se repete', 'plecăm supărați'], corect: 'acceptăm și îi felicităm', bine: 'Corect! Acceptați decizia, le strângeți mâna și vă gândiți ce puteți face mai bine.', rau: 'Decizia arbitrului rămâne. Acceptăm, îi felicităm pe câștigători și ne gândim ce exersăm.' } },
  { c: 'B', poza: 'bucuros', t: 'La următorul joc cu prietenii sau cu familia, dacă apare o neînțelegere, fii tu mediatorul. Folosește cei patru pași și ajută-i să vorbească pe rând.', s: { obiecte: [{ k: 'med', e: '🕊️', m: 110, x: 312, y: 160, l: 'eu pot fi mediator' }] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Vorbesc scurt, clar, pe nume; gesturile spun și ele ceva.', 'Adversarul e partener de întrecere; cu arbitrul vorbește căpitanul.', 'Emoția puternică: stop, respir, o numesc, aleg ce fac.', 'Decizia arbitrului rămâne, chiar dacă nu-mi place.', 'Conflictul: ne calmăm, vorbim pe rând, căutăm soluții, alegem.', 'Mesajul „eu”: spun ce simt, fără să-l acuz pe celălalt.', 'Apreciez după fapte (rezultat, efort, joc corect), nu după prietenie.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['conflict: neînțelegere între doi sau mai mulți oameni', 'mediator: cel care îi ajută pe alții să se înțeleagă', 'mesajul „eu”: spun ce simt, fără să acuz', 'frustrare: supărarea când ceva nu ne iese', 'criteriu obiectiv: o faptă pe care o vede oricine'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comunicăm prin cuvinte, prin tonul vocii și prin gesturi. Cu coechipierii vorbim scurt, clar și pe nume.',
    'Adversarul e partenerul de întrecere: fără porecle și ironii; îl ajutăm dacă a căzut și îl felicităm la final.',
    'Cu arbitrul vorbește doar căpitanul, politicos. Decizia arbitrului rămâne, chiar dacă nu ne place.',
    'Spectatorii încurajează fără jigniri, nu intră pe teren, nu aruncă nimic. Jucătorii nu răspund provocărilor.',
    'Emoția puternică: Stop! Respir lent. Numesc emoția („Simt furie”). Aleg ce fac.',
    'Conflictul se rezolvă în 4 pași: ne calmăm; vorbim pe rând (mesajul „eu”); căutăm soluții; alegem soluția dreaptă.',
    'Mediatorul nu ține cu nimeni. Chemăm profesorul dacă cearta continuă sau cineva e lovit ori jignit iar și iar.',
    'Apreciem după criterii obiective: rezultat, tehnică, efort și progres, ajutorul dat echipei, joc corect.',
  ],
  cuvinte: [
    { cuvant: 'conflict', sens: 'neînțelegere între doi sau mai mulți oameni care vor lucruri diferite' },
    { cuvant: 'mediator', sens: 'persoana care îi ajută pe alții să se asculte și să se înțeleagă' },
    { cuvant: 'mesajul „eu”', sens: 'spun ce s-a întâmplat și ce simt, fără să-l acuz pe celălalt' },
    { cuvant: 'trac', sens: 'emoția puternică de dinaintea unui concurs' },
    { cuvant: 'frustrare', sens: 'supărarea care apare când ceva nu ne iese de mai multe ori' },
    { cuvant: 'criteriu obiectiv', sens: 'o faptă pe care o poate vedea sau măsura oricine' },
  ],
  intrebari: [
    { q: 'Care sunt cei 4 pași ai rezolvării unui conflict?', r: 'Ne oprim și ne calmăm; vorbim pe rând; căutăm soluții; alegem soluția dreaptă.' },
    { q: 'Ce faci dacă nu ești de acord cu decizia arbitrului?', r: 'O accept și joc mai departe; căpitanul poate întreba politicos, la o oprire.' },
    { q: 'Dă două exemple de criterii obiective.', r: 'De exemplu: timpul la alergare și numărul de pase reușite.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vorbim scurt, clar și fără jigniri, iar gesturile spun și ele ceva. Acceptăm decizia arbitrului. Un conflict se rezolvă pe rând: ne calmăm, vorbim cu mesajul eu, căutăm soluții, alegem soluția dreaptă. Apreciem după fapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Adversarul este...', null, 'partenerul de întrecere', ['un dușman', 'un spectator'], 'Fără adversari n-ar exista întrecere. Îl respectăm și îl felicităm.'),
    b('Cu arbitrul vorbește în numele echipei...', null, 'căpitanul', ['toată echipa', 'publicul'], 'Căpitanul întreabă politicos, la o oprire a jocului.'),
    b('Un gest care încurajează este...', null, 'degetul mare ridicat', ['ochii dați peste cap', 'o strâmbătură']),
    b('Spectatorul bun...', null, 'aplaudă fazele frumoase', ['intră pe teren', 'strigă porecle'], 'Spectatorii încurajează fără jigniri și aplaudă fazele frumoase ale ambelor echipe.'),
    // mediu
    e('Emoția puternică de dinaintea unui concurs se numește...', null, 'trac', ['frustrare', 'mândrie'], 'Tracul este emoția de dinaintea concursului. Ne liniștim cu respirația.'),
    e('Când simt furie, după Stop! și respirație...', 'Când simt furie, ce fac după Stop și respirație?', 'numesc emoția', ['strig', 'arunc mingea'], 'Pașii sunt: Stop, respir, numesc emoția, aleg ce fac.'),
    e('Decizia arbitrului, chiar dacă nu-mi place...', null, 'rămâne', ['se schimbă dacă strig', 'nu contează'], 'Și arbitrul poate greși, dar decizia lui rămâne, iar jocul continuă.'),
    e('Mesajul „eu” sună așa:', 'Cum sună un mesaj de tip eu?', 'M-am supărat când...', ['Tu mereu...', 'Ești un...'], 'Mesajul eu spune ce simt eu, fără să-l acuze pe celălalt.'),
    e('Mediatorul unui conflict...', null, 'nu ține cu nimeni', ['ține cu prietenul lui', 'dă pedepse'], 'Mediatorul îi ajută pe cei doi să se asculte și să găsească o soluție.'),
    // de gândire
    e('Ce reacție la un conflict îl rezolvă cu adevărat?', null, 'discutăm', ['atacăm', 'fugim'], 'Când atacăm, cearta crește; când fugim, problema rămâne. Doar discuția o rezolvă.'),
    e('Cearta nu se oprește, iar un coleg e jignit iar și iar. Ce faci?', null, 'chem profesorul', ['mă răzbun', 'nu fac nimic'], 'Când cearta continuă sau cineva e lovit ori jignit iar și iar, chemăm profesorul.'),
    e('Ana: 9 reușite din 10. Mihai, prietenul meu: 6 din 10. Cine a fost mai precis?', 'Ana a avut nouă reușite din zece, iar Mihai, prietenul meu, șase din zece. Cine a fost mai precis?', 'Ana', ['Mihai', 'la fel'], 'Comparăm numărul de reușite: nouă e mai mult decât șase. Prietenia nu e un criteriu.'),
    e('„Au avut noroc!” spus după o înfrângere este...', 'Ce este propoziția: Au avut noroc, spusă după o înfrângere?', 'o scuză', ['o apreciere corectă', 'un mesaj eu'], 'Aprecierea corectă spune o faptă: Au apărat mai bine decât noi.'),
  ];
}
