// Educație pentru sănătate (opțional), clasa I: Eu și familia mea – roluri în familie; fete și băieți. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-familia', titlu: 'Eu și familia mea: roluri în familie; fete și băieți', icon: '👨‍👩‍👧‍👦', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-familia'] };
export const CAPITOLE = ['Pornim', 'Familia mea', 'Roluri în familie', 'Fete și băieți', 'Regula'];

const FAMILII = rand([['mare', '👨‍👩‍👧‍👦', 'familie mare'], ['mica', '👩‍👦', 'un părinte și un copil'], ['bunici', '👵🧒', 'bunica și nepotul']], 160, { m: 90 });
const TREBURI = rand([['jucarii', '🧸', 'strâng jucăriile'], ['pat', '🛏️', 'îmi fac patul'], ['masa', '🍽️', 'pun masa'], ['flori', '🪴', 'ud florile']], 160, { m: 80 });
const JOCURI = rand([['fotbal', '⚽', 'fotbal'], ['dans', '💃', 'dans'], ['cuburi', '🧱', 'construcții'], ['gatit', '🍳', 'gătit']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre familie și despre cum ne ajutăm unii pe alții.', s: { obiecte: [{ k: 'familie', e: '🏡', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Familia mea e mare: mama, tata, sora mea și bunica!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia este formată din oamenii apropiați care ne iubesc și au grijă de noi. Fiecare familie este altfel.', s: { obiecte: [{ k: 'inima', e: '❤️', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Unele familii sunt mari, cu frați, bunici și verișori. Altele sunt mici: un părinte și un copil. Unii copii cresc alături de bunici.', s: { obiecte: FAMILII } },
  { c: 'B', poza: 'arata', t: 'Toate sunt familii adevărate. Ce contează este grija și dragostea dintre oamenii din familie.', s: { obiecte: FAMILII.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', q: { text: 'Ce face ca o familie să fie familie?', var: ['grija și dragostea', 'casa cea mai mare', 'numărul de jucării'], corect: 'grija și dragostea', bine: 'Frumos spus! Grija și dragostea fac o familie.', rau: 'O familie nu se măsoară după casă sau jucării. O fac grija și dragostea dintre oameni.' }, s: { obiecte: FAMILII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o familie, fiecare are un rol. Părinții sau bunicii au grijă de copii: îi hrănesc, îi îngrijesc când sunt bolnavi și îi ajută să învețe.', s: { obiecte: rand([['hrana', '🥣', 'hrănesc'], ['grija', '🤒', 'îngrijesc'], ['carte', '📖', 'ajută la învățat']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Treburile casei le facem împreună: gătitul, curățenia, cumpărăturile, spălatul vaselor. Așa nu obosește doar unul.', s: { obiecte: rand([['gatit', '🍲'], ['curatenie', '🧹'], ['cumparaturi', '🛒'], ['vase', '🍽️']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce pot face eu, un copil de clasa întâi?' },
  { c: 'B', poza: 'arata', t: 'Multe lucruri! Îți strângi jucăriile, îți faci patul, pui masa sau uzi florile. Și asculți sfaturile celor mari.', s: { obiecte: TREBURI } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva important: în familie ne vorbim frumos, spunem „te rog” și „mulțumesc” și ne ajutăm când cineva e obosit sau supărat.', s: { obiecte: [{ k: 'vorbe', w: '„Te rog” · „Mulțumesc”', box: true, bg: '#fff3e0', c: '#333', x: 312, y: 160, m: 32 }] } },
  { c: 'B', q: { text: 'Ce poate face un copil de clasa întâi pentru familia lui?', var: ['își strânge jucăriile și pune masa', 'nimic, e prea mic', 'doar se uită la televizor'], corect: 'își strânge jucăriile și pune masa', bine: 'Bravo! Și ajutorul tău contează în familie.', rau: 'Și un copil mic poate ajuta: își strânge jucăriile, pune masa, își face patul.' }, s: { obiecte: TREBURI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În familie și la școală sunt fete și băieți. Avem nume diferite și uneori ne plac lucruri diferite. Dar suntem la fel de importanți.', s: { obiecte: [{ k: 'fata', e: '👧', x: 200, y: 160, m: 120 }, { k: 'egal', w: '=', x: 312, y: 160, m: 70, c: '#fef9c3' }, { k: 'baiat', e: '👦', x: 424, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și fetele, și băieții pot juca fotbal, pot dansa, pot face construcții sau pot găti. Nu există jocuri doar pentru fete sau doar pentru băieți.', s: { obiecte: JOCURI } },
  { c: 'B', poza: 'arata', t: 'Și treburile casei le pot face toți. Și fetele, și băieții pot spăla vasele sau pot repara ceva, împreună cu un adult.', s: { obiecte: rand([['vase', '🍽️', 'spălat vase'], ['reparat', '🔧', 'reparat']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Un coleg zice că băieții nu au voie să se joace cu păpuși. E adevărat?' },
  { c: 'B', poza: 'arata', t: 'Nu este adevărat. Fiecare copil se poate juca cu ce îi place. Fetele și băieții pot fi prieteni buni și se respectă unii pe alții.', s: { obiecte: rand([['papusa', '🪆'], ['masina', '🚗'], ['minge', '⚽']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Cine poate juca fotbal?', var: ['și fetele, și băieții', 'doar băieții', 'doar fetele'], corect: 'și fetele, și băieții', bine: 'Corect! Fotbalul e pentru toți copiii.', rau: 'Nu există jocuri doar pentru fete sau doar pentru băieți. Toți pot juca fotbal.' }, s: { obiecte: JOCURI } },
  { c: 'B', q: { text: 'O colegă vrea să se joace cu băieții. Ce faceți?', var: ['o primim în joc', 'îi spunem că nu are voie', 'râdem de ea'], corect: 'o primim în joc', bine: 'Minunat! Împreună e mai frumos.', rau: 'Fetele și băieții se pot juca împreună. O primim în joc cu drag.' }, s: { obiecte: [{ k: 'fata', e: '👧', x: 200, y: 160, m: 110 }, { k: 'minge', e: '⚽', x: 312, y: 220, m: 60 }, { k: 'baiat', e: '👦', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează-ți familia. Lângă fiecare om, desenează un lucru cu care ajută acasă. Apoi alege o treabă pe care s-o faci tu toată săptămâna.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 230, y: 160, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg să pun masa în fiecare seară!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula familiei!', s: { obiecte: [], card: { titlu: '⭐ Eu și familia mea', randuri: ['Familia înseamnă grijă și dragoste', 'Acasă ne ajutăm toți', 'Fetele și băieții sunt la fel de importanți', 'Ne respectăm și ne jucăm împreună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Familia înseamnă grijă și dragoste. Acasă ne ajutăm toți. Fetele și băieții sunt la fel de importanți.' });
  return [
    e('Ce face o familie să fie familie?', 'grija și dragostea', ['o casă mare', 'multe jucării']),
    e('Cine face treburile casei?', 'toți, împreună', ['doar mama', 'nimeni']),
    e('🧸 Un copil poate ajuta acasă dacă...', 'își strânge jucăriile', ['le aruncă pe jos', 'nu face nimic']),
    e('⚽ Fotbalul este pentru...', 'fete și băieți', ['doar băieți', 'doar adulți']),
    e('🍳 Cine poate învăța să gătească?', 'și fetele, și băieții', ['doar fetele', 'doar băieții']),
    e('În familie ne spunem...', '„te rog” și „mulțumesc”', ['vorbe urâte', 'nimic']),
    e('👩‍👦 Un părinte și un copil formează...', 'o familie adevărată', ['nu sunt familie', 'o echipă de fotbal']),
    e('Fetele și băieții...', 'se respectă și se pot juca împreună', ['nu se joacă împreună', 'nu pot fi prieteni']),
  ];
}
