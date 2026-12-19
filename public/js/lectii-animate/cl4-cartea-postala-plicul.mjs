// Limba și literatura română, clasa a IV-a: cartea poștală și plicul – datele destinatarului. Pe fața plicului:
// timbrul sus în dreapta, destinatarul jos în dreapta, expeditorul sus în stânga (scrisoarea se poate întoarce);
// adresa pe rânduri, în ordine: numele și prenumele; strada, numărul, blocul, scara, apartamentul; localitatea și
// județul; codul poștal (șase cifre); pe cartea poștală, aceeași ordine, în jumătatea din dreapta; în format digital:
// formularul cu căsuțe (nume, prenume, stradă, număr, localitate, județ, cod poștal), recitit înainte de trimitere;
// datele personale nu se dau oricui. Continuă cl3-cartea-postala. Toate numele și adresele sunt inventate.
// Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-cartea-postala-plicul', titlu: 'Cartea poștală și plicul: datele destinatarului', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-cartea-postala-plicul'] };
export const CAPITOLE = ['Pornim', 'Fața plicului', 'Adresa, rând cu rând', 'Pe calculator', 'Regula'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const st = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 150, y, bg: '#f1f5f9', ...extra });
const dr = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 445, y, bg: '#f1f5f9', ...extra });
const START = rand([['s1', '✉️', 'plicul'], ['s2', '📮', 'cartea poștală'], ['s3', '💻', 'formularul']], 170, { m: 90 });
const PLIC = [
  { k: 'hp', w: 'fața plicului · adrese inventate', m: 15, c: '#fde68a', x: 312, y: 20 },
  st('e0', 'Expeditor:', 55, { bg: '#e0f2fe' }),
  st('e1', 'Ana Dobre', 88),
  st('e2', 'str. Florilor nr. 12, ap. 7', 121),
  st('e3', 'Pitești, jud. Argeș', 154),
  st('e4', 'Cod poștal 654321', 187),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d0', 'Destinatar:', 215, { bg: '#e0f2fe' }),
  dr('d1', 'Elena Pop', 250),
  dr('d2', 'str. Teilor nr. 5, bl. B2, sc. 1, ap. 14', 285),
  dr('d3', 'Câmpulung, jud. Argeș', 320),
  dr('d4', 'Cod poștal 123456', 355),
];
const ADR = [
  { k: 'ah', w: 'datele destinatarului', m: 18, c: '#fde68a', x: 312, y: 22 },
  { k: 'a1', w: 'Elena Pop', l: 'numele și prenumele', box: true, m: 22, x: 312, y: 70 },
  { k: 'a2', w: 'str. Teilor nr. 5, bl. B2, sc. 1, ap. 14', l: 'strada, numărul, blocul, scara, apartamentul', box: true, m: 22, x: 312, y: 160 },
  { k: 'a3', w: 'Câmpulung, jud. Argeș', l: 'localitatea și județul', box: true, m: 22, x: 312, y: 250 },
  { k: 'a4', w: 'Cod poștal 123456', l: 'codul poștal: 6 cifre', box: true, m: 22, x: 312, y: 340 },
];
const VEDERE = [
  { k: 'vh1', w: 'mesajul', m: 16, c: '#fde68a', x: 150, y: 22 },
  { k: 'vh2', w: 'adresa', m: 16, c: '#fde68a', x: 445, y: 22 },
  st('v1', 'Sibiu, 2 august', 70),
  st('v2', 'Dragă bunico,', 110),
  st('v3', 'Am urcat în turnul', 150),
  st('v4', 'cu ceas din oraș!', 185),
  st('v5', 'Te pup, Ana', 240),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d1', 'Elena Pop', 175),
  dr('d2', 'str. Teilor nr. 5, bl. B2, sc. 1, ap. 14', 210),
  dr('d3', 'Câmpulung, jud. Argeș', 245),
  dr('d4', 'Cod poștal 123456', 280),
];
const fc = (k, w, y, x = 312) => ({ k, w, box: true, m: 18, x, y, bg: '#ffffff' });
const FORM = [
  { k: 'fh', w: '💻 Trimite o felicitare · Destinatar', m: 20, c: '#fde68a', x: 312, y: 25 },
  fc('c1', 'Nume: Pop', 75, 180), fc('c2', 'Prenume: Elena', 75, 440),
  fc('c3', 'Strada: Teilor', 130, 180), fc('c4', 'Nr.: 5   Bl.: B2   Ap.: 14', 130, 440),
  fc('c5', 'Localitatea: Câmpulung', 185, 180), fc('c6', 'Județul: Argeș', 185, 440),
  fc('c7', 'Cod poștal: 123456', 240, 312),
  { k: 'cb', w: 'Trimite', box: true, bg: '#86efac', m: 22, x: 312, y: 320 },
];
const SIGUR = [
  { k: 'sl', e: '🔒', x: 312, y: 100, m: 100 },
  { k: 's1', w: 'Adresa, telefonul, numele întreg: date personale.', box: true, bg: '#fde68a', m: 20, x: 312, y: 230 },
  { k: 's2', w: 'Le dăm doar unde ne spun părinții, împreună cu ei.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut am scris o carte poștală. Azi învățăm să scriem corect datele destinatarului: pe un plic, pe o carte poștală și chiar pe calculator.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie scrise atât de corect? Poștașul nu se descurcă?' },
  { c: 'B', poza: 'arata', t: 'Poștașul nu te cunoaște pe tine și nici pe cel care primește. Se ghidează doar după ce ai scris. O singură greșeală, și scrisoarea ajunge la altcineva sau se pierde.' },

  // Fața plicului
  { cap: 1, c: 'B', poza: 'arata', t: 'Scrisoarea o punem într-un plic. Pe fața plicului, fiecare informație are locul ei. Sus, în dreapta, lipim timbrul. Jos, în dreapta, scriem datele destinatarului, adică ale celui care primește.', s: { obiecte: lum(PLIC, ['tim', 'd0', 'd1', 'd2', 'd3', 'd4']) } },
  { c: 'B', poza: 'arata', t: 'Sus, în stânga, scriem datele expeditorului, adică ale celui care trimite. Aici, Ana îi scrie bunicii ei, Elena Pop. Adresele de pe tablă sunt inventate.', s: { obiecte: lum(PLIC, ['e0', 'e1', 'e2', 'e3', 'e4']) } },
  { c: 'B', q: { text: 'Unde scriem pe plic datele destinatarului?', rostit: null, var: ['jos, în dreapta', 'sus, în stânga', 'pe timbru'], corect: 'jos, în dreapta', bine: 'Bravo! Jos, în dreapta, cu scris citeț, ca poștașul să le găsească repede.', rau: 'Sus, în stânga, stă expeditorul. Datele destinatarului se scriu jos, în dreapta.' }, s: { obiecte: PLIC } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce să scriu și adresa mea? Scrisoarea nu vine la mine.' },
  { c: 'B', poza: 'arata', t: 'Uneori poștașul nu poate da scrisoarea, de exemplu dacă adresa e greșită. Atunci scrisoarea se întoarce la expeditor. Fără adresa ta, s-ar pierde.', s: { obiecte: lum(PLIC, 'e0') } },
  { c: 'B', q: { text: 'De ce scriem pe plic și datele expeditorului?', rostit: null, var: ['ca scrisoarea să se poată întoarce', 'ca plicul să fie plin', 'ca poștașul să ne viziteze'], corect: 'ca scrisoarea să se poată întoarce', bine: 'Corect! Dacă destinatarul nu poate fi găsit, scrisoarea se întoarce la cel care a trimis-o.', rau: 'Datele expeditorului ajută scrisoarea să se întoarcă acasă, dacă nu poate ajunge la destinatar.' } },

  // Adresa, rând cu rând
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum privim atent datele destinatarului. Le scriem pe rânduri, într-o ordine fixă. Primul rând: numele și prenumele. Al doilea: strada și numărul.', s: { obiecte: lum(ADR, ['a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Bunica Elena locuiește la bloc. De aceea, pe același rând, adăugăm blocul, scara și apartamentul. Le scriem prescurtat, cu punct, ca pe tablă. Așa poștașul găsește ușa potrivită.', s: { obiecte: lum(ADR, 'a2') } },
  { c: 'B', poza: 'arata', t: 'Pe al treilea rând scriem localitatea și județul. La sfârșit vine codul poștal: șase cifre care arată poștei zona exactă, ca scrisoarea să ajungă repede.', s: { obiecte: lum(ADR, ['a3', 'a4']) } },
  { c: 'B', q: { text: 'Ce scriem pe primul rând al adresei?', rostit: null, var: ['numele și prenumele', 'codul poștal', 'județul'], corect: 'numele și prenumele', bine: 'Bravo! Întâi scriem cui îi aducem scrisoarea, apoi unde locuiește.', rau: 'Adresa începe cu persoana: numele și prenumele. Codul poștal vine la sfârșit.' }, s: { obiecte: ADR } },
  { c: 'B', q: { text: 'Ce înseamnă prescurtarea „sc.” din adresă?', rostit: 'Ce înseamnă prescurtarea s, c, cu punct, din adresă?', var: ['scara', 'strada', 'școala'], corect: 'scara', bine: 'Corect! Un bloc poate avea mai multe scări, adică mai multe intrări. Scara îi arată poștașului pe unde să intre.', rau: 'Strada se prescurtează altfel. Aici e vorba de scara blocului, adică de intrarea pe care o folosim.' }, s: { obiecte: lum(ADR, 'a2') } },
  { c: 'B', poza: 'arata', t: 'Pe cartea poștală, ordinea e aceeași. Doar că nu avem plic: scriem mesajul în jumătatea din stânga, iar adresa în jumătatea din dreapta, sub timbru.', s: { obiecte: VEDERE } },

  // Pe calculator
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori trimitem o felicitare sau un colet de pe calculator, împreună cu părinții. Atunci completăm un formular. Fiecare informație are căsuța ei: numele, prenumele, strada, numărul și așa mai departe.', s: { obiecte: FORM } },
  { c: 'B', q: { text: 'În căsuța Prenume, ce scrii pentru bunica Elena Pop?', rostit: null, var: ['Elena', 'Pop', 'Argeș'], corect: 'Elena', bine: 'Bravo! Prenumele este Elena. Pop este numele de familie, care are căsuța lui.', rau: 'Pop este numele de familie. Prenumele, adică numele mic, este Elena.' }, s: { obiecte: lum(FORM, 'c2') } },
  { c: 'B', poza: 'arata', t: 'Înainte să apeși Trimite, recitești fiecare căsuță. Calculatorul nu ghicește: dacă o cifră din codul poștal e greșită, felicitarea poate pleca în alt oraș.', s: { obiecte: lum(FORM, ['c7', 'cb']) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un joc de pe internet îmi cere adresa mea?' },
  { c: 'B', poza: 'arata', t: 'Nu o scrii! Adresa, numărul de telefon și numele întreg sunt date personale. Nu le dăm oricui, ci doar acolo unde ne spun părinții, și numai împreună cu ei.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Un joc de pe telefon îți cere adresa de acasă. Ce faci?', rostit: null, var: ['spun unui părinte', 'o scriu imediat', 'o trimit și prietenilor'], corect: 'spun unui părinte', bine: 'Corect! Datele personale nu se dau oricui. Un adult din familie hotărăște împreună cu tine.', rau: 'Adresa este o dată personală. Nu o scrii, ci îi spui unui părinte.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem datele destinatarului.', s: { obiecte: [], card: { titlu: '⭐ Datele destinatarului', randuri: ['Pe plic: timbrul sus în dreapta, destinatarul jos în dreapta.', 'Expeditorul sus în stânga, ca scrisoarea să se poată întoarce.', 'Ordinea: numele, strada și numărul, localitatea și județul, codul poștal.', 'Pe calculator: fiecare informație în căsuța ei; recitim înainte de trimitere.', 'Datele personale nu se dau oricui.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Destinatarul jos în dreapta, expeditorul sus în stânga, timbrul sus în dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde lipim timbrul pe plic?', null, 'sus, în dreapta', ['jos, în stânga', 'pe spatele plicului']),
    e('Cine este expeditorul?', null, 'cel care trimite', ['cel care primește', 'poștașul'], 'Expeditorul trimite, destinatarul primește.'),
    e('Ce scriem în adresă imediat după numele destinatarului?', null, 'strada și numărul', ['codul poștal', 'semnătura'], 'Ordinea: numele, strada și numărul, localitatea și județul, codul poștal.'),
    e('Câte cifre are codul poștal?', null, 6, [5, 4], 'Codul poștal are șase cifre.'),
    e('Ce înseamnă „ap.” într-o adresă?', 'Ce înseamnă prescurtarea a, p, cu punct, într-o adresă?', 'apartamentul', ['aprilie', 'aparatul'], 'Blocul are scări, iar scările au apartamente.'),
    e('Un site necunoscut îți cere adresa. Ce faci?', null, 'întreb un părinte', ['o scriu singur', 'o dau tuturor'], 'Datele personale nu se dau oricui.'),
  ];
}
