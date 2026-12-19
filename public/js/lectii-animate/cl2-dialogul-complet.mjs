// Comunicare în limba română, clasa a II-a (varianta Completă): dialogul, pe larg – ce este dialogul (convorbire între două
// sau mai multe persoane, care vorbesc pe rând) și ce este o replică; începutul (salutul, Ai timp?, subiectul; nu începem
// când celălalt e ocupat); continuarea (replici legate, răspunsul cu mai mult de un cuvânt, Și tu?, întrebări de
// continuare, semne că ascultăm); capcane: schimbăm brusc subiectul, întrerupem; încheierea (mulțumim, ce urmează, salutul;
// plecarea grăbită, dar politicoasă); dialogul scris: rând nou, linia de dialog, verbele a spus, a întrebat, a răspuns și
// două puncte, semnul de la sfârșitul replicii; aplicăm: ordonăm replicile unui dialog.
// Varianta De bază: cl2-dialogul. Dialoguri originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dialogul-complet', baza: 'cl2-dialogul', titlu: 'Dialogul: îl începem, îl continuăm, îl încheiem', icon: '💬', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-dialogul-incepe-continua-incheie'] };
export const CAPITOLE = ['Pornim', 'Începutul', 'Continuarea', 'Încheierea', 'Dialogul scris', 'Regula'];

const scena = (e, w, m = 24) => [{ k: 'em', e, x: 312, y: 120, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
// dialogul dintre Radu (verde) și Ioana (galben), replică cu replică
const DIALOG = coloanaCuv([
  ['d1', '— Salut, Ioana! Ai puțin timp? E ceva despre serbare.'],
  ['d2', '— Da, spune!'],
  ['d3', '— Ce poezie spui tu la serbare?'],
  ['d4', '— O poezie despre iarnă. Și tu?'],
  ['d5', '— Eu cânt la chitară. Am emoții mari.'],
  ['d6', '— Nu-ți fie teamă! Îți țin pumnii.'],
  ['d7', '— Mulțumesc! Ne vedem mâine la repetiție.'],
  ['d8', '— Pa, pe mâine!'],
], 42, { m: 17 }, 46).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));
const PARTI = (chei) => cu(DIALOG, chei, { lumina: true });
const INCEPUT = randCuv([['i1', 'salutul'], ['i2', 'Ai timp?'], ['i3', 'subiectul']], 200, { m: 26, bg: '#bfdbfe' });
const CONTINUARE = [
  ...randCuv([['c1', 'Și apoi?'], ['c2', 'De ce?'], ['c3', 'Cum a fost?']], 140, { m: 26, bg: '#bfdbfe' }),
  ...randCuv([['c4', 'Interesant!'], ['c5', 'Chiar așa?']], 270, { m: 26, bg: '#fde68a' }),
];
const INCHEIERE = randCuv([['f1', 'Mulțumesc!'], ['f2', 'ce urmează'], ['f3', 'La revedere!']], 200, { m: 24, bg: '#bbf7d0' });
const SCRIS = [
  { k: 'ld', w: '—', m: 60, x: 90, y: 200, c: '#fde68a', l: 'linia de dialog' },
  ...coloanaCuv([
    ['w1', 'Dan a întrebat:'],
    ['w2', '— Vii la bibliotecă?'],
    ['w3', 'Mara a răspuns:'],
    ['w4', '— Da, vin!'],
  ], 80, { m: 24 }, 75, 360),
];
const SEMNE = [
  ...randCuv([['s1', '?'], ['s2', '!'], ['s3', '.']], 120, { m: 56, bg: '#fde68a' }),
  ...randCuv([['l1', 'întrebare'], ['l2', 'salut, mirare'], ['l3', 'spunem ceva']], 220, { m: 20, bg: '#e0f2fe' }),
];
// replicile amestecate, apoi puse în ordine (aceleași chei, ca să se mute)
const AMESTEC = coloanaCuv([
  ['o3', '— Vin! Aduc și mingea.'],
  ['o1', '— Salut, Vlad! Ieși în parc azi?'],
  ['o4', '— Super! Ne vedem la patru. Pa!'],
  ['o2', '— Da, după teme. Vii și tu?'],
], 80, { m: 22 }, 80);
const ORDINE = coloanaCuv([
  ['o1', '— Salut, Vlad! Ieși în parc azi?'],
  ['o2', '— Da, după teme. Vii și tu?'],
  ['o3', '— Vin! Aduc și mingea.'],
  ['o4', '— Super! Ne vedem la patru. Pa!'],
], 80, { m: 22, bg: '#bbf7d0' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre dialog: cum îl începem, cum îl ducem mai departe și cum îl încheiem. La sfârșit îl și scriem.' },
  { c: 'C', poza: 'gandeste', t: 'Dialog înseamnă doar să vorbesc cu cineva?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Dialogul este o convorbire între două sau mai multe persoane, care vorbesc pe rând. Ce spune fiecare, o dată, se numește replică.', s: { obiecte: scena('🧒💬👧', 'Dialogul: vorbim pe rând.', 26) } },
  { c: 'B', poza: 'arata', t: 'Când vorbește unul, celălalt ascultă. Apoi își schimbă rolurile. Dacă vorbim toți odată, nu se mai înțelege nimic.', s: { obiecte: scena('🗣️👂', 'Unul vorbește, celălalt ascultă.') } },
  { c: 'B', q: { text: 'Ce este o replică?', var: ['ce spune cineva o dată', 'o carte cu povești', 'un semn de punctuație'], corect: 'ce spune cineva o dată', bine: 'Bravo! Un dialog este făcut din replici, spuse pe rând.', rau: 'Replica este ce spune o persoană o dată, când îi vine rândul.' } },

  // Începutul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă un dialog între Radu și Ioana. Radu începe așa: Salut, Ioana! Ai puțin timp? E ceva despre serbare. Ioana răspunde: Da, spune!', s: { obiecte: PARTI(['d1', 'd2']) } },
  { c: 'B', poza: 'arata', t: 'În început sunt trei lucruri: salutul, întrebarea dacă celălalt are timp și subiectul. Subiectul înseamnă despre ce vom vorbi. Aici, subiectul este serbarea.', s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Unui adult îi spunem: Bună ziua! Mă scuzați, vă deranjez puțin? Nu începem un dialog când cineva vorbește la telefon sau ține o lecție. Așteptăm să termine.', s: { obiecte: scena('👩‍💼📞', 'Mă scuzați, vă deranjez puțin?', 22) } },
  { c: 'B', q: { text: 'Mama vorbește la telefon. Vrei să-i arăți un desen. Ce faci?', var: ['aștept să termine', 'o trag de mânecă', 'strig tare'], corect: 'aștept să termine', bine: 'Bravo! Începem dialogul când celălalt are timp să ne asculte.', rau: 'Așteptăm să termine convorbirea. Apoi spunem: Mamă, ai puțin timp?' } },

  // Continuarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Apoi dialogul continuă. Fiecare replică se leagă de cea dinainte. Radu întreabă ce poezie spune Ioana, iar Ioana îi răspunde chiar despre poezie.', s: { obiecte: PARTI(['d3', 'd4']) } },
  { c: 'B', poza: 'arata', t: 'Ioana nu răspunde doar cu un cuvânt. Ea spune: O poezie despre iarnă. Și tu? Cu întrebarea Și tu?, îi dă cuvântul lui Radu, iar dialogul merge mai departe.', s: { obiecte: PARTI('d4') } },
  { c: 'B', poza: 'arata', t: 'Și alte întrebări țin dialogul viu: Și apoi? De ce? Cum a fost? Iar cuvinte ca Interesant! sau Chiar așa? îi arată celuilalt că îl ascultăm.', s: { obiecte: CONTINUARE } },
  { c: 'B', q: { text: 'Colegul spune: Ieri am plantat un copac. Ce răspuns se leagă?', var: ['Ce copac ai plantat?', 'Mâine e luni.', 'Eu am o minge.'], corect: 'Ce copac ai plantat?', bine: 'Corect! Întrebarea ta este despre copac, adică despre ce a spus el.', rau: 'Replica noastră se leagă de cea dinainte: Ce copac ai plantat?' }, s: { obiecte: [{ k: 'em', e: '🌳', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: schimbăm subiectul brusc. Ioana vorbește despre serbare, iar cineva spune deodată: Eu am bicicletă nouă! Dialogul se rupe. Rămânem la subiect.', s: { obiecte: [{ k: 'em', e: '🚲', x: 312, y: 110, m: 90 }, { k: 'fr', w: 'Eu am bicicletă nouă!', box: true, tai: true, m: 26, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: îl întrerupem pe celălalt. Așteptăm să își termine replica. Dacă e ceva urgent, spunem: Scuză-mă că te întrerup…', s: { obiecte: scena('✋', 'Scuză-mă că te întrerup…') } },
  { c: 'B', q: { text: 'Un coleg povestește despre vacanță. Tu vrei să spui ceva. Ce faci?', var: ['aștept să termine', 'vorbesc peste el', 'plec'], corect: 'aștept să termine', bine: 'Bravo! Îl lăsăm să termine, apoi vine rândul nostru.', rau: 'Nu vorbim peste el. Așteptăm să termine replica.' } },
  { c: 'C', poza: 'bucuros', t: 'Când Radu are emoții, Ioana îl încurajează. Asta arată că ea îl ascultă!', s: { obiecte: PARTI(['d5', 'd6']) } },

  // Încheierea
  { cap: 3, c: 'B', poza: 'arata', t: 'La sfârșit, dialogul se încheie frumos. Radu mulțumește și spune ce urmează: Ne vedem mâine la repetiție. Ioana răspunde cu un salut: Pa, pe mâine!', s: { obiecte: PARTI(['d7', 'd8']) } },
  { c: 'B', poza: 'arata', t: 'Încheierea are trei lucruri: mulțumim, spunem ce urmează, dacă e nevoie, și ne salutăm. Unui adult îi spunem: Vă mulțumesc! La revedere!', s: { obiecte: INCHEIERE } },
  { c: 'B', poza: 'arata', t: 'Iar dacă ne grăbim, nu fugim fără niciun cuvânt. Spunem: Iartă-mă, trebuie să plec. Continuăm în pauză!', s: { obiecte: scena('⌚🏃', 'Iartă-mă, trebuie să plec. Continuăm în pauză!', 20) } },
  { c: 'B', q: { text: 'Ai terminat de vorbit cu vecina de pe scară. Cum încheii?', var: ['Vă mulțumesc! La revedere!', 'Gata, plec!', 'Pa, măi!'], corect: 'Vă mulțumesc! La revedere!', bine: 'Perfect! Ai mulțumit și ai salutat, cu dumneavoastră, ca unui adult.', rau: 'Unui adult îi spunem la sfârșit: Vă mulțumesc! La revedere!' } },

  // Dialogul scris
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem un dialog. Fiecare replică începe pe un rând nou, cu linia de dialog. Linia de dialog este o liniuță mai lungă, pusă la începutul replicii.', s: { obiecte: cu(SCRIS, ['ld', 'w2', 'w4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de replică, aflăm cine vorbește, din verbe ca a spus, a întrebat, a răspuns. După ele punem două puncte. Replica vine pe rândul următor.', s: { obiecte: cu(SCRIS, ['w1', 'w3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul replicii punem semnul potrivit. După o întrebare, semnul întrebării. După un salut sau o mirare, semnul exclamării. Când doar spunem ceva, punctul.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Ce semn punem după cuvintele Mara a răspuns?', var: ['două puncte', 'semnul întrebării', 'virgula'], corect: 'două puncte', bine: 'Bravo! După a spus, a întrebat sau a răspuns punem două puncte. Apoi replica vine pe rând nou.', rau: 'După verbele a spus, a întrebat, a răspuns punem două puncte.' }, s: { obiecte: SCRIS } },
  { c: 'B', poza: 'arata', t: 'Acum un joc. Replicile unui dialog s-au amestecat. Citește-le și gândește-te: care este începutul, care este continuarea și care este încheierea?', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Care replică încheie dialogul?', var: ['Super! Ne vedem la patru. Pa!', 'Vin! Aduc și mingea.', 'Salut, Vlad!'], corect: 'Super! Ne vedem la patru. Pa!', bine: 'Corect! Are ce urmează, adică ne vedem la patru, și un salut de plecare.', rau: 'Încheierea are un salut de plecare: Super! Ne vedem la patru. Pa!' }, s: { obiecte: cu(AMESTEC, 'o4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi salutul și întrebarea, apoi răspunsurile legate, iar la sfârșit: Ne vedem la patru. Pa!', s: { obiecte: ORDINE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm acum despre dialog.', s: { obiecte: [], card: { titlu: '⭐ Dialogul', randuri: ['Dialogul: vorbim pe rând; fiecare spune o replică.', 'Început: salutul, Ai timp?, subiectul.', 'Continuare: replici legate, Și tu? De ce? Fără să întrerupem.', 'Încheiere: mulțumim, spunem ce urmează, ne salutăm.', 'Scris: rând nou, linia de dialog, două puncte înainte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dialogul are început (salut, subiect), continuare (replici legate) și încheiere (mulțumim și salutăm).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește ce spune cineva o dată, într-un dialog?', null, 'replică', ['poezie', 'titlu'], 'Ce spune o persoană o dată, când îi vine rândul, se numește replică.'),
    b('Ce întrebare politicoasă pui la începutul dialogului?', null, 'Ai puțin timp?', ['Ce vrei?', 'Gata?'], 'La început salutăm și întrebăm dacă celălalt are timp.'),
    b('Ce spui la sfârșitul unui dialog cu un adult?', null, 'Vă mulțumesc! La revedere!', ['Gata, plec!', 'Nimic.'], 'La sfârșit mulțumim și salutăm.'),
    // mediu
    e('Colega spune: Am citit o carte cu pirați. Ce răspuns se leagă?', null, 'Cum se numește cartea?', ['Mâine plouă.', 'Eu am un câine.'], 'Replica noastră se leagă de ce a spus celălalt.'),
    e('Ce faci când colegul încă vorbește?', null, 'aștept să termine', ['îl întrerup', 'vorbesc tare'], 'Nu întrerupem: așteptăm să își termine replica.'),
    e('Ce semn punem după cuvintele Ana a întrebat?', null, 'două puncte', ['punct', 'virgulă'], 'După a spus, a întrebat, a răspuns punem două puncte.'),
    // de gândire
    e('— Unde mergi? Ce semn este la sfârșitul acestei replici?', 'Unde mergi? Ce semn este la sfârșitul acestei replici?', 'semnul întrebării', ['punctul', 'semnul exclamării'], 'Replica este o întrebare, deci se termină cu semnul întrebării.'),
    e('Trebuie să pleci în mijlocul dialogului. Ce spui?', null, 'Iartă-mă, trebuie să plec.', ['Nimic, plec.', 'Nu mai vorbesc.'], 'Nu plecăm fără niciun cuvânt: ne cerem iertare și spunem că plecăm.'),
  ];
}
