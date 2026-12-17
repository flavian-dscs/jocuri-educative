// Comunicare în limba română, clasa I: ascultăm un text (povestea originală „Umbrela galbenă”) și aflăm
// personajele, ordinea întâmplărilor și ce e adevărat sau fals despre text. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-ascultam-textul', titlu: 'Ascultăm un text: personaje, întâmplări, adevărat sau fals', icon: '👂', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-ascultam-textul'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Personajele', 'Adevărat sau fals', 'Regula'];

const TITLU = { k: 'tit', w: 'Umbrela galbenă', box: true, bg: '#fde68a', m: 30, x: 312, y: 50 };
const PISOI = { k: 'pis', e: '🐱', l: 'Mustăcel', x: 160, y: 200, m: 90 };
const UMBRELA = { k: 'umb', e: '☂️', x: 312, y: 170, m: 110 };
const CATEL = { k: 'cat', e: '🐶', l: 'Bubu', x: 312, y: 270, m: 80 };
const RATA = { k: 'rat', e: '🦆', l: 'Lili', x: 464, y: 200, m: 90 };
const PERS = rand([['pis', '🐱', 'Mustăcel'], ['cat', '🐶', 'Bubu'], ['rat', '🦆', 'Lili']], 180, { m: 100 });
const AF = [{ k: 'a', w: 'ADEVĂRAT ✅', box: true, bg: '#bbf7d0', m: 28, x: 180, y: 200 }, { k: 'f', w: 'FALS ❌', box: true, bg: '#fecdd3', m: 28, x: 444, y: 200 }];
const intrebare = (w) => ({ k: 'iq', w, box: true, m: 26, x: 312, y: 340 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm o poveste nouă. Apoi aflăm cine sunt personajele, ce s-a întâmplat și ce e adevărat sau fals.' },
  { c: 'C', poza: 'bucuros', t: 'Ascult cu mare atenție!' },
  { c: 'B', poza: 'arata', t: 'Când asculți, închipuie-ți povestea ca pe un film în minte. Povestea se numește: Umbrela galbenă.', s: { obiecte: [TITLU, { ...UMBRELA, y: 200, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-o dimineață de toamnă, pisoiul Mustăcel a găsit în curte o umbrelă galbenă.', s: { obiecte: [TITLU, PISOI, UMBRELA, { k: 'fr', e: '🍂', x: 480, y: 280, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Deodată a început să plouă. Sub umbrelă au venit repede cățelul Bubu și rățușca Lili.', s: { obiecte: [TITLU, { k: 'plo', e: '🌧️', x: 312, y: 110, m: 70 }, { ...UMBRELA, y: 190 }, { ...PISOI, x: 230, y: 290 }, { ...CATEL, x: 312, y: 290 }, { ...RATA, x: 394, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Rățușca a râs: Mie îmi place ploaia! Dar a rămas cu ei, ca să nu fie singuri. Când ploaia s-a oprit, pe cer a apărut un curcubeu.', s: { obiecte: [TITLU, { k: 'plo', e: '🌈', x: 312, y: 110, m: 80 }, { ...UMBRELA, y: 190 }, { ...PISOI, x: 230, y: 290 }, { ...CATEL, x: 312, y: 290 }, { ...RATA, x: 394, y: 290, lumina: true }] } },
  { cap: 2, c: 'B', q: { text: 'Cine a găsit umbrela?', var: ['pisoiul Mustăcel', 'cățelul Bubu', 'rățușca Lili'], corect: 'pisoiul Mustăcel', bine: 'Bravo! Pisoiul Mustăcel a găsit umbrela în curte.', rau: 'Umbrela a găsit-o pisoiul Mustăcel, în curte.' }, s: { obiecte: [UMBRELA, intrebare('Cine?')] } },
  { c: 'B', poza: 'arata', t: 'Personajele sunt cei care iau parte la întâmplări. În povestea noastră sunt trei: pisoiul Mustăcel, cățelul Bubu și rățușca Lili.', s: { obiecte: PERS } },
  { c: 'B', q: { text: 'Câte personaje are povestea?', var: ['trei', 'două', 'patru'], corect: 'trei', bine: 'Corect! Mustăcel, Bubu și Lili.', rau: 'Povestea are trei personaje: Mustăcel, Bubu și Lili.' }, s: { obiecte: [...PERS, intrebare('Câte?')] } },
  { c: 'B', q: { text: 'Ce s-a întâmplat după ce a început ploaia?', var: ['au venit sub umbrelă', 'a apărut curcubeul', 'au mers la școală'], corect: 'au venit sub umbrelă', bine: 'Bravo! Întâi ploaia, apoi prietenii sub umbrelă, la sfârșit curcubeul.', rau: 'După ce a început ploaia, Bubu și Lili au venit sub umbrelă. Curcubeul a apărut la sfârșit.' }, s: { obiecte: [{ k: 'plo', e: '🌧️', x: 312, y: 160, m: 110 }, intrebare('Ce s-a întâmplat apoi?')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum jocul Adevărat sau fals. Eu spun o propoziție, iar tu te gândești: așa a fost în poveste sau nu?', s: { obiecte: AF } },
  { c: 'B', q: { text: 'Umbrela era roșie.', rostit: 'Umbrela era roșie. Adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'fals', bine: 'Corect, e fals! Umbrela era galbenă.', rau: 'E fals: în poveste, umbrela era galbenă.' }, s: { obiecte: [...AF, intrebare('Umbrela era roșie.')] } },
  { c: 'B', q: { text: 'Rățușcăi Lili îi place ploaia.', rostit: 'Rățușcăi Lili îi place ploaia. Adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Bravo, e adevărat! Lili a spus: Mie îmi place ploaia!', rau: 'E adevărat: Lili a spus chiar ea că îi place ploaia.' }, s: { obiecte: [...AF, intrebare('Lui Lili îi place ploaia.')] } },
  { c: 'C', poza: 'gandeste', t: 'Lili nu avea nevoie de umbrelă, dar a stat cu prietenii ei. Ce frumos!', s: { obiecte: [{ ...RATA, x: 312, y: 180, m: 120, lumina: true }] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, ai înțeles și ce ne învață povestea: prietenii stau împreună și la bine, și la greu.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce urmărim când ascultăm un text.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm un text', randuri: ['Cine? Personajele.', 'Ce s-a întâmplat? În ordine.', 'Adevărat sau fals? Ne amintim textul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți povestea Umbrela galbenă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce culoare avea umbrela?', null, 'galbenă', ['roșie', 'albastră']),
    e('Unde a găsit Mustăcel umbrela?', null, 'în curte', ['în pădure', 'la școală']),
    e('Ce a apărut pe cer la sfârșit?', null, 'un curcubeu', ['luna', 'un avion']),
    e('Bubu este un cățel. Adevărat sau fals?', null, 'adevărat', ['fals']),
    e('Povestea se petrece iarna. Adevărat sau fals?', null, 'fals', ['adevărat'], 'Povestea se petrece într-o dimineață de toamnă.'),
    e('Cine sunt personajele unei povești?', null, 'cei care iau parte', ['titlul poveștii', 'locul poveștii'], 'Personajele sunt cei care iau parte la întâmplări.'),
  ];
}
