// Educație fizică, clasa a II-a: Mingea, un pas mai departe: ricoșarea, prinderea cu o mână (din autoaruncare și de la partener) și voleibolarea. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-mingea', titlu: 'Mingea: ricoșăm, prindem cu o mână, voleibolăm', icon: '🏐', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-mingea-manipulare'] };
export const CAPITOLE = ['Pornim', 'Ricoșeul', 'Prinderea cu o mână', 'Voleibolarea', 'Regula'];

const LOC = rand([['moale', '🟡', 'minge moale'], ['balon', '🎈', 'balon'], ['geam', '🪟', 'geamul']], 140, { m: 90 });
const RICOSEU = coloanaCuv([['r1', '1. Arunc mingea în perete'], ['r2', '2. Mingea se întoarce'], ['r3', '3. O prind']], 110);
const PRIND = coloanaCuv([['p1', '1. Privesc mingea'], ['p2', '2. Palma ca un căuș'], ['p3', '3. Trag mâna spre mine']], 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să rostogolești mingea, s-o arunci la țintă și s-o prinzi cu ambele palme. Azi mergem mai departe: ricoșeul, prinderea cu o mână și voleibolarea.', s: { obiecte: [{ k: 'd', e: '🏐', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, locul. Acasă ne jucăm doar cu o minge moale sau cu un balon, departe de geamuri, de lămpi și de lucruri care se pot sparge.', s: { obiecte: cu(LOC, 'geam', { tai: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau să arunc mingea în perete?' },
  { c: 'B', poza: 'bucuros', t: 'Asta e chiar prima noastră temă! Dar o facem afară, la un perete fără geamuri, sau la sala de sport, cu profesorul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ricoșeul: aruncăm mingea cu ambele mâini în perete, ea se întoarce spre noi, iar noi o prindem. Stăm la câțiva pași de perete, cu genunchii puțin îndoiți.', s: { obiecte: [...RICOSEU, { k: 'zid', e: '🧱', x: 540, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Cu cât aruncăm mai tare, cu atât mingea se întoarce mai repede. De aceea începem încet. La început putem lăsa mingea să sară o dată în podea, apoi o prindem.', s: { obiecte: [...cu(RICOSEU, 'r2', { lumina: true }), { k: 'zid', e: '🧱', x: 540, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Ce face mingea după ce lovește peretele?', var: ['se întoarce spre noi', 'rămâne în perete', 'zboară în sus'], corect: 'se întoarce spre noi', bine: 'Corect! Ricoșează și vine înapoi, iar noi o prindem.', rau: 'Mingea ricoșează din perete și se întoarce spre noi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prinderea cu o mână: privim mingea până ajunge în palmă. Palma stă deschisă, ca un căuș, cu degetele răsfirate și moi.', s: { obiecte: [...PRIND, { k: 'mica', e: '🎾', x: 540, y: 170, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Când mingea atinge palma, tragem mâna puțin înapoi, spre noi. Așa mingea nu mai sare din palmă. Mișcarea se numește amortizare.', s: { obiecte: cu(PRIND, 'p3', { lumina: true }), creta: ['amortizare = trag mâna înapoi'], cretaY: 320 } },
  { c: 'C', poza: 'bucuros', t: 'Ca atunci când prind un ou, ca să nu se spargă!' },
  { c: 'B', q: { text: 'Ce facem cu mâna când mingea ne atinge palma?', var: ['o tragem înapoi', 'o împingem înainte', 'o ținem țeapănă'], corect: 'o tragem înapoi', bine: 'Bravo! Amortizăm mingea, ca să nu sară din palmă.', rau: 'Tragem mâna puțin înapoi, spre noi. Asta e amortizarea.' } },
  { c: 'B', poza: 'arata', t: 'Întâi exersezi {singur}: arunci mingea mică puțin în sus și o prinzi cu aceeași mână. Apoi un coleg ți-o aruncă ușor, de aproape. Lucrezi cu mâna dreaptă, apoi cu stânga.', s: { obiecte: rand([['auto', '🙌', 'autoaruncare'], ['coleg', '🧒', 'de la un coleg']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cu ce mână exersăm prinderea?', var: ['cu amândouă, pe rând', 'doar cu dreapta', 'doar cu stânga'], corect: 'cu amândouă, pe rând', bine: 'Corect! Exersăm cu dreapta, apoi cu stânga.', rau: 'Exersăm cu ambele mâini, pe rând: întâi una, apoi cealaltă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Voleibolarea: lovim mingea de jos în sus, cu degetele ambelor mâini, deasupra frunții. Degetele mari și arătătoarele fac un triunghi, ca o fereastră prin care privim mingea.', s: { creta: [], obiecte: [{ k: 'vol', e: '🏐', x: 312, y: 100, m: 90 }, { k: 'fer', w: 'mâinile deasupra frunții', box: true, m: 28, x: 312, y: 230 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru voleibolare folosim o minge ușoară de volei pentru copii. Acasă exersăm cu un balon: e moale și cade încet.', s: { obiecte: [{ k: 'vol', e: '🎈', x: 312, y: 100, m: 90 }, { k: 'fer', w: 'acasă: cu un balon', box: true, m: 28, x: 312, y: 230, bg: '#bbf7d0' }] } },
  { c: 'C', poza: 'bucuros', t: 'Lovesc balonul în sus de multe ori și nu îl las să cadă!' },
  { c: 'B', q: { text: 'Cu ce lovim mingea la voleibolare?', var: ['cu degetele', 'cu pumnul', 'cu piciorul'], corect: 'cu degetele', bine: 'Bravo! Cu degetele ambelor mâini, deasupra frunții.', rau: 'La voleibolare lovim mingea cu degetele ambelor mâini, deasupra frunții.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la ricoșeu aruncăm în perete și prindem, cu o mână prindem cu palma în căuș și tragem mâna înapoi, iar la voleibolare lovim cu degetele, deasupra frunții.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Mingea, un pas mai departe', randuri: ['Ricoșeu: arunc în perete și prind', 'O mână: palma în căuș, trag înapoi', 'Voleibolare: degetele deasupra frunții', 'Acasă: minge moale sau balon'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La ricoșeu mingea se întoarce din perete. Cu o mână prindem cu palma în căuș și tragem mâna înapoi. La voleibolare lovim mingea cu degetele, deasupra frunții.' });
  return [
    e('🧱 Mingea aruncată în perete și prinsă la întoarcere face un...', 'Cum se numește când aruncăm mingea în perete și ea se întoarce?', 'ricoșeu', ['dribling', 'gol']),
    e('Când prindem cu o mână, palma stă ca un...', null, 'căuș', ['pumn', 'ciocan']),
    e('Tragem mâna înapoi când prindem mingea. Asta se numește...', null, 'amortizare', ['aruncare', 'voleibolare']),
    e('🏐 La voleibolare mâinile stau...', 'La voleibolare, unde stau mâinile?', 'deasupra frunții', ['la genunchi', 'la spate']),
    e('🎈 Acasă exersăm voleibolarea cu...', 'Cu ce exersăm voleibolarea acasă?', 'un balon', ['o minge grea', 'o cană']),
    e('Ricoșeul îl exersăm la un perete...', null, 'fără geamuri', ['cu geamuri', 'cu tablouri']),
  ];
}
