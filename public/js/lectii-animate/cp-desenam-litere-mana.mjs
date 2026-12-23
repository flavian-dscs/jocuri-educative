// Comunicare în limba română, clasa pregătitoare: Desenăm literele de mână – pe rândul din caiet, de la punctul
// verde, după săgeți; copilul urmărește cu degetul fiecare literă (pasul „urm”, vezi urmarire-litera.js).
// Cerută de Flavian: copiii învață întâi literele de mână. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';
import { deMana, GALBEN } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-desenam-litere-mana', titlu: 'Desenăm literele de mână', icon: '✍️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-desenam-litere-tipar'] };
export const CAPITOLE = ['Pornim', 'Rândul din caiet', 'Litere cu bastonașe', 'Litere cu ovale', 'Literele mari', 'Încearcă tu', 'Regula'];

const BINE = 'Bravo! Ai scris frumos litera de mână!';
const INCA = 'Mai încearcă o dată! Pornește de la punctul verde și mergi după săgeți.';
const urm = (litere, t) => ({ c: 'B', poza: 'arata', t, urm: { litere, bine: BINE, inca: INCA } });
const mana = (k, w, x, y, m, l) => deMana({ k, w, x, y, m, c: GALBEN, ...(l ? { l } : {}) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi scriem literele de mână, ca în caiet. Tu le urmărești cu degetul pe tablă.', s: { obiecte: [mana('a', 'a', 200, 190, 110, 'a mic'), mana('A', 'A', 420, 190, 110, 'A mare')] } },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Am degetul pregătit!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Literele de mână stau pe rândul din caiet. Linia roșie este linia de jos: pe ea stau toate literele.', s: { obiecte: rand([['jos', '🟥', 'linia de jos'], ['mij', '➖', 'linia de mijloc'], ['sus', '⬆️', 'linia de sus']], 190, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare literă pornește de la punctul verde. Săgețile roșii îți arată încotro mergi. Scriem fără grabă, fără să ridicăm degetul.', s: { obiecte: rand([['pv', '🟢', 'de aici pornim'], ['sa', '➡️', 'încotro mergem'], ['de', '☝️', 'fără să ridicăm degetul']], 190, { m: 80 }) } },
  { c: 'B', q: { text: 'De unde pornim când scriem o literă?', rostit: 'De unde pornim când scriem o literă de mână?', var: ['de la punctul verde', 'de la capătul săgeții', 'de oriunde'], corect: 'de la punctul verde', bine: 'Corect! Pornim mereu de la punctul verde.', rau: 'Pornim de la punctul verde, apoi mergem după săgeți.' }, s: { obiecte: [] } },
  { cap: 2, ...urm('i', 'Prima literă: i mic. Urcăm, coborâm pe bastonaș, facem o codiță și punem punctul deasupra. Uite cum o scriu eu, apoi urmărește-o tu!') },
  { ...urm('u', 'Acum u mic: urcăm, coborâm și facem o rotunjime jos, urcăm din nou și coborâm, cu o codiță.') },
  { ...urm('n', 'Litera n mic: urcăm, coborâm pe bastonaș, apoi facem un pod și coborâm cu o codiță.') },
  { ...urm('m', 'Litera m mic are două poduri, unul lângă altul. Încearcă!') },
  { cap: 3, ...urm('o', 'Litera o mic este un oval, ca un ou. Pornim de sus și ne învârtim spre stânga.') },
  { ...urm('a', 'Litera a mic: întâi ovalul, apoi un bastonaș lipit de el, cu o codiță.') },
  { ...urm('e', 'Litera e mic: o buclă mică, apoi ne rotunjim în jos și ieșim cu o codiță.') },
  { c: 'B', q: { text: 'Ce ne arată săgețile?', rostit: 'Ce ne arată săgețile de pe literă?', var: ['încotro mergem', 'cât de mare e litera', 'ce culoare are litera'], corect: 'încotro mergem', bine: 'Bravo! Săgețile ne arată încotro mergem cu degetul.', rau: 'Săgețile ne arată încotro mergem cu degetul.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Literele mari de mână sunt înalte: pornesc de sus, de la linia de sus. Cu ele scriem începutul numelui.', s: { obiecte: [mana('Am', 'A a', 160, 190, 90), mana('Mm', 'M m', 330, 190, 90), mana('Om', 'O o', 500, 190, 90)] } },
  { ...urm('A a', 'Litera A mare și a mic. Întâi A mare, cu linioara la mijloc, apoi a mic.') },
  { ...urm('M m', 'Acum M mare și m mic. M mare are două vârfuri.') },
  { ...urm('O o', 'O mare și o mic: un oval mare și unul mic.') },
  { cap: 5, c: 'B', q: { text: 'Pe ce linie stau toate literele?', rostit: 'Pe ce linie stau toate literele din caiet?', var: ['pe linia roșie, de jos', 'pe linia de sus', 'deasupra rândului'], corect: 'pe linia roșie, de jos', bine: 'Corect! Toate literele stau pe linia de jos.', rau: 'Toate literele stau pe linia roșie, de jos.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Care literă are două poduri?', rostit: 'Care literă de mână are două poduri?', var: ['m', 'n', 'o'], corect: 'm', bine: 'Bravo! m mic are două poduri.', rau: 'm mic are două poduri; n mic are un singur pod.' }, s: { obiecte: [mana('n', 'n', 220, 190, 110, 'n'), mana('m', 'm', 420, 190, 110, 'm')] } },
  { c: 'B', poza: 'arata', t: 'Acum ia caietul și creionul. Scrie un rând de i și un rând de o. Stai drept, ține creionul ușor și scrie fără grabă!', s: { obiecte: rand([['ca', '📒', 'caietul'], ['cr', '✏️', 'creionul'], ['st', '🪑', 'stăm drept']], 190, { m: 80 }) } },
  { cap: 6, c: 'B', poza: 'arata', t: 'Ține minte: pornim de la punctul verde, mergem după săgeți și ne oprim pe linia de jos.', s: { obiecte: [], card: { mana: 'i u n m o a e  A a  M m  O o', titlu: '⭐ Literele de mână', randuri: ['Pornim de la punctul verde', 'Mergem după săgeți', 'Toate stau pe linia de jos'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te cum scriem litera de mână în caiet.' });
  return [
    e('De unde pornim litera?', 'De unde pornim când scriem litera de mână?', 'de la punctul verde', ['de la sfârșit', 'de oriunde']),
    e('Ce ne arată săgețile?', 'Ce ne arată săgețile de pe literă?', 'încotro mergem', ['culoarea', 'mărimea']),
    e('Care literă are punct deasupra?', 'Care literă mică de mână are un punct deasupra?', 'i', ['u', 'o']),
    e('Care literă e un oval, ca un ou?', 'Care literă de mână seamănă cu un ou?', 'o', ['n', 'i']),
    e('Câte poduri are m mic?', 'Câte poduri are litera m mic?', 'două', ['unul', 'trei']),
    e('Pe ce linie stau literele?', 'Pe ce linie stau toate literele în caiet?', 'pe linia de jos', ['pe linia de sus', 'în afara rândului']),
  ];
}
