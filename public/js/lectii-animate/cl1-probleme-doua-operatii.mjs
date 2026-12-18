// Matematică și explorarea mediului, clasa I: Probleme care se rezolvă prin două operații (pas cu pas, apoi într-un singur exercițiu). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-probleme-doua-operatii', titlu: 'Probleme cu două operații', icon: '🕵️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-probleme-doua-operatii'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Altă problemă', 'Încearcă tu', 'Regula'];

// povestea problemei, pe cartonașe: ce avem la început și ce se întâmplă, pe rând
const poveste = (lista, lum = []) => lista.map(([e, w, bg], i, a) => ({ k: `pv${i}`, w: `${w} ${e}`, box: true, bg, m: 32, x: Math.round((624 * (i + 1)) / (a.length + 1)), y: 90, lumina: lum.includes(i) }));
const VERDE = '#bbf7d0', ROSU = '#fecaca';
const MARA = [['✏️', '14'], ['🎁', '+ 8', VERDE], ['👦', '− 5', ROSU]];
const PARCARE = [['🚗', '30'], ['👋', '− 10', ROSU], ['🚙', '+ 15', VERDE]];
const POM = [['🍎', '25'], ['🍂', '− 6', ROSU], ['🧺', '− 10', ROSU]];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme mai lungi, care au nevoie de două calcule.' },
  { c: 'C', poza: 'gandeste', t: 'Două calcule? Dar problema are o singură întrebare la sfârșit.' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Dar pe drum trebuie să aflăm ceva mai întâi. Mergem pas cu pas, ca un detectiv.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: Mara are paisprezece creioane. De ziua ei primește încă opt. Apoi îi dă fratelui ei cinci creioane. Câte creioane are Mara acum?', s: { obiecte: poveste(MARA) } },
  { c: 'B', q: { text: '14 + 8 = ?', rostit: 'Primul pas: Mara are paisprezece creioane și primește opt. Câte are după cadou?', var: [22, 21, 6], corect: 22, bine: 'Bravo! După cadou, Mara are douăzeci și două de creioane.', rau: 'Paisprezece plus șase fac douăzeci, și încă doi fac douăzeci și doi.' }, s: { obiecte: poveste(MARA, [0, 1]), creta: ['14 + 8 = ?'], cretaY: 170 } },
  { c: 'B', q: { text: '22 − 5 = ?', rostit: 'Al doilea pas: din douăzeci și două de creioane, Mara dă cinci. Câte îi rămân?', var: [17, 27, 18], corect: 17, bine: 'Corect! Îi rămân șaptesprezece creioane.', rau: 'Din douăzeci și doi luăm doi și ajungem la douăzeci, apoi încă trei: șaptesprezece.' }, s: { obiecte: poveste(MARA, [2]), creta: ['14 + 8 = 22', '22 − 5 = ?'] } },
  { c: 'B', poza: 'bucuros', t: 'Scriem și răspunsul: Mara are acum șaptesprezece creioane.', s: { creta: ['14 + 8 = 22', '22 − 5 = 17', '!R: 17 creioane'] } },
  { c: 'B', poza: 'arata', t: 'Cei doi pași îi putem scrie și într-un singur exercițiu: paisprezece plus opt minus cinci egal șaptesprezece.', s: { creta: ['!14 + 8 − 5 = 17'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Altă problemă: în parcare sunt treizeci de mașini. Pleacă zece. Apoi mai vin cincisprezece. Câte mașini sunt acum în parcare?', s: { obiecte: poveste(PARCARE), creta: [] } },
  { c: 'B', q: { text: '30 − 10 = ?', rostit: 'Primul pas: sunt treizeci de mașini și pleacă zece. Câte rămân?', var: [20, 40, 10], corect: 20, bine: 'Da! Rămân douăzeci de mașini.', rau: 'Trei zeci minus o zece fac două zeci: douăzeci.' }, s: { obiecte: poveste(PARCARE, [0, 1]), creta: ['30 − 10 = ?'] } },
  { c: 'B', q: { text: '20 + 15 = ?', rostit: 'Al doilea pas: rămân douăzeci și mai vin cincisprezece. Câte mașini sunt acum?', var: [35, 25, 5], corect: 35, bine: 'Perfect! Acum sunt treizeci și cinci de mașini.', rau: 'Douăzeci plus zece fac treizeci, și încă cinci fac treizeci și cinci.' }, s: { obiecte: poveste(PARCARE, [2]), creta: ['30 − 10 = 20', '20 + 15 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Primul calcul îmi dă un număr nou, iar cu el fac al doilea calcul.', s: { creta: ['30 − 10 = 20', '20 + 15 = 35', '!R: 35 de mașini'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Un pom are douăzeci și cinci de mere. Șase cad pe jos, iar bunicul culege zece. Câte mere au rămas în pom?', s: { obiecte: poveste(POM), creta: [] } },
  { c: 'B', q: { text: 'Ce facem la fiecare pas?', rostit: 'Merele cad, apoi sunt culese. Ce facem la fiecare pas: adunăm sau scădem?', var: ['scădem', 'adunăm'], corect: 'scădem', bine: 'Da! Merele pleacă din pom de două ori, deci scădem de două ori.', rau: 'Merele pleacă din pom, deci rămân mai puține. Scădem, la ambii pași.' } },
  { c: 'B', q: { text: '25 − 6 − 10 = ?', rostit: 'Douăzeci și cinci minus șase, apoi minus zece. Câte mere au rămas în pom?', var: [9, 19, 11], corect: 9, bine: 'Bravo! Douăzeci și cinci minus șase egal nouăsprezece, iar nouăsprezece minus zece egal nouă.', rau: 'Primul pas: douăzeci și cinci minus șase egal nouăsprezece. Al doilea: nouăsprezece minus zece egal nouă.' }, s: { creta: ['25 − 6 = ?', '… − 10 = ?'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii detectivului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu două operații', randuri: ['Citim și aflăm ce știm.', 'Pasul 1: aflăm numărul nou: 14 + 8 = 22.', 'Pasul 2: răspundem la întrebare: 22 − 5 = 17.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fă un pas, apoi altul: întâi află numărul nou, apoi răspunde la întrebare.' });
  return [
    e('🍬 Ai 10, primești 5, mănânci 3. Câte ai?', 'Ai zece bomboane, primești cinci și mănânci trei. Câte bomboane ai acum?', 12, [18, 8]),
    e('🧒 În clasă: 20. Pleacă 4, vin 2. Câți sunt?', 'În clasă sunt douăzeci de copii. Pleacă patru, apoi vin doi. Câți copii sunt acum în clasă?', 18, [22, 14]),
    e('📚 Pe raft: 30. Se pun 20, se iau 15. Câte sunt?', 'Pe raft sunt treizeci de cărți. Se mai pun douăzeci, apoi se iau cincisprezece. Câte cărți sunt pe raft?', 35, [65, 25]),
    e('40 + 8 − 10 = ?', 'Patruzeci plus opt minus zece. Cât fac?', 38, [58, 42]),
    e('🔵 Dan are 12 bile. Ana are cu 5 mai multe. Câte au împreună?', 'Dan are douăsprezece bile. Ana are cu cinci mai multe decât Dan. Câte bile au împreună?', 29, [17, 19]),
    e('50 − 20 − 10 = ?', 'Cincizeci minus douăzeci minus zece. Cât fac?', 20, [40, 30]),
  ];
}
