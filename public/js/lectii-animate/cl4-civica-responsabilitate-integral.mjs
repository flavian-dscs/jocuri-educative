// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre responsabilitate și lipsa de
// responsabilitate – ce știm deja (valorile morale, cinstea: îmi țin promisiunile); ce este responsabilitatea (îmi asum o
// sarcină și o duc la capăt, răspund pentru faptele mele și pentru urmările lor, recunosc și repar greșeala; omul pe care
// te poți bizui); urmările faptelor, bune și rele, și gândul dinainte; semnele lipsei de responsabilitate (amân, uit și nu-mi
// pasă, dau vina pe alții, las lucrurile neterminate, promit și nu fac); promisiunea; responsabilitățile mele (acasă, la
// școală, față de mine, față de natură și de animale; drepturile vin împreună cu responsabilități; ajutoare: tabelul cu
// sarcini); exersăm: sortăm fapte, repararea în trei pași; capcane: vina pusă pe alții, „nu e treaba mea” la lucrurile
// comune, responsabil nu înseamnă perfect, responsabilitățile potrivite vârstei (la ce e periculos chem un adult); aplicăm:
// harta responsabilităților mele. Programa: „Valori morale: responsabilitate/lipsă de responsabilitate” (competența 2.1).
// Întâmplare originală: „Afișul echipei”, de Bali. Variantele De bază și Completă: cl4-civica-responsabilitate(-complet).
// Profesor: Bali.
import { FINAL, cu, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-responsabilitate-integral', baza: 'cl4-civica-responsabilitate', titlu: 'Responsabilitatea', icon: '🌱', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-responsabilitate'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este responsabilitatea', 'Urmările faptelor', 'Lipsa de responsabilitate', 'Responsabilitățile mele', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });

const AFIS = [ob('a1', '🖼️', 'afișul echipei', 130, 140, 100), ob('a2', '🧒', 'Tudor: Le fac eu!', 312, 140, 90), ob('a3', '📅', 'termen: vineri', 494, 140, 85)];
const AMANAT = [ob('a1', '📄', 'afiș neterminat', 130, 140, 100), ob('a2', '🧒', 'Tudor', 312, 140, 90), ob('a3', '👉', 'Alina trebuia să-mi amintească!', 494, 140, 85)];
const DEJA = [et('d1', 'Valori morale: binele, cinstea, respectul', 312, 90, '#dcfce7', 21), et('d2', 'Omul cinstit își ține promisiunile.', 312, 180, '#bbf7d0', 22), et('d3', 'Azi: responsabilitatea', 312, 280, '#fde68a', 24)];
const TREI = [
  et('d1', 'Responsabilitatea are trei părți:', 312, 50, '#bbf7d0', 24),
  ...coloanaCuv([['r1', '1. Îmi asum sarcina și o duc la capăt.'], ['r2', '2. Răspund pentru faptele mele și urmări.'], ['r3', '3. Când greșesc, recunosc și repar.']], 130, { m: 21, bg: '#dcfce7' }, 70),
];
const BIZUI = [ob('b1', '🧑‍🤝‍🧑', 'echipa', 200, 140, 100), ob('b2', '🤝', 'se bizuie pe mine', 424, 140, 100), et('b3', 'Omul responsabil este om de încredere.', 312, 290, '#bbf7d0', 21)];
const URMARI = [
  et('ub', 'Urmări bune', 160, 50, '#bbf7d0'), et('ur', 'Urmări rele', 464, 50, '#fecaca'),
  ...coloanaCuv([['b1', 'învăț ➜ înțeleg'], ['b2', 'ud ➜ florile cresc'], ['b3', 'strâng ➜ găsesc ușor']], 120, { m: 19, bg: '#dcfce7' }, 62, 160),
  ...coloanaCuv([['r1', 'amân ➜ lucrez în grabă'], ['r2', 'uit ➜ florile se usucă'], ['r3', 'arunc ➜ nu găsesc']], 120, { m: 19, bg: '#fee2e2' }, 62, 464),
  et('u0', 'Mă gândesc dinainte: ce urmează?', 312, 320, '#fde68a', 20),
];
const LIPSA = coloanaCuv([['l1', '⏰ amân: las pe mâine'], ['l2', '🤷 uit și nu-mi pasă'], ['l3', '👉 dau vina pe alții'], ['l4', '🧩 las lucrurile neterminate'], ['l5', '💨 promit și nu fac']], 50, { m: 21, bg: '#fee2e2' }, 62);
const PROMIS = [ob('m', '⚽', 'Aduc eu mingea!', 200, 140, 100), ob('ech', '📞', 'nu pot? anunț din timp', 430, 140, 100)];
const LOCURI = rand([['acasa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală'], ['eu', '🪥', 'față de mine'], ['nat', '🌳', 'natură'], ['anim', '🐈', 'animale']], 90, { m: 64, cls: 'ingust' });
const HARTA = [...LOCURI,
  ...coloanaCuv([['h1', 'acasă: ordine în cameră, ajut la masă'], ['h2', 'școală: teme, ghiozdan, sarcina clasei'], ['h3', 'eu: somn, dinți spălați, siguranță'], ['h4', 'natură și animale: apă, gunoi, hrană']], 190, { m: 18, bg: '#fffbea' }, 46)];
const DREPT = [et('dr1', 'dreptul la învățătură', 160, 110, '#bfdbfe', 20), { k: 'dr2', w: '⇄', m: 40, x: 312, y: 110 }, et('dr3', 'învăț și îmi fac temele', 464, 110, '#bbf7d0', 20),
  et('dr4', 'dreptul la joacă', 160, 200, '#bfdbfe', 20), { k: 'dr5', w: '⇄', m: 40, x: 312, y: 200 }, et('dr6', 'strâng jucăriile', 464, 200, '#bbf7d0', 20),
  et('dr7', 'Drepturile vin cu responsabilități.', 312, 300, '#fde68a', 21)];
const TABEL = [et('t1', 'Hrănesc pisica: L ✅ Ma ✅ Mi ☐ J ☐ V ☐', 312, 120, '#fffbea', 22), ob('cr', '✏️', 'bifez în fiecare zi', 312, 250, 70)];
const FAPTE = coloanaCuv([
  ['f1', 'Îmi pregătesc ghiozdanul de seara.'],
  ['f2', 'Am pierdut cartea și spun că mi-a luat-o cineva.'],
  ['f3', 'Am promis că aduc mingea și o aduc.'],
  ['f4', 'Las proiectul echipei pe ultima seară.'],
], 70, { m: 20 }, 75);
const REPAR = [ob('rec', '🙋', 'recunosc', 150, 150, 90), ob('rep', '🛠️', 'repar', 312, 150, 90), ob('nu', '🔁', 'nu mai repet', 474, 150, 90)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre responsabilitate: ce este, ce urmări au faptele noastre și ce responsabilități ai tu.', s: { obiecte: [ob('r', '🌱', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Echipa lui Tudor avea de făcut un afiș despre apă, până vineri. Tudor a spus: Desenele le fac eu! Luni n-a avut chef, marți s-a jucat, miercuri a uitat. Joi seara, afișul era aproape gol.', s: { obiecte: AFIS } },
  { c: 'B', poza: 'arata', t: 'Vineri dimineață, Tudor a spus repede: Nu e vina mea! Alina trebuia să-mi amintească!', s: { obiecte: AMANAT } },
  { c: 'C', poza: 'gandeste', t: 'Dar el a spus că se ocupă. Nu Alina!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai observat bine. Întâi, ce știi deja. Ai învățat valori morale: binele, cinstea, respectul. Știi că omul cinstit își ține promisiunile. Azi învățăm o valoare apropiată: responsabilitatea.', s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'Ce face omul cinstit cu promisiunile lui?', var: ['și le ține', 'le uită repede', 'le schimbă cum îi convine'], corect: 'și le ține', bine: 'Corect! Iar responsabilitatea merge mai departe: duci la capăt ce ți-ai asumat.', rau: 'Omul cinstit nu-și uită și nu-și schimbă promisiunile. Și le ține.' }, s: { obiecte: DEJA } },

  // Ce este responsabilitatea
  { cap: 2, c: 'B', poza: 'arata', t: 'Responsabilitatea are trei părți. Îți asumi o sarcină și o duci la capăt. Răspunzi pentru faptele tale și pentru urmările lor. Iar când greșești, recunoști și repari.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'A-ți asuma înseamnă să spui: Asta e treaba mea, mă ocup eu. Când Tudor a spus Desenele le fac eu, și-a asumat sarcina. Din clipa aceea, echipa s-a bizuit pe el.', s: { obiecte: cu(TREI, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe omul responsabil te poți bizui: ce a spus, face. De aceea spunem că este un om de încredere.', s: { obiecte: BIZUI } },
  { c: 'B', q: { text: 'Ce face un om responsabil?', var: ['duce sarcina la capăt', 'așteaptă să-i amintească alții', 'lasă totul pe mâine'], corect: 'duce sarcina la capăt', bine: 'Corect! Pe un om responsabil te poți bizui.', rau: 'Cine așteaptă să i se amintească sau amână nu e încă responsabil. Omul responsabil duce sarcina la capăt.' }, s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce înseamnă să-ți asumi o sarcină?', var: ['să spui: e treaba mea, mă ocup eu', 'să o dai altcuiva', 'să o uiți'], corect: 'să spui: e treaba mea, mă ocup eu', bine: 'Bravo! Iar apoi o duci la capăt.', rau: 'Când îți asumi o sarcină, nu o dai altcuiva și nu o uiți. Spui: e treaba mea, mă ocup eu.' } },

  // Urmările faptelor
  { cap: 3, c: 'B', poza: 'arata', t: 'Urmările sunt ce se întâmplă din cauza faptelor noastre. Unele sunt bune: înveți, iar lecția se înțelege. Altele sunt rele: amâni, iar apoi lucrezi în grabă.', s: { obiecte: URMARI } },
  { c: 'B', poza: 'arata', t: 'Omul responsabil se gândește la urmări dinainte. Tudor ar fi putut să se întrebe luni: Ce se întâmplă dacă amân? Atunci ar fi văzut că toată echipa ar avea de suferit.', s: { obiecte: cu(URMARI, 'u0', { lumina: true }) } },
  { c: 'B', q: { text: 'Amâni tema până seara târziu. Care este o urmare probabilă?', var: ['o faci în grabă, cu greșeli', 'iese mai frumoasă', 'nu se întâmplă nimic'], corect: 'o faci în grabă, cu greșeli', bine: 'Corect! Amânarea aduce graba, iar graba aduce greșeli.', rau: 'Când amâni, rămâne puțin timp, iar tema se face în grabă. O urmare probabilă: greșeli.' }, s: { obiecte: URMARI } },
  { c: 'B', q: { text: 'Uzi zilnic florile din clasă. Care este urmarea?', var: ['florile cresc frumos', 'florile se usucă', 'nu contează'], corect: 'florile cresc frumos', bine: 'Bravo! O faptă responsabilă are urmări bune.', rau: 'Florile se usucă atunci când nu le udă nimeni. Dacă le uzi zilnic, cresc frumos.' } },

  // Lipsa de responsabilitate
  { cap: 4, c: 'B', poza: 'arata', t: 'Lipsa de responsabilitate are câteva semne: amâni, uiți și nu-ți pasă, dai vina pe alții, lași lucrurile neterminate, promiți și nu faci.', s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Tudor a avut mai multe semne deodată. A amânat, a uitat, a lăsat afișul neterminat. Iar la sfârșit a dat vina pe Alina, deși sarcina era a lui.', s: { obiecte: cu(LIPSA, ['l1', 'l3', 'l4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Tudor spune: Alina trebuia să-mi amintească! Ce semn este acesta?', var: ['dă vina pe alții', 'își asumă greșeala', 'termină sarcina'], corect: 'dă vina pe alții', bine: 'Corect. A căutat un vinovat în loc să recunoască.', rau: 'Sarcina era a lui Tudor. Când spune că Alina trebuia să-i amintească, dă vina pe alții.' }, s: { obiecte: AMANAT } },
  { c: 'B', poza: 'arata', t: 'O promisiune este tot o sarcină asumată. Dacă spui Aduc eu mingea, echipa se bizuie pe tine. Dacă nu poți, anunți din timp, ca să găsească altă soluție.', s: { obiecte: PROMIS } },
  { c: 'B', q: { text: 'Ai promis că aduci mingea, dar te-ai îmbolnăvit. Ce e responsabil să faci?', var: ['anunț echipa din timp', 'nu spun nimic', 'spun că am uitat'], corect: 'anunț echipa din timp', bine: 'Bravo! Așa ceilalți găsesc altă soluție.', rau: 'Dacă taci, echipa așteaptă degeaba. Responsabil este să anunți din timp că nu poți.' }, s: { obiecte: PROMIS } },

  // Responsabilitățile mele
  { cap: 5, c: 'B', poza: 'arata', t: 'Și tu ai responsabilități potrivite vârstei tale: acasă, la școală, față de tine, față de natură și față de animale.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Acasă îți faci ordine în cameră și ajuți la treburi. La școală îți faci temele și îți pregătești ghiozdanul. Pentru tine ai grijă de somn, de igienă și de siguranță. Pentru natură și animale economisești apa, nu arunci gunoaie și îți hrănești animalul de companie.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Ai și drepturi, iar drepturile vin împreună cu responsabilități. Ai dreptul la învățătură, deci ai responsabilitatea să înveți. Ai dreptul la joacă, deci strângi jucăriile după joacă.', s: { obiecte: DREPT } },
  { c: 'B', q: { text: 'Ai dreptul la joacă. Ce responsabilitate vine cu el?', var: ['strâng jucăriile după joacă', 'mă joc oricât, oriunde', 'niciuna'], corect: 'strâng jucăriile după joacă', bine: 'Corect! Drepturile vin împreună cu responsabilități.', rau: 'Orice drept vine cu o responsabilitate. Cu dreptul la joacă vine grija să strângi jucăriile.' }, s: { obiecte: DREPT } },
  { c: 'B', q: { text: 'Care este o responsabilitate a ta la școală?', var: ['să-mi fac temele', 'să plătesc factura la lumină', 'să conduc mașina'], corect: 'să-mi fac temele', bine: 'Corect! Celelalte sunt responsabilități ale adulților.', rau: 'Facturile și mașina sunt treaba adulților. A ta, la școală, este să-ți faci temele.' }, s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Acasă am de hrănit pisica. Uneori o hrănește mama, pentru că eu uit.' },
  { c: 'B', poza: 'arata', t: 'Un ajutor bun este tabelul cu sarcini. Scrii ce ai de făcut și bifezi în fiecare zi. Așa nu mai aștepți să-ți amintească altcineva.', s: { obiecte: TABEL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Care arată responsabilitate și care, lipsa ei?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia arată responsabilitate. A doua dă vina pe altul. A patra amână.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai recunoscut două semne ale lipsei de responsabilitate: vina pusă pe altul și amânarea.', s: { obiecte: cu(FAPTE, ['f1', 'f3'], { bg: '#bbf7d0' }).map((o) => (['f2', 'f4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'Care este ordinea potrivită când ai greșit?', var: ['recunosc, repar, nu mai repet', 'ascund, aștept, uit', 'repar doar dacă află cineva'], corect: 'recunosc, repar, nu mai repet', bine: 'Corect! Așa greșeala devine o lecție.', rau: 'Ascunsul nu repară nimic. Întâi recunoști, apoi repari, apoi găsești o cale să nu mai repeți.' }, s: { obiecte: REPAR } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum, capcanele. Prima: să cauți vinovați. Când întrebi Cine e de vină?, uiți întrebarea bună: Ce pot face eu acum?', s: { obiecte: [et('v1', 'Cine e de vină?', 312, 110, '#fee2e2', 28), et('v2', 'Ce pot face eu acum?', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'gandeste', t: 'A doua: nu e treaba mea. După serbare, clasa a rămas plină de hârtii. Fiecare a crezut că strânge altcineva, așa că n-a strâns nimeni. Când un lucru e al tuturor, e și treaba ta.', s: { obiecte: [ob('h', '🗑️', 'hârtiile de după serbare', 200, 150, 100), ob('cine', '🤷', 'strânge altcineva?', 430, 150, 90)] } },
  { c: 'B', q: { text: 'După serbare, clasa e plină de hârtii. Ce spune un elev responsabil?', var: ['Hai să strângem împreună!', 'Nu sunt ale mele.', 'Strânge altcineva.'], corect: 'Hai să strângem împreună!', bine: 'Bravo! Clasa e a tuturor, deci și grija pentru ea.', rau: 'Dacă fiecare spune că nu e treaba lui, hârtiile rămân. Clasa e a tuturor: strângem împreună.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia: să crezi că responsabil înseamnă perfect. Și oamenii responsabili greșesc. Diferența este că nu se ascund: recunosc, repară și învață ceva.', s: { obiecte: [ob('p', '🙋', 'greșesc, recunosc, repar', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, ca să fiu un om responsabil, trebuie să rezolv {singur} orice problemă?' },
  { c: 'B', poza: 'arata', t: 'Nu. A patra capcană: să iei asupra ta ce nu e potrivit vârstei. Dacă se strică o priză sau curge apa din țeavă, responsabil e să chemi repede un adult, nu să repari {singur}.', s: { obiecte: [ob('pr', '🔌', 'priza stricată', 200, 150, 90), ob('ad', '🧑‍🔧', 'chem un adult', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Vezi că din priza clasei ies scântei. Ce faci?', var: ['anunț imediat un adult', 'încerc s-o repar', 'nu spun nimic'], corect: 'anunț imediat un adult', bine: 'Corect! La lucrurile periculoase, responsabilitatea ta este să anunți repede un adult.', rau: 'Nu repari tu un lucru periculos și nici nu taci. Responsabil este să anunți imediat un adult.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ce a făcut Tudor până la urmă? S-a gândit mai bine și le-a spus colegilor: Am amânat, îmi pare rău. A desenat în pauze, iar luni echipa a prezentat afișul. De atunci, își notează sarcinile într-un carnețel.', s: { obiecte: REPAR } },
  { c: 'B', q: { text: 'Ce l-a făcut pe Tudor un coleg responsabil, până la urmă?', var: ['a recunoscut și a reparat', 'a găsit un vinovat', 'a renunțat la echipă'], corect: 'a recunoscut și a reparat', bine: 'Bravo! Oricine poate deveni responsabil.', rau: 'Să găsești un vinovat sau să renunți nu repară nimic. Tudor a recunoscut și a reparat.' } },
  { c: 'B', poza: 'arata', t: 'Acum fă-ți harta responsabilităților tale. Scrie câte una sau două pentru fiecare loc: acasă, la școală, față de tine, față de natură și față de animale.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Care este o responsabilitate a ta față de natură?', var: ['închid robinetul la spălat pe dinți', 'las lumina aprinsă toată ziua', 'arunc ambalajul pe jos'], corect: 'închid robinetul la spălat pe dinți', bine: 'Corect! Grija pentru natură începe cu fapte mici.', rau: 'Lumina aprinsă degeaba și ambalajul aruncat pe jos fac rău naturii. Închizi robinetul cât te speli pe dinți.' } },
  { c: 'B', poza: 'bucuros', t: 'Și ține minte: responsabilitățile cresc odată cu tine. În clasa întâi îți aranjai creioanele. Acum ai grijă de teme și de sarcinile echipei. Mai târziu vei avea grijă de lucruri și mai mari.', s: { obiecte: [ob('s1', '✏️', 'creioanele', 150, 200, 50), ob('s2', '📚', 'temele și echipa', 312, 170, 75), ob('s3', '🌳', 'lucruri mai mari', 474, 140, 100)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Îmi asum sarcina și o duc la capăt.', 'Răspund pentru faptele mele și mă gândesc dinainte la urmări.', 'Când greșesc: recunosc, repar și nu mai repet.', 'Lipsa de responsabilitate: amân, uit, dau vina, las neterminat.', 'Dacă nu-mi pot ține promisiunea, anunț din timp.', 'Am responsabilități acasă, la școală, față de mine, de natură, de animale.', 'Drepturile vin cu responsabilități. La ce e periculos, chem un adult.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['A-ți asuma: a spune „e treaba mea” și a face.', 'Urmare: ce se întâmplă din cauza unei fapte.', 'Om de încredere: om pe care te poți bizui.', 'Sarcină: un lucru pe care îl ai de făcut.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Responsabilitatea înseamnă să-ți asumi o sarcină și s-o duci la capăt.',
    'Omul responsabil răspunde pentru faptele lui și se gândește dinainte la urmările lor.',
    'Când greșesc, recunosc, repar și găsesc o cale să nu mai repet greșeala.',
    'Semnele lipsei de responsabilitate: amân, uit și nu-mi pasă, dau vina pe alții, las lucrurile neterminate, promit și nu fac.',
    'O promisiune este o sarcină asumată. Dacă nu o pot ține, anunț din timp.',
    'Am responsabilități acasă, la școală, față de mine, față de natură și față de animale. Drepturile vin cu responsabilități.',
    'Lucrurile comune sunt și treaba mea. La lucrurile periculoase, responsabil este să chem un adult.',
  ],
  cuvinte: [
    { cuvant: 'responsabilitate', sens: 'să-ți asumi o sarcină, s-o duci la capăt și să răspunzi pentru faptele tale' },
    { cuvant: 'a-ți asuma', sens: 'a spune „e treaba mea” și a te ocupa de ea' },
    { cuvant: 'urmare', sens: 'ce se întâmplă din cauza unei fapte' },
    { cuvant: 'om de încredere', sens: 'om pe care te poți bizui' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei părți ale responsabilității?', r: 'Îmi asum sarcina și o duc la capăt; răspund pentru fapte și urmări; recunosc și repar greșeala.' },
    { q: 'Numește două semne ale lipsei de responsabilitate.', r: 'De exemplu: amân, dau vina pe alții (sau uit, las neterminat, promit și nu fac).' },
    { q: 'Ce faci dacă nu-ți poți ține o promisiune?', r: 'Anunț din timp, ca ceilalți să găsească altă soluție.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul responsabil își asumă sarcina, se gândește la urmări și își repară greșelile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un om responsabil...', null, 'își duce sarcina la capăt', ['lasă totul pe mâine', 'dă vina pe alții']),
    e('Care este o responsabilitate a ta acasă?', null, 'îmi fac ordine în cameră', ['plătesc chiria', 'repar instalația electrică'], 'Responsabilitățile tale sunt potrivite vârstei.'),
    e('Care faptă arată lipsă de responsabilitate?', null, 'amân tema până dimineața', ['îmi pregătesc ghiozdanul de seara', 'îmi termin proiectul la timp']),
    e('Pe un om responsabil...', null, 'te poți bizui', ['nu te poți baza', 'trebuie să-l păzești'], 'Omul responsabil este om de încredere.'),
    e('Ce înseamnă să-ți asumi o sarcină?', null, 'să spui: e treaba mea', ['s-o dai altcuiva', 's-o uiți'], 'Apoi o duci la capăt.'),
    // mediu
    e('Ai uitat să uzi florile, iar ele s-au ofilit. Ce faci?', null, 'recunosc și le îngrijesc', ['spun că nu era treaba mea', 'dau vina pe un coleg'], 'Recunoști, repari și nu mai repeți.'),
    e('Ce sunt urmările unei fapte?', null, 'ce se întâmplă din cauza ei', ['scuzele pe care le spun', 'regulile clasei'], 'Mă gândesc la urmări dinainte.'),
    e('Ai promis că aduci mingea, dar te-ai îmbolnăvit. Ce faci?', null, 'anunț echipa din timp', ['nu spun nimic', 'spun că am uitat'], 'Așa ceilalți găsesc altă soluție.'),
    e('Ce te ajută să nu uiți sarcinile?', null, 'un tabel în care bifez', ['să aștept să-mi amintească alții', 'să le las pe mâine'], 'Tabelul cu sarcini te ajută să nu mai uiți.'),
    e('Ai dreptul la învățătură. Ce responsabilitate vine cu el?', null, 'să învăț', ['să mă joc toată ziua', 'niciuna'], 'Drepturile vin cu responsabilități.'),
    // de gândire
    e('După serbare, clasa e plină de hârtii care nu sunt ale tale. Ce faci?', null, 'ajut la strâns', ['plec acasă', 'aștept să strângă altcineva'], 'Ce e al tuturor e și treaba ta.'),
    e('Din priza clasei ies scântei. Ce e responsabil?', null, 'anunț imediat un adult', ['încerc s-o repar', 'nu spun nimic'], 'La ce e periculos, chemi un adult.'),
    e('Responsabil înseamnă să nu greșești niciodată?', null, 'nu, înseamnă să recunosc și să repar', ['da, să nu greșesc deloc'], 'Și oamenii responsabili greșesc, dar nu se ascund.'),
    e('În loc de „Cine e de vină?”, ce întrebare e mai bună?', null, 'Ce pot face eu acum?', ['Pe cine pot pârî?', 'Cum scap?'], 'Omul responsabil caută soluții, nu vinovați.'),
  ];
}
