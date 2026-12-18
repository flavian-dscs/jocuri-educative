// Matematică și explorarea mediului, clasa a II-a: Delta Dunării (brațele Dunării, rezervația biosferei, stuf, canale, pelicani) și Marea Neagră (apă sărată, delfini, meduze, plajă). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-delta-marea-neagra', titlu: 'Delta Dunării și Marea Neagră', icon: '🌊', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-delta-marea-neagra'] };
export const CAPITOLE = ['Pornim', 'Delta Dunării', 'Viața în deltă', 'Marea Neagră', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, m, x, y, bg });
// harta simplă: Dunărea se desface în trei brațe care ajung la mare
const HARTA = [
  et('du', 'Dunărea', 100, 200, '#bfdbfe', 24),
  { k: 's1', w: '↗', x: 200, y: 140, m: 36 }, { k: 's2', w: '➜', x: 200, y: 200, m: 36 }, { k: 's3', w: '↘', x: 200, y: 260, m: 36 },
  et('b1', 'Chilia', 310, 100, '#bbf7d0'), et('b2', 'Sulina', 310, 200, '#bbf7d0'), et('b3', 'Sfântu Gheorghe', 310, 300, '#bbf7d0'),
  et('ma', '🌊 Marea Neagră', 520, 200, '#93c5fd', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim cu barca pe Dunăre, până la Marea Neagră.' },
  { c: 'C', poza: 'bucuros', t: 'Cu barca? Super! Pornim!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dunărea este un fluviu mare. Înainte să ajungă la mare, ea se desface în trei brațe: Chilia, Sulina și Sfântu Gheorghe.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Ținutul dintre brațe, plin de canale, lacuri și stuf, se numește Delta Dunării. Este una dintre cele mai mari delte din Europa.', s: { obiecte: HARTA.map((o) => (['b1', 'b2', 'b3'].includes(o.k) ? { ...o, lumina: true } : o)), creta: ['Delta Dunării'], cretaY: 370 } },
  { c: 'B', poza: 'arata', t: 'Delta este o rezervație a biosferei. Asta înseamnă că plantele și animalele de aici sunt ocrotite de lege, ca să trăiască în liniște.', s: { obiecte: [{ k: 'rz', e: '🛡️', l: 'rezervație a biosferei', x: 312, y: 160, m: 120 }], creta: [] } },
  { c: 'B', q: { text: 'În câte brațe se desface Dunărea?', var: ['trei', 'două', 'cinci'], corect: 'trei', bine: 'Bravo! Chilia, Sulina și Sfântu Gheorghe.', rau: 'Dunărea are trei brațe: Chilia, Sulina și Sfântu Gheorghe.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În deltă se circulă mai mult cu barca, pe canale. Pe maluri cresc întinderi mari de stuf, iar pe ape plutesc nuferi.', s: { obiecte: rand([['v1', '🛶', 'barca'], ['v2', '🌾', 'stuful'], ['v3', '🪷', 'nufărul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Aici trăiește pelicanul, o pasăre mare și albă, cu o pungă de piele sub cioc. Cu ea prinde peștii din apă, ca într-o plasă.', s: { obiecte: [{ k: 'pe', e: '🐦', l: 'pelicanul', x: 220, y: 150, m: 120 }, { k: 'ps', e: '🐟', l: 'peștele', x: 430, y: 170, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'În deltă mai trăiesc lebede, egrete, cormorani și multe alte păsări. În ape sunt pești: crapul, somnul și știuca.', s: { obiecte: rand([['p1', '🦢', 'lebăda'], ['p2', '🐟', 'crapul'], ['p3', '🐟', 'somnul'], ['p4', '🐟', 'știuca']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce pasăre are o pungă sub cioc?', var: ['pelicanul', 'vrabia', 'bufnița'], corect: 'pelicanul', bine: 'Corect! Pelicanul prinde peștii cu punga de sub cioc.', rau: 'Pelicanul este pasărea cu pungă sub cioc. Trăiește în deltă.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să rup un nufăr, ca amintire?' },
  { c: 'B', poza: 'arata', t: 'Nu! În deltă nu rupem plante, nu speriem păsările și nu aruncăm nimic în apă. Amintirea o luăm cu o fotografie.', s: { obiecte: [{ k: 'nu', e: '🪷', x: 200, y: 150, m: 90, tai: true }, { k: 'fo', e: '📷', l: 'o fotografie', x: 424, y: 150, m: 90 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Apa Dunării ajunge în Marea Neagră. Apa mării este sărată, de aceea nu se bea. Pe țărm sunt plaje cu nisip.', s: { obiecte: rand([['m1', '🌊', 'apă sărată'], ['m2', '🏖️', 'plaja']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'În Marea Neagră trăiesc delfini, care respiră cu plămâni și ies la suprafață să ia aer. Mai sunt meduze, scoici, crabi și pești.', s: { obiecte: [...rand([['n1', '🐬', 'delfinul'], ['n2', '🐚', 'scoica'], ['n3', '🦀', 'crabul'], ['n4', '🐟', 'peștele']], 130, { m: 72 }), et('n5', 'și meduze', 312, 290, '#e9d5ff')] } },
  { c: 'B', poza: 'arata', t: 'Pe plajă, pescărușii zboară deasupra valurilor. Meduzele nu le atingem, pentru că unele pot înțepa ușor pielea.', s: { obiecte: [{ k: 'pc', e: '🐦', l: 'pescărușul', x: 200, y: 140, m: 90 }, et('n5', 'meduzele nu le atingem', 424, 150, '#e9d5ff')] } },
  { c: 'B', q: { text: 'Cum este apa Mării Negre?', var: ['sărată', 'dulce', 'fierbinte'], corect: 'sărată', bine: 'Bravo! Apa mării este sărată și nu se bea.', rau: 'Apa mării este sărată. Apa dulce e în râuri și lacuri.' } },
  { c: 'B', q: { text: 'Unde se varsă Dunărea?', var: ['în Marea Neagră', 'într-un lac', 'în munți'], corect: 'în Marea Neagră', bine: 'Corect! Prin cele trei brațe, Dunărea se varsă în Marea Neagră.', rau: 'Dunărea trece prin deltă și se varsă în Marea Neagră.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Delta Dunării este o comoară ocrotită, iar Marea Neagră are apă sărată și viețuitoare minunate.', s: { obiecte: [], card: { titlu: '⭐ Delta și Marea Neagră', randuri: ['Dunărea se varsă prin trei brațe.', 'Delta: stuf, canale, pelicani.', 'Marea Neagră: apă sărată, delfini.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Dunărea se varsă în Marea Neagră prin trei brațe. În deltă sunt stuf, canale și pelicani; marea are apă sărată și delfini.' });
  return [
    e('Prin câte brațe se varsă Dunărea în mare?', 'trei', ['unul', 'zece']),
    e('Cu ce circulăm prin deltă?', 'cu barca', ['cu trenul', 'cu sania']),
    e('Ce plantă acoperă întinderi mari în deltă?', 'stuful', ['bradul', 'grâul']),
    e('Ce pasăre mare trăiește în deltă?', 'pelicanul', ['pinguinul', 'struțul']),
    e('Ce animal trăiește în Marea Neagră?', 'delfinul', ['ursul', 'veverița']),
    e('De ce nu bem apa mării?', 'e sărată', ['e prea rece', 'e verde']),
  ];
}
