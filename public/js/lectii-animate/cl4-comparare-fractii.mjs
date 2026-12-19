// Matematică, clasa a IV-a: Compararea și ordonarea fracțiilor: același numitor (recapitulare), același numărător (numitorul mai mic
// înseamnă părți mai mari), comparația cu întregul (mai mică, egală, mai mare decât 1) și întregul ca reper între două fracții,
// ordonarea fracțiilor cu același numărător. Fără aducere la același numitor. Comparația cu același numitor e în cl3-comparare-fractii. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-fractii', titlu: 'Compararea și ordonarea fracțiilor', icon: '🥧', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-fractii'] };
export const CAPITOLE = ['Pornim', 'Același numitor', 'Același numărător', 'Întregul și ordinea', 'Regula'];

const svg = (corp, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corp}</svg>`)}`;
const GOL = '#fef3c7', W = 230, SPATIU = 12;
// fracția k/n desenată pe benzi la fel de lungi (fiecare bandă = un întreg, împărțit în n părți egale);
// dacă k > n, se desenează încă o bandă alături; primele k părți sunt colorate
const benzi = (n, k, f) => {
  const intregi = Math.max(1, Math.ceil(k / n)), L = intregi * W + (intregi - 1) * SPATIU;
  const parti = Array.from({ length: intregi * n }, (_, i) => {
    const j = Math.floor(i / n), p = i % n;
    return `<rect x="${j * (W + SPATIU) + (p * W) / n + 1}" y="2" width="${W / n - 2}" height="36" rx="3" fill="${i < k ? f : GOL}" stroke="#7c2d12" stroke-width="2"/>`;
  });
  return { img: svg(parti.join(''), `0 0 ${L} 40`), L };
};
// un rând pe tablă: fracția scrisă în stânga (cu numele dedesubt), apoi benzile, aliniate la stânga (x = 100)
const fr = (key, n, k, y, { nume, f = '#f97316', lum = false } = {}) => {
  const { img, L } = benzi(n, k, f);
  return [{ k: `f${key}`, w: `${k}/${n}`, box: true, bg: '#fde68a', m: 26, x: 52, y, l: nume, lumina: lum }, { k: `b${key}`, img, m: L, h: 40, x: 100 + L / 2, y }];
};
// fracții cu numărătorul 1, una sub alta; `ordine` = numitorii în ordinea în care îi așezăm
const UNITARE = [2, 8, 4, 3];
const unitare = (ordine = UNITARE) => UNITARE.flatMap((n) => fr(`u${n}`, n, 1, 60 + ordine.indexOf(n) * 66, { f: '#60a5fa' }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm și ordonăm fracții. Pe lângă regula pe care o știi deja, învățăm încă două: una pentru același numărător și una cu ajutorul întregului.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am comparat fracții cu același numitor. Dar dacă numitorii sunt diferiți?' },

  // Același numitor
  { cap: 1, c: 'B', poza: 'arata', t: 'Desenăm mereu întregii la fel de mari: benzi la fel de lungi. Întâi regula veche. La trei optimi și cinci optimi, bucățile sunt la fel de mari, deci e mai mare fracția cu mai multe bucăți.', s: { obiecte: [...fr('a', 8, 3, 120), ...fr('b', 8, 5, 220, { lum: true })], creta: ['5/8 > 3/8'], cretaY: 300 } },
  { c: 'B', q: { text: '4/7 … 6/7. Ce semn punem?', rostit: 'Compară patru șeptimi cu șase șeptimi. Ce semn punem între ele?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Numitorul este același, șapte, iar patru este mai mic decât șase.', rau: 'Numitorii sunt egali, deci comparăm numărătorii. Patru este mai mic decât șase, așa că punem semnul mai mic.' }, s: { obiecte: [...fr('a', 7, 4, 120), ...fr('b', 7, 6, 220)], creta: ['4/7 … 6/7'], cretaY: 300 } },

  // Același numărător
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ceva nou. Dan și Eva au două ciocolate la fel. Dan își împarte ciocolata în trei părți egale, iar Eva pe a ei în șase. Fiecare mănâncă o singură bucată.', s: { obiecte: [...fr('a', 3, 1, 120, { nume: 'Dan' }), ...fr('b', 6, 1, 220, { nume: 'Eva' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bucata lui Dan este mai mare! Cu cât împărțim întregul în mai multe părți, cu atât fiecare parte este mai mică. O treime este mai mare decât o șesime.', s: { obiecte: [...fr('a', 3, 1, 120, { nume: 'Dan', lum: true }), ...fr('b', 6, 1, 220, { nume: 'Eva' })], creta: ['1/3 > 1/6'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'La fel când luăm mai multe bucăți. La două cincimi și două zecimi avem câte două bucăți, dar cincimile sunt mai mari. Regula: la același numărător, este mai mare fracția cu numitorul mai mic.', s: { obiecte: [...fr('a', 5, 2, 110, { lum: true }), ...fr('b', 10, 2, 190)], creta: ['2/5 > 2/10', '!același numărător: numitorul mai mic → fracția mai mare'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care e mai mare: 3/4 sau 3/8?', rostit: 'Care fracție este mai mare: trei pătrimi sau trei optimi?', var: ['3/4', '3/8'], corect: '3/4', bine: 'Corect! Numărătorii sunt egali, trei. Pătrimile sunt bucăți mai mari decât optimile, deci trei pătrimi este mai mare.', rau: 'Avem câte trei bucăți, dar o pătrime este mai mare decât o optime. Numitorul mai mic înseamnă bucăți mai mari: trei pătrimi.' }, s: { obiecte: [...fr('a', 4, 3, 120), ...fr('b', 8, 3, 220)], creta: [] } },
  { c: 'B', q: { text: '2/9 … 2/5. Ce semn punem?', rostit: 'Compară două noimi cu două cincimi. Ce semn punem între ele?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Numărătorii sunt egali. Noimile sunt mai mici decât cincimile, deci două noimi este mai mic decât două cincimi.', rau: 'La același numărător, mai mare este fracția cu numitorul mai mic. Cinci este mai mic decât nouă, deci două cincimi este mai mare. Punem semnul mai mic.' }, s: { obiecte: [], creta: ['2/9 … 2/5'], cretaY: 150 } },

  // Întregul și ordinea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum comparăm cu întregul. La trei cincimi, numărătorul este mai mic decât numitorul, deci banda nu este plină. Fracția este mai mică decât un întreg.', s: { obiecte: fr('a', 5, 3, 100, { f: '#22c55e' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cinci cincimi umple exact banda: este egală cu un întreg. Șapte cincimi umple o bandă întreagă și încă două părți din a doua: este mai mare decât un întreg.', s: { obiecte: [...fr('a', 5, 3, 100, { f: '#22c55e' }), ...fr('b', 5, 5, 180, { f: '#22c55e' }), ...fr('c', 5, 7, 260, { f: '#22c55e' })], creta: ['3/5 < 1     5/5 = 1     7/5 > 1'], cretaY: 330 } },
  { c: 'B', q: { text: 'Care fracție este mai mare decât un întreg?', var: ['9/8', '8/8', '7/8'], corect: '9/8', bine: 'Bravo! La nouă optimi, numărătorul este mai mare decât numitorul: un întreg și încă o optime.', rau: 'Mai mare decât un întreg înseamnă numărătorul mai mare decât numitorul. Nouă este mai mare decât opt: nouă optimi.' }, s: { obiecte: [], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu sunt la fel nici numitorii, nici numărătorii? De exemplu, trei pătrimi și șase cincimi?', s: { obiecte: [...fr('a', 4, 3, 120), ...fr('b', 5, 6, 220)] } },
  { c: 'B', poza: 'arata', t: 'Atunci ne ajutăm de întreg. Trei pătrimi este mai mică decât un întreg, iar șase cincimi este mai mare decât un întreg. Deci trei pătrimi este mai mică decât șase cincimi.', s: { creta: ['3/4 < 1 < 6/5'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care e mai mare: 7/8 sau 9/7?', rostit: 'Care fracție este mai mare: șapte optimi sau nouă șeptimi?', var: ['9/7', '7/8'], corect: '9/7', bine: 'Corect! Șapte optimi este mai mică decât un întreg, iar nouă șeptimi este mai mare decât un întreg.', rau: 'Comparăm fiecare fracție cu întregul. Șapte optimi nu ajunge la un întreg, iar nouă șeptimi trece de el. Nouă șeptimi este mai mare.' }, s: { obiecte: [], creta: ['7/8 … 9/7'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum ordonăm. Avem patru fracții cu același numărător: o doime, o optime, o pătrime și o treime. Le așezăm crescător, de la cea mai mică la cea mai mare.', s: { obiecte: unitare(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cea mai mică este fracția cu numitorul cel mai mare: o optime. Ordinea crescătoare este: o optime, o pătrime, o treime, o doime. Numitorii merg invers: opt, patru, trei, doi.', s: { obiecte: unitare([8, 4, 3, 2]), creta: ['1/8 < 1/4 < 1/3 < 1/2'], cretaY: 330 } },
  { c: 'B', q: { text: 'Crescător: 5/6, 5/9, 5/7. Care este prima?', rostit: 'Ordonăm crescător cinci șesimi, cinci noimi și cinci șeptimi. Care fracție este prima?', var: ['5/9', '5/7', '5/6'], corect: '5/9', bine: 'Bravo! Numărătorii sunt egali, iar cel mai mare numitor, nouă, dă bucățile cele mai mici. Ordinea este: cinci noimi, cinci șeptimi, cinci șesimi.', rau: 'Crescător începe cu cea mai mică. La același numărător, cea mai mică are numitorul cel mai mare: cinci noimi.' }, s: { obiecte: [], creta: ['5/6   5/9   5/7'], cretaY: 150 } },
  { c: 'B', q: { text: '💧 Ioana a băut 3/4 de sticlă, Matei 4/4, Radu 5/4. Cine a băut cel mai mult?', rostit: 'Fiecare copil are câte două sticle de apă la fel. Ioana a băut trei pătrimi de sticlă, Matei patru pătrimi, iar Radu cinci pătrimi. Cine a băut cel mai mult?', var: ['Radu', 'Matei', 'Ioana'], corect: 'Radu', bine: 'Corect! Cinci pătrimi este mai mult decât un întreg: o sticlă întreagă și încă un sfert. Ordinea crescătoare este: Ioana, Matei, Radu.', rau: 'Același numitor, patru, deci comparăm numărătorii. Cinci este cel mai mare: Radu a băut o sticlă întreagă și încă un sfert.' }, s: { obiecte: [...fr('i', 4, 3, 100, { nume: 'Ioana', f: '#60a5fa' }), ...fr('m', 4, 4, 190, { nume: 'Matei', f: '#60a5fa' }), ...fr('r', 4, 5, 280, { nume: 'Radu', f: '#60a5fa' })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor compar numărătorii. La același numărător, câștigă numitorul mai mic. Iar întregul mă ajută când nicio regulă nu se potrivește.', s: { obiecte: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm fracțiile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm fracțiile', randuri: ['Același numitor: câștigă numărătorul mai mare.', 'Același numărător: câștigă numitorul mai mic.', 'Numărătorul mai mic decât numitorul: sub un întreg.', 'Numărătorul egal cu numitorul: exact un întreg.', 'Numărătorul mai mare decât numitorul: peste un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La același numitor, compară numărătorii. La același numărător, mai mare e fracția cu numitorul mai mic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Mai mare: 5/9 sau 8/9?', 'Care este mai mare: cinci noimi sau opt noimi?', '8/9', ['5/9']),
    e('Mai mare: 1/5 sau 1/7?', 'Care este mai mare: o cincime sau o șeptime?', '1/5', ['1/7']),
    e('4/10 … 4/6. Ce semn?', 'Compară patru zecimi cu patru șesimi. Ce semn punem între ele?', '<', ['>', '=']),
    e('6/6 … 1. Ce semn?', 'Compară șase șesimi cu un întreg. Ce semn punem?', '=', ['<', '>'], 'Numărătorul egal cu numitorul înseamnă exact un întreg.'),
    e('Crescător: 2/3, 2/9, 2/5. Prima este…', 'Ordonăm crescător două treimi, două noimi și două cincimi. Care fracție este prima?', '2/9', ['2/3', '2/5']),
    e('Mai mare: 5/6 sau 7/4?', 'Care este mai mare: cinci șesimi sau șapte pătrimi?', '7/4', ['5/6'], 'Compară fiecare fracție cu un întreg.'),
  ];
}
