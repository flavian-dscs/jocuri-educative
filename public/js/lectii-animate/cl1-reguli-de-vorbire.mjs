// Comunicare în limba română, clasa I: regulile unei discuții – vorbim pe rând, cerem cuvântul politicos,
// ascultăm activ (întrebări despre ce s-a spus), vorbim potrivit de tare și rămânem la subiect. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-reguli-de-vorbire', titlu: 'Vorbim pe rând și rămânem la subiect', icon: '🗣️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-reguli-de-vorbire'] };
export const CAPITOLE = ['Pornim', 'Pe rând', 'Ascultăm', 'La subiect', 'Regula'];

const scena = (e, w, m = 28) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const SUB = { k: 'sub', w: 'Subiectul: toamna 🍂', box: true, bg: '#fde68a', m: 28, x: 312, y: 60 };
const TOAMNA = coloanaCuv([['t1', 'Toamna cad frunzele.'], ['t2', 'Toamna culegem struguri.'], ['t3', 'Eu am o bicicletă nouă.']], 160, { m: 26 }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm regulile unei discuții bune: vorbim pe rând, ascultăm și rămânem la subiect.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să rămâi la subiect?' },
  { c: 'B', poza: 'bucuros', t: 'Afli imediat! Mai întâi ne amintim primele două reguli și învățăm ceva nou despre ele.', s: { obiecte: scena('🧒💬👧', 'O discuție bună') } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La oră ridicăm mâna. Între prieteni, așteptăm să termine celălalt, apoi cerem cuvântul: Pot să spun și eu ceva?', s: { obiecte: scena('✋', 'Pot să spun și eu ceva?', 24) } },
  { c: 'B', poza: 'arata', t: 'Dacă am întrerupt pe cineva din greșeală, ne cerem scuze: Scuze, te-am întrerupt. Continuă, te rog!', s: { obiecte: scena('🙊', 'Scuze, continuă, te rog!', 24) } },
  { c: 'B', q: { text: 'L-ai întrerupt pe un coleg. Ce spui?', var: ['Scuze, continuă!', 'Ascultă-mă pe mine!', 'Nu mai vorbi!'], corect: 'Scuze, continuă!', bine: 'Bravo! Ne cerem scuze și îl lăsăm să termine.', rau: 'Ne cerem scuze și îl lăsăm să termine: Scuze, continuă!' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când ascultăm, ne uităm la cel care vorbește și dăm din cap. La sfârșit putem pune o întrebare despre ce a spus.', s: { obiecte: scena('👀', 'Privesc și ascult.') } },
  { c: 'B', poza: 'arata', t: 'Vorbim nici prea tare, nici prea încet, ca să ne audă toți fără să strigăm.', s: { obiecte: scena('🔉', 'Nici tare, nici încet.') } },
  { c: 'B', q: { text: 'Colegul îți povestește despre cățelul lui. Ce întrebare arată că l-ai ascultat?', var: ['Cum îl cheamă?', 'Ce mâncăm azi?', 'Unde e mingea?'], corect: 'Cum îl cheamă?', bine: 'Corect! Întrebarea e chiar despre cățelul lui.', rau: 'Întrebăm ceva despre ce ne-a povestit: Cum îl cheamă pe cățel?' }, s: { obiecte: [{ k: 'em', e: '🐶', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum regula nouă. Subiectul este lucrul despre care vorbim. Dacă vorbim despre toamnă, spunem lucruri despre toamnă.', s: { obiecte: [SUB, { k: 'em', e: '🍂', x: 312, y: 220, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă trei propoziții: Toamna cad frunzele. Toamna culegem struguri. Eu am o bicicletă nouă. Care nu se potrivește?', s: { obiecte: [SUB, ...TOAMNA] } },
  { c: 'C', poza: 'gandeste', t: 'Bicicleta! Nu are legătură cu toamna.', s: { obiecte: [SUB, ...cu(TOAMNA, 't3', { tai: true })] } },
  { c: 'B', q: { text: 'Vorbim despre animalele de la fermă. Ce se potrivește?', var: ['Vaca ne dă lapte.', 'Am o minge roșie.', 'Mâine plouă.'], corect: 'Vaca ne dă lapte.', bine: 'Bravo! Ai rămas la subiect: vaca e un animal de la fermă.', rau: 'Subiectul e ferma, deci vorbim despre animale: Vaca ne dă lapte.' }, s: { obiecte: [{ k: 'sub', w: 'Subiectul: ferma 🐄', box: true, bg: '#fde68a', m: 28, x: 312, y: 60 }, { k: 'em', e: '🐄🐖🐔', x: 312, y: 220, m: 90 }] } },
  { c: 'B', q: { text: 'Vorbim despre școală. Ce NU se potrivește?', rostit: 'Vorbim despre școală. Ce nu se potrivește?', var: ['Mi-e poftă de pizza.', 'Învățăm să citim.', 'Clasa noastră e mare.'], corect: 'Mi-e poftă de pizza.', bine: 'Corect! Pizza nu are legătură cu școala.', rau: 'Pizza nu are legătură cu școala. Celelalte vorbesc despre școală.' }, s: { obiecte: [{ k: 'sub', w: 'Subiectul: școala 🏫', box: true, bg: '#fde68a', m: 28, x: 312, y: 60 }, { k: 'em', e: '🏫', x: 312, y: 220, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile unei discuții bune.', s: { obiecte: [], card: { titlu: '⭐ O discuție bună', randuri: ['Vorbim pe rând și nu întrerupem.', 'Ascultăm și punem întrebări.', 'Rămânem la subiect.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vorbim pe rând, ascultăm și rămânem la subiect.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum ceri cuvântul între prieteni?', null, 'Pot să spun ceva?', ['Tăceți toți!', 'Ascultați-mă acum!']),
    e('Ce este subiectul unei discuții?', null, 'lucrul despre care vorbim', ['un joc', 'o pedeapsă']),
    e('Subiectul: iarna. Ce se potrivește?', 'Subiectul este iarna. Ce se potrivește?', 'Afară ninge.', ['Am un pește.', 'Pisica doarme.']),
    e('Subiectul: fructele. Ce NU se potrivește?', 'Subiectul este fructele. Ce nu se potrivește?', 'Mașina e albastră.', ['Mărul e dulce.', 'Pera e zemoasă.']),
    e('Cum vorbim în clasă?', null, 'nici tare, nici încet', ['foarte tare', 'în șoaptă']),
    e('Cum arăți că asculți?', null, 'mă uit la el', ['mă întorc cu spatele', 'vorbesc peste el']),
  ];
}
