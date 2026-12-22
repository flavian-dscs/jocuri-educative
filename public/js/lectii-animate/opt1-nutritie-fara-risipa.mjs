// Educație nutrițională (opțional), clasa I: Fără risipă – cumpărăm și păstrăm cu grijă. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-fara-risipa', titlu: 'Fără risipă: cumpărăm și păstrăm cu grijă', icon: '🧺', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-fara-risipa'] };
export const CAPITOLE = ['Pornim', 'Cumpărăm cu grijă', 'Păstrăm cu grijă', 'În farfurie', 'Regula'];

const LISTA = { k: 'lista', box: true, w: '📝 lapte, pâine, mere', bg: '#fff', c: '#333', x: 312, y: 90, m: 30 };
const PASTRARE = [
  { k: 'frig', e: '🧊', l: 'frigider: lapte, brânză, carne', x: 130, y: 150, m: 80 },
  { k: 'paine', e: '🍞', l: 'pâinea: în pungă, la loc uscat', x: 312, y: 150, m: 80 },
  { k: 'camara', e: '🫙', l: 'cămară: orez, făină, paste', x: 494, y: 150, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre risipă. Risipa înseamnă să aruncăm mâncare bună, care se putea mânca.', s: { obiecte: [{ k: 'cos', e: '🗑️', x: 312, y: 160, m: 130, tai: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri am aruncat jumătate de covrig. Nu mai voiam.' },
  { c: 'B', poza: 'bucuros', t: 'Se întâmplă! Data viitoare poți să îl păstrezi pentru mai târziu. Hai să învățăm cum evităm risipa.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Risipa începe la cumpărături. Înainte să plecăm la magazin, ne uităm în frigider și în cămară, ca să vedem ce avem deja.', s: { obiecte: rand([['frig', '🧊', 'frigider'], ['camara', '🫙', 'cămară']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Apoi facem o listă de cumpărături, cu ce ne lipsește. La magazin, cumpărăm doar ce scrie pe listă.', s: { obiecte: [LISTA, { k: 'cos', e: '🛒', x: 312, y: 230, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Cumpărăm cât ne trebuie, nu mai mult. Dacă luăm prea multe fructe, ele se pot strica până le mâncăm.', s: { obiecte: [{ k: 'putin', box: true, w: '🍎🍎🍎 cât ne trebuie', bg: '#e8f5e9', c: '#2e7d32', x: 312, y: 110, m: 30 }, { k: 'mult', box: true, w: '🍎🍎🍎🍎🍎🍎🍎🍎 prea multe', bg: '#ffebee', c: '#c62828', x: 312, y: 230, m: 30, tai: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd la magazin ceva care nu e pe listă?' },
  { c: 'B', poza: 'bucuros', t: 'Te gândești dacă chiar ai nevoie de el și întrebi un adult. De multe ori, lista e de ajuns.' },
  { c: 'B', q: { text: 'Ce facem înainte să mergem la cumpărături?', var: ['ne uităm ce avem și facem o listă', 'luăm tot ce vedem', 'aruncăm mâncarea din frigider'], corect: 'ne uităm ce avem și facem o listă', bine: 'Bravo! Lista ne ajută să cumpărăm doar ce ne trebuie.', rau: 'Mai întâi vedem ce avem acasă, apoi facem o listă cu ce lipsește.' }, s: { obiecte: [LISTA] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acasă, fiecare aliment are locul lui. Laptele, brânza și carnea stau la frigider. Pâinea stă într-o pungă sau într-o cutie. Orezul și făina stau în cămară.', s: { obiecte: PASTRARE } },
  { c: 'B', poza: 'arata', t: 'În frigider, punem alimentele noi în spate, iar pe cele mai vechi în față, ca să le mâncăm primele.', s: { obiecte: [{ k: 'fata', box: true, w: '⬅️ față: vechi, le mâncăm primele', bg: '#fff8e1', c: '#e65100', x: 312, y: 110, m: 26 }, { k: 'spate', box: true, w: 'spate: noi ➡️', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 220, m: 26 }] } },
  { c: 'B', poza: 'arata', t: 'Pe ambalaj scrie până când se poate mânca un aliment. Un adult verifică data și ne spune ce trebuie mâncat mai întâi.', s: { obiecte: [{ k: 'data', box: true, w: '📅 consumați până la: 15.05', bg: '#fff', c: '#333', x: 312, y: 150, m: 28 }] } },
  { c: 'B', q: { text: 'Unde păstrăm laptele?', var: ['în frigider', 'pe calorifer', 'la soare, pe geam'], corect: 'în frigider', bine: 'Corect! Laptele stă la rece, ca să nu se strice.', rau: 'Laptele se strică repede la cald. Îl păstrăm în frigider.' }, s: { obiecte: PASTRARE } },
  { c: 'B', q: { text: 'Ce alimente punem în fața frigiderului?', var: ['pe cele mai vechi', 'pe cele cumpărate azi'], corect: 'pe cele mai vechi', bine: 'Bravo! Așa le mâncăm primele, înainte să se strice.', rau: 'În față punem alimentele mai vechi, ca să le mâncăm primele.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și la masă putem evita risipa. Ne punem în farfurie puțin, și dacă ne mai este foame, mai luăm.', s: { obiecte: rand([['putin', '🍽️', 'puțin'], ['plus', '➕', 'mai iau'], ['gol', '😋', 'farfurie goală']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ce rămâne în oală se pune într-o cutie cu capac, la frigider. A doua zi o putem mânca.', s: { obiecte: [{ k: 'cutie', e: '🥡', x: 230, y: 160, m: 110 }, { k: 'frig', e: '🧊', x: 420, y: 160, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Iar pâinea uscată o putem face pesmet sau crutoane!' },
  { c: 'B', q: { text: 'Câtă mâncare îți pui în farfurie?', var: ['puțin, și mai iau dacă vreau', 'cât de mult încape', 'nimic'], corect: 'puțin, și mai iau dacă vreau', bine: 'Perfect! Așa nu rămâne mâncare de aruncat.', rau: 'Ne punem puțin și mai luăm dacă ne este foame. Așa nu aruncăm mâncare.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu familia, desenați lista de cumpărături pentru săptămâna aceasta. Tu desenezi fiecare aliment, iar adultul scrie numele lui.', s: { obiecte: [LISTA, { k: 'creion', e: '🖍️', x: 312, y: 220, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez mere, lapte și pâine. Nimic în plus!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mâncarea e prețioasă, nu o risipim!', s: { obiecte: [], card: { titlu: '⭐ Fără risipă', randuri: ['📝 Lista: cumpăr doar ce lipsește', '🧊 Fiecare aliment la locul lui', '⬅️ Cele vechi în față', '🍽️ În farfurie – puțin, apoi mai iau'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Facem listă, cumpărăm cât ne trebuie, păstrăm fiecare aliment la locul lui și punem puțin în farfurie.' });
  return [
    e('🗑️ Risipa înseamnă...', 'să aruncăm mâncare bună', ['să mâncăm tot', 'să spălăm vasele']),
    e('📝 La magazin cumpărăm...', 'ce scrie pe listă', ['tot ce vedem', 'doar dulciuri']),
    e('🍞 Pâinea o păstrăm...', 'într-o pungă sau o cutie', ['în apă', 'pe jos']),
    e('🧀 Brânza o păstrăm...', 'în frigider', ['pe calorifer', 'în ghiozdan, o săptămână']),
    e('🍚 Orezul stă...', 'în cămară', ['în cada de baie', 'la soare']),
    e('🥡 Mâncarea rămasă în oală...', 'o punem la frigider, într-o cutie', ['o aruncăm imediat', 'o lăsăm pe masă o săptămână']),
    e('Alimentele vechi din frigider le punem...', 'în față', ['în spate, ascunse', 'pe jos']),
    e('🍽️ În farfurie îmi pun...', 'puțin, apoi mai iau', ['cât mai mult', 'mâncarea tuturor']),
  ];
}
