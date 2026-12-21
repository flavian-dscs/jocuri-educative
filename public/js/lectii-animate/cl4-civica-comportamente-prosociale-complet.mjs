// Educație civică, clasa a IV-a (varianta Completă): Comportamente prosociale – cuvântul (pro = pentru, social = oamenii
// împreună); cele șase comportamente: ajutorarea, sprijinul (și cum se deosebesc), cooperarea (scopul comun, rolurile),
// competiția corectă și fair-play-ul, opusă competiției necinstite (trișatul, batjocura celui care pierde), toleranța
// (alte păreri, obiceiuri, gusturi), voluntariatul (de bunăvoie, fără plată, pentru comunitate; 5 decembrie, Ziua
// Internațională a Voluntarilor); exersăm: potrivim situații; capcane: competiția și cooperarea nu se exclud, ajutorul
// care face în locul altuia, toleranța nu acceptă răul, voluntariatul nu e pentru laude; aplicăm: proiectul hrănitorilor
// pentru păsări. Întâmplare originală: „Ziua sportului”. Varianta De bază: cl4-civica-comportamente-prosociale.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-prosociale-complet', baza: 'cl4-civica-comportamente-prosociale', titlu: 'Comportamente prosociale: ajutorare, cooperare, competiție, toleranță, sprijin, voluntariat', icon: '🙌', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-prosociale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SASE = [
  et('t', 'Comportamente prosociale', 312, 40, '#fde68a', 26),
  ...rand([['a', '🤲', 'ajutorare'], ['s', '📣', 'sprijin'], ['c', '🧩', 'cooperare']], 140, { m: 70 }),
  ...rand([['co', '🏃', 'competiție'], ['to', '🌈', 'toleranță'], ['v', '🌳', 'voluntariat']], 270, { m: 70 }),
];
const CUVANT = [et('p', 'PRO = pentru', 180, 110, '#bbf7d0', 26), et('s', 'SOCIAL = oamenii împreună', 420, 110, '#bfdbfe', 24), et('d', 'Fapte care fac bine altora și grupului.', 312, 230, '#fde68a', 22)];
const AJ_SP = [
  et('a', '🤲 Ajutorare: fac ceva pentru el.', 312, 90, '#dcfce7', 22),
  et('s', '📣 Sprijin: sunt alături de el.', 312, 170, '#dcfce7', 22),
  { k: 'n', w: 'Adesea merg împreună.', m: 20, x: 312, y: 260, c: '#ffffff' },
];
const COOP = [ob('st', '🏃‍♀️', 'ștafeta', 160, 140, 90), et('sc', 'un scop comun', 420, 100, '#bbf7d0', 22), et('ro', 'fiecare are rolul lui', 420, 170, '#bbf7d0', 22), et('aj', 'ne bazăm unii pe alții', 420, 240, '#bbf7d0', 22)];
const COMPET = [
  et('ok', 'Competiție corectă', 160, 50, '#bbf7d0'), et('no', 'Competiție necinstită', 464, 50, '#fecaca'),
  ...coloanaCuv([['k1', 'respect regulile'], ['k2', 'felicit câștigătorul'], ['k3', 'învăț din înfrângere']], 130, { m: 19, bg: '#dcfce7' }, 64, 160),
  ...coloanaCuv([['n1', 'trișez'], ['n2', 'râd de cel care pierde'], ['n3', 'caut scuze și vinovați']], 130, { m: 19, bg: '#fee2e2' }, 64, 464),
];
const TOL = rand([['p', '💬', 'alte păreri'], ['o', '🍲', 'alte obiceiuri'], ['g', '🎨', 'alte gusturi'], ['l', '🗣️', 'altă limbă']], 160, { m: 75 });
const POTRIVIRE = coloanaCuv([
  ['p1', 'Îi explic Corinei cum se face exercițiul.'],
  ['p2', 'Stau lângă Andrei la medic, ca să nu-i fie frică.'],
  ['p3', 'Împărțim rolurile la piesa de teatru a clasei.'],
  ['p4', 'Citesc povești la grădiniță, sâmbăta, de bunăvoie.'],
], 70, { m: 20 }, 75);
const PROIECT = coloanaCuv([['h1', '💡 Ideea: hrănitori pentru păsări.'], ['h2', '🙋 Cerem voie școlii.'], ['h3', '🧩 Împărțim rolurile.'], ['h4', '🪵 Construim cu ajutorul adulților.'], ['h5', '🐦 Îi umplem toată iarna.']], 50, { m: 21, bg: '#fffbea' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre comportamentele prosociale: ce sunt, cum le recunoaștem și cum le deosebim de faptele care doar par bune.', s: { obiecte: [ob('m', '🙌', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul are două părți. Pro înseamnă pentru. Social se referă la oamenii care trăiesc împreună. Comportamentele prosociale sunt deci faptele care fac bine altora și grupului.', s: { obiecte: CUVANT } },
  { c: 'B', poza: 'arata', t: 'Sunt șase: ajutorarea, sprijinul, cooperarea, competiția, toleranța și voluntariatul. Le găsim pe toate într-o singură zi: Ziua sportului de la școala Dariei.', s: { obiecte: SASE } },
  { c: 'C', poza: 'gandeste', t: 'Competiția e pe listă? La o întrecere, fiecare vrea să câștige pentru el. Ce are bun?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim imediat la ea. Întâi, ajutorarea și sprijinul. Înainte de cursa cu obstacole, Luca l-a ajutat pe un băiat din clasa întâi să-și lege șireturile. Asta e ajutorare: faci ceva pentru cineva care nu se descurcă singur.', s: { obiecte: cu(AJ_SP, 'a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La ultimul obstacol, Daria obosise. Colegii de pe margine i-au strigat: Poți, Daria! Mai ai puțin! N-au alergat în locul ei, dar au fost alături. Asta e sprijin. Adesea, ajutorul și sprijinul merg împreună.', s: { obiecte: cu(AJ_SP, 's', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg e trist că a luat o notă mică. Stai lângă el și îi spui că data viitoare va fi mai bine. Ce comportament este?', var: ['sprijin', 'competiție', 'voluntariat'], corect: 'sprijin', bine: 'Corect! Ești alături de el și îl încurajezi.', rau: 'Nu e o întrecere și nici o muncă pentru comunitate. Ești alături de el: asta e sprijinul.' } },
  { c: 'B', poza: 'arata', t: 'Cooperarea înseamnă să lucrăm împreună pentru un scop comun. La ștafetă, scopul e același pentru toți. Fiecare are rolul lui: o bucată de drum. Și fiecare se bazează pe ceilalți.', s: { obiecte: COOP } },
  { c: 'B', poza: 'arata', t: 'Acum, competiția. Ea înseamnă să ne întrecem. Este prosocială când e corectă: respectăm regulile, îl felicităm pe câștigător, învățăm din înfrângere. Competiția corectă ne face să ne străduim și ne face pe toți mai buni.', s: { obiecte: COMPET } },
  { c: 'B', poza: 'arata', t: 'Există și competiție necinstită: trișezi, râzi de cel care pierde, cauți scuze și vinovați. Ea nu e prosocială, pentru că strică grupul. Competiția corectă se numește fair-play, adică joc corect.', s: { obiecte: cu(COMPET, ['n1', 'n2', 'n3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La cursa cu obstacole, cineva ocolește un obstacol ca să ajungă primul. Ce fel de competiție este?', var: ['necinstită', 'corectă', 'cooperare'], corect: 'necinstită', bine: 'Corect. A încălcat regulile, deci n-a câștigat cu adevărat.', rau: 'Cine ocolește obstacolul încalcă regulile. Este competiție necinstită.' } },
  { c: 'B', poza: 'arata', t: 'Toleranța înseamnă să accepți că alții sunt diferiți: au alte păreri, alte obiceiuri, alte gusturi, poate vorbesc altă limbă acasă. A fi tolerant nu înseamnă să gândești la fel, ci să-i lași pe ceilalți să fie ei înșiși.', s: { obiecte: TOL } },
  { c: 'B', poza: 'arata', t: 'Voluntariatul înseamnă să muncești de bunăvoie, fără plată, pentru binele comunității. După Ziua sportului, câțiva elevi și părinți au rămas să strângă curtea și să ude copacii. Voluntarii au chiar o zi a lor în lume: cinci decembrie.', s: { obiecte: [ob('v', '🌳', 'voluntari', 200, 150, 100), et('z', '5 decembrie: Ziua Internațională a Voluntarilor', 312, 290, '#fde68a', 19)] } },
  { c: 'B', q: { text: 'Ce trei lucruri descriu voluntariatul?', var: ['de bunăvoie, fără plată, pentru comunitate', 'obligatoriu, plătit, pentru mine', 'doar pentru adulți, doar vara'], corect: 'de bunăvoie, fără plată, pentru comunitate', bine: 'Bravo! Și copiii pot fi voluntari, împreună cu adulții.', rau: 'Voluntarul nu e obligat și nu e plătit. Muncește de bunăvoie, fără plată, pentru comunitate.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Spune-mi ce comportament prosocial arată fiecare.', s: { obiecte: POTRIVIRE } },
  { c: 'C', poza: 'gandeste', t: 'Prima e ajutorare. A doua e sprijin, pentru că stau lângă el. A treia e cooperare. A patra e voluntariat, pentru că e de bunăvoie.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect, toate patru! Ai observat bine diferența dintre ajutorare și sprijin: la medic nu poți face nimic în locul lui Andrei, dar poți fi alături de el.', s: { obiecte: POTRIVIRE.map((o) => ({ ...o, bg: '#bbf7d0' })) } },
  { c: 'B', q: { text: 'În clasă e un coleg care mănâncă alte feluri de mâncare, după obiceiul familiei lui. Ce e tolerant?', var: ['accept că are alte obiceiuri', 'îi spun că mâncarea lui e ciudată', 'nu mai stau cu el la masă'], corect: 'accept că are alte obiceiuri', bine: 'Corect! Toleranța înseamnă să-i lași pe alții să fie ei înșiși.', rau: 'Să-i judeci mâncarea sau să nu mai stai cu el e lipsă de toleranță. Accepți că are alte obiceiuri.' } },
  { c: 'B', q: { text: 'Ați câștigat meciul. Ce e fair-play?', var: ['dăm mâna cu adversarii', 'râdem de cei care au pierdut', 'le spunem că sunt slabi'], corect: 'dăm mâna cu adversarii', bine: 'Bravo! Și câștigătorul are fair-play: își respectă adversarul.', rau: 'Batjocura strică întrecerea. Fair-play înseamnă să dai mâna cu adversarii, fie că ai câștigat, fie că ai pierdut.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că competiția și cooperarea sunt dușmani. De fapt, o echipă de fotbal cooperează ca să concureze. Fără cooperare între jucători, echipa nu poate concura cu adversarii.', s: { obiecte: [ob('ech', '⚽', 'o echipă', 312, 120, 100), et('x', 'cooperăm între noi · concurăm cu alții', 312, 260, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ajutorul care face în locul altuia. Dacă îi faci tema lui Mihai, el nu învață nimic. Ajutorul adevărat îl ajută să se descurce singur: îi explici, apoi îl lași să încerce.', s: { obiecte: [et('n', 'Îi fac eu tema.', 312, 110, '#fee2e2', 28), et('d', 'Îi explic, apoi încearcă el.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Fratele mic nu știe să-și facă patul. Cum îl ajuți cu adevărat?', var: ['îi arăt și apoi îl las să încerce', 'îl fac eu mereu în locul lui', 'râd că nu știe'], corect: 'îi arăt și apoi îl las să încerce', bine: 'Corect! Așa va ști să-l facă singur.', rau: 'Dacă îl faci mereu tu, el nu învață. Îi arăți și îl lași să încerce.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că toleranța înseamnă să accepți orice. Acceptăm păreri și obiceiuri diferite. Dar nu tolerăm jignirile, îmbrâncelile sau nedreptatea. Acolo spunem: Stop! și chemăm un adult.', s: { obiecte: [et('da', 'Accept: alte păreri, obiceiuri, gusturi.', 312, 110, '#bbf7d0', 22), et('nu', 'Nu accept: jigniri, îmbrânceli, nedreptate.', 312, 220, '#fecaca', 22)] } },
  { c: 'B', q: { text: 'Un coleg îl jignește mereu pe altul. E tolerant să nu spui nimic?', var: ['nu, jignirea nu se tolerează', 'da, fiecare face ce vrea'], corect: 'nu, jignirea nu se tolerează', bine: 'Corect. Toleranța e pentru diferențe, nu pentru rău. Spui Stop! și chemi un adult.', rau: 'Toleranța nu înseamnă să accepți răul. Jignirea nu se tolerează: spui Stop! și chemi un adult.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: voluntariat pentru laude. Dacă ajuți doar ca să apari în poze sau să primești o diplomă, nu mai e de bunăvoie pentru comunitate, ci pentru tine. Voluntarul adevărat ajută și când nu-l vede nimeni.', s: { obiecte: [ob('f', '📸', 'ajut ca să apar în poză?', 312, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă primesc o diplomă după ce am fost voluntar, e rău?' },
  { c: 'B', poza: 'arata', t: 'Nu e rău deloc! O diplomă e un mulțumesc frumos. Contează doar de ce ai ajutat: pentru oameni și pentru comunitate, nu pentru diplomă.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, un proiect de voluntariat pentru clasa ta: hrănitori pentru păsări, iarna. Iată pașii.', s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Uite câte comportamente prosociale sunt într-un singur proiect. Cooperare, când vă împărțiți rolurile. Ajutorare, când îi arătați unui coleg cum se prinde sfoara. Voluntariat, pentru că lucrați de bunăvoie. Și sprijin, când cineva obosește și îl încurajați.', s: { obiecte: cu(PROIECT, 'h3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă două echipe fac hrănitori, putem face și o competiție corectă: care e mai frumos!' },
  { c: 'B', q: { text: 'Ce rol nu e potrivit pentru copii în proiect?', var: ['să taie lemnul cu fierăstrăul', 'să deseneze modelul', 'să umple hrănitorii cu semințe'], corect: 'să taie lemnul cu fierăstrăul', bine: 'Corect! Uneltele tăioase le folosesc adulții. Copiii desenează, vopsesc și umplu hrănitorii.', rau: 'Desenul și semințele sunt pentru copii. Fierăstrăul e periculos: lemnul îl taie adulții.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele șase comportamente prosociale.', s: { obiecte: [], card: { titlu: '⭐ Comportamente prosociale', randuri: ['Ajutorare: fac ceva pentru el. Sprijin: sunt alături de el.', 'Cooperare: lucrăm împreună, fiecare cu rolul lui.', 'Competiție corectă (fair-play): reguli, respect, felicitări.', 'Toleranță: accept diferențele, dar nu accept răul.', 'Voluntariat: de bunăvoie, fără plată, pentru comunitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comportamentele prosociale sunt faptele prin care facem bine altora și grupului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Comportamentele prosociale sunt fapte care:', null, 'fac bine altora', ['fac rău altora', 'nu privesc pe nimeni']),
    b('Lucrați în echipă la un afiș. Aceasta este:', null, 'cooperare', ['voluntariat', 'competiție']),
    b('Fair-play înseamnă:', null, 'joc corect', ['joc rapid', 'joc fără reguli']),
    // mediu
    e('Ce înseamnă pro în cuvântul prosocial?', null, 'pentru', ['împotriva', 'fără'], 'Pro înseamnă pentru: fapte pentru ceilalți.'),
    e('Stai lângă un prieten speriat la dentist. Aceasta este:', null, 'sprijin', ['competiție', 'cooperare'], 'Sprijinul: ești alături de el.'),
    e('Care este o faptă de competiție necinstită?', null, 'trișez ca să câștig', ['felicit câștigătorul', 'mă antrenez mai mult'], 'Competiția corectă respectă regulile.'),
    // de gândire
    e('Toleranța înseamnă să accepți și jignirile?', null, 'nu, doar diferențele', ['da, orice'], 'Accepți păreri și obiceiuri diferite, dar nu răul.'),
    e('Cum îl ajuți cu adevărat pe un coleg la temă?', null, 'îi explic și îl las să încerce', ['i-o fac eu', 'i-o dau s-o copieze'], 'Ajutorul adevărat îl învață să se descurce singur.'),
  ];
}
