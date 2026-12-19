// Educație civică, clasa a III-a (varianta Completă): Bunătatea opusă răutății – trăsătura morală și comportamentul;
// definiția bunătății (îmi pasă și fac bine, fără răsplată) și cei trei pași (observ, simt, fac); empatia; formele
// răutății (fapte, vorbe, excludere, mesaje care rănesc); indiferența, între bunătate și răutate; capcane: gluma care
// rănește, binele făcut ca să te lauzi, bunătatea nu înseamnă să spui da la orice; repararea greșelii în trei pași;
// bunătatea față de toți și față de tine; borcanul faptelor bune.
// Întâmplare originală: „Ceaiul din autobuz”, de Bali. Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-bunatatea-complet', baza: 'cl3-civica-bunatatea', titlu: 'Bunătatea opusă răutății', icon: '💛', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-bunatatea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TRASATURI = [
  { k: 'tm', w: 'Trăsături morale', box: true, bg: '#fde68a', m: 26, x: 312, y: 50 },
  ...coloanaCuv([['p1', 'bunătate – răutate'], ['p2', 'curaj – lașitate'], ['p3', 'sinceritate – nesinceritate']], 125, { m: 22 }, 62),
  { k: 'comp', w: 'Le vedem în comportament: în fapte și în vorbe.', m: 18, x: 312, y: 335 },
];
const AUTOBUZ = [
  { k: 'bus', e: '🚌', x: 150, y: 130, m: 120 },
  { k: 'tudor', e: '🧒', l: 'Tudor', x: 360, y: 130, m: 90 },
  { k: 'ceai', e: '🍵', l: 'ceaiul vărsat', x: 500, y: 140, m: 60 },
];
const AUTOBUZ2 = [
  ...AUTOBUZ,
  { k: 'ras', e: '😆', l: 'câțiva au râs', x: 130, y: 300, m: 60 },
  { k: 'ilinca', e: '🧻', l: 'Ilinca: un șervețel', x: 312, y: 300, m: 60 },
  { k: 'vlad', e: '🥪', l: 'Vlad: jumătate de sandviș', x: 500, y: 300, m: 60 },
];
const DEF = [
  { k: 'def', w: 'Bunătatea: îmi pasă de ceilalți și le fac bine,', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 120 },
  { k: 'def2', w: 'fără să aștept ceva în schimb.', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 180 },
  { k: 'ilinca', e: '🧻', x: 220, y: 300, m: 70 },
  { k: 'vlad', e: '🥪', x: 404, y: 300, m: 70 },
];
const PASII = [
  ...rand([['obs', '👀', 'observ'], ['simt', '💗', 'simt ce simte'], ['fac', '🤲', 'fac ceva']], 140, { m: 80 }),
  { k: 'emp', w: 'Empatie: simt ce simte celălalt.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 310 },
];
const XR = [104, 312, 520];
const RAU = [
  ...[['h1', 'în fapte'], ['h2', 'în vorbe'], ['h3', 'în tăcere']].map(([k, w], i) => ({ k, w, box: true, bg: '#fecaca', m: 22, x: XR[i], y: 50 })),
  ...[['lovesc', 0], ['stric', 0], ['iau fără voie', 0], ['porecle', 1], ['batjocură', 1], ['bârfă', 1], ['las deoparte', 2], ['nu chem la joc', 2]]
    .map(([w, col], i, a) => ({ k: `r${i}`, w, box: true, bg: '#fee2e2', m: 18, x: XR[col], y: 120 + a.slice(0, i).filter((x) => x[1] === col).length * 60 })),
];
const TREI = [
  { k: 'b', w: 'BUNĂTATE', box: true, bg: '#bbf7d0', m: 22, x: 104, y: 70 },
  { k: 'i', w: 'INDIFERENȚĂ', box: true, bg: '#e5e7eb', m: 22, x: 312, y: 70 },
  { k: 'r', w: 'RĂUTATE', box: true, bg: '#fecaca', m: 22, x: 520, y: 70 },
  { k: 'be', e: '🤲', l: 'ajut', x: 104, y: 200, m: 80 },
  { k: 'ie', e: '😶', l: 'mă uit și tac', x: 312, y: 200, m: 80 },
  { k: 're', e: '💢', l: 'rănesc', x: 520, y: 200, m: 80 },
];
const FAPTE = coloanaCuv([
  ['f1', 'Îi explic Mirunei problema de la matematică.'],
  ['f2', 'Scriu un mesaj urât despre Dan.'],
  ['f3', 'Văd că Ana plânge și trec mai departe.'],
  ['f4', 'O ajut pe bunica să care sacoșele.'],
], 70, { m: 19 }, 75);
const REPAR = coloanaCuv([['rp1', '🙋 Recunosc ce am făcut.'], ['rp2', '🙏 Îmi cer iertare sincer.'], ['rp3', '🤝 Fac ceva bun pentru el.']], 110, { m: 24, bg: '#dcfce7' }, 80);
const BORCAN = [
  { k: 'borcan', e: '🫙', l: 'borcanul faptelor bune', x: 312, y: 170, m: 140 },
  { k: 'bil1', e: '📝', x: 150, y: 110, m: 50 },
  { k: 'bil2', e: '📝', x: 480, y: 120, m: 50 },
  { k: 'bil3', e: '📝', x: 170, y: 260, m: 50 },
  { k: 'bil4', e: '📝', x: 460, y: 270, m: 50 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre bunătate și despre opusul ei, răutatea. O să le recunoaștem în fapte, în vorbe și chiar în tăcere.', s: { obiecte: [{ k: 'inima', e: '💛', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Bunătatea și răutatea sunt trăsături morale. Ele arată cum ne purtăm cu ceilalți. Le vedem în comportament, adică în ce facem și în ce spunem.', s: { obiecte: TRASATURI } },
  { c: 'C', poza: 'gandeste', t: 'Adică bunătatea nu se vede pe fața cuiva, ci în ce face?' },
  { c: 'B', poza: 'arata', t: 'Exact. Ascultă o întâmplare. În autobuzul spre excursie, Tudor a vărsat ceaiul din termos peste rucsac. Sandvișurile i s-au udat, iar toată clasa a văzut.', s: { obiecte: AUTOBUZ } },
  { c: 'B', poza: 'arata', t: 'Cineva din spate a strigat o poreclă, iar câțiva au râs. Ilinca i-a dat un șervețel. La popas, Vlad și-a rupt sandvișul în două și i-a dat jumătate lui Tudor.', s: { obiecte: AUTOBUZ2 } },
  { c: 'C', poza: 'gandeste', t: 'Poate cei care au râs n-au vrut să-l supere. Li s-a părut doar amuzant.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne întoarcem la gândul tău. Întâi, definiția. Bunătatea este trăsătura omului căruia îi pasă de ceilalți și le face bine, fără să aștepte ceva în schimb. Ilinca și Vlad n-au cerut nimic.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'O faptă bună are trei pași: observi că cineva are nevoie, simți ce simte el, apoi faci ceva. Al doilea pas se numește empatie, adică să te pui o clipă în locul celuilalt.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ce înseamnă empatie?', var: ['să simt ce simte altul', 'să câștig un joc', 'să am mulți prieteni'], corect: 'să simt ce simte altul', bine: 'Corect! Ilinca s-a gândit cât de rușinat se simte Tudor. De aceea l-a ajutat repede.', rau: 'Empatia înseamnă să simți ce simte celălalt, ca și cum ai fi în locul lui. Din ea pornește bunătatea.' } },
  { c: 'B', poza: 'arata', t: 'Răutatea este opusul bunătății: să faci rău cuiva cu bună știință sau să te bucuri când suferă. Se vede în fapte, se aude în vorbe, dar poate fi și tăcută, când cineva e lăsat deoparte intenționat.', s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'Există și răutatea din mesaje. Un comentariu urât sau o poză cu cineva, trimisă ca să râdă alții de el, rănește la fel de tare. Și se răspândește mult mai repede.', s: { obiecte: [{ k: 'tel', e: '📱', x: 312, y: 140, m: 120 }, { k: 'msg', w: 'Mesajele urâte rănesc la fel ca vorbele.', box: true, bg: '#fecaca', m: 22, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'În grupul clasei apare o poză cu un coleg, pusă ca să râdă toți de el. Ce faci?', var: ['nu o trimit mai departe', 'o trimit și altora', 'scriu ceva care râde'], corect: 'nu o trimit mai departe', bine: 'Bravo! Răutatea se oprește la tine. Poți să-i spui și unui părinte sau doamnei învățătoare, ca s-o șteargă.', rau: 'Dacă o trimiți sau râzi, răutatea crește. O oprești la tine și spui unui adult, ca poza să fie ștearsă.' } },
  { c: 'B', q: { text: 'Un grup se înțelege să nu-l mai cheme pe Sorin la joacă, intenționat. Ce fel de răutate este?', var: ['răutate tăcută', 'o glumă', 'o regulă a jocului'], corect: 'răutate tăcută', bine: 'Corect. Nimeni nu lovește și nu jignește, dar Sorin rămâne singur și suferă.', rau: 'Să lași pe cineva deoparte intenționat este o răutate tăcută. Nu se aude, dar doare.' } },
  { c: 'B', poza: 'arata', t: 'Între bunătate și răutate mai e un loc: indiferența. Cel indiferent nu rănește pe nimeni, dar nici nu ajută. Se uită și tace. În autobuz, cei mai mulți copii au fost indiferenți.', s: { obiecte: TREI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Spune-mi care arată bunătate, care răutate și care indiferență.', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și ultima sunt bunătate. A doua e răutate. Iar a treia nu e nici bine, nici rău, pentru că n-am făcut nimic.' },
  { c: 'B', poza: 'arata', t: 'Ai sortat bine trei fapte din patru. La a treia, gândește-te: Ana a rămas singură cu supărarea ei. Asta e indiferență. Nu e la fel de grav ca răutatea, dar o întrebare simplă, ce s-a întâmplat, o putea ajuta.', s: { obiecte: [...cu(FAPTE, ['f1', 'f4'], { bg: '#bbf7d0' }).map((o) => (o.k === 'f2' ? { ...o, bg: '#fecaca' } : o.k === 'f3' ? { ...o, bg: '#e5e7eb', lumina: true } : o))] } },
  { c: 'B', q: { text: 'Matei te ajută la teme doar dacă îi dai ciocolata ta. Este bunătate?', var: ['nu, este un târg', 'da, este bunătate'], corect: 'nu, este un târg', bine: 'Corect! Bunătatea nu cere nimic în schimb. Ce face Matei seamănă cu un schimb la magazin.', rau: 'Matei cere ceva în schimb, deci face un târg. Bunătatea adevărată nu cere nimic.' } },
  { c: 'B', q: { text: 'În vestiar, un copil mai mic nu ajunge la cuier. Ce faci?', var: ['îi agăț geaca', 'râd de el', 'trec mai departe'], corect: 'îi agăț geaca', bine: 'Bravo! Ai observat, ai înțeles cum se simte și ai făcut ceva. Toți cei trei pași ai bunătății.', rau: 'Să râzi e răutate, să treci mai departe e indiferență. Îi agăți geaca: o faptă mică, dar bună.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: gluma care rănește. Cei care au râs de Tudor au spus apoi: Doar am glumit! Dar o glumă e bună doar dacă râde și cel despre care este. Tudor nu râdea.', s: { obiecte: [{ k: 'gl', w: 'Doar am glumit!', box: true, bg: '#fee2e2', m: 30, tai: true, x: 312, y: 110 }, { k: 'gl2', w: 'Râde și cel despre care e gluma?', box: true, bg: '#fde68a', m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: binele făcut ca să te lauzi. Dacă ajuți pe cineva doar ca să te vadă alții sau ca să primești laude, te gândești la tine, nu la el. Bunătatea adevărată se face și când nu se uită nimeni.', s: { obiecte: [{ k: 'foto', e: '📸', x: 312, y: 150, m: 120 }, { k: 'gl2', w: 'Ajut ca să fiu văzut?', box: true, bg: '#fde68a', m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că a fi bun înseamnă să spui da la orice. Dacă un coleg îți cere să-l lași să copieze la test, să spui nu e tot bunătate. Îl ajuți cu adevărat dacă îi explici lecția.', s: { obiecte: [{ k: 'nu', w: 'Nu te las să copiezi.', box: true, bg: '#fecaca', m: 24, x: 312, y: 110 }, { k: 'da', w: 'Dar îți explic lecția!', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 230 }] } },
  { c: 'B', q: { text: 'Un coleg vrea să-ți copieze tema. Cum îl ajuți cu adevărat?', var: ['îi explic exercițiile', 'îi dau caietul', 'râd că nu știe'], corect: 'îi explic exercițiile', bine: 'Exact! Așa învață și se descurcă singur data viitoare. Asta e bunătatea care ajută cu adevărat.', rau: 'Dacă îi dai caietul, nu învață nimic. Îl ajuți cu adevărat când îi explici exercițiile.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am râs și eu de cineva? Mi s-a întâmplat.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă oricui. Repari în trei pași: recunoști ce ai făcut, îți ceri iertare sincer și faci ceva bun pentru cel rănit. A doua zi, cei din autobuz i-au cerut iertare lui Tudor și l-au chemat în echipa lor la fotbal.', s: { obiecte: REPAR } },
  { c: 'B', q: { text: 'Care este primul pas când ai rănit pe cineva?', var: ['recunosc ce am făcut', 'aștept să uite', 'dau vina pe altul'], corect: 'recunosc ce am făcut', bine: 'Corect! Fără să recunoști, iertarea nu e sinceră. Apoi îți ceri iertare și repari.', rau: 'Să aștepți sau să dai vina pe altul nu repară nimic. Întâi recunoști ce ai făcut.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Bunătatea o arătăm față de toți: colegi, vecini, oameni necunoscuți, animale. Și față de noi înșine. Când greșim, ne vorbim blând, cum i-am vorbi unui prieten.', s: { obiecte: rand([['col', '🧒', 'colegi'], ['vec', '👵', 'vecini'], ['nec', '🧑', 'necunoscuți'], ['anim', '🐕', 'animale'], ['eu', '🪞', 'și eu']], 170, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'O idee pentru clasa ta: borcanul faptelor bune. Fiecare scrie pe un bilețel o faptă bună pe care a văzut-o la altcineva. Vineri le citiți împreună.', s: { obiecte: BORCAN } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș scrie că Vlad și-a împărțit sandvișul cu Tudor!' },
  { c: 'B', q: { text: 'De ce scriem în borcan faptele bune ale altora, nu pe ale noastre?', var: ['ca să observăm binele', 'ca să primim note', 'ca să ne lăudăm'], corect: 'ca să observăm binele', bine: 'Bravo! Când cauți binele la ceilalți, îl vezi tot mai des. Și cel lăudat se bucură.', rau: 'Nu e pentru note sau laude. Ne antrenăm să observăm binele din jurul nostru.' } },
  { c: 'B', poza: 'bucuros', t: 'Și încă ceva: bunătatea se ia, ca zâmbetul. Cine primește un bine are mai mult chef să facă și el unul. Totul a pornit de la un șervețel în autobuz.', s: { obiecte: rand([['z1', '😊', ''], ['z2', '😊', ''], ['z3', '😊', ''], ['z4', '😊', '']], 170, { m: 80 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre bunătate.', s: { obiecte: [], card: { titlu: '⭐ Bunătatea opusă răutății', randuri: ['Bunătatea e o trăsătură morală: îmi pasă și fac bine, fără răsplată.', 'Empatia înseamnă să simt ce simte celălalt.', 'Răutatea rănește prin fapte, vorbe, mesaje sau excludere.', 'Indiferența nu rănește, dar nici nu ajută.', 'Când greșesc, recunosc, îmi cer iertare și repar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Bunătatea înseamnă să-ți pese de ceilalți și să le faci bine, fără să ceri ceva în schimb.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Bunătatea înseamnă să faci bine...', null, 'fără să ceri ceva', ['doar pe bani', 'doar prietenilor']),
    b('Ce trăsătură morală este opusă bunătății?', null, 'răutatea', ['curajul', 'modestia']),
    b('Care dintre acestea este o faptă bună?', null, 'țin ușa cuiva', ['pun o poreclă', 'împing pe cineva']),
    // mediu
    e('Ce înseamnă empatie?', null, 'să simt ce simte altul', ['să fiu primul', 'să am multe jucării'], 'Empatia înseamnă să te pui o clipă în locul celuilalt.'),
    e('Vezi un coleg care plânge și treci mai departe. Aceasta este...', null, 'indiferență', ['bunătate', 'curaj'], 'Cel indiferent nu rănește, dar nici nu ajută.'),
    e('Cineva spune: Doar am glumit! Dar colegul plânge. Gluma a fost...', null, 'o răutate', ['o bunătate', 'o regulă'], 'O glumă e bună doar dacă râde și cel despre care este.'),
    // de gândire
    e('Te ajut la teme doar dacă îmi dai jucăria ta. Este bunătate?', null, 'nu, este un târg', ['da, este bunătate'], 'Bunătatea nu cere nimic în schimb.'),
    e('Ai râs de un coleg și s-a supărat. Ce faci întâi?', null, 'recunosc că am greșit', ['aștept să uite', 'râd mai tare'], 'Repari în trei pași: recunoști, îți ceri iertare, faci ceva bun.'),
  ];
}
