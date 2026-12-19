// Istorie, clasa a IV-a: Popoare de ieri și de astăzi. Ce este un popor (limbă, istorie, tradiții comune); popoare din
// Antichitate și ocupațiile lor: dacii, grecii (cetățile de la Marea Neagră: Histria, Tomis, Callatis), romanii (latina),
// galii; pe o hartă simplificată a Europei: popoare de azi (românii, francezii, germanii, ungurii, rușii, turcii, sârbii,
// bulgarii), popoare slave, limbi surori din latină; azi, în orice popor, oamenii au tot felul de meserii; zile naționale,
// mărțișorul comun cu bulgarii, Crăciunul pe 7 ianuarie, Bairamul; respect, fără „ciudat”. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-popoare', titlu: 'Popoare de ieri și de astăzi', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-popoare'] };
export const CAPITOLE = ['Pornim', 'Popoare de ieri', 'Popoare de azi', 'Tradiții și sărbători', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// harta simplificată a Europei (fundal): uscat, Oceanul Atlantic, Marea Mediterană, Marea Neagră
const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" preserveAspectRatio="none">${corp}</svg>`)}`;
const FUND = {
  k: 'harta', m: 600, h: 380, x: 312, y: 202,
  img: svg('<rect width="600" height="380" rx="14" fill="#fef3c7"/>'
    + '<path d="M0 0 H55 L35 120 L70 230 L25 380 H0 Z" fill="#bfdbfe"/>'
    + '<path d="M60 380 L120 345 L200 360 L250 332 L300 350 L330 342 L360 362 L420 350 L470 360 L600 362 V380 Z" fill="#bfdbfe"/>'
    + '<ellipse cx="535" cy="215" rx="48" ry="30" fill="#93c5fd"/>'
    + '<text x="535" y="220" font-size="13" font-family="Arial" text-anchor="middle" fill="#1e3a8a">Marea Neagră</text>'
    + '<text x="22" y="250" font-size="12" font-family="Arial" fill="#1e3a8a" transform="rotate(-90 22 250)">Oceanul Atlantic</text>'
    + '<text x="250" y="374" font-size="12" font-family="Arial" fill="#1e3a8a">Marea Mediterană</text>'),
};
const NORD = { k: 'nord', w: 'N ⬆', x: 592, y: 40, m: 18, c: '#1e3a8a' };
const tara = (k, w, x, y, bg = '#ffffff') => et(k, w, x, y, bg, 16);
const HARTA_IERI = [
  FUND, NORD,
  tara('fr', 'galii', 110, 170, '#fecaca'), tara('it', 'romanii', 235, 285, '#fecaca'), tara('gr', 'grecii', 380, 330, '#fecaca'), tara('ro', 'dacii', 440, 180, '#fde68a'),
  et('col', '⛵ cetăți grecești', 436, 224, '#bfdbfe', 13),
];
const HARTA_AZI = [
  FUND, NORD,
  tara('fr', 'Franța', 110, 170), tara('de', 'Germania', 230, 105), tara('it', 'Italia', 235, 285), tara('hu', 'Ungaria', 320, 150),
  tara('ro', 'România', 440, 180, '#fde68a'), tara('rs', 'Serbia', 335, 240), tara('bg', 'Bulgaria', 450, 265), tara('gr', 'Grecia', 380, 330),
  tara('tr', 'Turcia', 548, 305), tara('ru', 'Rusia', 510, 60),
];
const START = [ob('p0', '🌍', 'Europa', 312, 150, 140)];
const POPOR = [
  ob('po1', '🗣️', 'aceeași limbă', 130, 140, 80), ob('po2', '📜', 'o istorie comună', 312, 140, 80), ob('po3', '🎉', 'tradiții asemănătoare', 494, 140, 80),
  et('po4', 'POPOR', 312, 300, '#fde68a', 28),
];
const DACI = [ob('d1', '🌾', 'agricultori', 112, 140, 84), ob('d2', '🐑', 'păstori', 312, 140, 84), ob('d3', '⚒️', 'meșteri: fier, aur, argint', 512, 140, 84), et('d4', 'DACII: pe pământul României de azi', 312, 300, '#fde68a', 19)];
const GRECI = [ob('g1', '⛵', 'corăbieri', 112, 140, 84), ob('g2', '🏺', 'negustori și olari', 312, 140, 84), ob('g3', '🏛️', 'orașe', 512, 140, 84), et('g4', 'la Marea Neagră: Histria, Tomis, Callatis', 312, 300, '#bfdbfe', 18)];
const ROMANI = [ob('r1', '🛣️', 'drumuri', 112, 140, 84), ob('r2', '🌉', 'poduri', 312, 140, 84), ob('r3', '🏛️', 'orașe', 512, 140, 84), et('r4', 'ROMANII: din Roma; limba lor, LATINA', 312, 300, '#fde68a', 19)];
const GALI = [ob('l1', '🌾', 'agricultori', 200, 140, 90), ob('l2', '⚒️', 'meșteri în fier', 430, 140, 90), et('l3', 'GALII: pe teritoriul Franței de azi', 312, 300, '#fde68a', 19)];
const LIMBI = [
  et('li0', 'daci + romani ➜ poporul român', 312, 60, '#fde68a', 20),
  et('li1', 'română: lună, mână', 312, 150, '#ffffff', 20), et('li2', 'italiană: luna, mano', 312, 210, '#ffffff', 20), et('li3', 'franceză: lune, main', 312, 270, '#ffffff', 20),
  et('li4', 'toate vin din latină', 312, 340, '#bbf7d0', 20),
];
const MESERII = [ob('ms1', '🧑‍⚕️', 'medici', 90, 150, 70), ob('ms2', '🧑‍🏫', 'profesori', 240, 150, 70), ob('ms3', '🧑‍🌾', 'agricultori', 390, 150, 70), ob('ms4', '🧑‍💻', 'programatori', 540, 150, 70), et('ms5', 'azi: tot felul de meserii, în orice popor', 312, 300, '#bbf7d0', 19)];
const ZILE = [
  et('z1', '1 decembrie: Ziua Națională a României', 312, 90, '#fde68a', 19),
  et('z2', '14 iulie: Ziua Națională a Franței', 312, 170, '#ffffff', 19),
  et('z3', '3 octombrie: Ziua Unității Germane', 312, 250, '#ffffff', 19),
];
const MARTISOR = [ob('mt1', '🎀', 'mărțișorul, alb și roșu', 200, 140, 100), ob('mt2', '🌷', 'vestește primăvara', 430, 140, 100), et('mt3', '1 martie: la români și la bulgari (martenița)', 312, 300, '#fde68a', 18)];
const SARBATORI = [
  et('sa1', '7 ianuarie: Crăciunul la mulți ruși și sârbi', 312, 70, '#ffffff', 18),
  et('sa2', 'Bairamul: marile sărbători ale musulmanilor', 312, 150, '#ffffff', 18),
  et('sa3', 'În România: maghiari, germani, sârbi, bulgari,', 312, 250, '#bbf7d0', 17), et('sa4', 'turci, ruși lipoveni... își păstrează tradițiile', 312, 300, '#bbf7d0', 17),
];
const RESPECT = [ob('rs1', '🤝', 'respect', 200, 140, 100), ob('rs2', '🔎', 'curiozitate', 430, 140, 100), et('rs3', 'nu „ciudat”, ci diferit', 312, 300, '#bbf7d0', 22)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi și țin minte trecutul. Azi călătorim prin Europa, ca să cunoaștem popoare de ieri și de astăzi: unde trăiesc, cu ce se ocupă și ce sărbători au.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă, de fapt, un popor?' },
  { c: 'B', poza: 'arata', t: 'Un popor este o comunitate mare de oameni care vorbesc, de obicei, aceeași limbă, au o istorie comună și tradiții asemănătoare. Noi, românii, suntem un popor.', s: { obiecte: POPOR } },
  { c: 'B', q: { text: 'Ce au în comun, de obicei, oamenii unui popor?', var: ['limba și tradițiile', 'aceeași înălțime', 'aceeași mașină'], corect: 'limba și tradițiile', bine: 'Corect! Limba, istoria și tradițiile îi leagă pe oamenii unui popor.', rau: 'Oamenii unui popor nu seamănă la înălțime. Îi leagă limba, istoria și tradițiile.' }, s: { obiecte: cu(POPOR, ['po1', 'po3'], { lumina: true }) } },

  // Popoare de ieri
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem cu popoarele din Antichitate. Pe pământul de azi al României trăiau dacii. Erau agricultori, păstori și meșteri pricepuți, care lucrau fierul, aurul și argintul.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'În sudul Europei, grecii antici erau corăbieri, negustori și olari. Au întemeiat orașe și pe țărmul Mării Negre, la noi, în Dobrogea: Histria, Tomis, care azi este Constanța, și Callatis, azi Mangalia.', s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Romanii au pornit din orașul Roma, din Italia de azi, și au construit un imperiu uriaș. Erau constructori pricepuți de drumuri, poduri și orașe. Limba lor era latina.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'În vestul Europei, pe teritoriul Franței de azi, trăiau galii. Erau agricultori și meșteri buni în lucrul fierului. Romanii i-au cucerit și pe ei, la fel ca pe o parte dintre daci.', s: { obiecte: GALI } },
  { c: 'B', poza: 'arata', t: 'Uite-le pe hartă. Nordul este sus, sudul jos, vestul la stânga, estul la dreapta. Dacii erau la noi, grecii în sud, romanii în Italia, iar galii departe, în vest.', s: { obiecte: HARTA_IERI } },
  { c: 'B', q: { text: 'Cum se numea limba romanilor?', var: ['latina', 'greaca', 'maghiara'], corect: 'latina', bine: 'Bravo! Latina s-a vorbit în tot Imperiul Roman. Din ea vine și limba română.', rau: 'Romanii vorbeau latina. Din ea s-a născut, cu timpul, și limba română.' }, s: { obiecte: ROMANI.slice(0, 3) } },
  { c: 'B', q: { text: 'Ce oraș grecesc de pe țărmul Mării Negre se numește azi Constanța?', var: ['Tomis', 'Histria', 'Roma'], corect: 'Tomis', bine: 'Corect! Tomisul grecilor este Constanța de azi.', rau: 'Constanța de azi a fost cândva orașul grecesc Tomis. Histria e alt oraș grecesc, iar Roma e în Italia.' }, s: { obiecte: cu(GRECI, 'g4', { lumina: true }) } },

  // Popoare de azi
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum privește harta Europei de azi. Multe popoare trăiesc în țări care le poartă numele: românii în România, francezii în Franța, germanii în Germania, ungurii în Ungaria, rușii în Rusia, turcii în Turcia.', s: { obiecte: HARTA_AZI } },
  { c: 'B', poza: 'arata', t: 'Vecinii noștri de la sud, peste Dunăre, sunt bulgarii, iar la sud-vest sunt sârbii. Ei, ca și rușii, sunt popoare slave: limbile lor seamănă între ele. Ungurii, vecinii de la vest, vorbesc maghiara, o limbă cu totul diferită.', s: { obiecte: cu(HARTA_AZI, ['bg', 'rs', 'ru'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre aceste popoare este un popor slav?', var: ['bulgarii', 'francezii', 'ungurii'], corect: 'bulgarii', bine: 'Corect! Bulgarii, sârbii și rușii sunt popoare slave.', rau: 'Francezii vorbesc o limbă venită din latină, iar ungurii vorbesc maghiara. Bulgarii sunt un popor slav.' } },
  { c: 'B', poza: 'arata', t: 'Din daci și romani, de-a lungul multor sute de ani, s-a format poporul român. De aceea limba română vine din latină, ca și italiana sau franceza. Sunt ca niște limbi surori.', s: { obiecte: LIMBI } },
  { c: 'C', poza: 'gandeste', t: 'Deci și noi, și italienii, și francezii avem cuvinte asemănătoare?' },
  { c: 'B', poza: 'arata', t: 'Da! Uită-te pe tablă la cuvintele lună și mână. Și încă ceva: azi, în orice popor, oamenii au tot felul de meserii. Sunt medici, profesori, agricultori sau programatori, la fel ca la noi.', s: { obiecte: MESERII } },

  // Tradiții și sărbători
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare popor are sărbătorile lui. Ziua Națională a României este pe întâi decembrie. Francezii își sărbătoresc ziua națională pe paisprezece iulie, iar germanii, Ziua Unității Germane, pe trei octombrie.', s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Unele tradiții sunt comune mai multor popoare. Pe întâi martie, și românii, și bulgarii dăruiesc mărțișoare, cu șnur alb și roșu, care vestesc primăvara. Bulgarii îi spun martenița.', s: { obiecte: MARTISOR } },
  { c: 'B', poza: 'arata', t: 'Mulți ruși și sârbi sărbătoresc Crăciunul pe șapte ianuarie, după un calendar mai vechi. Majoritatea turcilor sunt musulmani, iar marile sărbători ale musulmanilor se numesc Bairam. Și în România trăiesc comunități din multe popoare, care își păstrează tradițiile.', s: { obiecte: SARBATORI } },
  { c: 'B', q: { text: 'Ce tradiție de primăvară au în comun românii și bulgarii?', var: ['mărțișorul', 'Bairamul', 'Saturnaliile'], corect: 'mărțișorul', bine: 'Bravo! Pe întâi martie, și românii, și bulgarii dăruiesc șnurul alb și roșu.', rau: 'Bairamul e sărbătoarea musulmanilor, iar Saturnaliile erau ale romanilor antici. Românii și bulgarii au în comun mărțișorul.' }, s: { obiecte: MARTISOR.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Când cunoaștem alte popoare, le privim cu respect și curiozitate. Nicio tradiție nu este ciudată sau mai bună decât alta. Este doar diferită de a noastră și are povestea ei.', s: { obiecte: RESPECT } },
  { c: 'B', q: { text: 'Un coleg are alte tradiții de sărbători decât tine. Ce faci?', var: ['îl întreb cu interes', 'râd de el', 'îi spun că greșește'], corect: 'îl întreb cu interes', bine: 'Foarte bine! Întrebând, afli lucruri noi, iar colegul se simte respectat.', rau: 'Nu râdem de tradițiile altora. Îl întrebăm cu interes și aflăm lucruri noi.' }, s: { obiecte: cu(RESPECT, 'rs2', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre popoarele de ieri și de astăzi.', s: { obiecte: [], card: { titlu: '⭐ Popoare de ieri și de astăzi', randuri: ['Popor: limbă, istorie și tradiții comune.', 'Ieri: dacii, grecii, romanii, galii.', 'Din daci și romani s-a format poporul român.', 'Bulgarii, sârbii și rușii sunt popoare slave.', 'Privim tradițiile altora cu respect.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un popor are o limbă, o istorie și tradiții comune. Le privim pe toate cu respect.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde trăiau dacii?', null, 'în România de azi', ['în Franța de azi', 'în Grecia de azi'], 'Dacii trăiau pe pământul de azi al României.'),
    e('Din ce limbă vine limba română?', null, 'din latină', ['din greacă', 'din maghiară'], 'Limba română vine din latina vorbită de romani.'),
    e('Unde trăiau galii?', null, 'în Franța de azi', ['în Rusia de azi', 'în Turcia de azi'], 'Galii trăiau în vestul Europei, pe teritoriul Franței de azi.'),
    e('Care este Ziua Națională a României?', null, 'întâi decembrie', ['paisprezece iulie', 'trei octombrie'], 'Ziua Națională a României este pe întâi decembrie.'),
    e('Ce popor ne este vecin la sud, peste Dunăre?', null, 'bulgarii', ['francezii', 'germanii'], 'Bulgaria este la sud de România, peste Dunăre.'),
    e('Cu ce se ocupau grecii antici?', null, 'corăbieri și negustori', ['astronauți', 'programatori'], 'Grecii antici navigau pe mări, făceau negoț și au întemeiat orașe.'),
  ];
}
