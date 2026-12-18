// Dezvoltare personală, clasa pregătitoare: Reguli de comunicare în clasă – vorbim pe rând, ascultăm. Profesor: Inimi.
import { coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-reguli-comunicare', titlu: 'Vorbim pe rând și ne ascultăm', icon: '✋', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-reguli-de-comunicare'] };
export const CAPITOLE = ['Pornim', 'Ridicăm mâna', 'Ascultăm', 'Regulile'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Ce s-ar întâmpla dacă toți copiii din clasă ar vorbi deodată?' },
  { c: 'C', poza: 'gandeste', t: 'Nu s-ar mai înțelege nimic!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! De aceea, când vrem să spunem ceva la oră, ridicăm mâna și așteptăm să ne vină rândul.', s: { obiecte: [{ k: 'd', e: '🙋', x: 312, y: 130, m: 140 }, { k: 'w', w: 'Ridic mâna', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Știi răspunsul la oră. Ce faci?', var: ['ridic mâna', 'strig tare', 'mă ridic pe bancă'], corect: 'ridic mâna', bine: 'Bravo! Ridici mâna și aștepți.', rau: 'Când știi răspunsul, ridici mâna și aștepți.' }, s: { obiecte: [{ k: 'd', e: '💡', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când vorbește un coleg, îl ascultăm cu atenție, ne uităm la el și nu-l întrerupem.', s: { obiecte: [{ k: 'd', e: '👂', x: 312, y: 130, m: 130 }, { k: 'w', w: 'Ascult', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă vrem să adăugăm ceva, așteptăm până termină el. Putem spune: Eu cred altfel, și explicăm de ce.' },
  { c: 'B', q: { text: 'Colegul tău spune o poveste. Ce faci?', var: ['îl ascult', 'vorbesc peste el', 'râd de el'], corect: 'îl ascult', bine: 'Corect! Îl ascultăm până termină.', rau: 'Când vorbește un coleg, îl ascultăm.' }, s: { obiecte: [{ k: 'd', e: '📖', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Nu ești de acord cu ideea colegului. Ce spui?', var: ['Eu cred altfel.', 'Ești prost!', 'Taci!'], corect: 'Eu cred altfel.', bine: 'Bravo! Spunem ce credem, fără să jignim.', rau: 'Spunem frumos: Eu cred altfel. Nu jignim colegul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte regulile noastre de vorbit în clasă.', s: { obiecte: [], card: { titlu: '⭐ Cum vorbim în clasă', randuri: ['Ridic mâna', 'Vorbim pe rând', 'Ascult și nu întrerup'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ridicăm mâna, vorbim pe rând, ascultăm până termină colegul și nu jignim.' });
  return [
    e('🙋 Vreau să vorbesc la oră:', 'Vreau să vorbesc la oră. Ce fac?', 'ridic mâna', ['strig', 'bat în bancă']),
    e('Cât timp vorbește doamna învățătoare...', null, 'ascult', ['vorbesc cu colegul', 'cânt']),
    e('Colegul n-a terminat ce spunea. Eu...', null, 'aștept', ['îl întrerup', 'plec']),
    e('Ce spunem când nu suntem de acord?', null, 'Eu cred altfel.', ['Nu știi nimic!', 'Taci!']),
    e('Câți copii vorbesc odată?', null, 'unul', ['toți', 'nimeni']),
  ];
}
