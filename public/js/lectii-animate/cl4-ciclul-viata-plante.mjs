// Științe ale naturii, clasa a IV-a: Ciclul de viață al plantelor – sămânța (coaja, hrana de rezervă, plantuța mică),
// încolțirea și condițiile ei (apă, căldură, aer; lumina abia pentru plantulă), întâi rădăcinița, apoi tulpinița;
// plantula; planta matură și floarea (polenul dus de insecte); floarea → fructul cu semințe (păstaia de fasole,
// mărul); răspândirea semințelor (vânt, animale, apă, fructe care plesnesc, oameni); o mică investigație: fasolea pe
// vată, cu regulile de siguranță. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-plante', titlu: 'Ciclul de viață al plantelor: de la sămânță la sămânță', icon: '🌱', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-plante'] };
export const CAPITOLE = ['Pornim', 'Sămânța încolțește', 'Crește și înflorește', 'Fructul și semințele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

// ciclul ca un cerc, în sensul acelor de ceasornic, pornind de sus
const CICLU = [
  ob('c1', '🫘', 'sămânța', 312, 55, 56),
  et('c2', 'încolțirea', 515, 140, '#fef3c7', 22),
  ob('c3', '🌱', 'plantula', 450, 290, 60),
  ob('c4', '🌼', 'planta cu flori', 175, 290, 60),
  et('c5', 'fructul cu semințe', 110, 140, '#fecdd3', 22),
  { k: 'cs', w: '🔄', x: 312, y: 185, m: 54 },
];
const SAMANTA = [
  ob('b0', '🫘', '', 150, 170, 150),
  et('b1', 'coaja: o apără', 440, 90, '#e7d3b5', 22),
  et('b2', 'o plantă foarte mică', 440, 170, '#bbf7d0', 22),
  et('b3', 'hrană de rezervă', 440, 250, '#fef3c7', 22),
];
const CONDITII = [
  ...rand([['n1', '💧', 'apă'], ['n2', '🌡️', 'căldură'], ['n3', '💨', 'aer']], 110, { m: 70 }),
  et('n4', '☀️ lumina: abia pentru plantulă', 312, 290, '#f8fafc', 22),
];
const INCOLTIRE = [
  ob('i1', '🫘', 'se umflă', 75, 150, 60), sg('i2', 158, 150),
  et('i3', 'iese rădăcinița ⬇', 280, 150, '#fef3c7', 20), sg('i4', 392, 150),
  ob('i5', '🌱', 'iese tulpinița ⬆', 500, 150, 70),
];
const PAHAR = [
  ob('v1', '🥛', '', 150, 170, 150),
  et('v2', 'vată umedă, nu înecată', 440, 80, '#bfdbfe', 21),
  et('v3', 'boabe lângă perete', 440, 150, '#f8fafc', 21),
  et('v4', 'loc cald', 440, 220, '#fde68a', 21),
  et('v5', 'privim în fiecare zi', 440, 290, '#bbf7d0', 21),
];
const SIGURANTA = [ob('g1', '🚫', 'nu gustăm semințele', 190, 150, 100), ob('g2', '🧼', 'ne spălăm pe mâini', 434, 150, 100)];
const FLOARE = [ob('l1', '🌼', 'floarea', 200, 160, 120), ob('l2', '🐝', 'albina', 380, 100, 70), et('l3', 'polen: praf galben', 440, 260, '#fef3c7', 22)];
const FASOLE = [ob('o1', '🌼', 'floarea', 110, 150, 80), sg('o2', 205, 150), et('o3', 'păstaia = fructul', 320, 150, '#bbf7d0', 22), sg('o4', 435, 150), ob('o5', '🫘', 'boabele = semințele', 525, 150, 70)];
const MAR = [ob('m1', '🌸', 'floarea de măr', 110, 150, 80), sg('m2', 200, 150), ob('m3', '🍎', 'mărul = fructul', 300, 150, 90), sg('m4', 400, 150), et('m5', 'sâmburii = semințele', 522, 150, '#fef3c7', 20)];
const RASPANDIRE1 = rand([['r1', '🌬️', 'vântul: păpădia'], ['r2', '🐦', 'păsările: fructe'], ['r3', '🐕', 'scaiul în blană']], 150, { m: 80 });
const RASPANDIRE2 = rand([['r4', '🌊', 'apa le poartă'], ['r5', '💥', 'fructe care plesnesc'], ['r6', '🧑‍🌾', 'oamenii seamănă']], 150, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai văzut deja cum încolțește o boabă de fasole. Azi urmărim toată viața unei plante, de la sămânță până la semințele noi pe care le face ea. Drumul acesta se numește ciclul de viață.', s: { obiecte: [ob('p1', '🫘', 'sămânța', 170, 150, 100), sg('p2', 312, 150), ob('p3', '🫘', 'semințe noi', 454, 150, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numește ciclu? Nu se termină odată?' },
  { c: 'B', poza: 'arata', t: 'Se numește ciclu pentru că se reia mereu, ca un cerc. Planta face semințe, iar din fiecare sămânță poate crește o plantă nouă, care face și ea semințe. Etapele sunt: sămânța, încolțirea, plantula, planta cu flori și fructul cu semințe.', s: { obiecte: CICLU } },

  // Sămânța încolțește
  { cap: 1, c: 'B', poza: 'arata', t: 'Sămânța pare o pietricică, dar în ea stă o plantă foarte mică, gata să crească. Lângă ea, sămânța are hrană de rezervă, iar coaja tare le apără pe amândouă.', s: { obiecte: SAMANTA } },
  { c: 'B', poza: 'arata', t: 'Ca să încolțească, sămânța are nevoie de trei lucruri: apă, căldură și aer. Lumina nu îi trebuie încă: cele mai multe semințe încolțesc în întuneric, sub pământ.', s: { obiecte: CONDITII } },
  { c: 'B', q: { text: 'De ce nu încolțesc boabele de fasole din punga de pe raft?', var: ['nu au apă', 'nu au lumină', 'sunt prea mici'], corect: 'nu au apă', bine: 'Bravo! În pungă e destul de cald și au aer, dar boabele sunt uscate. Fără apă, sămânța așteaptă și nu încolțește.', rau: 'Căldură și aer au și în pungă. Le lipsește apa: boabele sunt uscate, iar fără apă sămânța nu încolțește.' }, s: { obiecte: CONDITII } },
  { c: 'B', poza: 'arata', t: 'Încolțirea începe când sămânța primește apă: se umflă, iar coaja crapă. Întâi iese o rădăcină mică și albă, rădăcinița, care crește în jos. Apoi iese tulpinița, care crește în sus.', s: { obiecte: INCOLTIRE } },
  { c: 'B', q: { text: 'Ce iese primul din sămânța care încolțește?', var: ['rădăcinița', 'floarea', 'frunzele'], corect: 'rădăcinița', bine: 'Corect! Rădăcinița iese prima și se prinde în pământ, ca să ia apă. Abia apoi crește tulpinița.', rau: 'Prima iese rădăcinița, care crește în jos și ia apă. Frunzele apar mai târziu, iar florile mult mai târziu.' }, s: { obiecte: INCOLTIRE } },
  { c: 'B', poza: 'arata', t: 'Poți vedea asta acasă, cu fasolea pe vată. Pui vată umedă într-un pahar transparent și câteva boabe de fasole lângă peretele paharului. Ții vata umedă, dar nu înecată, și paharul la cald. În câteva zile vezi rădăcinițele.', s: { obiecte: PAHAR } },
  { c: 'B', poza: 'arata', t: 'Și două reguli de siguranță. Semințele din experiment nu se gustă: fasolea crudă chiar face rău. Iar după ce lucrezi cu semințe și cu pământ, te speli bine pe mâini.', s: { obiecte: SIGURANTA } },

  // Crește și înflorește
  { cap: 2, c: 'B', poza: 'arata', t: 'După câteva zile, tulpinița iese din pământ și se îndreaptă. Apar primele frunze verzi. Această plantă tânără se numește plantulă. De acum are nevoie de lumină, ca să-și facă singură hrana în frunze.', s: { obiecte: [ob('t1', '🌱', 'plantula: plantă tânără', 312, 150, 140)] } },
  { c: 'B', q: { text: 'Cum se numește planta tânără, abia ieșită din sămânță?', var: ['plantulă', 'sămânță', 'fruct'], corect: 'plantulă', bine: 'Bravo! Plantula are rădăcină, o tulpină mică și primele frunze.', rau: 'Planta tânără, cu primele frunze, se numește plantulă.' } },
  { c: 'B', poza: 'arata', t: 'Plantula crește: rădăcina se lungește și se ramifică, tulpina se înalță și apar tot mai multe frunze. Când se face mare, devine o plantă matură, care poate face flori.', s: { obiecte: [ob('t1', '🌱', 'plantula', 170, 170, 80), sg('t2', 312, 170), ob('t3', '🌿', 'planta matură', 454, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Pe planta matură apar florile. În flori se află un praf fin, de obicei galben, numit polen. La multe plante, albinele și alte insecte duc polenul de la o floare la alta. Polenul ajută floarea să facă fructul.', s: { obiecte: FLOARE } },
  { c: 'B', q: { text: 'Ce duc albinele de la o floare la alta?', var: ['polen', 'semințe', 'frunze'], corect: 'polen', bine: 'Corect! Albina caută nectarul dulce din flori și, fără să știe, duce polenul la alte flori.', rau: 'Albinele duc polenul, praful fin din flori. Așa ajută florile să facă fructe.' }, s: { obiecte: FLOARE } },

  // Fructul și semințele
  { cap: 3, c: 'B', poza: 'arata', t: 'După ce primește polenul, floarea se ofilește și petalele cad. Din floare se formează fructul, iar în fruct se află semințele. La fasole, fructul este păstaia, iar boabele din ea sunt semințele.', s: { obiecte: FASOLE } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă la măr. Din floarea albă-rozalie se formează mărul, iar sâmburii din el sunt semințele. Ciclul se închide: din semințe pot crește plante noi.', s: { obiecte: MAR } },
  { c: 'B', q: { text: 'Din ce se formează fructul?', var: ['din floare', 'din rădăcină', 'din frunză'], corect: 'din floare', bine: 'Bravo! Fructul se formează din floare și ține semințele înăuntru.', rau: 'Fructul se formează din floare, după ce aceasta primește polenul.' }, s: { obiecte: MAR } },
  { c: 'B', poza: 'arata', t: 'Semințele trebuie să ajungă în locuri noi, unde au loc să crească. Vântul poartă semințele de păpădie, ca pe niște parașute mici. Păsările mănâncă fructe și lasă semințele departe, iar scaiul se agață de blana animalelor.', s: { obiecte: RASPANDIRE1 } },
  { c: 'B', poza: 'arata', t: 'Apa poartă semințele care plutesc, iar unele fructe plesnesc singure când se coc și aruncă semințele. Și oamenii răspândesc semințe când seamănă grădina sau câmpul.', s: { obiecte: RASPANDIRE2 } },
  { c: 'B', q: { text: 'Cum ajung semințele de păpădie departe?', var: ['le poartă vântul', 'le duc furnicile', 'le aruncă floarea'], corect: 'le poartă vântul', bine: 'Corect! Semințele de păpădie au perișori ca niște parașute, iar vântul le duce departe.', rau: 'Semințele de păpădie sunt ușoare și au parașute de perișori. Le poartă vântul.' }, s: { obiecte: RASPANDIRE1 } },
  { c: 'C', poza: 'bucuros', t: 'Deci când suflu într-o păpădie, o ajut să-și răspândească semințele!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte drumul plantei, de la sămânță la sămânță.', s: { obiecte: [], card: { titlu: '⭐ Ciclul de viață al plantei', randuri: ['Sămânța încolțește dacă are apă, căldură și aer.', 'Iese întâi rădăcinița, apoi tulpinița: apare plantula.', 'Planta crește, înflorește, iar insectele duc polenul.', 'Din floare se formează fructul, cu semințe.', 'Vântul, apa, animalele și oamenii răspândesc semințele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sămânța încolțește, apare plantula, planta crește și înflorește, iar din floare se formează fructul cu semințe.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('De ce are nevoie o sămânță ca să încolțească?', 'apă, căldură și aer', ['doar lumină', 'doar pământ'], 'Sămânța încolțește dacă are apă, căldură și aer. Lumina îi trebuie mai târziu.'),
    e('Care este ordinea corectă?', 'sămânță, plantulă, floare', ['floare, sămânță, plantulă', 'plantulă, sămânță, floare']),
    e('Ce este păstaia de fasole?', 'fructul', ['floarea', 'rădăcina'], 'Păstaia este fructul fasolei, iar boabele din ea sunt semințele.'),
    e('Cum se numește praful fin din flori?', 'polen', ['nectar', 'humus'], 'Polenul este praful fin, de obicei galben, din flori.'),
    e('Cum se răspândesc semințele de scai?', 'agățate de blană', ['plutind pe apă', 'purtate de vânt'], 'Scaiul are cârlige mici și se agață de blana animalelor.'),
    e('Ce facem după ce lucrăm cu semințe și pământ?', 'ne spălăm pe mâini', ['gustăm semințele', 'ne frecăm la ochi'], 'Semințele din experiment nu se gustă, iar mâinile se spală bine.'),
  ];
}
