// Științe ale naturii, clasa a III-a: Proprietăți ale corpurilor – formă, culoare, lungime, întindere, masă, volum; instrumente și unități de măsură; volumul unei pietre prin metoda apei dezlocuite. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-proprietati-corpuri', titlu: 'Proprietățile corpurilor: le observăm și le măsurăm', icon: '📏', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-proprietati-corpuri'] };
export const CAPITOLE = ['Pornim', 'Ce vedem', 'Ce măsurăm', 'Volumul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
// un tabel simplu: primul rând e capul de tabel
const tabel = (randuri, xs, y0, dy = 56, m = 22) => randuri.flatMap((r, i) => r.map((w, j) => et(`t${i}${j}`, w, xs[j], y0 + i * dy, i === 0 ? '#bfdbfe' : '#f8fafc', m)));
// o suprafață făcută din pătrățele: `col` coloane, `lin` linii
const suprafata = (k, col, lin, x0, y0, emoji) => Array.from({ length: col * lin }, (_, i) => ({ k: `${k}${i}`, e: emoji, x: x0 + (i % col) * 44, y: y0 + Math.floor(i / col) * 44, m: 38 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descriem și măsurăm lucrurile din jur, ca în laborator. În știință, orice lucru se numește corp.' },
  { c: 'C', poza: 'gandeste', t: 'Deci și mărul din ghiozdan este un corp?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Mărul, banca, o piatră, chiar și apa din pahar sunt corpuri. Unele sunt făcute de natură, altele de om. Fiecare are însușiri, numite proprietăți.', s: { obiecte: rand([['c1', '🍎', 'din natură'], ['c2', '🪨', 'din natură'], ['c3', '🪑', 'făcut de om'], ['c4', '✏️', 'făcut de om']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Unele proprietăți le aflăm cu simțurile: privim forma și culoarea, pipăim ca să aflăm dacă un corp e neted sau aspru, tare sau moale. Altele trebuie măsurate cu instrumente.', s: { obiecte: tabel([['Corpul', 'Forma', 'Culoarea'], ['mingea', 'sferă', 'roșie'], ['zarul', 'cub', 'alb'], ['radiera', 'cuboid', 'albastră']], [140, 312, 484], 90) } },
  { c: 'B', q: { text: 'Ce proprietate aflăm doar privind un corp?', var: ['culoarea', 'masa', 'volumul'], corect: 'culoarea', bine: 'Bravo! Culoarea o vedem cu ochii. Masa și volumul le măsurăm cu instrumente.', rau: 'Culoarea o vedem cu ochii. Masa și volumul trebuie măsurate.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lungimea o măsurăm cu rigla, cu metrul de croitorie sau cu ruleta. Unitatea principală este metrul. Pentru lucruri mici folosim centimetrul: un metru are o sută de centimetri.', s: { obiecte: [{ k: 'rig', e: '📏', x: 312, y: 100, m: 100 }, et('u1', 'metrul (m)', 180, 230), et('u2', 'centimetrul (cm)', 444, 230), et('u3', '1 m = 100 cm', 312, 310, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Întinderea ne spune cât loc ocupă o suprafață, de exemplu fața unei mese sau un covor. Ca să comparăm două suprafețe, le acoperim cu pătrățele la fel de mari.', s: { obiecte: [...suprafata('a', 3, 2, 120, 130, '🟦'), ...suprafata('b', 4, 2, 380, 130, '🟨'), et('la', 'suprafața A', 164, 280, '#bfdbfe'), et('lb', 'suprafața B', 446, 280, '#fef08a')] } },
  { c: 'B', q: { text: 'Care suprafață are întinderea mai mare?', var: ['B', 'A'], corect: 'B', bine: 'Corect! Pe suprafața B încap opt pătrățele, pe A doar șase.', rau: 'Numărăm pătrățelele: pe A sunt șase, pe B sunt opt. B are întinderea mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Masa ne arată cât de greu este un corp. O măsurăm cu cântarul sau cu balanța, în kilograme și grame. Un kilogram are o mie de grame.', s: { obiecte: [{ k: 'bal', e: '⚖️', x: 312, y: 100, m: 100 }, et('u1', 'kilogramul (kg)', 180, 230), et('u2', 'gramul (g)', 444, 230), et('u3', '1 kg = 1000 g', 312, 310, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci un corp mare e mereu mai greu decât unul mic?' },
  { c: 'B', poza: 'arata', t: 'Nu mereu! O minge mare de plajă e mai ușoară decât o piatră mică. Masa depinde și de materialul din care e făcut corpul, nu doar de mărime.', s: { obiecte: [{ k: 'mp', e: '🏐', l: 'mare, dar ușoară', x: 180, y: 150, m: 120 }, { k: 'pi', e: '🪨', l: 'mică, dar grea', x: 444, y: 170, m: 60 }] } },
  { c: 'B', q: { text: 'Cu ce măsurăm masa unui corp?', var: ['cu balanța', 'cu rigla', 'cu ceasul'], corect: 'cu balanța', bine: 'Bravo! Balanța și cântarul măsoară masa, în kilograme și grame.', rau: 'Masa se măsoară cu balanța sau cu cântarul. Rigla măsoară lungimea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Volumul ne spune cât loc ocupă un corp în spațiu. Volumul lichidelor îl măsurăm cu un vas gradat, adică un vas cu liniuțe și numere pe el, în litri și mililitri.', s: { obiecte: [{ k: 'vas', e: '🧪', x: 312, y: 100, m: 100 }, et('u1', 'litrul (l)', 180, 230), et('u2', 'mililitrul (ml)', 444, 230), et('u3', '1 l = 1000 ml', 312, 310, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Putem afla și volumul unei pietre! Turnăm apă într-un vas gradat și citim nivelul: o sută de mililitri. Punem piatra în apă, iar nivelul urcă la o sută treizeci de mililitri.', s: { obiecte: [{ k: 'vas', e: '🧪', x: 160, y: 140, m: 110 }, { k: 'pi', e: '🪨', x: 300, y: 140, m: 60 }, et('n1', 'înainte: 100 ml', 470, 100, '#bfdbfe', 24), et('n2', 'cu piatra: 130 ml', 470, 170, '#bfdbfe', 24), et('n3', '130 ml − 100 ml = ?', 312, 300, '#fde68a', 28)] } },
  { c: 'B', q: { text: 'Câți mililitri are volumul pietrei?', rostit: 'Nivelul apei a urcat de la o sută la o sută treizeci de mililitri. Câți mililitri are volumul pietrei?', var: [30, 130, 100], corect: 30, bine: 'Bravo! O sută treizeci minus o sută fac treizeci. Piatra a luat locul a treizeci de mililitri de apă.', rau: 'Scădem: o sută treizeci minus o sută fac treizeci de mililitri. Atât loc ocupă piatra.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Piatra ia locul apei, iar apa urcă exact cât volumul pietrei.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proprietățile corpurilor și instrumentele cu care le măsurăm.', s: { obiecte: [], card: { titlu: '⭐ Proprietățile corpurilor', randuri: ['Forma și culoarea le vedem cu ochii.', 'Lungimea: cu rigla sau metrul, în metri și centimetri.', 'Întinderea: cât loc ocupă o suprafață.', 'Masa: cu balanța sau cântarul, în kilograme și grame.', 'Volumul: cu vasul gradat, în litri și mililitri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Lungimea se măsoară cu rigla, masa cu balanța, volumul cu vasul gradat.' });
  return [
    e('Cu ce măsurăm lungimea băncii?', null, 'cu metrul', ['cu balanța', 'cu vasul gradat']),
    e('Volumul sucului dintr-o sticlă se măsoară în:', null, 'litri', ['kilograme', 'metri']),
    e('Masa unui pepene se măsoară în:', null, 'kilograme', ['litri', 'centimetri']),
    e('Câte grame are un kilogram?', null, 1000, [100, 10]),
    e('Ce proprietate vedem cu ochii?', null, 'forma', ['masa', 'volumul']),
    e('Pe balanță, talerul cu corpul mai greu:', null, 'coboară', ['urcă', 'stă pe loc']),
  ];
}
