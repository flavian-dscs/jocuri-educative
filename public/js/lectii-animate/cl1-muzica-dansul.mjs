// Muzică și mișcare, clasa I: Dansul cu pași egali: un pas pe fiecare bătaie, grupe de câte patru pași, dansul în cerc și în perechi. Profesor: Noti.
import { rand, randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-dansul', titlu: 'Dansul cu pași egali', icon: '👣', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['1-muzica-dansul'] };
export const CAPITOLE = ['Pornim', 'Pași egali', 'Numărăm pașii', 'În cerc și în perechi', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi dansăm cu pași egali, adică pași la fel de mari, câte unul pe fiecare bătaie a muzicii.', s: { obiecte: rand([['p1', '👣'], ['muz', '🎵'], ['p2', '👣']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu dacă pașii mei sunt egali?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă bătaia: unu, doi, trei, patru. La fiecare bătaie, un pas. Nici mai devreme, nici mai târziu, ca limbile ceasului.', s: { obiecte: [...randCuv([['n1', '1'], ['n2', '2'], ['n3', '3'], ['n4', '4']], 130), ...rand([['u1', '👣'], ['u2', '👣'], ['u3', '👣'], ['u4', '👣']], 260, { m: 60 })] } },
  { c: 'B', poza: 'arata', t: 'Pașii egali sunt la fel de mari. Dacă unul e uriaș și altul mititel, dansul se împiedică.' },
  { c: 'B', q: { text: 'Ce înseamnă pași egali?', var: ['la fel de mari', 'unul mare, unul mic', 'la întâmplare'], corect: 'la fel de mari', bine: 'Corect! Pași la fel de mari, pe bătăi egale.', rau: 'Pașii egali sunt la fel de mari și cad pe bătăi egale.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dansul se face pe grupe de pași. Patru pași la dreapta, apoi patru pași la stânga. Numărăm în gând: unu, doi, trei, patru.', s: { obiecte: coloanaCuv([['g1', '➡️  1  2  3  4'], ['g2', '⬅️  1  2  3  4']], 140, { m: 32 }, 100) } },
  { c: 'B', poza: 'arata', t: 'Apoi patru pași înainte și patru pași înapoi. La fiecare pas, pășim și apoi alăturăm piciorul celălalt.', s: { obiecte: coloanaCuv([['g1', '⬆️  1  2  3  4'], ['g2', '⬇️  1  2  3  4']], 140, { m: 32 }, 100) } },
  { c: 'B', q: { text: 'Am făcut patru pași la dreapta. Ce urmează?', var: ['patru la stânga', 'zece la dreapta', 'o săritură'], corect: 'patru la stânga', bine: 'Bravo! Dreapta, apoi stânga, câte patru.', rau: 'După patru pași la dreapta urmează patru pași la stânga.' } },
  { c: 'C', poza: 'bucuros', t: 'Număr în gând și nu mă încurc!' },
  { c: 'B', q: { text: 'Câte bătăi numărăm într-o grupă de pași?', var: ['patru', 'una', 'douăzeci'], corect: 'patru', bine: 'Corect! Unu, doi, trei, patru.', rau: 'Numărăm patru bătăi: unu, doi, trei, patru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum dansăm în cerc, ținându-ne de mână. Toți facem pași egali, în același timp, ca să nu se rupă cercul.', s: { obiecte: [{ k: 'cerc', e: '⭕', x: 312, y: 170, m: 200 }, { k: 'copii', e: '🧑‍🤝‍🧑', x: 312, y: 170, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă unul fuge înainte și altul rămâne în urmă, cercul se strică. Pașii egali ne țin împreună.' },
  { c: 'B', q: { text: 'De ce facem pași egali în cerc?', var: ['să nu se rupă cercul', 'să ajungem primii', 'să ne împingem'], corect: 'să nu se rupă cercul', bine: 'Corect! Pașii egali ne țin împreună.', rau: 'Facem pași egali ca să nu se rupă cercul.' } },
  { c: 'B', poza: 'bucuros', t: 'La dansul în perechi, ne prindem de mâini și ne învârtim cu pași mici și egali. La final, ne mulțumim unul altuia cu o plecăciune.', s: { obiecte: rand([['a', '🧒'], ['inima', '🤝'], ['b', '👧']], 150, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pași la fel de mari, câte unul pe fiecare bătaie, numărați în gând. Așa dansăm toți împreună.', s: { obiecte: [], card: { titlu: '⭐ Dansul cu pași egali', randuri: ['Un pas pe fiecare bătaie', 'Pași la fel de mari', '4 la dreapta, 4 la stânga'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pașii egali sunt la fel de mari și cad câte unul pe fiecare bătaie. Numărăm în gând până la patru.' });
  return [
    e('Pe fiecare bătaie facem...', null, 'un pas', ['trei pași', 'o pauză']),
    e('➡️ 1 2 3 4 ... Ce urmează?', 'Patru pași la dreapta. Ce urmează?', 'la stânga', ['tot la dreapta', 'în sus']),
    e('Pașii egali sunt...', null, 'la fel de mari', ['tot mai mari', 'alergați']),
    e('⭕ În cerc ne ținem...', 'Cum ne ținem în cerc?', 'de mână', ['de picioare', 'de urechi']),
    e('Pașii îi numărăm...', null, 'în gând', ['strigând', 'după dans']),
    e('La finalul dansului în perechi facem...', null, 'o plecăciune', ['o ceartă', 'o tumbă']),
  ];
}
