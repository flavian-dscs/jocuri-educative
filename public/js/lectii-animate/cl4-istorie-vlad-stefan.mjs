// Istorie, clasa a IV-a: Vlad Țepeș și Ștefan cel Mare. Vlad Țepeș, domn al Țării Românești: foarte sever cu hoții și
// necinstiții (legenda cupei de aur de la fântână), atacul de noapte din 1462 prin care și-a apărat țara, cetatea Poenari,
// primul document cu numele Bucureștiului (1459); Ștefan cel Mare, domn al Moldovei (1457 – 1504, 47 de ani): cetăți
// întărite (Suceava, Neamț), Vaslui (1475), ctitorii (Putna), poezia „Muma lui Ștefan cel Mare” de Dimitrie Bolintineanu.
// Fără pedepse descrise și fără descrieri de lupte. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-vlad-stefan', titlu: 'Vlad Țepeș și Ștefan cel Mare', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-vlad-stefan'] };
export const CAPITOLE = ['Pornim', 'Vlad Țepeș', 'Ștefan cel Mare', 'Legende și poezii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🦅', 'Vlad Țepeș', 200, 140, 100), ob('s2', '🐂', 'Ștefan cel Mare', 430, 140, 100), et('s3', 'domni în același secol: al XV-lea', 312, 290, '#fde68a', 20)];
const VLAD = [ob('v1', '🦅', 'Vlad Țepeș', 170, 130, 90), ob('v2', '⚖️', 'foarte sever cu hoții', 460, 130, 90), et('v3', 'domn al Țării Românești', 312, 290, '#fde68a', 20)];
const CUPA = [ob('c1', '⛲', 'fântâna', 200, 130, 100), ob('c2', '🏆', 'cupa de aur', 430, 130, 100), et('c3', 'nimeni n-a furat-o', 312, 290, '#bbf7d0', 22)];
const NOAPTE = [ob('n1', '🌙', 'atacul de noapte, 1462', 170, 130, 90), ob('n2', '🛡️', 'țara apărată', 460, 130, 90), et('n3', 'o oaste mică, dar curajoasă și isteață', 312, 290, '#fde68a', 19)];
const BUC = [ob('b1', '📜', 'un document al lui Vlad, 1459', 170, 130, 90), ob('b2', '🏙️', 'București', 460, 130, 90), et('b3', 'prima dată când apare numele Bucureștiului', 312, 290, '#fffbea', 18)];
const STEFAN = [ob('f1', '🐂', 'Ștefan cel Mare', 170, 130, 90), ob('f2', '⏳', '47 de ani de domnie', 460, 130, 90), et('f3', 'domn al Moldovei: 1457 – 1504', 312, 290, '#fde68a', 20)];
const CETATI = [ob('t1', '🏰', 'cetatea Sucevei', 200, 130, 100), ob('t2', '🏰', 'cetatea Neamț', 430, 130, 100), et('t3', 'cetăți întărite pentru apărarea țării', 312, 290, '#bbf7d0', 20)];
const VASLUI = [ob('w1', '🛡️', 'Vaslui, 1475', 200, 130, 100), ob('w2', '🌫️', 'ceață deasă', 430, 130, 100), et('w3', 'o mare victorie a Moldovei', 312, 290, '#fde68a', 20)];
const PUTNA = [ob('p1', '⛪', 'mănăstirea Putna', 312, 140, 120), et('p2', 'ctitoria lui Ștefan cel Mare', 312, 290, '#bbf7d0', 20)];
const MUMA = [ob('u1', '🏰', 'la poarta cetății', 170, 130, 90), ob('u2', '👵', 'mama lui Ștefan', 460, 130, 90), et('u3', 'Bolintineanu: „Muma lui Ștefan cel Mare”', 312, 290, '#fffbea', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi domni vestiți, care au trăit în același secol, al cincisprezecelea: Vlad Țepeș, în Țara Românească, și Ștefan cel Mare, în Moldova.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Despre Ștefan cel Mare am auzit. Dar de ce era Vlad Țepeș atât de cunoscut?' },
  { c: 'B', poza: 'arata', t: 'Să începem chiar cu el. Amândoi și-au apărat țările de Imperiul Otoman, dar fiecare a rămas în amintirea oamenilor în felul lui.' },

  // Vlad Țepeș
  { cap: 1, c: 'B', poza: 'arata', t: 'Vlad Țepeș a fost domn al Țării Românești. Era foarte sever cu hoții, cu necinstiții și cu cei care nu respectau legile. Voia ca în țara lui să fie ordine și dreptate.', s: { obiecte: VLAD } },
  { c: 'B', poza: 'arata', t: 'O legendă spune că Vlad a pus o cupă de aur lângă o fântână, ca oricine să bea apă din ea. Cupa a stat acolo multă vreme și nimeni nu a îndrăznit să o fure.', s: { obiecte: CUPA } },
  { c: 'B', poza: 'arata', t: 'În o mie patru sute șaizeci și doi, sultanul a venit cu o oaste mult mai mare. Vlad a pornit un atac de noapte, care i-a surprins pe otomani. Cu o oaste mică, dar curajoasă și isteață, și-a apărat țara.', s: { obiecte: NOAPTE } },
  { c: 'B', poza: 'arata', t: 'Încă un lucru: într-un document scris de Vlad în o mie patru sute cincizeci și nouă apare pentru prima dată numele orașului București. Azi, Bucureștiul este capitala României.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Ce arată legenda cupei de aur de la fântână?', var: ['că oamenii nu îndrăzneau să fure', 'că Vlad iubea apa', 'că aurul era ieftin'], corect: 'că oamenii nu îndrăzneau să fure', bine: 'Corect! Vlad era atât de sever cu hoții, încât nimeni nu a furat cupa.', rau: 'Legenda vrea să arate că Vlad pusese ordine în țară: nimeni nu îndrăznea să fure cupa.' }, s: { obiecte: CUPA } },
  { c: 'B', q: { text: 'Ce oraș apare prima dată într-un document al lui Vlad Țepeș?', var: ['București', 'Iași', 'Cluj'], corect: 'București', bine: 'Bravo! Numele Bucureștiului apare prima dată într-un document al lui Vlad, din o mie patru sute cincizeci și nouă.', rau: 'Documentul lui Vlad din o mie patru sute cincizeci și nouă pomenește pentru prima oară Bucureștiul.' }, s: { obiecte: BUC } },

  // Ștefan cel Mare
  { cap: 2, c: 'B', poza: 'arata', t: 'Ștefan cel Mare a devenit domn al Moldovei în o mie patru sute cincizeci și șapte și a domnit patruzeci și șapte de ani, până în o mie cinci sute patru. A fost una dintre cele mai lungi domnii.', s: { obiecte: STEFAN } },
  { c: 'B', poza: 'arata', t: 'Ca să apere Moldova, Ștefan a întărit cetățile, ca Suceava, capitala țării, și Neamțul. Zidurile lor groase și înalte puteau fi apărate chiar și de o oaste mai mică.', s: { obiecte: CETATI } },
  { c: 'B', poza: 'arata', t: 'Cea mai mare victorie a lui a fost la Vaslui, în o mie patru sute șaptezeci și cinci. Pe o ceață deasă, oastea Moldovei a apărat țara în fața unei oștiri otomane mult mai mari.', s: { obiecte: VASLUI } },
  { c: 'B', poza: 'arata', t: 'Ștefan a fost și un mare ctitor. A ridicat multe biserici și mănăstiri, printre care mănăstirea Putna. Tradiția spune că după fiecare luptă câștigată ridica o biserică.', s: { obiecte: PUTNA } },
  { c: 'B', q: { text: 'Câți ani a domnit Ștefan cel Mare?', var: [47, 17, 100], corect: 47, bine: 'Corect! Patruzeci și șapte de ani, de la o mie patru sute cincizeci și șapte la o mie cinci sute patru.', rau: 'Ștefan a domnit de la o mie patru sute cincizeci și șapte la o mie cinci sute patru, adică patruzeci și șapte de ani.' }, s: { obiecte: STEFAN } },
  { c: 'B', q: { text: 'Ce mănăstire a ctitorit Ștefan cel Mare?', var: ['Putna', 'Cozia', 'Curtea de Argeș'], corect: 'Putna', bine: 'Bravo! Putna este ctitoria lui Ștefan cel Mare.', rau: 'Cozia a fost ridicată de Mircea cel Bătrân. Ștefan cel Mare a ridicat mănăstirea Putna.' }, s: { obiecte: PUTNA } },

  // Legende și poezii
  { cap: 3, c: 'B', poza: 'arata', t: 'Despre Ștefan s-au scris și poezii. Dimitrie Bolintineanu povestește în Muma lui Ștefan cel Mare cum Ștefan, obosit după o luptă grea, ajunge noaptea la poarta cetății. Mama lui îi cere să nu se dea bătut și să se întoarcă să-și apere țara.', s: { obiecte: MUMA } },
  { c: 'C', poza: 'bucuros', t: 'Și Ștefan a ascultat-o, a adunat din nou oastea și a apărat Moldova!' },
  { c: 'B', q: { text: 'Ce îi cere mama lui Ștefan, în poezia lui Bolintineanu?', var: ['să nu se dea bătut', 'să plece din țară', 'să se odihnească un an'], corect: 'să nu se dea bătut', bine: 'Corect! Mama îi cere să aibă curaj și să-și apere țara mai departe.', rau: 'În poezie, mama lui Ștefan îi cere să nu se dea bătut și să-și apere țara.' }, s: { obiecte: MUMA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi domni.', s: { obiecte: [], card: { titlu: '⭐ Vlad Țepeș și Ștefan cel Mare', randuri: ['Vlad Țepeș: Țara Românească; sever cu hoții; atacul de noapte, 1462.', 'Numele Bucureștiului apare prima dată la Vlad, în 1459.', 'Ștefan cel Mare: Moldova, 1457 – 1504; cetăți întărite.', 'Vaslui, 1475; ctitor al mănăstirii Putna.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vlad Țepeș: Țara Românească. Ștefan cel Mare: Moldova.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce țară a condus Ștefan cel Mare?', null, 'Moldova', ['Țara Românească', 'Transilvania'], 'Ștefan cel Mare a fost domn al Moldovei.'),
    e('Ce țară a condus Vlad Țepeș?', null, 'Țara Românească', ['Moldova', 'Ungaria'], 'Vlad Țepeș a fost domn al Țării Românești.'),
    e('Unde a avut loc marea victorie a lui Ștefan din 1475?', 'Unde a avut loc marea victorie a lui Ștefan din o mie patru sute șaptezeci și cinci?', 'la Vaslui', ['la Rovine', 'la Posada'], 'La Vaslui, pe o ceață deasă.'),
    e('Cum a apărat Vlad țara în 1462?', 'Cum a apărat Vlad țara în o mie patru sute șaizeci și doi?', 'printr-un atac de noapte', ['printr-o călătorie pe mare', 'printr-o scrisoare'], 'Vlad i-a surprins pe otomani printr-un atac de noapte.'),
    e('Care era capitala Moldovei pe vremea lui Ștefan?', null, 'Suceava', ['București', 'Alba Iulia'], 'Cetatea Sucevei era capitala Moldovei.'),
    e('Cine a scris poezia „Muma lui Ștefan cel Mare”?', null, 'Dimitrie Bolintineanu', ['Mihai Eminescu', 'Grigore Ureche'], 'Poezia este scrisă de Dimitrie Bolintineanu.'),
  ];
}
