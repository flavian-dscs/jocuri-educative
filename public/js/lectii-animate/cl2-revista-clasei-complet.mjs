// Comunicare în limba română, clasa a II-a (varianta Completă): cartea, ziarul sau revista clasei, pe larg – prin ce
// se deosebește revista de o carte (multe texte scurte, mai mulți autori, apare în numere); cartea clasei, ziarul de
// perete, revista; părțile revistei: coperta (nume, număr, lună, desen), cuprinsul, rubricile, interviul; redacția și
// rolurile (autori, ilustratori, corectori, cei care așază paginile), numele autorului sub text; scriem o știre (ce,
// cine, unde, când) cu titlu; capcane: datele personale și pozele, textul copiat, corectura și părerea spusă politicos.
// Varianta De bază: cl2-revista-clasei. Texte originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-revista-clasei-complet', baza: 'cl2-revista-clasei', titlu: 'Revista clasei', icon: '📰', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-revista-clasei'] };
export const CAPITOLE = ['Pornim', 'Părțile revistei', 'Redacția', 'Scriem o știre', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', ALBASTRU = '#e0f2fe', VERDE = '#bbf7d0', ROSU = '#fecaca';
// coperta revistei: desenul, numele, numărul și luna, clasa
const coperta = (lumina = []) => [
  { k: 'cop', e: '🔔', x: 312, y: 120, m: 120, lumina: lumina.includes('cop') },
  { k: 'nume', w: 'Clopoțelul', box: true, bg: GALBEN, m: 40, x: 312, y: 250, lumina: lumina.includes('nume') },
  { k: 'nr', w: 'Numărul 1 · decembrie', box: true, bg: ALBASTRU, m: 20, x: 200, y: 340, lumina: lumina.includes('nr') },
  { k: 'cls', w: 'Clasa a II-a B', box: true, bg: ALBASTRU, m: 20, x: 450, y: 340 },
];
// cuprinsul: rubricile, fiecare cu pagina ei
const RUBRICI = [['r0', 'Știri din clasă ........ pag. 2'], ['r1', 'Colțul poeziei ........ pag. 3'], ['r2', 'Interviul lunii ........ pag. 4'], ['r3', 'Ghicitori și jocuri ........ pag. 5'], ['r4', 'Galeria de desene ........ pag. 6']];
const cuprins = (lumina = []) => [
  { k: 'cup', w: 'CUPRINS', box: true, bg: GALBEN, m: 26, x: 312, y: 45 },
  ...coloanaCuv(RUBRICI, 110, { m: 22, bg: ALBASTRU }, 62).map((o, i) => ({ ...o, lumina: lumina.includes(i) })),
];
// redacția: rolurile
const roluri = (lumina = []) => rand([['e1', '✍️', 'autorii'], ['e2', '🎨', 'ilustratorii'], ['e3', '🔍', 'corectorii'], ['e4', '🧩', 'așază paginile']], 170, { m: 80 }).map((o, i) => ({ ...o, lumina: lumina.includes(i) }));
// știrea lui Matei
const STIRE = [
  { k: 'st', w: 'Brăduți noi la școală', box: true, bg: GALBEN, m: 26, x: 312, y: 45 },
  ...coloanaCuv([
    ['s0', 'Vineri, clasa noastră a plantat trei brăduți.'],
    ['s1', 'I-am plantat în curtea școlii, lângă poartă.'],
    ['s2', 'Ne-a ajutat domnul Vasile, îngrijitorul școlii.'],
    ['s3', 'Acum îi udăm pe rând, în fiecare săptămână.'],
  ], 115, { m: 19, bg: '#fef9c3' }, 60),
  { k: 'aut', w: 'de Matei', m: 20, x: 520, y: 360 },
];
const stire = (lumina = []) => STIRE.map((o) => ({ ...o, lumina: lumina.includes(o.k) }));
const S1 = 'Ieri, în clasa noastră, a fost un concurs de desen.';
const S2 = 'Au desenat toți copiii, pe tema Iarna.';
const S3 = 'Desenele sunt în Galeria de desene.';

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi pregătim pe larg revista clasei: ce părți are, cine lucrează la ea și cum scriem o știre adevărată.', s: { obiecte: coperta() } },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Dar prin ce se deosebește o revistă de o carte?' },
  { c: 'B', poza: 'arata', t: 'O carte spune de obicei o singură poveste. Revista are multe texte scurte, de la mai mulți autori, și apare din când în când, de exemplu o dată pe lună. Fiecare apariție se numește număr.', s: { obiecte: rand([['cart', '📕', 'cartea'], ['rev', '📰', 'revista']], 170, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Clasa poate face trei lucruri asemănătoare. Cartea clasei, în care fiecare copil scrie o pagină despre aceeași temă. Ziarul de perete, cu foi lipite pe un panou. Și revista, cu pagini și copertă.', s: { obiecte: rand([['f1', '📚', 'cartea clasei'], ['f2', '📋', 'ziarul de perete'], ['f3', '📰', 'revista clasei']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Unde lipim ziarul de perete?', rostit: null, var: ['pe un panou', 'în ghiozdan', 'în caiet'], corect: 'pe un panou', bine: 'Bravo! Ziarul de perete stă la vedere, pe un panou, și îl citesc toți.', rau: 'Ziarul de perete îl lipim pe un panou, pe perete, ca să-l citească toți.' } },

  // Părțile revistei
  { cap: 1, c: 'B', poza: 'arata', t: 'Revista noastră se numește Clopoțelul. Pe copertă stau numele revistei, numărul și luna, clasa și un desen. Numele îl alegem împreună, prin vot.', s: { obiecte: coperta(['nume', 'nr']) } },
  { c: 'B', poza: 'arata', t: 'În interior, revista are rubrici. O rubrică este o parte a revistei despre un singur lucru și are un titlu al ei. Uite-le în cuprins.', s: { obiecte: cuprins() } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul stă la începutul sau la sfârșitul revistei. El arată fiecare rubrică și pagina la care o găsești. Punctele îți duc privirea de la nume până la pagină.', s: { obiecte: cuprins([0, 1, 2, 3, 4]) } },
  { c: 'B', q: { text: 'La ce pagină găsești rubrica Ghicitori și jocuri?', rostit: null, var: ['la pagina cinci', 'la pagina doi', 'la pagina șase'], corect: 'la pagina cinci', bine: 'Corect! Urmărești punctele până la capătul rândului: pagina cinci.', rau: 'Găsește rândul Ghicitori și jocuri în cuprins și mergi pe puncte până la capăt: pagina cinci.' }, s: { obiecte: cuprins([3]) } },
  { c: 'B', poza: 'arata', t: 'La rubrica Interviul lunii punem un interviu. Un interviu înseamnă că punem întrebări cuiva și scriem răspunsurile lui. Luna aceasta, am stat de vorbă cu doamna bibliotecară.', s: { obiecte: cuprins([2]) } },
  { c: 'B', q: { text: 'Un coleg a scris o poezie despre iarnă. La ce rubrică o punem?', rostit: null, var: ['Colțul poeziei', 'Știri din clasă', 'Galeria de desene'], corect: 'Colțul poeziei', bine: 'Bravo! Poeziile colegilor merg la Colțul poeziei.', rau: 'O poezie o punem la rubrica pentru poezii: Colțul poeziei.' }, s: { obiecte: cuprins([1]) } },

  // Redacția
  { cap: 2, c: 'B', poza: 'arata', t: 'Echipa care face revista se numește redacția. În redacția noastră sunt toți copiii, împărțiți pe roluri. Doamna învățătoare ne ajută cu sfaturi.', s: { obiecte: roluri() } },
  { c: 'B', poza: 'arata', t: 'Autorii scriu textele. Ilustratorii fac desenele. Corectorii recitesc și caută greșeli. Alții așază textele și desenele pe pagini și fac cuprinsul.', s: { obiecte: roluri([0, 1, 2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Sub fiecare text scriem numele autorului. Așa știm cine l-a scris și îi putem mulțumi. Iar dacă punem o poezie dintr-o carte, scriem numele poetului, nu pe al nostru.', s: { obiecte: roluri([0]) } },
  { c: 'B', q: { text: 'Ce face un corector?', rostit: null, var: ['caută greșeli', 'face desene', 'vinde revista'], corect: 'caută greșeli', bine: 'Corect! Corectorul recitește textele și repară greșelile.', rau: 'Desenele le fac ilustratorii. Corectorul recitește și caută greșeli.' }, s: { obiecte: roluri([2]) } },
  { c: 'C', poza: 'gandeste', t: 'Eu aș vrea să fac desenele. Dar nu desenez perfect.' },
  { c: 'B', poza: 'bucuros', t: 'Nu trebuie să fie perfect! Contează să desenezi cu grijă ce se potrivește cu textul. Și ne putem schimba rolurile la fiecare număr al revistei.', s: { obiecte: roluri([1]) } },

  // Scriem o știre
  { cap: 3, c: 'B', poza: 'arata', t: 'Rubrica Știri din clasă are știri. O știre spune pe scurt ceva adevărat, care s-a întâmplat de curând. Ea răspunde la patru întrebări: Ce? Cine? Unde? Când?', s: { obiecte: coloanaCuv([['w0', 'Ce s-a întâmplat?'], ['w1', 'Cine a participat?'], ['w2', 'Unde?'], ['w3', 'Când?']], 90, { m: 26, bg: ALBASTRU }, 72) } },
  { c: 'B', poza: 'arata', t: 'Iată știrea scrisă de Matei. Vineri, clasa noastră a plantat trei brăduți. I-am plantat în curtea școlii, lângă poartă. Ne-a ajutat domnul Vasile, îngrijitorul școlii.', s: { obiecte: stire(['s0', 's1', 's2']) } },
  { c: 'B', q: { text: 'Când au plantat copiii brăduții?', rostit: null, var: ['vineri', 'duminică', 'luni'], corect: 'vineri', bine: 'Bravo! Știrea spune chiar de la început: vineri.', rau: 'Primul rând al știrii spune: Vineri, clasa noastră a plantat trei brăduți.' }, s: { obiecte: stire(['s0']) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să scriu și eu o știre? Ieri am avut concurs de desen în clasă!' },
  { c: 'B', poza: 'arata', t: 'Sigur! Începe cu ce s-a întâmplat, unde și când: Ieri, în clasa noastră, a fost un concurs de desen.', s: { obiecte: [], creta: [S1], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Apoi spunem cine a participat și unde vedem desenele: Au desenat toți copiii, pe tema Iarna. Desenele sunt în Galeria de desene.', s: { creta: [S1, S2, S3] } },
  { c: 'B', q: { text: 'Ce titlu se potrivește acestei știri?', rostit: null, var: ['Concurs de desen', 'Ziua mea', 'Ghicitori'], corect: 'Concurs de desen', bine: 'Perfect! Titlul spune pe scurt despre ce este știrea.', rau: 'Știrea vorbește despre concursul de desen. Titlul potrivit: Concurs de desen.' } },
  { c: 'B', poza: 'bucuros', t: 'Scriem titlul sus și numele autorului jos. Știrea e gata pentru revistă!', s: { creta: ['!Concurs de desen', S1, S2, S3, 'de: numele tău'], cretaY: 30 } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: datele personale. În revistă nu scriem adresa, telefonul sau alte lucruri private despre cineva. Nici poze cu colegii nu punem, dacă ei și părinții lor nu sunt de acord.', s: { obiecte: rand([['adr', '🏠', 'adresa'], ['tel', '📞', 'telefonul'], ['foto', '📷', 'poze fără acord']], 170, { m: 90 }).map((o) => ({ ...o, tai: true })), creta: [] } },
  { c: 'B', q: { text: 'Ce putem scrie în știrea despre concurs?', rostit: null, var: ['tema concursului', 'adresa unui coleg', 'telefonul doamnei'], corect: 'tema concursului', bine: 'Bravo! Tema concursului e o informație bună. Adresele și telefoanele rămân private.', rau: 'Adresa și telefonul sunt date private. Scriem tema concursului: Iarna.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: textul copiat. În revistă punem texte scrise de noi. Dacă folosim totuși o poezie sau o ghicitoare din altă carte, scriem cine este autorul ei.', s: { obiecte: [{ k: 'cp1', e: '✍️', x: 200, y: 170, m: 100, l: 'scris de noi' }, { k: 'cp2', e: '📖', x: 430, y: 170, m: 100, l: 'din altă carte: scriem autorul' }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: revista fără corectură. Recitim fiecare text de două ori. O dată căutăm greșelile de scriere, a doua oară verificăm dacă se înțelege.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 170, m: 140 }] } },
  { c: 'B', q: { text: 'Colegul tău a uitat un punct în știre. Ce îi spui?', rostit: null, var: ['Uite, aici lipsește punctul.', 'Ai scris urât!', 'Nu spun nimic.'], corect: 'Uite, aici lipsește punctul.', bine: 'Corect! Arăți greșeala cu blândețe, ca un corector bun. Așa revista iese mai frumoasă.', rau: 'Un corector bun arată greșeala politicos: Uite, aici lipsește punctul. Nu jignim și nici nu tăcem.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem revista clasei.', s: { obiecte: [], card: { titlu: '⭐ Revista clasei', randuri: ['Revista are nume, copertă, cuprins și rubrici.', 'O rubrică este o parte despre un singur lucru, cu titlul ei.', 'Redacția: autori, ilustratori, corectori. Sub text scriem autorul.', 'Știrea spune ce, cine, unde și când s-a întâmplat.', 'Nu punem date personale și recitim totul înainte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Revista are nume, copertă, cuprins și rubrici. O face toată redacția, împreună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește o parte a revistei despre un singur lucru?', null, 'rubrică', ['copertă', 'pagină'], 'De exemplu: Ghicitori și jocuri.'),
    b('Ce găsim pe coperta revistei?', null, 'numele revistei', ['toate știrile', 'greșelile'], 'Coperta e prima pagină, cu numele mare.'),
    b('Unde aflăm la ce pagină e o rubrică?', null, 'în cuprins', ['pe copertă', 'în știre'], 'Cuprinsul arată rubricile și paginile.'),
    // mediu
    e('Cum se numește echipa care face revista?', null, 'redacția', ['biblioteca', 'cuprinsul']),
    e('Ce este un interviu?', null, 'întrebări puse cuiva', ['un desen mare', 'o poezie'], 'Punem întrebări și scriem răspunsurile.'),
    e('La ce întrebări răspunde o știre?', null, 'ce, cine, unde, când', ['cât costă', 'ce culoare'], 'Știrea spune pe scurt ce s-a întâmplat.'),
    // de gândire
    e('Punem în revistă o poezie dintr-o carte. Ce mai scriem?', null, 'numele poetului', ['numele nostru', 'nimic'], 'Respectăm munca celui care a scris-o.'),
    e('Un coleg vrea să scrie în revistă telefonul prietenului. Ce îi spui?', null, 'nu se scrie', ['scrie-l mare', 'scrie și adresa'], 'Telefonul este o informație privată.'),
  ];
}
