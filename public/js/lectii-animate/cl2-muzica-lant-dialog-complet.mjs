// Muzică și mișcare, clasa a II-a (varianta Completă): cântăm pe rând – lanțul (câte un vers, fără gol, aerul luat
// pe ultimul cuvânt al colegului), dialogul cântat (personaje, replici, voci diferite), grupele alternative după un plan
// (A, B, A, B, toți), solist și cor (strofa și refrenul), ecoul (corul repetă exact) și întrebarea cu răspuns (corul
// răspunde cu alte cuvinte); capcane (golul, suprapunerea, replica altui personaj, viteze diferite); aplicăm: un mic
// spectacol cu roluri. Versuri originale, de Noti; „Melc, melc, codobelc” e cântec popular. Varianta De bază:
// cl2-muzica-lant-dialog. Profesor: Noti.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-lant-dialog-complet', baza: 'cl2-muzica-lant-dialog', titlu: 'Pe rând: lanț, dialog, ecou și spectacol', icon: '🔗', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-solist-cor-lant-dialog'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const A = '#bfdbfe';
const B = '#fde68a';
const TOTI = '#bbf7d0';
const RAU = '#fecdd3';

const vers = (k, cine, w, y, bg) => [{ k: `${k}c`, e: cine, x: 80, y, m: 44 }, { k, w, box: true, bg, m: 22, x: 360, y }];
// Lanțul anotimpurilor (versuri originale): patru copii, câte un vers.
const LANT = [
  ...vers('l1', '👧', 'Primăvara-aduce flori,', 70, A),
  ...vers('l2', '👦', 'Vara, soare și culori,', 155, B),
  ...vers('l3', '🧒', 'Toamna, struguri în cămară,', 240, A),
  ...vers('l4', '👧', 'Iarna, fulgi de nea afară!', 325, B),
];
// Dialogul cu melcul (versuri originale): copilul întreabă, melcul răspunde.
const DIALOG = [
  ...vers('d1', '🧒', 'Melcule, ce-ai în căsuță?', 70, A),
  ...vers('d2', '🐌', 'Am o pernă și-o măsuță!', 155, B),
  ...vers('d3', '🧒', 'Mă primești și pe mine?', 240, A),
  ...vers('d4', '🐌', 'Ești prea mare! Vin eu la tine.', 325, B),
];
const ALT = (lum = []) => randCuv([['a1', 'A'], ['a2', 'B'], ['a3', 'A'], ['a4', 'B'], ['a5', 'toți']], 150, { m: 36 }).map((o, i) => ({ ...o, bg: i === 4 ? TOTI : i % 2 ? B : A, ...(lum.includes(i) ? { lumina: true } : {}) }));
const REPLICA = (k1, w1, k2, w2) => [
  { k: 'sol', e: '🧑‍🎤', m: 70, x: 110, y: 110 }, { k: k1, w: w1, box: true, bg: A, m: 24, x: 380, y: 110 },
  { k: 'cor', e: '👨‍👩‍👧‍👦', m: 60, x: 110, y: 250 }, { k: k2, w: w2, box: true, bg: TOTI, m: 24, x: 380, y: 250 },
];
const SPECTACOL = [
  { k: 's1', w: '1. Lanțul anotimpurilor', l: 'patru copii, câte un vers', box: true, bg: A, m: 24, x: 312, y: 70 },
  { k: 's2', w: '2. Dialogul cu melcul', l: 'doi copii: copilul și melcul', box: true, bg: B, m: 24, x: 312, y: 180 },
  { k: 's3', w: '3. Refrenul: toată clasa', l: 'Pe rând, pe rând, cântăm frumos, și-apoi cu toții, mai voios!', box: true, bg: TOTI, m: 24, x: 312, y: 290 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja să cânți în lanț, în dialog și pe grupe alternative. Azi le cântăm mai bine, învățăm două jocuri noi și le legăm pe toate într-un mic spectacol.', s: { obiecte: [{ k: 'lant', e: '🔗', m: 100, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să cântăm pe rând, dacă putem cânta toți odată?' },
  { c: 'B', poza: 'bucuros', t: 'Gândește-te la o minge pasată între prieteni. Cântecul este mingea. Fiecare o primește pe rând, iar jocul devine mai interesant. Și fiecare copil are rolul lui.', s: { obiecte: [{ k: 'lant', e: '⚽', m: 80, x: 312, y: 110 }, ...rand([['k1', '👧'], ['k2', '👦'], ['k3', '🧒'], ['k4', '👧']], 260, { m: 60 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Lanțul: fiecare copil sau fiecare grupă cântă câte un vers. Versul următor pornește exact unde s-a terminat celălalt. Uite un lanț nou, despre anotimpuri, scris de mine.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Ca lanțul să curgă, ai nevoie de trei lucruri. Îți știi bine versul. Asculți versul de dinainte. Iei aer pe ultimul lui cuvânt și intri la timp.' },
  { c: 'B', q: { text: 'Ești al treilea în lanț. Când iei aer?', var: ['la sfârșitul versului doi', 'după tot cântecul', 'la început'], corect: 'la sfârșitul versului doi', bine: 'Corect! Pe ultimul cuvânt al colegului iei aer, apoi intri fără gol.', rau: 'Iei aer pe ultimul cuvânt al celui de dinaintea ta, adică la sfârșitul versului doi.' }, s: { obiecte: cu(LANT, ['l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dialogul cântat: două personaje vorbesc cântând. Unul întreabă, celălalt răspunde. Ce cântă un personaj atunci când îi vine rândul se numește replică.', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Personajele au și voci diferite. Copilul întreabă vesel, cu o voce luminoasă. Melcul răspunde rar și liniștit, cum îi stă bine unui melc. Așa, publicul înțelege cine vorbește.' },
  { c: 'B', q: { text: 'Ce este o replică în dialogul cântat?', var: ['ce cântă un personaj', 'tot cântecul', 'o pauză'], corect: 'ce cântă un personaj', bine: 'Bravo! Fiecare personaj își cântă replicile lui, pe rând.', rau: 'Replica este ce cântă un personaj când îi vine rândul, ca într-o discuție.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Grupele alternative: clasa se împarte în două grupe, A și B. Ele cântă pe rând, mereu în aceeași ordine. La sfârșit, putem cânta toți împreună.', s: { obiecte: ALT() } },
  { c: 'C', poza: 'gandeste', t: 'Grupa A, grupa B, grupa A, grupa B... și apoi iar grupa A?' },
  { c: 'B', poza: 'arata', t: 'Depinde de plan. În planul nostru, după A, B, A, B vine finalul, cântat de toți. Uită-te mereu la plan, nu ghici.', s: { obiecte: ALT([4]) } },
  { c: 'B', q: { text: 'Planul: A, B, A, B, toți. Cine cântă partea a cincea?', rostit: 'Planul este: grupa A, grupa B, grupa A, grupa B, apoi toți. Cine cântă partea a cincea?', var: ['toți', 'grupa A', 'grupa B'], corect: 'toți', bine: 'Corect! După patru părți pe rând, finalul îl cântă toată clasa.', rau: 'Numără căsuțele: a cincea este cea verde. O cântă toți împreună.' } },
  { c: 'B', poza: 'arata', t: 'Solist și cor: solistul cântă strofa, iar corul răspunde cu refrenul. Strofele spun povestea și se schimbă. Refrenul se repetă la fel, de aceea îl știu și îl cântă toți.', s: { obiecte: REPLICA('r1', 'Strofa: solistul', 'r2', 'Refrenul: corul') } },
  { c: 'B', q: { text: 'Strofele se schimbă. Refrenul...', var: ['se repetă la fel', 'se schimbă mereu', 'nu se cântă'], corect: 'se repetă la fel', bine: 'Corect! Refrenul are de fiecare dată aceleași cuvinte, așa că îl cântă tot corul.', rau: 'Refrenul se repetă cu aceleași cuvinte. Strofele sunt cele care se schimbă.' } },
  { c: 'B', poza: 'arata', t: 'Un joc nou: ecoul. Solistul cântă un vers scurt, iar corul îl repetă exact la fel, ca ecoul din munți. Solistul: Bună dimineața! Corul: Bună dimineața!', s: { obiecte: [{ k: 'munte', e: '🏔️', m: 60, x: 560, y: 340 }, ...REPLICA('r1', 'Bună dimineața!', 'r2', 'Bună dimineața!')] } },
  { c: 'B', poza: 'arata', t: 'Alt joc nou: întrebarea și răspunsul. Solistul întreabă cântând, iar corul răspunde cu alte cuvinte. Solistul: Cine strânge jucăriile? Corul: Noi, noi, noi!', s: { obiecte: [{ k: 'munte', e: '🧸', m: 60, x: 560, y: 340 }, ...REPLICA('r1', 'Cine strânge jucăriile?', 'r2', 'Noi, noi, noi!')] } },
  { c: 'B', q: { text: 'Corul repetă exact ce a cântat solistul. Cum se numește jocul?', var: ['ecoul', 'lanțul', 'dialogul'], corect: 'ecoul', bine: 'Bravo! La ecou, corul repetă aceleași cuvinte. La întrebare și răspuns, corul spune altceva.', rau: 'Când corul repetă exact aceleași cuvinte, jocul se numește ecou.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: golul. În lanț, cineva intră târziu și cântecul se rupe. A doua capcană: suprapunerea. Cineva intră prea devreme și cântă peste colegul care n-a terminat.', s: { obiecte: [{ k: 'k1', w: 'Gol: intru târziu', box: true, bg: RAU, m: 26, x: 312, y: 80, tai: true }, { k: 'k2', w: 'Peste coleg: intru devreme', box: true, bg: RAU, m: 26, x: 312, y: 170, tai: true }, { k: 'k3', w: 'La timp: după ultimul cuvânt', box: true, bg: TOTI, m: 26, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'În lanț, colegul tău n-a terminat încă versul. Ce faci?', var: ['aștept ultimul cuvânt', 'încep peste el', 'plec din rând'], corect: 'aștept ultimul cuvânt', bine: 'Corect! Pe ultimul cuvânt iei aer, apoi intri imediat.', rau: 'Nu intri peste el. Aștepți ultimul lui cuvânt, iei aer și apoi intri.' } },
  { c: 'C', poza: 'gandeste', t: 'În dialog, am cântat și replica melcului, pentru că o știam pe de rost.', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Se întâmplă! Dar în dialog, fiecare personaj își cântă doar replicile lui. Pe ale celuilalt le poți cânta în gând, cu buzele închise. Așa, publicul nu se încurcă.', s: { obiecte: cu(DIALOG, ['d2', 'd4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: fiecare grupă cântă cu altă viteză. Dar cântecul este unul singur, cu aceeași viteză pentru toți. Când pasăm cântecul mai departe, nu ne grăbim și nu încetinim.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim un mic spectacol. Întâi lanțul anotimpurilor. Apoi dialogul cu melcul. La sfârșit, refrenul cântat de toată clasa: Pe rând, pe rând, cântăm frumos, și-apoi cu toții, mai voios!', s: { obiecte: SPECTACOL } },
  { c: 'B', poza: 'arata', t: 'Doamna învățătoare împarte rolurile. Patru copii fac lanțul, câte un vers fiecare. Doi copii sunt copilul și melcul. Refrenul de la sfârșit îl cântă toată clasa, împreună.' },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt melcul! Răspund rar și liniștit, apoi cânt refrenul cu toată clasa.' },
  { c: 'B', q: { text: 'Cine cântă refrenul de la sfârșitul spectacolului?', var: ['toată clasa', 'doar melcul', 'nimeni'], corect: 'toată clasa', bine: 'Corect! Refrenul îl cântă toți, chiar și copiii care au avut roluri.', rau: 'Refrenul de la sfârșit îl cântă toată clasa, împreună.' }, s: { obiecte: cu(SPECTACOL, ['s3'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Ai văzut? Același cântec poate fi cântat în multe feluri. Le alegem ca să fie mai frumos pentru public și ca fiecare copil să aibă rolul lui.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cântăm pe rând.', s: { obiecte: [], card: { titlu: '⭐ Cântăm pe rând', randuri: ['Lanț: câte un vers, fără gol', 'Dialog: personajele își cântă replicile', 'Grupe alternative: după plan, A și B', 'Solist și cor: strofa și refrenul', 'Ecou: corul repetă exact'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În lanț fiecare cântă un vers, fără gol. În dialog personajele își cântă replicile. La ecou corul repetă exact, iar refrenul îl cântă corul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fiecare copil cântă câte un vers, unul după altul. Cântăm...', null, 'în lanț', ['în dialog', 'în ecou']),
    b('Două personaje își răspund cântând. Este...', null, 'un dialog', ['un lanț', 'un ecou']),
    b('Strofa o cântă solistul, iar refrenul...', null, 'corul', ['dirijorul', 'nimeni'], 'Refrenul se repetă la fel, așa că îl cântă toți.'),
    // mediu
    e('Ce cântă un personaj în dialog se numește...', null, 'replică', ['refren', 'strofă'], 'Replica este ce spune sau cântă un personaj când îi vine rândul.'),
    e('Corul repetă exact versul solistului. Este...', null, 'ecoul', ['lanțul', 'dialogul'], 'La ecou se repetă aceleași cuvinte.'),
    e('Solistul întreabă, iar corul răspunde cu alte cuvinte. Este...', null, 'întrebare și răspuns', ['ecou', 'lanț'], 'La ecou cuvintele se repetă. La întrebare și răspuns, corul spune altceva.'),
    // de gândire
    e('Planul: A, B, A, B, toți. Câte părți cântă doar grupa A?', 'Planul este: grupa A, grupa B, grupa A, grupa B, apoi toți. Câte părți cântă doar grupa A?', 'două', ['una', 'trei'], 'Numără literele A din plan. Partea cu toți nu e doar a grupei A.'),
    e('În dialog, replicile celuilalt personaj le cânt...', null, 'doar în gând', ['cu voce tare', 'peste el'], 'Fiecare personaj își cântă cu voce tare doar replicile lui.'),
  ];
}
