// Arte vizuale și abilități practice, clasa a II-a: punctul înainte, punctul înapoi și punctul în cruciuliță
// (cu ac bont, lângă un adult); țesutul cu fire pe rama de carton: urzeala și bătătura. Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-coasere-tesut', titlu: 'Puncte de coasere și țesutul cu fire', icon: '🧵', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-puncte-coasere-tesut'] };
export const CAPITOLE = ['Pornim', 'Punctul înainte', 'Înapoi și în cruciuliță', 'Rama de țesut', 'Regula'];

const linie = (k, w, y, l) => ({ k, w, l, x: 312, y, m: 40, c: '#b91c1c' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am cusut un nasture și am țesut din benzi de hârtie. Azi învățăm trei puncte de coasere și țesem cu fire adevărate.' },
  { c: 'B', poza: 'arata', t: 'Regulile rămân aceleași: ac gros, cu vârf bont, ață cu nod la capăt și un adult lângă noi. Coasem pe pânză rară sau pe un carton cu găurele.', s: { obiecte: rand([['ac', '🪡', 'ac bont'], ['ata', '🧵', 'ață cu nod'], ['adult', '🧑‍🏫', 'un adult']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Punctul înainte: acul intră și iese pe rând, mergând mereu înainte. Pe față apar liniuțe cu spații între ele, ca o linie punctată.', s: { obiecte: [linie('p1', '—  —  —  —  —  —', 150, 'punctul înainte')] } },
  { c: 'B', poza: 'arata', t: 'Cu punctul înainte conturăm un desen simplu: o inimă, o casă, un pește. Facem împunsăturile la fel de lungi, ca să arate frumos.' },
  { c: 'B', q: { text: 'Cum arată punctul înainte pe față?', var: ['liniuțe cu spații', 'o linie plină', 'cruciulițe'], corect: 'liniuțe cu spații', bine: 'Corect! Între liniuțe rămân spații, ca la o linie punctată.', rau: 'Punctul înainte face liniuțe cu spații între ele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Punctul înapoi: ieșim cu acul puțin mai în față, apoi ne întoarcem și intrăm în capătul împunsăturii de dinainte. Pe față iese o linie plină, fără spații.', s: { obiecte: [linie('p1', '—  —  —  —  —  —', 110, 'punctul înainte'), linie('p2', '——————————', 230, 'punctul înapoi')] } },
  { c: 'B', poza: 'arata', t: 'Punctul înapoi este foarte rezistent. Cu el se coase o tivitură care trebuie să țină bine.' },
  { c: 'B', q: { text: 'Ce punct face o linie plină, fără spații?', var: ['punctul înapoi', 'punctul înainte', 'în cruciuliță'], corect: 'punctul înapoi', bine: 'Bravo! Ne întoarcem mereu în capătul împunsăturii, așa că nu rămân spații.', rau: 'Linia plină o face punctul înapoi.' } },
  { c: 'B', poza: 'arata', t: 'Punctul în cruciuliță: facem o împunsătură înclinată, apoi alta peste ea, înclinată invers. Iese un X. Așa sunt cusute multe ii și ștergare românești.', s: { obiecte: [linie('p1', '—  —  —  —  —  —', 80, 'punctul înainte'), linie('p2', '——————————', 180, 'punctul înapoi'), linie('p3', 'X X X X X X', 280, 'punctul în cruciuliță')] } },
  { c: 'C', poza: 'gandeste', t: 'Cu ce punct pot să cos un brăduț pe un ștergar?' },
  { c: 'B', poza: 'bucuros', t: 'Cu punctul în cruciuliță! Fiecare X e ca un pătrățel colorat. Le așezăm unul lângă altul, pe rânduri, și apare brăduțul.', s: { obiecte: [{ k: 'brad', e: '🌲', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Cum arată punctul în cruciuliță?', var: ['ca litera X', 'ca un cerc', 'ca o linie dreaptă'], corect: 'ca litera X', bine: 'Corect! Două împunsături încrucișate fac un X.', rau: 'Punctul în cruciuliță arată ca litera X.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum țesem. Rama este un carton tare, cu crestături sus și jos. Un adult ne ajută să întindem firele de sus până jos, prin crestături. Ele se numesc urzeala.', s: { obiecte: rand([['rama', '🖼️', 'rama de carton'], ['lana', '🧶', 'fire de lână']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Firul pe care îl trecem de-a curmezișul se numește bătătura. Îl trecem pe deasupra unui fir de urzeală, apoi pe dedesubt, ca la benzile de hârtie de anul trecut.' },
  { c: 'B', poza: 'arata', t: 'La capătul rândului ne întoarcem și începem invers. Din când în când împingem rândurile în jos cu degetele, ca țesătura să fie deasă.' },
  { c: 'B', q: { text: 'Cum se numesc firele întinse pe ramă, de sus până jos?', var: ['urzeala', 'bătătura', 'nasturii'], corect: 'urzeala', bine: 'Bravo! Urzeala stă întinsă, iar bătătura trece printre firele ei.', rau: 'Firele întinse de sus până jos sunt urzeala.' } },
  { c: 'C', poza: 'bucuros', t: 'Am țesut un covoraș pentru căsuța păpușii, cu dungi roșii și galbene!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: punctul înainte lasă spații, punctul înapoi face o linie plină, iar punctul în cruciuliță face X. La țesut, bătătura trece printre firele urzelii.', s: { obiecte: [], card: { titlu: '⭐ Coasem și țesem', randuri: ['Înainte: liniuțe cu spații · Înapoi: linie plină', 'În cruciuliță: X lângă X, ca pe ii', 'Țes: bătătura trece pe sus și pe jos prin urzeală'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Punctul înainte lasă spații, punctul înapoi face linie plină, cruciulița face X. Urzeala e întinsă pe ramă, bătătura trece printre fire.' });
  return [
    e('Punctul care face liniuțe cu spații este punctul...', null, 'înainte', ['înapoi', 'în cruciuliță']),
    e('Punctul care face o linie plină este punctul...', null, 'înapoi', ['înainte', 'în cruciuliță']),
    e('❌ Punctul care arată ca un X este punctul...', 'Cum se numește punctul care arată ca un X?', 'în cruciuliță', ['înainte', 'înapoi']),
    e('🪡 Acul cu care cos copiii are vârful...', 'Ce fel de vârf are acul cu care cos copiii?', 'bont', ['ascuțit', 'tăios']),
    e('Firele întinse pe rama de țesut se numesc...', null, 'urzeală', ['bătătură', 'nasturi']),
    e('🧶 Firul trecut de-a curmezișul, pe sus și pe jos, este...', 'Cum se numește firul trecut de-a curmezișul, pe sus și pe jos?', 'bătătura', ['urzeala', 'tivul']),
  ];
}
