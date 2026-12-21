// Geografie, clasa a IV-a (varianta Integrală): Uniunea Europeană — toată lecția de la școală, spusă concis. Ce știm deja:
// Europa – continent cu multe țări. De ce s-au unit țările (pacea după al Doilea Război Mondial; 9 mai 1950, Robert Schuman;
// 1951 – cărbunele și oțelul puse în comun, 6 țări). Cum a crescut (1957, Tratatul de la Roma: Belgia, Franța, Germania,
// Italia, Luxemburg, Țările de Jos; din 1993, numele de Uniunea Europeană; 2020 – iese Regatul Unit; azi 27 de state).
// România în Uniune (1 ianuarie 2007, cu Bulgaria; vecinii membri și nemembri; 2019 – președinția Consiliului, Sibiu; spațiul
// Schengen din 2025). Cum funcționează (Parlamentul European, ales de cetățeni la 5 ani – Strasbourg și Bruxelles; Comisia
// Europeană – Bruxelles; Curtea de Justiție – Luxemburg; 24 de limbi oficiale, printre ele româna). Simbolurile (drapelul cu
// 12 stele aurii, imnul „Oda bucuriei” de Beethoven, deviza „Unită în diversitate”, Ziua Europei – 9 mai, moneda euro; la noi
// leul). Ce înseamnă pentru noi (cetățeni europeni, libera circulație a oamenilor, mărfurilor, serviciilor și banilor;
// fonduri europene; reguli comune de siguranță și pentru natură). Exersăm și capcane.
// Varianta De bază: cl4-geografie-uniunea-europeana. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-uniunea-europeana-integral', baza: 'cl4-geografie-uniunea-europeana', titlu: 'Uniunea Europeană', icon: '🇪🇺', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-uniunea-europeana'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De ce s-au unit țările', 'Cum a crescut Uniunea', 'România în Uniunea Europeană', 'Cum funcționează Uniunea', 'Simbolurile Uniunii', 'Ce înseamnă pentru noi', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const stea = (cx, cy, r) => `<polygon fill="#facc15" points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.4 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
const DRAPEL = svg(`<rect width="300" height="200" fill="#1d4ed8"/>${Array.from({ length: 12 }, (_, i) => stea(150 + 66 * Math.cos((i * Math.PI) / 6), 100 + 66 * Math.sin((i * Math.PI) / 6), 13)).join('')}`, 300, 200);
const STEAG = (x = 312, y = 150, m = 240) => ({ k: 'drapel', img: DRAPEL, x, y, m, h: Math.round((m * 2) / 3) });

const STIM = [et('a1', '🌍 Europa: un continent', 312, 70, '#bbf7d0', 21), et('a2', 'peste 40 de țări, multe popoare și limbi', 312, 140, '#fef3c7', 19), et('a3', 'fiecare țară: capitala, legile, steagul ei', 312, 210, '#fef3c7', 19), ALB('a4', 'cum pot lucra împreună atâtea țări?', 312, 290, 19)];
const DE_CE = [ob('d1', '🕊️', 'pace', 110, 120, 70), ob('d2', '🤝', 'colaborare', 250, 120, 70), ob('d3', '📦', 'negoț ușor', 390, 120, 70), ob('d4', '🌳', 'grijă de oameni și natură', 530, 120, 70), et('d5', 'după al Doilea Război Mondial: „să nu mai fie războaie între noi”', 312, 270, '#fef3c7', 15)];
const SCHUMAN = [et('s1', '9 mai 1950: propunerea lui Robert Schuman', 312, 70, '#fde68a', 19), ob('s2', '⚫', 'cărbunele', 220, 175, 64), ob('s3', '🔩', 'oțelul', 404, 175, 64), et('s4', '1951: 6 țări le pun în comun', 312, 285, '#bbf7d0', 20)];
const CRESTERE = [
  et('c0', '1957: Tratatul de la Roma, 6 țări', 312, 45, '#fde68a', 20), et('c1', 'Belgia · Franța · Germania', 312, 100, '#fef3c7', 18), et('c2', 'Italia · Luxemburg · Țările de Jos', 312, 150, '#fef3c7', 18),
  et('c3', 'apoi: tot mai multe țări', 312, 205, '#f8fafc', 18), et('c4', '1993: numele de Uniunea Europeană', 312, 255, '#bfdbfe', 19), et('c5', 'azi: 27 de state membre', 312, 310, '#bbf7d0', 21),
];
const ROMANIA = [ob('r1', '🇷🇴', 'România', 200, 130, 90), ob('r2', '🇧🇬', 'Bulgaria', 424, 130, 90), et('r3', '1 ianuarie 2007: membre ale Uniunii', 312, 270, '#fde68a', 21)];
const VECINI = [et('v0', 'VECINII NOȘTRI', 312, 45, '#e5e7eb', 21), et('v1', '✅ Ungaria – membră', 170, 115, '#bbf7d0', 19), et('v2', '✅ Bulgaria – membră', 454, 115, '#bbf7d0', 19), et('v3', '⏳ Serbia', 115, 205, '#fef3c7', 19), et('v4', '⏳ Republica Moldova', 312, 205, '#fef3c7', 19), et('v5', '⏳ Ucraina', 509, 205, '#fef3c7', 19), ALB('v6', '⏳ = vor să intre, dar nu sunt încă membre', 312, 285, 17)];
const ROL = [et('o1', '2019: România conduce Consiliul Uniunii, 6 luni', 312, 80, '#fef3c7', 17), et('o2', '9 mai 2019: întâlnirea liderilor, la Sibiu', 312, 150, '#fef3c7', 18), et('o3', 'din 2025: în întregime în spațiul Schengen', 312, 230, '#bfdbfe', 18), ALB('o4', 'Schengen: granițe trecute fără controlul actelor', 312, 300, 17)];
const INSTITUTII = [
  ob('p1', '🗳️', 'Parlamentul European: ales de cetățeni', 110, 120, 70), ob('p2', '🏢', 'Comisia Europeană: Bruxelles', 312, 120, 70), ob('p3', '⚖️', 'Curtea de Justiție: Luxemburg', 514, 120, 70),
  et('p4', 'Parlamentul: la Strasbourg și la Bruxelles', 312, 265, '#fef3c7', 18), et('p5', 'alegeri o dată la cinci ani', 312, 315, '#f8fafc', 17),
];
const LIMBI = [et('l1', '24 de limbi oficiale', 312, 90, '#fde68a', 24), et('l2', 'printre ele: limba română', 312, 170, '#bbf7d0', 22), ALB('l3', 'legile se traduc în toate limbile', 312, 250, 19)];
const SIMBOLURI = [STEAG(140, 110, 170), ob('s2', '🎼', 'imnul: „Oda bucuriei”', 460, 110, 70), et('s3', 'deviza: „Unită în diversitate”', 312, 245, '#fef3c7', 18), et('s4', '9 mai: Ziua Europei', 312, 302, '#fef3c7', 18)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din Uniune', 200, 140, 90), ob('b2', '🇷🇴', 'România: leul', 424, 140, 90)];
const NOI = [ob('n1', '🧳', 'oamenii: călătorim, studiem, lucrăm', 100, 110, 58), ob('n2', '📦', 'mărfurile: fără taxe la granițe', 250, 110, 58), ob('n3', '🛠️', 'serviciile', 390, 110, 58), ob('n4', '💳', 'banii', 530, 110, 58), et('n5', 'libera circulație în toată Uniunea', 312, 250, '#bbf7d0', 20), et('n6', 'fiecare român: și cetățean european', 312, 305, '#fef3c7', 19)];
const FONDURI = [ob('f1', '🛣️', 'drumuri', 110, 120, 66), ob('f2', '🏫', 'școli', 250, 120, 66), ob('f3', '🏥', 'spitale', 390, 120, 66), ob('f4', '🧸', 'jucării sigure', 530, 120, 66), et('f5', 'fonduri europene + reguli comune de siguranță', 312, 260, '#fef3c7', 18), et('f6', 'grijă comună pentru aer, ape și păduri', 312, 315, '#bbf7d0', 18)];
const AXA = [et('x1', '1957 ━━━━━━━━━━━━━━━ 2007', 312, 120, '#fde68a', 26), et('x2', '2007 − 1957 = ?', 312, 220, '#fef3c7', 26)];
const CAPCANE = [et('z1', '12 stele ≠ numărul țărilor', 312, 70, '#fecaca', 22), et('z2', 'nu peste tot se plătește în euro', 312, 145, '#fecaca', 21), et('z3', 'EUROPA (continent) ≠ UNIUNEA EUROPEANĂ', 312, 220, '#fecaca', 19), ALB('z4', 'nu sunt membre: Serbia, Elveția, Norvegia…', 312, 295, 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre Uniunea Europeană: de ce a apărut, cum a crescut, cum funcționează, ce simboluri are și ce înseamnă ea pentru noi.', s: { obiecte: [ob('s1', '🇷🇴', '', 220, 160, 110), STEAG(420, 160, 180)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe clădirea școlii sunt două steaguri: al României și unul albastru, cu stele. Al cui e cel albastru?' },
  { c: 'B', poza: 'arata', t: 'Este drapelul Uniunii Europene. Arată că România este stat membru al Uniunii Europene, alături de alte țări din Europa.', s: { obiecte: [STEAG()] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim. Europa este un continent cu peste patruzeci de țări. Fiecare țară are capitala ei, legile ei și steagul ei. Cum pot lucra împreună atâtea țări? Asta aflăm azi.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Europa este:', var: ['un continent cu multe țări', 'o singură țară', 'un oraș'], corect: 'un continent cu multe țări', bine: 'Corect! Pe continentul Europa sunt peste patruzeci de țări.', rau: 'Europa nu este o țară. Este un continent, cu peste patruzeci de țări.' }, s: { obiecte: STIM } },

  // De ce s-au unit țările
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum aproximativ optzeci de ani, Europa ieșise dintr-un război mare și greu, al Doilea Război Mondial. Multe țări au hotărât atunci să lucreze împreună, ca să nu mai existe războaie între ele. Au vrut pace, colaborare, negoț ușor și grijă pentru oameni.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Pe nouă mai, o mie nouă sute cincizeci, un om politic francez, Robert Schuman, a propus ca Franța și Germania să-și pună în comun cărbunele și oțelul. În anul următor, șase țări au făcut asta.', s: { obiecte: SCHUMAN } },
  { c: 'C', poza: 'gandeste', t: 'De ce tocmai cărbunele și oțelul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că erau atunci cele mai importante bogății pentru fabrici. Când țările le folosesc împreună, au încredere unele în altele și lucrează în pace.', s: { obiecte: cu(SCHUMAN, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce au hotărât țările Europei să se unească?', var: ['ca să trăiască în pace și să colaboreze', 'ca să aibă o singură limbă', 'ca să desființeze țările'], corect: 'ca să trăiască în pace și să colaboreze', bine: 'Bravo! Pacea și colaborarea au fost scopul.', rau: 'Țările își păstrează limbile și rămân țări. S-au unit ca să trăiască în pace și să colaboreze.' }, s: { obiecte: DE_CE } },

  // Cum a crescut Uniunea
  { cap: 3, c: 'B', poza: 'arata', t: 'În o mie nouă sute cincizeci și șapte, la Roma, șase țări au semnat o înțelegere, Tratatul de la Roma: Belgia, Franța, Germania, Italia, Luxemburg și Țările de Jos. Ele sunt țările fondatoare.', s: { obiecte: cu(CRESTERE, ['c0', 'c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu timpul, li s-au alăturat tot mai multe țări. Din o mie nouă sute nouăzeci și trei, grupul lor se numește Uniunea Europeană. O țară, Regatul Unit, a ieșit din Uniune în două mii douăzeci. Azi, Uniunea are douăzeci și șapte de state membre.', s: { obiecte: cu(CRESTERE, ['c3', 'c4', 'c5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte țări au semnat Tratatul de la Roma, la început?', var: ['șase', 'douăzeci și șapte', 'douăsprezece'], corect: 'șase', bine: 'Corect! Belgia, Franța, Germania, Italia, Luxemburg și Țările de Jos.', rau: 'Douăzeci și șapte sunt azi. La început au fost șase țări fondatoare.' }, s: { obiecte: cu(CRESTERE, ['c0', 'c1', 'c2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte state membre are azi Uniunea Europeană?', var: [27, 6, 12], corect: 27, bine: 'Bravo! Douăzeci și șapte de state membre.', rau: 'Șase au fost la început, iar douăsprezece sunt stelele de pe drapel. Azi sunt douăzeci și șapte de state.' }, s: { obiecte: cu(CRESTERE, 'c5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci a pornit ca un grup mic de prieteni și a ajuns o familie mare!' },

  // România în Uniunea Europeană
  { cap: 4, c: 'B', poza: 'arata', t: 'România s-a pregătit mulți ani ca să intre în Uniune. A devenit stat membru la întâi ianuarie, două mii șapte, în aceeași zi cu Bulgaria.', s: { obiecte: ROMANIA } },
  { c: 'B', poza: 'arata', t: 'Dintre vecinii noștri, Ungaria și Bulgaria sunt membre ale Uniunii. Serbia, Republica Moldova și Ucraina nu sunt încă membre, dar vor să intre.', s: { obiecte: VECINI } },
  { c: 'B', poza: 'arata', t: 'În două mii nouăsprezece, România a condus timp de șase luni Consiliul Uniunii Europene, iar de Ziua Europei, liderii țărilor s-au întâlnit la Sibiu. Din două mii douăzeci și cinci, România face parte în întregime din spațiul Schengen, unde granițele dintre țări se trec fără controlul actelor.', s: { obiecte: ROL } },
  { c: 'B', q: { text: 'Când a devenit România membră a Uniunii Europene?', var: ['la 1 ianuarie 2007', 'la 9 mai 1950', 'în 1957'], corect: 'la 1 ianuarie 2007', rostit: 'Când a devenit România membră a Uniunii Europene?', bine: 'Corect! La întâi ianuarie, două mii șapte, odată cu Bulgaria.', rau: 'În o mie nouă sute cincizeci și șapte a fost Tratatul de la Roma. România a intrat la întâi ianuarie, două mii șapte.' }, s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Care dintre vecinii României este membru al Uniunii Europene?', var: ['Bulgaria', 'Serbia', 'Ucraina'], corect: 'Bulgaria', bine: 'Bravo! Bulgaria și Ungaria sunt membre.', rau: 'Serbia și Ucraina nu sunt încă membre. Bulgaria a intrat odată cu România.' }, s: { obiecte: VECINI } },

  // Cum funcționează Uniunea
  { cap: 5, c: 'B', poza: 'arata', t: 'Uniunea are instituții care iau hotărâri pentru toți. Parlamentul European este ales de cetățenii tuturor țărilor membre, o dată la cinci ani, și se adună la Strasbourg, în Franța, și la Bruxelles, în Belgia.', s: { obiecte: cu(INSTITUTII, ['p1', 'p4', 'p5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comisia Europeană, de la Bruxelles, propune legile comune și are grijă să fie respectate. Curtea de Justiție a Uniunii, de la Luxemburg, judecă neînțelegerile legate de aceste legi.', s: { obiecte: cu(INSTITUTII, ['p2', 'p3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci, la alegerile pentru Parlamentul European, votează și părinții mei!' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar Uniunea are douăzeci și patru de limbi oficiale, printre ele și limba română. Legile comune sunt traduse în toate aceste limbi.', s: { obiecte: LIMBI } },
  { c: 'B', q: { text: 'Cine alege Parlamentul European?', var: ['cetățenii țărilor membre', 'doar președinții țărilor', 'Comisia Europeană'], corect: 'cetățenii țărilor membre', bine: 'Corect! Parlamentul European este ales de cetățeni.', rau: 'Parlamentul European este ales direct de cetățenii țărilor membre, o dată la cinci ani.' }, s: { obiecte: cu(INSTITUTII, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce oraș se află Comisia Europeană?', var: ['Bruxelles', 'București', 'Belgrad'], corect: 'Bruxelles', bine: 'Bravo! Bruxelles este capitala Belgiei.', rau: 'Bucureștiul e capitala noastră, iar Belgradul, a Serbiei. Comisia Europeană este la Bruxelles.' }, s: { obiecte: cu(INSTITUTII, 'p2', { lumina: true }) } },

  // Simbolurile Uniunii
  { cap: 6, c: 'B', poza: 'arata', t: 'Drapelul Uniunii este albastru, cu douăsprezece stele aurii așezate în cerc. Cercul de stele înseamnă unitate, solidaritate și armonie între popoarele Europei.', s: { obiecte: [STEAG(312, 160, 280)] } },
  { c: 'B', poza: 'arata', t: 'Imnul Uniunii este „Oda bucuriei”, o muzică din Simfonia a noua a compozitorului Ludwig van Beethoven. Ca imn al Uniunii, se cântă fără cuvinte, pentru că este al tuturor popoarelor, cu limbile lor diferite.', s: { obiecte: cu(SIMBOLURI, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Deviza Uniunii este „Unită în diversitate”: țări diferite, cu limbi și obiceiuri diferite, lucrează împreună. Pe nouă mai sărbătorim Ziua Europei, în amintirea propunerii lui Robert Schuman.', s: { obiecte: cu(SIMBOLURI, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe țări din Uniune folosesc aceeași monedă, euro. Dar nu toate: România își păstrează deocamdată moneda ei, leul.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Ce înseamnă deviza „Unită în diversitate”?', var: ['țări diferite lucrează împreună', 'toate țările vorbesc aceeași limbă', 'fiecare țară lucrează singură'], corect: 'țări diferite lucrează împreună', bine: 'Corect! Fiecare țară își păstrează limba și obiceiurile, dar lucrăm împreună.', rau: 'Țările își păstrează limbile și obiceiurile. Deviza înseamnă că, deși sunt diferite, lucrează împreună.' }, s: { obiecte: cu(SIMBOLURI, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai?', rostit: 'Ce sărbătorim pe nouă mai?', var: ['Ziua Europei', 'Ziua Națională a României', 'Anul Nou'], corect: 'Ziua Europei', bine: 'Bravo! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională a României e pe întâi decembrie. Pe nouă mai sărbătorim Ziua Europei.' }, s: { obiecte: cu(SIMBOLURI, 's4', { lumina: true }) } },

  // Ce înseamnă pentru noi
  { cap: 7, c: 'B', poza: 'arata', t: 'Fiecare cetățean român este și cetățean european. În Uniune există libera circulație: oamenii pot călători, studia și lucra în celelalte țări membre, iar mărfurile trec granițele fără taxe vamale. Și serviciile, și banii circulă liber.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Cu bani europeni, numiți fonduri europene, s-au construit la noi multe drumuri, școli și spitale. Țările au și reguli comune: de exemplu, jucăriile vândute în Uniune trebuie să fie sigure pentru copii. Și toate au grijă împreună de aer, de ape și de păduri.', s: { obiecte: FONDURI } },
  { c: 'C', poza: 'bucuros', t: 'La parcul nou din cartier am văzut o plăcuță cu drapelul albastru cu stele!' },
  { c: 'B', q: { text: 'Pe o plăcuță de la un drum nou vezi drapelul european. Ce înseamnă?', var: ['drumul a fost făcut și cu fonduri europene', 'drumul duce numai în Belgia', 'acolo este granița'], corect: 'drumul a fost făcut și cu fonduri europene', bine: 'Corect! Plăcuța arată că lucrarea a primit bani europeni.', rau: 'Plăcuța cu drapelul european arată că lucrarea a fost făcută și cu fonduri europene.' }, s: { obiecte: cu(FONDURI, 'f1', { lumina: true }) } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Socotim pe axa timpului. Tratatul de la Roma a fost semnat în o mie nouă sute cincizeci și șapte, iar România a intrat în Uniune în două mii șapte. Câți ani au trecut?', s: { obiecte: AXA } },
  { c: 'C', poza: 'gandeste', t: 'O mie nouă sute cincizeci și șapte plus cincizeci fac două mii șapte. Deci cincizeci de ani, o jumătate de secol!' },
  { c: 'B', q: { text: 'Câte țări s-au alăturat de la primele 6 până la cele 27 de azi, dacă una a ieșit?', rostit: 'Câte țări s-au alăturat de la primele șase până la cele douăzeci și șapte de azi, dacă una a ieșit?', var: [22, 21, 33], corect: 22, bine: 'Bravo! Au fost douăzeci și opt cu Regatul Unit: douăzeci și opt minus șase fac douăzeci și doi.', rau: 'Cu Regatul Unit au fost douăzeci și opt de state. Scădem cele șase de la început: douăzeci și doi.' }, s: { obiecte: CRESTERE } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Cele douăsprezece stele nu arată numărul țărilor: numărul lor rămâne același, oricâte țări ar intra. Nu în toate țările Uniunii se plătește în euro. Și Europa nu este același lucru cu Uniunea Europeană: unele țări europene, ca Serbia, Elveția sau Norvegia, nu fac parte din ea.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Stelele de pe drapelul european arată:', var: ['unitatea și armonia popoarelor', 'numărul țărilor membre', 'numărul capitalelor'], corect: 'unitatea și armonia popoarelor', bine: 'Corect! Sunt douăsprezece stele, oricâte țări ar fi.', rau: 'Sunt douăsprezece stele, dar douăzeci și șapte de state. Stelele arată unitatea și armonia, nu numărul țărilor.' }, s: { obiecte: cu(CAPCANE, 'z1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['Nu toate țările Europei sunt în Uniunea Europeană.', 'Toate țările Uniunii plătesc în euro.', 'Uniunea are 12 țări, câte stele are drapelul.'], corect: 'Nu toate țările Europei sunt în Uniunea Europeană.', bine: 'Bravo! Serbia, Elveția și Norvegia sunt în Europa, dar nu în Uniune.', rau: 'România plătește cu lei, iar Uniunea are douăzeci și șapte de state. Adevărat: nu toate țările Europei sunt în Uniune.' }, s: { obiecte: CAPCANE } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre Uniunea Europeană.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Țări europene unite pentru pace și colaborare, după al Doilea Război Mondial.', '1957: Tratatul de la Roma, 6 țări fondatoare. Azi: 27 de state membre.', 'România: membră din 1 ianuarie 2007, odată cu Bulgaria.', 'Parlamentul European, ales de cetățeni; Comisia Europeană, la Bruxelles.', 'Drapelul: 12 stele aurii în cerc, pe albastru. Imnul: „Oda bucuriei”.', 'Deviza: „Unită în diversitate”. Ziua Europei: 9 mai. Moneda: euro (la noi, leul).', 'Libera circulație a oamenilor și a mărfurilor; fonduri europene.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['stat membru: țară care face parte din Uniune', 'tratat: înțelegere scrisă între țări', 'deviză: o propoziție scurtă care arată un scop', 'fonduri europene: bani din partea Uniunii, pentru lucrări', 'libera circulație: treci granițele fără greutăți'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Uniunea Europeană este o uniune de țări din Europa, care lucrează împreună pentru pace, colaborare și bunăstare.',
    'A început după al Doilea Război Mondial; în 1957, șase țări au semnat Tratatul de la Roma. Azi are 27 de state membre.',
    'România este stat membru din 1 ianuarie 2007, odată cu Bulgaria.',
    'Parlamentul European este ales de cetățeni o dată la 5 ani; Comisia Europeană este la Bruxelles. Româna este una dintre limbile oficiale.',
    'Simboluri: drapelul albastru cu 12 stele aurii în cerc, imnul „Oda bucuriei”, deviza „Unită în diversitate”, Ziua Europei – 9 mai, moneda euro.',
    'Pentru noi: libera circulație a oamenilor și a mărfurilor, studii în alte țări, fonduri europene pentru drumuri, școli, spitale.',
  ],
  cuvinte: [
    { cuvant: 'stat membru', sens: 'țară care face parte din Uniunea Europeană' },
    { cuvant: 'tratat', sens: 'înțelegere scrisă între țări' },
    { cuvant: 'deviză', sens: 'o propoziție scurtă care arată un scop' },
    { cuvant: 'fonduri europene', sens: 'bani din partea Uniunii, pentru lucrări folositoare' },
    { cuvant: 'libera circulație', sens: 'oamenii și mărfurile trec granițele fără greutăți' },
  ],
  intrebari: [
    { q: 'De când este România membră a Uniunii Europene?', r: 'Din 1 ianuarie 2007.' },
    { q: 'Care sunt simbolurile Uniunii Europene?', r: 'Drapelul cu 12 stele aurii, imnul „Oda bucuriei”, deviza „Unită în diversitate”, Ziua Europei (9 mai), moneda euro.' },
    { q: 'De ce s-au unit țările Europei?', r: 'Ca să trăiască în pace și să colaboreze, după al Doilea Război Mondial.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'România: în Uniunea Europeană din două mii șapte. Drapelul: douăsprezece stele aurii în cerc. Azi: douăzeci și șapte de state.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În ce an a intrat România în Uniunea Europeană?', null, 2007, [1989, 2017]),
    e('Ce monedă folosește România?', null, 'leul', ['euro', 'lira'], 'În multe țări din Uniune se plătește în euro, dar la noi, în lei.'),
    e('Câte stele are drapelul Uniunii Europene?', null, 12, [27, 6], 'Douăsprezece stele aurii, în cerc.'),
    e('Imnul Uniunii Europene este:', null, '„Oda bucuriei”', ['„Deșteaptă-te, române!”', '„Hora Unirii”'], '„Oda bucuriei” este muzica lui Beethoven.'),
    // mediu
    e('Unde se află Comisia Europeană?', null, 'la Bruxelles, în Belgia', ['la București', 'la Belgrad'], 'Bruxelles este capitala Belgiei.'),
    e('Cine alege Parlamentul European?', null, 'cetățenii țărilor membre', ['doar copiii', 'doar regii'], 'Cetățenii aleg Parlamentul European o dată la cinci ani.'),
    e('Ce vecin al României NU este încă membru al Uniunii?', null, 'Serbia', ['Ungaria', 'Bulgaria'], 'Ungaria și Bulgaria sunt membre; Serbia nu este încă.'),
    e('Câte țări au semnat Tratatul de la Roma?', null, 6, [27, 12], 'Belgia, Franța, Germania, Italia, Luxemburg, Țările de Jos.'),
    e('Ce țară a intrat în Uniune în aceeași zi cu România?', null, 'Bulgaria', ['Ungaria', 'Serbia'], 'România și Bulgaria au intrat la întâi ianuarie, două mii șapte.'),
    e('Este limba română o limbă oficială a Uniunii Europene?', null, 'da', ['nu'], 'Uniunea are douăzeci și patru de limbi oficiale, printre ele și româna.'),
    // de gândire
    e('Câți ani au trecut de la 1957 la 2007?', 'Câți ani au trecut de la o mie nouă sute cincizeci și șapte la două mii șapte?', 50, [40, 60], 'Scădem: două mii șapte minus o mie nouă sute cincizeci și șapte.'),
    e('Dacă intră o țară nouă în Uniune, câte stele va avea drapelul?', null, 'tot 12', ['28', '13'], 'Numărul stelelor nu se schimbă: ele arată unitatea, nu numărul țărilor.'),
    e('Norvegia este în Europa. Este membră a Uniunii Europene?', null, 'nu', ['da'], 'Nu toate țările din Europa fac parte din Uniunea Europeană.'),
    e('Ce înseamnă libera circulație?', null, 'oamenii și mărfurile trec ușor granițele', ['nu mai circulă mașini', 'toți vorbesc aceeași limbă'], 'În Uniune, oamenii și mărfurile trec granițele fără greutăți.'),
  ];
}
