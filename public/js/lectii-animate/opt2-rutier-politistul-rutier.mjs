// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Polițistul rutier – cum îl recunoaștem
// (uniformă, chipiu, vestă reflectorizantă, fluier, baston, mașina poliției) și cum ne ajută. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-politistul-rutier', titlu: 'Polițistul rutier: cum îl recunoaștem și cum ne ajută', icon: '👮', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-politistul-rutier'] };
export const CAPITOLE = ['Pornim', 'Cum îl recunoaștem', 'Ce face', 'Cum ne ajută', 'Regula'];

const POL = { k: 'pol', e: '👮', x: 312, y: 170, m: 140 };
const eticheta = (k, w, x, y) => ({ k, w, box: true, bg: '#fff', c: '#333', x, y, m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi facem cunoștință cu un prieten al tuturor celor de pe stradă: polițistul rutier.', s: { obiecte: [POL] } },
  { c: 'C', poza: 'gandeste', t: 'Polițistul rutier? Prin ce se deosebește de alți polițiști?' },
  { c: 'B', poza: 'arata', t: 'Polițistul rutier are grijă de circulația pe drumuri. El veghează ca pietonii, bicicliștii și șoferii să respecte regulile.', s: { obiecte: [{ ...POL, y: 130, m: 110 }, { k: 'pieton', e: '🚶', x: 150, y: 280, m: 70 }, { k: 'bici', e: '🚲', x: 312, y: 280, m: 70 }, { k: 'masina', e: '🚗', x: 474, y: 280, m: 70 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Îl recunoaștem după uniformă. Pe cap poartă un chipiu, iar peste uniformă are adesea o vestă reflectorizantă, pe care scrie „Poliția”.', s: { obiecte: [{ ...POL, x: 230 }, eticheta('chipiu', 'chipiu', 450, 90), eticheta('vesta', 'vestă reflectorizantă', 450, 170), eticheta('scris', 'POLIȚIA', 450, 250)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce vesta lui strălucește?' },
  { c: 'B', poza: 'arata', t: 'Ca să fie văzut ușor de șoferi, și ziua, și noaptea. Vesta strălucește în lumina farurilor. Și noi putem purta haine deschise la culoare sau elemente reflectorizante, ca să fim văzuți.', s: { obiecte: [{ k: 'vesta', e: '🦺', x: 230, y: 170, m: 120, lumina: true }, { k: 'far', e: '🔦', x: 430, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'În mână poate avea un fluier și un baston special, cu care dă semnale celor din trafic.', s: { obiecte: [{ ...POL, x: 230 }, eticheta('fluier', 'fluier', 450, 130), eticheta('baston', 'baston', 450, 220)] } },
  { c: 'B', poza: 'arata', t: 'Polițistul rutier poate merge pe jos, pe motocicletă sau cu mașina poliției. Pe mașină scrie „Poliția” și are girofar, adică lumini care clipesc.', s: { obiecte: [{ k: 'mot', e: '🏍️', x: 180, y: 170, m: 110 }, { k: 'auto', e: '🚓', x: 440, y: 170, m: 120 }, { k: 'gir', e: '🚨', x: 440, y: 70, m: 60, cls: 'pulseaza' }] } },
  { c: 'B', q: { text: 'După ce îl recunoaștem pe polițistul rutier?', var: ['după uniformă și vesta reflectorizantă', 'după ghiozdan', 'după bicicletă'], corect: 'după uniformă și vesta reflectorizantă', bine: 'Corect! Uniforma, chipiul și vesta ne arată că este polițist.', rau: 'Polițistul rutier poartă uniformă, chipiu și, adesea, o vestă reflectorizantă. După ele îl recunoaștem.' }, s: { obiecte: [POL] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce face polițistul rutier? Dirijează circulația în intersecții, mai ales când semaforul nu merge sau când sunt foarte multe mașini.', s: { obiecte: [{ ...POL, m: 110 }, { k: 'm1', e: '🚗', x: 120, y: 170, m: 70 }, { k: 'm2', e: '🚌', x: 504, y: 170, m: 70 }, { k: 'sem', e: '🚦', x: 312, y: 50, m: 60, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Îi ajută pe copii să traverseze lângă școli. Verifică dacă șoferii respectă viteza și regulile. Și are grijă de oameni atunci când apare o problemă pe drum.', s: { obiecte: [{ k: 'scoala', e: '🏫', x: 160, y: 170, m: 110 }, { ...POL, x: 340, m: 110 }, { k: 'copii', e: '🧒', x: 480, y: 200, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Semnalele polițistului sunt mai importante decât semaforul și decât indicatoarele. Când el dirijează circulația, toți ascultăm de el.', s: { obiecte: [{ ...POL, x: 200 }, { k: 'mai', w: 'mai important', box: true, bg: '#2e7d32', c: '#fff', x: 330, y: 170, m: 24 }, { k: 'sem', e: '🚦', x: 470, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Semaforul arată verde, dar polițistul îți face semn să stai. Ce faci?', var: ['stau și ascult de polițist', 'trec, pentru că e verde', 'alerg repede'], corect: 'stau și ascult de polițist', bine: 'Bravo! Semnalele polițistului sunt mai importante decât semaforul.', rau: 'Când polițistul dirijează circulația, ascultăm întâi de el, chiar dacă semaforul arată altceva.' }, s: { obiecte: [{ ...POL, x: 230 }, { k: 'sem', e: '🚦', x: 430, y: 170, m: 100 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Deci polițistul rutier ne ajută pe toți?' },
  { c: 'B', poza: 'arata', t: 'Da! Datorită lui, circulația este mai ordonată și mai sigură. Șoferii merg mai atent, iar pietonii traversează liniștiți.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 200, m: 44 }, { k: 'pieton', e: '🚶', x: 312, y: 110, m: 80 }, { ...POL, x: 520, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă te-ai rătăcit sau ai nevoie de ajutor pe stradă, te poți adresa unui polițist. Polițistul este un prieten al copiilor.', s: { obiecte: [{ ...POL, x: 230 }, { k: 'copil', e: '🧒', x: 420, y: 200, m: 100 }, { k: 'inima', e: '🤝', x: 330, y: 80, m: 60 }] } },
  { c: 'B', q: { text: 'Te-ai rătăcit de părinți pe stradă. Pe cine poți ruga să te ajute?', var: ['pe un polițist', 'pe nimeni', 'pe un porumbel'], corect: 'pe un polițist', bine: 'Corect! Polițistul te ajută să-ți găsești familia.', rau: 'Când ne-am rătăcit, cerem ajutorul unui polițist. El știe ce să facă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cum ne ajută polițistul rutier?', var: ['are grijă să fim în siguranță pe drum', 'ne dă teme', 'vinde bilete de autobuz'], corect: 'are grijă să fim în siguranță pe drum', bine: 'Perfect! Polițistul rutier are grijă de siguranța tuturor.', rau: 'Polițistul rutier dirijează circulația și veghează ca toți să fim în siguranță pe drum.' }, s: { obiecte: [POL] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează un polițist rutier. Nu uita uniforma, chipiul, vesta reflectorizantă și fluierul. Apoi arată-le colegilor desenul și spune-le cum ne ajută el.', s: { obiecte: [{ k: 'creion', e: '🖍️', x: 200, y: 170, m: 100 }, { k: 'foaie', e: '📄', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îl desenez la o intersecție, dirijând mașinile!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre polițistul rutier!', s: { obiecte: [], card: { titlu: '⭐ Polițistul rutier', randuri: ['Îl recunosc după uniformă, chipiu și vestă', 'Are fluier și baston pentru semnale', 'Dirijează circulația și ne ajută', 'Ascult întâi de el, apoi de semafor', 'Îi pot cere ajutorul când am nevoie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Polițistul rutier poartă uniformă, chipiu și vestă reflectorizantă. Are fluier și baston. Dirijează circulația și ne ajută.' });
  return [
    e('Polițistul rutier are grijă de...', 'circulația pe drumuri', ['grădina școlii', 'animalele din pădure']),
    e('Peste uniformă, polițistul poartă adesea...', 'o vestă reflectorizantă', ['un costum de baie', 'o pelerină de magician']),
    e('Vesta reflectorizantă îl ajută să fie...', 'văzut ușor', ['mai înalt', 'mai rapid']),
    e('Cu ce dă polițistul semnale?', 'cu brațele, fluierul și bastonul', ['cu mingea', 'cu umbrela']),
    e('Lumina care clipește pe mașina poliției se numește...', 'girofar', ['far de ceață', 'lanternă']),
    e('Ce e mai important: polițistul sau semaforul?', 'polițistul', ['semaforul', 'niciunul']),
    e('Polițistul rutier dirijează circulația mai ales când...', 'semaforul nu merge', ['plouă cu soare', 'e duminică']),
    e('Te-ai rătăcit pe stradă. Cine te poate ajuta?', 'un polițist', ['un necunoscut din mașină', 'nimeni']),
    e('Polițistul rutier este...', 'un prieten al copiilor', ['un personaj de poveste', 'un vânzător']),
  ];
}
