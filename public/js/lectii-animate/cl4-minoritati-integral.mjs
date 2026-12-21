// Istorie, clasa a IV-a (varianta Integrală): Comunități ale minorităților pe teritoriul de azi al României — toată lecția
// de la școală, spusă concis. Ce știm deja: comunitatea națională, tradițiile. Cuvinte: origine etnică, limbă maternă,
// minoritate națională, majoritate, cetățenie; recensământul (cam unul din zece locuitori). Maghiarii și secuii (Csoma de
// Kőrös), germanii (sașii, bisericile fortificate; șvabii din Banat). Romii (originea indiană, robia desființată în
// 1855–1856, Mihail Kogălniceanu, 8 aprilie), ucrainenii, rușii lipoveni (rit vechi, Delta). Turcii și tătarii (moscheile
// din Constanța și Mangalia), sârbi, croați, bulgari, slovaci, cehi, armeni (Gherla), greci (Brăila), evreii (teatrul idiș
// al lui Avram Goldfaden, Iași, 1876). Trăim împreună: drepturile minorităților (școală în limba maternă, nume bilingve,
// teatre de stat, locuri în Parlament), 18 decembrie, saluturi, cuvinte împrumutate. Capcane: minoritate nu înseamnă
// străin, stereotipul, două culturi deodată, paginile triste (9 octombrie), spuse blând. Varianta De bază: cl4-minoritati.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-minoritati-integral', baza: 'cl4-minoritati', titlu: 'Comunități ale minorităților pe teritoriul de azi al României', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-minoritati'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cuvinte importante', 'Maghiarii și germanii', 'Romii, ucrainenii, lipovenii', 'Alte comunități', 'Trăim împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim, Ce știm deja
const PLACUTA = [et('pl1', 'Miercurea Ciuc', 312, 110, '#ffffff', 26), et('pl2', 'Csíkszereda', 312, 170, '#ffffff', 26), et('pl3', 'numele localității, în două limbi', 312, 300, '#bbf7d0', 19)];
const STIM = [ob('k1', '🇷🇴', 'comunitatea națională', 170, 130, 90), ob('k2', '🎶', 'tradițiile', 450, 130, 90), et('k3', 'toți cetățenii, cu tradițiile lor', 312, 290, '#fde68a', 20)];

// Cuvinte importante
const TERMENI = [
  et('te1', 'ORIGINE ETNICĂ: poporul din care se trag strămoșii cuiva', 312, 50, '#fde68a', 17),
  et('te2', 'LIMBA MATERNĂ: prima limbă învățată în familie', 312, 120, '#fffbea', 17),
  et('te3', 'MINORITATE NAȚIONALĂ: cetățeni români cu altă origine etnică,', 312, 195, '#bfdbfe', 17),
  et('te4', 'altă limbă maternă și alte tradiții decât majoritatea', 312, 240, '#bfdbfe', 17),
  et('te5', 'MAJORITATEA: grupul cel mai numeros', 312, 320, '#bbf7d0', 17),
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
const SASI = [ob('sa1', '🏰', 'Sibiu, Brașov, Sighișoara', 170, 130, 100), ob('sa2', '⛪', 'biserici fortificate', 450, 130, 100), et('sa3', 'BISERICĂ FORTIFICATĂ: biserică înconjurată de ziduri', 312, 290, '#fde68a', 17)];
const HROM = [...HARTA.map((o) => ({ ...o, bg: '#fecdd3' })), et('hx', 'romii: în toată țara · limba romani', 312, 380, '#fde68a', 16)];
const ROBIE = [et('rb1', 'robia romilor: desființată în 1855–1856', 312, 100, '#fecdd3', 20), et('rb2', 'Moldova și Țara Românească', 312, 170, '#e5e7eb', 18), et('rb3', 'Mihail Kogălniceanu a sprijinit eliberarea', 312, 240, '#fffbea', 17), et('rb4', '8 aprilie: Ziua Internațională a Romilor', 312, 310, '#fde68a', 18)];
const HEST = pe(['hMM', 'hBU', 'hDE'], '#bfdbfe', 'ucrainenii: Maramureș, Bucovina · lipovenii: Delta');
const HDOB = pe('hDO', '#bfdbfe', 'turcii și tătarii: Dobrogea · moschei: Constanța, Mangalia');
const HVEST = pe(['hBA', 'hTR', 'hMU'], '#ddd6fe', 'sârbi, croați, bulgari, slovaci, cehi, armeni, greci');
const EVREI = [ob('ev1', '🎭', 'teatrul în limba idiș', 170, 130, 100), ob('ev2', '🕍', 'sinagogi', 450, 130, 100), et('ev3', 'Iași, 1876: Avram Goldfaden', 312, 290, '#fde68a', 20)];

// Trăim împreună
const DREPTURI = [
  ob('dr1', '🏫', 'școli', 90, 140, 70), ob('dr2', '📍', 'nume bilingve', 240, 140, 70), ob('dr3', '🎭', 'teatre', 390, 140, 70), ob('dr4', '🏛️', 'Parlament', 530, 140, 70),
  et('dr5', 'drepturile minorităților sunt apărate de lege', 312, 300, '#bbf7d0', 19),
];
const ZIUA = [ob('zi1', '🤝', 'respect', 170, 150, 90), ob('zi2', '🗓️', '18 decembrie', 450, 150, 90), et('zi3', 'Ziua Minorităților Naționale din România', 312, 300, '#fde68a', 19)];
const SALUT = [
  et('sa0', 'Bună ziua!', 312, 50, '#fde68a', 24),
  et('sa1', 'Jó napot! (maghiară)', 170, 140, '#e5e7eb', 20), et('sa2', 'Guten Tag! (germană)', 454, 140, '#e5e7eb', 20),
  et('sa3', 'İyi günler! (turcă)', 170, 230, '#e5e7eb', 20), et('sa4', 'Lačho dives! (romani)', 454, 230, '#e5e7eb', 20),
];
const CUVINTE = [
  et('cu1', 'din maghiară: oraș, gând', 312, 80, '#fed7aa', 20), et('cu2', 'din turcă: ciorbă, cafea', 312, 170, '#bfdbfe', 20), et('cu3', 'din germană: chelner, ștrand', 312, 260, '#bbf7d0', 20),
  et('cu4', 'cuvinte împrumutate de limba română', 312, 350, '#fde68a', 17),
];

const INTERVIU = [
  ob('in1', '📝', 'întrebări pregătite', 112, 140, 76), ob('in2', '🎤', 'ascult cu atenție', 312, 140, 76), ob('in3', '🙏', 'mulțumesc la final', 512, 140, 76),
  et('in4', 'interviu cu un vecin dintr-o altă comunitate', 312, 300, '#bbf7d0', 19),
];

// Capcane
const STRAIN = [ob('st1', '👶', 'născuți aici', 170, 150, 90), ob('st2', '🏡', 'strămoși de sute de ani', 450, 150, 90), et('st3', 'minoritate NU înseamnă străin', 312, 300, '#fecaca', 20)];
const STEREOTIP = [ob('sp1', '🙅', 'toți sunt la fel', 170, 150, 90), ob('sp2', '🧑‍🤝‍🧑', 'fiecare om e diferit', 450, 150, 90), et('sp3', 'STEREOTIP: idee grăbită și nedreaptă despre un grup', 312, 300, '#fde68a', 17)];
const DOUA = [ob('do1', '👩', 'mama: maghiară', 110, 140, 80), ob('do2', '🧒', 'două limbi', 312, 140, 80), ob('do3', '👨', 'tata: român', 514, 140, 80), et('do4', 'două culturi: o bogăție', 312, 300, '#bbf7d0', 20)];
const AMINTIRE = [ob('am1', '🕯️', 'amintire', 312, 130, 90), et('am2', '9 octombrie: comemorarea victimelor Holocaustului', 312, 290, '#e5e7eb', 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre comunitățile care trăiesc în România alături de români, de sute de ani: cine sunt, unde trăiesc și ce au adus țării noastre.' },
  { c: 'C', poza: 'gandeste', t: 'În vacanță, la Miercurea Ciuc, am văzut numele orașului scris în două limbi, în română și în maghiară. De ce?', s: { obiecte: PLACUTA } },
  { c: 'B', poza: 'arata', t: 'În Miercurea Ciuc, cei mai mulți locuitori sunt maghiari. Legea spune că, acolo unde o minoritate este numeroasă, numele localității se scrie și în limba ei. Este un semn de respect pentru toți locuitorii.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat că toți cetățenii României formează comunitatea națională și că fiecare comunitate își păstrează tradițiile. Azi cunoaștem comunitățile cu altă limbă și alte tradiții decât majoritatea.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Cine face parte din comunitatea națională?', var: ['toți cetățenii României', 'doar cei din capitală', 'doar cei care vorbesc o singură limbă'], corect: 'toți cetățenii României', bine: 'Corect! Oricare le-ar fi limba sau originea.', rau: 'Comunitatea națională îi cuprinde pe toți cetățenii României, oricare le-ar fi limba sau originea.' }, s: { obiecte: STIM } },
  { c: 'C', poza: 'gandeste', t: 'Și de unde știm câți oameni din fiecare comunitate trăiesc în țară?' },

  // Cuvinte importante
  { cap: 2, c: 'B', poza: 'arata', t: 'Întâi, cuvintele. Originea etnică arată din ce popor se trag strămoșii cuiva. Limba maternă este prima limbă învățată în familie. Minoritatea națională este o comunitate de cetățeni români cu altă origine, altă limbă maternă și alte tradiții decât majoritatea, adică grupul cel mai numeros.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Membrii minorităților naționale din România sunt:', var: ['cetățeni români', 'turiști străini', 'oaspeți de o vară'], corect: 'cetățeni români', bine: 'Corect! Au aceleași drepturi și datorii ca toți ceilalți cetățeni.', rau: 'Membrii minorităților sunt cetățeni români, născuți și crescuți aici, ca și părinții lor.' }, s: { obiecte: cu(TERMENI, ['te3', 'te4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, la întrebarea ta. Aflăm din recensământ, adică numărarea tuturor locuitorilor țării, făcută cam o dată la zece ani. La ultimul recensământ, cam unul din zece locuitori a spus că face parte dintr-o minoritate națională.', s: { obiecte: ZECE } },
  { c: 'B', q: { text: 'Ce este recensământul?', var: ['numărarea locuitorilor țării', 'o sărbătoare de toamnă', 'un joc popular'], corect: 'numărarea locuitorilor țării', bine: 'Bravo! Se face cam o dată la zece ani.', rau: 'Recensământul este numărarea tuturor locuitorilor țării, făcută cam o dată la zece ani.' }, s: { obiecte: cu(ZECE, 'zr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În România sunt recunoscute prin lege multe minorități naționale. Le cunoaștem pe rând, pe harta regiunilor istorice.', s: { obiecte: HARTA } },

  // Maghiarii și germanii
  { cap: 3, c: 'B', poza: 'arata', t: 'Maghiarii sunt cea mai numeroasă minoritate, aproximativ un milion de oameni, mai ales în Transilvania. Secuii, o comunitate a maghiarilor, trăiesc în Harghita, Covasna și Mureș.', s: { obiecte: HMAG } },
  { c: 'B', poza: 'arata', t: 'Din Covasna a pornit Csoma de Kőrös, un mare călător și cercetător. A ajuns până în Tibet și a scris primul dicționar tibetan–englez.', s: { obiecte: cu(HMAG, 'cs', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sașii, germani veniți în Transilvania acum peste opt sute de ani, au clădit orașe ca Sibiul, Brașovul și Sighișoara. În satele lor au ridicat biserici fortificate, adică înconjurate de ziduri groase. Unele sunt în patrimoniul UNESCO.', s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'Acum vreo trei sute de ani, alți germani, numiți șvabi, s-au așezat în Banat. Azi, comunitatea germană este mică, dar școlile cu predare în limba germană sunt căutate de mulți copii.', s: { obiecte: HGER } },
  { c: 'B', q: { text: 'Care este cea mai numeroasă minoritate din România?', var: ['maghiarii', 'armenii', 'grecii'], corect: 'maghiarii', bine: 'Corect! Sunt aproximativ un milion și trăiesc mai ales în Transilvania.', rau: 'Cea mai numeroasă minoritate este cea a maghiarilor, aproximativ un milion de oameni.' }, s: { obiecte: HMAG } },
  { c: 'B', q: { text: 'Cine a clădit bisericile fortificate din satele Transilvaniei?', var: ['sașii', 'tătarii', 'lipovenii'], corect: 'sașii', bine: 'Bravo! Sașii, germani din Transilvania.', rau: 'Bisericile fortificate sunt ale sașilor, germanii veniți în Transilvania acum peste opt sute de ani.' }, s: { obiecte: SASI } },

  // Romii, ucrainenii, lipovenii
  { cap: 4, c: 'B', poza: 'arata', t: 'Romii trăiesc în toată țara. Strămoșii lor au venit din India, iar aici sunt pomeniți în documente de peste șase sute de ani. Limba romani este înrudită cu limbi vorbite azi în India.', s: { obiecte: HROM } },
  { c: 'B', poza: 'arata', t: 'Vreme de secole, mulți romi au fost robi: nu erau liberi, ci aparțineau boierilor, mănăstirilor sau domnitorului. Oameni ca Mihail Kogălniceanu au cerut eliberarea lor. Robia a fost desființată în anii o mie opt sute cincizeci și cinci și o mie opt sute cincizeci și șase. Pe opt aprilie este Ziua Internațională a Romilor.', s: { obiecte: ROBIE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat în anii 1855–1856?', rostit: 'Ce s-a întâmplat în anii o mie opt sute cincizeci și cinci și o mie opt sute cincizeci și șase?', var: ['a fost desființată robia romilor', 'au venit sașii', 's-a construit o moschee'], corect: 'a fost desființată robia romilor', bine: 'Corect! Romii au devenit oameni liberi.', rau: 'Sașii au venit mult mai demult. În acei ani a fost desființată robia romilor, în Moldova și în Țara Românească.' }, s: { obiecte: ROBIE } },
  { c: 'B', poza: 'arata', t: 'Ucrainenii trăiesc mai ales în Maramureș și în Bucovina. Rușii lipoveni au venit acum vreo trei sute de ani, ca să-și păstreze credința ortodoxă de rit vechi. Trăiesc mai ales în Delta Dunării și țin sărbătorile după calendarul vechi.', s: { obiecte: HEST } },
  { c: 'B', q: { text: 'Unde trăiesc mai ales rușii lipoveni?', var: ['în Delta Dunării', 'în Banat', 'în Oltenia'], corect: 'în Delta Dunării', bine: 'Bravo! Mulți sunt pescari pricepuți.', rau: 'Rușii lipoveni trăiesc mai ales în Delta Dunării.' }, s: { obiecte: HEST } },

  // Alte comunități
  { cap: 5, c: 'B', poza: 'arata', t: 'În Dobrogea trăiesc de câteva sute de ani turci și tătari, cei mai mulți musulmani. La Constanța este Moscheea Regele Carol întâi, veche de peste o sută de ani, iar la Mangalia, cea mai veche moschee din țară.', s: { obiecte: HDOB } },
  { c: 'B', poza: 'arata', t: 'În Banat și în vest trăiesc sârbi, croați, bulgari, slovaci și cehi. Armenii și grecii au fost negustori pricepuți: armenii au construit mare parte din orașul Gherla, iar mulți greci au trăit în porturi dunărene, ca Brăila.', s: { obiecte: HVEST } },
  { c: 'B', poza: 'arata', t: 'Evreii au trăit mai ales în orașe. La Iași, în anul o mie opt sute șaptezeci și șase, Avram Goldfaden a înființat primul teatru profesionist în limba idiș din lume. Azi comunitatea lor e mică, dar își păstrează sinagogile și sărbătorile.', s: { obiecte: EVREI } },
  { c: 'B', q: { text: 'Vrei să vezi o moschee veche. În ce regiune mergi?', var: ['în Dobrogea', 'în Maramureș', 'în Bucovina'], corect: 'în Dobrogea', bine: 'Corect! La Constanța și la Mangalia sunt moschei vechi.', rau: 'Turcii și tătarii, cei mai mulți musulmani, trăiesc în Dobrogea. Acolo sunt moscheile vechi.' }, s: { obiecte: HDOB } },
  { c: 'B', q: { text: 'În ce oraș a luat naștere primul teatru profesionist în limba idiș?', var: ['Iași', 'Constanța', 'Sibiu'], corect: 'Iași', bine: 'Bravo! La Iași, prin Avram Goldfaden.', rau: 'Primul teatru profesionist în limba idiș a fost înființat la Iași, de Avram Goldfaden.' }, s: { obiecte: EVREI } },

  // Trăim împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Legea apără drepturile minorităților. Copiii pot învăța în limba maternă. Există teatre de stat în limbile minorităților, ca Teatrul Maghiar de Stat din Cluj sau Teatrul Evreiesc de Stat din București. Organizațiile minorităților au locuri în Parlament.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Pe optsprezece decembrie sărbătorim Ziua Minorităților Naționale din România. Ne amintim atunci că diversitatea face țara mai bogată și că respectul ne ajută să trăim bine împreună.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce drept au copiii din minoritățile naționale?', var: ['să învețe în limba maternă', 'să nu meargă la școală', 'să nu aibă buletin'], corect: 'să învețe în limba maternă', bine: 'Corect! Există școli și clase cu predare în limbile minorităților.', rau: 'Legea le dă dreptul să învețe în limba maternă.' }, s: { obiecte: cu(DREPTURI, 'dr1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe tablă scrie bună ziua în patru limbi vorbite în România: maghiara, germana, turca și limba romani. Încearcă să le citești cu voce tare!', s: { obiecte: SALUT } },
  { c: 'B', poza: 'arata', t: 'Și limbile trăiesc împreună. Limba română a împrumutat cuvinte de la comunitățile vecine. Oraș și gând vin din maghiară, ciorbă și cafea din turcă, iar chelner și ștrand din germană.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Cuvântul ciorbă a venit în limba română din limba:', var: ['turcă', 'germană', 'maghiară'], corect: 'turcă', bine: 'Bravo! Ca și cafea.', rau: 'Ciorbă și cafea vin din turcă. Din germană vin chelner și ștrand, iar din maghiară, oraș și gând.' }, s: { obiecte: cu(CUVINTE, 'cu2', { lumina: true }) } },

  { c: 'B', poza: 'arata', t: 'Fii și tu cercetător în localitatea ta! Caută lăcașuri de cult, nume de străzi, mâncăruri și cuvinte venite de la alte comunități. Poți face și un interviu cu un vecin dintr-o altă comunitate, cu întrebări pregătite dinainte.', s: { obiecte: INTERVIU } },
  { c: 'C', poza: 'bucuros', t: 'Aș putea s-o întreb pe colega mea cum se sărbătorește la ea acasă. Și îi povestesc și eu despre sărbătorile noastre!' },
  { c: 'B', q: { text: 'Faci un interviu cu un vecin dintr-o altă comunitate. Ce întrebare e potrivită?', var: ['Ce sărbători țineți în familie?', 'De ce nu ești ca mine?', 'Când pleci de aici?'], corect: 'Ce sărbători țineți în familie?', bine: 'Bravo! O întrebare politicoasă, care te ajută să cunoști o tradiție.', rau: 'Întrebările bune sunt politicoase și te ajută să afli ceva nou, de exemplu despre sărbătorile familiei lui.' }, s: { obiecte: INTERVIU } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: minoritate nu înseamnă străin. Membrii minorităților s-au născut aici, ca și părinții și bunicii lor. Mulți au strămoși care trăiesc pe aceste locuri de sute de ani.', s: { obiecte: STRAIN } },
  { c: 'B', poza: 'arata', t: 'A doua capcană este stereotipul: o idee grăbită și nedreaptă despre un grup întreg, ca și cum toți oamenii din el ar fi la fel. Dar fiecare om e diferit și îl cunoaștem după faptele lui.', s: { obiecte: STEREOTIP } },
  { c: 'B', q: { text: 'Care propoziție este un stereotip?', var: ['Toți oamenii dintr-un grup sunt la fel.', 'Fiecare om este diferit.', 'Colegul meu vorbește două limbi.'], corect: 'Toți oamenii dintr-un grup sunt la fel.', bine: 'Corect! Asta e o idee grăbită și nedreaptă.', rau: 'Stereotipul pune toți oamenii unui grup la un loc, ca și cum ar fi la fel. Dar fiecare om e diferit.' }, s: { obiecte: STEREOTIP } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un om poate face parte din două culturi deodată. Un copil cu mama maghiară și tatăl român poate vorbi ambele limbi și poate ține sărbătorile ambelor familii. Asta este o bogăție, nu o problemă.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Colega mea vorbește maghiara acasă și româna la școală. Și știe și engleză!' },
  { c: 'B', poza: 'arata', t: 'Istoria are și pagini triste. În al Doilea Război Mondial, mulți evrei și romi din România au fost persecutați, adică pedepsiți pe nedrept doar pentru originea lor. Pe nouă octombrie ne amintim de ei, ca așa ceva să nu se mai repete.', s: { obiecte: AMINTIRE } },
  { c: 'B', q: { text: 'De ce ne amintim de paginile triste ale istoriei?', var: ['ca nedreptățile să nu se repete', 'ca să ne certăm', 'ca să uităm mai repede'], corect: 'ca nedreptățile să nu se repete', bine: 'Bravo! Amintirea ne învață respectul.', rau: 'Ne amintim cu respect, ca asemenea nedreptăți să nu se mai repete.' }, s: { obiecte: AMINTIRE } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre minoritățile din România.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Minoritate națională: cetățeni români cu altă origine și limbă.', 'Recensământ: cam 1 din 10 locuitori face parte dintr-o minoritate.', 'Maghiarii (cei mai mulți), sașii și șvabii: Transilvania, Banat.', 'Romii: în toată țara; robia, desființată în 1855–1856.', 'Ucrainenii, lipovenii; turcii și tătarii din Dobrogea; evreii.', 'Drepturi: școală în limba maternă, nume bilingve, teatre.', '18 decembrie: Ziua Minorităților Naționale.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['origine etnică: poporul din care se trag strămoșii', 'limba maternă: prima limbă învățată în familie', 'minoritate națională: cetățeni cu altă origine și limbă', 'majoritate: grupul cel mai numeros', 'recensământ: numărarea locuitorilor', 'stereotip: idee nedreaptă despre un grup întreg'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Minoritatea națională: cetățeni români cu altă origine etnică, altă limbă maternă și alte tradiții decât majoritatea.',
    'Recensământul numără locuitorii țării; cam 1 din 10 locuitori face parte dintr-o minoritate.',
    'Maghiarii sunt cea mai numeroasă minoritate. Sașii (Transilvania) și șvabii (Banat) sunt germani.',
    'Romii trăiesc în toată țara; robia lor a fost desființată în 1855–1856.',
    'Ucrainenii: Maramureș, Bucovina. Lipovenii: Delta Dunării. Turcii și tătarii: Dobrogea.',
    'Minoritățile au dreptul la școală în limba maternă, la nume bilingve, la teatre și la locuri în Parlament.',
    '18 decembrie: Ziua Minorităților Naționale din România. Minoritate nu înseamnă străin.',
  ],
  cuvinte: [
    { cuvant: 'origine etnică', sens: 'poporul din care se trag strămoșii cuiva' },
    { cuvant: 'limbă maternă', sens: 'prima limbă învățată în familie' },
    { cuvant: 'minoritate națională', sens: 'cetățeni români cu altă origine, limbă și tradiții decât majoritatea' },
    { cuvant: 'recensământ', sens: 'numărarea tuturor locuitorilor țării' },
    { cuvant: 'stereotip', sens: 'idee grăbită și nedreaptă despre un grup întreg' },
  ],
  intrebari: [
    { q: 'Ce este o minoritate națională?', r: 'O comunitate de cetățeni români cu altă origine, limbă maternă și tradiții decât majoritatea.' },
    { q: 'Unde trăiesc mai ales turcii și tătarii? Dar rușii lipoveni?', r: 'Turcii și tătarii în Dobrogea; lipovenii în Delta Dunării.' },
    { q: 'Ce drepturi au minoritățile naționale?', r: 'Școală în limba maternă, nume bilingve ale localităților, teatre, locuri în Parlament.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Membrii minorităților naționale din România sunt:', null, 'cetățeni români', ['turiști străini', 'oaspeți de o vară'], 'Sunt cetățeni români, cu altă origine, limbă maternă și alte tradiții decât majoritatea.'),
    e('Cea mai numeroasă minoritate din România:', null, 'maghiarii', ['armenii', 'grecii'], 'Maghiarii sunt aproximativ un milion și trăiesc mai ales în Transilvania.'),
    e('Unde trăiesc mai ales turcii și tătarii?', null, 'în Dobrogea', ['în Maramureș', 'în Bucovina'], 'Turcii și tătarii trăiesc mai ales în Dobrogea, lângă Marea Neagră.'),
    e('Ce este limba maternă?', null, 'prima limbă învățată în familie', ['o limbă străină de la școală', 'limba din cărțile vechi'], 'Limba maternă o învățăm acasă, de mici.'),
    // mediu
    e('Ce este recensământul?', null, 'numărarea locuitorilor', ['o sărbătoare', 'un joc popular'], 'Recensământul este numărarea tuturor locuitorilor țării, făcută cam o dată la zece ani.'),
    e('Șvabii, germani veniți acum vreo trei sute de ani, s-au așezat mai ales în:', null, 'Banat', ['Dobrogea', 'Delta Dunării'], 'Sașii sunt în Transilvania, iar șvabii în Banat.'),
    e('De unde au venit, demult, strămoșii romilor?', null, 'din India', ['din Grecia', 'din Germania'], 'Limba romani este înrudită cu limbi vorbite azi în India.'),
    e('De ce au venit rușii lipoveni pe aceste locuri?', null, 'să-și păstreze credința', ['să caute aur', 'să vadă marea'], 'Lipovenii au venit ca să-și poată păstra credința de rit vechi.'),
    e('Cuvântul oraș a venit în limba română din limba:', null, 'maghiară', ['turcă', 'germană'], 'Oraș și gând vin din maghiară; ciorbă și cafea, din turcă; chelner și ștrand, din germană.'),
    e('Când este Ziua Minorităților Naționale din România?', null, 'pe 18 decembrie', ['pe 1 iunie', 'pe 1 martie'], 'Pe optsprezece decembrie.'),
    // de gândire
    e('Ce este un stereotip?', null, 'o idee nedreaptă despre un grup', ['o tradiție veche', 'un cuvânt împrumutat'], 'Stereotipul pune toți oamenii unui grup la un loc. Fiecare om este diferit.'),
    e('Un copil are mama ucraineancă și tatăl român. Ce este adevărat?', null, 'poate păstra ambele culturi', ['trebuie să aleagă una', 'nu are tradiții'], 'Un om poate face parte din două culturi deodată.'),
    e('De ce, în unele localități, numele e scris în două limbi?', null, 'acolo trăiește o minoritate numeroasă', ['din greșeală', 'pentru turiști'], 'Legea cere numele și în limba minorității, acolo unde aceasta e numeroasă.'),
    e('Ce înseamnă că un membru al unei minorități nu e străin?', null, 's-a născut și trăiește aici, ca cetățean', ['a venit ieri', 'nu vorbește nicio limbă'], 'Membrii minorităților au strămoși care trăiesc aici de sute de ani.'),
  ];
}
