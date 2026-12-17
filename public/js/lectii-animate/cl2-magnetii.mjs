// Matematică și explorarea mediului, clasa a II-a: magneții – ce atrag (fierul) și ce nu atrag; polii nord și sud: atracție și respingere; busola; reguli de siguranță. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-magnetii', titlu: 'Magneții: atracție și respingere', icon: '🧲', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-magnetii'] };
export const CAPITOLE = ['Pornim', 'Ce atrage', 'Polii', 'Busola', 'Regula'];

// Un magnet bară: două cartonașe lipite, N (roșu) și S (albastru).
const pol = (k, w, x, y) => ({ k, w, box: true, m: 30, x, y, bg: w === 'N' ? '#fca5a5' : '#93c5fd' });
const bara = (k, x, y, ordine = 'NS') => [pol(k + 'a', ordine[0], x - 30, y), pol(k + 'b', ordine[1], x + 30, y)];
const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ne jucăm cu un obiect care pare fermecat: magnetul. Vedem ce trage el spre el și ce nu.' },
  { c: 'C', poza: 'bucuros', t: 'Pe frigiderul nostru e un magnet care ține un desen!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Magnetul atrage, adică trage spre el, obiectele din fier: agrafe, cuie, șuruburi și ace.', s: { obiecte: [{ k: 'mag', e: '🧲', x: 312, y: 100, m: 110 }, ...rand([['o1', '📎', 'agrafa'], ['o2', '🔩', 'șurubul'], ['o3', '🪡', 'acul']], 260, { m: 70 })] } },
  { c: 'B', poza: 'arata', t: 'Facem un experiment: apropiem magnetul, pe rând, de o agrafă, o gumă, o riglă de plastic și o frunză. Doar agrafa sare spre magnet!', s: { obiecte: [{ k: 'mag', e: '🧲', x: 312, y: 100, m: 110 }, { k: 'o1', e: '📎', x: 312, y: 175, m: 60, lumina: true }, ...rand([['n1', '🧽', 'guma'], ['n2', '📏', 'rigla'], ['n3', '🍃', 'frunza']], 290, { m: 60 })] } },
  { c: 'B', poza: 'arata', t: 'Lemnul, plasticul, hârtia, sticla și cauciucul nu sunt atrase. Și atenție: nu toate metalele sunt atrase! O doză de suc din aluminiu nu se lipește de magnet.', s: { obiecte: rand([['n1', '🪵', 'lemn'], ['n2', '📄', 'hârtie'], ['n3', '🥫', 'aluminiu']], 150, { m: 84, tai: true }) } },
  { c: 'B', q: { text: 'Ce atrage magnetul?', var: ['un cui', 'o riglă de plastic', 'o frunză'], corect: 'un cui', bine: 'Bravo! Cuiul este din fier, iar magnetul atrage fierul.', rau: 'Magnetul atrage obiectele din fier, ca un cui. Plasticul și frunzele nu sunt atrase.' } },
  { c: 'B', poza: 'arata', t: 'Magnetul atrage chiar și prin hârtie. De aceea poate ține desenul pe ușa frigiderului, care are fier în ea.', s: { obiecte: [{ k: 'mag', e: '🧲', x: 250, y: 160, m: 100 }, { k: 'des', e: '🖼️', l: 'desenul', x: 380, y: 160, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice magnet are doi poli: polul nord și polul sud. La poli, magnetul atrage cel mai puternic.', s: { obiecte: [...bara('m1', 312, 160), et('ln', 'polul nord', 200, 250, '#fecaca'), et('ls', 'polul sud', 424, 250, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Apropiem doi magneți. Dacă se întâlnesc poli diferiți, nord cu sud, magneții se atrag și se lipesc unul de altul.', s: { obiecte: [...bara('m1', 230, 160, 'NS'), ...bara('m2', 350, 160, 'NS'), et('r1', 'S + N: se atrag', 312, 270, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Dacă se întâlnesc poli la fel, nord cu nord sau sud cu sud, magneții se resping: se împing unul pe altul.', s: { obiecte: [...bara('m1', 170, 160, 'SN'), ...bara('m2', 454, 160, 'NS'), et('r1', 'N + N: se resping', 312, 270, '#fecaca')] } },
  { c: 'B', q: { text: 'Ce fac doi poli nord, când îi apropiem?', var: ['se resping', 'se atrag'], corect: 'se resping', bine: 'Corect! Polii la fel se resping.', rau: 'Polii la fel, nord cu nord, se resping. Polii diferiți se atrag.' } },
  { c: 'B', q: { text: 'Ce fac polul nord și polul sud, când îi apropiem?', var: ['se atrag', 'se resping'], corect: 'se atrag', bine: 'Bravo! Polii diferiți se atrag.', rau: 'Polul nord și polul sud sunt diferiți, așa că se atrag.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Busola are un ac magnetic. Pământul se poartă ca un magnet uriaș, așa că acul busolei arată mereu spre nord. Cu busola nu ne rătăcim.', s: { obiecte: [{ k: 'bus', e: '🧭', l: 'busola', x: 312, y: 160, m: 150 }] } },
  { c: 'B', q: { text: 'Spre ce arată mereu acul busolei?', var: ['spre nord', 'spre Soare', 'spre Lună'], corect: 'spre nord', bine: 'Bravo! Acul magnetic al busolei arată spre nord.', rau: 'Acul busolei este un mic magnet și arată mereu spre nord.' } },
  { c: 'B', poza: 'arata', t: 'Nu apropiem magneții de telefoane, carduri sau calculatoare, pentru că îi pot strica. Iar magneții mici nu se bagă niciodată în gură: sunt periculoși dacă îi înghițim.', s: { obiecte: rand([['s1', '📱', 'departe de telefon'], ['s2', '👄', 'nu în gură']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Polii diferiți se atrag, iar polii la fel se resping.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: magnetul atrage fierul, iar polii lui se atrag sau se resping.', s: { obiecte: [], card: { titlu: '⭐ Magneții', randuri: ['Magnetul atrage fierul: agrafe, cuie, ace.', 'Nu atrage lemnul, plasticul, hârtia.', 'Poli diferiți se atrag, poli la fel se resping.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Magnetul atrage fierul. Polii diferiți se atrag, polii la fel se resping.' });
  return [
    e('Ce atrage magnetul?', 'o agrafă', ['o gumă', 'o foaie de hârtie']),
    e('Ce nu este atras de magnet?', 'un creion de lemn', ['un cui', 'un ac']),
    e('Câți poli are un magnet?', 'doi', ['unul', 'trei']),
    e('Polul sud și polul sud:', 'se resping', ['se atrag']),
    e('Polul nord și polul sud:', 'se atrag', ['se resping']),
    e('Spre ce arată acul busolei?', 'spre nord', ['spre Soare', 'spre casă']),
  ];
}
