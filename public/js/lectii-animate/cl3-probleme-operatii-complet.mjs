// Matematică, clasa a III-a: Probleme cu două sau mai multe operații: părțile problemei (datele și întrebarea), cei
// șase pași ai rezolvării (citim, scriem datele pe scurt, facem planul cu întrebări, rezolvăm, verificăm, scriem
// răspunsul), rezolvarea ca exercițiu unic, cu paranteze unde trebuie, rezolvarea pe două căi, capcane (parantezele
// uitate, „mai puține” care cere adunare, datele în plus, răspunsul fără unitate de măsură) și o problemă din viața
// reală (excursia clasei). Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-probleme-operatii-complet', baza: 'cl3-probleme-operatii', titlu: 'Probleme cu mai multe operații: planul', icon: '📝', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-probleme-mai-multe-operatii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 70, dy = 55) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
const lum = (lista, i) => lista.map((o, j) => (j === i ? { ...o, lumina: true, bg: '#fde68a' } : o));
const OUA = enunt('o', ['🧺 Bunica a strâns 45 de ouă luni și 38 de ouă marți.', 'A dat vecinei 30 de ouă.', 'Câte ouă i-au rămas?']);
const PASII = [
  ['1. Citim atent problema.', '#e0f2fe'], ['2. Scriem datele pe scurt.', '#e0f2fe'], ['3. Facem planul cu întrebări.', '#fef3c7'],
  ['4. Rezolvăm fiecare întrebare.', '#fef3c7'], ['5. Verificăm rezultatul.', '#dcfce7'], ['6. Scriem răspunsul.', '#dcfce7'],
].map(([w, bg], i) => ({ k: `pas${i}`, w, box: true, bg, m: 21, x: 312, y: 55 + i * 55 }));
const COFETARIA = enunt('c', ['🧁 O cofetărie a copt 6 tăvi cu câte 24 de prăjituri.', 'Dimineața a vândut 58 de prăjituri,', 'iar după-amiază a vândut 49.', 'Câte prăjituri au rămas?'], 60, 52);
const DATE = [
  { k: 'd0', w: 'Știm: 6 tăvi × 24 de prăjituri', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 70 },
  { k: 'd1', w: 'vândute: 58 dimineața, 49 după-amiază', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 135 },
  { k: 'd2', w: 'Aflăm: câte prăjituri au rămas?', box: true, bg: '#fde68a', m: 22, x: 312, y: 215 },
];
const LAZI = enunt('z', ['🍎 Bunicul are 3 lăzi cu câte 30 kg de mere', '🍐 și 2 lăzi cu câte 25 kg de pere.', 'Vinde 75 kg de fructe.', 'Câte kilograme de fructe îi rămân?'], 60, 52);
const EXCURSIA = enunt('x', ['🚌 În excursie merg 24 de copii și 3 adulți.', 'Biletul de copil costă 10 lei,', 'iar biletul de adult costă 20 de lei.', 'Cât costă toate biletele?'], 60, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu două sau trei operații, pas cu pas, ca niște detectivi ai numerelor.' },
  { c: 'C', poza: 'gandeste', t: 'Uneori citesc problema și nu știu de unde să încep.' },
  { c: 'B', poza: 'arata', t: 'Orice problemă are două părți. Enunțul ne dă datele, adică numerele pe care le cunoaștem. Întrebarea ne spune ce trebuie să aflăm.', s: { obiecte: OUA } },
  { c: 'B', q: { text: 'Care este întrebarea problemei?', var: ['Câte ouă au rămas?', 'A dat vecinei.', 'A strâns marți.'], corect: 'Câte ouă au rămas?', bine: 'Bravo! Întrebarea se termină cu semnul întrebării și ne spune ce aflăm. Restul sunt datele problemei.', rau: 'Întrebarea ne spune ce trebuie să aflăm: câte ouă au rămas. Celelalte sunt date, lucruri pe care le știm deja.' }, s: { obiecte: lum(OUA, 2) } },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne pierdem, urmăm mereu aceiași șase pași. Primii doi ne ajută să înțelegem problema, iar ultimii doi ne ajută să nu greșim.', s: { obiecte: PASII } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasul unu: citim atent. O cofetărie a copt șase tăvi cu câte douăzeci și patru de prăjituri. Dimineața a vândut cincizeci și opt, iar după-amiază patruzeci și nouă. Câte prăjituri au rămas?', s: { obiecte: COFETARIA } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: scriem datele pe scurt, fără cuvinte în plus. Așa vedem dintr-o privire ce știm și ce aflăm.', s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'Pasul trei: planul. Ne întrebăm ce ne lipsește ca să răspundem. Ne lipsește câte prăjituri au fost și câte s-au vândut în total. Fiecare lipsă devine o întrebare.', s: { obiecte: [], creta: ['1) Câte prăjituri au fost?', '2) Câte prăjituri s-au vândut?', '3) Câte prăjituri au rămas?'], cretaY: 90 } },
  { c: 'B', q: { text: '1) Câte prăjituri au fost? 6 × 24 = ?', rostit: 'Prima întrebare: câte prăjituri au fost? Șase ori douăzeci și patru. Cât fac?', var: [144, 124, 30], corect: 144, bine: 'Bravo! Șase ori douăzeci egal o sută douăzeci, plus șase ori patru, douăzeci și patru: o sută patruzeci și patru.', rau: 'Sunt șase tăvi cu câte douăzeci și patru, deci înmulțim. O sută douăzeci plus douăzeci și patru egal o sută patruzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'A doua întrebare: câte prăjituri s-au vândut? Cincizeci și opt plus patruzeci și nouă egal o sută șapte.', s: { creta: ['1) Câte prăjituri au fost?', '6 × 24 = 144', '2) Câte prăjituri s-au vândut?', '58 + 49 = 107', '3) Câte prăjituri au rămas?'], cretaY: 50 } },
  { c: 'B', q: { text: '3) Câte au rămas? 144 − 107 = ?', rostit: 'A treia întrebare: câte prăjituri au rămas? O sută patruzeci și patru minus o sută șapte. Cât fac?', var: [37, 47, 251], corect: 37, bine: 'Corect! O sută patruzeci și patru minus o sută șapte egal treizeci și șapte.', rau: 'Din toate prăjiturile scădem pe cele vândute: o sută patruzeci și patru minus o sută șapte egal treizeci și șapte.' } },
  { c: 'B', poza: 'arata', t: 'Acum scriem toată rezolvarea într-un singur exercițiu. Parantezele arată că întâi adunăm prăjiturile vândute și abia apoi le scădem.', s: { creta: ['6 × 24 − (58 + 49)', '= 144 − 107', '!= 37'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Problema se poate rezolva și pe altă cale. Scădem întâi ce s-a vândut dimineața, apoi ce s-a vândut după-amiază. Rezultatul este același.', s: { creta: ['A doua cale:', '144 − 58 = 86', '86 − 49 = 37', '6 × 24 − 58 − 49 = 37'], cretaY: 80 } },
  { c: 'B', poza: 'bucuros', t: 'Pașii cinci și șase: verificăm și scriem răspunsul. Ce a rămas plus tot ce s-a vândut trebuie să dea toate prăjiturile. Răspuns: au rămas treizeci și șapte de prăjituri.', s: { creta: ['Verificare: 37 + 58 + 49 = 144 ✓', '!R: Au rămas 37 de prăjituri.'], cretaY: 120 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Bunicul are trei lăzi cu câte treizeci de kilograme de mere și două lăzi cu câte douăzeci și cinci de kilograme de pere. Vinde șaptezeci și cinci de kilograme. Câte kilograme îi rămân?', s: { obiecte: LAZI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Fac planul! Câte kilograme de mere are? Câte kilograme de pere are? Câte are în total? Câte îi rămân?' },
  { c: 'B', q: { text: 'Câte kg are în total? 3 × 30 + 2 × 25 = ?', rostit: 'Câte kilograme de fructe are bunicul în total? Trei ori treizeci, plus doi ori douăzeci și cinci. Cât fac?', var: [140, 115, 90], corect: 140, bine: 'Bravo! Nouăzeci de kilograme de mere și cincizeci de kilograme de pere fac o sută patruzeci.', rau: 'Întâi înmulțirile: trei ori treizeci egal nouăzeci, doi ori douăzeci și cinci egal cincizeci. Apoi adunăm: o sută patruzeci.' }, s: { obiecte: [], creta: ['3 × 30 + 2 × 25 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte kg îi rămân? 140 − 75 = ?', rostit: 'Câte kilograme îi rămân? O sută patruzeci minus șaptezeci și cinci. Cât fac?', var: [65, 75, 215], corect: 65, bine: 'Corect! Îi rămân șaizeci și cinci de kilograme de fructe.', rau: 'Din tot ce are scădem ce a vândut: o sută patruzeci minus șaptezeci și cinci egal șaizeci și cinci.' }, s: { creta: ['3 × 30 + 2 × 25 = 140', '140 − 75 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Exercițiul întreg este trei ori treizeci, plus doi ori douăzeci și cinci, minus șaptezeci și cinci. Verific: șaizeci și cinci plus șaptezeci și cinci fac o sută patruzeci.', s: { creta: ['3 × 30 + 2 × 25 − 75 = 65', 'Verificare: 65 + 75 = 140 ✓', '!R: Îi rămân 65 kg de fructe.'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Aici nu am avut nevoie de paranteze, pentru că înmulțirile se fac oricum primele. Dar uneori parantezele sunt obligatorii.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: parantezele uitate. Ana are o sută de lei. Cumpără două cărți a câte optsprezece lei și un penar de douăzeci și cinci de lei. Câți lei îi rămân?', s: { creta: ['greșit: 100 − 2 × 18 + 25 = 89', 'corect: 100 − (2 × 18 + 25) = 39'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce exercițiu arată corect restul Anei?', rostit: 'Ana plătește și cărțile, și penarul. Exercițiul corect este cel fără paranteze sau cel cu paranteze?', var: ['cel cu paranteze', 'cel fără paranteze'], corect: 'cel cu paranteze', bine: 'Bravo! Paranteza adună întâi tot ce a cheltuit: șaizeci și unu de lei. O sută minus șaizeci și unu egal treizeci și nouă de lei.', rau: 'Fără paranteze, penarul s-ar aduna la bani, nu s-ar scădea. Paranteza adună tot ce a cheltuit, șaizeci și unu de lei, iar restul este treizeci și nouă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele care par să spună operația. Dan are patruzeci și cinci de bile, cu douăsprezece mai puține decât Radu. Câte bile are Radu?', s: { creta: ['Dan: 45 de bile', 'cu 12 mai puține decât Radu', 'Radu: ?'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câte bile are Radu?', var: [57, 33], corect: 57, bine: 'Corect! Dacă Dan are mai puține, atunci Radu are mai multe: patruzeci și cinci plus doisprezece egal cincizeci și șapte.', rau: 'Atenție! Cuvintele mai puține sunt despre Dan, nu despre Radu. Radu are mai multe: patruzeci și cinci plus doisprezece egal cincizeci și șapte.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: datele în plus. Un autocar cu cincizeci de locuri pleacă la ora opt cu treizeci și doi de copii. La prima oprire mai urcă nouă copii. Câte locuri sunt libere? Ora plecării nu ne trebuie deloc!', s: { creta: ['50 de locuri, ora 8, 32 de copii, urcă 9', 'Ora 8 nu ne trebuie!', '50 − (32 + 9) = 9 locuri libere'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: răspunsul incomplet. Răspunsul este o propoziție întreagă, cu unitatea de măsură: lei, kilograme, prăjituri. Nu scriem doar un număr.', s: { creta: ['greșit: R: 9', '!R: Sunt 9 locuri libere.'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă din viața reală. În excursie merg douăzeci și patru de copii și trei adulți. Biletul de copil costă zece lei, iar biletul de adult costă douăzeci de lei. Cât costă toate biletele?', s: { obiecte: EXCURSIA, creta: [] } },
  { c: 'B', q: { text: '24 × 10 + 3 × 20 = ?', rostit: 'Douăzeci și patru ori zece, plus trei ori douăzeci. Cât costă toate biletele?', var: [300, 270, 57], corect: 300, bine: 'Bravo! Biletele copiilor costă două sute patruzeci de lei, ale adulților șaizeci. Împreună: trei sute de lei.', rau: 'Copiii: douăzeci și patru ori zece egal două sute patruzeci. Adulții: trei ori douăzeci egal șaizeci. Împreună: trei sute de lei.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare copil a adus câte cincisprezece lei pentru bilete. Ajung banii? Și dacă da, câți lei rămân?', s: { obiecte: [], creta: ['Bani strânși: 24 × 15 = 360 de lei', 'Bilete: 300 de lei', 'Rămân: 360 − 300 = ?'], cretaY: 110 } },
  { c: 'B', q: { text: '360 − 300 = ?', rostit: 'Trei sute șaizeci minus trei sute. Câți lei rămân după bilete?', var: [60, 40, 160], corect: 60, bine: 'Corect! Banii ajung și mai rămân șaizeci de lei, poate pentru înghețată!', rau: 'Trei sute șaizeci minus trei sute egal șaizeci. Banii ajung și rămân șaizeci de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Scriu totul într-un exercițiu: banii strânși, minus paranteza cu biletele. Răspuns: rămân șaizeci de lei!', s: { creta: ['24 × 15 − (24 × 10 + 3 × 20)', '= 360 − 300', '!= 60 de lei'], cretaY: 110 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul rezolvării unei probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu mai multe operații', randuri: ['Problema are date cunoscute și o întrebare.', 'Scriem datele pe scurt și facem planul cu întrebări.', 'Rezolvăm, apoi scriem totul într-un exercițiu, cu paranteze unde trebuie.', 'Verificăm și scriem răspunsul complet, cu unitatea de măsură.', 'Atenție la datele în plus și la cuvintele care păcălesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă planul: o întrebare pentru fiecare operație. Rezolvă pe rând și verifică.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧁 4 cutii cu câte 12 brioșe. Se mănâncă 15. Câte rămân?', 'Sunt patru cutii cu câte douăsprezece brioșe. Se mănâncă cincisprezece brioșe. Câte brioșe rămân?', 33, [48, 63]),
    b('🚌 În autobuz sunt 35 de oameni. Urcă 8, coboară 14. Câți sunt acum?', 'În autobuz sunt treizeci și cinci de oameni. Urcă opt și coboară paisprezece. Câți oameni sunt acum în autobuz?', 29, [41, 57]),
    b('Ce scriem la final, după verificare?', null, 'răspunsul', ['planul', 'datele'], 'Ultimul pas este o propoziție întreagă, cu unitatea de măsură.'),
    // mediu
    e('Mihai are 80 de lei. Cumpără 3 caiete a câte 6 lei și o carte de 32 de lei. Câți lei îi rămân?', 'Mihai are optzeci de lei. Cumpără trei caiete a câte șase lei și o carte de treizeci și doi de lei. Câți lei îi rămân?', 30, [94, 48], 'Adună tot ce a cheltuit, apoi scade din banii lui.'),
    e('Ioana are 56 de mărgele, cu 18 mai puține decât Maria. Câte au împreună?', 'Ioana are cincizeci și șase de mărgele, cu optsprezece mai puține decât Maria. Câte mărgele au împreună?', 130, [94, 112], 'Dacă Ioana are mai puține, Maria are mai multe. Află întâi câte are Maria.'),
    e('🍎 120 de mere în 3 coșuri egale. Din fiecare coș se iau 15. Câte rămân într-un coș?', 'O sută douăzeci de mere se pun în trei coșuri egale. Din fiecare coș se iau cincisprezece mere. Câte mere rămân într-un coș?', 25, [40, 105]),
    // de gândire
    e('📚 7 rafturi cu câte 9 cărți, 12 cărți pe masă și 4 copii. Câte cărți sunt?', 'Într-o cameră sunt șapte rafturi cu câte nouă cărți, douăsprezece cărți pe masă și patru copii. Câte cărți sunt în cameră?', 75, [79, 63], 'Atenție la datele în plus: copiii nu sunt cărți.'),
    e('O carte costă 24 de lei, un album cu 9 lei mai mult. Plătim cu 100 de lei. Cât rest primim?', 'O carte costă douăzeci și patru de lei, iar un album costă cu nouă lei mai mult. Cumpărăm amândouă și plătim cu o sută de lei. Cât rest primim?', 43, [67, 76], 'Află întâi prețul albumului, apoi cât costă amândouă, apoi restul.'),
  ];
}
