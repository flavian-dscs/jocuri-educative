// Educație fizică, clasa a IV-a: minibaschet, minifotbal, minihandbal — jocuri dinamice pregătitoare, regulile de bază
// și abaterile de la regulament, cu consecințele lor: greșelile cu mingea (mingea trece la adversari) și faulturile
// (aruncări libere, lovitură liberă, penalti, aruncarea de la șapte metri); cele cinci faulturi la baschet; cartonașele
// la fotbal; avertismentul, eliminarea de două minute și descalificarea la handbal; avantajul. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jocuri-sportive-minge', titlu: 'Minibaschet, minifotbal, minihandbal: regulile și abaterile de la regulament', icon: '🏀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Minibaschet', 'Minifotbal', 'Minihandbal', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const SPORTURI = rand([['b', '🏀', 'minibaschet'], ['f', '⚽', 'minifotbal'], ['h', '🤾', 'minihandbal']], 150, { m: 90 });
const ABATERI = [
  et('a1', 'GREȘEALĂ CU MINGEA', 160, 70, '#fde68a', 21),
  et('a2', 'pași, dublu dribling, henț', 160, 140, '#fef9c3', 18),
  et('a3', '→ mingea trece la adversari', 160, 210, '#fef9c3', 18),
  et('b1', 'FAULT: contact interzis', 464, 70, '#fecdd3', 21),
  et('b2', 'împing, țin, lovesc, piedică', 464, 140, '#fee2e2', 18),
  et('b3', '→ pedeapsă mai mare', 464, 210, '#fee2e2', 18),
];
const PREG = rand([['p1', '⛹️', 'ștafetă cu dribling'], ['p2', '⭕', 'Mingea la mijloc'], ['p3', '🥅', 'aruncări la porți mici']], 160, { m: 80, cls: 'ingust' });
const BASCHET = coloanaCuv([['b1', 'pași, dublu dribling: mingea la adversari'], ['b2', 'fault: repunere pentru cel faultat'], ['b3', 'fault la aruncare: aruncări libere'], ['b4', 'al 5-lea fault: ies din joc']], 80, { m: 20, bg: '#fde68a' }, 66);
const FOTBAL = coloanaCuv([['f1', 'fault sau henț: lovitură liberă'], ['f2', 'în suprafața proprie: penalti'], ['f3', '🟨 galben: avertisment'], ['f4', '🟥 roșu: eliminare']], 80, { m: 20, bg: '#bbf7d0' }, 66);
const HANDBAL = coloanaCuv([['h1', '3 pași, 3 secunde, dublu dribling'], ['h2', 'mingea atinsă cu piciorul, intrarea în zonă'], ['h3', '→ aruncare liberă pentru adversari'], ['h4', 'ocazie clară stricată: 7 metri'], ['h5', 'galben, 2 minute, roșu']], 60, { m: 19, bg: '#fecdd3' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja atacul și apărarea, pașii și dublul dribling, hențul și zona portarului. Azi aflăm ce se întâmplă când cineva încalcă regulile: ce fluieră arbitrul și ce primește echipa cealaltă.', s: { obiecte: SPORTURI } },
  { c: 'B', poza: 'arata', t: 'Abaterile sunt de două feluri. Greșelile cu mingea, ca pașii sau hențul: atunci mingea trece la adversari. Și faulturile, adică un contact interzis cu adversarul: împingem, ținem, lovim sau punem piedică. Faultul are o pedeapsă mai mare.', s: { obiecte: ABATERI } },
  { c: 'B', q: { text: 'Un jucător îl împinge pe adversar. Ce fel de abatere este?', var: ['fault', 'greșeală cu mingea', 'nu e abatere'], corect: 'fault', bine: 'Corect! Împingerea e un contact interzis, deci e fault.', rau: 'Împingerea, ținerea, lovirea și piedica sunt faulturi: contact interzis cu adversarul.' }, s: { obiecte: lum(ABATERI, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim prin jocuri dinamice. Pentru baschet, ștafete cu dribling printre jaloane. Pentru fotbal, Mingea la mijloc: pasăm în cerc, iar un coleg din mijloc încearcă să prindă mingea. Pentru handbal, aruncări la porți mici.', s: { obiecte: PREG } },

  { cap: 1, c: 'B', poza: 'arata', t: 'La minibaschet, după pași sau dublu dribling, mingea trece la adversari, care o repun din afara terenului. După un fault, echipa faultată primește mingea.', s: { obiecte: lum(BASCHET, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Dacă jucătorul era faultat în timp ce arunca la coș, primește aruncări libere: două, dacă mingea nu a intrat. Și încă ceva: un jucător care a făcut cinci faulturi iese din joc, iar în locul lui intră un coleg.', s: { obiecte: lum(BASCHET, ['b3', 'b4']) } },
  { c: 'B', q: { text: 'Ești împins în timp ce arunci la coș, iar mingea nu intră. Ce primești?', var: ['două aruncări libere', 'un corner', 'nimic'], corect: 'două aruncări libere', bine: 'Bravo! Faultul la aruncare se plătește cu aruncări libere.', rau: 'Faultul la aruncare aduce aruncări libere. Dacă mingea nu a intrat, primești două.' }, s: { obiecte: lum(BASCHET, 'b3') } },
  { c: 'B', q: { text: 'Un jucător face al cincilea fault. Ce urmează?', var: ['iese din joc, intră un coleg', 'joacă mai departe', 'primește un punct'], corect: 'iese din joc, intră un coleg', bine: 'Corect! După cinci faulturi, jucătorul nu mai poate juca în acel meci.', rau: 'La baschet, după cinci faulturi, jucătorul iese din joc, iar în locul lui intră un coleg.' }, s: { obiecte: lum(BASCHET, 'b4') } },

  { cap: 2, c: 'B', poza: 'arata', t: 'La minifotbal, faultul sau hențul aduc lovitură liberă pentru adversari. Dacă abaterea are loc în propria suprafață de pedeapsă, adversarii primesc penalti.', s: { obiecte: lum(FOTBAL, ['f1', 'f2']) } },
  { c: 'B', poza: 'arata', t: 'Pentru un fault mai grav sau pentru proteste la decizii, arbitrul arată cartonașul galben: un avertisment. Cartonașul roșu înseamnă eliminare: jucătorul părăsește terenul. Două cartonașe galbene fac unul roșu.', s: { obiecte: lum(FOTBAL, ['f3', 'f4']) } },
  { c: 'B', q: { text: 'Un apărător pune piedică în propria suprafață de pedeapsă. Ce urmează?', var: ['penalti', 'aut', 'lovitură de la poartă'], corect: 'penalti', bine: 'Corect! Faultul în propria suprafață de pedeapsă aduce penalti.', rau: 'Piedica e fault. În propria suprafață de pedeapsă, faultul se pedepsește cu penalti.' }, s: { obiecte: lum(FOTBAL, 'f2') } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut că uneori arbitrul vede faultul, dar lasă jocul să meargă. De ce?' },
  { c: 'B', poza: 'arata', t: 'Asta se numește avantaj. Dacă echipa faultată are mingea și o ocazie bună, oprirea jocului ar dezavantaja-o. Arbitrul arată cu brațele înainte și lasă jocul să continue.' },

  { cap: 3, c: 'B', poza: 'arata', t: 'La minihandbal, greșeli sunt: mai mult de trei pași sau mai mult de trei secunde cu mingea în mână, dublul dribling, atingerea mingii cu piciorul și intrarea în zona portarului. Pentru fiecare, adversarii primesc o aruncare liberă.', s: { obiecte: lum(HANDBAL, ['h1', 'h2', 'h3']) } },
  { c: 'B', poza: 'arata', t: 'Dacă un fault strică o ocazie clară de gol, se dă aruncarea de la șapte metri. Iar faulturile repetate se pedepsesc pe trepte: întâi avertisment, apoi eliminare pentru două minute, iar pentru abateri grave, descalificare.', s: { obiecte: lum(HANDBAL, ['h4', 'h5']) } },
  { c: 'B', q: { text: 'La handbal, un jucător de câmp oprește mingea cu piciorul. Ce urmează?', var: ['aruncare liberă pentru adversari', 'gol', 'nimic'], corect: 'aruncare liberă pentru adversari', bine: 'Bravo! Doar portarul poate apăra cu piciorul, în zona lui.', rau: 'Jucătorii de câmp nu au voie să atingă mingea cu piciorul. Adversarii primesc aruncare liberă.' }, s: { obiecte: lum(HANDBAL, ['h2', 'h3']) } },
  { c: 'B', q: { text: 'Un jucător de handbal este eliminat pentru două minute. Cum joacă echipa lui?', var: ['cu un jucător mai puțin', 'cu un jucător în plus', 'nu mai joacă'], corect: 'cu un jucător mai puțin', bine: 'Corect! Două minute, echipa lui are un jucător mai puțin.', rau: 'Cât timp jucătorul e eliminat, echipa lui joacă cu un jucător mai puțin.' }, s: { obiecte: lum(HANDBAL, 'h5') } },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt pedepsele așa de mari?' },
  { c: 'B', poza: 'arata', t: 'Ca jocul să fie corect și sigur. Cine încalcă regulile își pune echipa în pericol. Noi jucăm curat și acceptăm decizia arbitrului, chiar dacă nu ne place.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare abatere are o consecință, iar faultul se pedepsește mai tare decât greșeala cu mingea.', s: { obiecte: [], card: { titlu: '⭐ Reguli și abateri', randuri: ['Greșeala cu mingea: mingea trece la adversari', 'Baschet: fault la aruncare, aruncări libere', 'Baschet: după 5 faulturi, ies din joc', 'Fotbal: fault în suprafața proprie, penalti', 'Fotbal: galben avertizează, roșu elimină', 'Handbal: ocazie clară stricată, 7 metri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'După o greșeală cu mingea, mingea trece la adversari. Faultul se pedepsește mai tare: aruncări libere la baschet, lovitură liberă sau penalti la fotbal, aruncare liberă sau de la șapte metri la handbal.' });
  return [
    e('Împingerea adversarului este...', null, 'fault', ['dribling', 'pasă']),
    e('După pași la baschet, mingea...', null, 'trece la adversari', ['rămâne la mine', 'se aruncă la coș']),
    e('Cartonașul roșu înseamnă...', null, 'eliminare', ['avertisment', 'gol']),
    e('Cartonașul galben înseamnă...', null, 'avertisment', ['eliminare', 'pauză']),
    e('🏀 Câte faulturi poate face un jucător până iese din joc?', 'La baschet, câte faulturi poate face un jucător până iese din joc?', 'cinci', ['două', 'zece']),
    e('Faultul care strică o ocazie clară de gol, la handbal, aduce...', null, 'aruncarea de la șapte metri', ['un corner', 'un aut']),
    e('Arbitrul lasă jocul să continue după fault, pentru că echipa faultată are o ocazie. Aplică...', null, 'avantajul', ['penaltiul', 'eliminarea']),
  ];
}
