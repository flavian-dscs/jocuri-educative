// Educație fizică, clasa I: Pozițiile de bază (stând, pe genunchi, șezând, culcat), poziții derivate și postura corectă la ecran. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-pozitii-postura', titlu: 'Pozițiile de bază și postura', icon: '🧎', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['1-educatie-fizica-pozitii-postura'] };
export const CAPITOLE = ['Pornim', 'Pozițiile de bază', 'Poziții noi', 'Postura la ecran', 'Regula'];

const baza = rand([['st', '🧍', 'stând'], ['ge', '🧎', 'pe genunchi'], ['se', '🧘', 'șezând'], ['cu', '🛌', 'culcat']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pozițiile de bază din gimnastică și cum ne ținem corpul drept, chiar și acum, în fața ecranului.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pozițiile de bază sunt: stând, pe genunchi, șezând și culcat. Din ele pornesc aproape toate exercițiile.', s: { obiecte: baza } },
  { c: 'B', poza: 'arata', t: 'Culcat putem sta pe spate, cu fața în sus, sau pe burtă, cu fața în jos. Mai există poziția atârnat, la scara fixă, dar pe aceea o facem doar la sală, cu profesorul.', s: { obiecte: cu(baza, 'cu', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe sol, cu picioarele întinse înainte și spatele drept, stăm în poziția...', var: ['șezând', 'culcat', 'pe genunchi'], corect: 'șezând', bine: 'Corect! Aceasta e poziția șezând.', rau: 'Pe sol, cu picioarele întinse înainte, stăm în poziția șezând.' }, s: { obiecte: cu(baza, 'se', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Din pozițiile de bază facem altele noi: stând depărtat, cu picioarele larg; stând pe vârfuri, ca o balerină; și ghemuit, ca un iepuraș.', s: { obiecte: rand([['dep', '🧍', 'stând depărtat'], ['var', '🩰', 'pe vârfuri'], ['ghem', '🐇', 'ghemuit']], 160, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Iepurașul stă ghemuit, cu urechile ciulite!' },
  { c: 'B', poza: 'arata', t: 'Ghemuitul ne ajută și acasă. Când ridicăm ceva greu de jos, ne ghemuim cu spatele drept, în loc să ne aplecăm cocoșați.', s: { obiecte: rand([['ghem', '🐇', 'ghemuit'], ['cutie', '📦', 'cutia cu jucării']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum ridicăm de jos cutia cu jucării?', var: ['ghemuit, cu spatele drept', 'aplecat, cu spatele cocoșat', 'trăgând de ea'], corect: 'ghemuit, cu spatele drept', bine: 'Bravo! Așa nu ne doare spatele.', rau: 'Ne ghemuim cu spatele drept și ne ridicăm din picioare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și acum, la ecran! Spatele sprijinit de spătar, tălpile pe podea, iar ecranul în fața ochilor, nu jos, în poală.', s: { obiecte: rand([['ecran', '💻', 'în fața ochilor'], ['scaun', '🪑', 'spatele sprijinit']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă aplecăm mult capul spre telefon, facem gât de țestoasă. Gâtul obosește, iar spatele se cocoșează.', s: { obiecte: [{ k: 'd', e: '🐢', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Unde ținem ecranul?', var: ['în fața ochilor', 'jos, în poală', 'lângă ureche'], corect: 'în fața ochilor', bine: 'Corect! Așa gâtul stă drept.', rau: 'Ecranul îl ținem în fața ochilor, ca să nu aplecăm capul.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă stau mult la tabletă?' },
  { c: 'B', poza: 'bucuros', t: 'După o lecție, te ridici și faci o pauză de mișcare. Te întinzi spre tavan, ca o pisică după somn.', s: { obiecte: [{ k: 'd', e: '🐈', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem după ce stăm mult la ecran?', var: ['o pauză de mișcare', 'încă o oră', 'o gustare dulce'], corect: 'o pauză de mișcare', bine: 'Bravo! Mușchii se bucură de mișcare.', rau: 'După mult timp la ecran facem o pauză de mișcare.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: patru poziții de bază, ghemuit cu spatele drept și, la ecran, spatele sprijinit și capul drept.', s: { obiecte: [], card: { titlu: '⭐ Pozițiile și postura', randuri: ['Stând, pe genunchi, șezând, culcat', 'Ridic de jos: ghemuit, spatele drept', 'La ecran: spatele sprijinit, pauze'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pozițiile de bază: stând, pe genunchi, șezând, culcat. Ridicăm ceva de jos ghemuit, cu spatele drept. La ecran stăm sprijiniți și facem pauze.' });
  return [
    e('🧎 Ce poziție arată desenul?', 'Ce poziție arată desenul?', 'pe genunchi', ['culcat', 'stând']),
    e('Cu picioarele larg depărtate stăm în poziția...', null, 'stând depărtat', ['ghemuit', 'șezând']),
    e('Poziția atârnat o facem la...', null, 'scara fixă, la sală', ['dulap', 'pervaz']),
    e('🐢 Capul aplecat mult spre telefon se numește...', 'Capul aplecat mult spre telefon, cum se numește?', 'gât de țestoasă', ['postură corectă', 'pauză de mișcare']),
    e('Culcat, cu fața în sus, înseamnă culcat pe...', null, 'spate', ['burtă', 'genunchi']),
    e('Când ridicăm ceva de jos, spatele este...', null, 'drept', ['cocoșat', 'răsucit']),
  ];
}
