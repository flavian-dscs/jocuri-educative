// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre însemnele Uniunii Europene – ce știm deja
// (însemnele României, România în Uniunea Europeană din 2007); ce este un însemn (simbol); drapelul european (douăsprezece
// stele aurii în cerc, pe fond albastru; cercul: unitate, solidaritate, armonie; douăsprezece: plinătate, nu numărul
// țărilor; unde îl vedem); imnul european („Oda bucuriei”, din ultima parte a Simfoniei a IX-a de Ludwig van Beethoven,
// pe versurile lui Friedrich Schiller, dar cântat fără cuvinte; cum îl ascultăm); Ziua Europei (9 mai; propunerea lui
// Robert Schuman din 9 mai 1950; tot pe 9 mai, Ziua Independenței României, 1877); deviza „Unită în diversitate”; moneda
// euro (€; în România: leul); capcane; aplicăm: serbarea de 9 mai. Programa: „Însemnele Uniunii Europene: drapelul
// european, imnul european, Ziua Europei”. Variantele De bază și Completă: cl4-civica-insemnele-ue(-complet). Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-ue-integral', baza: 'cl4-civica-insemnele-ue', titlu: 'Însemnele Uniunii Europene: drapelul, imnul european, Ziua Europei', icon: '⭐', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-ue'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un însemn', 'Drapelul european', 'Imnul european', 'Ziua Europei', 'Deviza și moneda euro', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const stele = (n) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `<polygon points="${stea(75 + 33 * Math.sin(a), 50 - 33 * Math.cos(a), 6.5)}" fill="#ffcc00"/>`; }).join('');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${stele(12)}`, 150, 100);
const UE13 = svg(`<rect width="150" height="100" fill="#003399"/>${stele(13)}`, 150, 100);
const RO = svg('<rect width="50" height="100" fill="#002b7f"/><rect x="50" width="50" height="100" fill="#fcd116"/><rect x="100" width="50" height="100" fill="#ce1126"/>', 150, 100);
const steag = (k, x, y, m = 150, l, img = UE) => ({ k, img, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });

const ROMANIA = [steag('ro', 150, 130, 170, 'drapelul tricolor', RO), et('r1', 'Deșteaptă-te, române!', 440, 70, '#fde68a', 20), et('r2', 'stema țării', 440, 135, '#fde68a', 20), et('r3', '1 Decembrie: Ziua Națională', 440, 200, '#fde68a', 19),
  et('r4', 'Însemnele României', 312, 300, '#bbf7d0', 22)];
const FAMILIE = [steag('ue', 170, 140, 200, 'Uniunea Europeană'), et('f1', 'România: din 2007', 450, 90, '#bfdbfe', 21), et('f2', '27 de țări', 450, 160, '#bfdbfe', 21), et('f3', 'pace și viață mai bună', 450, 230, '#bbf7d0', 19)];
const SEMNE = [ob('s1', '🏫', 'sigla școlii', 130, 130, 85), ob('s2', '⚽', 'emblema echipei', 312, 130, 85), steag('s3', 494, 130, 120, 'drapelul țării', RO), et('s4', 'Un însemn reprezintă ceva mai mare.', 312, 290, '#bbf7d0', 21)];
const CINCI = [steag('c1', 90, 110, 90, 'drapelul'), ob('c2', '🎼', 'imnul', 200, 110, 70), ob('c3', '📅', 'Ziua Europei', 312, 110, 70), ob('c4', '💬', 'deviza', 424, 110, 70), ob('c5', '💶', 'moneda euro', 534, 110, 70),
  et('c6', 'Însemnele Uniunii Europene', 312, 270, '#bfdbfe', 22)];
const DRAPEL = [steag('ue', 190, 150, 240), et('d1', '12 stele aurii', 470, 80, '#fde68a', 21), et('d2', 'așezate în cerc', 470, 145, '#fde68a', 21), et('d3', 'pe fond albastru', 470, 210, '#bfdbfe', 21)];
const CERC = [steag('ue', 190, 150, 220), et('s1', 'cercul înseamnă:', 470, 70, '#ffffff', 20), et('s2', 'unitate', 470, 130, '#bbf7d0', 21), et('s3', 'solidaritate', 470, 190, '#bbf7d0', 21), et('s4', 'armonie', 470, 250, '#bbf7d0', 21)];
const DOISPE = [ob('l1', '📅', '12 luni în an', 160, 130, 90), ob('l2', '🕛', '12 ore pe cadran', 312, 130, 90), steag('l3', 464, 130, 130, '12 stele'),
  et('l4', '12 = plinătate, ceva întreg', 312, 290, '#fde68a', 22)];
const UNDE = [ob('u1', '🏛️', 'primăria', 130, 130, 85), ob('u2', '🏫', 'școala', 312, 130, 85), ob('u3', '🚗', 'plăcuța mașinii', 494, 130, 85), et('u4', 'mereu lângă drapelul României', 312, 280, '#bbf7d0', 21)];
const IMN = [ob('im', '🎼', '', 312, 55, 75), et('im1', '„Oda bucuriei”', 312, 135, '#fde68a', 28), et('im2', 'ultima parte a Simfoniei a IX-a', 312, 195, '#ffffff', 19),
  et('im3', 'muzica: Ludwig van Beethoven', 312, 245, '#ffffff', 19), et('im4', 'versuri: Friedrich Schiller', 312, 295, '#ffffff', 19)];
const FARA = [ob('f1', '🗣️', 'multe limbi', 150, 130, 90), ob('f2', '🎵', 'o singură muzică', 312, 130, 90), ob('f3', '🤝', 'îi unește pe toți', 474, 130, 90),
  et('f4', 'Imnul european se cântă fără cuvinte.', 312, 285, '#bbf7d0', 21)];
const ZIUA = [ob('z1', '📅', '9 mai: Ziua Europei', 170, 120, 100), ob('z2', '🕊️', '9 mai 1950: Robert Schuman', 454, 120, 100), et('z3', 'Țările să lucreze împreună, pentru pace!', 312, 290, '#bbf7d0', 20)];
const NOUA = [et('n0', '9 MAI', 312, 50, '#fde68a', 28), ob('n1', '⭐', 'Ziua Europei', 200, 170, 90), steag('n2', 424, 170, 120, 'Ziua Independenței', RO)];
const DEVIZA = [et('dv', 'Unită în diversitate', 312, 80, '#bfdbfe', 32), ob('d1', '🗣️', 'alte limbi', 130, 220, 80), ob('d2', '🎎', 'alte tradiții', 312, 220, 80), ob('d3', '🍲', 'alte mâncăruri', 494, 220, 80)];
const EURO = [{ k: 'eu', w: '€', m: 120, c: '#fde68a', x: 200, y: 140 }, et('e1', 'moneda euro', 450, 90, '#fde68a', 22), et('e2', 'în multe țări din Uniune', 450, 155, '#ffffff', 19), et('e3', 'în România: leul', 450, 220, '#bbf7d0', 22)];
const ALATURI = [steag('ro', 200, 140, 150, 'România', RO), steag('ue', 424, 140, 150, 'Uniunea Europeană'), et('al', 'Unul lângă altul, nu unul în locul altuia.', 312, 290, '#bbf7d0', 20)];
const AMESTEC = [
  et('a1', '12 stele aurii', 160, 50, '#e5e7eb', 20), et('a2', 'Deșteaptă-te, române!', 464, 50, '#e5e7eb', 20),
  et('a3', '9 mai', 160, 115, '#e5e7eb', 20), et('a4', '1 Decembrie', 464, 115, '#e5e7eb', 20),
  et('a5', 'Oda bucuriei', 160, 180, '#e5e7eb', 20), et('a6', 'albastru, galben, roșu', 464, 180, '#e5e7eb', 20),
  et('a7', 'euro', 160, 245, '#e5e7eb', 20), et('a8', 'leul', 464, 245, '#e5e7eb', 20),
  et('a9', 'Al cui este fiecare însemn?', 312, 320, '#fde68a', 21),
];
const SORTAT = [
  et('h1', 'UNIUNEA EUROPEANĂ', 160, 40, '#bfdbfe', 20), et('h2', 'ROMÂNIA', 464, 40, '#fde68a', 20),
  et('a1', '12 stele aurii', 160, 105, '#dbeafe', 19), et('a5', 'Oda bucuriei', 160, 165, '#dbeafe', 19), et('a3', '9 mai', 160, 225, '#dbeafe', 19), et('a7', 'euro', 160, 285, '#dbeafe', 19),
  et('a6', 'albastru, galben, roșu', 464, 105, '#fef3c7', 19), et('a2', 'Deșteaptă-te, române!', 464, 165, '#fef3c7', 19), et('a4', '1 Decembrie', 464, 225, '#fef3c7', 19), et('a8', 'leul', 464, 285, '#fef3c7', 19),
];
const SERBARE = [steag('sd', 120, 130, 130), ob('s2', '🎼', 'ascultăm Oda bucuriei', 290, 130, 80), ob('s3', '🗺️', 'o țară pentru fiecare grupă', 450, 130, 80), ob('s4', '🎨', 'desenăm drapelul', 312, 270, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre însemnele Uniunii Europene: drapelul, imnul, Ziua Europei, deviza și moneda euro.', s: { obiecte: [steag('ue0', 312, 160, 240)] } },
  { c: 'C', poza: 'gandeste', t: 'Steagul acesta albastru cu stele l-am văzut pe primărie și pe plăcuța mașinii. Ce înseamnă?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aflăm imediat. Întâi, ce știi deja. România are însemnele ei: drapelul tricolor, albastru, galben și roșu, imnul Deșteaptă-te, române!, stema și Ziua Națională, pe întâi decembrie.', s: { obiecte: ROMANIA } },
  { c: 'B', poza: 'arata', t: 'Mai știi că România face parte din Uniunea Europeană din anul două mii șapte. Uniunea este o familie de țări europene care lucrează împreună, pentru pace și pentru o viață mai bună. Acum are douăzeci și șapte de țări.', s: { obiecte: FAMILIE } },
  { c: 'B', q: { text: 'Care este imnul României?', var: ['Deșteaptă-te, române!', 'Oda bucuriei', 'Hora Unirii'], corect: 'Deșteaptă-te, române!', bine: 'Corect! Deșteaptă-te, române! este imnul țării noastre.', rau: 'Oda bucuriei este imnul european, iar Hora Unirii este un cântec. Imnul României este Deșteaptă-te, române!' }, s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Din ce an face parte România din Uniunea Europeană?', var: [2007, 1918, 1859], corect: 2007, bine: 'Bravo! Din anul două mii șapte.', rau: 'O mie nouă sute optsprezece este anul Marii Uniri, iar o mie opt sute cincizeci și nouă, al Unirii lui Cuza. România a intrat în Uniunea Europeană în două mii șapte.' }, s: { obiecte: FAMILIE } },

  // Ce este un însemn
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce este un însemn? Un însemn, numit și simbol, este un semn care reprezintă ceva mai mare: o țară, o școală, o echipă. Când îl vezi, te gândești imediat la ce reprezintă.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Așa cum România are însemnele ei, și Uniunea Europeană are cinci însemne: drapelul, imnul, Ziua Europei, deviza și moneda euro. Le luăm pe rând.', s: { obiecte: CINCI } },
  { c: 'B', q: { text: 'Ce este un însemn?', var: ['un semn care reprezintă ceva mai mare', 'o hartă a țării', 'o lege nouă'], corect: 'un semn care reprezintă ceva mai mare', bine: 'Corect! De exemplu, drapelul reprezintă o țară.', rau: 'Un însemn nu este o hartă și nici o lege. Este un semn care reprezintă ceva mai mare, ca o țară sau o echipă.' }, s: { obiecte: SEMNE } },

  // Drapelul european
  { cap: 3, c: 'B', poza: 'arata', t: 'Începem cu drapelul european. Are douăsprezece stele aurii, așezate în cerc, pe un fond albastru.', s: { obiecte: DRAPEL } },
  { c: 'B', poza: 'arata', t: 'Stelele sunt la fel și stau la distanțe egale, ca niște copii care se țin de mână într-o horă. Cercul înseamnă unitate, solidaritate și armonie între popoarele Europei.', s: { obiecte: CERC } },
  { c: 'B', poza: 'arata', t: 'Numărul douăsprezece arată plinătatea, ceva întreg, ca cele douăsprezece luni ale anului sau cele douăsprezece ore de pe cadranul ceasului.', s: { obiecte: DOISPE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă intră o țară nouă în Uniune, nu se mai adaugă o stea?' },
  { c: 'B', poza: 'arata', t: 'Nu. Stelele nu numără țările. La început, în Uniune erau doar șase țări. Apoi au fost mai multe, iar acum sunt douăzeci și șapte. Stelele au rămas mereu douăsprezece.', s: { obiecte: [steag('ue', 312, 150, 240)] } },
  { c: 'B', poza: 'arata', t: 'Unde vezi drapelul european? Pe clădirile publice, ca primăria sau școala, mereu lângă drapelul României. Îl vezi și pe plăcuța mașinilor, în banda albastră de la margine.', s: { obiecte: UNDE } },
  { c: 'B', q: { text: 'Câte stele are drapelul Uniunii Europene?', var: [12, 27, 6], corect: 12, bine: 'Corect! Douăsprezece stele aurii, în cerc.', rau: 'Douăzeci și șapte sunt țările de acum, iar șase erau la început. Stelele nu numără țările: sunt douăsprezece.' }, s: { obiecte: [steag('ue', 312, 150, 240)] } },
  { c: 'B', q: { text: 'Ce înseamnă cercul de stele?', var: ['unitate și armonie între popoare', 'numărul țărilor', 'o hartă a Europei'], corect: 'unitate și armonie între popoare', bine: 'Bravo! Popoarele stau împreună, ca într-o horă.', rau: 'Stelele nu sunt o hartă și nu numără țările. Cercul înseamnă unitate și armonie între popoare.' }, s: { obiecte: CERC } },
  { c: 'B', q: { text: 'Cum arată drapelul european?', var: ['stele aurii pe fond albastru', 'stele albe pe fond roșu', 'trei dungi colorate'], corect: 'stele aurii pe fond albastru', bine: 'Corect! Douăsprezece stele aurii, în cerc, pe albastru.', rau: 'Trei dungi are drapelul României. Drapelul european are stele aurii, în cerc, pe fond albastru.' } },

  // Imnul european
  { cap: 4, c: 'B', poza: 'arata', t: 'Al doilea însemn este imnul european: Oda bucuriei. Muzica este compusă de Ludwig van Beethoven, un mare compozitor german, și se află în ultima parte a Simfoniei a noua.', s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Beethoven a pus pe muzică o poezie a poetului Friedrich Schiller, despre bucurie și despre prietenia dintre oameni. Totuși, imnul european se cântă fără cuvinte.', s: { obiecte: cu(IMN, 'im4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Fără cuvinte? De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că în Uniune se vorbesc multe limbi. Muzica o înțelege oricine, oricare i-ar fi limba. Așa, imnul îi unește pe toți.', s: { obiecte: FARA } },
  { c: 'B', poza: 'arata', t: 'Imnul european se cântă la ceremonii și de Ziua Europei. Îl ascultăm în picioare, în liniște, cu respect, ca pe imnul nostru. Dar el nu înlocuiește imnul României.', s: { obiecte: IMN } },
  { c: 'B', q: { text: 'Cum se numește imnul european?', var: ['Oda bucuriei', 'Deșteaptă-te, române!', 'Hora Unirii'], corect: 'Oda bucuriei', bine: 'Corect! Oda bucuriei, de Ludwig van Beethoven.', rau: 'Deșteaptă-te, române! este imnul României. Imnul european este Oda bucuriei.' }, s: { obiecte: IMN } },
  { c: 'B', q: { text: 'Cine a compus muzica imnului european?', var: ['Ludwig van Beethoven', 'Ciprian Porumbescu', 'Anton Pann'], corect: 'Ludwig van Beethoven', bine: 'Bravo! Oda bucuriei face parte din Simfonia a noua a lui Beethoven.', rau: 'Muzica imnului european este a compozitorului german Ludwig van Beethoven.' } },
  { c: 'B', q: { text: 'De ce imnul european nu are cuvinte?', var: ['ca să-l înțeleagă toți, în orice limbă', 'pentru că s-au pierdut', 'pentru că e prea scurt'], corect: 'ca să-l înțeleagă toți, în orice limbă', bine: 'Corect! Muzica nu are nevoie de traducere.', rau: 'Cuvintele nu s-au pierdut. Imnul e doar muzică, pentru că în Uniune se vorbesc multe limbi, iar muzica o înțeleg toți.' }, s: { obiecte: FARA } },

  // Ziua Europei
  { cap: 5, c: 'B', poza: 'arata', t: 'Al treilea însemn este Ziua Europei, pe nouă mai. Pe nouă mai, o mie nouă sute cincizeci, un om politic francez, Robert Schuman, a propus ca țările Europei să lucreze împreună, ca să trăiască în pace.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Propunerea lui a fost primul pas spre Uniunea Europeană de azi. De aceea, nouă mai este sărbătoarea păcii și a prieteniei dintre popoarele Europei.', s: { obiecte: cu(ZIUA, 'z3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Știai că pe nouă mai România sărbătorește și Ziua Independenței? Chiar pe nouă mai, în o mie opt sute șaptezeci și șapte, țara noastră s-a declarat independentă. E o zi cu două sărbători.', s: { obiecte: NOUA } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai, în toată Uniunea?', rostit: 'Ce sărbătorim pe nouă mai, în toată Uniunea?', var: ['Ziua Europei', 'Ziua Națională a României', 'Ziua Copilului'], corect: 'Ziua Europei', bine: 'Bravo! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională a României este pe întâi decembrie, iar Ziua Copilului, pe întâi iunie. Pe nouă mai este Ziua Europei.' }, s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce a propus Robert Schuman pe 9 mai 1950?', rostit: 'Ce a propus Robert Schuman pe nouă mai, o mie nouă sute cincizeci?', var: ['ca țările Europei să lucreze împreună', 'o monedă nouă pentru toți', 'un concurs de muzică'], corect: 'ca țările Europei să lucreze împreună', bine: 'Corect! Ca să trăiască în pace. A fost primul pas spre Uniunea Europeană.', rau: 'Schuman a propus ca țările Europei să lucreze împreună, pentru pace. De aici a pornit Uniunea.' } },

  // Deviza și moneda euro
  { cap: 6, c: 'B', poza: 'arata', t: 'Al patrulea însemn este deviza: o propoziție scurtă care spune în ce crede cineva. Deviza Uniunii este: Unită în diversitate.', s: { obiecte: DEVIZA } },
  { c: 'B', poza: 'arata', t: 'Diversitate înseamnă varietate: limbi, tradiții, mâncăruri și costume diferite. Fiecare popor rămâne cum este, iar toate lucrează împreună. România își păstrează limba și tradițiile ei.', s: { obiecte: cu(DEVIZA, 'dv', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă Unită în diversitate?', var: ['împreună, deși suntem diferiți', 'toți trebuie să fim la fel', 'fiecare singur'], corect: 'împreună, deși suntem diferiți', bine: 'Corect! Ca o clasă în care fiecare e altfel, dar lucrăm împreună.', rau: 'Nimeni nu trebuie să fie la fel ca ceilalți. Deviza înseamnă: împreună, deși suntem diferiți.' }, s: { obiecte: DEVIZA } },
  { c: 'B', poza: 'arata', t: 'Al cincilea însemn este moneda euro. Semnul ei arată ca un E cu două linii. Cu euro se plătește în multe țări din Uniune.', s: { obiecte: EURO } },
  { c: 'C', poza: 'gandeste', t: 'Și noi plătim în euro?' },
  { c: 'B', poza: 'arata', t: 'Nu. Nu toate țările din Uniune folosesc euro. În România, moneda este leul.', s: { obiecte: cu(EURO, 'e3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este moneda României?', var: ['leul', 'euro', 'dolarul'], corect: 'leul', bine: 'Bravo! În România plătim în lei.', rau: 'Euro se folosește în multe țări din Uniune, dar nu și în România. La noi, moneda este leul.' }, s: { obiecte: EURO } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum, capcanele. Prima: să crezi că stelele numără țările. Un copil a desenat treisprezece stele, ca să facă loc unei țări noi. Greșit! Stelele rămân douăsprezece.', s: { obiecte: [steag('v', 180, 150, 180, 'greșit: 13 stele', UE13), { k: 's', w: '➜', m: 44, x: 312, y: 140 }, steag('ok', 444, 150, 180, 'corect: 12 stele')] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: să crezi că însemnele europene le înlocuiesc pe ale României. Nu. Drapelul european stă lângă drapelul României, nu în locul lui. Imnul nostru rămâne Deșteaptă-te, române!', s: { obiecte: ALATURI } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: să încurci zilele. Nouă mai este Ziua Europei. Întâi decembrie este Ziua Națională a României. Le sărbătorim pe amândouă, fiecare cu rostul ei.', s: { obiecte: [et('z1', '9 mai: Ziua Europei', 312, 110, '#bfdbfe', 26), et('z2', '1 Decembrie: Ziua Națională', 312, 210, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Uniunea are acum 27 de țări. Câte stele are drapelul?', rostit: 'Uniunea are acum douăzeci și șapte de țări. Câte stele are drapelul?', var: [12, 27, 28], corect: 12, bine: 'Corect! Douăsprezece, oricâte țări ar fi.', rau: 'Stelele nu numără țările. Drapelul are mereu douăsprezece stele.' } },
  { c: 'B', q: { text: 'Pe clădirea primăriei vezi două drapele. Care sunt?', var: ['al României și al Uniunii Europene', 'doar al Uniunii', 'al unei echipe'], corect: 'al României și al Uniunii Europene', bine: 'Bravo! Ele stau unul lângă altul.', rau: 'Drapelul european nu îl înlocuiește pe al nostru. Pe clădirile publice stau amândouă: al României și al Uniunii.' }, s: { obiecte: ALATURI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici. Pe tablă s-au amestecat însemnele României cu cele ale Uniunii Europene. Al cui este fiecare?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Stelele, Oda bucuriei, nouă mai și euro sunt ale Uniunii. Tricolorul, Deșteaptă-te, române!, întâi decembrie și leul sunt ale României.', s: { obiecte: SORTAT } },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum, serbarea clasei de nouă mai. Copiii desenează drapelul european, ascultă Oda bucuriei, iar fiecare grupă prezintă o țară din Uniune: limba, costumul, o mâncare.', s: { obiecte: SERBARE } },
  { c: 'B', q: { text: 'La serbare se aude Oda bucuriei. Cum te porți?', var: ['ascult în liniște', 'vorbesc tare', 'mă joc pe tabletă'], corect: 'ascult în liniște', bine: 'Bravo! Un imn se ascultă cu respect, fie el național sau european.', rau: 'Un imn nu e muzică de fundal. Îl asculți în liniște, cu respect.' }, s: { obiecte: SERBARE } },
  { c: 'B', q: { text: 'Cum arată o clasă unită în diversitate?', var: ['copii diferiți care lucrează împreună', 'toți copiii la fel', 'fiecare copil singur'], corect: 'copii diferiți care lucrează împreună', bine: 'Corect! Fiecare e o stea din cerc, iar cercul e frumos doar împreună.', rau: 'Nu trebuie să fim toți la fel și nici singuri. Unită în diversitate: copii diferiți, care lucrează împreună.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Însemnele Uniunii: drapelul, imnul, Ziua Europei, deviza, moneda euro.', 'Drapelul: douăsprezece stele aurii în cerc, pe fond albastru.', 'Cercul înseamnă unitate. Stelele nu numără țările.', 'Imnul: Oda bucuriei, de Ludwig van Beethoven, fără cuvinte.', 'Ziua Europei: 9 mai (propunerea lui Robert Schuman, 1950).', 'Deviza: Unită în diversitate. În România, moneda este leul.', 'Însemnele europene stau alături de cele ale României, nu în locul lor.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Însemn sau simbol: semn care reprezintă ceva mai mare.', 'Imn: cântecul solemn al unei țări sau al unei uniuni.', 'Deviză: propoziție scurtă care spune în ce crede cineva.', 'Diversitate: varietate, deosebire.', 'Solidaritate: sprijin unii pentru alții.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Însemnele Uniunii Europene sunt: drapelul, imnul, Ziua Europei, deviza și moneda euro.',
    'Drapelul european are douăsprezece stele aurii, așezate în cerc, pe fond albastru.',
    'Cercul înseamnă unitate, solidaritate și armonie. Numărul 12 arată plinătatea; stelele NU numără țările.',
    'Imnul european este „Oda bucuriei”, din Simfonia a IX-a de Ludwig van Beethoven. Se cântă fără cuvinte.',
    'Ziua Europei este pe 9 mai. Pe 9 mai 1950, Robert Schuman a propus ca țările Europei să lucreze împreună, pentru pace.',
    'Deviza Uniunii este „Unită în diversitate”: împreună, deși suntem diferiți.',
    'Moneda euro (€) se folosește în multe țări din Uniune. În România, moneda este leul.',
    'Însemnele europene stau alături de însemnele României, nu în locul lor. România este în Uniune din 2007.',
  ],
  cuvinte: [
    { cuvant: 'însemn (simbol)', sens: 'semn care reprezintă ceva mai mare: o țară, o uniune, o școală' },
    { cuvant: 'imn', sens: 'cântec solemn al unei țări sau al unei uniuni de țări' },
    { cuvant: 'deviză', sens: 'propoziție scurtă care spune în ce crede cineva' },
    { cuvant: 'diversitate', sens: 'varietate, deosebire (de limbi, tradiții, obiceiuri)' },
    { cuvant: 'solidaritate', sens: 'sprijin unii pentru alții' },
  ],
  intrebari: [
    { q: 'Descrie drapelul Uniunii Europene.', r: 'Douăsprezece stele aurii, așezate în cerc, pe fond albastru.' },
    { q: 'Când sărbătorim Ziua Europei și de ce?', r: 'Pe 9 mai: atunci, în 1950, s-a propus ca țările Europei să lucreze împreună, pentru pace.' },
    { q: 'De ce imnul european nu are cuvinte?', r: 'În Uniune se vorbesc multe limbi; muzica o înțelege oricine.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drapelul european: douăsprezece stele aurii în cerc, pe albastru. Imnul: Oda bucuriei. Ziua Europei: nouă mai.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce culoare are fondul drapelului european?', null, 'albastru', ['roșu', 'verde']),
    e('Cum sunt așezate stelele pe drapelul european?', null, 'în cerc', ['în rând', 'în pătrat']),
    e('Cum se numește imnul european?', null, 'Oda bucuriei', ['Deșteaptă-te, române!', 'Hora Unirii'], 'Imnul european este Oda bucuriei.'),
    e('Ce sărbătorim pe 9 mai?', 'Ce sărbătorim pe nouă mai?', 'Ziua Europei', ['Ziua Copilului', 'Ziua Națională'], 'Pe nouă mai este Ziua Europei.'),
    e('Cum se numește moneda folosită în multe țări din Uniune?', null, 'euro', ['leul', 'dolarul'], 'Semnul monedei euro este €.'),
    // mediu
    e('Ce înseamnă cercul de stele?', null, 'unitate, solidaritate, armonie', ['numărul țărilor', 'drumurile Europei'], 'Cercul arată popoare care stau împreună.'),
    e('Cine a compus muzica imnului european?', null, 'Ludwig van Beethoven', ['Ciprian Porumbescu', 'Anton Pann'], 'Oda bucuriei este de Ludwig van Beethoven.'),
    e('În ce limbă se cântă imnul european?', null, 'nu are cuvinte', ['doar în engleză', 'doar în franceză'], 'Imnul european este doar muzică, ca să-l înțeleagă toți.'),
    e('Care este deviza Uniunii Europene?', null, 'Unită în diversitate', ['Toți la fel', 'Fiecare pentru el'], 'Unită în diversitate: împreună, deși suntem diferiți.'),
    e('Ce este un însemn?', null, 'un semn care reprezintă ceva mai mare', ['o lege', 'o hartă'], 'Drapelul, de exemplu, reprezintă o țară.'),
    // de gândire
    e('Dacă intră o țară nouă în Uniune, câte stele va avea drapelul?', null, 'tot douăsprezece', ['una în plus', 'cu una mai puțin'], 'Stelele rămân douăsprezece, oricâte țări ar fi.'),
    e('Drapelul european, pe o clădire din România, stă...', null, 'lângă drapelul României', ['în locul drapelului României', 'doar în alte țări'], 'Însemnele europene stau alături de cele naționale, nu în locul lor.'),
    e('Ce a propus Robert Schuman pe 9 mai 1950?', 'Ce a propus Robert Schuman pe nouă mai, o mie nouă sute cincizeci?', 'ca țările Europei să lucreze împreună, pentru pace', ['o monedă nouă', 'un imn nou'], 'Așa a început drumul spre Uniunea Europeană.'),
    e('Ce altă sărbătoare are România tot pe 9 mai?', 'Ce altă sărbătoare are România tot pe nouă mai?', 'Ziua Independenței', ['Ziua Națională', 'Ziua Copilului'], 'Pe nouă mai, o mie opt sute șaptezeci și șapte, România s-a declarat independentă.'),
  ];
}
