// Limba și literatura română, clasa a IV-a: instrucțiunile de folosire – punem în funcțiune o jucărie citind foaia din
// cutie: citim tot înainte să începem; părțile foii (ce conține cutia, vârsta, desenul cu părțile numerotate, avertismentele,
// pașii, „Dacă nu funcționează”); bateriile, cu un adult, plus la plus și minus la minus; comutatorul (pornit/oprit);
// „apasă scurt” și „ține apăsat” (lampa de citit); căutăm problema în tabel; după joacă oprim și păstrăm foaia.
// Instrucțiuni originale („Mașinuța cu telecomandă”, „Lampa de citit”), de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-instructiunile-de-folosire', titlu: 'Instrucțiunile de folosire', icon: '📄', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-instructiunile-de-folosire'] };
export const CAPITOLE = ['Pornim', 'Citim tot', 'Pas cu pas', 'Dacă nu merge', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const INTRO = [
  { k: 'foaie', e: '📄', x: 200, y: 130, m: 110 },
  { k: 'jucarie', e: '🚗', x: 424, y: 130, m: 110 },
  { k: 'iw', w: 'Instrucțiunile de folosire', l: 'cum folosim corect și în siguranță', box: true, bg: '#fde68a', m: 26, x: 312, y: 290 },
];
const CUTIE = [
  { k: 'jucarie', e: '🚗', x: 140, y: 140, m: 100 },
  { k: 'tele', e: '🎮', x: 312, y: 140, m: 90 },
  { k: 'foaie', e: '📄', x: 484, y: 140, m: 90 },
  { k: 'cw', w: 'Întâi citim toată foaia, apoi începem.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 290 },
];
const FOAIA = [
  { k: 'ft', w: 'Mașinuța cu telecomandă', x: 312, y: 30, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['f1', '📦 Cutia conține: mașinuța, telecomanda, foaia'],
    ['f2', '🎂 Vârsta: de la 6 ani'],
    ['f3', '🖼️ Desenul cu părțile jucăriei, numerotate'],
    ['f4', '⚠️ Atenție! (avertismentele)'],
    ['f5', '🔢 Pașii pentru punerea în funcțiune'],
    ['f6', '🔧 Dacă nu funcționează'],
  ], 85, { m: 18, bg: '#e0f2fe' }, 55),
];
const tag = (k, w, x, y) => ({ k, w, box: true, bg: '#fde68a', m: 22, x, y });
const DESEN = [
  { k: 'jucarie', e: '🚗', x: 160, y: 130, m: 130 },
  { k: 'tele', e: '🎮', x: 160, y: 300, m: 90 },
  tag('n1', '1', 60, 90), tag('n2', '2', 260, 190), tag('n3', '3', 260, 300),
  { k: 'lg', w: 'Lângă desen:', box: true, bg: '#bfdbfe', m: 20, x: 455, y: 70 },
  ...coloanaCuv([
    ['g1', '1 = comutatorul: PORNIT / OPRIT'],
    ['g2', '2 = capacul bateriilor'],
    ['g3', '3 = butoanele telecomenzii'],
  ], 150, { m: 17 }, 75, 455),
];
const ATENTIE = [
  { k: 'at', e: '⚠️', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['a1', 'Bateriile se pun doar cu ajutorul unui adult.'],
    ['a2', 'Nu pune bateriile în gură.'],
    ['a3', 'Nu folosi mașinuța în apă.'],
  ], 170, { m: 20, bg: '#fecdd3' }, 70),
];
const PASII = [
  { k: 'pt', w: 'Punerea în funcțiune', x: 312, y: 30, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['p1', '1. Cu un adult, deschide capacul bateriilor.'],
    ['p2', '2. Pune bateriile în mașinuță și în telecomandă: + la +, − la −.'],
    ['p3', '3. Închide capacul la loc.'],
    ['p4', '4. Mută comutatorul pe PORNIT.'],
    ['p5', '5. Apasă butoanele: înainte, înapoi, stânga, dreapta.'],
  ], 90, { m: 17, bg: '#e0f2fe' }, 62),
];
const pas = (chei) => lumina(PASII, chei);
const BATERIE = [
  { k: 'bat', e: '🔋', x: 312, y: 130, m: 120 },
  { k: 'plus', w: '+', box: true, bg: '#bbf7d0', m: 44, x: 170, y: 130 },
  { k: 'minus', w: '−', box: true, bg: '#fecdd3', m: 44, x: 454, y: 130 },
  { k: 'bw', w: 'Semnele de pe baterie se potrivesc cu cele din compartiment.', box: true, m: 18, x: 312, y: 290 },
];
const LAMPA = [
  { k: 'lampa', e: '💡', x: 312, y: 80, m: 90 },
  { k: 'lt', w: 'Lampa de citit', x: 312, y: 160, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['l1', 'Apasă scurt butonul: lampa se aprinde sau se stinge.'],
    ['l2', 'Ține apăsat butonul: lumina devine mai puternică.'],
  ], 240, { m: 18, bg: '#e0f2fe' }, 70),
];
const celula = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 16, x, y });
const TABEL = [
  celula('h1', 'Problema', 110, 70, '#bfdbfe'), celula('h2', 'De ce?', 312, 70, '#bfdbfe'), celula('h3', 'Ce fac', 514, 70, '#bfdbfe'),
  celula('a1', 'nu pornește', 110, 160), celula('a2', 'baterii puse invers', 312, 160), celula('a3', 'le întorc, cu un adult', 514, 160),
  celula('b1', 'nu pornește', 110, 240), celula('b2', 'comutatorul pe OPRIT', 312, 240), celula('b3', 'îl mut pe PORNIT', 514, 240),
  celula('c1', 'merge foarte încet', 110, 320), celula('c2', 'baterii descărcate', 312, 320), celula('c3', 'le schimb, cu un adult', 514, 320),
];
const randT = (lista, r) => cu(lista, [r + '1', r + '2', r + '3'], { lumina: true, bg: '#fde68a' });
const PASTRARE = [
  { k: 'cutie', e: '📦', x: 312, y: 120, m: 110 },
  ...coloanaCuv([
    ['s1', 'Comutatorul pe OPRIT.'],
    ['s2', 'Foaia cu instrucțiuni rămâne în cutie.'],
  ], 260, { m: 20, bg: '#bbf7d0' }, 66),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să punem în funcțiune o jucărie nouă, citind instrucțiunile de folosire. A pune în funcțiune înseamnă a face jucăria să meargă.', s: { obiecte: INTRO } },
  { c: 'C', poza: 'gandeste', t: 'Eu, de obicei, apăs pe toate butoanele până merge ceva.' },
  { c: 'B', poza: 'arata', t: 'Așa poți strica jucăria sau te poți lovi. Instrucțiunile de folosire sunt scrise chiar de cei care au făcut jucăria. Ele ne spun cum o folosim corect și în siguranță.' },
  { c: 'B', q: { text: 'Ce ne spun instrucțiunile de folosire?', rostit: null, var: ['cum folosim corect jucăria', 'cine a cumpărat jucăria', 'cât a costat jucăria'], corect: 'cum folosim corect jucăria', bine: 'Corect! Instrucțiunile ne arată cum folosim jucăria corect și fără pericol.', rau: 'Instrucțiunile de folosire nu vorbesc despre preț. Ele ne spun cum folosim jucăria corect și în siguranță.' } },

  // Citim tot
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai primit o mașinuță cu telecomandă. În cutie e și o foaie cu instrucțiuni. O citim pe toată, de sus până jos, și abia apoi atingem jucăria.', s: { obiecte: CUTIE } },
  { c: 'B', poza: 'arata', t: 'Foaia are mai multe părți. Sus scrie ce conține cutia și de la ce vârstă e jucăria. Urmează desenul cu părțile jucăriei, avertismentele, pașii și, la sfârșit, ce facem dacă nu merge.', s: { obiecte: FOAIA } },
  { c: 'B', poza: 'arata', t: 'Pe desen, fiecare parte are un număr. Lângă desen afli ce înseamnă fiecare număr. Unu este comutatorul, butonul cu două poziții: pornit și oprit. Doi este capacul bateriilor, iar trei, butoanele telecomenzii.', s: { obiecte: DESEN } },
  { c: 'B', q: { text: 'Ce este comutatorul?', rostit: null, var: ['butonul de pornit și oprit', 'capacul bateriilor', 'o roată a mașinuței'], corect: 'butonul de pornit și oprit', bine: 'Corect! Comutatorul are două poziții: pornit și oprit. Pe desen are numărul unu.', rau: 'Pe desen, numărul unu este comutatorul: butonul cu două poziții, pornit și oprit.' }, s: { obiecte: lumina(DESEN, ['n1', 'g1']) } },
  { c: 'B', poza: 'arata', t: 'Partea cu semnul atenție o citim cu cea mai mare grijă. Aici scrie: bateriile se pun doar cu ajutorul unui adult. Nu pune bateriile în gură. Nu folosi mașinuța în apă.', s: { obiecte: ATENTIE } },
  { c: 'B', q: { text: 'De ce citim avertismentele?', rostit: null, var: ['ca să folosim jucăria în siguranță', 'ca să terminăm repede', 'ca să aflăm prețul'], corect: 'ca să folosim jucăria în siguranță', bine: 'Bravo! Avertismentele ne feresc de pericole: bateriile înghițite, apa, lovituri.', rau: 'Avertismentele ne spun ce e periculos. Le citim ca să folosim jucăria în siguranță.' } },

  // Pas cu pas
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pașii, numerotați. Unu: cu un adult, deschide capacul bateriilor. Doi: pune bateriile în mașinuță și în telecomandă, cu plusul în dreptul plusului și minusul în dreptul minusului.', s: { obiecte: pas(['p1', 'p2']) } },
  { c: 'C', poza: 'gandeste', t: 'Contează în ce parte pun bateria? Mie mi se par la fel la capete.' },
  { c: 'B', poza: 'arata', t: 'Contează mult! Pe baterie e desenat semnul plus la un capăt și minus la celălalt. Aceleași semne sunt și în compartiment. Dacă le pui invers, jucăria nu pornește.', s: { obiecte: BATERIE } },
  { c: 'B', poza: 'arata', t: 'Trei: închide capacul la loc. Patru: mută comutatorul pe poziția pornit. Cinci: apasă butoanele, iar mașinuța merge înainte, înapoi, la stânga sau la dreapta.', s: { obiecte: pas(['p3', 'p4', 'p5']) } },
  { c: 'B', q: { text: 'Ce faci după ce închizi capacul bateriilor?', rostit: null, var: ['mut comutatorul pe pornit', 'scot bateriile', 'arunc foaia'], corect: 'mut comutatorul pe pornit', bine: 'Corect! După pasul trei vine pasul patru: mutăm comutatorul pe pornit.', rau: 'Uită-te la pasul patru: după ce închidem capacul, mutăm comutatorul pe pornit.' }, s: { obiecte: pas('p4') } },
  { c: 'B', q: { text: 'De ce nu apăsăm butoanele înainte să punem bateriile?', rostit: null, var: ['fără baterii, nu merge', 'se strică butoanele', 'așa e mai frumos'], corect: 'fără baterii, nu merge', bine: 'Bravo! Mașinuța primește energie de la baterii. De aceea pașii au o ordine.', rau: 'Fără baterii, mașinuța nu are energie și nu merge. De aceea facem pașii în ordine.' } },
  { c: 'B', poza: 'arata', t: 'Încă un aparat: o lampă de citit. Instrucțiunea spune: apasă scurt butonul, ca lampa să se aprindă sau să se stingă. Ține apăsat butonul, ca lumina să devină mai puternică.', s: { obiecte: LAMPA } },
  { c: 'B', q: { text: 'Ce înseamnă să ții apăsat butonul?', rostit: null, var: ['apăs și nu-i dau drumul', 'apăs o dată, repede', 'nu-l ating deloc'], corect: 'apăs și nu-i dau drumul', bine: 'Corect! Ții degetul pe buton câteva clipe. Apăsarea scurtă face altceva: aprinde sau stinge lampa.', rau: 'A ține apăsat înseamnă că ții degetul pe buton și nu-i dai drumul câteva clipe.' }, s: { obiecte: lumina(LAMPA, 'l2') } },

  // Dacă nu merge
  { cap: 3, c: 'B', poza: 'arata', t: 'La sfârșitul foii e partea Dacă nu funcționează. E un tabel: problema, de ce apare și ce facem. De exemplu, mașinuța nu pornește. Poate bateriile sunt puse invers.', s: { obiecte: randT(TABEL, 'a') } },
  { c: 'C', poza: 'bucuros', t: 'Deci, dacă nu merge, caut întâi în tabel, nu cer imediat o jucărie nouă!' },
  { c: 'B', q: { text: 'Mașinuța nu pornește, deși bateriile sunt bune. Ce verifici?', rostit: null, var: ['dacă e comutatorul pe pornit', 'culoarea mașinuței', 'cutia jucăriei'], corect: 'dacă e comutatorul pe pornit', bine: 'Bravo! Al doilea rând din tabel spune: dacă comutatorul e pe oprit, îl mutăm pe pornit.', rau: 'Caută în tabel: mașinuța nu pornește nici când comutatorul a rămas pe oprit. Îl mutăm pe pornit.' }, s: { obiecte: randT(TABEL, 'b') } },
  { c: 'B', poza: 'arata', t: 'După joacă, mutăm comutatorul pe oprit, ca bateriile să nu se descarce. Foaia cu instrucțiuni o păstrăm în cutie: ne va mai trebui.', s: { obiecte: PASTRARE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum folosim instrucțiunile.', s: { obiecte: [], card: { titlu: '⭐ Instrucțiunile de folosire', randuri: ['Citesc toată foaia, apoi încep.', 'Caut pe desen părțile jucăriei.', 'Respect avertismentele; bateriile, cu un adult.', 'Fac pașii în ordine: plus la plus, minus la minus.', 'Nu merge? Caut la Dacă nu funcționează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim toată foaia, respectăm avertismentele și facem pașii în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă a pune în funcțiune o jucărie?', null, 'a o face să meargă', ['a o vopsi', 'a o împacheta']),
    e('Ce faci întâi cu foaia de instrucțiuni?', null, 'o citesc pe toată', ['o arunc', 'apăs pe butoane']),
    e('Cum pui bateriile?', null, 'plus la plus, minus la minus', ['oricum', 'plus la minus'], 'Semnele de pe baterie se potrivesc cu cele din compartiment.'),
    e('Cine te ajută să pui bateriile?', null, 'un adult', ['un frățior mic', 'nimeni'], 'Bateriile se pun doar cu ajutorul unui adult.'),
    e('Ce înseamnă ține apăsat butonul?', null, 'apăs și nu dau drumul', ['apăs o dată, repede', 'nu apăs deloc'], 'Ții degetul pe buton câteva clipe.'),
    e('Jucăria nu pornește. Unde cauți ajutor pe foaie?', null, 'la Dacă nu funcționează', ['la Cutia conține', 'la vârstă'], 'Ultima parte a foii arată problemele și ce facem.'),
  ];
}
