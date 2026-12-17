// Comunicare în limba română, clasa pregătitoare: Scriem cu desene și simboluri – mesaje „scrise” cu desene,
// săgeți și semne; răspundem la întrebări cu un desen; „citim” mesajul altcuiva. Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-scriem-simboluri', titlu: 'Scriem cu desene și simboluri', icon: '🖍️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-scriem-cu-simboluri'] };
export const CAPITOLE = ['Pornim', 'Mesaje cu desene', 'Citim mesajul', 'Răspundem cu desene', 'Regula'];

// un mesaj desenat: un șir de desene și semne pe un bilețel
const mesaj = (desene, y = 160) => [{ k: 'bil', w: desene.join(' '), box: true, m: 54, x: 312, y }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știai că poți scrie un mesaj chiar dacă nu știi încă să scrii cu litere? Îl scrii cu desene!' },
  { c: 'C', poza: 'gandeste', t: 'Cu desene? Și cum îl citește cineva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite un mesaj desenat: o inimă, o săgeată și o mamă. Înseamnă: Te iubesc, mama!', s: { obiecte: [...mesaj(['❤️', '➡️', '👩']), ...randCuv([['t', 'Te iubesc, mama!']], 290, { m: 28 })] } },
  { c: 'B', poza: 'arata', t: 'Desenele țin locul cuvintelor. Săgeata arată spre cine merge mesajul sau încotro mergem. Semnul întrebării arată că întrebăm ceva.', s: { obiecte: rand([['s', '➡️', 'spre'], ['q', '❓', 'întreb'], ['x', '❌', 'nu']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ce înseamnă acest mesaj? Un copil, o săgeată și un parc cu leagăn: Merg în parc!', s: { obiecte: [...mesaj(['🧒', '➡️', '🛝']), ...randCuv([['t', 'Merg în parc!']], 290, { m: 28 })] } },
  { cap: 2, c: 'B', q: { text: 'Ce spune mesajul? 🧒 ➡️ 🏫', rostit: 'Ce spune mesajul? Un copil, o săgeată și o școală.', var: ['Merg la școală.', 'Mănânc un măr.', 'Dorm.'], corect: 'Merg la școală.', bine: 'Bravo! Copilul merge la școală.', rau: 'Copilul și săgeata spre școală înseamnă: Merg la școală.' }, s: { obiecte: mesaj(['🧒', '➡️', '🏫']) } },
  { c: 'B', q: { text: 'Ce spune mesajul? ❤️ 🐶', rostit: 'Ce spune mesajul? O inimă și un cățel.', var: ['Iubesc cățelul.', 'Cățelul doarme.', 'Nu am cățel.'], corect: 'Iubesc cățelul.', bine: 'Corect! Inima înseamnă iubesc.', rau: 'Inima înseamnă iubesc: Iubesc cățelul.' }, s: { obiecte: mesaj(['❤️', '🐶']) } },
  { c: 'B', q: { text: 'Ce spune mesajul? ❌ 🍬', rostit: 'Ce spune mesajul? Un semn roșu de nu și o bomboană.', var: ['Nu vreau bomboane.', 'Vreau bomboane.', 'Bomboana e dulce.'], corect: 'Nu vreau bomboane.', bine: 'Perfect! Semnul ❌ înseamnă nu.', rau: '❌ înseamnă nu: Nu vreau bomboane.' }, s: { obiecte: mesaj(['❌', '🍬']) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem răspunde la întrebări cu un desen. Ce ți-a plăcut azi? Un copil desenează o minge, pentru că i-a plăcut să se joace.', s: { obiecte: [...randCuv([['q', 'Ce ți-a plăcut azi?']], 90, { m: 28 }), { k: 'r', e: '⚽', x: 312, y: 220, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș desena o carte, pentru că mi-a plăcut povestea!', s: { obiecte: [...randCuv([['q', 'Ce ți-a plăcut azi?']], 90, { m: 28 }), { k: 'r', e: '📖', x: 312, y: 220, m: 110 }] } },
  { c: 'B', q: { text: 'Ce vreme e azi? Alege desenul pentru „plouă”.', rostit: 'Vrei să răspunzi cu un desen că azi plouă. Ce desen alegi?', var: ['🌧️', '☀️', '⛄'], corect: '🌧️', bine: 'Bravo! Norul cu picături înseamnă plouă.', rau: 'Pentru ploaie desenăm un nor cu picături: 🌧️.' }, s: { obiecte: randCuv([['q', 'Ce vreme e azi?']], 150, { m: 32 }) } },
  { c: 'B', poza: 'arata', t: 'Acum ia o foaie și scrie un mesaj cu desene pentru cineva drag. Apoi roagă-l să-l citească!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: putem scrie mesaje cu desene și semne. Desenele țin locul cuvintelor, iar cine le privește poate citi mesajul.', s: { obiecte: [], card: { titlu: '⭐ Scriem cu desene', randuri: ['Desenele țin locul cuvintelor.', '➡️ spre · ❓ întreb · ❌ nu · ❤️ iubesc', 'Răspund la întrebări cu un desen.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Privește desenele pe rând, ca pe cuvinte.' });
  return [
    e('Ce spune mesajul? 👧 ➡️ 🏠', 'Ce spune mesajul? O fetiță, o săgeată și o casă.', 'Merg acasă.', ['Casa e mare.', 'Mă joc.']),
    e('Ce înseamnă semnul ❤️?', 'Ce înseamnă semnul inimă, într-un mesaj?', 'iubesc', ['nu', 'întreb']),
    e('Ce înseamnă semnul ❌?', 'Ce înseamnă semnul roșu, în formă de x, într-un mesaj?', 'nu', ['da', 'iubesc']),
    e('Ce spune mesajul? 🧒 🍎 😋', 'Ce spune mesajul? Un copil, un măr și o față care se linge pe buze.', 'Mănânc un măr gustos.', ['Plantez un măr.', 'Nu vreau măr.']),
    e('Ce desen alegi pentru „e soare”?', 'Ce desen alegi pentru: azi e soare?', '☀️', ['🌧️', '❄️']),
    e('Ce spune mesajul? ❓ 🐱', 'Ce spune mesajul? Un semn al întrebării și o pisică.', 'Unde e pisica?', ['Iubesc pisica.', 'Pisica doarme.']),
  ];
}
