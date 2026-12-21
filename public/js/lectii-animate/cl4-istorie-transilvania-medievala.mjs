// Istorie, clasa a IV-a: Transilvania – spațiu multietnic. Satul și orașul în Transilvania medievală. Multietnic = mai
// multe popoare care trăiesc împreună; românii, maghiarii, sașii (coloniști germani chemați de regii Ungariei, întemeietori
// de orașe) și secuii (paza hotarelor de răsărit); numele orașelor în trei limbi (Brașov – Brassó – Kronstadt); satul:
// case de lemn, ogoare, animale, cnezul, bisericile fortificate ale sașilor; orașul: ziduri, turnuri, porți, piața,
// meșteșugarii în bresle, negustorii și târgul, Casa Sfatului din Brașov, Turnul cu Ceas din Sighișoara. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-transilvania-medievala', titlu: 'Transilvania – spațiu multietnic. Satul și orașul medieval', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-transilvania-medievala'] };
export const CAPITOLE = ['Pornim', 'Oamenii Transilvaniei', 'Satul', 'Orașul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🏘️', 'satul', 200, 140, 100), ob('s2', '🏰', 'orașul', 430, 140, 100), et('s3', 'Transilvania în Evul Mediu', 312, 290, '#fde68a', 22)];
const MULTI = [ob('m1', '🧑‍🌾', 'români', 90, 130, 70), ob('m2', '🧑‍🌾', 'maghiari', 236, 130, 70), ob('m3', '🧑‍🌾', 'sași', 388, 130, 70), ob('m4', '🧑‍🌾', 'secui', 535, 130, 70), et('m5', 'MULTIETNIC: mai multe popoare, împreună', 312, 290, '#bbf7d0', 20)];
const NUME = [et('n0', 'același oraș, trei nume', 312, 50, '#fde68a', 22), et('n1', 'Brașov – Brassó – Kronstadt', 312, 130, '#ffffff', 21), et('n2', 'Sibiu – Nagyszeben – Hermannstadt', 312, 200, '#ffffff', 21), et('n3', 'românește – maghiară – germană', 312, 290, '#fffbea', 18)];
const SAT = [ob('a1', '🛖', 'case de lemn', 90, 130, 70), ob('a2', '🌾', 'ogoare', 236, 130, 70), ob('a3', '🐄', 'animale', 388, 130, 70), ob('a4', '🧶', 'țesut în casă', 535, 130, 70), et('a5', 'SATUL: munca pământului', 312, 290, '#bbf7d0', 22)];
const FORTIF = [ob('f1', '⛪', 'biserica', 170, 130, 90), ob('f2', '🧱', 'ziduri de apărare în jur', 460, 130, 90), et('f3', 'biserici fortificate ale sașilor: Biertan, Prejmer', 312, 290, '#fde68a', 17)];
const ORAS = [ob('o1', '🧱', 'ziduri', 90, 130, 70), ob('o2', '🗼', 'turnuri', 236, 130, 70), ob('o3', '🚪', 'porți', 388, 130, 70), ob('o4', '🏛️', 'piața', 535, 130, 70), et('o5', 'ORAȘUL: meșteșugari și negustori', 312, 290, '#fde68a', 21)];
const BREASLA = [ob('b1', '🥾', 'cizmarii', 112, 130, 80), ob('b2', '🔨', 'fierarii', 312, 130, 80), ob('b3', '🧵', 'croitorii', 512, 130, 80), et('b4', 'BREASLA: meșteșugarii de același fel', 312, 290, '#bbf7d0', 20)];
const ORASE = [ob('c1', '🕰️', 'Turnul cu Ceas, Sighișoara', 170, 130, 90), ob('c2', '🏛️', 'Casa Sfatului, Brașov', 460, 130, 90), et('c3', 'orașe medievale din Transilvania', 312, 290, '#fffbea', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi călătorim în Transilvania din Evul Mediu. Vom vedea cine trăia acolo și cum arătau satele și orașele de atunci.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunicii mei din Brașov îi spun orașului și altfel, într-o limbă pe care n-o înțeleg.' },
  { c: 'B', poza: 'arata', t: 'Asta pentru că în Transilvania trăiesc de multe sute de ani mai multe popoare. Fiecare a dat orașelor numele lui. De aceea spunem că Transilvania este un spațiu multietnic.', s: { obiecte: NUME } },

  // Oamenii Transilvaniei
  { cap: 1, c: 'B', poza: 'arata', t: 'Multietnic înseamnă că acolo trăiesc împreună oameni din mai multe popoare. În Evul Mediu, în Transilvania trăiau românii, maghiarii, sașii și secuii.', s: { obiecte: MULTI } },
  { c: 'B', poza: 'arata', t: 'Românii trăiau aici de foarte demult, mai ales la sate. Maghiarii au venit odată cu stăpânirea regilor Ungariei. Sașii au fost chemați de acești regi din ținuturile germane, iar secuii păzeau hotarele de răsărit.', s: { obiecte: MULTI } },
  { c: 'B', q: { text: 'Ce înseamnă „multietnic”?', var: ['mai multe popoare trăiesc împreună', 'un singur popor', 'un loc fără oameni'], corect: 'mai multe popoare trăiesc împreună', bine: 'Corect! În Transilvania trăiau împreună români, maghiari, sași și secui.', rau: 'Multi înseamnă mulți, iar etnie înseamnă popor. Multietnic: mai multe popoare trăiesc împreună.' }, s: { obiecte: cu(MULTI, 'm5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine au fost sașii?', var: ['coloniști chemați din ținuturile germane', 'păzitorii mării', 'negustori din China'], corect: 'coloniști chemați din ținuturile germane', bine: 'Bravo! Sașii au venit din ținuturile germane, chemați de regii Ungariei.', rau: 'Sașii au fost chemați de regii Ungariei din ținuturile germane. Ei au întemeiat multe orașe.' }, s: { obiecte: cu(MULTI, 'm3', { lumina: true }) } },

  // Satul
  { cap: 2, c: 'B', poza: 'arata', t: 'Cei mai mulți oameni trăiau la sat. Casele erau din lemn, cu acoperiș înalt. Oamenii lucrau ogoarele, creșteau animale și își făceau singuri în casă hainele, țesând lâna și inul.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Satele românești erau conduse de un cnez, iar mai multe sate dintr-o vale formau uneori o țară mică, cum era Țara Hațegului sau Țara Făgărașului.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Sașii și-au înconjurat bisericile din sat cu ziduri groase și turnuri. Acestea sunt bisericile fortificate. Când venea un pericol, tot satul se adăpostea acolo, cu tot cu provizii.', s: { obiecte: FORTIF } },
  { c: 'B', q: { text: 'La ce foloseau zidurile din jurul bisericilor fortificate?', var: ['la adăpostirea satului la nevoie', 'la jocuri de mingi', 'la păstrarea zăpezii'], corect: 'la adăpostirea satului la nevoie', bine: 'Corect! Când venea un pericol, oamenii satului se adăposteau între ziduri.', rau: 'Zidurile groase îi apărau pe oameni. La nevoie, tot satul se adăpostea acolo.' }, s: { obiecte: FORTIF } },

  // Orașul
  { cap: 3, c: 'B', poza: 'arata', t: 'Orașele erau înconjurate de ziduri, cu turnuri și porți, care se închideau noaptea. În mijloc era piața, unde se făcea negoț și se țineau târgurile.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'În oraș trăiau meșteșugari și negustori. Meșteșugarii de același fel se uneau într-o breaslă: breasla cizmarilor, a fierarilor, a croitorilor. Multe bresle aveau grijă și de câte un turn din zidul orașului.', s: { obiecte: BREASLA } },
  { c: 'B', poza: 'arata', t: 'Multe clădiri din acea vreme se văd și azi: Turnul cu Ceas din Sighișoara sau Casa Sfatului din Brașov, unde se adunau conducătorii orașului.', s: { obiecte: ORASE } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Sighișoara! Am urcat chiar în Turnul cu Ceas.' },
  { c: 'B', q: { text: 'Cum se numea gruparea meșteșugarilor de același fel?', var: ['breaslă', 'oaste', 'cronică'], corect: 'breaslă', bine: 'Bravo! Cizmarii aveau breasla lor, fierarii pe a lor, și tot așa.', rau: 'Oastea apăra țara, iar cronica era o carte. Meșteșugarii se uneau într-o breaslă.' }, s: { obiecte: BREASLA } },
  { c: 'B', q: { text: 'Unde trăiau cei mai mulți meșteșugari și negustori?', var: ['la oraș', 'la sat', 'în biserica fortificată'], corect: 'la oraș', bine: 'Corect! Orașul era locul meșteșugarilor și al negustorilor.', rau: 'La sat, oamenii lucrau mai ales pământul. Meșteșugarii și negustorii trăiau mai ales la oraș.' }, s: { obiecte: ORAS } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Transilvania medievală.', s: { obiecte: [], card: { titlu: '⭐ Transilvania în Evul Mediu', randuri: ['Multietnic: români, maghiari, sași și secui trăiau împreună.', 'Satul: munca pământului, animalele, cnezul.', 'Biserici fortificate: satul se adăpostea între ziduri.', 'Orașul: ziduri, turnuri, piață; meșteșugarii în bresle.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În Transilvania trăiau împreună români, maghiari, sași și secui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care popor NU trăia în Transilvania medievală?', null, 'galii', ['sașii', 'secuii'], 'Galii trăiau demult, în Franța de azi.'),
    e('Ce păzeau secuii?', null, 'hotarele de răsărit', ['corăbiile', 'castelele din Franța'], 'Secuii păzeau hotarele de răsărit ale Transilvaniei.'),
    e('Cine conducea satele românești?', null, 'cnezul', ['sultanul', 'breasla'], 'Satele românești erau conduse de cnezi.'),
    e('Ce era în mijlocul orașului medieval?', null, 'piața', ['un lac', 'o pădure'], 'În piață se făcea negoț și se țineau târgurile.'),
    e('În ce oraș este Turnul cu Ceas?', null, 'Sighișoara', ['Constanța', 'Suceava'], 'Turnul cu Ceas este simbolul Sighișoarei.'),
    e('Cum se numește în germană orașul Brașov?', null, 'Kronstadt', ['Hermannstadt', 'Brassó'], 'Kronstadt e numele german, Brassó e cel maghiar.'),
  ];
}
