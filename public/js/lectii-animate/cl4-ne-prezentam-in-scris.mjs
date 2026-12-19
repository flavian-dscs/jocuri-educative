// Limba și literatura română, clasa a IV-a: ne prezentăm în scris cuiva necunoscut – scrisoarea către un corespondent
// (un copil din altă școală, cu care ne pune în legătură învățătoarea): data, formula de adresare, cine suntem
// (prenumele, vârsta, clasa), ce ne place, întrebări pentru celălalt, încheierea și semnătura cu prenumele;
// siguranța: nu scriem adresa, numărul de telefon, numele exact al școlii, parolele; scriem doar cu știrea părinților
// sau a învățătoarei, iar cererile de date personale le arătăm unui adult. Merge mai departe de cl1-scrisoarea-jurnalul
// și de cl2-ne-prezentam (prezentarea orală). Scrisori originale; toate numele sunt inventate. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ne-prezentam-in-scris', titlu: 'Ne prezentăm în scris cuiva necunoscut', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ne-prezentam-in-scris'] };
export const CAPITOLE = ['Pornim', 'Ce scriem', 'Ce păstrăm pentru noi', 'Scriem împreună', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3', HARTIE = '#fef9c3';
// o foaie de scrisoare: fiecare rând cu locul lui (x) – data și semnătura în dreapta
const foaie = (randuri, aprinse = [], y0 = 40, dy = 50) =>
  randuri.map(([k, w, x], i) => ({ k, w, box: true, m: 17, bg: [].concat(aprinse).includes(k) ? GALBEN : HARTIE, lumina: [].concat(aprinse).includes(k), x, y: y0 + i * dy }));
const SARA = [
  ['s0', '15 martie 2027', 500],
  ['s1', 'Dragă Matei,', 130],
  ['s2', 'Mă numesc Sara, am 10 ani și sunt în clasa a IV-a.', 330],
  ['s3', 'Îmi plac desenul și înotul. Acasă am un papagal vorbăreț, Kiwi.', 312],
  ['s4', 'Tu ce faci în timpul liber? Ai și tu un animal de companie?', 318],
  ['s5', 'Aștept cu drag scrisoarea ta!', 230],
  ['s6', 'Sara', 520],
];
const INCEPUT = [
  { k: 'plic', e: '✉️', x: 312, y: 110, m: 100 },
  { k: 'c1', e: '🧒', x: 120, y: 120, m: 80 },
  { k: 'c2', e: '👧', x: 504, y: 120, m: 80 },
  { k: 'tt', w: 'Prieteni prin scrisori', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 270 },
];
const NU = [
  { k: 'nt', w: 'Păstrăm pentru noi', m: 24, x: 312, y: 40, c: GALBEN },
  ...coloanaCuv([
    ['n1', '❌ adresa: strada, numărul, blocul'],
    ['n2', '❌ numărul de telefon'],
    ['n3', '❌ numele exact al școlii'],
    ['n4', '❌ parolele, niciodată'],
  ], 110, { m: 22, bg: ROSU }, 72),
];
const DA = [
  { k: 'dt', w: 'Putem scrie despre noi', m: 24, x: 312, y: 40, c: GALBEN },
  ...coloanaCuv([
    ['d1', '✅ prenumele, vârsta, clasa'],
    ['d2', '✅ ce ne place: cărți, sporturi, jocuri'],
    ['d3', '✅ animalul de companie, o pasiune'],
    ['d4', '✅ întrebări pentru corespondent'],
  ], 110, { m: 22, bg: VERDE }, 72),
  { k: 'adult', w: '👨‍👩‍👧 Scriem cu știrea părinților sau a învățătoarei.', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 375 },
];
const ANA = [
  ['a0', '20 martie 2027', 500],
  ['a1', 'Dragă Ana,', 120],
  ['a2', 'Mă numesc …, am … ani și sunt în clasa a IV-a.', 320],
  ['a3', 'Îmi place să construiesc roboței din piese.', 300],
  ['a4', '…?', 120],
  ['a5', '…!', 120],
  ['a6', 'Alex', 520],
];
const ANA_GATA = ANA.map((r) => (r[0] === 'a4' ? ['a4', 'Ce îți place să citești? Ai un hobby preferat?', 290] : r[0] === 'a5' ? ['a5', 'Abia aștept să-mi scrii!', 210] : r));
const LISTA = coloanaCuv([
  ['l1', '✔ data și Dragă …, cu virgulă'],
  ['l2', '✔ cine sunt și ce îmi place'],
  ['l3', '✔ o întrebare pentru celălalt'],
  ['l4', '✔ încheierea și prenumele'],
  ['l5', '✔ fără date personale'],
], 60, { m: 22, bg: '#e0f2fe' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ne prezentăm în scris cuiva care nu ne cunoaște. De exemplu, unui copil din altă școală, cu care ne pune în legătură învățătoarea.', s: { obiecte: INCEPUT } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce să-i scriu, dacă nu mă cunoaște deloc?' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea îi scrii! El nu te vede și nu te aude. Despre tine află doar ce citește. Așa că alegem bine ce îi spunem, ca să aibă chef să-ți răspundă.' },

  // Ce scriem
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite scrisoarea Sarei pentru Matei, un băiat dintr-o școală din alt oraș. Matei este corespondentul ei, adică prietenul cu care își scrie scrisori.', s: { obiecte: foaie(SARA) } },
  { c: 'B', poza: 'arata', t: 'Sus, în dreapta, este data. Dedesubt vine formula de adresare, cu numele lui și cu virgulă: Dragă Matei. Numele lui l-a aflat de la învățătoare.', s: { obiecte: foaie(SARA, ['s0', 's1']) } },
  { c: 'B', poza: 'arata', t: 'Apoi, cu alineat, Sara spune cine este: prenumele, vârsta și clasa. Atât îi trebuie lui Matei ca să știe cu cine vorbește.', s: { obiecte: foaie(SARA, 's2') } },
  { c: 'B', poza: 'arata', t: 'Urmează ce îi place și ce o face să fie ea însăși: desenul, înotul și papagalul Kiwi. Un lucru adevărat și ales cu grijă spune mai mult decât o listă lungă.', s: { obiecte: foaie(SARA, 's3') } },
  { c: 'B', q: { text: 'De ce îi pune Sara întrebări lui Matei?', rostit: null, var: ['ca să-l cunoască și ea', 'ca să umple foaia', 'ca să-l încurce'], corect: 'ca să-l cunoască și ea', bine: 'Exact! Întrebările arată că ne interesează și celălalt. În plus, îi dau idei pentru scrisoarea de răspuns.', rau: 'Prezentarea nu e doar despre noi. Întrebările arată că vrem să-l cunoaștem și îl ajută să ne răspundă.' }, s: { obiecte: foaie(SARA, 's4') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit vine încheierea, de exemplu: Aștept cu drag scrisoarea ta! Jos, în dreapta, semnăm doar cu prenumele.', s: { obiecte: foaie(SARA, ['s5', 's6']) } },
  { c: 'B', q: { text: 'Cu ce semnează Sara scrisoarea?', rostit: null, var: ['cu prenumele', 'cu adresa', 'cu numele școlii'], corect: 'cu prenumele', bine: 'Corect! Prenumele e de ajuns. Corespondentul știe cine i-a scris și cui să-i răspundă.', rau: 'Semnăm doar cu prenumele: Sara. Adresa și numele școlii nu le scriem unui necunoscut.' } },

  // Ce păstrăm pentru noi
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, ceva foarte important. Când scriem cuiva pe care nu l-am văzut niciodată, unele lucruri le păstrăm pentru noi: adresa, numărul de telefon, numele exact al școlii și, niciodată, parolele.', s: { obiecte: NU } },
  { c: 'C', poza: 'gandeste', t: 'Dar Matei e doar un copil. De ce să nu-i spun unde stau?' },
  { c: 'B', poza: 'arata', t: 'O scrisoare poate ajunge și în alte mâini decât ne gândim, iar ce am scris nu mai putem lua înapoi. Despre tine poți povesti multe, fără datele care arată unde te poate găsi cineva.', s: { obiecte: cu(NU, ['n1', 'n2', 'n3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încă o regulă: scrii doar cu știrea părinților sau a învățătoarei. Dacă cineva îți cere date personale sau vrea să vă întâlniți, arăți imediat scrisoarea unui adult.', s: { obiecte: DA } },
  { c: 'B', q: { text: 'Ce poți scrie unui corespondent necunoscut?', rostit: null, var: ['ce cărți îți plac', 'adresa ta', 'parola de la tabletă'], corect: 'ce cărți îți plac', bine: 'Bravo! Pasiunile tale spun multe despre tine și nu te pun în pericol.', rau: 'Adresa și parola rămân secrete. Poți scrie însă despre ce îți place, de exemplu despre cărți.' }, s: { obiecte: cu(DA, 'd2', { lumina: true }) } },

  // Scriem împreună
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum scriem împreună o scrisoare pentru Ana, o corespondentă nouă. Ne prefacem că suntem Alex. Data și formula de adresare sunt gata. Ce urmează?', s: { obiecte: foaie(ANA, ['a0', 'a1']) } },
  { c: 'C', poza: 'bucuros', t: 'Urmează cine sunt: prenumele, vârsta și clasa. Apoi ce îmi place: să construiesc roboței din piese.', s: { obiecte: foaie(ANA, ['a2', 'a3']) } },
  { c: 'B', q: { text: 'Ce întrebare se potrivește într-o primă scrisoare?', rostit: null, var: ['Ce îți place să citești?', 'Unde stai exact?', 'Care e parola ta?'], corect: 'Ce îți place să citești?', bine: 'Bravo! E o întrebare prietenoasă, despre pasiuni. Nu întrebăm nici noi ce n-am spune noi.', rau: 'Adresa și parola nu le cerem, așa cum nici noi nu le dăm. Întrebăm despre pasiuni: Ce îți place să citești?' }, s: { obiecte: foaie(ANA, 'a4') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Mai adăugăm o încheiere caldă și semnătura. Uite scrisoarea gata.', s: { obiecte: foaie(ANA_GATA, ['a4', 'a5', 'a6']) } },
  { c: 'B', poza: 'arata', t: 'Înainte s-o dăm învățătoarei, o recitim cu lista. Data și formula de adresare? Cine sunt și ce îmi place? O întrebare? Încheierea și prenumele? Fără date personale?', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'În răspuns, cineva îți cere numărul de telefon. Ce faci?', rostit: null, var: ['arăt scrisoarea unui adult', 'îi scriu numărul', 'nu spun nimănui'], corect: 'arăt scrisoarea unui adult', bine: 'Exact! Un adult de încredere te ajută să răspunzi. Așa corespondența rămâne o bucurie.', rau: 'Numărul de telefon nu îl dăm. Arătăm scrisoarea unui adult: părinților sau învățătoarei.' }, s: { obiecte: cu(LISTA, 'l5', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne prezentăm în scris.', s: { obiecte: [], card: { titlu: '⭐ Ne prezentăm în scris', randuri: ['Data, apoi Dragă și numele, cu virgulă.', 'Cine sunt: prenumele, vârsta, clasa.', 'Ce îmi place și o întrebare pentru celălalt.', 'Încheierea și semnătura cu prenumele.', 'Fără adresă, telefon, școală sau parole.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne prezentăm prietenos, punem întrebări și păstrăm pentru noi datele personale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește prietenul cu care ne scriem scrisori?', null, 'corespondent', ['vecin', 'musafir'], 'Corespondentul este prietenul cu care ne scriem.'),
    e('Ce semn punem după Dragă Matei?', null, 'virgula', ['punctul', 'semnul întrebării'], 'După formula de adresare punem virgulă.'),
    e('Ce nu scriem unui corespondent necunoscut?', null, 'adresa', ['vârsta', 'ce ne place']),
    e('Cu ce semnăm scrisoarea?', null, 'cu prenumele', ['cu adresa', 'cu parola']),
    e('De ce punem întrebări în scrisoare?', null, 'ca să-l cunoaștem', ['ca să fie lungă', 'ca să-l încurcăm']),
    e('Cine trebuie să știe că scrii unui corespondent?', null, 'părinții sau învățătoarea', ['nimeni', 'doar corespondentul'], 'Scriem doar cu știrea părinților sau a învățătoarei.'),
  ];
}
