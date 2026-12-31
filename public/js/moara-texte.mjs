// ⚪ Moara: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Copilul are piesele albe (jucătorul 0), Kooli pe cele negre (jucătorul 1).
import { texteJoc } from './tabla-texte.mjs';

export const VORBE = {
  pune: 'Pune o piesă pe un punct liber.',
  muta: 'Alege o piesă și mut-o pe un punct liber de lângă ea.',
  sare: 'Ai rămas cu trei piese: acum poți sări cu o piesă pe orice punct liber!',
  atentie: 'Atenție: am două piese în linie! Oprește-mă.',
  atentieFamilie: 'Atenție la cele două piese în linie!',
  moaraTa: 'Ai făcut o moară! Alege o piesă neagră și scoate-o.',
  moaraTaFamilie: 'Moară! Alege o piesă a celuilalt și scoate-o.',
  bravoMoara: 'Ai făcut o moară! Bravo!',
  amPus: 'Am pus o piesă.',
  amMutat: 'Am mutat o piesă.',
  amSarit: 'Am sărit cu o piesă.',
  moaraMea: 'Am făcut o moară! Ți-am scos o piesă.',
  alegePiesa: 'Alege o piesă de-a ta, care are un punct liber lângă ea.',
  nuPoateScoate: 'Piesa asta e într-o moară. Alege alta.',
  start: 'Hai la o moară! Tu ai piesele albe și începi. Pune o piesă pe un punct liber.',
};

// Un pas: t, demo: { piese: { 0: [puncte albe], 1: [puncte negre] }, lumina: [puncte], mori: [indicii morilor], sageata: [de, la] },
// nota, sarcina: { q, variante, bun } sau { q, atinge: [punctele bune] }.
export const LECTII = [
  { t: 'Aceasta e tabla de moară: trei pătrate, unul în altul, legate prin linii. Piesele se pun pe puncte, acolo unde se întâlnesc liniile.', demo: { lumina: Array.from({ length: 24 }, (_, k) => k) }, nota: '24 de puncte' },
  { t: 'Fiecare are câte 9 piese. Tu ai piesele albe, eu am piesele negre. Albul începe.', demo: { piese: { 0: [], 1: [] }, mana: true }, nota: '9 albe și 9 negre' },
  { t: 'Întâi punem piesele pe tablă, pe rând, câte una, pe orice punct liber.', demo: { piese: { 0: [0, 4, 19], 1: [9, 13, 16] } }, nota: 'pe rând: o piesă albă, o piesă neagră' },
  { t: 'Trei piese de aceeași culoare, pe aceeași linie dreaptă, fac o moară!', demo: { piese: { 0: [3, 4, 5], 1: [9, 16] }, mori: [1] }, nota: 'o moară: trei albe în linie', sarcina: { q: 'Câte piese în linie fac o moară?', variante: [2, 3, 4], bun: 3 } },
  { t: 'Hai să încercăm! Ai două piese albe în linie, sus.', demo: { piese: { 0: [0, 1], 1: [9, 13] } }, sarcina: { q: 'Atinge punctul unde faci o moară!', atinge: [2] } },
  { t: 'Când faci o moară, scoți de pe tablă o piesă a celuilalt. Nu poți scoate o piesă dintr-o moară, decât dacă toate piesele lui sunt în mori.', demo: { piese: { 0: [0, 1, 2], 1: [9, 13, 20] }, mori: [0], lumina: [9, 13, 20] }, nota: 'alegi o piesă neagră și o scoți' },
  { t: 'Atenție la celălalt! Dacă are două piese în linie și al treilea punct e liber, pune-ți piesa acolo, ca să-l oprești.', demo: { piese: { 0: [4, 19], 1: [21, 22] } }, sarcina: { q: 'Atinge punctul unde mă oprești!', atinge: [23] } },
  { t: 'După ce s-au pus toate piesele, le mutăm: pe rând, o piesă merge pe un punct liber de lângă ea, de-a lungul unei linii.', demo: { piese: { 0: [1, 3, 10, 12, 19, 20, 6, 8, 15], 1: [0, 5, 9, 13, 16, 17, 18, 21, 23] }, sageata: [19, 22] }, nota: 'o piesă, un pas, pe linie' },
  { t: 'Piesa albă luminată vrea să meargă mai departe.', demo: { piese: { 0: [4, 10, 15], 1: [1, 3, 9, 16] }, lumina: [4] }, sarcina: { q: 'Atinge un punct unde poate merge piesa luminată!', atinge: [5, 7] } },
  { t: 'Poți face o moară și mutând o piesă: o scoți din linie, iar la mutarea următoare o aduci înapoi și faci din nou moara!', demo: { piese: { 0: [6, 7, 12], 1: [3, 18, 21] }, sageata: [12, 8] }, nota: 'moara se poate face de mai multe ori' },
  { t: 'Când cineva rămâne cu trei piese, poate sări cu o piesă pe orice punct liber. Pierde cine rămâne cu două piese sau nu mai poate muta. Hai să jucăm!', demo: { piese: { 0: [0, 13, 19], 1: [3, 4, 9, 16] }, sageata: [13, 5] }, nota: '🎓 cu trei piese, sari oriunde' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
