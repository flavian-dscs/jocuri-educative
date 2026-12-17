// Matematică și explorarea mediului, clasa I: Îngrijim natura: spațiul verde, refolosirea și reciclarea materialelor. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-ingrijim-natura', titlu: 'Îngrijim natura: spațiul verde și refolosirea', icon: '🌳', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-ingrijim-natura'] };
export const CAPITOLE = ['Pornim', 'Spațiul verde', 'Refolosim', 'Reciclăm', 'Regula'];

const COSURI = [['h', '📰', 'hârtie', '#93c5fd', 140], ['p', '🧴', 'plastic, metal', '#fde047', 312], ['s', '🍾', 'sticlă', '#86efac', 484]].flatMap(([k, e, w, bg, x]) => [{ k: k + 'e', e, x, y: 110, m: 70 }, { k: k + 'c', w: '🗑️ ' + w, box: true, m: 22, x, y: 220, bg }]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum avem grijă de natură: de parcuri, de copaci și de lucrurile pe care le folosim.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să mă joc în parc, printre copaci!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Parcurile, grădinile și pădurile sunt spații verzi. Copacii ne dau aer curat și umbră, iar păsările și veverițele își fac casă în ei.', s: { obiecte: rand([['v1', '🌳', 'aer curat'], ['v2', '🐦', 'cuiburi'], ['v3', '🐿️', 'casă pentru veverițe']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Avem grijă de spațiul verde: nu rupem crengi și flori, nu călcăm pe straturi și aruncăm gunoiul doar la coș.', s: { obiecte: rand([['g1', '🌷', 'nu rupem florile'], ['g2', '🌿', 'nu călcăm straturile'], ['g3', '🗑️', 'gunoiul la coș']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Ce e bine să facem în parc?', var: ['aruncăm gunoiul la coș', 'rupem florile', 'rupem crengile'], corect: 'aruncăm gunoiul la coș', bine: 'Bravo! Un parc curat e bun pentru toți.', rau: 'Florile și crengile nu se rup. Gunoiul merge la coș.' } },
  { c: 'B', poza: 'arata', t: 'Putem și ajuta natura: plantăm un copac, udăm florile, iar iarna punem semințe în căsuța păsărilor.', s: { obiecte: rand([['a1', '🌱', 'plantăm'], ['a2', '🚿', 'udăm'], ['a3', '🐦', 'hrănim păsările']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce putem face pentru păsări iarna?', var: ['le punem semințe', 'le speriem', 'le stricăm cuibul'], corect: 'le punem semințe', bine: 'Corect! Iarna păsările găsesc greu hrană.', rau: 'Iarna ajutăm păsările: le punem semințe în căsuță.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O sticlă de plastic aruncată în natură rămâne acolo sute de ani. De aceea, înainte să aruncăm ceva, ne întrebăm: îl mai putem folosi?', s: { obiecte: [{ k: 'st', e: '🧴', x: 312, y: 150, m: 120 }], creta: ['Îl mai putem folosi?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Un borcan gol devine suport de creioane. O sticlă tăiată devine ghiveci. Dintr-o cutie facem o căsuță pentru păsări. Asta înseamnă să refolosim.', s: { obiecte: rand([['r1', '🫙', 'suport de creioane'], ['r2', '🪴', 'ghiveci'], ['r3', '📦', 'căsuță pentru păsări']], 150, { m: 84 }), creta: ['refolosim = folosim din nou'] } },
  { c: 'B', poza: 'arata', t: 'Și folosim mai puțin: mergem la cumpărături cu o sacoșă de pânză, nu luăm pungi noi de fiecare dată.', s: { obiecte: [{ k: 'sac', e: '👜', l: 'sacoșa de pânză', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: 'Ce putem face dintr-un borcan gol?', var: ['un suport de creioane', 'îl aruncăm în parc', 'îl spargem'], corect: 'un suport de creioane', bine: 'Bravo! Așa borcanul primește o nouă treabă.', rau: 'Borcanul gol poate deveni suport de creioane: îl refolosim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce nu mai putem folosi, sortăm: hârtia la coșul albastru, plasticul și metalul la coșul galben, sticla la coșul verde.', s: { obiecte: COSURI } },
  { c: 'B', poza: 'arata', t: 'Din materialele sortate se fac lucruri noi. Din hârtia veche se face hârtie nouă, așa că tăiem mai puțini copaci. Asta înseamnă să reciclăm.', s: { obiecte: rand([['c1', '📰', 'hârtie veche'], ['c2', '➜'], ['c3', '📄', 'hârtie nouă']], 150, { m: 84 }) } },
  { c: 'B', q: { text: '🧴 La ce coș punem o sticlă de plastic?', rostit: 'La ce coș punem o sticlă de plastic?', var: ['galben', 'albastru', 'verde'], corect: 'galben', bine: 'Corect! Plasticul și metalul merg la coșul galben.', rau: 'Plasticul merge la coșul galben.' }, s: { obiecte: COSURI } },
  { c: 'C', poza: 'bucuros', t: 'Acasă am făcut un ghiveci dintr-o sticlă și am plantat o floare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ocrotim spațiul verde, refolosim ce se mai poate folosi și reciclăm restul.', s: { obiecte: [], card: { titlu: '⭐ Îngrijim natura', randuri: ['Ocrotim parcurile și pădurile.', 'Refolosim: borcan, cutie, sticlă.', 'Reciclăm: albastru, galben, verde.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Ocrotim spațiul verde, refolosim lucrurile și sortăm gunoiul pe culori.' });
  return [
    e('Ce ne dau copacii?', 'aer curat și umbră', ['fum', 'gunoi']),
    e('Ce facem cu un ambalaj în parc?', 'îl aruncăm la coș', ['îl lăsăm pe iarbă', 'îl ascundem în tufiș']),
    e('Ce înseamnă să refolosim?', 'folosim din nou', ['aruncăm imediat', 'stricăm lucrul']),
    e('La ce coș punem un ziar vechi?', 'albastru', ['galben', 'verde']),
    e('Cu ce mergem la cumpărături?', 'cu sacoșa de pânză', ['cu pungi noi, mereu']),
    e('Ce se face din hârtia reciclată?', 'hârtie nouă', ['apă', 'pietre']),
  ];
}
