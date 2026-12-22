// Educație pentru sănătate (opțional), clasa I: Emoțiile mele – le recunosc și le controlez. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-emotiile', titlu: 'Emoțiile mele: le recunosc și le controlez', icon: '😊', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-emotiile'] };
export const CAPITOLE = ['Pornim', 'Emoțiile', 'Le recunosc', 'Le controlez', 'Regula'];

const FETE = rand([['bucurie', '😄', 'bucurie'], ['tristete', '😢', 'tristețe'], ['frica', '😨', 'frică'], ['furie', '😠', 'furie'], ['surpriza', '😲', 'surpriză']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre emoții: ce simțim și ce putem face cu ce simțim.', s: { obiecte: [{ k: 'inima', e: '💗', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt emoțiile?' },
  { c: 'B', poza: 'arata', t: 'Emoțiile sunt ce simțim în interior când ni se întâmplă ceva. Le simt toți oamenii: copiii, părinții, chiar și învățătorii.', s: { obiecte: FETE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când primești un cadou sau te joci cu prietenii, simți bucurie. Zâmbești și îți vine să sari.', s: { obiecte: cu(FETE, 'bucurie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când pierzi jucăria preferată, poți simți tristețe. Uneori îți vine să plângi, și asta e în regulă.', s: { obiecte: cu(FETE, 'tristete', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când auzi un tunet puternic, poți simți frică. Iar când cineva îți strică desenul, poți simți furie.', s: { obiecte: cu(FETE, ['frica', 'furie'], { lumina: true }) } },
  { c: 'B', q: { text: 'Prietenul tău îți face o surpriză frumoasă de ziua ta. Ce simți?', var: ['bucurie', 'furie', 'frică'], corect: 'bucurie', bine: 'Da! O surpriză frumoasă ne aduce bucurie.', rau: 'O surpriză frumoasă de la un prieten ne aduce, de obicei, bucurie și zâmbete.' }, s: { obiecte: [{ k: 'cadou', e: '🎁', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Emoțiile se văd pe fața noastră. Uită-te la ochi, la sprâncene și la gură.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'Le simțim și în corp. Când ne e frică, inima bate repede. Când simțim furie, strângem pumnii și ne înroșim la față.', s: { obiecte: rand([['inima', '💓', 'inima bate repede'], ['pumn', '✊', 'pumnii strânși']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și e rău să simți furie?' },
  { c: 'B', poza: 'arata', t: 'Nicio emoție nu este rea. Toate emoțiile sunt în regulă. Important este ce facem atunci când le simțim.', s: { obiecte: FETE.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', q: { text: 'Un coleg are pumnii strânși și fața roșie. Ce simte, probabil?', var: ['furie', 'bucurie', 'liniște'], corect: 'furie', bine: 'Corect! Pumnii strânși și fața roșie arată, de obicei, furie.', rau: 'Pumnii strânși și fața roșie ne arată, de obicei, că cineva simte furie.' }, s: { obiecte: cu(FETE, 'furie', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Chiar dacă simțim furie sau frică, nu lovim, nu țipăm la alții și nu stricăm lucruri. Putem să ne liniștim.', s: { obiecte: rand([['lovit', '👊'], ['tipat', '📢'], ['stricat', '💥']], 160, { m: 90, tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Primul pas: te oprești. Ca la semafor, când e roșu.', s: { obiecte: [{ k: 'stop', e: '🛑', x: 312, y: 160, m: 130 }], creta: ['1. Mă opresc.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: respiri adânc și încet. Tragi aer pe nas, ca și cum ai mirosi o floare. Apoi sufli încet pe gură, ca și cum ai sufla într-o lumânare.', s: { obiecte: rand([['floare', '🌷', 'miros floarea'], ['lumanare', '🕯️', 'suflu în lumânare']], 150, { m: 100 }), creta: ['1. Mă opresc.', '2. Respir adânc.'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Activitate: hai să încercăm împreună! Miroși floarea... sufli în lumânare. Încă o dată. Și încă o dată. Simți cum te liniștești?', s: { obiecte: cu(rand([['floare', '🌷', 'miros floarea'], ['lumanare', '🕯️', 'suflu în lumânare']], 150, { m: 100 }), ['floare', 'lumanare'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: spui în cuvinte ce simți. De exemplu: „Mă supără că mi-ai luat creionul. Te rog să mi-l dai înapoi.”', s: { obiecte: [{ k: 'vorbe', e: '🗣️', x: 312, y: 150, m: 120 }], creta: ['1. Mă opresc.', '2. Respir adânc.', '3. Spun ce simt.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Mai poți număra încet până la zece, poți desena ce simți sau poți vorbi cu un adult în care ai încredere.', s: { obiecte: rand([['numar', '🔟', 'număr încet'], ['desen', '🖍️', 'desenez'], ['adult', '🧑‍🏫', 'vorbesc cu un adult']], 150, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Simți furie pe un coleg. Ce faci întâi?', var: ['mă opresc și respir adânc', 'îl lovesc', 'țip la el'], corect: 'mă opresc și respir adânc', bine: 'Bravo! Întâi ne oprim și respirăm. Apoi vorbim.', rau: 'Întâi ne oprim și respirăm adânc. Apoi spunem în cuvinte ce simțim.' }, s: { obiecte: [{ k: 'stop', e: '🛑', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Un prieten este trist. Cum îl poți ajuta?', var: ['îl întreb ce s-a întâmplat și îl ascult', 'râd de el', 'îl las singur'], corect: 'îl întreb ce s-a întâmplat și îl ascult', bine: 'Ce frumos! Când îl ascultăm, prietenul se simte mai bine.', rau: 'Un prieten trist are nevoie să fie ascultat. Îl întrebăm cu blândețe ce s-a întâmplat.' }, s: { obiecte: cu(FETE, 'tristete', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: când simt furie, miros floarea și suflu în lumânare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula emoțiilor!', s: { obiecte: [], card: { titlu: '⭐ Emoțiile mele', randuri: ['Toate emoțiile sunt în regulă', 'Le recunosc pe față și în corp', 'Mă opresc și respir adânc', 'Spun în cuvinte ce simt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Toate emoțiile sunt în regulă. Când sunt puternice, mă opresc, respir adânc și spun în cuvinte ce simt.' });
  return [
    e('😄 Fața aceasta arată...', 'bucurie', ['tristețe', 'frică']),
    e('😢 Fața aceasta arată...', 'tristețe', ['bucurie', 'furie']),
    e('😨 Auzi un tunet puternic. Poți simți...', 'frică', ['bucurie', 'foame']),
    e('Când simți furie, primul pas este...', 'să te oprești', ['să lovești', 'să strici ceva']),
    e('🌷 Respirația cu floarea: tragi aer...', 'pe nas, încet', ['pe gură, repede', 'deloc']),
    e('Sunt emoțiile rele?', 'nu, toate sunt în regulă', ['da, toate', 'doar bucuria e bună']),
    e('Cu cine poți vorbi când ceva te supără?', 'cu un adult în care am încredere', ['cu nimeni', 'cu un străin de pe stradă']),
    e('Cum îi spui colegului că te-a supărat?', '„Mă supără ce ai făcut.”', ['îl împing', 'țip la el']),
  ];
}
