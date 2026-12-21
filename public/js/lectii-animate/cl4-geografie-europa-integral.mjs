// Geografie, clasa a IV-a (varianta Integrală): Europa – un continent al planetei. Ce au în comun Europa și România — toată
// lecția de la școală, spusă concis. Continentul (unul dintre cele 7; printre cele mai mici, dar cu mulți locuitori).
// Poziția (emisfera nordică, mai ales estică; legată de Asia: Eurasia) și limitele (Oceanul Arctic, Oceanul Atlantic,
// Marea Mediterană, Munții Caucaz și Marea Neagră; la est Munții Ural, fluviul Ural, Marea Caspică; Strâmtoarea Gibraltar).
// Mări, peninsule (Scandinavă, Iberică, Italică, Balcanică), insule (Marea Britanie, Islanda, Sicilia…). Relieful (munți
// înalți: Alpii cu Mont Blanc, Pirineii, Apeninii, Balcanii, Carpații, Caucazul; munți vechi: Uralii, Munții Scandinaviei;
// câmpii: Câmpia Europei de Est, Câmpia Panonică; vulcani: Etna, Vezuviu, Islanda). Apele (Volga, Dunărea – izvor în
// Germania, 10 țări, 4 capitale, Marea Neagră –, Rinul, Sena, Tamisa; lacul Ladoga). Clima (rece, temperată – oceanică și
// continentală –, mediteraneană) și zonele de vegetație cu animale (tundra, taiga, pădurile de foioase, stepa, vegetația
// mediteraneană). Țări și popoare (peste 40 de state, Rusia, Vatican, capitale cunoscute; limbi latine, germanice, slave).
// Europa și România – elemente comune. Exersăm și capcane. Varianta De bază: cl4-geografie-europa. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-europa-integral', baza: 'cl4-geografie-europa', titlu: 'Europa – un continent al planetei', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-europa'] };
export const CAPITOLE = ['Pornim', 'Poziția și limitele Europei', 'Mări, peninsule și insule', 'Relieful Europei', 'Apele Europei', 'Clima, plantele și animalele', 'Țări și popoare', 'Europa și România', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const START = [ob('s1', '🌍', '', 312, 150, 140), et('s2', 'Europa, continentul nostru', 312, 290, '#fde68a', 26)];
const TREPTE = [et('a1', '🏡 localitatea mea', 312, 60, '#bbf7d0', 20), et('a2', '🇷🇴 România: o țară', 312, 130, '#fde68a', 20), et('a3', '🌍 Europa: un continent', 312, 200, '#bfdbfe', 20), et('a4', '7 continente pe Terra', 312, 270, '#e9d5ff', 20)];
const EURASIA = [et('e1', 'EUROPA', 210, 130, '#bbf7d0', 30), et('e2', 'ASIA', 450, 130, '#e9d5ff', 30), et('e3', '⛰️ Munții Ural', 330, 210, '#fed7aa', 18), et('e4', 'împreună: EURASIA', 312, 290, '#fde68a', 24)];
const LIMITE = [
  et('eu', 'EUROPA', 300, 180, '#bbf7d0', 30),
  et('ln', '⬆ Oceanul Arctic', 312, 45, '#bfdbfe', 19), et('lv', 'Oceanul Atlantic ⬅', 105, 180, '#bfdbfe', 15),
  et('ls', '⬇ Marea Mediterană', 250, 315, '#bfdbfe', 18), et('lse', '↘ Caucaz, Marea Neagră', 485, 300, '#fed7aa', 15),
  et('le', '➡ Munții Ural', 505, 160, '#fed7aa', 16), et('le2', 'și Marea Caspică', 505, 210, '#fed7aa', 15),
];
const GIBRALTAR = [ob('g1', '🇪🇸', 'Europa: Spania', 170, 120, 70), ob('g2', '🌊', 'Strâmtoarea Gibraltar', 312, 120, 70), ob('g3', '🌴', 'Africa: Maroc', 454, 120, 70), ALB('g4', 'strâmtoare: un „culoar” îngust de apă între două uscaturi', 312, 270, 17)];
const PENINSULA = [ob('p0', '🏝️', 'insulă: apă de jur împrejur', 190, 120, 80), ob('p1', '🏖️', 'peninsulă: apă din trei părți', 434, 120, 80), ALB('p2', 'Europa are țărmuri foarte crestate', 312, 270, 19)];
const MARI = [et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34), et('m1', 'Marea Nordului', 150, 70, '#bfdbfe', 17), et('m2', 'Marea Baltică', 360, 70, '#bfdbfe', 17), et('m3', 'Marea Mediterană', 200, 300, '#bfdbfe', 17), et('m4', 'Marea Neagră', 450, 290, '#bfdbfe', 17), et('m5', 'Marea Caspică: un lac uriaș', 312, 240, '#e0f2fe', 15)];
const PENINSULE = [
  et('eu', 'EUROPA', 312, 170, '#bbf7d0', 30), et('p1', 'Peninsula Scandinavă', 312, 60, '#fef3c7', 17),
  et('p2', 'Peninsula Iberică', 110, 255, '#fef3c7', 16), et('p3', 'Peninsula Italică', 312, 310, '#fef3c7', 16), et('p4', 'Peninsula Balcanică', 514, 255, '#fef3c7', 16),
];
const INSULE = [ob('i1', '🏝️', 'Marea Britanie: cea mai mare', 100, 120, 60), ob('i2', '🌋', 'Islanda: vulcani, gheizere', 250, 120, 60), ob('i3', '🍋', 'Sicilia, Sardinia, Corsica', 390, 120, 60), ob('i4', '🏛️', 'Creta', 530, 120, 60), ALB('i5', 'insule mari ale Europei', 312, 270, 19)];
const MUNTI = [ob('r1', '🏔️', 'Alpii: Mont Blanc', 90, 110, 58), ob('r2', '⛰️', 'Pirineii', 210, 110, 58), ob('r3', '⛰️', 'Apeninii', 330, 110, 58), ob('r4', '⛰️', 'Balcanii', 440, 110, 58), ob('r5', '⛰️', 'Carpații', 550, 110, 58), et('r6', 'munți înalți, cu vârfuri ascuțite', 312, 250, '#fed7aa', 17), et('r7', 'la sud-est: Munții Caucaz', 312, 305, '#fef3c7', 18)];
const VECHI = [ob('v1', '⛰️', 'Munții Ural', 140, 120, 70), ob('v2', '⛰️', 'Munții Scandinaviei', 312, 120, 70), ob('v3', '🌋', 'vulcani: Etna, Vezuviu', 484, 120, 70), ALB('v4', 'munți vechi: mai joși, cu vârfuri rotunjite', 312, 270, 18)];
const CAMPII = [ob('c1', '🌾', 'Câmpia Europei de Est: cea mai întinsă', 190, 120, 80), ob('c2', '🌻', 'Câmpia Panonică: Ungaria', 434, 120, 80), et('c3', 'Câmpia de Vest a României: marginea ei', 312, 270, '#fef3c7', 17)];
const FLUVII = [et('f1', 'Volga: cel mai lung ➜ Marea Caspică', 312, 55, '#bfdbfe', 19), et('f2', 'Dunărea: al doilea ➜ Marea Neagră', 312, 115, '#bfdbfe', 19), et('f3', 'Rinul ➜ Marea Nordului: multe vapoare', 312, 175, '#e0f2fe', 18), et('f4', 'Sena: Paris · Tamisa: Londra', 312, 235, '#e0f2fe', 18), et('f5', 'lacul Ladoga: cel mai mare lac al Europei', 312, 300, '#bbf7d0', 17)];
const RAUL = { k: 'raul', img: svg('<path d="M70 90 C130 100 160 110 190 112 S250 118 275 125 S330 150 360 172 S420 220 450 238 S520 268 560 282" fill="none" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/>', 624, 360), x: 312, y: 180, m: 624, h: 360 };
const DUNAREA = [
  RAUL, ob('d0', '⛲', 'izvorul: Germania', 70, 75, 44), et('d1', 'Viena', 190, 85, '#fef3c7', 17), et('d2', 'Bratislava', 230, 155, '#fef3c7', 17),
  et('d3', 'Budapesta', 415, 150, '#fef3c7', 17), et('d4', 'Belgrad', 500, 222, '#fef3c7', 17), ob('d5', '🌊', 'Delta, în România', 545, 290, 48),
];
const CLIMA = [et('k1', '❄️ nord: rece, ierni lungi', 312, 55, '#e0f2fe', 20), et('k2', '🌧️ vest: ploios, ierni blânde (oceanic)', 312, 120, '#bfdbfe', 18), et('k3', '🌳 centru și est: ierni reci, veri calde', 312, 185, '#bbf7d0', 18), et('k4', '☀️ sud: veri calde și uscate (mediteranean)', 312, 250, '#fef3c7', 18), ALB('k5', 'cea mai mare parte: climă temperată', 312, 315, 18)];
const VEGET = [
  et('z1', '🦌 tundra: mușchi, licheni · renul', 312, 45, '#e0f2fe', 18), et('z2', '🌲 taiga: brazi, molizi · ursul, elanul', 312, 105, '#86efac', 18),
  et('z3', '🌳 păduri de foioase: stejar, fag', 312, 165, '#bbf7d0', 18), et('z4', '🌾 stepa: ierburi, la câmpie', 312, 225, '#fef3c7', 18),
  et('z5', '🫒 sud: măslini, portocali, viță de vie', 312, 285, '#fde68a', 18), ALB('z6', '⬇ de la nord la sud', 312, 335, 16),
];
const TARI = [et('t1', '🇷🇺 Rusia: cea mai mare (și în Asia)', 312, 50, '#fef3c7', 19), et('t2', 'Vaticanul: cel mai mic stat din lume, în Roma', 312, 110, '#fef3c7', 17), et('t3', 'Paris – Franța · Berlin – Germania', 312, 180, '#bfdbfe', 18), et('t4', 'Roma – Italia · Madrid – Spania', 312, 235, '#bfdbfe', 18), et('t5', 'Londra – Regatul Unit · Viena – Austria', 312, 290, '#bfdbfe', 18)];
const LIMBI = [et('l1', 'LATINE: româna, italiana, franceza, spaniola, portugheza', 312, 70, '#fde68a', 15), et('l2', 'GERMANICE: germana, engleza, olandeza, suedeza', 312, 140, '#fef3c7', 16), et('l3', 'SLAVE: rusa, ucraineana, poloneza, bulgara, sârba', 312, 210, '#fef3c7', 16), et('l4', 'și altele: maghiara, greaca…', 312, 280, '#f8fafc', 17)];
const COMUN = [ob('c1', '⛰️', 'Carpații', 100, 110, 60), ob('c2', '🌊', 'Dunărea', 250, 110, 60), ob('c3', '⚓', 'Marea Neagră', 390, 110, 60), ob('c4', '🌤️', 'clima temperată', 530, 110, 60), et('c5', 'păduri, stepă, urs, lup, cerb: ca în Europa', 312, 225, '#bbf7d0', 18), et('c6', 'limbă latină · istorie · Uniunea Europeană', 312, 290, '#fef3c7', 18)];
const CAPCANE = [et('x1', 'Europa: un continent, NU o țară', 312, 70, '#fecaca', 21), et('x2', 'Europa NU e o insulă: e lipită de Asia', 312, 140, '#fecaca', 20), et('x3', 'cel mai lung fluviu: Volga, nu Dunărea', 312, 210, '#fecaca', 20), et('x4', 'Marea Caspică: de fapt, un lac', 312, 280, '#fecaca', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre Europa, continentul nostru: limitele, țărmurile, munții, apele, clima, popoarele ei și ce are România în comun cu ea.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Vărul meu a plecat în Italia și a zis că pleacă „în Europa”. Dar noi nu suntem deja în Europa?' },
  { c: 'B', poza: 'arata', t: 'Ba da! Pe Terra sunt șapte continente, adică întinderi foarte mari de uscat. Europa este unul dintre ele, printre cele mai mici, dar cu foarte mulți locuitori. Atât România, cât și Italia sunt țări din Europa.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Italia și România sunt:', var: ['două țări din Europa', 'două continente', 'două orașe'], corect: 'două țări din Europa', bine: 'Corect! Amândouă sunt țări pe continentul Europa.', rau: 'Europa este continentul, iar Italia și România sunt țări de pe el.' }, s: { obiecte: TREPTE } },

  // Poziția și limitele Europei
  { cap: 1, c: 'B', poza: 'arata', t: 'Europa se află în întregime în emisfera nordică și mai ales în emisfera estică. La est, ea este lipită de Asia, iar granița dintre ele trece pe Munții Ural. Împreună, Europa și Asia formează Eurasia, cea mai mare întindere de uscat de pe Terra.', s: { obiecte: EURASIA } },
  { c: 'B', poza: 'arata', t: 'Limitele Europei: la nord, Oceanul Arctic, numit și Oceanul Înghețat. La vest, Oceanul Atlantic. La sud, Marea Mediterană. La sud-est, Munții Caucaz și Marea Neagră. La est, Munții Ural, fluviul Ural și Marea Caspică.', s: { obiecte: LIMITE } },
  { c: 'B', q: { text: 'Ce ocean mărginește Europa la vest?', var: ['Oceanul Atlantic', 'Oceanul Pacific', 'Oceanul Indian'], corect: 'Oceanul Atlantic', bine: 'Corect! La vest este Atlanticul, iar la nord, Oceanul Arctic.', rau: 'Pacificul și Indianul sunt departe de Europa. La vest este Oceanul Atlantic.' }, s: { obiecte: cu(LIMITE, 'lv', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și spre Africa? Este și ea lipită de Europa?' },
  { c: 'B', poza: 'arata', t: 'Nu. Europa și Africa sunt despărțite de Marea Mediterană. În vest, ele sunt foarte aproape: între Spania și Africa e doar Strâmtoarea Gibraltar, un culoar de apă lat, în locul cel mai îngust, de numai paisprezece kilometri.', s: { obiecte: GIBRALTAR } },
  { c: 'B', q: { text: 'Pe unde trece granița dintre Europa și Asia?', var: ['pe Munții Ural', 'prin Oceanul Atlantic', 'prin Strâmtoarea Gibraltar'], corect: 'pe Munții Ural', bine: 'Bravo! Europa și Asia sunt pe același uscat, despărțite de Munții Ural.', rau: 'Atlanticul e la vest, iar Gibraltarul desparte Europa de Africa. Spre Asia, granița trece pe Munții Ural.' }, s: { obiecte: EURASIA } },

  // Mări, peninsule și insule
  { cap: 2, c: 'B', poza: 'arata', t: 'Țărmurile Europei sunt foarte crestate. Apa pătrunde adânc în uscat și formează mări, iar uscatul înaintează în apă și formează peninsule. O peninsulă are apă din trei părți. O insulă are apă de jur împrejur.', s: { obiecte: PENINSULA } },
  { c: 'B', poza: 'arata', t: 'Mările Europei sunt Marea Nordului, Marea Baltică, Marea Mediterană și Marea Neagră, la care are ieșire și România. Marea Caspică este, de fapt, un lac uriaș, cu apă sărată.', s: { obiecte: MARI } },
  { c: 'B', poza: 'arata', t: 'Peninsulele mari sunt Peninsula Scandinavă, în nord, și, în sud, Peninsula Iberică, Peninsula Italică, care are forma unei cizme, și Peninsula Balcanică, chiar la sud de țara noastră.', s: { obiecte: PENINSULE } },
  { c: 'B', poza: 'arata', t: 'Cea mai mare insulă a Europei este Marea Britanie. Islanda are vulcani și izvoare fierbinți care țâșnesc, numite gheizere. În Marea Mediterană sunt Sicilia, Sardinia, Corsica și Creta.', s: { obiecte: INSULE } },
  { c: 'B', q: { text: 'Ce este o peninsulă?', var: ['uscat înconjurat de apă din trei părți', 'uscat înconjurat de apă din toate părțile', 'un lac foarte mare'], corect: 'uscat înconjurat de apă din trei părți', bine: 'Corect! Peninsula e legată de continent într-o parte.', rau: 'Uscatul cu apă de jur împrejur este insula. Peninsula are apă din trei părți și e legată de continent.' }, s: { obiecte: PENINSULA } },
  { c: 'B', q: { text: 'Ce peninsulă se află chiar la sud de România?', var: ['Peninsula Balcanică', 'Peninsula Iberică', 'Peninsula Scandinavă'], corect: 'Peninsula Balcanică', bine: 'Bravo! Peninsula Balcanică începe la sud de Dunăre.', rau: 'Peninsula Iberică e în vest, iar cea Scandinavă în nord. La sud de noi este Peninsula Balcanică.' }, s: { obiecte: cu(PENINSULE, 'p4', { lumina: true }) } },

  // Relieful Europei
  { cap: 3, c: 'B', poza: 'arata', t: 'Relieful Europei este variat. Munții înalți, cu vârfuri ascuțite, sunt mai ales în sudul și în centrul continentului: Alpii, Pirineii, Apeninii, Balcanii și Carpații. În Alpi este vârful Mont Blanc, de peste patru mii opt sute de metri, acoperit de zăpadă tot anul. La sud-est sunt Munții Caucaz.', s: { obiecte: MUNTI } },
  { c: 'C', poza: 'bucuros', t: 'Deci Carpații noștri sunt printre munții mari ai Europei!' },
  { c: 'B', poza: 'arata', t: 'Așa este. Sunt și munți vechi, tociți de vreme, mai joși: Munții Ural și Munții Scandinaviei. Iar în sud sunt vulcani activi, ca Etna, pe insula Sicilia, și Vezuviul, lângă orașul Napoli, amândoi în Italia. Și Islanda are mulți vulcani.', s: { obiecte: VECHI } },
  { c: 'B', poza: 'arata', t: 'Cea mai întinsă câmpie este Câmpia Europei de Est. În Ungaria este Câmpia Panonică, iar Câmpia de Vest a țării noastre este marginea ei.', s: { obiecte: CAMPII } },
  { c: 'B', q: { text: 'În ce munți se află vârful Mont Blanc?', var: ['în Alpi', 'în Carpați', 'în Munții Ural'], corect: 'în Alpi', bine: 'Corect! Mont Blanc este cel mai înalt vârf din Alpi.', rau: 'Carpații sunt la noi, Uralii sunt munți vechi și joși. Mont Blanc este în Alpi.' }, s: { obiecte: cu(MUNTI, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cea mai întinsă câmpie a Europei?', var: ['Câmpia Europei de Est', 'Câmpia Română', 'Câmpia Panonică'], corect: 'Câmpia Europei de Est', bine: 'Bravo! Câmpia Europei de Est este cea mai întinsă.', rau: 'Câmpia Română și Câmpia Panonică sunt mai mici. Cea mai întinsă este Câmpia Europei de Est.' }, s: { obiecte: CAMPII } },

  // Apele Europei
  { cap: 4, c: 'B', poza: 'arata', t: 'Cel mai lung fluviu al Europei este Volga, care se varsă în Marea Caspică. Pe locul al doilea este Dunărea, care se varsă în Marea Neagră.', s: { obiecte: cu(FLUVII, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dunărea izvorăște din Germania, din Munții Pădurea Neagră. Trece prin zece țări și prin patru capitale: Viena, Bratislava, Budapesta și Belgrad. La final intră în România și se varsă în Marea Neagră, prin Delta Dunării.', s: { obiecte: DUNAREA } },
  { c: 'B', poza: 'arata', t: 'Alte fluvii cunoscute: Rinul, pe care circulă foarte multe vapoare, Sena, care trece prin Paris, și Tamisa, care trece prin Londra. Cel mai mare lac al Europei este lacul Ladoga, în nord.', s: { obiecte: FLUVII } },
  { c: 'B', q: { text: 'Care este cel mai lung fluviu al Europei?', var: ['Volga', 'Dunărea', 'Rinul'], corect: 'Volga', bine: 'Corect! Volga e prima, Dunărea a doua.', rau: 'Dunărea este foarte lungă, dar e pe locul al doilea. Cel mai lung fluviu al Europei este Volga.' }, s: { obiecte: cu(FLUVII, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre aceste capitale NU este pe Dunăre?', var: ['Sofia', 'Budapesta', 'Viena'], corect: 'Sofia', bine: 'Bravo! Sofia, capitala Bulgariei, nu este pe Dunăre.', rau: 'Viena și Budapesta sunt pe Dunăre. Sofia, capitala Bulgariei, este departe de fluviu.' }, s: { obiecte: DUNAREA } },

  // Clima, plantele și animalele
  { cap: 5, c: 'B', poza: 'arata', t: 'În cea mai mare parte a Europei, clima este temperată. În nord e rece, cu ierni lungi. În vest, lângă ocean, plouă mult, iar iernile sunt blânde. Spre est, iernile sunt mai geroase și verile mai calde. În sud, lângă Marea Mediterană, verile sunt calde și uscate.', s: { obiecte: CLIMA } },
  { c: 'B', poza: 'arata', t: 'De la nord la sud, vegetația se schimbă. În nord e tundra, cu mușchi și licheni, unde trăiește renul. Urmează taiga, pădurea de brazi și molizi, cu urși, elani și lupi. Apoi păduri de stejar și fag, ca la noi, iar spre sud-est, stepa, cu ierburi. În sud cresc măslini, portocali și viță de vie.', s: { obiecte: VEGET } },
  { c: 'B', q: { text: 'Unde cresc măslini și portocali, în Europa?', var: ['în sud, lângă Marea Mediterană', 'în nord, în tundră', 'pe vârful Alpilor'], corect: 'în sud, lângă Marea Mediterană', bine: 'Corect! Verile calde și uscate din sud sunt potrivite pentru ei.', rau: 'În tundră și pe munți e prea frig. Măslinii și portocalii cresc în sud, lângă Marea Mediterană.' }, s: { obiecte: cu(VEGET, 'z5', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce zonă trăiește renul?', var: ['în tundră, în nord', 'în stepă', 'lângă Marea Mediterană'], corect: 'în tundră, în nord', bine: 'Bravo! Renul trăiește în nordul rece, în tundră.', rau: 'Stepa și sudul sunt calde. Renul trăiește în nord, în tundră, unde mănâncă mușchi și licheni.' }, s: { obiecte: cu(VEGET, 'z1', { lumina: true }) } },

  // Țări și popoare
  { cap: 6, c: 'B', poza: 'arata', t: 'În Europa sunt peste patruzeci de țări. Cea mai mare este Rusia, care se întinde și în Asia. Cel mai mic stat din lume, Vaticanul, se află în orașul Roma. Câteva capitale cunoscute: Paris, Berlin, Roma, Madrid, Londra și Viena.', s: { obiecte: TARI } },
  { c: 'B', poza: 'arata', t: 'În Europa trăiesc multe popoare, iar limbile lor formează familii. Româna este o limbă latină, ca italiana, franceza, spaniola și portugheza. Germana și engleza sunt limbi germanice, iar rusa, poloneza și bulgara sunt limbi slave. Sunt și alte limbi, ca maghiara sau greaca.', s: { obiecte: LIMBI } },
  { c: 'C', poza: 'bucuros', t: 'Am o mătușă în Spania. Când vorbește spaniola, înțeleg unele cuvinte, ca „luna” sau „sol”!' },
  { c: 'B', q: { text: 'Din ce familie de limbi face parte limba română?', var: ['limbile latine', 'limbile slave', 'limbile germanice'], corect: 'limbile latine', bine: 'Corect! Româna vine din latina vorbită de romani.', rau: 'Bulgara și rusa sunt slave, germana e germanică. Româna face parte din limbile latine.' }, s: { obiecte: cu(LIMBI, 'l1', { lumina: true }) } },
  { c: 'B', q: { text: 'Parisul este capitala:', var: ['Franței', 'Italiei', 'Germaniei'], corect: 'Franței', bine: 'Bravo! Parisul este capitala Franței, pe râul Sena.', rau: 'Capitala Italiei este Roma, iar a Germaniei, Berlin. Parisul este capitala Franței.' }, s: { obiecte: cu(TARI, 't3', { lumina: true }) } },

  // Europa și România
  { cap: 7, c: 'B', poza: 'arata', t: 'Ce are România în comun cu Europa? Carpații sunt munți tineri, ca Alpii, și continuă în alte țări. Dunărea leagă zece țări. Marea Neagră scaldă și alte țărmuri. Clima e temperată, iar pădurile, stepa și animalele noastre se găsesc și în alte părți ale Europei.', s: { obiecte: cu(COMUN, ['c1', 'c2', 'c3', 'c4', 'c5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem în comun și o limbă venită din latină, o istorie legată de a altor popoare europene, iar azi, România face parte, împreună cu multe țări europene, din Uniunea Europeană.', s: { obiecte: cu(COMUN, 'c6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce are România în comun cu alte țări europene?', var: ['Dunărea, Carpații și clima temperată', 'ghețarii veșnici și deșertul', 'țărmul la ocean'], corect: 'Dunărea, Carpații și clima temperată', bine: 'Corect! Le împărțim cu multe alte țări europene.', rau: 'România nu are deșert și nici țărm la ocean. Avem în comun Dunărea, Carpații și clima temperată.' }, s: { obiecte: COMUN } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Exersăm. Plutim pe Dunăre de la izvor până la vărsare. Pornim din Germania, trecem prin Viena, Bratislava, Budapesta și Belgrad, apoi intrăm în România. Unde ajungem la final?', s: { obiecte: DUNAREA } },
  { c: 'C', poza: 'gandeste', t: 'În Delta Dunării și apoi în Marea Neagră! Dunărea începe în Germania și se termină la noi.' },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Europa nu este o țară, ci un continent. Nu este o insulă, ci e lipită de Asia. Cel mai lung fluviu este Volga, nu Dunărea. Iar Marea Caspică, deși se numește mare, este de fapt un lac.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['România este o țară din Europa.', 'Europa este o țară.', 'Dunărea este cel mai lung fluviu al Europei.'], corect: 'România este o țară din Europa.', bine: 'Bravo! Ai ocolit capcanele.', rau: 'Europa este un continent, iar cel mai lung fluviu este Volga. Adevărat: România este o țară din Europa.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ce strâmtoare desparte Europa de Africa?', var: ['Strâmtoarea Gibraltar', 'Munții Ural', 'Canalul Dunăre – Marea Neagră'], corect: 'Strâmtoarea Gibraltar', bine: 'Corect! Între Spania și Africa este Strâmtoarea Gibraltar.', rau: 'Munții Ural despart Europa de Asia. De Africa, în vest, ne desparte Strâmtoarea Gibraltar.' }, s: { obiecte: GIBRALTAR } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre Europa.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Europa: unul dintre cele 7 continente; lipită de Asia (Eurasia).', 'Nord: Oceanul Arctic. Vest: Atlanticul. Sud: Marea Mediterană. Est: Munții Ural.', 'Peninsule: Scandinavă, Iberică, Italică, Balcanică. Insula cea mai mare: Marea Britanie.', 'Munți: Alpii (Mont Blanc), Pirineii, Carpații, Balcanii, Uralii. Câmpia Europei de Est.', 'Volga: cel mai lung fluviu. Dunărea: al doilea, se varsă în Marea Neagră.', 'Climă mai ales temperată; tundră, taiga, păduri de foioase, stepă, vegetație mediteraneană.', 'Peste 40 de țări; limbi latine (ca româna), germanice, slave.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['continent: întindere foarte mare de uscat', 'peninsulă: uscat cu apă din trei părți', 'strâmtoare: culoar îngust de apă între două uscaturi', 'tundră: ținut rece, cu mușchi și licheni', 'taiga: pădure de brazi și molizi, în nord', 'stepă: câmpie cu ierburi, fără păduri'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Europa este unul dintre cele șapte continente; la est e lipită de Asia, iar împreună formează Eurasia.',
    'Limitele: nord – Oceanul Arctic; vest – Oceanul Atlantic; sud – Marea Mediterană; sud-est – Munții Caucaz, Marea Neagră; est – Munții Ural, fluviul Ural, Marea Caspică.',
    'Peninsule: Scandinavă, Iberică, Italică, Balcanică. Cea mai mare insulă: Marea Britanie.',
    'Munți înalți: Alpii (vârful Mont Blanc), Pirineii, Apeninii, Balcanii, Carpații; munți vechi: Uralii. Cea mai întinsă câmpie: Câmpia Europei de Est.',
    'Volga este cel mai lung fluviu; Dunărea, al doilea, izvorăște din Germania și se varsă în Marea Neagră.',
    'Clima este mai ales temperată; de la nord la sud: tundra, taiga, pădurile de foioase, stepa, vegetația mediteraneană.',
    'Limbi: latine (româna, italiana, franceza, spaniola), germanice (germana, engleza), slave (rusa, poloneza, bulgara).',
    'România și Europa au în comun Carpații, Dunărea, Marea Neagră, clima temperată, limba de origine latină și Uniunea Europeană.',
  ],
  cuvinte: [
    { cuvant: 'continent', sens: 'întindere foarte mare de uscat, înconjurată de ape' },
    { cuvant: 'peninsulă', sens: 'uscat înconjurat de apă din trei părți' },
    { cuvant: 'strâmtoare', sens: 'culoar îngust de apă între două uscaturi' },
    { cuvant: 'tundră', sens: 'ținut rece din nord, cu mușchi și licheni' },
    { cuvant: 'taiga', sens: 'pădure de brazi și molizi din nord' },
    { cuvant: 'stepă', sens: 'câmpie acoperită cu ierburi, fără păduri' },
  ],
  intrebari: [
    { q: 'Ce ape și ce munți mărginesc Europa?', r: 'Oceanul Arctic (nord), Oceanul Atlantic (vest), Marea Mediterană (sud), Munții Ural, fluviul Ural și Marea Caspică (est).' },
    { q: 'Care sunt cele mai lungi două fluvii ale Europei?', r: 'Volga și Dunărea.' },
    { q: 'Ce are România în comun cu Europa?', r: 'Carpații, Dunărea, Marea Neagră, clima temperată, limba de origine latină, Uniunea Europeană.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Nord: Oceanul Arctic. Vest: Oceanul Atlantic. Sud: Marea Mediterană. Est: Munții Ural.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce ocean mărginește Europa la nord?', null, 'Oceanul Arctic', ['Oceanul Indian', 'Oceanul Pacific']),
    e('Câte continente are Terra?', null, 7, [3, 12], 'Pe Terra sunt șapte continente.'),
    e('În ce mare se varsă Dunărea?', null, 'Marea Neagră', ['Marea Baltică', 'Marea Nordului'], 'Dunărea se varsă în Marea Neagră, prin Delta Dunării.'),
    e('Ce peninsulă are forma unei cizme?', null, 'Peninsula Italică', ['Peninsula Iberică', 'Peninsula Scandinavă'], 'Italia are forma unei cizme.'),
    // mediu
    e('Ce munți se află în Europa, cu vârful Mont Blanc?', null, 'Alpii', ['Carpații', 'Munții Ural'], 'Mont Blanc este în Munții Alpi.'),
    e('Engleza și germana sunt limbi:', null, 'germanice', ['latine', 'slave'], 'Germana și engleza sunt limbi germanice.'),
    e('Care este cea mai mare insulă a Europei?', null, 'Marea Britanie', ['Sicilia', 'Creta'], 'Marea Britanie este cea mai mare insulă europeană.'),
    e('Din ce țară izvorăște Dunărea?', null, 'din Germania', ['din România', 'din Austria'], 'Dunărea izvorăște din Munții Pădurea Neagră, în Germania.'),
    e('Ce pădure de brazi și molizi se întinde în nordul Europei?', null, 'taiga', ['tundra', 'stepa'], 'Taiga este pădurea de conifere din nord.'),
    e('Cum se numesc Europa și Asia împreună?', null, 'Eurasia', ['Australia', 'Antarctica'], 'Europa și Asia formează Eurasia.'),
    // de gândire
    e('Prin câte capitale trece Dunărea?', null, 4, [2, 10], 'Viena, Bratislava, Budapesta și Belgrad.'),
    e('Care propoziție este adevărată?', null, 'Volga este mai lungă decât Dunărea.', ['Europa este o insulă.', 'Marea Caspică este un ocean.'], 'Europa e lipită de Asia, iar Marea Caspică e un lac.'),
    e('Unde este vara mai caldă și mai uscată?', null, 'în sudul Europei', ['în nordul Europei', 'pe Munții Alpi'], 'Lângă Marea Mediterană, verile sunt calde și uscate.'),
    e('Câmpia de Vest a României este marginea cărei câmpii?', null, 'Câmpia Panonică', ['Câmpia Europei de Est', 'Câmpia Română'], 'Câmpia Panonică se întinde mai ales în Ungaria.'),
  ];
}
