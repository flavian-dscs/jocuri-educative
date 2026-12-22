// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Indicatoare rutiere pentru bicicliști –
// forme și culori (obligare, interzicere, avertizare); pista pentru biciclete, sfârșitul pistei, accesul interzis
// bicicletelor, „Atenție, bicicliști”; joc de recunoaștere. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-indicatoare-biciclisti', titlu: 'Indicatoare rutiere pentru bicicliști', icon: '🚲', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-indicatoare-biciclisti'] };
export const CAPITOLE = ['Pornim', 'Forme și culori', 'Pista pentru biciclete', 'Interzis și atenție', 'Regula'];

const ind = (k, w, bg, c, l, x, y = 170, extra = {}) => ({ k, w, box: true, bg, c, l, x, y, m: 44, ...extra });
const PISTA = ind('pista', '🚲', '#1565c0', '#fff', 'pistă pentru biciclete', 312);
const MIXTA = ind('mixta', '🚶 | 🚲', '#1565c0', '#fff', 'pietoni și bicicliști', 312);
const SFARSIT = ind('sfarsit', '🚲', '#1565c0', '#fff', 'sfârșitul pistei', 312, 170, { tai: true });
const INTERZIS = ind('interzis', '🚲', '#fff', '#000', 'accesul interzis bicicletelor', 312);
const ATENTIE = ind('atentie', '⚠️ 🚲', '#fff', '#c62828', 'atenție, bicicliști', 312);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm să citim indicatoarele pentru bicicliști.', s: { obiecte: [{ k: 'bici', e: '🚴', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Indicatoarele au ceva scris pe ele?' },
  { c: 'B', poza: 'arata', t: 'Cele mai multe nu au cuvinte, ci desene. Forma și culoarea ne spun ce fel de indicator este.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Indicatoarele rotunde și albastre ne arată ce trebuie să facem. Ele se numesc indicatoare de obligare.', s: { obiecte: [{ k: 'albastru', e: '🔵', l: 'rotund, albastru: trebuie', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Indicatoarele rotunde, cu margine roșie, ne arată ce nu avem voie să facem. Ele se numesc indicatoare de interzicere.', s: { obiecte: [{ k: 'rosu', e: '⭕', l: 'margine roșie: interzis', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Indicatoarele în formă de triunghi, cu margine roșie, ne avertizează: atenție, urmează ceva!', s: { obiecte: [{ k: 'tri', e: '🔺', l: 'triunghi: atenție', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Un indicator rotund, cu margine roșie, îți spune...', var: ['ce nu ai voie să faci', 'unde este magazinul', 'că e zi de joacă'], corect: 'ce nu ai voie să faci', bine: 'Corect! Marginea roșie a cercului înseamnă interzis.', rau: 'Indicatoarele rotunde cu margine roșie arată ce este interzis.' }, s: { obiecte: [{ k: 'rosu', e: '⭕', x: 312, y: 170, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acesta este indicatorul „Pistă obligatorie pentru biciclete”: un cerc albastru, cu o bicicletă albă. Aici, bicicliștii merg pe pistă.', s: { obiecte: [PISTA] } },
  { c: 'B', poza: 'arata', t: 'Pe unele indicatoare albastre sunt o bicicletă și un pieton. Ele arată o pistă pentru pietoni și bicicliști. Dacă între ei este o linie, fiecare merge pe partea lui.', s: { obiecte: [MIXTA] } },
  { c: 'B', poza: 'arata', t: 'Când pe indicatorul albastru apare o linie roșie, de-a curmezișul, înseamnă că aici se termină pista pentru biciclete.', s: { obiecte: [SFARSIT] } },
  { c: 'B', q: { text: 'Un cerc albastru, cu o bicicletă albă, înseamnă...', var: ['pistă pentru biciclete', 'accesul interzis bicicletelor', 'parcare'], corect: 'pistă pentru biciclete', bine: 'Bravo! Acolo bicicliștii merg pe pistă.', rau: 'Cercul albastru cu bicicleta albă arată pista pentru biciclete.' }, s: { obiecte: [PISTA] } },
  { c: 'C', poza: 'gandeste', t: 'Pe pistă am văzut și o bicicletă desenată pe asfalt.' },
  { c: 'B', poza: 'arata', t: 'Da, acela este un marcaj. Și el ne arată că acolo este pista pentru biciclete. Pietonii nu stau și nu se joacă pe ea.', s: { obiecte: [{ k: 'marcaj', w: '🚲', box: true, bg: '#455a64', c: '#fff', l: 'marcaj pe asfalt', x: 312, y: 170, m: 50 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acesta este indicatorul „Accesul interzis bicicletelor”: un cerc alb, cu margine roșie și o bicicletă neagră. Pe acolo nu avem voie cu bicicleta, așa că alegem alt drum.', s: { obiecte: [INTERZIS] } },
  { c: 'B', poza: 'arata', t: 'Triunghiul cu o bicicletă le spune șoferilor: atenție, pe aici pot apărea bicicliști! Când îl vedem, și noi suntem mai atenți.', s: { obiecte: [ATENTIE] } },
  { c: 'B', q: { text: 'Vezi un cerc alb, cu margine roșie și cu o bicicletă neagră. Ce faci?', var: ['nu merg acolo cu bicicleta', 'merg mai repede', 'sun din sonerie și intru'], corect: 'nu merg acolo cu bicicleta', bine: 'Corect! Accesul bicicletelor este interzis acolo.', rau: 'Cercul cu margine roșie înseamnă interzis. Acolo nu intrăm cu bicicleta, ci alegem alt drum.' }, s: { obiecte: [INTERZIS] } },
  { c: 'B', q: { text: 'Ce formă au indicatoarele care ne avertizează?', var: ['triunghi', 'pătrat', 'stea'], corect: 'triunghi', bine: 'Perfect! Triunghiul ne spune: atenție!', rau: 'Indicatoarele de avertizare au forma unui triunghi cu margine roșie.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează pe cartonașe trei indicatoare: pista pentru biciclete, accesul interzis bicicletelor și atenție, bicicliști. Jucați „Ghicește indicatorul”: un coleg arată un cartonaș, ceilalți spun ce înseamnă.', s: { obiecte: [{ ...PISTA, x: 130, l: '' }, { ...INTERZIS, x: 312, l: '' }, { ...ATENTIE, x: 494, l: '' }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu le-am ghicit pe toate trei!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte indicatoarele pentru bicicliști!', s: { obiecte: [], card: { titlu: '⭐ Indicatoare pentru bicicliști', randuri: ['Rotund și albastru – ce trebuie să fac', 'Rotund, cu margine roșie – ce e interzis', 'Triunghi – atenție, urmează ceva', 'Bicicletă albă pe albastru – pistă', 'Linie roșie peste el – sfârșitul pistei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Albastru și rotund: obligare. Margine roșie: interzis. Triunghi: atenție.' });
  return [
    e('Indicatoarele rotunde și albastre arată...', 'ce trebuie să faci', ['ce e interzis', 'unde e cofetăria']),
    e('Indicatoarele cu margine roșie, rotunde, arată...', 'ce e interzis', ['ce trebuie să faci', 'o glumă']),
    e('Indicatorul în formă de triunghi spune...', 'atenție!', ['stai acasă', 'grăbește-te']),
    e('Cerc albastru cu bicicletă albă:', 'pistă pentru biciclete', ['parcare', 'interzis pietonilor']),
    e('Cerc alb, margine roșie, bicicletă neagră:', 'accesul interzis bicicletelor', ['pistă pentru biciclete', 'loc de joacă']),
    e('Linie roșie peste indicatorul pistei înseamnă...', 'sfârșitul pistei', ['începutul pistei', 'pista e roșie']),
    e('Bicicleta desenată pe asfalt este...', 'un marcaj pentru pistă', ['un desen cu cretă', 'o greșeală']),
    e('Pe pista pentru biciclete, pietonii...', 'nu stau și nu se joacă', ['se joacă cu mingea', 'stau la taclale']),
    e('Triunghiul cu bicicletă îi avertizează pe șoferi că...', 'pot apărea bicicliști', ['e un magazin de biciclete', 'nu e voie cu mașina']),
  ];
}
