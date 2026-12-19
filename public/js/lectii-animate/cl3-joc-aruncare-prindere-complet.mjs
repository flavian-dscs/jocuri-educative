// Joc și mișcare, clasa a III-a (varianta Completă): jocuri de aruncare și prindere – încălzirea și mingile moi;
// trei pase (de la piept, cu pământ, de deasupra capului) și contactul cu privirea; Suveica dublă (două coloane față
// în față, pasez și fug pe lângă coloană, numărăm pasele prinse într-un minut); Țintașii iscusiți (punctele țintelor,
// poziția și privirea spre țintă); Ciobanul își apără oile (minge moale, doar sub genunchi, tactica aruncătorilor și a
// ciobanului); capcanele de siguranță; calculăm scorul, egalitatea și recordul echipei; exersăm acasă cu un ghem de
// șosete. Regulile sunt variante simple, pentru clasă. Profesor: Iepu.
import { FINAL, coloanaCuv, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-aruncare-prindere-complet', baza: 'cl3-joc-aruncare-prindere', titlu: 'Jocuri de aruncare și prindere', icon: '🎯', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-aruncare-prindere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 210, ry = 150) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const JOCURI = rand([['suv', '🔁', 'Suveica dublă'], ['tinta', '🎯', 'Țintașii iscusiți'], ['oaie', '🐑', 'Ciobanul']], 160, { m: 90 });
const INCALZIRE = coloanaCuv([['n1', 'rotiri de încheieturi și degete'], ['n2', 'rotiri de umeri și brațe'], ['n3', 'pase ușoare, de aproape'], ['n4', 'mingi moi, spațiu liber']], 90, { m: 22, bg: '#fef9c3' }, 72);
const PASE = coloanaCuv([['p1', 'de la piept: drept spre piept'], ['p2', 'cu pământ: sare o dată în podea'], ['p3', 'de deasupra capului: mai departe']], 100, { m: 23, bg: '#bfdbfe' }, 85);
const DOI = [{ k: 'a', e: '🧒', m: 90, x: 130, y: 190 }, { k: 'minge', e: '⚽', m: 46, x: 312, y: 170 }, { k: 'b', e: '👧', m: 90, x: 494, y: 190 }];
// două coloane față în față, iar mingea zboară între ele
const SUVEICA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `s${i}`, e: '🧒', m: 46, x: 170 - i * 45, y: 200 })),
  ...[0, 1, 2, 3].map((i) => ({ k: `d${i}`, e: '👧', m: 46, x: 454 + i * 45, y: 200 })),
  { k: 'minge', e: '⚽', m: 40, x: 312, y: 150 },
];
const TINTE = rand([['popice', '🎳', 'popic: 1 punct'], ['cercT', '⭕', 'cerc agățat: 2 puncte'], ['cos', '🧺', 'coș: 3 puncte']], 120, { m: 80 });
const CIOBAN = [...cerc(10), { k: 'o1', e: '🐑', m: 50, x: 270, y: 170 }, { k: 'o2', e: '🐑', m: 50, x: 350, y: 230 }, { k: 'o3', e: '🐑', m: 50, x: 260, y: 250 }, { k: 'cioban', e: '🧑‍🌾', m: 60, x: 360, y: 160 }, { k: 'minge', e: '⚽', m: 36, x: 470, y: 200 }];
const GRESELI = coloanaCuv([['x1', '❌ arunc spre cap sau corp'], ['x2', '❌ arunc fără să anunț'], ['x3', '❌ trec prin fața țintelor'], ['x4', '❌ alerg printre colegi']], 80, { m: 22, bg: '#fee2e2' }, 74);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi să pasezi și să prinzi mingea. Azi folosim aceste deprinderi în trei jocuri: Suveica dublă, Țintașii iscusiți și Ciobanul își apără oile. Aflăm regulile, câteva trucuri de joc și cum jucăm în siguranță.', s: { obiecte: JOCURI } },
  { c: 'C', poza: 'gandeste', t: 'De ce ne trebuie atâtea reguli? Nu putem doar să aruncăm?' },
  { c: 'B', poza: 'arata', t: 'Regulile fac jocul corect și sigur. Fără ele, mingea zboară în toate părțile și cineva se poate lovi. Jocurile de azi sunt variante simple, pentru clasă, pe care profesorul le potrivește după sală și după copii.' },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim încheieturile, degetele și umerii, apoi facem câteva pase ușoare, de aproape. Folosim mingi moi, potrivite pentru mâna noastră, iar spațiul din jur trebuie să fie liber.', s: { obiecte: INCALZIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În jocurile noastre folosim trei pase. Pasa de la piept merge drept spre pieptul colegului. Pasa cu pământ sare o dată în podea înainte să ajungă la el. Pasa de deasupra capului ne ajută la distanțe mai mari.', s: { obiecte: PASE } },
  { c: 'B', poza: 'arata', t: 'La pasa de la piept ținem mingea cu ambele mâini, cu degetele mari în spatele ei. Facem un pas spre coleg și împingem brațele înainte, până se întind. La final, palmele privesc în afară.', s: { obiecte: cu(DOI, 'minge', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasa cu pământ e bună când un adversar stă între noi. Mingea lovește podeaua mai aproape de coleg decât de noi, cam la două treimi din drum, și urcă spre mâinile lui, la nivelul brâului.', s: { obiecte: [...DOI, { k: 'adv', e: '🙋', m: 70, x: 270, y: 190, l: 'adversar' }].map((o) => (o.k === 'minge' ? { ...o, x: 380, y: 250 } : o)) } },
  { c: 'B', q: { text: 'Între tine și colegul tău stă un adversar, cu brațele ridicate. Ce pasă alegi?', var: ['pasa cu pământ', 'de deasupra capului', 'nicio pasă'], corect: 'pasa cu pământ', bine: 'Corect! Mingea trece pe jos, pe lângă adversar, unde brațele lui ridicate nu ajung.', rau: 'Când adversarul ține brațele sus, pasăm cu pământ: mingea trece pe jos, pe lângă el.' } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice pasă ne uităm în ochii colegului sau îi strigăm numele. Cel care primește arată palmele, ca o țintă. Așa mingea nu-l surprinde, iar pasa ajunge la el.', s: { obiecte: cu(DOI, ['a', 'b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, Suveica dublă. Fiecare echipă se împarte în două coloane, față în față, la cinci sau șase pași. Două echipe joacă deodată, una lângă alta. Mingea zboară dintr-o coloană în cealaltă, ca suveica la războiul de țesut.', s: { obiecte: SUVEICA } },
  { c: 'B', poza: 'arata', t: 'Primul din coloană pasează primului din coloana din față, apoi fuge pe lângă coloana lui, la capăt. Profesorul dă startul și oprește jocul după un minut. Fiecare echipă numără doar pasele prinse.', s: { obiecte: cu(cu(SUVEICA, ['s0', 'd0'], { lumina: true }), 's0', { x: 35, y: 260 }) } },
  { c: 'B', q: { text: 'La Suveica dublă, mingea îți scapă din mâini. Ce faci?', var: ['o ridic și continui', 'ies din joc', 'o arunc departe'], corect: 'o ridic și continui', bine: 'Bravo! Pasa scăpată nu se numără, dar jocul merge mai departe de unde a căzut mingea.', rau: 'Ridicăm repede mingea și continuăm. Pasa scăpată doar nu se numără.' } },
  { c: 'B', poza: 'arata', t: 'La Țintașii iscusiți, fiecare țintă are punctele ei. Popicul dărâmat aduce un punct. Mingea trecută prin cercul agățat aduce două puncte. Mingea care rămâne în coș aduce trei puncte.', s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Aruncăm doar din spatele liniei. Piciorul opus mâinii care aruncă stă în față. Privim ținta, nu mingea, iar după aruncare mâna rămâne îndreptată spre țintă, ca un arătător.', s: { obiecte: cu(TINTE, 'cercT', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Ciobanul își apără oile, câțiva copii sunt oile, în mijlocul unui cerc mare, iar ciobanul stă lângă ele. Ceilalți stau pe cerc și aruncă o minge moale spre picioarele oilor, sub genunchi.', s: { obiecte: CIOBAN } },
  { c: 'B', poza: 'arata', t: 'Ciobanul respinge mingea cu palmele. Oaia atinsă sub genunchi iese și trece pe cerc, la aruncători. Aruncătorii nu intră în cerc. Când au ieșit toate oile, alegem alt cioban și alte oi.', s: { obiecte: cu(CIOBAN, 'cioban', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să jucăm în minte. Ești aruncător pe cerc, cu mingea în mâini. Ciobanul stă chiar între tine și oi, cu palmele pregătite. Ce faci?', s: { obiecte: cu(CIOBAN, ['minge', 'cioban'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Arunc oricum, cât pot de tare. Poate trece mingea pe lângă cioban.' },
  { c: 'B', poza: 'arata', t: 'Aruncarea tare și grăbită ajunge de obicei chiar în palmele ciobanului. Mai bine pasezi repede unui coleg de pe cerc, din partea cealaltă. Până ajunge ciobanul acolo, colegul aruncă jos, spre o oaie neapărată.', s: { obiecte: cu(CIOBAN, ['c5', 'o3'], { lumina: true }).map((o) => (o.k === 'minge' ? { ...o, x: 155, y: 200 } : o)) } },
  { c: 'B', q: { text: 'De ce pasăm repede între aruncători înainte să aruncăm spre oi?', var: ['ca ciobanul să nu ajungă', 'ca să obosim', 'ca să pierdem timp'], corect: 'ca ciobanul să nu ajungă', bine: 'Corect! Mingea zboară mai repede decât aleargă ciobanul, așa că o oaie rămâne neapărată.', rau: 'Pasa rapidă îl face pe cioban să alerge. Până ajunge el, colegul nostru aruncă spre o oaie neapărată.' } },
  { c: 'B', poza: 'arata', t: 'Dacă ești cioban, stai mereu între minge și oi și te muți odată cu mingea. Respingi cu palmele, nu cu picioarele. Iar oile se mișcă și ele, ca să nu fie o țintă ușoară.', s: { obiecte: cu(CIOBAN, 'cioban', { lumina: true, x: 420, y: 200 }) } },
  { c: 'B', q: { text: 'Ești ciobanul. Unde stai ca să-ți aperi oile?', var: ['între minge și oi', 'lângă aruncători', 'departe de oi'], corect: 'între minge și oi', bine: 'Bravo! Așa mingea trebuie să treacă întâi de tine.', rau: 'Ciobanul stă între minge și oi și se mută odată cu mingea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele acestor jocuri. Cele mai multe pot face ca un coleg să se lovească.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cea mai importantă regulă: la Ciobanul nu aruncăm niciodată spre cap sau spre corp, ci doar sub genunchi. O aruncare mai sus nu se punctează. La noi în clasă, cine o repetă stă o tură pe margine.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Țintașii, nimeni nu trece prin fața țintelor cât timp se aruncă. Mingile le strângem doar la semnalul profesorului, toți deodată, apoi ne întoarcem în spatele liniei.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'O minge s-a oprit lângă popice, iar colegii încă aruncă. Ce faci?', var: ['aștept semnalul', 'fug după ea', 'arunc și eu'], corect: 'aștept semnalul', bine: 'Corect! Dacă intri lângă ținte, o minge aruncată te poate lovi.', rau: 'Așteptăm semnalul profesorului. Cine intră lângă ținte în timpul aruncărilor se poate lovi.' } },
  { c: 'B', poza: 'arata', t: 'La Suveica fugim pe lângă coloană, nu printre colegi, ca să nu-l încurcăm pe cel care prinde. Iar dacă mingea te lovește la un deget și te doare, te oprești și îi spui profesorului.', s: { obiecte: cu(GRESELI, ['x2', 'x4'], { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să calculăm scorul la Țintașii iscusiți. Echipa Albastră a dărâmat trei popice, a trecut mingea de două ori prin cerc și a băgat-o o dată în coș.', s: { obiecte: TINTE, creta: ['popice: 3 × 1 = 3', 'cerc: 2 × 2 = 4', 'coș: 1 × 3 = 3', 'Albaștrii: 3 + 4 + 3 = 10 puncte'], cretaY: 220 } },
  { c: 'B', q: { text: 'Echipa Verde: 2 popice, 1 cerc și 2 coșuri. Câte puncte are?', rostit: 'Echipa Verde a dărâmat două popice, a nimerit o dată cercul și de două ori coșul. Câte puncte are?', var: [10, 5, 9], corect: 10, bine: 'Bravo! Două plus două plus șase fac zece puncte.', rau: 'Două popice fac două puncte, un cerc face două, două coșuri fac șase. Împreună, zece.' }, s: { obiecte: TINTE, creta: ['Verzii: 2 × 1 + 1 × 2 + 2 × 3 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'bucuros', t: 'Egalitate, zece la zece! Când scorul e egal, ambele echipe se felicită. Dacă vrem totuși un câștigător, fiecare echipă mai aruncă o dată, pe rând.', s: { obiecte: TINTE, creta: ['Albaștrii 10 – Verzii 10', 'egalitate!'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'La Suveica dublă, într-un minut, Echipa Galbenă a prins nouăsprezece pase, iar Echipa Roșie șaisprezece. Galbenii au câștigat. Dar Roșii nu se supără: data trecută prinseseră doar douăsprezece pase.', s: { obiecte: SUVEICA, creta: ['Galbenii: 19 pase', 'Roșii: 16 pase', 'Roșii, data trecută: 12 pase'], cretaY: 290 } },
  { c: 'B', q: { text: 'De la 12 la 16 pase. Cu câte pase și-au îmbunătățit Roșii recordul?', rostit: 'De la douăsprezece la șaisprezece pase. Cu câte pase și-au îmbunătățit Roșii recordul?', var: [4, 3, 28], corect: 4, bine: 'Corect! Șaisprezece minus douăsprezece fac patru. Au pierdut întrecerea, dar și-au bătut recordul.', rau: 'Facem diferența: șaisprezece minus douăsprezece fac patru pase în plus.' } },
  { c: 'B', poza: 'arata', t: 'Acasă poți exersa ținta cu un ghem de șosete și un coș de rufe, departe de geamuri și de obiecte care se sparg. Arunci de la trei pași, apoi de la patru, și numeri câte nimerești din zece aruncări.', s: { obiecte: [{ k: 'ghem', e: '🧦', m: 80, x: 200, y: 160, l: 'ghem de șosete' }, { k: 'cosR', e: '🧺', m: 80, x: 440, y: 160, l: 'coș de rufe' }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm și prindem în joc.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm și prindem în joc', randuri: ['Pasa: de la piept, cu pământ sau de deasupra capului', 'Mă uit la coleg sau îl strig înainte de pasă', 'Suveica: pasez și fug pe lângă coloană, la capăt', 'Țintașii: privesc ținta; precizie, nu forță', 'Ciobanul: minge moale, doar sub genunchi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pasăm de la piept, cu pământ sau de deasupra capului, după ce ne-am privit. La Suveica fugim pe lângă coloană, la Țintașii privim ținta, iar la Ciobanul aruncăm o minge moale, doar sub genunchi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pasa de la piept merge spre...', null, 'pieptul colegului', ['fața colegului', 'picioarele lui'], 'Pasa de la piept merge drept spre pieptul colegului, unde o prinde cel mai ușor.'),
    b('La Suveica, după pasă, fug...', null, 'pe lângă coloană', ['printre colegi', 'în mijlocul terenului'], 'După pasă fugim pe lângă coloana noastră, la capătul ei.'),
    b('🐑 La Ciobanul își apără oile, aruncăm doar...', 'La Ciobanul își apără oile, unde aruncăm mingea?', 'sub genunchi', ['spre cap', 'spre spate'], 'Aruncăm o minge moale, doar spre picioare, sub genunchi.'),
    // mediu
    e('Între mine și coleg stă un adversar. Aleg pasa...', null, 'cu pământ', ['de la piept', 'înapoi'], 'Pasa cu pământ trece pe jos, pe lângă adversarul cu brațele ridicate.'),
    e('Arunc la țintă cu mâna stângă. În față stă piciorul...', null, 'drept', ['stâng', 'niciunul'], 'Piciorul opus mâinii care aruncă stă în față.'),
    e('Ciobanul își apără oile stând...', null, 'între minge și oi', ['lângă aruncători', 'afară din cerc'], 'Ciobanul stă între minge și oi și se mută odată cu mingea.'),
    // de gândire
    e('🎯 Popic 1 punct, cerc 2, coș 3. Am nimerit 2 cercuri și 1 coș. Am...', 'Popicul aduce un punct, cercul două, coșul trei. Am nimerit de două ori cercul și o dată coșul. Câte puncte am?', 7, [3, 6], 'Două cercuri fac patru puncte, un coș face trei. Patru plus trei fac șapte.'),
    e('Ciobanul apără bine. Ce facem noi, aruncătorii?', null, 'pasăm repede pe cerc', ['aruncăm spre cap', 'intrăm în cerc'], 'Pasele rapide pe cerc îl fac pe cioban să alerge, iar o oaie rămâne neapărată.'),
  ];
}
