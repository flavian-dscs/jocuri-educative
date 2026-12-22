// Educație pentru sănătate (opțional), clasa a III-a: Poreclele și etichetele dor (porecle și etichetări: ce simte cel numit așa, ce facem când ni se întâmplă, când vedem sau când am greșit). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-porecle', titlu: 'Poreclele și etichetele dor', icon: '🏷️', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-porecle'] };
export const CAPITOLE = ['Pornim', 'Porecle și etichete', 'Ce simte celălalt', 'Ce facem', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SIMTE = rand([['t', '😢', 'tristețe'], ['r', '😳', 'rușine'], ['f', '😠', 'furie'], ['s', '🥀', 'singurătate']], 150, { m: 85 });
const FAC = coloanaCuv([['f1', '🗣️ spun calm: Nu-mi place. Numele meu e...'], ['f2', '🚶 mă îndepărtez, nu răspund cu altă poreclă'], ['f3', '🧑‍🏫 cer ajutorul unui adult de încredere']], 80, { m: 22, bg: '#bfdbfe' }, 80);
const MARTOR = coloanaCuv([['m1', '🙅 nu râd și nu repet porecla'], ['m2', '🤝 stau lângă colegul meu'], ['m3', '🧑‍🏫 spun unui adult']], 80, { m: 24, bg: '#bbf7d0' }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Eu am grijă de corp, dar azi vorbim despre ceva ce doare în suflet: poreclele și etichetele.' },
  { c: 'C', poza: 'gandeste', t: 'Unii colegi îi spun Mariei Girafa, pentru că e înaltă. Toți râd. Dar e doar o glumă, nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O poreclă este un nume pe care alții ți-l pun în locul numelui tău. Multe porecle râd de felul în care arată cineva, de numele lui, de hainele lui sau de greșelile lui.', s: { obiecte: [et('n', 'Maria', 200, 150, '#bbf7d0', 36), { k: 's', e: '➡️', x: 330, y: 150, m: 60 }, et('p', 'Girafa', 460, 150, '#fecdd3', 36)] } },
  { c: 'B', poza: 'arata', t: 'O etichetă este o vorbă care spune că cineva este într-un fel, mereu. De exemplu: Tu ești cel mai încet din clasă. Sau: Tu nu știi niciodată nimic.', s: { obiecte: [et('e1', '🏷️ cel mai încet', 312, 110, '#fecdd3', 28), et('e2', '🏷️ nu știe niciodată nimic', 312, 210, '#fecdd3', 28)] } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce doare o etichetă? Sunt doar niște cuvinte.' },
  { c: 'B', poza: 'arata', t: 'Eticheta e nedreaptă, pentru că un om nu este doar un lucru. Cel care azi greșește mâine poate reuși. Dar dacă auzi mereu aceeași etichetă, începi să crezi că e adevărată și nu mai încerci.', s: { obiecte: [{ k: 'om', e: '🧒', x: 312, y: 150, m: 140, cls: 'pulseaza' }] } },
  { c: 'B', q: { text: 'Ce este o etichetă?', var: ['o vorbă care spune că cineva e mereu într-un fel', 'numele adevărat al cuiva', 'un compliment sincer'], corect: 'o vorbă care spune că cineva e mereu într-un fel', bine: 'Corect! Și o etichetă poate opri un copil să mai încerce.', rau: 'O etichetă îl închide pe cineva într-o singură vorbă, de exemplu: Tu nu știi nimic.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cei care râd cred adesea că e doar o glumă. Dar o glumă e glumă doar dacă râde și cel despre care e vorba. Când el se simte rău, nu mai e glumă.', s: { obiecte: [et('g', '😄 glumă = râdem toți', 312, 110, '#bbf7d0', 26), et('ng', '😢 unul suferă = nu e glumă', 312, 210, '#fecdd3', 26)] } },
  { c: 'B', poza: 'arata', t: 'Copilul numit cu o poreclă urâtă poate simți tristețe, rușine, furie sau singurătate. Unii nu mai vor să vină la școală. Cuvintele nu se văd, dar dor.', s: { obiecte: SIMTE } },
  { c: 'B', q: { text: 'Când o poreclă este doar o glumă?', var: ['când râde cu plăcere și cel numit așa', 'când râde toată clasa', 'mereu, oricum ar fi'], corect: 'când râde cu plăcere și cel numit așa', bine: 'Bravo! Dacă celălalt suferă, nu mai e glumă.', rau: 'Râsul celorlalți nu face o poreclă să fie glumă. Contează ce simte cel numit așa.' }, s: { obiecte: SIMTE } },
  { c: 'B', poza: 'arata', t: 'Unele nume de alint sunt prietenoase, de exemplu când bunica îți spune puiule. Ele sunt bune doar dacă îți plac și ție. Dacă nu-ți place un nume, ai dreptul să spui asta.', s: { obiecte: [{ k: 'b', e: '👵', x: 200, y: 150, m: 110 }, et('al', '💛 alint care îmi place', 430, 150, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'De ce este nedreaptă o etichetă?', var: ['pentru că un om nu este doar un lucru', 'pentru că e prea lungă', 'pentru că e scrisă greșit'], corect: 'pentru că un om nu este doar un lucru', bine: 'Corect! Cine greșește azi poate reuși mâine.', rau: 'O etichetă îl închide pe cineva într-o singură vorbă. Dar un om este mult mai mult de atât.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă cineva îmi spune mie o poreclă urâtă? Ce fac?' },
  { c: 'B', poza: 'arata', t: 'Spui calm și clar: Nu-mi place să mi se spună așa. Numele meu este... Nu răspunzi cu altă poreclă. Te îndepărtezi. Dacă se repetă, ceri ajutorul unui adult: învățătorul sau părinții.', s: { obiecte: FAC } },
  { c: 'B', poza: 'arata', t: 'Să ceri ajutor nu înseamnă să pârăști. Pârâtul vrea să-i facă probleme cuiva. Cererea de ajutor vrea să oprească ceva ce doare.', s: { obiecte: [et('ca', '🙋 cer ajutor = opresc ce doare', 312, 150, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Un coleg îți spune o poreclă urâtă. Ce e bine să faci?', var: ['spun calm că nu-mi place și, dacă se repetă, cer ajutor', 'îi spun și eu o poreclă și mai urâtă', 'plâng singur și nu spun nimănui'], corect: 'spun calm că nu-mi place și, dacă se repetă, cer ajutor', bine: 'Perfect! Așa te aperi fără să rănești pe nimeni.', rau: 'O altă poreclă face cearta mai mare, iar tăcerea te lasă singur. Spui calm ce simți și ceri ajutor.' }, s: { obiecte: FAC } },
  { c: 'B', poza: 'arata', t: 'Și dacă vezi că altcuiva i se spune o poreclă? Nu râzi și nu o repeți. Stai lângă colegul tău, ca să nu se simtă singur. Și spui unui adult.', s: { obiecte: MARTOR } },
  { c: 'B', poza: 'arata', t: 'La fel facem și în mesaje sau în jocurile online. Nu scriem porecle, nu râdem de nimeni și nu trimitem mai departe glume care jignesc.', s: { obiecte: [{ k: 'm', e: '💬', x: 312, y: 150, m: 140, l: 'cuvinte frumoase și online' }] } },
  { c: 'B', poza: 'arata', t: 'Iar dacă tu ai spus cuiva o poreclă, poți repara: îți ceri scuze și îl strigi pe numele lui. Toți greșim, important e să îndreptăm.', s: { obiecte: rand([['s', '🙏', 'îmi cer scuze'], ['n', '📛', 'îi spun pe nume']], 150, { m: 120 }) } },
  { c: 'B', q: { text: 'Colegii râd de Maria și îi spun Girafa. Ce faci?', var: ['nu râd și stau lângă Maria', 'râd și eu, ca toți', 'îi spun și eu Girafa'], corect: 'nu râd și stau lângă Maria', bine: 'Corect! Un singur prieten alături contează enorm.', rau: 'Când râdem și noi, porecla doare și mai tare. Stăm lângă colegă și spunem unui adult.' }, s: { obiecte: MARTOR } },
  { c: 'B', poza: 'arata', t: 'Activitate: jocul numelor frumoase. Scrie pe un bilețel numele unui coleg și o calitate adevărată a lui. De exemplu: Maria – ne ajută mereu la desen. Apoi dă-i bilețelul. Vei vedea cum zâmbește!', s: { obiecte: [{ k: 'bl', e: '📝', x: 312, y: 120, m: 120 }, et('ex', 'Maria – ne ajută mereu la desen', 312, 270, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'I-am scris Mariei: ne ajuți mereu la desen și ești o colegă bună. A zâmbit!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare are un nume, și cuvintele noastre pot răni sau pot ajuta.', s: { obiecte: [], card: { titlu: '⭐ Fără porecle și etichete', randuri: ['Îi strig pe toți pe numele lor', 'E glumă doar dacă râde și celălalt', 'Mi se spune o poreclă: spun calm că nu-mi place', 'Văd o poreclă: nu râd, ajut, spun unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Poreclele și etichetele dor. Îi strigăm pe toți pe nume și cerem ajutor când cineva e jignit.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🏷️ O poreclă urâtă...', 'poate răni', ['face mereu bine', 'nu contează']),
    e('O etichetă spune că cineva...', 'e mereu într-un fel', ['are un nume frumos', 'a câștigat un premiu']),
    e('O glumă e glumă doar dacă...', 'râde și cel despre care e vorba', ['râde toată clasa', 'e spusă tare']),
    e('Cineva îți spune o poreclă urâtă. Tu...', 'spui calm că nu-ți place', ['răspunzi cu altă poreclă', 'îl împingi']),
    e('Să ceri ajutorul unui adult înseamnă...', 'să oprești ceva ce doare', ['să pârăști', 'să fii slab']),
    e('Vezi că un coleg e poreclit. Tu...', 'nu râzi și stai lângă el', ['râzi și tu', 'repeți porecla']),
    e('Ai spus cuiva o poreclă. Poți să...', 'îți ceri scuze', ['râzi mai tare', 'găsești alta']),
    e('Un nume de alint e bun doar dacă...', 'îi place celui numit așa', ['îl spune toată lumea', 'e lung']),
    e('Copilul poreclit poate simți...', 'tristețe și rușine', ['doar bucurie', 'nimic']),
    e('Cel mai frumos e să-i strigăm pe colegi...', 'pe numele lor', ['cu porecle', 'cu etichete']),
  ];
}
