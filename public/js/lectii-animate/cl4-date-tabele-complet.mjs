// Matematică, clasa a IV-a (varianta Completă): Date în tabele, analiză și interpretare, pe larg – colectăm datele printr-un sondaj
// (o întrebare clară, un vot de fiecare, proba colectării), le organizăm într-un tabel cu două intrări (capul de tabel, prima coloană,
// celula), totalurile pe rânduri și pe coloane și totalul general verificat pe două căi; termenii analizei: a analiza, a interpreta,
// concluzia, criteriul, a extrage, a sorta; analizăm (câștigătorul pe clase și în total, cu câte, de câte ori), extragem după criteriu
// și sortăm (și numere egale); capcane: concluzia care nu reiese din tabel, sortarea numerelor mari după prima cifră, „peste” și
// „cel puțin”; aplicăm: celula pătată de cerneală aflată din total (cu probă), celula goală și celula cu zero, extragerea după
// criteriu și decizia organizatorilor. Varianta De bază: cl4-date-tabele. Date originale. Profesor: Cifo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-date-tabele-complet', baza: 'cl4-date-tabele', titlu: 'Date în tabele: analiză și interpretare', icon: '📑', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-date-tabele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari, cu cifrele grupate câte trei: 12 480
const fmt = (n) => (typeof n === 'number' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n);
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// Desenează un tabel (SVG). W = lățimile coloanelor; cap = colorează capul de tabel și prima coloană; col = o coloană colorată;
// rand = rândurile colorate (rândurile de date numărate de la 1); cel = celulele colorate, [rând, coloană].
// Rândul și coloana „Total” sunt îngroșate și despărțite printr-o linie groasă.
const tabel = ({ antet, rows, W, H = 46, fs = 20, cap = false, col = -1, rand: rr = [], cel = [] }) => {
  const xs = W.reduce((a, w) => [...a, a[a.length - 1] + w], [0]);
  const w = xs[xs.length - 1], nr = rows.length + 1, h = nr * H;
  const colT = antet.indexOf('Total'), randT = rows.findIndex((r) => r[0] === 'Total') + 1;
  let s = `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/><rect y="${H}" width="${W[0]}" height="${h - H}" fill="${cap ? '#fed7aa' : '#f1f5f9'}"/>`;
  if (col >= 0) s += `<rect x="${xs[col]}" y="${H}" width="${W[col]}" height="${h - H}" fill="#bbf7d0"/>`;
  for (const r of rr) s += `<rect x="0" y="${r * H}" width="${w}" height="${H}" fill="#bfdbfe"/>`;
  for (const [r, c] of cel) s += `<rect x="${xs[c]}" y="${r * H}" width="${W[c]}" height="${H}" fill="#fb923c"/>`;
  const t = (r, c, v) => `<text class="c" data-r="${r}" data-c="${c}" x="${xs[c] + W[c] / 2}" y="${r * H + H / 2 + fs * 0.35}" font-size="${fs}" font-family="Arial" font-weight="${r === 0 || c === 0 || c === colT || r === randT ? 700 : 400}" text-anchor="middle" fill="${v === '?' ? '#dc2626' : '#1e293b'}">${fmt(v)}</text>`;
  antet.forEach((a, c) => (s += t(0, c, a)));
  rows.forEach((row, i) => row.forEach((v, c) => (s += t(i + 1, c, v))));
  for (let i = 0; i <= nr; i++) s += `<line x1="0" x2="${w}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 || (randT && i === randT) ? 3 : 1.5}"/>`;
  xs.forEach((x, c) => (s += `<line y1="0" y2="${h}" x1="${x}" x2="${x}" stroke="#334155" stroke-width="${c === 1 || (colT > 0 && c === colT) ? 3 : 1.5}"/>`));
  return { img: svg(s, w, h), w, h };
};
const T = (opt, x = 312, y = 210) => { const { img, w, h } = tabel(opt); const m = Math.min(560, w); return { k: 'tabel', img, x, y, m, h: Math.round((m * h) / w) }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const sum = (a) => a.reduce((x, y) => x + y, 0);
// un tabel cu două intrări, cu totaluri pe rânduri și pe coloane (dacă tot = true)
const cuTotal = (antet, date, tot) => {
  const rows = date.map((r) => [...r, ...(tot ? [sum(r.slice(1))] : [])]);
  if (tot) rows.push(['Total', ...rows[0].slice(1).map((_, j) => sum(rows.map((r) => r[j + 1])))]);
  return { antet: [...antet, ...(tot ? ['Total'] : [])], rows };
};

// sondajul „Unde vrei să mergem în excursie?”, în clasele a IV-a A (26 de elevi) și a IV-a B (28 de elevi)
const EXC = [['Munte', 9, 7], ['Peșteră', 6, 8], ['Castel', 8, 9], ['Deltă', 3, 4]];
const excursie = ({ tot = false, ...rest } = {}) => T({ ...cuTotal(['Locul', 'IV A', 'IV B'], EXC, tot), W: tot ? [140, 110, 110, 110] : [150, 130, 130], ...rest });
const TITLU = et('titlu', 'Sondaj: Unde vrei să mergem în excursie?', 312, 36, '#fde68a');

// spectatori la cinci meciuri ale echipei orașului
const MECIURI = [['meciul 1', 12480], ['meciul 2', 9875], ['meciul 3', 15300], ['meciul 4', 21050], ['meciul 5', 18600]];
const meciuri = (opt = {}) => T({ antet: ['Meciul', 'Spectatori'], rows: MECIURI, W: [150, 160], H: 44, ...opt }, 180, 220);
const TITLU2 = et('titlu', 'Spectatori la meciurile echipei', 312, 36, '#fde68a');

// biletele vândute la Festivalul de film pentru copii; duminică dimineața, celula s-a pătat cu cerneală
const FEST = [['Vineri', 1250, 2380], ['Sâmbătă', 2640, 3175], ['Duminică', 3060, 2905]];
const festival = ({ pata = true, tot = false, ...rest } = {}) => {
  const rows = FEST.map((r) => [...r, sum(r.slice(1))]);
  if (pata) rows[2][1] = '?';
  if (tot) rows.push(['Total', ...[1, 2, 3].map((j) => sum(FEST.map((_, i) => (j === 3 ? FEST[i][1] + FEST[i][2] : FEST[i][j]))))]);
  return T({ antet: ['Ziua', 'Dimineața', 'Seara', 'Total'], rows, W: [140, 140, 140, 140], ...rest });
};
const TITLU3 = et('titlu', 'Bilete la Festivalul de film pentru copii', 312, 36, '#fde68a');

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem un proiect de cercetare: colectăm date printr-un sondaj, le organizăm într-un tabel cu două intrări, le analizăm și tragem concluzii.' },
  { c: 'B', poza: 'arata', t: 'Clasele a patra A și a patra B pleacă împreună în excursie, dar unde? Am pus o singură întrebare, clară: Unde vrei să mergem? Fiecare elev a votat o singură dată, pe un bilețel.', s: { obiecte: [TITLU, ...rand([['l1', '🏔️', 'munte'], ['l2', '🦇', 'peșteră'], ['l3', '🏰', 'castel'], ['l4', '🛶', 'deltă']], 190, { m: 80 })] } },
  { c: 'C', poza: 'gandeste', t: 'În clasa a patra A suntem douăzeci și șase de elevi. Cum știm că s-au numărat bine toate bilețelele?' },
  { c: 'B', poza: 'arata', t: 'Facem proba colectării: adunăm voturile clasei. Nouă plus șase plus opt plus trei fac douăzeci și șase, exact câți elevi sunt. Niciun bilețel pierdut, niciunul în plus.', s: { obiecte: [TITLU, T({ antet: ['Locul', 'Voturi IV A'], rows: EXC.map(([l, a]) => [l, a]), W: [150, 170] }, 312, 200), et('ver', '9 + 6 + 8 + 3 = 26 de elevi', 312, 360, '#bbf7d0', 22)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'A votat și clasa a patra B. În loc de două tabele, facem unul singur, cu două intrări: pe rânduri stau locurile, iar pe coloane stau clasele.', s: { obiecte: [TITLU, excursie()] } },
  { c: 'B', poza: 'arata', t: 'Primul rând este capul de tabel: ne spune ce arată fiecare coloană. Prima coloană ne spune ce arată fiecare rând. Fiecare celulă stă la întâlnirea unui rând cu o coloană și răspunde la două întrebări: ce loc și ce clasă.', s: { obiecte: [TITLU, excursie({ cap: true })] } },
  { c: 'B', q: { text: 'Câți elevi din clasa a IV-a B vor la peșteră?', rostit: 'Câți elevi din clasa a patra B vor la peșteră?', var: [8, 6, 14], corect: 8, bine: 'Bravo! Pe rândul Peșteră, în coloana clasei a patra B, scrie opt.', rau: 'Mergem pe rândul Peșteră până la coloana clasei a patra B: acolo scrie opt. Șase sunt în a patra A.' } },
  { c: 'B', poza: 'arata', t: 'Completăm totalurile. Coloana Total arată voturile fiecărui loc, din ambele clase. Muntele: nouă plus șapte fac șaisprezece. Rândul Total, jos, arată câți elevi au votat în fiecare clasă.', s: { obiecte: [TITLU, excursie({ tot: true, col: 3 })] } },
  { c: 'B', q: { text: 'Ce număr stă în colțul din dreapta jos, la totalul general?', rostit: 'Ce număr stă în celula din colțul din dreapta jos, la totalul general?', var: [54, 26, 28], corect: 54, bine: 'Corect! Pe o cale: douăzeci și șase plus douăzeci și opt fac cincizeci și patru. Pe cealaltă: șaisprezece, paisprezece, șaptesprezece și șapte fac tot cincizeci și patru.', rau: 'Totalul general îi cuprinde pe toți: douăzeci și șase de elevi din a patra A și douăzeci și opt din a patra B, adică cincizeci și patru.' }, s: { obiecte: [TITLU, excursie({ tot: true, cel: [[5, 3]] }), et('ver', '26 + 28 = 54 · 16 + 14 + 17 + 7 = 54', 312, 375, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Acum, cuvintele analistului. A analiza înseamnă a cerceta datele: cel mai mare, cel mai mic, diferențe, totaluri. A interpreta înseamnă a spune ce înseamnă numerele. Concluzia este o propoziție adevărată, sprijinită pe date.', s: { obiecte: coloanaCuv([['a1', 'a analiza: cercetăm numerele'], ['a2', 'a interpreta: spunem ce înseamnă'], ['a3', 'concluzia: o propoziție sprijinită pe date']], 110, { bg: '#e0f2fe' }, 90) } },
  { c: 'B', poza: 'arata', t: 'Încă trei termeni. Criteriul este regula după care alegem numere, de exemplu: celulele cu cel puțin opt voturi. A extrage înseamnă a scoate din tabel doar numerele care respectă criteriul. A sorta înseamnă a le așeza crescător sau descrescător.', s: { obiecte: coloanaCuv([['a1', 'criteriul: regula după care alegem'], ['a2', 'a extrage: scoatem numerele potrivite'], ['a3', 'a sorta: le așezăm în ordine']], 110, { bg: '#bbf7d0' }, 90) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum analizezi tu, iar eu te ascult. Ce loc a câștigat în fiecare clasă? Și unde mergem în excursie?', s: { obiecte: [TITLU, excursie({ tot: true })] } },
  { c: 'C', poza: 'gandeste', t: 'În a patra A a câștigat muntele, cu nouă voturi. În a patra B a câștigat castelul, tot cu nouă. Muntele a fost primul, deci mergem pe munte!', s: { obiecte: [TITLU, excursie({ tot: true, cel: [[1, 1], [3, 2]] })] } },
  { c: 'B', poza: 'arata', t: 'Prima parte e foarte bună! Dar excursia e comună, deci decide coloana Total. Castelul are șaptesprezece voturi, muntele șaisprezece: câștigă castelul, la un singur vot. O concluzie despre toți elevii se trage din totaluri.', s: { obiecte: [TITLU, excursie({ tot: true, col: 3, cel: [[3, 3]] })] } },
  { c: 'B', q: { text: 'De câte ori mai multe voturi are peștera decât delta?', rostit: 'Peștera are paisprezece voturi, iar delta șapte. De câte ori mai multe voturi are peștera?', var: [2, 7, 21], corect: 2, bine: 'Bravo! De câte ori înseamnă împărțire: paisprezece împărțit la șapte fac doi.', rau: 'De câte ori înseamnă împărțire: paisprezece împărțit la șapte fac doi. Cu câte mai multe ar fi fost scădere: șapte.' }, s: { obiecte: [TITLU, excursie({ tot: true, cel: [[2, 3], [4, 3]] })] } },
  { c: 'B', q: { text: 'Criteriul: cel puțin 8 voturi. Câte celule cu voturi (fără totaluri) îl respectă?', rostit: 'Criteriul este: cel puțin opt voturi. Câte celule cu voturi, fără totaluri, respectă criteriul?', var: [4, 2, 3], corect: 4, bine: 'Corect! Nouă și opt în a patra A, opt și nouă în a patra B. Cel puțin opt înseamnă opt sau mai mult, deci și opt intră.', rau: 'Cel puțin opt înseamnă opt sau mai mult. Găsim nouă și opt în a patra A, opt și nouă în a patra B: patru celule.' }, s: { obiecte: [TITLU, excursie({ tot: true }), et('crit', 'criteriul: cel puțin 8', 312, 375, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Le extrag și le sortez descrescător: nouă, nouă, opt, opt. Numerele egale stau unul lângă altul.', s: { obiecte: [TITLU, excursie({ tot: true, cel: [[1, 1], [3, 1], [2, 2], [3, 2]] }), et('crit', 'descrescător: 9, 9, 8, 8', 312, 375, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! La numere egale, ordinea dintre ele nu contează. Ai extras, ai sortat și ai comparat: asta înseamnă să analizezi datele.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: concluzia care nu reiese din tabel. Dacă spunem că delta e un loc plictisitor sau că toți copiii vor la castel, nu tragem o concluzie. Tabelul arată doar câte voturi a primit fiecare loc.', s: { obiecte: [TITLU, excursie({ tot: true, col: 3 })] } },
  { c: 'B', q: { text: 'Care propoziție este o concluzie sprijinită de tabel?', var: ['delta are cele mai puține voturi', 'delta e un loc plictisitor', 'toți copiii vor la castel'], corect: 'delta are cele mai puține voturi', bine: 'Bravo! Șapte este cel mai mic total. Celelalte două propoziții spun mai mult decât arată numerele.', rau: 'Uită-te în coloana Total: delta are șapte voturi, cel mai mic număr. Că ar fi plictisitoare nu scrie nicăieri, iar la castel vor șaptesprezece elevi, nu toți.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare când sortăm numere mari. Tabelul arată spectatorii la cinci meciuri. Unii pun nouă mii opt sute șaptezeci și cinci la sfârșit, pentru că începe cu nouă. Dar are doar patru cifre, deci e cel mai mic!', s: { obiecte: [TITLU2, meciuri({ cel: [[2, 1]] }), et('r1', 'întâi numărăm cifrele', 465, 130, '#fecdd3', 22)] } },
  { c: 'B', poza: 'arata', t: 'Ordinea crescătoare corectă: întâi numărul cu patru cifre, apoi cele cu cinci cifre, comparate de la stânga la dreapta. Douăsprezece mii, cincisprezece mii, optsprezece mii, douăzeci și una de mii.', s: { obiecte: [TITLU2, meciuri(), et('r1', 'crescător:', 465, 100, '#bbf7d0', 22), et('s1', '9 875', 465, 150, '#bfdbfe'), et('s2', '12 480', 465, 200, '#bfdbfe'), et('s3', '15 300', 465, 250, '#bfdbfe'), et('s4', '18 600', 465, 300, '#bfdbfe'), et('s5', '21 050', 465, 350, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele criteriului. Peste cincisprezece mii trei sute înseamnă mai mult decât el, deci fără el. Cel puțin cincisprezece mii trei sute înseamnă el sau mai mult, deci îl cuprinde și pe el.', s: { obiecte: [TITLU2, meciuri({ cel: [[3, 1]] }), et('r1', 'peste 15 300: fără el', 465, 150, '#fecdd3'), et('r2', 'cel puțin 15 300: cu el', 465, 230, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte meciuri au avut cel puțin 15 300 de spectatori?', rostit: 'Câte meciuri au avut cel puțin cincisprezece mii trei sute de spectatori?', var: [3, 2, 5], corect: 3, bine: 'Corect! Cincisprezece mii trei sute, optsprezece mii șase sute și douăzeci și una de mii cincizeci. Cu cuvântul peste, ar fi fost doar două.', rau: 'Cel puțin îl cuprinde și pe cincisprezece mii trei sute. Deci meciul trei, meciul patru și meciul cinci: trei meciuri.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La Festivalul de film pentru copii, casa de bilete a notat biletele vândute dimineața și seara. Pe o celulă s-a vărsat cerneală! Nu mai știm câte bilete s-au vândut duminică dimineața.', s: { obiecte: [TITLU3, festival({ rand: [3] })] } },
  { c: 'B', q: { text: 'Câte bilete s-au vândut duminică dimineața?', rostit: 'Duminică s-au vândut cinci mii nouă sute șaizeci și cinci de bilete, dintre care două mii nouă sute cinci seara. Câte bilete s-au vândut dimineața?', var: ['3 060', '8 870', '3 160'], corect: '3 060', bine: 'Bravo! Din totalul zilei scădem biletele de seară: cinci mii nouă sute șaizeci și cinci minus două mii nouă sute cinci fac trei mii șaizeci.', rau: 'Dimineața și seara fac împreună totalul zilei. Deci scădem: cinci mii nouă sute șaizeci și cinci minus două mii nouă sute cinci fac trei mii șaizeci.' }, s: { obiecte: [TITLU3, festival({ rand: [3] }), et('ec', '? + 2 905 = 5 965', 312, 330, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Facem proba: trei mii șaizeci plus două mii nouă sute cinci fac cinci mii nouă sute șaizeci și cinci. Atenție: o celulă goală înseamnă că nu știm numărul. O celulă cu zero ar fi însemnat că nu s-a vândut niciun bilet.', s: { obiecte: [TITLU3, festival({ pata: false, cel: [[3, 1]] }), et('ec', '3 060 + 2 905 = 5 965', 312, 330, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Completăm rândul Total și verificăm totalul general pe două căi: adunăm totalurile zilelor, apoi totalurile coloanelor Dimineața și Seara. Ambele căi dau cincisprezece mii patru sute zece bilete.', s: { obiecte: [TITLU3, festival({ pata: false, tot: true, cel: [[4, 3]] }), et('ec', '6 950 + 8 460 = 15 410 · 3 630 + 5 815 + 5 965 = 15 410', 312, 372, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Criteriul: spectacolele cu peste 3 000 de bilete. Câte sunt?', rostit: 'Criteriul: spectacolele cu peste trei mii de bilete, fără totaluri. Câte spectacole respectă criteriul?', var: [2, 3, 1], corect: 2, bine: 'Corect! Sâmbătă seara, trei mii o sută șaptezeci și cinci, și duminică dimineața, trei mii șaizeci. Sortate descrescător, primul este sâmbătă seara.', rau: 'Căutăm numerele mai mari decât trei mii, fără totaluri: trei mii o sută șaptezeci și cinci și trei mii șaizeci. Sunt două spectacole.' }, s: { obiecte: [TITLU3, festival({ pata: false, tot: true })] } },
  { c: 'C', poza: 'gandeste', t: 'Seara s-au vândut opt mii patru sute șaizeci de bilete, iar dimineața șase mii nouă sute cincizeci. Concluzia: seara vin mai mulți spectatori.', s: { obiecte: [TITLU3, festival({ pata: false, tot: true, rand: [4] })] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar organizatorii pot lua o decizie: anul viitor pun mai multe filme seara. Așa se folosesc datele în viața reală: de la sondaj și tabel până la o hotărâre bună.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrează un analist de date.', s: { obiecte: [], card: { titlu: '⭐ Date în tabele', randuri: ['Colectăm: o întrebare clară, un răspuns de fiecare.', 'În tabelul cu două intrări, celula unește un rând și o coloană.', 'Totalul general îl verificăm pe două căi.', 'Criteriul alege numerele; la sortare, numărăm întâi cifrele.', 'Concluzia spune doar ce arată datele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește rândul și coloana. Cu cât înseamnă scădere, de câte ori înseamnă împărțire. Cel puțin îl cuprinde și pe numărul dat, peste nu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Primul rând al tabelului, cu titlurile coloanelor, se numește…', 'Cum se numește primul rând al tabelului, cu titlurile coloanelor?', 'capul de tabel', ['rândul Total', 'celula'], 'El ne spune ce arată fiecare coloană.'),
    b('Munte: 9 voturi în IV A și 7 în IV B. Câte voturi are în total?', 'Muntele are nouă voturi în clasa a patra A și șapte în clasa a patra B. Câte voturi are în total?', 16, [2, 15], 'Totalul înseamnă adunare.'),
    b('Criteriul: numerele pare. Din 14, 9, 22, 35, 8, câte extragem?', 'Criteriul: numerele pare. Din paisprezece, nouă, douăzeci și doi, treizeci și cinci și opt, câte numere extragem?', 3, [2, 5], 'Numerele pare se termină cu zero, doi, patru, șase sau opt.'),
    // mediu
    e('Sortăm crescător: 9 875, 12 480, 10 050. Care este primul?', 'Sortăm crescător numerele nouă mii opt sute șaptezeci și cinci, douăsprezece mii patru sute optzeci și zece mii cincizeci. Care este primul?', '9 875', ['10 050', '12 480'], 'Numără întâi cifrele: numărul cu mai puține cifre e mai mic.'),
    e('Câte numere sunt cel puțin 300: 250, 300, 410, 299?', 'Câte dintre numerele două sute cincizeci, trei sute, patru sute zece și două sute nouăzeci și nouă sunt cel puțin trei sute?', 2, [1, 3], 'Cel puțin trei sute îl cuprinde și pe trei sute.'),
    e('Totalul general: 54. Coloana clasei A are totalul 26. Cât are coloana clasei B?', 'Totalul general este cincizeci și patru. Coloana clasei A are totalul douăzeci și șase. Ce total are coloana clasei B?', 28, [80, 38], 'Scade din totalul general totalul cunoscut, apoi fă proba prin adunare.'),
    // de gândire
    e('Total pe zi: 4 520 de bilete. Dimineața: 1 870. Câte bilete seara?', 'Într-o zi s-au vândut patru mii cinci sute douăzeci de bilete, dintre care o mie opt sute șaptezeci dimineața. Câte bilete s-au vândut seara?', '2 650', ['6 390', '3 650'], 'Dimineața și seara fac împreună totalul zilei.'),
    e('Criteriul: între 1 000 și 5 000. Extrage din 980, 1 250, 5 300, 4 999, 3 060 și sortează crescător. Care e ultimul?', 'Criteriul: numerele între o mie și cinci mii. Extrage din nouă sute optzeci, o mie două sute cincizeci, cinci mii trei sute, patru mii nouă sute nouăzeci și nouă și trei mii șaizeci, apoi sortează crescător. Care este ultimul?', '4 999', ['5 300', '3 060', '1 250'], 'Extrage întâi numerele potrivite, apoi așază-le de la mic la mare.'),
  ];
}
