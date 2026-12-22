// Opțional „Comunicare relațională”, clasa a III-a: Lucrul în echipă – negocierea (argumentare, convingere);
// luarea deciziilor: responsabilizarea, asumarea riscurilor și a beneficiilor. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-negocierea', titlu: 'Negociem și luăm decizii împreună', icon: '⚖️', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-negocierea-si-decizia'] };
export const CAPITOLE = ['Pornim', 'Negocierea', 'Argumente', 'Luăm decizia', 'Ne asumăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PASII = coloanaCuv([['n1', '1. Fiecare spune ce vrea și de ce'], ['n2', '2. Ne ascultăm unii pe alții'], ['n3', '3. Căutăm soluții împreună'], ['n4', '4. Alegem soluția bună pentru toți']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const CONV = [
  et('da', '✅ cu argumente: pentru că...', 312, 90, '#bbf7d0', 24),
  et('nu1', '🚫 strigăte', 160, 210, '#fecdd3', 22),
  et('nu2', '🚫 amenințări', 464, 210, '#fecdd3', 22),
  et('nu3', '🚫 Nu mai sunt prietenul tău!', 312, 290, '#fecdd3', 22),
];
const DECIZIE = rand([['vot', '🗳️', 'votul'], ['cons', '🤝', 'acordul tuturor'], ['rand', '🔄', 'pe rând']], 150, { m: 90 });
const BALANTA = [
  { k: 'bal', e: '⚖️', x: 312, y: 110, m: 120 },
  et('ben', '➕ BENEFICII: ce câștigăm', 160, 270, '#bbf7d0', 20),
  et('risc', '⚠️ RISCURI: ce poate să nu meargă', 464, 270, '#fecdd3', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. La pauză, jumătate din grupă vrea fotbal, iar cealaltă jumătate vrea șotron. Ce faceți?', s: { obiecte: [{ k: 'f', e: '⚽', x: 200, y: 140, m: 110 }, { k: 'vs', w: '?', box: true, bg: '#fde68a', m: 40, x: 312, y: 140 }, { k: 's', e: '🔢', l: 'șotron', x: 424, y: 140, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'De obicei ne certăm și se termină pauza până ne hotărâm.' },
  { c: 'B', poza: 'arata', t: 'Atunci azi învățăm o unealtă foarte utilă: negocierea. Și vedem cum luăm decizii împreună.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A negocia înseamnă că, atunci când vrem lucruri diferite, căutăm împreună o înțelegere. Nu câștigă cel mai puternic, ci găsim o soluție bună pentru toți.', s: { obiecte: [{ k: 'm', e: '🤝', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Negocierea are câțiva pași. Fiecare spune ce vrea și de ce. Ne ascultăm. Căutăm soluții. Alegem soluția bună pentru toți.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ce înseamnă să negociezi?', var: ['să căutăm împreună o înțelegere', 'să câștige cel mai tare', 'să renunțe toți'], corect: 'să căutăm împreună o înțelegere', bine: 'Corect! Negocierea caută o soluție bună pentru toți.', rau: 'Negocierea nu e o luptă. Căutăm împreună o înțelegere.' }, s: { obiecte: PASII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când spui ce vrei, adaugă un argument. Argumentul este motivul tău. De exemplu: Propun fotbal, pentru că azi e soare și terenul e liber.', s: { obiecte: [et('arg', '💬 Propun fotbal, pentru că terenul e liber.', 312, 150, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Cu argumente bune, îi poți convinge pe ceilalți. Dar convingem doar cu motive. Nu cu strigăte, nu cu amenințări și nu cu: Nu mai sunt prietenul tău!', s: { obiecte: CONV } },
  { c: 'B', q: { text: 'Care este un argument?', var: ['Propun șotron, pentru că pot juca toți deodată.', 'Șotron, că așa vreau eu!', 'Dacă nu, nu mai vorbesc cu voi.'], corect: 'Propun șotron, pentru că pot juca toți deodată.', bine: 'Bravo! Ai dat un motiv. Asta este un argument.', rau: 'Un argument are un motiv: pentru că... Celelalte doar impun sau amenință.' }, s: { obiecte: CONV } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ambele echipe au argumente bune?' },
  { c: 'B', poza: 'arata', t: 'Atunci căutăm soluții împreună. Poate azi fotbal și mâine șotron. Sau câte o jumătate de pauză pentru fiecare joc. Sau un al treilea joc, care le place tuturor.', s: { obiecte: coloanaCuv([['s1', '📅 azi fotbal, mâine șotron'], ['s2', '⏱️ jumătate de pauză fiecare'], ['s3', '🌟 un joc nou, pe placul tuturor']], 90, { m: 24, bg: '#fde68a' }, 80) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să alegem, avem mai multe moduri. Putem vota, și câștigă ce aleg cei mai mulți. Putem căuta acordul tuturor. Sau putem face pe rând.', s: { obiecte: DECIZIE } },
  { c: 'B', poza: 'arata', t: 'Pentru lucrurile mici, cum ar fi cine începe jocul, putem trage și la sorți. Important este ca toți să accepte dinainte regula.', s: { obiecte: [{ k: 'zar', e: '🎲', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Clasa alege numele echipei. Fiecare scrie o propunere și câștigă cea aleasă de cei mai mulți. Ce metodă folosesc?', var: ['votul', 'cearta', 'cine strigă mai tare'], corect: 'votul', bine: 'Perfect! Votul este o metodă corectă de a decide împreună.', rau: 'Când câștigă ce aleg cei mai mulți, folosim votul.' }, s: { obiecte: DECIZIE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Orice decizie are beneficii, adică lucruri bune pe care le câștigăm. Și are riscuri, adică lucruri care s-ar putea să nu meargă. Le cântărim ca pe o balanță.', s: { obiecte: BALANTA } },
  { c: 'B', poza: 'arata', t: 'Să zicem că alegem să facem afișul afară, în curte. Beneficiu: avem loc mult și lumină. Risc: poate începe să plouă. Ne pregătim: luăm o folie, ca să-l acoperim.', s: { obiecte: cu(BALANTA, ['ben', 'risc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După ce am hotărât împreună, ne asumăm decizia. Nu spunem: Eu n-am vrut asta! Ajutăm ca lucrurile să meargă. Asta înseamnă responsabilizare.' },
  { c: 'B', q: { text: 'Echipa a votat altceva decât ai propus tu. Ce faci?', var: ['ajut ca decizia să reușească', 'refuz să mai ajut', 'spun tuturor că e greșit'], corect: 'ajut ca decizia să reușească', bine: 'Minunat! Ai acceptat decizia comună și o susții. Asta e asumare.', rau: 'Când decidem împreună, ne asumăm decizia și ajutăm, chiar dacă am propus altceva.' } },
  { c: 'B', poza: 'arata', t: 'Și dacă decizia nu a ieșit bine? Nu căutăm vinovați. Ne întrebăm ce am învățat și alegem altfel data viitoare.' },
  { c: 'B', q: { text: 'Ce este un risc?', var: ['ceva ce s-ar putea să nu meargă', 'ceva sigur bun', 'un argument'], corect: 'ceva ce s-ar putea să nu meargă', bine: 'Corect! Riscurile le gândim dinainte, ca să ne pregătim.', rau: 'Riscul este ceva ce s-ar putea să nu meargă. Beneficiul este ce câștigăm.' }, s: { obiecte: BALANTA } },
  { c: 'B', poza: 'arata', t: 'Activitate: în weekend, negociază cu familia ce joc jucați sau unde vă plimbați. Fiecare spune o propunere și un argument. Căutați soluția bună pentru toți.', s: { obiecte: rand([['a1', '💬', 'propun'], ['a2', '🤔', 'pentru că...'], ['a3', '🤝', 'ne înțelegem']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu propun plimbare în parc, pentru că sora mea abia a învățat să meargă pe role!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: negociem cu argumente, decidem împreună și ne asumăm decizia.', s: { obiecte: [], card: { titlu: '⭐ Negociem și decidem', randuri: ['🤝 Negocierea: o soluție bună pentru toți', '💬 Convingem cu argumente, nu cu amenințări', '🗳️ Decidem prin vot, acord sau pe rând', '⚖️ Cântărim beneficiile și riscurile, apoi ne asumăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Negociem cu argumente, căutăm o soluție bună pentru toți, decidem împreună și ne asumăm decizia.' });
  return [
    e('A negocia înseamnă...', 'a căuta împreună o înțelegere', ['a câștiga prin forță', 'a nu vorbi']),
    e('Un argument este...', 'un motiv', ['un strigăt', 'o amenințare']),
    e('Cum îi convingi pe ceilalți?', 'cu argumente', ['cu amenințări', 'strigând']),
    e('Care este o soluție bună pentru toți?', 'azi un joc, mâine celălalt', ['jucăm doar ce vreau eu', 'nu mai jucăm nimic']),
    e('La vot câștigă ce aleg...', 'cei mai mulți', ['cei mai mari', 'cei mai gălăgioși']),
    e('Lucrurile bune ale unei decizii sunt...', 'beneficiile', ['riscurile', 'certurile']),
    e('Ce s-ar putea să nu meargă se numește...', 'risc', ['beneficiu', 'argument']),
    e('După o decizie comună, eu...', 'o susțin și ajut', ['mă plâng mereu', 'refuz să ajut']),
    e('Decizia nu a ieșit bine. Ce facem?', 'învățăm și alegem altfel', ['căutăm un vinovat', 'ne certăm']),
  ];
}
