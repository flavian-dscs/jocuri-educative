// Științe ale naturii, clasa a III-a: Cum reacționează plantele la schimbările mediului – lumina (se îndreaptă spre lumină, florile se închid seara), apa (se ofilesc, rădăcinile caută apa, cactusul păstrează apă), solul și anotimpul (frunze galbene în sol sărac, căderea frunzelor toamna). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-plantele-reactioneaza', titlu: 'Cum reacționează plantele: lumină, apă, sol', icon: '🌻', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-reactii-plante'] };
export const CAPITOLE = ['Pornim', 'Lumina', 'Apa', 'Solul și anotimpul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, bg, m: 22, x, y });
const FASOLE = [
  { k: 'f1', e: '🌱', x: 180, y: 140, m: 110 }, et('f1t', 'la lumină', 180, 250, '#bbf7d0'), et('f1d', 'verde, viguroasă', 180, 310, '#bbf7d0'),
  { k: 'f2', e: '🌱', x: 444, y: 140, m: 110 }, et('f2t', 'în dulap, la întuneric', 444, 250, '#e5e7eb'), et('f2d', 'galbenă, lungă, subțire', 444, 310, '#e5e7eb'),
];
const FEREASTRA = [
  { k: 'fe', e: '🪟', x: 500, y: 140, m: 110 }, { k: 'so', e: '☀️', x: 560, y: 50, m: 54 },
  { k: 'gh', e: '🪴', x: 250, y: 170, m: 110 }, { k: 'sg', w: '➜', x: 380, y: 150, m: 54, c: '#16a34a' },
];
const APA = [
  { k: 'a1', e: '🥀', l: 'fără apă: se ofilește', x: 180, y: 150, m: 110 },
  { k: 'a2', e: '🌷', l: 'udată: își revine', x: 444, y: 150, m: 110 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Plantele nu pot fugi și nu pot vorbi, dar simt ce se schimbă în jurul lor. Azi vedem cum reacționează la lumină, la apă și la sol.' },
  { c: 'C', poza: 'gandeste', t: 'Plantele reacționează? Eu credeam că stau doar pe loc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să facem un experiment. Punem două fire de fasole să crească. Unul stă la lumină, celălalt într-un dulap întunecat. Le udăm la fel pe amândouă.', s: { obiecte: FASOLE.filter((o) => ['f1', 'f1t', 'f2', 'f2t'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'După o săptămână, fasolea de la lumină este verde și viguroasă. Cea din dulap este galbenă, cu tulpina lungă și subțire. A crescut repede în sus, căutând lumina.', s: { obiecte: FASOLE } },
  { c: 'B', q: { text: 'De ce s-a îngălbenit fasolea din dulap?', var: ['nu a avut lumină', 'nu a avut apă', 'a fost prea udată'], corect: 'nu a avut lumină', bine: 'Bravo! Am udat-o la fel, deci singura diferență a fost lumina. Fără lumină, planta nu se înverzește și nu își poate face hrana.', rau: 'Am udat-o la fel ca pe cealaltă. Diferența a fost lumina: fără ea, planta se îngălbenește.' } },
  { c: 'B', poza: 'arata', t: 'O plantă de pe pervaz își întoarce frunzele și tulpina spre fereastră. Dacă rotim ghiveciul, după câteva zile se întoarce din nou spre lumină.', s: { obiecte: FEREASTRA } },
  { c: 'B', poza: 'arata', t: 'Și florile reacționează la lumină. Păpădia și laleaua își deschid florile dimineața, la soare, și le închid seara sau când e înnorat. Floarea-soarelui tânără își întoarce capul după soare.', s: { obiecte: rand([['l1', '🌼', 'păpădia'], ['l2', '🌷', 'laleaua'], ['l3', '🌻', 'floarea-soarelui']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Încotro se apleacă o plantă de pe pervaz?', var: ['spre fereastră', 'spre perete', 'spre podea'], corect: 'spre fereastră', bine: 'Corect! Planta crește spre locul de unde vine lumina.', rau: 'Lumina vine de la fereastră, iar planta se apleacă spre lumină.' }, s: { obiecte: FEREASTRA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când pământul se usucă, planta nu mai primește apă. Frunzele și tulpina se înmoaie și atârnă: planta se ofilește. Dacă o udăm la timp, în câteva ore își revine.', s: { obiecte: APA } },
  { c: 'C', poza: 'gandeste', t: 'Și rădăcinile? Ele simt unde e apă?' },
  { c: 'B', poza: 'arata', t: 'Da! Rădăcinile cresc în jos și se întind spre locurile umede din sol. Copacii de lângă râu au rădăcini lungi, întinse spre apă.', s: { obiecte: [{ k: 'co', e: '🌳', x: 220, y: 120, m: 120 }, { k: 'ra', w: '╱│╲ ➜', x: 300, y: 260, m: 40, c: '#92400e' }, { k: 'ap', e: '💧', l: 'sol umed', x: 470, y: 260, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'În locurile foarte uscate, plantele s-au obișnuit cu puțină apă. Cactusul păstrează apa în tulpina lui groasă, iar în loc de frunze are țepi, prin care pierde foarte puțină apă.', s: { obiecte: [{ k: 'ca', e: '🌵', l: 'cactusul: apă în tulpină', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce face o plantă care nu a fost udată de mult timp?', var: ['se ofilește', 'înflorește', 'face fructe'], corect: 'se ofilește', bine: 'Bravo! Fără apă, frunzele se înmoaie și atârnă. Udată la timp, planta își revine.', rau: 'Fără apă, planta se ofilește: frunzele se înmoaie și atârnă.' }, s: { obiecte: APA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Planta își ia din sol apa și hrana de care are nevoie. Într-un sol sărac sau tasat, planta rămâne mică, iar frunzele se îngălbenesc. Într-un sol bogat și afânat, crește frumos.', s: { obiecte: [{ k: 's1', e: '🌿', l: 'sol bogat', x: 200, y: 150, m: 110 }, { k: 's2', e: '🍂', l: 'sol sărac', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Plantele simt și când se schimbă anotimpul. Toamna, zilele se scurtează și se răcește. Atunci mulți arbori își schimbă culoarea frunzelor și le lasă să cadă, ca să treacă iarna fără ele.', s: { obiecte: rand([['t1', '🌳', 'vara'], ['t2', '🍁', 'toamna'], ['t3', '🪵', 'iarna']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și primăvara, când se încălzește, le cresc frunze noi!' },
  { c: 'B', q: { text: 'De ce rămâne mică o plantă într-un sol sărac?', var: ['are prea puțină hrană', 'are prea multă lumină', 'e prea frumoasă'], corect: 'are prea puțină hrană', bine: 'Corect! Dintr-un sol sărac, rădăcinile nu găsesc destulă hrană.', rau: 'Planta își ia hrana din sol prin rădăcini. Solul sărac îi dă prea puțină hrană.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: plantele simt schimbările din jur și reacționează la ele, încet, dar sigur.', s: { obiecte: [], card: { titlu: '⭐ Plantele reacționează', randuri: ['La lumină: cresc spre ea; fără lumină se îngălbenesc.', 'La lipsa apei: se ofilesc; rădăcinile caută apa.', 'La sol și anotimp: în sol sărac rămân mici; toamna își pierd frunzele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Plantele cresc spre lumină, se ofilesc fără apă și rămân mici într-un sol sărac.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('O plantă ținută mult timp la întuneric devine...', 'galbenă', ['mai verde', 'mai scundă']),
    e('Spre ce crește tulpina unei plante?', 'spre lumină', ['spre întuneric', 'spre perete']),
    e('Ce plantă păstrează apa în tulpina groasă?', 'cactusul', ['laleaua', 'stejarul'], 'Cactusul trăiește în locuri uscate și păstrează apa în tulpină.'),
    e('Când își închide floarea păpădia?', 'seara', ['la prânz, la soare', 'dimineața, la soare'], 'Păpădia își deschide floarea la soare și o închide seara.'),
    e('Ce fac mulți arbori toamna?', 'își pierd frunzele', ['înfloresc', 'fac muguri noi'], 'Toamna se răcește, iar mulți arbori își lasă frunzele să cadă.'),
    e('Spre ce se întind rădăcinile?', 'spre sol umed', ['spre soare', 'spre aer uscat'], 'Rădăcinile cresc în jos și caută apa din sol.'),
  ];
}
