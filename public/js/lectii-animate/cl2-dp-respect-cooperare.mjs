// Dezvoltare personală, clasa a II-a: Respectul (vorbe, lucruri, păreri, un „nu”), cooperarea în echipă
// (fiecare are un rol) și compromisul în prietenie (fiecare cedează puțin). Profesor: Inimi.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-respect-cooperare', titlu: 'Respect, cooperare și compromis', icon: '🤝', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-respectul-cooperarea'] };
export const CAPITOLE = ['Pornim', 'Respectul', 'Cooperarea', 'Compromisul', 'Regula'];

const TREI = randCuv([['respect', 'respect'], ['cooperare', 'cooperare'], ['compromis', 'compromis']], 160, { m: 28 });
const ROLURI = rand([['desen', '🎨', 'desenează'], ['titlu', '✏️', 'scrie titlul'], ['frunze', '🍂', 'lipește'], ['verif', '✅', 'verifică']], 170, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre trei cuvinte care țin prieteniile vii: respect, cooperare și compromis.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Respect și cooperare am mai auzit. Dar compromis ce înseamnă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le luăm pe rând. Să-i respectăm pe ceilalți înseamnă să le vorbim frumos, să avem grijă de lucrurile lor și să le cerem voie înainte să le luăm.', s: { obiecte: cu(TREI, 'respect', { lumina: true, bg: '#fbcfe8' }) } },
  { c: 'B', poza: 'arata', t: 'Respectăm și părerile diferite: îl ascultăm pe cel care nu e de acord cu noi. Și respectăm un nu. Dacă un coleg nu vrea să fie îmbrățișat, nu insistăm.', s: { obiecte: rand([['vorbe', '💬', 'vorbe frumoase'], ['voie', '🙋', 'cer voie'], ['nu', '✋', 'respect un nu']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai nevoie de creionul colegei de bancă. Ce faci?', var: ['îi cer voie', 'îl iau direct', 'îl ascund'], corect: 'îi cer voie', bine: 'Bravo! Când cerem voie, arătăm respect.', rau: 'Lucrurile altora le luăm doar după ce cerem voie: Îmi împrumuți creionul, te rog?' }, s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cooperarea înseamnă să lucrăm împreună pentru același scop. Ascultă: o echipă din clasă face un afiș despre toamnă.', s: { obiecte: [...cu(TREI, 'cooperare', { lumina: true, bg: '#bbf7d0' }).map((o) => ({ ...o, y: 60 })), { k: 'afis', e: '🍂', l: 'afișul toamnei', x: 312, y: 220, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare are un rol. Miruna desenează, Darius scrie titlul, Sofia lipește frunzele, iar Andrei verifică dacă n-au uitat nimic. Toate ideile sunt ascultate.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Ce face un coechipier bun?', var: ['își face partea', 'lasă totul altora', 'strică lucrarea'], corect: 'își face partea', bine: 'Corect! Când fiecare își face partea, echipa reușește.', rau: 'Un coechipier bun își face partea lui și îi ascultă pe ceilalți.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva din echipă vrea să facă toată treaba?' },
  { c: 'B', poza: 'arata', t: 'Îi spunem prietenos: Hai să împărțim treaba, ca să lucrăm toți! Împreună terminăm mai repede, iar afișul iese mai frumos.', s: { obiecte: [{ k: 'imp', w: 'Hai să împărțim treaba!', box: true, m: 30, bg: '#bbf7d0', x: 312, y: 160 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum compromisul. Radu vrea să joace fotbal, iar Bianca vrea de-a v-ați ascunselea. E firesc ca fiecare să vrea ce îi place.', s: { obiecte: [{ k: 'radu', e: '⚽', l: 'Radu', x: 170, y: 150, m: 110 }, { k: 'vs', w: '?', m: 60, x: 312, y: 150 }, { k: 'bianca', e: '🙈', l: 'Bianca', x: 454, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Compromisul înseamnă că fiecare cedează puțin. Joacă întâi o repriză de fotbal, apoi o rundă de v-ați ascunselea. Sau aleg un joc care le place amândurora, cum ar fi leapșa.', s: { obiecte: [{ k: 'radu', e: '⚽', l: 'Radu', x: 170, y: 120, m: 90 }, { k: 'acord', e: '🤝', m: 70, x: 312, y: 120 }, { k: 'bianca', e: '🙈', l: 'Bianca', x: 454, y: 120, m: 90 }, { k: 'regula', w: 'Fiecare cedează puțin.', box: true, m: 30, bg: '#fde68a', x: 312, y: 290, lumina: true }] } },
  { c: 'B', q: { text: 'Ce înseamnă compromisul?', var: ['fiecare cedează puțin', 'câștigă cel mai tare', 'nu ne mai jucăm'], corect: 'fiecare cedează puțin', bine: 'Exact! Fiecare renunță la puțin și amândoi se bucură.', rau: 'Compromisul înseamnă că fiecare cedează puțin, ca să fie bine pentru amândoi.' } },
  { c: 'B', poza: 'arata', t: 'Dar compromisul nu înseamnă să faci ceva periculos sau ceva care te face să te simți rău. Acolo spunem nu, iar prietenii adevărați ne înțeleg.', s: { obiecte: [{ k: 'stop', e: '🛑', l: 'aici spun nu', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Tu vrei să desenați, prietenul vrea să construiți din cuburi. Ce compromis găsiți?', var: ['întâi una, apoi alta', 'ne certăm', 'doar ce vreau eu'], corect: 'întâi una, apoi alta', bine: 'Bravo! Așa fiecare face și ce îi place lui.', rau: 'Un compromis bun: întâi desenați, apoi construiți. Sau construiți ceva și apoi îl desenați!' }, s: { obiecte: rand([['desen', '🖍️'], ['cuburi', '🧱']], 160, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am o idee! Mâine îi spun prietenului meu: azi alegi tu jocul, mâine aleg eu.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei cuvinte care țin prieteniile vii.', s: { obiecte: [], card: { titlu: '⭐ Respect, cooperare, compromis', randuri: ['Respect: vorbesc frumos și cer voie.', 'Cooperare: fiecare își face partea.', 'Compromis: fiecare cedează puțin.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Respect: vorbim frumos și cerem voie. Cooperare: lucrăm împreună. Compromis: fiecare cedează puțin.' });
  return [
    e('Colegul are altă părere decât tine. Ce faci?', null, 'îl ascult', ['râd de el', 'strig la el']),
    e('Un coleg nu vrea să fie îmbrățișat. Eu...', null, 'respect asta', ['insist', 'mă supăr pe el']),
    e('Lucrăm în echipă la un afiș. Fiecare...', null, 'își face partea', ['stă deoparte', 'strică ce fac alții']),
    e('Ce înseamnă să cooperezi?', null, 'să lucrezi împreună', ['să lucrezi împotrivă', 'să copiezi']),
    e('🤝 Compromisul înseamnă...', 'Compromisul înseamnă...', 'fiecare cedează puțin', ['unul ia tot', 'nimeni nu cedează']),
    e('Un prieten îți cere să faci ceva periculos. Tu...', null, 'spun nu', ['accept', 'fac în secret']),
  ];
}
