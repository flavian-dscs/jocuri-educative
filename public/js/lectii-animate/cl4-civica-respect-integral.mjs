// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre respect și lipsa de respect – ce știm deja
// (valorile morale și perechile lor, regula de aur); ce este respectul (țin seama de sentimentele, părerea, lucrurile,
// munca și timpul celuilalt) și demnitatea (aceeași valoare pentru fiecare om); cum arătăm respectul: în vorbe (formulele
// de politețe, „dumneavoastră”), în ton și gesturi, în fapte (aștept rândul, cer voie, ascult până la capăt, sunt la
// timp); lipsa de respect (jignirea, porecla, batjocura, imitarea, ignorarea, vorbele pe la spate, lucrurile stricate) și
// discriminarea; cum răspund calm când nu sunt respectat; respect pentru toți: oameni de toate vârstele, munca altora,
// obiceiurile altora, natura și bunurile comune; exersăm: sortăm fapte; capcane: respectul nu e prietenie, nu e frică, e reciproc, „n-am zis
// nimic urât”; aplicăm: respectul față de mine, săptămâna respectului. Programa: „Valori morale: respect/lipsă de
// respect” (competența 2.1). Întâmplare originală: „Echipa de la sport”, de Bali. Variantele De bază și Completă:
// cl4-civica-respect(-complet). Profesor: Bali.
import { FINAL, cu, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respect-integral', baza: 'cl4-civica-respect', titlu: 'Respectul și lipsa de respect', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respect'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este respectul', 'Cum arătăm respectul', 'Lipsa de respect', 'Respect pentru toți', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });

const SPORT = [ob('s1', '🏐', 'ora de sport', 130, 140, 90), ob('s2', '👧', 'Bianca, colega nouă', 312, 140, 90), ob('s3', '🧒', 'Sebi', 494, 140, 90)];
const PERECHI = [et('p0', 'Valori morale și opusul lor', 312, 50, '#e5e7eb', 22), et('p1', 'binele – răul', 312, 120, '#dcfce7', 22), et('p2', 'cinstea – necinstea', 312, 180, '#dcfce7', 22),
  et('p3', 'respectul – lipsa de respect', 312, 245, '#bbf7d0', 24), et('p4', 'Ce ție nu-ți place, altuia nu-i face.', 312, 320, '#fde68a', 19)];
const DEF = [et('d0', 'Respectul: țin seama de celălalt', 312, 50, '#bbf7d0', 24),
  ...rand([['s', '💗', 'sentimente'], ['p', '💬', 'păreri'], ['l', '🎒', 'lucruri'], ['m', '🧹', 'muncă'], ['t', '⏰', 'timp']], 190, { m: 64 })];
const DEMN = [ob('d', '⚖️', 'aceeași valoare pentru toți', 312, 130, 120), et('d1', 'Demnitatea: valoarea fiecărui om.', 312, 290, '#bbf7d0', 22)];
const SEMNE = [
  ...[['h1', 'VORBE', 104], ['h2', 'TON ȘI GESTURI', 312], ['h3', 'FAPTE', 520]].map(([k, w, x]) => et(k, w, x, 50, '#bbf7d0', 19)),
  ...coloanaCuv([['a1', 'bună ziua'], ['a2', 'vă rog'], ['a3', 'mulțumesc']], 120, { m: 19, bg: '#dcfce7' }, 58, 104),
  ...coloanaCuv([['b1', 'privesc omul'], ['b2', 'vorbesc calm'], ['b3', 'nu strâmb din nas']], 120, { m: 19, bg: '#dcfce7' }, 58, 312),
  ...coloanaCuv([['c1', 'aștept rândul'], ['c2', 'cer voie'], ['c3', 'ascult']], 120, { m: 19, bg: '#dcfce7' }, 58, 520),
];
const POLITETE = [et('t', 'Cuvinte de politețe', 312, 45, '#bbf7d0', 22),
  et('a1', 'Bună ziua! La revedere!', 160, 115, '#dcfce7', 19), et('a2', 'Vă rog! Te rog!', 464, 115, '#dcfce7', 19),
  et('a3', 'Mulțumesc! Cu plăcere!', 160, 180, '#dcfce7', 19), et('a4', 'Scuzați-mă! Pardon!', 464, 180, '#dcfce7', 19),
  et('a5', 'Îmi pare rău!', 160, 245, '#dcfce7', 19), et('a6', 'Poftă bună!', 464, 245, '#dcfce7', 19),
  et('a7', 'Adulților le spunem dumneavoastră.', 312, 315, '#fde68a', 19)];
const TIMP = [ob('t1', '⏰', 'vin la timp', 160, 140, 90), ob('t2', '✋', 'nu întrerup', 312, 140, 90), ob('t3', '👂', 'ascult până la capăt', 464, 140, 90)];
const LIPSA = [et('t', 'LIPSA DE RESPECT', 312, 40, '#fecaca', 22),
  et('l1', 'jignirea, porecla', 160, 105, '#fee2e2', 19), et('l2', 'batjocura', 464, 105, '#fee2e2', 19),
  et('l3', 'imitarea', 160, 165, '#fee2e2', 19), et('l4', 'ignorarea', 464, 165, '#fee2e2', 19),
  et('l5', 'vorbele pe la spate', 160, 225, '#fee2e2', 19), et('l6', 'lucrurile stricate', 464, 225, '#fee2e2', 19),
  et('l7', 'Te porți cu cineva ca și cum n-ar conta.', 312, 300, '#fde68a', 19)];
const DISCR = [et('d0', 'Discriminarea: îl tratez mai rău pentru că e altfel', 312, 50, '#fecaca', 18),
  ...rand([['o1', '🌍', 'altă țară'], ['o2', '🗣️', 'altă limbă'], ['o3', '👓', 'alt aspect'], ['o4', '🦽', 'o dizabilitate']], 170, { m: 64, cls: 'ingust' }),
  et('d1', 'Toți avem aceeași valoare.', 312, 300, '#bbf7d0', 22)];
const CALM = [et('c1', 'Nu-mi place cum îmi vorbești.', 312, 90, '#bfdbfe', 24), et('c2', 'Te rog să te oprești.', 312, 160, '#bfdbfe', 24), ob('ad', '🧑‍🏫', 'altfel, cer ajutorul unui adult', 312, 270, 60)];
const TOTI = rand([['v1', '👴', 'bunicii: răbdare'], ['v2', '👶', 'cei mici: blândețe'], ['v3', '🧑‍🏫', 'adulții: un salut'], ['v4', '🧒', 'colegii: prietenie']], 150, { m: 75, cls: 'ingust' });
const MUNCA = [ob('m1', '🧹', 'holul proaspăt spălat', 200, 140, 100), ob('m2', '⏳', 'aștept să se usuce', 424, 140, 100), et('m3', 'Respect munca altora.', 312, 290, '#bbf7d0', 22)];
const BUNURI = rand([['b1', '🪑', 'banca din parc'], ['b2', '📚', 'cărțile bibliotecii'], ['b3', '🗿', 'statuia din oraș'], ['b4', '🌳', 'copacii']], 150, { m: 75, cls: 'ingust' });
const FAPTE = coloanaCuv([
  ['f1', 'Îi țin ușa unui om în scaun cu rotile.'], ['f2', 'Îi imit felul de a vorbi unui coleg.'], ['f3', 'O ascult pe Irina până termină.'],
  ['f4', 'Mâzgălesc banca din parc.'], ['f5', 'Îi spun mulțumesc șoferului.'],
], 60, { m: 19, bg: '#e5e7eb' }, 64);
const FAPTE_GATA = FAPTE.map((o) => ({ ...o, bg: ['f2', 'f4'].includes(o.k) ? '#fecaca' : '#bbf7d0' }));
const PRIETEN = [et('p1', 'Prieten: pe cine aleg eu.', 312, 110, '#bfdbfe', 26), et('p2', 'Respect: pentru toți.', 312, 210, '#bbf7d0', 26)];
const RECIPROC = [ob('ant', '🧑‍🏫', 'antrenorul', 200, 140, 100), ob('cop', '🧒', 'copilul', 424, 140, 100), et('r', '⇄ respect reciproc, nu frică', 312, 290, '#bbf7d0', 22)];
const SAPTAMANA = [et('w1', 'Luni: acasă – ajut fără să mi se ceară.', 312, 50, '#fffbea', 19), et('w2', 'Marți: la școală – ascult până la capăt.', 312, 110, '#fffbea', 19),
  et('w3', 'Miercuri: pe drum – salut și mulțumesc.', 312, 170, '#fffbea', 19), et('w4', 'Joi: în parc – las curat după mine.', 312, 230, '#fffbea', 19),
  et('w5', 'Vineri: față de mine – nu las să fiu jignit.', 312, 290, '#fffbea', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre respect și lipsa de respect: ce înseamnă, cum se văd și cum ne purtăm cu respect față de toți.', s: { obiecte: [ob('mana', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'La ora de sport, doi căpitani își alegeau echipele. Bianca, o colegă nouă și mai scundă, a rămas ultima. Cineva a strigat: Nu vrem pitica! Câțiva au râs, iar ceilalți s-au făcut că n-o văd.', s: { obiecte: SPORT } },
  { c: 'C', poza: 'gandeste', t: 'Probabil voiau doar să câștige. Dar Bianca sigur s-a simțit foarte rău.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Vedem imediat ce a făcut Sebi. Întâi, ce știi deja. Valorile morale au opuse: binele și răul, cinstea și necinstea. Azi învățăm perechea respect și lipsă de respect. Iar regula de aur te ajută și aici.', s: { obiecte: PERECHI } },
  { c: 'B', q: { text: 'Care este opusul respectului?', var: ['lipsa de respect', 'cinstea', 'curajul'], corect: 'lipsa de respect', bine: 'Corect! Respectul și lipsa de respect formează o pereche de opuse.', rau: 'Cinstea și curajul sunt alte valori. Opusul respectului este lipsa de respect.' }, s: { obiecte: PERECHI } },

  // Ce este respectul
  { cap: 2, c: 'B', poza: 'arata', t: 'Respectul înseamnă să recunoști că fiecare om are valoare și să te porți cu el ca atare. Ții seama de sentimentele și de părerile lui, de lucrurile, de munca și de timpul lui.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Valoarea pe care o are fiecare om, doar pentru că este om, se numește demnitate. Nu crește odată cu banii sau cu faima și nu scade dacă cineva e nou, mic sau altfel. Toți o avem la fel.', s: { obiecte: DEMN } },
  { c: 'B', q: { text: 'Ce înseamnă să respecți pe cineva?', var: ['să ții seama de el, pentru că are valoare', 'să faci tot ce vrea el', 'să te împrietenești cu el'], corect: 'să ții seama de el, pentru că are valoare', bine: 'Corect! Ții seama de sentimentele, părerea, lucrurile și munca lui.', rau: 'Respectul nu înseamnă să faci tot ce vrea altul și nici să te împrietenești cu el. Înseamnă să ții seama de el.' }, s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Cine are demnitate?', var: ['fiecare om', 'doar oamenii celebri', 'doar adulții'], corect: 'fiecare om', bine: 'Corect! Demnitatea o are fiecare om, doar pentru că este om.', rau: 'Demnitatea nu depinde de vârstă sau de faimă. O are fiecare om, la fel.' }, s: { obiecte: DEMN } },

  // Cum arătăm respectul
  { cap: 3, c: 'B', poza: 'arata', t: 'Respectul se vede în trei feluri. În vorbe: salutul, te rog, mulțumesc. În ton și gesturi: privești omul, vorbești calm. În fapte: aștepți rândul, ceri voie, asculți.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Cuvintele de politețe sunt semne mici de respect: bună ziua, la revedere, vă rog, mulțumesc, cu plăcere, scuzați-mă, îmi pare rău. Adulților pe care nu-i cunoaștem bine le spunem dumneavoastră.', s: { obiecte: POLITETE } },
  { c: 'B', poza: 'arata', t: 'Respectăm și timpul altora: venim la timp, nu întrerupem, ascultăm până la capăt. Cine întârzie mereu îi face pe ceilalți să aștepte degeaba.', s: { obiecte: TIMP } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce le spunem unora dumneavoastră, iar altora tu?' },
  { c: 'B', poza: 'arata', t: 'Dumneavoastră arată respect față de cei mai în vârstă sau față de cei pe care nu-i cunoaștem bine. În familie și între colegi spunem tu, dar tot cu respect.', s: { obiecte: cu(POLITETE, 'a7', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum îi ceri o carte doamnei bibliotecare?', var: ['Vă rog să-mi dați cartea.', 'Dă-mi cartea!', 'Cartea, repede!'], corect: 'Vă rog să-mi dați cartea.', bine: 'Bravo! Ai folosit vă rog și forma dumneavoastră.', rau: 'Celelalte sunt porunci, fără politețe. Cu respect spui: Vă rog să-mi dați cartea.' }, s: { obiecte: POLITETE } },
  { c: 'B', q: { text: 'Spui mulțumesc cu o voce plictisită și te uiți în altă parte. Ce lipsește?', var: ['respectul din ton și gesturi', 'cuvântul potrivit', 'nimic'], corect: 'respectul din ton și gesturi', bine: 'Corect! Cuvântul e bun, dar tonul și privirea spun altceva.', rau: 'Cuvântul mulțumesc e potrivit, dar tonul plictisit arată că nu-ți pasă. Respectul se vede și în ton și gesturi.' }, s: { obiecte: SEMNE } },

  // Lipsa de respect
  { cap: 4, c: 'B', poza: 'arata', t: 'Lipsa de respect înseamnă să te porți cu cineva ca și cum n-ar conta. Are multe fețe: jignirea și porecla, batjocura, imitarea, ignorarea, vorbele pe la spate și lucrurile stricate.', s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Bianca a primit două dintr-odată: o poreclă jignitoare, pitica, și ignorarea, când ceilalți s-au făcut că n-o văd. Ignorarea doare și ea, chiar dacă nu se spune nimic.', s: { obiecte: cu(LIPSA, ['l1', 'l4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cea mai nedreaptă lipsă de respect este discriminarea: să tratezi pe cineva mai rău pentru că vine din altă țară, vorbește altă limbă, arată altfel, are o dizabilitate sau o familie diferită.', s: { obiecte: DISCR } },
  { c: 'B', q: { text: 'Un coleg poartă ochelari noi, iar cineva îi pune o poreclă. Ce este aceasta?', var: ['lipsă de respect', 'o glumă bună', 'o regulă a clasei'], corect: 'lipsă de respect', bine: 'Corect. Porecla îl rănește. Asta este lipsă de respect.', rau: 'O glumă e bună doar dacă râde și cel despre care e. Porecla îl rănește, deci este lipsă de respect.' }, s: { obiecte: LIPSA } },
  { c: 'B', q: { text: 'Un grup nu primește în joc un copil pentru că vine din altă țară. Cum se numește asta?', var: ['discriminare', 'competiție', 'o regulă a jocului'], corect: 'discriminare', bine: 'Corect. Îl tratează mai rău doar pentru că e altfel.', rau: 'Când cineva e tratat mai rău pentru că e altfel, se numește discriminare.' }, s: { obiecte: DISCR } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva nu mă respectă pe mine? Să-i răspund la fel?' },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie. Îi spui calm și clar: Nu-mi place cum îmi vorbești. Te rog să te oprești. Dacă nu se oprește, te îndepărtezi și ceri ajutorul unui adult. Jignirile primite înapoi doar cresc cearta.', s: { obiecte: CALM } },

  // Respect pentru toți
  { cap: 5, c: 'B', poza: 'arata', t: 'Respectul e pentru toți. Bunicii au nevoie de răbdare, cei mici de blândețe, adulții care ne ajută merită un salut și un mulțumesc, iar colegii, o purtare prietenoasă.', s: { obiecte: TOTI } },
  { c: 'B', poza: 'arata', t: 'Respectăm și munca altora. Îngrijitoarea tocmai a spălat holul. Dacă trecem în fugă cu pantofii plini de noroi, îi stricăm munca. Dacă așteptăm să se usuce, o respectăm.', s: { obiecte: MUNCA } },
  { c: 'B', poza: 'arata', t: 'Respectăm natura și bunurile tuturor: băncile din parc, cărțile bibliotecii, statuile, copacii. Sunt ale tuturor, deci și ale celor care vin după noi.', s: { obiecte: BUNURI } },
  { c: 'B', poza: 'arata', t: 'Respectăm și obiceiurile altora. Dacă un coleg aduce o mâncare pe care n-o cunoști, poți fi {curios} fără să jignești: Ce e? Arată interesant!', s: { obiecte: [ob('g', '🥙', 'o gustare necunoscută', 312, 150, 110)] } },
  { c: 'B', q: { text: 'Pe o bancă nouă din parc, cineva vrea să-și scrijelească numele. Ce îi spui?', var: ['banca e a tuturor, n-o strica', 'scrie și numele meu', 'nu e treaba mea'], corect: 'banca e a tuturor, n-o strica', bine: 'Bravo! Când păstrăm bunurile comune, îi respectăm pe toți cei care le folosesc.', rau: 'Banca este a tuturor. Dacă o stricăm, nu-i respectăm pe ceilalți. Îi spui politicos să n-o strice.' }, s: { obiecte: BUNURI } },
  { c: 'B', q: { text: 'Bunicul te întreabă a treia oară cum se trimite o poză. Ce faci?', var: ['îi arăt încă o dată, cu răbdare', 'oftez și plec', 'râd de el'], corect: 'îi arăt încă o dată, cu răbdare', bine: 'Bravo! Și tu ai avut nevoie de mai multe încercări când ai învățat ceva nou.', rau: 'Oftatul și râsul îl fac pe bunic să se simtă prost. Îi arăți încă o dată, cu răbdare.' }, s: { obiecte: TOTI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care arată respect și care, lipsă de respect?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Ușa ținută, ascultatul până la capăt și mulțumesc pentru șofer arată respect. Imitarea colegului și banca mâzgălită, nu.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai văzut că respectul îi privește și pe oameni, și lucrurile tuturor.', s: { obiecte: FAPTE_GATA } },
  { c: 'B', q: { text: 'Irina povestește ceva, iar tu o întrerupi mereu. Ce arăți?', var: ['lipsă de respect față de timpul și părerea ei', 'respect', 'curaj'], corect: 'lipsă de respect față de timpul și părerea ei', bine: 'Corect! Respectul înseamnă s-o asculți până termină.', rau: 'Când întrerupi mereu, arăți că părerea ei nu contează. Asta e lipsă de respect.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum, capcanele. Prima: să crezi că îi respecți doar pe cei care îți plac. Respectul nu e prietenie. Poți să nu te împrietenești cu cineva, dar tot îl respecți.', s: { obiecte: PRIETEN } },
  { c: 'B', poza: 'gandeste', t: 'A doua: să confunzi respectul cu frica. Antrenorul te respectă când îți explică răbdător, iar tu îl respecți când îl asculți. Nu din frică, ci pentru că țineți seama unul de altul. Respectul adevărat e reciproc.', s: { obiecte: RECIPROC } },
  { c: 'B', q: { text: 'Ce înseamnă că respectul este reciproc?', var: ['ne respectăm unul pe altul', 'doar copiii îi respectă pe adulți', 'respectul se cumpără'], corect: 'ne respectăm unul pe altul', bine: 'Corect! Copiii îi respectă pe adulți, iar adulții îi respectă pe copii.', rau: 'Reciproc înseamnă în ambele sensuri: și adulții îi respectă pe copii, și copiii pe adulți.' }, s: { obiecte: RECIPROC } },
  { c: 'B', poza: 'gandeste', t: 'A treia: N-am zis nimic urât! Dar imitarea, oftatul, privirea de sus sau ignorarea rănesc la fel. Și vorbele pe la spate: testul simplu este să te întrebi, aș spune asta și în fața lui?', s: { obiecte: [et('n', 'N-am zis nimic urât!', 312, 100, '#fee2e2', 26), et('n2', 'Dar m-am strâmbat? Am ignorat?', 312, 190, '#fde68a', 22), ob('ureche', '👂', 'aș spune asta și în fața lui?', 312, 290, 60)] } },
  { c: 'B', q: { text: 'Colegii râd de cineva pe la spate. El nu află. E lipsă de respect?', var: ['da, chiar dacă nu află', 'nu, pentru că nu aude', 'doar dacă se supără'], corect: 'da, chiar dacă nu află', bine: 'Corect! Ținem seama de om și când nu e de față.', rau: 'Lipsa de respect există și când omul nu aude. Testul: aș spune asta și în fața lui?' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Și Bianca? Sebi, căpitanul echipei, a spus: O aleg pe Bianca. Și, vă rog, fără porecle! La joc, Bianca a prins cele mai multe mingi. A doua zi, colegul care o strigase pitica și-a cerut iertare.', s: { obiecte: cu(SPORT, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a arătat Sebi prin alegerea lui?', var: ['respect față de Bianca', 'că vrea doar să câștige', 'că nu-i pasă de echipă'], corect: 'respect față de Bianca', bine: 'Corect! A ținut seama de ea și a oprit porecla.', rau: 'Sebi n-a ales-o ca să câștige și nici din nepăsare. A arătat respect față de ea și a oprit porecla.' }, s: { obiecte: SPORT } },
  { c: 'B', poza: 'arata', t: 'Respectul începe și cu tine. Să te respecți înseamnă să ai grijă de tine, să nu lași pe nimeni să te jignească și să nu faci ceva rău doar ca să te placă alții.', s: { obiecte: [ob('eu', '🪞', 'respectul față de mine', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Care este un semn de respect față de tine?', var: ['nu las pe nimeni să mă jignească', 'îi jignesc primul pe alții', 'fac tot ce mi se cere'], corect: 'nu las pe nimeni să mă jignească', bine: 'Bravo! Spui calm nu jignirilor și ceri ajutor la nevoie.', rau: 'Respectul față de tine nu înseamnă să-i jignești pe alții sau să faci orice ți se cere. Înseamnă să nu lași pe nimeni să te jignească.' } },
  { c: 'B', poza: 'arata', t: 'O provocare: săptămâna respectului. În fiecare zi alegi un loc și un semn de respect.', s: { obiecte: SAPTAMANA } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu doamna de la cantină. Nu i-am spus niciodată mulțumesc!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Respectul: țin seama de sentimentele, părerea, lucrurile, munca și timpul altuia.', 'Fiecare om are demnitate: aceeași valoare pentru toți.', 'Respectul se vede în vorbe, în ton și gesturi, în fapte.', 'Lipsa de respect: jignirea, porecla, batjocura, imitarea, ignorarea.', 'Discriminarea: îl tratez mai rău pe cineva pentru că e altfel.', 'Respect oamenii, munca lor, obiceiurile lor, natura, bunurile tuturor.', 'Respectul e pentru toți, e reciproc și începe cu mine.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Demnitate: valoarea fiecărui om.', 'Politețe: purtare frumoasă, cu vorbe ca te rog și mulțumesc.', 'Discriminare: îl tratezi mai rău pe cineva pentru că e altfel.', 'Reciproc: de ambele părți, unul față de altul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Respectul înseamnă să recunosc că fiecare om are valoare și să țin seama de sentimentele, părerea, lucrurile, munca și timpul lui.',
    'Fiecare om are demnitate: aceeași valoare pentru toți, oricum ar arăta și de oriunde ar veni.',
    'Respectul se vede în vorbe (bună ziua, vă rog, mulțumesc), în ton și gesturi și în fapte (aștept rândul, cer voie, ascult).',
    'Lipsa de respect: jignirea, porecla, batjocura, imitarea, ignorarea, vorbele pe la spate, lucrurile stricate.',
    'Discriminarea înseamnă să tratezi pe cineva mai rău pentru că e altfel. Este nedreaptă.',
    'Respectăm oamenii de toate vârstele, munca și obiceiurile altora, natura și bunurile comune.',
    'Respectul nu e prietenie și nici frică; el este reciproc și începe cu respectul față de mine.',
    'Când nu sunt respectat, spun calm „Te rog să te oprești” și, la nevoie, cer ajutorul unui adult.',
  ],
  cuvinte: [
    { cuvant: 'demnitate', sens: 'valoarea pe care o are fiecare om, doar pentru că este om' },
    { cuvant: 'politețe', sens: 'purtare frumoasă, cu vorbe ca te rog, mulțumesc, scuzați-mă' },
    { cuvant: 'discriminare', sens: 'să tratezi pe cineva mai rău pentru că e altfel' },
    { cuvant: 'reciproc', sens: 'de ambele părți, unul față de altul' },
    { cuvant: 'batjocură', sens: 'să râzi de cineva ca să-l faci de râs' },
  ],
  intrebari: [
    { q: 'Numește trei cuvinte de politețe.', r: 'De exemplu: bună ziua, vă rog, mulțumesc (sau scuzați-mă, cu plăcere).' },
    { q: 'Ce este discriminarea?', r: 'Să tratezi pe cineva mai rău pentru că e altfel (altă țară, limbă, înfățișare, dizabilitate).' },
    { q: 'Ce faci când cineva nu te respectă?', r: 'Îi spun calm să se oprească; dacă nu se oprește, cer ajutorul unui adult. Nu răspund cu jigniri.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Respectul înseamnă să recunoști că fiecare om are valoare și să ții seama de el.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este un cuvânt de politețe?', null, 'mulțumesc', ['lasă-mă', 'repede']),
    e('Care faptă arată respect?', null, 'aștept să-mi vină rândul', ['îi întrerup pe alții', 'râd de un coleg']),
    e('Care faptă arată lipsă de respect?', null, 'pun porecle colegilor', ['salut vecinii', 'ascult până la capăt']),
    e('Cui îi datorăm respect?', null, 'fiecărui om', ['doar celor bogați', 'doar prietenilor'], 'Fiecare om are aceeași valoare.'),
    e('Cum li te adresezi adulților pe care nu-i cunoști bine?', null, 'cu dumneavoastră', ['cu tu', 'cu măi'], 'Forma dumneavoastră arată respect.'),
    // mediu
    e('Valoarea pe care o are fiecare om, doar pentru că e om, se numește...', null, 'demnitate', ['noroc', 'faimă'], 'Demnitatea o avem toți la fel.'),
    e('Să tratezi pe cineva mai rău pentru că e altfel se numește...', null, 'discriminare', ['competiție', 'politețe'], 'Discriminarea este nedreaptă.'),
    e('Cum respecți munca îngrijitoarei care a spălat holul?', null, 'aștept să se usuce', ['alerg cu noroi pe pantofi', 'arunc hârtii'], 'Respectăm și munca altora.'),
    e('Să faci ca și cum un coleg n-ar exista este...', null, 'ignorare, lipsă de respect', ['o glumă', 'politețe'], 'Ignorarea rănește și ea.'),
    e('Un coleg aduce o mâncare necunoscută. Cum întrebi cu respect?', null, 'Ce e? Arată interesant!', ['Ce e chestia aia urâtă?', 'Nu mai aduce așa ceva!'], 'Poți pune întrebări fără să jignești.'),
    // de gândire
    e('Respectul înseamnă că trebuie să-ți fie prieteni toți?', null, 'nu, dar îi respect pe toți', ['da, toți sunt prieteni'], 'Prietenii îi alegi; respectul e pentru toți.'),
    e('Cineva te jignește. Ce faci?', null, 'îi spun calm să se oprească', ['îl jignesc și eu', 'îl lovesc'], 'Jignirile primite înapoi doar cresc cearta.'),
    e('Ce înseamnă că respectul este reciproc?', null, 'ne respectăm unul pe altul', ['doar copiii îi respectă pe adulți', 'respectul se cumpără'], 'Reciproc: în ambele sensuri.'),
    e('Râzi de cineva pe la spate. E lipsă de respect?', null, 'da, chiar dacă nu află', ['nu, pentru că nu aude'], 'Testul: aș spune asta și în fața lui?'),
  ];
}
