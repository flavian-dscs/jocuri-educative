// Istorie, clasa a IV-a (varianta Integrală): Vlad Țepeș și Ștefan cel Mare — toată lecția de la școală, spusă concis.
// Ce știm deja: secolul al XV-lea, cele trei țări, Imperiul Otoman (Constantinopol, 1453), tributul, cetatea de scaun
// (Târgoviște, Suceava); Vlad și Ștefan, veri și aliați (1457). Vlad Țepeș: fiul lui Vlad Dracul (ordinul cu dragonul,
// „Drăculea”), nepotul lui Mircea cel Bătrân, ostatic la curtea sultanului, sever cu hoții și necinstiții, legenda cupei
// de aur. Vlad își apără țara: refuzul tributului, 1462, Mahomed al II-lea, atacul de noapte de lângă Târgoviște, cetatea
// Poenari, prima atestare documentară a Bucureștiului (1459). Ștefan cel Mare: fiul lui Bogdan al II-lea, domn al
// Moldovei 1457 – 1504 (47 de ani), cetăți întărite (Suceava, Neamț, Cetatea Albă), Vaslui (1475), Războieni (1476) și
// cetățile care au rezistat. Ctitorii (Putna, Voroneț), cronicari (Grigore Ureche, Ion Neculce), „Muma lui Ștefan cel
// Mare” (Bolintineanu), „Apus de soare” (Delavrancea). Exersăm: axa timpului, socoteli de ani, două secole, cui aparține
// fapta. Capcane: Dracula din romane, poezia nu e cronică, legenda cupei. Aplicăm: curajul de a nu renunța.
// Fără pedepse descrise și fără descrieri de lupte. Varianta De bază: cl4-istorie-vlad-stefan. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-vlad-stefan-integral', baza: 'cl4-istorie-vlad-stefan', titlu: 'Vlad Țepeș și Ștefan cel Mare', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-vlad-stefan'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Vlad Țepeș', 'Vlad își apără țara', 'Ștefan cel Mare', 'Ctitorii și scrieri', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '🦅', 'Vlad Țepeș', 160, 140, 100), ob('s2', '🐂', 'Ștefan cel Mare', 464, 140, 100), et('s3', 'secolul al XV-lea', 312, 290, '#fde68a', 22)];
const TARI = [et('t1', 'Transilvania', 250, 70, '#fde68a', 20), et('t2', 'Moldova: Ștefan', 490, 100, '#bbf7d0', 20), et('t3', 'Țara Românească: Vlad', 290, 170, '#bfdbfe', 20), et('t4', '🌙 1453: otomanii cuceresc Constantinopolul', 312, 280, '#fecaca', 18)];
const SCAUN = [ob('sc1', '🏰', 'Târgoviște: Țara Românească', 160, 130, 90), ob('sc2', '🏰', 'Suceava: Moldova', 464, 130, 90), et('sc3', 'CETATE DE SCAUN: orașul de unde domnul conducea țara', 312, 290, '#fffbea', 17)];
const VERI = [ob('ve1', '🦅', 'Vlad', 160, 130, 90), ob('ve2', '🤝', 'veri și aliați', 312, 130, 70), ob('ve3', '🐂', 'Ștefan', 464, 130, 90), et('ve4', '1457: Vlad îl ajută pe Ștefan să devină domn', 312, 290, '#bbf7d0', 19)];

// Vlad Țepeș
const VLAD = [ob('v1', '🐉', 'Vlad Dracul, tatăl', 112, 130, 80), ob('v2', '🦅', 'Vlad Drăculea, fiul', 312, 130, 80), ob('v3', '👑', 'nepotul lui Mircea cel Bătrân', 512, 130, 80), et('v4', 'Drăculea = fiul lui Dracul', 312, 290, '#fde68a', 20)];
const OSTATIC = [ob('os1', '🏯', 'la curtea sultanului', 160, 130, 90), ob('os2', '📜', 'OSTATIC: garanție', 464, 130, 90), et('os3', 'tânărul Vlad a cunoscut bine obiceiurile otomanilor', 312, 290, '#fffbea', 18)];
const ORDINE = [ob('o1', '⚖️', 'foarte sever cu hoții', 112, 130, 80), ob('o2', '🚫', 'și cu necinstiții', 312, 130, 80), ob('o3', '🏰', 'cetatea de scaun: Târgoviște', 512, 130, 80), et('o4', 'voia o țară cu ordine și puternică', 312, 290, '#fde68a', 20)];
const CUPA = [ob('c1', '⛲', 'fântâna', 160, 130, 100), ob('c2', '🏆', 'cupa de aur', 464, 130, 100), et('c3', 'nimeni n-a furat-o', 312, 290, '#bbf7d0', 22)];

// Vlad își apără țara
const NOAPTE = [ob('n1', '💰', 'refuză tributul', 112, 130, 80), ob('n2', '🌙', 'atacul de noapte, 1462', 312, 130, 80), ob('n3', '🛡️', 'sultanul se retrage', 512, 130, 80), et('n4', 'o oaste mică, dar curajoasă și isteață', 312, 290, '#fde68a', 19)];
const POENARI = [ob('pn1', '🏰', 'cetatea Poenari', 160, 130, 100), ob('pn2', '⛰️', 'pe un vârf de munte, deasupra Argeșului', 464, 130, 90), et('pn3', 'o cetate greu de cucerit', 312, 290, '#bbf7d0', 20)];
const BUC = [ob('b1', '📜', 'document scris în 1459', 160, 130, 90), ob('b2', '🏙️', 'București', 464, 130, 90), et('b3', 'PRIMA ATESTARE DOCUMENTARĂ a Bucureștiului', 312, 270, '#fde68a', 18), et('b4', '= prima dată când numele apare într-un document', 312, 320, '#fffbea', 17)];

// Ștefan cel Mare
const STEFAN = [ob('f1', '🐂', 'Ștefan, fiul lui Bogdan al II-lea', 160, 130, 90), ob('f2', '⏳', '47 de ani de domnie', 464, 130, 90), et('f3', 'domn al Moldovei: 1457 – 1504', 312, 290, '#fde68a', 20)];
const CETATI = [ob('t5', '🏰', 'Suceava, capitala', 112, 130, 80), ob('t6', '🏰', 'cetatea Neamț', 312, 130, 80), ob('t7', '🏰', 'Cetatea Albă', 512, 130, 80), et('t8', 'ziduri mai groase și mai înalte', 312, 290, '#bbf7d0', 20)];
const VASLUI = [ob('w1', '🛡️', 'Vaslui, 1475', 160, 130, 100), ob('w2', '🌫️', 'ceață deasă', 464, 130, 100), et('w3', 'o mare victorie a Moldovei; vestea, în toată Europa', 312, 290, '#fde68a', 18)];
const RAZBOIENI = [ob('rz1', '🌙', '1476: vine chiar sultanul', 112, 130, 80), ob('rz2', '😔', 'Războieni: Ștefan pierde', 312, 130, 80), ob('rz3', '🏰', 'cetățile rezistă', 512, 130, 80), et('rz4', 'oastea otomană pleacă; Ștefan nu renunță', 312, 290, '#bbf7d0', 19)];

// Ctitorii și scrieri
const CTITORII = [ob('p1', '⛪', 'Putna', 160, 130, 100), ob('p2', '⛪', 'Voroneț', 464, 130, 100), et('p3', 'ctitorii ale lui Ștefan cel Mare', 312, 270, '#bbf7d0', 20), et('p4', 'tradiția: o biserică după fiecare victorie', 312, 320, '#fffbea', 17)];
const CRONICARI = [ob('cr1', '📖', 'Grigore Ureche', 160, 130, 90), ob('cr2', '📖', 'Ion Neculce: legende', 464, 130, 90), et('cr3', 'cronicari ai Moldovei', 312, 290, '#fde68a', 20)];
const MUMA = [ob('u1', '🏰', 'la poarta cetății, noaptea', 160, 130, 90), ob('u2', '👵', 'mama lui Ștefan', 464, 130, 90), et('u3', 'Bolintineanu: „Muma lui Ștefan cel Mare”', 312, 290, '#fffbea', 18)];
const APUS = [ob('ap1', '🎭', 'Delavrancea: „Apus de soare”', 312, 110, 100), et('ap2', '„Moldova n-a fost a strămoșilor mei,', 312, 240, '#fffbea', 17), et('ap3', 'n-a fost a mea și nu e a voastră,', 312, 280, '#fffbea', 17), et('ap4', 'ci a urmașilor voștri...”', 312, 320, '#fffbea', 17)];

// Exersăm: axa 1450 – 1510, pas de un deceniu
const X1 = 40, P1 = 90, x1 = (an) => Math.round(X1 + ((an - 1450) / 10) * P1);
const AXA = { k: 'axa', img: axaImg(['1450', '1460', '1470', '1480', '1490', '1500', '1510'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const S57 = (l = false) => pe('s57', '🐂', '1457', x1(1457) - 10, l), B59 = (l = false) => pe('b59', '📜', '1459', x1(1459) + 14, l, 150), N62 = (l = false) => pe('n62', '🌙', '1462', x1(1462) + 18, l), V75 = (l = false) => pe('v75', '🛡️', '1475', x1(1475), l), S04 = (l = false) => pe('s04', '🏁', '1504', x1(1504), l);
const LEG = [et('l1', '1457: Ștefan devine domn', 440, 36, '#fffbea', 15), et('l2', '1459: apare numele Bucureștiului', 440, 70, '#fffbea', 15), et('l3', '1462: atacul de noapte al lui Vlad', 440, 104, '#fffbea', 15), et('l4', '1475: Vaslui', 440, 138, '#fffbea', 15)];
const SORT = [et('o1', 'cupa de aur', 160, 70, '#ffffff', 19), et('o2', 'Vaslui', 460, 70, '#ffffff', 19), et('o3', 'Poenari', 160, 140, '#ffffff', 19), et('o4', 'Putna', 460, 140, '#ffffff', 19), et('o5', 'VLAD', 160, 250, '#bfdbfe', 24), et('o6', 'ȘTEFAN', 460, 250, '#bbf7d0', 24)];

// Capcane și Aplicăm
const DRACULA = [ob('d1', '🦅', 'Vlad: un domn adevărat', 160, 130, 90), ob('d2', '📕', 'Dracula: personaj inventat', 464, 130, 90), et('d3', 'romanul de groază nu e o sursă istorică', 312, 290, '#fecaca', 19)];
const CURAJ = [ob('k1', '📝', 'un test greu', 112, 130, 80), ob('k2', '💪', 'nu renunț', 312, 130, 80), ob('k3', '📚', 'exersez din nou', 512, 130, 80), et('k4', 'curajul de a nu te da bătut', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre doi domni vestiți din secolul al cincisprezecelea: Vlad Țepeș și Ștefan cel Mare. Vom afla ce au făcut, ce s-a scris despre ei și cum deosebim povestea de istorie.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Au trăit în aceeași țară?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu. Vlad a domnit în Țara Românească, iar Ștefan în Moldova. Amândoi au trăit în vremea în care Imperiul Otoman devenea tot mai puternic. În o mie patru sute cincizeci și trei, otomanii cuceriseră chiar Constantinopolul.', s: { obiecte: TARI } },
  { c: 'B', q: { text: 'Ce țară a condus Vlad Țepeș?', var: ['Țara Românească', 'Moldova', 'Transilvania'], corect: 'Țara Românească', bine: 'Corect! Vlad a domnit în Țara Românească, iar Ștefan în Moldova.', rau: 'Moldova a fost condusă de Ștefan cel Mare. Vlad a domnit în Țara Românească.' }, s: { obiecte: cu(TARI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare domn avea o cetate de scaun, adică orașul de unde conducea țara. În vremea lui Vlad, cetatea de scaun a Țării Românești era Târgoviște, iar a Moldovei, pe vremea lui Ștefan, era Suceava.', s: { obiecte: SCAUN } },
  { c: 'B', q: { text: 'Care era cetatea de scaun a Moldovei pe vremea lui Ștefan?', var: ['Suceava', 'Târgoviște', 'București'], corect: 'Suceava', bine: 'Bravo! Ștefan conducea Moldova de la Suceava.', rau: 'Târgoviște era cetatea de scaun a lui Vlad. Ștefan conducea Moldova de la Suceava.' }, s: { obiecte: cu(SCAUN, 'sc2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Vlad și Ștefan se cunoșteau?' },
  { c: 'B', poza: 'arata', t: 'Da! Erau veri. În o mie patru sute cincizeci și șapte, Vlad l-a ajutat pe Ștefan, cu oaste, să devină domn al Moldovei.', s: { obiecte: VERI } },

  // Vlad Țepeș
  { cap: 2, c: 'B', poza: 'arata', t: 'Vlad era fiul domnului Vlad Dracul și nepotul lui Mircea cel Bătrân. Tatăl lui făcea parte dintr-un ordin de cavaleri care avea ca semn un dragon. De aici numele Dracul. Fiul semna uneori Drăculea, adică fiul lui Dracul.', s: { obiecte: VLAD } },
  { c: 'B', poza: 'arata', t: 'În tinerețe, Vlad a trăit câțiva ani la curtea sultanului, ca ostatic, adică trimis acolo ca garanție că tatăl lui va respecta înțelegerea cu sultanul. Așa a cunoscut bine obiceiurile otomanilor.', s: { obiecte: OSTATIC } },
  { c: 'B', poza: 'arata', t: 'Ca domn, Vlad a fost foarte sever cu hoții, cu necinstiții și cu boierii care nu ascultau de el. Voia o țară cu ordine și puternică. Supranumele Țepeș i-a fost dat mai târziu, din cauza pedepselor lui foarte aspre.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'O legendă spune că Vlad a lăsat o cupă de aur lângă o fântână, ca oricine să bea apă din ea. Cupa a stat acolo multă vreme și nimeni nu a îndrăznit să o fure.', s: { obiecte: CUPA } },
  { c: 'B', q: { text: 'Ce ne arată legenda cupei de aur?', var: ['că în țară era ordine și nimeni nu fura', 'că Vlad era foarte bogat', 'că fântânile erau din aur'], corect: 'că în țară era ordine și nimeni nu fura', bine: 'Corect! Așa și-au amintit oamenii domnia lui Vlad: o vreme cu ordine.', rau: 'Legenda nu vorbește despre bogăție. Ne arată că oamenii își aminteau domnia lui Vlad ca o vreme fără hoți.' }, s: { obiecte: CUPA } },
  { c: 'B', q: { text: 'De ce semna Vlad „Drăculea”?', rostit: 'De ce semna Vlad Drăculea?', var: ['era fiul lui Vlad Dracul', 'era un personaj de roman', 'îi plăcea noaptea'], corect: 'era fiul lui Vlad Dracul', bine: 'Bravo! Drăculea înseamnă fiul lui Dracul.', rau: 'Drăculea înseamnă fiul lui Dracul: tatăl lui era Vlad Dracul.' }, s: { obiecte: cu(VLAD, 'v4', { lumina: true }) } },

  // Vlad își apără țara
  { cap: 3, c: 'B', poza: 'arata', t: 'Vlad a refuzat să mai plătească tributul. În o mie patru sute șaizeci și doi, sultanul Mahomed al Doilea, cel care cucerise Constantinopolul, a venit cu o oaste mult mai mare. Vlad a golit satele din calea ei și a ascuns hrana, ca oastea dușmană să nu găsească hrană.', s: { obiecte: cu(NOAPTE, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi, lângă Târgoviște, a pornit un atac de noapte, care i-a surprins pe otomani. Până la urmă, sultanul s-a retras din țară.', s: { obiecte: NOAPTE } },
  { c: 'B', q: { text: 'Ce fel de atac a pornit Vlad în 1462?', rostit: 'Ce fel de atac a pornit Vlad în o mie patru sute șaizeci și doi?', var: ['un atac de noapte', 'un atac pe mare', 'un atac în ceață, la Vaslui'], corect: 'un atac de noapte', bine: 'Corect! Atacul de noapte i-a surprins pe otomani.', rau: 'Vasluiul ține de Ștefan cel Mare. Vlad a pornit un atac de noapte, lângă Târgoviște.' }, s: { obiecte: cu(NOAPTE, 'n2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vlad a avut și o cetate pe un vârf de munte, deasupra râului Argeș: cetatea Poenari. Era foarte greu de cucerit, iar ruinele ei se pot vizita și azi.', s: { obiecte: POENARI } },
  { c: 'B', poza: 'arata', t: 'Într-un document scris de Vlad în o mie patru sute cincizeci și nouă apare pentru prima dată numele orașului București. Spunem că acesta este prima atestare documentară a Bucureștiului.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Ce înseamnă „prima atestare documentară” a unui oraș?', rostit: 'Ce înseamnă prima atestare documentară a unui oraș?', var: ['prima dată când apare numele lui într-un document', 'ziua în care s-a construit prima casă', 'ziua în care a devenit capitală'], corect: 'prima dată când apare numele lui într-un document', bine: 'Bravo! Orașul exista probabil și înainte, dar documentul lui Vlad este primul care îl pomenește.', rau: 'Atestarea documentară este prima dată când numele apare scris într-un document. Orașul putea exista și mai demult.' }, s: { obiecte: cu(BUC, 'b4', { lumina: true }) } },

  // Ștefan cel Mare
  { cap: 4, c: 'B', poza: 'arata', t: 'Ștefan, fiul lui Bogdan al Doilea, a devenit domn al Moldovei în o mie patru sute cincizeci și șapte și a domnit până în o mie cinci sute patru: patruzeci și șapte de ani! A fost una dintre cele mai lungi domnii din istoria noastră.', s: { obiecte: STEFAN } },
  { c: 'B', poza: 'arata', t: 'Ca să apere Moldova, a întărit cetățile, ca Suceava, Neamțul și Cetatea Albă. Le-a făcut zidurile mai groase și mai înalte. În spatele lor, chiar și o oaste mică putea rezista mult timp.', s: { obiecte: CETATI } },
  { c: 'B', q: { text: 'Câți ani a domnit Ștefan cel Mare?', var: [47, 27, 7], corect: 47, bine: 'Corect! De la o mie patru sute cincizeci și șapte până la o mie cinci sute patru: patruzeci și șapte de ani.', rau: 'Ștefan a domnit de la o mie patru sute cincizeci și șapte până la o mie cinci sute patru, adică patruzeci și șapte de ani.' }, s: { obiecte: cu(STEFAN, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cea mai mare victorie a lui a fost la Vaslui, în o mie patru sute șaptezeci și cinci. Pe o ceață deasă, oastea Moldovei și-a apărat țara în fața unei oștiri otomane mult mai mari. Vestea a ajuns în toată Europa.', s: { obiecte: VASLUI } },
  { c: 'B', q: { text: 'Ce i-a ajutat pe moldoveni la Vaslui?', var: ['ceața deasă', 'zăpada mare', 'un pod de piatră'], corect: 'ceața deasă', bine: 'Corect! Ceața a ascuns oastea lui Ștefan, iar Moldova a câștigat.', rau: 'La Vaslui a fost o ceață foarte deasă, care a ascuns oastea lui Ștefan.' }, s: { obiecte: VASLUI } },
  { c: 'B', poza: 'arata', t: 'Anul următor a venit chiar sultanul Mahomed al Doilea. La Războieni, Ștefan a pierdut lupta. Dar cetățile întărite, ca Suceava și Neamțul, au rezistat, iar oastea otomană a plecat din Moldova. Ștefan nu a renunțat.', s: { obiecte: RAZBOIENI } },
  { c: 'B', q: { text: 'Ce a salvat Moldova după lupta pierdută de la Războieni?', var: ['cetățile întărite au rezistat', 'Ștefan a plătit un tribut uriaș', 'a venit iarna peste noapte'], corect: 'cetățile întărite au rezistat', bine: 'Bravo! Zidurile groase ale cetăților au rezistat, iar oastea otomană a plecat.', rau: 'Cetățile întărite de Ștefan, ca Suceava și Neamțul, au rezistat. Așa a fost salvată Moldova.' }, s: { obiecte: cu(RAZBOIENI, 'rz3', { lumina: true }) } },

  // Ctitorii și scrieri
  { cap: 5, c: 'B', poza: 'arata', t: 'Ștefan a fost și un mare ctitor. A ridicat multe biserici și mănăstiri, ca Putna și Voroneț. Tradiția spune că după fiecare victorie ridica o biserică.', s: { obiecte: CTITORII } },
  { c: 'B', poza: 'arata', t: 'Despre Ștefan au scris cronicarii Moldovei, ca Grigore Ureche. Ion Neculce a adunat și legende despre el. Mai târziu, scriitorii i-au dedicat poezii și piese de teatru.', s: { obiecte: CRONICARI } },
  { c: 'B', poza: 'arata', t: 'În poezia Muma lui Ștefan cel Mare, de Dimitrie Bolintineanu, Ștefan ajunge noaptea, obosit după o luptă pierdută, la poarta cetății. Mama lui nu-l lasă să se dea bătut și îi cere să se întoarcă să-și apere țara.', s: { obiecte: MUMA } },
  { c: 'B', poza: 'arata', t: 'În piesa de teatru Apus de soare, de Barbu Ștefănescu Delavrancea, Ștefan spune că Moldova nu este a lui, ci a urmașilor și a urmașilor urmașilor. Adică țara trebuie păstrată pentru cei care vin după noi.', s: { obiecte: APUS } },
  { c: 'B', q: { text: 'Ce mesaj are poezia „Muma lui Ștefan cel Mare”?', rostit: 'Ce mesaj are poezia Muma lui Ștefan cel Mare?', var: ['să nu renunți când e greu', 'să fugi de greutăți', 'să nu-ți asculți părinții'], corect: 'să nu renunți când e greu', bine: 'Bravo! Mama lui Ștefan îl învață să aibă curaj și să nu se dea bătut.', rau: 'Mama lui Ștefan îi cere să nu se dea bătut. Mesajul este: nu renunța când e greu.' }, s: { obiecte: MUMA } },
  { c: 'B', q: { text: 'Care mănăstire este ctitoria lui Ștefan cel Mare?', var: ['Putna', 'Cozia', 'Curtea de Argeș'], corect: 'Putna', bine: 'Corect! Putna și Voroneț sunt ctitorii ale lui Ștefan. Cozia este a lui Mircea cel Bătrân.', rau: 'Cozia a fost ridicată de Mircea cel Bătrân. Ctitoriile lui Ștefan sunt Putna și Voroneț.' }, s: { obiecte: CTITORII } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului, cu pasul de un deceniu. Ștefan devine domn în o mie patru sute cincizeci și șapte, iar doi ani mai târziu apare numele Bucureștiului.', s: { obiecte: [AXA, ...S57(true), ...B59(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu atacul de noapte al lui Vlad, din o mie patru sute șaizeci și doi, și Vasluiul, din o mie patru sute șaptezeci și cinci.', s: { obiecte: [AXA, ...S57(), ...B59(), ...N62(true), ...V75(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la începutul domniei lui Ștefan (1457) până la Vaslui (1475)?', rostit: 'Câți ani au trecut de la începutul domniei lui Ștefan, în o mie patru sute cincizeci și șapte, până la Vaslui, în o mie patru sute șaptezeci și cinci?', var: [18, 28, 12], corect: 18, bine: 'Corect! O mie patru sute șaptezeci și cinci minus o mie patru sute cincizeci și șapte fac optsprezece ani.', rau: 'Scădem: o mie patru sute șaptezeci și cinci minus o mie patru sute cincizeci și șapte fac optsprezece ani.' }, s: { obiecte: [AXA, ...S57(true), ...B59(), ...N62(), ...V75(true), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Domnia lui Ștefan se încheie în o mie cinci sute patru, deja în secolul al șaisprezecelea. Deci Ștefan a domnit în două secole! Acum sortăm: ce ține de Vlad și ce ține de Ștefan? Cupa de aur, Poenari, Vaslui, Putna.', s: { obiecte: SORT } },
  { c: 'B', q: { text: 'Cetatea Poenari este legată de:', var: ['Vlad Țepeș', 'Ștefan cel Mare'], corect: 'Vlad Țepeș', bine: 'Bravo! Poenari este cetatea lui Vlad, deasupra Argeșului. Ale lui Ștefan sunt Vaslui și Putna.', rau: 'Poenari este cetatea lui Vlad, pe Valea Argeșului. Ștefan e legat de Vaslui și Putna.' }, s: { obiecte: cu(SORT, 'o3', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Dracula din romanele și filmele de groază este un personaj inventat de un scriitor străin, care a împrumutat doar numele. Vlad cel adevărat a fost un domn al Țării Românești, care și-a apărat țara.', s: { obiecte: DRACULA } },
  { c: 'B', q: { text: 'Dracula din romanele de groază este:', var: ['un personaj inventat', 'o sursă istorică despre Vlad'], corect: 'un personaj inventat', bine: 'Corect! Un roman de groază nu este o sursă istorică. Despre Vlad aflăm din documente și cronici.', rau: 'Romanul de groază e o poveste inventată. Despre Vlad cel adevărat aflăm din documente și cronici.' }, s: { obiecte: DRACULA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: poezia lui Bolintineanu și piesa lui Delavrancea nu sunt cronici. Scriitorii au imaginat cuvintele. A treia capcană: legenda cupei de aur nu este un fapt dovedit. Ne arată însă cum și-au amintit oamenii acele vremuri.', s: { obiecte: MUMA } },
  { c: 'B', q: { text: '„Cupa de aur a stat lângă fântână și nimeni n-a furat-o.” Este:', rostit: 'Cupa de aur a stat lângă fântână și nimeni n-a furat-o. Este:', var: ['o legendă', 'un fapt dovedit'], corect: 'o legendă', bine: 'Bravo! Este o legendă: ne spune cum și-au amintit oamenii domnia lui Vlad.', rau: 'Nimeni nu poate dovedi povestea cupei. Este o legendă despre domnia lui Vlad.' }, s: { obiecte: CUPA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ce putem învăța noi de la Ștefan și de la mama lui? Să nu renunțăm când ceva nu ne iese din prima. Și noi avem încercările noastre: un test greu, o problemă de matematică, un sport nou.', s: { obiecte: CURAJ } },
  { c: 'B', q: { text: 'Ai luat o notă mică la un test. Ce ar face un elev cu curaj?', var: ['exersează și încearcă din nou', 'renunță la materia aceea', 'ascunde caietul'], corect: 'exersează și încearcă din nou', bine: 'Foarte bine! Asta e curajul adevărat: să nu te dai bătut.', rau: 'Renunțarea nu ajută. Curajul înseamnă să exersezi și să încerci din nou.' }, s: { obiecte: cu(CURAJ, 'k3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când mi se pare greu, o să mă gândesc la Ștefan și o să mai încerc o dată!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Vlad Țepeș și Ștefan cel Mare.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Vlad Țepeș: domn al Țării Românești, fiul lui Vlad Dracul („Drăculea”); sever cu hoții.', 'Legenda cupei de aur; 1462: atacul de noapte; cetatea Poenari.', '1459: prima atestare documentară a Bucureștiului, într-un document al lui Vlad.', 'Ștefan cel Mare: domn al Moldovei 1457 – 1504 (47 de ani); cetate de scaun: Suceava.', 'Cetăți întărite; Vaslui, 1475; Războieni, 1476: cetățile rezistă.', 'Ctitorii: Putna, Voroneț. „Muma lui Ștefan cel Mare” (Bolintineanu), „Apus de soare” (Delavrancea).', 'Dracula din romane e inventat; legenda și poezia nu sunt dovezi.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['cetate de scaun: orașul de unde domnul conducea țara', 'ostatic: om ținut ca garanție că o înțelegere se respectă', 'atestare documentară: prima pomenire într-un document', 'ctitorie: biserică sau mănăstire ridicată de cineva', 'supranume: nume dat în plus, după fapte'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Vlad Țepeș a fost domn al Țării Românești, cu cetatea de scaun la Târgoviște; era fiul lui Vlad Dracul și semna „Drăculea”.',
    'Vlad a fost foarte sever cu hoții și necinstiții (legenda cupei de aur). În 1462 a pornit atacul de noapte împotriva oștii sultanului.',
    'Într-un document al lui Vlad din 1459 apare prima dată numele Bucureștiului.',
    'Ștefan cel Mare a fost domn al Moldovei între 1457 și 1504 (47 de ani), cu cetatea de scaun la Suceava.',
    'Ștefan a întărit cetățile și a câștigat la Vaslui (1475). După Războieni (1476), cetățile au rezistat.',
    'Ștefan a ridicat mănăstiri ca Putna și Voroneț. Despre el au scris Grigore Ureche, Ion Neculce, Bolintineanu și Delavrancea.',
    'Dracula din romane este un personaj inventat. Legendele și poeziile nu sunt dovezi istorice.',
  ],
  cuvinte: [
    { cuvant: 'cetate de scaun', sens: 'orașul de unde domnul conducea țara' },
    { cuvant: 'ostatic', sens: 'om ținut ca garanție că o înțelegere va fi respectată' },
    { cuvant: 'atestare documentară', sens: 'prima pomenire a unui loc într-un document' },
    { cuvant: 'ctitorie', sens: 'biserică sau mănăstire ridicată de cineva' },
    { cuvant: 'supranume', sens: 'nume dat în plus, după faptele cuiva' },
  ],
  intrebari: [
    { q: 'Ce s-a întâmplat în 1459?', r: 'Într-un document al lui Vlad Țepeș apare prima dată numele Bucureștiului.' },
    { q: 'Cât a domnit Ștefan cel Mare și ce țară a condus?', r: 'Moldova, 47 de ani (1457 – 1504).' },
    { q: 'Ce mesaj are poezia „Muma lui Ștefan cel Mare”?', r: 'Să nu renunți când e greu și să-ți aperi țara.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vlad Țepeș: Țara Românească. Ștefan cel Mare: Moldova.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce țară a condus Ștefan cel Mare?', null, 'Moldova', ['Țara Românească', 'Transilvania'], 'Ștefan cel Mare a fost domn al Moldovei.'),
    e('Ce lăsase Vlad lângă fântână, în legendă?', null, 'o cupă de aur', ['o sabie', 'o hartă'], 'Nimeni nu a îndrăznit să fure cupa de aur.'),
    e('Care era capitala Moldovei pe vremea lui Ștefan?', null, 'Suceava', ['Iași', 'București'], 'Cetatea Sucevei era capitala lui Ștefan.'),
    e('Ce i-a ajutat pe moldoveni la Vaslui?', null, 'ceața deasă', ['un vânt puternic', 'o ploaie de vară'], 'O ceață deasă a ascuns oastea lui Ștefan.'),
    // mediu
    e('În ce an apare prima dată numele Bucureștiului?', null, 1459, [1457, 1504], 'Într-un document al lui Vlad, din o mie patru sute cincizeci și nouă.'),
    e('Ce mănăstire NU este ctitoria lui Ștefan cel Mare?', 'Ce mănăstire nu este ctitoria lui Ștefan cel Mare?', 'Cozia', ['Putna', 'Voroneț'], 'Cozia este ctitoria lui Mircea cel Bătrân.'),
    e('De ce semna Vlad „Drăculea”?', 'De ce semna Vlad Drăculea?', 'era fiul lui Vlad Dracul', ['era un personaj de roman', 'iubea noaptea'], 'Drăculea înseamnă fiul lui Dracul.'),
    e('Care era cetatea de scaun a lui Vlad?', null, 'Târgoviște', ['Suceava', 'Alba Iulia'], 'Vlad conducea Țara Românească de la Târgoviște.'),
    e('Cine a scris poezia „Muma lui Ștefan cel Mare”?', 'Cine a scris poezia Muma lui Ștefan cel Mare?', 'Dimitrie Bolintineanu', ['Mihai Eminescu', 'Grigore Ureche'], 'Poezia este scrisă de Dimitrie Bolintineanu.'),
    e('Ce rudă îi era Ștefan lui Vlad?', null, 'văr', ['frate', 'fiu'], 'Vlad și Ștefan erau veri, iar Vlad l-a ajutat pe Ștefan să devină domn.'),
    // de gândire
    e('Ștefan a domnit între 1457 și 1504. În câte secole a domnit?', 'Ștefan a domnit între o mie patru sute cincizeci și șapte și o mie cinci sute patru. În câte secole a domnit?', 'în două', ['într-unul', 'în trei'], 'O mie patru sute cincizeci și șapte e în secolul al cincisprezecelea, o mie cinci sute patru în al șaisprezecelea.'),
    e('Un roman de groază despre Dracula este o sursă istorică despre Vlad?', null, 'nu, e o poveste inventată', ['da, e cea mai bună sursă', 'da, dacă are multe pagini'], 'Despre Vlad aflăm din documente și cronici, nu din romane de groază.'),
    e('Ce a vrut să spună Delavrancea prin cuvintele lui Ștefan din „Apus de soare”?', 'Ce a vrut să spună Delavrancea prin cuvintele lui Ștefan din Apus de soare?', 'țara trebuie păstrată pentru urmași', ['țara e doar a domnului', 'țara trebuie dată vecinilor'], 'Moldova nu e a domnului, ci a urmașilor urmașilor.'),
    e('De ce a pierdut sultanul în Moldova, deși câștigase la Războieni?', null, 'cetățile întărite au rezistat', ['Ștefan i-a dat cetățile', 'Moldova nu avea cetăți'], 'Zidurile groase ale cetăților au rezistat, iar oastea otomană a plecat.'),
  ];
}
