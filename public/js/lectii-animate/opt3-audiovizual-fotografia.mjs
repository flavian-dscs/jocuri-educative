// Opțional „Educație audiovizuală”, clasa a III-a: Fotografia ca mijloc de cunoaștere și de păstrare a istoriei
// familiei și a comunității; colajul din fotografii de familie. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-fotografia', titlu: 'Fotografia: amintirile familiei și ale comunității', icon: '📷', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-fotografia'] };
export const CAPITOLE = ['Pornim', 'Ce este fotografia', 'Albumul familiei', 'Istoria comunității', 'Colajul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const INTREBARI = coloanaCuv([['cine', '👤 Cine apare?'], ['unde', '📍 Unde s-a întâmplat?'], ['cand', '📅 Când?'], ['ce', '🎉 Ce se întâmplă?']], 70, { m: 26, bg: '#bfdbfe' }, 72);
const IERI_AZI = [{ k: 'ieri', e: '🏘️', l: 'ieri', x: 170, y: 150, m: 110 }, { k: 'sag', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'azi', e: '🏙️', l: 'azi', x: 454, y: 150, m: 110 }];
const PASI_COLAJ = coloanaCuv([['c1', '1. Aleg cu un adult copii ale pozelor'], ['c2', '2. Le așez de la veche la nouă'], ['c3', '3. Le lipesc pe o foaie mare'], ['c4', '4. Scriu: cine, unde, când']], 70, { m: 22, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Azi răsfoim împreună o carte foarte specială: albumul cu fotografii al familiei.', s: { obiecte: [{ k: 'album', e: '📔', x: 230, y: 150, m: 120 }, { k: 'foto', e: '📷', x: 400, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Bunica are o cutie plină cu fotografii vechi. Unele sunt alb-negru. De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, demult, cele mai multe fotografii se făceau alb-negru. Fotografiile color au devenit obișnuite mai târziu.', s: { obiecte: [et('ab', 'alb-negru', 200, 150, '#e5e7eb', 30), et('col', 'color', 424, 150, '#fde68a', 30)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fotografia este o imagine prinsă cu ajutorul luminii, de un aparat de fotografiat. Chiar numele ei înseamnă scriere cu lumină.', s: { obiecte: [et('f1', 'foto = lumină', 312, 110, '#fde68a', 30), et('f2', 'grafie = scriere', 312, 220, '#bfdbfe', 30)] } },
  { c: 'B', poza: 'arata', t: 'Fotografia prinde o clipă și o păstrează. Momentul trece, dar imaginea rămâne, chiar și peste mulți ani.', s: { obiecte: [{ k: 'clipa', e: '⏱️', x: 200, y: 150, m: 100 }, { k: 'poza', e: '🖼️', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Demult, fotografiile se făceau pe film și apoi se developau pe hârtie. Azi, cele mai multe fotografii sunt digitale: le facem cu telefonul sau cu aparatul și le vedem pe ecran.', s: { obiecte: rand([['film', '🎞️', 'pe film'], ['hartie', '🖼️', 'pe hârtie'], ['tel', '📱', 'digital, azi']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul fotografie?', var: ['scriere cu lumină', 'desen cu creionul', 'cântec vechi'], corect: 'scriere cu lumină', bine: 'Corect! Foto înseamnă lumină, iar grafie înseamnă scriere.', rau: 'Fotografia se face cu ajutorul luminii. Numele ei înseamnă scriere cu lumină.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fotografiile de familie sunt ca o carte de istorie a familiei tale. Ele arată cum arătau bunicii când erau copii, unde au locuit și ce sărbători au avut.', s: { obiecte: rand([['bunici', '👵', 'bunicii'], ['parinti', '👨‍👩‍👧', 'părinții'], ['eu', '🧒', 'eu']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Într-o fotografie, bunicul are o bicicletă foarte veche și o pălărie ciudată!' },
  { c: 'B', poza: 'arata', t: 'Vezi? Fotografia te ajută să cunoști trecutul: hainele, casele și jucăriile de atunci. Îi poți pune întrebări: Cine apare? Unde? Când? Ce se întâmplă?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Pe spatele fotografiilor vechi, oamenii scriau adesea anul și numele celor din poză. Așa, amintirea nu se pierde.', s: { obiecte: [et('spate', '✍️ Vara 1985, la bunici. Ana și Mihai', 312, 150, '#ffffff', 26)] } },
  { c: 'B', q: { text: 'Ce putem afla dintr-o fotografie veche de familie?', var: ['cum arătau bunicii când erau mici', 'ce vom mânca mâine', 'cât de tare cântă cineva'], corect: 'cum arătau bunicii când erau mici', bine: 'Bravo! Fotografia păstrează trecutul familiei.', rau: 'O fotografie veche ne arată trecutul: oamenii, hainele și locurile de atunci.' }, s: { obiecte: INTREBARI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fotografiile păstrează și amintirile comunității: cum arătau școala, piața sau strada principală acum mulți ani.', s: { obiecte: rand([['scoala', '🏫', 'școala'], ['piata', '🧺', 'piața'], ['strada', '🛤️', 'strada']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Muzeele, bibliotecile și arhivele păstrează cu grijă fotografii vechi. Așa putem compara orașul de ieri cu orașul de azi.', s: { obiecte: IERI_AZI } },
  { c: 'C', poza: 'gandeste', t: 'Pe strada mea, unde e acum magazinul, era o fântână. Am văzut-o într-o fotografie veche!' },
  { c: 'B', poza: 'arata', t: 'Exact așa fotografia devine o mărturie. Ne arată cum s-a schimbat locul în care trăim. Ce fotografiem azi va fi istorie pentru copiii de mâine.', s: { obiecte: cu(IERI_AZI, ['ieri', 'azi'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce păstrează muzeele fotografii vechi?', var: ['ca să cunoaștem trecutul', 'ca să le arunce', 'ca să le coloreze'], corect: 'ca să cunoaștem trecutul', bine: 'Perfect! Fotografiile vechi ne arată cum trăiau oamenii demult.', rau: 'Fotografiile vechi sunt mărturii. Muzeele le păstrează ca să cunoaștem trecutul.' }, s: { obiecte: IERI_AZI } },
  { c: 'B', poza: 'arata', t: 'Ai grijă: înainte să fotografiezi pe cineva, îl întrebi dacă vrea. Și nu pui pe internet fotografiile altora fără acordul lor.', s: { obiecte: [et('v1', '🙋 Pot să te fotografiez?', 312, 110, '#bbf7d0', 28), et('v2', '🚫 fără poze pe internet fără acord', 312, 230, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Vrei să-ți fotografiezi colegul. Ce faci întâi?', var: ['îl întreb dacă e de acord', 'îl fotografiez pe ascuns', 'pun poza direct pe internet'], corect: 'îl întreb dacă e de acord', bine: 'Bravo! Întâi cerem voie. Fiecare hotărăște pentru imaginea lui.', rau: 'Fiecare om hotărăște dacă vrea să fie fotografiat. De aceea întâi îl întrebăm.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, activitatea noastră: un colaj din fotografii de familie. Un colaj înseamnă mai multe imagini lipite împreună pe o foaie mare, ca să spună o poveste.', s: { obiecte: [{ k: 'col', e: '🖼️🖼️🖼️', x: 312, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi, alegi câteva fotografii împreună cu un adult. Folosești copii printate sau desene, nu fotografiile vechi, ca să nu le strici.', s: { obiecte: cu(PASI_COLAJ, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi le așezi în ordine, de la cea mai veche la cea mai nouă, și le lipești. Sub fiecare scrii cine apare, unde și când. Colajul tău devine o mică istorie a familiei.', s: { obiecte: cu(PASI_COLAJ, ['c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Îl rog pe bunicul să-mi povestească despre fiecare fotografie!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fotografia este o amintire care ne ajută să cunoaștem trecutul.', s: { obiecte: [], card: { titlu: '⭐ Fotografia', randuri: ['📷 Fotografia prinde o clipă cu ajutorul luminii', '👨‍👩‍👧 Păstrează istoria familiei și a comunității', '❓ Întreb: cine, unde, când?', '🙋 Cer voie înainte să fotografiez pe cineva'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Fotografia prinde o clipă și păstrează amintirile familiei și ale comunității.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cuvântul fotografie înseamnă...', 'scriere cu lumină', ['desen cu creta', 'sunet înregistrat']),
    e('Cu ce facem azi cele mai multe fotografii?', 'cu telefonul sau aparatul', ['cu pensula', 'cu microfonul']),
    e('Fotografiile vechi de familie ne arată...', 'cum trăiau cei dinaintea noastră', ['vremea de mâine', 'ce gândesc pisicile']),
    e('Un colaj înseamnă...', 'mai multe imagini lipite împreună', ['o singură fotografie', 'un cântec'], 'Colajul adună mai multe imagini pe aceeași foaie.'),
    e('Pentru colaj folosim...', 'copii ale fotografiilor', ['fotografiile vechi, tăiate', 'pozele altora, luate fără voie'], 'Fotografiile vechi le păstrăm întregi. Lucrăm cu copii.'),
    e('Cine păstrează fotografii vechi ale orașului?', 'muzeele și arhivele', ['nimeni', 'doar magazinele']),
    e('Înainte să fotografiezi pe cineva...', 'îi ceri voie', ['fugi', 'te ascunzi'], 'Întâi cerem voie. Fiecare hotărăște pentru imaginea lui.'),
    e('Ce întrebări punem unei fotografii vechi?', 'cine, unde, când', ['cât costă, cât cântărește', 'nicio întrebare']),
    e('Fotografiile de azi vor fi pentru copiii de mâine...', 'amintiri și istorie', ['lucruri fără rost', 'jocuri video']),
  ];
}
