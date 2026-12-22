// Opțional „Comunicare relațională”, clasa a III-a: Regula responsabilizării prin poziționare-ascultare:
// fapte, trăiri, rezonanțe, idei (spun de unde vorbesc și vorbesc despre mine). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-fapte-trairi-idei', titlu: 'Ascult și mă poziționez: fapte, trăiri, rezonanțe, idei', icon: '🧭', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-fapte-trairi-rezonante-idei'] };
export const CAPITOLE = ['Pornim', 'Fapte și trăiri', 'Rezonanțe și idei', 'Vorbesc despre mine', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PATRU = [
  et('fapte', '📷 FAPTE: ce s-a întâmplat', 170, 110, '#bfdbfe', 20),
  et('trairi', '💗 TRĂIRI: ce am simțit', 454, 110, '#fecdd3', 20),
  et('rez', '🔔 REZONANȚE: ce mi-a amintit', 170, 250, '#e9d5ff', 20),
  et('idei', '💡 IDEI: ce cred, ce propun', 454, 250, '#bbf7d0', 20),
];
const MINGE = [{ k: 'm1', e: '🧒', x: 200, y: 130, m: 90 }, { k: 'm2', e: '⚽', x: 312, y: 120, m: 60 }, { k: 'm3', e: '👧', x: 424, y: 130, m: 90 }, et('m4', 'Matei a luat mingea Ioanei fără să întrebe.', 312, 270, '#ffffff', 20)];
const EU_TU = coloanaCuv([['tu', '👉 Tu m-ai enervat! Ești rău!'], ['eu', '🙋 Eu m-am supărat când mi-ai luat mingea.']], 120, { m: 22 }, 120);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi descoperim patru cutiuțe în care putem așeza tot ce avem de spus despre o întâmplare.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'gandeste', t: 'Cutiuțe pentru vorbe? Cum adică?' },
  { c: 'B', poza: 'arata', t: 'Uite o întâmplare de la pauză. Matei a luat mingea din mâinile Ioanei, fără să o întrebe. Hai să o povestim din locul Ioanei, cutiuță cu cutiuță.', s: { obiecte: MINGE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima cutiuță sunt faptele. Un fapt este ce s-a întâmplat cu adevărat, ce ar fi înregistrat o cameră de filmat. Matei a luat mingea fără să întrebe.', s: { obiecte: cu(PATRU, 'fapte', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Matei e rău nu este un fapt. Este o părere. Camera de filmat nu vede cine e rău, vede doar ce face fiecare.', s: { obiecte: [et('f1', '📷 Matei a luat mingea.', 312, 110, '#bbf7d0', 26), et('f2', '🚫 Matei e rău.', 312, 230, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Care propoziție spune un fapt?', var: ['Matei a luat mingea.', 'Matei e rău.', 'Matei nu mă place.'], corect: 'Matei a luat mingea.', bine: 'Corect! Asta s-a întâmplat cu adevărat. Celelalte sunt păreri.', rau: 'Un fapt e ce ar înregistra o cameră de filmat: Matei a luat mingea. Celelalte sunt păreri.' } },
  { c: 'B', poza: 'arata', t: 'A doua cutiuță sunt trăirile: ce am simțit eu. Ioana poate spune: M-am simțit supărată și tristă.', s: { obiecte: cu(PATRU, 'trairi', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci trăirile sunt emoțiile mele, nu ale altcuiva.' },
  { c: 'B', poza: 'arata', t: 'Exact! Numai tu știi ce simți. De aceea, despre trăiri vorbești la persoana întâi: eu simt, eu m-am simțit.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'A treia cutiuță sunt rezonanțele. O întâmplare de azi poate trezi în noi o amintire mai veche, ca un clopoțel care sună din nou.', s: { obiecte: cu(PATRU, 'rez', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ioana poate spune: Mi-am amintit că și acasă fratele meu îmi ia jucăriile fără să întrebe. De aceea m-a durut și mai tare.', s: { obiecte: [{ k: 'clop', e: '🔔', x: 312, y: 120, m: 110 }, et('r1', 'Mi-am amintit de altă dată...', 312, 270, '#e9d5ff', 24)] } },
  { c: 'B', poza: 'arata', t: 'A patra cutiuță sunt ideile: ce cred eu și ce propun. Ioana poate spune: Cred că ar fi bine să facem rând la minge.', s: { obiecte: cu(PATRU, 'idei', { lumina: true }) } },
  { c: 'B', q: { text: 'Ioana spune: „Mi-am amintit de fratele meu.” În ce cutiuță este?', rostit: 'Ioana spune: Mi-am amintit de fratele meu. În ce cutiuță este?', var: ['rezonanțe', 'fapte', 'idei'], corect: 'rezonanțe', bine: 'Bravo! O amintire trezită de întâmplare este o rezonanță.', rau: 'Când o întâmplare ne amintește de alta, vorbim despre rezonanțe.' }, s: { obiecte: PATRU } },
  { c: 'B', q: { text: 'Ioana spune: „Propun să facem rând la minge.” În ce cutiuță este?', rostit: 'Ioana spune: Propun să facem rând la minge. În ce cutiuță este?', var: ['idei', 'trăiri', 'fapte'], corect: 'idei', bine: 'Perfect! O propunere este o idee.', rau: 'Ce cred și ce propun intră la idei.' }, s: { obiecte: PATRU } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când spun din ce cutiuță vorbesc, mă poziționez. Arăt de unde vorbesc: Eu am văzut. Eu am simțit. Eu mi-am amintit. Eu cred.', s: { obiecte: coloanaCuv([['p1', 'Eu am văzut...'], ['p2', 'Eu am simțit...'], ['p3', 'Eu mi-am amintit...'], ['p4', 'Eu cred...']], 70, { m: 24, bg: '#fde68a' }, 70) } },
  { c: 'B', poza: 'arata', t: 'Asta este regula responsabilizării. Fiecare răspunde de ce simte și de ce gândește el. Vorbesc despre mine, nu îl acuz pe celălalt.', s: { obiecte: EU_TU } },
  { c: 'B', poza: 'arata', t: 'Dacă Ioana strigă: Tu m-ai enervat, ești rău!, Matei se apără și se ceartă cu ea. Dacă spune: Eu m-am supărat când mi-ai luat mingea, Matei înțelege mai ușor.', s: { obiecte: cu(EU_TU, 'eu', { lumina: true }) } },
  { c: 'B', q: { text: 'Care mesaj respectă regula responsabilizării?', var: ['Eu m-am supărat când ai râs.', 'Tu ești de vină pentru tot!', 'Toți spun că ești urât.'], corect: 'Eu m-am supărat când ai râs.', bine: 'Minunat! Vorbești despre tine și spui faptul, fără să acuzi.', rau: 'Regula spune: vorbesc despre mine, la persoana întâi. Eu m-am supărat când ai râs.' }, s: { obiecte: EU_TU } },
  { c: 'C', poza: 'gandeste', t: 'Și cutiuțele mă ajută și când ascult pe altcineva?' },
  { c: 'B', poza: 'arata', t: 'Da! Când un prieten îți povestește ceva, poți să-l întrebi din fiecare cutiuță: Ce s-a întâmplat? Ce ai simțit? Ți-a amintit de ceva? Ce crezi că ar fi bine?', s: { obiecte: coloanaCuv([['i1', '📷 Ce s-a întâmplat?'], ['i2', '💗 Ce ai simțit?'], ['i3', '🔔 Ți-a amintit de ceva?'], ['i4', '💡 Ce crezi că ar fi bine?']], 70, { m: 24, bg: '#bfdbfe' }, 70) } },
  { c: 'B', q: { text: 'Prietenul tău e trist. Ce întrebare îl ajută să-și spună trăirile?', var: ['Ce ai simțit?', 'De ce ești așa?', 'Iar plângi?'], corect: 'Ce ai simțit?', bine: 'Bravo! Întrebarea blândă îl ajută să vorbească despre emoțiile lui.', rau: 'Întrebăm blând, fără să judecăm: Ce ai simțit?' } },
  { c: 'B', poza: 'arata', t: 'Activitate pentru acasă: împarte o foaie în patru. Alege o întâmplare din ziua ta și scrie câte un rând în fiecare cutiuță: fapte, trăiri, rezonanțe, idei.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'bucuros', t: 'Eu scriu despre excursia de ieri. Am deja ceva pentru fiecare cutiuță!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele patru cutiuțe și vorbește mereu despre tine.', s: { obiecte: [], card: { titlu: '⭐ Mă poziționez', randuri: ['📷 Fapte: ce s-a întâmplat', '💗 Trăiri: ce am simțit', '🔔 Rezonanțe: ce mi-a amintit', '💡 Idei: ce cred, ce propun', '🙋 Vorbesc despre mine: eu...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fapte: ce s-a întâmplat. Trăiri: ce am simțit. Rezonanțe: ce mi-a amintit. Idei: ce cred. Vorbesc despre mine.' });
  return [
    e('Ce s-a întâmplat cu adevărat se numește...', 'fapt', ['trăire', 'idee']),
    e('„M-am simțit trist” este o...', 'trăire', ['idee', 'propunere'], 'M-am simțit trist este o...'),
    e('O amintire trezită de o întâmplare este o...', 'rezonanță', ['idee', 'trăire']),
    e('„Propun să votăm” este o...', 'idee', ['trăire', 'rezonanță'], 'Propun să votăm este o...'),
    e('Care este un fapt?', 'Dan a închis ușa.', ['Dan e nepoliticos.', 'Dan nu mă place.']),
    e('Regula responsabilizării: vorbesc despre...', 'mine', ['vina altora', 'ce zic toți']),
    e('Care mesaj începe corect?', 'Eu m-am simțit...', ['Tu m-ai făcut...', 'Ești rău...']),
    e('Cine știe cel mai bine ce simți tu?', 'eu', ['colegul', 'nimeni']),
    e('Când mă poziționez, arăt...', 'de unde vorbesc', ['cine e de vină', 'cât de tare strig']),
  ];
}
