// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Imaginează: brainstorming și alegerea soluției.
// Generarea de idei în grup (brainstorming: multe idei, fără critici, idei neobișnuite binevenite, construim pe ideile
// altora, notăm tot); gruparea ideilor; alegerea soluției după criterii stabilite dinainte: efortul necesar și impactul
// generat (tabelul efort–impact). Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-imagineaza-solutii', titlu: 'Imaginează: brainstorming și alegerea soluției', icon: '💡', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-imagineaza-solutii'] };
export const CAPITOLE = ['Pornim', 'Regulile brainstormingului', 'Furtuna de idei', 'Efort și impact', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const REGULI = coloanaCuv([['r1', '🔢 cât mai multe idei'], ['r2', '🤐 fără critici'], ['r3', '🦄 ideile ciudate sunt binevenite'], ['r4', '➕ construim pe ideile altora'], ['r5', '📝 notăm tot']], 50, { m: 24, bg: '#fde68a' }, 64);
const IDEI = [
  et('i1', '🖌️ coșuri pictate de noi', 160, 60, '#fef9c3', 20), et('i2', '✉️ cerere către director', 464, 60, '#fef9c3', 20),
  et('i3', '🦺 patrula eco în pauze', 160, 130, '#fef9c3', 20), et('i4', '📢 afișe despre plastic', 464, 130, '#fef9c3', 20),
  et('i5', '🤖 robot care strânge gunoiul', 160, 200, '#fef9c3', 20), et('i6', '🌼 flori în colț', 464, 200, '#fef9c3', 20),
  et('i7', '🎭 scenetă pentru colegi', 160, 270, '#fef9c3', 20), et('i8', '🏆 concurs „clasa curată”', 464, 270, '#fef9c3', 20),
];
const TABEL = [
  et('h1', 'efort mic', 260, 40, '#ffffff', 20), et('h2', 'efort mare', 500, 40, '#ffffff', 20),
  et('v1', 'impact mare', 70, 130, '#ffffff', 18), et('v2', 'impact mic', 70, 270, '#ffffff', 18),
  et('q1', '⭐ ✉️ cerere, 🖌️ coșuri', 260, 130, '#bbf7d0', 20), et('q2', '🤔 🦺 patrula eco', 500, 130, '#fde68a', 20),
  et('q3', '🙂 📢 afișe', 260, 270, '#bfdbfe', 20), et('q4', '✗ 🤖 robot', 500, 270, '#fecdd3', 20),
];
const tab = (k) => cu(TABEL, k, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Am găsit problema și cauza ei. Acum vine pasul cel mai plin de energie: Imaginează! Căutăm soluții.', s: { obiecte: [{ k: 'bec', e: '💡', x: 312, y: 150, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Ne amintim problema: gunoaie în colțul curții. Cauza aleasă: nimeni nu a cerut coșuri. Întrebarea noastră: Cum am putea face ca în curte să fie coșuri și mai puține gunoaie?', s: { obiecte: [et('pb', '🔴 gunoaie în colțul curții', 312, 90, '#fecdd3', 26), et('cz', '🌱 nimeni nu a cerut coșuri', 312, 170, '#fde68a', 26), et('cum', '💡 Cum am putea…?', 312, 260, '#bbf7d0', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am o singură idee. E suficient?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai multe minți au mai multe idei! De aceea facem un brainstorming. Cuvântul vine din engleză și înseamnă furtună în creier, adică o furtună de idei, în grup.', s: { obiecte: [{ k: 'furt', e: '🌩️', x: 200, y: 150, m: 120 }, { k: 'cap', e: '🧠', x: 430, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Brainstormingul are cinci reguli. Spunem cât mai multe idei. Nu criticăm nicio idee. Ideile ciudate sunt binevenite. Construim pe ideile altora. Și notăm tot.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'De ce fără critici? Pentru că o idee care pare ciudată îi poate da altcuiva o idee foarte bună. Spunem „Da, și…”, nu „Nu, pentru că…”.', s: { obiecte: [...cu(REGULI, ['r2', 'r4'], { lumina: true })] } },
  { c: 'B', q: { text: 'Un coleg spune o idee ciudată. Ce facem în brainstorming?', var: ['râdem de ea', 'o notăm și ne gândim cum o putem dezvolta', 'îi spunem să tacă'], corect: 'o notăm și ne gândim cum o putem dezvolta', bine: 'Bravo! Ideile ciudate pot duce la cele mai bune soluții.', rau: 'În brainstorming nu criticăm. Notăm fiecare idee și construim pe ea.' }, s: { obiecte: cu(REGULI, ['r2', 'r3'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum se face? Ne așezăm în grup. Fiecare scrie ideile pe bilețele colorate și le lipește pe tablă. Avem un timp stabilit, de exemplu zece minute.', s: { obiecte: [{ k: 'bil', e: '🟨🟩🟦🟪', x: 312, y: 130, m: 70 }, et('tm', '⏱️ 10 minute', 312, 260, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Iată ideile unei clase: coșuri pictate de copii, o cerere către director, o patrulă eco în pauze, afișe despre plastic, un robot care strânge gunoiul, flori în colț, o scenetă și un concurs.', s: { obiecte: IDEI } },
  { c: 'B', poza: 'arata', t: 'După furtună, grupăm ideile asemănătoare. Afișele și sceneta, de exemplu, au același scop: să le explice colegilor de ce nu aruncăm gunoaie pe jos.', s: { obiecte: cu(IDEI, ['i4', 'i7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește metoda prin care adunăm în grup cât mai multe idei?', var: ['brainstorming', 'interviu', 'reflecție'], corect: 'brainstorming', bine: 'Corect! Brainstormingul este o furtună de idei.', rau: 'Interviul înseamnă să întrebăm oamenii. Adunarea în grup a multor idei se numește brainstorming.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Avem opt idei! Pe care o alegem? Mie îmi place robotul!' },
  { c: 'B', poza: 'arata', t: 'Ca să alegem corect, stabilim dinainte criteriile, adică regulile după care alegem. Folosim două. Efortul: cât timp, câte materiale și câți oameni ne trebuie. Impactul: cât de mult ajută soluția.', s: { obiecte: [et('ef', '💪 efort: timp, materiale, oameni', 312, 110, '#fde68a', 26), et('im', '🎯 impact: cât de mult ajută', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Așezăm ideile într-un tabel cu patru căsuțe. Cele mai bune sunt în căsuța verde: efort mic și impact mare. Cererea către director și coșurile pictate sunt acolo.', s: { obiecte: tab('q1') } },
  { c: 'B', poza: 'arata', t: 'Robotul ar fi grozav, dar e foarte greu de construit și ar strânge doar gunoiul, fără să schimbe cauza. Efort mare, impact mic: îl lăsăm deoparte. Poate îl inventezi tu când vei fi mare!', s: { obiecte: tab('q4') } },
  { c: 'B', q: { text: 'Ce soluție alegem de obicei?', var: ['efort mare și impact mic', 'efort mic și impact mare', 'cea mai amuzantă'], corect: 'efort mic și impact mare', bine: 'Perfect! Facem mult bine cu puterile pe care le avem.', rau: 'O idee amuzantă sau foarte grea nu e mereu cea mai bună. Căutăm efort mic și impact mare.' }, s: { obiecte: tab('q1') } },
  { c: 'B', q: { text: 'Ce înseamnă impactul unei soluții?', var: ['cât costă', 'cât de mult ajută', 'cât de frumoasă e'], corect: 'cât de mult ajută', bine: 'Corect! Impactul arată cât de mult schimbă soluția lucrurile în bine.', rau: 'Ce ne cere o soluție este efortul. Impactul arată cât de mult ajută.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: în grupe de patru, faceți un brainstorming de zece minute despre întrebarea: Cum am putea face pauza mai veselă pentru toți? Apoi așezați ideile în tabelul efort și impact.', s: { obiecte: [{ k: 'bil2', e: '🟨🟩🟦🟪', x: 312, y: 120, m: 60 }, et('aq', 'Cum am putea face pauza mai veselă?', 312, 250, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Noi am avut douăzeci de idei! Cea mai bună: o cutie cu jocuri de curte, pe care o facem chiar noi.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: întâi multe idei, apoi alegem cu înțelepciune!', s: { obiecte: [], card: { titlu: '⭐ Imaginează', randuri: ['Brainstorming: multe idei, fără critici, notăm tot', '„Da, și…”: construim pe ideile altora', 'Alegem după criterii: efort mic, impact mare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Multe idei, fără critici. Apoi alegem după efort și impact.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Brainstorming înseamnă...', 'o furtună de idei, în grup', ['o ceartă', 'o lucrare scrisă']),
    e('În brainstorming, ideile colegilor...', 'nu le criticăm', ['le criticăm imediat', 'le ignorăm']),
    e('Câte idei căutăm în brainstorming?', 'cât mai multe', ['una singură', 'niciuna']),
    e('Ce spunem ca să construim pe ideea altcuiva?', '„Da, și…”', ['„Nu, pentru că…”', '„Asta e o prostie.”'], 'Spunem „Da, și…” și adăugăm ceva la ideea colegului.'),
    e('Efortul unei soluții înseamnă...', 'cât timp, materiale și oameni îi trebuie', ['cât de mult ajută', 'cât de frumoasă e']),
    e('Impactul unei soluții înseamnă...', 'cât de mult ajută', ['câte materiale îi trebuie', 'cine a spus-o']),
    e('Cea mai bună alegere are...', 'efort mic și impact mare', ['efort mare și impact mic', 'efort mare și impact mare']),
    e('Criteriile de alegere le stabilim...', 'dinainte', ['după ce am ales', 'niciodată'], 'Stabilim dinainte regulile după care alegem, ca să fim corecți.'),
    e('Ce facem cu ideile asemănătoare?', 'le grupăm', ['le aruncăm', 'le ascundem']),
  ];
}
