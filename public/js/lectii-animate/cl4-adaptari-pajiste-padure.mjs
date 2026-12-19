// Științe ale naturii, clasa a IV-a: Adaptări ale viețuitoarelor în pădure și pe pajiște – mediul de viață și ce este o
// adaptare (o parte a corpului, culoarea, un obicei); pădurea: veverița și ciocănitoarea (exemple lucrate), căprioara și
// puiul ei pătat, plantele de umbră și florile care înfloresc înainte să înfrunzească copacii; pajiștea: iepurele de câmp,
// cârtița, lăcusta, plantele de lumină (iarba, păpădia, trifoiul); iarna: hibernare, migrație, blana de iarnă, provizii;
// de ce trăiește fiecare animal acolo. Puii sălbatici nu se ating. Profesor: Labo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-adaptari-pajiste-padure', titlu: 'Adaptări ale viețuitoarelor: pajiștea și pădurea', icon: '🦌', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-adaptari-pajiste-padure'] };
export const CAPITOLE = ['Pornim', 'Pădurea', 'Pajiștea', 'Iarna', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// o fișă: animalul în stânga, adaptările lui în dreapta
const fisa = (p, e, l, randuri, bg) => [ob(`${p}e`, e, l, 160, 180, 150), ...coloanaCuv(randuri.map((w, i) => [`${p}${i}`, w]), 90, { m: 19, bg }, 90, 445)];

const MEDII = [
  et('m0', '🌳 PĂDUREA', 160, 45, '#bbf7d0', 26), et('m1', '🌼 PAJIȘTEA', 464, 45, '#fde68a', 26),
  ...coloanaCuv([['ma1', 'copaci înalți'], ['ma2', 'umbră și răcoare'], ['ma3', 'multe ascunzișuri']], 130, { m: 20, bg: '#dcfce7' }, 70, 160),
  ...coloanaCuv([['mb1', 'iarbă și flori'], ['mb2', 'mult soare și vânt'], ['mb3', 'puține ascunzișuri']], 130, { m: 20, bg: '#fef3c7' }, 70, 464),
];
const ADAPTARE = [
  et('d0', 'ADAPTAREA', 312, 55, '#bbf7d0', 30),
  et('d1', 'o însușire care ajută o viețuitoare', 312, 130, '#ffffff', 20),
  et('d2', 'să trăiască în mediul ei', 312, 180, '#ffffff', 20),
  ...randCuv([['d3', 'o parte a corpului'], ['d4', 'culoarea'], ['d5', 'un obicei']], 290, { m: 20, bg: '#fde68a' }),
];
const VEVERITA = fisa('v', '🐿️', 'veverița', ['gheare ascuțite: se cațără', 'coadă stufoasă: echilibru', 'dinți puternici: sparge nuci'], '#dcfce7');
const CIOC = fisa('c', '🐦', 'ciocănitoarea', ['cioc tare, ca o daltă', 'gheare: se prinde de trunchi', 'coadă tare: se sprijină'], '#dcfce7');
const CAPRIOARA = [ob('k1', '🦌', 'căprioara: blană maro', 170, 140, 120), et('k2', 'puiul: pete albe,', 454, 110, '#fef3c7', 20), et('k3', 'ca petele de soare', 454, 160, '#fef3c7', 20), ob('k4', '🚫', 'nu atingem puiul', 454, 270, 54)];
const UMBRA = [
  ob('u0', '🌳', 'copacii fac umbră', 312, 60, 70),
  ...rand([['u1', '🌿', 'feriga'], ['u2', '🍀', 'măcrișul iepurelui'], ['u3', '🌱', 'mușchiul']], 180, { m: 60 }),
  et('u4', 'ghioceii, viorelele: înfloresc înainte să înfrunzească copacii', 312, 320, '#bfdbfe', 17),
];
const IEPURE = fisa('i', '🐇', 'iepurele de câmp', ['blană maro-cenușie: nu se vede', 'urechi lungi: aude departe', 'picioare lungi în spate: fuge'], '#fef3c7');
const CARTITA = fisa('t', '🕳️', 'galeriile cârtiței', ['labe ca lopețile: sapă', 'ochi foarte mici: e întuneric', 'mănâncă râme și larve'], '#fef3c7');
const LUMINA = [
  et('l0', '☀️ plante de lumină', 312, 50, '#fde68a', 24),
  ...rand([['l1', '🌾', 'iarba'], ['l2', '🌼', 'păpădia'], ['l3', '☘️', 'trifoiul'], ['l4', '🦗', 'lăcusta, verde ca iarba']], 180, { m: 64 }),
];
const IARNA = [
  et('z0', 'Cum trec iarna?', 312, 40, '#bfdbfe', 24),
  ...[['hibernează', '🦔', 'ariciul', '🦇', 'liliacul'], ['migrează', '🐦', 'barza', '🐦', 'rândunica'], ['blană deasă', '🦊', 'vulpea', '🦌', 'căprioara'], ['provizii', '🐿️', 'veverița', '🌰', 'ghinde, alune']]
    .flatMap(([t, e1, l1, e2, l2], i) => [et(`z${i}t`, t, 85 + i * 152, 110, '#e0f2fe', 18), ob(`z${i}a`, e1, l1, 85 + i * 152, 190, 52), ob(`z${i}b`, e2, l2, 85 + i * 152, 300, 52)]),
];
const UNDE = rand([['w1', '🐦', 'ciocănitoarea: trunchiuri'], ['w2', '🕳️', 'cârtița: pământ moale'], ['w3', '🐇', 'iepurele: loc larg']], 160, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi mergem în două locuri din țara noastră: în pădure și pe pajiște. Aflăm de ce fiecare animal și fiecare plantă trăiește tocmai acolo.' },
  { c: 'C', poza: 'gandeste', t: 'Pajiștea e un câmp cu iarbă, nu? Și ce o deosebește de pădure?' },
  { c: 'B', poza: 'arata', t: 'Pajiștea este un loc deschis, acoperit cu iarbă și flori, cu mult soare și puțini copaci. Pădurea are copaci înalți, umbră, răcoare și multe ascunzișuri. Locul în care trăiește o viețuitoare se numește mediul ei de viață.', s: { obiecte: MEDII } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele au însușiri care le ajută să trăiască în mediul lor: să-și găsească hrana, să se ascundă, să treacă iarna. O astfel de însușire se numește adaptare. Poate fi o parte a corpului, culoarea sau un obicei.', s: { obiecte: ADAPTARE } },
  { c: 'B', q: { text: 'Cum se numește o însușire care ajută o viețuitoare să trăiască în mediul ei?', var: ['adaptare', 'migrație', 'hrană'], corect: 'adaptare', bine: 'Bravo! Adaptarea poate fi o parte a corpului, culoarea sau un obicei.', rau: 'O însușire care ajută o viețuitoare să trăiască în mediul ei se numește adaptare.' }, s: { obiecte: cu(ADAPTARE, 'd0', { lumina: true }) } },

  // Pădurea
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul exemplu: veverița, care trăiește în copacii pădurii. Are gheare ascuțite, cu care urcă pe trunchiuri. Coada ei stufoasă o ajută să-și țină echilibrul când sare din creangă în creangă. Iar dinții puternici sparg alunele și nucile.', s: { obiecte: VEVERITA } },
  { c: 'B', q: { text: 'La ce îi folosește veveriței coada stufoasă?', var: ['la echilibru', 'la înot', 'la săpat'], corect: 'la echilibru', bine: 'Corect! Când sare din creangă în creangă, coada o ajută să nu cadă.', rau: 'Veverița nu înoată și nu sapă galerii. Coada stufoasă o ajută să-și țină echilibrul în copaci.' }, s: { obiecte: cu(VEVERITA, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: ciocănitoarea. Ciocul ei tare, ca o daltă, sapă în scoarță după larvele de insecte. Cu ghearele se prinde de trunchi, iar coada ei tare o sprijină ca un scăunel. Fără copaci, ciocănitoarea n-ar avea unde să trăiască.', s: { obiecte: CIOC } },
  { c: 'B', poza: 'arata', t: 'Și culoarea e o adaptare. Căprioara are blana maro, ca trunchiurile și frunzele uscate. Puiul ei are pete albe, ca petele de soare de pe sol, și stă nemișcat în iarbă. Dacă găsești un pui de căprioară singur, nu-l atingi: mama lui e aproape și se întoarce.', s: { obiecte: CAPRIOARA } },
  { c: 'B', poza: 'arata', t: 'Și plantele pădurii sunt adaptate. Sub copacii înalți e umbră, așa că jos cresc plante de umbră: ferigile, mușchii, măcrișul iepurelui. Ghioceii și viorelele înfloresc primăvara devreme, înainte să înfrunzească copacii, cât lumina mai ajunge până la sol.', s: { obiecte: UMBRA } },
  { c: 'B', q: { text: 'De ce înfloresc ghioceii din pădure primăvara devreme?', var: ['ca să prindă lumina', 'ca să se ascundă', 'pentru că le e cald'], corect: 'ca să prindă lumina', bine: 'Bravo! Înainte să apară frunzele copacilor, lumina soarelui ajunge până jos, la ghiocei.', rau: 'Vara, frunzele copacilor fac umbră deasă. Primăvara devreme lumina mai ajunge pe sol, așa că ghioceii înfloresc atunci.' }, s: { obiecte: cu(UMBRA, 'u4', { lumina: true }) } },

  // Pajiștea
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pe pajiște, unde sunt puține ascunzișuri. Iepurele de câmp are blana maro-cenușie, ca pământul și iarba uscată. Urechile lungi aud pericolul de departe, iar picioarele din spate, lungi și puternice, îl ajută să fugă foarte repede.', s: { obiecte: IEPURE } },
  { c: 'B', poza: 'arata', t: 'Cârtița trăiește sub pajiște, în galerii săpate în pământ. Labele din față sunt late, ca niște lopeți, iar ochii sunt foarte mici, pentru că sub pământ e întuneric. Acolo găsește râme și larve.', s: { obiecte: CARTITA } },
  { c: 'B', q: { text: 'Ce adaptare o ajută pe cârtiță să sape?', var: ['labele ca lopețile', 'coada stufoasă', 'urechile lungi'], corect: 'labele ca lopețile', bine: 'Corect! Labele din față, late și puternice, dau pământul la o parte.', rau: 'Coada stufoasă e a veveriței, urechile lungi sunt ale iepurelui. Cârtița sapă cu labele late, ca niște lopeți.' }, s: { obiecte: cu(CARTITA, 't0', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Iar lăcusta verde se ascunde în iarba verde! Și ea are picioare lungi, ca să sară.' },
  { c: 'B', poza: 'arata', t: 'Exact! Plantele pajiștii sunt plante de lumină: iarba, păpădia, trifoiul. Au nevoie de mult soare și nu cresc bine la umbră. Păpădia își lasă semințele cu umbreluțe de puf să zboare purtate de vânt, care bate liber pe pajiște.', s: { obiecte: LUMINA } },
  { c: 'B', q: { text: 'Care plantă este o plantă de lumină, de pajiște?', var: ['păpădia', 'feriga', 'mușchiul'], corect: 'păpădia', bine: 'Bravo! Păpădia are nevoie de mult soare, așa că o găsim pe pajiști.', rau: 'Feriga și mușchiul cresc la umbră, în pădure. Păpădia iubește soarele pajiștii.' }, s: { obiecte: LUMINA } },

  // Iarna
  { cap: 3, c: 'B', poza: 'arata', t: 'Iarna e frig, iar hrana e puțină. Ariciul și liliacul hibernează: dorm adânc toată iarna, din grăsimea strânsă vara. Barza și rândunica migrează: zboară toamna spre Africa, unde găsesc hrană, și se întorc primăvara.', s: { obiecte: cu(IARNA, ['z0t', 'z1t'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cei care rămân treji se pregătesc altfel. Vulpea, căprioara și iepurele au iarna o blană mai deasă. Veverița strânge toamna provizii de ghinde și alune. Iar copacii cu frunze late își lasă frunzele să cadă.', s: { obiecte: cu(IARNA, ['z2t', 'z3t'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face barza toamna?', var: ['pleacă spre Africa', 'hibernează', 'își face blană deasă'], corect: 'pleacă spre Africa', bine: 'Bravo! Barza migrează, pentru că iarna n-ar mai găsi aici broaște și insecte.', rau: 'Barza nu hibernează și nu are blană. Ea migrează: pleacă toamna spre Africa și se întoarce primăvara.' }, s: { obiecte: IARNA } },
  { c: 'B', q: { text: 'Care animal hibernează?', var: ['ariciul', 'vulpea', 'căprioara'], corect: 'ariciul', bine: 'Corect! Ariciul doarme toată iarna sub un morman de frunze.', rau: 'Vulpea și căprioara rămân active iarna, cu blana mai deasă. Ariciul hibernează.' }, s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Acum înțelegem de ce fiecare trăiește unde trăiește. Ciocănitoarea are nevoie de trunchiuri, așa că trăiește în pădure. Cârtița are nevoie de pământ moale, iar iepurele de câmp, de loc larg pentru fugă. Fiecare trăiește acolo unde îl ajută adaptările lui.', s: { obiecte: UNDE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre adaptări.', s: { obiecte: [], card: { titlu: '⭐ Adaptări: pădurea și pajiștea', randuri: ['Adaptarea: o însușire care ajută la viața într-un mediu.', 'Pădurea: gheare de cățărat, culori de scoarță, plante de umbră.', 'Pajiștea: fugă rapidă, săpat, culori de iarbă, plante de lumină.', 'Iarna: hibernare, migrație, blană deasă, provizii.', 'Fiecare trăiește acolo unde îl ajută adaptările lui.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'O adaptare este o însușire care ajută o viețuitoare să trăiască în mediul ei: o parte a corpului, culoarea sau un obicei.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește o însușire care ajută o viețuitoare să trăiască în mediul ei?', 'adaptare', ['hibernare', 'reproducere']),
    e('Care animal are coada stufoasă, care îl ajută la echilibru în copaci?', 'veverița', ['cârtița', 'iepurele de câmp'], 'Veverița sare din creangă în creangă, iar coada o ajută să nu cadă.'),
    e('Care plantă crește la umbră, în pădure?', 'feriga', ['păpădia', 'trifoiul'], 'Feriga e o plantă de umbră. Păpădia și trifoiul iubesc soarele pajiștii.'),
    e('De ce are cârtița ochi foarte mici?', 'trăiește în întuneric', ['vânează în aer', 'trăiește în copaci'], 'Cârtița trăiește sub pământ, unde e întuneric, așa că nu are nevoie de ochi mari.'),
    e('Care pasăre migrează toamna spre Africa?', 'rândunica', ['ciocănitoarea', 'bufnița'], 'Barza și rândunica pleacă toamna spre Africa și se întorc primăvara.'),
    e('Unde trăiește ciocănitoarea?', 'în pădure', ['pe pajiștea fără copaci', 'sub pământ'], 'Ciocănitoarea are nevoie de trunchiuri: acolo își găsește hrana și își face cuibul.'),
  ];
}
