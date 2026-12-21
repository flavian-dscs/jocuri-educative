// Istorie, clasa a IV-a: Castele și cetăți martore ale evenimentelor istorice. Cetatea (construită pentru apărare) și
// castelul (locuința întărită a unui nobil sau a unui rege); părțile unei cetăți: ziduri, turnuri, creneluri, șanț cu apă,
// pod mobil, poartă. Cetăți-martore: Cetatea Sucevei (Ștefan cel Mare), Cetatea Alba Carolina din Alba Iulia (în formă de
// stea; acolo s-a hotărât Marea Unire, în 1918), Cetatea Râșnov (cetate țărănească, refugiu pentru săteni), Cetatea
// Făgărașului (înconjurată de un șanț cu apă). Castele: Castelul Corvinilor (Hunedoara), Castelul Bran (ridicat de sașii
// Brașovului, dăruit reginei Maria în 1920). Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-castele-cetati', titlu: 'Castele și cetăți', icon: '🏰', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-castele-cetati'] };
export const CAPITOLE = ['Pornim', 'Cetate sau castel?', 'Cetăți martore', 'Castele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🏯', 'cetăți', 200, 140, 100), ob('s2', '🏰', 'castele', 430, 140, 100), et('s3', 'martori de piatră ai istoriei', 312, 290, '#fde68a', 22)];
const DIF = [ob('d1', '🛡️', 'CETATE: construită pentru apărare', 170, 130, 90), ob('d2', '👑', 'CASTEL: locuința unui nobil sau rege', 460, 130, 90), et('d3', 'unele castele sunt și întărite, ca cetățile', 312, 290, '#fffbea', 19)];
const PARTI = [et('a1', '🧱 ziduri groase', 160, 60, '#e5e7eb', 19), et('a2', '🗼 turnuri de pază', 464, 60, '#e5e7eb', 19), et('a3', '🔲 creneluri, sus pe ziduri', 160, 140, '#e5e7eb', 19), et('a4', '🌊 șanț cu apă', 464, 140, '#bfdbfe', 19), et('a5', '🌉 pod mobil, la poartă', 312, 210, '#fde68a', 19), et('a6', 'părțile unei cetăți', 312, 300, '#bbf7d0', 23)];
const MARTORE = [ob('m1', '🏯', 'Suceava: Ștefan cel Mare', 112, 130, 80), ob('m2', '⭐', 'Alba Carolina: Marea Unire', 312, 130, 80), ob('m3', '⛰️', 'Râșnov: cetatea sătenilor', 512, 130, 80), et('m4', 'cetăți martore ale istoriei', 312, 290, '#fde68a', 22)];
const CASTELE = [ob('c1', '🏰', 'Castelul Corvinilor, Hunedoara', 170, 130, 90), ob('c2', '🏰', 'Castelul Bran', 460, 130, 90), et('c3', 'castele din Transilvania', 312, 290, '#fde68a', 22)];
const BRAN = [ob('b1', '🧑‍🔧', 'ridicat de sașii Brașovului', 112, 130, 80), ob('b2', '🛤️', 'păzea drumul dintre țări', 312, 130, 80), ob('b3', '👸', 'dăruit reginei Maria', 512, 130, 80), et('b4', 'Castelul Bran', 312, 290, '#bbf7d0', 23)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi urcăm pe ziduri vechi de piatră. Cetățile și castelele au văzut multe întâmplări din istorie: sunt martori de piatră ai trecutului.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cetate și castel nu sunt același lucru?' },

  // Cetate sau castel?
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu chiar. O cetate a fost construită mai ales pentru apărare: acolo se adăposteau oamenii și soldații când țara era în pericol. Un castel este locuința unui nobil sau a unui rege. Unele castele sunt și întărite, ca o cetate.', s: { obiecte: DIF } },
  { c: 'B', q: { text: 'Pentru ce a fost construită mai ales o cetate?', var: ['pentru apărare', 'pentru spectacole', 'pentru negoț cu pește'], corect: 'pentru apărare', bine: 'Corect! Cetatea îi adăpostea și îi apăra pe oameni.', rau: 'O cetate se construia mai ales pentru apărare, cu ziduri groase și turnuri.' }, s: { obiecte: DIF } },
  { c: 'B', poza: 'arata', t: 'O cetate avea ziduri groase și turnuri de pază. Sus, pe ziduri, erau creneluri, niște deschizături prin care paznicii priveau departe. În jur era adesea un șanț cu apă, iar la poartă, un pod mobil, care se ridica noaptea.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce se ridica la poarta cetății, ca nimeni să nu poată intra?', var: ['podul mobil', 'crenelul', 'turnul'], corect: 'podul mobil', bine: 'Bravo! Ridicat, podul mobil închidea calea peste șanț.', rau: 'La poartă era podul mobil, care se ridica peste șanțul cu apă.' }, s: { obiecte: cu(PARTI, 'a5', { lumina: true }) } },

  // Cetăți martore
  { cap: 2, c: 'B', poza: 'arata', t: 'Cetatea Sucevei a fost reședința lui Ștefan cel Mare. Zidurile ei groase au apărat Moldova de multe ori, iar oamenii au rămas în siguranță în spatele lor.', s: { obiecte: cu(MARTORE, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Alba Iulia este Cetatea Alba Carolina, construită în formă de stea, cu mai multe colțuri, ca apărătorii să vadă din toate părțile. În această cetate s-a hotărât Marea Unire, la întâi decembrie o mie nouă sute optsprezece.', s: { obiecte: cu(MARTORE, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cetatea Râșnov, lângă Brașov, este o cetate țărănească. Sătenii au construit-o pe un deal și se adăposteau în ea cu familiile lor când venea primejdia. Înăuntru aveau case mici, o școală și o fântână foarte adâncă.', s: { obiecte: cu(MARTORE, 'm3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și oamenii simpli își aveau cetatea lor! Asta îmi place.' },
  { c: 'B', q: { text: 'În ce cetate s-a hotărât Marea Unire?', var: ['Cetatea Alba Carolina, din Alba Iulia', 'Cetatea Râșnov', 'Cetatea Sucevei'], corect: 'Cetatea Alba Carolina, din Alba Iulia', bine: 'Corect! Cetatea în formă de stea a fost martora Marii Uniri.', rau: 'Marea Unire s-a hotărât la Alba Iulia, în Cetatea Alba Carolina.' }, s: { obiecte: MARTORE } },
  { c: 'B', q: { text: 'Cine a construit cetatea de la Râșnov și s-a adăpostit în ea?', var: ['sătenii', 'un rege', 'corăbierii'], corect: 'sătenii', bine: 'Bravo! Este o cetate țărănească.', rau: 'Râșnov este o cetate țărănească: au construit-o sătenii, ca să se adăpostească.' }, s: { obiecte: MARTORE } },

  // Castele
  { cap: 3, c: 'B', poza: 'arata', t: 'Castelul Corvinilor, de la Hunedoara, este unul dintre cele mai mari și mai frumoase castele din Europa, cu turnuri ascuțite și un pod înalt de lemn. A fost reședința lui Iancu de Hunedoara.', s: { obiecte: CASTELE } },
  { c: 'B', poza: 'arata', t: 'Castelul Bran a fost ridicat de sașii din Brașov, acum peste șase sute de ani, ca să păzească drumul dintre Transilvania și Țara Românească. În anul o mie nouă sute douăzeci, orașul Brașov l-a dăruit reginei Maria, care l-a îndrăgit mult.', s: { obiecte: BRAN } },
  { c: 'B', q: { text: 'Cui i-a fost dăruit Castelul Bran?', var: ['reginei Maria', 'lui Ștefan cel Mare', 'lui Decebal'], corect: 'reginei Maria', bine: 'Corect! Orașul Brașov i l-a dăruit reginei Maria.', rau: 'Castelul Bran a fost dăruit reginei Maria, de orașul Brașov.' }, s: { obiecte: BRAN } },
  { c: 'B', poza: 'arata', t: 'Azi, cetățile și castelele sunt muzee. Când le vizitezi, gândește-te la oamenii care au trăit acolo și la întâmplările pe care le-au văzut zidurile lor.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre castele și cetăți.', s: { obiecte: [], card: { titlu: '⭐ Castele și cetăți', randuri: ['Cetatea: construită pentru apărare. Castelul: locuința unui nobil sau rege.', 'Ziduri, turnuri, creneluri, șanț cu apă, pod mobil.', 'Suceava: Ștefan cel Mare. Alba Carolina: Marea Unire.', 'Râșnov: cetatea țărănească a sătenilor.', 'Castelul Corvinilor; Castelul Bran, dăruit reginei Maria.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cetățile apărau oamenii, castelele erau locuințe de nobili și regi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un castel?', null, 'locuința unui nobil sau a unui rege', ['o corabie', 'o piață'], 'Castelul era locuința unui nobil sau a unui rege.'),
    e('Prin ce priveau paznicii, sus pe zidurile cetății?', null, 'prin creneluri', ['prin pod', 'prin șanț'], 'Crenelurile sunt deschizăturile din partea de sus a zidului.'),
    e('Ce formă are Cetatea Alba Carolina?', null, 'de stea', ['de cerc', 'de pătrat simplu'], 'Cetatea Alba Carolina are formă de stea.'),
    e('Care domnitor și-a avut reședința în Cetatea Sucevei?', null, 'Ștefan cel Mare', ['Mihai Viteazul', 'regele Carol'], 'La Suceava și-a avut reședința Ștefan cel Mare.'),
    e('Unde se află Castelul Corvinilor?', null, 'la Hunedoara', ['la Constanța', 'la Iași'], 'Castelul Corvinilor este la Hunedoara.'),
    e('Cine a construit Castelul Bran?', null, 'sașii din Brașov', ['romanii', 'grecii'], 'Castelul Bran a fost ridicat de sașii din Brașov.'),
  ];
}
