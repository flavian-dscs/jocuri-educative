// Opțional „Viitorii olimpioni”, clasa a IV-a: modalități de celebrare a olimpismului – Ziua Olimpică (23 iunie, ziua
// înființării C.I.O.; din 1948; „mișcă-te, învață, descoperă”) și Săptămâna Olimpică; Ziua Olimpică în școală (crosul,
// jocuri, ștafete, expoziții, jurământul clasei); Cercul Olimpic școlar. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-ziua-olimpica', titlu: 'Celebrăm olimpismul: Ziua Olimpică', icon: '🎉', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-celebrarea-olimpismului'] };
export const CAPITOLE = ['Pornim', 'Ziua Olimpică', 'Ziua Olimpică în școală', 'Cercul Olimpic', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ZIUA = [
  et('data', '📅 23 iunie – Ziua Olimpică', 312, 70, '#fde68a', 26),
  et('de', 'ziua în care s-a înființat C.I.O., în 1894', 312, 150, '#ffffff', 20),
  ob('m', '🏃', 'mișcă-te', 140, 260, 70), ob('i', '📚', 'învață', 312, 260, 70), ob('d', '🔍', 'descoperă', 484, 260, 70),
];
const SCOALA = [
  et('s1', '🏃 crosul olimpic: alergare ușoară, pentru toți', 312, 60, '#bbf7d0', 20),
  et('s2', '🔁 ștafete și jocuri pe echipe mixte', 312, 125, '#bbf7d0', 20),
  et('s3', '🎨 expoziție: desene cu mascote și cercuri', 312, 190, '#bfdbfe', 20),
  et('s4', '❓ concurs de întrebări despre Jocuri', 312, 255, '#bfdbfe', 20),
  et('s5', '✋ jurământul clasei și diplome pentru toți', 312, 320, '#fde68a', 20),
];
const SIGUR = [et('g1', '💧 apă și pălărie', 160, 120, '#bfdbfe', 22), et('g2', '👟 echipament potrivit', 464, 120, '#bfdbfe', 22), et('g3', '🧑‍🏫 profesorul arată traseul', 160, 230, '#bfdbfe', 22), et('g4', '🗣️ dacă ne doare, anunțăm', 464, 230, '#bfdbfe', 22)];
const CERC = [
  ob('grup', '🧒👧🧑‍🏫', 'elevi + profesor coordonator', 312, 100, 70),
  et('c1', 'ne întâlnim și învățăm despre olimpism', 312, 210, '#bbf7d0', 20),
  et('c2', 'organizăm Ziua Olimpică a școlii', 312, 275, '#bbf7d0', 20),
  et('c3', 'avem un nume, un steag și un jurământ', 312, 340, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Olimpismul nu se sărbătorește doar o dată la patru ani, la Jocuri. Îl putem sărbători și noi, la școală, în fiecare an! Azi aflăm cum.', s: { obiecte: [ob('fest', '🎉', 'sărbătoare', 200, 160, 110), ob('scoala', '🏫', 'la școală', 430, 160, 110)] } },

  // Ziua Olimpică
  { cap: 1, c: 'B', poza: 'arata', t: 'Ziua Olimpică este pe 23 iunie. Atunci, în 1894, s-a înființat Comitetul Internațional Olimpic. Din 1948, în fiecare an, oameni din toată lumea sărbătoresc această zi prin sport și jocuri.', s: { obiecte: cu(ZIUA, ['data', 'de'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ziua Olimpică are trei cuvinte-cheie: mișcă-te, învață, descoperă. Ne mișcăm prin alergări și jocuri, învățăm despre valorile olimpice și descoperim sporturi noi. Nu contează cine e primul: contează că participăm toți.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'În ce zi se sărbătorește Ziua Olimpică?', var: ['23 iunie', '1 iunie', '25 decembrie'], corect: '23 iunie', bine: 'Corect! Pe 23 iunie 1894 s-a înființat C.I.O.', rau: 'Ziua Olimpică este pe 23 iunie, ziua în care s-a înființat Comitetul Internațional Olimpic.' } },
  { c: 'B', poza: 'arata', t: 'Uneori, sărbătoarea ține o săptămână întreagă: Săptămâna Olimpică. În fiecare zi are loc altă activitate: o zi a jocurilor, o zi a desenului, o zi a întrebărilor, o zi cu invitați din lumea sportului.', s: { obiecte: [et('l', 'L: jocuri', 90, 160, '#fde68a', 20), et('ma', 'M: desene', 200, 160, '#bfdbfe', 20), et('mi', 'M: quiz', 312, 160, '#bbf7d0', 20), et('j', 'J: invitați', 424, 160, '#fecaca', 20), et('v', 'V: cros', 534, 160, '#ddd6fe', 20), et('sapt', 'Săptămâna Olimpică', 312, 280, '#ffffff', 24)] } },
  { c: 'B', q: { text: 'Care sunt cele trei cuvinte ale Zilei Olimpice?', var: ['mișcă-te, învață, descoperă', 'câștigă, ia, pleacă', 'dormi, mănâncă, privește'], corect: 'mișcă-te, învață, descoperă', bine: 'Bravo! Mișcare, învățare și descoperire.', rau: 'Ziua Olimpică ne cheamă să ne mișcăm, să învățăm și să descoperim.' } },

  // Ziua Olimpică în școală
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum arată Ziua Olimpică într-o școală? Poate începe cu crosul olimpic: o alergare ușoară, în ritmul fiecăruia, la care participă toți, chiar și profesorii. Apoi urmează ștafete și jocuri pe echipe amestecate.', s: { obiecte: cu(SCOALA, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe holuri putem face o expoziție cu desene: cercuri, torțe, mascote inventate de noi. Putem organiza un concurs de întrebări despre Jocuri. La final, rostim jurământul clasei și primim cu toții diplome de participare.', s: { obiecte: cu(SCOALA, ['s3', 's4', 's5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cine câștigă crosul primește medalie de aur?' },
  { c: 'B', poza: 'arata', t: 'La crosul olimpic nu e o cursă pentru locul întâi. Toți primesc aceeași diplomă, pentru că au participat. Și avem grijă: luăm apă și o pălărie, purtăm echipament potrivit, mergem doar pe traseul arătat de profesor. Dacă ne doare ceva, ne oprim și anunțăm profesorul.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'La crosul olimpic al școlii, cine primește diplomă?', var: ['toți cei care participă', 'doar primul sosit', 'doar profesorii'], corect: 'toți cei care participă', bine: 'Corect! Participarea e sărbătoarea.', rau: 'Crosul olimpic e pentru toți. Fiecare participant primește diplomă.' } },
  { c: 'B', q: { text: 'În timpul crosului te doare un picior. Ce faci?', var: ['mă opresc și anunț profesorul', 'continui să alerg, orice ar fi', 'plec acasă fără să spun nimic'], corect: 'mă opresc și anunț profesorul', bine: 'Bravo! Sănătatea e mai importantă decât orice cursă.', rau: 'Nu alergăm cu durere și nu plecăm fără să spunem. Ne oprim și anunțăm profesorul.' }, s: { obiecte: cu(SIGUR, 'g4', { lumina: true }) } },

  // Cercul Olimpic
  { cap: 3, c: 'B', poza: 'arata', t: 'Cercul Olimpic școlar este un grup de elevi care iubesc sportul și valorile olimpice, condus de un profesor. Membrii se întâlnesc, învață despre olimpism, citesc povești despre Jocuri și organizează Ziua Olimpică a școlii.', s: { obiecte: CERC } },
  { c: 'B', poza: 'arata', t: 'Cercul poate avea un nume, un steag desenat de elevi și un jurământ: „Joc cinstit, ajut colegii, dau tot ce am mai bun.” Membrii pot invita sportivi, pot face afișe și pot ajuta la organizarea întrecerilor.', s: { obiecte: cu(CERC, 'c3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Hai să facem și noi un Cerc Olimpic în clasa noastră!' },
  { c: 'B', q: { text: 'Ce face un Cerc Olimpic școlar?', var: ['învață despre olimpism și organizează Ziua Olimpică', 'vinde echipament sportiv', 'alege orașele gazdă ale Jocurilor'], corect: 'învață despre olimpism și organizează Ziua Olimpică', bine: 'Corect! Cercul aduce olimpismul în școală.', rau: 'Orașele gazdă le alege C.I.O. Cercul Olimpic școlar învață despre olimpism și organizează Ziua Olimpică.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu colegii, faceți un plan pentru Ziua Olimpică a clasei. Scrieți ce activități veți avea, cine are grijă de fiecare, ce materiale trebuie și cum vă asigurați că toți colegii pot participa.', s: { obiecte: [et('p1', '1. activitățile', 160, 110, '#fde68a', 22), et('p2', '2. cine are grijă', 464, 110, '#fde68a', 22), et('p3', '3. materialele', 160, 220, '#fde68a', 22), et('p4', '4. toți participă', 464, 220, '#bbf7d0', 22)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum sărbătorim olimpismul.', s: { obiecte: [], card: { titlu: '⭐ Celebrăm olimpismul', randuri: ['Ziua Olimpică: 23 iunie', 'Mișcă-te, învață, descoperă', 'Săptămâna Olimpică: altă activitate în fiecare zi', 'La școală: cros, ștafete, expoziții, concursuri', 'Cercul Olimpic: elevi și profesor, împreună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ziua Olimpică e pe 23 iunie, ziua înființării C.I.O. Ne mișcăm, învățăm și descoperim. La școală: cros, ștafete, expoziții. Cercul Olimpic aduce olimpismul în școală.' });
  return [
    e('Ziua Olimpică amintește de înființarea...', 'Comitetului Internațional Olimpic', ['primei școli', 'orașului Atena']),
    e('Ziua Olimpică se sărbătorește din anul...', '1948', ['1896', '2020']),
    e('La crosul olimpic, cel mai important este...', 'să participăm toți', ['să fim primii', 'să-i depășim pe ceilalți cu orice preț']),
    e('Cercul Olimpic școlar este condus de...', 'un profesor', ['un primar', 'un turist']),
    e('Ce luăm cu noi la crosul olimpic?', 'apă', ['o minge de bowling', 'un telefon cu jocuri']),
    e('O expoziție de Ziua Olimpică poate avea...', 'desene cu cercuri și mascote', ['doar fotografii cu mâncare', 'reclame']),
  ];
}
