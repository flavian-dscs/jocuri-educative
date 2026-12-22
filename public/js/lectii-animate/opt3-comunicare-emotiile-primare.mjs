// Opțional „Comunicare relațională”, clasa a III-a: Diferențierea emoțiilor de comportamente;
// cele 5 emoții primare (bucuria, tristețea, frica, furia, dezgustul) – vizualizare și simbolizare;
// instrumentul „borcanele cu emoții”. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-emotiile-primare', titlu: 'Cele 5 emoții primare. Emoția nu e comportament', icon: '🫙', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-emotiile-primare'] };
export const CAPITOLE = ['Pornim', 'Cele cinci emoții', 'Emoție și comportament', 'Borcanele cu emoții', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CINCI = rand([['bucurie', '😊', 'bucuria'], ['tristete', '😢', 'tristețea'], ['frica', '😨', 'frica'], ['furie', '😠', 'furia'], ['dezgust', '🤢', 'dezgustul']], 130, { m: 76 });
const CULORI = rand([['b1', '🟡', 'galben'], ['b2', '🔵', 'albastru'], ['b3', '🟣', 'mov'], ['b4', '🔴', 'roșu'], ['b5', '🟢', 'verde']], 260, { m: 44 });
const EC = [
  { k: 'em', e: '😠', l: 'EMOȚIA: ce simt', x: 170, y: 110, m: 100 },
  { k: 'comp', e: '🤚', l: 'COMPORTAMENTUL: ce fac', x: 454, y: 110, m: 100 },
  et('em2', 'vine singură', 170, 260, '#fecdd3', 22),
  et('comp2', 'îl aleg eu', 454, 260, '#bbf7d0', 22),
];
const BORCANE = rand([['j1', '🫙', 'bucurie'], ['j2', '🫙', 'tristețe'], ['j3', '🫙', 'frică'], ['j4', '🫙', 'furie'], ['j5', '🫙', 'dezgust']], 170, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi facem cunoștință cu cinci musafiri care ne vizitează des. Le spunem emoții primare, sau emoții de bază.', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Emoții primare? Adică primele?' },
  { c: 'B', poza: 'arata', t: 'Le spunem așa pentru că le simt toți oamenii, de mici, oriunde ar trăi. Le recunoaștem ușor pe fața cuiva.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să le vedem mai bine, le dăm câte o față și o culoare. Bucuria este galbenă, ca soarele. Ne arată ce ne face bine și ce ne place.', s: { obiecte: [...cu(CINCI, 'bucurie', { lumina: true }), ...CULORI] } },
  { c: 'B', poza: 'arata', t: 'Tristețea este albastră. Apare când pierdem ceva drag sau când ceva nu iese cum am sperat. Ne spune că avem nevoie de alinare.', s: { obiecte: [...cu(CINCI, 'tristete', { lumina: true }), ...CULORI] } },
  { c: 'B', poza: 'arata', t: 'Frica este mov. Ne ajută să fim atenți și să ne ferim de pericole.', s: { obiecte: [...cu(CINCI, 'frica', { lumina: true }), ...CULORI] } },
  { c: 'B', poza: 'arata', t: 'Furia este roșie. Apare când ceva ni se pare nedrept sau când cineva nu ne respectă. Ne dă putere să spunem: Așa nu!', s: { obiecte: [...cu(CINCI, 'furie', { lumina: true }), ...CULORI] } },
  { c: 'B', poza: 'arata', t: 'Dezgustul este verde. Ne ferește de ce ne poate face rău, cum ar fi o mâncare stricată.', s: { obiecte: [...cu(CINCI, 'dezgust', { lumina: true }), ...CULORI] } },
  { c: 'B', q: { text: 'Ce emoție ne ajută să ne ferim de pericole?', var: ['frica', 'bucuria', 'dezgustul'], corect: 'frica', bine: 'Corect! Frica ne face atenți și ne protejează.', rau: 'Frica este cea care ne ajută să fim atenți la pericole.' }, s: { obiecte: CINCI } },
  { c: 'B', q: { text: 'Colegul tău a pierdut jucăria preferată. Ce emoție simte probabil?', var: ['tristețe', 'bucurie', 'dezgust'], corect: 'tristețe', bine: 'Bravo! Când pierdem ceva drag, simțim tristețe.', rau: 'Când pierdem ceva drag, apare tristețea.' }, s: { obiecte: CINCI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un lucru foarte important. Emoția nu este comportament. Emoția este ce simt înăuntru. Comportamentul este ce fac.', s: { obiecte: EC } },
  { c: 'B', poza: 'arata', t: 'Emoțiile vin singure, nu le alegem. De aceea, toate emoțiile sunt în regulă. Nu e nimic rău să fii trist sau furios.', s: { obiecte: cu(EC, ['em', 'em2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comportamentul însă îl alegem noi. Să fiu furios e în regulă. Să lovesc sau să jignesc nu este în regulă.', s: { obiecte: cu(EC, ['comp', 'comp2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și atunci ce fac cu furia, dacă nu am voie să lovesc?' },
  { c: 'B', poza: 'arata', t: 'Poți să respiri adânc de câteva ori. Poți să te îndepărtezi puțin. Și poți să spui în cuvinte: Sunt furios pentru că mi-ai luat creionul.', s: { obiecte: coloanaCuv([['f1', '🌬️ respir adânc'], ['f2', '🚶 mă îndepărtez puțin'], ['f3', '💬 spun în cuvinte ce simt']], 90, { m: 26, bg: '#bbf7d0' }, 80) } },
  { c: 'B', q: { text: 'Care este un comportament potrivit când ești furios?', var: ['spun în cuvinte ce simt', 'lovesc banca', 'arunc caietul colegului'], corect: 'spun în cuvinte ce simt', bine: 'Perfect! Furia e în regulă, iar tu ai ales un comportament bun.', rau: 'Furia e în regulă, dar comportamentul îl alegem. Spunem în cuvinte ce simțim.' }, s: { obiecte: EC } },
  { c: 'B', q: { text: 'Ce este „mi-e frică”?', rostit: 'Ce este: mi-e frică?', var: ['o emoție', 'un comportament'], corect: 'o emoție', bine: 'Corect! Frica este ce simt înăuntru, deci este o emoție.', rau: 'Ce simt înăuntru este emoție. Ce fac este comportament.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum îți arăt un instrument: borcanele cu emoții. Avem cinci borcane, câte unul pentru fiecare emoție primară.', s: { obiecte: [...BORCANE, ...CULORI.map((o) => ({ ...o, y: 290 }))] } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul zilei, fiecare pune o mărgică sau un bilețel colorat în borcanul emoției pe care a simțit-o cel mai tare. Poți pune și în mai multe borcane.', s: { obiecte: cu(BORCANE, 'j1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi privim borcanele împreună. Vedem cum s-a simțit clasa și vorbim, fără să râdem de nimeni. Fiecare emoție are voie să fie în borcan.', s: { obiecte: BORCANE } },
  { c: 'B', q: { text: 'De ce folosim borcanele cu emoții?', var: ['ca să vedem și să vorbim despre ce simțim', 'ca să păstrăm bomboane', 'ca să ascundem emoțiile'], corect: 'ca să vedem și să vorbim despre ce simțim', bine: 'Minunat! Borcanele ne ajută să ne vedem emoțiile și să vorbim despre ele.', rau: 'Borcanele sunt un instrument: ne arată emoțiile ca să putem vorbi despre ele.' }, s: { obiecte: BORCANE } },
  { c: 'B', poza: 'arata', t: 'Activitate pentru acasă: ia cinci pahare de hârtie sau borcane goale și lipește pe ele cele cinci culori. Timp de o săptămână, pune în fiecare seară un bilețel în borcanul emoției tale.', s: { obiecte: BORCANE } },
  { c: 'C', poza: 'bucuros', t: 'Sunt curios care borcan se umple primul la mine. Sper că cel galben!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: toate emoțiile sunt în regulă, iar comportamentul îl alegem noi.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile primare', randuri: ['😊 Bucuria, tristețea, frica, furia, dezgustul', '💗 Emoția: ce simt. Vine singură', '🤚 Comportamentul: ce fac. Îl aleg eu', '🫙 Borcanele ne arată ce simțim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emoțiile primare: bucuria, tristețea, frica, furia, dezgustul. Emoția este ce simt, comportamentul este ce fac.' });
  return [
    e('Care este o emoție primară?', 'furia', ['alergatul', 'cititul']),
    e('Câte emoții primare am învățat?', 'cinci', ['două', 'zece']),
    e('Ce emoție ne ferește de mâncarea stricată?', 'dezgustul', ['bucuria', 'tristețea']),
    e('Ce emoție simțim când primim o veste bună?', 'bucuria', ['frica', 'dezgustul']),
    e('Emoția este...', 'ce simt înăuntru', ['ce fac', 'ce mănânc']),
    e('Comportamentul este...', 'ce fac', ['ce simt', 'ce visez']),
    e('Să fii furios este...', 'în regulă', ['interzis', 'o rușine']),
    e('Să lovești când ești furios este...', 'un comportament nepotrivit', ['o emoție', 'în regulă']),
    e('În borcanele cu emoții punem...', 'bilețele sau mărgele colorate', ['jucăriile colegilor', 'mâncare']),
  ];
}
