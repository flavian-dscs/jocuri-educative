// Educație civică, clasa a IV-a: Respectul și lipsa de respect – valoarea morală a respectului (fiecare om are valoare;
// țin seama de sentimentele, părerea, lucrurile și munca lui); lipsa de respect în vorbe și în fapte; deosebirile nu fac
// pe nimeni mai puțin valoros; cum răspund calm când nu sunt respectat; respect pentru oameni de toate vârstele, pentru
// munca altora, pentru natură și bunurile tuturor. Întâmplare originală: „Colega nouă”. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respect', titlu: 'Respectul și lipsa de respect', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respect'] };
export const CAPITOLE = ['Pornim', 'Ce este respectul', 'Lipsa de respect', 'Respect pentru toți', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CLASA = [ob('amira', '👧', 'Amira, colega nouă', 160, 150, 100), ob('carte', '📖', 'citește cu voce tare', 330, 150, 70), ob('ras', '🤭', 'câțiva chicotesc', 490, 110, 60), ob('petru', '🧒', 'Petru așteaptă', 490, 260, 60)];
const DEF = [
  et('d1', 'Respectul: fiecare om are valoare.', 312, 60, '#bbf7d0', 24),
  et('d2', 'Țin seama de:', 312, 125, '#fde68a', 22),
  ...rand([['s', '💗', 'sentimentele lui'], ['p', '💬', 'părerea lui'], ['l', '🎒', 'lucrurile lui'], ['m', '🧹', 'munca lui']], 240, { m: 70 }),
];
const LIPSA = [
  et('tv', 'în VORBE', 160, 50, '#fecaca'), et('tf', 'în FAPTE', 464, 50, '#fecaca'),
  ...coloanaCuv([['v1', 'porecle'], ['v2', 'jigniri'], ['v3', 'batjocură']], 120, { m: 20, bg: '#fee2e2' }, 60, 160),
  ...coloanaCuv([['f1', 'stric lucrurile altuia'], ['f2', 'întrerup mereu'], ['f3', 'trec peste rând']], 120, { m: 20, bg: '#fee2e2' }, 60, 464),
];
const DEOSEBIRI = [
  ...rand([['o1', '🗣️', 'vorbește altfel'], ['o2', '👓', 'arată altfel'], ['o3', '🌍', 'vine din alt loc'], ['o4', '🦽', 'se mișcă altfel']], 130, { m: 70 }),
  et('dv', 'Deosebirile nu fac pe nimeni mai puțin valoros.', 312, 290, '#bbf7d0', 21),
];
const TOTI = rand([['bunic', '👴', 'bunicii'], ['mic', '👶', 'cei mai mici'], ['adult', '👩‍🏫', 'adulții care ne ajută'], ['colegi', '🧒', 'colegii']], 160, { m: 75 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre respect și despre lipsa de respect. Le privim ca pe o valoare morală, adică un lucru bun la care țin toți oamenii.', s: { obiecte: [ob('mana', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Ascultă o întâmplare. În clasa lui Petru a venit o colegă nouă, Amira. Familia ei s-a mutat din altă țară, iar ea încă învață limba română. La ora de lectură, a citit cu voce tare și a pronunțat greșit câteva cuvinte.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'Câțiva colegi au chicotit. Amira s-a înroșit și s-a oprit. Petru n-a râs. A așteptat liniștit, apoi i-a șoptit cuvântul greu, ca să poată continua.', s: { obiecte: [...CLASA.slice(0, 3), { ...CLASA[3], lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Poate cei care au chicotit nu voiau să fie răi. Dar Amira sigur s-a simțit prost.' },

  // Ce este respectul
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa este. Respectul înseamnă să recunoști că fiecare om are valoare și să te porți cu el ca atare. Ții seama de sentimentele lui, de părerea lui, de lucrurile lui și de munca lui.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Petru a arătat respect: n-a râs, a avut răbdare și a ajutat-o. Respectul nu e doar pentru cei mari, importanți sau la fel ca noi. Fiecare om îl merită.' },
  { c: 'B', q: { text: 'Ce înseamnă să respecți pe cineva?', var: ['să ții seama de el', 'să faci tot ce vrea el', 'să-i fii mereu prieten'], corect: 'să ții seama de el', bine: 'Corect! Ții seama de sentimentele, de părerea, de lucrurile și de munca lui.', rau: 'Respectul nu înseamnă să faci tot ce vrea altul și nici să-i fii prieten. Înseamnă să ții seama de el, pentru că are valoare.' } },

  // Lipsa de respect
  { cap: 2, c: 'B', poza: 'arata', t: 'Lipsa de respect înseamnă să te porți cu cineva ca și cum n-ar conta. Se aude în vorbe: porecle, jigniri, batjocură. Se vede în fapte: strici lucrurile altuia, întrerupi mereu, treci peste rând.', s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Uneori, lipsa de respect pornește de la o deosebire. Cineva vorbește altfel, arată altfel, vine din alt loc sau se mișcă într-un scaun cu rotile. Deosebirile nu fac pe nimeni mai puțin valoros.', s: { obiecte: DEOSEBIRI } },
  { c: 'B', q: { text: 'Un coleg poartă ochelari noi, iar cineva îi pune o poreclă. Ce este aceasta?', var: ['lipsă de respect', 'o glumă bună', 'o regulă a clasei'], corect: 'lipsă de respect', bine: 'Corect. Porecla îl rănește și îl face să pară mai puțin valoros. Asta este lipsă de respect.', rau: 'O glumă e bună doar dacă râde și cel despre care e. Porecla pentru ochelari îl rănește, deci este lipsă de respect.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva nu mă respectă pe mine? Să-i răspund la fel?' },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie. Îi spui calm și clar: Nu-mi place cum îmi vorbești. Te rog să te oprești. Dacă nu se oprește, ceri ajutorul unui adult. Când răspunzi cu jigniri, lipsa de respect doar crește.', s: { obiecte: [et('c1', 'Nu-mi place cum îmi vorbești.', 312, 110, '#bfdbfe', 24), et('c2', 'Te rog să te oprești.', 312, 180, '#bfdbfe', 24), ob('ad', '🧑‍🏫', 'altfel, cer ajutorul unui adult', 312, 280, 60)] } },

  // Respect pentru toți
  { cap: 3, c: 'B', poza: 'arata', t: 'Respectăm oamenii de toate vârstele. Bunicii au nevoie de mai multă răbdare. Cei mai mici au nevoie de blândețe. Adulții care ne ajută merită un salut și un mulțumesc.', s: { obiecte: TOTI } },
  { c: 'B', poza: 'arata', t: 'Respectăm și munca altora. Îngrijitoarea școlii tocmai a spălat holul. Dacă trecem în fugă cu pantofii plini de noroi, îi stricăm munca. Dacă așteptăm să se usuce, o respectăm.', s: { obiecte: [ob('hol', '🧹', 'holul proaspăt spălat', 200, 150, 100), ob('asteapta', '⏳', 'aștept să se usuce', 440, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Respectăm și natura, și bunurile tuturor: băncile din parc, cărțile bibliotecii, statuile din oraș. Ele sunt ale tuturor, deci și ale celor care vin după noi.', s: { obiecte: rand([['banca', '🪑', 'banca din parc'], ['carti', '📚', 'cărțile bibliotecii'], ['statuie', '🗿', 'statuia din oraș'], ['copac', '🌳', 'copacii']], 160, { m: 75 }) } },
  { c: 'B', q: { text: 'Pe o bancă nouă din parc, cineva vrea să scrijelească numele lui. Ce îi spui?', var: ['banca e a tuturor, n-o strica', 'scrie și numele meu', 'nu e treaba mea'], corect: 'banca e a tuturor, n-o strica', bine: 'Bravo! Bunurile comune sunt ale tuturor. Când le păstrăm întregi, îi respectăm pe toți cei care le folosesc.', rau: 'Banca este a tuturor. Dacă o stricăm, nu-i respectăm pe ceilalți care vor sta pe ea. Îi spui politicos să n-o strice.' } },
  { c: 'B', poza: 'bucuros', t: 'Și Amira? Peste o lună citea aproape fără greșeli. I-a mulțumit lui Petru, iar clasa a învățat de la ea câteva cuvinte în limba ei. Respectul i-a apropiat pe toți.', s: { obiecte: [ob('a', '👧', 'Amira', 220, 160, 100), ob('p', '🧒', 'Petru', 400, 160, 100), ob('inima', '💛', '', 312, 280, 60)] } },
  { c: 'B', q: { text: 'De ce merită Amira respect?', var: ['pentru că e un om, ca noi toți', 'doar dacă vorbește perfect', 'doar dacă e prietena noastră'], corect: 'pentru că e un om, ca noi toți', bine: 'Corect! Fiecare om are valoare, oricum ar vorbi și de oriunde ar veni.', rau: 'Respectul nu se primește doar dacă vorbești perfect sau ești prieten cu cineva. Îl merită fiecare om.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre respect.', s: { obiecte: [], card: { titlu: '⭐ Respectul', randuri: ['Fiecare om are valoare și merită respect.', 'Țin seama de sentimentele, părerea, lucrurile și munca altora.', 'Lipsa de respect: porecle, jigniri, batjocură, lucruri stricate.', 'Deosebirile nu fac pe nimeni mai puțin valoros.', 'Respect oamenii, munca lor, natura și bunurile tuturor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Respectul înseamnă să ții seama de celălalt, pentru că fiecare om are valoare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Respectul înseamnă să recunoști că fiecare om...', null, 'are valoare', ['e mai bun decât tine', 'îți datorează ceva']),
    e('Care faptă arată lipsă de respect?', null, 'să râzi de accentul cuiva', ['să aștepți să termine de vorbit', 'să spui mulțumesc'], 'Râsul de felul în care vorbește cineva îl rănește.'),
    e('Care faptă arată respect pentru munca altora?', null, 'aștept să se usuce holul', ['calc pe holul ud', 'arunc hârtii pe jos'], 'Când păstrăm curat ce au curățat alții, le respectăm munca.'),
    e('Cineva îți vorbește urât. Ce faci întâi?', null, 'îi spun calm să se oprească', ['îl jignesc și eu', 'îl împing'], 'Răspunzi calm și clar. Dacă nu se oprește, ceri ajutorul unui adult.'),
    e('Un coleg nou vine din altă țară. El merită respect...', null, 'la fel ca toți', ['doar după ce învață limba', 'mai puțin decât ceilalți'], 'Deosebirile nu fac pe nimeni mai puțin valoros.'),
    e('Banca din parc este:', null, 'a tuturor', ['a nimănui', 'doar a celui care o găsește liberă'], 'Bunurile comune sunt ale tuturor. Le păstrăm întregi.'),
  ];
}
