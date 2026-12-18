// Matematică, clasa a III-a (varianta Completă): Masa – ce este masa unui obiect, kilogramul ca unitate principală și
// prescurtarea lui, submultiplii (hg, dag, g, dg, cg, mg) și multiplii (chintalul, tona), recunoscuți după început
// (kilo, hecto, deca, deci, centi, mili), instrumentele (balanța cu talere și greutăți, cântarul de bucătărie, de
// persoane, bascula), aflarea masei prin echilibru și prin scădere, operații cu mase în aceeași unitate, capcanele
// (unități diferite, mare nu înseamnă greu, masa nu se măsoară în litri, cântarul care nu pornește de la zero),
// aplicații (sacoșa de la piață, liftul cu masa maximă). Fără transformări, în afară de 1 kg = 1000 g și 1 t = 1000 kg. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-kilogramul-complet', baza: 'cl3-kilogramul', titlu: 'Kilogramul, cântarul și balanța', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-masa-kilogramul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// balanța (SVG 300 × 200); inclinare > 0: talerul din stânga coboară
const balanta = (t = 0) => {
  const L = 60 + t, R = 60 - t;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><path d="M${x - 48} ${y + 50} Q${x} ${y + 72} ${x + 48} ${y + 50} Z" fill="#fbbf24" stroke="#fff" stroke-width="2"/>`;
  const s = `<polygon points="130,192 170,192 154,64 146,64" fill="#94a3b8"/><line x1="60" y1="${L}" x2="240" y2="${R}" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="60" r="8" fill="#f59e0b"/>${taler(60, L)}${taler(240, R)}`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">${s}</svg>`)}`;
};
// balanța pe tablă (scara 1,4, colțul din stânga sus în 102, 60); ce stă pe talere se așază deasupra lor
const BAL = (t = 0) => ({ k: 'bal', img: balanta(t), x: 312, y: 200, m: 420, h: 280 });
const talerY = (stanga, t) => 60 + (110 + (stanga ? t : -t)) * 1.4;
// pe un taler: fructele și obiectele stau unul lângă altul (în stânga), greutățile una peste alta (în dreapta)
const peTaler = (stanga, t, lista) => {
  const xc = stanga ? 186 : 438, y = talerY(stanga, t);
  const obiecte = lista.filter((x) => x[1]), greutati = lista.filter((x) => !x[1]);
  const amestec = obiecte.length && greutati.length;
  const xo = amestec ? xc - 28 : xc, xg = amestec ? xc + 34 : xc;
  return [
    ...obiecte.map(([k, e], i, a) => ({ k, e, m: 52, x: Math.round(xo + (i - (a.length - 1) / 2) * 50), y: Math.round(y - 26) })),
    ...greutati.map(([k, , w], i) => ({ k, w, box: true, bg: '#cbd5e1', m: 18, x: xg, y: Math.round(y - 14 - i * 28) })),
  ];
};
const G = (k, w) => [k, null, w];
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });

// familia kilogramului: de la cea mai mare la cea mai mică unitate, câte trei pe rând
const FAMILIA = [['t', 'tona', '#fecaca'], ['q', 'chintalul', '#fecaca'], ['kg', 'kilogramul', '#fde68a'], ['hg', 'hectogramul', '#bbf7d0'], ['dag', 'decagramul', '#bbf7d0'], ['g', 'gramul', '#bbf7d0'], ['dg', 'decigramul', '#bbf7d0'], ['cg', 'centigramul', '#bbf7d0'], ['mg', 'miligramul', '#bbf7d0']];
const familia = (arata = FAMILIA.map((x) => x[0]), lum = []) => FAMILIA.filter(([p]) => arata.includes(p)).map(([p, n, bg]) => {
  const i = FAMILIA.findIndex((x) => x[0] === p);
  return { k: `f-${p}`, w: `${p} · ${n}`, box: true, bg, m: 22, x: 112 + (i % 3) * 200, y: 60 + Math.floor(i / 3) * 76, lumina: lum.includes(p) };
});

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm totul despre masă: cu ce o măsurăm, ce unități are și cum socotim cu ea. La piață, în bucătărie și la poștă, toată lumea cântărește!' },
  { c: 'C', poza: 'gandeste', t: 'Știu că un kilogram are o mie de grame. Mai sunt și alte unități?', s: { obiecte: [ob('cos', '🧺', '', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Mai sunt destule! Întâi, un cuvânt important. Cât de greu este un obiect se numește masa lui. Masa o aflăm cântărind, cu balanța sau cu cântarul.', s: { obiecte: [ob('pepene', '🍉', '', 200, 150, 110), ob('cantar', '⚖️', '', 424, 150, 110)], creta: ['masa = cât de greu este un obiect'], cretaY: 300 } },
  { c: 'B', q: { text: 'Ce aflăm atunci când cântărim un obiect?', var: ['masa', 'lungimea', 'volumul'], corect: 'masa', bine: 'Corect! Cântărind, aflăm masa. Lungimea o măsurăm cu rigla, iar volumul unui lichid, cu vasul gradat.', rau: 'Cântarul și balanța ne arată masa, adică cât de greu este obiectul. Lungimea se măsoară cu rigla.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Unitatea principală pentru masă este kilogramul. Prescurtat, îl scriem cu literele K și G, mici și fără punct. Un pachet de zahăr are, de obicei, un kilogram.', s: { obiecte: [ob('zahar', '📦', 'zahăr', 200, 160, 110), et('kg', '1 kilogram = 1 kg', 430, 160, '#fde68a', 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mici decât kilogramul se numesc submultiplii lui. Cei mai folosiți sunt hectogramul, decagramul și gramul. Mai mici decât gramul sunt decigramul, centigramul și miligramul.', s: { obiecte: familia(['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['hg', 'dag', 'g', 'dg', 'cg', 'mg']), creta: ['submultiplii: mai mici decât kilogramul'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mari decât kilogramul se numesc multiplii lui: chintalul și tona. Un chintal are o sută de kilograme, iar o tonă are o mie de kilograme. Prescurtat, chintalul se scrie cu litera Q, iar tona cu litera T.', s: { obiecte: familia(undefined, ['t', 'q']), creta: ['1 q = 100 kg', '1 t = 1000 kg'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Începutul numelui te ajută. Kilo înseamnă o mie, hecto înseamnă o sută, iar deca înseamnă zece. Începuturile deci, centi și mili arată unități mai mici decât gramul.', s: { obiecte: familia(undefined, ['kg', 'hg', 'dag']), creta: ['kilo = 1000 · hecto = 100 · deca = 10', '1 kg = 1000 g'], cretaY: 270 } },
  { c: 'B', q: { text: 'Care unitate este un multiplu al kilogramului?', var: ['tona', 'gramul', 'miligramul'], corect: 'tona', bine: 'Bravo! Multiplii sunt mai mari decât kilogramul: chintalul și tona. Gramul și miligramul sunt submultipli.', rau: 'Multiplii sunt unitățile mai mari decât kilogramul. Tona are o mie de kilograme, deci este un multiplu.' } },
  { c: 'B', poza: 'arata', t: 'Instrumentele pentru masă sunt balanța și cântarul. Balanța are două talere. Pe un taler punem dovleacul, pe celălalt greutăți, până când talerele stau la aceeași înălțime. Atunci balanța este în echilibru.', s: { obiecte: [BAL(0), ...peTaler(true, 0, [['dovleac', '🎃']]), ...peTaler(false, 0, [G('g1', '5 kg'), G('g2', '2 kg'), G('g3', '1 kg')])], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'În echilibru, pe ambele talere este aceeași masă. Adunăm greutățile: cinci plus doi plus unu fac opt. Dovleacul are opt kilograme.', s: { creta: ['5 kg + 2 kg + 1 kg = 8 kg'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Cântarul ne arată masa direct, pe un ecran sau cu un ac. Cântarul de bucătărie arată grame. Cântarul de persoane arată kilograme. Bascula, un cântar uriaș, cântărește camioanele în tone.', s: { obiecte: [ob('a', '🧁', 'în grame', 120, 130), et('ca', 'cântarul de bucătărie', 120, 230, '#bbf7d0', 16), ob('b', '🧍', 'în kilograme', 312, 130), et('cb', 'cântarul de persoane', 312, 230, '#bbf7d0', 16), ob('c', '🚛', 'în tone', 504, 130), et('cc', 'bascula', 504, 230, '#bbf7d0', 16)], creta: [] } },
  { c: 'B', q: { text: 'Cu ce cântărim 150 g de unt pentru o prăjitură?', rostit: 'Cu ce cântărim o sută cincizeci de grame de unt pentru o prăjitură?', var: ['cântarul de bucătărie', 'bascula', 'rigla'], corect: 'cântarul de bucătărie', bine: 'Corect! Untul e ușor, iar cântarul de bucătărie arată exact gramele.', rau: 'Bascula cântărește camioane, iar rigla măsoară lungimi. Pentru câteva grame de unt folosim cântarul de bucătărie.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim cu mase. Regula de aur: adunăm și scădem doar mase scrise în aceeași unitate de măsură. La rezultat scriem tot acea unitate.', s: { obiecte: [], creta: ['350 g + 400 g = 750 g', '25 kg − 8 kg = 17 kg'], cretaY: 140 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Un sac de cartofi are patruzeci de kilograme. Bunica ia din el doisprezece kilograme. În sac rămân douăzeci și opt de kilograme.', s: { obiecte: [ob('sac', '🥔', 'sac: 40 kg', 312, 110, 90)], creta: ['40 kg − 12 kg = 28 kg'], cretaY: 260 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect, și ai spus și unitatea! Acum una cu înmulțire. O cutie de biscuiți are două sute de grame. Câte grame au patru cutii?', s: { obiecte: [0, 1, 2, 3].map((i) => ob(`cut${i}`, '🍪', '200 g', 132 + i * 120, 120, 70)), creta: ['4 × 200 g = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '4 × 200 g = ?', rostit: 'Patru cutii a câte două sute de grame. Câte grame au împreună?', var: ['800 g', '600 g', '204 g'], corect: '800 g', bine: 'Bravo! Patru ori două sute fac opt sute de grame.', rau: 'Patru cutii egale: înmulțim. Patru ori două sute fac opt sute de grame.' } },
  { c: 'C', poza: 'bucuros', t: 'Dacă mai pun o cutie, am o mie de grame. Adică exact un kilogram!', s: { obiecte: [0, 1, 2, 3, 4].map((i) => ob(`cut${i}`, '🍪', '200 g', 72 + i * 120, 120, 70)), creta: ['5 × 200 g = 1000 g = 1 kg'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Așa este! Acum o ghicitoare cu balanța. Pe un taler stau o pungă de cafea și o greutate de o sută de grame. Pe celălalt taler stă o greutate de cinci sute de grame. Balanța e în echilibru.', s: { obiecte: [BAL(0), ...peTaler(true, 0, [['cafea', '☕'], G('g1', '100 g')]), ...peTaler(false, 0, [G('g2', '500 g')])], creta: [] } },
  { c: 'B', q: { text: '☕ + 100 g = 500 g. Ce masă are cafeaua?', rostit: 'Cafeaua și o sută de grame cântăresc cât cinci sute de grame. Ce masă are cafeaua?', var: ['400 g', '600 g', '500 g'], corect: '400 g', bine: 'Bravo! Scădem greutatea mică: cinci sute minus o sută fac patru sute de grame.', rau: 'Cafeaua plus o sută de grame fac cinci sute de grame. Deci cafeaua are cinci sute minus o sută, adică patru sute de grame.' }, s: { creta: ['☕ + 100 g = 500 g'], cretaY: 30 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unitățile diferite. Două kilograme plus trei sute de grame nu fac trei sute două! Nu adunăm kilograme cu grame, la fel cum nu adunăm mere cu pere.', s: { obiecte: [], creta: ['2 kg + 300 g ≠ 302 kg', '2 kg + 300 g ≠ 302 g', 'rămâne: 2 kg și 300 g'], cretaY: 130 } },
  { c: 'B', q: { text: 'Care masă este mai mare: 1 kg sau 900 g?', rostit: 'Care masă este mai mare: un kilogram sau nouă sute de grame?', var: ['1 kg', '900 g'], corect: '1 kg', bine: 'Corect! Un kilogram are o mie de grame, iar o mie este mai mult decât nouă sute.', rau: 'Nu te lua după numărul mai mare! Un kilogram înseamnă o mie de grame, adică mai mult decât nouă sute de grame.' }, s: { creta: ['1 kg = 1000 g', '1000 g ? 900 g'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un obiect mare nu este mereu mai greu. Un balon uriaș e ușor, iar o piatră mică poate fi grea. Doar balanța sau cântarul ne spun adevărul.', s: { obiecte: [BAL(22), ...peTaler(true, 22, [['piatra', '🪨']]), ...peTaler(false, 22, [['balon', '🎈']])], creta: [] } },
  { c: 'B', q: { text: 'Talerul cu piatra a coborât. Ce știm?', var: ['piatra e mai grea', 'balonul e mai greu', 'au aceeași masă'], corect: 'piatra e mai grea', bine: 'Bravo! Talerul mai greu coboară, iar cel mai ușor urcă. Piatra are o masă mai mare.', rau: 'Pe balanță, talerul cu masa mai mare coboară. A coborât piatra, deci piatra este mai grea, chiar dacă e mai mică.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: masa nu se măsoară în litri. Litrii arată cât lichid încape într-un vas. Laptele îl cumpărăm la litru, iar brânza o cumpărăm la kilogram.', s: { obiecte: [ob('lapte', '🥛', 'lapte: 1 l', 200, 160, 100), ob('branza', '🧀', 'brânză: 1 kg', 424, 160, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și o capcană la cântar: înainte să pui ceva pe el, verifică să arate zero. Dacă arată deja o sută de grame, toate măsurătorile ies cu o sută de grame mai mari.', s: { obiecte: [et('ecran', '0 g', 312, 150, '#bbf7d0', 48)], creta: ['cântarul gol arată 0'], cretaY: 260 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la piață. Mama cumpără trei kilograme de mere, două kilograme de pere și cinci kilograme de cartofi. Le pune pe toate în aceeași sacoșă.', s: { obiecte: [ob('m', '🍎', '3 kg', 150, 130), ob('p', '🍐', '2 kg', 312, 130), ob('c', '🥔', '5 kg', 474, 130)], creta: ['3 kg + 2 kg + 5 kg = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ce masă au toate cumpărăturile?', rostit: 'Câte kilograme au toate cumpărăturile din sacoșă?', var: ['10 kg', '8 kg', '15 kg'], corect: '10 kg', bine: 'Corect! Trei plus doi fac cinci, plus încă cinci fac zece kilograme.', rau: 'Toate sunt în kilograme, deci adunăm: trei plus doi plus cinci fac zece kilograme.' } },
  { c: 'B', poza: 'arata', t: 'Încă una, din bloc. În lift scrie că poate urca cel mult patru sute de kilograme. Intră patru adulți, fiecare de câte optzeci de kilograme. Mai poate intra și un copil de treizeci și cinci de kilograme?', s: { obiecte: [et('lift', 'LIFT: cel mult 400 kg', 312, 80, '#fecaca', 30), ...[0, 1, 2, 3].map((i) => ob(`ad${i}`, '🧍', '80 kg', 132 + i * 100, 190, 64)), ob('copil', '🧒', '35 kg', 532, 200, 54)], creta: ['4 × 80 kg = 320 kg'], cretaY: 300 } },
  { c: 'B', q: { text: '320 kg + 35 kg = ?', rostit: 'Adulții au trei sute douăzeci de kilograme. Cu tot cu copilul, câte kilograme sunt în lift?', var: ['355 kg', '335 kg', '420 kg'], corect: '355 kg', bine: 'Bravo! Trei sute douăzeci plus treizeci și cinci fac trei sute cincizeci și cinci de kilograme.', rau: 'Adunăm: trei sute douăzeci plus treizeci fac trei sute cincizeci, plus cinci fac trei sute cincizeci și cinci de kilograme.' }, s: { creta: ['4 × 80 kg = 320 kg', '320 kg + 35 kg = ?'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Trei sute cincizeci și cinci este mai puțin decât patru sute. Copilul mai poate intra în lift!' },
  { c: 'B', poza: 'arata', t: 'Ca să alegi unitatea potrivită, gândește-te cât de greu este lucrul. Gramele sunt pentru lucruri ușoare, kilogramele pentru oameni și saci, iar tonele pentru camioane și elefanți.', s: { obiecte: [ob('a', '🍫', 'grame', 150, 160, 90), ob('b', '🎒', 'kilograme', 312, 160, 90), ob('c', '🐘', 'tone', 474, 160, 90)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unitățile de masă și regulile de calcul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Masa și unitățile ei', randuri: ['Kilogramul este unitatea principală pentru masă.', 'Mai mici: hectogramul, decagramul, gramul și altele.', 'Mai mari: chintalul și tona.', 'Un kilogram = 1000 de grame. O tonă = 1000 de kilograme.', 'Adunăm și scădem doar mase în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește doar cu mase în aceeași unitate și scrie unitatea la rezultat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este unitatea principală pentru masă?', null, 'kilogramul', ['metrul', 'litrul'], 'Cu ea cântărim oameni, saci și fructe.'),
    b('Câte kilograme are o tonă?', null, 1000, [100, 10], 'Tona este folosită pentru lucruri foarte grele, ca un camion.'),
    b('Pe balanță, ce face talerul mai ușor?', null, 'urcă', ['coboară', 'stă pe loc'], 'Talerul mai greu coboară.'),
    // mediu
    e('450 g + 350 g = ?', 'Patru sute cincizeci de grame plus trei sute cincizeci de grame. Cât fac?', '800 g', ['700 g', '850 g']),
    e('Un sac are 50 kg. Se vând 18 kg. Câte kilograme rămân?', 'Un sac are cincizeci de kilograme. Se vând optsprezece kilograme. Câte kilograme rămân în sac?', '32 kg', ['42 kg', '68 kg']),
    e('6 pungi a câte 150 g. Ce masă au împreună?', 'Șase pungi de nuci, fiecare de câte o sută cincizeci de grame. Ce masă au împreună?', '900 g', ['156 g', '600 g'], 'Pungile sunt egale: înmulțește masa unei pungi cu numărul de pungi.'),
    // de gândire
    e('Un borcan și 200 g stau în echilibru cu 1 kg. Ce masă are borcanul?', 'Pe balanță, un borcan și o greutate de două sute de grame stau în echilibru cu o greutate de un kilogram. Ce masă are borcanul?', '800 g', ['1200 g', '200 g'], 'Un kilogram are o mie de grame. Scade greutatea mică din cea mare.'),
    e('Ce este mai greu: 2 kg sau 1500 g?', 'Ce este mai greu: două kilograme sau o mie cinci sute de grame?', '2 kg', ['1500 g', 'la fel de grele'], 'Câte grame au două kilograme? Fiecare kilogram are o mie de grame.'),
  ];
}
