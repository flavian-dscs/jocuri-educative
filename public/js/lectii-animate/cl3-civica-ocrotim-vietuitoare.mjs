// Educație civică, clasa a III-a: Cum ne purtăm cu plantele și animalele – grijă (animalul de companie, plantele
// clasei, nu abandonăm), delicatețe și prudență (animale necunoscute), respect (floarea de colț ocrotită, nu hrănim
// animalele sălbatice), compasiune (puiul căzut din cuib, animalul rănit, cu un adult). Profesor: Bali.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-ocrotim-vietuitoare', titlu: 'Cum ne purtăm cu plantele și animalele', icon: '🐾', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-atitudini-plante-animale'] };
export const CAPITOLE = ['Pornim', 'Grija', 'Delicatețe și respect', 'Compasiunea', 'Regula'];

const PATRU = randCuv([['grija', 'grijă'], ['delic', 'delicatețe'], ['comp', 'compasiune'], ['resp', 'respect']], 300, { m: 22, bg: '#bbf7d0' });
const NEVOI = rand([['hrana', '🥣', 'hrană și apă'], ['plimb', '🦮', 'plimbare'], ['curat', '🧽', 'curățenie'], ['vet', '🩺', 'veterinar']], 160, { m: 76 });
const NATURA = rand([['ramuri', '🌲', 'nu rup ramuri'], ['strat', '🌷', 'nu calc straturile'], ['colt', '🏔️', 'nu culeg floarea de colț']], 160, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Ai văzut cât de mult ne ajută plantele și animalele. Azi aflăm cum să ne purtăm cu ele. Ne ghidează patru cuvinte: grijă, delicatețe, compasiune și respect.', s: { obiecte: [{ k: 'labuta', e: '🐾', x: 312, y: 140, m: 130 }, ...PATRU] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi doresc de mult un cățel! Mama zice că e o mare răspundere.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mama ta are dreptate. Un animal de companie nu e o jucărie pe care o lași când te plictisești. Are nevoie în fiecare zi de hrană și apă proaspătă, de plimbare, de curățenie, de joacă și, din când în când, de medicul veterinar.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Grija înseamnă să faci toate acestea zi de zi, chiar și când plouă sau când ai altceva de făcut. Și înseamnă să nu abandonezi niciodată animalul. Un câine lăsat pe stradă suferă și e în pericol.' },
  { c: 'B', q: { text: 'Cât de des are nevoie cățelul tău de hrană, apă și atenție?', var: ['în fiecare zi', 'o dată pe săptămână', 'doar când am timp'], corect: 'în fiecare zi', bine: 'Corect! Un animal de companie are nevoie de grijă în fiecare zi.', rau: 'Animalul nu poate aștepta până ai tu timp. Are nevoie de hrană, apă și atenție în fiecare zi.' } },
  { c: 'B', poza: 'arata', t: 'Și plantele au nevoie de grijă: le udăm, le punem la lumină, le curățăm de frunzele uscate. Florile din clasă trăiesc doar dacă le îngrijim pe rând.', s: { obiecte: rand([['uda', '🚿', 'le udăm'], ['lum', '☀️', 'la lumină'], ['frunze', '🍂', 'frunze uscate']], 160, { m: 90 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Delicatețea înseamnă să te porți blând, cu atenție. Nu tragi pisica de coadă, nu strângi prea tare un hamster în brațe, nu țipi lângă un animal speriat. Animalele mici se rănesc foarte ușor.', s: { obiecte: rand([['pis', '🐈', 'blând'], ['ham', '🐹', 'ușor'], ['lin', '🤫', 'liniște']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și câinii de pe stradă? Uneori vreau să-i mângâi.' },
  { c: 'B', poza: 'arata', t: 'Cu animalele pe care nu le cunoști e nevoie de prudență. Nu le atingi fără un adult. Chiar și un câine blând poate mușca dacă e speriat sau rănit. Le respecți spațiul: nu le fugărești și nu arunci după ele cu nimic.' },
  { c: 'B', q: { text: 'Vezi un câine necunoscut pe stradă. Ce faci?', var: ['nu-l ating fără un adult', 'fug spre el', 'arunc cu ceva după el'], corect: 'nu-l ating fără un adult', bine: 'Bravo! Așa ești în siguranță, iar câinele nu se sperie.', rau: 'Un câine necunoscut se poate speria și poate mușca. Nu-l atingem fără un adult și nu-l rănim.' } },
  { c: 'B', poza: 'arata', t: 'Respectul pentru natură înseamnă să lăsăm plantele și animalele sălbatice acolo unde le e locul. Nu rupem ramuri, nu scrijelim scoarța copacilor, nu călcăm straturile de flori și nu culegem floarea de colț, care e ocrotită de lege.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Pe munte vezi o floare de colț. Ce faci?', var: ['o admir și o las', 'o culeg', 'o iau pentru colecție'], corect: 'o admir și o las', bine: 'Corect! Floarea de colț e rară și ocrotită. O admirăm sau o fotografiem.', rau: 'Floarea de colț e ocrotită de lege. N-o culegem: o admirăm și o lăsăm să crească.' } },
  { c: 'B', poza: 'arata', t: 'Nu hrănim animalele sălbatice cu mâncarea noastră. Un urs obișnuit să primească mâncare de la oameni coboară la case și devine periculos, iar până la urmă suferă și el.', s: { obiecte: [{ k: 'urs', e: '🐻', x: 200, y: 160, m: 120 }, { k: 'stop', e: '🚫', l: 'nu îl hrănim', x: 424, y: 160, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Compasiunea înseamnă să simți durerea altei ființe și să vrei s-o ajuți. Într-o zi de primăvară, Irina a găsit sub un copac un pui de vrabie căzut din cuib.', s: { obiecte: [{ k: 'copac', e: '🌳', x: 220, y: 150, m: 140 }, { k: 'pui', e: '🐣', x: 420, y: 260, m: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'L-a luat acasă ca să-l crească?' },
  { c: 'B', poza: 'arata', t: 'A vrut, dar întâi a chemat-o pe mama. Mama i-a explicat: dacă puiul are pene și țopăie, părinții lui sunt prin apropiere și îl hrănesc, așa că îl lăsăm în pace. Dacă e rănit sau fără pene, cerem ajutorul unui medic veterinar sau al unui centru de salvare a animalelor.', s: { obiecte: [{ k: 'pene', w: 'are pene, țopăie: îl lăsăm în pace', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 120 }, { k: 'ranit', w: 'e rănit: cerem ajutor', box: true, bg: '#fde68a', m: 20, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Găsești o pisică rănită. Ce faci?', var: ['chem un adult s-o ajutăm', 'trec mai departe', 'o iau fără să spun nimănui'], corect: 'chem un adult s-o ajutăm', bine: 'Foarte frumos! Asta e compasiune, iar adultul știe cum s-o ajute în siguranță.', rau: 'Nu trecem nepăsători și nici nu o atingem fără ajutor. Chemăm un adult, ca s-o ajutăm împreună.' } },
  { c: 'C', poza: 'bucuros', t: 'Grijă, delicatețe, compasiune și respect. Le țin minte pe toate patru!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm cu viețuitoarele.', s: { obiecte: [], card: { titlu: '⭐ Cum ne purtăm cu viețuitoarele', randuri: ['Grijă: le îngrijim zilnic și nu le abandonăm.', 'Delicatețe: suntem blânzi și nu le rănim.', 'Respect: lăsăm natura la locul ei.', 'Compasiune: ajutăm o ființă rănită, împreună cu un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne purtăm cu plantele și animalele cu grijă, delicatețe, compasiune și respect.' });
  return [
    e('Un animal de companie are nevoie de grijă...', null, 'în fiecare zi', ['o dată pe lună', 'doar vara']),
    e('Ce înseamnă compasiunea?', null, 'simt durerea altuia și ajut', ['râd de cine suferă', 'nu-mi pasă']),
    e('Floarea de colț este...', null, 'ocrotită de lege', ['bună de cules', 'o buruiană']),
    e('Hrănim animalele sălbatice cu mâncarea noastră?', null, 'nu', ['da', 'doar urșii']),
    e('Un câine necunoscut se apropie. Ce faci?', null, 'mă opresc lângă un adult', ['îl trag de coadă', 'arunc cu pietre']),
    e('Un pui de pasăre cu pene țopăie prin iarbă. Ce faci?', null, 'îl las în pace', ['îl iau acasă', 'îl prind într-o cutie']),
  ];
}
