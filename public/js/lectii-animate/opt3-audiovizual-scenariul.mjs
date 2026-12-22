// Opțional „Educație audiovizuală”, clasa a III-a: Construcția audiovizuală ficțională: scenariul, storyboard-ul
// și mizanscena; scriem un scenariu pe o temă dată pentru un scurtmetraj și îl desenăm. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-scenariul', titlu: 'De la idee la film: scenariul și storyboard-ul', icon: '📝', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-scenariul'] };
export const CAPITOLE = ['Pornim', 'Scenariul', 'Storyboard-ul', 'Mizanscena', 'Scriem noi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DRUM = rand([['idee', '💡', 'ideea'], ['scen', '📝', 'scenariul'], ['sb', '🖼️', 'storyboard'], ['film', '🎥', 'filmarea'], ['mont', '✂️', 'montajul']], 150, { m: 70 });
const ECHIPA = rand([['scenarist', '✍️', 'scenaristul'], ['regizor', '🎬', 'regizorul'], ['actori', '🎭', 'actorii'], ['operator', '🎥', 'operatorul']], 150, { m: 80 });
const SCENA = [et('titlu', 'SCENA 1. PARCUL. ZIUA.', 312, 90, '#ffffff', 28), et('act', 'Ioana se joacă și uită ghiozdanul pe bancă.', 312, 190, '#ffffff', 22), et('rep', 'IOANA: Ura, e pauză!', 312, 270, '#ffffff', 22)];
const STORY = [
  { k: 'q1', w: '🧒🎒', box: true, bg: '#ffffff', l: 'cadrul 1: Ioana și ghiozdanul', x: 120, y: 150, m: 54 },
  { k: 'q2', w: '🏃➡️', box: true, bg: '#ffffff', l: 'cadrul 2: pleacă', x: 312, y: 150, m: 54 },
  { k: 'q3', w: '🎒❗', box: true, bg: '#ffffff', l: 'cadrul 3: ghiozdanul uitat', x: 504, y: 150, m: 54 },
];
const MIZ = [
  { k: 'ioana', e: '🧒', x: 120, y: 170, m: 90 },
  { k: 'sag', e: '➡️', x: 230, y: 170, m: 60 },
  { k: 'banca', e: '🪑', l: 'banca', x: 340, y: 190, m: 80 },
  { k: 'gh', e: '🎒', l: 'ghiozdanul roșu', x: 340, y: 90, m: 60 },
  { k: 'iese', e: '➡️', l: 'iese din cadru', x: 510, y: 170, m: 60 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Orice film începe cu o idee. Azi învățăm cum ajunge o idee să devină film.', s: { obiecte: [{ k: 'idee', e: '💡', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am multe idei! Dar cum le pun într-un film?' },
  { c: 'B', poza: 'arata', t: 'Pas cu pas. Drumul este acesta: ideea, scenariul, storyboard-ul, filmarea și montajul, când se aleg și se lipesc bucățile filmate.', s: { obiecte: DRUM } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Scenariul este textul filmului. În el scrie ce se întâmplă în fiecare scenă: unde, când, ce personaje apar, ce fac și ce spun.', s: { obiecte: cu(DRUM, 'scen', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Persoana care scrie scenariul se numește scenarist. Regizorul conduce filmarea, actorii joacă rolurile, iar operatorul filmează cu camera.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Fiecare scenă începe cu locul și timpul. Iată începutul unui scurtmetraj despre Ioana: Scena unu. Parcul. Ziua. Apoi scriem ce fac personajele și ce spun.', s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Ce este scenariul?', var: ['textul filmului, scenă cu scenă', 'afișul filmului', 'muzica filmului'], corect: 'textul filmului, scenă cu scenă', bine: 'Corect! Scenariul spune ce se întâmplă în fiecare scenă.', rau: 'Afișul și muzica vin mai târziu. Scenariul este textul filmului, scenă cu scenă.' }, s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Cine scrie scenariul?', var: ['scenaristul', 'operatorul', 'spectatorul'], corect: 'scenaristul', bine: 'Bravo! Scenaristul scrie, regizorul conduce, operatorul filmează.', rau: 'Operatorul filmează cu camera. Scenariul îl scrie scenaristul.' }, s: { obiecte: ECHIPA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Storyboard-ul este scenariul desenat. Arată ca o bandă desenată: fiecare pătrățel arată un cadru, adică ce va vedea camera.', s: { obiecte: STORY } },
  { c: 'B', poza: 'arata', t: 'Nu trebuie să fie desene frumoase! Ajung niște omuleți simpli, săgeți pentru mișcare și câteva cuvinte dedesubt.', s: { obiecte: cu(STORY, ['q1', 'q2', 'q3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În storyboard alegi și cât de aproape stă camera: departe, ca să se vadă tot parcul, sau foarte aproape, ca să se vadă fața Ioanei când își amintește de ghiozdan.', s: { obiecte: [{ k: 'dep', e: '🏞️', l: 'de departe: tot parcul', x: 190, y: 150, m: 100 }, { k: 'aproape', e: '😮', l: 'de aproape: fața', x: 434, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce este storyboard-ul?', var: ['scenariul desenat, cadru cu cadru', 'un fel de cameră', 'o melodie'], corect: 'scenariul desenat, cadru cu cadru', bine: 'Perfect! Storyboard-ul arată, desenat, ce va vedea camera.', rau: 'Storyboard-ul nu este un aparat. Este scenariul desenat, ca o bandă desenată.' }, s: { obiecte: STORY } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mizanscena înseamnă punerea în scenă: unde stau actorii, cum se mișcă, ce decor și ce lumină are scena.', s: { obiecte: MIZ } },
  { c: 'B', poza: 'arata', t: 'De exemplu: Ioana intră din stânga, se oprește lângă bancă, apoi pleacă spre dreapta, fără ghiozdan. Ghiozdanul roșu rămâne la vedere, ca spectatorul să-l observe.', s: { obiecte: cu(MIZ, 'gh', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci regizorul hotărăște și unde stă ghiozdanul?' },
  { c: 'B', poza: 'arata', t: 'Da! Fiecare obiect și fiecare pas sunt gândite ca să ajute povestea.', s: { obiecte: MIZ } },
  { c: 'B', q: { text: 'Ce înseamnă mizanscena?', var: ['cum sunt așezați actorii și cum se mișcă în decor', 'titlul filmului', 'biletul de cinema'], corect: 'cum sunt așezați actorii și cum se mișcă în decor', bine: 'Bravo! Mizanscena este punerea în scenă.', rau: 'Mizanscena înseamnă punerea în scenă: actorii, mișcările, decorul și lumina.' }, s: { obiecte: MIZ } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Tema este: un lucru pierdut și găsit. Gândește-te la trei scene: începutul, problema și finalul.', s: { obiecte: coloanaCuv([['t1', '1. începutul'], ['t2', '2. problema'], ['t3', '3. finalul']], 90, { m: 28, bg: '#bfdbfe' }, 85) } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare scenă, scrie locul, timpul, personajele și ce fac. Apoi desenează storyboard-ul: câte un pătrățel pentru fiecare scenă.', s: { obiecte: rand([['s1', '📝', 'scriu'], ['s2', '✏️', 'desenez'], ['s3', '🖼️', 'storyboard']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Scena unu: un coleg găsește ghiozdanul. Scena doi: caută a cui este. Scena trei: i-l dă Ioanei, iar ea îi mulțumește!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Ai deja un scurtmetraj. Iar dacă un adult te ajută, puteți filma scenele cu telefonul, acasă sau în curte, doar cu oameni care sunt de acord să apară în film.' },
  { c: 'B', q: { text: 'Ce mesaj are povestea cu ghiozdanul găsit și dat înapoi?', var: ['cinstea și ajutorul', 'să păstrezi ce găsești', 'să nu ai grijă de lucruri'], corect: 'cinstea și ajutorul', bine: 'Corect! Colegul a fost cinstit și a ajutat-o pe Ioana.', rau: 'Colegul a dat ghiozdanul înapoi. Mesajul este despre cinste și ajutor.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul de la idee la film.', s: { obiecte: [], card: { titlu: '⭐ De la idee la film', randuri: ['💡 Totul începe cu o idee', '📝 Scenariul: textul filmului, scenă cu scenă', '🖼️ Storyboard-ul: scenariul desenat, cadru cu cadru', '🎬 Mizanscena: unde stau și cum se mișcă actorii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Idee, scenariu, storyboard, filmare, montaj. Mizanscena este punerea în scenă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Primul pas spre un film este...', 'ideea', ['montajul', 'afișul']),
    e('Textul filmului, scenă cu scenă, se numește...', 'scenariu', ['storyboard', 'coloană sonoră']),
    e('Scenariul desenat se numește...', 'storyboard', ['scenografie', 'peliculă']),
    e('Cine filmează cu camera?', 'operatorul', ['scenaristul', 'spectatorul']),
    e('Cine conduce filmarea?', 'regizorul', ['vânzătorul de bilete', 'spectatorul']),
    e('La începutul unei scene scriem...', 'locul și timpul', ['prețul biletului', 'numele cinematografului']),
    e('Mizanscena înseamnă...', 'punerea în scenă', ['muzica de final', 'biletul de cinema']),
    e('Un pătrățel din storyboard arată...', 'un cadru', ['tot filmul', 'un cântec']),
    e('Pe cine filmăm într-un scurtmetraj făcut acasă?', 'doar pe cei care sunt de acord', ['pe oricine, pe ascuns', 'pe trecători, fără să-i întrebăm'], 'Filmăm doar oameni care sunt de acord.'),
  ];
}
