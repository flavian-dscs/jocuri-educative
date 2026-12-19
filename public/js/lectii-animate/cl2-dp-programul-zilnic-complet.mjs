// Dezvoltare personală, clasa a II-a (varianta Completă): Cum folosim timpul? Programul zilnic, pe larg – ce este
// programul zilnic, momentele zilei, o zi are douăzeci și patru de ore, ora scrisă pe ceas după-amiaza, activități
// obligatorii și activități alese, ordinea (întâi ce trebuie, apoi ce ne place), durata unei activități, calculul
// orelor de somn (cam zece ore); exersăm: ordonăm dimineața, ghiozdanul de seara, programul de weekend, programe
// diferite în familii diferite; capcanele (amânarea, „încă cinci minute” la ecrane, programul prea plin, culcatul
// târziu); aplicăm: îmi fac programul pentru mâine și îl potrivesc când apare ceva neprevăzut. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-programul-zilnic-complet', baza: 'cl2-dp-programul-zilnic', titlu: 'Programul meu zilnic', icon: '🗓️', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-programul-zilnic'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const MOMENTE = rand([['mz1', '🌅', 'dimineața'], ['mz2', '☀️', 'la prânz'], ['mz3', '🌤️', 'după-amiaza'], ['mz4', '🌆', 'seara'], ['mz5', '🌙', 'noaptea']], 150, { m: 70 });
const PROGRAM = coloanaCuv([
  ['p1', '7:00  trezirea, igiena, micul dejun'],
  ['p2', '8:00  școala'],
  ['p3', '12:30  masa de prânz și odihna'],
  ['p4', '14:00  tema'],
  ['p5', '15:00  joacă afară'],
  ['p6', '17:00  timp cu familia, treburi în casă'],
  ['p7', '19:00  cina, ghiozdanul, povestea'],
  ['p8', '21:00  somnul'],
], 34, { m: 20, bg: '#e0f2fe' }, 48);
const FEL = [
  et('h1', 'TREBUIE', 160, 40, '#fecaca', 24),
  ...coloanaCuv([['t1', 'școala'], ['t2', 'tema'], ['t3', 'igiena'], ['t4', 'masa'], ['t5', 'somnul']], 105, { m: 22, bg: '#f8fafc' }, 56, 160),
  et('h2', 'ALEG EU', 464, 40, '#bbf7d0', 24),
  ...coloanaCuv([['a1', 'joaca afară'], ['a2', 'desenul'], ['a3', 'sportul preferat'], ['a4', 'o carte']], 105, { m: 22, bg: '#f8fafc' }, 56, 464),
];
// dimineața, întâi amestecată, apoi în ordine (aceleași chei: cartonașele se mută)
const DIM = [['d1', 'mă trezesc'], ['d2', 'mă spăl pe dinți'], ['d3', 'mă îmbrac'], ['d4', 'iau micul dejun'], ['d5', 'plec la școală']];
const AMESTEC = [3, 0, 4, 1, 2];
const dimineata = (ordonat) => DIM.map(([k, w], i) => et(k, w, 312, 60 + (ordonat ? i : AMESTEC.indexOf(i)) * 64, ordonat ? '#bbf7d0' : '#f8fafc', 24));
const PLANUL_MEU = coloanaCuv([
  ['m1', '7:00  ...'],
  ['m2', '8:00  școala'],
  ['m3', '...  tema'],
  ['m4', '...  joacă și timp liber'],
  ['m5', '20:00  ecranele se închid'],
  ['m6', '21:00  somnul'],
], 50, { m: 22, bg: '#fbcfe8' }, 60);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg cum ne împărțim timpul într-o zi și cum ne facem singuri un program.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dimineața mă grăbesc mereu. Iar seara îmi dau seama că n-am avut timp de joacă.' },
  { c: 'B', poza: 'arata', t: 'Te poate ajuta un program. Programul zilnic este lista activităților dintr-o zi, puse în ordine, cu ora la care începe fiecare. Ne arată ce facem și când.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 130, m: 110 }, { ...et('def', 'Programul zilnic: ce fac și când', 312, 300, '#bbf7d0', 26), lumina: true }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ziua are mai multe momente: dimineața, la prânz, după-amiaza, seara și noaptea. Fiecare moment are activitățile lui.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'O zi întreagă are douăzeci și patru de ore. Pare mult, dar aproape jumătate din ele le dormim. De aceea merită să folosim bine orele în care suntem treji.', s: { obiecte: [...MOMENTE.map((o) => ({ ...o, y: 90, m: 56 })), { ...et('zi', 'o zi = 24 de ore', 312, 270, '#fde68a', 32), lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Uite programul Ioanei într-o zi de școală. Fiecare rând începe cu ora. După-amiaza, ceasul scrie numere mai mari: ora paisprezece este ora două după-amiaza.', s: { obiecte: PROGRAM } },
  { c: 'B', poza: 'arata', t: 'Unele activități sunt obligatorii, adică trebuie făcute: școala, tema, igiena, masa și somnul. Pe altele le alegem noi: joaca, desenul, sportul preferat sau o carte.', s: { obiecte: FEL } },
  { c: 'B', q: { text: 'Care activitate este obligatorie?', var: ['tema', 'desenul de plăcere', 'jocul cu mingea'], corect: 'tema', bine: 'Corect! Tema trebuie făcută. Desenul și jocul cu mingea le alegem noi, după ce ne place.', rau: 'Desenul de plăcere și jocul cu mingea le alegem noi. Tema este obligatorie: trebuie făcută.' } },
  { c: 'B', poza: 'arata', t: 'Contează și ordinea. Întâi facem ce trebuie, apoi ce ne place. Ioana face tema și abia după aceea iese la joacă. Așa se joacă liniștită, fără tema în gând.', s: { obiecte: cu(PROGRAM, ['p4', 'p5'], { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Tema începe la 14:00 și se termină la 15:00. Cât durează?', rostit: 'Tema începe la ora două după-amiaza și se termină la ora trei. Cât durează?', var: ['o oră', 'două ore', 'o jumătate de oră'], corect: 'o oră', bine: 'Bravo! De la ora două la ora trei trece o oră. Când știm cât durează o activitate, știm cât loc îi facem în program.', rau: 'De la ora două la ora trei, limba mică a ceasului merge de la o cifră la următoarea. A trecut o oră.' }, s: { obiecte: cu(PROGRAM, 'p4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Acum somnul. Ioana se culcă la ora nouă seara și se trezește la ora șapte dimineața. Numărăm orele în două bucăți: până la miezul nopții și după miezul nopții.', s: { obiecte: [{ k: 'luna', e: '🌙', l: '21:00 mă culc', x: 160, y: 90, m: 80 }, { k: 'soare', e: '🌅', l: '7:00 mă trezesc', x: 464, y: 90, m: 80 }], creta: ['de la 21:00 la miezul nopții: 3 ore', 'de la miezul nopții la 7:00: 7 ore'], cretaY: 210 } },
  { c: 'B', q: { text: '3 + 7 = ?', rostit: 'Trei ore plus șapte ore. Câte ore doarme Ioana?', var: [10, 9, 4], corect: 10, bine: 'Corect! Trei plus șapte egal zece. Ioana doarme zece ore, cam cât îi trebuie unui copil de vârsta ei.', rau: 'Adunăm cele două bucăți: trei ore până la miezul nopții și șapte după. Trei plus șapte egal zece ore.' } },
  { c: 'B', poza: 'arata', t: 'Un școlar mic are nevoie de cam zece ore de somn. Din cele douăzeci și patru de ore ale zilei mai rămân paisprezece, pentru școală, joacă și familie.', s: { obiecte: [{ k: 'luna', e: '🌙🌙🌙🌙🌙 🌙🌙🌙🌙🌙', l: 'cam 10 ore de somn', x: 312, y: 100, m: 46 }], creta: ['24 − 10 = 14 ore pentru restul zilei'], cretaY: 230 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Ioana și-a scris activitățile de dimineață, dar s-au amestecat. Pune-le în ordine, de la prima la ultima.', s: { obiecte: dimineata(false), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Mă trezesc, mă spăl pe dinți, mă îmbrac, iau micul dejun și plec la școală.', s: { obiecte: dimineata(true) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Unii copii se îmbracă după micul dejun, și e bine și așa. Important e ca plecarea să fie la sfârșit și să ajungi la timp.' },
  { c: 'B', q: { text: 'Ce faci seara, ca dimineața să nu te grăbești?', var: ['pregătesc ghiozdanul', 'mă uit la desene', 'mă culc târziu'], corect: 'pregătesc ghiozdanul', bine: 'Exact! Ghiozdanul și hainele pregătite de seara îți scurtează dimineața. Nu mai cauți nimic în grabă.', rau: 'Seara ne pregătim ghiozdanul și hainele pentru a doua zi. Așa dimineața nu ne mai grăbim.' } },
  { c: 'B', poza: 'arata', t: 'Sâmbăta și duminica programul arată altfel. Nu mergem la școală, așa că avem mai mult timp de joacă, de plimbări și de ajutat în casă. Dar ne culcăm tot la timp.', s: { obiecte: rand([['w1', '🚲', 'plimbare'], ['w2', '🧹', 'ajut în casă'], ['w3', '🎲', 'joc în familie'], ['w4', '😴', 'somn la timp']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Programul fiecărui copil arată puțin altfel. Unii stau după ore la programul prelungit, alții merg la bunici sau la un antrenament. Toate sunt bune, dacă au loc de învățat, de joacă și de somn.', s: { obiecte: rand([['f1', '🏫', 'program prelungit'], ['f2', '🏡', 'la bunici'], ['f3', '⚽', 'antrenament']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Duminică nu ai școală. Ce păstrezi în program?', var: ['ora de culcare', 'tema la miezul nopții', 'ecranele toată ziua'], corect: 'ora de culcare', bine: 'Bravo! Dacă ne culcăm la aceeași oră și în weekend, luni dimineață ne trezim ușor.', rau: 'Chiar și în weekend păstrăm ora de culcare. Așa corpul se obișnuiește și ne trezim ușor luni.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: amânarea. Spunem: fac tema mai târziu. Apoi vine seara, suntem obosiți și tema iese greu. Ce e de făcut, facem la ora din program.', s: { obiecte: [{ k: 'cap1', e: '⏳', l: 'las pe mai târziu', x: 312, y: 130, m: 110 }, et('r', 'Fac acum ce e în program.', 312, 300, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încă cinci minute la tabletă. Cinci minute devin ușor o oră întreagă. Ne ajută un cronometru: când sună, închidem ecranul. Și îl închidem cu o oră înainte de somn.', s: { obiecte: [{ k: 'tel', e: '📱', l: 'încă puțin?', x: 200, y: 140, m: 100 }, { k: 'cron', e: '⏱️', l: 'cronometrul sună', x: 424, y: 140, m: 100 }, et('r', 'Ecranele se închid cu o oră înainte de somn.', 312, 310, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Cronometrul a sunat, dar jocul e la mijloc. Ce faci?', var: ['închid tableta', 'mai joc o oră', 'ascund tableta'], corect: 'închid tableta', bine: 'Bravo! Poți salva jocul și îl continui mâine. Așa rămâne timp pentru joacă afară și pentru somn.', rau: 'Când sună cronometrul, închidem tableta, chiar dacă jocul nu s-a terminat. Îl putem continua altă dată.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un program prea plin. Dacă punem activitate după activitate, fără pauză și fără timp liber, obosim repede. Un program bun are și timp de odihnă.', s: { obiecte: [{ k: 'plin', e: '📋', l: 'prea multe activități', x: 200, y: 140, m: 100 }, { k: 'pauza', e: '🛋️', l: 'și timp liber', x: 424, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: ne culcăm la ora unsprezece seara, dar ne trezim tot la ora șapte. Numărăm iar în două bucăți: până la miezul nopții și după.', s: { obiecte: [{ k: 'luna', e: '🌙', l: '23:00 mă culc', x: 160, y: 90, m: 80 }, { k: 'soare', e: '🌅', l: '7:00 mă trezesc', x: 464, y: 90, m: 80 }], creta: ['de la 23:00 la miezul nopții: o oră', 'de la miezul nopții la 7:00: 7 ore'], cretaY: 210 } },
  { c: 'B', q: { text: '1 + 7 = ?', rostit: 'O oră plus șapte ore. Câte ore de somn sunt?', var: [8, 10, 6], corect: 8, bine: 'Corect! Doar opt ore, cu două mai puțin decât zece. A doua zi oboseala se simte la școală. De aceea păstrăm ora de culcare.', rau: 'O oră până la miezul nopții și șapte după: unu plus șapte egal opt. Sunt doar opt ore, prea puțin pentru un școlar mic.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Îți faci programul pentru mâine, o zi de școală. Scrii ora și activitatea, în ordine. Nu uita: întâi ce trebuie, apoi ce îți place.', s: { obiecte: PLANUL_MEU, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mă trezesc la șapte și merg la școală. După masă fac tema o oră, apoi ies cu bicicleta. Seara citim o poveste și la nouă mă culc!', s: { obiecte: cu(PLANUL_MEU, ['m3', 'm4', 'm6'], { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'Un program se poate schimba. Dacă vine bunica în vizită sau dacă te îmbolnăvești, îl potrivești. Programul te ajută, nu te pedepsește. Seara te poți uita peste el: ce a mers bine azi?', s: { obiecte: [{ k: 'schimb', e: '🔄', l: 'îl potrivesc când e nevoie', x: 200, y: 150, m: 100 }, { k: 'bine', e: '👍', l: 'ce a mers bine?', x: 424, y: 150, m: 100 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: un program bun are loc de învățat, de joacă, de familie și de odihnă.', s: { obiecte: [], card: { titlu: '⭐ Programul meu zilnic', randuri: ['Programul: ce fac și când, în ordine.', 'Întâi ce trebuie, apoi ce îmi place.', 'Dorm cam zece ore în fiecare noapte.', 'Închid ecranele cu o oră înainte de somn.', 'Am timp și de joacă, și de familie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Programul zilnic arată ce facem și când. Întâi ce trebuie, apoi ce ne place, iar noaptea dormim cam zece ore.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne arată programul zilnic?', null, 'ce facem și când', ['ce vreme e', 'cine câștigă']),
    b('Câte ore are o zi întreagă?', null, 24, [12, 10], 'O zi întreagă, cu tot cu noaptea, are douăzeci și patru de ore.'),
    b('Care activitate o alegem noi?', null, 'jocul cu mingea', ['școala', 'somnul'], 'Școala, tema, igiena, masa și somnul sunt obligatorii. Joaca o alegem noi.'),
    // mediu
    e('Mă culc la 21:00 și mă trezesc la 7:00. Câte ore dorm?', 'Mă culc la ora nouă seara și mă trezesc la ora șapte dimineața. Câte ore dorm?', 10, [8, 14], 'Numărăm în două bucăți: trei ore până la miezul nopții și șapte după. Trei plus șapte egal zece.'),
    e('Joaca începe la 16:00 și se termină la 17:00. Cât durează?', 'Joaca începe la ora patru după-amiaza și se termină la ora cinci. Cât durează?', 'o oră', ['două ore', 'zece minute'], 'De la ora patru la ora cinci trece o oră.'),
    e('Ce facem întâi?', null, 'ce trebuie', ['ce ne place', 'nimic'], 'Întâi facem ce trebuie, de exemplu tema. Apoi ne jucăm liniștiți.'),
    // de gândire
    e('O zi are 24 de ore. Dorm 10 ore. Câte ore rămân?', 'O zi are douăzeci și patru de ore. Dacă dorm zece ore, câte ore rămân pentru restul zilei?', 14, [12, 34], 'Scădem: douăzeci și patru minus zece egal paisprezece.'),
    e('Mereu vrei încă cinci minute la tabletă. Ce te ajută?', null, 'un cronometru', ['încă o oră', 'tableta în pat'], 'Un cronometru ne amintește când se termină timpul la ecran. Când sună, închidem tableta.'),
  ];
}
