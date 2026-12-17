// Dezvoltare personală, clasa I: Emoțiile se văd și se aud – fața, corpul, vocea; ce facem cu ele. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-emotiile-se-vad', titlu: 'Detectivii emoțiilor: fața, corpul și vocea', icon: '🕵️', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-emotiile-se-vad'] };
export const CAPITOLE = ['Pornim', 'Fața', 'Corpul', 'Vocea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știi deja numele emoțiilor: bucurie, tristețe, frică și furie. Azi învățăm să le vedem și să le auzim.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică să le vedem? Emoțiile sunt înăuntru, în inimă.' },
  { c: 'B', poza: 'bucuros', t: 'Le simțim înăuntru, dar ele se arată și în afară: pe față, în corp și în voce. Hai să fim detectivi de emoții!', s: { obiecte: rand([['fata', '🙂', 'fața'], ['corp', '🧍', 'corpul'], ['voce', '🗣️', 'vocea']], 160, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uită-te la gură, la ochi și la sprâncene. La bucurie, gura zâmbește. La tristețe, colțurile gurii coboară. La surpriză, ochii și gura se fac rotunde.', s: { obiecte: rand([['bucurie', '😊', 'bucurie'], ['tristete', '😢', 'tristețe'], ['surpriza', '😮', 'surpriză']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'La furie, sprâncenele se încruntă și dinții se strâng. La frică, ochii se fac mari, mari.', s: { obiecte: rand([['furie', '😠', 'furie'], ['frica', '😨', 'frică']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Sprâncenele încruntate arată de obicei...', var: ['furie', 'bucurie', 'surpriză'], corect: 'furie', bine: 'Bravo! Sprâncenele încruntate arată furie.', rau: 'Când ne supărăm tare, sprâncenele se încruntă. Asta e furia.' }, s: { obiecte: [{ k: 'furie', e: '😠', x: 312, y: 150, m: 140 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și corpul vorbește. Când ne bucurăm, sărim și batem din palme. Când ne e greu pe suflet, umerii coboară și capul se apleacă.', s: { obiecte: rand([['sar', '🙌', 'bucurie'], ['umeri', '😔', 'tristețe']], 160, { m: 120 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu, când mă supăr, strâng pumnii și bat din picior.', s: { obiecte: [{ k: 'pumn', e: '✊', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Așa arată furia în corp. Când o observi, te poți opri, poți respira adânc de trei ori și poți spune în cuvinte ce te supără.', s: { obiecte: coloanaCuv([['p1', '1. mă opresc'], ['p2', '2. respir adânc de 3 ori'], ['p3', '3. spun în cuvinte']], 130, {}, 75) } },
  { c: 'B', q: { text: 'Un copil tremură și se ascunde după mama lui. Ce simte probabil?', var: ['frică', 'bucurie', 'plictiseală'], corect: 'frică', bine: 'Corect! Tremuratul și ascunsul arată frică.', rau: 'Când ne e frică, tremurăm și ne ascundem lângă cineva drag.' }, s: { obiecte: [{ k: 'frica', e: '😨', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ascultă și vocea. Vocea veselă e sprințară. Vocea tristă e înceată. Vocea speriată tremură, iar vocea furioasă e tare și răstită.', s: { obiecte: rand([['v1', '😊', 'sprințară'], ['v2', '😢', 'înceată'], ['v3', '😨', 'tremurată'], ['v4', '😠', 'tare']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ana vorbește încet, cu ochii în pământ. Ce emoție arată?', var: ['tristețe', 'bucurie', 'surpriză'], corect: 'tristețe', bine: 'Bravo! Vocea înceată și privirea în jos arată tristețe.', rau: 'Vocea înceată și ochii în pământ arată de obicei tristețe.' } },
  { c: 'B', poza: 'arata', t: 'Toate emoțiile sunt în regulă. Ce facem cu ele, alegem noi. Dacă ceva te supără mult, vorbești cu un adult de încredere: un părinte sau doamna învățătoare.', s: { obiecte: rand([['parinte', '👨‍👩‍👧', 'părinte'], ['inv', '🧑‍🏫', 'învățătoare']], 160, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă văd că un coleg are fața tristă, îl pot întreba ce s-a întâmplat.' },
  { c: 'B', q: { text: 'Colegul are umerii lăsați și nu vorbește cu nimeni. Ce poți face?', var: ['îl întreb ce are', 'râd de el', 'îl ignor'], corect: 'îl întreb ce are', bine: 'Ce frumos! Un detectiv al emoțiilor îi ajută pe ceilalți.', rau: 'Când vedem pe cineva trist, îl întrebăm cu blândețe ce are.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unde se văd emoțiile. Toate sunt în regulă, iar noi alegem ce facem cu ele.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile se văd', randuri: ['🙂 Pe față: gura, ochii, sprâncenele', '🧍 În corp: umerii, mâinile, picioarele', '🗣️ În voce: tare, încet, tremurat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emoțiile se văd pe față, în corp și se aud în voce. Toate sunt în regulă; alegem ce facem cu ele.' });
  return [
    e('😮 Ce emoție arată chipul?', 'Ce emoție arată chipul cu ochii și gura rotunde?', 'surpriză', ['tristețe', 'furie']),
    e('Pumnii strânși și piciorul care bate arată...', null, 'furie', ['bucurie', 'somn']),
    e('🙌 Un copil sare și bate din palme. Ce simte?', 'Un copil sare și bate din palme. Ce simte?', 'bucurie', ['frică', 'tristețe']),
    e('O voce care tremură arată de obicei...', null, 'frică', ['bucurie', 'furie']),
    e('Când mă supăr tare, întâi...', null, 'respir adânc', ['lovesc', 'arunc lucruri']),
    e('Ceva mă supără mult. Vorbesc cu...', null, 'un adult de încredere', ['nimeni', 'un străin']),
  ];
}
