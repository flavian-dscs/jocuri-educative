// Educație civică, clasa a IV-a (varianta Integrală): Comportamente prosociale — ajutorare, sprijin, cooperare,
// competiție, toleranță, voluntariat; toată lecția de la școală, spusă concis. Ce știm deja: valorile morale (altruism,
// solidaritate), faptele prin care le arătăm; cuvântul (pro = pentru, social = oamenii împreună); cele șase
// comportamente. Ajutorarea și sprijinul (și cum se deosebesc), empatia. Cooperarea (scop comun, roluri, reguli) și
// competiția corectă (fair-play), opusă celei necinstite. Toleranța (alte păreri, obiceiuri, gusturi, limbi; 16 noiembrie,
// Ziua Internațională a Toleranței). Voluntariatul (de bunăvoie, fără plată, pentru comunitate; copiii voluntari, cu
// adulții; 5 decembrie, Ziua Internațională a Voluntarilor). Exersăm: potrivim situații; capcane: competiția și cooperarea
// nu se exclud, ajutorul care face în locul altuia, toleranța nu acceptă răul, voluntariatul nu e pentru laude; aplicăm:
// hrănitori pentru păsări. Întâmplare originală: „Ziua sportului”.
// Varianta De bază: cl4-civica-comportamente-prosociale. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-prosociale-integral', baza: 'cl4-civica-comportamente-prosociale', titlu: 'Comportamente prosociale: ajutorare, cooperare, competiție, toleranță, sprijin, voluntariat', icon: '🙌', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-prosociale'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ajutorarea și sprijinul', 'Cooperarea și competiția', 'Toleranța', 'Voluntariatul', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const SPORT = [ob('d', '👧', 'Daria', 130, 150, 90), ob('z', '🏅', 'Ziua sportului', 312, 150, 100), ob('c', '🏃', 'curse și ștafete', 494, 150, 80)];
const CUVANT = [et('p', 'PRO = pentru', 170, 90, '#bbf7d0', 24), et('s', 'SOCIAL = oamenii împreună', 440, 90, '#bfdbfe', 22), et('d', 'PROSOCIAL: fapte care fac bine altora și grupului', 312, 220, '#fde68a', 19)];
const SASE = [
  et('t', 'Comportamente prosociale', 312, 40, '#fde68a', 24),
  ob('a', '🤲', 'ajutorare', 110, 140, 70), ob('s', '📣', 'sprijin', 312, 140, 70), ob('c', '🧩', 'cooperare', 514, 140, 70),
  ob('co', '🏃', 'competiție', 110, 270, 70), ob('to', '🌈', 'toleranță', 312, 270, 70), ob('v', '🌳', 'voluntariat', 514, 270, 70),
];

// Ajutorarea și sprijinul
const AJ_SP = [
  et('a', '🤲 AJUTORARE: fac ceva pentru el.', 312, 80, '#dcfce7', 22),
  et('s', '📣 SPRIJIN: sunt alături de el.', 312, 160, '#dcfce7', 22),
  et('n', 'Adesea merg împreună.', 312, 240, '#fffbea', 20),
];
const EMPATIE = [ob('e1', '🧒', 'eu', 180, 140, 90), ob('e2', '👟', 'în pantofii lui', 312, 140, 70), ob('e3', '👧', 'celălalt', 444, 140, 90), et('e4', 'EMPATIE: mă pun în locul celuilalt', 312, 280, '#fde68a', 22)];

// Cooperarea și competiția
const COOP = [ob('st', '🏃‍♀️', 'ștafeta', 150, 150, 90), et('sc', 'un scop comun', 430, 70, '#bbf7d0', 21), et('ro', 'fiecare are rolul lui', 430, 135, '#bbf7d0', 21), et('as', 'ascultăm părerile tuturor', 430, 200, '#bbf7d0', 21), et('aj', 'ne ajutăm, ne bucurăm împreună', 430, 265, '#bbf7d0', 19)];
const COMPET = [
  et('ok', 'Competiție corectă', 160, 50, '#bbf7d0', 21), et('no', 'Competiție necinstită', 464, 50, '#fecaca', 21),
  et('k1', 'respect regulile', 160, 130, '#dcfce7', 19), et('k2', 'felicit câștigătorul', 160, 195, '#dcfce7', 19), et('k3', 'învăț din înfrângere', 160, 260, '#dcfce7', 19),
  et('n1', 'trișez', 464, 130, '#fee2e2', 19), et('n2', 'râd de cel care pierde', 464, 195, '#fee2e2', 19), et('n3', 'caut scuze și vinovați', 464, 260, '#fee2e2', 19),
  et('fp', 'FAIR-PLAY = joc corect', 312, 325, '#fde68a', 20),
];

// Toleranța
const TOL = [ob('p', '💬', 'alte păreri', 90, 130, 75), ob('o', '🍲', 'alte obiceiuri', 240, 130, 75), ob('g', '🎨', 'alte gusturi', 390, 130, 75), ob('l', '🗣️', 'altă limbă', 540, 130, 75), et('d', 'TOLERANȚA: accept că alții sunt diferiți', 312, 280, '#bbf7d0', 21)];
const ZI_TOL = [ob('z', '🌈', 'toleranța', 200, 140, 100), et('z1', '16 noiembrie:', 440, 110, '#fde68a', 22), et('z2', 'Ziua Internațională a Toleranței', 440, 165, '#fffbea', 17), et('z3', 'să fie ei înșiși', 312, 290, '#bbf7d0', 22)];

// Voluntariatul
const VOL = [ob('v1', '🙋', 'de bunăvoie', 110, 130, 80), ob('v2', '🚫💰', 'fără plată', 312, 130, 80), ob('v3', '🏘️', 'pentru comunitate', 514, 130, 80), et('v4', 'VOLUNTARIAT', 312, 270, '#fde68a', 28)];
const COPII_VOL = [ob('c1', '🌳', 'plantăm copaci', 90, 130, 70), ob('c2', '🗑️', 'strângem hârtii', 240, 130, 70), ob('c3', '📖', 'citim celor mici', 390, 130, 70), ob('c4', '🧸', 'adunăm jucării', 540, 130, 70), et('c5', '5 decembrie: Ziua Internațională a Voluntarilor', 312, 280, '#fde68a', 18)];

// Exersăm, Capcane, Aplicăm
const POTRIVIRE = [
  et('p1', 'Îi explic Corinei cum se face exercițiul.', 312, 70, '#fffbea', 20),
  et('p2', 'Stau lângă Andrei la medic, să nu-i fie frică.', 312, 145, '#fffbea', 19),
  et('p3', 'Împărțim rolurile la piesa de teatru a clasei.', 312, 220, '#fffbea', 19),
  et('p4', 'Citesc povești la grădiniță, sâmbăta, de bunăvoie.', 312, 295, '#fffbea', 18),
];
const POT_REZ = POTRIVIRE.map((o, i) => ({ ...o, bg: '#bbf7d0', w: ['🤲 ajutorare: îi explic exercițiul', '📣 sprijin: stau lângă Andrei', '🧩 cooperare: împărțim rolurile', '🌳 voluntariat: citesc la grădiniță'][i], m: 21 }));
const PROIECT = [
  et('h1', '💡 Ideea: hrănitori pentru păsări.', 312, 50, '#fffbea', 20), et('h2', '🙋 Cerem voie școlii.', 312, 110, '#fffbea', 20),
  et('h3', '🧩 Împărțim rolurile.', 312, 170, '#fffbea', 20), et('h4', '🪵 Construim cu ajutorul adulților.', 312, 230, '#fffbea', 20),
  et('h5', '🐦 Îi umplem toată iarna.', 312, 290, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre comportamentele prosociale: ce sunt, care sunt cele șase și cum le deosebim de faptele care doar par bune.', s: { obiecte: [ob('m', '🙌', 'comportamente prosociale', 312, 160, 140)] } },
  { c: 'B', poza: 'arata', t: 'La școala Dariei a fost Ziua sportului: curse cu obstacole, ștafete, meciuri. Vom vedea că în această singură zi s-au întâmplat toate faptele despre care vorbim azi.', s: { obiecte: SPORT } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Valorile morale, ca altruismul și solidaritatea, ne fac să ne gândim și la ceilalți. Faptele prin care le arătăm se numesc comportamente prosociale. Pro înseamnă pentru, iar social se referă la oamenii care trăiesc împreună.', s: { obiecte: CUVANT } },
  { c: 'B', poza: 'arata', t: 'Sunt șase: ajutorarea, sprijinul, cooperarea, competiția, toleranța și voluntariatul. Le luăm pe rând.', s: { obiecte: SASE } },
  { c: 'B', q: { text: 'Comportamentele prosociale sunt fapte care:', var: ['fac bine altora și grupului', 'fac rău altora', 'nu privesc pe nimeni'], corect: 'fac bine altora și grupului', bine: 'Corect! Pro înseamnă pentru: fapte pentru ceilalți.', rau: 'Pro înseamnă pentru. Comportamentele prosociale fac bine altora și grupului.' }, s: { obiecte: CUVANT } },
  { c: 'C', poza: 'gandeste', t: 'Competiția e pe listă? La o întrecere, fiecare vrea să câștige pentru el. Ce are bun?' },

  // Ajutorarea și sprijinul
  { cap: 2, c: 'B', poza: 'arata', t: 'Ajungem și la ea. Întâi, ajutorarea. Înainte de cursă, Luca l-a ajutat pe un băiat din clasa întâi să-și lege șireturile. Ajutorarea înseamnă să faci ceva pentru cineva care nu se descurcă singur.', s: { obiecte: cu(AJ_SP, 'a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La ultimul obstacol, Daria obosise. Colegii de pe margine i-au strigat: Poți, Daria! Mai ai puțin! N-au alergat în locul ei, dar au fost alături. Asta e sprijinul: îl încurajezi și ești lângă el.', s: { obiecte: cu(AJ_SP, 's', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ajutorul se oferă politicos: Te pot ajuta? Nu-l impunem și nu-l facem de râs pe cel care are nevoie. Iar cine primește ajutor spune mulțumesc.', s: { obiecte: [et('h1', 'Te pot ajuta?', 312, 110, '#bbf7d0', 28), et('h2', 'Mulțumesc!', 312, 210, '#bfdbfe', 28)] } },
  { c: 'B', poza: 'arata', t: 'Ca să știi de ce are nevoie cineva, te pui în locul lui: Cum m-aș simți eu acum? Asta se numește empatie. Din empatie pornesc aproape toate faptele prosociale.', s: { obiecte: EMPATIE } },
  { c: 'B', q: { text: 'Un coleg e trist că a luat o notă mică. Stai lângă el și îi spui că data viitoare va fi mai bine. Ce comportament este?', var: ['sprijin', 'competiție', 'voluntariat'], corect: 'sprijin', bine: 'Corect! Ești alături de el și îl încurajezi.', rau: 'Nu e o întrecere și nici o muncă pentru comunitate. Ești alături de el: asta e sprijinul.' }, s: { obiecte: AJ_SP } },
  { c: 'B', q: { text: 'Ce înseamnă empatia?', var: ['să te pui în locul celuilalt', 'să câștigi o întrecere', 'să muncești fără plată'], corect: 'să te pui în locul celuilalt', bine: 'Bravo! Așa înțelegi ce simte și de ce are nevoie.', rau: 'Empatia nu e o întrecere și nici voluntariat. Înseamnă să te pui în locul celuilalt.' }, s: { obiecte: EMPATIE } },

  // Cooperarea și competiția
  { cap: 3, c: 'B', poza: 'arata', t: 'Cooperarea înseamnă să lucrăm împreună pentru un scop comun. La ștafetă, scopul e același pentru toți. Fiecare are rolul lui, ascultăm părerile tuturor, ne ajutăm și ne bucurăm împreună de rezultat.', s: { obiecte: COOP } },
  { c: 'B', q: { text: 'Lucrați în echipă la un afiș. Ce înseamnă să cooperați?', var: ['ne împărțim sarcinile și ne ajutăm', 'fiecare face ce vrea', 'unul lucrează, ceilalți privesc'], corect: 'ne împărțim sarcinile și ne ajutăm', bine: 'Corect! Fiecare are rolul lui, dar scopul e comun.', rau: 'Dacă fiecare face ce vrea sau doar unul lucrează, nu e cooperare. Ne împărțim sarcinile și ne ajutăm.' }, s: { obiecte: COOP } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg scapă ștafeta și echipa pierde?' },
  { c: 'B', poza: 'arata', t: 'Nu-l certăm. Îl încurajăm și încercăm din nou împreună. Într-o echipă care cooperează, se câștigă împreună și se pierde împreună.', s: { obiecte: cu(COOP, 'aj', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, competiția, despre care ai întrebat. Ea înseamnă să ne întrecem. Este prosocială când e corectă: respectăm regulile, îl felicităm pe câștigător, învățăm din înfrângere. Competiția corectă ne face să ne străduim, iar așa devenim toți mai buni.', s: { obiecte: cu(COMPET, ['k1', 'k2', 'k3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Există și competiție necinstită: trișezi, râzi de cel care pierde, cauți scuze și vinovați. Ea strică grupul, deci nu e prosocială. Competiția corectă se mai numește fair-play, adică joc corect.', s: { obiecte: cu(COMPET, ['n1', 'n2', 'n3', 'fp'], { lumina: true }) } },
  { c: 'B', q: { text: 'La cursa cu obstacole, cineva ocolește un obstacol ca să ajungă primul. Ce fel de competiție este?', var: ['necinstită', 'corectă', 'cooperare'], corect: 'necinstită', bine: 'Corect. A încălcat regulile, deci n-a câștigat cu adevărat.', rau: 'Cine ocolește obstacolul încalcă regulile. Este competiție necinstită.' }, s: { obiecte: COMPET } },
  { c: 'B', q: { text: 'Ați câștigat meciul. Ce înseamnă fair-play?', var: ['dăm mâna cu adversarii', 'râdem de cei care au pierdut', 'le spunem că sunt slabi'], corect: 'dăm mâna cu adversarii', bine: 'Bravo! Și câștigătorul are fair-play: își respectă adversarul.', rau: 'Batjocura strică întrecerea. Fair-play înseamnă să dai mâna cu adversarii, fie că ai câștigat, fie că ai pierdut.' }, s: { obiecte: cu(COMPET, 'fp', { lumina: true }) } },

  // Toleranța
  { cap: 4, c: 'B', poza: 'arata', t: 'Toleranța înseamnă să accepți că alții sunt diferiți de tine: au alte păreri, alte obiceiuri, alte gusturi, poate vorbesc altă limbă acasă. A fi tolerant nu înseamnă să gândești la fel, ci să-i lași pe ceilalți să fie ei înșiși.', s: { obiecte: TOL } },
  { c: 'B', poza: 'arata', t: 'La Ziua sportului, într-o echipă era Amir, venit de curând din altă țară. Nu știa încă bine românește, așa că Daria i-a arătat regulile prin semne. Toleranța e atât de prețuită, încât are o zi a ei în lume: șaisprezece noiembrie.', s: { obiecte: ZI_TOL } },
  { c: 'B', q: { text: 'Un coleg mănâncă alte feluri de mâncare, după obiceiul familiei lui. Ce e tolerant?', var: ['accept că are alte obiceiuri', 'îi spun că mâncarea lui e ciudată', 'nu mai stau cu el la masă'], corect: 'accept că are alte obiceiuri', bine: 'Corect! Toleranța înseamnă să-i lași pe alții să fie ei înșiși.', rau: 'Să-i judeci mâncarea sau să nu mai stai cu el înseamnă lipsă de toleranță. Accepți că are alte obiceiuri.' }, s: { obiecte: cu(TOL, 'o', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău ține cu altă echipă de fotbal decât tine. Ce e tolerant?', var: ['accept că are altă părere', 'mă cert cu el', 'nu mai vorbesc cu el'], corect: 'accept că are altă părere', bine: 'Bravo! Puteți fi prieteni chiar dacă țineți cu echipe diferite.', rau: 'Cearta și tăcerea nu schimbă nimic. Accepți că are altă părere.' }, s: { obiecte: cu(TOL, 'p', { lumina: true }) } },

  // Voluntariatul
  { cap: 5, c: 'B', poza: 'arata', t: 'Voluntariatul înseamnă să muncești de bunăvoie, fără plată, pentru binele comunității. După Ziua sportului, câțiva elevi și părinți au rămas să strângă curtea și să ude copacii. Nimeni nu i-a obligat și nimeni nu i-a plătit.', s: { obiecte: VOL } },
  { c: 'B', poza: 'arata', t: 'Și copiii pot fi voluntari, împreună cu adulții: plantează copaci, strâng hârtiile din parc, citesc povești celor mici, adună jucării pentru copiii care au nevoie. Voluntarii au și ei o zi în lume: cinci decembrie.', s: { obiecte: COPII_VOL } },
  { c: 'B', q: { text: 'Ce trei lucruri descriu voluntariatul?', var: ['de bunăvoie, fără plată, pentru comunitate', 'obligatoriu, plătit, pentru mine', 'doar pentru adulți, doar vara'], corect: 'de bunăvoie, fără plată, pentru comunitate', bine: 'Bravo! Și copiii pot fi voluntari, împreună cu adulții.', rau: 'Voluntarul nu e obligat și nu e plătit. Muncește de bunăvoie, fără plată, pentru comunitate.' }, s: { obiecte: VOL } },
  { c: 'B', q: { text: 'Care dintre acestea este voluntariat?', var: ['plantez copaci în parc cu clasa, de bunăvoie', 'îmi fac tema pentru mâine', 'spăl mașina vecinului pentru bani'], corect: 'plantez copaci în parc cu clasa, de bunăvoie', bine: 'Corect! E de bunăvoie, fără plată și pentru toți.', rau: 'Tema e îndatorirea ta, iar munca pe bani nu e voluntariat. Plantatul copacilor, de bunăvoie, este.' }, s: { obiecte: COPII_VOL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Spune-mi ce comportament prosocial arată fiecare.', s: { obiecte: POTRIVIRE } },
  { c: 'C', poza: 'gandeste', t: 'Prima e ajutorare. A doua e sprijin, pentru că stau lângă el. A treia e cooperare. A patra e voluntariat, pentru că e de bunăvoie.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect, toate patru! Ai observat bine diferența dintre ajutorare și sprijin: la medic nu poți face nimic în locul lui Andrei, dar poți fi alături de el.', s: { obiecte: POT_REZ } },
  { c: 'B', q: { text: 'Clasa ta și clasa vecină se întrec la ștafetă, după reguli, iar la final își strâng mâna. Ce arată?', var: ['competiție corectă', 'competiție necinstită', 'lipsă de toleranță'], corect: 'competiție corectă', bine: 'Corect! Reguli respectate și mâna strânsă la final: fair-play.', rau: 'Când se respectă regulile și adversarii își dau mâna, e competiție corectă.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că competiția și cooperarea sunt dușmani. De fapt, o echipă de fotbal cooperează ca să concureze. Fără cooperare între jucători, echipa nu poate concura cu adversarii.', s: { obiecte: [ob('ech', '⚽', 'o echipă', 312, 120, 100), et('x', 'cooperăm între noi · concurăm cu alții', 312, 260, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ajutorul care face în locul altuia. Dacă îi faci tema lui Mihai, el nu învață nimic. Ajutorul adevărat îl ajută să se descurce singur: îi explici, apoi îl lași să încerce.', s: { obiecte: [et('n', 'Îi fac eu tema.', 312, 110, '#fee2e2', 28), et('d', 'Îi explic, apoi încearcă el.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Fratele mic nu știe să-și facă patul. Cum îl ajuți cu adevărat?', var: ['îi arăt și apoi îl las să încerce', 'îl fac eu mereu în locul lui', 'râd că nu știe'], corect: 'îi arăt și apoi îl las să încerce', bine: 'Corect! Așa va ști să-l facă singur.', rau: 'Dacă îl faci mereu tu, el nu învață. Îi arăți și îl lași să încerce.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că toleranța înseamnă să accepți orice. Acceptăm păreri și obiceiuri diferite. Dar nu acceptăm jignirile, îmbrâncelile sau nedreptatea. Acolo spunem: Stop! și chemăm un adult.', s: { obiecte: [et('da', 'Accept: alte păreri, obiceiuri, gusturi.', 312, 110, '#bbf7d0', 22), et('nu', 'Nu accept: jigniri, îmbrânceli, nedreptate.', 312, 220, '#fecaca', 22)] } },
  { c: 'B', q: { text: 'Un coleg îl jignește mereu pe altul. E tolerant să nu spui nimic?', var: ['nu, jignirea nu se tolerează', 'da, fiecare face ce vrea'], corect: 'nu, jignirea nu se tolerează', bine: 'Corect. Toleranța e pentru diferențe, nu pentru rău. Spui Stop! și chemi un adult.', rau: 'Toleranța nu înseamnă să accepți răul. Jignirea nu se tolerează: spui Stop! și chemi un adult.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: voluntariatul pentru laude. Dacă ajuți doar ca să apari în poze sau să primești o diplomă, nu mai e pentru comunitate, ci pentru tine. Voluntarul adevărat ajută și când nu-l vede nimeni.', s: { obiecte: [ob('f', '📸', 'ajut ca să apar în poză?', 312, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă primesc o diplomă după ce am fost voluntar, e rău?' },
  { c: 'B', poza: 'arata', t: 'Nu e rău deloc! O diplomă e un mulțumesc frumos. Contează doar de ce ai ajutat: pentru oameni și pentru comunitate, nu pentru diplomă.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, un proiect de voluntariat pentru clasa ta: hrănitori pentru păsări, iarna. Iată pașii.', s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Uite câte comportamente prosociale sunt într-un singur proiect. Cooperare, când vă împărțiți rolurile. Ajutorare, când îi arătați unui coleg cum se leagă sfoara. Sprijin, când cineva obosește și îl încurajați. Și voluntariat, pentru că lucrați de bunăvoie.', s: { obiecte: cu(PROIECT, 'h3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă două echipe fac hrănitori, putem face și o competiție corectă: care e mai frumos!' },
  { c: 'B', q: { text: 'Ce sarcină nu e potrivită pentru copii în acest proiect?', var: ['să taie lemnul cu fierăstrăul', 'să deseneze modelul', 'să umple hrănitorii cu semințe'], corect: 'să taie lemnul cu fierăstrăul', bine: 'Corect! Uneltele tăioase le folosesc adulții. Copiii desenează, vopsesc și umplu hrănitorii.', rau: 'Desenul și semințele sunt pentru copii. Fierăstrăul e periculos: lemnul îl taie adulții.' }, s: { obiecte: cu(PROIECT, 'h4', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre comportamentele prosociale.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Prosocial: fapte care fac bine altora și grupului.', 'Ajutorare: fac ceva pentru el. Sprijin: sunt alături de el.', 'Empatie: mă pun în locul celuilalt.', 'Cooperare: lucrăm împreună, fiecare cu rolul lui.', 'Competiție corectă (fair-play): reguli, respect, felicitări.', 'Toleranță: accept diferențele, dar nu accept răul.', 'Voluntariat: de bunăvoie, fără plată, pentru comunitate.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['prosocial: care face bine altora și grupului', 'empatie: să te pui în locul celuilalt', 'cooperare: lucru împreună, pentru un scop comun', 'fair-play: joc corect, cu respect pentru adversar', 'toleranță: accept că alții sunt diferiți', 'voluntar: cine muncește de bunăvoie, fără plată'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comportamentele prosociale sunt faptele prin care facem bine altora și grupului (pro = pentru).',
    'Ajutorarea: fac ceva pentru cine nu se descurcă singur. Sprijinul: sunt alături de el și îl încurajez.',
    'Empatia: mă pun în locul celuilalt, ca să înțeleg ce simte și de ce are nevoie.',
    'Cooperarea: lucrăm împreună pentru un scop comun; fiecare are rolul lui.',
    'Competiția corectă (fair-play): respectăm regulile, îl felicităm pe câștigător, învățăm din înfrângere.',
    'Toleranța: accept că alții au alte păreri, obiceiuri, gusturi; nu accept însă jignirile și nedreptatea.',
    'Voluntariatul: muncă de bunăvoie, fără plată, pentru comunitate. 5 decembrie: Ziua Internațională a Voluntarilor.',
  ],
  cuvinte: [
    { cuvant: 'prosocial', sens: 'care face bine altora și grupului' },
    { cuvant: 'empatie', sens: 'puterea de a te pune în locul celuilalt' },
    { cuvant: 'cooperare', sens: 'lucru împreună, pentru un scop comun' },
    { cuvant: 'fair-play', sens: 'joc corect, cu respect pentru reguli și pentru adversar' },
    { cuvant: 'toleranță', sens: 'acceptarea faptului că alții sunt diferiți' },
    { cuvant: 'voluntariat', sens: 'muncă de bunăvoie, fără plată, pentru comunitate' },
  ],
  intrebari: [
    { q: 'Care sunt cele șase comportamente prosociale?', r: 'Ajutorarea, sprijinul, cooperarea, competiția corectă, toleranța și voluntariatul.' },
    { q: 'Prin ce se deosebește ajutorarea de sprijin?', r: 'Ajutorarea: fac ceva pentru el. Sprijinul: sunt alături de el și îl încurajez.' },
    { q: 'Ce trei lucruri descriu voluntariatul?', r: 'Este de bunăvoie, fără plată și pentru binele comunității.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comportamentele prosociale sunt faptele prin care facem bine altora și grupului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Comportamentele prosociale sunt fapte care:', null, 'fac bine altora', ['fac rău altora', 'nu privesc pe nimeni']),
    e('Lucrați în echipă la un afiș. Aceasta este:', null, 'cooperare', ['voluntariat', 'competiție'], 'Cooperarea: lucrăm împreună pentru un scop comun.'),
    e('Fair-play înseamnă:', null, 'joc corect', ['joc rapid', 'joc fără reguli'], 'Fair-play: respectăm regulile și adversarul.'),
    e('Ce înseamnă „pro” în cuvântul prosocial?', null, 'pentru', ['împotriva', 'fără'], 'Pro înseamnă pentru: fapte pentru ceilalți.'),
    // mediu
    e('Stai lângă un prieten speriat la dentist. Aceasta este:', null, 'sprijin', ['competiție', 'cooperare'], 'Sprijinul: ești alături de el.'),
    e('Îl ajuți pe un copil mic să-și lege șireturile. Aceasta este:', null, 'ajutorare', ['toleranță', 'competiție'], 'Ajutorarea: faci ceva pentru cine nu se descurcă singur.'),
    e('Care este o faptă de competiție necinstită?', null, 'trișez ca să câștig', ['felicit câștigătorul', 'mă antrenez mai mult'], 'Competiția corectă respectă regulile.'),
    e('Să te pui în locul celuilalt se numește:', null, 'empatie', ['competiție', 'politețe'], 'Empatia te ajută să înțelegi ce simte altul.'),
    e('Voluntarul muncește:', null, 'de bunăvoie, fără plată', ['pentru bani', 'pentru că e obligat'], 'Voluntariatul se face de bunăvoie, pentru comunitate.'),
    e('Accept că un coleg are alte obiceiuri. Aceasta este:', null, 'toleranță', ['competiție', 'nepăsare'], 'Toleranța înseamnă să-i lași pe ceilalți să fie ei înșiși.'),
    // de gândire
    e('Toleranța înseamnă să accepți și jignirile?', null, 'nu, doar diferențele', ['da, orice'], 'Accepți păreri și obiceiuri diferite, dar nu răul.'),
    e('Cum îl ajuți cu adevărat pe un coleg la temă?', null, 'îi explic și îl las să încerce', ['i-o fac eu', 'i-o dau s-o copieze'], 'Ajutorul adevărat îl învață să se descurce singur.'),
    e('O echipă de fotbal joacă un meci. Ce face?', null, 'cooperează între jucători și concurează cu adversarii', ['doar cooperează', 'doar concurează'], 'Competiția și cooperarea merg împreună.'),
    e('Cineva strânge gunoaie în parc doar ca să apară în poze. Ce lipsește?', null, 'grija adevărată pentru comunitate', ['nimic', 'un aparat foto mai bun'], 'Voluntarul adevărat ajută și când nu-l vede nimeni.'),
  ];
}
