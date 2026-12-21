// Educație fizică, clasa a IV-a (varianta Aprofundată): rostogoliri înainte și înapoi, legări și ajutorul reciproc.
// Ce știm de la clasa a III-a; regula de aur, asigurarea, încălzirea; numele elementelor („din” / „în”, ghemuit /
// depărtat); rostogolirea înainte din ghemuit în ghemuit, din depărtat în ghemuit, din ghemuit în depărtat; rostogolirea
// înapoi din ghemuit în depărtat și din depărtat în ghemuit; legarea elementelor; ajutorul și asigurarea între colegi
// (înainte, înapoi, stând pe omoplați); exersăm cu corecturi; capcanele; oprirea la durere sau amețeală; aplicăm: o
// legare pentru clasă, ce urmărește profesorul, rolurile la saltea, ce facem acasă. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-rostogoliri-legari-complet', baza: 'cl4-sport-rostogoliri-legari', titlu: 'Rostogoliri înainte și înapoi și legarea elementelor acrobatice', icon: '🔄', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-rostogoliri-legari'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const STIUT = coloanaCuv([['k1', 'rularea: mă legăn, nu trec peste cap'], ['k2', 'ghemuit: corpul ca o minge'], ['k3', 'salteaua atinge ceafa, nu creștetul'], ['k4', 'înapoi: palmele la urechi, împing'], ['k5', 'mă ridic fără sprijin pe palme']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 120, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', cls: 'ingust', x: 312, y: 120, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 120, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 300, '#fecdd3', 22),
];
const INCALZ = coloanaCuv([['c1', 'alergare ușoară'], ['c2', 'gâtul: ușor, fără rotiri bruște'], ['c3', 'umerii și spatele: rotiri, aplecări'], ['c4', 'încheieturile mâinilor: rotiri'], ['c5', 'rulări înainte și înapoi, în ghemuit']], 60, { m: 21, bg: '#fef9c3' }, 64);
const NUME = [
  et('n0', 'rostogolire înainte DIN depărtat ÎN ghemuit', 312, 60, '#ffffff', 20),
  { k: 'n1', e: '🧍', l: 'DIN: poziția de plecare', cls: 'ingust', m: 80, x: 160, y: 170 },
  { k: 'n2', e: '🏁', l: 'ÎN: poziția de sosire', cls: 'ingust', m: 80, x: 464, y: 170 },
  et('n3', 'ghemuit: genunchii la piept', 312, 270, '#bbf7d0', 20),
  et('n4', 'depărtat: în picioare, picioarele depărtate', 312, 325, '#fde68a', 20),
];
const DEP_GH = coloanaCuv([['d1', '1. stând depărtat, aplec trunchiul'], ['d2', '2. palmele pe saltea, între picioare'], ['d3', '3. bărbia în piept, împing din picioare'], ['d4', '4. strâng și îndoi picioarele'], ['d5', '5. ajung în ghemuit, apuc gambele']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const GH_DEP = coloanaCuv([['h1', '1. din ghemuit, rostogolire obișnuită'], ['h2', '2. spre final, întind picioarele'], ['h3', '3. le depărtez, tălpile pe saltea'], ['h4', '4. palmele împing între picioare, aproape'], ['h5', '5. ajung în stând depărtat']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const INAPOI = coloanaCuv([['b1', 'palmele la urechi, degetele spre umeri'], ['b2', 'împing când șoldurile trec peste cap'], ['b3', 'în depărtat: întind și depărtez picioarele'], ['b4', 'din depărtat: mă așez, frânând cu palmele'], ['b5', '... rulez, strâng genunchii, ajung ghemuit']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const LEGARE = coloanaCuv([['l1', 'sosirea unui element = plecarea următorului'], ['l2', 'înainte din ghemuit în depărtat'], ['l3', 'înapoi din depărtat în ghemuit'], ['l4', 'fără pauze și fără pași în plus']], 70, { m: 21, bg: '#fef9c3' }, 70);
const DOUA = [et('aj', 'AJUTOR: îl sprijin în timpul mișcării', 312, 120, '#bbf7d0', 21), et('as', 'ASIGURARE: stau gata să-l prind', 312, 230, '#bfdbfe', 21)];
const AJUTOR = rand([['a1', '🔄', 'înainte: ceafa și coapsele'], ['a2', '🔙', 'înapoi: de bazin, ridic ușor'], ['a3', '🕯️', 'pe omoplați: de glezne']], 140, { m: 76, cls: 'ingust' });
const GRES = coloanaCuv([['x1', '✖ bărbia ridicată'], ['x2', '✖ genunchii desfăcuți, ies din direcție'], ['x3', '✖ în depărtat: palmele prea departe'], ['x4', '✖ înapoi: palmele nu împing'], ['x5', '✖ mă arunc pe spate din depărtat'], ['x6', '✖ ajutor brusc sau tras de cap'], ['x7', '✖ pornesc pe saltea ocupată']], 40, { m: 20, bg: '#fecdd3' }, 50);
const LEGARE2 = coloanaCuv([['m1', '1. Salut'], ['m2', '2. Înainte din ghemuit în depărtat'], ['m3', '3. Înapoi din depărtat în ghemuit'], ['m4', '4. Stând pe omoplați, prin rulare'], ['m5', '5. Rulare înainte, ridicare în stând'], ['m6', '6. Salut']], 50, { m: 21, bg: '#e0f2fe' }, 58);
const CRIT = coloanaCuv([['r1', 'spatele rotund, bărbia în piept'], ['r2', 'direcția dreaptă'], ['r3', 'legarea fără pauze']], 110, { m: 24, bg: '#bbf7d0' }, 90);
const ACASA = [
  { k: 'ac1', e: '🙌', l: 'rotiri ale încheieturilor', cls: 'ingust', x: 160, y: 130, m: 90 },
  { k: 'ac2', e: '🗣️', l: 'repet în gând pașii', x: 464, y: 130, m: 90 },
  et('ac3', 'rostogoliri și rulări: doar la sală', 312, 300, '#fecdd3', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm pe larg rostogolirile înainte și înapoi, cu poziții noi de plecare și de sosire. Le legăm între ele și învățăm să ne ajutăm colegii.', s: { obiecte: [{ k: 'd', e: '🔄', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ce știm deja? La rulare ne legănăm pe spatele rotund, fără să trecem peste cap. Din ghemuit, corpul e ca o minge. La rostogolirea înainte salteaua atinge ceafa, nu creștetul, iar la cea înapoi palmele stau la urechi și împing.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul lângă noi, care ne asigură. Acasă nu le facem: nici pe pat, nici pe covor, nici pe iarbă.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Ne încălzim bine: gâtul îl mișcăm ușor, fără rotiri bruște, rotim umerii și încheieturile mâinilor, apoi facem câteva rulări înainte și înapoi, în ghemuit.', s: { obiecte: INCALZ } },
  { c: 'B', q: { text: 'Unde exersăm rostogolirile?', var: ['la sală, pe saltea, cu profesorul', 'acasă, pe pat', 'în parc, pe iarbă'], corect: 'la sală, pe saltea, cu profesorul', bine: 'Corect! Saltea de gimnastică și profesorul aproape.', rau: 'Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul. Patul și iarba nu sunt locuri sigure.' }, s: { obiecte: SIGUR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numele fiecărei rostogoliri ne spune totul. După „din” vine poziția de plecare, după „în”, poziția de sosire. Ghemuit: genunchii la piept. Depărtat: în picioare, cu picioarele întinse și depărtate.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Rostogolire înapoi din ghemuit în depărtat. Unde ajungem?', var: ['în depărtat', 'în ghemuit', 'în culcat'], corect: 'în depărtat', bine: 'Bravo! După „în” vine poziția de sosire.', rau: 'După „în” vine poziția de sosire: depărtat. Ghemuit e poziția de plecare.' }, s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înainte din depărtat în ghemuit, pe pași: din stând depărtat, aplecăm trunchiul și punem palmele pe saltea, între picioare. Bărbia în piept, împingem din picioare și ne rostogolim.', s: { obiecte: lum(DEP_GH, ['d1', 'd2', 'd3']) } },
  { c: 'B', poza: 'arata', t: 'În timpul rostogolirii strângem picioarele și le îndoim, genunchii vin la piept, iar la final apucăm scurt gambele și ajungem în ghemuit.', s: { obiecte: lum(DEP_GH, ['d4', 'd5']) } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în depărtat: ne rostogolim ca de obicei, dar spre final întindem picioarele și le depărtăm. Tălpile ajung pe saltea, depărtate, iar palmele împing repede în saltea, între picioare, aproape de corp.', s: { obiecte: GH_DEP } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să împing așa repede cu palmele?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, cu picioarele întinse, corpul nu mai are elan să se ridice singur. Împingerea în palme, aproape de corp, ridică trunchiul peste picioare.', s: { obiecte: lum(GH_DEP, 'h4') } },
  { c: 'B', q: { text: 'Rostogolire înainte în depărtat. Unde împing palmele la final?', var: ['între picioare, aproape de corp', 'departe, în fața picioarelor', 'nu împing deloc'], corect: 'între picioare, aproape de corp', bine: 'Corect! Așa ne ridicăm în stând depărtat.', rau: 'La final, palmele împing în saltea între picioare, aproape de corp, ca să ne ridicăm în depărtat.' }, s: { obiecte: lum(GH_DEP, 'h4') } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din ghemuit în depărtat: palmele la urechi, ne lăsăm pe spatele rotund. Când șoldurile trec peste cap, întindem picioarele și le depărtăm, împingem în palme și ajungem în stând depărtat.', s: { obiecte: lum(INAPOI, ['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din depărtat în ghemuit: din stând depărtat, aplecăm trunchiul și ne așezăm încet pe saltea, frânând cu palmele. Rulăm înapoi pe spatele rotund, palmele vin lângă urechi, genunchii la piept, împingem și ajungem în ghemuit.', s: { obiecte: lum(INAPOI, ['b4', 'b5']) } },
  { c: 'C', poza: 'gandeste', t: 'Mi-e cam frică să mă las pe spate din picioare.' },
  { c: 'B', poza: 'arata', t: 'E firesc. Nu te arunci: cobori încet, iar palmele te frânează. La început, profesorul te ține de bazin și te ajută să treci peste cap.' },
  { c: 'B', q: { text: 'La rostogolirea înapoi, când împingem în palme?', var: ['când șoldurile trec peste cap', 'la început, din ghemuit', 'după ce ne ridicăm'], corect: 'când șoldurile trec peste cap', bine: 'Bravo! Atunci împingerea ridică capul de pe saltea.', rau: 'Împingem exact când șoldurile trec peste cap. Așa gâtul nu duce greutatea corpului.' }, s: { obiecte: lum(INAPOI, 'b2') } },
  { c: 'B', poza: 'arata', t: 'Legarea elementelor înseamnă că le facem unul după altul, fără pauze. Secretul: poziția de sosire a unui element este poziția de plecare a următorului.', s: { obiecte: LEGARE } },
  { c: 'B', q: { text: 'Ai terminat o rostogolire în depărtat. Ce element se leagă bine imediat?', var: ['înapoi din depărtat în ghemuit', 'înapoi din ghemuit în ghemuit', 'nimic, mă odihnesc'], corect: 'înapoi din depărtat în ghemuit', bine: 'Corect! Pornește exact din poziția în care ai ajuns.', rau: 'Următorul element pornește din poziția în care ai ajuns: depărtat. Deci înapoi din depărtat în ghemuit.' }, s: { obiecte: LEGARE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra învățăm să ne ajutăm unii pe alții. Ajutorul înseamnă să sprijini colegul în timpul mișcării. Asigurarea înseamnă să stai lângă el, gata să-l prinzi dacă ceva nu merge.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Cine ajută stă lateral, în genunchi. La rostogolirea înainte: o mână pe ceafă, ca bărbia să rămână în piept, cealaltă sub coapse. La rostogolirea înapoi: ține de bazin și ridică ușor. La stând pe omoplați: ține de glezne.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'De unde îl ții pe colegul care se rostogolește înapoi?', var: ['de bazin', 'de cap', 'de mâini'], corect: 'de bazin', bine: 'Bravo! Ridici ușor bazinul, ca să-i fie ușor gâtului.', rau: 'La rostogolirea înapoi, colegul e ținut de bazin și ridicat ușor. De cap nu tragem niciodată.' }, s: { obiecte: lum(AJUTOR, 'a2') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu pașii rostogolirii înapoi din depărtat în ghemuit.', s: { obiecte: INAPOI } },
  { c: 'C', poza: 'gandeste', t: 'Din depărtat mă las să cad pe spate, cu palmele pe genunchi, și mă rostogolesc.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Nu cazi: te așezi încet, frânând cu palmele pe saltea. Apoi palmele vin repede lângă urechi, nu pe genunchi, ca să poată împinge când trec șoldurile peste cap.', s: { obiecte: lum(INAPOI, ['b4', 'b1']) } },
  { c: 'C', poza: 'gandeste', t: 'Și când îl ajut pe Matei la rostogolirea înapoi, îl trag de mâini, ca să treacă mai repede.' },
  { c: 'B', poza: 'arata', t: 'Nu de mâini: mâinile lui trebuie să împingă în saltea. Îl ții de bazin și îl ridici ușor, în ritmul lui, fără să tragi brusc.', s: { obiecte: lum(AJUTOR, 'a2') } },
  { c: 'B', q: { text: 'La rostogolirea înainte, unde pui mâna ca să-l ajuți pe coleg?', var: ['pe ceafă, ca bărbia să rămână în piept', 'pe frunte, ca să-i ridic capul', 'pe glezne'], corect: 'pe ceafă, ca bărbia să rămână în piept', bine: 'Corect! Ceafa rotunjită ferește creștetul.', rau: 'La rostogolirea înainte, mâna stă pe ceafă, ca bărbia să rămână în piept. Ridicarea capului l-ar face să se lovească.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele știute: bărbia ridicată, iar capul se lovește de saltea, și genunchii desfăcuți, iar corpul iese din direcție, într-o parte.', s: { obiecte: lum(GRES, ['x1', 'x2']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele noi: în depărtat punem palmele prea departe și nu ne mai putem ridica; la rostogolirea înapoi palmele nu împing; din depărtat ne aruncăm pe spate în loc să ne așezăm încet.', s: { obiecte: lum(GRES, ['x3', 'x4', 'x5']) } },
  { c: 'B', poza: 'arata', t: 'Și capcanele colegului care ajută: ajutorul brusc sau tragerea de cap. Iar nimeni nu pornește pe o saltea pe care încă e cineva.', s: { obiecte: lum(GRES, ['x6', 'x7']) } },
  { c: 'B', q: { text: 'Ana nu se poate ridica la finalul rostogolirii în depărtat. Ce greșește, probabil?', var: ['pune palmele prea departe', 'ține bărbia în piept', 'întinde picioarele'], corect: 'pune palmele prea departe', bine: 'Bravo! Palmele aproape de corp ridică trunchiul.', rau: 'Bărbia în piept și picioarele întinse sunt corecte. Palmele prea departe de corp nu mai pot ridica trunchiul.' } },
  { c: 'B', q: { text: 'Colegul încă se ridică de pe saltea. Ce faci?', var: ['aștept să iasă și semnalul', 'pornesc și eu', 'îl împing'], corect: 'aștept să iasă și semnalul', bine: 'Corect! Pe saltea e un singur copil odată.', rau: 'Pe saltea pornește un singur copil. Aștepți să iasă colegul și semnalul profesorului.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere la gât sau la spate ori te ia amețeala, te oprești și îi spui profesorului. Bei apă și faci o pauză. Nu continui doar ca să termini.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'mă opresc, spun, beau apă' }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală facem o legare: salut, rostogolire înainte din ghemuit în depărtat, rostogolire înapoi din depărtat în ghemuit, stând pe omoplați prin rulare, rulare înainte, ridicare și salut.', s: { obiecte: LEGARE2 } },
  { c: 'B', poza: 'arata', t: 'Profesorul urmărește spatele rotund cu bărbia în piept, direcția dreaptă și legarea fără pauze. La saltea lucrăm pe rând: unul execută, altul ajută, ceilalți privesc și învață.', s: { obiecte: CRIT } },
  { c: 'B', poza: 'arata', t: 'Acasă facem doar exerciții sigure: rotiri ale încheieturilor și repetarea pașilor în gând. Rostogolirile și rulările rămân pentru saltea, cu profesorul.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ce poți face acasă ca să te pregătești?', var: ['repet în gând pașii', 'rostogoliri pe pat', 'rulări pe covor'], corect: 'repet în gând pașii', bine: 'Bravo! Pașii știuți pe de rost te ajută la sală.', rau: 'Rostogolirile și rulările se fac doar la sală. Acasă repeți pașii în gând și rotești încheieturile.' }, s: { obiecte: ACASA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre rostogoliri, legări și ajutor.', s: { obiecte: [], card: { titlu: '⭐ Rostogoliri și legări', randuri: ['Doar la ora de sport, pe saltea, cu profesorul', '„Din” = de unde pornesc, „în” = unde ajung', 'În depărtat: întind picioarele, palmele împing aproape', 'Înapoi: împing în palme când trec șoldurile', 'Legare: sosirea unuia e plecarea următorului', 'Ajut din lateral, blând: ceafa, bazinul, gleznele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul. „Din” arată poziția de plecare, „în” poziția de sosire. Bărbia stă în piept, iar la rostogolirea înapoi împingem în palme.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Depărtat înseamnă...', null, 'în picioare, cu picioarele depărtate', ['genunchii la piept', 'culcat pe spate'], 'În depărtat stăm în picioare, cu picioarele întinse și depărtate.'),
    b('La toate rostogolirile, bărbia stă...', null, 'în piept', ['sus', 'într-o parte'], 'Bărbia în piept apără gâtul.'),
    b('În numele unei rostogoliri, după „din” vine...', null, 'poziția de plecare', ['poziția de sosire', 'numele colegului'], 'Din = de unde pornesc; în = unde ajung.'),
    // mediu
    e('Rostogolire înainte din depărtat: palmele se pun...', null, 'pe saltea, între picioare', ['pe genunchi', 'la urechi'], 'Aplecăm trunchiul și punem palmele între picioare.'),
    e('Din depărtat în ghemuit: în timpul rostogolirii, picioarele...', null, 'se strâng și se îndoaie', ['rămân depărtate', 'se ridică spre tavan'], 'Genunchii vin la piept și ajungem în ghemuit.'),
    e('Rostogolire înapoi din depărtat: cum ajungem pe saltea?', null, 'ne așezăm încet, frânând cu palmele', ['ne aruncăm pe spate', 'sărim'], 'Coborârea e controlată, cu palmele.'),
    e('Să stai gata să prinzi colegul dacă ceva nu merge se numește...', null, 'asigurare', ['rulare', 'legare'], 'Ajutorul sprijină în timpul mișcării; asigurarea e pregătirea de a interveni.'),
    e('La stând pe omoplați, colegul care ajută te ține de...', null, 'glezne', ['cap', 'urechi'], 'Ținut de glezne, corpul își găsește linia.'),
    // de gândire
    e('Ai terminat în ghemuit. Ce element poți lega imediat?', null, 'rostogolire înainte din ghemuit în depărtat', ['rostogolire înapoi din depărtat în ghemuit', 'nimic'], 'Următorul element pornește din poziția în care ai ajuns.'),
    e('Matei e tras de mâini de colegul care îl ajută la rostogolirea înapoi. Ce e greșit?', null, 'trebuie ținut de bazin', ['nimic, e corect', 'trebuie tras de cap'], 'Mâinile lui împing în saltea; ajutorul ține de bazin.'),
  ];
}
