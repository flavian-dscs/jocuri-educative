// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Masa, pe larg: ce înseamnă masa în matematică,
// instrumentele (balanța cu talere și greutăți, echilibrul; cântarul de bucătărie, de baie, din piață), kilogramul și gramul
// (1 kg = 1000 g; gramul cât o agrafă), jumătatea și sfertul de kilogram, metoda balanței pentru masa necunoscută (cu probă),
// capcanele (mai mare nu înseamnă mai greu, 900 g față de 1 kg, un kilogram de floricele față de un kilogram de cartofi,
// kilogramul scris în grame înainte de scădere), aplicații: cumpărături pentru o prăjitură, unitatea potrivită. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-kilogramul-gramul-complet', baza: 'cl2-kilogramul-gramul', titlu: 'Masa: kilogramul și gramul', icon: '⚖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-kilogramul-gramul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o balanță desenată (SVG); inc: -1 = talerul din stânga coboară, 0 = echilibru, 1 = talerul din dreapta coboară
const balantaSvg = (inc) => {
  const yl = 50 - inc * 16, yr = 50 + inc * 16;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 36}" y2="${y + 55}" stroke="#64748b" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 36}" y2="${y + 55}" stroke="#64748b" stroke-width="2"/><path d="M${x - 44} ${y + 55} Q${x} ${y + 78} ${x + 44} ${y + 55} Z" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>`;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect x="105" y="182" width="90" height="12" rx="5" fill="#92400e"/><rect x="145" y="50" width="10" height="134" fill="#b45309"/><line x1="40" y1="${yl}" x2="260" y2="${yr}" stroke="#92400e" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="50" r="8" fill="#1e293b"/>${taler(40, yl)}${taler(260, yr)}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
// balanța pe tablă (lată de 390 px, scara 1,3), cu lucrurile așezate pe talere: [cheie, emoji sau greutate, mărime?]
const SC = 1.3, X0 = 117, Y0 = 120;
const eGreutate = (x) => /^\d+ (kg|g)$/.test(x);
const pePlatou = (lista, xc, ysvg) => {
  const pas = lista.some(([, x]) => eGreutate(x)) ? 60 : 46;
  return lista.map(([k, x, m], i) => {
    const cx = Math.round(X0 + SC * xc + (i - (lista.length - 1) / 2) * pas), ty = Y0 + SC * (ysvg + 55);
    return eGreutate(x) ? { k, w: x, box: true, m: 15, bg: '#cbd5e1', x: cx, y: Math.round(ty - 18) } : { k, e: x, m: m || 48, x: cx, y: Math.round(ty - (m || 48) / 2 - 2) };
  });
};
const balanta = (inc, stanga, dreapta) => [{ k: 'bal', img: balantaSvg(inc), x: 312, y: 250, m: 390, h: 260 }, ...pePlatou(stanga, 40, 50 - inc * 16), ...pePlatou(dreapta, 260, 50 + inc * 16)];
const eticheta = (k, w, x, y = 60) => ({ k, w, box: true, m: 20, x, y, bg: '#fef9c3' });
const ecran = (k, w, x, y) => ({ k, w, box: true, m: 26, x, y, bg: '#bbf7d0' });
const pachet = (k, w, x, y) => ({ k, w, box: true, m: 24, x, y, bg: '#ffffff' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre masă: cât de grele sunt lucrurile. Lucrăm cu balanța și cu cântarul, cu kilogramul și cu gramul, apoi mergem la cumpărături!' },
  { c: 'C', poza: 'gandeste', t: 'Masă? Adică masa din bucătărie, cea cu patru picioare?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! Cuvântul masă are și alt înțeles. În matematică, masa unui lucru ne spune cât de greu este. O măsurăm în kilograme și în grame.', s: { obiecte: [], creta: ['masa = cât de greu este un lucru', 'kilogramul: kg      gramul: g'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cu ce măsurăm masa?', var: ['cu balanța', 'cu rigla', 'cu cana gradată'], corect: 'cu balanța', bine: 'Corect! Masa o măsurăm cu balanța sau cu cântarul. Rigla măsoară lungimea, iar cana gradată măsoară lichidele.', rau: 'Rigla măsoară lungimea, iar cana gradată măsoară lichidele. Masa o măsurăm cu balanța sau cu cântarul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Balanța are două talere. Talerul cu lucrul mai greu coboară, iar cel cu lucrul mai ușor urcă. Pepenele este mai greu decât căpșuna.', s: { obiecte: [...balanta(-1, [['a', '🍉']], [['b', '🍓']]), eticheta('t1', 'mai greu', 169), eticheta('t2', 'mai ușor', 455)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când talerele stau drept, la aceeași înălțime, spunem că balanța este în echilibru. Atunci, pe cele două talere este aceeași masă: nuca de cocos cântărește cât cele două banane.', s: { obiecte: [...balanta(0, [['a', '🥥']], [['b', '🍌'], ['c', '🍌']]), eticheta('t1', 'echilibru', 312)] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm masa, punem pe celălalt taler greutăți, până la echilibru. Apoi le adunăm. Punga de orez stă în echilibru cu cinci sute de grame, o sută de grame și încă o sută de grame.', s: { obiecte: balanta(0, [['a', '🍚']], [['g1', '500 g'], ['g2', '100 g'], ['g3', '100 g']]), creta: ['500 g + 100 g + 100 g = 700 g'], cretaY: 45 } },
  { c: 'B', q: { text: 'Balanța este în echilibru. Câte kilograme are dovleacul?', rostit: 'Balanța este în echilibru. Pe celălalt taler sunt greutăți de două kilograme, două kilograme și un kilogram. Câte kilograme are dovleacul?', var: ['5 kg', '4 kg', '3 kg'], corect: '5 kg', bine: 'Bravo! Doi plus doi plus unu fac cinci: dovleacul are cinci kilograme.', rau: 'Adunăm toate greutățile: două kilograme, plus două kilograme, plus un kilogram fac cinci kilograme.' }, s: { obiecte: balanta(0, [['a', '🎃']], [['g1', '2 kg'], ['g2', '2 kg'], ['g3', '1 kg']]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cântarul ne arată direct masa, fără greutăți. Cântarul de bucătărie arată grame. Cântarul de baie ne arată câte kilograme avem noi. În piață, cântarul electronic arată masa fructelor.', s: { obiecte: [{ k: 'c1', e: '🧁', l: 'cântarul de bucătărie', m: 80, x: 110, y: 120 }, ecran('d1', '250 g', 110, 250), { k: 'c2', e: '🧒', l: 'cântarul de baie', m: 80, x: 312, y: 120 }, ecran('d2', '27 kg', 312, 250), { k: 'c3', e: '🍏', l: 'cântarul din piață', m: 80, x: 514, y: 120 }, ecran('d3', '2 kg', 514, 250)] } },
  { c: 'B', poza: 'arata', t: 'Un gram este foarte puțin: cam cât o agrafă de birou. De aceea, un kilogram are o mie de grame. Pe pachete scrie masa: untul are două sute de grame, făina are un kilogram.', s: { obiecte: [{ k: 'ag', e: '📎', l: 'cam 1 g', m: 70, x: 110, y: 130 }, pachet('p1', 'UNT 200 g', 312, 130), pachet('p2', 'FĂINĂ 1 kg', 514, 130)], creta: ['!1 kg = 1000 g'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Jumătate de kilogram înseamnă cinci sute de grame. Un sfert de kilogram înseamnă două sute cincizeci de grame. Patru sferturi fac un kilogram întreg.', s: { obiecte: balanta(0, [['g1', '1 kg']], [['f1', '500 g'], ['f2', '500 g']]), creta: ['jumătate de kilogram = 500 g', 'un sfert de kilogram = 250 g'], cretaY: 45 } },
  { c: 'B', q: { text: 'Câte grame are un sfert de kilogram?', var: ['250 g', '400 g', '25 g'], corect: '250 g', bine: 'Corect! Două sute cincizeci, cinci sute, șapte sute cincizeci, o mie: patru sferturi fac un kilogram.', rau: 'Sfertul nu înseamnă patru sute! Un sfert de kilogram are două sute cincizeci de grame. Patru astfel de sferturi fac o mie de grame.' }, s: { obiecte: [], creta: ['un sfert de kilogram = ? g'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, cu metoda balanței. Pe un taler sunt un măr și o greutate de cincizeci de grame. Pe celălalt, o greutate de două sute de grame. Tu spui, eu scriu: câte grame are mărul?', s: { obiecte: balanta(0, [['a', '🍎'], ['g1', '50 g']], [['g2', '200 g']]), creta: ['mărul + 50 g = 200 g'], cretaY: 45 } },
  { c: 'C', poza: 'gandeste', t: 'Mărul și cu cincizeci de grame fac două sute. Deci mărul are două sute minus cincizeci: o sută cincizeci de grame!', s: { creta: ['mărul + 50 g = 200 g', 'mărul = 200 g − 50 g = 150 g'], cretaY: 30 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Facem și proba: o sută cincizeci plus cincizeci egal două sute. Balanța rămâne în echilibru, deci am lucrat corect.', s: { creta: ['mărul = 150 g', '!150 g + 50 g = 200 g'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Încă una. O pungă cu nuci și o greutate de trei sute de grame stau în echilibru cu o greutate de un kilogram. Câte grame au nucile?', s: { obiecte: balanta(0, [['a', '🥜'], ['g1', '300 g']], [['g2', '1 kg']]), creta: ['nucile + 300 g = 1 kg'], cretaY: 45 } },
  { c: 'C', poza: 'gandeste', t: 'Un kilogram minus trei sute de grame? Unu e mai puțin decât trei sute, nu se poate!' },
  { c: 'B', poza: 'arata', t: 'Ba se poate! Întâi scriem kilogramul în grame: un kilogram are o mie de grame. Acum scădem în aceeași unitate.', s: { creta: ['nucile + 300 g = 1 kg = 1000 g', 'nucile = 1000 g − 300 g = ?'], cretaY: 30 } },
  { c: 'B', q: { text: '1000 g − 300 g = ?', rostit: 'O mie de grame minus trei sute de grame. Câte grame au nucile?', var: ['700 g', '900 g', '300 g'], corect: '700 g', bine: 'Corect! Nucile au șapte sute de grame. Proba: șapte sute plus trei sute egal o mie de grame, adică un kilogram.', rau: 'Un kilogram are o mie de grame. O mie minus trei sute egal șapte sute de grame.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mai mare nu înseamnă mai greu. Un ursuleț mare de pluș poate fi mai ușor decât o piatră mică. Doar balanța sau cântarul ne spun sigur.', s: { obiecte: balanta(-1, [['a', '🪨', 40]], [['b', '🧸', 90]]), creta: [] } },
  { c: 'B', q: { text: 'Ce este mai greu?', rostit: 'Ursulețul este mare, piatra este mică. Uită-te la balanță: ce este mai greu?', var: ['piatra', 'ursulețul'], corect: 'piatra', bine: 'Bravo! Talerul cu piatra a coborât, deci piatra este mai grea, deși e mai mică.', rau: 'Talerul care coboară are lucrul mai greu. Aici coboară talerul cu piatra, deci piatra este mai grea.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nouă sute de grame sau un kilogram? Nouă sute pare un număr mare. Dar un kilogram are o mie de grame, deci kilogramul este mai greu.', s: { obiecte: [], creta: ['900 g sau 1 kg?', '1 kg = 1000 g', '!900 g < 1000 g'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce este mai greu: un kilogram de floricele sau un kilogram de cartofi?', var: ['la fel', 'floricelele', 'cartofii'], corect: 'la fel', bine: 'Ai prins capcana! Amândouă au câte un kilogram. Floricelele ocupă mai mult loc, dar pe balanță ar sta în echilibru.', rau: 'Uită-te la unitate: amândouă au câte un kilogram. Au aceeași masă, chiar dacă floricelele ocupă mai mult loc.' }, s: { obiecte: [{ k: 'fl', e: '🍿', l: '1 kg', m: 100, x: 200, y: 160 }, { k: 'ca', e: '🥔', l: '1 kg', m: 100, x: 424, y: 160 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mergem la cumpărături pentru o prăjitură. Ne trebuie trei sute de grame de făină, două sute de grame de zahăr și o sută de grame de unt.', s: { obiecte: [{ k: 'cos', e: '🧺', m: 80, x: 312, y: 70 }, pachet('p1', 'FĂINĂ 300 g', 130, 200), pachet('p2', 'ZAHĂR 200 g', 312, 200), pachet('p3', 'UNT 100 g', 494, 200)], creta: [] } },
  { c: 'B', q: { text: '300 g + 200 g + 100 g = ?', rostit: 'Trei sute de grame plus două sute plus o sută. Câte grame cântăresc împreună?', var: ['600 g', '500 g', '6 kg'], corect: '600 g', bine: 'Bravo! Trei sute plus două sute egal cinci sute, plus o sută egal șase sute de grame. Este mai puțin de un kilogram.', rau: 'Adunăm pe rând: trei sute plus două sute egal cinci sute. Cinci sute plus o sută egal șase sute de grame.' } },
  { c: 'B', q: { text: 'În ce unitate scriem masa unui câine?', var: ['în kilograme', 'în grame'], corect: 'în kilograme', bine: 'Corect! Un câine este greu, deci îi scriem masa în kilograme. În grame scriem masa lucrurilor ușoare, ca o ciocolată.', rau: 'Câinele este greu. Lucrurile grele le cântărim în kilograme, iar pe cele ușoare, ca o ciocolată, în grame.' }, s: { obiecte: [{ k: 'caine', e: '🐕', m: 110, x: 312, y: 150 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pe balanță, talerul greu coboară. Iar când adun sau scad, scriu totul în aceeași unitate.', s: { obiecte: balanta(0, [['a', '🍎'], ['g1', '50 g']], [['g2', '200 g']]), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum măsurăm masa.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Kilogramul și gramul', randuri: ['Masa: cât de greu este un lucru.', 'Un kilogram are 1000 de grame.', 'Jumătate de kilogram: 500 de grame. Un sfert de kilogram: 250 de grame.', 'Balanța: talerul mai greu coboară. În echilibru, masele sunt egale.', 'Cântarul arată direct masa.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un kilogram are o mie de grame. Adună sau scade doar mase în aceeași unitate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('3 kg + 4 kg = ?', 'Trei kilograme plus patru kilograme. Câte kilograme fac?', '7 kg', ['1 kg', '12 kg']),
    b('Câte grame are jumătate de kilogram?', null, '500 g', ['50 g', '200 g'], 'Un kilogram are o mie de grame. Jumătate din o mie este cinci sute.'),
    b('Pe balanță, talerul care urcă are lucrul…', 'Pe balanță, talerul care urcă are lucrul mai greu sau mai ușor?', 'mai ușor', ['mai greu'], 'Talerul cu lucrul mai greu coboară.'),
    // mediu
    e('200 g + 300 g + 500 g = ?', 'Două sute de grame plus trei sute de grame plus cinci sute de grame. Cât fac?', '1 kg', ['550 g', '10 kg']),
    e('Ce este mai greu: 1 kg sau 900 g?', 'Ce este mai greu: un kilogram sau nouă sute de grame?', '1 kg', ['900 g', 'la fel']),
    e('🍞 O pâine are 500 g. Câte grame au 2 pâini?', 'O pâine are cinci sute de grame. Câte grame au două pâini?', '1000 g', ['700 g', '250 g']),
    // de gândire
    e('⚖️ Ursulețul și 100 g stau în echilibru cu 400 g. Cât are ursulețul?', 'Pe balanță, ursulețul și o greutate de o sută de grame stau în echilibru cu patru sute de grame. Câte grame are ursulețul?', '300 g', ['500 g', '400 g'], 'Scade greutatea de lângă ursuleț din greutatea de pe celălalt taler.'),
    e('Ai 1 kg de făină. Folosești 250 g. Câte grame rămân?', 'Ai un kilogram de făină. Folosești două sute cincizeci de grame. Câte grame rămân?', '750 g', ['850 g', '250 g'], 'Scrie întâi kilogramul în grame, apoi scade.'),
  ];
}
