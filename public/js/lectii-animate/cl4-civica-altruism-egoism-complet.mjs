// Educație civică, clasa a IV-a (varianta Completă): Altruismul și egoismul, pe larg. Egoismul (doar eu, nu-mi pasă de
// ceilalți; latinescul ego = eu) și altruismul (mă gândesc și la ceilalți, îi ajut fără răsplată, chiar renunțând la ceva al
// meu; latinescul alter = celălalt); empatia, de unde pornește altruismul; voluntariatul; exersăm: sortăm fapte; capcane:
// să vrei să câștigi corect nu e egoism, să spui nu nu e egoism, altruismul nu înseamnă să faci temele altuia sau să dai
// tot, ajutorul făcut ca să fii lăudat, „împart doar cu cine îmi dă și mie”; aplicăm: un proiect de voluntariat al
// clasei. Întâmplare originală: „Crosul școlii”, de Bali. Varianta De bază: cl4-civica-altruism-egoism. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-altruism-egoism-complet', baza: 'cl4-civica-altruism-egoism', titlu: 'Altruismul și egoismul', icon: '🤲', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-altruism-egoism'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CROS = [ob('c1', '🏃', 'Matei, primul', 140, 130, 100), ob('c2', '🤕', 'Dan a căzut', 330, 160, 90), ob('c3', '🏁', 'sosirea', 510, 130, 90)];
const DOUA = [
  et('te', 'EGOISMUL', 160, 45, '#fecaca', 24), et('ta', 'ALTRUISMUL', 464, 45, '#bbf7d0', 24),
  et('e1', 'doar eu', 160, 115, '#fee2e2', 20), et('e2', 'nu-mi pasă de alții', 160, 175, '#fee2e2', 20), et('e3', 'iau tot pentru mine', 160, 235, '#fee2e2', 20),
  et('a1', 'și ceilalți', 464, 115, '#dcfce7', 20), et('a2', 'ajut fără răsplată', 464, 175, '#dcfce7', 20), et('a3', 'renunț la ceva al meu', 464, 235, '#dcfce7', 20),
  et('lat', 'ego = eu · alter = celălalt (în latină)', 312, 310, '#e5e7eb', 18),
];
const EMPATIE = [ob('m1', '👀', 'observ', 130, 130, 90), ob('m2', '💗', 'simt ce simte', 312, 130, 90), ob('m3', '🤲', 'ajut', 494, 130, 90), et('m4', 'Empatia: mă pun în locul celuilalt.', 312, 270, '#bbf7d0', 21)];
const VOLUNTAR = [ob('v1', '📚', 'cărți pentru o bibliotecă', 130, 130, 90), ob('v2', '🌳', 'curățenie în parc', 312, 130, 90), ob('v3', '👵', 'cumpărături pentru o vecină', 494, 130, 90),
  et('v4', 'Voluntariatul: muncă de bunăvoie, fără plată, pentru alții.', 312, 280, '#fde68a', 18)];
const SORT = [
  et('f1', 'Îi țin prietenului loc la coadă, înaintea altora.', 312, 60, '#e5e7eb', 17),
  et('f2', 'Îi dau colegului jumătate din plastilina mea.', 312, 125, '#e5e7eb', 17),
  et('f3', 'Iau trei felii de pizza, deși alții n-au primit.', 312, 190, '#e5e7eb', 17),
  et('f4', 'Îl învăț pe fratele mic să-și lege șireturile.', 312, 255, '#e5e7eb', 17),
  et('f5', 'Ajut la strânsul mesei, deși voiam să mă joc.', 312, 320, '#e5e7eb', 17),
];
const SORTAT = cu(cu(SORT, ['f2', 'f4', 'f5'], { bg: '#bbf7d0' }), ['f1', 'f3'], { bg: '#fecaca' });
const CASTIG = [ob('cs1', '🏆', 'vreau să câștig', 170, 130, 100), ob('cs2', '⚖️', 'corect, fără să rănesc', 454, 130, 100), et('cs3', 'Competiția corectă nu e egoism.', 312, 280, '#bbf7d0', 22)];
const TEME = [{ ...et('t1', 'Îți fac eu tema!', 312, 110, '#fecaca', 26), tai: true }, et('t2', 'Hai să-ți explic cum se face.', 312, 240, '#bbf7d0', 26)];
const PLAN = ['1. Strângem cărți citite, în stare bună.', '2. Le sortăm pe vârste.', '3. Scriem o scrisoare pentru cititori.', '4. Le trimitem unei școli dintr-un sat.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre altruism și egoism. Încep cu o întâmplare de la crosul școlii.', s: { obiecte: [ob('in', '🤲', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Matei alerga primul, aproape de sosire. Chiar în fața lui, colegul lui, Dan, s-a împiedicat și a căzut. Își sucise glezna și nu se putea ridica.', s: { obiecte: CROS } },
  { c: 'C', poza: 'gandeste', t: 'Dacă Matei se oprește, pierde. Dacă nu se oprește, Dan rămâne singur pe jos. Ce greu!' },
  { c: 'B', poza: 'arata', t: 'Matei s-a oprit. L-a ajutat pe Dan să se așeze pe iarbă și a strigat după domnul profesor. Între timp, alți trei copii au trecut în fugă pe lângă ei. Matei a terminat crosul al patrulea.', s: { obiecte: cu(CROS, 'c1', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce a făcut Matei se numește altruism: s-a gândit la altcineva și l-a ajutat, chiar dacă a pierdut ceva al lui. Opusul este egoismul: să te gândești doar la tine, fără să-ți pese de ceilalți.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Cuvintele au la bază limba latină. Ego înseamnă eu, iar alter înseamnă celălalt. Egoistul spune: doar eu. Altruistul spune: și celălalt.', s: { obiecte: cu(DOUA, 'lat', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul latinesc alter?', var: ['celălalt', 'eu', 'câștig'], corect: 'celălalt', bine: 'Corect! De aici vine altruismul: grija pentru celălalt.', rau: 'Ego înseamnă eu. Alter înseamnă celălalt. De aici vine altruismul.' } },
  { c: 'B', poza: 'arata', t: 'De unde pornește altruismul? Din empatie: observi că cineva are nevoie, simți ce simte el, apoi faci ceva. Matei a văzut cât de tare îl durea pe Dan și n-a mai putut să treacă pe lângă el.', s: { obiecte: EMPATIE } },
  { c: 'B', q: { text: 'De unde pornește altruismul?', var: ['din empatie', 'din dorința de laude', 'din frică'], corect: 'din empatie', bine: 'Corect! Când simți ce simte celălalt, vrei să-l ajuți.', rau: 'Laudele și frica nu sunt altruism. Altruismul pornește din empatie: simți ce simte celălalt.' }, s: { obiecte: EMPATIE } },
  { c: 'B', poza: 'arata', t: 'O formă de altruism este voluntariatul: muncă făcută de bunăvoie, fără plată, pentru alții. Copiii pot fi și ei voluntari: strâng cărți pentru o bibliotecă, fac curățenie în parc, o ajută pe o vecină în vârstă la cumpărături, cu știrea părinților.', s: { obiecte: VOLUNTAR } },
  { c: 'B', q: { text: 'Ce este voluntariatul?', var: ['muncă de bunăvoie, fără plată, pentru alții', 'muncă pe bani mulți', 'o temă obligatorie'], corect: 'muncă de bunăvoie, fără plată, pentru alții', bine: 'Bravo! Voluntarul ajută pentru că îi pasă.', rau: 'Voluntarul nu primește bani și nu e obligat. El muncește de bunăvoie pentru alții.' }, s: { obiecte: VOLUNTAR } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt altruiste și care sunt egoiste?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Plastilina, șireturile și strânsul mesei sunt altruiste. Cele trei felii de pizza sunt egoiste. Iar locul la coadă... e frumos față de prieten!' },
  { c: 'B', poza: 'arata', t: 'Ai sortat bine patru fapte. La locul la coadă, gândește-te: e frumos față de prieten, dar nedrept față de cei care așteaptă. Asta e tot egoism, doar că e un egoism împărțit cu un prieten.', s: { obiecte: cu(SORTAT, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce e egoist să-i ții locul la coadă unui prieten?', var: ['e nedrept față de ceilalți care așteaptă', 'pentru că prietenul e egoist', 'nu e egoist deloc'], corect: 'e nedrept față de ceilalți care așteaptă', bine: 'Corect! Altruismul adevărat nu face rău altora ca să-i ajute pe ai tăi.', rau: 'Prietenul se bucură, dar ceilalți care așteaptă de mult sunt nedreptățiți. De aceea e tot egoism.' } },
  { c: 'B', q: { text: 'Mai e o singură felie de tort, iar tu și sora ta o vreți. Ce e altruist?', var: ['o împărțim în două', 'o iau eu, repede', 'o ascund pentru mai târziu'], corect: 'o împărțim în două', bine: 'Bravo! Vă bucurați amândoi.', rau: 'Dacă o iei sau o ascunzi, te gândești doar la tine. O împărțiți și vă bucurați amândoi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că e egoist să vrei să câștigi. Nu e! E firesc să vrei să fii primul la cros sau la un concurs, dacă joci corect și nu rănești pe nimeni. Egoismul începe când nu-ți mai pasă de ceilalți.', s: { obiecte: CASTIG } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că e egoist să spui nu. Dacă un coleg îți cere ceva ce nu e bine, să spui nu e corect. La fel, e normal să-ți păstrezi lucrurile la care ții, cu condiția să nu-ți pese doar de tine.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că altruismul înseamnă să faci temele altuia. Dacă îi faci tema, colegul nu învață nimic. Îl ajuți cu adevărat când îi explici cum se face.', s: { obiecte: TEME } },
  { c: 'B', q: { text: 'Un coleg îți cere să-i faci tema la matematică. Cum îl ajuți cu adevărat?', var: ['îi explic exercițiile', 'îi scriu eu tema', 'îi dau caietul meu'], corect: 'îi explic exercițiile', bine: 'Corect! Așa se descurcă și singur data viitoare.', rau: 'Dacă îi scrii tema sau îi dai caietul, nu învață nimic. Îl ajuți cu adevărat când îi explici.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ajutorul făcut ca să fii lăudat. Cine ajută doar ca să fie văzut se gândește tot la el. Și a cincea: împart doar cu cine îmi dă și mie. Asta e un schimb, nu altruism.' },
  { c: 'B', q: { text: 'Ilinca împarte bomboane doar cu cine îi dă și ei ceva. Este altruism?', var: ['nu, este un schimb', 'da, este altruism'], corect: 'nu, este un schimb', bine: 'Bravo! Altruistul nu așteaptă nimic în schimb.', rau: 'Ilinca așteaptă ceva înapoi, deci face un schimb. Altruismul nu cere nimic în schimb.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar Matei a pierdut locul întâi. Nu e nedrept pentru el?' },
  { c: 'B', poza: 'bucuros', t: 'La festivitate, Matei a primit diploma pentru locul patru. Dar toată școala l-a aplaudat cel mai tare, iar Dan, când s-a vindecat, i-a spus: Ai fost cel mai bun prieten de pe pistă. Uneori pierzi o medalie și câștigi ceva mai prețios.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Clasa poate face un mic proiect de voluntariat. Iată un plan: cărți pentru școala dintr-un sat.', s: { obiecte: [ob('pl', '📦', '', 312, 60, 70)], creta: PLAN, cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Eu am o carte cu povești pe care am citit-o de trei ori. Poate o citește acum altcineva!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O carte citită de multe ori la tine poate fi o carte nouă pentru altcineva. Iar în scrisoarea pentru cititori poți spune de ce ți-a plăcut.' },
  { c: 'B', q: { text: 'Ce cărți dăm la proiect?', var: ['cărți în stare bună, pe care le-am citit', 'cărți rupte, de aruncat', 'cărțile colegilor, fără să-i întrebăm'], corect: 'cărți în stare bună, pe care le-am citit', bine: 'Corect! Altruismul înseamnă să dai ceva bun, ca pentru un prieten.', rau: 'Cărțile rupte nu ajută pe nimeni, iar pe ale colegilor nu le luăm fără să-i întrebăm. Dăm cărți în stare bună.' }, s: { obiecte: [ob('cr', '📚', '', 312, 150, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Altruismul se exersează și în lucruri mici, zilnic: îl chemi în joc pe colegul nou, îi lași fratelui mic culoarea preferată, ajuți la masă fără să ți se ceară. Și nu uita: grija de tine, odihna și temele tale nu sunt egoism.' },
  { c: 'B', q: { text: 'Care faptă mică, de azi, este altruistă?', var: ['îl chem în joc pe colegul nou', 'îmi aleg doar echipa cea mai bună', 'îmi păstrez toate jocurile'], corect: 'îl chem în joc pe colegul nou', bine: 'Bravo! Pentru el, o invitație la joc poate fi cea mai frumoasă clipă a zilei.', rau: 'Să alegi doar ce e mai bun pentru tine nu e altruism. Îl chemi în joc pe colegul nou.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre altruism și egoism.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Altruismul și egoismul', randuri: ['Egoismul: doar eu. Altruismul: și celălalt, fără răsplată.', 'Altruismul pornește din empatie: simt ce simte celălalt.', 'Voluntariatul: ajut de bunăvoie, fără plată.', 'Să vreau să câștig corect sau să spun nu nu e egoism.', 'Un schimb sau un ajutor ca să fiu lăudat nu e altruism.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Egoistul se gândește doar la el. Altruistul se gândește și la ceilalți și îi ajută fără să ceară ceva în schimb.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este opusul altruismului?', null, 'egoismul', ['curajul', 'cinstea']),
    b('Ce înseamnă cuvântul latinesc ego?', null, 'eu', ['celălalt', 'noi'], 'Ego înseamnă eu, alter înseamnă celălalt.'),
    b('Care faptă este altruistă?', null, 'ajut un coleg căzut', ['râd de el', 'trec mai departe']),
    // mediu
    e('Voluntarul ajută...', null, 'de bunăvoie, fără plată', ['doar pe bani', 'doar dacă e obligat'], 'Voluntariatul este muncă de bunăvoie, fără plată, pentru alții.'),
    e('De unde pornește altruismul?', null, 'din empatie', ['din lăcomie', 'din plictiseală'], 'Empatia: simt ce simte celălalt.'),
    e('Vrei să câștigi concursul, jucând corect. Este egoism?', null, 'nu', ['da'], 'Competiția corectă nu este egoism.'),
    // de gândire
    e('Ajuți doar când te vede doamna învățătoare. Ce fel de ajutor este?', null, 'ajutor ca să fiu lăudat', ['altruism curat', 'voluntariat'], 'Cine ajută doar ca să fie văzut se gândește tot la el.'),
    e('Cum îl ajuți cu adevărat pe colegul care nu înțelege tema?', null, 'îi explic', ['îi scriu eu tema', 'îi dau caietul să copieze'], 'Dacă îi faci tema, nu învață nimic.'),
  ];
}
