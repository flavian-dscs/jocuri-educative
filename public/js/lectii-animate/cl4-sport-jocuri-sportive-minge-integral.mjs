// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre minibaschet, minifotbal și
// minihandbal. Ce știm deja (atac și apărare, regulile de bază de la clasa a treia). Abaterile de la regulament: greșelile
// cu mingea și faulturile, consecințele pe trepte, abaterea fără intenție. Minibaschet (jocuri pregătitoare, purtarea
// mingii, mingea afară, aruncările libere și cum se execută, cele cinci faulturi, faultul tehnic). Minifotbal (jocuri
// pregătitoare, lovitura liberă, penaltiul, cartonașele, avantajul, repunerile). Minihandbal (jocuri pregătitoare,
// greșelile, aruncarea liberă și de la margine, aruncarea de la șapte metri, sancțiunile pe trepte). Capcane; aplicăm
// (situații de arbitrat, turneul clasei); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jocuri-sportive-minge-integral', baza: 'cl4-sport-jocuri-sportive-minge', titlu: 'Minibaschet, minifotbal, minihandbal: regulile și abaterile de la regulament', icon: '🏀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Abateri și consecințe', 'Minibaschet', 'Minifotbal', 'Minihandbal', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, l, x, y, m, ...(l && l.length > 12 ? { cls: 'ingust' } : {}) });

const SPORTURI = rand([['b', '🏀', 'minibaschet'], ['f', '⚽', 'minifotbal'], ['h', '🤾', 'minihandbal']], 150, { m: 90 });
const STIM = [
  et('s0', 'atac: mă demarc · apărare: marchez', 312, 50, '#fef9c3', 20),
  et('s1', '🏀 coș: 2 puncte · aruncare liberă: 1', 312, 120, '#fde68a', 20),
  et('s2', '🏀 cel mult 2 pași fără dribling', 312, 180, '#fde68a', 20),
  et('s3', '⚽ doar portarul, cu mâna, în suprafața lui', 312, 240, '#bbf7d0', 20),
  et('s4', '🤾 zona e a portarului; 3 pași, 3 secunde', 312, 300, '#fecdd3', 20),
];
const ABATERI = [
  et('a1', 'GREȘEALĂ CU MINGEA', 160, 70, '#fde68a', 21),
  et('a2', 'pași, dublu dribling, henț', 160, 140, '#fef9c3', 18),
  et('a3', '→ mingea trece la adversari', 160, 210, '#fef9c3', 18),
  et('b1', 'FAULT: contact interzis', 464, 70, '#fecdd3', 21),
  et('b2', 'împing, țin, lovesc, piedică', 464, 140, '#fee2e2', 18),
  et('b3', '→ pedeapsă mai mare', 464, 210, '#fee2e2', 18),
];
const TREPTE = coloanaCuv([['t1', '1. mingea trece la adversari'], ['t2', '2. lovitură sau aruncare liberă'], ['t3', '3. aruncare spre poartă sau coș, nestingherit'], ['t4', '4. avertisment'], ['t5', '5. eliminare']], 60, { m: 20, bg: '#fef9c3' }, 62);
const MINI = rand([['m1', '👥', 'echipe mai mici'], ['m2', '🏐', 'minge mai mică'], ['m3', '⬇️', 'coș și porți potrivite']], 150, { m: 80, cls: 'ingust' });
const PREG_B = [ob('pb1', '⛹️', 'ștafetă cu dribling', 200, 150, 90), ob('pb2', '👑', 'Mingea la căpitan', 430, 150, 90)];
const BASCHET = coloanaCuv([['b1', 'pași, dublu dribling, purtarea mingii'], ['b2', 'mingea afară: o repune adversarul'], ['b3', 'fault: repunere pentru cel faultat'], ['b4', 'fault la aruncare: aruncări libere'], ['b5', 'al 5-lea fault: ies din joc'], ['b6', 'fault tehnic: o aruncare liberă']], 50, { m: 19, bg: '#fde68a' }, 56);
const LIBERA = [
  { k: 'cos', e: '🏀', m: 80, x: 312, y: 70 },
  et('l1', 'arunc de pe linia aruncărilor libere', 312, 170, '#fde68a', 20),
  et('l2', 'nimeni nu mă apără', 312, 230, '#fef9c3', 20),
  et('l3', 'ceilalți așteaptă pe margini', 312, 290, '#fef9c3', 20),
];
const PREG_F = [ob('pf1', '⭕', 'Mingea la mijloc', 200, 150, 90), ob('pf2', '🚧', 'conducere printre jaloane', 430, 150, 90)];
const FOTBAL = coloanaCuv([['f1', 'fault sau henț: lovitură liberă'], ['f2', 'în suprafața proprie: penalti'], ['f3', '🟨 galben: avertisment'], ['f4', '🟥 roșu: eliminare'], ['f5', 'avantaj: jocul continuă']], 60, { m: 20, bg: '#bbf7d0' }, 62);
const REPUNERI = coloanaCuv([['r1', 'peste linia laterală: aut'], ['r2', 'pe lângă poartă, de la un apărător: corner'], ['r3', 'pe lângă poartă, de la un atacant: lovitură de la poartă']], 100, { m: 19, bg: '#dcfce7' }, 74);
const PREG_H = [ob('ph1', '🔟', 'zece pase și aruncare', 200, 150, 90), ob('ph2', '🎯', 'aruncări la porți mici', 430, 150, 90)];
const HANDBAL = coloanaCuv([['h1', '3 pași, 3 secunde, dublu dribling'], ['h2', 'mingea atinsă cu piciorul, intrarea în zonă'], ['h3', '→ aruncare liberă pentru adversari'], ['h4', 'ocazie clară stricată: 7 metri'], ['h5', 'avertisment, 2 minute, descalificare']], 60, { m: 19, bg: '#fecdd3' }, 62);
const CAPC = coloanaCuv([['x1', '✖ aruncarea liberă: la baschet e un punct, la handbal nu'], ['x2', '✖ pașii: la baschet 2, la handbal 3'], ['x3', '✖ piciorul: la handbal e greșeală'], ['x4', '✖ „n-am vrut”, deci nu e fault'], ['x5', '✖ protestez la arbitru']], 60, { m: 18, bg: '#fee2e2' }, 62);
const TURNEU = coloanaCuv([['u1', 'regulile, citite înainte de meci'], ['u2', 'arbitrul: un coleg, prin rotație'], ['u3', 'după meci: strângem mâna'], ['u4', 'acasă: urmăresc un meci și explic']], 90, { m: 20, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre minibaschet, minifotbal și minihandbal: jocurile care ne pregătesc pentru ele, regulile de bază, abaterile de la regulament și ce se întâmplă după fiecare abatere.', s: { obiecte: SPORTURI } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numesc mini?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt potrivite copiilor: echipe mai mici, terenul mai mic, mingea mai mică și mai ușoară, iar coșul și porțile pe măsura noastră. Regulile de bază sunt însă aceleași ca la jocul mare.', s: { obiecte: MINI } },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim, venim în echipament sport și ne scoatem brățările și ceasurile. Pe teren jucăm cu mingea, nu cu adversarul.', s: { obiecte: [ob('inc', '🤸', 'încălzire', 200, 160, 90), ob('mana', '🤝', 'joc curat', 430, 160, 90)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Echipa care are mingea atacă, iar colegii fără minge se demarcă. Echipa care nu are mingea apără și marchează adversarii. La baschet, coșul din joc valorează două puncte, aruncarea liberă un punct, iar fără dribling facem cel mult doi pași.', s: { obiecte: lum(STIM, ['s0', 's1', 's2']) } },
  { c: 'B', poza: 'arata', t: 'La fotbal, doar portarul atinge mingea cu mâna, și numai în suprafața lui de pedeapsă. La handbal, zona din fața porții e a portarului, iar cu mingea în mână facem cel mult trei pași și o ținem cel mult trei secunde.', s: { obiecte: lum(STIM, ['s3', 's4']) } },
  { c: 'B', q: { text: 'La baschet, câte puncte valorează un coș din joc?', var: ['două', 'unu', 'cinci'], corect: 'două', bine: 'Corect! Coșul din joc valorează două puncte, aruncarea liberă unul.', rau: 'Coșul din joc valorează două puncte. Un punct valorează aruncarea liberă.' }, s: { obiecte: lum(STIM, 's1') } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: aflăm ce urmează după fiecare abatere și aplicăm regulile în întreceri, chiar și ca arbitri.' },

  // Abateri și consecințe
  { cap: 2, c: 'B', poza: 'arata', t: 'O abatere înseamnă încălcarea unei reguli. Abaterile sunt de două feluri. Greșelile cu mingea, ca pașii, dublul dribling sau hențul: atunci mingea trece la adversari. Și faulturile, adică un contact interzis cu adversarul: împingem, ținem, lovim sau punem piedică.', s: { obiecte: ABATERI } },
  { c: 'B', q: { text: 'Un jucător îl ține pe adversar de tricou. Ce fel de abatere este?', var: ['fault', 'greșeală cu mingea', 'nu e abatere'], corect: 'fault', bine: 'Corect! Ținerea e contact interzis, deci fault.', rau: 'Ținerea, împingerea, lovirea și piedica sunt faulturi: contact interzis cu adversarul.' }, s: { obiecte: lum(ABATERI, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Consecințele cresc pe trepte, după cât de gravă e abaterea: mingea trece la adversari, apoi lovitură sau aruncare liberă, apoi o aruncare spre poartă sau spre coș, fără apărători. Pentru abateri grave sau repetate: avertisment, apoi eliminare.', s: { obiecte: TREPTE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am făcut fault fără să vreau?' },
  { c: 'B', poza: 'arata', t: 'Faultul rămâne fault și se pedepsește. Arbitrul judecă ce s-a întâmplat, nu ce ai vrut. Dar un fault făcut intenționat sau periculos aduce o pedeapsă mai mare, ca un cartonaș.' },
  { c: 'B', q: { text: 'Care abatere aduce o pedeapsă mai mare?', var: ['un fault periculos', 'o greșeală de pași', 'mingea ieșită afară'], corect: 'un fault periculos', bine: 'Bravo! Faultul periculos poate răni un jucător, așa că pedeapsa e mare.', rau: 'Pașii și mingea afară dau doar mingea adversarilor. Faultul periculos se pedepsește mult mai tare.' }, s: { obiecte: lum(TREPTE, ['t4', 't5']) } },

  // Minibaschet
  { cap: 3, c: 'B', poza: 'arata', t: 'La minibaschet, pe teren sunt câte cinci jucători din fiecare echipă. Ne pregătim prin ștafete cu dribling printre jaloane și prin jocul Mingea la căpitan, la care echipa primește un punct când căpitanul prinde o pasă.', s: { obiecte: PREG_B } },
  { c: 'B', poza: 'arata', t: 'Greșeli cu mingea sunt pașii, dublul dribling și purtarea mingii, când palma ajunge sub minge și o ține. Dacă mingea iese din teren, o repune echipa care nu a atins-o ultima.', s: { obiecte: lum(BASCHET, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'După un fault, echipa faultată primește mingea. Dacă jucătorul arunca la coș și mingea nu a intrat, primește două aruncări libere. Dacă a intrat, coșul se punctează și mai primește o aruncare liberă.', s: { obiecte: lum(BASCHET, ['b3', 'b4']) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea liberă se execută de pe linia aruncărilor libere. Nimeni nu îl apără pe cel care aruncă, iar ceilalți jucători așteaptă pe marginile culoarului sau mai departe, până pleacă mingea.', s: { obiecte: LIBERA } },
  { c: 'B', q: { text: 'Ești faultat la aruncare, dar mingea intră în coș. Ce urmează?', var: ['coșul contează și primesc o aruncare liberă', 'coșul nu contează', 'primesc trei aruncări libere'], corect: 'coșul contează și primesc o aruncare liberă', bine: 'Bravo! Coșul rămâne, iar faultul îți mai aduce o aruncare liberă.', rau: 'Coșul reușit se punctează, iar pentru fault mai primești o aruncare liberă.' }, s: { obiecte: lum(BASCHET, 'b4') } },
  { c: 'B', poza: 'arata', t: 'Un jucător care a adunat cinci faulturi iese din joc, iar în locul lui intră un coleg. Pentru comportament nesportiv, ca protestele sau vorbele urâte, arbitrul dă fault tehnic, iar adversarii primesc o aruncare liberă.', s: { obiecte: lum(BASCHET, ['b5', 'b6']) } },
  { c: 'B', q: { text: 'Un jucător face al cincilea fault. Ce urmează?', var: ['iese din joc, intră un coleg', 'joacă mai departe', 'primește un punct'], corect: 'iese din joc, intră un coleg', bine: 'Corect! După cinci faulturi, nu mai poate juca în acel meci.', rau: 'La baschet, după cinci faulturi, jucătorul iese din joc, iar în locul lui intră un coleg.' }, s: { obiecte: lum(BASCHET, 'b5') } },

  // Minifotbal
  { cap: 4, c: 'B', poza: 'arata', t: 'La minifotbal ne pregătim prin Mingea la mijloc, la care pasăm în cerc, iar colegul din mijloc încearcă să prindă mingea, și prin conducerea mingii printre jaloane, cu ambele picioare.', s: { obiecte: PREG_F } },
  { c: 'B', poza: 'arata', t: 'Faultul sau hențul aduc lovitură liberă pentru adversari, din locul abaterii, iar jucătorii celeilalte echipe se depărtează de minge. Dacă abaterea are loc în propria suprafață de pedeapsă, adversarii primesc penalti: un singur jucător șutează, iar doar portarul apără.', s: { obiecte: lum(FOTBAL, ['f1', 'f2']) } },
  { c: 'B', q: { text: 'Un apărător pune piedică în propria suprafață de pedeapsă. Ce urmează?', var: ['penalti', 'aut', 'lovitură de la poartă'], corect: 'penalti', bine: 'Corect! Faultul în propria suprafață de pedeapsă aduce penalti.', rau: 'Piedica e fault. În propria suprafață de pedeapsă, faultul se pedepsește cu penalti.' }, s: { obiecte: lum(FOTBAL, 'f2') } },
  { c: 'B', poza: 'arata', t: 'Pentru un fault mai grav sau pentru proteste, arbitrul arată cartonașul galben, un avertisment. Cartonașul roșu înseamnă eliminare: jucătorul părăsește terenul. Două cartonașe galbene fac unul roșu.', s: { obiecte: lum(FOTBAL, ['f3', 'f4']) } },
  { c: 'B', poza: 'arata', t: 'Dacă echipa faultată are mingea și o ocazie bună, arbitrul nu oprește jocul. Aplică avantajul: arată cu brațele înainte și lasă jocul să continue. Faultul nu e uitat: cartonașul poate veni la prima oprire.', s: { obiecte: lum(FOTBAL, 'f5') } },
  { c: 'B', q: { text: 'Ai fost faultat, dar colegul tău a preluat mingea și pleacă spre poartă. Ce face arbitrul?', var: ['aplică avantajul', 'oprește imediat jocul', 'dă aut'], corect: 'aplică avantajul', bine: 'Corect! Oprirea jocului ar strica ocazia echipei tale.', rau: 'Când echipa faultată are o ocazie bună, arbitrul aplică avantajul și lasă jocul să continue.' } },
  { c: 'B', poza: 'arata', t: 'Repunerile le știi: peste linia laterală se dă aut. Pe lângă poartă, dacă ultimul a atins mingea un apărător, se dă corner; dacă a fost un atacant, lovitură de la poartă.', s: { obiecte: REPUNERI } },
  { c: 'B', q: { text: 'Un atacant trimite mingea pe lângă poarta adversă. Ce urmează?', var: ['lovitură de la poartă', 'corner', 'penalti'], corect: 'lovitură de la poartă', bine: 'Bravo! Ultimul a atins-o un atacant, deci repune echipa care apără.', rau: 'Ultimul a atins mingea un atacant, așa că se dă lovitură de la poartă.' }, s: { obiecte: lum(REPUNERI, 'r3') } },

  // Minihandbal
  { cap: 5, c: 'B', poza: 'arata', t: 'La minihandbal ne pregătim prin zece pase la rând, fără ca adversarii să atingă mingea, urmate de o aruncare la poartă, și prin aruncări la porți mici.', s: { obiecte: PREG_H } },
  { c: 'B', poza: 'arata', t: 'Greșeli sunt: mai mult de trei pași sau de trei secunde cu mingea în mână, dublul dribling, atingerea mingii cu piciorul și intrarea în zonă. Doar portarul poate apăra cu piciorul, în zona lui. Pentru fiecare greșeală, adversarii primesc o aruncare liberă, din locul greșelii.', s: { obiecte: lum(HANDBAL, ['h1', 'h2', 'h3']) } },
  { c: 'B', q: { text: 'La handbal, un jucător de câmp oprește mingea cu piciorul. Ce urmează?', var: ['aruncare liberă pentru adversari', 'gol', 'nimic'], corect: 'aruncare liberă pentru adversari', bine: 'Bravo! Doar portarul poate apăra cu piciorul, în zona lui.', rau: 'Jucătorii de câmp nu au voie să atingă mingea cu piciorul. Adversarii primesc aruncare liberă.' }, s: { obiecte: lum(HANDBAL, ['h2', 'h3']) } },
  { c: 'B', poza: 'arata', t: 'Când mingea iese peste linia laterală, adversarii o repun prin aruncarea de la margine, cu un picior pe linie. Un fault care strică o ocazie clară de gol aduce aruncarea de la șapte metri: un singur jucător aruncă, doar portarul apără, iar ceilalți așteaptă până pleacă mingea.', s: { obiecte: lum(HANDBAL, 'h4') } },
  { c: 'B', poza: 'arata', t: 'Faulturile se pedepsesc pe trepte: avertisment, apoi eliminare pentru două minute, cu echipa în inferioritate, iar pentru abateri grave, descalificare.', s: { obiecte: lum(HANDBAL, 'h5') } },
  { c: 'B', q: { text: 'La handbal, cum joacă echipa unui jucător eliminat pentru două minute?', var: ['cu un jucător mai puțin', 'cu un jucător în plus', 'nu mai joacă'], corect: 'cu un jucător mai puțin', bine: 'Corect! Echipa e în inferioritate cât timp jucătorul stă pe bancă.', rau: 'Cât timp jucătorul e eliminat, echipa lui joacă cu un jucător mai puțin.' } },
  { c: 'B', q: { text: 'Un atacant aleargă singur spre poartă, iar un apărător îl ține de braț. Ce se dă?', var: ['aruncarea de la șapte metri', 'aruncarea de la margine', 'nimic'], corect: 'aruncarea de la șapte metri', bine: 'Bravo! Faultul a stricat o ocazie clară de gol.', rau: 'Ținerea a stricat o ocazie clară de gol, așa că se dă aruncarea de la șapte metri.' }, s: { obiecte: lum(HANDBAL, 'h4') } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Capcanele vin din faptul că jocurile seamănă. La baschet, aruncarea liberă e o aruncare la coș care valorează un punct. La handbal, aruncarea liberă doar repune mingea în joc. Iar pașii: la baschet cel mult doi, la handbal cel mult trei.', s: { obiecte: lum(CAPC, ['x1', 'x2']) } },
  { c: 'B', poza: 'arata', t: 'Piciorul: la fotbal e unealta jocului, la handbal atingerea cu piciorul e greșeală. Și nu uita: faultul fără intenție tot fault rămâne. Iar cine protestează poate primi avertisment sau fault tehnic.', s: { obiecte: lum(CAPC, ['x3', 'x4', 'x5']) } },
  { c: 'B', q: { text: 'La handbal, ai primit o aruncare liberă. Ce înseamnă?', var: ['repun mingea din locul greșelii', 'am primit un punct', 'arunc singur la poartă'], corect: 'repun mingea din locul greșelii', bine: 'Corect! La handbal, aruncarea liberă doar repune mingea în joc.', rau: 'La handbal, aruncarea liberă repune mingea în joc. Aruncarea care valorează un punct e la baschet.' }, s: { obiecte: lum(CAPC, 'x1') } },
  { c: 'B', q: { text: 'Arbitrul a fluierat pași, dar tu crezi că nu ai greșit. Ce faci?', var: ['accept decizia și joc mai departe', 'protestez tare', 'arunc mingea departe'], corect: 'accept decizia și joc mai departe', bine: 'Bravo! Asta înseamnă fair-play, și îți ferești echipa de pedepse.', rau: 'Decizia arbitrului se acceptă. Protestul poate aduce avertisment sau fault tehnic.' }, s: { obiecte: lum(CAPC, 'x5') } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum ești tu arbitrul. La minibaschet, un jucător driblează, se oprește, ține mingea cu ambele mâini, apoi pornește din nou în dribling. Ce fluieri?', s: { obiecte: [ob('j', '⛹️', 'driblează, se oprește, driblează', 312, 160, 100)], creta: ['ești arbitru: minibaschet'], cretaY: 40 } },
  { c: 'C', poza: 'bucuros', t: 'Dublu dribling! Mingea trece la cealaltă echipă.' },
  { c: 'B', q: { text: 'La minifotbal, un apărător îl împinge din spate pe atacant, la mijlocul terenului. Ce decizie iei?', var: ['lovitură liberă pentru atacanți', 'penalti', 'aut'], corect: 'lovitură liberă pentru atacanți', bine: 'Corect! Faultul e la mijlocul terenului, deci lovitură liberă. Pentru o împingere dură poți da și cartonaș galben.', rau: 'Faultul a fost la mijlocul terenului, nu în suprafața de pedeapsă, deci se dă lovitură liberă.' }, s: { obiecte: [ob('a', '🛡️', 'apărătorul', 220, 160, 90), ob('t', '⚽', 'atacantul', 420, 160, 90)], creta: ['ești arbitru: minifotbal'] } },
  { c: 'B', poza: 'arata', t: 'În turneul clasei citim regulile înainte de meci, iar rolul de arbitru trece pe rând la fiecare. După meci strângem mâna adversarilor, iar acasă putem urmări un meci cu familia și explica ce a fluierat arbitrul.', s: { obiecte: TURNEU, creta: [] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Abatere: încălcarea unei reguli', 'Greșeala cu mingea: mingea trece la adversari', 'Faultul: contact interzis, pedeapsă mai mare', 'Baschet: aruncări libere; după 5 faulturi ies', 'Fotbal: lovitură liberă, penalti, galben, roșu, avantaj', 'Handbal: aruncare liberă, 7 metri, 2 minute', 'Decizia arbitrului se acceptă'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['abatere: încălcarea unei reguli din regulament', 'fault: contact interzis cu adversarul', 'avantaj: jocul continuă în favoarea celui faultat', 'eliminare: jucătorul iese din joc', 'inferioritate: echipa are un jucător mai puțin'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Abaterea este încălcarea unei reguli. Fiecare abatere are o consecință.',
    'Greșelile cu mingea (pași, dublu dribling, henț, piciorul la handbal) dau mingea adversarilor.',
    'Faultul este un contact interzis (împing, țin, lovesc, pun piedică) și se pedepsește mai tare.',
    'Baschet: faultul la aruncare aduce aruncări libere (2 dacă mingea nu a intrat, 1 dacă a intrat); după 5 faulturi jucătorul iese.',
    'Fotbal: faultul sau hențul aduc lovitură liberă; în suprafața proprie, penalti. Galben = avertisment, roșu = eliminare.',
    'Handbal: greșelile aduc aruncare liberă; ocazia clară stricată aduce aruncarea de la 7 metri; eliminarea durează 2 minute.',
    'Avantajul: arbitrul lasă jocul să continue dacă echipa faultată are o ocazie bună.',
    'Decizia arbitrului se acceptă; protestul poate aduce o pedeapsă.',
  ],
  cuvinte: [
    { cuvant: 'abatere', sens: 'încălcarea unei reguli din regulament' },
    { cuvant: 'fault', sens: 'contact interzis cu adversarul' },
    { cuvant: 'avantaj', sens: 'jocul continuă în favoarea echipei faultate' },
    { cuvant: 'eliminare', sens: 'jucătorul iese din joc (definitiv sau pentru un timp)' },
    { cuvant: 'inferioritate', sens: 'echipa joacă cu un jucător mai puțin' },
  ],
  intrebari: [
    { q: 'Ce primește un baschetbalist faultat la aruncare, dacă mingea nu a intrat?', r: 'Două aruncări libere.' },
    { q: 'Ce urmează la fotbal după un fault în propria suprafață de pedeapsă?', r: 'Penalti pentru adversari.' },
    { q: 'Ce înseamnă aruncarea liberă la handbal?', r: 'Repunerea mingii în joc, din locul greșelii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Greșeala cu mingea dă mingea adversarilor. Faultul aduce aruncări libere la baschet, lovitură liberă sau penalti la fotbal, aruncare liberă sau de la șapte metri la handbal. Pedepsele pentru abateri repetate cresc pe trepte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Împingerea adversarului este...', null, 'fault', ['dribling', 'pasă'], 'Împingerea e contact interzis.'),
    e('Cartonașul roșu înseamnă...', null, 'eliminare', ['avertisment', 'gol'], 'Roșul elimină, galbenul avertizează.'),
    e('După pași la baschet, mingea...', null, 'trece la adversari', ['rămâne la mine', 'se aruncă la coș'], 'Greșeala cu mingea dă mingea adversarilor.'),
    e('O aruncare liberă reușită, la baschet, valorează...', null, 'un punct', ['două puncte', 'trei puncte'], 'Aruncarea liberă valorează un punct.'),
    // mediu
    e('🏀 Câte faulturi poate face un jucător până iese din joc?', 'La baschet, câte faulturi poate face un jucător până iese din joc?', 'cinci', ['două', 'zece'], 'După cinci faulturi, jucătorul iese din joc.'),
    e('Palma ajunge sub minge și o ține în timpul driblingului. Este...', null, 'purtarea mingii', ['pasă', 'fault'], 'Purtarea mingii e o greșeală cu mingea.'),
    e('Faultul în propria suprafață de pedeapsă, la fotbal, aduce...', null, 'penalti', ['aut', 'corner'], 'În suprafața proprie, faultul înseamnă penalti.'),
    e('Două cartonașe galbene, la fotbal, fac...', null, 'un cartonaș roșu', ['un gol', 'un penalti'], 'Al doilea galben aduce eliminarea.'),
    e('La handbal, mingea iese peste linia laterală. Urmează...', null, 'aruncarea de la margine', ['corner', 'penalti'], 'Adversarii repun mingea cu un picior pe linie.'),
    e('La handbal, eliminarea durează...', null, 'două minute', ['tot meciul, mereu', 'zece secunde'], 'Eliminarea obișnuită la handbal durează două minute.'),
    // de gândire
    e('La handbal, aruncarea liberă înseamnă...', null, 'repunerea mingii în joc', ['un punct', 'o aruncare de la șapte metri'], 'La handbal, aruncarea liberă doar repune mingea.'),
    e('Faultat, dar colegul pleacă singur spre poartă. Arbitrul...', null, 'aplică avantajul', ['oprește jocul', 'dă penalti'], 'Avantajul lasă jocul să continue în favoarea echipei faultate.'),
    e('Mihai spune: „Am împins fără să vreau, deci nu e fault.” Are dreptate?', null, 'nu, tot fault este', ['da, nu e fault', 'da, primește un punct'], 'Arbitrul judecă ce s-a întâmplat. Faultul fără intenție tot fault rămâne.'),
    e('🏀 Faultat la aruncare, coșul intră. Ce urmează?', 'La baschet, ești faultat la aruncare, iar coșul intră. Ce urmează?', 'coșul contează, plus o aruncare liberă', ['coșul nu contează', 'două aruncări libere și coșul'], 'Coșul se punctează și mai primești o aruncare liberă.'),
  ];
}
