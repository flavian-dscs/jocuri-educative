// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre rostogoliri, legări și ajutorul
// reciproc. Ce știm deja (rulările, ghemuitul, ordinea în care salteaua atinge corpul, rostogolirea înapoi cu palmele
// la urechi; regula de aur, încălzirea; cum citim numele: „din” / „în”, ghemuit / depărtat). Rostogolirea înainte din
// ghemuit în ghemuit, din depărtat în ghemuit, din ghemuit în depărtat. Rostogolirea înapoi din ghemuit în depărtat și
// din depărtat în ghemuit. Legarea elementelor acrobatice. Ajutorul și asigurarea între colegi (înainte, înapoi, stând
// pe omoplați, podul). Exersăm, capcane, aplicăm (legarea la clasă, rolurile, acasă); fișa. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-rostogoliri-legari-integral', baza: 'cl4-sport-rostogoliri-legari', titlu: 'Rostogoliri înainte și înapoi și legarea elementelor acrobatice', icon: '🔄', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-rostogoliri-legari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rostogolirile înainte', 'Rostogolirile înapoi', 'Legarea elementelor', 'Ajutorul între colegi', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const FOLOS = rand([['u1', '🦁', 'curaj'], ['u2', '🧭', 'orientare'], ['u3', '🤝', 'ajutor'], ['u4', '🛡️', 'căzături sigure']], 140, { m: 76, cls: 'ingust' });
const STIUT = coloanaCuv([['k1', 'rularea: mă legăn, nu trec peste cap'], ['k2', 'ghemuit: corpul ca o minge'], ['k3', 'salteaua atinge ceafa, nu creștetul'], ['k4', 'înapoi: palmele la urechi, împing'], ['k5', 'mă ridic fără sprijin pe palme']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 110, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', cls: 'ingust', x: 312, y: 110, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 110, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 260, '#fecdd3', 22),
  et('inc', 'încălzesc gâtul ușor, umerii, încheieturile', 312, 320, '#fef9c3', 20),
];
const NUME = [
  et('n0', 'rostogolire înainte DIN depărtat ÎN ghemuit', 312, 60, '#ffffff', 20),
  { k: 'n1', e: '🧍', l: 'DIN: poziția de plecare', cls: 'ingust', m: 80, x: 160, y: 170 },
  { k: 'n2', e: '🏁', l: 'ÎN: poziția de sosire', cls: 'ingust', m: 80, x: 464, y: 170 },
  et('n3', 'ghemuit: genunchii la piept', 312, 270, '#bbf7d0', 20),
  et('n4', 'depărtat: în picioare, picioarele depărtate', 312, 325, '#fde68a', 20),
];
const ORDINE = [
  ...randCuv([['o1', '1. palmele'], ['o2', '2. ceafa'], ['o3', '3. omoplații']], 110, { m: 22, bg: '#bbf7d0' }),
  ...randCuv([['o4', '4. spatele'], ['o5', '5. bazinul'], ['o6', '6. tălpile']], 210, { m: 22, bg: '#bbf7d0' }),
  et('cr', 'creștetul: niciodată', 312, 320, '#fecdd3', 22),
];
const DEP_GH = coloanaCuv([['d1', '1. stând depărtat, aplec trunchiul'], ['d2', '2. palmele pe saltea, între picioare'], ['d3', '3. bărbia în piept, împing din picioare'], ['d4', '4. strâng și îndoi picioarele'], ['d5', '5. ajung în ghemuit, apuc gambele']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const GH_DEP = coloanaCuv([['h1', '1. din ghemuit, rostogolire obișnuită'], ['h2', '2. spre final, întind picioarele'], ['h3', '3. le depărtez, tălpile pe saltea'], ['h4', '4. palmele împing între picioare, aproape'], ['h5', '5. ajung în stând depărtat']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const INAPOI = coloanaCuv([['b1', 'palmele la urechi, degetele spre umeri'], ['b2', 'împing când șoldurile trec peste cap'], ['b3', 'în depărtat: întind și depărtez picioarele'], ['b4', 'din depărtat: mă așez, frânând cu palmele'], ['b5', '... rulez, strâng genunchii, ajung ghemuit']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const LEGARE = coloanaCuv([['l1', 'sosirea unui element = plecarea următorului'], ['l2', 'înainte din ghemuit în depărtat'], ['l3', 'înapoi din depărtat în ghemuit'], ['l4', 'fără pauze și fără pași în plus']], 70, { m: 21, bg: '#fef9c3' }, 70);
const LEGARE2 = coloanaCuv([['m1', '1. Salut'], ['m2', '2. Înainte din ghemuit în depărtat'], ['m3', '3. Înapoi din depărtat în ghemuit'], ['m4', '4. Stând pe omoplați, prin rulare'], ['m5', '5. Rulare înainte, ridicare în stând'], ['m6', '6. Cumpăna pe un picior, salut']], 50, { m: 21, bg: '#e0f2fe' }, 58);
const DOUA = [et('aj', 'AJUTOR: îl sprijin în timpul mișcării', 312, 120, '#bbf7d0', 21), et('as', 'ASIGURARE: stau gata să-l prind', 312, 230, '#bfdbfe', 21)];
const AJUTOR = rand([['a1', '🔄', 'înainte: ceafa și coapsele'], ['a2', '🔙', 'înapoi: de bazin'], ['a3', '🕯️', 'pe omoplați: de glezne'], ['a4', '🌉', 'podul: sub spate']], 120, { m: 70, cls: 'ingust' });
const REGULI = coloanaCuv([['g1', 'ajut doar după ce arată profesorul'], ['g2', 'stau lateral, în genunchi'], ['g3', 'blând, în ritmul colegului'], ['g4', 'nu împing, nu trag brusc, nu de cap'], ['g5', 'profesorul aproape; el preia ce e greu']], 60, { m: 21, bg: '#fef9c3' }, 64);
const GRES = coloanaCuv([['x1', '✖ bărbia ridicată'], ['x2', '✖ genunchii desfăcuți, ies din direcție'], ['x3', '✖ în depărtat: palmele prea departe'], ['x4', '✖ înapoi: palmele nu împing'], ['x5', '✖ mă arunc pe spate din depărtat'], ['x6', '✖ ajutor brusc sau tras de cap'], ['x7', '✖ pornesc pe saltea ocupată']], 40, { m: 20, bg: '#fecdd3' }, 50);
const CRIT = coloanaCuv([['r1', 'spatele rotund, bărbia în piept'], ['r2', 'direcția dreaptă'], ['r3', 'legarea fără pauze']], 110, { m: 24, bg: '#bbf7d0' }, 90);
const ACASA = [
  { k: 'ac1', e: '🙌', l: 'rotiri ale încheieturilor', cls: 'ingust', x: 160, y: 130, m: 90 },
  { k: 'ac2', e: '🗣️', l: 'repet în gând pașii', x: 464, y: 130, m: 90 },
  et('ac3', 'rostogoliri și rulări: doar la sală', 312, 300, '#fecdd3', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre rostogoliri: înainte și înapoi, cu poziții noi de plecare și de sosire. Apoi le legăm între ele și învățăm să ne ajutăm colegii.', s: { obiecte: [{ k: 'd', e: '🔄', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosesc rostogolirile?' },
  { c: 'B', poza: 'arata', t: 'Ne dau curaj și ne învață să ne orientăm când corpul se întoarce. Ne învață să ne ajutăm unii pe alții. Și cine știe să se rostogolească își rotunjește spatele și cade mai sigur când se împiedică.', s: { obiecte: FOLOS } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? La rulare ne legănăm pe spatele rotund, fără să trecem peste cap. Din ghemuit, corpul e ca o minge. La rostogolirea înainte salteaua atinge ceafa, nu creștetul, iar la cea înapoi palmele stau la urechi și împing.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul lângă noi, care ne asigură. Ne încălzim gâtul ușor, fără rotiri bruște, apoi umerii și încheieturile mâinilor. Acasă nu ne rostogolim: nici pe pat, nici pe covor.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Rulările ne pregătesc: ne legănăm în ghemuit, înainte și înapoi, cu bărbia în piept, sau ne rulăm lateral, ca un butoi. Le facem la începutul fiecărei ore de acrobatică.' },
  { c: 'B', poza: 'arata', t: 'Numele fiecărei rostogoliri ne spune totul. După „din” vine poziția de plecare, după „în”, poziția de sosire. Ghemuit: genunchii la piept. Depărtat: în picioare, cu picioarele întinse și depărtate.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Rostogolire înapoi din ghemuit în depărtat. Unde ajungem?', var: ['în depărtat', 'în ghemuit', 'în culcat'], corect: 'în depărtat', bine: 'Corect! După „în” vine poziția de sosire.', rau: 'După „în” vine poziția de sosire: depărtat. Ghemuit e poziția de plecare.' }, s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce deosebește rularea de rostogolire?', var: ['la rulare nu trecem peste cap', 'la rulare stăm în picioare', 'nu e nicio diferență'], corect: 'la rulare nu trecem peste cap', bine: 'Bravo! La rostogolire trecem complet peste cap.', rau: 'La rulare ne legănăm pe spatele rotund și revenim. La rostogolire trecem complet peste cap.' }, s: { obiecte: STIUT } },

  // Rostogolirile înainte
  { cap: 2, c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în ghemuit o știi. Salteaua ne atinge pe rând: palmele, ceafa, omoplații, spatele, bazinul și tălpile. Creștetul, niciodată, pentru că bărbia stă în piept.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înainte din depărtat în ghemuit: din stând depărtat, aplecăm trunchiul și punem palmele pe saltea, între picioare. Bărbia în piept, împingem din picioare și ne rostogolim.', s: { obiecte: lum(DEP_GH, ['d1', 'd2', 'd3']) } },
  { c: 'B', poza: 'arata', t: 'În timpul rostogolirii strângem picioarele și le îndoim, genunchii vin la piept, iar la final apucăm scurt gambele și ajungem în ghemuit.', s: { obiecte: lum(DEP_GH, ['d4', 'd5']) } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în depărtat: ne rostogolim ca de obicei, dar spre final întindem picioarele și le depărtăm. Tălpile ajung pe saltea, depărtate, iar palmele împing repede în saltea, între picioare, aproape de corp. Ne ridicăm în stând depărtat.', s: { obiecte: GH_DEP } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să împing așa repede cu palmele?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, cu picioarele întinse, corpul nu mai are elan să se ridice singur. Împingerea în palme, aproape de corp, ridică trunchiul peste picioare.', s: { obiecte: lum(GH_DEP, 'h4') } },
  { c: 'B', q: { text: 'Rostogolire înainte în depărtat. Unde împing palmele la final?', var: ['între picioare, aproape de corp', 'departe, în fața picioarelor', 'nu împing deloc'], corect: 'între picioare, aproape de corp', bine: 'Corect! Așa ne ridicăm în stând depărtat.', rau: 'La final, palmele împing în saltea între picioare, aproape de corp, ca să ne ridicăm în depărtat.' }, s: { obiecte: lum(GH_DEP, 'h4') } },
  { c: 'B', q: { text: 'Din depărtat în ghemuit: ce fac picioarele în timpul rostogolirii?', var: ['se strâng și se îndoaie', 'rămân depărtate', 'se ridică spre tavan'], corect: 'se strâng și se îndoaie', bine: 'Bravo! Genunchii vin la piept și ajungem în ghemuit.', rau: 'Ca să ajungem în ghemuit, picioarele se strâng și se îndoaie, cu genunchii la piept.' }, s: { obiecte: lum(DEP_GH, 'd4') } },

  // Rostogolirile înapoi
  { cap: 3, c: 'B', poza: 'arata', t: 'La rostogolirea înapoi, bărbia stă în piept, iar palmele stau lângă urechi, cu degetele spre umeri. Când șoldurile trec peste cap, împingem puternic în palme, ca gâtul să nu ducă greutatea corpului.', s: { obiecte: lum(INAPOI, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din ghemuit în depărtat: ne lăsăm pe spatele rotund. Când șoldurile trec peste cap, întindem picioarele și le depărtăm, împingem în palme și ajungem în stând depărtat.', s: { obiecte: lum(INAPOI, 'b3') } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din depărtat în ghemuit: din stând depărtat, aplecăm trunchiul și ne așezăm încet pe saltea, frânând cu palmele. Rulăm înapoi pe spatele rotund, palmele vin lângă urechi, genunchii la piept, împingem și ajungem în ghemuit.', s: { obiecte: lum(INAPOI, ['b4', 'b5']) } },
  { c: 'C', poza: 'gandeste', t: 'Mi-e cam frică să mă las pe spate din picioare.' },
  { c: 'B', poza: 'arata', t: 'E firesc. Nu te arunci: cobori încet, iar palmele te frânează. La început, profesorul te ține de bazin și te ajută să treci peste cap.' },
  { c: 'B', q: { text: 'La rostogolirea înapoi, când împingem în palme?', var: ['când șoldurile trec peste cap', 'la început, din ghemuit', 'după ce ne ridicăm'], corect: 'când șoldurile trec peste cap', bine: 'Corect! Atunci împingerea ridică capul de pe saltea.', rau: 'Împingem exact când șoldurile trec peste cap. Așa gâtul nu duce greutatea corpului.' }, s: { obiecte: lum(INAPOI, 'b2') } },
  { c: 'B', q: { text: 'Rostogolire înapoi din depărtat. Cum ajungem pe saltea?', var: ['ne așezăm încet, frânând cu palmele', 'ne aruncăm pe spate', 'sărim înapoi'], corect: 'ne așezăm încet, frânând cu palmele', bine: 'Bravo! Coborârea e controlată.', rau: 'Din depărtat ne așezăm încet pe saltea, frânând cu palmele. Nu ne aruncăm pe spate.' }, s: { obiecte: lum(INAPOI, 'b4') } },

  // Legarea elementelor
  { cap: 4, c: 'B', poza: 'arata', t: 'Legarea elementelor înseamnă că le facem unul după altul, fără pauze și fără pași în plus. Secretul: poziția de sosire a unui element este poziția de plecare a următorului.', s: { obiecte: lum(LEGARE, ['l1', 'l4']) } },
  { c: 'B', poza: 'arata', t: 'De exemplu: rostogolire înainte din ghemuit în depărtat, apoi, din depărtat, rostogolire înapoi în ghemuit. Prima se termină exact unde pornește a doua.', s: { obiecte: lum(LEGARE, ['l2', 'l3']) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să leg și elementele de data trecută, cumpăna sau stând pe omoplați?' },
  { c: 'B', poza: 'arata', t: 'Da. Din ghemuit rulăm înapoi în stând pe omoplați, apoi rulăm înainte, în ghemuit, ne ridicăm și facem cumpăna. Așa se fac legările din gimnastica acrobatică.', s: { obiecte: LEGARE2 } },
  { c: 'B', q: { text: 'Ai terminat o rostogolire în depărtat. Ce element se leagă bine imediat?', var: ['înapoi din depărtat în ghemuit', 'înapoi din ghemuit în ghemuit', 'nimic, mă odihnesc'], corect: 'înapoi din depărtat în ghemuit', bine: 'Corect! Pornește exact din poziția în care ai ajuns.', rau: 'Următorul element pornește din poziția în care ai ajuns: depărtat. Deci înapoi din depărtat în ghemuit.' }, s: { obiecte: LEGARE } },
  { c: 'B', q: { text: 'Ai ajuns în ghemuit. Ce element poți lega imediat?', var: ['înainte din ghemuit în depărtat', 'înapoi din depărtat în ghemuit', 'nimic'], corect: 'înainte din ghemuit în depărtat', bine: 'Bravo! Pornește din ghemuit, exact unde ești.', rau: 'Din ghemuit pornesc elementele care încep „din ghemuit”, ca rostogolirea înainte din ghemuit în depărtat.' }, s: { obiecte: LEGARE } },

  // Ajutorul între colegi
  { cap: 5, c: 'B', poza: 'arata', t: 'La clasa a patra învățăm să ne ajutăm unii pe alții. Ajutorul înseamnă să sprijini colegul în timpul mișcării. Asigurarea înseamnă să stai lângă el, gata să-l prinzi dacă ceva nu merge.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Cine ajută stă lateral, în genunchi, lângă saltea. La rostogolirea înainte pune o mână pe ceafă, ca bărbia să rămână în piept, iar cu cealaltă, sub coapse, ajută rostogolirea.', s: { obiecte: lum(AJUTOR, 'a1') } },
  { c: 'B', poza: 'arata', t: 'La rostogolirea înapoi ține colegul de bazin și îl ridică ușor când trec șoldurile peste cap. Așa gâtul colegului e ușurat.', s: { obiecte: lum(AJUTOR, 'a2') } },
  { c: 'B', poza: 'arata', t: 'La stând pe omoplați, colegul care ajută stă lângă capul celui care execută și îl ține ușor de glezne, ca să găsească linia. La pod, profesorul pune o mână sub spate.', s: { obiecte: lum(AJUTOR, ['a3', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Regulile ajutorului: ajutăm doar după ce ne arată profesorul, blând, în ritmul colegului. Nu împingem, nu tragem brusc și nu tragem niciodată de cap. Profesorul e aproape și preia elementele grele.', s: { obiecte: REGULI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu sunt sigur că pot să-l ajut bine?' },
  { c: 'B', poza: 'arata', t: 'Spui profesorului. Și cel care execută spune când e pregătit. Ne ajutăm pe rând, ca fiecare să învețe și să ajute, și să aibă încredere unul în altul.', s: { obiecte: lum(REGULI, 'g5') } },
  { c: 'B', q: { text: 'De unde îl ții pe colegul care se rostogolește înapoi?', var: ['de bazin', 'de cap', 'de mâini'], corect: 'de bazin', bine: 'Corect! Ridici ușor bazinul, ca să-i fie ușor gâtului.', rau: 'La rostogolirea înapoi, colegul e ținut de bazin și ridicat ușor. De cap nu tragem niciodată.' }, s: { obiecte: lum(AJUTOR, 'a2') } },
  { c: 'B', q: { text: 'Să stai lângă coleg, gata să-l prinzi dacă ceva nu merge, se numește...', var: ['asigurare', 'rulare', 'legare'], corect: 'asigurare', bine: 'Bravo! Ajutorul sprijină, asigurarea e pregătirea de a interveni.', rau: 'Asigurarea înseamnă să stai gata să intervii. Ajutorul înseamnă să sprijini colegul în timpul mișcării.' }, s: { obiecte: DOUA } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum spune-mi tu pașii rostogolirii înapoi din depărtat în ghemuit.', s: { obiecte: INAPOI } },
  { c: 'C', poza: 'gandeste', t: 'Din depărtat mă las să cad pe spate, cu palmele pe genunchi, și mă rostogolesc.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Nu cazi: te așezi încet, frânând cu palmele pe saltea. Apoi palmele vin repede lângă urechi, nu pe genunchi, ca să poată împinge când trec șoldurile peste cap.', s: { obiecte: lum(INAPOI, ['b4', 'b1']) } },
  { c: 'B', q: { text: 'La rostogolirea înainte, unde pui mâna ca să-l ajuți pe coleg?', var: ['pe ceafă, ca bărbia să rămână în piept', 'pe frunte, ca să-i ridic capul', 'pe glezne'], corect: 'pe ceafă, ca bărbia să rămână în piept', bine: 'Corect! Ceafa rotunjită ferește creștetul.', rau: 'La rostogolirea înainte, mâna stă pe ceafă, ca bărbia să rămână în piept. Ridicarea capului l-ar face să se lovească.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele știute: bărbia ridicată, iar capul se lovește de saltea, și genunchii desfăcuți, iar corpul iese din direcție. Capcanele noi: în depărtat punem palmele prea departe, iar la rostogolirea înapoi palmele nu împing.', s: { obiecte: lum(GRES, ['x1', 'x2', 'x3', 'x4']) } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: din depărtat ne aruncăm pe spate, colegul care ajută trage brusc sau de cap, sau pornim pe o saltea pe care încă e cineva.', s: { obiecte: lum(GRES, ['x5', 'x6', 'x7']) } },
  { c: 'B', q: { text: 'Ana nu se poate ridica la finalul rostogolirii în depărtat. Ce greșește, probabil?', var: ['pune palmele prea departe', 'ține bărbia în piept', 'întinde picioarele'], corect: 'pune palmele prea departe', bine: 'Bravo! Palmele aproape de corp ridică trunchiul.', rau: 'Bărbia în piept și picioarele întinse sunt corecte. Palmele prea departe de corp nu mai pot ridica trunchiul.' } },
  { c: 'B', q: { text: 'Te-ai rostogolit și ai ieșit într-o parte, de pe saltea. Ce s-a întâmplat?', var: ['s-au desfăcut genunchii', 'bărbia a stat în piept', 'am salutat la final'], corect: 's-au desfăcut genunchii', bine: 'Exact! Genunchii strânși țin corpul pe direcție.', rau: 'Corpul iese într-o parte când genunchii se desfac. Îi ținem strânși.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere la gât sau la spate ori te ia amețeala, te oprești și îi spui profesorului. Bei apă și faci o pauză. Nu continui doar ca să termini.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'mă opresc, spun, beau apă' }] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La sală facem o legare: salut, rostogolire înainte din ghemuit în depărtat, rostogolire înapoi din depărtat în ghemuit, stând pe omoplați prin rulare, rulare înainte, ridicare, cumpăna și salut. La saltea lucrăm pe rând: unul execută, altul ajută, ceilalți privesc și învață.', s: { obiecte: LEGARE2 } },
  { c: 'B', poza: 'arata', t: 'Profesorul urmărește spatele rotund cu bărbia în piept, direcția dreaptă și legarea fără pauze. Fiecare copil învață în ritmul lui.', s: { obiecte: CRIT } },
  { c: 'B', poza: 'arata', t: 'Acasă facem doar exerciții sigure: rotiri ale încheieturilor și repetarea pașilor în gând. Rostogolirile și rulările rămân pentru saltea, cu profesorul.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Fratele tău mai mic vrea să facă rostogoliri pe pat. Ce îi spui?', var: ['doar la sală, cu profesorul', 'încearcă, dar încet', 'doar pe pernă'], corect: 'doar la sală, cu profesorul', bine: 'Corect! Rostogolirile cer saltea de gimnastică și un profesor care asigură.', rau: 'Pe pat sau pe pernă gâtul nu e apărat. Rostogolirile se fac doar la sală, cu profesorul.' }, s: { obiecte: ACASA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Doar la ora de sport, pe saltea, cu profesorul.', '„Din” = poziția de plecare; „în” = poziția de sosire.', 'Bărbia în piept, spatele rotund; creștetul nu atinge salteaua.', 'În depărtat: întind și depărtez picioarele, palmele împing aproape.', 'Înapoi: palmele la urechi, împing când trec șoldurile peste cap.', 'Legare: sosirea unui element e plecarea următorului.', 'Ajut din lateral, blând: ceafa, bazinul, gleznele.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ghemuit: genunchii și bărbia la piept', 'depărtat: în picioare, picioarele depărtate', 'legare: elemente făcute unul după altul', 'ajutor: sprijin colegul în timpul mișcării', 'asigurare: stau gata să intervin'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Rostogolirile se fac doar la ora de sport, pe saltea, după încălzire, cu profesorul lângă noi.',
    'În numele elementului, „din” arată poziția de plecare, iar „în” poziția de sosire (ghemuit sau depărtat).',
    'La toate rostogolirile bărbia stă în piept și spatele e rotund; creștetul nu atinge salteaua.',
    'Rostogolirea în depărtat: spre final întindem și depărtăm picioarele, iar palmele împing între picioare, aproape de corp.',
    'Rostogolirea înapoi: palmele la urechi; împingem în palme când șoldurile trec peste cap. Din depărtat ne așezăm încet.',
    'Legarea: poziția de sosire a unui element este poziția de plecare a următorului.',
    'Ajutorul se dă din lateral, blând, cum arată profesorul: ceafa la înainte, bazinul la înapoi, gleznele la stând pe omoplați.',
  ],
  cuvinte: [
    { cuvant: 'ghemuit', sens: 'poziția cu genunchii și bărbia la piept' },
    { cuvant: 'depărtat', sens: 'în picioare, cu picioarele întinse și depărtate' },
    { cuvant: 'legare', sens: 'elemente acrobatice făcute unul după altul, fără pauze' },
    { cuvant: 'ajutor', sens: 'sprijinul dat colegului în timpul mișcării' },
    { cuvant: 'asigurare', sens: 'stăm lângă coleg, gata să intervenim dacă ceva nu merge' },
  ],
  intrebari: [
    { q: 'Ce înseamnă „din” și „în” în numele unei rostogoliri?', r: '„Din” = poziția de plecare; „în” = poziția de sosire.' },
    { q: 'Când împingem în palme la rostogolirea înapoi?', r: 'Când șoldurile trec peste cap.' },
    { q: 'De unde ții colegul pe care îl ajuți la rostogolirea înapoi?', r: 'De bazin, ridicându-l ușor.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul. „Din” arată poziția de plecare, „în” poziția de sosire. Bărbia stă în piept, iar la rostogolirea înapoi împingem în palme.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ghemuit înseamnă...', null, 'genunchii la piept', ['picioarele depărtate', 'culcat pe burtă'], 'În ghemuit corpul e strâns, ca o minge.'),
    e('Depărtat înseamnă...', null, 'în picioare, cu picioarele depărtate', ['genunchii la piept', 'culcat pe spate'], 'În depărtat stăm în picioare, cu picioarele întinse și depărtate.'),
    e('La toate rostogolirile, bărbia stă...', null, 'în piept', ['sus', 'într-o parte'], 'Bărbia în piept apără gâtul.'),
    e('În numele unei rostogoliri, după „în” vine...', null, 'poziția de sosire', ['poziția de plecare', 'numele colegului'], 'Din = de unde pornesc; în = unde ajung.'),
    // mediu
    e('La rostogolirea înainte, după palme, salteaua atinge...', null, 'ceafa', ['creștetul', 'fruntea'], 'Bărbia în piept face ca salteaua să atingă ceafa.'),
    e('Rostogolire înainte din depărtat: palmele se pun...', null, 'pe saltea, între picioare', ['pe genunchi', 'la urechi'], 'Aplecăm trunchiul și punem palmele între picioare.'),
    e('Rostogolire înainte în depărtat: la final, palmele împing...', null, 'între picioare, aproape de corp', ['departe, în față', 'pe genunchi'], 'Palmele aproape de corp ridică trunchiul.'),
    e('La rostogolirea înapoi, palmele stau...', null, 'lângă urechi', ['pe genunchi', 'pe burtă'], 'Lângă urechi, cu degetele spre umeri, gata să împingă.'),
    e('Legarea: poziția de sosire a unui element este...', null, 'poziția de plecare a următorului', ['o pauză lungă', 'salutul final'], 'Așa elementele curg unul după altul.'),
    e('La stând pe omoplați, colegul care ajută te ține de...', null, 'glezne', ['cap', 'urechi'], 'Ținut de glezne, corpul își găsește linia.'),
    // de gândire
    e('Ai ajuns în depărtat. Ce element poți lega imediat?', null, 'rostogolire înapoi din depărtat în ghemuit', ['rostogolire înapoi din ghemuit în depărtat', 'nimic'], 'Următorul element pornește din poziția în care ai ajuns.'),
    e('Matei e tras de mâini de colegul care îl ajută la rostogolirea înapoi. Ce e greșit?', null, 'trebuie ținut de bazin', ['nimic, e corect', 'trebuie tras de cap'], 'Mâinile lui împing în saltea; ajutorul ține de bazin.'),
    e('Ioana se aruncă pe spate din depărtat. Ce îi spui?', null, 'să se așeze încet, frânând cu palmele', ['să se arunce mai tare', 'să închidă ochii'], 'Din depărtat, coborârea pe saltea e controlată.'),
    e('Te doare gâtul după o rostogolire. Ce faci?', null, 'mă opresc și spun profesorului', ['mai încerc o dată', 'nu spun nimic'], 'La durere sau amețeală ne oprim și spunem.'),
  ];
}
