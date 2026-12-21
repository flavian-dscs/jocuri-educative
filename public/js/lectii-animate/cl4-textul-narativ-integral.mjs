// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre textul narativ –
// ce știm deja (titlul, autorul, alineatul; textul literar și textul informativ); ce este textul narativ (a nara =
// a povesti; cine? ce? unde? când? de ce? – personajele, întâmplările, locul, timpul, cauza; povestitorul la persoana
// a treia sau la persoana întâi; dialogul, cu linia de dialog); părțile textului: introducerea, cuprinsul, încheierea;
// firul întâmplărilor (liniștea de la început, problema, încercările, momentul cel mai încordat, rezolvarea, ce s-a
// schimbat; cauza și urmarea; proba firului); ordinea în timp (cuvintele de timp, amintirea, „între timp”);
// fragmentele, ideile principale și planul simplu de idei; povestirea pe scurt (cine ce voia, dar, așa că, în final);
// capcane (amănuntul luat drept idee principală, ideea principală copiată din text, descrierea confundată cu
// narațiunea). Programa: „text literar narativ”. Text original: „Zmeul din nuc”, de Bipo.
// Variantele De bază și Completă: cl4-textul-narativ(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-narativ-integral', baza: 'cl4-textul-narativ', titlu: 'Textul narativ: firul întâmplărilor', icon: '🧵', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-narativ'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este textul narativ', 'Introducere, cuprins, încheiere', 'Firul întâmplărilor', 'Ordinea în timp', 'Ideile principale și planul', 'Povestim pe scurt', 'Capcane', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });
const ob = (k, e, l, x, y = 140, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const titlu = { k: 'tt', w: 'Zmeul din nuc', x: 312, y: 36, m: 26, c: C_G };
const Z1 = [titlu, ...coloanaCuv([
  ['a0', 'Într-o duminică de toamnă, Tudor și bunicul lui'],
  ['a1', 'au lipit un zmeu roșu, cu o coadă lungă.'],
  ['a2', 'După-amiază, l-au înălțat pe dealul din spatele casei.'],
  ['a3', 'Deodată, o pală de vânt a rupt sfoara.'],
  ['a4', 'Zmeul s-a agățat în vârful nucului bătrân.'],
], 96, { m: 17 }, 54), emoji('🪁', 560, 360, 40, 'zm')];
const Z2 = [titlu, ...coloanaCuv([
  ['b0', 'Tudor a încercat să-l ajungă cu o prăjină,'],
  ['b1', 'dar prăjina era prea scurtă.'],
  ['b2', 'Apoi a aruncat mingea în crengi, dar zmeul nu s-a clintit.'],
  ['b3', 'Cerul s-a întunecat și au căzut primii stropi de ploaie.'],
  ['b4', '– O să se rupă zmeul! a strigat Tudor, cu lacrimi în ochi.'],
], 96, { m: 16 }, 54), emoji('🌧️', 560, 360, 40, 'zp')];
const Z3 = [titlu, ...coloanaCuv([
  ['c0', 'Atunci a ieșit din curte domnul Ilie, vecinul lor,'],
  ['c1', 'cu o scară lungă pe umăr.'],
  ['c2', 'Bunicul a ținut scara, iar domnul Ilie a coborât zmeul.'],
  ['c3', 'Seara, Tudor a legat sfoara cu un nod dublu.'],
  ['c4', '– De acum, verific mereu nodurile! a râs el.'],
], 96, { m: 17 }, 54), emoji('🪜', 560, 360, 40, 'zs')];

const NARA = [emoji('📖', 312, 100, 90), cutie('n1', 'a nara = a povesti', 312, 220, C_V, 28), cutie('n2', 'basme, povești, povestiri', 312, 300, C_C, 22)];
const PAGINA = [
  cutie('p0', 'titlul', 120, 60, C_G, 22), cutie('p1', 'autorul', 120, 130, C_C, 22),
  cutie('p2', 'alineatul: o idee nouă', 400, 95, C_V, 22),
  { k: 'p3', w: '      ▬▬▬▬▬▬▬▬▬▬▬▬', x: 312, y: 220, m: 22, c: '#e2e8f0' },
  { k: 'p4', w: '▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬', x: 312, y: 260, m: 22, c: '#e2e8f0' },
  { k: 'p5', w: '      ▬▬▬▬▬▬▬▬▬▬▬▬', x: 312, y: 310, m: 22, c: '#e2e8f0' },
];
const FELURI = [
  emoji('🧚', 160, 100, 80, 'f1'), emoji('📘', 464, 100, 80, 'f2'),
  cutie('f3', 'text literar', 160, 210, C_V, 24, 'imaginație, emoție'),
  cutie('f4', 'text informativ', 464, 210, C_A, 24, 'informații adevărate'),
];
const INTREBARI = [
  ob('i1', '👦', 'cine?', 80), ob('i2', '🎬', 'ce s-a întâmplat?', 196), ob('i3', '📍', 'unde?', 312), ob('i4', '🕰️', 'când?', 428), ob('i5', '❓', 'de ce?', 544),
  cutie('i6', 'personajele · întâmplările · locul · timpul · cauza', 312, 290, C_G, 17),
];
const ELEMENTE = coloanaCuv([
  ['e1', 'personajele: Tudor, bunicul, domnul Ilie'],
  ['e2', 'locul: dealul din spatele casei'],
  ['e3', 'timpul: o duminică de toamnă'],
  ['e4', 'întâmplările: zmeul pierdut și găsit'],
], 80, { m: 20, bg: C_C }, 74);
const PERSOANA = [
  cutie('ps1', 'persoana a treia', 160, 70, C_A, 22, 'povestitorul nu e personaj'),
  cutie('ps2', 'persoana întâi', 464, 70, C_V, 22, 'povestitorul e personaj'),
  cutie('ps3', 'Tudor a încercat.', 160, 220, '#fff', 20), cutie('ps4', 'El a strigat.', 160, 290, '#fff', 20),
  cutie('ps5', 'Eu am încercat.', 464, 220, '#fff', 20), cutie('ps6', 'Am strigat.', 464, 290, '#fff', 20),
];
const STRUCT = coloanaCuv([
  ['s1', '🚪 Introducerea: cine, unde, când'],
  ['s2', '🎬 Cuprinsul: întâmplările'],
  ['s3', '🏁 Încheierea: cum s-a terminat'],
], 90, { m: 24, bg: C_C }, 100);
const FIR = coloanaCuv([
  ['m1', '🏡 La început: totul e liniștit'],
  ['m2', '⚡ Problema: ceva schimbă totul'],
  ['m3', '🔍 Încercările personajelor'],
  ['m4', '😰 Momentul cel mai încordat'],
  ['m5', '🏁 Rezolvarea și ce s-a schimbat'],
], 60, { m: 21, bg: C_C }, 70);
const LANT = [
  ...coloanaCuv([
    ['l1', 'Vântul rupe sfoara.'],
    ['l2', 'Zmeul ajunge în vârful nucului.'],
    ['l3', 'Tudor încearcă prăjina și mingea.'],
    ['l4', 'Domnul Ilie aduce scara.'],
  ], 50, { m: 20, bg: C_V }, 92),
  { k: 's1', e: '⬇️', x: 312, y: 96, m: 26 }, { k: 's2', e: '⬇️', x: 312, y: 188, m: 26 }, { k: 's3', e: '⬇️', x: 312, y: 280, m: 26 },
];
const TIMP = [
  emoji('🕰️', 312, 70, 70),
  cutie('w1', 'într-o duminică', 120, 170, C_C, 19), cutie('w2', 'după-amiază', 312, 170, C_C, 19), cutie('w3', 'deodată', 504, 170, C_R, 19),
  cutie('w4', 'apoi', 120, 260, C_C, 19), cutie('w5', 'atunci', 312, 260, C_C, 19), cutie('w6', 'seara', 504, 260, C_C, 19),
];
const AMINTIRE = [
  emoji('💍', 312, 80, 70),
  cutie('am1', 'Ana a găsit inelul.', 312, 170, '#fff', 20),
  cutie('am2', 'Își amintea cum îl pierduse ieri, în grădină.', 312, 230, C_A, 18),
  cutie('am3', 'în timp: pierderea ➜ găsirea', 312, 320, C_G, 20),
];
const INTRE = [
  cutie('it1', 'în bucătărie', 160, 60, C_A, 22), cutie('it2', 'în curte', 464, 60, C_V, 22),
  emoji('🎂', 160, 150, 60, 'it3'), emoji('⚽', 464, 150, 60, 'it4'),
  cutie('it5', 'Mama pregătea tortul.', 160, 240, '#fff', 17), cutie('it6', 'Între timp, Dan juca fotbal.', 464, 240, '#fff', 17),
  cutie('it7', 'între timp = în același timp, în alt loc', 312, 330, C_G, 18),
];
const PLAN = (ascuns) => [
  cutie('pt', 'Planul simplu de idei', 312, 40, C_G, 24),
  ...coloanaCuv([
    ['pl1', '1. Tudor și bunicul înalță zmeul.'],
    ['pl2', '2. Vântul duce zmeul în nuc.'],
    ['pl3', '3. Tudor încearcă să-l coboare.'],
    ['pl4', ascuns ? '4. …' : '4. Domnul Ilie coboară zmeul cu scara.'],
    ['pl5', '5. Tudor învață să lege bine sfoara.'],
  ], 100, { m: 19, bg: C_C }, 60),
];
const SCURT = coloanaCuv([
  ['f1', 'Cine? Ce voia?'],
  ['f2', 'dar … (problema)'],
  ['f3', 'așa că … (încercările)'],
  ['f4', 'În final … (rezolvarea)'],
], 70, { m: 22, bg: C_G }, 78);
const SCURT_TUDOR = coloanaCuv([
  ['f1', 'Tudor voia să înalțe zmeul,'],
  ['f2', 'dar vântul l-a dus în vârful nucului,'],
  ['f3', 'așa că a încercat cu prăjina și cu mingea.'],
  ['f4', 'În final, domnul Ilie l-a coborât cu o scară.'],
], 70, { m: 20, bg: C_V }, 78);
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre textul narativ: ce este, ce părți are, cum se leagă întâmplările și cum povestim un text pe scurt.', s: { obiecte: [emoji('🧵', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Text narativ? Sună ca un cuvânt de om mare.' },
  { c: 'B', poza: 'arata', t: 'Cuvântul vine de la a nara, adică a povesti. Textul narativ este textul care povestește întâmplări. Basmele, poveștile și povestirile pe care le citești sunt texte narative.', s: { obiecte: NARA } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Un text are un titlu și un autor. Este împărțit în alineate. Alineatul începe puțin mai la dreapta și ne arată că urmează o idee nouă.', s: { obiecte: PAGINA } },
  { c: 'B', poza: 'arata', t: 'Mai știi că textele sunt de mai multe feluri. Textul literar este creat de imaginația autorului și ne emoționează. Textul informativ ne dă informații adevărate, ca o enciclopedie.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Care propoziție este dintr-un text informativ?', var: ['Zmeul zboară cu ajutorul vântului.', 'Zmeul a zâmbit și a pornit spre nori.', 'A fost odată un zmeu fermecat.'], corect: 'Zmeul zboară cu ajutorul vântului.', bine: 'Corect! Este o informație adevărată, pe care o poți verifica.', rau: 'Un zmeu care zâmbește sau unul fermecat vin din imaginație. Informația adevărată este: zmeul zboară cu ajutorul vântului.' }, s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce ne arată un alineat nou?', var: ['că urmează o idee nouă', 'că textul s-a terminat', 'că vorbește autorul'], corect: 'că urmează o idee nouă', bine: 'Bravo! Alineatul începe mai la dreapta, ca să vedem că trecem la altă idee.', rau: 'Alineatul nu încheie textul. El ne arată că urmează o idee nouă.' }, s: { obiecte: PAGINA } },

  // Ce este textul narativ
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă un text narativ scris de mine: Zmeul din nuc. Într-o duminică de toamnă, Tudor și bunicul lui au lipit un zmeu roșu, cu o coadă lungă. După-amiază, l-au înălțat pe dealul din spatele casei. Deodată, o pală de vânt a rupt sfoara. Zmeul s-a agățat în vârful nucului bătrân.', s: { obiecte: Z1 } },
  { c: 'B', poza: 'arata', t: 'Tudor a încercat să-l ajungă cu o prăjină, dar prăjina era prea scurtă. Apoi a aruncat mingea în crengi, dar zmeul nu s-a clintit. Cerul s-a întunecat și au căzut primii stropi de ploaie. O să se rupă zmeul! a strigat Tudor, cu lacrimi în ochi.', s: { obiecte: Z2 } },
  { c: 'B', poza: 'arata', t: 'Atunci a ieșit din curte domnul Ilie, vecinul lor, cu o scară lungă pe umăr. Bunicul a ținut scara, iar domnul Ilie a coborât zmeul. Seara, Tudor a legat sfoara cu un nod dublu. De acum, verific mereu nodurile! a râs el.', s: { obiecte: Z3 } },
  { c: 'C', poza: 'bucuros', t: 'Bine că a venit vecinul cu scara! Și Tudor a învățat ceva.' },
  { c: 'B', poza: 'arata', t: 'Textul narativ povestește întâmplări, una după alta. Ca să-l înțelegem, punem cinci întrebări: Cine? Ce s-a întâmplat? Unde? Când? De ce?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Răspunsurile ne dau elementele textului narativ. Personajele sunt Tudor, bunicul și domnul Ilie. Locul este dealul din spatele casei. Timpul este o duminică de toamnă. Iar întâmplările: zmeul pierdut și găsit.', s: { obiecte: ELEMENTE } },
  { c: 'B', q: { text: 'Când se petrec întâmplările din Zmeul din nuc?', var: ['într-o duminică de toamnă', 'într-o seară de iarnă', 'în vacanța de vară'], corect: 'într-o duminică de toamnă', bine: 'Corect! Timpul ni-l spune chiar primul rând al textului.', rau: 'Recitește primul rând: Într-o duminică de toamnă. Acesta este timpul întâmplărilor.' }, s: { obiecte: lumina(Z1, 'a0') } },
  { c: 'B', poza: 'arata', t: 'Cine ne spune povestea? Povestitorul. Aici, el nu este personaj și povestește la persoana a treia: Tudor a încercat, el a strigat. Când povestitorul este chiar un personaj, povestește la persoana întâi: eu am încercat, am strigat.', s: { obiecte: PERSOANA } },
  { c: 'B', q: { text: '„Am alergat după zmeu până la gard.” Cine povestește?', rostit: 'Am alergat după zmeu până la gard. Cine povestește?', var: ['un personaj, la persoana întâi', 'cineva din afară, la persoana a treia'], corect: 'un personaj, la persoana întâi', bine: 'Bravo! Am alergat înseamnă eu am alergat: povestitorul este chiar personajul.', rau: 'Am alergat înseamnă eu am alergat. Povestitorul este un personaj și vorbește la persoana întâi.' }, s: { obiecte: PERSOANA } },
  { c: 'B', poza: 'arata', t: 'În textul narativ, personajele vorbesc între ele, în dialog. Vorbele lor încep cu linia de dialog. Cuvinte ca a strigat, a zis sau a râs ne arată cine vorbește și cum.', s: { obiecte: lumina(Z2, 'b4') } },
  { c: 'B', q: { text: 'Cine spune „De acum, verific mereu nodurile!”?', rostit: 'Cine spune: De acum, verific mereu nodurile?', var: ['Tudor', 'bunicul', 'domnul Ilie'], corect: 'Tudor', bine: 'Corect! După linia de dialog, cuvintele a râs el ne arată că vorbește Tudor.', rau: 'Rândul începe cu linia de dialog și se termină cu a râs el. El este Tudor, care tocmai legase sfoara.' }, s: { obiecte: lumina(Z3, ['c3', 'c4']) } },

  // Introducere, cuprins, încheiere
  { cap: 3, c: 'B', poza: 'arata', t: 'Textul narativ are trei părți. Introducerea ne arată cine, unde și când. Cuprinsul povestește întâmplările. Încheierea ne spune cum s-a terminat totul.', s: { obiecte: STRUCT } },
  { c: 'B', poza: 'arata', t: 'În Zmeul din nuc, introducerea este formată din primele rânduri: Tudor și bunicul înalță zmeul pe deal, într-o duminică de toamnă. Totul e liniștit.', s: { obiecte: lumina(Z1, ['a0', 'a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul este partea cea mai lungă. Începe cu cuvântul deodată, când vântul rupe sfoara, și ține până când domnul Ilie coboară zmeul. Încheierea este seara, cu nodul dublu.', s: { obiecte: lumina(Z1, ['a3', 'a4']) } },
  { c: 'B', q: { text: 'Ce aflăm din încheiere?', var: ['Tudor leagă sfoara cu un nod dublu', 'vântul rupe sfoara', 'Tudor și bunicul lipesc zmeul'], corect: 'Tudor leagă sfoara cu un nod dublu', bine: 'Bravo! Încheierea ne spune cum s-a terminat totul și ce a învățat Tudor.', rau: 'Lipitul zmeului e în introducere, iar sfoara ruptă e în cuprins. Încheierea: Tudor leagă sfoara cu un nod dublu.' }, s: { obiecte: lumina(Z3, ['c3', 'c4']) } },
  { c: 'B', q: { text: 'Care parte a textului este, de obicei, cea mai lungă?', var: ['cuprinsul', 'introducerea', 'încheierea'], corect: 'cuprinsul', bine: 'Corect! În cuprins se petrec aproape toate întâmplările.', rau: 'Introducerea și încheierea sunt scurte. Cuprinsul are toate întâmplările, deci este cel mai lung.' }, s: { obiecte: cu(STRUCT, 's2', { lumina: true }) } },

  // Firul întâmplărilor
  { cap: 4, c: 'B', poza: 'arata', t: 'Întâmplările din cuprins se țin una de alta, ca mărgelele pe o ață. Acesta este firul întâmplărilor. La început, totul e liniștit. Apoi apare o problemă. Urmează încercările, momentul cel mai încordat și, la final, rezolvarea.', s: { obiecte: FIR } },
  { c: 'B', q: { text: 'Care este problema din Zmeul din nuc?', var: ['vântul duce zmeul în nuc', 'Tudor are un zmeu roșu', 'bunicul ține scara'], corect: 'vântul duce zmeul în nuc', bine: 'Corect! Problema strică liniștea de la început. De aici pornește toată povestea.', rau: 'Problema este întâmplarea care strică liniștea: vântul rupe sfoara și duce zmeul în vârful nucului.' }, s: { obiecte: lumina(Z1, ['a3', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Tudor nu stă cu mâinile în sân. Încearcă întâi cu prăjina, apoi cu mingea. Amândouă încercările eșuează, iar emoția noastră crește.', s: { obiecte: lumina(Z2, ['b0', 'b1', 'b2']) } },
  { c: 'B', q: { text: 'Care este momentul cel mai încordat?', var: ['începe ploaia și zmeul se poate rupe', 'Tudor lipește zmeul', 'Tudor leagă nodul dublu'], corect: 'începe ploaia și zmeul se poate rupe', bine: 'Bravo! Încercările n-au reușit, iar ploaia poate strica zmeul. Totul pare pierdut chiar înainte de rezolvare.', rau: 'Momentul cel mai încordat vine chiar înainte de rezolvare, când totul pare pierdut: plouă, iar zmeul se poate rupe.' }, s: { obiecte: lumina(Z2, ['b3', 'b4']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare întâmplare o aduce pe următoarea. Vântul rupe sfoara, de aceea zmeul ajunge în nuc. Zmeul e prea sus, așa că Tudor încearcă prăjina. Cuvintele de aceea și așa că leagă cauza de urmare.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Facem proba firului. Scoatem din poveste scara domnului Ilie. Ce se întâmplă? Zmeul rămâne în nuc, iar povestea nu se mai termină. Firul s-a rupt, deci scara este o întâmplare importantă.', s: { obiecte: cu(LANT, 'l4', { tai: true, bg: C_R }) } },
  { c: 'B', q: { text: 'De ce a legat Tudor sfoara cu un nod dublu?', var: ['ca să nu se mai rupă', 'ca să fie mai frumoasă', 'așa i-a cerut vecinul'], corect: 'ca să nu se mai rupă', bine: 'Corect! Problema de la început l-a învățat ceva. Finalul ne arată ce s-a schimbat.', rau: 'Sfoara ruptă a adus toată încurcătura. Nodul dublu este ca să nu se mai rupă: asta a învățat Tudor.' }, s: { obiecte: lumina(Z3, ['c3', 'c4']) } },

  // Ordinea în timp
  { cap: 5, c: 'B', poza: 'arata', t: 'De obicei, întâmplările sunt povestite în ordinea în care s-au petrecut. Ne ajută cuvintele de timp: într-o duminică, după-amiază, deodată, apoi, atunci, seara.', s: { obiecte: TIMP } },
  { c: 'B', q: { text: 'Ce cuvânt arată că se întâmplă ceva neașteptat?', var: ['deodată', 'seara', 'apoi'], corect: 'deodată', bine: 'Bravo! Deodată ne pregătește pentru o surpriză. În text, după el vine problema.', rau: 'Seara și apoi arată doar ordinea. Deodată arată că se întâmplă ceva neașteptat.' }, s: { obiecte: cu(TIMP, 'w3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori, povestitorul se întoarce în trecut, printr-o amintire. Ana a găsit inelul. Își amintea cum îl pierduse ieri, în grădină. Aflăm întâi de găsire, dar pierderea s-a petrecut prima.', s: { obiecte: AMINTIRE } },
  { c: 'B', poza: 'arata', t: 'Alteori, două întâmplări se petrec în același timp, în locuri diferite. Mama pregătea tortul. Între timp, Dan juca fotbal în curte. Cuvintele între timp ne mută în celălalt loc.', s: { obiecte: INTRE } },
  { c: 'B', q: { text: '„Mihai a câștigat cursa. Își amintea cum se antrenase toată vara.” Ce s-a petrecut primul?', rostit: 'Mihai a câștigat cursa. Își amintea cum se antrenase toată vara. Ce s-a petrecut primul?', var: ['antrenamentul', 'câștigarea cursei'], corect: 'antrenamentul', bine: 'Corect! Își amintea ne trimite în trecut: întâi s-a antrenat, apoi a câștigat.', rau: 'Cuvântul își amintea ne duce înapoi în timp. Mihai s-a antrenat întâi și abia apoi a câștigat.' } },

  // Ideile principale și planul
  { cap: 6, c: 'B', poza: 'arata', t: 'Un text narativ se împarte în fragmente, adică bucăți de text. Fiecare fragment are o idee principală: cel mai important lucru care se întâmplă în el. O spunem într-o propoziție scurtă, cu vorbele noastre.', s: { obiecte: lumina(Z1, ['a0', 'a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Ideea principală a primului fragment este: Tudor și bunicul înalță zmeul. Zmeul roșu și coada lui lungă sunt doar amănunte.', s: { obiecte: cu(PLAN(true).slice(0, 2), 'pl1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este ideea principală a fragmentului cu prăjina și mingea?', var: ['Tudor încearcă să coboare zmeul.', 'Prăjina era prea scurtă.', 'Mingea a ajuns în crengi.'], corect: 'Tudor încearcă să coboare zmeul.', bine: 'Bravo! Prăjina și mingea sunt două încercări. Ideea principală le cuprinde pe amândouă.', rau: 'Prăjina scurtă și mingea sunt amănunte. Ideea principală le adună: Tudor încearcă să coboare zmeul.' }, s: { obiecte: lumina(Z2, ['b0', 'b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Ideile principale, așezate în ordine, formează planul simplu de idei. Iată planul textului nostru.', s: { obiecte: PLAN(false) } },
  { c: 'B', q: { text: 'Ce idee lipsește din plan, între a treia și a cincea?', var: ['Domnul Ilie coboară zmeul cu scara.', 'Bunicul lipește zmeul.', 'Începe să ningă.'], corect: 'Domnul Ilie coboară zmeul cu scara.', bine: 'Corect! După încercările lui Tudor vine rezolvarea, adusă de vecin.', rau: 'Planul urmează ordinea întâmplărilor. După încercări vine rezolvarea: domnul Ilie coboară zmeul cu scara.' }, s: { obiecte: cu(PLAN(true), 'pl4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și la ce ne folosește planul?' },
  { c: 'B', poza: 'bucuros', t: 'Planul ne ajută să ținem minte textul și să-l povestim fără să uităm nimic important. Îl folosim și când scriem noi o compunere.', s: { obiecte: PLAN(false) } },

  // Povestim pe scurt
  { cap: 7, c: 'B', poza: 'arata', t: 'Povestirea pe scurt păstrează doar firul. Ne ajută patru repere: cine ce voia, dar, așa că, în final. Nu copiem dialogul, ci spunem cu vorbele noastre ce s-a întâmplat.', s: { obiecte: SCURT } },
  { c: 'C', poza: 'bucuros', t: 'Încerc eu! Tudor voia să înalțe zmeul, dar vântul l-a dus în vârful nucului, așa că a încercat să-l coboare cu prăjina și cu mingea. În final, domnul Ilie l-a coborât cu o scară.', s: { obiecte: SCURT_TUDOR } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai povestit la persoana a treia, în ordinea întâmplărilor și fără amănunte. Toată povestea a încăput în două propoziții.', s: { obiecte: SCURT_TUDOR } },
  { c: 'B', q: { text: 'Ce NU punem într-o povestire pe scurt?', rostit: 'Ce nu punem într-o povestire pe scurt?', var: ['dialogul copiat cuvânt cu cuvânt', 'problema', 'rezolvarea'], corect: 'dialogul copiat cuvânt cu cuvânt', bine: 'Bravo! Pe scurt spunem doar ce s-a întâmplat. Problema și rezolvarea sunt chiar firul.', rau: 'Fără problemă și rezolvare nu mai înțelegem povestea. Dialogul copiat îl lăsăm deoparte.' }, s: { obiecte: SCURT } },

  // Capcane
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: amănuntul luat drept idee principală. Zmeul era roșu este adevărat, dar nu e ce contează în fragment. Ne întrebăm: dacă scot asta, se rupe firul?', s: { obiecte: capcana('🪁', 'Zmeul era roșu.') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: ideea principală copiată din text. Dacă scrii tot fragmentul, nu mai e o idee, ci o bucată de text. Spune-o scurt, cu vorbele tale.', s: { obiecte: capcana('📋', 'ideea principală = scurt, cu vorbele mele', C_G) } },
  { c: 'B', q: { text: 'Care idee principală este bine spusă?', var: ['Vecinul coboară zmeul.', 'Scara era lungă.', 'Bunicul a ținut scara.'], corect: 'Vecinul coboară zmeul.', bine: 'Corect! Este scurtă și spune ce contează în fragment.', rau: 'Scara lungă și bunicul care o ține sunt amănunte. Important e că vecinul coboară zmeul.' }, s: { obiecte: lumina(Z3, ['c0', 'c1', 'c2']) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: credem că orice text cu un personaj este narativ. Dacă nu se întâmplă nimic și aflăm doar cum arată cineva, textul este o descriere.', s: { obiecte: capcana('🖼️', 'cum arată ➜ descriere · ce se întâmplă ➜ narațiune', C_A) } },
  { c: 'B', q: { text: '„Bunica avea părul alb și ochii albaștri, blânzi.” Ce fel de text este?', rostit: 'Bunica avea părul alb și ochii albaștri, blânzi. Ce fel de text este?', var: ['o descriere', 'un text narativ'], corect: 'o descriere', bine: 'Bravo! Nu se întâmplă nimic: aflăm doar cum arată bunica. Este o descriere.', rau: 'Nicio întâmplare, doar cum arată bunica: părul, ochii. Acesta este un text descriptiv.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Textul narativ povestește întâmplări.', 'Elementele lui: personajele, locul, timpul, întâmplările.', 'Povestitorul vorbește la persoana a treia sau la persoana întâi.', 'Părțile: introducerea, cuprinsul, încheierea.', 'Firul: problema, încercările, rezolvarea.', 'Ideile principale, în ordine, formează planul simplu de idei.', 'Pe scurt: cine ce voia, dar, așa că, în final.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['A nara: a povesti.', 'Povestitorul: cel care spune povestea.', 'Fragmentul: o bucată de text.', 'Ideea principală: ce e cel mai important în fragment.', 'Planul simplu de idei: ideile principale, în ordine.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Textul narativ povestește întâmplări petrecute una după alta (a nara = a povesti).',
    'Elementele textului narativ: personajele (cine?), întâmplările (ce?), locul (unde?), timpul (când?).',
    'Povestitorul spune povestea: la persoana a III-a (Tudor a încercat) sau la persoana I, când e chiar personaj (am încercat).',
    'Părțile textului: introducerea (cine, unde, când), cuprinsul (întâmplările), încheierea (cum s-a terminat).',
    'Firul întâmplărilor: liniștea de la început, problema, încercările, momentul cel mai încordat, rezolvarea.',
    'Fiecare întâmplare o aduce pe următoarea. Cuvintele de timp arată ordinea: într-o zi, apoi, deodată, seara.',
    'Ideea principală spune, pe scurt, cel mai important lucru dintr-un fragment. Ideile principale în ordine formează planul simplu de idei.',
    'Povestirea pe scurt: cine ce voia, dar (problema), așa că (încercările), în final (rezolvarea).',
  ],
  cuvinte: [
    { cuvant: 'a nara', sens: 'a povesti' },
    { cuvant: 'povestitor', sens: 'cel care spune povestea' },
    { cuvant: 'fragment', sens: 'o bucată dintr-un text' },
    { cuvant: 'idee principală', sens: 'cel mai important lucru dintr-un fragment, spus pe scurt' },
    { cuvant: 'plan simplu de idei', sens: 'ideile principale ale unui text, în ordine' },
    { cuvant: 'alineat', sens: 'rândul care începe mai la dreapta și arată o idee nouă' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei părți ale unui text narativ?', r: 'introducerea, cuprinsul și încheierea' },
    { q: '„Am găsit cheia sub preș.” La ce persoană povestește povestitorul?', r: 'la persoana I – povestitorul este personaj' },
    { q: 'Ce formează ideile principale ale unui text, așezate în ordine?', r: 'planul simplu de idei' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Textul narativ: introducerea, cuprinsul, încheierea; firul: problema, încercările, rezolvarea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce face un text narativ?', null, 'povestește întâmplări', ['descrie un peisaj', 'dă o rețetă'], 'A nara înseamnă a povesti.'),
    e('Ce aflăm, de obicei, din introducere?', null, 'cine, unde și când', ['cum s-a terminat', 'ce a învățat personajul'], 'Introducerea ne pregătește pentru întâmplări.'),
    e('Cum se numește cel care spune povestea?', null, 'povestitorul', ['cititorul', 'ilustratorul']),
    e('Ce cuvânt arată ceva neașteptat?', null, 'deodată', ['apoi', 'seara'], 'După deodată vine, de obicei, o surpriză sau o problemă.'),
    // mediu
    e('Ce apare după începutul liniștit al unei povești?', null, 'o problemă', ['încheierea', 'titlul'], 'Problema schimbă liniștea de la început.'),
    e('„Am urcat pe scară și am coborât zmeul.” La ce persoană se povestește?', 'Am urcat pe scară și am coborât zmeul. La ce persoană se povestește?', 'la persoana întâi', ['la persoana a treia'], 'Am urcat înseamnă eu am urcat.'),
    e('Cum se numesc ideile principale așezate în ordine?', null, 'planul simplu de idei', ['rezumatul dialogului', 'titlul'], 'Planul ne ajută să povestim fără să uităm ceva.'),
    e('Cu ce semn încep vorbele unui personaj, în dialog?', null, 'cu linia de dialog', ['cu semnul întrebării', 'cu virgula'], 'Linia de dialog arată că vorbește un personaj.'),
    e('Ana și-a pierdut cheia, de aceea a așteptat la vecina ei. De ce a așteptat la vecină?', null, 'și-a pierdut cheia', ['îi era foame', 'era ziua vecinei'], 'Fiecare întâmplare o aduce pe următoarea.'),
    // de gândire
    e('Cum recunoaștem o întâmplare importantă pentru fir?', null, 'fără ea, firul se rupe', ['e cea mai lungă', 'e scrisă prima'], 'Facem proba firului: o scoatem și vedem dacă povestea mai are sens.'),
    e('„Radu a ajuns la timp. Își amintea cum alergase prin ploaie.” Ce s-a petrecut primul?', 'Radu a ajuns la timp. Își amintea cum alergase prin ploaie. Ce s-a petrecut primul?', 'alergarea prin ploaie', ['sosirea la timp'], 'Își amintea ne duce înapoi în timp.'),
    e('Care este o idee principală bine spusă?', null, 'Puiul învață să zboare.', ['Puiul avea pene galbene.', 'Era o zi cu soare.'], 'Ideea principală spune ce e cel mai important, nu un amănunt.'),
    e('Ursulețul voia miere, dar stupul era sus. Ce lipsește din această povestire pe scurt?', null, 'încercările și finalul', ['problema', 'dorința'], 'Pe scurt: cine ce voia, dar, așa că, în final.'),
    e('„Pădurea avea copaci înalți și frunze aurii.” Ce fel de text este?', 'Pădurea avea copaci înalți și frunze aurii. Ce fel de text este?', 'o descriere', ['un text narativ'], 'Nu se întâmplă nimic, aflăm doar cum arată pădurea.'),
  ];
}
