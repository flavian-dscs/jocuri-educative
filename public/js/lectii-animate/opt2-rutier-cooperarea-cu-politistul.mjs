// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Cooperăm cu polițistul rutier – situații în care
// copiii cooperează cu polițistul; dialoguri pieton – polițist rutier; cum cerem ajutor. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-cooperarea-cu-politistul', titlu: 'Cooperăm cu polițistul rutier', icon: '🤝', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-cooperarea-cu-politistul'] };
export const CAPITOLE = ['Pornim', 'Când cooperăm', 'Dialoguri', 'Cum vorbim', 'Regula'];

const POL = { k: 'pol', e: '👮', x: 200, y: 180, m: 130 };
const COPIL = { k: 'copil', e: '🧒', x: 430, y: 200, m: 110 };
const balon = (k, w, x, y) => ({ k, w, box: true, bg: '#fff', c: '#333', x, y, m: 20 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm cum cooperăm cu polițistul rutier.', s: { obiecte: [POL, COPIL] } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să cooperăm?' },
  { c: 'B', poza: 'arata', t: 'A coopera înseamnă a lucra împreună. Polițistul are grijă de siguranța noastră, iar noi îl ajutăm ascultându-l și răspunzându-i politicos.', s: { obiecte: [POL, { k: 'mana', e: '🤝', x: 315, y: 90, m: 70 }, COPIL] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cooperăm atunci când polițistul dirijează circulația. Ne uităm la semnalele lui și le respectăm.', s: { obiecte: [{ ...POL, x: 312 }] } },
  { c: 'B', poza: 'arata', t: 'Cooperăm și când polițistul ne vorbește pe stradă. Ne oprim, îl ascultăm cu atenție și facem ce ne cere.', s: { obiecte: [POL, COPIL] } },
  { c: 'B', poza: 'arata', t: 'Iar când avem nevoie de ajutor, ne adresăm lui: dacă ne-am rătăcit, dacă vedem un semafor stricat sau un pericol pe drum.', s: { obiecte: [{ k: 'ratacit', e: '🧭', l: 'm-am rătăcit', x: 130, y: 170, m: 80 }, { k: 'sem', e: '🚦', l: 'semafor stricat', x: 312, y: 170, m: 80 }, { k: 'groapa', e: '🚧', l: 'pericol pe drum', x: 494, y: 170, m: 80 }] } },
  { c: 'B', q: { text: 'Polițistul te oprește când vrei să treci strada. Ce faci?', var: ['mă opresc și îl ascult', 'fug mai departe', 'mă ascund'], corect: 'mă opresc și îl ascult', bine: 'Corect! Polițistul ne oprește ca să ne apere.', rau: 'Când polițistul ne vorbește, ne oprim și îl ascultăm. El are grijă de siguranța noastră.' }, s: { obiecte: [POL, COPIL] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să ascultăm un dialog! Un copil vrea să traverseze printr-un loc unde nu este trecere de pietoni.', s: { obiecte: [POL, COPIL] } },
  { c: 'B', poza: 'arata', t: 'Polițistul îi spune: „Bună ziua! Aici nu este trecere de pietoni. Te rog să mergi până la zebră.” Copilul răspunde: „Bună ziua! Mulțumesc, merg acolo.”', s: { obiecte: [POL, COPIL, balon('b1', 'Mergi până la zebră.', 200, 50), balon('b2', 'Mulțumesc!', 430, 70)] } },
  { c: 'B', q: { text: 'Cum a răspuns copilul?', var: ['politicos, și l-a ascultat', 'urât, și a fugit', 'nu a spus nimic și a traversat'], corect: 'politicos, și l-a ascultat', bine: 'Bravo! Așa arată cooperarea.', rau: 'Copilul a salutat, a mulțumit și a mers la zebră. A fost politicos și l-a ascultat pe polițist.' }, s: { obiecte: [POL, COPIL] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă m-am rătăcit, ce îi spun polițistului?' },
  { c: 'B', poza: 'arata', t: 'Îi spui: „Bună ziua! M-am rătăcit de mama.” Spui cum te numești și, dacă îl știi, numărul de telefon al unui părinte. Apoi rămâi cu polițistul până vine familia ta.', s: { obiecte: [POL, COPIL, balon('b1', 'M-am rătăcit de mama.', 430, 70)] } },
  { c: 'B', poza: 'arata', t: 'De aceea e bine să știi pe de rost numele tău, adresa și numărul de telefon al unui părinte. Exersează-le acasă!', s: { obiecte: [{ k: 'nume', w: '📛 numele', box: true, bg: '#1565c0', c: '#fff', x: 130, y: 170, m: 24 }, { k: 'adresa', w: '🏠 adresa', box: true, bg: '#1565c0', c: '#fff', x: 312, y: 170, m: 24 }, { k: 'tel', w: '📞 telefonul', box: true, bg: '#1565c0', c: '#fff', x: 494, y: 170, m: 24 }] } },
  { c: 'B', q: { text: 'Ce e bine să știi pe de rost?', var: ['numele, adresa și telefonul unui părinte', 'numerele tuturor mașinilor', 'culoarea mașinii poliției'], corect: 'numele, adresa și telefonul unui părinte', bine: 'Corect! Așa te poate ajuta oricând un polițist.', rau: 'E bine să știi numele tău, adresa și un număr de telefon al unui părinte.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când vorbim cu polițistul, salutăm, vorbim clar și spunem adevărul. La sfârșit, îi mulțumim.', s: { obiecte: [balon('salut', '👋 salut', 130, 170), balon('clar', '🗣️ vorbesc clar', 312, 170), balon('multumesc', '🙏 mulțumesc', 494, 170)] } },
  { c: 'B', poza: 'arata', t: 'Polițistul adevărat poartă uniformă. Dacă un necunoscut fără uniformă îți spune că este polițist și te cheamă undeva, nu mergi cu el. Chemi un adult de încredere.' },
  { c: 'B', q: { text: 'Polițistul te-a ajutat să traversezi. Ce îi spui?', var: ['Mulțumesc!', 'Nimic.', 'Lasă-mă!'], corect: 'Mulțumesc!', bine: 'Perfect! Un mulțumesc îl bucură pe oricine.', rau: 'Când cineva ne ajută, îi spunem: „Mulțumesc!”' }, s: { obiecte: [POL, COPIL] } },
  { c: 'B', poza: 'arata', t: 'Activitate: jucați în perechi dialoguri pieton – polițist rutier. Unul este polițistul, celălalt pietonul. Exersați: m-am rătăcit, vreau să traversez, am văzut un semafor stricat.', s: { obiecte: [{ k: 'c1', e: '👮', x: 200, y: 170, m: 110 }, { k: 'c2', e: '👧', x: 424, y: 190, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep: „Bună ziua, domnule polițist! Am văzut un semafor stricat.”' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Polițistul îți mulțumește că ai anunțat. Așa ne ajutăm unii pe alții.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cooperăm cu polițistul rutier!', s: { obiecte: [], card: { titlu: '⭐ Cooperăm cu polițistul', randuri: ['Respect semnalele lui', 'Mă opresc și ascult când îmi vorbește', 'Salut, vorbesc clar, spun adevărul', 'Îi cer ajutorul când m-am rătăcit', 'Știu numele, adresa și un telefon de acasă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ascultăm polițistul, îi răspundem politicos și îi cerem ajutorul când avem nevoie.' });
  return [
    e('A coopera înseamnă...', 'a lucra împreună', ['a fugi', 'a te certa']),
    e('Polițistul îți vorbește pe stradă. Ce faci?', 'mă opresc și ascult', ['plec', 'râd']),
    e('Polițistul îți spune să mergi până la zebră. Ce faci?', 'merg la zebră', ['traversez pe loc', 'mă supăr']),
    e('Când vorbești cu polițistul, întâi...', 'saluți', ['țipi', 'pleci']),
    e('Polițistul te-a ajutat. Îi spui...', 'Mulțumesc!', ['Nimic.', 'Pa, du-te!']),
    e('Te-ai rătăcit. Ce îi spui polițistului?', 'cum te numești', ['o ghicitoare', 'nimic']),
    e('Ai văzut un semafor stricat. Pe cine anunți?', 'un polițist sau un adult', ['pe nimeni', 'un porumbel']),
    e('Un necunoscut fără uniformă te cheamă cu el. Ce faci?', 'nu merg și chem un adult', ['merg cu el', 'îi dau ghiozdanul']),
    e('Pe de rost e bine să știi...', 'adresa ta', ['toate mașinile', 'numele vecinilor de bloc']),
  ];
}
