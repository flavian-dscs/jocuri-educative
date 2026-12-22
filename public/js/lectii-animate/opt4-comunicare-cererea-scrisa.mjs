// Opțional „Comunicare relațională”, clasa a IV-a: Tehnica cererii scrise (9 pași spre succes). Profesor: Inimi.
// Programa nu detaliază cei 9 pași; aici sunt pașii unei cereri scrise obișnuite, de la pregătire până la predare.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-cererea-scrisa', titlu: 'Cererea scrisă: 9 pași spre succes', icon: '📝', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-cererea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Pregătirea', 'Scriem cererea', 'Verificăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const NOUA = [
  ['p1', '1. Știu ce cer și de ce'], ['p2', '2. Aflu cine aprobă'], ['p3', '3. Formula de adresare'], ['p4', '4. Mă prezint'], ['p5', '5. Vă rog să...'],
  ['p6', '6. Motivul'], ['p7', '7. Detaliile'], ['p8', '8. Mulțumesc, data, semnez'], ['p9', '9. Recitesc și predau'],
].map(([k, w], i) => et(k, w, i < 5 ? 160 : 450, i < 5 ? 45 + i * 66 : 78 + (i - 5) * 66, '#e5e7eb', 19));
const pas = (k) => cu(NOUA, k, { bg: '#bbf7d0', lumina: true });
const CERERE = [
  et('c1', 'Doamnă Directoare,', 312, 28, '#ffffff', 17),
  et('c2', 'Subsemnata Ana Pop, elevă în clasa a IV-a A,', 312, 70, '#ffffff', 16),
  et('c3', 'vă rog să ne aprobați un târg de cărți în holul școlii.', 312, 110, '#ffffff', 16),
  et('c4', 'Dorim să strângem cărți pentru biblioteca școlii.', 312, 150, '#ffffff', 16),
  et('c5', 'Târgul va fi vineri, după ore, cu doamna învățătoare.', 312, 190, '#ffffff', 16),
  et('c6', 'Vă mulțumesc!', 312, 230, '#ffffff', 16),
  et('c7', 'Data: 12 mai · Semnătura: Ana Pop', 312, 270, '#ffffff', 16),
  et('c8', 'Doamnei Directoare a Școlii Gimnaziale nr. 1', 312, 318, '#ffffff', 16),
];
const parte = (k) => cu(CERERE, k, { bg: '#bbf7d0', lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Unele cereri nu se fac doar cu vorba, ci în scris. Azi învățăm cererea scrisă, în nouă pași spre succes.', s: { obiecte: NOUA } },
  { c: 'C', poza: 'gandeste', t: 'Clasa noastră vrea să organizeze un târg de cărți la școală. Trebuie să o întrebăm pe doamna directoare.' },
  { c: 'B', poza: 'arata', t: 'Pentru lucruri importante, școala are nevoie de o cerere scrisă. Ea rămâne pe hârtie, poate fi citită cu atenție și primește un răspuns oficial.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasul unu: știu exact ce cer și de ce. Noi vrem un târg de cărți în holul școlii, ca să strângem cărți pentru biblioteca școlii.', s: { obiecte: pas('p1') } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: aflu cine poate aproba. Pentru un târg în școală, decide conducerea școlii, adică doamna directoare.', s: { obiecte: pas('p2') } },
  { c: 'B', q: { text: 'De ce aflăm întâi cine poate aproba cererea?', var: ['ca s-o trimitem celui care decide', 'ca să scriem mai mult', 'nu contează cui o dăm'], corect: 'ca s-o trimitem celui care decide', bine: 'Corect! O cerere ajunge la țintă doar dacă o citește cine poate decide.', rau: 'Contează mult cui îi dăm cererea. O adresăm celui care poate aproba.' }, s: { obiecte: pas('p2') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasul trei: sus, pe primul rând, scriu formula de adresare: Doamnă Directoare, cu inițiale mari și cu virgulă la final.', s: { obiecte: parte('c1') } },
  { c: 'B', poza: 'arata', t: 'Pasul patru: mă prezint. Subsemnata Ana Pop, elevă în clasa a patra A. Subsemnata sau subsemnatul înseamnă: eu, cea sau cel care semnez mai jos.', s: { obiecte: parte('c2') } },
  { c: 'B', poza: 'arata', t: 'Pasul cinci: scriu cererea, clar și politicos. Vă rog să ne aprobați un târg de cărți în holul școlii.', s: { obiecte: parte('c3') } },
  { c: 'B', poza: 'arata', t: 'Pasul șase: dau motivul. Dorim să strângem cărți pentru biblioteca școlii. Motivul o ajută pe doamna directoare să înțeleagă de ce e important.', s: { obiecte: parte('c4') } },
  { c: 'B', q: { text: 'Care propoziție este motivul cererii?', var: ['Dorim să strângem cărți pentru bibliotecă.', 'Doamnă Directoare,', 'Vă mulțumesc!'], corect: 'Dorim să strângem cărți pentru bibliotecă.', bine: 'Bravo! Motivul spune de ce cerem.', rau: 'Doamnă Directoare este adresarea, iar Vă mulțumesc este încheierea. Motivul spune de ce cerem.' }, s: { obiecte: CERERE } },
  { c: 'B', poza: 'arata', t: 'Pasul șapte: adaug detaliile. Când? Vineri, după ore. Cu cine? Cu doamna învățătoare. Așa arătăm că avem un plan.', s: { obiecte: parte('c5') } },
  { c: 'C', poza: 'gandeste', t: 'Deci arătăm că ne-am gândit la tot, ca doamna directoare să poată spune da mai ușor.' },
  { c: 'B', poza: 'arata', t: 'Exact! Pasul opt: închei cu Vă mulțumesc!, apoi scriu data și semnez. Jos, la sfârșit, scriu cui îi adresez cererea: Doamnei Directoare a școlii noastre.', s: { obiecte: parte(['c6', 'c7', 'c8']) } },
  { c: 'B', q: { text: 'Unde scrii data și semnătura?', var: ['la sfârșit, după mulțumire', 'pe primul rând', 'nicăieri'], corect: 'la sfârșit, după mulțumire', bine: 'Corect! Data și semnătura vin la sfârșit.', rau: 'Pe primul rând este adresarea. Data și semnătura le scriem la sfârșit, după Vă mulțumesc.' }, s: { obiecte: CERERE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pasul nouă: recitesc, corectez și predau. Caut greșelile, verific diacriticele și scrisul citeț. Apoi predau cererea și aștept răspunsul cu răbdare.', s: { obiecte: pas('p9') } },
  { c: 'B', poza: 'arata', t: 'Uite cererea întreagă. Are adresarea, prezentarea, ce cerem, de ce, detaliile, mulțumirea, data, semnătura și destinatarul.', s: { obiecte: CERERE } },
  { c: 'B', q: { text: 'Ce formulă de politețe nu lipsește dintr-o cerere?', var: ['vă rog', 'imediat', 'trebuie'], corect: 'vă rog', bine: 'Perfect! Vă rog și vă mulțumesc fac cererea politicoasă.', rau: 'Imediat și trebuie sună a ordin. Într-o cerere scriem: vă rog.' }, s: { obiecte: CERERE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă doamna directoare spune nu?' },
  { c: 'B', poza: 'arata', t: 'Atunci primim răspunsul cu respect. Putem întreba ce ar trebui schimbat și putem scrie o cerere nouă, mai bună. Și un nu ne învață ceva.' },
  { c: 'B', q: { text: 'Care este ordinea bună într-o cerere?', var: ['adresare, prezentare, cerere, motiv', 'motiv, semnătură, adresare, cerere', 'semnătură, cerere, adresare, motiv'], corect: 'adresare, prezentare, cerere, motiv', bine: 'Minunat! Întâi adresarea și prezentarea, apoi cererea și motivul.', rau: 'O cerere începe cu adresarea, continuă cu prezentarea, apoi cu ce cerem și de ce.' }, s: { obiecte: NOUA } },
  { c: 'B', poza: 'arata', t: 'Activitate: scrie o cerere către familia ta. De exemplu, ceri un colț de lectură în cameră sau o seară de jocuri în familie. Folosește toți cei nouă pași.', s: { obiecte: NOUA } },
  { c: 'C', poza: 'bucuros', t: 'Eu cer o seară de jocuri de societate, vineri. Și semnez frumos la final!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o cerere scrisă bine e clară, politicoasă și completă.', s: { obiecte: [], card: { titlu: '⭐ Cererea scrisă', randuri: ['🎯 Știu ce cer și cine aprobă', '✍️ Adresarea, mă prezint, vă rog să...', '💡 Motivul și detaliile: când, unde, cu cine', '🙏 Mulțumesc, data, semnătura; recitesc și predau'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cererea scrisă: știu ce cer, aflu cine aprobă, adresare, mă prezint, vă rog să, motivul, detaliile, mulțumesc cu data și semnătura, recitesc și predau.' });
  return [
    e('Câți pași are cererea scrisă din lecție?', 'nouă', ['trei', 'doi']),
    e('Primul pas este să știu...', 'ce cer și de ce', ['cât de lung scriu', 'ce culoare are foaia']),
    e('Doamnă Directoare, este...', 'formula de adresare', ['motivul', 'semnătura']),
    e('Subsemnatul înseamnă...', 'eu, cel care semnez mai jos', ['el, colegul meu', 'directorul școlii']),
    e('Vă rog să ne aprobați... este partea în care...', 'spun ce cer', ['mă prezint', 'semnez']),
    e('Motivul spune...', 'de ce cer', ['cine sunt', 'ce dată e azi']),
    e('Unde scriem destinatarul cererii?', 'jos, la sfârșit', ['în mijloc', 'nicăieri']),
    e('Înainte să predau cererea, eu...', 'o recitesc și o corectez', ['o mototolesc', 'o arunc']),
    e('Cererea a primit răspunsul nu. Ce facem?', 'întrebăm ce putem schimba', ['ne supărăm', 'nu mai cerem niciodată']),
  ];
}
