// Muzică și mișcare, clasa a IV-a: Dansuri populare, de societate și moderne – dansuri populare românești: hora lentă și
// hora rapidă (în cerc, cu mâinile prinse), sârba (vioaie), Alunelul (cu bătăi din picioare), brâul (în linie); dansuri
// de societate: valsul (în pereche, pe trei timpi) și menuetul (dans de curte, pași mici, plecăciuni, tot pe trei timpi);
// dansuri moderne: pop, hip-hop, samba (din Brazilia, pe doi timpi); le deosebim: lente sau rapide, binare sau ternare,
// individuale, în pereche sau colective. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-dansuri', titlu: 'Dansuri populare, de societate și moderne', icon: '💃', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-dansuri'] };
export const CAPITOLE = ['Pornim', 'Dansuri populare', 'Dansuri de societate', 'Dansuri moderne', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const TREI = [ob('d1', '🪗', 'populare', 120, 140, 80), ob('d2', '🎻', 'de societate', 312, 140, 80), ob('d3', '🎧', 'moderne', 504, 140, 80)];
// O fișă de dans: nume, apoi trei rânduri (tempo, timpi, cum se dansează)
const fisa = (nume, emoji, randuri, bg = GALBEN) => [ob('fe', emoji, '', 110, 170, 100), et('fn', nume, 110, 270, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 410, 110 + i * 60, 20))];
const POPULARE = [et('p1', 'hora lentă', 160, 90), et('p2', 'hora rapidă', 464, 90), et('p3', 'sârba', 160, 170), et('p4', 'Alunelul', 464, 170), et('p5', 'brâul', 312, 250)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi dansăm! Cunoaștem trei feluri de dansuri: populare, de societate și moderne. Și învățăm să le deosebim după muzică și după mișcări.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La nunta verișoarei mele s-a dansat și horă, și vals, și dansuri moderne!' },
  { c: 'B', poza: 'arata', t: 'Exact așa e la multe sărbători. Ca să le deosebim, ne punem trei întrebări. Dansul e lent sau rapid? Muzica are doi timpi sau trei timpi? Dansăm singuri, în pereche sau toți împreună?', s: { obiecte: [et('i1', 'lent sau rapid?', 312, 90), et('i2', 'doi sau trei timpi?', 312, 170, ALBASTRU), et('i3', 'singur, în pereche sau în grup?', 312, 250, VERDE)] } },

  // Dansuri populare
  { cap: 1, c: 'B', poza: 'arata', t: 'Hora este cel mai cunoscut dans popular românesc. Se dansează în cerc, cu mâinile prinse. Hora lentă e rară și așezată. Hora rapidă e vioaie, cu pași mai iuți.', s: { obiecte: fisa('hora', '⭕', ['în cerc, cu mâinile prinse', 'lentă sau rapidă', 'un dans colectiv']) } },
  { c: 'B', poza: 'arata', t: 'Sârba este un dans rapid și vesel, în care dansatorii se țin adesea pe după umeri. Alunelul are bătăi din picioare, pe un ritm iute. Brâul se dansează în linie, iar dansatorii se țin de brâu sau pe după umeri.', s: { obiecte: POPULARE } },
  { c: 'B', q: { text: 'Cum se dansează hora?', var: ['în cerc, cu mâinile prinse', 'singur, pe loc', 'în pereche, ca valsul'], corect: 'în cerc, cu mâinile prinse', bine: 'Corect! Hora e un dans colectiv, în cerc.', rau: 'Hora se dansează în cerc, toți ținându-se de mână. Este un dans colectiv.' } },
  { c: 'C', poza: 'bucuros', t: 'La Alunelul bat din picioare atât de tare, că parcă tremură podeaua!' },

  // Dansuri de societate
  { cap: 2, c: 'B', poza: 'arata', t: 'Dansurile de societate se dansează la baluri și la petreceri, de obicei în pereche. Valsul este un dans legănat, care se învârte, pe trei timpi: unu, doi, trei. Este un dans ternar.', s: { obiecte: fisa('vals', '💃', ['în pereche, cu învârtiri', 'trei timpi: unu, doi, trei', 'legănat'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Menuetul este un dans vechi, de acum câteva sute de ani, dansat la curțile regilor. Are pași mici și eleganți și plecăciuni. Și el este pe trei timpi.', s: { obiecte: fisa('menuet', '👑', ['dans de curte, în pereche', 'pași mici, plecăciuni', 'trei timpi'], ALBASTRU) } },
  { c: 'C', poza: 'bucuros', t: 'Bunicii mei dansează vals la aniversări, învârtindu-se prin toată sufrageria!' },
  { c: 'B', q: { text: 'Pe câți timpi se dansează valsul?', var: ['trei', 'doi', 'patru'], corect: 'trei', bine: 'Bravo! Unu, doi, trei: valsul este ternar.', rau: 'Valsul se leagănă pe trei timpi: unu, doi, trei. De aceea spunem că e ternar.' } },

  // Dansuri moderne
  { cap: 3, c: 'B', poza: 'arata', t: 'Dansurile moderne sunt mai noi. Pe muzica pop dansăm liber, în ritmul ei. Hip-hopul are mișcări ritmate, uneori sacadate, și se dansează singur sau în grup.', s: { obiecte: [ob('m1', '🕺', 'pop', 160, 150, 90), ob('m2', '🧢', 'hip-hop', 464, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Samba vine din Brazilia și se dansează mai ales la carnaval. Este rapidă și veselă, pe doi timpi, adică binară, cu mișcări vii din șolduri și din picioare.', s: { obiecte: fisa('samba', '🎉', ['din Brazilia, la carnaval', 'rapidă și veselă', 'doi timpi'], VERDE) } },
  { c: 'B', q: { text: 'Din ce țară vine samba?', var: ['din Brazilia', 'din Austria', 'din România'], corect: 'din Brazilia', bine: 'Corect! Samba e dansul carnavalului din Brazilia.', rau: 'Samba vine din Brazilia, unde se dansează la marele carnaval.' } },
  { c: 'B', poza: 'arata', t: 'Acum facem jocul statuilor cu dansuri. Pe muzică de horă, ne prindem în cerc. Pe muzică de vals, ne legănăm în trei timpi. La samba, pășim vioi. Când muzica se oprește, încremenim!', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Care dintre aceste dansuri este un dans popular românesc?', var: ['sârba', 'samba', 'valsul'], corect: 'sârba', bine: 'Bravo! Sârba e un dans popular românesc, rapid și vesel.', rau: 'Samba vine din Brazilia, iar valsul e dans de societate. Sârba este dans popular românesc.' } },
  { c: 'B', q: { text: 'Care dans se dansează, de obicei, în pereche?', var: ['valsul', 'hora', 'brâul'], corect: 'valsul', bine: 'Bravo! Valsul se dansează în pereche, iar hora și brâul sunt colective.', rau: 'Hora și brâul se dansează în grup, în cerc sau în linie. Valsul se dansează în pereche.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte dansurile.', s: { obiecte: [], card: { titlu: '⭐ Dansurile', randuri: ['Populare: hora lentă și rapidă, sârba, Alunelul, brâul.', 'De societate: valsul și menuetul, în pereche, pe trei timpi.', 'Moderne: pop, hip-hop, samba, care e pe doi timpi.', 'Întrebăm: lent sau rapid? Doi sau trei timpi? Singur, în pereche sau în grup?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hora, sârba, Alunelul și brâul sunt populare. Valsul și menuetul sunt de societate, pe trei timpi. Pop, hip-hop și samba sunt moderne.' });
  return [
    e('Hora este un dans...', null, 'popular, în cerc', ['modern, singur', 'de curte, în pereche']),
    e('Valsul este un dans...', null, 'ternar, pe trei timpi', ['binar, pe doi timpi', 'fără muzică']),
    e('Menuetul era dansat odinioară...', null, 'la curțile regilor', ['numai la carnaval', 'în cerc, la horă']),
    e('Samba este un dans...', null, 'rapid, din Brazilia', ['lent, din România', 'de curte']),
    e('Brâul se dansează...', null, 'în linie, toți împreună', ['singur, pe loc', 'în pereche']),
    e('Hip-hopul este un dans...', null, 'modern', ['popular românesc', 'de curte']),
    e('Hora lentă față de hora rapidă este...', null, 'mai rară, mai așezată', ['mai iute', 'pe alt instrument']),
  ];
}
