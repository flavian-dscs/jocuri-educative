// Istorie, clasa a IV-a (varianta Completă): Vlad Țepeș și Ștefan cel Mare, pe larg. Secolul al XV-lea, cele trei țări
// și Imperiul Otoman; Vlad Țepeș: fiul lui Vlad Dracul (de aici „Drăculea”), foarte sever cu hoții și necinstiții, legenda
// cupei de aur, atacul de noapte (1462), cetatea Poenari, primul document cu numele Bucureștiului (1459); Ștefan cel Mare:
// domn al Moldovei 1457 – 1504, cetăți întărite (Suceava, Neamț), Vaslui (1475), ctitorii (Putna, Voroneț), poezia „Muma
// lui Ștefan cel Mare” (Bolintineanu); exersăm: axa timpului 1450 – 1510, socoteli de ani, cui aparține fapta; capcane:
// Dracula din romane e personaj inventat, poezia nu e cronică, și marii domni au pierdut uneori, dar n-au renunțat;
// aplicăm: curajul de a nu renunța, în viața copilului. Fără pedepse descrise și fără descrieri de lupte.
// Varianta De bază: cl4-istorie-vlad-stefan. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-vlad-stefan-complet', baza: 'cl4-istorie-vlad-stefan', titlu: 'Vlad Țepeș și Ștefan cel Mare', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-vlad-stefan'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '🦅', 'Vlad Țepeș', 200, 140, 100), ob('s2', '🐂', 'Ștefan cel Mare', 430, 140, 100), et('s3', 'secolul al XV-lea', 312, 290, '#fde68a', 22)];
const TARI = [et('t1', 'Transilvania', 250, 70, '#fde68a', 20), et('t2', 'Moldova: Ștefan', 490, 100, '#bbf7d0', 20), et('t3', 'Țara Românească: Vlad', 290, 170, '#bfdbfe', 20), et('t4', '🌙 Imperiul Otoman, tot mai puternic', 312, 280, '#fecaca', 19)];

// Descoperim
const VLAD = [ob('v1', '🦅', 'Vlad, fiul lui Vlad Dracul', 170, 130, 90), ob('v2', '⚖️', 'foarte sever cu hoții', 460, 130, 90), et('v3', 'domn al Țării Românești', 312, 290, '#fde68a', 20)];
const CUPA = [ob('c1', '⛲', 'fântâna', 200, 130, 100), ob('c2', '🏆', 'cupa de aur', 430, 130, 100), et('c3', 'nimeni n-a furat-o', 312, 290, '#bbf7d0', 22)];
const NOAPTE = [ob('n1', '🌙', 'atacul de noapte, 1462', 112, 130, 80), ob('n2', '🛡️', 'țara apărată', 312, 130, 80), ob('n3', '🏰', 'cetatea Poenari', 512, 130, 80), et('n4', 'o oaste mică, dar curajoasă și isteață', 312, 290, '#fde68a', 19)];
const BUC = [ob('b1', '📜', 'document scris în 1459', 170, 130, 90), ob('b2', '🏙️', 'București', 460, 130, 90), et('b3', 'prima dată când apare numele Bucureștiului', 312, 290, '#fffbea', 18)];
const STEFAN = [ob('f1', '🐂', 'Ștefan cel Mare', 170, 130, 90), ob('f2', '⏳', '47 de ani de domnie', 460, 130, 90), et('f3', 'domn al Moldovei: 1457 – 1504', 312, 290, '#fde68a', 20)];
const CETATI = [ob('t5', '🏰', 'Suceava, capitala', 200, 130, 100), ob('t6', '🏰', 'cetatea Neamț', 430, 130, 100), et('t7', 'ziduri mai groase și mai înalte', 312, 290, '#bbf7d0', 20)];
const VASLUI = [ob('w1', '🛡️', 'Vaslui, 1475', 200, 130, 100), ob('w2', '🌫️', 'ceață deasă', 430, 130, 100), et('w3', 'o mare victorie a Moldovei', 312, 290, '#fde68a', 20)];
const CTITORII = [ob('p1', '⛪', 'Putna', 200, 130, 100), ob('p2', '⛪', 'Voroneț', 430, 130, 100), et('p3', 'ctitorii ale lui Ștefan cel Mare', 312, 290, '#bbf7d0', 20)];
const MUMA = [ob('u1', '🏰', 'la poarta cetății', 170, 130, 90), ob('u2', '👵', 'mama lui Ștefan', 460, 130, 90), et('u3', 'Bolintineanu: „Muma lui Ștefan cel Mare”', 312, 290, '#fffbea', 18)];

// Exersăm: axa 1450 – 1510, pas de un deceniu
const X1 = 40, P1 = 90, x1 = (an) => Math.round(X1 + ((an - 1450) / 10) * P1);
const AXA = { k: 'axa', img: axaImg(['1450', '1460', '1470', '1480', '1490', '1500', '1510'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const S57 = (l = false) => pe('s57', '🐂', '1457', x1(1457) - 10, l), B59 = (l = false) => pe('b59', '📜', '1459', x1(1459) + 14, l, 150), N62 = (l = false) => pe('n62', '🌙', '1462', x1(1462) + 18, l), V75 = (l = false) => pe('v75', '🛡️', '1475', x1(1475), l), S04 = (l = false) => pe('s04', '🏁', '1504', x1(1504), l);
const LEG = [et('l1', '1457: Ștefan devine domn', 440, 36, '#fffbea', 15), et('l2', '1459: apare numele Bucureștiului', 440, 70, '#fffbea', 15), et('l3', '1462: atacul de noapte al lui Vlad', 440, 104, '#fffbea', 15), et('l4', '1475: Vaslui', 440, 138, '#fffbea', 15)];
const SORT = [et('o1', 'cupa de aur', 160, 70, '#ffffff', 19), et('o2', 'Vaslui', 460, 70, '#ffffff', 19), et('o3', 'Poenari', 160, 140, '#ffffff', 19), et('o4', 'Putna', 460, 140, '#ffffff', 19), et('o5', 'VLAD', 160, 250, '#bfdbfe', 24), et('o6', 'ȘTEFAN', 460, 250, '#bbf7d0', 24)];

// Capcane și Aplicăm
const DRACULA = [ob('d1', '🦅', 'Vlad: un domn adevărat', 170, 130, 90), ob('d2', '📕', 'Dracula: personaj inventat', 460, 130, 90), et('d3', 'romanul de groază nu e o sursă istorică', 312, 290, '#fecaca', 19)];
const CURAJ = [ob('k1', '📝', 'un test greu', 112, 130, 80), ob('k2', '💪', 'nu renunț', 312, 130, 80), ob('k3', '📚', 'exersez din nou', 512, 130, 80), et('k4', 'curajul de a nu te da bătut', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi domni vestiți din secolul al cincisprezecelea: Vlad Țepeș și Ștefan cel Mare. Vom afla ce au făcut, ce legende s-au născut despre ei și cum să deosebim povestea de istorie.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Vlad a domnit în Țara Românească, iar Ștefan în Moldova. Amândoi au trăit în vremea în care Imperiul Otoman devenea tot mai puternic și voia să-și lărgească stăpânirea.', s: { obiecte: TARI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci amândoi au avut de apărat țara de aceeași împărăție!' },
  { c: 'B', q: { text: 'Ce țară a condus Vlad Țepeș?', var: ['Țara Românească', 'Moldova', 'Transilvania'], corect: 'Țara Românească', bine: 'Corect! Vlad a domnit în Țara Românească, iar Ștefan în Moldova.', rau: 'Moldova a fost condusă de Ștefan cel Mare. Vlad a domnit în Țara Românească.' }, s: { obiecte: cu(TARI, 't3', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Vlad era fiul domnului Vlad Dracul. De aceea, el semna uneori Drăculea, adică fiul lui Dracul. Era foarte sever cu hoții, cu necinstiții și cu cei care nu respectau legile. Voia ca în țara lui să fie ordine.', s: { obiecte: VLAD } },
  { c: 'B', poza: 'arata', t: 'O legendă spune că Vlad a lăsat o cupă de aur lângă o fântână, ca oricine să bea apă din ea. Cupa a stat acolo multă vreme și nimeni nu a îndrăznit să o fure.', s: { obiecte: CUPA } },
  { c: 'B', poza: 'arata', t: 'În o mie patru sute șaizeci și doi, sultanul Mahomed al Doilea a venit cu o oaste mult mai mare. Vlad a pornit un atac de noapte, care i-a surprins pe otomani. Avea și o cetate pe un vârf de munte, deasupra Argeșului: cetatea Poenari.', s: { obiecte: NOAPTE } },
  { c: 'B', poza: 'arata', t: 'Într-un document scris de Vlad în o mie patru sute cincizeci și nouă apare pentru prima dată numele orașului București. Spunem că atunci este prima atestare documentară a Bucureștiului.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Ce înseamnă „prima atestare documentară” a unui oraș?', var: ['prima dată când apare numele lui într-un document', 'ziua în care s-a construit prima casă', 'ziua în care a devenit capitală'], corect: 'prima dată când apare numele lui într-un document', bine: 'Bravo! Orașul exista probabil și înainte, dar documentul lui Vlad este primul care îl pomenește.', rau: 'Atestarea documentară este prima dată când numele apare scris într-un document. Orașul putea exista și mai demult.' }, s: { obiecte: BUC } },
  { c: 'B', poza: 'arata', t: 'Ștefan cel Mare a devenit domn al Moldovei în o mie patru sute cincizeci și șapte și a domnit patruzeci și șapte de ani, până în o mie cinci sute patru. A fost una dintre cele mai lungi domnii din istoria noastră.', s: { obiecte: STEFAN } },
  { c: 'B', poza: 'arata', t: 'Ca să apere Moldova, a întărit cetățile, ca Suceava, capitala țării, și Neamțul. Le-a făcut zidurile mai groase și mai înalte. În spatele lor, chiar și o oaste mică putea rezista mult timp.', s: { obiecte: CETATI } },
  { c: 'B', poza: 'arata', t: 'Cea mai mare victorie a lui a fost la Vaslui, în o mie patru sute șaptezeci și cinci. Pe o ceață deasă, oastea Moldovei a apărat țara în fața unei oștiri otomane mult mai mari. Vestea a ajuns în toată Europa.', s: { obiecte: VASLUI } },
  { c: 'B', q: { text: 'Ce i-a ajutat pe moldoveni la Vaslui?', var: ['ceața deasă', 'zăpada mare', 'un pod de piatră'], corect: 'ceața deasă', bine: 'Corect! Ceața a ascuns oastea lui Ștefan, iar Moldova a câștigat.', rau: 'La Vaslui a fost o ceață foarte deasă, care a ascuns oastea lui Ștefan.' }, s: { obiecte: VASLUI } },
  { c: 'B', poza: 'arata', t: 'Ștefan a fost și un mare ctitor. A ridicat multe biserici și mănăstiri, ca Putna și Voroneț. Tradiția spune că după fiecare luptă câștigată ridica o biserică.', s: { obiecte: CTITORII } },
  { c: 'B', poza: 'arata', t: 'Despre el s-au scris și poezii. În Muma lui Ștefan cel Mare, de Dimitrie Bolintineanu, Ștefan ajunge noaptea, obosit după o luptă pierdută, la poarta cetății. Mama lui nu-l lasă să se dea bătut și îi cere să se întoarcă să-și apere țara.', s: { obiecte: MUMA } },
  { c: 'B', q: { text: 'Ce mesaj are poezia „Muma lui Ștefan cel Mare”?', var: ['să nu renunți când e greu', 'să fugi de greutăți', 'să nu-ți asculți părinții'], corect: 'să nu renunți când e greu', bine: 'Bravo! Mama lui Ștefan îl învață să aibă curaj și să nu se dea bătut.', rau: 'Mama lui Ștefan îi cere să nu se dea bătut. Mesajul este: nu renunța când e greu.' }, s: { obiecte: MUMA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului, cu pasul de un deceniu. Ștefan devine domn în o mie patru sute cincizeci și șapte, iar doi ani mai târziu apare numele Bucureștiului.', s: { obiecte: [AXA, ...S57(true), ...B59(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu atacul de noapte al lui Vlad, din o mie patru sute șaizeci și doi, și Vasluiul, din o mie patru sute șaptezeci și cinci.', s: { obiecte: [AXA, ...S57(), ...B59(), ...N62(true), ...V75(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la începutul domniei lui Ștefan (1457) până la Vaslui (1475)?', rostit: 'Câți ani au trecut de la începutul domniei lui Ștefan, în o mie patru sute cincizeci și șapte, până la Vaslui, în o mie patru sute șaptezeci și cinci?', var: [18, 28, 12], corect: 18, bine: 'Corect! O mie patru sute șaptezeci și cinci minus o mie patru sute cincizeci și șapte fac optsprezece ani.', rau: 'Scădem: o mie patru sute șaptezeci și cinci minus o mie patru sute cincizeci și șapte fac optsprezece ani.' }, s: { obiecte: [AXA, ...S57(true), ...B59(), ...N62(), ...V75(true), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Domnia lui Ștefan se încheie în o mie cinci sute patru, deja în secolul al șaisprezecelea. Deci Ștefan a domnit în două secole!', s: { obiecte: [AXA, ...S57(true), ...B59(), ...N62(), ...V75(), ...S04(true), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm: ce ține de Vlad și ce ține de Ștefan? Cupa de aur, Poenari, Vaslui, Putna.', s: { obiecte: SORT } },
  { c: 'B', q: { text: 'Cetatea Poenari este legată de:', var: ['Vlad Țepeș', 'Ștefan cel Mare'], corect: 'Vlad Țepeș', bine: 'Bravo! Poenari este cetatea lui Vlad, deasupra Argeșului. Ale lui Ștefan sunt Vaslui și Putna.', rau: 'Poenari este cetatea lui Vlad, pe Valea Argeșului. Ștefan e legat de Vaslui și Putna.' }, s: { obiecte: cu(SORT, 'o3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Dracula din romanele și filmele de groază este un personaj inventat de un scriitor străin, care a împrumutat doar numele. Vlad cel adevărat a fost un domn al Țării Românești, care și-a apărat țara.', s: { obiecte: DRACULA } },
  { c: 'B', q: { text: 'Dracula din romanele de groază este:', var: ['un personaj inventat', 'o sursă istorică despre Vlad'], corect: 'un personaj inventat', bine: 'Corect! Un roman de groază nu este o sursă istorică. Despre Vlad aflăm din documente și cronici.', rau: 'Romanul de groază e o poveste inventată. Despre Vlad cel adevărat aflăm din documente și cronici.' }, s: { obiecte: DRACULA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: poezia lui Bolintineanu nu este o cronică. Poetul a imaginat cuvintele mamei. Ne arată însă ceva adevărat: chiar și marii domni au pierdut uneori, dar nu au renunțat.', s: { obiecte: MUMA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: legenda cupei de aur este o legendă, nu un fapt dovedit. Ea ne spune însă cum și-au amintit oamenii de domnia lui Vlad: ca de o vreme cu ordine și fără hoți.', s: { obiecte: CUPA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce putem învăța noi de la Ștefan și de la mama lui? Să nu renunțăm când ceva nu ne iese din prima. Și noi avem bătăliile noastre, mai mici: un test greu, o problemă de matematică, un sport nou.', s: { obiecte: CURAJ } },
  { c: 'B', q: { text: 'Ai luat o notă mică la un test. Ce ar face un elev cu curaj?', var: ['exersează și încearcă din nou', 'renunță la materia aceea', 'ascunde caietul'], corect: 'exersează și încearcă din nou', bine: 'Foarte bine! Asta e curajul adevărat: să nu te dai bătut.', rau: 'Renunțarea nu ajută. Curajul înseamnă să exersezi și să încerci din nou.' }, s: { obiecte: cu(CURAJ, 'k3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când mi se pare greu, o să mă gândesc la Ștefan și o să mai încerc o dată!' },
  { c: 'B', poza: 'arata', t: 'Așa da! Iar când treci prin București, amintește-ți că primul document care pomenește orașul a fost scris de Vlad. Istoria e mai aproape decât credem.', s: { obiecte: BUC } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi domni.', s: { obiecte: [], card: { titlu: '⭐ Vlad Țepeș și Ștefan cel Mare', randuri: ['Vlad: Țara Românească; sever cu hoții; atacul de noapte, 1462; Poenari.', '1459: prima atestare documentară a Bucureștiului.', 'Ștefan: Moldova, 1457 – 1504; cetăți întărite; Vaslui, 1475.', 'Ctitorii: Putna, Voroneț. Poezie: „Muma lui Ștefan cel Mare”.', 'Dracula din romane e inventat; legenda nu e dovadă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vlad Țepeș: Țara Românească. Ștefan cel Mare: Moldova.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce țară a condus Ștefan cel Mare?', null, 'Moldova', ['Țara Românească', 'Transilvania'], 'Ștefan cel Mare a fost domn al Moldovei.'),
    b('Ce lăsase Vlad lângă fântână, în legendă?', null, 'o cupă de aur', ['o sabie', 'o hartă'], 'Nimeni nu a îndrăznit să fure cupa de aur.'),
    b('Care era capitala Moldovei pe vremea lui Ștefan?', null, 'Suceava', ['Iași', 'București'], 'Cetatea Sucevei era capitala lui Ștefan.'),
    // mediu
    e('În ce an apare prima dată numele Bucureștiului?', null, 1459, [1457, 1504], 'Într-un document al lui Vlad, din o mie patru sute cincizeci și nouă.'),
    e('Ce mănăstire NU este ctitoria lui Ștefan cel Mare?', null, 'Cozia', ['Putna', 'Voroneț'], 'Cozia este ctitoria lui Mircea cel Bătrân.'),
    e('De ce semna Vlad „Drăculea”?', null, 'era fiul lui Vlad Dracul', ['era un personaj de roman', 'iubea noaptea'], 'Drăculea înseamnă fiul lui Dracul.'),
    // de gândire
    e('Ștefan a domnit între 1457 și 1504. În câte secole a domnit?', 'Ștefan a domnit între o mie patru sute cincizeci și șapte și o mie cinci sute patru. În câte secole a domnit?', 'în două', ['într-unul', 'în trei'], 'O mie patru sute cincizeci și șapte e în secolul al cincisprezecelea, o mie cinci sute patru în al șaisprezecelea.'),
    e('Un roman de groază despre Dracula este o sursă istorică despre Vlad?', null, 'nu, e o poveste inventată', ['da, e cea mai bună sursă', 'da, dacă are multe pagini'], 'Despre Vlad aflăm din documente și cronici, nu din romane de groază.'),
  ];
}
