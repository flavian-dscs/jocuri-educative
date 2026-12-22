// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Lander și rover – ce sunt, cum aterizează
// (scut, parașută, motoare-rachetă, baloane), părțile unui rover, conducerea de la distanță; macheta unui rover și jocul comenzilor. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-lander-rover', titlu: 'Lander și rover: cum explorăm alte lumi', icon: '🤖', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-lander-rover'] };
export const CAPITOLE = ['Pornim', 'Landerul', 'Aterizarea', 'Roverul', 'Construim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const DOI = [{ k: 'lander', e: '🛸', l: 'landerul: stă pe loc', x: 180, y: 160, m: 120 }, { k: 'rover', e: '🚙', l: 'roverul: se deplasează', x: 444, y: 160, m: 120 }];
const ATERIZARE = [
  et('a1', '🛡️ scutul: apără de căldură', 312, 60, '#fecdd3', 22),
  et('a2', '🪂 parașuta: frânează', 312, 130, '#bfdbfe', 22),
  et('a3', '🔥 motoarele-rachetă: încetinesc', 312, 200, '#fde68a', 22),
  et('a4', '🎈 baloanele: amortizează', 312, 270, '#bbf7d0', 22),
];
const ROVER = [
  { k: 'rover', e: '🚙', x: 312, y: 180, m: 150 },
  et('r1', '📷 camerele: ochii', 120, 60, '#bfdbfe', 20), et('r2', '🦾 brațul robotic', 504, 60, '#bfdbfe', 20),
  et('r3', '🛞 roțile puternice', 120, 300, '#fde68a', 20), et('r4', '📡 antena', 504, 300, '#fde68a', 20),
  et('r5', '🔋 energie', 312, 330, '#bbf7d0', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Oamenii n-au ajuns încă pe Marte. Dar acolo lucrează de ani buni roboți exploratori. Azi aflăm cum ajung ei acolo și cum lucrează.' },
  { c: 'C', poza: 'gandeste', t: 'Roboți pe Marte? Cum arată și ce fac acolo?', s: { obiecte: [{ k: 'marte', e: '🔴', l: 'Marte', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Sunt două feluri de roboți exploratori. Landerul aterizează și rămâne pe loc. Roverul este un vehicul cu roți, care se plimbă pe suprafață.', s: { obiecte: DOI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Landerul este ca un laborator așezat pe picioare. Are aparate care măsoară vremea, ascultă cutremurele sau sapă în sol. Unele landere au dus cu ele un rover și l-au lăsat apoi să plece la drum.', s: { obiecte: cu(DOI, 'lander', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Landere au coborât pe Lună, pe Marte, pe Venus și chiar pe o cometă. Pe Venus au rezistat doar puțin timp, din cauza căldurii și a apăsării uriașe a aerului de acolo.', s: { obiecte: rand([['luna', '🌕', 'Luna'], ['marte', '🔴', 'Marte'], ['venus', '🟡', 'Venus'], ['cometa', '☄️', 'o cometă']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Care este diferența dintre lander și rover?', var: ['landerul stă pe loc, roverul se deplasează', 'landerul înoată, roverul zboară', 'nu e nicio diferență'], corect: 'landerul stă pe loc, roverul se deplasează', bine: 'Bravo! Landerul rămâne unde a aterizat, iar roverul pleacă pe roți să exploreze.', rau: 'Landerul aterizează și rămâne pe loc. Roverul are roți și se deplasează.' }, s: { obiecte: DOI } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar cum aterizează fără să se strice?' },
  { c: 'B', poza: 'arata', t: 'Aterizarea este partea cea mai grea! Pe Marte, nava intră în atmosfera planetei, adică în stratul ei de aer, cu un scut care o apără de căldură. Apoi se deschide o parașută uriașă, care o frânează.', s: { obiecte: ATERIZARE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'La final, motoare-rachetă îndreptate în jos o încetinesc și mai mult. Unii roboți au aterizat înveliți în baloane mari, umflate, care au sărit pe sol ca o minge, până s-au oprit.', s: { obiecte: ATERIZARE } },
  { c: 'B', poza: 'arata', t: 'Pe Lună nu este aer, deci parașuta nu ajută. Acolo, landerele coboară doar cu ajutorul motoarelor-rachetă.', s: { obiecte: cu(ATERIZARE, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu folosim parașuta la aterizarea pe Lună?', var: ['pe Lună nu este aer', 'Luna e prea mică', 'parașuta e prea grea'], corect: 'pe Lună nu este aer', bine: 'Corect! Parașuta are nevoie de aer ca să frâneze.', rau: 'Parașuta frânează doar în aer. Pe Lună nu este aer, așa că folosim motoare-rachetă.' } },
  { c: 'B', poza: 'arata', t: 'Experiment cu un adult: fă o capsulă dintr-un pahar de hârtie și pune în ea un ou fiert, învelit în hârtie. Leagă de pahar o parașută dintr-o pungă și lasă-l să cadă din mâna adultului. Coaja oului a rămas întreagă?', s: { obiecte: [{ k: 'para', e: '🪂', x: 312, y: 80, m: 90 }, { k: 'ou', e: '🥚', l: 'capsula cu oul', x: 312, y: 250, m: 80 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Roverul are câteva părți importante. Roțile puternice trec peste pietre și nisip. Camerele sunt ochii lui. Brațul robotic apucă, perie și găurește rocile.', s: { obiecte: ROVER.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'Antena trimite spre Pământ fotografii și rezultate. Energia vine de la panouri solare sau de la o baterie specială, care ține mulți ani.', s: { obiecte: ROVER } },
  { c: 'B', poza: 'arata', t: 'Pe Marte au lucrat mai mulți roveri. Ei au găsit urme că demult, pe Marte, a curs apă. Un rover a dus cu el chiar și un mic elicopter, primul care a zburat pe o altă planetă.', s: { obiecte: [{ k: 'rover', e: '🚙', x: 200, y: 200, m: 120 }, { k: 'elicopter', e: '🚁', l: 'micul elicopter', x: 440, y: 100, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cineva de pe Pământ îl conduce cu o telecomandă?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Marte este atât de departe, încât un semnal de la Pământ ajunge acolo abia după câteva minute. De aceea roverul primește un plan pentru toată ziua, merge încet și ocolește singur obstacolele.', s: { obiecte: [{ k: 'pam', e: '🌍', l: 'Pământul', x: 90, y: 160, m: 90 }, { k: 'semnal', w: '〰〰〰 câteva minute 〰〰〰', x: 312, y: 160, m: 20, c: '#fef08a' }, { k: 'marte', e: '🔴', l: 'Marte', x: 540, y: 160, m: 70 }] } },
  { c: 'B', q: { text: 'Care parte a roverului îi ține loc de ochi?', var: ['camerele', 'roțile', 'antena'], corect: 'camerele', bine: 'Bravo! Camerele fotografiază tot ce vede roverul.', rau: 'Roțile îl duc, antena trimite semnale. Ochii roverului sunt camerele.' }, s: { obiecte: cu(ROVER, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce merge roverul încet și ocolește singur obstacolele?', var: ['semnalele de la Pământ ajung cu întârziere', 'nu are roți', 'vrea să se odihnească'], corect: 'semnalele de la Pământ ajung cu întârziere', bine: 'Corect! Până ajunge o comandă, trec câteva minute, așa că roverul trebuie să fie atent singur.', rau: 'Roverul are roți. Problema este distanța: comenzile de pe Pământ ajung după câteva minute.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum construim! Pentru un rover, folosește o cutie de carton, patru capace de la sticle drept roți și două bețe pentru osii. Un adult te ajută să faci găurile. Lipește o cameră desenată și un panou solar din carton.', s: { obiecte: rand([['cutie', '📦', 'cutie'], ['capace', '⚪', 'capace: roți'], ['bete', '🥢', 'bețe: osii'], ['panou', '🟦', 'panou solar']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Apoi jucați-vă de-a centrul de control. Un coleg scrie comenzi pe un bilet, de exemplu: „doi pași înainte, întoarce-te la dreapta”. Roverul, adică alt coleg, le execută întocmai, fără alte ajutoare.', s: { obiecte: [et('b1', '📝 2 pași înainte', 312, 90, '#fef9c3', 24), et('b2', '↪️ întoarce-te la dreapta', 312, 170, '#fef9c3', 24), et('b3', '📝 3 pași înainte', 312, 250, '#fef9c3', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Am ajuns la cutia cu creioane fără nicio greșeală!' },
  { c: 'B', q: { text: 'Ce poate folosi un rover pentru energie?', var: ['panouri solare', 'pedale', 'lumânări'], corect: 'panouri solare', bine: 'Perfect! Panourile solare transformă lumina Soarelui în energie.', rau: 'Nimeni nu pedalează pe Marte. Roverul folosește panouri solare sau o baterie specială.' }, s: { obiecte: cu(ROVER, 'r5', { lumina: true }) } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum explorăm alte lumi!', s: { obiecte: [], card: { titlu: '⭐ Lander și rover', randuri: ['Landerul aterizează și rămâne pe loc.', 'Roverul are roți și explorează suprafața.', 'Aterizarea: scut, parașută, motoare-rachetă sau baloane.', 'Roverul are camere, braț robotic, antenă și o sursă de energie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Landerul aterizează și rămâne pe loc. Roverul are roți și explorează. Amândoi ne trimit informații de pe alte lumi.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un robot cu roți care explorează suprafața unei planete este...', 'un rover', ['un lander', 'un satelit']),
    e('Un robot care aterizează și rămâne pe loc este...', 'un lander', ['un rover', 'o rachetă']),
    e('Ce apără nava de căldură când intră în aerul lui Marte?', 'scutul', ['parașuta', 'antena']),
    e('Ce frânează nava în aerul lui Marte?', 'parașuta', ['camera', 'brațul robotic']),
    e('Pe Lună, landerele coboară doar cu...', 'motoare-rachetă', ['parașute', 'aripi'], 'Pe Lună nu este aer, așa că parașuta nu ajută.'),
    e('Ce face brațul robotic al roverului?', 'apucă și găurește rocile', ['cântă', 'gătește']),
    e('Ce trimite antena roverului spre Pământ?', 'fotografii și rezultate', ['roci', 'apă']),
    e('Ce a dus cu el un rover pe Marte?', 'un mic elicopter', ['un avion mare', 'o barcă']),
    e('Un semnal de la Pământ ajunge pe Marte după...', 'câteva minute', ['o clipă', 'un an'], 'Marte este foarte departe, așa că semnalele ajung după câteva minute.'),
    e('Ce au găsit roverii pe Marte?', 'urme că demult a curs apă', ['păduri', 'orașe']),
  ];
}
