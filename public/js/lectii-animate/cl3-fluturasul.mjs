// Limba și literatura română, clasa a III-a: Fluturașul – o foaie mică, dată din mână în mână, prin care comunicăm
// rezultatele unui proiect (proiectul clasei: strângem hârtie veche pentru reciclare). Afișul față de fluturaș;
// părțile: titlul, ce am făcut, rezultatele (cu cifre, și într-un mic tabel), îndemnul pentru cititor, cine l-a
// realizat; ce nu are loc pe fluturaș; fără date personale. Hârtia se pune în containerul albastru. Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-fluturasul', titlu: 'Fluturașul: povestim rezultatele unui proiect', icon: '📄', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-fluturasul'] };
export const CAPITOLE = ['Pornim', 'Ce este fluturașul', 'Părțile lui', 'Încearcă tu', 'Regula'];

const parte = (k, eticheta, w, y, bg) => [
  { k: `${k}e`, w: eticheta, box: true, bg, m: 16, x: 105, y },
  { k, w, box: true, m: 17, x: 395, y },
];
const FLUTURAS = [
  { k: 'tit', w: 'HÂRTIA ARE O A DOUA VIAȚĂ', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 45 },
  { k: 'des', e: '📰♻️', x: 312, y: 105, m: 50 },
  ...parte('ce', 'Ce am făcut', 'O lună am strâns hârtie veche în clasă.', 175, '#e0f2fe'),
  ...parte('rez', 'Rezultate', '120 kg de hârtie, de la 25 de familii', 235, '#fde68a'),
  ...parte('sfat', 'Fă și tu!', 'Pune hârtia în containerul albastru.', 295, '#fecdd3'),
  ...parte('aut', 'Realizat de', 'elevii clasei a III-a A', 355, '#e9d5ff'),
];
const lum = (chei) => cu(FLUTURAS, chei, { lumina: true });
const SAPT = [
  { k: 'sh', w: 'Hârtie strânsă', box: true, bg: '#fde68a', m: 22, x: 312, y: 50 },
  ...[['s1', 'săptămâna 1', 20], ['s2', 'săptămâna 2', 30], ['s3', 'săptămâna 3', 35], ['s4', 'săptămâna 4', 35]].flatMap(([k, w, v], i) => [
    { k: `${k}a`, w, box: true, bg: '#e0f2fe', m: 20, x: 200, y: 115 + i * 60 },
    { k: `${k}b`, w: `${v} kg`, box: true, m: 20, x: 420, y: 115 + i * 60 },
  ]),
  { k: 'tot', w: 'Total: 120 kg', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 370 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Clasa noastră a terminat un proiect: o lună întreagă am strâns hârtie veche pentru reciclare. Acum vrem să afle toată lumea ce am reușit.', s: { obiecte: [{ k: 'des', e: '📰♻️', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Facem un afiș, ca pentru concurs?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Afișul anunță ceva ce urmează să se întâmple și stă lipit pe perete. Noi vrem să spunem ce am făcut deja. Pentru asta facem un fluturaș: o foaie mică pe care o dăm din mână în mână.', s: { obiecte: rand([['afs', '📢', 'afișul: stă pe perete'], ['flu', '📄', 'fluturașul: îl iei cu tine']], 170, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Fluturașul îl citim de aproape, pe îndelete, așa că poate avea mai mult text decât afișul. Dar textul rămâne scurt, clar și ordonat, pe părți.' },
  { c: 'B', q: { text: 'Prin ce se deosebește fluturașul de afiș?', rostit: null, var: ['îl iei cu tine', 'e lipit pe perete', 'nu are deloc text'], corect: 'îl iei cu tine', bine: 'Bravo! Fluturașul se împarte oamenilor, iar ei îl pot citi acasă.', rau: 'Afișul stă lipit pe perete. Fluturașul îl primești în mână și îl iei cu tine.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată fluturașul nostru. Sus, un titlu care atrage atenția: Hârtia are o a doua viață. Lângă el, un desen potrivit.', s: { obiecte: lum(['tit', 'des']) } },
  { c: 'B', poza: 'arata', t: 'Prima parte spune ce am făcut: timp de o lună, am strâns hârtie veche în clasă.', s: { obiecte: lum(['cee', 'ce']) } },
  { c: 'B', poza: 'arata', t: 'Partea cea mai importantă sunt rezultatele. Le scriem cu cifre, ca să fie clare: o sută douăzeci de kilograme de hârtie, adusă de douăzeci și cinci de familii.', s: { obiecte: lum(['reze', 'rez']) } },
  { c: 'B', q: { text: 'Ce ne arată partea Rezultate?', rostit: null, var: ['ce am reușit', 'cine a desenat', 'unde e școala'], corect: 'ce am reușit', bine: 'Corect! Rezultatele arată, cu cifre, ce am obținut prin proiect.', rau: 'Rezultatele arată ce am reușit: o sută douăzeci de kilograme de hârtie.' }, s: { obiecte: FLUTURAS } },
  { c: 'B', poza: 'arata', t: 'Apoi un îndemn pentru cel care citește: ce poate face și el. Pune hârtia în containerul albastru! La sfârșit scriem cine a realizat fluturașul: elevii clasei a treia A.', s: { obiecte: lum(['sfate', 'sfat', 'aute', 'aut']) } },
  { c: 'B', q: { text: 'În ce container punem hârtia?', rostit: null, var: ['în cel albastru', 'în cel verde', 'în cel galben'], corect: 'în cel albastru', bine: 'Bravo! Containerul albastru e pentru hârtie și carton.', rau: 'Hârtia și cartonul merg în containerul albastru.' } },
  { c: 'B', poza: 'arata', t: 'Rezultatele pot fi arătate și într-un mic tabel. În prima săptămână am strâns douăzeci de kilograme, apoi treizeci, apoi treizeci și cinci, iar în ultima tot treizeci și cinci. Împreună fac o sută douăzeci.', s: { obiecte: SAPT } },
  { c: 'B', q: { text: 'În ce săptămână am strâns cea mai puțină hârtie?', rostit: null, var: ['în prima', 'în a doua', 'în ultima'], corect: 'în prima', bine: 'Corect! În prima săptămână, doar douăzeci de kilograme. Apoi tot mai mult!', rau: 'Comparăm numerele din tabel: douăzeci este cel mai mic, în prima săptămână.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe fluturaș punem doar ce îl interesează pe cititor și are legătură cu proiectul. Gândește-te ce vrea să afle cel care îl primește.', s: { obiecte: FLUTURAS } },
  { c: 'B', q: { text: 'Care propoziție NU are loc pe fluturaș?', rostit: 'Care propoziție nu are loc pe fluturaș?', var: ['Mie îmi place pizza.', 'Au ajutat multe familii.', 'Pune hârtia la reciclat!'], corect: 'Mie îmi place pizza.', bine: 'Bravo! Nu are nicio legătură cu proiectul despre hârtie.', rau: 'Fluturașul vorbește doar despre proiect. Ce mâncare ne place nu are legătură.' } },
  { c: 'C', poza: 'bucuros', t: 'Putem face un fluturaș și despre copacii plantați în curtea școlii!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună! Atunci scrieți: titlul, ce ați făcut, câți copaci ați plantat, ce poate face fiecare și cine l-a realizat. Și, ca la afiș, fără telefoane sau adrese ale copiilor.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată un fluturaș.', s: { obiecte: [], card: { titlu: '⭐ Fluturașul', randuri: ['E o foaie mică, pe care o dăm din mână în mână.', 'Spune ce am făcut și ce rezultate am obținut.', 'Rezultatele le scriem cu cifre, uneori într-un tabel.', 'Are un îndemn pentru cititor și numele autorilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fluturașul spune ce am făcut, ce rezultate am obținut, ce poate face cititorul și cine l-a realizat.' });
  return [
    e('Cum ajunge fluturașul la oameni?', null, 'din mână în mână', ['lipit pe perete', 'prin radio']),
    e('Cum scriem rezultatele unui proiect?', null, 'cu cifre clare', ['fără numere', 'în versuri']),
    e('Care e un îndemn pentru cititor?', null, 'Plantează și tu un copac!', ['Am fost în parc.', 'E soare azi.']),
    e('Unde scriem cine a făcut fluturașul?', null, 'la sfârșit', ['în titlu', 'nicăieri']),
    e('20 kg, 30 kg, 35 kg și 35 kg. Câte kilograme am strâns în total?', 'Douăzeci, treizeci, treizeci și cinci și treizeci și cinci de kilograme. Câte kilograme am strâns în total?', 120, [100, 110], 'Douăzeci și treizeci fac cincizeci. Cu încă treizeci și cinci fac optzeci și cinci, iar cu ultimele treizeci și cinci fac o sută douăzeci.'),
    e('Ce nu scriem niciodată pe un fluturaș?', null, 'adresa unui copil', ['titlul', 'rezultatele']),
  ];
}
