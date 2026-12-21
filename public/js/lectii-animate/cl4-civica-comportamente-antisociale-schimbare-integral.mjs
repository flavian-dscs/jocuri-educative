// Educație civică, clasa a IV-a (varianta Integrală): Comportamente antisociale (conflictuale, agresive) și schimbarea
// comportamentelor — toată lecția de la școală, spusă concis. Ce știm deja: comportamentele prosociale; antisocial =
// împotriva grupului. Conflictul: ce este, de unde apare, e firesc; trei feluri de a răspunde (fug, atac, vorbesc);
// scara conflictului, oprit devreme. Agresivitatea: dorința de a răni, în vorbe, în fapte, lucruri stricate, excludere,
// mesaje pe telefon și internet; nu rezolvă nimic. Hărțuirea (mereu, intenționat, de aceiași) și furia (emoție firească,
// semnele ei în corp; furia o simțim, fapta o alegem). Schimbăm comportamentul: comportamentul se învață, deci se poate
// schimba; semaforul, mesajul „Mă simt... când... Aș vrea...”, soluția bună pentru amândoi, mediatorul, scuza sinceră și
// repararea. Capcane: „el a început”, „doar m-am jucat”, „cine nu lovește înapoi e fricos”, pârâre față de a cere ajutor,
// „așa sunt eu”. Aplicăm: planul pentru furie, colțul liniștii, adultul de încredere, 112.
// Întâmplare originală: „Terenul din pauză”. Varianta De bază: cl4-civica-comportamente-antisociale-schimbare. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-antisociale-schimbare-integral', baza: 'cl4-civica-comportamente-antisociale-schimbare', titlu: 'Comportamente antisociale (conflicte, agresivitate) și schimbarea comportamentelor', icon: '🕊️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-antisociale-schimbare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Conflictul', 'Agresivitatea', 'Hărțuirea și furia', 'Schimbăm comportamentul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const TEREN = [ob('b', '🧒', 'echipa lui Bogdan', 110, 150, 90), ob('t', '⚽', 'un singur teren', 312, 150, 100), ob('i', '👧', 'echipa Iuliei', 514, 150, 90)];
const CEARTA = [...TEREN, et('x1', 'E al nostru!', 110, 280, '#fecaca', 22), et('x2', 'Ba e al nostru!', 514, 280, '#fecaca', 22)];
const DOUA = [et('p', 'PROSOCIAL: fac bine grupului', 312, 70, '#bbf7d0', 24), et('a', 'ANTISOCIAL: fac rău grupului', 312, 150, '#fecaca', 24), et('an', 'ANTI = împotriva', 312, 230, '#fffbea', 22)];
const EXEMPLE = [ob('e1', '🗯️', 'jigniri', 90, 140, 70), ob('e2', '✋', 'îmbrânceli', 240, 140, 70), ob('e3', '💔', 'lucruri stricate', 390, 140, 70), ob('e4', '😏', 'batjocură', 540, 140, 70), et('e5', 'Rănesc oamenii și strică grupul.', 312, 285, '#fecaca', 21)];

// Conflictul
const DEF_CONF = [et('d1', 'CONFLICTUL: o neînțelegere', 312, 60, '#fde68a', 24), et('d2', 'între oameni care vor lucruri diferite', 312, 115, '#fffbea', 20), et('d3', 'sau au păreri diferite', 312, 165, '#fffbea', 20), et('d4', 'E firesc. Contează cum îl rezolvăm.', 312, 260, '#bbf7d0', 22)];
const CAUZE = [ob('c1', '⚽', 'vrem același lucru', 90, 140, 70), ob('c2', '💬', 'păreri diferite', 240, 140, 70), ob('c3', '❓', 'nu ne înțelegem', 390, 140, 70), ob('c4', '😠', 'mă simt nedreptățit', 540, 140, 70), et('c5', 'De unde apar conflictele?', 312, 290, '#fde68a', 22)];
const RASPUNS = [
  et('c', 'Conflict! Ce fac?', 312, 50, '#fde68a', 26),
  ob('f', '🏃', 'fug, cedez mereu', 110, 170, 80), ob('a', '💥', 'atac', 312, 170, 80), ob('v', '🕊️', 'vorbesc', 514, 170, 80),
  et('fn', 'problema rămâne', 110, 300, '#e5e7eb', 18), et('an', 'cineva e rănit', 312, 300, '#fecaca', 18), et('vn', 'găsim o soluție', 514, 300, '#bbf7d0', 18),
];
const SCARA = [et('s4', '4. îmbrânceli', 312, 60, '#fecaca', 22), et('s3', '3. smulg mingea', 312, 125, '#fee2e2', 22), et('s2', '2. țipete, jigniri', 312, 190, '#fee2e2', 22), et('s1', '1. o vorbă urâtă', 312, 255, '#fef3c7', 22), et('s0', 'Cu cât mai jos, cu atât mai ușor de oprit.', 312, 325, '#bbf7d0', 18)];

// Agresivitatea
const AGRESIV = [
  et('a0', 'AGRESIVITATEA: dorința de a răni', 312, 35, '#fde68a', 21),
  et('a1', '🗯️ în vorbe: jigniri, țipete, amenințări', 312, 95, '#fee2e2', 19), et('a2', '✋ în fapte: lovituri, îmbrânceli', 312, 150, '#fee2e2', 19),
  et('a3', '💔 lucruri stricate', 312, 205, '#fee2e2', 19), et('a4', '🚪 excludere: nu te primim', 312, 260, '#fee2e2', 19),
  et('a5', '📱 mesaje și poze care rănesc', 312, 315, '#fee2e2', 19),
];
const URMARI = [ob('u1', '😢', 'cel rănit suferă', 110, 140, 80), ob('u2', '💔', 'prietenia se strică', 312, 140, 80), ob('u3', '🚶', 'ceilalți se feresc', 514, 140, 80), et('u4', 'Agresivitatea nu rezolvă nimic.', 312, 285, '#fecaca', 22)];

// Hărțuirea și furia
const HARTUIRE = [et('h', 'HĂRȚUIRE: mereu · intenționat · de aceiași', 312, 110, '#fecaca', 21), et('h2', 'nu e o ceartă obișnuită și nu trece singură', 312, 175, '#fffbea', 18), ob('ad', '🧑‍🏫', 'e nevoie de un adult', 312, 275, 60)];
const CORP = [ob('p', '✊', 'pumni strânși', 90, 140, 70), ob('f', '😡', 'față roșie', 240, 140, 70), ob('i', '💓', 'inima bate tare', 390, 140, 70), ob('v', '📢', 'vocea crește', 540, 140, 70), et('c', 'Furia o simt. Fapta o aleg.', 312, 285, '#bbf7d0', 24)];

// Schimbăm comportamentul
const SCHIMB = [ob('s1', '🌱', 'comportamentul se învață', 160, 140, 100), ob('s2', '🔄', 'deci se poate schimba', 464, 140, 100), et('s3', '1. Recunosc: Am greșit.  2. Aleg alt drum.', 312, 285, '#bbf7d0', 20)];
const SEMAFOR = [
  et('r', '🔴 Mă opresc. Respir adânc.', 312, 80, '#fecaca', 24),
  et('g', '🟡 Mă gândesc: ce simt? ce vreau? ce soluții sunt?', 312, 170, '#fde68a', 19),
  et('v', '🟢 Aleg soluția bună și o fac.', 312, 260, '#bbf7d0', 24),
];
const MESAJ = [et('m1', 'Mă simt supărat', 312, 80, '#bfdbfe', 26), et('m2', 'când îmi iei penarul fără să întrebi.', 312, 160, '#bfdbfe', 21), et('m3', 'Aș vrea să mă întrebi întâi.', 312, 240, '#bfdbfe', 23)];
const SOLUTIE = [ob('e', '⚽', 'echipe amestecate', 160, 130, 100), ob('r', '⏱️', 'sau pe rând', 464, 130, 90), et('n', 'Soluția bună: fiecare primește ceva.', 312, 285, '#bbf7d0', 21)];
const MEDIATOR = [ob('b', '🧒', 'Bogdan', 130, 150, 90), ob('m', '🧑‍🏫', 'mediatorul', 312, 150, 90), ob('i', '👧', 'Iulia', 494, 150, 90), et('n', 'vorbesc pe rând, caută o soluție', 312, 285, '#fffbea', 20)];
const SCUZA = [et('s1', 'Îmi pare rău că ți-am smuls mingea.', 312, 90, '#bbf7d0', 22), et('s2', 'Data viitoare o să întreb.', 312, 160, '#bbf7d0', 22), et('s3', 'O scuză sinceră: ce am greșit + ce schimb.', 312, 260, '#fffbea', 19)];

// Capcane și Aplicăm
const PLAN = [
  et('pl1', '🔢 Număr până la zece.', 312, 50, '#fffbea', 20), et('pl2', '🌬️ Respir adânc de trei ori.', 312, 110, '#fffbea', 20),
  et('pl3', '🛋️ Merg o clipă în colțul liniștii.', 312, 170, '#fffbea', 20), et('pl4', '🗣️ Apoi vorbesc: Mă simt... când...', 312, 230, '#fffbea', 20),
  et('pl5', '🧑‍🏫 Dacă nu merge, cer ajutorul unui adult.', 312, 290, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre comportamentele antisociale, adică despre conflicte și agresivitate. Și, mai ales, despre cum ne putem schimba comportamentul.', s: { obiecte: [ob('p', '🕊️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'În pauza mare, echipa lui Bogdan și echipa Iuliei au vrut amândouă terenul de fotbal. Dar terenul era unul singur.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Au început să strige: E al nostru! Ba e al nostru! Bogdan a smuls mingea din mâinile Iuliei. Cineva l-a îmbrâncit. Iulia a început să plângă de furie, iar pauza s-a terminat fără niciun joc.', s: { obiecte: CEARTA } },
  { c: 'C', poza: 'gandeste', t: 'Bogdan a smuls mingea, dar a fost și îmbrâncit. Atunci cine e de vină?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim la întrebarea ta. Întâi, ce știi deja. Comportamentele prosociale fac bine grupului: ajutorul, cooperarea, toleranța. Opusul lor sunt comportamentele antisociale, care fac rău altora și grupului. Anti înseamnă împotriva.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Exemple de comportamente antisociale: jignirile, îmbrâncelile, stricarea lucrurilor altora, batjocura. Ele rănesc oamenii și strică grupul.', s: { obiecte: EXEMPLE } },
  { c: 'B', q: { text: 'Comportamentele antisociale sunt fapte care:', var: ['fac rău altora și grupului', 'fac bine altora', 'nu privesc pe nimeni'], corect: 'fac rău altora și grupului', bine: 'Corect! Anti înseamnă împotriva: fapte împotriva celorlalți.', rau: 'Faptele care fac bine sunt prosociale. Cele antisociale fac rău altora și grupului.' }, s: { obiecte: DOUA } },

  // Conflictul
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe teren, totul a pornit de la un conflict. Conflictul este o neînțelegere între oameni care vor lucruri diferite sau au păreri diferite. Conflictele sunt firești: apar în familie, între prieteni, chiar și între adulți.', s: { obiecte: DEF_CONF } },
  { c: 'B', poza: 'arata', t: 'De unde apar? Când vrem același lucru, ca terenul. Când avem păreri diferite. Când nu ne înțelegem bine unii pe alții. Sau când cineva se simte nedreptățit.', s: { obiecte: CAUZE } },
  { c: 'B', q: { text: 'Ce este un conflict?', var: ['o neînțelegere între oameni', 'un joc de echipă', 'o sărbătoare a clasei'], corect: 'o neînțelegere între oameni', bine: 'Corect! Conflictul e firesc. Contează cum îl rezolvăm.', rau: 'Conflictul nu e un joc sau o sărbătoare. Este o neînțelegere între oameni care vor lucruri diferite.' }, s: { obiecte: DEF_CONF } },
  { c: 'B', poza: 'arata', t: 'La un conflict putem răspunde în trei feluri. Putem fugi sau ceda mereu, dar problema rămâne. Putem ataca, dar cineva e rănit. Sau putem vorbi și găsi o soluție. Doar al treilea fel rezolvă cu adevărat.', s: { obiecte: RASPUNS } },
  { c: 'B', q: { text: 'Care fel de a răspunde la un conflict îl rezolvă cu adevărat?', var: ['vorbim și găsim o soluție', 'atacăm', 'cedăm mereu, fără un cuvânt'], corect: 'vorbim și găsim o soluție', bine: 'Corect! Prin vorbă, fiecare câștigă ceva și nimeni nu e rănit.', rau: 'Atacul rănește, iar cedatul mereu lasă problema nerezolvată. Vorbim și găsim o soluție.' }, s: { obiecte: cu(RASPUNS, ['v', 'vn'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un conflict urcă pe o scară. Începe cu o vorbă urâtă, apoi vin țipetele și jignirile, apoi cineva smulge mingea, apoi vin îmbrâncelile. Cu cât îl oprești mai jos pe scară, cu atât e mai ușor.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Pe teren au greșit mai mulți: cei care au strigat, Bogdan, care a smuls mingea, și cel care l-a îmbrâncit. Fiecare a urcat conflictul cu o treaptă. Și fiecare putea să-l oprească.', s: { obiecte: cu(SCARA, ['s2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când e cel mai ușor să oprești un conflict?', var: ['la început, la prima vorbă urâtă', 'după îmbrânceli', 'niciodată'], corect: 'la început, la prima vorbă urâtă', bine: 'Bravo! Jos pe scară, conflictul se oprește cel mai ușor.', rau: 'Cu cât conflictul urcă, cu atât e mai greu de oprit. Cel mai ușor e la început.' }, s: { obiecte: cu(SCARA, 's1', { lumina: true }) } },

  // Agresivitatea
  { cap: 3, c: 'B', poza: 'arata', t: 'Când un conflict urcă, apare agresivitatea, adică dorința de a răni. Ea se vede în vorbe, în fapte, în lucruri stricate, în excludere, adică atunci când nu primești pe cineva intenționat, și în mesaje care rănesc.', s: { obiecte: AGRESIV } },
  { c: 'B', poza: 'arata', t: 'Agresivitatea apare și pe telefon sau pe internet: mesaje care jignesc, poze cu cineva puse ca să râdă alții. Rănesc la fel de mult, chiar dacă nu se văd urme.', s: { obiecte: cu(AGRESIV, 'a5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o formă de agresivitate în vorbe?', var: ['jignirea', 'o întrebare politicoasă', 'un salut'], corect: 'jignirea', bine: 'Corect! Jignirea rănește, chiar dacă nu atinge pe nimeni.', rau: 'Salutul și întrebarea politicoasă nu rănesc pe nimeni. Jignirea este agresivitate în vorbe.' }, s: { obiecte: cu(AGRESIV, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câțiva colegi nu o lasă intenționat pe Ana să se joace cu ei. Ce formă de agresivitate este?', var: ['excluderea', 'agresivitatea în fapte', 'nu e agresivitate'], corect: 'excluderea', bine: 'Corect. Ana nu e lovită, dar e rănită: e lăsată deoparte intenționat.', rau: 'Nimeni n-o lovește, dar e lăsată deoparte intenționat. Aceasta este excluderea.' }, s: { obiecte: cu(AGRESIV, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Agresivitatea nu rezolvă nimic. Cel rănit suferă, prietenia se strică, iar conflictul crește. Nici cel agresiv nu câștigă: ceilalți încep să se ferească de el.', s: { obiecte: URMARI } },

  // Hărțuirea și furia
  { cap: 4, c: 'B', poza: 'arata', t: 'Când aceiași copii rănesc mereu pe cineva, intenționat, prin vorbe, fapte sau excludere, se numește hărțuire. Hărțuirea nu e o ceartă obișnuită și nu trece de la sine. E nevoie de ajutorul unui adult.', s: { obiecte: HARTUIRE } },
  { c: 'B', q: { text: 'De câteva săptămâni, doi colegi îi ascund zilnic ghiozdanul lui Paul și râd de el. Ce este?', var: ['hărțuire', 'o glumă', 'o competiție'], corect: 'hărțuire', bine: 'Corect. Se întâmplă mereu, intenționat, de aceiași copii. Paul și cei care văd trebuie să spună unui adult.', rau: 'Când aceiași copii rănesc pe cineva mereu și intenționat, nu e glumă. Este hărțuire.' }, s: { obiecte: HARTUIRE } },
  { c: 'B', poza: 'arata', t: 'De unde pornește agresivitatea? Adesea, de la furie. Furia o simțim în corp: pumnii se strâng, fața se înroșește, inima bate tare, vocea crește. Când observi aceste semne, e timpul să te oprești.', s: { obiecte: CORP } },
  { c: 'C', poza: 'gandeste', t: 'Deci e rău să fiu furios?' },
  { c: 'B', poza: 'arata', t: 'Nu. Furia e o emoție firească, ca bucuria sau tristețea. Toți o simțim. Nu furia e greșită, ci lovitura sau jignirea. Furia o simțim, dar fapta o alegem noi.', s: { obiecte: cu(CORP, 'c', { lumina: true }) } },
  { c: 'B', q: { text: 'Furia este:', var: ['o emoție firească', 'o faptă rea', 'o regulă a școlii'], corect: 'o emoție firească', bine: 'Corect! Furia o simțim toți. Contează ce facem cu ea.', rau: 'Furia nu e o faptă, ci o emoție firească. Fapta o alegem noi.' }, s: { obiecte: CORP } },

  // Schimbăm comportamentul
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, partea cea mai importantă: schimbarea. Comportamentul se învață, deci se poate și schimba. Schimbarea începe când recunoști: Am greșit. Apoi alegi alt drum data viitoare.', s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Primul ajutor este semaforul. Roșu: mă opresc și respir adânc. Galben: mă gândesc ce simt, ce vreau și ce soluții sunt. Verde: aleg soluția bună și o fac.', s: { obiecte: SEMAFOR } },
  { c: 'B', q: { text: 'La ce culoare a semaforului te gândești la soluții?', var: ['galben', 'roșu', 'verde'], corect: 'galben', bine: 'Corect! La roșu te oprești, la galben te gândești, la verde faci.', rau: 'La roșu te oprești, la verde faci. Te gândești la soluții la galben.' }, s: { obiecte: cu(SEMAFOR, 'g', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea ajutor: mesajul care nu jignește. Spui ce simți, când și ce ai vrea. De exemplu: Mă simt supărat când îmi iei penarul fără să întrebi. Aș vrea să mă întrebi întâi.', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care mesaj spune ce simți fără să jignească?', var: ['Mă supără când mă întrerupi. Aș vrea să mă lași să termin.', 'Ești cel mai enervant om!', 'Taci odată!'], corect: 'Mă supără când mă întrerupi. Aș vrea să mă lași să termin.', bine: 'Bravo! Spui ce simți și ce ai vrea. Celălalt înțelege fără să se simtă atacat.', rau: 'Jignirile urcă conflictul pe scară. Spui ce simți și ce ai vrea: Mă supără când... Aș vrea...' }, s: { obiecte: MESAJ } },
  { c: 'B', poza: 'arata', t: 'Al treilea ajutor: soluția bună pentru amândoi. Nu câștigă cel mai puternic, ci căutăm ceva bun pentru toți. A doua zi, Bogdan și Iulia au făcut echipe amestecate. Iar în zilele aglomerate, folosesc terenul pe rând.', s: { obiecte: SOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Al patrulea ajutor: mediatorul. Când doi copii nu reușesc singuri, un adult sau un coleg pregătit îi ajută să vorbească pe rând și să caute o soluție. Pe Bogdan și pe Iulia i-a ajutat doamna învățătoare.', s: { obiecte: MEDIATOR } },
  { c: 'B', q: { text: 'Tu și sora ta vreți să vă uitați la emisiuni diferite. Care e o soluție bună pentru amândoi?', var: ['câte o emisiune, pe rând', 'cine strigă mai tare alege', 'îi iau telecomanda'], corect: 'câte o emisiune, pe rând', bine: 'Corect! Amândoi primiți ceva. Asta e o soluție bună.', rau: 'Strigătul și telecomanda luată cu forța urcă conflictul. Pe rând, amândoi primiți ceva.' } },
  { c: 'B', poza: 'arata', t: 'Iar când ai greșit deja, îți ceri iertare sincer și repari ce ai stricat. O scuză adevărată spune ce ai greșit și ce vei face altfel. Bogdan i-a spus Iuliei: Îmi pare rău că ți-am smuls mingea. Data viitoare o să întreb.', s: { obiecte: SCUZA } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: El a început! Poate chiar el a început. Dar tu alegi dacă urci conflictul pe scară sau îl oprești. Ce a făcut altul nu ne dă voie să rănim.', s: { obiecte: [et('n', 'El a început!', 312, 110, '#fee2e2', 30), et('d', 'Eu aleg ce fac acum.', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Doar m-am jucat! Un joc e joc doar dacă se distrează toți. Dacă celălalt plânge sau spune stop, nu mai e joacă. Ne oprim imediat.', s: { obiecte: [et('n2', 'Doar m-am jucat!', 312, 110, '#fee2e2', 30), et('d2', 'A spus stop? Mă opresc.', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Te joci de-a prinsa, iar colegul strigă: Stop, mă doare! Ce faci?', var: ['mă opresc imediat', 'continui, e doar joacă', 'râd și strâng mai tare'], corect: 'mă opresc imediat', bine: 'Corect! Când cineva spune stop, joaca s-a terminat. Îl întrebi dacă e bine.', rau: 'Dacă cineva spune stop sau că îl doare, nu mai e joacă. Te oprești imediat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Cine nu lovește înapoi e fricos. De fapt, e nevoie de mult curaj ca să rămâi calm. Poți să te îndepărtezi și să ceri ajutorul unui adult. Asta e putere, nu slăbiciune.', s: { obiecte: [ob('c', '🦁', 'calmul cere curaj', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă spun unui adult, ceilalți o să zică despre mine că sunt pârâcios.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că e pârâre. Pârăști ca să-i faci rău cuiva. Ceri ajutor ca să protejezi pe cineva: pe tine sau pe altul. Când cineva e rănit sau hărțuit, să spui unui adult de încredere e un lucru bun și curajos.', s: { obiecte: [et('p', 'Pârăsc: ca să-i fac rău cuiva.', 312, 110, '#fee2e2', 24), et('a', 'Cer ajutor: ca să protejez pe cineva.', 312, 220, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Vezi cum un copil mai mic e îmbrâncit în fiecare zi la poartă. Ce faci?', var: ['spun unui adult de încredere', 'tac, ca să nu fiu pârâcios', 'mă uit și râd'], corect: 'spun unui adult de încredere', bine: 'Corect! Nu e pârâre, e protecție. Adultul poate opri ce se întâmplă.', rau: 'Tăcerea îl lasă pe copil singur. Spui unui adult de încredere: părinților, învățătoarei sau consilierului școlii.' } },
  { c: 'B', poza: 'arata', t: 'A cincea capcană: Așa sunt eu, nu mă pot schimba. Ba poți! Comportamentul se învață, deci se poate și schimba. De fiecare dată când te oprești la roșu, devine mai ușor.', s: { obiecte: [ob('s', '🌱', 'mă pot schimba', 312, 160, 120)] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, planul tău pentru momentele de furie: număr până la zece, respir adânc, merg o clipă în colțul liniștii, apoi vorbesc. Dacă nu merge, cer ajutor. Colțul liniștii e un loc cu o pernă sau o carte, unde te liniștești. Nu e o pedeapsă.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Și ține minte: dacă cineva e în pericol sau rănit grav, nu încerci să rezolvi singur. Chemi imediat un adult, iar adultul sună la unu-unu-doi.', s: { obiecte: [ob('ad', '🧑‍🏫', 'chem un adult', 200, 150, 100), et('u', '⭐ Pericol: 112', 440, 150, '#fecaca', 28)] } },
  { c: 'B', poza: 'bucuros', t: 'Și Bogdan cu Iulia? Acum joacă în aceeași echipă. Iar când apare o ceartă, Iulia ridică mâna și spune: Semaforul! Și toți se opresc o clipă.', s: { obiecte: [ob('b', '🧒', 'Bogdan', 200, 160, 100), ob('i', '👧', 'Iulia', 424, 160, 100), ob('m', '⚽', '', 312, 290, 60)] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre conflicte, agresivitate și schimbarea comportamentului.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Antisocial: fapte care fac rău altora și grupului.', 'Conflictul: o neînțelegere firească. Îl rezolvăm prin vorbă.', 'Îl oprim devreme, jos pe scara conflictului.', 'Agresivitatea: vorbe, fapte, lucruri stricate, excludere, mesaje.', 'Hărțuirea: mereu, intenționat, de aceiași. E nevoie de un adult.', 'Furia o simțim, fapta o alegem. Semaforul: roșu, galben, verde.', 'Mă simt... când... Aș vrea... Scuza sinceră și repararea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['antisocial: care face rău altora și grupului', 'conflict: neînțelegere între oameni', 'agresivitate: dorința de a răni', 'excludere: lași pe cineva deoparte, intenționat', 'hărțuire: rănire repetată, intenționată, de aceiași', 'mediator: cel care îi ajută pe cei certați să se înțeleagă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comportamentele antisociale fac rău altora și grupului (anti = împotriva): jigniri, îmbrânceli, lucruri stricate, batjocură.',
    'Conflictul este o neînțelegere între oameni care vor lucruri diferite sau au păreri diferite; e firesc, dar îl rezolvăm prin vorbă.',
    'Un conflict urcă pe o scară: cu cât îl oprim mai devreme, cu atât e mai ușor.',
    'Agresivitatea este dorința de a răni: în vorbe, în fapte, lucruri stricate, excludere, mesaje pe telefon sau internet.',
    'Hărțuirea: aceiași copii rănesc pe cineva mereu și intenționat. Nu trece singură: spunem unui adult de încredere.',
    'Furia e o emoție firească; o simțim, dar fapta o alegem. Semaforul: roșu, mă opresc; galben, mă gândesc; verde, aleg.',
    'Comportamentul se poate schimba: mesajul „Mă simt... când... Aș vrea...”, soluția bună pentru amândoi, mediatorul, scuza sinceră.',
    'A cere ajutor unui adult nu e pârâre, e protecție. La pericol, adultul sună la 112.',
  ],
  cuvinte: [
    { cuvant: 'antisocial', sens: 'care face rău altora și grupului' },
    { cuvant: 'conflict', sens: 'neînțelegere între oameni care vor lucruri diferite' },
    { cuvant: 'agresivitate', sens: 'dorința de a răni pe cineva' },
    { cuvant: 'excludere', sens: 'când lași pe cineva deoparte, intenționat' },
    { cuvant: 'hărțuire', sens: 'rănire repetată și intenționată a cuiva, de către aceiași' },
    { cuvant: 'mediator', sens: 'persoana care îi ajută pe cei certați să vorbească și să găsească o soluție' },
  ],
  intrebari: [
    { q: 'Ce este un conflict și cum îl rezolvăm?', r: 'O neînțelegere între oameni; îl rezolvăm prin vorbă, găsind o soluție bună pentru amândoi.' },
    { q: 'Ce înseamnă culorile semaforului pentru furie?', r: 'Roșu: mă opresc și respir. Galben: mă gândesc. Verde: aleg soluția bună.' },
    { q: 'De ce nu e pârâre să spui unui adult că cineva e hărțuit?', r: 'Pentru că ceri ajutor ca să protejezi pe cineva, nu ca să-i faci rău.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Conflictele le rezolvăm prin vorbă. Agresivitatea rănește și nu rezolvă nimic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Comportamentele antisociale:', null, 'fac rău altora', ['fac bine altora', 'nu privesc pe nimeni'], 'Anti înseamnă împotriva.'),
    e('Cum rezolvăm un conflict?', null, 'prin vorbă', ['prin îmbrânceli', 'prin țipete'], 'Vorbim și găsim o soluție.'),
    e('Furia este:', null, 'o emoție firească', ['o faptă rea', 'o regulă'], 'Furia o simțim, dar fapta o alegem.'),
    e('La semafor, roșu înseamnă:', null, 'mă opresc și respir', ['lovesc primul', 'fug'], 'Roșu: mă opresc. Galben: mă gândesc. Verde: aleg.'),
    // mediu
    e('O neînțelegere între oameni care vor lucruri diferite se numește:', null, 'conflict', ['cooperare', 'toleranță'], 'Conflictele sunt firești. Contează cum le rezolvăm.'),
    e('Dorința de a răni pe cineva se numește:', null, 'agresivitate', ['empatie', 'politețe'], 'Agresivitatea poate fi în vorbe, în fapte sau prin excludere.'),
    e('Când aceiași copii rănesc pe cineva mereu și intenționat, se numește:', null, 'hărțuire', ['joacă', 'cooperare'], 'Hărțuirea nu trece de la sine: e nevoie de un adult.'),
    e('Cine ajută doi copii certați să vorbească pe rând?', null, 'mediatorul', ['arbitrul de șah', 'nimeni'], 'Mediatorul poate fi un adult sau un coleg pregătit.'),
    e('Care e un semn al furiei în corp?', null, 'pumnii se strâng', ['zâmbesc liniștit', 'mi-e somn'], 'Când observi semnele furiei, te oprești la roșu.'),
    e('Mesajele care jignesc pe telefon sunt:', null, 'tot agresivitate', ['doar glume', 'nu contează'], 'Rănesc la fel de mult, chiar dacă nu se văd urme.'),
    // de gândire
    e('El a început! Îți dă voie să-l lovești?', null, 'nu, eu aleg ce fac', ['da, se apără oricine așa'], 'Ce a făcut altul nu ne dă voie să rănim.'),
    e('Spui unui adult că un copil e hărțuit. Este pârâre?', null, 'nu, este protecție', ['da, e pârâre'], 'Pârăști ca să faci rău. Ceri ajutor ca să protejezi.'),
    e('Ce conține o scuză sinceră?', null, 'ce am greșit și ce voi face altfel', ['doar „scuze” spus în grabă', 'vina pusă pe altul'], 'O scuză adevărată e urmată de reparare.'),
    e('Un copil spune: Așa sunt eu, nu mă pot schimba. Are dreptate?', null, 'nu, comportamentul se poate schimba', ['da, nimeni nu se schimbă'], 'Comportamentul se învață, deci se poate schimba.'),
  ];
}
