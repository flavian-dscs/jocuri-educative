// Limba și literatura română, clasa a III-a: lectura cu creionul în mână, pe larg – ideea principală și informațiile
// de detaliu; cuvântul-întrebare ne spune ce fel de detaliu căutăm (când – timpul, unde – locul, câți – un număr,
// cum / ce culoare – o însușire, de ce – cauza); pașii căutării (cuvântul care ne ajută, rândul potrivit, recitim,
// subliniem); semnele pe margine (știam, nou, nu înțeleg, mă surprinde); răspunsul în propoziție întreagă;
// capcane: numerele care seamănă, inventatul („textul nu spune”), răspunsul la altă întrebare, detaliul aflat din
// două rânduri; aplicăm pe un afiș (text nonliterar). Texte originale: „Excursia la stupină” și afișul „Târgul de
// toamnă”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-informatii-detaliu-complet', baza: 'cl3-informatii-detaliu', titlu: 'Citim cu creionul în mână: detaliile din text', icon: '✏️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-informatii-de-detaliu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Excursia la stupină', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Joi, clasa a III-a B a vizitat o stupină.'],
    ['r1', 'Copiii au plecat cu trenul la ora 9.'],
    ['r2', 'După o oră, au coborât în satul Valea Florilor.'],
    ['r3', 'Domnul Pavel, apicultorul, avea 24 de stupi galbeni.'],
    ['r4', 'Copiii au primit costume albe, ca să nu fie înțepați.'],
    ['r5', 'Albinele lucrătoare trăiesc vara doar câteva săptămâni.'],
    ['r6', 'La plecare, fiecare a primit un borcănel cu miere de tei.'],
  ], 76, { m: 17 }, 42),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const intrebare = (w) => ({ k: 'iq', w, box: true, bg: '#bfdbfe', m: 20, x: 312, y: 378 });
const cuIntrebare = (chei, w) => [...lumina(chei), intrebare(w)];

const IDEE = [
  { k: 'idee', w: 'Ideea principală: clasa a vizitat o stupină.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 60 },
  { k: 'd1', w: 'joi', box: true, bg: '#fde68a', m: 22, x: 110, y: 170 },
  { k: 'd2', w: 'cu trenul', box: true, bg: '#fde68a', m: 22, x: 260, y: 170 },
  { k: 'd3', w: 'ora 9', box: true, bg: '#fde68a', m: 22, x: 400, y: 170 },
  { k: 'd4', w: '24 de stupi', box: true, bg: '#fde68a', m: 22, x: 530, y: 170 },
  { k: 'd5', w: 'costume albe', box: true, bg: '#fde68a', m: 22, x: 190, y: 270 },
  { k: 'd6', w: 'miere de tei', box: true, bg: '#fde68a', m: 22, x: 430, y: 270 },
  { k: 'dl', w: 'informații de detaliu', m: 18, c: '#fde68a', x: 312, y: 340 },
];
const CUVINTE_INTREBARE = coloanaCuv([
  ['ci1', 'Când? → timpul: joi, la ora 9'],
  ['ci2', 'Unde? → locul: satul Valea Florilor'],
  ['ci3', 'Câți? Cât? → un număr: 24 de stupi'],
  ['ci4', 'Cum? Ce culoare? → o însușire: galbeni, albe'],
  ['ci5', 'De ce? → cauza: ca să nu fie înțepați'],
], 70, { m: 19, bg: '#e0f2fe' }, 64);
const SEMNE = [
  { k: 's1', w: '✓', l: 'știam deja', box: true, bg: '#bbf7d0', m: 40, x: 110, y: 160 },
  { k: 's2', w: '+', l: 'informație nouă', box: true, bg: '#bfdbfe', m: 40, x: 245, y: 160 },
  { k: 's3', w: '?', l: 'nu înțeleg, întreb', box: true, bg: '#fde68a', m: 40, x: 380, y: 160 },
  { k: 's4', w: '!', l: 'mă surprinde', box: true, bg: '#fecdd3', m: 40, x: 515, y: 160 },
  { k: 'sm', w: 'Semnele de pe margine', m: 22, c: '#fde68a', x: 312, y: 60 },
  { k: 'se', w: '! Albinele trăiesc vara doar câteva săptămâni.', box: true, m: 18, x: 312, y: 300 },
];
const AFIS = [
  { k: 'af', e: '🍎', x: 312, y: 50, m: 50 },
  ...coloanaCuv([
    ['a1', 'TÂRGUL DE TOAMNĂ'],
    ['a2', 'Sâmbătă, 12 octombrie, de la ora 10'],
    ['a3', 'în curtea școlii'],
    ['a4', 'Prăjituri și jucării făcute de elevi'],
    ['a5', 'Banii strânși merg la biblioteca școlii.'],
  ], 110, { m: 20, bg: '#fef3c7' }, 56),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim cu creionul în mână, pe larg. Învățăm să găsim detaliile dintr-un text, să le marcăm și să răspundem cu propoziții întregi.' },
  { c: 'C', poza: 'gandeste', t: 'Detaliile? Lucrurile mici dintr-un text?' },
  { c: 'B', poza: 'arata', t: 'Exact. Ascultă un text nou, Excursia la stupină. Joi, clasa a treia B a vizitat o stupină. Copiii au plecat cu trenul la ora nouă. După o oră, au coborât în satul Valea Florilor.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Domnul Pavel, apicultorul, avea douăzeci și patru de stupi galbeni. Copiii au primit costume albe, ca să nu fie înțepați. Albinele lucrătoare trăiesc vara doar câteva săptămâni. La plecare, fiecare a primit un borcănel cu miere de tei.', s: { obiecte: lumina(['r3', 'r4', 'r5', 'r6']) } },
  { c: 'C', poza: 'bucuros', t: 'Un borcănel cu miere și costume de apicultor! Ce excursie frumoasă!' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice text are o idee principală: ce este cel mai important. Aici, clasa a vizitat o stupină. Restul sunt informații de detaliu: informații mici și precise, care completează ideea.', s: { obiecte: IDEE } },
  { c: 'B', q: { text: 'Care este ideea principală a textului?', rostit: null, var: ['vizita la stupină', 'stupii galbeni', 'mierea de tei'], corect: 'vizita la stupină', bine: 'Bravo! Tot textul vorbește despre vizita la stupină. Stupii galbeni și mierea de tei sunt detalii.', rau: 'Stupii galbeni și mierea sunt doar detalii. Tot textul vorbește despre vizita clasei la stupină: aceasta e ideea principală.' } },
  { c: 'B', poza: 'arata', t: 'Detaliile răspund la întrebări precise. Cuvântul-întrebare ne spune ce căutăm. Când ne cere timpul, unde ne cere locul, iar câți sau cât ne cer un număr.', s: { obiecte: cu(CUVINTE_INTREBARE, ['ci1', 'ci2', 'ci3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum sau ce culoare ne cer o însușire: stupi galbeni, costume albe. De ce ne cere cauza, adică motivul: au primit costume ca să nu fie înțepați.', s: { obiecte: cu(CUVINTE_INTREBARE, ['ci4', 'ci5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum pașii detectivului. Întrebarea este: câți stupi avea domnul Pavel? Cuvântul-întrebare câți îmi spune că am de căutat un număr. Cuvântul care mă ajută este stupi.', s: { obiecte: [...TEXT, intrebare('Câți stupi avea domnul Pavel?')] } },
  { c: 'B', poza: 'arata', t: 'Caut rândul cu cuvântul stupi. Nu citesc tot de la capăt! Îl găsesc, îl recitesc și subliniez: douăzeci și patru de stupi.', s: { obiecte: cuIntrebare('r3', 'Câți stupi avea domnul Pavel?') } },
  { c: 'B', poza: 'arata', t: 'Cu creionul în mână mai facem ceva: punem semne pe margine. Bifa înseamnă știam deja. Plusul înseamnă informație nouă. Semnul întrebării: nu înțeleg, întreb. Semnul exclamării: mă surprinde.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'La rândul despre albine pun semnul exclamării. Nu știam că trăiesc atât de puțin!' },
  { c: 'B', q: { text: 'Știai deja că albinele fac miere. Ce semn pui pe margine?', rostit: null, var: ['bifa', 'plusul', 'semnul întrebării'], corect: 'bifa', bine: 'Bravo! Bifa arată că știai deja. Semnele te ajută să vezi repede ce ai învățat nou.', rau: 'Când știi deja o informație, pui bifa. Plusul este pentru o informație nouă.' }, s: { obiecte: cu(SEMNE, 's1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Întrebarea este: cu ce au călătorit copiii? Ce cuvânt-întrebare ai și ce răspunzi?', s: { obiecte: [...TEXT, intrebare('Cu ce au călătorit copiii?')] } },
  { c: 'C', poza: 'gandeste', t: 'Caut rândul cu copiii care pleacă… Răspunsul este: în satul Valea Florilor!' },
  { c: 'B', poza: 'arata', t: 'Ai căutat în locul bun, dar ai răspuns la întrebarea unde. Cuvintele cu ce cer mijlocul de călătorie. Rândul doi spune: copiii au plecat cu trenul.', s: { obiecte: cuIntrebare('r1', 'Cu ce au călătorit copiii?') } },
  { c: 'B', poza: 'arata', t: 'Acum răspundem cu o propoziție întreagă, folosind cuvintele din întrebare: Copiii au călătorit cu trenul. Așa, răspunsul se înțelege și fără întrebare.', s: { obiecte: [...lumina('r1'), { k: 'iq', w: 'Copiii au călătorit cu trenul.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 378 }] } },
  { c: 'B', q: { text: 'De ce au primit copiii costume albe?', rostit: null, var: ['să nu fie înțepați', 'ca să arate frumos', 'pentru că era frig'], corect: 'să nu fie înțepați', bine: 'Corect! De ce cere cauza, iar rândul cinci o spune: ca să nu fie înțepați. Propoziția întreagă: Copiii au primit costume ca să nu fie înțepați.', rau: 'De ce cere motivul. Rândul cinci spune: costume albe, ca să nu fie înțepați.' }, s: { obiecte: cuIntrebare('r4', 'De ce au primit costume?') } },
  { c: 'B', q: { text: 'Ce fel de miere au primit copiii?', rostit: null, var: ['miere de tei', 'miere de salcâm', 'miere de flori'], corect: 'miere de tei', bine: 'Bravo! Ultimul rând spune: un borcănel cu miere de tei. Propoziția întreagă: Fiecare copil a primit miere de tei.', rau: 'Caută cuvântul miere: ultimul rând spune un borcănel cu miere de tei.' }, s: { obiecte: cuIntrebare('r6', 'Ce fel de miere au primit?') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numerele care seamănă. În text apar mai multe numere: clasa a treia, ora nouă, o oră, douăzeci și patru de stupi. Alegem doar numărul din rândul cu cuvântul care ne ajută.', s: { obiecte: lumina(['r0', 'r1', 'r2', 'r3']) } },
  { c: 'B', q: { text: 'La ce oră au plecat copiii?', rostit: null, var: ['ora nouă', 'ora trei', 'ora douăzeci și patru'], corect: 'ora nouă', bine: 'Bravo! Cuvântul oră te-a dus la rândul doi: la ora nouă. Trei este clasa, nu ora.', rau: 'Caută cuvântul oră. Rândul doi spune: au plecat cu trenul la ora nouă. Trei este numărul clasei.' }, s: { obiecte: cuIntrebare('r1', 'La ce oră au plecat copiii?') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: inventăm. Dacă te întreb câte albine erau într-un stup, caută bine: textul nu spune. Atunci răspunsul corect este chiar acesta: textul nu spune.', s: { obiecte: [...TEXT, intrebare('Câte albine erau într-un stup?')] } },
  { c: 'B', q: { text: 'Ce culoare aveau costumele copiilor?', rostit: null, var: ['albe', 'galbene', 'textul nu spune'], corect: 'albe', bine: 'Corect! De data asta textul chiar spune: costume albe. Galbeni erau stupii. Nu răspundem în grabă textul nu spune: întâi căutăm.', rau: 'Caută cuvântul costume: costume albe. Galbeni erau stupii, nu costumele.' }, s: { obiecte: cuIntrebare(['r3', 'r4'], 'Ce culoare aveau costumele?') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e mai grea. Uneori aflăm un detaliu din două rânduri. Textul nu scrie la ce oră au ajuns în sat. Dar scrie că au plecat la ora nouă și au coborât după o oră.', s: { obiecte: cuIntrebare(['r1', 'r2'], 'La ce oră au ajuns în sat?') } },
  { c: 'B', q: { text: 'La ce oră au ajuns copiii în sat?', rostit: null, var: ['ora zece', 'ora nouă', 'textul nu spune'], corect: 'ora zece', bine: 'Excelent! Nouă plus o oră fac zece. Nu am inventat nimic: am pus împreună două detalii din text.', rau: 'Au plecat la ora nouă și au coborât după o oră. Nouă plus unu fac zece. Răspunsul nu e scris, dar îl aflăm sigur din text.' }, s: { obiecte: cuIntrebare(['r1', 'r2'], 'La ce oră au ajuns în sat?') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Detaliile ne ajută și în viața de zi cu zi. Uite un afiș de la școală. Târgul de toamnă. Sâmbătă, douăsprezece octombrie, de la ora zece, în curtea școlii. Prăjituri și jucării făcute de elevi. Banii strânși merg la biblioteca școlii.', s: { obiecte: AFIS } },
  { c: 'C', poza: 'gandeste', t: 'Mama mă întreabă unde e târgul și la ce oră începe. Caut pe afiș!' },
  { c: 'B', q: { text: 'Unde are loc târgul?', rostit: null, var: ['în curtea școlii', 'la bibliotecă', 'în sala de sport'], corect: 'în curtea școlii', bine: 'Bravo! Biblioteca apare și ea pe afiș, dar e alt detaliu: acolo merg banii strânși.', rau: 'Pe afiș scrie: în curtea școlii. Biblioteca este alt detaliu: acolo merg banii strânși.' }, s: { obiecte: cu(AFIS, ['a3', 'a5'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Acum răspunsul pentru mama, într-o propoziție întreagă: Târgul începe sâmbătă, la ora zece, în curtea școlii. Ai găsit trei detalii dintr-o privire!', s: { obiecte: cu(AFIS, ['a2', 'a3'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim cu creionul în mână.', s: { obiecte: [], card: { titlu: '⭐ Detaliile din text', randuri: ['Ideea principală e cea mai importantă; detaliile sunt informații mici și precise.', 'Cuvântul-întrebare ne spune ce căutăm: când, unde, câți, cum, de ce.', 'Găsim rândul, îl recitim, subliniem și punem semne pe margine.', 'Răspundem cu o propoziție întreagă, doar cu ce scrie în text.', 'Uneori aflăm un detaliu punând împreună două rânduri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută în text cuvântul din întrebare și citește rândul încă o dată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  const TXT = 'Andrei are un hamster pe nume Biscuit. Biscuit are blana maro și doarme ziua într-o căsuță de lemn. Noaptea aleargă în roata lui. Andrei îi dă semințe de două ori pe zi.';
  return [
    // ușor
    b(`${TXT} Ce culoare are blana lui Biscuit?`, null, 'maro', ['gri', 'albă']),
    b(`${TXT} Unde doarme Biscuit ziua?`, null, 'într-o căsuță', ['în roată', 'în cutia cu semințe']),
    b('Ce sunt informațiile de detaliu?', null, 'informații mici și precise', ['titlul textului', 'numele autorului'], 'Detaliile sunt informații precise: o oră, o culoare, un număr, un loc.'),
    // mediu
    e('Ce cuvânt-întrebare cere un număr?', null, 'câți', ['unde', 'de ce'], 'Câți și cât ne cer un număr.'),
    e(`${TXT} De câte ori pe zi primește Biscuit semințe?`, null, 'de două ori', ['o dată', 'textul nu spune']),
    e(`${TXT} Câți ani are Biscuit?`, null, 'textul nu spune', ['un an', 'doi ani'], 'Răspundem doar cu ce scrie în text. Aici nu scrie vârsta.'),
    // de gândire
    e('Ai aflat din text o informație nouă. Ce semn pui pe margine?', null, 'plusul', ['bifa', 'semnul întrebării'], 'Bifa: știam. Plusul: nou. Semnul întrebării: nu înțeleg.'),
    e('Filmul a început la ora cinci și a ținut două ore. La ce oră s-a terminat?', null, 'ora șapte', ['ora cinci', 'ora trei'], 'Pune împreună cele două detalii: ora de început și cât a ținut.'),
  ];
}
