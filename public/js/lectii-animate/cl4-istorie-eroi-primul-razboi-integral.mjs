// Istorie, clasa a IV-a (varianta Integrală): Eroi ai Primului Război Mondial — toată lecția de la școală, spusă concis.
// Eroul: om care face ceva greu și curajos pentru ceilalți. Ce știm deja: România independentă și regat (Carol I); românii
// din Transilvania și Bucovina (Austro-Ungaria) și din Basarabia (Imperiul Rus). Războiul mondial (1914 – 1918): de ce
// „mondial”, cele două tabere (Antanta; Puterile Centrale). România: neutră doi ani, intră în 1916 alături de Antanta, pentru
// unire; regele Ferdinand; anii grei, capitala la Iași, refacerea armatei (generalul Berthelot). Vara lui 1917: Mărăști
// (generalul Averescu), Mărășești (generalul Eremia Grigorescu, „Pe aici nu se trece!”), Oituz. Eroi: Ecaterina Teodoroiu
// (Vădeni, Gorj; soră de caritate, apoi sublocotenent; „eroina de la Jiu”), regina Maria („mama răniților”), surorile de
// caritate, cercetașii, oamenii de acasă. Pacea și Marea Unire (1918). Cinstirea: monumentele eroilor, monumentul de la
// Mărășești, Ziua Eroilor, ansamblul lui Brâncuși de la Târgu Jiu; purtarea la monument. Exersăm: axa 1914 – 1919.
// Capcane: 1914 ≠ 1916, Mărăști ≠ Mărășești, eroii nu sunt doar soldați. Fără descrieri de lupte și fără moarte descrisă.
// Varianta De bază: cl4-istorie-eroi-primul-razboi. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-eroi-primul-razboi-integral', baza: 'cl4-istorie-eroi-primul-razboi', titlu: 'Eroi ai Primului Război Mondial', icon: '🎖️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-eroi-primul-razboi'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Primul Război Mondial', 'România în război', 'Vara lui 1917', 'Eroi și eroine', 'Cinstirea eroilor', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '🎖️', 'eroi', 200, 140, 100), ob('s2', '🕊️', 'pace și unire', 430, 140, 100), et('s3', 'Primul Război Mondial: 1914 – 1918', 312, 290, '#fde68a', 21)];
const EROU = [ob('h1', '💪', 'curaj', 112, 130, 80), ob('h2', '🤝', 'pentru ceilalți', 312, 130, 80), ob('h3', '🛡️', 'nu se dă bătut', 512, 130, 80), et('h4', 'EROUL: face ceva greu și curajos pentru alții', 312, 290, '#bbf7d0', 19)];
const ATUNCI = [et('a1', 'România: independentă, regat', 312, 60, '#bfdbfe', 20), et('a2', 'Transilvania, Bucovina: în Austro-Ungaria', 312, 140, '#fffbea', 19), et('a3', 'Basarabia: în Imperiul Rus', 312, 200, '#fffbea', 19), et('a4', 'românii de acolo doreau unirea', 312, 290, '#fde68a', 21)];

// Primul Război Mondial
const MONDIAL = [ob('m1', '🌍', 'foarte multe țări', 170, 130, 90), ob('m2', '🗺️', 'de pe mai multe continente', 460, 130, 90), et('m3', 'MONDIAL: privește o mare parte a lumii', 312, 290, '#bbf7d0', 20)];
const TABERE = [et('t1', 'ANTANTA: Franța, Anglia, Rusia...', 312, 90, '#bbf7d0', 20), et('t2', 'PUTERILE CENTRALE: Germania, Austro-Ungaria...', 312, 170, '#fecaca', 17), et('t3', 'două tabere', 312, 270, '#fde68a', 24)];

// România în război
const INTRARE = [ob('r1', '⏸️', '1914 – 1916: neutră', 112, 130, 80), ob('r2', '🇷🇴', '1916: intră alături de Antanta', 312, 130, 80), ob('r3', '👑', 'regele Ferdinand', 512, 130, 80), et('r4', 'scopul: unirea tuturor românilor', 312, 270, '#fde68a', 20), et('r5', 'NEUTRU: care nu intră în război', 312, 320, '#fffbea', 18)];
const GREU = [ob('g1', '🏙️', 'capitala se mută la Iași', 170, 130, 90), ob('g2', '❄️', 'iarnă grea, lipsuri, boli', 460, 130, 90), et('g3', 'ani grei, dar oamenii nu s-au dat bătuți', 312, 290, '#fecaca', 19)];
const REFACERE = [ob('f1', '🛡️', 'armata se reface', 170, 130, 90), ob('f2', '🇫🇷', 'ajutor francez: generalul Berthelot', 460, 130, 90), et('f3', 'speranța nu s-a pierdut', 312, 290, '#bbf7d0', 22)];

// Vara lui 1917
const VARA = [ob('v1', '🛡️', 'Mărăști', 112, 130, 80), ob('v2', '🛡️', 'Mărășești', 312, 130, 80), ob('v3', '🛡️', 'Oituz', 512, 130, 80), et('v4', 'vara lui 1917: țara liberă e apărată', 312, 290, '#fde68a', 20)];
const GENERALI = [ob('w1', '🎖️', 'Mărăști: generalul Alexandru Averescu', 170, 120, 90), ob('w2', '🎖️', 'Mărășești: generalul Eremia Grigorescu', 460, 120, 90), et('w3', '„Pe aici nu se trece!”', 312, 280, '#bbf7d0', 26)];

// Eroi și eroine
const ECATERINA = [ob('e1', '🏡', 'Vădeni, Gorj', 112, 130, 80), ob('e2', '🩹', 'soră de caritate', 312, 130, 80), ob('e3', '🎖️', 'sublocotenent', 512, 130, 80), et('e4', 'Ecaterina Teodoroiu, „eroina de la Jiu”', 312, 290, '#fde68a', 20)];
const MARIA = [ob('q1', '👑', 'regina Maria', 170, 130, 90), ob('q2', '🏥', 'prin spitale, alături de soldați', 460, 130, 90), et('q3', '„mama răniților”', 312, 290, '#bbf7d0', 22)];
const AJUTOR = [ob('c1', '🧒', 'cercetașii', 112, 130, 80), ob('c2', '🩹', 'surorile de caritate', 312, 130, 80), ob('c3', '🧑‍🌾', 'oamenii de acasă', 512, 130, 80), et('c4', 'fiecare a ajutat cum a putut', 312, 270, '#bbf7d0', 21), et('c5', 'SORĂ DE CARITATE: îngrijea bolnavii și răniții', 312, 320, '#fffbea', 17)];

// Cinstirea eroilor
const PACE = [ob('p1', '🕊️', 'toamna lui 1918: pacea', 170, 130, 90), ob('p2', '🇷🇴', 'Marea Unire', 460, 130, 90), et('p3', 'visul pentru care au luptat s-a împlinit', 312, 290, '#fde68a', 20)];
const CINSTE = [ob('n1', '🗿', 'monumentul eroilor din localitate', 112, 130, 80), ob('n2', '🏛️', 'monumentul de la Mărășești', 312, 130, 80), ob('n3', '📅', 'Ziua Eroilor', 512, 130, 80), et('n4', 'eroii sunt cinstiți și azi', 312, 290, '#bbf7d0', 22)];
const BRANCUSI = [ob('b1', '🪑', 'Masa Tăcerii', 112, 120, 80), ob('b2', '🚪', 'Poarta Sărutului', 312, 120, 80), ob('b3', '🗼', 'Coloana fără Sfârșit', 512, 120, 80), et('b4', 'Constantin Brâncuși, Târgu Jiu', 312, 260, '#fde68a', 21), et('b5', 'unite de Calea Eroilor', 312, 312, '#fffbea', 19)];
const MONUMENT = [ob('x1', '💐', 'aducem o floare', 112, 130, 80), ob('x2', '🤫', 'vorbim încet, cu respect', 312, 130, 80), ob('x3', '📖', 'citim numele eroilor', 512, 130, 80), et('x4', 'la monumentul eroilor', 312, 290, '#fde68a', 22)];

// Exersăm: axa 1914 – 1919, pas de un an
const X1 = 50, P1 = 105, x1 = (an) => Math.round(X1 + (an - 1914) * P1);
const AXA = { k: 'axa', img: axaImg(['1914', '1915', '1916', '1917', '1918', '1919'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A14 = (l = false) => pe('a14', '🌍', 'începe războiul', x1(1914), l), A16 = (l = false) => pe('a16', '🇷🇴', 'România intră', x1(1916), l), A17 = (l = false) => pe('a17', '🛡️', 'Mărășești', x1(1917), l), A18 = (l = false) => pe('a18', '🕊️', 'pacea, Unirea', x1(1918), l);

// Capcane
const DOI_ANI = [et('k1', '1914: începe războiul', 312, 100, '#fffbea', 21), et('k2', '1916: intră și România', 312, 170, '#fffbea', 21), et('k3', 'doi ani diferiți', 312, 270, '#fecaca', 22)];
const DOUA_LOC = [et('l1', 'MĂRĂȘTI: generalul Averescu', 312, 100, '#fffbea', 21), et('l2', 'MĂRĂȘEȘTI: generalul Eremia Grigorescu', 312, 170, '#fffbea', 20), et('l3', 'două locuri diferite', 312, 270, '#fecaca', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre Primul Război Mondial, o vreme foarte grea, și despre eroii care au ajutat țara să treacă prin ea. Ei au visat la pace și la unirea tuturor românilor.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Erou e doar cel care merge la război?' },
  { c: 'B', poza: 'arata', t: 'Nu doar el. Eroul este orice om care face ceva greu și curajos pentru ceilalți. Azi vom cunoaște soldați, dar și o regină, surori care îngrijeau bolnavii și chiar copii care au fost eroi.', s: { obiecte: EROU } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: în vremea lui Carol I, România a devenit independentă, apoi regat. Dar mulți români trăiau încă în afara ei. Transilvania și Bucovina făceau parte din Austro-Ungaria, iar Basarabia, din Imperiul Rus.', s: { obiecte: ATUNCI } },
  { c: 'B', poza: 'arata', t: 'Românii de acolo vorbeau aceeași limbă și aveau aceleași obiceiuri ca frații lor din România. Și ei doreau să trăiască împreună, într-o singură țară.' },
  { c: 'B', q: { text: 'Din ce imperiu făcea parte Transilvania înainte de Marea Unire?', var: ['Austro-Ungaria', 'Imperiul Rus', 'Imperiul Roman'], corect: 'Austro-Ungaria', bine: 'Corect! Și Bucovina era tot în Austro-Ungaria. Basarabia era în Imperiul Rus.', rau: 'Basarabia era în Imperiul Rus. Transilvania și Bucovina erau în Austro-Ungaria.' }, s: { obiecte: ATUNCI } },
  { c: 'B', q: { text: 'Cine poate fi un erou?', var: ['oricine face ceva greu și curajos pentru alții', 'doar un rege', 'doar cine e foarte puternic'], corect: 'oricine face ceva greu și curajos pentru alții', bine: 'Bravo! Și un copil poate fi erou.', rau: 'Eroul nu e doar regele sau cel puternic. E oricine face ceva greu și curajos pentru ceilalți.' }, s: { obiecte: EROU } },

  // Primul Război Mondial
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul Război Mondial a durat din o mie nouă sute paisprezece până în o mie nouă sute optsprezece. I se spune mondial pentru că au fost amestecate în el foarte multe țări, de pe mai multe continente.', s: { obiecte: MONDIAL } },
  { c: 'B', poza: 'arata', t: 'Țările s-au împărțit în două tabere. Într-o tabără, numită Antanta, erau Franța, Anglia, Rusia și altele. În cealaltă, numită Puterile Centrale, erau Germania, Austro-Ungaria și altele.', s: { obiecte: TABERE } },
  { c: 'B', q: { text: 'De ce i se spune război „mondial”?', var: ['au fost amestecate foarte multe țări', 's-a purtat doar într-un oraș', 'a durat o singură zi'], corect: 'au fost amestecate foarte multe țări', bine: 'Corect! Țări de pe mai multe continente.', rau: 'Mondial vine de la lume: au fost amestecate foarte multe țări, de pe mai multe continente.' }, s: { obiecte: MONDIAL } },
  { c: 'B', q: { text: 'În ce tabără erau Germania și Austro-Ungaria?', var: ['Puterile Centrale', 'Antanta'], corect: 'Puterile Centrale', bine: 'Bravo! Franța, Anglia și Rusia formau Antanta.', rau: 'Antanta era tabăra Franței, Angliei și Rusiei. Germania și Austro-Ungaria erau Puterile Centrale.' }, s: { obiecte: TABERE } },

  // România în război
  { cap: 3, c: 'B', poza: 'arata', t: 'La început, România a rămas neutră, adică nu a intrat în război. Regele era acum Ferdinand, nepotul lui Carol I. În o mie nouă sute șaisprezece, România a intrat în război alături de Antanta. Scopul ei era unirea cu Transilvania și cu celelalte ținuturi locuite de români.', s: { obiecte: INTRARE } },
  { c: 'B', q: { text: 'De ce a intrat România în război?', var: ['ca să se unească toți românii', 'ca să cucerească Franța', 'pentru că i-a cerut Germania'], corect: 'ca să se unească toți românii', bine: 'Corect! Visul era unirea cu Transilvania și cu celelalte ținuturi românești.', rau: 'România a intrat în război pentru unirea cu românii din Transilvania și din celelalte ținuturi.' }, s: { obiecte: INTRARE } },
  { c: 'B', poza: 'arata', t: 'Au urmat vremuri foarte grele. Bucureștiul a fost ocupat, iar regele, guvernul și mulți oameni s-au mutat la Iași. Iarna a fost aspră, cu frig, lipsuri și boli.', s: { obiecte: GREU } },
  { c: 'B', poza: 'arata', t: 'Dar oamenii nu și-au pierdut speranța. Armata s-a refăcut, ajutată de ofițeri francezi conduși de generalul Henri Berthelot.', s: { obiecte: REFACERE } },
  { c: 'B', q: { text: 'Unde s-au mutat regele și guvernul în anii grei?', var: ['la Iași', 'la Paris', 'la Constanța'], corect: 'la Iași', bine: 'Bravo! Iașiul a fost atunci capitala.', rau: 'Când Bucureștiul a fost ocupat, regele și guvernul s-au mutat la Iași.' }, s: { obiecte: GREU } },

  // Vara lui 1917
  { cap: 4, c: 'B', poza: 'arata', t: 'În vara lui o mie nouă sute șaptesprezece, soldații români au arătat cât de hotărâți sunt. La Mărăști, la Mărășești și la Oituz, au apărat partea țării care mai rămăsese liberă.', s: { obiecte: VARA } },
  { c: 'B', poza: 'arata', t: 'La Mărăști, armata a fost condusă de generalul Alexandru Averescu. La Mărășești, generalul Eremia Grigorescu le-a dat soldaților îndemnul: Pe aici nu se trece! Aceste cuvinte au dat curaj întregii țări.', s: { obiecte: GENERALI } },
  { c: 'B', q: { text: 'Ce general este legat de îndemnul „Pe aici nu se trece!”?', var: ['Eremia Grigorescu', 'Alexandru Ioan Cuza', 'Henri Berthelot'], corect: 'Eremia Grigorescu', bine: 'Corect! Generalul Eremia Grigorescu, la Mărășești.', rau: 'Cuza a trăit mai demult, iar Berthelot era francez. Îndemnul e legat de generalul Eremia Grigorescu, la Mărășești.' }, s: { obiecte: GENERALI } },
  { c: 'B', q: { text: 'În ce an au fost Mărăști, Mărășești și Oituz?', var: ['1917', '1914', '1918'], corect: '1917', bine: 'Bravo! În vara lui o mie nouă sute șaptesprezece.', rau: 'Au fost în vara lui o mie nouă sute șaptesprezece, după iarna grea.' }, s: { obiecte: VARA } },

  // Eroi și eroine
  { cap: 5, c: 'B', poza: 'arata', t: 'Ecaterina Teodoroiu era o tânără din satul Vădeni, din Gorj. La început a fost soră de caritate și îi îngrijea pe soldații bolnavi și răniți.', s: { obiecte: ECATERINA } },
  { c: 'B', poza: 'arata', t: 'Apoi a cerut să stea alături de soldați, ca să-și apere țara. Pentru curajul ei a primit gradul de sublocotenent, lucru foarte rar pentru o femeie atunci. I se spune eroina de la Jiu.', s: { obiecte: cu(ECATERINA, 'e3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce făcea Ecaterina Teodoroiu la început?', var: ['îngrijea soldații, ca soră de caritate', 'conducea țara', 'construia poduri'], corect: 'îngrijea soldații, ca soră de caritate', bine: 'Corect! Apoi a stat chiar alături de soldați.', rau: 'La început, Ecaterina a fost soră de caritate: îngrijea soldații bolnavi și răniți.' }, s: { obiecte: ECATERINA } },
  { c: 'B', poza: 'arata', t: 'Regina Maria mergea prin spitale îmbrăcată ca o soră medicală, vorbea cu soldații și le dădea curaj. Oamenii o iubeau și îi spuneau mama răniților.', s: { obiecte: MARIA } },
  { c: 'B', q: { text: 'Cui i se spunea „mama răniților”?', var: ['reginei Maria', 'Ecaterinei Teodoroiu', 'unei cercetașe'], corect: 'reginei Maria', bine: 'Bravo! Regina Maria îi îmbărbăta pe soldați prin spitale.', rau: 'Ecaterina era eroina de la Jiu. Mama răniților era regina Maria.' }, s: { obiecte: MARIA } },
  { c: 'B', poza: 'arata', t: 'Mulți alții au ajutat: surorile de caritate îngrijeau bolnavii, femeile, bătrânii și copiii munceau acasă și pentru cei plecați, iar cercetașii, copii și tineri, duceau scrisori și ajutau în spitale și în gări.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Cum au ajutat cercetașii?', var: ['duceau scrisori și ajutau în spitale', 'conduceau armata', 'scriau legi'], corect: 'duceau scrisori și ajutau în spitale', bine: 'Corect! Și copiii pot fi eroi.', rau: 'Cercetașii, copii și tineri, duceau scrisori și ajutau în spitale și în gări.' }, s: { obiecte: AJUTOR } },

  // Cinstirea eroilor
  { cap: 6, c: 'B', poza: 'arata', t: 'În toamna lui o mie nouă sute optsprezece, războiul s-a încheiat și a venit pacea. Iar visul pentru care se străduiseră atât s-a împlinit: Marea Unire.', s: { obiecte: PACE } },
  { c: 'B', poza: 'arata', t: 'Eroii sunt cinstiți și azi. În multe sate și orașe există un monument al eroilor, cu numele lor. La Mărășești se înalță un mare monument închinat eroilor, iar în fiecare an sărbătorim Ziua Eroilor.', s: { obiecte: CINSTE } },
  { c: 'B', poza: 'arata', t: 'La Târgu Jiu, sculptorul Constantin Brâncuși a creat, în amintirea eroilor, Masa Tăcerii, Poarta Sărutului și Coloana fără Sfârșit, unite de o alee numită Calea Eroilor.', s: { obiecte: BRANCUSI } },
  { c: 'B', q: { text: 'Ce sculptor a creat Coloana fără Sfârșit, în amintirea eroilor?', var: ['Constantin Brâncuși', 'Nicolae Grigorescu', 'Anghel Saligny'], corect: 'Constantin Brâncuși', bine: 'Bravo! Constantin Brâncuși, la Târgu Jiu.', rau: 'Grigorescu a fost pictor, iar Saligny, inginer. Coloana fără Sfârșit este a lui Constantin Brâncuși.' }, s: { obiecte: BRANCUSI } },
  { c: 'B', q: { text: 'Ești cu clasa la monumentul eroilor. Ce faci?', var: ['aduc o floare și vorbesc încet', 'mă cațăr pe monument', 'arunc ambalaje pe jos'], corect: 'aduc o floare și vorbesc încet', bine: 'Foarte bine! Așa le arătăm respect eroilor.', rau: 'Monumentul eroilor merită respect: aducem o floare, vorbim încet și citim numele eroilor.' }, s: { obiecte: MONUMENT } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. Aici, între două liniuțe vecine este un singur an. Războiul începe în o mie nouă sute paisprezece, iar România intră în o mie nouă sute șaisprezece.', s: { obiecte: [AXA, ...A14(true), ...A16(true)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: Mărășești, în o mie nouă sute șaptesprezece, și pacea cu Marea Unire, în o mie nouă sute optsprezece.', s: { obiecte: [AXA, ...A14(), ...A16(), ...A17(true), ...A18(true)] } },
  { c: 'B', q: { text: 'Câți ani a durat Primul Război Mondial (1914 – 1918)?', rostit: 'Câți ani a durat Primul Război Mondial, din o mie nouă sute paisprezece până în o mie nouă sute optsprezece?', var: [4, 14, 1], corect: 4, bine: 'Corect! O mie nouă sute optsprezece minus o mie nouă sute paisprezece fac patru ani.', rau: 'Scădem: o mie nouă sute optsprezece minus o mie nouă sute paisprezece fac patru ani.' }, s: { obiecte: [AXA, ...A14(true), ...A16(), ...A17(), ...A18(true)] } },
  { c: 'B', q: { text: 'Câți ani a stat România neutră (1914 – 1916)?', rostit: 'Câți ani a stat România neutră, din o mie nouă sute paisprezece până în o mie nouă sute șaisprezece?', var: [2, 4, 12], corect: 2, bine: 'Bravo! Doi ani, apoi a intrat în război.', rau: 'Scădem: o mie nouă sute șaisprezece minus o mie nouă sute paisprezece fac doi ani.' }, s: { obiecte: [AXA, ...A14(true), ...A16(true), ...A17(), ...A18()] } },
  { c: 'B', q: { text: 'Anul 1917 face parte din secolul:', rostit: 'Anul o mie nouă sute șaptesprezece face parte din secolul:', var: ['al douăzecilea', 'al nouăsprezecelea', 'al optsprezecelea'], corect: 'al douăzecilea', bine: 'Corect! Tăiem ultimele două cifre, rămâne nouăsprezece, adunăm unu: secolul al douăzecilea.', rau: 'Tăiem ultimele două cifre: rămâne nouăsprezece. Adunăm unu: secolul al douăzecilea.' } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: războiul a început în o mie nouă sute paisprezece, dar România a intrat în el abia în o mie nouă sute șaisprezece. Nu încurcăm cei doi ani.', s: { obiecte: DOI_ANI } },
  { c: 'B', q: { text: 'În 1914, România era deja în război?', rostit: 'În o mie nouă sute paisprezece, România era deja în război?', var: ['nu, a intrat în 1916', 'da, de la început'], corect: 'nu, a intrat în 1916', bine: 'Corect! România a fost neutră doi ani.', rau: 'În o mie nouă sute paisprezece România era neutră. A intrat în război în o mie nouă sute șaisprezece.' }, s: { obiecte: DOI_ANI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Mărăști și Mărășești sunt două locuri diferite, cu nume asemănătoare. La Mărăști a condus generalul Averescu, iar la Mărășești, generalul Eremia Grigorescu.', s: { obiecte: DOUA_LOC } },
  { c: 'B', q: { text: 'Mărăști și Mărășești sunt:', var: ['două locuri diferite', 'același loc, scris în două feluri'], corect: 'două locuri diferite', bine: 'Bravo! Nume asemănătoare, locuri diferite.', rau: 'Sunt două locuri diferite: Mărăști, cu generalul Averescu, și Mărășești, cu generalul Eremia Grigorescu.' }, s: { obiecte: DOUA_LOC } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: eroii nu au fost doar soldații. Au fost și surorile care îngrijeau bolnavii, regina, oamenii care munceau acasă și copiii cercetași. Fiecare a avut partea lui de curaj.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Care dintre aceștia a fost tot un erou al războiului?', var: ['un cercetaș care ducea scrisori', 'cineva care a fugit de greutăți', 'nimeni în afară de generali'], corect: 'un cercetaș care ducea scrisori', bine: 'Corect! Și copiii au ajutat cu mult curaj.', rau: 'Eroii nu au fost doar generalii. Și un cercetaș care ducea scrisori a fost un erou.' }, s: { obiecte: AJUTOR } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre eroii Primului Război Mondial.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Eroul: face ceva greu și curajos pentru ceilalți.', 'Primul Război Mondial: 1914 – 1918; Antanta și Puterile Centrale.', '1916: România intră alături de Antanta, pentru unirea tuturor românilor.', 'Anii grei: Bucureștiul ocupat, capitala la Iași.', 'Vara lui 1917: Mărăști, Mărășești, Oituz – „Pe aici nu se trece!”', 'Ecaterina Teodoroiu, eroina de la Jiu; regina Maria, mama răniților; cercetașii.', '1918: pacea și Marea Unire. Cinstim eroii: monumente, Ziua Eroilor.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['erou: om care face ceva greu și curajos pentru alții', 'mondial: care privește o mare parte a lumii', 'neutru: care nu intră în război', 'soră de caritate: îngrijea bolnavii și răniții', 'cercetaș: copil sau tânăr care ajută și învață', 'monument: construcție făcută în amintirea cuiva'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Eroul este omul care face ceva greu și curajos pentru ceilalți.',
    'Primul Război Mondial a durat din 1914 până în 1918; țările s-au împărțit în Antanta și Puterile Centrale.',
    'România a fost neutră doi ani; în 1916 a intrat în război alături de Antanta, ca să se unească toți românii.',
    'În anii grei, Bucureștiul a fost ocupat, iar regele și guvernul s-au mutat la Iași.',
    'În vara lui 1917, la Mărăști, Mărășești și Oituz, armata a apărat țara: „Pe aici nu se trece!” (generalul Eremia Grigorescu).',
    'Eroi: Ecaterina Teodoroiu („eroina de la Jiu”), regina Maria („mama răniților”), surorile de caritate, cercetașii.',
    'În 1918 a venit pacea și s-a făcut Marea Unire. Eroii sunt cinstiți prin monumente și de Ziua Eroilor.',
  ],
  cuvinte: [
    { cuvant: 'erou', sens: 'om care face ceva greu și curajos pentru alții' },
    { cuvant: 'mondial', sens: 'care privește o mare parte a lumii' },
    { cuvant: 'neutru', sens: 'care nu intră într-un război' },
    { cuvant: 'soră de caritate', sens: 'femeie care îngrijea bolnavii și răniții' },
    { cuvant: 'cercetaș', sens: 'copil sau tânăr dintr-o organizație care ajută și învață' },
    { cuvant: 'monument', sens: 'construcție făcută în amintirea unor oameni sau fapte' },
  ],
  intrebari: [
    { q: 'De ce a intrat România în Primul Război Mondial?', r: 'Ca să se unească cu Transilvania și celelalte ținuturi locuite de români.' },
    { q: 'Ce s-a întâmplat la Mărășești, în 1917?', r: 'Armata română a apărat țara; îndemnul era „Pe aici nu se trece!”.' },
    { q: 'Cine au fost Ecaterina Teodoroiu și regina Maria?', r: 'Ecaterina: soră de caritate, apoi sublocotenent, „eroina de la Jiu”. Maria: „mama răniților”.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Primul Război Mondial: o mie nouă sute paisprezece – o mie nouă sute optsprezece; România intră în o mie nouă sute șaisprezece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cui i se spunea „eroina de la Jiu”?', null, 'Ecaterinei Teodoroiu', ['reginei Maria', 'unei prințese'], 'Ecaterina Teodoroiu, din Gorj.'),
    e('Cine era „mama răniților”?', null, 'regina Maria', ['Ecaterina Teodoroiu', 'o învățătoare'], 'Regina Maria mergea prin spitale și le dădea curaj soldaților.'),
    e('În ce an s-a încheiat Primul Război Mondial?', null, '1918', ['1914', '1859'], 'Războiul s-a încheiat în o mie nouă sute optsprezece.'),
    e('Ce este un erou?', null, 'un om curajos care îi ajută pe alții', ['un om care se laudă', 'un om foarte bogat'], 'Eroul face ceva greu și curajos pentru ceilalți.'),
    // mediu
    e('Unde s-au mutat regele și guvernul în anii grei?', null, 'la Iași', ['la Cluj', 'la Sibiu'], 'Bucureștiul fusese ocupat, așa că s-au mutat la Iași.'),
    e('Ce îndemn au avut soldații la Mărășești?', null, '„Pe aici nu se trece!”', ['„Hai să dăm mână cu mână!”', '„De la Râm ne tragem”'], 'Generalul Eremia Grigorescu: Pe aici nu se trece!'),
    e('În ce tabără a intrat România în război?', null, 'Antanta', ['Puterile Centrale'], 'România a intrat alături de Franța, Anglia și Rusia: Antanta.'),
    e('Ce făceau cercetașii în timpul războiului?', null, 'duceau scrisori și ajutau în spitale', ['conduceau armata', 'construiau castele'], 'Cercetașii erau copii și tineri care ajutau.'),
    e('Ce grad a primit Ecaterina Teodoroiu?', null, 'sublocotenent', ['general', 'rege'], 'Pentru curajul ei a primit gradul de sublocotenent.'),
    e('În ce oraș este Coloana fără Sfârșit?', null, 'Târgu Jiu', ['Alba Iulia', 'Brașov'], 'Brâncuși a creat-o la Târgu Jiu, în amintirea eroilor.'),
    // de gândire
    e('Când a intrat România în război?', null, 'în 1916, la doi ani după început', ['în 1914, de la început', 'în 1918, la sfârșit'], 'România a fost neutră doi ani.'),
    e('De ce a intrat România în război?', null, 'pentru unirea tuturor românilor', ['ca să cucerească Franța', 'pentru că i-a cerut Germania'], 'Scopul era unirea cu Transilvania și celelalte ținuturi românești.'),
    e('Care e purtarea potrivită la monumentul eroilor?', null, 'vorbim încet și aducem o floare', ['ne cățărăm pe el', 'alergăm și strigăm'], 'Monumentul eroilor merită respect.'),
    e('Ce s-a întâmplat după pace, în 1918?', 'Ce s-a întâmplat după pace, în o mie nouă sute optsprezece?', 'Marea Unire', ['Unirea Principatelor', 'venirea lui Carol I'], 'Visul pentru care au luptat eroii s-a împlinit: Marea Unire.'),
  ];
}
