// Siguranță online, clasa a II-a: Parolele. Profesor: Scutu.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'online-parolele', titlu: 'Parola mea e secretă', icon: '🔐', clasa: 2, materie: 'online', mascota: 'scutu', catalog: '2-online-parolele', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Parola bună', 'Secretul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Scutu, scutul care te apără pe internet. Azi vorbim despre parole.' },
  { c: 'C', poza: 'gandeste', t: 'Parola e cuvântul secret cu care intru în joc, nu?' },
  { c: 'B', poza: 'arata', t: 'Exact! Parola este ca o cheie. Ea încuie contul tău, ca să nu intre nimeni altcineva.', s: { obiecte: rand([['cheie', '🔑', 'parola'], ['lacat', '🔒', 'contul tău']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O parolă slabă se ghicește ușor: unu, doi, trei, patru, sau numele tău.', s: { obiecte: randCuv([['p1', '1234'], ['p2', 'Andrei']], 140, { tai: true, m: 34 }) } },
  { c: 'B', poza: 'arata', t: 'O parolă puternică e lungă și amestecă litere mari, litere mici, cifre și semne. De exemplu, o propoziție amuzantă: Pisica Mea Zboară 7!', s: { obiecte: [{ k: 'bun', w: 'PisicaMeaZboara7!', box: true, bg: '#e8f5e9', x: 312, y: 140, m: 34, lumina: true }] } },
  { c: 'B', q: { text: 'Care parolă este mai puternică?', var: ['Luna3Pisici!', '1234', 'parola'], corect: 'Luna3Pisici!', bine: 'Corect! Are litere mari, mici, cifre și semne.', rau: 'Parola puternică este cea lungă, cu litere mari și mici, cifre și semne.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel mai important: parola nu o spui nimănui. Nici celui mai bun prieten! Doar părinții tăi au voie s-o știe.', s: { obiecte: [{ k: 'secret', e: '🤫', x: 200, y: 150, m: 110 }, { k: 'parinti', e: '🤗', l: 'doar părinții', x: 424, y: 150, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva îmi scrie pe internet să-i dau parola?' },
  { c: 'B', poza: 'arata', t: 'Nu i-o dai! Chiar dacă spune că ești câștigător sau că e de la joc. Le spui imediat părinților.', s: { obiecte: [{ k: 'mesaj', e: '💬', l: '„Dă-mi parola!”', x: 312, y: 140, m: 110, tai: true }] } },
  { c: 'B', q: { text: 'Un prieten îți cere parola. Ce faci?', var: ['nu i-o spun', 'i-o spun', 'o scriu pe tablă'], corect: 'nu i-o spun', bine: 'Bravo! Parola rămâne secretă.', rau: 'Parola nu o spui nimănui, nici prietenilor.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: parola ta e cheia ta. O păstrezi bine!', s: { obiecte: [], card: { titlu: '⭐ Parola mea', randuri: ['Lungă: litere mari, mici, cifre, semne', 'Nu o spun nimănui (doar părinților)', 'Cine îmi cere parola – spun părinților'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Parola bună e lungă și amestecată. Nu o spunem nimănui în afară de părinți.' });
  return [
    e('Cine are voie să-ți știe parola?', 'părinții', ['colegii', 'oricine']),
    e('Care parolă este slabă?', '12345', ['Soare!Verde9', 'Mar3Rosii#']),
    e('Un mesaj spune: „Ai câștigat! Dă-ne parola!”', 'spun părinților', ['dau parola', 'răspund repede']),
    e('Parola este ca o...', 'cheie', ['jucărie', 'poză']),
    e('O parolă puternică are...', 'litere, cifre și semne', ['doar numele meu', 'doar 1234']),
  ];
}
