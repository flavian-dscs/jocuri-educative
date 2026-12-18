// Limba și literatura română, clasa a III-a: ce simt când citesc – aflăm ce simt personajele din vorbe, fapte
// și gesturi; spunem ce simțim noi, cititorii („Când am citit…, am simțit…, pentru că…”); ne punem în locul
// personajului („Dacă aș fi…, aș…”), gândind ce vede și ce știe el; imaginăm alt final. Text original:
// „Ciripel”, de Bipo (puiul de rândunică rănit, îngrijit cu ajutorul unui adult și al medicului veterinar). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-daca-as-fi-personajul', titlu: 'Ce simt când citesc? Dacă aș fi personajul', icon: '🐦', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-daca-as-fi-personajul'] };
export const CAPITOLE = ['Pornim', 'Ce simte personajul', 'Ce simt eu', 'Dacă aș fi…', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Ciripel', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Toamna, rândunelele se adunau să plece spre țările calde.'],
    ['r1', 'Puiul Ciripel avea o aripă rănită și nu putea zbura.'],
    ['r2', 'Privea cum pleacă ceilalți, iar ochii i se umpleau de lacrimi.'],
    ['r3', 'Luca l-a găsit în grădină și, cu tata, l-a dus la veterinar.'],
    ['r4', 'Apoi l-a îngrijit toată iarna, într-o cutie caldă.'],
    ['r5', 'Primăvara, Ciripel a zburat și a ciripit vesel deasupra casei.'],
  ], 85, { m: 16 }, 50),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const EMOTII = [
  { k: 'e1', e: '😢', l: 'la început', x: 156, y: 120, m: 90 },
  { k: 'e2', e: '😌', l: 'cu Luca', x: 312, y: 120, m: 90 },
  { k: 'e3', e: '😄', l: 'primăvara', x: 468, y: 120, m: 90 },
  { k: 'w1', w: 'tristețe', box: true, bg: '#bfdbfe', m: 22, x: 156, y: 260 },
  { k: 'w2', w: 'liniște', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 260 },
  { k: 'w3', w: 'bucurie', box: true, bg: '#bfdbfe', m: 22, x: 468, y: 260 },
];
const formula = (w1, w2) => [
  { k: 'fa', w: w1, box: true, bg: '#bbf7d0', m: 22, x: 312, y: 140 },
  { k: 'fb', w: w2, box: true, bg: '#fef3c7', m: 20, x: 312, y: 250 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când citim, nu doar aflăm ce se întâmplă. Simțim și noi, alături de personaje. Azi vorbim despre aceste sentimente.' },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Ciripel. Toamna, rândunelele se adunau să plece spre țările calde. Puiul Ciripel avea o aripă rănită și nu putea zbura. Privea cum pleacă ceilalți, iar ochii i se umpleau de lacrimi. Luca l-a găsit în grădină și, cu tata, l-a dus la veterinar. Apoi l-a îngrijit toată iarna, într-o cutie caldă. Primăvara, Ciripel a zburat și a ciripit vesel deasupra casei.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'gandeste', t: 'La început mi s-a strâns inima. La sfârșit am zâmbit!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Personajele simt, ca și noi. Aflăm ce simt din vorbele, faptele și gesturile lor. Ochii lui Ciripel se umpleau de lacrimi. Asta ne arată că era trist.', s: { obiecte: lumina('r2') } },
  { c: 'B', q: { text: 'Ce simte Ciripel când pleacă celelalte rândunele?', rostit: null, var: ['tristețe', 'bucurie', 'furie'], corect: 'tristețe', bine: 'Bravo! Lacrimile ne arată tristețea lui.', rau: 'Ochii i se umpleau de lacrimi: Ciripel era trist.' } },
  { c: 'B', q: { text: 'Ce simte Ciripel la sfârșit?', rostit: null, var: ['bucurie', 'frică', 'plictiseală'], corect: 'bucurie', bine: 'Corect! Ciripește vesel, deasupra casei: e bucuros că poate zbura.', rau: 'Ultimul rând spune că a ciripit vesel. Ciripel simte bucurie.' }, s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Vezi? Sentimentele se schimbă pe parcursul poveștii: tristețe la început, liniște când Luca îl îngrijește, bucurie primăvara.', s: { obiecte: EMOTII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și noi, cititorii, simțim ceva. Spunem trei lucruri, ca pe tablă: momentul, cu Când am citit; sentimentul, cu am simțit; și motivul, cu pentru că.', s: { obiecte: formula('Când am citit…, am simțit…, pentru că…', 'momentul, sentimentul, motivul') } },
  { c: 'C', poza: 'bucuros', t: 'Când am citit că avea aripa rănită, am simțit milă, pentru că nu putea pleca împreună cu ceilalți.' },
  { c: 'B', q: { text: 'Care propoziție spune ce simte cititorul?', rostit: null, var: ['Am simțit bucurie.', 'Rândunelele pleacă toamna.', 'Luca are o grădină.'], corect: 'Am simțit bucurie.', bine: 'Bravo! Cititorul spune ce a simțit el, cu cuvintele am simțit.', rau: 'Celelalte propoziții spun ce scrie în text. Am simțit bucurie spune ce simte cititorul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ne punem în locul personajului. Începem cu Dacă aș fi Luca sau Dacă aș fi Ciripel și spunem ce am face. Ne gândim ce vede personajul, ce știe și ce îi e greu.', s: { obiecte: formula('Dacă aș fi…, aș…', 'ce vede, ce știe, ce îi e greu') } },
  { c: 'C', poza: 'gandeste', t: 'Dacă aș fi Ciripel, mi-ar fi dor de familie toată iarna. Dar i-aș mulțumi lui Luca cu cel mai frumos cântec!' },
  { c: 'B', q: { text: 'Dacă ai fi Luca și ai găsi un pui rănit, ce ar fi bine să faci?', rostit: null, var: ['să chem un adult', 'să-l las în frig', 'să mă joc'], corect: 'să chem un adult', bine: 'Bravo! Așa a făcut și Luca: a mers cu tata la veterinar.', rau: 'Un pui rănit are nevoie de ajutor. Chemăm un adult, cum a făcut Luca.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', poza: 'arata', t: 'Ne putem imagina și alt final. Ce-ar fi dacă, în primăvara următoare, Ciripel s-ar întoarce cu familia lui și și-ar face cuib sub streașina casei lui Luca?', s: { obiecte: [{ k: 'cuib', e: '🏠🐦🐦', x: 312, y: 180, m: 100 }] } },
  { c: 'B', q: { text: 'Ce sentiment ne lasă acest final nou?', rostit: null, var: ['bucurie', 'teamă', 'tristețe'], corect: 'bucurie', bine: 'Perfect! Prietenia lor continuă, iar asta ne bucură.', rau: 'Ciripel se întoarce la prietenul lui. Finalul ne aduce bucurie.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim despre ce simțim când citim.', s: { obiecte: [], card: { titlu: '⭐ Ce simt când citesc?', randuri: ['Aflăm ce simte personajul din vorbe, fapte și gesturi.', 'Spunem: Când am citit…, am simțit…, pentru că…', 'Dacă aș fi personajul: ce vede, ce știe, ce îi e greu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne uităm la vorbele, faptele și gesturile personajului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ana a pierdut cheia și a început să plângă. Ce simte Ana?', null, 'tristețe', ['bucurie', 'mândrie']),
    e('Când a văzut tortul, Radu a sărit în sus și a bătut din palme. Ce simte Radu?', null, 'bucurie', ['frică', 'supărare']),
    e('Câinele a tremurat și s-a ascuns sub pat când a tunat. Ce simte câinele?', null, 'frică', ['bucurie', 'mândrie']),
    e('Cum începem să spunem ce am simțit la citire?', null, 'Când am citit…', ['Textul are titlul…', 'Autorul este…'], 'Spunem momentul, sentimentul și motivul.'),
    e('Ce înseamnă să te pui în locul personajului?', null, 'să gândești ca el', ['să-i schimbi numele', 'să copiezi textul']),
    e('Găsești un pui de pasăre rănit. Ce faci?', null, 'chem un adult', ['îl iau în ghiozdan', 'îl las acolo'], 'Un adult știe cum să ajute un animal rănit.'),
  ];
}
