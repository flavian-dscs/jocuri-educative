// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Pietonul prevăzător – evitarea riscului ca pieton,
// norme de conduită preventivă, situații de risc puse în legătură cu regula potrivită; jocul „Așa DA, așa NU”. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-pieton-prevazator', titlu: 'Pietonul prevăzător', icon: '👀', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-conduita-preventiva'] };
export const CAPITOLE = ['Pornim', 'Ce înseamnă', 'Așa DA, așa NU', 'Situații', 'Regula'];

const DA = (k, e, x) => ({ k, e, x, y: 180, m: 90, l: 'Așa DA ✅' });
const NU = (k, e, x) => ({ k, e, x, y: 180, m: 90, l: 'Așa NU ❌' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm să fim pietoni prevăzători.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă prevăzător?' },
  { c: 'B', poza: 'arata', t: 'Prevăzător este cel care se gândește dinainte la ce s-ar putea întâmpla și alege varianta sigură.', s: { obiecte: [{ k: 'cap', e: '🤔', x: 230, y: 170, m: 110 }, { k: 'scut', e: '🛡️', x: 410, y: 170, m: 100 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'De exemplu, un pieton prevăzător pleacă de acasă din timp. Așa nu se grăbește și nu aleargă pe stradă.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 230, y: 170, m: 100 }, { k: 'merg', e: '🚶', x: 410, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'El se gândește: oare m-a văzut șoferul? De aceea se uită mereu înainte să pășească și așteaptă ca mașina să oprească de tot.', s: { obiecte: [{ k: 'om', e: '🧒', x: 200, y: 180, m: 90 }, { k: 'masina', e: '🚗', x: 420, y: 180, m: 100 }, { k: 'intreb', w: '?', x: 310, y: 90, m: 60, c: '#fdd835' }] } },
  { c: 'B', q: { text: 'Cine este un pieton prevăzător?', var: ['cel care se gândește dinainte', 'cel care aleargă primul', 'cel care nu se uită'], corect: 'cel care se gândește dinainte', bine: 'Corect! Pietonul prevăzător se gândește dinainte și alege varianta sigură.', rau: 'Cine aleargă sau nu se uită nu se poate feri. Prevăzător este cel care se gândește dinainte.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să jucăm „Așa DA, așa NU”! Eu îți arăt o situație, iar tu alegi dacă e bine sau nu.', s: { obiecte: [{ k: 'da', w: 'Așa DA', box: true, bg: '#2e7d32', c: '#fff', x: 200, y: 170, m: 34 }, { k: 'nu', w: 'Așa NU', box: true, bg: '#c62828', c: '#fff', x: 424, y: 170, m: 34 }] } },
  { c: 'B', poza: 'arata', t: 'Așa DA: aștepți pe trotuar, departe de bordură, până se face verde. Așa NU: stai pe bordură sau cu un picior pe carosabil.', s: { obiecte: [DA('astept', '🧍', 200), NU('bordura', '🦶', 424)] } },
  { c: 'B', q: { text: 'Un copil iese pe stradă dintre mașinile parcate. Este „Așa DA” sau „Așa NU”?', var: ['Așa NU', 'Așa DA'], corect: 'Așa NU', bine: 'Corect! Dintre mașinile parcate nu ne văd șoferii.', rau: 'Mașinile parcate ne ascund de șoferi. Asta este „Așa NU”.' }, s: { obiecte: [{ k: 'p1', e: '🚙', x: 220, y: 170, m: 100 }, { k: 'om', e: '🧒', x: 330, y: 190, m: 60 }, { k: 'p2', e: '🚐', x: 440, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Un copil poartă seara o vestă reflectorizantă. Este „Așa DA” sau „Așa NU”?', var: ['Așa DA', 'Așa NU'], corect: 'Așa DA', bine: 'Bravo! Vesta reflectorizantă îl ajută pe șofer să-l vadă.', rau: 'Vesta reflectorizantă strălucește în lumina farurilor. Este „Așa DA”.' }, s: { obiecte: [{ k: 'luna', e: '🌙', x: 160, y: 120, m: 80 }, { k: 'vesta', e: '🦺', x: 360, y: 180, m: 120 }] } },
  { c: 'B', q: { text: 'Un copil se uită în telefon în timp ce traversează. Este „Așa DA” sau „Așa NU”?', var: ['Așa NU', 'Așa DA'], corect: 'Așa NU', bine: 'Corect! Pe trecere avem ochii la drum, nu în telefon.', rau: 'Cine se uită în telefon nu vede mașinile. Este „Așa NU”.' }, s: { obiecte: [{ k: 'tel', e: '📱', x: 312, y: 170, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pietonul prevăzător știe ce regulă se potrivește în fiecare situație. Uite câteva exemple.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Pe stradă vine o ambulanță sau o mașină de pompieri, cu sirena pornită. Rămâi pe trotuar și o lași să treacă, chiar dacă ai verde.', s: { obiecte: [{ k: 'amb', e: '🚑', x: 220, y: 170, m: 110 }, { k: 'pomp', e: '🚒', x: 420, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'O mașină iese cu spatele dintr-o curte. Te oprești și aștepți până iese de tot.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 200, y: 150, m: 110 }, { k: 'masina', e: '🚗', x: 380, y: 210, m: 80, lumina: true }, { k: 'stai', e: '✋', x: 520, y: 150, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Un prieten te strigă de pe partea cealaltă a străzii. Nu fugi spre el! Mergi la trecerea de pietoni și traversezi corect.', s: { obiecte: [{ k: 'prieten', e: '🙋', x: 470, y: 100, m: 80 }, { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 190, m: 44 }, { k: 'om', e: '🧒', x: 150, y: 280, m: 70 }] } },
  { c: 'B', q: { text: 'Auzi sirena unei ambulanțe. Ce faci?', var: ['rămân pe trotuar și o las să treacă', 'traversez repede înaintea ei', 'alerg după ea'], corect: 'rămân pe trotuar și o las să treacă', bine: 'Bravo! Ambulanța se grăbește să ajute pe cineva. O lăsăm să treacă.', rau: 'Mașinile cu sirenă trec primele. Rămânem pe trotuar și le lăsăm să treacă.' }, s: { obiecte: [{ k: 'amb', e: '🚑', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: mă gândesc întâi, apoi pășesc!' },
  { c: 'B', poza: 'arata', t: 'Activitate: fă două cartonașe, unul verde cu DA și unul roșu cu NU. Acasă, spune o situație de pe stradă, iar familia ta ridică cartonașul potrivit. Apoi schimbați rolurile!', s: { obiecte: [{ k: 'da', w: 'DA', box: true, bg: '#2e7d32', c: '#fff', x: 220, y: 170, m: 44 }, { k: 'nu', w: 'NU', box: true, bg: '#c62828', c: '#fff', x: 404, y: 170, m: 44 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face pietonul prevăzător!', s: { obiecte: [], card: { titlu: '⭐ Pietonul prevăzător', randuri: ['Plec din timp, ca să nu mă grăbesc', 'Mă întreb: m-a văzut șoferul?', 'Las să treacă ambulanța și pompierii', 'Mă gândesc întâi, apoi pășesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pietonul prevăzător se gândește dinainte și alege varianta sigură.' });
  return [
    e('Prevăzător înseamnă să...', 'te gândești dinainte', ['alergi primul', 'nu te uiți']),
    e('Ca să nu te grăbești pe stradă, pleci de acasă...', 'din timp', ['în ultimul minut', 'în fugă']),
    e('Aștepți verdele...', 'pe trotuar, departe de bordură', ['cu un picior pe carosabil', 'pe bordură']),
    e('Vine o ambulanță cu sirena pornită. Tu...', 'o lași să treacă', ['traversezi înaintea ei', 'alergi după ea']),
    e('O mașină iese cu spatele din curte. Tu...', 'te oprești și aștepți', ['treci repede prin spatele ei', 'o ocolești în fugă']),
    e('Un prieten te strigă de peste drum. Tu...', 'mergi la trecerea de pietoni', ['fugi direct la el', 'traversezi printre mașini']),
    e('Seara, o vestă reflectorizantă este...', 'Așa DA', ['Așa NU']),
    e('Să ieși dintre mașinile parcate este...', 'Așa NU', ['Așa DA']),
    e('Înainte să pășești pe stradă, te întrebi...', 'm-a văzut șoferul?', ['ce mâncăm azi?', 'cât e ceasul?']),
  ];
}
