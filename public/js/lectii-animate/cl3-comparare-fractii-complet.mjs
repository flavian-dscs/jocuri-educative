// Matematică, clasa a III-a (varianta Completă): compararea și ordonarea fracțiilor cu același numitor: semnele de comparare,
// regula numărătorilor, ordinea crescătoare și descrescătoare, fracția aflată între alte două, comparația cu întregul
// (subunitară, echiunitară, mai mult decât un întreg), capcanele (întregi diferiți, numitori diferiți, semnul întors),
// aplicații: cine a citit mai mult, cât mai lipsește până la întreg, cu cât mai mult. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-comparare-fractii-complet', baza: 'cl3-comparare-fractii', titlu: 'Comparăm și ordonăm fracții cu același numitor', icon: '🍫', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-comparare-fractii-acelasi-numitor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o bandă (ciocolată) împărțită în `n` părți egale, din care `k` sunt colorate; `W` = lățimea
const banda = (n, k, f = '#f97316', W = 300) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 40">${Array.from({ length: n }, (_, i) => `<rect x="${(i * W) / n + 1}" y="2" width="${W / n - 2}" height="36" rx="3" fill="${i < k ? f : '#78350f'}" stroke="#fef3c7" stroke-width="2"/>`).join('')}</svg>`)}`;
// o bandă cu numele (stânga) și fracția scrisă (dreapta)
const fr = (k, n, num, y, nume = '', f, lum = false) => [
  ...(nume ? [{ k: `nm${k}`, w: nume, m: 24, x: 80, y, c: '#fde68a' }] : []),
  { k: `b${k}`, img: banda(n, num, f), m: 300, h: 40, x: 300, y },
  { k: `f${k}`, w: `${num}/${n}`, box: true, bg: '#fde68a', m: 28, x: 515, y, lumina: lum },
];
// mai multe fracții cu același numitor, una sub alta; `ordine` = în ce ordine le așezăm (crescător, descrescător sau cum sunt date)
const lista = (p, n, numeratori, ordine = 'dat', f = '#60a5fa') => {
  const sortat = ordine === 'cresc' ? [...numeratori].sort((a, b) => a - b) : ordine === 'desc' ? [...numeratori].sort((a, b) => b - a) : numeratori;
  return numeratori.flatMap((num) => fr(`${p}${num}`, n, num, 55 + sortat.indexOf(num) * 66, '', f));
};
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
// un întreg mare (tort) și unul mic (prăjitură), fiecare cu opt felii
const TORTURI = [
  { k: 'tort', e: '🎂', m: 130, x: 170, y: 120 }, eticheta('lt', 'tort mare: 3/8', 170, 250, '#fed7aa', 24),
  { k: 'praj', e: '🧁', m: 60, x: 454, y: 140 }, eticheta('lp', 'brioșă: 5/8', 454, 250, '#bfdbfe', 24),
];
const CARTI = [['Ana', 7, 0], ['Mihai', 4, 1], ['Ioana', 9, 2]];
const carti = (lum = -1) => CARTI.flatMap(([nume, num, i]) => fr(`c${i}`, 10, num, 80 + i * 90, nume, '#22c55e', i === lum));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm fracții care au același numitor și le punem în ordine. Vom afla și cum stă o fracție față de întreg.' },
  { c: 'C', poza: 'gandeste', t: 'Știu ce sunt numitorul și numărătorul. Dar cum aflu repede care fracție este mai mare?' },
  { c: 'B', poza: 'arata', t: 'Întâi ne amintim. Numitorul, scris jos, arată în câte părți egale am împărțit întregul. Numărătorul, scris sus, arată câte părți am luat.', s: { obiecte: [...fr('a', 5, 3, 130), eticheta('n1', 'sus: numărătorul, câte părți am luat', 312, 220, '#fed7aa'), eticheta('n2', 'jos: numitorul, în câte părți egale', 312, 280)] } },
  { c: 'B', poza: 'arata', t: 'Când comparăm, folosim trei semne: mai mare, mai mic și egal. Vârful semnului arată mereu spre numărul mai mic, iar partea deschisă spre cel mai mare.', s: { obiecte: [], creta: ['7 > 4   mai mare', '4 < 7   mai mic', '6 = 6   egal'], cretaY: 120 } },
  { c: 'B', q: { text: '3 … 8. Ce semn punem?', rostit: 'Compară trei cu opt. Ce semn punem între ele?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Trei este mai mic decât opt, iar vârful semnului arată spre trei.', rau: 'Trei este mai mic decât opt. Punem semnul mai mic, cu vârful spre trei, numărul mai mic.' }, s: { creta: ['3 … 8'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum fracțiile. Avem două ciocolate la fel, fiecare cu opt pătrățele egale. Dana mănâncă trei optimi, iar Radu cinci optimi.', s: { obiecte: [...fr('d', 8, 3, 110, 'Dana'), ...fr('r', 8, 5, 200, 'Radu')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ambele ciocolate sunt împărțite în opt părți egale, deci toate pătrățelele au aceeași mărime. Câștigă cine are mai multe pătrățele. Cinci optimi este mai mult decât trei optimi.', s: { obiecte: [...fr('d', 8, 3, 110, 'Dana'), ...fr('r', 8, 5, 200, 'Radu', undefined, true)], creta: ['5/8 > 3/8'], cretaY: 290 } },
  { c: 'B', poza: 'bucuros', t: 'Iată regula. Dintre două fracții cu același numitor, este mai mare fracția care are numărătorul mai mare. Comparăm doar numerele de sus.', s: { obiecte: [], creta: ['același numitor:', '!numărătorul mai mare = fracția mai mare', '5/8 > 3/8, pentru că 5 > 3'], cretaY: 120 } },
  { c: 'B', q: { text: 'Care e mai mare: 4/9 sau 7/9?', rostit: 'Care fracție este mai mare: patru noimi sau șapte noimi?', var: ['7/9', '4/9'], corect: '7/9', bine: 'Bravo! Numitorul este același, nouă, iar șapte este mai mare decât patru.', rau: 'Numitorii sunt egali, deci comparăm numărătorii. Șapte este mai mare decât patru, așa că șapte noimi este mai mare.' }, s: { obiecte: [...fr('a', 9, 4, 120), ...fr('b', 9, 7, 210)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă și numărătorii sunt egali, fracțiile sunt egale. Trei șeptimi este egal cu trei șeptimi: aceleași părți, la fel de multe.', s: { obiecte: [...fr('e1', 7, 3, 120), ...fr('e2', 7, 3, 210)], creta: ['3/7 = 3/7'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum ordonăm mai multe fracții. Ordinea crescătoare merge de la cea mai mică la cea mai mare. Avem cinci șesimi, o șesime, patru șesimi și două șesimi.', s: { obiecte: lista('s', 6, [5, 1, 4, 2]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne uităm doar la numărători și îi punem în ordine: unu, doi, patru, cinci. Ordinea crescătoare este: o șesime, două șesimi, patru șesimi, cinci șesimi.', s: { obiecte: lista('s', 6, [5, 1, 4, 2], 'cresc') } },
  { c: 'B', poza: 'arata', t: 'Ordinea descrescătoare merge invers, de la cea mai mare la cea mai mică. O obținem citind lista crescătoare de la coadă: cinci șesimi, patru șesimi, două șesimi, o șesime.', s: { obiecte: lista('s', 6, [5, 1, 4, 2], 'desc') } },
  { c: 'B', q: { text: 'Ordonăm descrescător: 3/10, 9/10, 6/10. Care e prima?', rostit: 'Ordonăm descrescător trei zecimi, nouă zecimi și șase zecimi. Care fracție este prima?', var: ['9/10', '3/10', '6/10'], corect: '9/10', bine: 'Corect! Descrescător începe cu cea mai mare. Nouă este cel mai mare numărător.', rau: 'Ordinea descrescătoare începe cu cea mai mare fracție. Cel mai mare numărător este nouă, deci prima este nouă zecimi.' }, s: { obiecte: [], creta: ['3/10   9/10   6/10'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu. Pe tablă sunt două noimi și cinci noimi. Ce semn pui între ele?', s: { obiecte: [...fr('a', 9, 2, 120), ...fr('b', 9, 5, 210)], creta: ['2/9 … 5/9'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Numitorul este nouă la amândouă. Doi este mai mic decât cinci, deci pun semnul mai mic.', s: { creta: ['2/9 < 5/9'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Acum citește cu voce tare ce ai scris: două noimi este mai mic decât cinci noimi. Sună adevărat, deci semnul e bine pus. Așa facem mereu proba.' },
  { c: 'B', poza: 'arata', t: 'Încă una. Ordonează crescător: patru șeptimi, o șeptime, șase șeptimi și trei șeptimi.', s: { obiecte: lista('t', 7, [4, 1, 6, 3], 'dat', '#22c55e'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Numărătorii sunt patru, unu, șase și trei. În ordine: unu, trei, patru, șase. Deci o șeptime, trei șeptimi, patru șeptimi, șase șeptimi.', s: { obiecte: lista('t', 7, [4, 1, 6, 3], 'cresc', '#22c55e') } },
  { c: 'B', q: { text: 'Care fracție stă între 3/8 și 5/8?', rostit: 'Care fracție stă între trei optimi și cinci optimi?', var: ['4/8', '6/8', '2/8'], corect: '4/8', bine: 'Bravo! Patru este între trei și cinci, deci patru optimi stă între cele două fracții.', rau: 'Căutăm un numărător mai mare decât trei și mai mic decât cinci. Acesta este patru: patru optimi.' }, s: { obiecte: [], creta: ['3/8 < ? < 5/8'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum punem fracțiile lângă întreg. Întregul împărțit în cinci părți înseamnă cinci cincimi. Trei cincimi are numărătorul mai mic decât numitorul, deci este mai mică decât întregul. O numim fracție subunitară.', s: { obiecte: [...fr('u', 5, 3, 110, '', '#22c55e'), ...fr('i', 5, 5, 200, '', '#22c55e', true), eticheta('l1', '5/5 = 1 întreg', 300, 280, '#bbf7d0', 26)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când numărătorul este egal cu numitorul, fracția este egală cu întregul și se numește echiunitară. Iar dacă numărătorul e mai mare, ca la șase cincimi, avem mai mult decât un întreg: o ciocolată întreagă și încă o bucată.', s: { obiecte: [{ k: 'b6a', img: banda(5, 5, '#22c55e'), m: 300, h: 40, x: 210, y: 130 }, { k: 'b6b', img: banda(5, 1, '#22c55e'), m: 300, h: 40, x: 210, y: 190 }, eticheta('l6', '6/5', 450, 160, '#fde68a', 30), eticheta('l7', 'mai mult decât 1 întreg', 312, 270, '#fed7aa', 24)] } },
  { c: 'B', q: { text: 'Compară: 7/7 … 1 întreg', rostit: 'Compară șapte șeptimi cu un întreg. Ce semn punem?', var: ['=', '<', '>'], corect: '=', bine: 'Perfect! Șapte șeptimi înseamnă toate cele șapte părți, adică exact un întreg.', rau: 'Numărătorul este egal cu numitorul: am luat toate cele șapte părți. Asta este exact un întreg, deci punem semnul egal.' }, s: { obiecte: [], creta: ['7/7 … 1'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: întregii trebuie să fie la fel de mari. Trei optimi dintr-un tort mare pot fi mai mult decât cinci optimi dintr-o brioșă mică. Regula merge doar pentru același întreg sau pentru întregi egali.', s: { obiecte: TORTURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: regula cu numărătorii merge doar când numitorii sunt egali. Uite o doime și o zecime. Numitorul zece pare mare, dar bucata e mică, pentru că am tăiat întregul în zece părți.', s: { obiecte: [...fr('h', 2, 1, 120, '', '#f97316'), ...fr('z', 10, 1, 210, '', '#f97316')], creta: [] } },
  { c: 'B', q: { text: 'Care bucată e mai mare: 1/2 sau 1/10?', rostit: 'Din aceeași ciocolată, care bucată este mai mare: o doime sau o zecime?', var: ['1/2', '1/10'], corect: '1/2', bine: 'Bravo! Când tai în două, bucata e mult mai mare decât când tai în zece.', rau: 'Cu cât tăiem întregul în mai multe părți, cu atât fiecare parte e mai mică. O doime este mai mare decât o zecime.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: semnul întors. Matei a scris că cinci noimi este mai mare decât opt noimi. Citim cu voce tare și ne dăm seama că sună greșit.', s: { obiecte: [], creta: ['Matei: 5/9 > 8/9'], cretaY: 150 } },
  { c: 'B', q: { text: 'Matei: 5/9 > 8/9. Are dreptate?', rostit: 'Matei a scris că cinci noimi este mai mare decât opt noimi. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Cinci este mai mic decât opt, deci cinci noimi este mai mic decât opt noimi. Semnul trebuia întors.', rau: 'Nu are dreptate. Numitorii sunt egali, iar cinci este mai mic decât opt. Corect este: cinci noimi mai mic decât opt noimi.' }, s: { creta: ['Matei: 5/9 > 8/9', 'corect: 5/9 < 8/9'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Trei copii citesc aceeași carte, cu zece capitole la fel de lungi. Ana a citit șapte zecimi, Mihai patru zecimi, iar Ioana nouă zecimi din carte.', s: { obiecte: carti(), creta: [] } },
  { c: 'B', q: { text: 'Cine a citit cel mai puțin?', rostit: 'Cine a citit cel mai puțin din carte?', var: ['Mihai', 'Ana', 'Ioana'], corect: 'Mihai', bine: 'Bravo! Patru zecimi are cel mai mic numărător. Ordinea crescătoare este: Mihai, Ana, Ioana.', rau: 'Toate fracțiile au numitorul zece. Cel mai mic numărător este patru, al lui Mihai. El a citit cel mai puțin.' }, s: { obiecte: carti(1) } },
  { c: 'B', q: { text: 'Câte zecimi îi mai trebuie lui Mihai ca să termine cartea?', rostit: 'Ce parte din carte mai are de citit Mihai ca să o termine?', var: ['6/10', '4/10', '10/10'], corect: '6/10', bine: 'Corect! Toată cartea înseamnă zece zecimi. Zece minus patru egal șase, deci îi mai trebuie șase zecimi.', rau: 'Toată cartea înseamnă zece zecimi. Mihai a citit patru, deci mai are șase zecimi.' } },
  { c: 'B', poza: 'arata', t: 'Putem spune și cu cât a citit Ioana mai mult decât Ana. Nouă zecimi și șapte zecimi au aceeași mărime a părților, deci scădem numărătorii: nouă minus șapte egal doi. Ioana a citit cu două zecimi mai mult.', s: { obiecte: carti(2), creta: ['9/10 − 7/10 = 2/10'], cretaY: 360 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor, compar numărătorii. Pentru ordine, așez numărătorii crescător sau descrescător. Și verific semnul citindu-l cu voce tare.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm fracțiile cu același numitor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții cu același numitor', randuri: ['Același numitor: toate părțile sunt la fel de mari.', 'Mai mare este fracția cu numărătorul mai mare: cinci optimi este mai mare decât trei optimi.', 'Crescător: de la mică la mare. Descrescător: de la mare la mică.', 'Numărătorul egal cu numitorul înseamnă un întreg.', 'Comparăm doar părți din același întreg și citim semnul cu voce tare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Când numitorii sunt egali, compară numărătorii. Numărătorul egal cu numitorul înseamnă un întreg.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Mai mare: 5/7 sau 2/7?', 'Care este mai mare: cinci șeptimi sau două șeptimi?', '5/7', ['2/7']),
    b('3/8 … 7/8. Ce semn?', 'Compară trei optimi cu șapte optimi. Ce semn punem între ele?', '<', ['>', '=']),
    b('6/6 înseamnă…', 'Ce înseamnă șase șesimi?', 'un întreg', ['o jumătate', 'o șesime']),
    // mediu
    e('Crescător: 5/9, 2/9, 8/9. Care este prima?', 'Ordonăm crescător cinci noimi, două noimi și opt noimi. Care fracție este prima?', '2/9', ['8/9', '5/9'], 'Crescător începe cu cea mai mică fracție, adică cea cu numărătorul cel mai mic.'),
    e('Care fracție stă între 4/10 și 6/10?', 'Care fracție stă între patru zecimi și șase zecimi?', '5/10', ['3/10', '7/10']),
    e('Care fracție este mai mare decât un întreg?', 'Care dintre aceste fracții este mai mare decât un întreg?', '7/6', ['6/6', '5/6'], 'Mai mult decât un întreg înseamnă numărătorul mai mare decât numitorul.'),
    // de gândire
    e('🍕 Ana 3/8, Dan 5/8 din aceeași pizza. Ce parte a rămas?', 'Ana a mâncat trei optimi dintr-o pizza, iar Dan cinci optimi din aceeași pizza. Ce parte din pizza a rămas?', 'nimic', ['2/8', '1/8'], 'Adună numărătorii și compară cu întregul, opt optimi.'),
    e('▢/9 < 4/9. Câte numere nenule pot sta în căsuță?', 'O fracție cu numitorul nouă este mai mică decât patru noimi. Câte numere, în afară de zero, pot fi la numărător?', 3, [4, 5], 'Numărătorul trebuie să fie mai mic decât patru. Numără-le, fără zero.'),
  ];
}
