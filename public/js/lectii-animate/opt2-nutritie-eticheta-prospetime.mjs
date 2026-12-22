// Educație nutrițională (opțional), clasa a II-a: Citim eticheta și verificăm prospețimea. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-eticheta-prospetime', titlu: 'Citim eticheta și verificăm prospețimea', icon: '🏷️', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-eticheta-si-prospetimea'] };
export const CAPITOLE = ['Pornim', 'Eticheta', 'Termenul de valabilitate', 'Proaspăt sau nu?', 'Păstrarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ETICHETA = coloanaCuv([['n', '🏷️ Iaurt natural'], ['i', 'Ingrediente: lapte, culturi lactice'], ['d', 'A se consuma înainte de: 20.05'], ['p', 'A se păstra la frigider']], 80, { bg: '#ffffff', c: '#333', m: 22 }, 70);
const SUC = coloanaCuv([['s0', '🧃 Băutură de mere'], ['s1', 'Ingrediente: apă, zahăr, suc de mere']], 110, { bg: '#ffffff', c: '#333', m: 22 }, 80);
const SIMTURI = rand([['ochi', '👀', 'culoarea'], ['nas', '👃', 'mirosul'], ['mana', '✋', 'textura']], 150, { m: 95 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi devenim detectivi: citim etichetele și verificăm dacă alimentele sunt proaspete.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce este o etichetă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Eticheta este textul de pe ambalaj. Ne spune ce aliment este, ce ingrediente are, până când îl putem mânca și cum îl păstrăm.', s: { obiecte: ETICHETA } },
  { c: 'B', poza: 'arata', t: 'Ingredientele sunt scrise în ordine. Primul ingredient este cel care se află în cantitatea cea mai mare.', s: { obiecte: cu(ETICHETA, 'i', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe o băutură scrie: apă, zahăr, suc de mere. Ce are cel mai mult?', var: ['apă', 'suc de mere', 'zahăr'], corect: 'apă', bine: 'Corect! Apa e prima. Și uite: zahărul e mai mult decât sucul de mere!', rau: 'Primul ingredient e cel mai mult. Aici, primul este apa.' }, s: { obiecte: SUC } },
  { c: 'B', poza: 'arata', t: 'Pe unele etichete vezi litera E urmată de niște cifre. Așa sunt notați aditivii: substanțe puse ca alimentul să aibă altă culoare, alt gust sau să țină mai mult.', s: { obiecte: [et('e', 'E…  E…  E…', 312, 130, '#ffffff', 40), et('ad', 'aditivi', 312, 250, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'Conservanții sunt aditivi care nu lasă alimentul să se strice repede. Noi alegem mai des alimente cu puține ingrediente, pe care le cunoaștem.', s: { obiecte: [et('bun', '✅ puține ingrediente, cunoscute', 312, 130, '#bbf7d0'), et('mult', '🤔 o listă lungă, cu multe E-uri', 312, 230, '#fecdd3')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe ambalaj scrie și termenul de valabilitate: după cuvintele „a se consuma înainte de” urmează o dată.', s: { obiecte: cu(ETICHETA, 'd', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă data a trecut, alimentul nu se mai mănâncă. Îl arătăm unui adult.', s: { obiecte: [{ k: 'cal', e: '📅', x: 230, y: 150, m: 100 }, { k: 'adult', e: '🧑', l: 'arăt unui adult', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Termenul de valabilitate a trecut. Ce facem?', var: ['nu îl mâncăm și îi spunem unui adult', 'îl mâncăm repede', 'îl gustăm puțin'], corect: 'nu îl mâncăm și îi spunem unui adult', bine: 'Bravo! Un aliment expirat nu se mai mănâncă.', rau: 'Dacă data a trecut, alimentul nu se mai mănâncă, nici măcar puțin. Îi spunem unui adult.' }, s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fructele și legumele din piață nu au etichetă. La ele ne folosim de ochi, de nas și de degete: culoarea, mirosul și textura, adică dacă sunt tari sau moi.', s: { obiecte: SIMTURI } },
  { c: 'B', poza: 'arata', t: 'Un măr proaspăt are culoare vie, miroase frumos și este tare. Un măr vechi este zbârcit, moale sau are pete.', s: { obiecte: [{ k: 'prosp', e: '🍎', l: 'proaspăt', x: 200, y: 150, m: 110 }, { k: 'vechi', e: '🍎', l: 'zbârcit, cu pete', x: 424, y: 150, m: 80, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Dacă un aliment are mucegai, adică un puf verde sau alb, nu îl gustăm și nu îl mirosim de aproape. Îl arătăm unui adult.', s: { obiecte: [et('muc', '🦠 puf verde sau alb = mucegai', 312, 130, '#fecdd3'), et('nu', '🚫 nu gustăm, arătăm unui adult', 312, 230, '#ffffff')] } },
  { c: 'B', q: { text: 'Cum arată o roșie proaspătă?', var: ['roșie aprinsă, tare, fără pete', 'moale și cu puf alb', 'zbârcită și maronie'], corect: 'roșie aprinsă, tare, fără pete', bine: 'Corect! Culoarea vie și textura tare arată că e proaspătă.', rau: 'O roșie proaspătă are culoare vie, e tare și nu are pete.' }, s: { obiecte: [{ k: 'rosie', e: '🍅', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Laptele, brânza, carnea și ouăle se păstrează în frigider. Orezul, pastele și făina stau în cămară, în ambalaje bine închise.', s: { obiecte: [et('frig', '🧊 frigider: 🥛 🧀 🍗 🥚', 312, 120, '#bfdbfe', 26), et('cam', '🏠 cămară: 🍚 🍝 🌾, bine închise', 312, 230, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce e mai bun: un aliment natural sau unul procesat?' },
  { c: 'B', poza: 'arata', t: 'Alimentul natural e așa cum l-a dat natura: un măr, un morcov, un ou. Cel procesat a fost schimbat în fabrică, cum sunt chipsurile sau sucul cu zahăr. Mâncăm mai des alimente naturale.', s: { obiecte: [et('nat', '🌱 natural: 🍎 🥕 🥚', 312, 120, '#bbf7d0', 26), et('proc', '🏭 procesat: chipsuri, suc cu zahăr', 312, 230, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Care aliment este natural?', var: ['morcovul', 'chipsurile', 'bomboanele'], corect: 'morcovul', bine: 'Bravo! Morcovul e așa cum l-a dat natura.', rau: 'Chipsurile și bomboanele sunt făcute în fabrică. Morcovul este natural.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, alege trei ambalaje. Cu un adult, găsește pe fiecare termenul de valabilitate și primul ingredient.', s: { obiecte: rand([['a1', '📦'], ['a2', '🥫'], ['a3', '🧃']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am găsit deja: la iaurt, primul ingredient este laptele!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Detectivul de alimente', randuri: ['Citesc data: a trecut? Nu mănânc!', 'Primul ingredient e cel mai mult', 'Proaspăt: culoare vie, miros bun, tare', 'Frigider sau ambalaj bine închis', 'Aleg mai des alimente naturale'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Citim data și ingredientele. Verificăm culoarea, mirosul și textura. Păstrăm alimentele corect.' });
  return [
    e('🏷️ Pe etichetă, primul ingredient se află...', 'în cantitatea cea mai mare', ['în cantitatea cea mai mică', 'doar pe capac']),
    e('📅 „A se consuma înainte de” arată...', 'termenul de valabilitate', ['prețul', 'numele magazinului']),
    e('Un aliment expirat...', 'nu se mai mănâncă', ['se mănâncă repede', 'se gustă puțin']),
    e('👃 Cu nasul verificăm...', 'mirosul', ['culoarea', 'prețul']),
    e('🍎 Un măr proaspăt este...', 'tare, cu culoare vie', ['zbârcit', 'moale și cu pete']),
    e('Puful verde de pe pâine se numește...', 'mucegai', ['zahăr', 'făină']),
    e('🥛 Laptele se păstrează...', 'în frigider', ['pe calorifer', 'la soare']),
    e('Care aliment este procesat?', 'chipsurile', ['mărul', 'oul']),
    e('Conservanții ajută alimentul...', 'să nu se strice repede', ['să crească', 'să fie mai proaspăt cules']),
  ];
}
