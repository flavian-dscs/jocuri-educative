// Educație pentru sănătate (opțional), clasa a III-a: Pot și vreau! (recompense și satisfacție; calități ale copiilor – activități de tip „Pot și vreau!”). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-pot-si-vreau', titlu: 'Pot și vreau! Calitățile mele, recompense și satisfacție', icon: '🌟', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-pot-si-vreau'] };
export const CAPITOLE = ['Pornim', 'Calitățile mele', 'Recompense', 'Satisfacția', 'Pot și vreau!', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CALITATI = [
  et('c1', '💪 harnic', 120, 80, '#fde68a', 24), et('c2', '🦁 curajos', 312, 80, '#bbf7d0', 24), et('c3', '🤝 prietenos', 504, 80, '#bfdbfe', 24),
  et('c4', '🎨 creativ', 120, 170, '#e9d5ff', 24), et('c5', '⏳ răbdător', 312, 170, '#fecdd3', 24), et('c6', '🔎 curios', 504, 170, '#fde68a', 24),
  et('c7', '🧹 ordonat', 120, 260, '#bbf7d0', 24), et('c8', '💬 cinstit', 312, 260, '#bfdbfe', 24), et('c9', '😄 vesel', 504, 260, '#e9d5ff', 24),
];
const RECOMPENSE = [
  et('rt', 'recompense din afară', 170, 60, '#fde68a', 22),
  { k: 'r1', e: '🏅', l: 'o diplomă', x: 110, y: 160, m: 70 },
  { k: 'r2', e: '👏', l: 'o laudă', x: 230, y: 160, m: 70 },
  et('st', 'satisfacția, din mine', 454, 60, '#bbf7d0', 22),
  { k: 's1', e: '😊', l: 'bucuria reușitei', x: 454, y: 160, m: 90 },
];
const PASI_SCOP = coloanaCuv([['p1', '🎯 aleg un scop mic: Pot și vreau să...'], ['p2', '🪜 îl împart în pași mici'], ['p3', '🔁 exersez puțin în fiecare zi'], ['p4', '🎉 mă bucur de fiecare pas']], 70, { m: 22, bg: '#bfdbfe' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi descoperim ce lucruri frumoase sunt în tine și cum te bucuri când reușești ceva. Lecția noastră se numește: Pot și vreau!' },
  { c: 'C', poza: 'gandeste', t: 'Eu nu știu dacă am ceva special. Alții desenează mai frumos sau aleargă mai repede.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare copil are calități. O calitate este ceva bun din felul tău de a fi. Poți fi harnic, curajos, prietenos, creativ, răbdător sau curios.', s: { obiecte: CALITATI } },
  { c: 'B', poza: 'arata', t: 'Unele calități se văd ușor, de exemplu când cineva cântă frumos. Altele se văd în fapte mici: când ajuți un coleg, când spui adevărul, când nu renunți la o problemă grea.', s: { obiecte: cu(CALITATI, ['c3', 'c5', 'c8'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie să fii cel mai bun la toate. Fiecare are calitățile lui. Iar o clasă e frumoasă tocmai pentru că suntem diferiți și ne completăm.', s: { obiecte: [{ k: 'p', e: '🧩', x: 312, y: 140, m: 130 }, et('d', 'diferiți, dar împreună', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Andrei își ajută colegul să înțeleagă o problemă. Ce calitate arată?', var: ['este prietenos și săritor', 'este leneș', 'este neatent'], corect: 'este prietenos și săritor', bine: 'Corect! Calitățile se văd în fapte.', rau: 'Când ajutăm pe cineva, arătăm că suntem prietenoși și săritori.' }, s: { obiecte: CALITATI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când facem un lucru bun, uneori primim o recompensă: o laudă, o diplomă, o steluță în caiet sau un mic premiu. E plăcut să fim apreciați!', s: { obiecte: cu(RECOMPENSE, ['rt', 'r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dar există și o recompensă care vine din tine. Se numește satisfacție. Este bucuria pe care o simți când ai reușit ceva prin munca ta.', s: { obiecte: cu(RECOMPENSE, ['st', 's1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este satisfacția?', var: ['bucuria pe care o simți când reușești prin munca ta', 'o diplomă de la școală', 'o bomboană primită'], corect: 'bucuria pe care o simți când reușești prin munca ta', bine: 'Bravo! Satisfacția vine din interiorul tău.', rau: 'Diploma și bomboana sunt recompense din afară. Satisfacția este bucuria din tine, când reușești prin munca ta.' }, s: { obiecte: RECOMPENSE } },
  { c: 'B', poza: 'arata', t: 'Recompensele sunt plăcute, dar nu facem lucruri bune doar pentru ele. Un copil harnic își face temele și atunci când nu primește nicio steluță.', s: { obiecte: [{ k: 'c', e: '📒', x: 312, y: 150, m: 140 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Săptămâna trecută am învățat să merg pe bicicletă fără roți ajutătoare. Nimeni nu mi-a dat vreun premiu, dar m-am bucurat foarte mult!' },
  { c: 'B', poza: 'arata', t: 'Exact asta e satisfacția! Premiile se termină repede, dar bucuria că ai reușit singur rămâne cu tine. Și îți dă putere pentru următoarea provocare.', s: { obiecte: [{ k: 'b', e: '🚲', x: 312, y: 140, m: 140 }, et('am', 'am reușit singur!', 312, 290, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'Greșelile fac parte din drum. Nimeni nu a mers pe bicicletă din prima. Fiecare încercare te învață ceva. Când nu renunți, devii mai puternic.', s: { obiecte: rand([['i1', '🙁', 'încerc'], ['i2', '🤔', 'învăț'], ['i3', '😊', 'reușesc']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ai greșit la un exercițiu. Ce e bine să-ți spui?', var: ['Mai încerc, învăț din greșeală.', 'Nu sunt bun de nimic.', 'Nu mai încerc niciodată.'], corect: 'Mai încerc, învăț din greșeală.', bine: 'Perfect! Așa vorbește un copil care spune Pot și vreau.', rau: 'O greșeală nu spune că nu ești bun. Ne spune doar ce mai avem de exersat. Mai încercăm!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, partea cea mai frumoasă: Pot și vreau! Pot înseamnă că am puterea să încerc. Vreau înseamnă că îmi doresc din tot sufletul.', s: { obiecte: [et('pot', '💪 POT', 200, 150, '#fde68a', 40), et('vr', '❤️ VREAU', 430, 150, '#fecdd3', 40)] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum fac să reușesc ce îmi doresc?' },
  { c: 'B', poza: 'arata', t: 'Alege un scop mic, pe care îl poți atinge. Îl împarți în pași mici. Exersezi puțin în fiecare zi. Și te bucuri de fiecare pas făcut.', s: { obiecte: PASI_SCOP } },
  { c: 'B', q: { text: 'Vrei să citești mai repede. Care plan e bun?', var: ['citesc câteva pagini în fiecare zi', 'citesc o carte întreagă într-o seară, o singură dată', 'aștept să știu singur, fără să exersez'], corect: 'citesc câteva pagini în fiecare zi', bine: 'Corect! Pașii mici, făcuți zilnic, duc departe.', rau: 'Un scop se atinge cu pași mici, făcuți în fiecare zi. Câteva pagini pe zi sunt un plan bun.' }, s: { obiecte: PASI_SCOP } },
  { c: 'B', poza: 'arata', t: 'Ne bucurăm și de reușitele colegilor. Când îi spui unui coleg ce calitate vezi la el, îi dai și lui putere. Și ție îți va fi mai bine.', s: { obiecte: [{ k: 'i', e: '🫂', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Colegul tău a reușit un desen frumos. Ce faci?', var: ['îl felicit și îi spun ce îmi place', 'îi spun că al meu e mai bun', 'nu-l bag în seamă'], corect: 'îl felicit și îi spun ce îmi place', bine: 'Perfect! Bucuria împărțită crește.', rau: 'Când ne lăudăm noi sau îl ignorăm, colegul se întristează. Îl felicităm și îi spunem ce ne place.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: pe o foaie, desenează o stea mare. În colțurile ei, scrie calitățile tale. În mijloc, scrie: Pot și vreau să... și completează cu un scop mic pentru săptămâna aceasta. Pune foaia la vedere.', s: { obiecte: [{ k: 'st', e: '⭐', x: 312, y: 130, m: 150 }, et('pv', 'Pot și vreau să ...', 312, 290, '#fde68a', 28)] } },
  { c: 'C', poza: 'bucuros', t: 'Am scris pe steaua mea: curios, prietenos și harnic. Iar în mijloc: Pot și vreau să învăț să înot!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: ai calități, iar bucuria reușitei e cea mai frumoasă recompensă!', s: { obiecte: [], card: { titlu: '⭐ Pot și vreau!', randuri: ['Fiecare copil are calități', 'Satisfacția: bucuria reușitei prin munca mea', 'Greșelile mă învață, nu renunț', 'Scop mic, pași mici, în fiecare zi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Fiecare are calități. Satisfacția este bucuria reușitei, iar scopurile mari se ating cu pași mici.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('O calitate este...', 'ceva bun din felul meu de a fi', ['o notă', 'un obiect scump']),
    e('Fiecare copil...', 'are calitățile lui', ['nu are nicio calitate', 'are aceleași calități ca toți']),
    e('🏅 O diplomă este o recompensă...', 'din afară', ['din interior', 'pentru pedeapsă']),
    e('😊 Satisfacția este...', 'bucuria reușitei prin munca mea', ['un premiu în bani', 'o laudă de la alții']),
    e('Spui mereu adevărul. Ce calitate ai?', 'cinstit', ['leneș', 'grăbit']),
    e('După o greșeală...', 'încerc din nou', ['renunț', 'mă cert singur']),
    e('Un scop mare îl atingem...', 'cu pași mici, în fiecare zi', ['dintr-o dată', 'fără să exersăm']),
    e('POT înseamnă...', 'am puterea să încerc', ['nu vreau', 'știu deja totul']),
    e('VREAU înseamnă...', 'îmi doresc din suflet', ['mă obligă cineva', 'nu-mi pasă']),
    e('Când îi spui unui coleg ce calitate are...', 'îi dai putere', ['îl superi', 'nu contează']),
  ];
}
