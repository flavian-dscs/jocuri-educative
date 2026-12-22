// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Semnalele polițistului rutier – fluierul,
// brațul ridicat, brațele întinse (față/spate – stai, lateral – treci), încetinire, grăbire; jocul „Polițistul”. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-semnalele-politistului', titlu: 'Semnalele polițistului rutier', icon: '👮', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-semnalele-politistului'] };
export const CAPITOLE = ['Pornim', 'Brațul ridicat', 'Brațele întinse', 'Alte semnale', 'Exersăm', 'Regula'];

const POL = { k: 'pol', e: '👮', x: 220, y: 170, m: 140 };
const semn = (k, w, bg, x = 450, y = 170) => ({ k, w, box: true, bg, c: '#fff', x, y, m: 26 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm o limbă fără cuvinte: semnalele polițistului rutier.', s: { obiecte: [{ ...POL, x: 312 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică fără cuvinte? Polițistul nu vorbește cu noi?' },
  { c: 'B', poza: 'arata', t: 'În intersecție este zgomot și sunt multe mașini. De aceea, polițistul vorbește cu brațele, cu bastonul și cu fluierul. Toți îi înțeleg semnalele.', s: { obiecte: [POL, { k: 'm1', e: '🚗', x: 430, y: 110, m: 70 }, { k: 'm2', e: '🚌', x: 500, y: 240, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Când auzi fluierul polițistului, te oprești și te uiți la el. Fluierul ne cheamă atenția.', s: { obiecte: [POL, { k: 'fluier', e: '📣', x: 450, y: 170, m: 100, cls: 'pulseaza' }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul semnal: polițistul ridică brațul drept în sus. Asta înseamnă: atenție, oprire! Toți cei care se apropie de intersecție se opresc.', s: { obiecte: [POL, { k: 'mana', e: '✋', x: 220, y: 40, m: 60 }, semn('stop', 'oprire pentru toți', '#c62828')] } },
  { c: 'B', poza: 'arata', t: 'Seamănă cu lumina galbenă a semaforului: toți se pregătesc să oprească. Pietonii nu pornesc pe trecere.', s: { obiecte: [POL, { k: 'galben', e: '🟡', x: 450, y: 170, m: 100, lumina: true }] } },
  { c: 'B', q: { text: 'Polițistul ridică brațul în sus. Ce înseamnă?', var: ['atenție, oprire', 'grăbește-te', 'poți să te joci'], corect: 'atenție, oprire', bine: 'Corect! Brațul ridicat înseamnă: atenție, oprire!', rau: 'Brațul ridicat în sus înseamnă: atenție, oprire! Toți cei care se apropie se opresc.' }, s: { obiecte: [POL, { k: 'mana', e: '✋', x: 220, y: 40, m: 60 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea semnal: polițistul întinde brațele în lateral, ca aripile unui avion. Acum contează cum stă el față de tine.', s: { obiecte: [{ k: 'st', e: '👈', x: 120, y: 170, m: 70 }, { ...POL, x: 312 }, { k: 'dr', e: '👉', x: 504, y: 170, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă polițistul stă cu fața sau cu spatele spre tine, tu stai. Pieptul și spatele lui sunt ca semaforul roșu.', s: { obiecte: [POL, semn('rosu', 'față sau spate: STAI', '#c62828')] } },
  { c: 'B', poza: 'arata', t: 'Dacă polițistul stă cu brațul întins spre tine, adică îi vezi umărul, poți trece. Brațul lui este ca verdele. Dar și atunci te uiți întâi dacă mașinile au oprit.', s: { obiecte: [POL, semn('verde', 'braț spre mine: TREC', '#2e7d32')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci: față sau spate, stau. Brațul întins spre mine, trec cu grijă.' },
  { c: 'B', q: { text: 'Polițistul stă cu spatele spre tine, cu brațele întinse. Ce faci?', var: ['stau pe trotuar', 'traversez', 'fug pe trecere'], corect: 'stau pe trotuar', bine: 'Bravo! Spatele polițistului e ca semaforul roșu.', rau: 'Când polițistul stă cu fața sau cu spatele spre noi, stăm pe trotuar și așteptăm.' }, s: { obiecte: [POL] } },
  { c: 'B', q: { text: 'Polițistul are brațul întins spre tine. Ce faci?', var: ['trec, după ce mă asigur', 'mă așez pe bordură', 'alerg fără să mă uit'], corect: 'trec, după ce mă asigur', bine: 'Perfect! Trecem, dar întâi ne asigurăm că mașinile au oprit.', rau: 'Brațul întins spre noi e ca verdele: putem trece, după ce ne uităm dacă mașinile au oprit.' }, s: { obiecte: [POL] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mai sunt și alte semnale. Când polițistul mișcă brațul în sus și în jos, le cere celor din trafic să meargă mai încet.', s: { obiecte: [POL, semn('incet', '⬆️⬇️ mai încet', '#ef6c00')] } },
  { c: 'B', poza: 'arata', t: 'Când rotește brațul, le cere să se grăbească și să elibereze intersecția. Dacă ești pe trecere, mergi mai repede, dar fără să alergi.', s: { obiecte: [POL, semn('repede', '🔄 grăbiți-vă', '#1565c0')] } },
  { c: 'B', poza: 'arata', t: 'Ține minte: semnalele polițistului sunt mai importante decât semaforul. Dacă semaforul arată verde, dar polițistul îți arată să stai, tu stai.', s: { obiecte: [POL, { k: 'sem', e: '🚦', x: 450, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Polițistul mișcă brațul în sus și în jos. Ce le cere celor din trafic?', var: ['să meargă mai încet', 'să claxoneze', 'să meargă mai repede'], corect: 'să meargă mai încet', bine: 'Corect! Brațul mișcat în sus și în jos înseamnă: mai încet.', rau: 'Când polițistul mișcă brațul în sus și în jos, cere să încetinim.' }, s: { obiecte: [POL] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Activitate: jucați în clasă jocul „Polițistul rutier”. Un copil este polițistul și face semnalele. Ceilalți sunt pietoni și arată ce fac: stau sau merg pe loc.', s: { obiecte: [{ ...POL, x: 160, m: 110 }, { k: 'c1', e: '🧒', x: 360, y: 190, m: 80 }, { k: 'c2', e: '👧', x: 480, y: 190, m: 80 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu polițistul! Ridic brațul: toată lumea stă!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum schimbați rolurile, ca fiecare să încerce.' },
  { c: 'B', q: { text: 'Ce e mai important: semnalul polițistului sau semaforul?', var: ['semnalul polițistului', 'semaforul', 'niciunul'], corect: 'semnalul polițistului', bine: 'Bravo! Ascultăm întâi de polițist.', rau: 'Semnalele polițistului sunt mai importante decât semaforul. Ascultăm întâi de el.' }, s: { obiecte: [] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte semnalele polițistului!', s: { obiecte: [], card: { titlu: '⭐ Semnalele polițistului', randuri: ['Fluierul – mă opresc și mă uit la el', 'Brațul ridicat – atenție, oprire', 'Cu fața sau cu spatele spre mine – stau', 'Cu brațul întins spre mine – trec, cu grijă', 'Polițistul e mai important decât semaforul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Brațul sus: oprire. Față sau spate spre tine: stai. Brațul întins spre tine: treci cu grijă. Sus-jos: mai încet.' });
  return [
    e('Polițistul ridică brațul drept în sus. Înseamnă...', 'atenție, oprire', ['treci repede', 'claxonează']),
    e('Polițistul stă cu fața spre tine, cu brațele întinse. Ce faci?', 'stau', ['trec', 'alerg']),
    e('Polițistul stă cu spatele spre tine. Ce faci?', 'stau', ['trec', 'mă joc']),
    e('Polițistul are brațul întins spre tine. Ce faci?', 'trec, după ce mă asigur', ['stau o oră', 'fug fără să mă uit']),
    e('Brațul mișcat în sus și în jos înseamnă...', 'mai încet', ['mai repede', 'stop pentru toți']),
    e('Brațul rotit înseamnă...', 'grăbiți-vă', ['opriți', 'întoarceți-vă']),
    e('Auzi fluierul polițistului. Ce faci?', 'mă opresc și mă uit la el', ['îmi astup urechile', 'fluier și eu']),
    e('Semaforul e verde, dar polițistul arată să stai. Ce faci?', 'stau', ['trec', 'mă supăr']),
    e('Brațul ridicat al polițistului seamănă cu lumina...', 'galbenă', ['verde', 'albastră']),
  ];
}
