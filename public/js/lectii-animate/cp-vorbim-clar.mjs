// Comunicare în limba română, clasa pregătitoare: Vorbim clar (onomatopee, numărători, frământări de limbă). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-vorbim-clar', titlu: 'Vorbim clar: onomatopee, numărători și frământări de limbă', icon: '🗣️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-vorbim-clar'] };
export const CAPITOLE = ['Pornim', 'Onomatopee', 'Numărătoarea', 'Frământări', 'Regula'];

const A = (n) => `animale/${n}.mp3`;
const ANIMALE = rand([['pis', '🐱', 'miau'], ['cat', '🐶', 'ham-ham'], ['rat', '🦆', 'mac-mac'], ['vac', '🐮', 'muu']], 150, { m: 80 });
const unul = (e, w) => [{ k: 'u', e, x: 312, y: 130, m: 120 }, ...(w ? [{ k: 'w', w, box: true, m: 34, x: 312, y: 280, bg: '#fef9c3' }] : [])];
const cu = (k) => ANIMALE.map((o) => (o.k === k ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu sunetele și cuvintele, ca să vorbim clar și frumos.' },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Ce jocuri facem?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, onomatopeele: cuvinte care imită sunetele. Pisica face miau, cățelul ham-ham, rața mac-mac, vaca muu.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Ascultă pisica! Miau, miau!', sunet: A('pisica'), s: { obiecte: cu('pis') } },
  { c: 'B', poza: 'arata', t: 'Și rața: mac-mac, mac-mac!', sunet: A('rata'), s: { obiecte: cu('rat') } },
  { c: 'B', q: { text: 'Ascultă! Cine face acest sunet?', rostit: 'Ascultă! Cine face acest sunet?', sunet: A('vaca'), var: ['🐮', '🦆', '🐱'], corect: '🐮', bine: 'Bravo! Vaca face muu.', rau: 'Muu face vaca.' }, s: { obiecte: unul('👂') } },
  { c: 'B', q: { text: 'Ascultă! Ce sunet face ceasul?', rostit: 'Ascultă! Ce sunet face ceasul?', sunet: A('ceas'), var: ['tic-tac', 'cucu', 'ham-ham'], corect: 'tic-tac', bine: 'Corect! Ceasul face tic-tac.', rau: 'Ceasul face tic-tac, tic-tac.' }, s: { obiecte: unul('⏰') } },
  { c: 'B', q: { text: 'Ascultă! Ce pasăre cântă așa?', rostit: 'Ascultă! Ce pasăre cântă așa?', sunet: A('cuc'), var: ['cucul', 'rața', 'găina'], corect: 'cucul', bine: 'Bravo! Cucul face cucu, cucu.', rau: 'Cucu, cucu face cucul.' }, s: { obiecte: unul('🌳') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o numărătoare, ca la joacă: Unu, doi, trei, prinde-mă dacă vrei! Patru, cinci, șase, fugi până acasă!', s: { obiecte: [{ k: 'n', w: '1 · 2 · 3', box: true, m: 36, x: 312, y: 120, bg: '#dbeafe' }, { k: 'n2', w: '4 · 5 · 6', box: true, m: 36, x: 312, y: 240, bg: '#dbeafe' }] } },
  { c: 'C', poza: 'bucuros', t: 'Unu, doi, trei, prinde-mă dacă vrei!' },
  { c: 'B', q: { text: 'Completează: Unu, doi, trei, prinde-mă dacă...', rostit: 'Completează: unu, doi, trei, prinde-mă dacă...', var: ['vrei', 'poți', 'mergi'], corect: 'vrei', bine: 'Bravo! Trei rimează cu vrei.', rau: 'Unu, doi, trei, prinde-mă dacă vrei!' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultimul joc: frământările de limbă. Le spunem încet și clar, apoi tot mai repede. Ascultă: Șase sași în șase saci.', s: { obiecte: unul('🗣️', 'Șase sași în șase saci.') } },
  { c: 'C', poza: 'gandeste', t: 'Șase sași în șase saci... e greu, dar îmi iese!' },
  { c: 'B', q: { text: 'Ce sunete se repetă în: Șase sași în șase saci?', rostit: 'Ce sunete se repetă în: Șase sași în șase saci?', var: ['ș și s', 'm și n', 'b și p'], corect: 'ș și s', bine: 'Corect! Sunetele ș și s.', rau: 'Ascultă: șase, sași, saci. Se repetă ș și s.' }, s: { obiecte: unul('🗣️', 'Șase sași în șase saci.') } },
  { c: 'B', poza: 'arata', t: 'Încă una, cu sunetul c: Capra calcă piatra, piatra crapă-n patru.', s: { obiecte: [{ k: 'u', e: '🐐', x: 312, y: 130, m: 110 }, { k: 'w', w: 'Capra calcă piatra.', box: true, m: 32, x: 312, y: 280, bg: '#fef9c3' }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ca să vorbim clar, deschidem bine gura și rostim fiecare sunet. Exersăm cu onomatopee și frământări.', s: { obiecte: [], card: { titlu: '⭐ Vorbim clar', randuri: ['Onomatopee: miau, ham-ham, tic-tac.', 'Numărători: unu, doi, trei...', 'Frământări: încet, apoi repede.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, extra = {}) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ascultă bine sunetul și gândește-te cine îl face.', ...extra });
  return [
    e('Ascultă! Cine face acest sunet?', '🐶', ['🐮', '🦆'], { sunet: A('caine'), rostit: 'Ascultă! Cine face acest sunet?' }),
    e('Ascultă! Cine face acest sunet?', '🦆', ['🐱', '🐮'], { sunet: A('rata'), rostit: 'Ascultă! Cine face acest sunet?' }),
    e('Ce face pisica?', 'miau', ['muu', 'mac-mac']),
    e('Ce face ceasul?', 'tic-tac', ['cucu', 'ham']),
    e('Completează: Patru, cinci, șase, fugi până...', 'acasă', ['afară', 'la școală']),
    e('Cum spunem o frământare de limbă la început?', 'încet și clar', ['în șoaptă', 'cu gura închisă']),
  ];
}
