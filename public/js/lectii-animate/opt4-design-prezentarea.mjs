// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Reflectează și Comunică: prezentăm proiectul. Cum l-am putea extinde?
// Prezentarea proiectului (povestea în pași: problema, ce am aflat, ideea, ce am făcut, rezultatul); reflecția
// (ce a mers bine, ce a fost greu, ce am face altfel, ce am învățat); „Cum am putea extinde proiectul?”;
// comunicarea rezultatelor (revista școlii, site-ul școlii, blogul clasei), cu reguli de siguranță online. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-prezentarea', titlu: 'Reflectează și Comunică: prezentăm proiectul. Cum l-am putea extinde?', icon: '📣', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-prezentarea-si-extinderea'] };
export const CAPITOLE = ['Pornim', 'Reflectăm', 'Prezentăm', 'Extindem', 'Comunicăm în siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const REFLECTIE = [
  et('r1', '👍 Ce a mers bine?', 170, 100, '#bbf7d0', 24), et('r2', '🧗 Ce a fost greu?', 454, 100, '#fecdd3', 24),
  et('r3', '🔧 Ce am face altfel?', 170, 220, '#fde68a', 24), et('r4', '🎓 Ce am învățat?', 454, 220, '#bfdbfe', 24),
];
const POVESTE = coloanaCuv([['p1', '1. Problema: gunoaie în colț'], ['p2', '2. Ce am aflat: niciun coș aproape'], ['p3', '3. Ideea: coșuri pictate și afișe'], ['p4', '4. Ce am făcut: cerere, pictat, patrulă'], ['p5', '5. Rezultatul: colț curat']], 50, { m: 22, bg: '#ffffff' }, 64);
const EXTINDE = rand([['e1', '🏫', 'în alte clase'], ['e2', '🏞️', 'în parc'], ['e3', '🏘️', 'alte școli'], ['e4', '🔁', 'în fiecare an']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Proiectul e gata: colțul curții e curat, cu coșuri pictate și flori. Mai avem însă doi pași: Reflectează și Comunică.', s: { obiecte: rand([['ref', '🤔', 'Reflectează'], ['com', '📣', 'Comunică']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar am terminat! De ce să mai vorbim despre el?' },
  { c: 'B', poza: 'arata', t: 'Pentru că din fiecare proiect învățăm ceva. Și pentru că povestea voastră îi poate inspira pe alții să facă la fel.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A reflecta înseamnă să te oprești și să te gândești cu atenție la ce ai făcut. Ne punem patru întrebări.', s: { obiecte: REFLECTIE } },
  { c: 'B', poza: 'arata', t: 'Ce a mers bine? Coșurile sunt folosite, iar colegii respectă colțul. Ce a fost greu? Să ne înțelegem cine pictează. Ce am face altfel? Am stabili rolurile mai devreme.', s: { obiecte: cu(REFLECTIE, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce am învățat? Că o propunere politicoasă poate schimba lucrurile. Că lucrăm mai bine în echipă. Și că și copiii pot face o schimbare reală.', s: { obiecte: cu(REFLECTIE, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebare ne punem când reflectăm?', var: ['Cine a greșit cel mai mult?', 'Ce am face altfel data viitoare?', 'Când se termină anul școlar?'], corect: 'Ce am face altfel data viitoare?', bine: 'Corect! Reflecția ne ajută să facem și mai bine data viitoare.', rau: 'Când reflectăm nu căutăm vinovați. Ne întrebăm ce a mers bine, ce a fost greu și ce am face altfel.' }, s: { obiecte: REFLECTIE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pregătim prezentarea. O spunem ca pe o poveste, în cinci pași: problema, ce am aflat, ideea, ce am făcut și rezultatul.', s: { obiecte: POVESTE } },
  { c: 'B', poza: 'arata', t: 'Ne ajută fotografiile de dinainte și de după, făcute de doamna învățătoare. Pe un afiș, așezăm imaginile: înainte, în timpul lucrului și după.', s: { obiecte: rand([['f1', '🗑️', 'înainte'], ['f2', '🎨', 'în timpul lucrului'], ['f3', '🌼', 'după']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Când prezentăm, vorbim rar și tare, ne uităm la public și fiecare membru al echipei spune o parte. La final, întrebăm: Aveți întrebări?', s: { obiecte: coloanaCuv([['v1', '🗣️ vorbim rar și tare'], ['v2', '👀 ne uităm la public'], ['v3', '🤝 fiecare spune o parte'], ['v4', '❓ Aveți întrebări?']], 70, { m: 26, bg: '#bfdbfe' }, 72) } },
  { c: 'B', q: { text: 'Cum prezentăm proiectul?', var: ['citim repede de pe foaie, cu spatele la public', 'ca pe o poveste, rar și tare, privind publicul', 'vorbește doar un copil, ceilalți pleacă'], corect: 'ca pe o poveste, rar și tare, privind publicul', bine: 'Bravo! Așa publicul înțelege și ține minte.', rau: 'O prezentare bună e ca o poveste: vorbim rar și tare, ne uităm la public și fiecare spune o parte.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Colțul nostru e curat. Dar parcul de lângă școală are aceeași problemă!' },
  { c: 'B', poza: 'bucuros', t: 'Te-ai gândit exact la întrebarea potrivită: Cum am putea extinde proiectul? A extinde înseamnă a duce o idee bună mai departe, la mai mulți oameni sau în mai multe locuri.', s: { obiecte: [et('ext', 'Cum am putea extinde proiectul?', 312, 150, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul se poate extinde în alte clase, în parcul de lângă școală, în alte școli din localitate sau poate fi repetat în fiecare an, cu clasele care vin după noi.', s: { obiecte: EXTINDE } },
  { c: 'B', q: { text: 'Ce înseamnă să extinzi un proiect?', var: ['să-l duci mai departe, la mai mulți oameni sau locuri', 'să-l oprești', 'să-l faci mai scurt'], corect: 'să-l duci mai departe, la mai mulți oameni sau locuri', bine: 'Perfect! O idee bună poate crește mult.', rau: 'A extinde nu înseamnă a opri. Înseamnă a duce ideea mai departe.' }, s: { obiecte: EXTINDE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să afle cât mai mulți oameni, comunicăm rezultatele: un articol în revista școlii, o postare pe site-ul școlii sau pe blogul clasei, o prezentare la ședința cu părinții.', s: { obiecte: rand([['m1', '📰', 'revista școlii'], ['m2', '🌐', 'site-ul școlii'], ['m3', '💻', 'blogul clasei'], ['m4', '👨‍👩‍👧', 'ședința cu părinții']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pe internet avem grijă! Postările le face doamna învățătoare sau un alt adult. Nu publicăm adrese sau numere de telefon. Fotografiile cu copii apar doar dacă părinții sunt de acord.', s: { obiecte: coloanaCuv([['s1', '🧑‍🏫 postează un adult'], ['s2', '🔒 fără adrese și telefoane'], ['s3', '📷 poze doar cu acordul părinților']], 90, { m: 26, bg: '#bbf7d0' }, 90) } },
  { c: 'B', q: { text: 'Vrei să publici pe blogul clasei o fotografie cu colegii. Ce faci întâi?', var: ['o public imediat', 'cer ajutorul doamnei învățătoare, ca să aibă acordul părinților', 'scriu sub ea adresa fiecăruia'], corect: 'cer ajutorul doamnei învățătoare, ca să aibă acordul părinților', bine: 'Corect! Pe internet, fotografiile cu copii apar doar cu acordul părinților.', rau: 'Nu publicăm singuri fotografii cu alți copii și nici adrese. Un adult se ocupă, cu acordul părinților.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: pregătiți un afiș al proiectului vostru, real sau imaginat, cu trei desene: înainte, în timpul lucrului și după. Prezentați-l clasei în două minute.', s: { obiecte: [et('a1', 'ÎNAINTE', 130, 150, '#fecdd3', 24), et('a2', 'ÎN TIMPUL LUCRULUI', 312, 150, '#fde68a', 22), et('a3', 'DUPĂ', 494, 150, '#bbf7d0', 24), et('a4', '⏱️ 2 minute', 312, 270, '#bfdbfe', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Noi o să invităm și clasa a treia la prezentare. Poate anul viitor duc ei proiectul mai departe!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: reflectăm ca să creștem, comunicăm ca să-i inspirăm pe alții!', s: { obiecte: [], card: { titlu: '⭐ Reflectează și Comunică', randuri: ['Reflectăm: ce a mers, ce a fost greu, ce facem altfel, ce am învățat', 'Prezentăm ca o poveste; ne întrebăm cum putem extinde proiectul', 'Comunicăm rezultatele în siguranță, cu ajutorul unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Reflectăm, prezentăm ca o poveste, extindem și comunicăm în siguranță.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('A reflecta înseamnă...', 'a te gândi cu atenție la ce ai făcut', ['a uita repede', 'a începe alt proiect imediat']),
    e('Care este o întrebare de reflecție?', 'Ce am învățat?', ['Cine e de vină?', 'Cât e ceasul?']),
    e('Prezentarea proiectului o spunem ca pe...', 'o poveste', ['o ceartă', 'o listă de cumpărături']),
    e('Cu ce începe povestea proiectului?', 'cu problema', ['cu rezultatul', 'cu mulțumirile'], 'Problema, ce am aflat, ideea, ce am făcut, rezultatul.'),
    e('A extinde un proiect înseamnă...', 'a-l duce mai departe', ['a-l opri', 'a-l ascunde']),
    e('Unde putem comunica rezultatele?', 'în revista școlii', ['nicăieri', 'doar în caietul meu']),
    e('Cine face postările pe site-ul școlii?', 'un adult, de exemplu doamna învățătoare', ['oricine, fără să întrebe', 'un necunoscut'], 'Pe internet, un adult se ocupă de postări.'),
    e('Ce nu publicăm pe internet?', 'adrese și numere de telefon', ['desene cu flori', 'numele proiectului'], 'Datele personale rămân secrete.'),
    e('Când vorbim în fața clasei...', 'vorbim rar și tare', ['vorbim în șoaptă', 'ne întoarcem cu spatele']),
  ];
}
