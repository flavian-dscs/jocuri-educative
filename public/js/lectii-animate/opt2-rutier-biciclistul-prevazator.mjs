// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Biciclistul prevăzător – norme de conduită
// preventivă; finalizarea unei povestiri (Radu în parc); traseul unui concurs de biciclete în siguranță. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-biciclistul-prevazator', titlu: 'Biciclistul prevăzător', icon: '🚴', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-biciclistul-prevazator'] };
export const CAPITOLE = ['Pornim', 'Ce face el', 'Povestea lui Radu', 'Concursul', 'Regula'];

const RADU = { k: 'radu', e: '🚴', x: 160, y: 190, m: 110 };
const TRASEU = [
  { k: 'start', w: 'START', box: true, bg: '#2e7d32', c: '#fff', x: 80, y: 290, m: 22 },
  { k: 'j1', e: '🔺', x: 190, y: 200, m: 50 },
  { k: 'j2', e: '🔺', x: 280, y: 140, m: 50 },
  { k: 'j3', e: '🔺', x: 370, y: 200, m: 50 },
  { k: 'sem', e: '🚦', x: 470, y: 120, m: 70 },
  { k: 'stop', w: 'linie de oprire', box: true, bg: '#c62828', c: '#fff', x: 520, y: 290, m: 22 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm cum se poartă un biciclist prevăzător.', s: { obiecte: [{ k: 'ciclist', e: '🚴', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Prevăzător? Ce înseamnă cuvântul acesta?' },
  { c: 'B', poza: 'arata', t: 'Prevăzător este cel care se gândește dinainte ce s-ar putea întâmpla și se pregătește. Așa ocolește pericolele.', s: { obiecte: [{ k: 'gand', e: '💭', x: 312, y: 170, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Biciclistul prevăzător privește departe, în fața lui, nu doar la roată. Așa vede din timp o groapă, o minge sau un cățel.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 140, y: 170, m: 90 }, { k: 'groapa', e: '🕳️', x: 300, y: 170, m: 70 }, { k: 'minge', e: '⚽', x: 410, y: 170, m: 70 }, { k: 'catel', e: '🐕', x: 520, y: 170, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Merge cu o viteză la care poate opri oricând. Păstrează distanța față de alți bicicliști și încetinește lângă pietoni.', s: { obiecte: [{ k: 'b1', e: '🚴', x: 180, y: 170, m: 100 }, { k: 'dist', w: '↔ distanță', box: true, bg: '#fff', c: '#333', x: 330, y: 170, m: 24 }, { k: 'b2', e: '🚴', x: 470, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Se gândește: de pe aleea din dreapta ar putea ieși cineva. Din spatele tufișului ar putea alerga un copil. Așa că merge mai încet și ține degetele pe frâne.', s: { obiecte: [{ k: 'tufis', e: '🌳', x: 400, y: 170, m: 130 }, { k: 'ciclist', e: '🚴', x: 190, y: 200, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Se îmbracă în haine deschise la culoare, cu elemente reflectorizante, ca să fie văzut. Iar când începe să se întunece, se întoarce acasă.', s: { obiecte: [{ k: 'vesta', e: '🦺', x: 220, y: 170, m: 110 }, { k: 'apus', e: '🌇', x: 420, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Biciclistul prevăzător...', var: ['se gândește dinainte la pericole', 'merge cât mai repede', 'se uită doar la roată'], corect: 'se gândește dinainte la pericole', bine: 'Corect! El vede pericolele din timp și le ocolește.', rau: 'Prevăzător înseamnă să te gândești dinainte la ce s-ar putea întâmpla și să fii pregătit.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să terminăm împreună o poveste! Radu pleacă în parc cu bicicleta, împreună cu tatăl lui. Își pune casca și verifică frânele.', s: { obiecte: [RADU, { k: 'tata', e: '🚶‍♂️', x: 300, y: 190, m: 100 }, { k: 'parc', e: '🌳', x: 480, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pe alee, Radu vede în față o minge care se rostogolește și un copil mic care aleargă după ea.', s: { obiecte: [RADU, { k: 'minge', e: '⚽', x: 380, y: 230, m: 60 }, { k: 'copil', e: '🧒', x: 480, y: 200, m: 90 }] } },
  { c: 'B', q: { text: 'Ce face Radu?', var: ['încetinește și oprește la timp', 'sună din sonerie și trece repede', 'se uită în altă parte'], corect: 'încetinește și oprește la timp', bine: 'Bravo! Radu frânează din timp și îl lasă pe copil să-și ia mingea.', rau: 'Copilul mic nu se uită la bicicletă. Radu este prevăzător: încetinește și oprește la timp.' }, s: { obiecte: [RADU, { k: 'minge', e: '⚽', x: 380, y: 230, m: 60 }, { k: 'copil', e: '🧒', x: 480, y: 200, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Mai departe, aleea coboară în pantă. Pe jos sunt frunze ude.', s: { obiecte: [{ k: 'panta', e: '⛰️', x: 220, y: 170, m: 120 }, { k: 'frunze', e: '🍂', x: 430, y: 200, m: 90 }] } },
  { c: 'B', q: { text: 'Cum coboară Radu panta cu frunze ude?', var: ['încet, frânând ușor', 'cât mai repede', 'cu mâinile ridicate'], corect: 'încet, frânând ușor', bine: 'Perfect! Pe frunze ude roata poate aluneca, așa că mergem încet.', rau: 'Pe pantă și pe frunze ude roata poate aluneca. Coborâm încet, frânând ușor.' }, s: { obiecte: [{ k: 'panta', e: '⛰️', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'La capătul aleii este strada. Radu coboară de pe bicicletă, îl așteaptă pe tata și traversează cu el, pe trecere, împingând bicicleta.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 240, m: 44 }, { k: 'tata', e: '🚶‍♂️', x: 250, y: 120, m: 90 }, { k: 'radu', e: '🚲', x: 370, y: 130, m: 80 }] } },
  { c: 'C', poza: 'bucuros', t: 'Radu a fost prevăzător de la început până la sfârșit!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum pregătim un concurs de biciclete, în siguranță. Unde îl facem?' },
  { c: 'C', poza: 'gandeste', t: 'În curtea școlii sau pe un teren de sport, departe de mașini!' },
  { c: 'B', poza: 'arata', t: 'Corect! Traseul are jaloane pentru slalom, un semafor din carton și o linie de oprire. Toți concurenții poartă cască, iar un adult supraveghează.', s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'Câștigă nu cel mai rapid, ci cel care respectă traseul, oprește la semafor și la linie și nu atinge jaloanele.', s: { obiecte: TRASEU.map((o) => (o.k === 'stop' || o.k === 'sem' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Unde organizăm un concurs de biciclete?', var: ['în curtea școlii, departe de mașini', 'pe stradă', 'în parcare'], corect: 'în curtea școlii, departe de mașini', bine: 'Bravo! Concursul se face doar într-un loc închis, fără mașini.', rau: 'Un concurs de biciclete se face într-un loc fără mașini, de exemplu în curtea școlii.' }, s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează traseul unui concurs de biciclete sigur. Pune pe el linia de start, jaloane, un semafor și o linie de oprire. Nu uita: totul departe de stradă!', s: { obiecte: [{ k: 'creion', e: '🖍️', x: 200, y: 170, m: 100 }, { k: 'foaie', e: '📄', x: 420, y: 170, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum este biciclistul prevăzător!', s: { obiecte: [], card: { titlu: '⭐ Biciclistul prevăzător', randuri: ['Mă gândesc dinainte la pericole', 'Privesc departe, în față', 'Merg încet, ca să pot opri oricând', 'Încetinesc lângă pietoni și copii', 'Mă îmbrac așa încât să fiu văzut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Biciclistul prevăzător privește departe, merge încet, poate opri oricând și se gândește dinainte la pericole.' });
  return [
    e('Prevăzător înseamnă...', 'să te gândești dinainte la pericole', ['să mergi foarte repede', 'să nu te uiți']),
    e('Pe bicicletă privești...', 'departe, în față', ['doar la roată', 'în telefon']),
    e('Viteza bună este cea la care...', 'poți opri oricând', ['nu te ajunge nimeni', 'fluieră vântul']),
    e('Lângă pietoni, biciclistul...', 'încetinește', ['accelerează', 'închide ochii']),
    e('O minge se rostogolește pe alee. Ce faci?', 'încetinesc și opresc', ['trec repede', 'o lovesc cu roata']),
    e('Pe frunze ude mergi...', 'încet', ['mai repede', 'fără mâini']),
    e('Se întunecă. Biciclistul prevăzător...', 'se întoarce acasă', ['pleacă în parc', 'stinge luminile']),
    e('Concursul de biciclete se ține...', 'departe de mașini', ['pe stradă', 'în parcare']),
    e('La concurs câștigă cel care...', 'respectă traseul și regulile', ['împinge colegii', 'taie traseul']),
  ];
}
