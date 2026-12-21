// Educație civică, clasa a IV-a (varianta Completă): Comportamente antisociale (conflictuale, agresive) și schimbarea
// comportamentelor – prosocial și antisocial; conflictul (cauze; e firesc) și trei feluri de a răspunde (fug, atac,
// vorbesc); scara conflictului, oprită devreme; agresivitatea (vorbe, fapte, lucruri stricate, excludere, mesaje);
// hărțuirea (rănit mereu, intenționat, de aceiași); furia și semnele ei în corp; exersăm: semaforul (mă opresc, mă
// gândesc, aleg), mesajul „Mă simt... când... Aș vrea...”, soluția bună pentru amândoi, mediatorul; capcane: „el a
// început”, „doar m-am jucat”, „cine nu lovește înapoi e fricos”, pârâre față de a cere ajutor, „așa sunt eu, nu mă pot
// schimba”; aplicăm: colțul liniștii și planul meu pentru furie; adultul de încredere și 112.
// Întâmplare originală: „Terenul din pauză”. Varianta De bază: cl4-civica-comportamente-antisociale-schimbare.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-antisociale-schimbare-complet', baza: 'cl4-civica-comportamente-antisociale-schimbare', titlu: 'Comportamente antisociale (conflicte, agresivitate) și schimbarea comportamentelor', icon: '🕊️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-antisociale-schimbare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DOUA = [et('p', 'PROSOCIAL: fac bine grupului', 312, 110, '#bbf7d0', 24), et('a', 'ANTISOCIAL: fac rău grupului', 312, 220, '#fecaca', 24)];
const TEREN = [ob('b', '🧒', 'echipa lui Bogdan', 120, 150, 90), ob('t', '⚽', 'un singur teren', 312, 150, 100), ob('i', '👧', 'echipa Iuliei', 504, 150, 90)];
const CEARTA = [...TEREN, et('x1', 'E al nostru!', 120, 280, '#fecaca', 22), et('x2', 'Ba e al nostru!', 504, 280, '#fecaca', 22)];
const RASPUNS = [
  et('c', 'Conflict! Ce fac?', 312, 50, '#fde68a', 26),
  ob('f', '🏃', 'fug, cedez mereu', 110, 180, 80), ob('a', '💥', 'atac', 312, 180, 80), ob('v', '🕊️', 'vorbesc', 514, 180, 80),
  et('fn', 'problema rămâne', 110, 300, '#e5e7eb', 18), et('an', 'cineva e rănit', 312, 300, '#fecaca', 18), et('vn', 'găsim o soluție', 514, 300, '#bbf7d0', 18),
];
const SCARA = coloanaCuv([['s4', '4. îmbrânceli'], ['s3', '3. smulg mingea'], ['s2', '2. țipete, jigniri'], ['s1', '1. o vorbă urâtă']], 60, { m: 22, bg: '#fee2e2' }, 66);
const AGRESIV = coloanaCuv([['a1', '🗯️ în vorbe: jigniri, țipete, amenințări'], ['a2', '✋ în fapte: lovituri, îmbrânceli'], ['a3', '💔 lucruri stricate'], ['a4', '🚪 excludere: nu te primim'], ['a5', '📱 mesaje care rănesc']], 50, { m: 21, bg: '#fee2e2' }, 62);
const CORP = rand([['p', '✊', 'pumni strânși'], ['f', '😡', 'față roșie'], ['i', '💓', 'inima bate tare'], ['v', '📢', 'vocea crește']], 160, { m: 70 });
const SEMAFOR = [
  et('r', '🔴 Mă opresc. Respir adânc.', 312, 80, '#fecaca', 24),
  et('g', '🟡 Mă gândesc: ce simt? ce vreau? ce soluții sunt?', 312, 170, '#fde68a', 20),
  et('v', '🟢 Aleg soluția bună și o fac.', 312, 260, '#bbf7d0', 24),
];
const MESAJ = [et('m1', 'Mă simt supărat', 312, 80, '#bfdbfe', 26), et('m2', 'când îmi iei penarul fără să întrebi.', 312, 160, '#bfdbfe', 22), et('m3', 'Aș vrea să mă întrebi întâi.', 312, 240, '#bfdbfe', 24)];
const PLAN = coloanaCuv([['pl1', '🔢 Număr până la zece.'], ['pl2', '🌬️ Respir adânc de trei ori.'], ['pl3', '🛋️ Merg o clipă în colțul liniștii.'], ['pl4', '🗣️ Apoi vorbesc: Mă simt... când...'], ['pl5', '🧑‍🏫 Dacă nu merge, cer ajutorul unui adult.']], 50, { m: 21, bg: '#fffbea' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre comportamentele antisociale, adică despre conflicte și agresivitate. Și, mai ales, despre cum ne putem schimba comportamentul.', s: { obiecte: [ob('p', '🕊️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Comportamentele prosociale fac bine grupului: ajutorul, cooperarea, toleranța. Cele antisociale fac rău grupului: certurile urâte, jignirile, îmbrâncelile.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'În pauza mare, echipa lui Bogdan și echipa Iuliei au vrut amândouă terenul de fotbal. Dar terenul era unul singur.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Au început să strige: E al nostru! Ba e al nostru! Bogdan a smuls mingea din mâinile Iuliei. Cineva l-a îmbrâncit. Iulia a început să plângă de furie, iar pauza s-a terminat fără niciun joc.', s: { obiecte: CEARTA } },
  { c: 'C', poza: 'gandeste', t: 'Bogdan a smuls mingea, dar el a fost îmbrâncit. Atunci cine e de vină?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim la întrebarea ta. Totul a pornit de la un conflict, adică o neînțelegere între oameni care vor lucruri diferite sau au păreri diferite. Conflictele sunt firești. Apar în familie, între prieteni, chiar și între adulți.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'La un conflict putem răspunde în trei feluri. Putem fugi sau ceda mereu, dar problema rămâne. Putem ataca, dar cineva e rănit. Sau putem vorbi și găsi o soluție. Doar al treilea rezolvă cu adevărat.', s: { obiecte: RASPUNS } },
  { c: 'B', q: { text: 'Care fel de a răspunde la un conflict îl rezolvă cu adevărat?', var: ['vorbim și găsim o soluție', 'atacăm', 'cedăm mereu, fără un cuvânt'], corect: 'vorbim și găsim o soluție', bine: 'Corect! Prin vorbă, toți câștigă ceva și nimeni nu e rănit.', rau: 'Atacul rănește, iar cedatul mereu lasă problema nerezolvată. Vorbim și găsim o soluție.' } },
  { c: 'B', poza: 'arata', t: 'Un conflict urcă pe o scară. Începe cu o vorbă urâtă, apoi vin țipetele și jignirile, apoi cineva smulge mingea, apoi vin îmbrâncelile. Cu cât îl oprești mai jos pe scară, cu atât e mai ușor.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul. Pe teren au greșit mai mulți: cei care au strigat, Bogdan, care a smuls mingea, și cel care l-a îmbrâncit. Fiecare a urcat conflictul cu o treaptă. Și fiecare putea să-l oprească.', s: { obiecte: cu(SCARA, ['s2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când un conflict urcă, apare agresivitatea, adică dorința de a răni. Ea se vede în vorbe, în fapte, în lucruri stricate, în excludere și în mesaje care rănesc.', s: { obiecte: AGRESIV } },
  { c: 'B', poza: 'arata', t: 'Când aceiași copii rănesc mereu pe cineva, intenționat, prin vorbe, fapte sau excludere, se numește hărțuire. Hărțuirea nu e o ceartă obișnuită și nu trece de la sine. E nevoie de ajutorul unui adult.', s: { obiecte: [et('h', 'Hărțuire: mereu · intenționat · de aceiași', 312, 150, '#fecaca', 22), ob('ad', '🧑‍🏫', 'e nevoie de un adult', 312, 270, 60)] } },
  { c: 'B', q: { text: 'De câteva săptămâni, doi colegi îi ascund zilnic ghiozdanul lui Paul și râd de el. Ce este?', var: ['hărțuire', 'o glumă', 'o competiție'], corect: 'hărțuire', bine: 'Corect. Se întâmplă mereu, intenționat, de aceiași copii. Paul și cei care văd trebuie să spună unui adult.', rau: 'Când aceiași copii rănesc pe cineva mereu și intenționat, nu e glumă. Este hărțuire.' } },
  { c: 'B', poza: 'arata', t: 'De unde pornește agresivitatea? Adesea, de la furie. Furia e o emoție firească și o simțim în corp: pumnii se strâng, fața se înroșește, inima bate tare, vocea crește. Când observi aceste semne, e timpul să te oprești.', s: { obiecte: CORP } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Primul ajutor este semaforul. Roșu: mă opresc și respir adânc. Galben: mă gândesc ce simt, ce vreau și ce soluții sunt. Verde: aleg soluția bună și o fac.', s: { obiecte: SEMAFOR } },
  { c: 'B', q: { text: 'La ce culoare a semaforului te gândești la soluții?', var: ['galben', 'roșu', 'verde'], corect: 'galben', bine: 'Corect! La roșu te oprești, la galben te gândești, la verde faci.', rau: 'La roșu te oprești, la verde faci. Te gândești la soluții la galben.' }, s: { obiecte: cu(SEMAFOR, 'g', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea ajutor: mesajul care nu jignește. Spui ce simți, când și ce ai vrea. De exemplu: Mă simt supărat când îmi iei penarul fără să întrebi. Aș vrea să mă întrebi întâi.', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care mesaj spune ce simți fără să jignească?', var: ['Mă supără când mă întrerupi. Aș vrea să mă lași să termin.', 'Ești cel mai enervant om!', 'Taci odată!'], corect: 'Mă supără când mă întrerupi. Aș vrea să mă lași să termin.', bine: 'Bravo! Spui ce simți și ce ai vrea. Celălalt înțelege fără să se simtă atacat.', rau: 'Jignirile urcă conflictul pe scară. Spui ce simți și ce ai vrea: Mă supără când... Aș vrea...' } },
  { c: 'B', poza: 'arata', t: 'Al treilea ajutor: soluția bună pentru amândoi. Nu câștigă cel mai puternic, ci căutăm ceva bun pentru toți. A doua zi, Bogdan și Iulia au ales echipe amestecate. Iar în zilele aglomerate, își împart pauza.', s: { obiecte: [ob('e', '⚽', 'echipe amestecate', 200, 150, 100), ob('r', '⏱️', 'sau pe rând', 430, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Al patrulea ajutor: mediatorul. Când doi copii nu reușesc singuri, un adult sau un coleg pregătit îi ajută să vorbească pe rând și să caute o soluție. Pe Bogdan și pe Iulia i-a ajutat doamna învățătoare.', s: { obiecte: [ob('b', '🧒', 'Bogdan', 150, 150, 90), ob('m', '🧑‍🏫', 'mediatorul', 312, 150, 90), ob('i', '👧', 'Iulia', 474, 150, 90)] } },
  { c: 'B', q: { text: 'Tu și sora ta vreți să vă uitați la emisiuni diferite. Care e o soluție bună pentru amândoi?', var: ['câte o emisiune, pe rând', 'cine strigă mai tare alege', 'îi iau telecomanda'], corect: 'câte o emisiune, pe rând', bine: 'Corect! Amândoi primiți ceva. Asta e o soluție bună.', rau: 'Strigătul și telecomanda luată cu forța urcă conflictul. Pe rând, amândoi primiți ceva.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: El a început! Poate chiar el a început. Dar tu alegi dacă urci conflictul pe scară sau îl oprești. Ce a făcut altul nu ne dă voie să rănim.', s: { obiecte: [et('n', 'El a început!', 312, 110, '#fee2e2', 30), et('d', 'Eu aleg ce fac acum.', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Doar m-am jucat! Un joc e joc doar dacă se distrează toți. Dacă celălalt plânge sau spune stop, nu mai e joacă. Ne oprim imediat.', s: { obiecte: [et('n2', 'Doar m-am jucat!', 312, 110, '#fee2e2', 30), et('d2', 'A spus stop? Mă opresc.', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Te joci de-a prinsa, iar colegul strigă: Stop, mă doare! Ce faci?', var: ['mă opresc imediat', 'continui, e doar joacă', 'râd și strâng mai tare'], corect: 'mă opresc imediat', bine: 'Corect! Când cineva spune stop, joaca s-a terminat. Îl întrebi dacă e bine.', rau: 'Dacă cineva spune stop sau că îl doare, nu mai e joacă. Te oprești imediat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Cine nu răspunde la lovitură e fricos. De fapt, e nevoie de mult curaj ca să rămâi calm. Poți să te îndepărtezi și să ceri ajutorul unui adult. Asta e putere, nu slăbiciune.', s: { obiecte: [ob('c', '🦁', 'calmul cere curaj', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă spun unui adult, ceilalți o să zică că sunt pârâcios.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că e pârâre. Pârăști ca să-i faci rău cuiva. Ceri ajutor ca să protejezi pe cineva: pe tine sau pe altul. Când cineva e rănit sau hărțuit, să spui unui adult de încredere e un lucru bun și curajos.', s: { obiecte: [et('p', 'Pârăsc: ca să-i fac rău cuiva.', 312, 110, '#fee2e2', 24), et('a', 'Cer ajutor: ca să protejez pe cineva.', 312, 220, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Vezi cum un copil mai mic e îmbrâncit în fiecare zi la poartă. Ce faci?', var: ['spun unui adult de încredere', 'tac, ca să nu fiu pârâcios', 'mă uit și râd'], corect: 'spun unui adult de încredere', bine: 'Corect! Nu e pârâre, e protecție. Adultul poate opri ce se întâmplă.', rau: 'Tăcerea îl lasă pe copil singur. Spui unui adult de încredere: părinților, învățătoarei sau consilierului școlii.' } },
  { c: 'B', poza: 'arata', t: 'A cincea capcană: Așa sunt eu, nu mă pot schimba. Ba poți! Comportamentul se învață, deci se poate și schimba. Cu fiecare dată când te oprești la roșu, devine mai ușor.', s: { obiecte: [ob('s', '🌱', 'mă pot schimba', 312, 160, 120)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, planul tău pentru momentele de furie. Scrie-l și pune-l pe birou: număr până la zece, respir adânc, merg o clipă în colțul liniștii, apoi vorbesc. Dacă nu merge, cer ajutor.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Colțul liniștii e un loc din clasă sau de acasă unde te poți retrage când ești foarte supărat: o pernă, o carte, o minge moale de strâns în mână. Nu e o pedeapsă, ci un loc în care te liniștești.', s: { obiecte: rand([['p', '🛋️', 'o pernă'], ['c', '📖', 'o carte'], ['m', '🟠', 'o minge moale']], 160, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș pune în colțul liniștii și desene de colorat. Pe mine mă liniștesc!' },
  { c: 'B', q: { text: 'Ce este colțul liniștii?', var: ['un loc în care mă liniștesc', 'un loc de pedeapsă', 'un loc în care strig'], corect: 'un loc în care mă liniștesc', bine: 'Corect! Acolo furia scade, iar apoi poți vorbi liniștit.', rau: 'Colțul liniștii nu e o pedeapsă. E un loc în care te liniștești.' } },
  { c: 'B', poza: 'arata', t: 'Și ține minte: dacă cineva e în pericol sau rănit grav, nu încerci să rezolvi singur. Chemi imediat un adult, iar adultul sună la unu-unu-doi.', s: { obiecte: [ob('ad', '🧑‍🏫', 'chem un adult', 200, 150, 100), et('u', '⭐ Pericol: 112', 440, 150, '#fecaca', 28)] } },
  { c: 'B', poza: 'bucuros', t: 'Și Bogdan cu Iulia? Acum joacă în aceeași echipă. Iar când apare o ceartă, Iulia ridică mâna și spune: Semaforul! Și toți se opresc o clipă.', s: { obiecte: [ob('b', '🧒', 'Bogdan', 200, 160, 100), ob('i', '👧', 'Iulia', 424, 160, 100), ob('m', '⚽', '', 312, 290, 60)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre conflicte, agresivitate și schimbare.', s: { obiecte: [], card: { titlu: '⭐ Conflicte, agresivitate, schimbare', randuri: ['Conflictul e firesc. Îl opresc devreme pe scară și îl rezolv prin vorbă.', 'Agresivitatea rănește. Hărțuirea: mereu, intenționat, de aceiași.', 'Semaforul: roșu mă opresc, galben mă gândesc, verde aleg.', 'Mesajul: Mă simt... când... Aș vrea...', 'A cere ajutor unui adult nu e pârâre, e protecție.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Conflictele le rezolvăm prin vorbă. Agresivitatea rănește și nu rezolvă nimic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Comportamentele antisociale:', null, 'fac rău altora', ['fac bine altora', 'nu privesc pe nimeni']),
    b('Cum rezolvăm un conflict?', null, 'prin vorbă', ['prin îmbrânceli', 'prin țipete']),
    b('Furia este:', null, 'o emoție firească', ['o faptă rea', 'o regulă'], 'Furia o simțim, dar fapta o alegem.'),
    // mediu
    e('La semafor, roșu înseamnă:', null, 'mă opresc și respir', ['lovesc primul', 'fug'], 'Roșu: mă opresc. Galben: mă gândesc. Verde: aleg.'),
    e('Când aceiași copii rănesc pe cineva mereu și intenționat, se numește:', null, 'hărțuire', ['joacă', 'cooperare'], 'Hărțuirea nu trece de la sine: e nevoie de un adult.'),
    e('Cine ajută doi copii certați să vorbească pe rând?', null, 'mediatorul', ['arbitrul de șah', 'nimeni'], 'Mediatorul poate fi un adult sau un coleg pregătit.'),
    // de gândire
    e('El a început! Îți dă voie să-l lovești?', null, 'nu, eu aleg ce fac', ['da, se apără oricine așa'], 'Ce a făcut altul nu ne dă voie să rănim.'),
    e('Spui unui adult că un copil e hărțuit. Este pârâre?', null, 'nu, este protecție', ['da, e pârâre'], 'Pârăști ca să faci rău. Ceri ajutor ca să protejezi.'),
  ];
}
