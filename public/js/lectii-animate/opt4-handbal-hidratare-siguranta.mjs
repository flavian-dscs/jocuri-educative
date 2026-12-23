// Opțional Minihandbal, clasa a IV-a: protecția individuală: apa și sărurile pierdute prin transpirație
// (reechilibrarea hidroelectrolitică), atenuarea șocurilor (aterizarea, căderea, echipamentul), de ce ne încălzim,
// respirația de refacere și ajutorul pe care ni-l dăm unii altora la exerciții. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-hidratare-siguranta', titlu: 'Hidratarea, încălzirea și siguranța în joc', icon: '💧', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-hidratarea-si-siguranta'] };
export const CAPITOLE = ['Pornim', 'Apa și sărurile', 'Încălzirea', 'Atenuăm șocurile și ne ajutăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['apa', '💧', 'apă'], ['inc', '🔥', 'încălzire'], ['amo', '🛬', 'aterizare ușoară'], ['aj', '🤝', 'ajutor']], 170, { m: 80 });
const APA = [
  ob('sticla', '🚰', 'sticla mea cu apă', 110, 160, 80),
  et('i', 'înainte de oră', 330, 90, '#bfdbfe', 20), et('p', 'în pauze, câteva înghițituri', 330, 160, '#bfdbfe', 20), et('d', 'după oră', 330, 230, '#bfdbfe', 20),
  ob('trans', '💦', 'transpirația: apă + săruri', 540, 160, 70),
];
const REFACERE = [
  ob('a', '💧', 'apă', 140, 170, 80), ob('f', '🍌', 'un fruct', 312, 170, 80), ob('m', '🥪', 'o gustare sănătoasă', 484, 170, 80),
  et('nu', 'băuturile energizante nu sunt pentru copii', 312, 300, '#fecaca', 19),
];
const INCALZIRE = [
  et('1', '1. alergare ușoară', 312, 70, '#fde68a', 21),
  et('2', '2. rotiri: cap, umeri, coate, încheieturi, șolduri, genunchi, glezne', 312, 140, '#fde68a', 18),
  et('3', '3. exerciții cu mingea: pase ușoare', 312, 210, '#fde68a', 21),
  et('4', '4. câteva starturi scurte', 312, 280, '#fde68a', 21),
];
const SOCURI = [
  ob('sar', '🤸', 'aterizare: vârfuri → talpă, genunchi îndoiți', 160, 160, 80),
  ob('cad', '🧎', 'cădere: ne rostogolim pe umăr, nu punem mâna întinsă', 464, 160, 80),
  ob('pant', '👟', 'pantofi sport legați', 160, 310, 50), ob('inel', '💍', 'fără inele, ceasuri, lănțișoare', 464, 310, 50),
];
const AJUTOR = [
  et('r1', 'inspir pe nas · expir lung pe gură', 312, 90, '#bbf7d0', 21),
  ob('par', '🤝', 'colegul mă ajută și mă asigură', 200, 230, 80), ob('prof', '🙋', 'anunț profesorul', 424, 230, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător de minihandbal bun nu se gândește doar la goluri. Are grijă și de corpul lui: bea apă, se încălzește, cade fără să se lovească și își ajută colegii. Azi învățăm cum.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Acestea se numesc reguli de protecție individuală. Ele ne feresc de lovituri și de oboseala prea mare, ca să ne bucurăm de joc toată ora.' },

  // Apa și sărurile
  { cap: 1, c: 'B', poza: 'arata', t: 'Când alergăm, corpul se încălzește și transpiră. Prin transpirație pierdem apă și săruri minerale. Dacă nu le înlocuim, obosim repede, ne poate durea capul sau ne pot prinde crampe.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'De aceea bem apă înainte de oră, câteva înghițituri în pauze și apoi după oră. Nu așteptăm să ne fie foarte sete. Fiecare are sticla lui cu apă, nu bem din sticla altuia.', s: { obiecte: cu(APA, ['i', 'p', 'd'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum bem apă în pauzele de la antrenament?', var: ['câteva înghițituri, din sticla mea', 'o sticlă întreagă, dintr-odată', 'deloc, până acasă'], corect: 'câteva înghițituri, din sticla mea', bine: 'Corect! Puțin și des, din sticla ta.', rau: 'În pauze bem câteva înghițituri, puțin și des, fiecare din sticla lui.' } },
  { c: 'B', poza: 'arata', t: 'Ca să punem la loc apa și sărurile, după efort ajung apa și o gustare sănătoasă, de exemplu un fruct. Băuturile energizante nu sunt pentru copii, iar sucurile foarte dulci nu ne potolesc setea.', s: { obiecte: REFACERE } },
  { c: 'B', q: { text: 'Ce pierdem prin transpirație?', var: ['apă și săruri minerale', 'doar aer', 'nimic'], corect: 'apă și săruri minerale', bine: 'Bravo! Și le punem la loc cu apă și o gustare sănătoasă.', rau: 'Transpirația ia din corp apă și săruri minerale. De aceea bem apă.' } },

  // Încălzirea
  { cap: 2, c: 'B', poza: 'arata', t: 'Încălzirea pregătește corpul pentru efort. Mușchii se încălzesc și devin elastici, articulațiile se mișcă mai ușor, iar inima se obișnuiește treptat cu alergarea. Așa ne lovim mai rar și jucăm mai bine.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Începem cu alergare ușoară, apoi rotim pe rând capul, umerii, coatele, încheieturile, șoldurile, genunchii și gleznele. La handbal încălzim bine umerii și degetele, pentru aruncări și prinderi. Urmează pase ușoare și câteva starturi.', s: { obiecte: cu(INCALZIRE, '2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu încep direct cu aruncări puternice la poartă!' },
  { c: 'B', q: { text: 'De ce ne încălzim înainte de joc?', var: ['ca mușchii să fie pregătiți și să ne lovim mai rar', 'ca să obosim înainte de meci', 'ca să pierdem timpul'], corect: 'ca mușchii să fie pregătiți și să ne lovim mai rar', bine: 'Corect! Mușchii încălziți sunt elastici și gata de efort.', rau: 'Încălzirea pregătește mușchii și articulațiile, ca să jucăm bine și să ne lovim mai rar.' } },

  // Atenuăm șocurile
  { cap: 3, c: 'B', poza: 'arata', t: 'În handbal sărim, ne oprim brusc și uneori cădem. Ca să atenuăm șocul la aterizare, punem jos întâi vârfurile, apoi toată talpa, și îndoim genunchii. Genunchii îndoiți lucrează ca niște arcuri.', s: { obiecte: cu(SOCURI, 'sar', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ne dezechilibrăm, nu ne sprijinim pe o mână întinsă, pentru că ne doare încheietura. Ne strângem, ducem bărbia spre piept și ne rostogolim pe umăr și pe spate.', s: { obiecte: cu(SOCURI, 'cad', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['pe vârfuri, apoi pe talpă, cu genunchii îndoiți', 'pe călcâie, cu genunchii întinși', 'pe o mână'], corect: 'pe vârfuri, apoi pe talpă, cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți preiau șocul ca niște arcuri.', rau: 'Aterizăm pe vârfuri, apoi pe toată talpa, și îndoim genunchii.' } },
  { c: 'B', poza: 'arata', t: 'Ne protejează și echipamentul: pantofi de sport cu talpă moale, bine legați, și haine comode. Scoatem inelele, ceasurile și lănțișoarele, iar părul lung îl prindem. Pe terenul de joc nu lăsăm sticle sau genți.', s: { obiecte: cu(SOCURI, ['pant', 'inel'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu inelele și ceasurile înainte de oră?', var: ['le scoatem', 'le purtăm în joc', 'le dăm colegilor să le țină pe teren'], corect: 'le scoatem', bine: 'Corect! Așa nu ne zgâriem și nu ne lovim.', rau: 'Bijuteriile și ceasurile le scoatem înainte de joc, ca să nu ne lovim.' } },

  // Respirăm și ne ajutăm
  { c: 'B', poza: 'arata', t: 'După un sprint facem respirația de refacere: inspirăm adânc pe nas și expirăm lung, pe gură, de câteva ori. Mergem ușor, nu ne oprim brusc. Inima și respirația se liniștesc.', s: { obiecte: cu(AJUTOR, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum facem respirația de refacere?', var: ['inspir pe nas, expir lung pe gură', 'țin aerul cât pot', 'respir scurt și repede'], corect: 'inspir pe nas, expir lung pe gură', bine: 'Corect! Încet și adânc.', rau: 'La respirația de refacere inspirăm adânc pe nas și expirăm lung, pe gură.' } },
  { c: 'B', poza: 'arata', t: 'La exerciții ne ajutăm unii pe alții. Colegul ne poate ține de mână la un exercițiu de echilibru sau ne asigură la o săritură. Dacă cineva cade sau spune că îl doare, ne oprim și anunțăm imediat profesorul.', s: { obiecte: cu(AJUTOR, ['par', 'prof'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg a căzut și spune că îl doare piciorul. Ce faci?', var: ['mă opresc și anunț profesorul', 'continui jocul', 'îl trag repede în picioare'], corect: 'mă opresc și anunț profesorul', bine: 'Bravo! Profesorul știe ce trebuie făcut.', rau: 'Ne oprim și anunțăm imediat profesorul. Nu îl ridicăm noi cu forța.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ai grijă de tine și de colegi la minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Hidratare și siguranță', randuri: ['Apă înainte, în pauze și după oră, din sticla mea', 'Încălzire: alergare, rotiri, pase, starturi', 'Aterizăm pe vârfuri, cu genunchii îndoiți', 'Fără bijuterii; pantofi sport bine legați', 'Respir adânc; dacă cineva se lovește, anunț profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bem apă puțin și des, din sticla noastră. Ne încălzim înainte de joc. Aterizăm pe vârfuri, cu genunchii îndoiți. Scoatem bijuteriile. Respirăm adânc după efort și anunțăm profesorul dacă cineva se lovește.' });
  return [
    e('Prin transpirație pierdem apă și...', null, 'săruri minerale', ['nisip', 'aer rece']),
    e('Încălzirea se face...', null, 'înainte de joc', ['după ce pleacă toți', 'doar în vacanță']),
    e('💍 Inelele și ceasurile le...', 'Ce facem cu inelele și ceasurile la ora de sport?', 'scoatem', ['purtăm', 'aruncăm la poartă']),
    e('Când ne dezechilibrăm, nu ne sprijinim pe...', null, 'o mână întinsă', ['umăr, rostogolindu-ne', 'genunchii îndoiți']),
    e('La respirația de refacere expirăm...', null, 'lung, pe gură', ['scurt, de zece ori', 'deloc']),
    e('Băuturile energizante pentru copii sunt...', null, 'nepotrivite', ['obligatorii', 'cea mai bună apă']),
  ];
}
