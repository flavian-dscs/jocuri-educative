// Educație civică, clasa a IV-a (varianta Completă): Normele morale – exemplificări și rolul lor. Regulile sunt
// peste tot; norma ca regulă de purtare; patru feluri de reguli (de joc, regulamentul școlii, legile, normele morale)
// și cum se deosebesc (scrise sau nescrise, cine le face, ce urmează când le încalci); conștiința; normele sprijinite
// pe valori (cinste, respect, responsabilitate, solidaritate); ce urmează când încalci o normă morală (părerea de rău,
// dezaprobarea celorlalți, pierderea încrederii); unele norme sunt și legi; proverbele; rolul normelor; exersăm:
// sortăm reguli; capcane: „respect normele ca să nu fiu certat”, „o promisiune mică nu contează”, „nu scrie nicăieri”, „normele sunt doar pentru copii”;
// aplicăm: de unde învățăm normele, afișul clasei. Întâmplare originală: „Promisiunea Marei”.
// Varianta De bază: cl4-civica-norme-morale. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-norme-morale-complet', baza: 'cl4-civica-norme-morale', titlu: 'Normele morale: exemple și rolul lor', icon: '🧭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-norme-morale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PESTE_TOT = rand([['joc', '⚽', 'în joc'], ['str', '🚦', 'pe stradă'], ['sc', '🏫', 'la școală'], ['fam', '🏠', 'în familie']], 160, { m: 80 });
const MARA = [ob('mara', '👧', 'Mara', 150, 150, 100), ob('dinu', '🏊', 'Dinu, la înot', 312, 150, 80), ob('ing', '🍦', 'prietenele o cheamă', 474, 150, 80)];
const DEF = [
  et('d1', 'Norma = o regulă de purtare.', 312, 60, '#fde68a', 26),
  et('d2', 'Normele morale: reguli nescrise', 312, 140, '#bbf7d0', 23),
  et('d3', 'despre ce e bine și ce e rău.', 312, 195, '#bbf7d0', 23),
  ob('c', '🧭', 'le respect din conștiință', 312, 290, 60),
];
const FELURI = coloanaCuv([
  ['f1', '⚽ Regulile jocului: le stabilesc jucătorii.'],
  ['f2', '🏫 Regulamentul școlii: scris de școală.'],
  ['f3', '⚖️ Legile: scrise de stat, pentru toți.'],
  ['f4', '🧭 Normele morale: nescrise, în conștiință.'],
], 60, { m: 20 }, 72);
const VALORI = coloanaCuv([['v1', 'cinste ➜ spun adevărul'], ['v2', 'respect ➜ nu jignesc'], ['v3', 'responsabilitate ➜ îmi țin promisiunea'], ['v4', 'solidaritate ➜ ajut pe cel în nevoie']], 70, { m: 21, bg: '#dcfce7' }, 70);
const URMARI = rand([['u1', '😔', 'părere de rău'], ['u2', '🙁', 'dezaprobarea altora'], ['u3', '💔', 'pierd încrederea']], 170, { m: 85 });
const SORTARE = coloanaCuv([
  ['s1', 'La semafor roșu, pietonii așteaptă.'],
  ['s2', 'Nu râd de cineva care a greșit.'],
  ['s3', 'La șah, calul sare în formă de L.'],
  ['s4', 'Îi mulțumesc celui care m-a ajutat.'],
], 70, { m: 20 }, 75);
const SURSE = rand([['fam', '👨‍👩‍👧', 'familia'], ['sc', '🏫', 'școala'], ['carti', '📚', 'cărțile, poveștile'], ['prov', '💬', 'proverbele']], 160, { m: 75 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre normele morale: ce sunt, cum se deosebesc de alte reguli și de ce avem nevoie de ele.', s: { obiecte: [ob('b', '🧭', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Regulile sunt peste tot: în joc, pe stradă, la școală, în familie. Fără ele, un joc s-ar transforma în ceartă, iar strada ar fi periculoasă.', s: { obiecte: PESTE_TOT } },
  { c: 'B', poza: 'arata', t: 'Ascultă o întâmplare. Mara i-a promis fratelui ei mai mic, Dinu, că îl așteaptă după antrenamentul de înot, ca să meargă împreună acasă. Dar prietenele ei au chemat-o la înghețată, chiar atunci.', s: { obiecte: MARA } },
  { c: 'B', poza: 'arata', t: 'Nicio lege nu o obliga să aștepte. Nimeni nu i-ar fi dat o notă proastă. Totuși, Mara le-a spus prietenelor: Altă dată. I-am promis lui Dinu. Și a rămas.', s: { obiecte: cu(MARA, 'mara', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar regula asta nu e scrisă nicăieri. Atunci mai e regulă?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Este, și încă una foarte importantă. O normă este o regulă de purtare. Normele morale sunt reguli nescrise despre ce e bine și ce e rău. Mara a respectat una: îți ții promisiunea.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Normele morale le respectăm din conștiință. Conștiința este vocea dinăuntrul nostru care ne spune ce e bine și ce e rău. Mara n-a rămas de frică, ci pentru că știa că așa e bine.', s: { obiecte: cu(DEF, 'c', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Există mai multe feluri de reguli. Regulile jocului le stabilesc jucătorii. Regulamentul școlii îl scrie școala. Legile le scrie statul, pentru toți oamenii din țară. Iar normele morale nu le scrie nimeni: le purtăm în conștiință.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce deosebește normele morale de legi?', var: ['de obicei, nu sunt scrise', 'sunt doar pentru adulți', 'se schimbă în fiecare zi'], corect: 'de obicei, nu sunt scrise', bine: 'Corect! Legile sunt scrise de stat. Normele morale le purtăm în conștiință.', rau: 'Normele morale sunt pentru toți și nu se schimbă de azi pe mâine. Deosebirea e că, de obicei, nu sunt scrise.' }, s: { obiecte: cu(FELURI, ['f3', 'f4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Normele morale se sprijină pe valorile morale. Din cinste vine norma: spun adevărul. Din respect: nu jignesc. Din responsabilitate: îmi țin promisiunea. Din solidaritate: îl ajut pe cel aflat în nevoie.', s: { obiecte: VALORI } },
  { c: 'B', poza: 'arata', t: 'Ce se întâmplă când încalci o normă morală? Nu vine poliția. Dar simți părere de rău, ceilalți nu sunt de acord cu fapta ta și, mai ales, îți pierd încrederea. Încrederea pierdută se recâștigă greu.', s: { obiecte: URMARI } },
  { c: 'B', q: { text: 'Cineva nu-și ține niciodată promisiunile. Ce se întâmplă, cel mai probabil?', var: ['ceilalți nu mai au încredere în el', 'primește amendă de la poliție', 'nu se întâmplă nimic'], corect: 'ceilalți nu mai au încredere în el', bine: 'Corect! Pentru normele morale nu dai amendă, dar pierzi ceva prețios: încrederea.', rau: 'Poliția nu se ocupă de promisiuni, dar tot se întâmplă ceva: ceilalți nu mai au încredere în el.' } },
  { c: 'B', poza: 'arata', t: 'Unele norme morale sunt atât de importante, încât au devenit și legi. Nu lua ce nu e al tău este o normă morală. Dar furtul este oprit și prin lege.', s: { obiecte: [et('m', '🧭 normă morală', 180, 150, '#bbf7d0', 24), et('l', '⚖️ lege', 444, 150, '#bfdbfe', 24), et('am', 'Nu lua ce nu e al tău.', 312, 260, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Care regulă este atât normă morală, cât și lege?', var: ['Nu lua ce nu e al tău.', 'Ridică mâna înainte să vorbești.', 'Mingea nu se ține în mână la fotbal.'], corect: 'Nu lua ce nu e al tău.', bine: 'Corect! Furtul e greșit după conștiință și e oprit și prin lege.', rau: 'Ridicatul mâinii e o regulă a clasei, iar mingea ține de joc. Nu lua ce nu e al tău este și normă morală, și lege.' } },
  { c: 'B', poza: 'arata', t: 'Multe norme sunt păstrate în proverbe. Unul le cuprinde aproape pe toate: Ce ție nu-ți place, altuia nu-i face. Altul ne învață să vorbim frumos: Vorba dulce mult aduce.', s: { obiecte: [et('p1', 'Ce ție nu-ți place, altuia nu-i face.', 312, 120, '#fde68a', 24), et('p2', 'Vorba dulce mult aduce.', 312, 220, '#fde68a', 24)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru reguli. Care sunt norme morale și care sunt alt fel de reguli?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'A doua și a patra sunt norme morale. Prima e o lege de circulație. A treia e o regulă a jocului de șah.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! La semafor oprim pentru că așa scrie legea și pentru siguranța noastră. Iar calul de la șah nu ține de bine și rău: e doar o regulă a jocului.', s: { obiecte: cu(SORTARE, ['s2', 's4'], { bg: '#bbf7d0' }).map((o) => (o.k === 's1' ? { ...o, bg: '#bfdbfe' } : o.k === 's3' ? { ...o, bg: '#e5e7eb' } : o)) } },
  { c: 'B', q: { text: 'Care este o normă morală?', var: ['Îl ajut pe cel aflat în nevoie.', 'Mingea iese din teren la linie.', 'Ghiozdanul are două bretele.'], corect: 'Îl ajut pe cel aflat în nevoie.', bine: 'Corect! Ține de bine și rău și o respectăm din conștiință.', rau: 'Mingea și bretelele nu țin de bine și rău. Norma morală este: îl ajut pe cel aflat în nevoie.' } },
  { c: 'B', q: { text: 'Pe ce valoare se sprijină norma: Spun adevărul?', var: ['cinstea', 'curățenia', 'viteza'], corect: 'cinstea', bine: 'Bravo! Cine spune adevărul este un om cinstit.', rau: 'Norma spun adevărul vine din cinste.' }, s: { obiecte: cu(VALORI, 'v1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Respect normele ca să nu fiu certat. Vlad spune mulțumesc doar când e mama de față. Când pleacă ea, uită. Dacă respecți o normă doar de frică, o încalci imediat ce frica dispare. Conștiința e cu tine mereu.', s: { obiecte: [et('n1', 'Doar ca să nu fiu certat?', 312, 110, '#fee2e2', 28), ob('c', '🧭', 'conștiința e mereu cu mine', 312, 240, 70)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: O promisiune mică nu contează. Îți dau mâine creionul, spui în grabă, apoi uiți. Pentru colegul care a așteptat creionul, promisiunea nu a fost mică. Promisiunile mici se țin la fel ca cele mari.', s: { obiecte: [et('n2', 'E doar o promisiune mică!', 312, 110, '#fee2e2', 28), ob('cr', '✏️', 'colegul așteaptă creionul', 312, 240, 70)] } },
  { c: 'B', q: { text: 'I-ai promis unui coleg că îi aduci azi cartea împrumutată, dar ai uitat-o acasă. Ce faci?', var: ['îi spun și o aduc mâine sigur', 'mă prefac că n-am promis', 'îi spun că a pierdut-o el'], corect: 'îi spun și o aduc mâine sigur', bine: 'Corect! Recunoști, te scuzi și îți ții promisiunea cât de repede poți.', rau: 'Prefăcătoria și vina pusă pe altul strică încrederea. Îi spui adevărul și aduci cartea mâine, sigur.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Nu scrie nicăieri. La brutărie nu e niciun anunț despre rând. Dar să treci în fața unei bunici care aștepta de mult e tot nedrept. Normele morale nu au nevoie de anunț.', s: { obiecte: [et('n3', 'Nu scrie nicăieri!', 312, 110, '#fee2e2', 28), ob('br', '🥖', 'aștept la rând', 312, 240, 70)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Normele sunt doar pentru copii. Ele sunt pentru toți, de orice vârstă. Și dacă un adult încalcă o normă morală, fapta lui tot greșită rămâne.', s: { obiecte: [ob('toti', '👨‍👩‍👧‍👦', 'pentru toți, de orice vârstă', 312, 160, 130)] } },
  { c: 'B', q: { text: 'Un adult aruncă un ambalaj pe stradă. Fapta lui e:', var: ['greșită, ca la oricine', 'bună, pentru că e adult', 'nu contează'], corect: 'greșită, ca la oricine', bine: 'Corect! Normele morale sunt pentru toți, de orice vârstă.', rau: 'Vârsta nu schimbă binele și răul. Fapta e greșită, ca la oricine.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'De unde învățăm normele morale? Din familie, de la școală, din cărți și povești, din proverbe. Și din exemplul oamenilor pe care îi admirăm.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'O idee pentru clasa ta: un afiș cu normele voastre. Alegeți cinci norme morale și scrieți-le cu vorbele voastre. Apoi, la sfârșitul săptămânii, povestiți unde le-ați întâlnit.', s: { obiecte: [et('af', '📜 Normele clasei noastre', 312, 60, '#fde68a', 26), ...coloanaCuv([['a1', 'Spunem adevărul.'], ['a2', 'Nu râdem de greșeli.'], ['a3', 'Ne ținem promisiunile.']], 150, { m: 22, bg: '#fffbea' }, 66)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș mai adăuga: Ce ție nu-ți place, altuia nu-i face. Pe asta o știe și fratele meu mic!' },
  { c: 'B', q: { text: 'De ce e bine să scriem pe un afiș câteva norme morale?', var: ['ca să ni le amintim și să le respectăm', 'ca să pedepsim pe cineva', 'ca să avem ce colora'], corect: 'ca să ni le amintim și să le respectăm', bine: 'Bravo! Afișul ne amintește ce am hotărât împreună.', rau: 'Afișul nu e pentru pedepse. Ne ajută să ne amintim normele și să le respectăm.' } },
  { c: 'B', poza: 'bucuros', t: 'Și Dinu? A ieșit de la înot și a văzut-o pe Mara așteptându-l. S-a bucurat. Data viitoare va ști că se poate bizui pe sora lui. Asta aduce o normă morală respectată: încredere.', s: { obiecte: [ob('mara', '👧', 'Mara', 220, 160, 100), ob('dinu', '🧒', 'Dinu', 400, 160, 100), ob('inima', '🤝', 'încredere', 312, 290, 60)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre normele morale.', s: { obiecte: [], card: { titlu: '⭐ Normele morale', randuri: ['Norma morală: o regulă nescrisă despre bine și rău.', 'O respectăm din conștiință, nu de frica pedepsei.', 'Se sprijină pe valori: cinste, respect, responsabilitate.', 'Cine o încalcă pierde încrederea celorlalți.', 'E pentru toți, chiar dacă nu scrie nicăieri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Normele morale sunt reguli nescrise despre bine și rău, pe care le respectăm din conștiință.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O normă este:', null, 'o regulă de purtare', ['un fel de mâncare', 'un joc']),
    b('Care este o normă morală?', null, 'Îmi țin promisiunea.', ['Port fes iarna.', 'Calul sare în formă de L.']),
    b('Continuă proverbul: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-i și altuia', 'ține pentru tine']),
    // mediu
    e('Cine scrie legile?', null, 'statul', ['fiecare copil', 'jucătorii'], 'Legile sunt scrise de stat și sunt pentru toți oamenii din țară.'),
    e('Ce pierzi când încalci o normă morală?', null, 'încrederea celorlalți', ['ghiozdanul', 'o lege'], 'Încrederea pierdută se recâștigă greu.'),
    e('Norma: Îl ajut pe cel aflat în nevoie se sprijină pe:', null, 'solidaritate', ['viteză', 'noroc'], 'Normele morale se sprijină pe valorile morale.'),
    // de gândire
    e('Vlad spune mulțumesc doar când e mama de față. Ce greșește?', null, 'respectă norma doar de frică', ['nimic', 'spune mulțumesc prea des'], 'Normele morale le respectăm din conștiință, nu doar ca să nu fim certați.'),
    e('O promisiune mică, de exemplu să-i aduci cuiva un creion:', null, 'se ține la fel ca una mare', ['nu contează', 'se poate uita'], 'Pentru cel care așteaptă, nicio promisiune nu e mică.'),
  ];
}
