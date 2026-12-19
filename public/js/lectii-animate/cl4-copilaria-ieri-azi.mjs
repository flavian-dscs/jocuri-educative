// Istorie, clasa a IV-a: Copilăria de ieri și de azi. Generațiile pe axa timpului (străbunicii, bunicii, părinții);
// sursele despre copilăria de altădată (poveștile bunicilor, fotografii, obiecte, caiete); jucării făcute în casă și jocuri
// de afară (șotron, de-a v-ați ascunselea, leapșa, coarda, țurca, arșice); școala de altădată (o sală pentru mai multe
// clase, tocul cu peniță și călimara, uniforma); treburile copiilor de la sat; lampa cu gaz și scrisorile; comparația
// ieri – azi și ce a rămas la fel (joaca, prietenii, colindul). Fără idealizare: copilăria era și joacă, și muncă.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-copilaria-ieri-azi', titlu: 'Copilăria de ieri și de azi', icon: '🪀', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-copilaria'] };
export const CAPITOLE = ['Pornim', 'Jocuri și jucării', 'La școală și acasă', 'Ce s-a schimbat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🧓', 'străbunicii', 130, 150, 90), ob('s2', '👵', 'bunicii', 312, 150, 90), ob('s3', '🧒', 'tu, azi', 494, 150, 90)];
const AXA = [
  { k: 'ax', w: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', x: 312, y: 200, m: 22, c: '#ffffff' },
  ob('s1', '🧓', 'străbunicii', 90, 120, 56), ob('s2', '👵', 'bunicii', 240, 120, 56), ob('s4', '👩', 'părinții', 390, 120, 56), ob('s3', '🧒', 'tu', 540, 120, 56),
  et('a1', 'acum 80 de ani', 90, 250, '#fde68a', 15), et('a2', 'acum 50 de ani', 240, 250, '#fde68a', 15), et('a3', 'acum 30 de ani', 390, 250, '#fde68a', 15), et('a4', 'azi', 540, 250, '#bbf7d0', 15),
  et('a5', 'cam atunci au fost copii', 312, 330, '#e5e7eb', 18),
];
const SURSE = [
  ob('u1', '🗣️', 'poveștile bunicilor', 90, 140, 70), ob('u2', '🖼️', 'fotografii vechi', 240, 140, 70), ob('u3', '🧸', 'obiecte păstrate', 390, 140, 70), ob('u4', '📒', 'caiete, scrisori', 540, 140, 70),
  et('u5', 'SURSE despre copilăria de altădată', 312, 300, '#fde68a', 19),
];
const JUCARII = [
  ob('j1', '🧵', 'păpuși din cârpe', 90, 140, 70), ob('j2', '🌽', 'păpuși din foi de porumb', 240, 140, 70), ob('j3', '🪵', 'căruțe de lemn', 390, 140, 70), ob('j4', '🧶', 'mingi din cârpe', 540, 140, 70),
  et('j5', 'jucării făcute în casă', 312, 300, '#fde68a', 20),
];
const AFARA = [
  et('f1', 'șotron', 130, 70, '#bbf7d0', 20), et('f2', 'de-a v-ați ascunselea', 400, 70, '#bbf7d0', 20),
  et('f3', 'leapșa', 110, 150, '#bbf7d0', 20), et('f4', 'coarda', 312, 150, '#bbf7d0', 20), et('f5', 'țurca', 500, 150, '#bbf7d0', 20),
  ob('f6', '🦴', 'arșice: oscioare mici de oaie', 312, 250, 60),
];
const AZI_JOC = [ob('z1', '🧸', 'jucării din magazin', 130, 150, 80), ob('z2', '📱', 'jocuri pe tabletă', 312, 150, 80), ob('z3', '🛝', 'locuri de joacă', 494, 150, 80)];
const SCOALA = [
  ob('c1', '🏫', 'o sală pentru mai multe clase', 170, 140, 100), ob('c2', '🚶', 'pe jos, kilometri întregi', 450, 140, 100),
  et('c3', 'școala la sat, pe vremea străbunicilor', 312, 300, '#fde68a', 19),
];
const TOC = [
  ob('t1', '🖋️', 'tocul cu peniță', 130, 140, 90), et('t2', 'călimara cu cerneală', 312, 140, '#e5e7eb', 18), ob('t3', '👔', 'uniforma', 494, 140, 90),
  et('t4', 'atenție la petele de cerneală!', 312, 300, '#fecaca', 19),
];
const TREBURI = [
  ob('r1', '🪣', 'apă de la fântână', 112, 140, 80), ob('r2', '🐑', 'păzeau oile', 312, 140, 80), ob('r3', '🌾', 'ajutau la câmp', 512, 140, 80),
  et('r4', 'copilăria: și joacă, și muncă', 312, 300, '#fde68a', 20),
];
const SEARA = [ob('l1', '🪔', 'lampa cu gaz', 130, 150, 90), ob('l2', '✉️', 'veștile: prin scrisori', 312, 150, 90), ob('l3', '📵', 'fără telefon mobil', 494, 150, 90)];
// tabelul ieri – azi
const TABEL = [
  et('h0', '', 90, 60, '#e5e7eb', 16), et('h1', 'IERI', 280, 60, '#fde68a', 20), et('h2', 'AZI', 490, 60, '#bbf7d0', 20),
  et('w1', 'jucăriile', 90, 125, '#e5e7eb', 16), et('i1', 'făcute în casă', 280, 125, '#fffbea', 17), et('z1', 'din magazin, electronice', 490, 125, '#f0fdf4', 17),
  et('w2', 'la școală', 90, 190, '#e5e7eb', 16), et('i2', 'toc și călimară', 280, 190, '#fffbea', 17), et('z2', 'pix, calculator', 490, 190, '#f0fdf4', 17),
  et('w3', 'seara', 90, 255, '#e5e7eb', 16), et('i3', 'lampa cu gaz', 280, 255, '#fffbea', 17), et('z3', 'curent electric', 490, 255, '#f0fdf4', 17),
  et('w4', 'veștile', 90, 320, '#e5e7eb', 16), et('i4', 'scrisori', 280, 320, '#fffbea', 17), et('z4', 'telefon, internet', 490, 320, '#f0fdf4', 17),
].filter((o) => o.w);
const LAFEL = [
  ob('lf1', '⚽', 'joaca', 90, 140, 70), ob('lf2', '🤝', 'prietenii', 240, 140, 70), ob('lf3', '🌟', 'colindul', 390, 140, 70), ob('lf4', '📖', 'poveștile', 540, 140, 70),
  et('lf5', 'au rămas la fel', 312, 300, '#bbf7d0', 22),
];
const INTERVIU = [ob('v1', '🧒', 'întrebi', 200, 140, 100), ob('v2', '👵', 'povestește', 420, 140, 100), et('v3', 'amintirile bunicilor: o sursă istorică', 312, 300, '#fde68a', 19)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi și țin minte trecutul. Azi facem o călătorie în timp, dar nu foarte departe: în copilăria bunicilor și a străbunicilor tăi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunica spune mereu că pe vremea ei era altfel. Cum adică altfel?' },
  { c: 'B', poza: 'arata', t: 'Hai să aflăm! Părinții tăi au fost copii acum cam treizeci de ani, bunicii acum cam cincizeci de ani, iar străbunicii acum cam optzeci de ani. E destul de aproape ca să-i putem întreba chiar pe ei.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Despre copilăria de altădată aflăm din surse: poveștile bunicilor, fotografiile vechi, obiectele păstrate în casă sau la muzeu, caietele și scrisorile de demult.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'O fotografie veche cu bunicul în prima zi de școală este:', var: ['o sursă istorică', 'o poveste inventată', 'o jucărie'], corect: 'o sursă istorică', bine: 'Corect! Fotografia ne arată cum arătau atunci hainele, școala și copiii. Este o sursă istorică.', rau: 'Fotografia este o sursă istorică: din ea aflăm cum arătau, demult, școala, hainele și copiii.' }, s: { obiecte: cu(SURSE, 'u2', { lumina: true }) } },

  // Jocuri și jucării
  { cap: 1, c: 'B', poza: 'arata', t: 'Copiii de altădată aveau puține jucării cumpărate. Multe și le făceau singuri sau cu ajutorul celor mari: păpuși din cârpe sau din foi de porumb, căruțe de lemn, mingi din cârpe cusute strâns.', s: { obiecte: JUCARII } },
  { c: 'B', poza: 'arata', t: 'Și se jucau mult afară, cu toți copiii de pe uliță: șotron, de-a v-ați ascunselea, leapșa, coarda sau țurca. Unii se jucau cu arșice, niște oscioare mici de oaie, pe care le aruncau și le prindeau.', s: { obiecte: AFARA } },
  { c: 'C', poza: 'bucuros', t: 'Șotron și de-a v-ați ascunselea ne jucăm și noi, în curtea școlii!' },
  { c: 'B', poza: 'arata', t: 'Exact! Unele jocuri au rămas aceleași. Azi, în schimb, ai și jucării din magazin, jocuri pe tabletă sau pe calculator și locuri de joacă amenajate.', s: { obiecte: AZI_JOC } },
  { c: 'B', q: { text: 'Din ce își făceau unii copii de demult păpușile?', var: ['din cârpe', 'din plastic', 'din sticlă'], corect: 'din cârpe', bine: 'Bravo! Păpușile erau făcute în casă, din cârpe sau din foi de porumb.', rau: 'Jucăriile din plastic au venit mai târziu. Demult, păpușile se făceau în casă, din cârpe sau din foi de porumb.' }, s: { obiecte: cu(JUCARII, ['j1', 'j2'], { lumina: true }) } },

  // La școală și acasă
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum arăta școala? Pe vremea străbunicilor, la sat, copiii din mai multe clase învățau uneori în aceeași sală, cu un singur învățător. Mulți mergeau pe jos, kilometri întregi, până la școală.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Străbunicii scriau cu tocul cu peniță, pe care îl înmuiau în călimara cu cerneală. Trebuia mare grijă, ca să nu faci pete pe caiet! Pe vremea bunicilor, elevii purtau uniformă.', s: { obiecte: TOC } },
  { c: 'B', q: { text: 'Cu ce scriau străbunicii la școală?', var: ['cu tocul cu peniță', 'cu tableta', 'cu pixul cu gel'], corect: 'cu tocul cu peniță', bine: 'Corect! Înmuiau tocul în călimară și scriau cu mare atenție.', rau: 'Tableta și pixul cu gel au apărut mult mai târziu. Străbunicii scriau cu tocul cu peniță, înmuiat în cerneală.' }, s: { obiecte: cu(TOC, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă, copiii aveau multe treburi. La sat, aduceau apă de la fântână, păzeau oile sau gâștele, ajutau la câmp. Copilăria de atunci nu era doar joacă: era adesea și muncă grea.', s: { obiecte: TREBURI } },
  { c: 'B', poza: 'arata', t: 'Pe vremea străbunicilor, în multe sate nu era curent electric. Seara se citea la lumina lămpii cu gaz. Nu existau telefoane mobile, nici internet: veștile de la rude veneau prin scrisori.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'Ce treabă făceau adesea copiii de la sat, demult?', var: ['aduceau apă', 'încărcau telefonul', 'trimiteau mesaje'], corect: 'aduceau apă', bine: 'Bravo! Aduceau apă de la fântână, păzeau animalele, ajutau la câmp.', rau: 'Pe atunci nu erau telefoane mobile. Copiii aduceau apă de la fântână, păzeau animalele și ajutau la câmp.' }, s: { obiecte: cu(TREBURI, 'r1', { lumina: true }) } },

  // Ce s-a schimbat
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să punem față în față copilăria de ieri și pe cea de azi, într-un tabel. Pe fiecare rând compari același lucru: jucăriile, școala, lumina de seara și felul în care aflăm vești.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Ce aveau copiii de azi și nu aveau bunicii când erau mici?', var: ['telefon mobil', 'prieteni', 'jocuri'], corect: 'telefon mobil', bine: 'Corect! Bunicii aveau și ei prieteni și jocuri, dar telefonul mobil a apărut mult mai târziu.', rau: 'Prieteni și jocuri au avut și bunicii. Telefonul mobil, însă, a apărut când ei erau deja mari.' }, s: { obiecte: cu(TABEL, 'z4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dar unele lucruri nu s-au schimbat deloc. Copiii de atunci și cei de azi se joacă, au prieteni, ascultă povești și merg cu colindul de Crăciun.', s: { obiecte: LAFEL } },
  { c: 'B', q: { text: 'Ce a rămas la fel, din copilăria bunicilor până azi?', var: ['colindul', 'lampa cu gaz', 'tocul cu peniță'], corect: 'colindul', bine: 'Bravo! Colindul este o tradiție a copiilor, păstrată de demult până azi.', rau: 'Lampa cu gaz și tocul cu peniță au rămas în trecut. Colindul, în schimb, se păstrează și azi.' }, s: { obiecte: cu(LAFEL, 'lf3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o s-o întreb pe bunica ce se juca ea când avea vârsta mea!', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Asta e o adevărată cercetare de istorie. Când pui întrebări și asculți cu atenție, amintirile bunicilor devin o sursă prețioasă despre trecut.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre copilăria de ieri și de azi.', s: { obiecte: [], card: { titlu: '⭐ Copilăria de ieri și de azi', randuri: ['Aflăm din povești, fotografii, obiecte, caiete.', 'Ieri: jucării făcute în casă și jocuri afară.', 'Ieri: tocul cu peniță, lampa cu gaz, scrisori.', 'Copilăria de demult era și joacă, și muncă.', 'La fel ca azi: joaca, prietenii, colindul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Copiii de demult aveau jucării făcute în casă, scriau cu tocul cu peniță și ajutau mult în gospodărie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numesc oscioarele de oaie cu care se jucau copiii de demult?', null, 'arșice', ['nasturi', 'bile'], 'Arșicele sunt oscioare mici de oaie, pe care copiii le aruncau și le prindeau.'),
    e('Cu ce se lumina casa seara, la sat, pe vremea străbunicilor?', null, 'cu lampa cu gaz', ['cu becuri colorate', 'cu ecranul'], 'În multe sate nu era curent electric, așa că oamenii aprindeau lampa cu gaz.'),
    e('Ce este o fotografie veche din copilăria bunicilor?', null, 'o sursă istorică', ['o jucărie', 'o hartă'], 'Din fotografie aflăm cum arătau, demult, hainele, casele și copiii.'),
    e('Ce joc se jucau și bunicii, și copiii de azi?', null, 'șotronul', ['jocul pe tabletă', 'jocul pe telefon'], 'Șotronul se juca și demult, și azi. Tableta și telefonul au apărut mult mai târziu.'),
    e('Cum primeau oamenii vești de la rudele din alt oraș, pe vremea străbunicilor?', null, 'prin scrisori', ['prin e-mail', 'pe internet'], 'Pe atunci nu exista internet. Veștile veneau prin scrisori.'),
    e('Ce putem spune despre copilăria de demult?', null, 'era și joacă, și muncă', ['era doar joacă', 'era doar muncă'], 'Copiii se jucau mult afară, dar aveau și multe treburi în gospodărie.'),
  ];
}
