// Comunicare în limba română, clasa pregătitoare: Personajele poveștilor (trăsături, comportament). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-personajele', titlu: 'Personajele poveștilor: cum sunt, ce fac', icon: '🐺', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-personajele'] };
export const CAPITOLE = ['Pornim', 'Capra cu trei iezi', 'Scufița Roșie', 'Ursul și vulpea', 'Regula'];

const pers = (k, e, l, x, y = 130, m = 80) => ({ k, e, l, x, y, m });
const trasatura = (k, w, x, y = 280) => ({ k, w, box: true, m: 24, x, y, bg: '#fde68a' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi vorbim despre personajele poveștilor: cum sunt și ce fac.' },
  { c: 'C', poza: 'gandeste', t: 'Personajele sunt cei din povești?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Personajele sunt oamenii sau animalele despre care se povestește. În povestea Capra cu trei iezi, personajele sunt capra, cei trei iezi și lupul.', s: { obiecte: [pers('c', '🐐', 'capra', 140), pers('i', '🐐🐐🐐', 'iezii', 312, 140, 46), pers('l', '🐺', 'lupul', 484)] } },
  { c: 'B', poza: 'arata', t: 'Capra este grijulie: îi învață pe iezi să nu deschidă ușa nimănui. Lupul este viclean: se preface că este capra.', s: { obiecte: [pers('c', '🐐', 'capra', 140), pers('i', '🐐🐐🐐', 'iezii', 312, 140, 46), pers('l', '🐺', 'lupul', 484), trasatura('t1', 'grijulie', 140), trasatura('t2', 'viclean', 484)] } },
  { c: 'B', q: { text: '🐺 Cum este lupul din poveste?', rostit: 'Cum este lupul din poveste?', var: ['viclean', 'grijuliu', 'harnic'], corect: 'viclean', bine: 'Bravo! Lupul este viclean: îi păcălește pe iezi.', rau: 'Lupul se preface că e capra: este viclean.' }, s: { obiecte: [pers('l', '🐺', 'lupul', 312, 150, 120)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În povestea Scufița Roșie, o fetiță duce un coș cu bunătăți bunicii. Este bună, dar neascultătoare: se oprește din drum și vorbește cu lupul, deși mama i-a spus să nu se oprească.', s: { obiecte: [pers('s', '👧', 'Scufița Roșie', 140), pers('k', '🧺', 'coșul', 312), pers('b', '👵', 'bunica', 484), trasatura('t3', 'bună', 140, 260), trasatura('t4', 'neascultătoare', 140, 315)] } },
  { c: 'B', q: { text: 'De ce a greșit Scufița Roșie?', var: ['a vorbit cu un străin, lupul', 'a dus mâncare bunicii', 'și-a iubit bunica'], corect: 'a vorbit cu un străin, lupul', bine: 'Corect! Nu vorbim cu străinii și ascultăm sfatul părinților.', rau: 'Greșeala ei a fost că s-a oprit să vorbească cu lupul, un străin.' }, s: { obiecte: [pers('s', '👧', 'Scufița Roșie', 200, 150, 110), pers('l', '🐺', 'lupul', 424, 150, 110)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu nu vorbesc cu străinii și ascult sfaturile părinților!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'În povestea Ursul păcălit de vulpe, vulpea este șireată. Ursul este lacom și o crede: își bagă coada în lac ca să prindă pești, iar coada îi îngheață.', s: { obiecte: [pers('v', '🦊', 'vulpea', 200, 130, 100), pers('u', '🐻', 'ursul', 424, 130, 100), trasatura('t5', 'șireată', 200), trasatura('t6', 'lacom', 424)] } },
  { c: 'B', q: { text: '🦊 Cum este vulpea din poveste?', rostit: 'Cum este vulpea din poveste?', var: ['șireată', 'fricoasă', 'leneșă'], corect: 'șireată', bine: 'Bravo! Vulpea e șireată: l-a păcălit pe urs.', rau: 'Vulpea l-a păcălit pe urs: este șireată.' }, s: { obiecte: [pers('v', '🦊', 'vulpea', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Ce fel de personaj ți-ar plăcea să ai ca prieten?', var: ['unul care ajută și spune adevărul', 'unul care îi păcălește pe alții', 'unul care minte'], corect: 'unul care ajută și spune adevărul', bine: 'Minunat! Prietenii buni ne ajută și spun adevărul.', rau: 'Un prieten bun ajută și spune adevărul, nu păcălește.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la fiecare personaj spunem cum este și ce face, apoi ne gândim dacă a făcut bine sau rău.', s: { obiecte: [], card: { titlu: '⭐ Personajele', randuri: ['Cine este în poveste?', 'Cum este: grijuliu, viclean, curajos?', 'Ce face? A făcut bine sau rău?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gândește-te la ce face personajul în poveste.' });
  return [
    e('Câți iezi are capra?', 'trei', ['doi', 'cinci']),
    e('Cine se preface că este capra?', 'lupul', ['ursul', 'vulpea']),
    e('La cine merge Scufița Roșie?', 'la bunica ei', ['la școală', 'la mare']),
    e('Cum este un personaj care îi ajută pe ceilalți?', 'bun', ['rău', 'lacom']),
    e('Cine l-a păcălit pe urs?', 'vulpea', ['lupul', 'capra']),
    e('Un personaj care nu se teme de nimic este:', 'curajos', ['fricos', 'leneș']),
  ];
}
