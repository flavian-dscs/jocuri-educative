// Arte vizuale și abilități practice, clasa a II-a: ce exprimă liniile (orizontală, verticală, oblică,
// frântă, curbă) și punctele (rare, dese, mari, mici) într-o operă de artă. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-linia-punctul', titlu: 'Ce exprimă linia și punctul', icon: '✒️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-linia-punctul-in-opere'] };
export const CAPITOLE = ['Pornim', 'Liniile', 'Punctele', 'În tablou', 'Regula'];

// un cartonaș cu un model desenat din semne, cu o etichetă dedesubt, și un emoji deasupra
const model = (k, w, l, x, y = 230, m = 30) => ({ k, w, l, box: true, m, x, y });
const poza = (k, e, x, y = 100) => ({ k, e, x, y, m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja să tragi linii și hașuri. Azi aflăm că liniile și punctele pot exprima sentimente, ca niște cuvinte desenate.' },
  { c: 'C', poza: 'gandeste', t: 'O linie poate fi veselă sau tristă?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Pictorii aleg liniile cu grijă, ca să ne facă să simțim ceva. Hai să le ascultăm pe rând.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Linia orizontală stă culcată, ca marea liniștită sau câmpia. Ea ne dă liniște și odihnă.', s: { obiecte: [poza('pOriz', '🏞️', 312), model('oriz', '———————', 'orizontală: liniște', 312)] } },
  { c: 'B', poza: 'arata', t: 'Linia verticală stă dreaptă, ca un copac înalt sau un turn. Ea ne arată putere și înălțare.', s: { obiecte: [poza('pOriz', '🏞️', 130), model('oriz', '————', 'orizontală: liniște', 130), poza('pVert', '🌲', 312), model('vert', '| | | |', 'verticală: putere', 312)] } },
  { c: 'B', poza: 'arata', t: 'Linia oblică e aplecată. Pare că se mișcă sau că alunecă: copacii aplecați de vânt, ploaia care cade pieziș.', s: { obiecte: [poza('pOriz', '🏞️', 130), model('oriz', '————', 'orizontală: liniște', 130), poza('pVert', '🌲', 312), model('vert', '| | | |', 'verticală: putere', 312), poza('pObl', '🌬️', 494), model('obl', '/ / / /', 'oblică: mișcare', 494)] } },
  { c: 'B', poza: 'arata', t: 'Linia frântă, în zigzag, ne arată agitație: fulgerul, munții colțuroși. Linia curbă, unduită, e blândă și jucăușă, ca valurile sau ca un dans.', s: { obiecte: [poza('pFr', '⚡', 200), model('frant', '/\\/\\/\\/\\', 'frântă: agitație', 200), poza('pCurb', '🌊', 424), model('curb', '~~~~~~', 'curbă: blândețe', 424)] } },
  { c: 'B', q: { text: 'Vrei să desenezi o furtună cu fulgere. Ce linii alegi?', var: ['frânte', 'orizontale', 'verticale'], corect: 'frânte', bine: 'Bravo! Liniile frânte, în zigzag, arată agitația furtunii.', rau: 'Fulgerul și furtuna se desenează cu linii frânte, în zigzag.' } },
  { c: 'B', q: { text: 'Ce linie ne dă liniște, ca o mare calmă?', var: ['orizontală', 'frântă', 'oblică'], corect: 'orizontală', bine: 'Corect! Linia orizontală stă culcată și ne odihnește privirea.', rau: 'Linia orizontală, culcată, ca marea liniștită, ne dă liniște.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și punctul vorbește! Punctele rare, risipite pe cer, ne arată stelele într-o noapte liniștită.', s: { obiecte: [poza('pRare', '🌌', 312), model('rare', '·    ·     ·    ·', 'puncte rare: liniște', 312, 230, 40)] } },
  { c: 'B', poza: 'arata', t: 'Punctele dese, înghesuite, ne arată mulțime și mișcare: o ploaie deasă, nisipul de pe plajă, un roi de albine.', s: { obiecte: [poza('pRare', '🌌', 170), model('rare', '·   ·   ·', 'puncte rare: liniște', 170, 230, 40), poza('pDese', '🐝', 454), model('dese', '::::::::::', 'puncte dese: mulțime', 454, 230, 40)] } },
  { c: 'B', poza: 'arata', t: 'Punctele mari par aproape, iar cele mici par departe. Așa arătăm ce este în față și ce este în depărtare.', s: { obiecte: [model('marimi', '●  ●  •  •  ·  ·', 'aproape → departe', 312, 160, 44)] } },
  { c: 'B', q: { text: 'Ce putem arăta cu puncte dese?', var: ['o ploaie deasă', 'un cer gol', 'o linie dreaptă'], corect: 'o ploaie deasă', bine: 'Bravo! Punctele dese arată multe picături înghesuite.', rau: 'Punctele dese, înghesuite, arată multe lucruri mici: o ploaie deasă, nisipul.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot face un tablou numai din puncte?' },
  { c: 'B', poza: 'arata', t: 'Poți! Unii pictori au făcut tablouri întregi din mii de puncte mici, colorate, puse unul lângă altul. Privite de departe, punctele se unesc într-o imagine.', s: { obiecte: rand([['p1', '🔴'], ['p2', '🟡'], ['p3', '🔵'], ['p4', '🟢']], 150, { m: 50 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum privim un tablou ca un artist. Într-un peisaj de seară, linia orizontului e lungă și liniștită, iar stelele sunt puncte rare. Tabloul ne dă pace.', s: { obiecte: coloanaCuv([['t1', 'Orizontul: o linie orizontală'], ['t2', 'Stelele: puncte rare'], ['t3', 'Ce simțim: liniște, pace']], 110) } },
  { c: 'B', q: { text: 'Un tablou are multe linii frânte și oblice. Cum ni se pare?', var: ['agitat, în mișcare', 'liniștit, adormit'], corect: 'agitat, în mișcare', bine: 'Corect! Liniile frânte și oblice dau agitație și mișcare.', rau: 'Liniile frânte și oblice ne arată agitație și mișcare, nu liniște.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare linie și fiecare punct spune ceva. Alege-le după ce vrei să simtă cel care privește.', s: { obiecte: [], card: { titlu: '⭐ Linia și punctul vorbesc', randuri: ['Orizontală: liniște · Verticală: putere', 'Oblică: mișcare · Frântă: agitație', 'Curbă: blândețe, joacă', 'Puncte rare: liniște · Puncte dese: mulțime'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Orizontala liniștește, verticala arată putere, oblica arată mișcare, frânta agitație, curba blândețe. Punctele rare liniștesc, cele dese arată mulțime.' });
  return [
    e('Linia care stă culcată, ca o câmpie, ne dă...', null, 'liniște', ['agitație', 'frică']),
    e('🌲 Linia verticală, ca un copac înalt, arată...', 'Ce arată linia verticală, ca un copac înalt?', 'putere', ['somn', 'tristețe']),
    e('⚡ Fulgerul îl desenăm cu o linie...', 'Cu ce fel de linie desenăm fulgerul?', 'frântă', ['orizontală', 'curbă']),
    e('Copacii aplecați de vânt au linii...', null, 'oblice', ['orizontale', 'punctate']),
    e('Stelele rare pe cerul nopții sunt puncte...', null, 'rare', ['dese', 'pătrate']),
    e('Punctele mici dintr-un tablou par...', null, 'departe', ['aproape', 'mai grele']),
  ];
}
