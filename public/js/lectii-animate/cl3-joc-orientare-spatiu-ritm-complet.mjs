// Joc și mișcare, clasa a III-a (varianta Completă): spațiul personal și spațiul general; direcții, sensuri și
// întoarceri pe loc (La dreapta, Stânga-mprejur); nivelurile (sus, mijloc, jos) și traiectoriile (linie dreaptă,
// curbă, zigzag, cerc, slalom); ritmul, tempoul, accentul și pauza; imitarea în oglindă; Ocupă locul, Cercurile
// zburătoare și jocul original Ecoul pașilor; capcanele; aplicăm: orientarea sportivă (posturi de control) și o
// schiță a sălii orientată după repere, plus numărarea pașilor pe timpi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-orientare-spatiu-ritm-complet', baza: 'cl3-joc-orientare-spatiu-ritm', titlu: 'Orientare în spațiu și ritm: Ocupă locul', icon: '🧭', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-orientare-spatiu-ritm'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 200, ry = 140) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const BULA = [
  { k: 'bula', w: '◯', m: 230, x: 200, y: 200, c: '#60a5fa' },
  { k: 'om', e: '🙆', m: 80, x: 200, y: 200 },
  et('sp', 'spațiul personal', 200, 360, '#e0f2fe'),
  et('sg', 'spațiul general: toată sala', 470, 120, '#fef9c3', 20),
  { k: 'o1', e: '🧒', m: 50, x: 430, y: 230 }, { k: 'o2', e: '👧', m: 50, x: 540, y: 300 },
];
const DIRECTII = [
  { k: 'om', e: '🧒', m: 90, x: 312, y: 200 },
  et('in', '⬆ înainte', 312, 60, '#ffffff'), et('ina', '⬇ înapoi', 312, 340, '#ffffff'),
  et('st', '⬅ lateral stânga', 120, 200, '#ffffff'), et('dr', 'lateral dreapta ➡', 504, 200, '#ffffff'),
];
const INTOARCERI = coloanaCuv([['t1', 'La dreapta: un sfert de cerc spre dreapta'], ['t2', 'La stânga: un sfert de cerc spre stânga'], ['t3', 'Stânga-mprejur: o jumătate de cerc']], 100, { m: 22, bg: '#e0f2fe' }, 90);
const NIVEL = [
  et('n1', 'SUS: pe vârfuri, brațele întinse', 312, 80, '#bbf7d0'),
  et('n2', 'MIJLOC: mersul obișnuit', 312, 200, '#fef9c3'),
  et('n3', 'JOS: ghemuit, aproape de podea', 312, 320, '#fecaca'),
];
const TRAIECT = coloanaCuv([['l1', 'linie dreaptă'], ['l2', 'curbă'], ['l3', 'zigzag'], ['l4', 'cerc'], ['l5', 'slalom, șerpuit']], 70, { m: 24 }, 66);
const FATA = [{ k: 'eu', e: '🧒', m: 90, x: 200, y: 190, l: 'tu' }, { k: 'el', e: '🐰', m: 90, x: 424, y: 190, l: 'Iepu, cu fața la tine' }, et('og', 'în oglindă', 312, 330, '#e0f2fe')];
const OCUPA = [...cerc(10), { k: 'alerg', e: '🏃', m: 54, x: 560, y: 60 }];
const CERCURI = [[110, 110], [250, 90], [400, 120], [530, 100], [150, 270], [300, 250], [460, 280]].map(([x, y], i) => ({ k: `h${i}`, w: '⭕', m: 60, x, y }));
const ECOU = [et('e1', 'Iepu: rar, rar, repede, repede, repede', 312, 120, '#fef9c3', 20), et('e2', 'Clasa: rar, rar, repede, repede, repede', 312, 220, '#bbf7d0', 20), { k: 'tob', e: '🥁', m: 70, x: 312, y: 330 }];
const GRESELI = coloanaCuv([['x1', '❌ privim doar la picioare'], ['x2', '❌ tăiem prin mijlocul cercului'], ['x3', '❌ pornim înainte de bătaie'], ['x4', '❌ confundăm stânga cu dreapta']], 80, { m: 22, bg: '#fee2e2' }, 72);
const HARTA = [
  et('usa', 'UȘA', 312, 370, '#fde68a', 20), et('fer', 'FEREASTRA', 312, 40, '#bfdbfe', 20), et('spa', 'SPALIER', 560, 200, '#dcfce7', 20),
  ...[[150, 120], [470, 110], [140, 300], [450, 300]].map(([x, y], i) => ({ k: `pc${i}`, w: `${i + 1}`, box: true, bg: '#fb923c', c: '#ffffff', m: 22, x, y })),
];
const POST = [{ k: 'post', e: '🗺️', m: 90, x: 200, y: 170 }, { k: 'bus', e: '🧭', m: 90, x: 424, y: 170 }, et('pcc', 'post de control: steguleț portocaliu cu alb', 312, 320, '#fed7aa', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja direcțiile, reperele, jocul Ocupă locul și cum ne mișcăm după tamburină. Azi aflăm ce sunt spațiul personal, nivelurile și traiectoriile, ce înseamnă tempo și accent și cum ne orientăm cu o schiță a sălii.', s: { obiecte: [{ k: 'om', e: '🧭', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu unde e stânga și unde e dreapta. Mai e ceva de învățat?' },
  { c: 'B', poza: 'arata', t: 'Mult mai mult! Un jucător bun știe în fiecare clipă unde este el, unde sunt colegii și mingea și încotro se mișcă toți. Așa nu se ciocnește și ajunge primul la locul liber.', s: { obiecte: OCUPA } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare dintre noi are un spațiu personal: bula din jurul corpului, cât ajungi cu brațele întinse fără să te miști din loc. Spațiul general este restul sălii, prin care ne mișcăm toți.', s: { obiecte: BULA } },
  { c: 'B', poza: 'arata', t: 'Când ne mișcăm prin spațiul general, ne păstrăm bula. Nu intrăm în bula altuia și ne ferim din timp. Așa pot juca mulți copii în același loc, fără ciocniri.', s: { obiecte: cu(BULA, 'bula', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este spațiul personal?', var: ['bula din jurul corpului', 'toată sala', 'locul din bancă'], corect: 'bula din jurul corpului', bine: 'Corect! E locul pe care îl atingi cu brațele întinse, fără să pășești. Toată sala este spațiul general.', rau: 'Spațiul personal e bula din jurul corpului, cât ajungi cu brațele întinse. Toată sala se numește spațiul general.' } },
  { c: 'B', poza: 'arata', t: 'Ne mișcăm în patru direcții: înainte, înapoi, lateral spre stânga și lateral spre dreapta. Când alergăm în cerc, mergem în sensul acelor de ceasornic sau în sens invers.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Ne putem și întoarce pe loc. La comanda La dreapta ne întoarcem un sfert de cerc spre dreapta. La comanda Stânga împrejur ne întoarcem o jumătate de cerc, peste stânga, și privim în direcția opusă.', s: { obiecte: INTOARCERI } },
  { c: 'B', q: { text: 'După comanda Stânga împrejur, încotro privești?', var: ['în direcția opusă', 'spre stânga', 'tot înainte'], corect: 'în direcția opusă', bine: 'Bravo! O jumătate de cerc te aduce cu fața acolo unde aveai spatele.', rau: 'Stânga împrejur înseamnă o jumătate de cerc. Ajungi să privești în direcția opusă.' }, s: { obiecte: cu(INTOARCERI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne putem mișca pe trei niveluri. Sus, pe vârfuri, cu brațele întinse. La mijloc, în mersul obișnuit. Jos, ghemuit, aproape de podea.', s: { obiecte: NIVEL } },
  { c: 'B', poza: 'arata', t: 'Drumul pe care îl face corpul sau mingea se numește traiectorie. Poate fi în linie dreaptă, în curbă, în zigzag sau în cerc. Printre jaloane alergăm în slalom, pe un drum șerpuit.', s: { obiecte: TRAIECT } },
  { c: 'B', q: { text: 'Alergi de la un jalon la altul și schimbi mereu direcția, o dată spre stânga, o dată spre dreapta. Ce traiectorie faci?', var: ['zigzag', 'linie dreaptă', 'cerc'], corect: 'zigzag', bine: 'Corect! Zigzagul are colțuri, iar slalomul ocolește jaloanele pe un drum mai rotunjit.', rau: 'Când schimbi mereu direcția, stânga, dreapta, stânga, faci un zigzag.' }, s: { obiecte: cu(TRAIECT, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, ritmul. Ritmul înseamnă bătăi care se repetă. Tempoul ne spune cât de repede vin bătăile: rar, moderat sau repede. Accentul este o bătaie mai tare decât celelalte.', s: { obiecte: [{ k: 'tob', e: '🥁', m: 110, x: 312, y: 150 }], creta: ['TARE - încet - încet - încet', '1 - 2 - 3 - 4'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Profesorul bate în patru timpi, cu accent pe primul. Noi facem un pas pe fiecare bătaie și batem din palme pe accent. O bătaie lipsă este o pauză: atunci stăm pe loc.' },
  { c: 'B', q: { text: 'Ce este accentul?', var: ['o bătaie mai tare', 'o bătaie lipsă', 'un pas înapoi'], corect: 'o bătaie mai tare', bine: 'Corect! Accentul se aude mai tare decât celelalte bătăi. Bătaia lipsă se numește pauză.', rau: 'Accentul este bătaia mai tare. O bătaie lipsă este o pauză.' } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm. Stăm față în față. Eu fac un pas lateral spre dreapta mea. Dacă vrei să mă imiți ca în oglindă, încotro pășești tu?', s: { obiecte: FATA, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Spre stânga mea! Pentru că stăm față în față.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! În oglindă, dreapta mea e în dreptul stângii tale. Dacă stăm însă unul în spatele celuilalt, cu fața în aceeași parte, dreapta e aceeași pentru amândoi.', s: { obiecte: cu(FATA, 'og', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Ocupă locul, alergătorul atinge ușor spatele unui coleg din cerc, iar cei doi pornesc în sensuri opuse, pe afara cercului. La întâlnire se ocolesc pe dreapta. Cine ajunge primul la locul liber îl ocupă.', s: { obiecte: cu(cu(OCUPA, 'c0', { lumina: true }), 'alerg', { x: 590, y: 200, lumina: true }) } },
  { c: 'B', q: { text: 'La Ocupă locul, alergătorul pleacă în sensul acelor de ceasornic. Cum pleacă colegul atins?', var: ['în sens invers', 'în același sens', 'prin mijloc'], corect: 'în sens invers', bine: 'Bravo! Cei doi aleargă în sensuri opuse, pe afara cercului, și se ocolesc pe dreapta când se întâlnesc.', rau: 'Colegul atins pleacă în sens invers acelor de ceasornic. Prin mijlocul cercului nu tăiem niciodată.' } },
  { c: 'B', poza: 'arata', t: 'La Cercurile zburătoare ne mișcăm printre cercurile de pe jos în tempoul tamburinei. La tempo rar mergem, la tempo repede alergăm ușor. La semnalul Zburați, fiecare intră într-un cerc liber și îl ridică deasupra capului.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Acum un joc al clasei noastre: Ecoul pașilor. Profesorul bate un ritm scurt, de exemplu două bătăi rare și trei repezi, iar clasa îl repetă cu pașii. Apoi un copil inventează ritmul, iar ceilalți îl repetă, ca un ecou.', s: { obiecte: ECOU } },
  { c: 'C', poza: 'bucuros', t: 'Deci la ecou trebuie întâi să ascult tot ritmul și abia apoi să pășesc!' },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: privim doar la picioare și nu vedem colegii. A doua: la Ocupă locul tăiem prin mijlocul cercului, unde ne putem ciocni.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: grăbim ritmul și pornim înainte de bătaie. A patra: confundăm stânga cu dreapta când stăm față în față. Ne ajută un reper, de exemplu o brățară pe mâna dreaptă.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Tamburina bate tot mai repede. Ce se schimbă?', var: ['tempoul', 'direcția', 'nivelul'], corect: 'tempoul', bine: 'Corect! Tempoul arată cât de repede vin bătăile. Noi grăbim pașii odată cu el, nu înaintea lui.', rau: 'Când bătăile vin tot mai repede, se schimbă tempoul. Direcția și nivelul țin de mișcarea corpului.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Orientarea sportivă este un sport adevărat. Sportivii aleargă cu o hartă și o busolă și caută posturi de control, marcate cu un steguleț portocaliu cu alb.', s: { obiecte: POST } },
  { c: 'B', poza: 'arata', t: 'Noi facem o variantă simplă, în sală sau în curtea școlii, cu un adult care supraveghează. Avem o schiță a sălii, văzută de sus. Pe ea sunt ușa, fereastra, spalierul și patru cerculețe, unde sunt ascunse cartonașe.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Mai întâi orientăm schița: o ținem astfel încât ușa desenată să fie spre ușa adevărată. Apoi pornim spre primul cerculeț, folosind reperele.', s: { obiecte: cu(HARTA, 'usa', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ținem schița sălii?', var: ['cu ușa spre ușa reală', 'cu susul în jos', 'oricum'], corect: 'cu ușa spre ușa reală', bine: 'Bravo! Când schița e orientată, stânga de pe hârtie e și stânga din sală.', rau: 'Întoarcem schița până când ușa desenată arată spre ușa adevărată. Abia atunci reperele se potrivesc.' } },
  { c: 'B', poza: 'arata', t: 'Ultima probă: tamburina bate patru timpi, de trei ori la rând. Facem câte un pas pe fiecare bătaie.', s: { obiecte: [{ k: 'tob', e: '🥁', m: 90, x: 312, y: 130 }], creta: ['4 timpi, de 3 ori', '4 × 3 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câți pași facem?', var: [12, 7, 16], corect: 12, bine: 'Corect! Patru ori trei fac doisprezece pași, câte unul pe fiecare bătaie.', rau: 'Patru bătăi, de trei ori: patru ori trei fac doisprezece pași.' }, s: { obiecte: [{ k: 'tob', e: '🥁', m: 90, x: 312, y: 130 }], creta: ['4 timpi, de 3 ori', '4 × 3 = 12 pași'], cretaY: 260 } },
  { c: 'B', poza: 'bucuros', t: 'Acasă poți exersa ritmul pe loc: bați din palme și pășești pe loc în patru timpi, cu accent pe primul. Alege un loc cu spațiu liber în jur.' },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne orientăm și cum ne mișcăm în ritm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Orientare și ritm', randuri: ['Spațiul personal e bula mea, spațiul general e toată sala', 'Direcții, niveluri și traiectorii: dreaptă, curbă, zigzag, cerc', 'Față în față, dreapta colegului e în dreptul stângii mele', 'Ritm, tempo, accent și pauză', 'Orientăm schița după repere, ca ușa să arate spre ușă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spațiul personal e bula din jurul corpului. Traiectoria e drumul corpului sau al mingii. Tempoul arată cât de repede vin bătăile, accentul e bătaia mai tare, iar pauza e bătaia lipsă. Schița o orientăm după repere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Colegul din fața mea are mâna dreaptă în dreptul mâinii mele...', null, 'stângi', ['drepte'], 'Când stăm față în față, dreapta colegului e în dreptul stângii noastre.'),
    b('La Ocupă locul, cei doi aleargă în sensuri...', null, 'opuse', ['identice', 'încrucișate'], 'La Ocupă locul, cei doi aleargă pe afara cercului, în sensuri opuse.'),
    b('Bula din jurul corpului se numește spațiul...', null, 'personal', ['general', 'liber']),
    // mediu
    e('Drumul făcut de corp sau de minge se numește...', null, 'traiectorie', ['tempo', 'accent']),
    e('Bătaia mai tare decât celelalte se numește...', null, 'accent', ['pauză', 'tempo']),
    e('La comanda Stânga împrejur ne întoarcem...', null, 'o jumătate de cerc', ['un sfert de cerc', 'un cerc întreg'], 'La dreapta și La stânga înseamnă un sfert de cerc. Stânga împrejur înseamnă o jumătate de cerc.'),
    // de gândire
    e('Tamburina bate 4 timpi, de 5 ori. Fac câte un pas pe bătaie. Câți pași fac?', 'Tamburina bate patru timpi, de cinci ori. Fac câte un pas pe bătaie. Câți pași fac?', 20, [9, 16], 'Patru bătăi, de cinci ori: patru ori cinci fac douăzeci de pași.'),
    e('Ușa desenată pe schiță arată spre fereastră. Ce fac?', null, 'întorc schița', ['merg oricum', 'închid ochii'], 'Întorc schița până când ușa desenată arată spre ușa adevărată. Abia apoi pornesc.'),
  ];
}
