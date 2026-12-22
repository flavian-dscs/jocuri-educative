// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Două ritmuri deodată: cântăm în grup. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-ritmuri-grup', titlu: 'Două ritmuri deodată: cântăm în grup', icon: '👥', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-ritmuri-impreuna'] };
export const CAPITOLE = ['Pornim', 'Pulsul', 'Două grupe', 'Două voci', 'Regula'];

const CEAS = { k: 'ceas', e: '⏰', l: 'grupa ceasului', x: 180, y: 130, m: 100 };
const IEPURE = { k: 'iepure', e: '🐇', l: 'grupa iepurașului', x: 444, y: 130, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi batem două ritmuri deodată, împărțiți în grupe.', s: { obiecte: [{ k: 'grup', e: '👥', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Două ritmuri deodată? Nu ne încurcăm?' },
  { c: 'B', poza: 'bucuros', t: 'Nu, dacă fiecare își ascultă grupa și ține ritmul lui. Pas cu pas, o să vezi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice cântec are un puls, ca tic-tacul ceasului. Bătăile sunt egale: tic, tac, tic, tac.', s: { obiecte: [CEAS], creta: ['•   •   •   •'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Batem pulsul cu palmele pe genunchi, rar și egal. Așa batem timpii cântecului.', s: { obiecte: [{ ...CEAS, lumina: true }] } },
  { c: 'B', q: { text: 'Cum sunt bătăile pulsului?', var: ['egale', 'cum vrem', 'tot mai repezi'], corect: 'egale', bine: 'Corect! Pulsul e egal, ca un ceas.', rau: 'Pulsul are bătăi egale, ca tic-tacul ceasului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem două grupe. Grupa ceasului bate pulsul pe genunchi: tic, tac. Grupa iepurașului bate din palme un ritm săltăreț: ți-ți, ta.', s: { obiecte: [CEAS, IEPURE], creta: ['⏰  •    •    •    •', '🐇  ••   •    ••   •'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Întâi exersăm fiecare grupă singură. Apoi, la semnul meu, pornim amândouă deodată.' },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt la grupa iepurașului! Ți-ți, ta, ți-ți, ta!' },
  { c: 'B', q: { text: 'Ce face grupa ceasului?', var: ['bate pulsul, egal', 'tace', 'strigă'], corect: 'bate pulsul, egal', bine: 'Bravo! Grupa ceasului ține pulsul.', rau: 'Grupa ceasului bate pulsul, rar și egal.' }, s: { obiecte: [{ ...CEAS, lumina: true }, IEPURE] } },
  { c: 'B', q: { text: 'Ca să nu ne încurcăm, fiecare...', var: ['ține ritmul grupei lui', 'bate cum vrea', 'se oprește'], corect: 'ține ritmul grupei lui', bine: 'Corect! Fiecare își ține ritmul și ascultă și grupa cealaltă.', rau: 'Fiecare ține ritmul grupei lui, fără să se ia după ceilalți.' } },
  { c: 'B', q: { text: 'Cum pornesc cele două grupe?', var: ['la semn, deodată', 'pe rând, când vor', 'nu pornesc'], corect: 'la semn, deodată', bine: 'Bravo! Pornim și ne oprim împreună.', rau: 'Grupele pornesc la semn, deodată, și se opresc împreună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și vocile pot cânta deodată. O grupă cântă cântecul, iar cealaltă cântă încet, pe pulsul lui: bum, bum, bum.', s: { obiecte: rand([['cant', '🎤', 'cântecul'], ['bum', '🥁', 'bum, bum']], 130, { m: 100 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când două voci cântă împreună și se ascultă una pe alta, iese o muzică bogată, ca un cor.' },
  { c: 'B', poza: 'bucuros', t: 'Acasă, cineva din familie bate pulsul pe masă, iar tu bați din palme un ritm al tău, deodată.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în grup, fiecare își ține ritmul, ascultă și grupa cealaltă și pornim împreună.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cântăm în grup', randuri: ['Pulsul: egal, ca un ceas ⏰', 'Fiecare își ține ritmul', 'Pornim și ne oprim la semn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O grupă bate pulsul egal, cealaltă un alt ritm. Fiecare își ține ritmul și pornim la semn.' });
  return [
    e('⏰ Pulsul este ca...', 'Pulsul este ca...', 'tic-tacul ceasului', ['un tunet', 'o șoaptă']),
    e('Bătăile pulsului sunt...', null, 'egale', ['amestecate', 'tot mai tari']),
    e('Grupele pornesc...', null, 'la semn, deodată', ['când vor', 'pe rând']),
    e('Ca să nu ne încurcăm, ne ținem...', null, 'ritmul nostru', ['urechile', 'respirația']),
    e('🐇 Grupa iepurașului bate un ritm...', 'Grupa iepurașului bate un ritm...', 'săltăreț', ['tăcut', 'adormit']),
    e('Când cântăm în grup, îi ascultăm...', null, 'și pe ceilalți', ['doar pe noi', 'pe nimeni']),
    e('Două voci care cântă împreună sună...', null, 'bogat', ['urât', 'deloc']),
    e('La final, grupele se opresc...', null, 'împreună', ['pe rând', 'niciodată']),
  ];
}
