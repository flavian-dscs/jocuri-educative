// Istorie, clasa a IV-a (varianta Completă): Comunități ale minorităților pe teritoriul de azi al României, pe larg. Origine
// etnică, minoritate națională, majoritate, cetățenie; recensământul (cam unul din zece locuitori); maghiarii și secuii
// (Csoma de Kőrös), germanii (sașii, bisericile fortificate, șvabii), romii (originea indiană, robia desființată în
// 1855–1856), ucrainenii, rușii lipoveni (rit vechi, calendarul vechi), turcii și tătarii (moscheile din Constanța și
// Mangalia), sârbi, croați, bulgari, slovaci, cehi, armeni, greci, evreii (teatrul idiș al lui Avram Goldfaden, Iași, 1876);
// drepturile minorităților (școală în limba maternă, nume bilingve, teatre de stat, locuri în Parlament); exersăm: harta,
// saluturi în patru limbi, cuvinte împrumutate (oraș, gând, ciorbă, cafea, chelner, ștrand); capcane (minoritate nu înseamnă
// străin, stereotipul, două culturi deodată, paginile triste – 9 octombrie); aplicăm: 18 decembrie, interviul cu un vecin.
// Varianta De bază: cl4-minoritati. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-minoritati-complet', baza: 'cl4-minoritati', titlu: 'Comunități ale minorităților pe teritoriul de azi al României', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-minoritati'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PLACUTA = [et('pl1', 'Miercurea Ciuc', 312, 110, '#ffffff', 26), et('pl2', 'Csíkszereda', 312, 170, '#ffffff', 26), et('pl3', 'numele localității, în două limbi', 312, 300, '#bbf7d0', 19)];
const TERMENI = [
  et('te1', 'ORIGINE ETNICĂ: poporul din care se trag strămoșii cuiva', 312, 70, '#fde68a', 17),
  et('te2', 'MINORITATE NAȚIONALĂ: cetățeni români cu altă origine etnică,', 312, 160, '#bfdbfe', 17),
  et('te3', 'altă limbă maternă și alte tradiții decât majoritatea', 312, 210, '#bfdbfe', 17),
  et('te4', 'MAJORITATEA: grupul cel mai numeros', 312, 300, '#bbf7d0', 17),
];
// zece buline, în grupe de câte cinci: nouă albastre și una portocalie
const ZECE = [
  ...[0, 1, 2, 3, 4].map((i) => ob('z' + i, '🔵', '', 120 + i * 50, 120, 40)),
  ...[5, 6, 7, 8, 9].map((i) => ob('z' + i, i === 9 ? '🟠' : '🔵', '', 120 + (i - 5) * 50, 190, 40)),
  et('zr', 'RECENSĂMÂNTUL: numărarea locuitorilor, cam o dată la 10 ani', 312, 300, '#fde68a', 17),
  et('zn', 'cam 1 din 10: minorități', 480, 155, '#fed7aa', 18),
];
// harta schematică a regiunilor istorice, așezate aproximativ ca pe hartă
const reg = (k, w, x, y) => et(k, w, x, y, '#e5e7eb', 17);
const HARTA = [
  reg('hMM', 'Maramureș', 250, 50), reg('hBU', 'Bucovina', 420, 50),
  reg('hTR', 'Transilvania', 280, 150), reg('hMO', 'Moldova', 470, 150),
  reg('hBA', 'Banat', 80, 210), reg('hOL', 'Oltenia', 200, 290), reg('hMU', 'Muntenia', 360, 290),
  reg('hDO', 'Dobrogea', 540, 270), reg('hDE', 'Delta Dunării', 540, 340),
];
const pe = (chei, bg, text) => [...cu(HARTA, chei, { bg, lumina: true }), et('hx', text, 312, 380, '#fde68a', 16)];
const HMAG = [...pe('hTR', '#fed7aa', 'maghiarii; secuii: Harghita, Covasna, Mureș'), ob('cs', '📖', 'Csoma de Kőrös', 110, 90, 50)];
const HGER = pe(['hTR', 'hBA'], '#bbf7d0', 'sașii: Transilvania · șvabii: Banat');
const HROM = [...HARTA.map((o) => ({ ...o, bg: '#fecdd3' })), et('hx', 'romii: în toată țara · limba romani', 312, 380, '#fde68a', 16)];
const ROBIE = [et('rb1', 'robia romilor: desființată în 1855–1856', 312, 120, '#fecdd3', 20), et('rb2', 'Moldova și Țara Românească', 312, 190, '#e5e7eb', 18), et('rb3', '8 aprilie: Ziua Internațională a Romilor', 312, 290, '#fde68a', 18)];
const HEST = pe(['hMM', 'hBU', 'hDE'], '#bfdbfe', 'ucrainenii: Maramureș, Bucovina · lipovenii: Delta');
const HDOB = pe('hDO', '#bfdbfe', 'turcii și tătarii: Dobrogea · moschei: Constanța, Mangalia');
const HVEST = pe(['hBA', 'hTR', 'hMU'], '#ddd6fe', 'sârbi, croați, bulgari, slovaci, cehi, armeni, greci');
const EVREI = [ob('ev1', '🎭', 'teatrul în limba idiș', 170, 130, 100), ob('ev2', '🕍', 'sinagogi', 450, 130, 100), et('ev3', 'Iași, 1876: Avram Goldfaden', 312, 290, '#fde68a', 20)];
const DREPTURI = [
  ob('dr1', '🏫', 'școli', 90, 140, 70), ob('dr2', '📍', 'nume bilingve', 240, 140, 70), ob('dr3', '🎭', 'teatre', 390, 140, 70), ob('dr4', '🏛️', 'Parlament', 530, 140, 70),
  et('dr5', 'drepturile minorităților sunt apărate de lege', 312, 300, '#bbf7d0', 19),
];
const SALUT = [
  et('sa0', 'Bună ziua!', 312, 50, '#fde68a', 24),
  et('sa1', 'Jó napot! (maghiară)', 170, 140, '#e5e7eb', 20), et('sa2', 'Guten Tag! (germană)', 454, 140, '#e5e7eb', 20),
  et('sa3', 'İyi günler! (turcă)', 170, 230, '#e5e7eb', 20), et('sa4', 'Lačho dives! (romani)', 454, 230, '#e5e7eb', 20),
];
const CUVINTE = [
  et('cu1', 'din maghiară: oraș, gând', 312, 80, '#fed7aa', 20), et('cu2', 'din turcă: ciorbă, cafea', 312, 170, '#bfdbfe', 20), et('cu3', 'din germană: chelner, ștrand', 312, 260, '#bbf7d0', 20),
  et('cu4', 'cuvinte împrumutate de limba română', 312, 350, '#fde68a', 17),
];
const STRAIN = [ob('st1', '👶', 'născuți aici', 170, 150, 90), ob('st2', '🏡', 'strămoși de sute de ani', 450, 150, 90), et('st3', 'minoritate NU înseamnă străin', 312, 300, '#fecaca', 20)];
const STEREOTIP = [ob('sp1', '🙅', 'toți sunt la fel', 170, 150, 90), ob('sp2', '🧑‍🤝‍🧑', 'fiecare om e diferit', 450, 150, 90), et('sp3', 'STEREOTIP: idee grăbită și nedreaptă despre un grup', 312, 300, '#fde68a', 17)];
const DOUA = [ob('do1', '👩', 'mama: maghiară', 110, 140, 80), ob('do2', '🧒', 'două limbi', 312, 140, 80), ob('do3', '👨', 'tata: român', 514, 140, 80), et('do4', 'două culturi: o bogăție', 312, 300, '#bbf7d0', 20)];
const AMINTIRE = [ob('am1', '🕯️', 'amintire', 312, 130, 90), et('am2', '9 octombrie: comemorarea victimelor Holocaustului', 312, 290, '#e5e7eb', 17)];
const ZIUA = [ob('zi1', '🤝', 'respect', 170, 150, 90), ob('zi2', '🗓️', '18 decembrie', 450, 150, 90), et('zi3', 'Ziua Minorităților Naționale din România', 312, 300, '#fde68a', 19)];
const INTERVIU = [
  ob('in1', '📝', 'întrebări pregătite', 112, 140, 76), ob('in2', '🎤', 'ascult cu atenție', 312, 140, 76), ob('in3', '🙏', 'mulțumesc la final', 512, 140, 76),
  et('in4', 'interviu cu un vecin dintr-o altă comunitate', 312, 300, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi facem o călătorie prin România, din Maramureș până în Dobrogea, ca să cunoaștem comunitățile care trăiesc aici, alături de români, de sute de ani.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'În vacanță, la Miercurea Ciuc, am văzut numele orașului scris în două limbi, în română și în maghiară. De ce?', s: { obiecte: PLACUTA } },
  { c: 'B', poza: 'arata', t: 'În Miercurea Ciuc, cei mai mulți locuitori sunt maghiari. Legea spune că, acolo unde o minoritate este numeroasă, numele localității se scrie și în limba ei. Este un semn de respect pentru toți locuitorii.' },
  { c: 'B', poza: 'arata', t: 'Să lămurim cuvintele. Originea etnică arată din ce popor se trag strămoșii cuiva. Minoritatea națională este o comunitate de cetățeni români cu altă origine etnică, altă limbă maternă și alte tradiții decât majoritatea, adică grupul cel mai numeros.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Membrii minorităților naționale din România sunt:', var: ['cetățeni români', 'turiști străini', 'oaspeți de o vară'], corect: 'cetățeni români', bine: 'Corect! Sunt cetățeni ai României, cu aceleași drepturi și datorii ca toți ceilalți.', rau: 'Membrii minorităților sunt cetățeni români. Au doar altă origine, altă limbă maternă și alte tradiții.' }, s: { obiecte: cu(TERMENI, ['te2', 'te3'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cum știm câți suntem? Din recensământ, adică numărarea tuturor locuitorilor țării, făcută cam o dată la zece ani. La ultimul recensământ, cam unul din zece locuitori a spus că face parte dintr-o minoritate națională.', s: { obiecte: ZECE } },
  { c: 'B', poza: 'arata', t: 'Maghiarii sunt cea mai numeroasă minoritate, aproximativ un milion de oameni, mai ales în Transilvania. Secuii, o comunitate a maghiarilor, trăiesc în Harghita, Covasna și Mureș. Din Covasna a pornit călătorul Csoma de Kőrös, autorul primului dicționar tibetan–englez.', s: { obiecte: HMAG } },
  { c: 'B', poza: 'arata', t: 'Sașii, germani veniți în Transilvania acum peste opt sute de ani, au clădit Sibiul, Brașovul, Sighișoara și satele cu biserici fortificate, unele în patrimoniul UNESCO. Acum vreo trei sute de ani, șvabii, tot germani, s-au așezat în Banat.', s: { obiecte: HGER } },
  { c: 'B', poza: 'arata', t: 'Romii trăiesc în toată țara. Strămoșii lor au venit din India, iar aici sunt pomeniți în documente de peste șase sute de ani. Limba romani este înrudită cu limbi vorbite azi în India.', s: { obiecte: HROM } },
  { c: 'B', poza: 'arata', t: 'Vreme de secole, mulți romi au fost robi: nu erau liberi, ci aparțineau boierilor, mănăstirilor sau domnitorului. Robia lor a fost desființată în anii o mie opt sute cincizeci și cinci și o mie opt sute cincizeci și șase.', s: { obiecte: ROBIE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat în anii 1855–1856?', rostit: 'Ce s-a întâmplat în anii o mie opt sute cincizeci și cinci și o mie opt sute cincizeci și șase?', var: ['s-a desființat robia romilor', 'au venit sașii', 'a avut loc Marea Unire'], corect: 's-a desființat robia romilor', bine: 'Corect! Atunci, romii din Moldova și din Țara Românească au devenit oameni liberi.', rau: 'În acei ani s-a desființat robia romilor. Sașii veniseră cu mult înainte, iar Marea Unire a fost mult mai târziu.' }, s: { obiecte: cu(ROBIE, 'rb1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ucrainenii trăiesc mai ales în Maramureș și în Bucovina. Rușii lipoveni au venit acum vreo trei sute de ani, ca să-și păstreze credința ortodoxă de rit vechi. Trăiesc mai ales în Delta Dunării și țin sărbătorile după calendarul vechi.', s: { obiecte: HEST } },
  { c: 'B', poza: 'arata', t: 'În Dobrogea trăiesc de câteva sute de ani turci și tătari, cei mai mulți musulmani. La Constanța este Moscheea Regele Carol I, veche de peste o sută de ani, iar la Mangalia, cea mai veche moschee din țară.', s: { obiecte: HDOB } },
  { c: 'B', poza: 'arata', t: 'În Banat și în vest trăiesc sârbi, croați, bulgari, slovaci și cehi. Armenii și grecii au fost negustori pricepuți: armenii au construit mare parte din orașul Gherla, iar mulți greci au trăit în porturi dunărene, ca Brăila.', s: { obiecte: HVEST } },
  { c: 'B', poza: 'arata', t: 'Evreii au trăit mai ales în orașe. La Iași, în anul o mie opt sute șaptezeci și șase, Avram Goldfaden a înființat primul teatru profesionist în limba idiș din lume. Azi comunitatea lor e mică, dar își păstrează sinagogile și sărbătorile.', s: { obiecte: EVREI } },
  { c: 'B', q: { text: 'În ce oraș a luat naștere primul teatru profesionist în limba idiș?', var: ['Iași', 'Sibiu', 'Constanța'], corect: 'Iași', bine: 'Bravo! La Iași, Avram Goldfaden a înființat primul teatru profesionist în limba idiș din lume.', rau: 'Primul teatru profesionist în limba idiș a fost înființat la Iași, de Avram Goldfaden.' }, s: { obiecte: cu(EVREI, 'ev3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Legea apără drepturile minorităților. Copiii pot învăța în limba maternă. Există teatre de stat în limbile minorităților, ca Teatrul Maghiar de Stat din Cluj sau Teatrul Evreiesc de Stat din București. Organizațiile minorităților au locuri în Parlament.', s: { obiecte: DREPTURI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să ne plimbăm pe hartă! Vrei să vezi o biserică fortificată săsească. În ce regiune mergi?', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'În Transilvania, de exemplu în satele de lângă Sighișoara, unde au trăit sașii!', s: { obiecte: cu(HARTA, 'hTR', { bg: '#bbf7d0', lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să vezi o moschee veche și să guști baclava. Unde mergi?', var: ['în Dobrogea', 'în Maramureș', 'în Banat'], corect: 'în Dobrogea', bine: 'Corect! În Dobrogea trăiesc turci și tătari, iar la Mangalia și la Constanța sunt moschei vechi.', rau: 'Moscheile vechi sunt în Dobrogea, unde trăiesc turcii și tătarii.' }, s: { obiecte: cu(HARTA, 'hDO', { bg: '#bfdbfe', lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, câteva saluturi. Pe tablă scrie bună ziua în patru limbi vorbite în România: maghiara, germana, turca și limba romani. Încearcă să le citești cu voce tare!', s: { obiecte: SALUT } },
  { c: 'B', q: { text: 'Ce înseamnă salutul german de pe tablă?', var: ['bună ziua', 'la revedere', 'mulțumesc'], corect: 'bună ziua', bine: 'Bravo! Toate cele patru saluturi de pe tablă înseamnă bună ziua.', rau: 'Toate saluturile de pe tablă înseamnă bună ziua, fiecare în altă limbă.' }, s: { obiecte: cu(SALUT, 'sa2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și limbile trăiesc împreună. Limba română a împrumutat cuvinte de la comunitățile vecine. Oraș și gând vin din maghiară, ciorbă și cafea din turcă, iar chelner și ștrand din germană.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Cuvântul ciorbă a venit în limba română din limba:', var: ['turcă', 'germană', 'maghiară'], corect: 'turcă', bine: 'Corect! Și cafea a venit tot din turcă.', rau: 'Ciorbă și cafea au venit din limba turcă. Oraș este din maghiară, iar ștrand din germană.' }, s: { obiecte: cu(CUVINTE, 'cu2', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: minoritate nu înseamnă străin. Membrii minorităților s-au născut aici, ca și părinții și bunicii lor. Mulți au strămoși care trăiesc pe aceste locuri de sute de ani.', s: { obiecte: STRAIN } },
  { c: 'B', poza: 'arata', t: 'A doua capcană este stereotipul: o idee grăbită și nedreaptă despre un grup întreg, ca și cum toți oamenii din el ar fi la fel. Dar fiecare om e diferit și îl cunoaștem după faptele lui.', s: { obiecte: STEREOTIP } },
  { c: 'B', q: { text: 'Care propoziție este un stereotip?', var: ['toți dintr-un grup sunt la fel', 'fiecare om este diferit', 'oamenii au gusturi diferite'], corect: 'toți dintr-un grup sunt la fel', bine: 'Corect! Ideea că toți oamenii dintr-un grup sunt la fel este un stereotip și e nedreaptă.', rau: 'Stereotipul spune că toți oamenii dintr-un grup sunt la fel. Nu e adevărat: fiecare om este diferit.' }, s: { obiecte: cu(STEREOTIP, 'sp1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un om poate face parte din două culturi deodată. Un copil cu mama maghiară și tatăl român poate vorbi ambele limbi și poate ține sărbătorile ambelor familii. Asta este o bogăție, nu o problemă.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Istoria are și pagini triste. În al Doilea Război Mondial, mulți evrei și romi din România au fost persecutați, adică pedepsiți pe nedrept doar pentru originea lor. Pe nouă octombrie ne amintim de ei, ca așa ceva să nu se repete.', s: { obiecte: AMINTIRE } },
  { c: 'B', q: { text: 'De ce ne amintim de paginile triste ale istoriei?', var: ['ca să nu se mai repete', 'ca să fim supărați', 'ca să ne certăm'], corect: 'ca să nu se mai repete', bine: 'Bravo! Când ne amintim de nedreptățile din trecut, învățăm să le oprim în prezent.', rau: 'Ne amintim de ele ca să învățăm din trecut și ca nedreptățile să nu se mai repete.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe optsprezece decembrie sărbătorim Ziua Minorităților Naționale din România. Este ziua în care ne amintim că diversitatea face țara mai bogată și că respectul ne ajută să trăim bine împreună.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Fii și tu cercetător în localitatea ta! Caută lăcașuri de cult, nume de străzi, mâncăruri și cuvinte venite de la alte comunități. Poți face și un interviu cu un vecin dintr-o altă comunitate, cu întrebări pregătite dinainte.', s: { obiecte: INTERVIU } },
  { c: 'C', poza: 'bucuros', t: 'Aș putea s-o întreb pe colega mea cum se sărbătorește la ea acasă. Și îi povestesc și eu despre sărbătorile noastre!' },
  { c: 'B', q: { text: 'Faci un interviu cu un vecin dintr-o altă comunitate. Ce întrebare e potrivită?', var: ['Ce tradiții aveți de sărbători?', 'Cât câștigați pe lună?', 'De ce nu sunteți ca noi?'], corect: 'Ce tradiții aveți de sărbători?', bine: 'Bravo! O întrebare prietenoasă, care te ajută să afli ceva despre comunitatea lui.', rau: 'Întrebările despre bani sau care îl fac pe celălalt să se simtă diferit nu sunt potrivite. Întrebăm despre tradiții, despre sărbători, despre limbă.' }, s: { obiecte: cu(INTERVIU, 'in1', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum trăiesc împreună comunitățile României.', s: { obiecte: [], card: { titlu: '⭐ Minoritățile naționale', randuri: ['Cetățeni români cu altă origine, limbă și tradiții.', 'Maghiari, romi, ucraineni, germani, turci, tătari și alții.', 'Au dreptul la școală și teatru în limba lor.', 'Stereotipul este o idee nedreaptă despre un grup.', '18 decembrie: Ziua Minorităților Naționale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Membrii minorităților naționale din România sunt:', null, 'cetățeni români', ['turiști străini', 'oaspeți de o vară'], 'Sunt cetățeni români, cu altă origine, limbă maternă și alte tradiții decât majoritatea.'),
    b('Cea mai numeroasă minoritate din România:', null, 'maghiarii', ['armenii', 'grecii'], 'Maghiarii sunt aproximativ un milion și trăiesc mai ales în Transilvania.'),
    b('Unde trăiesc mai ales turcii și tătarii?', null, 'în Dobrogea', ['în Maramureș', 'în Bucovina'], 'Turcii și tătarii trăiesc mai ales în Dobrogea, lângă Marea Neagră.'),
    // mediu
    e('Ce este recensământul?', null, 'numărarea locuitorilor', ['o sărbătoare', 'un joc popular'], 'Recensământul este numărarea tuturor locuitorilor țării, făcută cam o dată la zece ani.'),
    e('De ce au venit rușii lipoveni pe aceste locuri?', null, 'să-și păstreze credința', ['să caute aur', 'să vadă marea'], 'Lipovenii au venit acum aproximativ trei sute de ani, ca să-și poată păstra credința de rit vechi.'),
    e('Cuvântul oraș a venit în limba română din limba:', null, 'maghiară', ['turcă', 'germană'], 'Oraș și gând vin din maghiară; ciorbă și cafea, din turcă; chelner și ștrand, din germană.'),
    // de gândire
    e('Ce este un stereotip?', null, 'o idee nedreaptă despre un grup', ['o tradiție veche', 'un cuvânt împrumutat'], 'Stereotipul pune toți oamenii unui grup la un loc, ca și cum ar fi la fel. Fiecare om este diferit.'),
    e('Un copil are mama ucraineancă și tatăl român. Ce este adevărat?', null, 'poate păstra ambele culturi', ['trebuie să aleagă una', 'nu are tradiții'], 'Un om poate face parte din două culturi deodată: poate vorbi ambele limbi și ține sărbătorile ambelor familii.'),
  ];
}
