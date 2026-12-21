// Educație fizică, clasa a IV-a: Comunicare civilizată, emoții și medierea conflictelor în joc. Cum vorbim cu
// coechipierii, adversarii, arbitrul și spectatorii; emoțiile din întreceri și cum le numim; acceptăm deciziile
// arbitrului; ce este un conflict și cei patru pași ai rezolvării lui, mediatorul; criteriile obiective în aprecierea
// partenerilor și adversarilor. Programa: 4-educatie-fizica-comunicare-conflicte. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comunicare-conflicte', titlu: 'Vorbim frumos, rezolvăm conflictele', icon: '🕊️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-comunicare-conflicte'] };
export const CAPITOLE = ['Pornim', 'Vorbim civilizat', 'Emoțiile și arbitrul', 'Rezolvăm conflictele', 'Cine a jucat bine?', 'Regula'];

const CINE = rand([['co', '🤝', 'coechipierii'], ['adv', '🏃', 'adversarii'], ['arb', '🧑‍⚖️', 'arbitrul'], ['sp', '👏', 'spectatorii']], 150, { m: 75, cls: 'ingust' });
const EMOTII = rand([['bu', '😀', 'bucurie'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['de', '😞', 'dezamăgire']], 150, { m: 80 });
const PASI4 = coloanaCuv([['p1', '1. Ne oprim și ne calmăm'], ['p2', '2. Fiecare spune, pe rând, ce s-a întâmplat'], ['p3', '3. Căutăm împreună soluții'], ['p4', '4. Alegem soluția dreaptă și continuăm']], 80, { m: 21, bg: '#dcfce7' }, 70);
const CRITERII = [
  { k: 'da', w: 'Judecăm după fapte', box: true, bg: '#bbf7d0', m: 22, x: 165, y: 60 },
  ...coloanaCuv([['d1', '⏱️ timpul, scorul'], ['d2', '⚽ pasele reușite'], ['d3', '💪 efortul, progresul'], ['d4', '🤝 jocul corect']], 130, { m: 20, bg: '#dcfce7' }, 60, 165),
  { k: 'nu', w: 'NU după', box: true, bg: '#fecaca', m: 22, x: 460, y: 60 },
  ...coloanaCuv([['n1', '❌ prietenie'], ['n2', '❌ cum arată cineva'], ['n3', '❌ fată sau băiat']], 130, { m: 20, bg: '#fee2e2' }, 60, 460),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să-ți liniștești emoțiile și să-ți încurajezi colegii. Azi aflăm cum vorbim cu toți cei din jurul unui joc, ce facem când apare o ceartă și cum spunem corect cine a jucat bine.', s: { obiecte: CINE } },

  // Vorbim civilizat
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu coechipierii vorbim scurt, clar și pe nume: Dan, sunt liber! Bună pasă, Ana! Nu-i certăm când greșesc, ci îi încurajăm.', s: { obiecte: cu(CINE, 'co', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu adversarii suntem respectuoși: fără porecle și fără ironii. Dacă un adversar cade, îl ajutăm să se ridice. La final, le strângem mâna.', s: { obiecte: cu(CINE, 'adv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu arbitrul vorbește doar căpitanul, calm și politicos. Spectatorii încurajează fără jigniri. Iar jucătorii nu răspund dacă cineva din public strigă urât.', s: { obiecte: cu(CINE, ['arb', 'sp'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un adversar a căzut lângă tine. Ce faci?', var: ['îl ajut să se ridice', 'râd de el', 'mă prefac că nu l-am văzut'], corect: 'îl ajut să se ridice', bine: 'Corect! Adversarul nu e dușmanul tău, ci partenerul de întrecere.', rau: 'Fără adversari n-ar exista joc. Îl ajutăm să se ridice, apoi jocul continuă.' } },
  { c: 'B', q: { text: 'Care mesaj este potrivit pentru un coechipier?', var: ['Dan, sunt liber!', 'Ești cel mai slab!', 'Iar ai ratat!'], corect: 'Dan, sunt liber!', bine: 'Bravo! E scurt, clar și îl ajută pe Dan să știe unde să paseze.', rau: 'Vorbele urâte îl fac pe coleg să greșească și mai mult. Un mesaj bun e scurt, clar și pe nume.' } },

  // Emoțiile și arbitrul
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o întrecere simțim multe emoții: bucurie, teamă înainte de start, furie, dezamăgire. Toate sunt firești. Contează ce facem cu ele.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Când simți furia urcând, oprește-te, respiră lent și numește emoția în gând: Simt furie. Când o numești, o poți stăpâni mai ușor.', s: { obiecte: cu(EMOTII, 'fu', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arbitrul greșește și pierdem din cauza lui?' },
  { c: 'B', poza: 'arata', t: 'Și arbitrul poate greși, ca orice om. Dar decizia lui rămâne, iar jocul continuă. Arbitrul vede faza din locul lui și judecă la fel pentru ambele echipe. Fără decizii acceptate de toți, n-ar exista joc.', s: { obiecte: [{ k: 'arb', e: '🧑‍⚖️', m: 110, x: 312, y: 160, l: 'decizia arbitrului rămâne' }] } },
  { c: 'B', q: { text: 'Arbitrul a dat aut, dar tu crezi că mingea era în teren. Ce faci?', var: ['accept și joc mai departe', 'mă cert cu el', 'iau mingea și plec'], corect: 'accept și joc mai departe', bine: 'Corect! Accepți decizia și te gândești la faza următoare.', rau: 'Cearta oprește jocul, iar plecarea lasă echipa singură. Acceptăm decizia și jucăm mai departe.' } },

  // Rezolvăm conflictele
  { cap: 3, c: 'B', poza: 'arata', t: 'Un conflict este o neînțelegere: doi copii vor lucruri diferite sau văd altfel aceeași fază. A fost fault! Ba nu! Conflictele se întâmplă și se pot rezolva. Greșit este să le rezolvăm prin țipete sau jigniri.', s: { obiecte: [{ k: 'a', e: '😠', m: 90, x: 200, y: 160 }, { k: 'f', e: '⚡', m: 60, x: 312, y: 160 }, { k: 'b', e: '😤', m: 90, x: 424, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Un conflict se rezolvă în patru pași. Unu: ne oprim și ne calmăm. Doi: fiecare spune, pe rând, ce s-a întâmplat, iar celălalt ascultă. Trei: căutăm împreună soluții. Patru: alegem soluția dreaptă pentru amândoi și continuăm jocul.', s: { obiecte: PASI4 } },
  { c: 'B', poza: 'arata', t: 'Uneori ajută un mediator: căpitanul, un coleg care nu ține cu nimeni sau profesorul. Mediatorul nu caută vinovați. Îi ajută pe cei doi să se asculte și să găsească o soluție.', s: { obiecte: [{ k: 'a', e: '🙂', m: 80, x: 160, y: 170 }, { k: 'med', e: '🧑‍🏫', m: 90, x: 312, y: 150, l: 'mediatorul' }, { k: 'b', e: '🙂', m: 80, x: 464, y: 170 }] } },
  { c: 'B', q: { text: 'Care este primul pas când apare o ceartă în joc?', var: ['ne oprim și ne calmăm', 'strigăm mai tare', 'căutăm un vinovat'], corect: 'ne oprim și ne calmăm', bine: 'Bravo! Cu mintea calmă putem asculta și găsi o soluție.', rau: 'Strigătele și căutarea vinovaților fac cearta mai mare. Primul pas este să ne oprim și să ne calmăm.' }, s: { obiecte: cu(PASI4, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face un mediator bun?', var: ['îi ajută pe amândoi să se asculte', 'ține cu prietenul lui', 'strigă la amândoi'], corect: 'îi ajută pe amândoi să se asculte', bine: 'Corect! Mediatorul nu ține cu nimeni.', rau: 'Mediatorul nu ia partea nimănui și nu ceartă. Îi ajută pe amândoi să se asculte.' } },

  // Cine a jucat bine?
  { cap: 4, c: 'B', poza: 'arata', t: 'Când spunem cine a jucat bine, folosim criterii obiective, adică fapte pe care le poate vedea oricine: timpul la alergare, scorul, pasele reușite, efortul și jocul corect.', s: { obiecte: cu(CRITERII, ['da', 'd1', 'd2', 'd3', 'd4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu judecăm după prietenie, după cum arată cineva sau dacă e fată ori băiat. Iar dacă adversarii au jucat mai bine, o spunem cinstit: Au pasat mai bine decât noi.', s: { obiecte: cu(CRITERII, ['nu', 'n1', 'n2', 'n3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este un criteriu obiectiv ca să spui cine a jucat bine?', var: ['câte pase reușite a dat', 'e prietenul meu', 'are un tricou frumos'], corect: 'câte pase reușite a dat', bine: 'Corect! Pasele reușite sunt fapte pe care le poate număra oricine.', rau: 'Prietenia și tricoul nu spun nimic despre joc. Un criteriu obiectiv este o faptă, de exemplu pasele reușite.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci e în regulă să spun că echipa cealaltă a fost mai bună!' },
  { c: 'B', poza: 'bucuros', t: 'Da! Așa face un sportiv corect. Și afli ce ai de exersat data viitoare.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim, cum rezolvăm o ceartă și cum apreciem corect.', s: { obiecte: [], card: { titlu: '⭐ Comunicare și conflicte', randuri: ['Vorbesc scurt, clar, pe nume, fără jigniri', 'Cu arbitrul vorbește căpitanul; decizia lui rămâne', 'Numesc emoția: Simt furie. Apoi respir', 'Conflictul: stop, ascult, căutăm soluții, alegem', 'Judec după fapte, nu după prietenie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vorbim scurt, clar și fără jigniri. Acceptăm decizia arbitrului. Un conflict se rezolvă în patru pași: ne calmăm, ascultăm pe rând, căutăm soluții, alegem soluția dreaptă. Apreciem după fapte, nu după prietenie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cu arbitrul vorbește în numele echipei...', null, 'căpitanul', ['toată echipa', 'spectatorii'], 'Căpitanul vorbește cu arbitrul, calm și politicos.'),
    e('Un adversar a căzut. Eu...', null, 'îl ajut să se ridice', ['râd', 'strig la el']),
    e('Când simt furia urcând, mai întâi...', null, 'mă opresc și respir', ['strig', 'arunc mingea'], 'Ne oprim, respirăm lent și numim emoția: Simt furie.'),
    e('Decizia arbitrului, chiar dacă nu-mi place...', null, 'rămâne', ['se schimbă dacă strig', 'nu contează'], 'Și arbitrul poate greși, dar decizia lui rămâne, iar jocul continuă.'),
    e('Primul pas când apare o ceartă este...', null, 'ne oprim și ne calmăm', ['căutăm vinovatul', 'plecăm acasă']),
    e('Mediatorul unui conflict...', null, 'nu ține cu nimeni', ['ține cu prietenul lui', 'hotărăște pedepse'], 'Mediatorul îi ajută pe cei doi să se asculte și să găsească o soluție.'),
    e('Un criteriu obiectiv pentru a aprecia un jucător este...', null, 'numărul de pase reușite', ['prietenia', 'culoarea tricoului'], 'Criteriile obiective sunt fapte pe care le poate vedea oricine.'),
  ];
}
