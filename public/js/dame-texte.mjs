// 🔴 Damele: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Copilul are piesele albe (jos), Kooli pe cele negre (sus).
import { texteJoc } from './tabla-texte.mjs';

export const VORBE = {
  alege: 'Alege o piesă de-a ta, apoi căsuța unde merge.',
  trebuieSari: 'Poți sări peste o piesă de-a mea! Săritura e obligatorie.',
  trebuieSariFamilie: 'Poți sări peste o piesă! Săritura e obligatorie.',
  maiSari: 'Mai poți sări! Continuă săritura.',
  nuPoate: 'Piesa asta nu poate muta acum. Alege una luminată.',
  bravoLuat: 'Bravo! Ai sărit și ai luat o piesă!',
  bravoMulte: 'Super! Ai luat mai multe piese dintr-o mutare!',
  bravoDama: 'Ai o damă! Acum merge și înapoi.',
  amMutat: 'Am mutat o piesă.',
  amLuat: 'Am sărit peste piesa ta.',
  amDama: 'Am și eu o damă!',
  start: 'Hai la dame! Tu ai piesele albe și începi. Alege o piesă și mut-o înainte.',
};

const P = (r, c) => r * 8 + c;
const START = Object.fromEntries([...Array(64).keys()].filter((k) => (Math.floor(k / 8) + (k % 8)) % 2 === 1 && (k < 24 || k >= 40)).map((k) => [k, k < 24 ? 1 : 0]));
// Un pas: t, demo: { piese: { căsuță: piesă }, lumina, tinte, drum: [căsuțe] }, nota, sarcina.
export const LECTII = [
  { t: 'Aceasta e tabla de dame: 8 pe 8 căsuțe, ca la șah. Jucăm doar pe căsuțele închise la culoare.', demo: { piese: {} , toateNegre: true }, nota: '32 de căsuțe pe care se joacă' },
  { t: 'Fiecare are 12 piese, pe primele trei rânduri. Tu ai piesele albe, jos; eu am piesele negre, sus. Albul începe.', demo: { piese: START }, nota: '12 albe și 12 negre' },
  { t: 'O piesă merge un pas în diagonală, înainte, pe o căsuță liberă.', demo: { piese: { [P(5, 2)]: 0, [P(2, 5)]: 1 }, lumina: [P(5, 2)] }, sarcina: { q: 'Atinge o căsuță unde poate merge piesa albă!', atinge: [P(4, 1), P(4, 3)] } },
  { t: 'Dacă lângă piesa ta, în diagonală, e o piesă a mea și în spatele ei e liber, sari peste ea și o scoți de pe tablă!', demo: { piese: { [P(5, 2)]: 0, [P(4, 3)]: 1 }, drum: [P(5, 2), P(3, 4)] }, nota: 'săritura: peste piesa neagră' },
  { t: 'Hai să încercăm! Piesa ta poate sări.', demo: { piese: { [P(4, 5)]: 0, [P(3, 4)]: 1, [P(1, 6)]: 1 }, lumina: [P(4, 5)] }, sarcina: { q: 'Atinge căsuța unde aterizezi după săritură!', atinge: [P(2, 3)] } },
  { t: 'Săritura e obligatorie: dacă poți sări peste o piesă, trebuie să sari.', demo: { piese: { [P(5, 4)]: 0, [P(4, 5)]: 1, [P(6, 1)]: 0 }, lumina: [P(5, 4)] }, sarcina: { q: 'Poți sări peste o piesă. Ce faci?', variante: ['Sar peste ea', 'Mut altă piesă'], bun: 'Sar peste ea' } },
  { t: 'Dacă după o săritură poți sări din nou, sari mai departe, în lanț! Așa iei mai multe piese dintr-o mutare.', demo: { piese: { [P(6, 1)]: 0, [P(5, 2)]: 1, [P(3, 4)]: 1 }, drum: [P(6, 1), P(4, 3), P(2, 5)] }, nota: 'două piese luate dintr-o mutare' },
  { t: 'Când piesa ta ajunge pe ultimul rând, de partea mea, devine damă și primește o coroană.', demo: { piese: { [P(1, 2)]: 0, [P(0, 5)]: 3 }, drum: [P(1, 2), P(0, 1)] }, nota: '👑 dama' },
  { t: 'Dama merge și sare câte o căsuță, în toate diagonalele: și înainte, și înapoi.', demo: { piese: { [P(4, 3)]: 2 }, tinte: [P(3, 2), P(3, 4), P(5, 2), P(5, 4)] }, sarcina: { q: 'În câte direcții poate merge dama?', variante: [2, 4, 8], bun: 4 } },
  { t: 'Câștigă cine ia toate piesele celuilalt sau îl lasă fără nicio mutare.', demo: { piese: { [P(2, 3)]: 2, [P(5, 6)]: 0, [P(0, 7)]: 1 } }, nota: '🏆 fără piese sau fără mutări' },
  { t: 'La joc, piesele care pot muta se luminează, iar căsuțele unde pot merge au un punct verde. Hai să jucăm!', demo: { piese: START, lumina: [P(5, 0), P(5, 2), P(5, 4), P(5, 6)] }, nota: '🎓' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
