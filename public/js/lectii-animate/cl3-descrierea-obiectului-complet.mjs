// Limba și literatura română, clasa a III-a (varianta Completă): descriem un obiect după un plan (oral) – cele trei
// părți ale descrierii: introducerea (ce obiect este, unde se află, de unde îl avem), cuprinsul (cum arată: întregul,
// apoi părțile; forma, mărimea, culoarea, materialul; ce simțim la pipăit, ce sunet face; la ce folosește) și
// încheierea (ce simțim pentru el); însușiri precise în loc de „frumos”, comparații; capcane: repetarea lui „are”,
// povestim o întâmplare în loc să descriem, sărim încoace și încolo; aplicăm: descrierea-ghicitoare.
// Varianta De bază: cl3-descrierea-obiectului. Model original: „Cutia cu nasturi”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-obiectului-complet', baza: 'cl3-descrierea-obiectului', titlu: 'Descriem un obiect după un plan', icon: '🕰️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-obiectului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const PARTI = [
  { k: 'p1', w: 'Introducerea: ce obiect este și unde se află', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 70 },
  { k: 'p2', w: 'Cuprinsul: cum arată și la ce folosește', box: true, bg: '#fde68a', m: 20, x: 312, y: 190 },
  { k: 'p3', w: 'Încheierea: ce simțim pentru el', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 310 },
];
const parte = (k) => cu(PARTI, k, { lumina: true });
const INTREBARI = [
  ['🔷', 'Ce formă are?', 'rotundă'],
  ['📏', 'Cât de mare este?', 'cât o farfurie'],
  ['🎨', 'Ce culoare are?', 'albastră'],
  ['🧱', 'Din ce e făcut?', 'din tablă'],
].flatMap(([e, w, ex], i) => [
  { k: `ie${i}`, e, m: 40, x: 60, y: 60 + i * 90 },
  { k: `iw${i}`, w, box: true, m: 22, x: 230, y: 60 + i * 90 },
  { k: `ix${i}`, w: ex, box: true, bg: '#fde68a', m: 22, x: 480, y: 60 + i * 90 },
]);
const SIMTURI = [
  { k: 's1', e: '✋', l: 'pipăit: neted, aspru, moale', x: 110, y: 150, m: 80 },
  { k: 's2', e: '👂', l: 'auz: clinchet, zornăit', x: 312, y: 150, m: 80 },
  { k: 's3', e: '👃', l: 'miros: de lemn, de nou', x: 514, y: 150, m: 80 },
  { k: 's4', w: 'Descriem cu toate simțurile.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 320 },
];
const CUTIA = [
  { k: 'titlu', w: 'Cutia cu nasturi', x: 312, y: 32, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['c0', 'În dulapul bunicii, pe raftul de sus, stă o cutie rotundă de tablă.'],
    ['c1', 'Este cât o farfurie de mare și albastră, cu flori albe pe capac.'],
    ['c2', 'Capacul se închide cu un clinchet, iar marginile sunt puțin ruginite.'],
    ['c3', 'Înăuntru zornăie o mulțime de nasturi, colorați ca bomboanele.'],
    ['c4', 'Bunica păstrează în ea nasturi pentru haine. Eu îi așez după culori.'],
    ['c5', 'Cutia aceasta îmi place mult, pentru că ține amintirile familiei.'],
  ], 80, { m: 15 }, 52),
];
const PLANMIC = coloanaCuv([['m1', 'Introducerea'], ['m2', 'Cuprinsul: cum arată'], ['m3', 'Cuprinsul: la ce folosește'], ['m4', 'Încheierea']], 80, { bg: '#e0f2fe', m: 18 }, 75, 440);
const PENAR = [{ k: 'pen', e: '✏️', x: 140, y: 190, m: 140 }, ...PLANMIC];
const REPETARE = [
  { k: 'r0', w: 'Penarul are fermoar. Are buzunar. Are o pisică desenată.', box: true, bg: '#fecaca', m: 18, x: 312, y: 90, tai: true },
  { k: 'r1', w: 'Penarul se închide cu un fermoar.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 190 },
  { k: 'r2', w: 'În față se vede un buzunar mic.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 },
  { k: 'r3', w: 'Pe buzunar e desenată o pisică.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 330 },
];
const GHICI = coloanaCuv([
  ['g1', 'Stă în bucătărie, lângă fereastră.'],
  ['g2', 'Este mare, alb și rece ca iarna.'],
  ['g3', 'Înăuntru are rafturi și o lumină mică.'],
  ['g4', 'Păstrează mâncarea proaspătă.'],
], 90, { m: 22, bg: '#e0f2fe' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că un obiect are formă și culoare. Azi învățăm să descriem pe larg un obiect, după un plan, ca cel care ascultă să și-l închipuie fără să-l vadă.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când îi spun unui prieten la telefon cum arată jucăria mea nouă?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă vorbești încurcat, prietenul își închipuie cu totul altceva. De aceea avem nevoie de un plan.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Descrierea unui obiect are trei părți, ca orice compunere: introducerea, cuprinsul și încheierea.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Introducerea este scurtă. Spune ce obiect descriem și unde se află. Dacă vrei, spui și de unde îl ai.', s: { obiecte: parte('p1') } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul este partea cea mai lungă. Spunem cum arată obiectul: întâi întreg, apoi părțile lui, una câte una. Apoi spunem la ce folosește.', s: { obiecte: parte('p2') } },
  { c: 'B', poza: 'arata', t: 'Încheierea spune ce simțim pentru obiect și de ce este important pentru noi.', s: { obiecte: parte('p3') } },
  { c: 'B', q: { text: 'În ce parte spunem la ce folosește obiectul?', rostit: null, var: ['în cuprins', 'în introducere', 'în încheiere'], corect: 'în cuprins', bine: 'Bravo! Cuprinsul arată cum este obiectul și la ce folosește.', rau: 'Introducerea spune ce obiect este, încheierea ce simțim. La ce folosește aflăm în cuprins.' }, s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Când spunem cum arată un obiect, ne ajută patru întrebări. Ce formă are? Cât de mare este? Ce culoare are? Din ce material e făcut?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Nu folosim doar ochii. La pipăit, obiectul poate fi neted, aspru sau moale. Poate face un sunet, un clinchet sau un zornăit. Uneori are și un miros, de lemn sau de nou.', s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: 'Care grup de cuvinte arată materialul?', rostit: null, var: ['din lemn', 'rotund', 'mare'], corect: 'din lemn', bine: 'Corect! Din lemn răspunde la întrebarea: din ce e făcut?', rau: 'Rotund arată forma, mare arată mărimea. Din lemn arată materialul.' }, s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Ascultă descrierea mea, Cutia cu nasturi. Introducerea: În dulapul bunicii, pe raftul de sus, stă o cutie rotundă de tablă.', s: { obiecte: cu(CUTIA, 'c0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul, întâi întregul: Este cât o farfurie de mare și albastră, cu flori albe pe capac. Apoi părțile: Capacul se închide cu un clinchet, iar marginile sunt puțin ruginite.', s: { obiecte: cu(CUTIA, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înăuntru zornăie o mulțime de nasturi, colorați ca bomboanele. Și la ce folosește: Bunica păstrează în ea nasturi pentru haine. Eu îi așez după culori.', s: { obiecte: cu(CUTIA, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încheierea: Cutia aceasta îmi place mult, pentru că ține amintirile familiei.', s: { obiecte: cu(CUTIA, 'c5', { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Cu ce sunt comparați nasturii?', rostit: null, var: ['cu bomboanele', 'cu florile', 'cu o farfurie'], corect: 'cu bomboanele', bine: 'Bravo! Nasturi colorați ca bomboanele: îi vedem parcă în palmă.', rau: 'Al patrulea rând: nasturi colorați ca bomboanele.' }, s: { obiecte: cu(CUTIA, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce simț ne spune că nasturii zornăie?', rostit: null, var: ['auzul', 'văzul', 'mirosul'], corect: 'auzul', bine: 'Corect! Zornăitul și clinchetul se aud. Descrierea folosește și urechile.', rau: 'Zornăitul este un sunet, iar sunetele le simțim cu auzul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Descrie-mi penarul tău după plan.', s: { obiecte: PENAR } },
  { c: 'C', poza: 'gandeste', t: 'Penarul meu e verde și are un fermoar. E foarte frumos. În el țin creioanele. Stă pe bancă.' },
  { c: 'B', poza: 'arata', t: 'Ai spus lucruri bune, dar nu în ordine. Unde se află spunem la început, în introducere. Iar frumos nu ne arată cum arată penarul. Spune mai precis: lung, moale, din pânză.', s: { obiecte: cu(PENAR, 'm1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pe banca mea stă penarul. E lung și verde, din pânză moale, cu un fermoar argintiu. În el țin creioanele și guma. Îmi place, pentru că mi l-a dăruit sora mea.' },
  { c: 'B', poza: 'bucuros', t: 'Acum e în ordine! Ai introducere, cuprins cu părțile și folosirea, apoi încheiere. Iar argintiu și moale spun mult mai mult decât frumos.', s: { obiecte: PENAR.map((o) => (o.k.startsWith('m') ? { ...o, bg: '#bbf7d0' } : o)) } },
  { c: 'B', q: { text: 'Care cuvânt descrie mai precis un fermoar?', rostit: null, var: ['argintiu', 'frumos', 'drăguț'], corect: 'argintiu', bine: 'Bravo! Argintiu ne arată culoarea. Frumos și drăguț spun doar că ne place.', rau: 'Frumos și drăguț nu ne arată cum arată fermoarul. Argintiu ne spune culoarea lui.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: repetăm cuvântul are. Penarul are fermoar. Are buzunar. Are o pisică desenată. Sună ca o listă! Putem spune altfel: se închide cu, se vede, e desenată.', s: { obiecte: REPETARE } },
  { c: 'B', q: { text: 'Penarul are fermoar. Are buzunar. Ce putem îmbunătăți?', rostit: null, var: ['repetarea lui are', 'culoarea penarului', 'titlul'], corect: 'repetarea lui are', bine: 'Corect! Folosim cuvinte diferite: se închide cu un fermoar, în față se vede un buzunar.', rau: 'Cuvântul are se repetă. Îl înlocuim: se închide cu un fermoar, în față se vede un buzunar.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: începem să povestim. Ieri am scăpat penarul și s-au împrăștiat creioanele! Aceasta e o întâmplare, nu o descriere. În descriere arătăm cum este obiectul.', s: { obiecte: [{ k: 'cp1', e: '✏️💥', m: 90, x: 312, y: 110 }, { k: 'cp2', w: 'Ieri am scăpat penarul.', box: true, bg: '#fecaca', m: 22, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Care propoziție descrie obiectul?', rostit: null, var: ['Penarul este din pânză.', 'Am pierdut penarul ieri.'], corect: 'Penarul este din pânză.', bine: 'Bravo! Aflăm din ce e făcut penarul. Cealaltă propoziție povestește o întâmplare.', rau: 'Am pierdut penarul este o întâmplare. Penarul este din pânză ne arată cum este.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: sărim încoace și încolo. Culoarea, apoi ce simțim, apoi iar mărimea. Cel care ascultă se încurcă. Ține minte: întâi întregul, apoi părțile, una după alta.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem un joc: descrierea-ghicitoare. Descriem un obiect după plan, fără să-i spunem numele. Stă în bucătărie, lângă fereastră. Este mare, alb și rece ca iarna. Înăuntru are rafturi și o lumină mică. Păstrează mâncarea proaspătă.', s: { obiecte: GHICI } },
  { c: 'B', q: { text: 'Ce obiect am descris?', rostit: null, var: ['frigiderul', 'dulapul', 'cuptorul'], corect: 'frigiderul', bine: 'Corect! Rece ca iarna și păstrează mâncarea proaspătă: e frigiderul.', rau: 'Este rece ca iarna și păstrează mâncarea proaspătă. Este frigiderul.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum eu! Stă pe peretele clasei, deasupra tablei. E rotund ca o farfurie, cu două ace care se mișcă încet. Ne arată când vine pauza.', s: { obiecte: [{ k: 'gh', e: '❓', m: 120, x: 312, y: 180 }] } },
  { c: 'B', q: { text: 'Ce obiect a descris copilul?', rostit: null, var: ['ceasul', 'tabla', 'harta'], corect: 'ceasul', bine: 'Bravo! Rotund, cu două ace, ne arată ora: ceasul din clasă.', rau: 'Un obiect rotund, cu două ace care arată când vine pauza, este ceasul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte planul descrierii unui obiect.', s: { obiecte: [], card: { titlu: '⭐ Descrierea unui obiect', randuri: ['Introducerea: ce obiect este și unde se află.', 'Cuprinsul: cum arată, întâi întregul, apoi părțile.', 'Tot în cuprins: la ce folosește.', 'Încheierea: ce simțim pentru el.', 'Folosim însușiri precise și comparații, fără repetări.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: introducerea, cuprinsul cu cum arată și la ce folosește, apoi încheierea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce începe descrierea unui obiect?', null, 'ce obiect este', ['ce simțim', 'la ce folosește']),
    b('Care e o comparație?', null, 'rece ca gheața', ['foarte rece', 'o apă rece'], 'Cuvântul ca leagă două lucruri care se aseamănă.'),
    b('Care propoziție spune la ce folosește un obiect?', null, 'Cu ea tai hârtia.', ['Este roșie.', 'O iubesc.']),
    // mediu
    e('În ce parte a descrierii spunem ce simțim?', null, 'în încheiere', ['în introducere', 'în cuprins']),
    e('Care grup de cuvinte arată materialul?', null, 'de sticlă', ['pătrat', 'mic'], 'Materialul răspunde la întrebarea: din ce e făcut?'),
    e('Care cuvânt descrie mai precis o pernă?', null, 'pufoasă', ['frumoasă', 'drăguță'], 'Un cuvânt precis ne arată cum este obiectul, nu doar că ne place.'),
    // de gândire
    e('Atârnă la ușă. E mic, din metal, și face un clinchet când intră cineva. Ce obiect este?', null, 'clopoțelul', ['cheia', 'oglinda'], 'Gândește-te la sunetul pe care îl face.'),
    e('Mingea e roșie. Îmi place mult. E mare. Ce nu e bine?', null, 'ordinea', ['culoarea', 'lungimea'], 'Ce simțim spunem la sfârșit, în încheiere.'),
  ];
}
