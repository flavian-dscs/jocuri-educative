// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Empatizează: de la problemă la oportunitate de schimbare.
// Observarea realității apropiate (școala, familia); ce este o problemă (cum este acum / cum ar fi bine să fie);
// empatia: ne punem în locul celor afectați; oportunitatea de schimbare și întrebarea „Cum am putea...?”. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-problema-oportunitate', titlu: 'Empatizează: de la problemă la oportunitate de schimbare', icon: '🔍', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-de-la-problema-la-oportunitate'] };
export const CAPITOLE = ['Pornim', 'Observăm', 'Ce e o problemă', 'În locul celuilalt', 'Oportunitatea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SCOALA = coloanaCuv([['s1', '🚪 îmbulzeală la ușa clasei'], ['s2', '🧴 sticle de apă uitate prin bănci'], ['s3', '📄 foi scrise pe o singură față'], ['s4', '📚 cărți rupte în colțul de lectură']], 80, { m: 22, bg: '#bfdbfe' }, 70);
const ACASA = coloanaCuv([['a1', '👟 pantofii stau grămadă la ușă'], ['a2', '⏰ dimineața, toată lumea se grăbește'], ['a3', '🔑 cheile se pierd mereu']], 100, { m: 22, bg: '#bbf7d0' }, 80);
const PROB = [
  et('acum', '😕 cum este acum', 140, 110, '#fecdd3', 24),
  { k: 'sag', e: '➡️', x: 312, y: 110, m: 54 },
  et('bine', '😊 cum ar fi bine', 484, 110, '#bbf7d0', 24),
  et('dif', 'diferența dintre ele = problema', 312, 240, '#fde68a', 26),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi facem primul pas al metodei noastre: Empatizează. Pornim în căutarea problemelor din jurul nostru.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Căutăm probleme? Eu credeam că trebuie să le evităm!' },
  { c: 'B', poza: 'bucuros', t: 'Le căutăm ca să le rezolvăm! Pentru asta devenim detectivi. Un detectiv observă lucruri pe lângă care alții trec fără să le vadă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite ce a observat o clasă într-o săptămână. La ieșire, e îmbulzeală la ușă. Sticlele de apă rămân uitate prin bănci. Multe foi sunt scrise pe o singură față. Iar cărțile din colțul de lectură sunt rupte.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Și acasă putem observa. Pantofii stau grămadă la ușă, dimineața toată lumea se grăbește, iar cheile se pierd mereu.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Cum descoperă un detectiv problemele din jur?', var: ['observă cu atenție', 'stă cu ochii închiși', 'se uită doar la televizor'], corect: 'observă cu atenție', bine: 'Corect! Ochii atenți văd ce le scapă altora.', rau: 'Ca să găsim problemele, trebuie să privim cu atenție în jur, la școală și acasă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dar ce este, de fapt, o problemă? Este o situație care nu merge cum ar trebui și care îi încurcă sau îi supără pe unii oameni. Este diferența dintre cum este acum și cum ar fi bine să fie.', s: { obiecte: PROB } },
  { c: 'B', poza: 'arata', t: 'De exemplu, acum pantofii stau grămadă și toți se împiedică de ei. Ar fi bine ca fiecare pereche să stea la locul ei. Diferența dintre acestea două este problema.', s: { obiecte: [et('acum2', '👟👟👟 grămadă', 140, 110, '#fecdd3', 24), { k: 'sag2', e: '➡️', x: 312, y: 110, m: 54 }, et('bine2', '👟 | 👟 | 👟 în ordine', 484, 110, '#bbf7d0', 24), et('dif2', 'problema: ne împiedicăm de pantofi', 312, 240, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Care dintre acestea este o problemă?', var: ['colegii se împiedică de ghiozdanele de pe jos', 'astăzi afară e soare', 'îmi place ciocolata'], corect: 'colegii se împiedică de ghiozdanele de pe jos', bine: 'Bravo! Situația îi încurcă pe colegi și se poate îmbunătăți. Este o problemă.', rau: 'Soarele și gusturile noastre nu încurcă pe nimeni. Ghiozdanele de pe jos îi încurcă pe colegi, deci sunt o problemă.' }, s: { obiecte: PROB } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă doar pe mine mă deranjează ceva?' },
  { c: 'B', poza: 'arata', t: 'Atunci îi întrebi și pe ceilalți. Dacă îi încurcă pe mai mulți oameni, atunci este o problemă a tuturor și merită să lucrați împreună la ea. Așa aflăm ce problemă este cu adevărat importantă.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum vine partea cea mai importantă a pasului Empatizează. Ne punem în locul celor pe care îi încurcă problema. Ne întrebăm: cum m-aș simți eu, dacă aș fi în locul lui?', s: { obiecte: [{ k: 'eu', e: '🧒', x: 200, y: 140, m: 110 }, { k: 'inima', e: '💗', x: 312, y: 140, m: 70 }, { k: 'el', e: '👧', x: 424, y: 140, m: 110 }, et('loc', 'mă pun în locul celuilalt', 312, 300, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Pe cine încurcă îmbulzeala de la ușă? Pe colegul care merge mai încet, pe cei mici care trec pe hol, pe doamna învățătoare. Mergem la ei și îi întrebăm cum se simt.', s: { obiecte: cu(SCOALA, 's1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă aș fi în clasa întâi, nu mi-ar plăcea să mă împingă cei mari pe hol.' },
  { c: 'B', poza: 'bucuros', t: 'Vezi? Chiar acum ai empatizat. Te-ai gândit la ce simt cei mici.' },
  { c: 'B', poza: 'arata', t: 'Pe cine încurcă foile scrise pe o singură față? Pe cei care golesc coșurile, dar și natura, pentru că se folosește mai multă hârtie decât e nevoie.', s: { obiecte: cu(SCOALA, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să empatizezi?', var: ['să te pui în locul celuilalt', 'să râzi de problema altuia', 'să te gândești doar la tine'], corect: 'să te pui în locul celuilalt', bine: 'Perfect! Încerci să simți și să înțelegi ce simte celălalt.', rau: 'Empatia înseamnă să te pui în locul celuilalt și să înțelegi ce simte.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și acum, partea magică. Fiecare problemă ascunde o oportunitate, adică o șansă de a schimba ceva în bine. O problemă găsită este începutul unui proiect!', s: { obiecte: [{ k: 'prob', e: '🧩', l: 'problema', x: 200, y: 140, m: 110 }, { k: 'sag3', e: '➡️', x: 312, y: 140, m: 60 }, { k: 'opor', e: '🌟', l: 'oportunitatea', x: 424, y: 140, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să găsim oportunitatea, transformăm problema într-o întrebare care începe cu: Cum am putea...? De exemplu: Cum am putea ca fiecare pereche de pantofi să aibă locul ei?', s: { obiecte: [et('p', '👟 Pantofii stau grămadă.', 312, 90, '#fecdd3', 24), { k: 'jos', e: '⬇️', x: 312, y: 165, m: 44 }, et('cap', '💡 Cum am putea ca fiecare pereche să aibă locul ei?', 312, 250, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Iar de aici vin ideile de proiect: un raft desenat cu numele fiecăruia, etichete colorate pe podea sau o cutie pentru papuci. Ideile le vom alege în lecția următoare.', s: { obiecte: rand([['i1', '🗄️', 'raft cu nume'], ['i2', '🏷️', 'etichete'], ['i3', '📦', 'cutie pentru papuci']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Problema: sticlele de apă rămân uitate prin bănci. Care este o întrebare de tip Cum am putea?', var: ['Cum am putea să ne amintim de sticle?', 'Cine e vinovat?', 'De ce nu-mi pasă?'], corect: 'Cum am putea să ne amintim de sticle?', bine: 'Bravo! Întrebarea caută o soluție, nu un vinovat.', rau: 'Nu căutăm vinovați. Întrebarea Cum am putea ne ajută să găsim soluții.' }, s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă jurnalul detectivului. Timp de o zi, notează trei situații care îi încurcă pe oameni, acasă sau la școală. Pentru una dintre ele, scrie o întrebare: Cum am putea...?', s: { obiecte: [{ k: 'jurnal', e: '📓', x: 200, y: 150, m: 110 }, { k: 'lupa2', e: '🔍', x: 430, y: 150, m: 100 }, et('tema', '3 situații + o întrebare Cum am putea...?', 312, 300, '#fde68a', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Prima mea problemă: cheile pierdute! Cum am putea să le găsim mereu?' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o problemă bine înțeleasă este o șansă de a schimba ceva în bine.', s: { obiecte: [], card: { titlu: '⭐ De la problemă la oportunitate', randuri: ['Observ atent la școală și acasă', 'Problema = diferența dintre cum e și cum ar fi bine', 'Empatizez: mă pun în locul celor afectați', 'Întreb: Cum am putea...? Așa găsesc oportunitatea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Observăm, înțelegem problema, ne punem în locul celorlalți și o transformăm în întrebarea Cum am putea...?' });
  return [
    e('O problemă este...', 'diferența dintre cum e și cum ar fi bine', ['un lucru care merge perfect', 'o glumă']),
    e('Ce face un bun detectiv de probleme?', 'observă cu atenție', ['închide ochii', 'se grăbește']),
    e('A empatiza înseamnă...', 'a te pune în locul celuilalt', ['a te supăra', 'a câștiga']),
    e('Oportunitate înseamnă...', 'o șansă de a schimba ceva în bine', ['o pedeapsă', 'o greșeală']),
    e('Cu ce cuvinte începe întrebarea care caută soluții?', 'Cum am putea...?', ['Cine e de vină?', 'De ce eu?']),
    e('Ceva te deranjează doar pe tine. Ce faci?', 'îi întreb și pe ceilalți', ['mă cert cu toți', 'nu spun nimic']),
    e('Care este o problemă la școală?', 'îmbulzeala la ușa clasei', ['o zi însorită', 'o oră frumoasă']),
    e('Pasul în care căutăm problemele și înțelegem oamenii este...', 'Empatizează', ['Comunică', 'Reflectează']),
    e('O problemă găsită poate fi...', 'începutul unui proiect', ['un motiv de ceartă', 'un secret']),
  ];
}
