// Geografie, clasa a IV-a: Uniunea Europeană. Ce este Uniunea Europeană (state europene care lucrează împreună, pentru pace
// și bună înțelegere); a început cu șase țări, azi are 27 de state membre; România este membră din 1 ianuarie 2007, odată cu
// Bulgaria; simbolurile: drapelul albastru cu 12 stele aurii în cerc, imnul „Oda bucuriei”, deviza „Unită în diversitate”,
// Ziua Europei (9 mai), moneda euro (România folosește leul); ce înseamnă pentru noi: călătorii, studii, muncă, drumuri și
// școli construite cu ajutor european. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-uniunea-europeana', titlu: 'Uniunea Europeană', icon: '🇪🇺', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-uniunea-europeana'] };
export const CAPITOLE = ['Pornim', 'Ce este Uniunea Europeană', 'Simbolurile', 'Ce înseamnă pentru noi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// drapelul Uniunii Europene: 12 stele aurii, în cerc, pe fond albastru
const stea = (cx, cy, r) => `<polygon fill="#facc15" points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.4 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
const DRAPEL = svg(`<rect width="300" height="200" fill="#1d4ed8"/>${Array.from({ length: 12 }, (_, i) => stea(150 + 66 * Math.cos((i * Math.PI) / 6), 100 + 66 * Math.sin((i * Math.PI) / 6), 13)).join('')}`, 300, 200);
const STEAG = (x = 312, y = 150, m = 240) => ({ k: 'drapel', img: DRAPEL, x, y, m, h: Math.round((m * 2) / 3) });
const ISTORIE = [et('i1', 'la început: 6 țări', 312, 70, '#fef3c7', 22), et('i2', 'apoi tot mai multe', 312, 140, '#fef3c7', 22), et('i3', '1 ianuarie 2007: România și Bulgaria', 312, 210, '#fde68a', 21), et('i4', 'azi: 27 de state membre', 312, 280, '#bbf7d0', 22)];
const SIMBOLURI = [STEAG(140, 110, 170), ob('s2', '🎼', 'imnul: „Oda bucuriei”', 460, 110, 70), et('s3', 'deviza: „Unită în diversitate”', 200, 260, '#fef3c7', 18), et('s4', '9 mai: Ziua Europei', 470, 260, '#fef3c7', 18)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din UE', 200, 140, 90), ob('b2', '🇷🇴', 'România: leul', 424, 140, 90)];
const NOI = [ob('n1', '🧳', 'călătorim ușor', 100, 120, 62), ob('n2', '🎓', 'putem studia', 250, 120, 62), ob('n3', '💼', 'putem lucra', 390, 120, 62), ob('n4', '🛣️', 'drumuri, școli, spitale', 530, 120, 62), et('n5', 'construite și cu bani europeni', 312, 260, '#fef3c7', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi aflăm despre o mare familie de țări europene din care face parte și România: Uniunea Europeană.', s: { obiecte: [ob('s1', '🇷🇴', '', 220, 160, 110), STEAG(420, 160, 180)] } },
  { c: 'C', poza: 'gandeste', t: 'La școala noastră, lângă steagul României, e un steag albastru cu stele galbene. Al cui e?' },
  { c: 'B', poza: 'arata', t: 'Este steagul Uniunii Europene. El arată că România face parte din această uniune, alături de multe alte țări din Europa.', s: { obiecte: [STEAG()] } },

  // Ce este Uniunea Europeană
  { cap: 1, c: 'B', poza: 'arata', t: 'Uniunea Europeană este un grup de țări din Europa care au hotărât să lucreze împreună. Ele vor să trăiască în pace, să facă negoț ușor între ele și să aibă grijă împreună de oameni și de natură.', s: { obiecte: [ob('u1', '🕊️', 'pace', 140, 150, 80), ob('u2', '🤝', 'colaborare', 312, 150, 80), ob('u3', '🌳', 'grijă de natură', 484, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'La început au fost doar șase țări. Apoi s-au alăturat tot mai multe. România a intrat în Uniunea Europeană la întâi ianuarie, două mii șapte, odată cu Bulgaria. Azi, uniunea are douăzeci și șapte de state membre.', s: { obiecte: ISTORIE } },
  { c: 'B', q: { text: 'Din ce an face parte România din Uniunea Europeană?', var: [2007, 1918, 2020], corect: 2007, bine: 'Corect! Din întâi ianuarie, două mii șapte.', rau: 'O mie nouă sute optsprezece este anul Marii Uniri. România a intrat în Uniunea Europeană în două mii șapte.' }, s: { obiecte: cu(ISTORIE, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce țară vecină a intrat în Uniunea Europeană odată cu România?', var: ['Bulgaria', 'Serbia', 'Ucraina'], corect: 'Bulgaria', bine: 'Bravo! România și Bulgaria au intrat împreună, în același an.', rau: 'Serbia și Ucraina nu sunt membre. Bulgaria a intrat odată cu România.' } },

  { c: 'C', poza: 'bucuros', t: 'Deci, din două mii șapte, toți românii sunt și cetățeni europeni!' },
  // Simbolurile
  { cap: 2, c: 'B', poza: 'arata', t: 'Uniunea Europeană are simbolurile ei. Drapelul este albastru, cu douăsprezece stele aurii așezate în cerc. Cercul înseamnă unitate, iar stelele, armonie între popoare.', s: { obiecte: SIMBOLURI } },
  { c: 'B', poza: 'arata', t: 'Imnul este „Oda bucuriei”, o muzică scrisă de compozitorul Beethoven. Deviza este „Unită în diversitate”: țări diferite, cu limbi și obiceiuri diferite, lucrează împreună. Pe nouă mai sărbătorim Ziua Europei.', s: { obiecte: cu(SIMBOLURI, ['s2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte stele are drapelul Uniunii Europene?', rostit: 'Câte stele are drapelul Uniunii Europene?', var: [12, 27, 7], corect: 12, bine: 'Corect! Douăsprezece stele aurii, așezate în cerc.', rau: 'Numără stelele de pe drapel: sunt douăsprezece, așezate în cerc.' }, s: { obiecte: [STEAG()] } },
  { c: 'B', poza: 'arata', t: 'Multe țări din Uniunea Europeană folosesc aceeași monedă, euro. Dar nu toate! România își are moneda ei, leul.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Ce monedă folosim în România?', var: ['leul', 'euro', 'dolarul'], corect: 'leul', bine: 'Bravo! În România plătim cu lei.', rau: 'Euro e folosit în multe țări europene, dar nu la noi. În România plătim cu lei.' }, s: { obiecte: BANI } },

  { c: 'B', poza: 'arata', t: 'Când călătorești într-o țară care folosește euro, schimbi leii în euro, ca să poți plăti acolo.', s: { obiecte: BANI } },
  // Ce înseamnă pentru noi
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce înseamnă Uniunea Europeană pentru noi? Putem călători ușor în celelalte țări membre, putem studia și putem lucra acolo. Și multe drumuri, școli și spitale din țara noastră au fost construite sau renovate și cu bani europeni.', s: { obiecte: NOI } },
  { c: 'C', poza: 'bucuros', t: 'La intrarea în școala noastră e o plăcuță cu steagul albastru. Scrie că școala a fost renovată cu bani europeni!' },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai?', rostit: 'Ce sărbătorim pe nouă mai?', var: ['Ziua Europei', 'Ziua Națională a României', 'Ziua Copilului'], corect: 'Ziua Europei', bine: 'Corect! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională e pe întâi decembrie, iar Ziua Copilului, pe întâi iunie. Pe nouă mai este Ziua Europei.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Uniunea Europeană.', s: { obiecte: [], card: { titlu: '⭐ Uniunea Europeană', randuri: ['Țări europene care lucrează împreună, în pace.', 'România: membră din 1 ianuarie 2007. Azi: 27 de state.', 'Drapelul: albastru, cu 12 stele aurii în cerc.', 'Imnul: „Oda bucuriei”. Deviza: „Unită în diversitate”. 9 mai: Ziua Europei.', 'Euro în multe țări; în România: leul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'România: în Uniunea Europeană din două mii șapte. Drapelul: douăsprezece stele aurii în cerc, pe albastru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce culoare are drapelul Uniunii Europene?', null, 'albastru, cu stele aurii', ['roșu, cu o cruce albă', 'verde, cu o frunză']),
    e('Cum se numește imnul Uniunii Europene?', null, '„Oda bucuriei”', ['„Deșteaptă-te, române!”', '„Hora Unirii”'], '„Deșteaptă-te, române!” este imnul României. Imnul european este „Oda bucuriei”.'),
    e('Câte state membre are azi Uniunea Europeană?', null, 27, [12, 50], 'Douăzeci și șapte de state. Douăsprezece sunt stelele de pe drapel.'),
    e('Care este deviza Uniunii Europene?', null, '„Unită în diversitate”', ['„Toți la fel”', '„Fiecare singur”']),
    e('Cu câte țări a început Uniunea?', null, 6, [27, 2], 'La început au fost doar șase țări.'),
    e('Ce poți face mai ușor, ca cetățean al Uniunii Europene?', null, 'să călătorești în țările membre', ['să zbori fără avion', 'să nu mai mergi la școală']),
  ];
}
