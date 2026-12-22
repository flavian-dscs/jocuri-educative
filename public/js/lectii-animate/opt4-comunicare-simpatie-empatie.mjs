// Opțional „Comunicare relațională”, clasa a IV-a: Înțelegerea emoțiilor celuilalt –
// diferențierea simpatie (îmi pare rău pentru tine) / empatie (te înțeleg, mă pun în locul tău) /
// compasiune (te înțeleg și te ajut). Profesor: Inimi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-simpatie-empatie', titlu: 'Simpatie, empatie, compasiune', icon: '🫂', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-simpatie-empatie-compasiune'] };
export const CAPITOLE = ['Pornim', 'Simpatia', 'Empatia', 'Compasiunea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const IOANA = [{ k: 'io', e: '😢', l: 'Ioana', x: 200, y: 140, m: 110 }, { k: 'mac', e: '🏰', l: 'macheta stricată', x: 424, y: 140, m: 100 }];
const TREI = rand([['sim', '💭', 'simpatie'], ['emp', '👟', 'empatie'], ['com', '🤲', 'compasiune']], 120, { m: 90 });
const FRAZE = [
  ...TREI,
  et('f1', 'Îmi pare rău pentru tine.', 156, 260, '#e5e7eb', 17),
  et('f2', 'Înțeleg cât de greu îți e.', 312, 310, '#bfdbfe', 17),
  et('f3', 'Hai s-o reparăm împreună!', 468, 260, '#bbf7d0', 17),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre trei cuvinte care seamănă, dar nu înseamnă același lucru: simpatie, empatie și compasiune.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Le-am auzit pe toate, dar le încurc mereu.' },
  { c: 'B', poza: 'arata', t: 'Hai să vedem. Ioana a lucrat două săptămâni la o machetă. Azi, chiar înainte de expoziție, macheta a căzut și s-a stricat. Ioana plânge.', s: { obiecte: IOANA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Simpatia înseamnă să simt ceva pentru celălalt, privind din afară. Spun: Of, îmi pare rău pentru tine. Îmi pare rău sincer, dar rămân la distanță.', s: { obiecte: cu(FRAZE, ['sim', 'f1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În vorbirea de zi cu zi, simpatie mai înseamnă și că cineva ne e drag: Colegul nou mi-e simpatic. Azi folosim primul înțeles: să-mi pară rău pentru cineva.' },
  { c: 'B', q: { text: 'Care propoziție arată simpatie?', var: ['Îmi pare rău pentru tine.', 'Înțeleg cât de greu îți e.', 'Hai s-o reparăm împreună!'], corect: 'Îmi pare rău pentru tine.', bine: 'Corect! Simpatia spune: îmi pare rău pentru tine.', rau: 'Înțeleg cât de greu îți e arată empatie, iar Hai s-o reparăm arată compasiune. Simpatia spune: îmi pare rău pentru tine.' }, s: { obiecte: FRAZE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Empatia înseamnă să simt împreună cu celălalt. Mă pun în locul lui și încerc să înțeleg ce simte. Ca și cum aș purta, pentru o clipă, pantofii lui.', s: { obiecte: cu(TREI, 'emp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel empatic spune: Înțeleg cât de greu îți e. Ai muncit mult la ea. Apoi ascultă, fără să grăbească emoția celuilalt.', s: { obiecte: cu(FRAZE, ['emp', 'f2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă eu nu m-aș fi supărat pentru o machetă?' },
  { c: 'B', poza: 'arata', t: 'Empatia nu înseamnă să simți exact la fel. Înseamnă să înțelegi că pentru celălalt e important. Fiecare simte în felul lui.' },
  { c: 'B', q: { text: 'Ce înseamnă empatia?', var: ['mă pun în locul celuilalt și îl înțeleg', 'îl privesc de departe', 'râd de el'], corect: 'mă pun în locul celuilalt și îl înțeleg', bine: 'Bravo! Empatia înseamnă să simți împreună cu celălalt.', rau: 'A privi de departe e simpatie, iar a râde rănește. Empatia înseamnă să mă pun în locul celuilalt.' }, s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Empatia are nevoie de ascultare și de ochi atenți. Privește fața, vocea și corpul celuilalt. Ele spun ce simte, chiar și când cuvintele tac.', s: { obiecte: rand([['fa', '🙂', 'fața'], ['vo', '🗣️', 'vocea'], ['co', '🧍', 'corpul']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un coleg stă singur la pauză, cu capul plecat. Ce îți spune corpul lui?', var: ['probabil că e trist sau îngrijorat', 'că e foarte vesel', 'nimic'], corect: 'probabil că e trist sau îngrijorat', bine: 'Perfect! Ai citit semnele corpului. Poți să-l întrebi cum se simte.', rau: 'Capul plecat și singurătatea arată, de obicei, tristețe sau îngrijorare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Compasiunea merge un pas mai departe. Înțeleg ce simte celălalt și vreau să-l ajut să-i fie mai bine. Compasiunea se vede în fapte.', s: { obiecte: cu(TREI, 'com', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel cu compasiune spune: Vrei să încercăm s-o reparăm împreună în pauză? Sau doar stă lângă Ioana, ca să nu fie singură.', s: { obiecte: cu(FRAZE, ['com', 'f3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție arată compasiune?', var: ['Vrei să te ajut s-o reparăm?', 'Îmi pare rău.', 'Nu-i nimic, e doar o machetă.'], corect: 'Vrei să te ajut s-o reparăm?', bine: 'Minunat! Compasiunea înseamnă înțelegere și ajutor.', rau: 'Îmi pare rău e simpatie, iar Nu-i nimic micșorează emoția. Compasiunea oferă ajutor.' }, s: { obiecte: FRAZE } },
  { c: 'B', poza: 'arata', t: 'Atenție la frazele care micșorează emoția, ca Nu-i nimic! sau Nu mai plânge! Ele vor să consoleze, dar celălalt simte că nu e înțeles.', s: { obiecte: [et('n1', '🚫 Nu-i nimic!', 200, 140, '#fecdd3', 26), et('n2', '🚫 Nu mai plânge!', 424, 140, '#fecdd3', 26), et('d1', '✅ Te ascult. Ce simți?', 312, 260, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci simpatia privește, empatia înțelege, iar compasiunea ajută.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și ai grijă și de tine. Poți ajuta pe cineva fără să iei toată tristețea lui asupra ta. Dacă problema e prea mare, cheamă un adult.', s: { obiecte: FRAZE } },
  { c: 'B', q: { text: 'Prietenul tău e supărat că nu a fost ales în echipă. Ce răspuns arată empatie?', var: ['Înțeleg, cred că te-a durut. Vrei să vorbim?', 'Nu-i nimic, treci peste.', 'Ți-am spus eu că nu te alege nimeni.'], corect: 'Înțeleg, cred că te-a durut. Vrei să vorbim?', bine: 'Bravo! Te-ai pus în locul lui și i-ai oferit ascultare.', rau: 'Nu-i nimic micșorează emoția, iar a treia frază rănește. Empatia spune: Înțeleg, cred că te-a durut.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: săptămâna aceasta, fii {atent} la cei din jur. Când vezi pe cineva supărat, încearcă trei pași: observ, întreb ce simte, ofer ajutor. Apoi scrie ce ai făcut.', s: { obiecte: rand([['a1', '👀', 'observ'], ['a2', '💬', 'întreb'], ['a3', '🤲', 'ajut']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu o ajut pe sora mea la teme când se încurcă. Data viitoare, întâi o întreb ce simte!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte diferența dintre cele trei cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Simpatie, empatie, compasiune', randuri: ['💭 Simpatia: îmi pare rău pentru tine', '👟 Empatia: mă pun în locul tău și te înțeleg', '🤲 Compasiunea: te înțeleg și te ajut', '🙊 Nu spun: Nu-i nimic! Ascult și întreb'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Simpatia: îmi pare rău pentru tine. Empatia: mă pun în locul tău. Compasiunea: te înțeleg și te ajut.' });
  return [
    e('Îmi pare rău pentru tine. Aceasta este...', 'simpatie', ['empatie', 'compasiune']),
    e('Mă pun în locul tău și te înțeleg. Aceasta este...', 'empatie', ['simpatie', 'indiferență']),
    e('Te înțeleg și te ajut. Aceasta este...', 'compasiune', ['simpatie', 'invidie']),
    e('A purta pantofii celuilalt înseamnă...', 'a te pune în locul lui', ['a-i lua pantofii', 'a merge repede']),
    e('Compasiunea se vede în...', 'fapte', ['bârfe', 'tăcere']),
    e('Ce frază micșorează emoția celuilalt?', 'Nu-i nimic!', ['Te ascult.', 'Ce simți?']),
    e('Empatia are nevoie de...', 'ascultare', ['grabă', 'glume']),
    e('Pe lângă cuvinte, ce ne arată ce simte cineva?', 'fața, vocea și corpul', ['hainele', 'ghiozdanul']),
    e('Problema prietenului e prea mare pentru mine. Ce fac?', 'chem un adult', ['nu fac nimic', 'râd']),
  ];
}
