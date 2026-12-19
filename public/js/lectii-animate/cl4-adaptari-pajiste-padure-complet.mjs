// Științe ale naturii, clasa a IV-a (varianta Completă): Adaptări ale viețuitoarelor în pădure și pe pajiște, pe larg –
// compararea celor două medii (lumină, ascunzișuri, hrană); adaptarea și cele două feluri ale ei (ale corpului și de
// comportament); pădurea: viața în copaci (veverița, ciocănitoarea), viața de noapte (bufnița), camuflajul (căprioara și
// puiul ei), plantele de umbră, florile de primăvară timpurie, bradul și fagul iarna; pajiștea: iarba care crește de la
// bază, păpădia, iepurele de câmp (ochi laterali, fuga în zigzag), cârtița și popândăul; iarna: hibernare, somnul de iarnă
// al ursului, migrație, blana deasă, provizii (veverița, gaița), plantele sub formă de semințe și bulbi; exersăm:
// deducem mediul din adaptări (jderul, ciocârlia); capcane (adaptările se moștenesc, nu se aleg; iepurele de câmp nu se
// albește; nu toate păsările pleacă; o adaptare ajută doar în mediul ei); aplicăm: plimbarea de observație, fără să
// atingem animalele sălbatice și fără să luăm ouă din cuiburi. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-adaptari-pajiste-padure-complet', baza: 'cl4-adaptari-pajiste-padure', titlu: 'Adaptări ale viețuitoarelor: pajiștea și pădurea', icon: '🦌', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-adaptari-pajiste-padure'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// o fișă: viețuitoarea în stânga, adaptările ei în dreapta
const fisa = (p, e, l, randuri, bg) => [ob(`${p}e`, e, l, 150, 180, 140), ...coloanaCuv(randuri.map((w, i) => [`${p}${i}`, w]), 90, { m: 19, bg }, 90, 440)];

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
  ob('y2', '🌰', 'gaița ascunde ghinde', 464, 130, 90),
  et('y3', 'plantele: semințe, bulbi, rădăcini sub pământ', 312, 310, '#dcfce7', 19),
];
const JDER = [
  et('x0', 'Fișa animalului misterios', 312, 45, '#e5e7eb', 22),
  ...coloanaCuv([['x1', 'corp lung și subțire'], ['x2', 'gheare ascuțite, de cățărat'], ['x3', 'coadă lungă și stufoasă'], ['x4', 'vânează noaptea, prin copaci']], 115, { m: 20, bg: '#f8fafc' }, 62, 312),
];
const CIOCARLIA = [
  et('w0', 'Fișa păsării misterioase', 312, 45, '#e5e7eb', 22),
  ...coloanaCuv([['w1', 'pene maro, cu dungi'], ['w2', 'cuibul: pe pământ, între ierburi'], ['w3', 'cântă zburând sus, în aer liber']], 125, { m: 20, bg: '#f8fafc' }, 70, 312),
];
const POSTA = [
  ob('n1', '🐇', 'iepurele de câmp: maro tot anul', 170, 150, 110),
  ob('n2', '❄️', 'hermina, la munte: albă iarna', 454, 150, 90),
  et('n3', 'rămân și iarna: vrabia, pițigoiul, ciocănitoarea', 312, 310, '#bfdbfe', 18),
];
const MUTAT = [ob('o1', '🌿', 'feriga în plin soare: se ofilește', 170, 150, 100), ob('o2', '🐦', 'ciocănitoarea fără copaci: fără hrană', 454, 150, 100)];
const XO = [120, 312, 504];
const OBSERV = [
  et('g0a', 'viețuitoarea', XO[0], 45, '#e5e7eb', 18), et('g0b', 'unde', XO[1], 45, '#e5e7eb', 18), et('g0c', 'adaptarea', XO[2], 45, '#e5e7eb', 18),
  ...[['ciocănitoarea', 'pe trunchi', 'cioc ca o daltă'], ['feriga', 'la umbră', 'trăiește cu puțină lumină'], ['păpădia', 'pe pajiște', 'semințe cu puf'], ['lăcusta', 'în iarbă', 'verde ca iarba']]
    .flatMap(([a, b, c], i) => [et(`g${i + 1}a`, a, XO[0], 115 + i * 70, '#fde68a', 17), et(`g${i + 1}b`, b, XO[1], 115 + i * 70, '#ffffff', 17), et(`g${i + 1}c`, c, XO[2], 115 + i * 70, '#ffffff', 16)]),
];
const REGULI = [ob('q1', '👀', 'privim de departe', 120, 150, 80), ob('q2', '🦌', 'puiul: nu-l atingem', 312, 150, 80), ob('q3', '🪺', 'nu luăm ouă din cuiburi', 504, 150, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o expediție în două medii de viață din România: pădurea și pajiștea. Cercetăm cum e făcut corpul viețuitoarelor de acolo și ce obiceiuri au, ca să înțelegem de ce trăiesc tocmai acolo.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu că ursul trăiește în pădure. Dar de ce nu trăiește pe un câmp?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare de cercetător! Ca să răspundem, comparăm întâi cele două medii. Uită-te în tabel: pădurea are umbră, multe ascunzișuri și adăpost de vânt. Pajiștea e deschisă, cu mult soare, iarbă, flori și puține locuri de ascuns.', s: { obiecte: MEDII } },
  { c: 'B', q: { text: 'Unde ajunge mai multă lumină până la sol, vara?', var: ['pe pajiște', 'în pădurea deasă'], corect: 'pe pajiște', bine: 'Bravo! Pe pajiște nu sunt copaci care să facă umbră, așa că soarele ajunge până la iarbă.', rau: 'Vara, coroanele copacilor opresc mare parte din lumină. Pe pajiștea deschisă, soarele ajunge până la sol.' }, s: { obiecte: cu(MEDII, ['r0b', 'r0c'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O adaptare este o însușire care ajută o viețuitoare să trăiască în mediul ei: să-și găsească hrana, să se apere, să treacă iarna și să-și crească puii. Unele adaptări sunt ale corpului: forma, culoarea, blana. Altele sunt de comportament, adică obiceiuri.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'În pădure, multe animale trăiesc în copaci. Veverița are gheare ascuțite pentru cățărat și o coadă stufoasă care o ajută la echilibru. Ciocănitoarea se sprijină pe trunchi cu coada ei tare și sapă scoarța cu ciocul, după larve.', s: { obiecte: COPACI } },
  { c: 'B', poza: 'arata', t: 'Unele animale ale pădurii sunt active noaptea. Bufnița are ochi mari, care văd în întuneric, și un auz foarte fin. Penele ei moi o lasă să zboare fără zgomot, așa că șoarecii n-o aud venind. Viața de noapte este o adaptare de comportament.', s: { obiecte: BUFNITA } },
  { c: 'B', q: { text: 'Ce adaptare o ajută pe bufniță să vâneze noaptea?', var: ['ochii mari', 'ciocul lung', 'blana deasă'], corect: 'ochii mari', bine: 'Corect! Ochii mari prind și puțina lumină din noapte. O ajută și auzul fin, și zborul fără zgomot.', rau: 'Bufnița nu are blană. Ochii ei mari văd în întuneric, iar auzul fin o ajută să găsească prada.' }, s: { obiecte: cu(BUFNITA, 'b0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Culoarea poate ascunde un animal. Căprioara are blana maro, ca scoarța și frunzele uscate. Puiul ei are pete albe, ca petele de soare de pe sol, și stă nemișcat în iarbă cât mama e după hrană. Asta se numește camuflaj.', s: { obiecte: CAPRIOARA } },
  { c: 'B', poza: 'arata', t: 'Plantele pădurii sunt și ele adaptate. Jos, la umbră, trăiesc plante de umbră: ferigile și mușchii. Ghioceii, viorelele și păștițele înfloresc primăvara devreme, înainte să înfrunzească copacii, cât lumina mai ajunge pe sol.', s: { obiecte: PLANTE_P.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Bradul are frunze ca acele, acoperite cu un strat de ceară, care pierd puțină apă iarna. Forma lui de con lasă zăpada să alunece de pe crengi. Fagul face altfel: toamna își lasă frunzele să cadă și trece iarna fără ele.', s: { obiecte: PLANTE_P } },
  { c: 'B', q: { text: 'De ce înfloresc ghioceii din pădure atât de devreme?', var: ['ca să prindă lumina', 'ca să fugă de albine', 'le place zăpada'], corect: 'ca să prindă lumina', bine: 'Bravo! Până înfrunzesc copacii, lumina soarelui ajunge pe sol, iar ghioceii o folosesc.', rau: 'Vara, frunzele copacilor fac umbră deasă. Primăvara devreme lumina ajunge încă pe sol, așa că ghioceii înfloresc atunci.' }, s: { obiecte: cu(PLANTE_P, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum pe pajiște. Iarba crește din partea de jos a frunzei, așa că, după ce e cosită sau păscută de oi, crește la loc. Rădăcinile ei dese țin pământul strâns. Păpădia are o rădăcină lungă, care ajunge la apa din adânc, iar semințele ei zboară cu vântul.', s: { obiecte: PAJISTE } },
  { c: 'B', poza: 'arata', t: 'Iepurele de câmp are blana maro-cenușie, ca pământul. Ochii lui, pe laturile capului, văd aproape de jur împrejur. Când e urmărit, fuge în zigzag, ca să-l încurce pe cel care îl vânează. Pe pajiște nu se poate ascunde, așa că se bizuie pe văz, auz și fugă.', s: { obiecte: IEPURE } },
  { c: 'B', poza: 'arata', t: 'Alte animale se ascund sub pajiște. Cârtița are labe ca niște lopeți și ochi mici, pentru că sub pământ e întuneric. Popândăul își sapă vizuini cu mai multe ieșiri și se ridică în două picioare ca să pândească pericolul.', s: { obiecte: SUB } },
  { c: 'B', q: { text: 'De ce crește iarba la loc după ce e cosită?', var: ['crește de la bază', 'are flori mari', 'are frunze ca acele'], corect: 'crește de la bază', bine: 'Corect! Partea care crește e jos, aproape de pământ, așa că rămâne și după cosit sau păscut.', rau: 'Iarba crește din partea de jos a frunzei. Coasa și oile taie vârful, dar baza rămâne și crește din nou.' }, s: { obiecte: cu(PAJISTE, 'j1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iarna, viețuitoarele au câteva strategii. Ariciul și popândăul hibernează: dorm adânc toată iarna. Barza și rândunica migrează spre Africa. Vulpea și iepurele își îngroașă blana. Veverița și gaița ascund toamna ghinde și alune, pe care le caută iarna.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Ursul doarme iarna în bârlog, dar somnul lui de iarnă e mai ușor decât hibernarea ariciului: se poate trezi. Plantele trec și ele iarna: multe ca semințe, iar ghiocelul, ca bulb ascuns în pământ.', s: { obiecte: IARNA2 } },
  { c: 'B', q: { text: 'Care animal al pajiștii hibernează?', var: ['popândăul', 'iepurele de câmp', 'barza'], corect: 'popândăul', bine: 'Bravo! Popândăul doarme toată iarna în vizuina lui, sub pajiște.', rau: 'Iepurele de câmp rămâne activ, iar barza migrează. Popândăul hibernează în vizuina lui.' }, s: { obiecte: IARNA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, ca un cercetător. Am o fișă despre un animal misterios. Citește adaptările lui și spune-mi în ce mediu trăiește.', s: { obiecte: JDER } },
  { c: 'C', poza: 'gandeste', t: 'Are gheare de cățărat și vânează prin copaci. Pe o pajiște n-ar avea pe ce să se cațere. Cred că trăiește în pădure!' },
  { c: 'B', poza: 'arata', t: 'Corect! Este jderul de copac, care trăiește în pădurile noastre. Așa gândește un cercetător: se uită la adaptări și deduce mediul. Acum, o pasăre misterioasă.', s: { obiecte: CIOCARLIA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă își face cuibul pe pământ și zboară în aer liber, atunci nu are nevoie de copaci. Trăiește pe pajiște!' },
  { c: 'B', q: { text: 'Cum se numește pasărea care își face cuibul pe pământ, pe pajiște?', var: ['ciocârlia', 'ciocănitoarea', 'bufnița'], corect: 'ciocârlia', bine: 'Bravo! Penele ei maro, cu dungi, o ascund printre ierburi, chiar când stă pe cuib.', rau: 'Ciocănitoarea și bufnița trăiesc în pădure. Ciocârlia își face cuibul pe pământ, între ierburile pajiștii.' }, s: { obiecte: CIOCARLIA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: adaptările nu apar peste noapte, iar animalul nu le alege. Iepurele nu hotărăște să aibă picioare lungi: el le moștenește de la părinți. Adaptările s-au format în foarte, foarte mult timp.', s: { obiecte: [ob('a1', '🐇', 'picioare lungi, moștenite', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: iarna, nu toate animalele fac la fel. Iepurele de câmp nu se face alb, cum face hermina în munții noștri. Și nu toate păsările pleacă: vrabia, pițigoiul și ciocănitoarea rămân la noi toată iarna.', s: { obiecte: POSTA } },
  { c: 'B', q: { text: 'Care pasăre rămâne la noi și iarna?', var: ['pițigoiul', 'barza', 'rândunica'], corect: 'pițigoiul', bine: 'Corect! Pițigoiul găsește iarna semințe și insecte ascunse în scoarță, așa că nu pleacă.', rau: 'Barza și rândunica migrează spre Africa. Pițigoiul rămâne la noi și iarna.' }, s: { obiecte: POSTA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o adaptare ajută doar în mediul potrivit. O ferigă mutată în plin soare, pe pajiște, s-ar ofili. Iar ciocănitoarea, pe o pajiște fără copaci, n-ar avea unde să-și caute larvele și să-și facă cuibul.', s: { obiecte: MUTAT } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla cu o ferigă mutată în plin soare, pe pajiște?', var: ['s-ar ofili', 'ar crește mai mare', 'ar înflori'], corect: 's-ar ofili', bine: 'Bravo! Feriga e adaptată la umbră și umezeală. În plin soare, frunzele ei s-ar usca.', rau: 'Feriga e o plantă de umbră. În plin soare, pe pajiște, frunzele ei s-ar usca și s-ar ofili.' }, s: { obiecte: MUTAT } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem o plimbare de observație, împreună cu un adult, la marginea pădurii, unde începe pajiștea. Luăm un caiet și un binoclu. Notăm în tabel fiecare viețuitoare, unde am văzut-o și ce adaptare are.', s: { obiecte: OBSERV } },
  { c: 'B', poza: 'arata', t: 'Regulile expediției: privim, dar nu atingem animalele sălbatice. Dacă găsim un pui de căprioară ascuns în iarbă, ne îndepărtăm încet: mama lui e aproape. Nu călcăm prin iarba înaltă unde cuibăresc ciocârliile și nu luăm niciodată ouă din cuiburi.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Găsești un pui de căprioară singur în iarbă. Ce faci?', var: ['mă îndepărtez încet', 'îl iau în brațe', 'îl duc acasă'], corect: 'mă îndepărtez încet', bine: 'Bravo! Puiul nu e părăsit: mama lui l-a lăsat ascuns și se întoarce după el.', rau: 'Puiul nu e părăsit: mama lui e aproape. Dacă îl atingem sau îl luăm, îi facem rău. Ne îndepărtăm încet.' }, s: { obiecte: cu(REGULI, 'q2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre adaptările din pădure și de pe pajiște.', s: { obiecte: [], card: { titlu: '⭐ Adaptări: pădurea și pajiștea', randuri: ['Adaptarea: o însușire a corpului sau un obicei care ajută la viață.', 'Pădurea: cățărat, viață de noapte, camuflaj, plante de umbră.', 'Pajiștea: fugă, vizuini, iarbă care crește de la bază, plante de lumină.', 'Iarna: hibernare, migrație, blană deasă, provizii.', 'Adaptările se moștenesc și ajută doar în mediul potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O adaptare ajută o viețuitoare să trăiască în mediul ei. Poate fi a corpului (forma, culoarea, blana) sau de comportament (un obicei).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unde trăiește veverița?', null, 'în pădure', ['pe pajiștea fără copaci', 'sub pământ'], 'Veverița se cațără și sare prin copaci, deci trăiește în pădure.'),
    b('Care plantă iubește lumina pajiștii?', null, 'păpădia', ['feriga', 'mușchiul'], 'Feriga și mușchiul cresc la umbră. Păpădia are nevoie de mult soare.'),
    b('Ce face ariciul iarna?', null, 'hibernează', ['migrează', 'își albește blana'], 'Ariciul doarme adânc toată iarna: hibernează.'),
    // mediu
    e('Ce fel de adaptare este migrația berzei?', null, 'de comportament', ['a formei corpului', 'a culorii'], 'Migrația este un obicei, deci o adaptare de comportament.'),
    e('La ce îi folosesc iepurelui de câmp ochii de pe laturile capului?', null, 'vede de jur împrejur', ['vede în întuneric', 'sapă mai ușor'], 'Pe pajiștea deschisă, iepurele vede pericolul din aproape toate părțile.'),
    e('Ce îl ajută pe brad să piardă puțină apă iarna?', null, 'acele cu ceară', ['frunzele late', 'florile mari'], 'Acele subțiri, acoperite cu ceară, pierd puțină apă.'),
    // de gândire
    e('Un animal are labe ca lopețile și ochi foarte mici. Unde trăiește?', null, 'sub pământ', ['în coroana copacilor', 'în aer'], 'Labele-lopeți sapă galerii, iar sub pământ e întuneric: e cârtița.'),
    e('De ce nu trăiește ciocănitoarea pe o pajiște fără copaci?', null, 'n-ar avea trunchiuri', ['se teme de iepuri', 'iarba e prea verde'], 'Ciocănitoarea își caută hrana și își face cuibul în trunchiuri. Fără copaci, nu poate trăi acolo.'),
  ];
}
