// Educație civică, clasa a IV-a (varianta Completă): Responsabilitatea și lipsa de responsabilitate – valoarea morală;
// cele trei părți ale responsabilității (îmi asum și duc la capăt, răspund pentru urmări, recunosc și repar); urmările
// faptelor, bune și rele; promisiunea; semnele lipsei de responsabilitate (amân, uit, dau vina, las neterminat, promit
// și nu fac); exersăm: sortăm fapte, repararea în trei pași, tabelul cu sarcini; capcane: vina pusă pe alții, „nu e
// treaba mea” la lucrurile comune, responsabil nu înseamnă perfect, responsabilitățile potrivite vârstei (cer ajutorul
// unui adult la ce e periculos); aplicăm: harta responsabilităților mele, promisiunea față de echipă.
// Întâmplare originală: „Răsadurile clasei”. Varianta De bază: cl4-civica-responsabilitate. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-responsabilitate-complet', baza: 'cl4-civica-responsabilitate', titlu: 'Responsabilitatea', icon: '🌱', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-responsabilitate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const RASAD = [ob('ras', '🌱', 'răsadurile clasei', 170, 150, 110), ob('apa', '🚿', 'udate zilnic', 340, 150, 80), ob('ral', '👧', 'Raluca, de serviciu', 500, 150, 90)];
const OFILIT = [ob('ras', '🥀', 'frunze ofilite', 170, 150, 110), ob('cal', '📅', 'luni și marți: uitat', 340, 150, 80), ob('ral', '👧', 'Raluca', 500, 150, 90)];
const TREI = [
  et('d1', 'Responsabilitatea are trei părți:', 312, 50, '#bbf7d0', 24),
  ...coloanaCuv([['r1', '1. Îmi asum sarcina și o duc la capăt.'], ['r2', '2. Răspund pentru urmările faptelor mele.'], ['r3', '3. Când greșesc, recunosc și repar.']], 130, { m: 21, bg: '#dcfce7' }, 70),
];
const URMARI = [
  et('ub', 'Urmări bune', 160, 50, '#bbf7d0'), et('ur', 'Urmări rele', 464, 50, '#fecaca'),
  ...coloanaCuv([['b1', 'ud ➜ roșiile cresc'], ['b2', 'învăț ➜ înțeleg lecția'], ['b3', 'strâng ➜ găsesc ușor']], 120, { m: 19, bg: '#dcfce7' }, 62, 160),
  ...coloanaCuv([['r1', 'uit ➜ frunze ofilite'], ['r2', 'amân ➜ tema în grabă'], ['r3', 'arunc ➜ nu găsesc']], 120, { m: 19, bg: '#fee2e2' }, 62, 464),
];
const LIPSA = coloanaCuv([['l1', '⏰ amân: las pe mâine'], ['l2', '🤷 uit și nu-mi pasă'], ['l3', '👉 dau vina pe alții'], ['l4', '🧩 las lucrurile neterminate'], ['l5', '💨 promit și nu fac']], 50, { m: 21, bg: '#fee2e2' }, 62);
const FAPTE = coloanaCuv([
  ['f1', 'Îmi pregătesc ghiozdanul de seara.'],
  ['f2', 'Am pierdut cartea și spun că mi-a luat-o cineva.'],
  ['f3', 'Am promis că aduc mingea și o aduc.'],
  ['f4', 'Las proiectul echipei pe ultima zi.'],
], 70, { m: 20 }, 75);
const HARTA = [
  ...rand([['acasa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală'], ['eu', '🪥', 'față de mine'], ['nat', '🌳', 'natură'], ['anim', '🐈', 'animale']], 90, { m: 64 }),
  ...coloanaCuv([['h1', 'ordine în cameră · masa pusă'], ['h2', 'teme · ghiozdan · sarcina clasei'], ['h3', 'somn · dinți spălați · mâncare sănătoasă']], 210, { m: 19, bg: '#fffbea' }, 52),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre responsabilitate și despre lipsa de responsabilitate. Vom vedea de ce te poți bizui pe unii oameni și cum devii și tu un astfel de om.', s: { obiecte: [ob('r', '🌱', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'În clasa Ralucăi, copiii au semănat roșii pentru târgul de primăvară. În fiecare săptămână, un elev are de udat răsadurile. Săptămâna aceasta a fost rândul Ralucăi. Ea a spus: Mă ocup eu!', s: { obiecte: RASAD } },
  { c: 'B', poza: 'arata', t: 'Luni a uitat. Marți a uitat din nou. Miercuri, frunzele erau ofilite. Raluca a spus repede: Nu e vina mea, nu mi-a amintit nimeni! Și oricum, doamna învățătoare putea să le ude.', s: { obiecte: OFILIT } },
  { c: 'C', poza: 'gandeste', t: 'Eu o înțeleg. Și eu uit lucruri. Dar parcă nu e corect să dai vina pe doamna învățătoare.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai simțit bine. Responsabilitatea are trei părți. Îți asumi o sarcină și o duci la capăt. Răspunzi pentru urmările faptelor tale. Iar când greșești, recunoști și repari.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Când Raluca a spus Mă ocup eu, și-a asumat sarcina. A-ți asuma înseamnă să spui: Asta e treaba mea. Din clipa aceea, ceilalți se bizuie pe tine.', s: { obiecte: cu(TREI, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmările sunt ce se întâmplă din cauza faptelor noastre. Unele sunt bune: uzi, iar roșiile cresc. Altele sunt rele: uiți, iar frunzele se ofilesc. Omul responsabil se gândește la urmări dinainte.', s: { obiecte: URMARI } },
  { c: 'B', q: { text: 'Amâni tema până seara târziu. Care este o urmare probabilă?', var: ['o faci în grabă, cu greșeli', 'iese mai frumoasă', 'nu se întâmplă nimic'], corect: 'o faci în grabă, cu greșeli', bine: 'Corect! Amânarea aduce graba, iar graba aduce greșeli. Așa se vede urmarea unei fapte.', rau: 'Când amâni, rămâne puțin timp, iar tema se face în grabă. O urmare probabilă: greșeli.' } },
  { c: 'B', poza: 'arata', t: 'Lipsa de responsabilitate are câteva semne: amâni, uiți și nu-ți pasă, dai vina pe alții, lași lucrurile neterminate, promiți și nu faci.', s: { obiecte: LIPSA } },
  { c: 'B', q: { text: 'Raluca spune: Nu mi-a amintit nimeni! Ce semn al lipsei de responsabilitate este?', var: ['dă vina pe alții', 'amână', 'nu promite nimic'], corect: 'dă vina pe alții', bine: 'Corect. Sarcina era a ei, dar a căutat vinovați. Așa nu se repară nimic.', rau: 'Raluca își asumase sarcina. Când spune că nu i-a amintit nimeni, dă vina pe alții.' }, s: { obiecte: cu(LIPSA, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O promisiune este tot o sarcină pe care ți-o asumi. Dacă spui Aduc eu mingea, echipa se bizuie pe tine. Dacă nu poți, anunți din timp, ca să găsească altă soluție.', s: { obiecte: [ob('m', '⚽', 'Aduc eu mingea!', 200, 150, 100), ob('ech', '👫', 'echipa se bizuie pe mine', 430, 150, 100)] } },
  { c: 'B', q: { text: 'Ai promis că aduci mingea, dar ești bolnav. Ce e responsabil să faci?', var: ['anunț echipa din timp', 'nu spun nimic', 'spun că am uitat'], corect: 'anunț echipa din timp', bine: 'Bravo! Uneori nu poți ține o promisiune, dar anunți din timp. Așa ceilalți găsesc altă soluție.', rau: 'Dacă taci, echipa așteaptă degeaba. Responsabil este să anunți din timp că nu poți.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Care arată responsabilitate și care, lipsa ei?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia arată responsabilitate. A doua dă vina pe altul. A patra amână.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai recunoscut două semne ale lipsei de responsabilitate: vina pusă pe altul și amânarea.', s: { obiecte: cu(FAPTE, ['f1', 'f3'], { bg: '#bbf7d0' }).map((o) => (['f2', 'f4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', poza: 'arata', t: 'Ce a făcut Raluca până la urmă? Seara s-a gândit mai bine. A doua zi a recunoscut în fața clasei: Am uitat, îmi pare rău. A udat răsadurile, a mutat ghiveciul la lumină și și-a pus o alarmă pentru dimineți.', s: { obiecte: [ob('rec', '🙋', 'recunosc', 150, 150, 90), ob('ud', '🚿', 'repar', 312, 150, 90), ob('al', '⏰', 'nu mai uit', 474, 150, 90)] } },
  { c: 'B', q: { text: 'Care este ordinea potrivită când ai greșit?', var: ['recunosc, repar, nu mai repet', 'ascund, aștept, uit', 'repar doar dacă află cineva'], corect: 'recunosc, repar, nu mai repet', bine: 'Corect! Raluca a făcut exact așa, iar răsadurile și-au revenit.', rau: 'Ascunsul nu repară nimic. Întâi recunoști, apoi repari, apoi găsești o cale să nu mai repeți.' } },
  { c: 'B', poza: 'arata', t: 'Încă un ajutor: tabelul cu sarcini. Scrii ce ai de făcut și bifezi în fiecare zi. Așa nu mai aștepți să-ți amintească altcineva.', s: { obiecte: [et('t1', 'Ud răsadurile: L ✅ Ma ✅ Mi ☐ J ☐ V ☐', 312, 120, '#fffbea', 24), ob('cr', '✏️', 'bifez în fiecare zi', 312, 250, 70)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să cauți vinovați. Raluca a dat vina pe ceilalți și chiar pe doamna învățătoare. Când întrebi Cine e de vină?, uiți întrebarea bună: Ce pot face eu acum?', s: { obiecte: [et('v1', 'Cine e de vină?', 312, 110, '#fee2e2', 28), et('v2', 'Ce pot face eu acum?', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu e treaba mea. După serbare, clasa a rămas plină de hârtii. Fiecare a crezut că strânge altcineva, așa că n-a strâns nimeni. Când un lucru e al tuturor, e și treaba ta.', s: { obiecte: [ob('h', '🗑️', 'hârtiile de după serbare', 200, 150, 100), ob('cine', '🤷', 'strânge altcineva?', 430, 150, 90)] } },
  { c: 'B', q: { text: 'După serbare, clasa e plină de hârtii. Ce spune un elev responsabil?', var: ['Hai să strângem împreună!', 'Nu sunt ale mele.', 'Strânge îngrijitoarea.'], corect: 'Hai să strângem împreună!', bine: 'Bravo! Clasa e a tuturor, deci și grija pentru ea. Împreună merge repede.', rau: 'Dacă fiecare spune că nu e treaba lui, hârtiile rămân. Clasa e a tuturor: strângem împreună.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că responsabil înseamnă perfect. Și oamenii responsabili greșesc. Diferența este că nu se ascund. Recunosc, repară și învață ceva.', s: { obiecte: [ob('p', '🙋', 'greșesc, recunosc, repar', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, dacă sunt responsabil, trebuie să rezolv singur orice problemă?' },
  { c: 'B', poza: 'arata', t: 'Nu. A patra capcană: să iei asupra ta ce nu e potrivit vârstei. Dacă se strică o priză sau curge apa din țeavă, responsabil e să chemi repede un adult, nu să repari singur.', s: { obiecte: [ob('pr', '🔌', 'priza stricată', 200, 150, 90), ob('ad', '🧑‍🔧', 'chem un adult', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Vezi că din priza clasei ies scântei. Ce faci, ca elev responsabil?', var: ['anunț imediat un adult', 'încerc s-o repar', 'nu spun nimic'], corect: 'anunț imediat un adult', bine: 'Corect! Pentru lucrurile periculoase, responsabilitatea ta este să anunți repede un adult.', rau: 'Nu repari singur un lucru periculos și nici nu taci. Responsabil este să anunți imediat un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fă-ți harta responsabilităților tale: acasă, la școală, față de tine, față de natură și față de animale. Scrie câte una-două pentru fiecare.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'bucuros', t: 'La animale scriu: hrănesc pisica dimineața. La natură: închid robinetul când mă spăl pe dinți.' },
  { c: 'B', q: { text: 'Care este o responsabilitate a ta față de natură?', var: ['închid robinetul la spălat pe dinți', 'las lumina aprinsă toată ziua', 'arunc ambalajul pe jos'], corect: 'închid robinetul la spălat pe dinți', bine: 'Corect! Apa și curentul nu sunt nesfârșite. Grija pentru natură începe cu fapte mici.', rau: 'Lumina aprinsă degeaba și ambalajul aruncat pe jos fac rău naturii. Închizi robinetul cât te speli pe dinți.' } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Mai e un lucru: responsabilitățile cresc odată cu tine. În clasa întâi îți aranjai creioanele. Acum ai grijă de răsaduri. Peste câțiva ani vei putea avea grijă de lucruri și mai mari.', s: { obiecte: [ob('s1', '✏️', 'creioanele', 150, 200, 50), ob('s2', '🌱', 'răsadurile', 312, 170, 75), ob('s3', '🌳', 'lucruri mai mari', 474, 140, 100)] } },
  { c: 'B', q: { text: 'De ce te ajută harta responsabilităților?', var: ['știu ce e treaba mea', 'nu mai am nimic de făcut', 'pot da vina pe alții'], corect: 'știu ce e treaba mea', bine: 'Corect! Când știi ce e treaba ta, nu mai aștepți să-ți amintească alții.', rau: 'Harta nu te scutește de nimic. Te ajută să știi clar ce e treaba ta.' } },
  { c: 'B', poza: 'bucuros', t: 'Și răsadurile? Peste câteva zile și-au revenit. La târg, roșiile clasei au fost primele vândute. Iar Raluca s-a oferit să fie de serviciu și săptămâna următoare.', s: { obiecte: RASAD } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre responsabilitate.', s: { obiecte: [], card: { titlu: '⭐ Responsabilitatea', randuri: ['Îmi asum sarcina și o duc la capăt.', 'Mă gândesc dinainte la urmările faptelor mele.', 'Când greșesc: recunosc, repar și nu mai repet.', 'Nu caut vinovați. Întreb: Ce pot face eu acum?', 'La ce e periculos, chem un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul responsabil își asumă sarcina, se gândește la urmări și își repară greșelile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Omul responsabil:', null, 'duce sarcina la capăt', ['amână mereu', 'dă vina pe alții']),
    b('Care este un semn de lipsă de responsabilitate?', null, 'promit și nu fac', ['îmi fac temele', 'îmi recunosc greșeala']),
    b('Ai greșit. Ce faci întâi?', null, 'recunosc', ['ascund', 'dau vina pe altul'], 'Recunoști, repari, apoi nu mai repeți.'),
    // mediu
    e('Ce se întâmplă din cauza faptelor noastre se numește:', null, 'urmări', ['promisiuni', 'reguli'], 'Urmările pot fi bune sau rele.'),
    e('Nu poți ține o promisiune. Ce faci?', null, 'anunț din timp', ['tac', 'spun că a uitat altul'], 'Anunțând din timp, ceilalți găsesc altă soluție.'),
    e('În locul întrebării Cine e de vină?, omul responsabil întreabă:', null, 'Ce pot face eu acum?', ['Cine să repare?', 'Cum scap?'], 'Responsabilitatea caută soluții, nu vinovați.'),
    // de gândire
    e('Clasa e murdară după serbare. A cui e treaba să strângă?', null, 'a tuturor', ['a nimănui', 'doar a îngrijitoarei'], 'Ce e al tuturor e și treaba fiecăruia.'),
    e('Curge apă dintr-o țeavă spartă. Cum ești responsabil?', null, 'chem repede un adult', ['repar singur', 'mă prefac că n-am văzut'], 'La ce e periculos sau greu, responsabil e să chemi un adult.'),
  ];
}
