// Educație civică, clasa a IV-a: Responsabilitatea și lipsa de responsabilitate – îmi asum o sarcină și o duc la capăt;
// răspund pentru faptele mele și pentru urmările lor; recunosc și repar greșeala; lipsa de responsabilitate (amân, uit,
// dau vina pe alții, las lucrurile neterminate); responsabilitățile mele acasă, la școală, față de mine și față de natură.
// Întâmplare originală: „Răsadurile clasei”. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-responsabilitate', titlu: 'Responsabilitatea', icon: '🌱', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-responsabilitate'] };
export const CAPITOLE = ['Pornim', 'Ce este responsabilitatea', 'Lipsa de responsabilitate', 'Responsabilitățile mele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const RASAD = [ob('ras', '🌱', 'răsadurile clasei', 170, 150, 110), ob('apa', '🚿', 'udate zilnic', 340, 150, 80), ob('ral', '👧', 'Raluca, de serviciu', 500, 150, 90)];
const OFILIT = [ob('ras', '🥀', 'frunze ofilite', 170, 150, 110), ob('cal', '📅', 'luni și marți: uitat', 340, 150, 80), ob('ral', '👧', 'Raluca', 500, 150, 90)];
const DEF = [
  et('d1', 'Responsabilitatea:', 312, 50, '#bbf7d0', 26),
  ...coloanaCuv([['r1', '✅ îmi asum o sarcină și o duc la capăt'], ['r2', '🔁 răspund pentru faptele mele și urmările lor'], ['r3', '🛠️ când greșesc, recunosc și repar']], 130, { m: 21, bg: '#dcfce7' }, 70),
];
const LIPSA = coloanaCuv([['l1', '⏰ amân: las pe mâine'], ['l2', '🤷 uit și nu-mi pasă'], ['l3', '👉 dau vina pe alții'], ['l4', '🧩 las lucrurile neterminate']], 70, { m: 22, bg: '#fee2e2' }, 70);
const LOCURI = rand([['acasa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală'], ['eu', '🪥', 'față de mine'], ['nat', '🌳', 'față de natură']], 150, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre responsabilitate. Este o valoare morală pe care o vezi la oamenii pe care te poți bizui.', s: { obiecte: [ob('r', '🌱', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'În clasa Ralucăi, copiii au semănat roșii pentru târgul de primăvară. În fiecare săptămână, un elev are de udat răsadurile. Săptămâna aceasta a fost rândul Ralucăi.', s: { obiecte: RASAD } },
  { c: 'B', poza: 'arata', t: 'Luni a uitat. Marți a uitat din nou. Miercuri, frunzele erau ofilite. Raluca a spus repede: Nu e vina mea, nu mi-a amintit nimeni!', s: { obiecte: OFILIT } },
  { c: 'C', poza: 'gandeste', t: 'Dar era rândul ei. Nu trebuia să-i amintească nimeni.' },

  // Ce este responsabilitatea
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate. Responsabilitatea înseamnă să-ți asumi o sarcină și s-o duci la capăt. Înseamnă și să răspunzi pentru faptele tale și pentru urmările lor. Iar când greșești, recunoști și repari.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'A-ți asuma înseamnă să spui: Asta e treaba mea, mă ocup eu. Urmările sunt ce se întâmplă din cauza faptelor noastre. Din cauza uitării, răsadurile s-au ofilit.', s: { obiecte: [et('a', 'Asta e treaba mea. Mă ocup eu.', 312, 110, '#bbf7d0', 26), et('u', 'uitarea ➜ frunze ofilite', 312, 230, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Ce face un om responsabil?', var: ['duce sarcina la capăt', 'așteaptă să-i amintească alții', 'lasă totul pe mâine'], corect: 'duce sarcina la capăt', bine: 'Corect! Pe un om responsabil te poți bizui: ce a promis, face.', rau: 'Cine așteaptă să i se amintească sau amână nu e încă responsabil. Omul responsabil duce sarcina la capăt.' } },

  // Lipsa de responsabilitate
  { cap: 2, c: 'B', poza: 'arata', t: 'Lipsa de responsabilitate are câteva semne: amâni mereu, uiți și nu-ți pasă, dai vina pe alții, lași lucrurile neterminate.', s: { obiecte: LIPSA } },
  { c: 'B', q: { text: 'Raluca a spus: Nu e vina mea, nu mi-a amintit nimeni! Ce semn este acesta?', var: ['dă vina pe alții', 'își asumă greșeala', 'termină sarcina'], corect: 'dă vina pe alții', bine: 'Corect. A căutat vinovați în loc să recunoască. Este un semn de lipsă de responsabilitate.', rau: 'Raluca nu și-a asumat greșeala. A dat vina pe alții, care nu aveau nicio sarcină.' } },
  { c: 'B', poza: 'arata', t: 'Dar povestea nu se termină aici. Seara, Raluca s-a gândit mai bine. A doua zi a recunoscut în fața clasei: Am uitat, îmi pare rău. Apoi a udat răsadurile și și-a pus o alarmă pentru dimineți.', s: { obiecte: [ob('rec', '🙋', 'recunosc', 150, 150, 90), ob('ud', '🚿', 'repar', 312, 150, 90), ob('al', '⏰', 'nu mai uit', 474, 150, 90)] } },
  { c: 'B', poza: 'bucuros', t: 'Peste câteva zile, răsadurile și-au revenit. Raluca a arătat că oricine poate deveni responsabil: recunoaște, repară și găsește o cale să nu mai greșească.', s: { obiecte: RASAD } },

  // Responsabilitățile mele
  { cap: 3, c: 'B', poza: 'arata', t: 'Și tu ai responsabilități potrivite vârstei tale. Acasă, la școală, față de tine însuți și față de natură.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Acasă îți faci ordine în cameră și ajuți la treburi. La școală îți faci temele și îți pregătești ghiozdanul. Pentru tine, ai grijă de sănătate și de somn. Pentru natură, nu arunci gunoaie și economisești apa.', s: { obiecte: [...LOCURI, { k: 'n', w: 'Responsabilitățile cresc odată cu noi.', m: 18, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Care este o responsabilitate a ta la școală?', var: ['să-mi fac temele', 'să plătesc factura la lumină', 'să conduc mașina'], corect: 'să-mi fac temele', bine: 'Corect! Temele și ghiozdanul pregătit sunt treaba ta. Celelalte sunt responsabilități ale adulților.', rau: 'Facturile și mașina sunt responsabilități ale adulților. A ta, la școală, este să-ți faci temele.' } },
  { c: 'C', poza: 'gandeste', t: 'Acasă am de hrănit pisica. Uneori o hrănește mama, pentru că eu uit.' },
  { c: 'B', poza: 'arata', t: 'Poți să-ți faci un tabel cu sarcinile tale și să bifezi în fiecare zi. Așa nu mai e nevoie să-ți amintească altcineva. Iar pisica și mama vor fi mulțumite.', s: { obiecte: [et('t1', 'Luni ✅ Marți ✅ Miercuri ☐', 312, 120, '#fffbea', 26), ob('pis', '🐈', 'hrănesc pisica', 312, 250, 80)] } },
  { c: 'B', q: { text: 'Ai spart din greșeală o cană acasă. Ce faci, ca om responsabil?', var: ['spun și ajut la strâns', 'ascund cioburile', 'spun că a fost fratele'], corect: 'spun și ajut la strâns', bine: 'Bravo! Recunoști și repari cât poți. Ai grijă la cioburi: le strângi cu un adult.', rau: 'Ascunsul sau vina pusă pe frate nu repară nimic. Spui ce s-a întâmplat și ajuți la strâns, împreună cu un adult.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre responsabilitate.', s: { obiecte: [], card: { titlu: '⭐ Responsabilitatea', randuri: ['Îmi asum sarcina și o duc la capăt.', 'Răspund pentru faptele mele și pentru urmările lor.', 'Când greșesc, recunosc și repar.', 'Lipsa de responsabilitate: amân, uit, dau vina pe alții.', 'Am responsabilități acasă, la școală, față de mine și de natură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul responsabil își duce sarcina la capăt și răspunde pentru faptele lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Omul responsabil:', null, 'duce sarcina la capăt', ['amână mereu', 'dă vina pe alții']),
    e('Ce înseamnă să-ți asumi o sarcină?', null, 'spui: mă ocup eu', ['o dai altcuiva', 'o uiți'], 'A-ți asuma înseamnă să spui: asta e treaba mea.'),
    e('Care este un semn de lipsă de responsabilitate?', null, 'las tema pe mâine, mereu', ['îmi pregătesc ghiozdanul', 'îmi recunosc greșeala'], 'Amânatul mereu arată lipsă de responsabilitate.'),
    e('Ai greșit. Primul pas este:', null, 'să recunoști', ['să ascunzi', 'să dai vina pe altul'], 'Recunoști, repari, apoi găsești o cale să nu mai greșești.'),
    e('Care responsabilitate e potrivită pentru un copil?', null, 'să-și facă ordine în cameră', ['să plătească chiria', 'să conducă mașina'], 'Copiii au responsabilități potrivite vârstei lor.'),
    e('Ce te ajută să nu mai uiți o sarcină?', null, 'un tabel în care bifezi', ['să aștepți să-ți amintească alții', 'să nu te mai gândești la ea'], 'Un tabel sau o alarmă te ajută să-ți amintești singur.'),
  ];
}
