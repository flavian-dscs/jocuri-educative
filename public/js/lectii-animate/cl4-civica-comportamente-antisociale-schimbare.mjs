// Educație civică, clasa a IV-a: Comportamente antisociale (conflicte, agresivitate) și schimbarea comportamentelor –
// comportamentul antisocial face rău altora și grupului; conflictul (neînțelegere firească; contează cum îl rezolvăm:
// prin vorbă sau prin agresivitate); agresivitatea în vorbe, în fapte, prin excludere și prin mesaje; schimbarea
// comportamentului în patru pași (mă opresc și respir, spun ce simt, căutăm o soluție, îmi cer iertare și repar);
// când cineva e rănit sau agresat des, spun unui adult de încredere; la pericol, 112.
// Întâmplare originală: „Terenul din pauză”. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-antisociale-schimbare', titlu: 'Comportamente antisociale (conflicte, agresivitate) și schimbarea comportamentelor', icon: '🕊️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-antisociale-schimbare'] };
export const CAPITOLE = ['Pornim', 'Conflictul', 'Agresivitatea', 'Ne schimbăm comportamentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TEREN = [ob('b', '🧒', 'echipa lui Bogdan', 120, 150, 90), ob('t', '⚽', 'un singur teren', 312, 150, 100), ob('i', '👧', 'echipa Iuliei', 504, 150, 90)];
const CEARTA = [...TEREN, et('x1', 'E al nostru!', 120, 280, '#fecaca', 22), et('x2', 'Ba e al nostru!', 504, 280, '#fecaca', 22)];
const DOUA = [
  et('c', 'CONFLICT: vrem lucruri diferite', 312, 50, '#fde68a', 24),
  ob('d1', '🕊️', 'prin vorbă', 180, 190, 90), ob('d2', '💥', 'prin agresivitate', 444, 190, 90),
  et('ok', 'rezolvă', 180, 300, '#bbf7d0', 22), et('no', 'strică', 444, 300, '#fecaca', 22),
];
const AGRESIV = coloanaCuv([['a1', '🗯️ în vorbe: jigniri, țipete, amenințări'], ['a2', '✋ în fapte: lovituri, îmbrânceli'], ['a3', '💔 lucruri stricate'], ['a4', '🚪 excludere: nu te primim'], ['a5', '📱 mesaje care rănesc']], 50, { m: 21, bg: '#fee2e2' }, 62);
const PASII = coloanaCuv([['p1', '1. 🛑 Mă opresc. Respir adânc.'], ['p2', '2. 💬 Spun ce simt, fără să jignesc.'], ['p3', '3. 🤝 Căutăm împreună o soluție.'], ['p4', '4. 🙏 Îmi cer iertare și repar.']], 70, { m: 22, bg: '#dcfce7' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Ai învățat despre faptele care fac bine grupului. Azi vorbim despre opusul lor: comportamentele antisociale, adică faptele care fac rău altora și grupului. Și, mai ales, despre cum le schimbăm.', s: { obiecte: [ob('p', '🕊️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'În pauza mare, echipa lui Bogdan și echipa Iuliei au vrut amândouă terenul de fotbal. Dar terenul era unul singur.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Au început să strige: E al nostru! Ba e al nostru! Bogdan a smuls mingea din mâinile Iuliei. Cineva l-a îmbrâncit. Iulia a început să plângă de furie, iar pauza s-a terminat fără niciun joc.', s: { obiecte: CEARTA } },
  { c: 'C', poza: 'gandeste', t: 'Toți voiau doar să joace fotbal. Cum s-a ajuns la îmbrânceli?' },

  // Conflictul
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul a pornit de la un conflict. Un conflict este o neînțelegere între oameni care vor lucruri diferite sau au păreri diferite. Conflictele sunt firești, apar peste tot. Important e cum le rezolvăm: prin vorbă sau prin agresivitate.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Prin vorbă, conflictul se rezolvă și toată lumea câștigă ceva. Prin agresivitate, conflictul se înrăutățește: cineva e rănit, iar problema rămâne. Pe teren, nimeni n-a mai jucat.', s: { obiecte: cu(DOUA, ['d1', 'ok'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un conflict?', var: ['o neînțelegere între oameni', 'un joc de echipă', 'o regulă a școlii'], corect: 'o neînțelegere între oameni', bine: 'Corect! Apare când vrem lucruri diferite. E firesc, iar noi alegem cum îl rezolvăm.', rau: 'Conflictul este o neînțelegere între oameni care vor lucruri diferite.' } },

  // Agresivitatea
  { cap: 2, c: 'B', poza: 'arata', t: 'Agresivitatea înseamnă să rănești pe cineva. Se vede în vorbe: jigniri, țipete, amenințări. În fapte: lovituri, îmbrânceli, lucruri stricate. Prin excludere, când nu primești pe cineva. Și prin mesaje care rănesc.', s: { obiecte: AGRESIV } },
  { c: 'B', q: { text: 'Bogdan a smuls mingea, iar cineva l-a îmbrâncit. Ce fel de comportament este?', var: ['agresiv', 'prosocial', 'tolerant'], corect: 'agresiv', bine: 'Corect. Smulsul și îmbrânceala sunt agresivitate în fapte. Nu rezolvă nimic.', rau: 'Să smulgi și să îmbrâncești rănește. Este un comportament agresiv.' } },
  { c: 'B', poza: 'arata', t: 'Furia este o emoție firească. Toți ne înfuriem uneori. Dar furia nu ne dă voie să rănim. Emoția o simțim, iar fapta o alegem.', s: { obiecte: [et('e', 'Furia: o simt.', 312, 120, '#fde68a', 30), et('f', 'Fapta: o aleg.', 312, 230, '#bbf7d0', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă cineva mă jignește mereu sau mă lovește? Trebuie să tac?' },
  { c: 'B', poza: 'arata', t: 'Nu! Dacă cineva e rănit sau dacă un copil e jignit ori lovit des, spui unui adult de încredere: părinților, doamnei învățătoare, consilierului școlii. Asta nu e pârâre, e protecție. Iar dacă e un pericol mare, adultul sună la unu-unu-doi.', s: { obiecte: [ob('ad', '🧑‍🏫', 'spun unui adult de încredere', 200, 150, 100), et('u', '⭐ Pericol: 112', 440, 150, '#fecaca', 28)] } },

  // Ne schimbăm comportamentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Vestea bună: comportamentul se poate schimba. Iată patru pași. Unu: mă opresc și respir adânc, chiar număr până la zece. Doi: spun ce simt, fără să jignesc. Trei: căutăm împreună o soluție. Patru: dacă am greșit, îmi cer iertare și repar.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'A doua zi, doamna învățătoare i-a ajutat pe Bogdan și pe Iulia să încerce pașii. Bogdan a spus: Eram supărat pentru că voiam să jucăm și noi. Îmi pare rău că am smuls mingea. Iulia a spus: Și eu m-am înfuriat.', s: { obiecte: cu(PASII, ['p2', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi au căutat o soluție. Au hotărât să facă echipe amestecate și să joace toți împreună. Iar în zilele cu mulți jucători, își împart pauza: jumătate o echipă, jumătate cealaltă.', s: { obiecte: [ob('e', '⚽', 'echipe amestecate', 200, 150, 100), ob('r', '⏱️', 'sau pe rând', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Ești furios pe un coleg. Care este primul pas?', var: ['mă opresc și respir adânc', 'îl împing', 'strig cât pot de tare'], corect: 'mă opresc și respir adânc', bine: 'Corect! Când te oprești, furia scade și poți alege o faptă bună.', rau: 'Împinsul și strigătul fac conflictul mai mare. Primul pas: te oprești și respiri adânc.' } },
  { c: 'B', q: { text: 'Doi copii vor același leagăn. Care este o soluție bună?', var: ['se dau pe rând', 'cel mai puternic îl ia', 'se ceartă până pleacă unul'], corect: 'se dau pe rând', bine: 'Bravo! O soluție bună e bună pentru amândoi.', rau: 'Puterea sau cearta nu sunt soluții. Se dau pe rând, iar amândoi se joacă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre conflicte și agresivitate.', s: { obiecte: [], card: { titlu: '⭐ Conflicte, agresivitate, schimbare', randuri: ['Conflictul e firesc. Îl rezolv prin vorbă, nu prin agresivitate.', 'Agresivitatea rănește: vorbe, fapte, excludere, mesaje.', 'Furia o simt, fapta o aleg.', 'Pașii: mă opresc, spun ce simt, căutăm o soluție, repar.', 'Dacă cineva e rănit, spun unui adult de încredere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Conflictele le rezolvăm prin vorbă. Agresivitatea rănește și nu rezolvă nimic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Comportamentele antisociale:', null, 'fac rău altora', ['fac bine altora', 'nu privesc pe nimeni']),
    e('Cum rezolvăm un conflict?', null, 'prin vorbă', ['prin îmbrânceli', 'prin țipete'], 'Prin vorbă, toată lumea câștigă ceva.'),
    e('Care este o faptă agresivă?', null, 'să jignești pe cineva', ['să ceri voie', 'să aștepți la rând'], 'Agresivitatea rănește prin vorbe sau prin fapte.'),
    e('Furia este:', null, 'o emoție firească', ['o faptă rea', 'o regulă'], 'Furia o simțim, dar fapta o alegem.'),
    e('Un coleg e lovit des de alții. Ce faci?', null, 'spun unui adult de încredere', ['tac', 'râd'], 'Nu e pârâre, e protecție.'),
    e('Primul pas când ești furios:', null, 'mă opresc și respir', ['lovesc', 'strig'], 'Oprește-te, respiră, apoi alege ce faci.'),
  ];
}
