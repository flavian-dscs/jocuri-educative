// Dezvoltare personală, clasa a II-a: Cum folosim timpul? Programul zilnic – școală, temă, joacă afară,
// familie; somn suficient (cam zece ore), ecrane puține și oprite înainte de culcare. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-programul-zilnic', titlu: 'Programul meu zilnic', icon: '🗓️', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-programul-zilnic'] };
export const CAPITOLE = ['Pornim', 'Ziua mea', 'Somnul', 'Ecranele și joaca', 'Regula'];

const PROGRAM = coloanaCuv([
  ['o1', '7:00  trezirea, spălatul, micul dejun'],
  ['o2', '8:00  școala'],
  ['o3', '13:00  masa și puțină odihnă'],
  ['o4', '14:30  tema'],
  ['o5', '16:00  joacă afară'],
  ['o6', '19:00  cina și ghiozdanul'],
  ['o7', '20:30  povestea și somnul'],
], 40, { m: 20 }, 54);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi învățăm să ne facem un program zilnic, ca să avem timp de toate: școală, teme, joacă și odihnă.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori, seara, îmi dau seama că n-am apucat să fac nimic din ce voiam.' },
  { c: 'B', poza: 'arata', t: 'Asta se întâmplă când timpul fuge pe nesimțite. Un program ne arată ce facem și când. Seamănă cu orarul școlii, dar e pentru toată ziua.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite programul lui Victor, într-o zi de școală. Citește-l cu mine.', s: { obiecte: PROGRAM } },
  { c: 'B', poza: 'arata', t: 'Dimineața începe cu igiena și micul dejun. După școală, Victor mănâncă și se odihnește puțin, apoi face tema și abia după aceea iese la joacă.', s: { obiecte: cu(PROGRAM, ['o3', 'o4', 'o5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face Victor seara, după cină?', var: ['își face ghiozdanul', 'începe tema', 'iese la joacă'], corect: 'își face ghiozdanul', bine: 'Corect! Ghiozdanul făcut de seara ne scapă de grabă dimineața.', rau: 'Seara, după cină, Victor își pregătește ghiozdanul pentru a doua zi.' }, s: { obiecte: cu(PROGRAM, 'o6', { lumina: true }) } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'De ce trebuie să mă culc așa devreme? Aș mai sta puțin!', s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru că în somn corpul crește și se odihnește, iar creierul pune în ordine tot ce ai învățat. Un copil de vârsta ta are nevoie de cam zece ore de somn în fiecare noapte.', s: { obiecte: [{ k: 'luna', e: '😴', x: 312, y: 140, m: 130 }, { k: 'ore', w: 'cam 10 ore de somn', box: true, m: 30, bg: '#c7d2fe', x: 312, y: 300, lumina: true }] } },
  { c: 'B', q: { text: 'De câte ore de somn are nevoie un copil de opt ani?', var: ['cam zece ore', 'cam cinci ore', 'cam trei ore'], corect: 'cam zece ore', bine: 'Da! Cam zece ore, ca să crești și să ai putere a doua zi.', rau: 'Un copil de vârsta ta are nevoie de cam zece ore de somn în fiecare noapte.' } },
  { c: 'B', poza: 'arata', t: 'Ca să adormi ușor, oprește ecranele cu o oră înainte de culcare. O carte sau o poveste spusă de cineva drag te ajută mult mai bine.', s: { obiecte: rand([['tel', '📱', 'oprit'], ['s1', '→'], ['carte', '📖', 'o poveste'], ['s2', '→'], ['luna', '😴', 'somn']], 160, { m: 80 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Telefonul, tableta și televizorul sunt bune la ceva, dar puțin timp, cât stabilim împreună cu părinții. Prea mult timp la ecrane obosește ochii și ne fură din joacă și din somn.', s: { obiecte: [{ k: 'tel', e: '📱', x: 200, y: 150, m: 100 }, { k: 'tv', e: '📺', x: 424, y: 150, m: 100 }, { k: 'limita', w: 'puțin timp, stabilit cu părinții', box: true, m: 24, bg: '#fde68a', x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'În fiecare zi avem nevoie și de joacă afară: alergăm, sărim coarda, mergem cu bicicleta. Mișcarea la aer curat ne face mai sănătoși și mai veseli.', s: { obiecte: rand([['alerg', '🏃', 'alergăm'], ['bici', '🚲', 'pedalăm'], ['copac', '🌳', 'aer curat']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai terminat tema și afară e soare. Ce alegi?', var: ['ies la joacă', 'stau la tabletă', 'mă uit la televizor'], corect: 'ies la joacă', bine: 'Bravo! Soarele și mișcarea îți fac bine.', rau: 'Când afară e frumos, alegem joaca în aer liber. Ecranele pot aștepta.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci îmi fac și eu un program: tema, joacă afară, puțină tabletă și la culcare la timp!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Pune în program și timp cu familia: o masă împreună, un joc, o poveste. Un program bun are loc de toate.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', x: 312, y: 160, m: 140 }] } },
  { c: 'B', q: { text: 'Ce nu trebuie să lipsească dintr-un program bun?', var: ['somnul suficient', 'televizorul toată ziua', 'tema la miezul nopții'], corect: 'somnul suficient', bine: 'Exact! Fără somn, nici învățatul, nici joaca nu merg bine.', rau: 'Într-un program bun nu lipsește somnul: cam zece ore pe noapte.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un program bun are loc de învățat, de joacă, de familie și de odihnă.', s: { obiecte: [], card: { titlu: '⭐ Programul meu zilnic', randuri: ['Am timp pentru școală, temă, joacă și familie.', 'Dorm cam zece ore în fiecare noapte.', 'Puțin timp la ecrane, multă joacă afară.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un program bun are timp de școală, temă, joacă afară și familie, cam zece ore de somn și puțin timp la ecrane.' });
  return [
    e('Ce ne arată un program zilnic?', null, 'ce facem și când', ['ce vreme e', 'cine câștigă']),
    e('😴 De câte ore de somn are nevoie un școlar mic?', 'De câte ore de somn are nevoie un școlar mic?', 'cam zece ore', ['cam patru ore', 'cam două ore']),
    e('Cu cât timp înainte de culcare oprim ecranele?', null, 'cu o oră', ['cu un minut', 'nu le oprim']),
    e('Ce ne face mai sănătoși?', null, 'joaca afară', ['tableta toată ziua', 'somnul puțin']),
    e('Seara, înainte de culcare, îmi pregătesc...', null, 'ghiozdanul', ['tortul', 'bicicleta']),
    e('Cât timp stăm la ecrane?', null, 'puțin, cât stabilim', ['cât vrem', 'toată ziua']),
  ];
}
