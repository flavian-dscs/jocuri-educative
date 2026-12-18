// Comunicare în limba română, clasa a II-a: dialoguri despre mediu (colectarea pe culori, apa și lumina),
// curățenia în clasă (elevul de serviciu, împărțim sarcinile) și acasă (ne oferim ajutorul). Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dialog-mediu-igiena', titlu: 'Dialog: natura, clasa și casa curată', icon: '♻️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-dialog-mediu-igiena'] };
export const CAPITOLE = ['Pornim', 'Mediul', 'În clasă', 'Acasă', 'Regula'];

const COSURI = rand([['al', '🟦', 'hârtie, carton'], ['ga', '🟨', 'plastic, metal'], ['ve', '🟩', 'sticlă']], 230, { m: 90 });
const replici = (lista, y = 110) => coloanaCuv(lista, y, { m: 20 }, 80).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));
const CLASA = rand([['cl1', '🧽', 'ștergem tabla'], ['cl2', '🪴', 'udăm florile'], ['cl3', '🪟', 'aerisim']], 170, { m: 90 });
const ACASA = rand([['ca1', '🛏️', 'patul făcut'], ['ca2', '🧸', 'jucării strânse'], ['ca3', '👕', 'haine la loc']], 170, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi purtăm dialoguri despre cum avem grijă de natură, de clasa noastră și de casa noastră.' },
  { c: 'C', poza: 'bucuros', t: 'Eu arunc deja gunoiul doar la coș!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Foarte bine! Acum mergem mai departe. Multe deșeuri se pot recicla, adică se transformă în lucruri noi. Fiecare fel are coșul lui, după culoare.', s: { obiecte: [{ k: 'em', e: '♻️', x: 312, y: 90, m: 90 }, ...COSURI] } },
  { c: 'B', poza: 'arata', t: 'Ascultă un dialog. Ana întreabă: Unde pun ziarele vechi? Fratele ei răspunde: Sunt din hârtie, deci la coșul albastru.', s: { obiecte: [{ k: 'em', e: '📰', x: 312, y: 90, m: 90 }, ...cu(COSURI, 'al', { lumina: true })] } },
  { c: 'B', q: { text: 'Unde pui un borcan gol de sticlă?', var: ['la coșul verde', 'la coșul albastru', 'în iarbă'], corect: 'la coșul verde', bine: 'Bravo! Sticla merge la coșul verde.', rau: 'Coșul verde este pentru sticlă. Albastrul este pentru hârtie.' }, s: { obiecte: [{ k: 'em', e: '🫙', x: 312, y: 90, m: 90 }, ...COSURI] } },
  { c: 'B', poza: 'arata', t: 'Avem grijă și de apă și de lumină. Ascultă: Tata, ai lăsat apa să curgă! Ai dreptate, mulțumesc că mi-ai spus! O închid imediat.', s: { obiecte: replici([['r1', '— Tata, ai lăsat apa să curgă!'], ['r2', '— Ai dreptate, mulțumesc! O închid.']], 200).concat([{ k: 'em', e: '🚰', x: 312, y: 90, m: 90 }]) } },
  { c: 'C', poza: 'bucuros', t: 'Și eu sting lumina când ies din cameră!', s: { obiecte: [{ k: 'em', e: '💡', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce faci când ieși din cameră?', var: ['sting lumina', 'aprind toate becurile', 'las apa să curgă'], corect: 'sting lumina', bine: 'Corect! Așa economisim curentul.', rau: 'Când ieșim din cameră, stingem lumina.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În clasă, fiecare are grijă de banca lui. Elevul de serviciu șterge tabla, udă florile și deschide geamul în pauză, ca să intre aer curat.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își împart treaba doi colegi. Mara: Hai să strângem hârtiile de pe jos până intră doamna! Victor: Bună idee! Eu strâng lângă dulap, tu lângă tablă.', s: { obiecte: replici([['r1', '— Hai să strângem hârtiile de pe jos!'], ['r2', '— Bună idee! Eu lângă dulap, tu lângă tablă.']]) } },
  { c: 'B', q: { text: 'Colegul a lăsat hârtii pe jos. Ce îi spui?', var: ['Hai să le strângem!', 'Nu e treaba mea.', 'Strânge-le tu!'], corect: 'Hai să le strângem!', bine: 'Bravo! Când propunem să lucrăm împreună, treaba merge ușor.', rau: 'Propunem prietenos: Hai să le strângem împreună!' }, s: { obiecte: [{ k: 'em', e: '📄🗑️', x: 312, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acasă, curățenia e treaba tuturor. Ne facem patul, ne strângem jucăriile și ne punem hainele la locul lor.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Uite un dialog cu mama. Copilul: Mamă, cu ce te pot ajuta? Mama: Poți să pui farfuriile pe masă? Copilul: Sigur, imediat!', s: { obiecte: replici([['r1', '— Mamă, cu ce te pot ajuta?'], ['r2', '— Poți să pui farfuriile pe masă?'], ['r3', '— Sigur, imediat!']]) } },
  { c: 'C', poza: 'bucuros', t: 'Mamă, eu șterg praful, iar tu speli vasele. Pe urmă ne jucăm împreună?', s: { obiecte: [{ k: 'em', e: '🧹🍽️', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cum îți oferi ajutorul acasă?', var: ['Te pot ajuta?', 'Nu am timp.', 'Fă tu tot!'], corect: 'Te pot ajuta?', bine: 'Perfect! Familia se bucură când o ajuți.', rau: 'Ne oferim ajutorul cu o întrebare: Cu ce te pot ajuta?' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum avem grijă împreună de natură, de clasă și de casă.', s: { obiecte: [], card: { titlu: '⭐ Avem grijă împreună', randuri: ['Hârtie la albastru, plastic la galben, sticlă la verde.', 'În clasă: ordine, aer curat, flori udate.', 'Acasă: Cu ce te pot ajuta?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Reciclăm pe culori, economisim apa și lumina și ne ajutăm la curățenie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('La ce coș pui o cutie de carton?', null, 'albastru', ['verde', 'galben'], 'Hârtia și cartonul merg la coșul albastru.'),
    e('La ce coș pui o sticlă de plastic?', null, 'galben', ['albastru', 'verde'], 'Plasticul și metalul merg la coșul galben.'),
    e('Ce faci cu robinetul după ce te speli?', null, 'îl închid', ['îl las deschis', 'îl stric']),
    e('Ce face elevul de serviciu?', null, 'șterge tabla', ['strică creta', 'pleacă acasă']),
    e('Colegul propune: Hai să udăm florile! Ce răspunzi?', null, 'Bună idee!', ['Nu-mi pasă.', 'Fă-o tu!']),
    e('Cum îți oferi ajutorul?', null, 'Te pot ajuta?', ['Lasă-mă!', 'Nu acum, niciodată.']),
  ];
}
