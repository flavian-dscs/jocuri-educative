// Geografie, clasa a IV-a: Activități economice – principalele produse agricole și căile de comunicație. Agricultura
// (cultivarea plantelor și creșterea animalelor); cereale (grâu, porumb) în câmpii, floarea-soarelui și sfecla de zahăr,
// cartoful, legumele; livezi și vii pe dealuri; oi și vaci pe pășunile de la munte; produsele (pâine, ulei, zahăr, lapte,
// lână). Căile de comunicație: rutiere, feroviare, navale (Dunărea, Marea Neagră, portul Constanța) și aeriene.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-agricultura-cai-comunicatie', titlu: 'Principalele produse agricole. Căi de comunicație', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-agricultura-cai-comunicatie'] };
export const CAPITOLE = ['Pornim', 'Plantele cultivate', 'Creșterea animalelor', 'Căile de comunicație', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🌾', 'câmp', 150, 150, 100), ob('s2', '🚜', 'tractor', 312, 150, 100), ob('s3', '🚆', 'tren', 474, 150, 100)];
const AGRI = [et('a0', 'AGRICULTURA', 312, 50, '#fde68a', 26), ob('a1', '🌽', 'cultivarea plantelor', 180, 170, 90), ob('a2', '🐄', 'creșterea animalelor', 444, 170, 90)];
const CEREALE = [
  ob('grau', '🌾', 'grâu', 110, 110, 70), ob('porumb', '🌽', 'porumb', 250, 110, 70), ob('floarea', '🌻', 'floarea-soarelui', 390, 110, 70), ob('sfecla', '🍠', 'sfeclă de zahăr', 530, 110, 70),
  et('g2', '→ pâine', 110, 210, '#fef3c7', 18), et('p2', '→ mălai', 250, 210, '#fef3c7', 18), et('f2', '→ ulei', 390, 210, '#fef3c7', 18), et('s4', '→ zahăr', 530, 210, '#fef3c7', 18),
  et('loc', 'mai ales în câmpii', 312, 300, '#bbf7d0', 22),
];
const DEALURI = [ob('mar', '🍎', 'livezi: meri, pruni', 170, 130, 80), ob('vie', '🍇', 'vii', 450, 130, 80), ob('cart', '🥔', 'cartofi', 170, 270, 64), ob('leg', '🍅', 'legume', 450, 270, 64)];
const ANIMALE = [
  ob('vaca', '🐄', 'vaci', 100, 120, 70), ob('oaie', '🐑', 'oi', 250, 120, 70), ob('porc', '🐖', 'porci', 390, 120, 70), ob('gaina', '🐔', 'păsări', 530, 120, 70),
  et('v2', 'lapte, carne', 100, 210, '#fef3c7', 17), et('o2', 'lână, brânză', 250, 210, '#fef3c7', 17), et('pc', 'carne', 390, 210, '#fef3c7', 17), et('g3', 'ouă, carne', 530, 210, '#fef3c7', 17),
  ob('albina', '🐝', 'albine → miere', 312, 300, 54),
];
const CAI = [
  ob('rut', '🚗', 'rutiere: șosele, autostrăzi', 160, 90, 70), ob('fer', '🚆', 'feroviare: căi ferate', 464, 90, 70),
  ob('nav', '🚢', 'navale: Dunărea, Marea Neagră', 160, 240, 70), ob('aer', '✈️', 'aeriene: aeroporturi', 464, 240, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi aflăm de unde vin pâinea, laptele și uleiul de pe masa noastră și pe ce drumuri ajung ele până la noi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Pâinea o cumpărăm de la magazin. Dar înainte de magazin, de unde vine?' },
  { c: 'B', poza: 'arata', t: 'Totul începe pe câmp și la fermă. Munca oamenilor care cultivă plantele și cresc animale se numește agricultură. Ea are două ramuri: cultivarea plantelor și creșterea animalelor.', s: { obiecte: AGRI } },
  { c: 'B', q: { text: 'Care sunt cele două ramuri ale agriculturii?', var: ['cultivarea plantelor și creșterea animalelor', 'construcția de case și de drumuri', 'pescuitul și vânătoarea'], corect: 'cultivarea plantelor și creșterea animalelor', bine: 'Corect! Agricultura înseamnă cultivarea plantelor și creșterea animalelor.', rau: 'Agricultura are două ramuri: cultivarea plantelor, pe câmp, și creșterea animalelor, la fermă sau pe pășune.' } },

  // Plantele cultivate
  { cap: 1, c: 'B', poza: 'arata', t: 'În România, cele mai cultivate plante sunt cerealele: grâul și porumbul. Din grâu facem făină și pâine, iar din porumb, mălai. Ele cresc mai ales în câmpii, unde pământul e neted și roditor.', s: { obiecte: cu(CEREALE, ['grau', 'porumb'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot în câmpii se cultivă floarea-soarelui, din semințele căreia se face uleiul, și sfecla de zahăr, din care se face zahărul.', s: { obiecte: cu(CEREALE, ['floarea', 'sfecla'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce plantă se face uleiul pe care îl folosim în bucătărie?', var: ['floarea-soarelui', 'grâul', 'sfecla de zahăr'], corect: 'floarea-soarelui', bine: 'Bravo! Uleiul se face din semințele de floarea-soarelui.', rau: 'Din grâu facem pâine, din sfeclă, zahăr. Uleiul se face din semințele de floarea-soarelui.' } },
  { c: 'B', poza: 'arata', t: 'Pe dealurile însorite sunt livezi cu meri, pruni și cireși, dar și vii, din care culegem struguri. Cartofii cresc bine în zonele mai răcoroase, iar legumele, în grădinile de lângă râuri și de lângă orașe.', s: { obiecte: DEALURI } },
  { c: 'C', poza: 'bucuros', t: 'Bunica are o livadă pe deal, cu pruni și meri. Acum știu de ce a ales dealul!' },

  // Creșterea animalelor
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua ramură a agriculturii este creșterea animalelor. Oamenii cresc vaci, oi, porci și păsări. Ele ne dau lapte, carne, ouă și lână.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Oile și vacile pasc vara pe pășunile întinse de la munte și de la deal. Din laptele lor, ciobanii fac brânză. Albinele ne dau mierea.', s: { obiecte: cu(ANIMALE, ['vaca', 'oaie'], { lumina: true }) } },
  { c: 'B', q: { text: 'De la ce animal obținem lâna?', var: ['de la oaie', 'de la porc', 'de la găină'], corect: 'de la oaie', bine: 'Corect! Lâna se obține de la oi, iar din ea se fac haine călduroase.', rau: 'Lâna este blana tunsă a oilor. Din ea se țes haine și covoare.' }, s: { obiecte: cu(ANIMALE, 'oaie', { lumina: true }) } },

  // Căile de comunicație
  { cap: 3, c: 'B', poza: 'arata', t: 'Produsele trebuie duse de la câmp și de la fermă până în orașe. Pentru asta folosim căile de comunicație, adică drumurile pe care circulă oamenii și mărfurile.', s: { obiecte: CAI } },
  { c: 'B', poza: 'arata', t: 'Pe căile rutiere, adică pe șosele și autostrăzi, merg mașinile și camioanele. Pe căile ferate merg trenurile, care duc mulți oameni și mărfuri grele.', s: { obiecte: cu(CAI, ['rut', 'fer'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe apă avem căi navale: Dunărea și Marea Neagră. Cel mai mare port al țării este Constanța, la Marea Neagră. Iar pe calea aerului zboară avioanele, care pleacă și aterizează pe aeroporturi.', s: { obiecte: cu(CAI, ['nav', 'aer'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce cale de comunicație circulă trenurile?', var: ['calea ferată', 'calea aeriană', 'calea navală'], corect: 'calea ferată', bine: 'Corect! Trenurile circulă pe calea ferată, pe șine de fier.', rau: 'Pe calea aeriană zboară avioanele, iar pe cea navală merg vapoarele. Trenurile circulă pe calea ferată.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci un vapor cu grâu pe Dunăre folosește o cale navală, iar un camion pe autostradă, o cale rutieră!' },
  { c: 'B', q: { text: 'Care este cel mai mare port al României, la Marea Neagră?', var: ['Constanța', 'Brașov', 'Cluj-Napoca'], corect: 'Constanța', bine: 'Bravo! Portul Constanța este cel mai mare port al țării.', rau: 'Brașovul și Clujul sunt departe de mare. Portul cel mare de la Marea Neagră este Constanța.' }, s: { obiecte: cu(CAI, 'nav', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre agricultură și căile de comunicație.', s: { obiecte: [], card: { titlu: '⭐ Agricultura și căile de comunicație', randuri: ['Agricultura: cultivarea plantelor și creșterea animalelor.', 'În câmpii: grâu, porumb, floarea-soarelui, sfeclă de zahăr.', 'Pe dealuri: livezi și vii. La munte: pășuni cu oi și vaci.', 'Căile de comunicație: rutiere, feroviare, navale, aeriene.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpii: cereale. Dealuri: livezi și vii. Munte: pășuni. Drumuri: rutiere, feroviare, navale, aeriene.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Din ce plantă se face pâinea?', 'grâu', ['floarea-soarelui', 'sfeclă de zahăr'], 'Din grâu se face făina, iar din făină, pâinea.'),
    e('Din sfecla de zahăr se obține:', 'zahărul', ['uleiul', 'mălaiul'], 'Numele plantei te ajută: sfecla de zahăr.'),
    e('Unde se cultivă mai ales grâul și porumbul?', 'în câmpii', ['pe vârful munților', 'în Delta Dunării'], 'Cerealele cresc mai ales pe pământul neted și roditor al câmpiilor.'),
    e('Livezile și viile se află mai ales:', 'pe dealuri', ['pe pășunile alpine', 'în mare'], 'Pe dealurile însorite cresc bine pomii și vița-de-vie.'),
    e('Avioanele circulă pe calea:', 'aeriană', ['rutieră', 'feroviară'], 'Aer înseamnă calea aeriană: avioanele pleacă de pe aeroporturi.'),
    e('Dunărea este o cale de comunicație:', 'navală', ['feroviară', 'aeriană'], 'Pe apă, adică pe râuri, fluvii și mări, circulă vapoarele: este o cale navală.'),
    e('Ce produs ne dau albinele?', 'mierea', ['lâna', 'laptele'], 'Albinele adună nectar din flori și fac miere.'),
  ];
}
