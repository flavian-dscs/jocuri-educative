// ⚫ Cinci la rând: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Copilul are piesele albe, Kooli pe cele negre.
import { texteJoc } from './tabla-texte.mjs';

export const VORBE = {
  pune: 'Pune o piesă pe o căsuță liberă.',
  castigi: 'Poți face cinci la rând! Caută căsuța.',
  opreste: 'Atenție! Am patru în rând. Oprește-mă!',
  opresteTrei: 'Atenție la rândul meu de trei! Pune o piesă la un capăt.',
  opresteFamilie: 'Atenție la rândul celuilalt!',
  amPus: 'Am pus o piesă.',
  amOprit: 'Te-am oprit!',
  ocupata: 'Căsuța e ocupată. Alege una liberă.',
  start: 'Hai la Cinci la rând! Tu ai piesele albe și începi. Pune o piesă pe o căsuță liberă.',
};

const N = 9;
const P = (r, c) => r * N + c;
const piese = (albe, negre) => Object.fromEntries([...albe.map((k) => [k, 0]), ...negre.map((k) => [k, 1])]);
// Un pas: t, demo: { N, piese: { căsuță: 0/1 }, lumina: [căsuțe] }, nota, sarcina.
export const LECTII = [
  { t: 'Aceasta e tabla pentru Cinci la rând: o grilă cu căsuțe. Pe rând, fiecare pune câte o piesă pe o căsuță liberă.', demo: { N, piese: {} }, nota: 'piesele nu se mai mută' },
  { t: 'Tu ai piesele albe, eu am piesele negre. Albul începe, de obicei la mijloc.', demo: { N, piese: piese([P(4, 4)], [P(3, 5)]) }, nota: 'o piesă albă, o piesă neagră, pe rând' },
  { t: 'Câștigă cine face primul un rând de cinci piese ale lui: orizontal, vertical sau în diagonală.', demo: { N, piese: piese([P(4, 2), P(4, 3), P(4, 4), P(4, 5), P(4, 6)], [P(3, 3), P(5, 4), P(3, 5)]), lumina: [P(4, 2), P(4, 3), P(4, 4), P(4, 5), P(4, 6)] }, sarcina: { q: 'Câte piese trebuie să ai în rând?', variante: [3, 4, 5], bun: 5 } },
  { t: 'Hai să încercăm! Ai patru piese albe în rând, iar la un capăt te-am oprit eu.', demo: { N, piese: piese([P(2, 3), P(3, 3), P(4, 3), P(5, 3)], [P(1, 3), P(4, 4), P(3, 5)]) }, sarcina: { q: 'Atinge căsuța unde faci cinci la rând!', atinge: [P(6, 3)] } },
  { t: 'Rândul poate fi și în diagonală, ca o scară.', demo: { N, piese: piese([P(2, 2), P(3, 3), P(4, 4), P(5, 5), P(6, 6)], [P(2, 3), P(4, 3), P(5, 4)]), lumina: [P(2, 2), P(3, 3), P(4, 4), P(5, 5), P(6, 6)] }, nota: 'cinci în diagonală' },
  { t: 'Atenție la mine! Când am trei piese în rând și ambele capete sunt libere, oprește-mă: pune o piesă la un capăt.', demo: { N, piese: piese([P(5, 3), P(6, 5)], [P(4, 3), P(4, 4), P(4, 5)]) }, sarcina: { q: 'Atinge o căsuță unde mă oprești!', atinge: [P(4, 2), P(4, 6)] } },
  { t: 'Dacă am patru în rând, trebuie să mă oprești imediat, altfel câștig!', demo: { N, piese: piese([P(1, 1), P(4, 3)], [P(2, 2), P(3, 3), P(4, 4), P(5, 5)]) }, sarcina: { q: 'Atinge căsuța unde mă oprești!', atinge: [P(6, 6)] } },
  { t: 'Cel mai bine e să faci două rânduri deodată: pe amândouă nu le pot opri!', demo: { N, piese: piese([P(4, 3), P(4, 4), P(2, 5), P(3, 5)], [P(3, 3), P(5, 6), P(3, 2), P(6, 1)]), lumina: [P(4, 5)] }, nota: 'piesa de aici face două rânduri de trei' },
  { t: 'Dacă se umple toată tabla și nimeni n-a făcut cinci la rând, e egalitate.', demo: { N: 7, piese: {} }, nota: '🤝 egalitate' },
  { t: 'La grădiniță jucăm pe o tablă de 7 pe 7, iar la școală pe una de 9 pe 9. Hai să jucăm!', demo: { N: 7, piese: { 24: 0 } }, nota: '🎓' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
