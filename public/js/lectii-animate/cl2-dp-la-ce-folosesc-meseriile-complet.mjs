// Dezvoltare personală, clasa a II-a (varianta Completă): La ce folosesc meseriile, pe larg – ce este o meserie
// (și profesia), cele trei întrebări despre o meserie (unde lucrează, cu ce unelte, ce face pentru ceilalți),
// meserii care fac obiecte și meserii care ne ajută (servicii), lanțul unei cărți; exersăm: uneltele și meseriile lor,
// meseriile din comunitate, munca din casă; capcanele (meserii doar de femei sau doar de bărbați, meserii mai bune
// decât altele, alegerea de acum pentru totdeauna); aplicăm: ce îmi place și ce meserii se leagă de asta, întrebări
// pentru un adult despre munca lui, învățatul este acum munca mea. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-la-ce-folosesc-meseriile-complet', baza: 'cl2-dp-la-ce-folosesc-meseriile', titlu: 'La ce folosesc meseriile?', icon: '🧑‍🔧', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-la-ce-folosesc-meseriile'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const TREI = coloanaCuv([
  ['i1', '📍 Unde lucrează?'],
  ['i2', '🛠️ Cu ce unelte lucrează?'],
  ['i3', '🎁 Ce face pentru ceilalți?'],
], 90, { m: 26, bg: '#e0f2fe' }, 100);
// o meserie în trei rânduri: [cheie, emoji, nume], apoi răspunsurile
const fisa = (emo, nume, unde, unelte, ce) => [
  { k: 'mes', e: emo, l: nume, x: 110, y: 170, m: 100 },
  et('i1', `📍 ${unde}`, 400, 80, '#e0f2fe', 22),
  et('i2', `🛠️ ${unelte}`, 400, 170, '#e0f2fe', 22),
  et('i3', `🎁 ${ce}`, 400, 260, '#bbf7d0', 22),
];
const FELURI = [
  et('h1', 'FAC OBIECTE', 160, 40, '#fde68a', 24),
  ...rand([['o1', '🪑', 'tâmplarul'], ['o2', '🧵', 'croitorul'], ['o3', '🧱', 'zidarul']], 150, { m: 60 }).map((o, i) => ({ ...o, x: 160, y: 110 + i * 95 })),
  et('h2', 'NE AJUTĂ', 464, 40, '#bbf7d0', 24),
  ...rand([['s1', '🩺', 'medicul'], ['s2', '📚', 'profesorul'], ['s3', '🚒', 'pompierul']], 150, { m: 60 }).map((o, i) => ({ ...o, x: 464, y: 110 + i * 95 })),
];
const CARTE = rand([['c1', '✍️', 'scriitorul'], ['c2', '🎨', 'ilustratorul'], ['c3', '🖨️', 'tipograful'], ['c4', '🚚', 'șoferul'], ['c5', '🏪', 'librarul']], 150, { m: 66 });
const UNELTE = rand([['u1', '🔧'], ['u2', '🧵'], ['u3', '🪚'], ['u4', '🧯']], 110, { m: 80 });
const UNELTE_MESERII = rand([['u1', '🔧', 'mecanicul'], ['u2', '🧵', 'croitorul'], ['u3', '🪚', 'tâmplarul'], ['u4', '🧯', 'pompierul']], 110, { m: 80 });
const ORICINE = rand([['g1', '👩‍✈️', 'pilot'], ['g2', '👨‍🏫', 'educator'], ['g3', '👩‍🚒', 'pompier'], ['g4', '👨‍⚕️', 'asistent medical']], 130, { m: 80 });
const INTERESE = coloanaCuv([
  ['n1', '🎨 desenez → ilustrator, arhitect'],
  ['n2', '🐶 animalele → medic veterinar'],
  ['n3', '🔢 numerele → inginer, programator'],
  ['n4', '🔧 repar → mecanic, electrician'],
], 60, { m: 22, bg: '#e0f2fe' }, 80);
const INTERVIU = coloanaCuv([
  ['q1', 'Unde lucrați?'],
  ['q2', 'Cu ce unelte lucrați?'],
  ['q3', 'Cum îi ajutați pe ceilalți?'],
  ['q4', 'Ce ați învățat pentru meseria dumneavoastră?'],
], 60, { m: 22, bg: '#fbcfe8' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg ce este o meserie, cu ce unelte lucrează oamenii și de ce avem nevoie unii de alții.', s: { obiecte: [{ k: 'oras', e: '🏙️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Când mă întreabă cineva ce vreau să mă fac când cresc mare, nu știu ce să răspund.' },
  { c: 'B', poza: 'bucuros', t: 'E în regulă să nu știi încă! Ai mult timp să descoperi. Azi cunoaștem mai multe meserii, iar asta te ajută să afli ce ți se potrivește.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Meseria este munca pe care un om a învățat-o și o face ca să-i ajute pe ceilalți. Din ea câștigă bani pentru el și familia lui. Unele meserii se numesc și profesii, de exemplu medic sau profesor.', s: { obiecte: [{ k: 'oras', e: '🏙️', x: 312, y: 120, m: 100 }, { ...et('def', 'Meseria: munca învățată prin care ajut', 312, 290, '#bbf7d0', 24), lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Ca să cunoaștem o meserie, punem trei întrebări. Unde lucrează? Cu ce unelte lucrează? Ce face pentru ceilalți?', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Luăm brutarul. Lucrează la brutărie. Folosește cuptorul, făina și tava. Face pâinea pentru tot cartierul.', s: { obiecte: fisa('🥖', 'brutarul', 'la brutărie', 'cuptorul, făina, tava', 'face pâine') } },
  { c: 'B', poza: 'arata', t: 'Acum doamna Ana, medic stomatolog, adică medic de dinți. Lucrează la cabinet. Folosește o oglinjoară mică și o lampă puternică. Ne ajută să avem dinți sănătoși.', s: { obiecte: fisa('👩‍⚕️', 'doamna Ana', 'la cabinet', 'oglinjoara, lampa', 'dinți sănătoși') } },
  { c: 'B', q: { text: 'Ce unealtă folosește frizerul?', var: ['foarfeca', 'cuptorul', 'tava'], corect: 'foarfeca', bine: 'Corect! Frizerul tunde părul cu foarfeca și cu mașina de tuns. Lucrează la frizerie.', rau: 'Cuptorul și tava sunt uneltele brutarului. Frizerul tunde părul cu foarfeca.' } },
  { c: 'B', poza: 'arata', t: 'Unele meserii fac obiecte pe care le putem atinge: mobilă, haine, case. Altele ne ajută fără să facă un obiect: ne vindecă, ne învață, ne apără.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce face profesorul pentru noi?', var: ['ne învață', 'coace pâine', 'repară mașini'], corect: 'ne învață', bine: 'Bravo! Profesorul nu face un obiect, dar ne ajută foarte mult: ne învață să citim, să socotim și să gândim.', rau: 'Profesorul ne învață. Nu face un obiect pe care să-l atingem, dar ce învățăm rămâne cu noi toată viața.' }, s: { obiecte: cu(FELURI, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe lucruri au nevoie de mai multe meserii, ca un lanț. Uite o carte. Scriitorul scrie povestea, ilustratorul face desenele, iar tipograful o tipărește.', s: { obiecte: cu(CARTE, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi șoferul o duce la librărie, iar librarul ți-o vinde. Dacă lipsește o verigă din lanț, cartea nu mai ajunge la tine.', s: { obiecte: cu(CARTE, ['c4', 'c5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine face desenele dintr-o carte?', var: ['ilustratorul', 'tipograful', 'librarul'], corect: 'ilustratorul', bine: 'Corect! Ilustratorul desenează, tipograful tipărește, iar librarul vinde cartea.', rau: 'Desenele le face ilustratorul. Tipograful tipărește cartea, iar librarul o vinde.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Uite patru unelte: o cheie, acul cu ața, un ferăstrău și un stingător. Spune a cui este fiecare.', s: { obiecte: UNELTE } },
  { c: 'C', poza: 'gandeste', t: 'Cheia o folosește mecanicul, acul cu ața croitorul, ferăstrăul tâmplarul, iar stingătorul pompierul.', s: { obiecte: UNELTE_MESERII } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și știi ce face fiecare. Mecanicul repară mașini, croitorul coase haine, tâmplarul face mobilă, iar pompierul stinge incendii și salvează oameni.', s: { obiecte: [...UNELTE_MESERII, et('r', 'Fiecare unealtă are meseria ei.', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'La ce folosește meseria de pompier?', var: ['stinge incendii', 'coase haine', 'vinde fructe'], corect: 'stinge incendii', bine: 'Bravo! Pompierii sting incendii și salvează oameni și animale. Ne țin în siguranță.', rau: 'Pompierul stinge incendii și salvează oameni. Croitorul coase haine, iar vânzătorul vinde fructe.' } },
  { c: 'B', poza: 'arata', t: 'Și în comunitatea ta lucrează mulți oameni. Poștașul aduce scrisori și colete, farmacista ne dă medicamentele scrise de medic, agricultorul crește legume. Oamenii de la salubritate țin străzile curate.', s: { obiecte: rand([['k1', '📮', 'poștașul'], ['k2', '💊', 'farmacista'], ['k3', '🥕', 'agricultorul'], ['k4', '🧹', 'salubritatea']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Și treburile din casă sunt muncă: gătitul, curățenia, grija de copii sau de bunici. Mulți oameni o fac în fiecare zi, fără să fie plătiți. Merită și ea respect, iar noi putem ajuta.', s: { obiecte: rand([['a1', '🍲', 'gătitul'], ['a2', '🧺', 'curățenia'], ['a3', '🤗', 'grija de cei dragi']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum poți ajuta la treburile casei?', var: ['îmi strâng jucăriile', 'las totul pe jos', 'aștept să facă alții'], corect: 'îmi strâng jucăriile', bine: 'Foarte bine! Poți și să pui masa sau să uzi florile. Fiecare ajutor mic contează.', rau: 'Și copiii pot ajuta: își strâng jucăriile, pun masa, udă florile. Munca din casă e a tuturor.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să credem că unele meserii sunt doar pentru bărbați și altele doar pentru femei. Nu e așa! Sunt femei pilot și pompier, sunt bărbați educatori și asistenți medicali.', s: { obiecte: [...ORICINE, et('r', 'Orice meserie o poate face oricine o învață.', 312, 300, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Cine poate fi educator la grădiniță?', var: ['oricine învață meseria', 'doar femeile', 'doar bărbații'], corect: 'oricine învață meseria', bine: 'Corect! Contează să-ți placă și să înveți bine. Femeile și bărbații pot face orice meserie.', rau: 'Nu există meserii doar pentru femei sau doar pentru bărbați. Educator poate fi oricine învață meseria.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să credem că unele meserii sunt mai bune decât altele. Fără medici ne-am îmbolnăvi, dar și fără oamenii de la salubritate. Orice muncă cinstită e importantă și merită respect.', s: { obiecte: [{ k: 'med', e: '🩺', l: 'medicul', x: 200, y: 130, m: 100 }, { k: 'sal', e: '🧹', l: 'salubritatea', x: 424, y: 130, m: 100 }, et('r', 'Orice muncă cinstită merită respect.', 312, 300, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Un coleg râde de meseria unui părinte al lui Dan. Ce îi spui?', var: ['Orice muncă e importantă.', 'Ai dreptate!', 'Nu spun nimic.'], corect: 'Orice muncă e importantă.', bine: 'Bravo! Îi aperi pe Dan și pe familia lui. Nu râdem niciodată de munca cuiva.', rau: 'Nu râdem de munca nimănui. Îi spunem calm colegului că orice muncă cinstită e importantă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că trebuie să alegi de acum, pentru totdeauna. Ce ne place se mai schimbă, iar unii oameni învață o meserie nouă chiar și când sunt mari.', s: { obiecte: [{ k: 'drum', e: '🛤️', l: 'am timp să descopăr', x: 312, y: 150, m: 120 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Gândește-te ce îți place să faci. Fiecare lucru care îți place se leagă de mai multe meserii.', s: { obiecte: INTERESE } },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi plac animalele și îmi place să construiesc din cuburi. Poate medic veterinar sau inginer!', s: { obiecte: cu(INTERESE, ['n2', 'n3'], { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'Poți afla mai multe de la un adult pe care îl cunoști: cineva din familie, un vecin sau un om care lucrează la școală. Îi pui întrebări politicoase despre munca pe care o face.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Și tu muncești deja: învățatul este munca ta de acum. La școală înveți să citești, să socotești și să lucrezi în echipă. De ele ai nevoie în orice meserie.', s: { obiecte: [{ k: 'elev', e: '🎒', l: 'munca mea de acum: învăț', x: 312, y: 150, m: 120 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fiecare meserie ajută comunitatea, iar noi avem nevoie unii de alții.', s: { obiecte: [], card: { titlu: '⭐ La ce folosesc meseriile', randuri: ['Meseria: munca prin care îi ajut pe alții.', 'Unde lucrez? Cu ce unelte? Ce fac pentru alții?', 'Avem nevoie unii de alții, ca într-un lanț.', 'Orice muncă cinstită merită respect.', 'Orice meserie o poate face oricine o învață.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fiecare meserie are un loc de muncă, unelte și un rost pentru ceilalți. Orice meserie o pot face și femeile, și bărbații.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce unealtă folosește tâmplarul?', null, 'ferăstrăul', ['stetoscopul', 'cuptorul'], 'Tâmplarul face mobilă din lemn. Taie lemnul cu ferăstrăul.'),
    b('Unde lucrează brutarul?', null, 'la brutărie', ['la spital', 'pe șantier'], 'Brutarul coace pâinea la brutărie.'),
    b('Cine stinge incendiile?', null, 'pompierul', ['poștașul', 'croitorul'], 'Pompierii sting incendiile și salvează oameni și animale.'),
    // mediu
    e('Cine îți vinde o carte nouă?', null, 'librarul', ['scriitorul', 'ilustratorul'], 'Scriitorul scrie cartea, ilustratorul face desenele, iar librarul o vinde.'),
    e('Care meserie ne ajută fără să facă un obiect?', null, 'profesorul', ['tâmplarul', 'croitorul'], 'Tâmplarul și croitorul fac obiecte. Profesorul ne învață.'),
    e('Cine poate fi mecanic auto?', null, 'oricine învață meseria', ['doar bărbații', 'doar femeile'], 'Nu există meserii doar pentru bărbați sau doar pentru femei.'),
    // de gândire
    e('Care muncă e importantă: a medicului sau a omului de la salubritate?', null, 'amândouă', ['doar a medicului', 'niciuna'], 'Fără medici ne-am îmbolnăvi, dar și fără curățenie. Orice muncă cinstită e importantă.'),
    e('Îți place să ai grijă de animale. Ce meserie ți s-ar potrivi?', null, 'medic veterinar', ['zidar', 'tipograf'], 'Medicul veterinar îngrijește animalele bolnave.'),
  ];
}
