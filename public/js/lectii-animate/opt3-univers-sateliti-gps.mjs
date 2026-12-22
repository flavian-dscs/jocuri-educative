// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Sateliții artificiali – ce sunt, misiunea și rolul lor
// (meteo, comunicații, observarea Pământului, navigație), cum se construiesc, cum funcționează GPS-ul; macheta unui satelit. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-sateliti-gps', titlu: 'Sateliții artificiali: misiune, rol, comunicații și GPS', icon: '🛰️', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-sateliti-gps'] };
export const CAPITOLE = ['Pornim', 'Ce sunt sateliții', 'Misiunile lor', 'Cum se construiesc', 'GPS-ul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const ORBITA = [{ k: 'pam', e: '🌍', x: 312, y: 180, m: 140 }, { k: 'orb', w: '◯', x: 312, y: 180, m: 320, c: '#e2e8f0' }, { k: 'luna', e: '🌕', l: 'satelit natural', x: 540, y: 80, m: 50 }, { k: 'sat', e: '🛰️', l: 'satelit artificial', x: 160, y: 70, m: 56 }];
const MISIUNI = [
  { k: 'meteo', e: '🌦️', l: 'meteo', x: 90, y: 160, m: 80 },
  { k: 'com', e: '📡', l: 'comunicații', x: 215, y: 160, m: 80 },
  { k: 'obs', e: '🌲', l: 'observarea Pământului', x: 340, y: 160, m: 80 },
  { k: 'tel', e: '🔭', l: 'telescoape', x: 455, y: 160, m: 80 },
  { k: 'nav', e: '🧭', l: 'navigație', x: 555, y: 160, m: 80 },
];
const PARTI = [
  { k: 'sat', e: '🛰️', x: 312, y: 170, m: 150 },
  et('p1', '🔋 panouri solare: energie', 130, 60, '#bbf7d0', 20), et('p2', '📡 antene: semnale', 494, 60, '#bfdbfe', 20),
  et('p3', '📷 aparate de lucru', 130, 290, '#fde68a', 20), et('p4', '🔥 motoare mici', 494, 290, '#fecdd3', 20),
];
const GPS = [
  { k: 'g1', e: '🛰️', x: 90, y: 60, m: 56 }, { k: 'g2', e: '🛰️', x: 250, y: 40, m: 56 }, { k: 'g3', e: '🛰️', x: 400, y: 40, m: 56 }, { k: 'g4', e: '🛰️', x: 550, y: 60, m: 56 },
  { k: 'semn', w: '↘  ↓  ↓  ↙', x: 312, y: 150, m: 40, c: '#fef08a' },
  { k: 'tel', e: '📱', l: 'receptorul află locul', x: 312, y: 270, m: 90 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Deasupra noastră, sus în spațiu, se învârt mii de roboți care ne ajută în fiecare zi. Sunt sateliții artificiali!' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu un satelit: Luna! Dar ce este un satelit artificial?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate! Un satelit este un corp care se învârte în jurul unei planete. Luna este satelitul natural al Pământului. Sateliții artificiali sunt construiți de oameni și duși în spațiu cu rachete.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Primul satelit artificial a fost lansat în anul o mie nouă sute cincizeci și șapte. Era o sferă de metal, cam cât o minge mare de plajă, cu patru antene lungi. Trimitea spre Pământ un semnal radio: bip, bip, bip.', s: { obiecte: [{ k: 'sat1', e: '🛰️', l: 'primul satelit', x: 312, y: 170, m: 130 }], creta: ['1957: primul satelit artificial'], cretaY: 16 } },
  { c: 'B', poza: 'arata', t: 'Sateliții se învârt pe orbite, la înălțimi diferite. Unii trec repede pe deasupra noastră. Alții, foarte sus, se rotesc odată cu Pământul și par să stea mereu deasupra aceluiași loc.', s: { obiecte: ORBITA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sateliții vechi, care nu mai funcționează, devin deșeuri spațiale. De aceea, inginerii plănuiesc ca sateliții noi să fie coborâți la sfârșitul misiunii și să ardă în aer, sus, departe de oameni.' },
  { c: 'B', q: { text: 'Care este satelitul natural al Pământului?', var: ['Luna', 'Soarele', 'Marte'], corect: 'Luna', bine: 'Corect! Luna este satelitul natural, iar sateliții construiți de oameni sunt artificiali.', rau: 'Soarele este o stea, iar Marte este o planetă. Satelitul natural al Pământului este Luna.' }, s: { obiecte: ORBITA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare satelit are o misiune. Sateliții meteo fotografiază norii și ajută la prognoza vremii. Sateliții de comunicații transmit emisiunile de televiziune, convorbirile telefonice și internetul.', s: { obiecte: cu(MISIUNI, ['meteo', 'com'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci și prognoza meteo de la televizor folosește imagini de la sateliți!' },
  { c: 'B', poza: 'arata', t: 'Exact! Alți sateliți privesc Pământul: urmăresc pădurile, ghețarii, recoltele și incendiile. Unii sunt telescoape care privesc spre stele. Iar sateliții de navigație ne arată drumul.', s: { obiecte: cu(MISIUNI, ['obs', 'tel', 'nav'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care satelit ne ajută să aflăm cum va fi vremea?', var: ['satelitul meteo', 'satelitul de navigație', 'Luna'], corect: 'satelitul meteo', bine: 'Bravo! Sateliții meteo urmăresc norii de sus.', rau: 'Satelitul de navigație ne arată drumul. Vremea o urmărește satelitul meteo.' }, s: { obiecte: MISIUNI } },
  { c: 'B', q: { text: 'La ce folosesc sateliții de comunicații?', var: ['transmit telefonul, televiziunea și internetul', 'udă plantele', 'aduc ploaia'], corect: 'transmit telefonul, televiziunea și internetul', bine: 'Corect! Ei duc semnalele dintr-o parte a lumii în alta.', rau: 'Sateliții nu udă și nu aduc ploaia. Sateliții de comunicații transmit semnale de telefon, televiziune și internet.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un satelit are câteva părți importante. Panourile solare transformă lumina Soarelui în energie. Antenele trimit și primesc semnale. Aparatele de lucru, precum camerele, își fac treaba. Iar motoarele mici îl țin pe orbita potrivită.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Inginerii construiesc sateliții în camere foarte curate, îmbrăcați în costume speciale, ca niciun fir de praf să nu strice aparatele.', s: { obiecte: [{ k: 'ing', e: '🧑‍🔧', l: 'costum special', x: 200, y: 160, m: 110 }, { k: 'sat', e: '🛰️', x: 440, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Apoi satelitul este testat: este scuturat, ca la lansare, apoi încălzit și răcit, ca în spațiu. Abia după aceea este pus în vârful unei rachete și lansat.', s: { obiecte: rand([['scut', '📳', 'scuturat'], ['cald', '🔥', 'încălzit'], ['rece', '🧊', 'răcit'], ['racheta', '🚀', 'lansat']], 160, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și eu pot construi un satelit? Măcar o machetă?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Ia o cutie mică și înfășoar-o în folie de aluminiu. Lipește pe laterale două panouri solare din carton și o antenă dintr-un pai. Apoi scrie pe ea ce misiune are satelitul tău.', s: { obiecte: rand([['cutie', '📦', 'cutie'], ['folie', '✨', 'folie'], ['carton', '🟦', 'panouri'], ['pai', '🥤', 'antenă']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce parte îi dă satelitului energie?', var: ['panourile solare', 'antena', 'camera'], corect: 'panourile solare', bine: 'Perfect! Panourile solare transformă lumina Soarelui în energie.', rau: 'Antena trimite semnale, camera face fotografii. Energia vine de la panourile solare.' }, s: { obiecte: cu(PARTI, 'p1', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Un receptor de navigație, ca acela din telefon sau din mașină, primește semnale de la mai mulți sateliți deodată. Are nevoie de cel puțin patru.', s: { obiecte: GPS } },
  { c: 'B', poza: 'arata', t: 'Fiecare semnal spune cât timp a călătorit. Din asta, receptorul calculează cât de departe este de fiecare satelit și află exact locul în care se află pe hartă.', s: { obiecte: cu(GPS, 'tel', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acest sistem de navigație se numește GPS. Îl folosesc șoferii, piloții, marinarii și salvamontiștii, ca să găsească drumul.', s: { obiecte: rand([['sofer', '🚗', 'șoferii'], ['pilot', '✈️', 'piloții'], ['marinar', '🚢', 'marinarii'], ['munte', '⛰️', 'salvamontiștii']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'De la câți sateliți are nevoie, cel puțin, un receptor GPS?', var: ['de la patru', 'de la unul', 'de la zece'], corect: 'de la patru', bine: 'Corect! Cu semnale de la cel puțin patru sateliți, receptorul află unde se află.', rau: 'Un singur satelit nu ajunge. Receptorul are nevoie de semnale de la cel puțin patru sateliți.' }, s: { obiecte: GPS } },
  { c: 'B', poza: 'arata', t: 'Joc pentru clasă: trei colegi stau în locuri diferite și îți spun cât de departe ești de fiecare, în pași. Folosind doar aceste distanțe, ceilalți ghicesc unde stai. Asemănător lucrează și GPS-ul!', s: { obiecte: [{ k: 'c1', e: '🧒', l: '3 pași', x: 100, y: 80, m: 70 }, { k: 'c2', e: '👧', l: '5 pași', x: 524, y: 80, m: 70 }, { k: 'c3', e: '🧒', l: '4 pași', x: 312, y: 300, m: 70 }, { k: 'eu', e: '❓', l: 'unde sunt?', x: 250, y: 170, m: 60 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce fac sateliții pentru noi!', s: { obiecte: [], card: { titlu: '⭐ Sateliții', randuri: ['Satelitul artificial este construit de oameni și se învârte în jurul Pământului.', 'Misiuni: vremea, comunicațiile, navigația, observarea Pământului.', 'Părți: panouri solare, antene, aparate de lucru, motoare.', 'GPS: semnale de la cel puțin 4 sateliți ne arată locul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sateliții artificiali sunt construiți de oameni. Ne ajută cu vremea, comunicațiile, navigația și observarea Pământului.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine construiește sateliții artificiali?', 'oamenii', ['natura', 'animalele']),
    e('Cu ce sunt duși sateliții în spațiu?', 'cu rachete', ['cu baloane', 'cu avioane']),
    e('În ce an a fost lansat primul satelit artificial?', '1957', ['1857', '2007'], 'Primul satelit artificial a fost lansat în o mie nouă sute cincizeci și șapte.'),
    e('Ce fotografiază sateliții meteo?', 'norii', ['peștii', 'casele de aproape']),
    e('Ce satelit ne ajută să găsim drumul?', 'satelitul de navigație', ['satelitul meteo', 'Luna']),
    e('Ce trimit și primesc antenele unui satelit?', 'semnale', ['apă', 'zăpadă']),
    e('Unde se construiesc sateliții?', 'în camere foarte curate', ['în curte, în noroi', 'sub apă']),
    e('Cum se numește sistemul de navigație cu sateliți?', 'GPS', ['busola', 'telescopul']),
    e('Ce calculează receptorul GPS din semnale?', 'cât de departe e de fiecare satelit', ['cât de cald e afară', 'ce oră e pe Marte'], 'Din distanțele până la sateliți, receptorul află locul în care se află.'),
    e('Ce devin sateliții vechi, care nu mai funcționează?', 'deșeuri spațiale', ['stele noi', 'planete']),
  ];
}
