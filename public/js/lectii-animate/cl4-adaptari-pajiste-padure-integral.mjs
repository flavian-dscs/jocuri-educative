// Științe ale naturii, clasa a IV-a (varianta Integrală): Adaptări ale viețuitoarelor în pădure și pe pajiște — toată lecția
// de la școală, spusă concis. Ce știm deja: mediul de viață și condițiile lui; viețuitoarele dintr-un mediu depind unele de
// altele prin hrană. Compararea celor două medii (lumină, ascunzișuri, hrană, iarna). Adaptarea și cele două feluri ale ei
// (ale corpului, de comportament). Animalele pădurii: viața în copaci (veverița, ciocănitoarea), viața de noapte (bufnița),
// camuflajul (căprioara și puiul ei), ursul. Plantele pădurii: etajele pădurii, plante de umbră, florile de primăvară
// timpurie, bradul și fagul. Pajiștea: iarba care crește de la bază, păpădia, lăcusta, iepurele de câmp, cârtița, popândăul,
// ciocârlia. Iarna: hibernare, somnul de iarnă al ursului, migrație, blană deasă, provizii; plantele ca semințe și bulbi.
// Capcane (adaptările se moștenesc; iepurele de câmp nu se albește; nu toate păsările pleacă; o adaptare ajută doar în mediul
// ei). Aplicăm: deducem mediul din adaptări (jderul, ciocârlia); plimbarea de observație, cu regulile ei.
// Variantele De bază și Completă: cl4-adaptari-pajiste-padure(-complet). Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-adaptari-pajiste-padure-integral', baza: 'cl4-adaptari-pajiste-padure', titlu: 'Adaptări ale viețuitoarelor: pajiștea și pădurea', icon: '🦌', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-adaptari-pajiste-padure'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este adaptarea', 'Animalele pădurii', 'Plantele pădurii', 'Viața pe pajiște', 'Cum trec iarna', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });
// o fișă: viețuitoarea în stânga, adaptările ei în dreapta
const fisa = (p, e, l, randuri, bg) => [ob(`${p}e`, e, l, 150, 180, 140), ...coloanaCuv(randuri.map((w, i) => [`${p}${i}`, w]), 90, { m: 19, bg }, 90, 440)];

const START = [ob('s1', '🌳', 'pădurea', 170, 140, 120), ob('s2', '🌼', 'pajiștea', 454, 140, 120), et('s3', 'Cum sunt adaptate viețuitoarele?', 312, 300, '#fde68a', 22)];
const MEDIU = [
  et('m0', 'Mediul de viață = locul unde trăiește o viețuitoare', 312, 45, '#bbf7d0', 19),
  ...rand([['m1', '☀️', 'lumină'], ['m2', '💧', 'apă'], ['m3', '🌡️', 'temperatură'], ['m4', '🍃', 'hrană'], ['m5', '🏠', 'adăpost']], 170, { m: 60 }),
];
const LANT = [ob('l1', '🌰', 'ghinda', 110, 150, 80), sg('l2', 210, 150), ob('l3', '🐿️', 'veverița', 312, 150, 80), sg('l4', 414, 150), ob('l5', '🦉', 'bufnița', 514, 150, 80), et('l6', 'cine pe cine mănâncă', 312, 290, '#bfdbfe', 22)];
// tabelul celor două medii
const XT = [95, 290, 505];
const MEDII = [
  et('h0', 'ce găsim', XT[0], 40, '#e5e7eb', 18), et('h1', '🌳 pădurea', XT[1], 40, '#bbf7d0', 20), et('h2', '🌼 pajiștea', XT[2], 40, '#fde68a', 20),
  ...[['lumina la sol', 'umbră, vara', 'mult soare'], ['ascunzișuri', 'multe', 'puține'], ['hrana', 'ghinde, scoarță, frunze', 'iarbă, flori, semințe'], ['iarna', 'adăpost de vânt', 'vânt, zăpadă']]
    .flatMap(([a, b, c], i) => [et(`r${i}a`, a, XT[0], 110 + i * 72, '#fde68a', 17), et(`r${i}b`, b, XT[1], 110 + i * 72, '#ffffff', 17), et(`r${i}c`, c, XT[2], 110 + i * 72, '#ffffff', 17)]),
];
const FELURI = [
  et('f0', 'ADAPTAREA: o însușire care ajută la viață într-un mediu', 312, 45, '#bbf7d0', 19),
  et('f1', 'ale corpului', 160, 120, '#bfdbfe', 22), ...coloanaCuv([['f1a', 'forma, organele'], ['f1b', 'culoarea'], ['f1c', 'blana, penele']], 190, { m: 18, bg: '#f8fafc' }, 60, 160),
  et('f2', 'de comportament', 464, 120, '#fecdd3', 22), ...coloanaCuv([['f2a', 'migrația'], ['f2b', 'proviziile'], ['f2c', 'viața de noapte']], 190, { m: 18, bg: '#f8fafc' }, 60, 464),
];
const COPACI = [
  ob('c1', '🐿️', 'veverița', 160, 110, 100), et('c1t', 'gheare de cățărat', 160, 240, '#dcfce7', 18), et('c1u', 'coadă pentru echilibru', 160, 295, '#dcfce7', 18),
  ob('c2', '🐦', 'ciocănitoarea', 464, 110, 100), et('c2t', 'cioc ca o daltă', 464, 240, '#dcfce7', 18), et('c2u', 'coadă tare, de sprijin', 464, 295, '#dcfce7', 18),
];
const BUFNITA = fisa('b', '🦉', 'bufnița', ['ochi mari: vede noaptea', 'auz foarte fin', 'pene moi: zbor fără zgomot'], '#e0e7ff');
const CAPRIOARA = [ob('k1', '🦌', 'blană maro, ca scoarța', 170, 150, 120), et('k2', 'puiul: pete albe,', 454, 120, '#fef3c7', 20), et('k3', 'ca petele de soare', 454, 170, '#fef3c7', 20), et('k4', 'stă nemișcat: camuflaj', 454, 260, '#bbf7d0', 20)];
const URS = fisa('u', '🐻', 'ursul', ['blană groasă', 'gheare puternice', 'mănâncă de toate: fructe, miere, rădăcini'], '#fef3c7');
const ETAJE = [
  et('e0', 'Etajele pădurii', 312, 40, '#bbf7d0', 24),
  et('e1', '🌳 copacii: stejarul, fagul, bradul', 312, 100, '#f8fafc', 20),
  et('e2', '🌿 arbuștii: alunul, măceșul', 312, 160, '#f8fafc', 20),
  et('e3', '🌸 ierburile și florile', 312, 220, '#f8fafc', 20),
  et('e4', '🍄 mușchii și ciupercile, pe sol', 312, 280, '#f8fafc', 20),
];
const PLANTE_P = [
  ob('p1', '🌿', 'feriga, mușchiul: umbră', 120, 110, 70),
  et('p2', 'ghioceii, viorelele, păștițele:', 400, 80, '#bfdbfe', 18), et('p3', 'înfloresc înainte să înfrunzească', 400, 130, '#bfdbfe', 18),
  ob('p4', '🌲', 'bradul: ace cu ceară, formă de con', 170, 280, 80), ob('p5', '🍂', 'fagul: își lasă frunzele', 454, 280, 80),
];
const PAJISTE = [
  ob('j1', '🌾', 'iarba: crește din nou de la bază', 170, 130, 100),
  ob('j2', '🌼', 'păpădia: rădăcină lungă, semințe cu puf', 454, 130, 100),
  et('j3', 'plante de lumină: nu cresc bine la umbră', 312, 310, '#fde68a', 19),
];
const LACUSTA = [ob('a1', '🦗', 'lăcusta: verde ca iarba', 170, 140, 100), et('a2', 'picioare lungi, pentru sărit', 170, 290, '#dcfce7', 19), ob('a3', '🐝', 'albina: polenizează florile', 454, 140, 100), et('a4', 'trăiește din nectarul florilor', 454, 290, '#dcfce7', 19)];
const IEPURE = fisa('i', '🐇', 'iepurele de câmp', ['blană ca pământul', 'ochi pe laturile capului', 'fuge în zigzag'], '#fef3c7');
const SUB = [
  et('s1', 'cârtița', 170, 60, '#fef3c7', 22), ob('s1e', '🕳️', 'labe-lopeți, ochi mici', 170, 170, 80),
  et('s2', 'popândăul', 454, 60, '#fef3c7', 22), ob('s2e', '🐿️', 'vizuini, pândește în două picioare', 454, 170, 80),
  et('s3', 'sub pajiște: adăpost și hrană', 312, 310, '#bbf7d0', 20),
];
const IARNA = [
  et('z0', 'Cum trec iarna?', 312, 40, '#bfdbfe', 24),
  ...[['hibernează', '🦔', 'ariciul, popândăul'], ['migrează', '🐦', 'barza, rândunica'], ['blană deasă', '🦊', 'vulpea, iepurele'], ['provizii', '🐿️', 'veverița, gaița']]
    .flatMap(([t, e, l], i) => [et(`z${i}t`, t, 85 + i * 152, 120, '#e0f2fe', 18), ob(`z${i}a`, e, l, 85 + i * 152, 230, 64)]),
];
const IARNA2 = [
  ob('y1', '🐻', 'ursul: somn de iarnă, mai ușor', 160, 130, 100),
  ob('y2', '🌷', 'ghiocelul: bulb în pământ', 464, 130, 90),
  et('y3', 'plantele: semințe, bulbi, rădăcini sub pământ', 312, 310, '#dcfce7', 19),
];
const POSTA = [
  ob('n1', '🐇', 'iepurele de câmp: maro tot anul', 170, 150, 110),
  ob('n2', '❄️', 'hermina, la munte: albă iarna', 454, 150, 90),
  et('n3', 'rămân și iarna: vrabia, pițigoiul, ciocănitoarea', 312, 310, '#bfdbfe', 18),
];
const MUTAT = [ob('o1', '🌿', 'feriga în plin soare: se ofilește', 170, 150, 100), ob('o2', '🐦', 'ciocănitoarea fără copaci: fără hrană', 454, 150, 100)];
const JDER = [
  et('x0', 'Fișa animalului misterios', 312, 45, '#e5e7eb', 22),
  ...coloanaCuv([['x1', 'corp lung și subțire'], ['x2', 'gheare ascuțite, de cățărat'], ['x3', 'coadă lungă și stufoasă'], ['x4', 'vânează noaptea, prin copaci']], 115, { m: 20, bg: '#f8fafc' }, 62, 312),
];
const CIOCARLIA = [
  et('w0', 'Fișa păsării misterioase', 312, 45, '#e5e7eb', 22),
  ...coloanaCuv([['w1', 'pene maro, cu dungi'], ['w2', 'cuibul: pe pământ, între ierburi'], ['w3', 'cântă zburând sus, în aer liber']], 125, { m: 20, bg: '#f8fafc' }, 70, 312),
];
const REGULI = [ob('q1', '👀', 'privim de departe', 120, 150, 80), ob('q2', '🦌', 'puiul: nu-l atingem', 312, 150, 80), ob('q3', '🪺', 'nu luăm ouă din cuiburi', 504, 150, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm toată lecția despre adaptările viețuitoarelor din pădure și de pe pajiște: cum e făcut corpul lor și ce obiceiuri au, ca să trăiască tocmai acolo.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu că veverița trăiește în pădure. Dar de ce nu trăiește pe un câmp?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare de cercetător! Până la sfârșitul lecției vei putea răspunde singur.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Mediul de viață este locul în care trăiește o viețuitoare, cu tot ce găsește acolo: lumină, apă, o anumită temperatură, hrană și adăpost.', s: { obiecte: MEDIU } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele dintr-un mediu depind unele de altele prin hrană. Veverița mănâncă ghinde și alune, iar ea poate fi prada bufniței sau a jderului.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Comparăm cele două medii. Pădurea are umbră, multe ascunzișuri și adăpost de vânt. Pajiștea e deschisă, cu mult soare, iarbă și flori, dar cu puține locuri de ascuns.', s: { obiecte: MEDII } },
  { c: 'B', q: { text: 'Unde ajunge mai multă lumină până la sol, vara?', var: ['pe pajiște', 'în pădurea deasă'], corect: 'pe pajiște', bine: 'Bravo! Pe pajiște nu sunt copaci care să facă umbră.', rau: 'Vara, coroanele copacilor opresc mare parte din lumină. Pe pajiștea deschisă, soarele ajunge până la sol.' }, s: { obiecte: cu(MEDII, ['r0b', 'r0c'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde găsește un animal mai multe ascunzișuri?', var: ['în pădure', 'pe pajiște'], corect: 'în pădure', bine: 'Corect! Trunchiurile, scorburile și tufișurile pădurii sunt ascunzișuri bune.', rau: 'Pajiștea e deschisă, cu puține ascunzișuri. În pădure sunt trunchiuri, scorburi și tufișuri.' }, s: { obiecte: cu(MEDII, ['r1b', 'r1c'], { lumina: true }) } },

  // Ce este adaptarea
  { cap: 2, c: 'B', poza: 'arata', t: 'O adaptare este o însușire care ajută o viețuitoare să trăiască în mediul ei: să-și găsească hrana, să se apere, să treacă iarna și să-și crească puii.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Unele adaptări sunt ale corpului: forma, culoarea, blana, penele. Altele sunt de comportament, adică obiceiuri: să plece în ținuturi calde, să strângă provizii, să umble noaptea.', s: { obiecte: cu(FELURI, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce fel de adaptare este obiceiul veveriței de a strânge alune pentru iarnă?', var: ['de comportament', 'a corpului'], corect: 'de comportament', bine: 'Bravo! Strângerea proviziilor este un obicei, deci o adaptare de comportament.', rau: 'Proviziile nu țin de forma corpului: sunt un obicei. Deci este o adaptare de comportament.' } },

  // Animalele pădurii
  { cap: 3, c: 'B', poza: 'arata', t: 'În pădure, multe animale trăiesc în copaci. Veverița are gheare ascuțite pentru cățărat și o coadă stufoasă care o ajută la echilibru. Ciocănitoarea se sprijină pe trunchi cu coada ei tare și sapă scoarța cu ciocul, după larve.', s: { obiecte: COPACI } },
  { c: 'B', poza: 'arata', t: 'Unele animale ale pădurii sunt active noaptea. Bufnița are ochi mari, care văd în întuneric, și un auz foarte fin. Penele ei moi o lasă să zboare fără zgomot.', s: { obiecte: BUFNITA } },
  { c: 'B', q: { text: 'Ce adaptare o ajută pe bufniță să vâneze noaptea?', var: ['ochii mari', 'ciocul lung', 'blana deasă'], corect: 'ochii mari', bine: 'Corect! Ochii mari prind și puțina lumină din noapte.', rau: 'Bufnița nu are blană. Ochii ei mari văd în întuneric, iar auzul fin o ajută să găsească prada.' }, s: { obiecte: cu(BUFNITA, 'b0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Culoarea poate ascunde un animal. Căprioara are blana maro, ca scoarța și frunzele uscate. Puiul ei are pete albe, ca petele de soare de pe sol, și stă nemișcat în iarbă. Asta se numește camuflaj.', s: { obiecte: CAPRIOARA } },
  { c: 'B', poza: 'arata', t: 'Ursul are blana groasă și gheare puternice. Mănâncă de toate: fructe de pădure, miere, rădăcini, insecte. Așa găsește hrană în pădure aproape tot anul.', s: { obiecte: URS } },
  { c: 'B', q: { text: 'De ce stă puiul de căprioară nemișcat în iarbă?', var: ['ca să nu fie văzut', 'pentru că e bolnav', 'pentru că doarme iarna'], corect: 'ca să nu fie văzut', bine: 'Bravo! Petele lui albe seamănă cu petele de soare, iar nemișcat se pierde printre ierburi.', rau: 'Puiul nu e bolnav. Stă nemișcat ca să nu fie văzut: petele lui albe îl camuflează.' }, s: { obiecte: CAPRIOARA } },

  // Plantele pădurii
  { cap: 4, c: 'B', poza: 'arata', t: 'Pădurea are etaje. Sus sunt copacii, ca stejarul, fagul și bradul. Sub ei, arbuștii, ca alunul și măceșul. Apoi ierburile și florile, iar jos, pe sol, mușchii și ciupercile.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'Cu cât coborâm, cu atât e mai puțină lumină. Jos trăiesc plante de umbră: ferigile și mușchii. Ghioceii, viorelele și păștițele înfloresc primăvara devreme, înainte să înfrunzească copacii, cât lumina mai ajunge pe sol.', s: { obiecte: PLANTE_P.slice(0, 3) } },
  { c: 'B', q: { text: 'De ce înfloresc ghioceii din pădure atât de devreme?', var: ['ca să prindă lumina', 'ca să fugă de albine', 'le place zăpada'], corect: 'ca să prindă lumina', bine: 'Bravo! Până înfrunzesc copacii, lumina soarelui ajunge pe sol.', rau: 'Vara, frunzele copacilor fac umbră deasă. Primăvara devreme lumina ajunge încă pe sol, așa că ghioceii înfloresc atunci.' }, s: { obiecte: cu(PLANTE_P, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bradul are frunze ca acele, acoperite cu un strat de ceară, care pierd puțină apă iarna. Forma lui de con lasă zăpada să alunece de pe crengi. Fagul face altfel: toamna își lasă frunzele să cadă.', s: { obiecte: PLANTE_P } },
  { c: 'B', q: { text: 'Ce îl ajută pe brad să piardă puțină apă iarna?', var: ['acele cu ceară', 'frunzele late', 'florile mari'], corect: 'acele cu ceară', bine: 'Corect! Acele subțiri, acoperite cu ceară, păstrează apa.', rau: 'Bradul nu are frunze late. Acele lui subțiri, cu ceară, pierd foarte puțină apă.' }, s: { obiecte: cu(PLANTE_P, 'p4', { lumina: true }) } },

  // Viața pe pajiște
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum pe pajiște. Plantele ei iubesc lumina. Iarba crește din partea de jos a frunzei, așa că, după ce e cosită sau păscută, crește la loc. Păpădia are o rădăcină lungă, care ajunge la apa din adânc, iar semințele ei zboară cu vântul.', s: { obiecte: PAJISTE } },
  { c: 'B', q: { text: 'De ce crește iarba la loc după ce e cosită?', var: ['crește de la bază', 'are flori mari', 'are frunze ca acele'], corect: 'crește de la bază', bine: 'Corect! Partea care crește e jos, aproape de pământ, așa că rămâne și după cosit.', rau: 'Iarba crește din partea de jos a frunzei. Coasa taie vârful, dar baza rămâne și crește din nou.' }, s: { obiecte: cu(PAJISTE, 'j1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lăcusta e verde ca iarba, așa că păsările o văd greu, și are picioarele din spate lungi, pentru sărit. Albinele și fluturii zboară din floare în floare după nectar și duc polenul.', s: { obiecte: LACUSTA } },
  { c: 'B', poza: 'arata', t: 'Iepurele de câmp are blana maro-cenușie, ca pământul. Ochii lui, pe laturile capului, văd aproape de jur împrejur. Când e urmărit, fuge în zigzag. Pe pajiște nu se poate ascunde, așa că se bizuie pe văz, auz și fugă.', s: { obiecte: IEPURE } },
  { c: 'B', poza: 'arata', t: 'Alte animale se ascund sub pajiște. Cârtița are labe ca niște lopeți și ochi mici, pentru că sub pământ e întuneric. Popândăul își sapă vizuini și se ridică în două picioare ca să pândească pericolul.', s: { obiecte: SUB } },
  { c: 'B', q: { text: 'La ce îi folosesc iepurelui de câmp ochii de pe laturile capului?', var: ['vede de jur împrejur', 'vede în întuneric', 'sapă mai ușor'], corect: 'vede de jur împrejur', bine: 'Bravo! Pe pajiștea deschisă, iepurele vede pericolul din aproape toate părțile.', rau: 'Ochii de pe laturile capului îi arată iepurelui aproape tot ce e în jur. Așa observă repede pericolul.' }, s: { obiecte: IEPURE } },
  { c: 'B', q: { text: 'Un animal are labe ca lopețile și ochi foarte mici. Unde trăiește?', var: ['sub pământ', 'în coroana copacilor', 'în aer'], corect: 'sub pământ', bine: 'Corect! E cârtița: labele sapă galerii, iar sub pământ ochii mari nu i-ar folosi.', rau: 'Labele-lopeți sapă galerii, iar sub pământ e întuneric. Animalul trăiește sub pământ: e cârtița.' }, s: { obiecte: SUB } },

  // Cum trec iarna
  { cap: 6, c: 'B', poza: 'arata', t: 'Iarna e frig și hrana e puțină. Ariciul și popândăul hibernează: dorm adânc toată iarna. Barza și rândunica migrează spre Africa. Vulpea și iepurele își îngroașă blana. Veverița și gaița ascund toamna ghinde și alune.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Ursul doarme iarna în bârlog, dar somnul lui e mai ușor decât hibernarea ariciului: se poate trezi. Plantele trec și ele iarna: multe ca semințe, iar ghiocelul, ca bulb ascuns în pământ.', s: { obiecte: IARNA2 } },
  { c: 'B', q: { text: 'Care animal al pajiștii hibernează?', var: ['popândăul', 'iepurele de câmp', 'barza'], corect: 'popândăul', bine: 'Bravo! Popândăul doarme toată iarna în vizuina lui, sub pajiște.', rau: 'Iepurele de câmp rămâne activ, iar barza migrează. Popândăul hibernează în vizuina lui.' }, s: { obiecte: IARNA } },
  { c: 'B', q: { text: 'Ce fel de adaptare este migrația berzei?', var: ['de comportament', 'a formei corpului', 'a culorii'], corect: 'de comportament', bine: 'Corect! Migrația este un obicei: barza pleacă toamna și se întoarce primăvara.', rau: 'Migrația nu ține de forma sau culoarea corpului. Este un obicei, deci o adaptare de comportament.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: animalul nu își alege adaptările. Iepurele nu hotărăște să aibă picioare lungi: le moștenește de la părinți. Adaptările s-au format în foarte mult timp.', s: { obiecte: [ob('a1', '🐇', 'picioare lungi, moștenite', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: iarna, nu toate animalele fac la fel. Iepurele de câmp nu se face alb, cum face hermina în munții noștri. Și nu toate păsările pleacă: vrabia, pițigoiul și ciocănitoarea rămân la noi.', s: { obiecte: POSTA } },
  { c: 'B', q: { text: 'Care pasăre rămâne la noi și iarna?', var: ['pițigoiul', 'barza', 'rândunica'], corect: 'pițigoiul', bine: 'Corect! Pițigoiul găsește iarna semințe și insecte ascunse în scoarță.', rau: 'Barza și rândunica migrează spre Africa. Pițigoiul rămâne la noi și iarna.' }, s: { obiecte: POSTA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o adaptare ajută doar în mediul potrivit. O ferigă mutată în plin soare s-ar ofili. Iar ciocănitoarea, pe o pajiște fără copaci, n-ar avea unde să-și caute hrana și să-și facă cuibul.', s: { obiecte: MUTAT } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu de ce veverița nu trăiește pe câmp! Ghearele și coada ei sunt făcute pentru copaci.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, ca un cercetător. Citește fișa animalului misterios: corp lung, gheare de cățărat, coadă stufoasă, vânează noaptea prin copaci. În ce mediu trăiește?', s: { obiecte: JDER } },
  { c: 'B', q: { text: 'În ce mediu trăiește animalul misterios?', var: ['în pădure', 'pe pajiște', 'sub pământ'], corect: 'în pădure', bine: 'Bravo! Este jderul de copac. Ghearele de cățărat și vânătoarea prin copaci arată pădurea.', rau: 'Pe pajiște n-ar avea pe ce să se cațere. Ghearele și vânătoarea prin copaci arată pădurea: e jderul.' }, s: { obiecte: JDER } },
  { c: 'B', q: { text: 'O pasăre maro, cu dungi, își face cuibul pe pământ, între ierburi. Unde trăiește?', var: ['pe pajiște', 'în scorbura unui copac'], corect: 'pe pajiște', bine: 'Corect! Este ciocârlia. Penele ei maro o ascund printre ierburi.', rau: 'Cuibul pe pământ, între ierburi, și cântecul în aer liber arată pajiștea. Este ciocârlia.' }, s: { obiecte: CIOCARLIA } },
  { c: 'B', poza: 'arata', t: 'La o plimbare de observație, cu un adult, privim animalele de departe și nu le atingem. Un pui de căprioară singur nu e părăsit: mama lui e aproape. Nu luăm niciodată ouă din cuiburi.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Găsești un pui de căprioară singur în iarbă. Ce faci?', var: ['mă îndepărtez încet', 'îl iau în brațe', 'îl duc acasă'], corect: 'mă îndepărtez încet', bine: 'Bravo! Mama lui l-a lăsat ascuns și se întoarce după el.', rau: 'Puiul nu e părăsit: mama lui e aproape. Ne îndepărtăm încet și nu-l atingem.' }, s: { obiecte: cu(REGULI, 'q2', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Adaptarea: o însușire a corpului sau un obicei care ajută la viață.', 'Pădurea: umbră, ascunzișuri, etaje; pajiștea: soare, spațiu deschis.', 'Pădurea: cățărat, viață de noapte, camuflaj, plante de umbră.', 'Pajiștea: fugă, vizuini, iarbă care crește de la bază, plante de lumină.', 'Iarna: hibernare, migrație, blană deasă, provizii.', 'Adaptările se moștenesc și ajută doar în mediul potrivit.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['mediu de viață: locul unde trăiește o viețuitoare', 'adaptare: însușire care ajută la viață într-un mediu', 'camuflaj: culoare care ascunde animalul', 'hibernare: somn adânc, toată iarna', 'migrație: plecarea în ținuturi calde și întoarcerea'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Mediul de viață este locul în care trăiește o viețuitoare, cu lumina, apa, temperatura, hrana și adăpostul de acolo.',
    'Adaptarea este o însușire a corpului (formă, culoare, blană) sau un obicei (comportament) care ajută viețuitoarea să trăiască în mediul ei.',
    'Pădurea are umbră și ascunzișuri: veverița și ciocănitoarea trăiesc în copaci, bufnița vânează noaptea, puiul de căprioară se camuflează.',
    'Plantele pădurii: ferigile și mușchii trăiesc la umbră; ghioceii înfloresc devreme; bradul are ace cu ceară, fagul își lasă frunzele.',
    'Pajiștea e însorită și deschisă: iarba crește de la bază, iepurele vede de jur împrejur și fuge, cârtița și popândăul trăiesc sub pământ.',
    'Iarna: unele animale hibernează (ariciul), altele migrează (barza), își îngroașă blana (vulpea) sau strâng provizii (veverița).',
    'Adaptările se moștenesc și ajută doar în mediul potrivit.',
  ],
  cuvinte: [
    { cuvant: 'mediu de viață', sens: 'locul în care trăiește o viețuitoare' },
    { cuvant: 'adaptare', sens: 'însușire sau obicei care ajută viețuitoarea să trăiască în mediul ei' },
    { cuvant: 'camuflaj', sens: 'culoare sau formă care ascunde animalul în mediul lui' },
    { cuvant: 'hibernare', sens: 'somn adânc, toată iarna (ariciul, popândăul)' },
    { cuvant: 'migrație', sens: 'plecarea păsărilor în ținuturi calde și întoarcerea primăvara' },
  ],
  intrebari: [
    { q: 'Ce este o adaptare?', r: 'O însușire a corpului sau un obicei care ajută viețuitoarea să trăiască în mediul ei.' },
    { q: 'De ce înfloresc ghioceii primăvara devreme?', r: 'Ca să prindă lumina înainte să înfrunzească copacii.' },
    { q: 'Numește două feluri în care trec animalele iarna.', r: 'Hibernează (ariciul) sau migrează (barza).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O adaptare ajută o viețuitoare să trăiască în mediul ei. Poate fi a corpului (forma, culoarea, blana) sau de comportament (un obicei).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Unde trăiește veverița?', null, 'în pădure', ['pe pajiștea fără copaci', 'sub pământ'], 'Veverița se cațără și sare prin copaci, deci trăiește în pădure.'),
    e('Care plantă iubește lumina pajiștii?', null, 'păpădia', ['feriga', 'mușchiul'], 'Feriga și mușchiul cresc la umbră. Păpădia are nevoie de mult soare.'),
    e('Ce face ariciul iarna?', null, 'hibernează', ['migrează', 'își albește blana'], 'Ariciul doarme adânc toată iarna: hibernează.'),
    e('Ce pasăre a pădurii vânează noaptea?', null, 'bufnița', ['ciocârlia', 'barza'], 'Bufnița are ochi mari și auz fin: vânează noaptea.'),
    // mediu
    e('Ce fel de adaptare este migrația berzei?', null, 'de comportament', ['a formei corpului', 'a culorii'], 'Migrația este un obicei, deci o adaptare de comportament.'),
    e('Cum se numește culoarea care ascunde un animal în mediul lui?', null, 'camuflaj', ['migrație', 'hibernare'], 'Puiul de căprioară, cu pete albe, se camuflează în iarbă.'),
    e('Care plante trăiesc jos, la umbra pădurii?', null, 'ferigile și mușchii', ['păpădia și iarba', 'floarea-soarelui'], 'Ferigile și mușchii sunt plante de umbră.'),
    e('Ce îl ajută pe brad iarna?', null, 'acele cu ceară și forma de con', ['frunzele mari', 'florile colorate'], 'Acele pierd puțină apă, iar zăpada alunecă de pe crengi.'),
    e('De ce e lăcusta greu de văzut în iarbă?', null, 'e verde ca iarba', ['e foarte mare', 'zboară noaptea'], 'Culoarea verde o ascunde în iarbă.'),
    // de gândire
    e('Un animal are labe ca lopețile și ochi foarte mici. Unde trăiește?', null, 'sub pământ', ['în coroana copacilor', 'în aer'], 'Labele-lopeți sapă galerii, iar sub pământ e întuneric: e cârtița.'),
    e('De ce nu trăiește ciocănitoarea pe o pajiște fără copaci?', null, 'n-ar avea trunchiuri', ['se teme de iepuri', 'iarba e prea verde'], 'Ciocănitoarea își caută hrana și își face cuibul în trunchiuri.'),
    e('Ce s-ar întâmpla cu o ferigă mutată în plin soare?', null, 's-ar ofili', ['ar crește mai mare', 'ar înflori'], 'Feriga e adaptată la umbră și umezeală.'),
    e('Iarna, iepurele de câmp se face alb?', null, 'nu, rămâne maro-cenușiu', ['da, ca hermina'], 'Hermina din munți se albește; iepurele de câmp nu.'),
  ];
}
