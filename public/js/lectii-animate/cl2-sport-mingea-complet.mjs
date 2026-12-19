// Educație fizică, clasa a II-a (varianta Completă): mânuirea mingii pe larg. Încălzirea degetelor și a încheieturilor,
// locul de joacă sigur (mingea scăpată în stradă: chemăm un adult); aruncarea la un coleg: pasa de la piept, spre pieptul
// colegului; ricoșarea: pasa cu pământ și ricoșeul din perete; prinderea cu o mână și amortizarea; voleibolarea
// (fereastra degetelor, genunchii îndoiți care se îndreaptă); exersăm în doi; capcane (ochii închiși, degetele țepene,
// palmele care plesnesc, pasa prea tare, alergatul printre cei care aruncă); aplicăm: balonul acasă, numărăm loviturile
// pe grupe de câte cinci și ne comparăm cu noi înșine. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-mingea-complet', baza: 'cl2-sport-mingea', titlu: 'Mingea: ricoșăm, prindem cu o mână, voleibolăm', icon: '🏐', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-mingea-manipulare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const TEME = rand([['t1', '🤾', 'aruncare'], ['t2', '🧱', 'ricoșare'], ['t3', '✋', 'prindere'], ['t4', '🏐', 'voleibolare']], 160, { m: 80 });
const INCALZ = coloanaCuv([['i1', 'Rotesc încet încheieturile'], ['i2', 'Strâng pumnii, apoi îi deschid larg'], ['i3', 'Rotesc umerii și brațele']], 120, { m: 24 }, 70);
const LOC = rand([['sala', '🏟️', 'terenul, sala'], ['moale', '🟡', 'minge moale'], ['balon', '🎈', 'balon']], 140, { m: 90 });
const PASA = coloanaCuv([['p1', '1. Mingea la piept, degetele răsfirate'], ['p2', '2. Un pas înainte, spre coleg'], ['p3', '3. Întind brațele și împing mingea']], 90, { m: 24 }, 70);
const RICO = coloanaCuv([['r1', '1. Arunc mingea în perete'], ['r2', '2. Mingea ricoșează înapoi'], ['r3', '3. O prind, cu privirea pe ea']], 100, { m: 24 }, 70, 260);
const PRIND = coloanaCuv([['m1', '1. Privesc mingea până în palmă'], ['m2', '2. Palma în căuș, degetele moi'], ['m3', '3. Trag mâna puțin spre mine']], 90, { m: 24 }, 70);
const VOLEI = coloanaCuv([['v1', 'Picioarele depărtate, genunchii îndoiți'], ['v2', 'Degetele fac o fereastră, sus'], ['v3', 'Mă îndrept din genunchi și brațe']], 100, { m: 24 }, 75);
const DOI = (l2 = 'colegul') => [{ k: 'eu', e: '🧒', l: 'eu', m: 90, x: 130, y: 160 }, { k: 'col', e: '🧒', l: l2, m: 90, x: 494, y: 160 }];
const GRESELI = coloanaCuv([['x1', '❌ închidem ochii, întoarcem capul'], ['x2', '❌ ținem degetele țepene'], ['x3', '❌ plesnim mingea cu palmele'], ['x4', '❌ aruncăm prea tare, spre față'], ['x5', '❌ alergăm printre cei care aruncă']], 60, { m: 22, bg: '#fee2e2' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm pe larg cu mingea: o aruncăm la un coleg, o facem să ricoșeze, o prindem cu o mână și o voleibolăm.', s: { obiecte: TEME } },
  { c: 'B', poza: 'arata', t: 'Mai întâi ne încălzim: rotim încet încheieturile, strângem pumnii și îi deschidem larg, apoi rotim umerii. În pauze bem apă. Dacă ne doare o mână sau amețim, ne oprim și îi spunem profesorului.', s: { obiecte: INCALZ } },
  { c: 'B', poza: 'arata', t: 'Apoi alegem locul. La școală ne jucăm pe teren sau în sală, cu profesorul. Acasă, doar cu o minge moale sau cu un balon, departe de geamuri și de lucruri care se sparg.', s: { obiecte: LOC } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mingea fuge în stradă, pe lângă poartă?' },
  { c: 'B', poza: 'bucuros', t: 'Nu alergăm niciodată după ea în stradă! Ne oprim pe trotuar și chemăm un adult, care o aduce în siguranță.', s: { obiecte: [{ k: 'strada', e: '🚗', m: 90, x: 312, y: 120 }, et('chem', 'Mingea în stradă? Chem un adult!', 312, 260, '#fee2e2', 26)] } },
  { c: 'B', q: { text: 'Mingea s-a rostogolit în stradă. Ce faci?', var: ['chem un adult', 'alerg după ea', 'o las acolo'], corect: 'chem un adult', bine: 'Corect! Pe stradă trec mașini. Adultul aduce mingea în siguranță.', rau: 'Nu intrăm în stradă după minge. Ne oprim și chemăm un adult.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea la un coleg se numește pasă. La pasa de la piept ținem mingea cu ambele mâini, la piept, cu degetele răsfirate. Facem un pas spre coleg și întindem brațele, împingând mingea.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Țintim pieptul colegului, nu fața lui. Și aruncăm cât să poată prinde: o pasă bună este cea pe care colegul o prinde ușor.', s: { obiecte: [...cu(PASA, 'p3', { lumina: true }), et('tinta', '🎯 Țintim pieptul colegului', 312, 320, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Ricoșarea înseamnă că mingea lovește ceva și sare înapoi. La pasa cu pământ, mingea atinge o dată podeaua și sare spre coleg. Ea atinge podeaua mai aproape de coleg decât de noi.', s: { obiecte: [...DOI(), { k: 'min', e: '🏐', l: 'atinge podeaua aici', m: 60, x: 400, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Ricoșeul din perete îl știi deja: arunci mingea în perete, ea se întoarce, iar tu o prinzi. Îl exersăm la un perete fără geamuri, afară sau în sală. Începem aproape de perete, apoi ne depărtăm.', s: { obiecte: [...RICO, { k: 'zid', e: '🧱', m: 90, x: 560, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Prinderea cu o mână: privim mingea până ajunge în palmă. Palma stă ca un căuș, cu degetele moi. Când mingea o atinge, tragem mâna puțin spre noi.', s: { obiecte: PRIND } },
  { c: 'B', poza: 'arata', t: 'Mișcarea aceasta se numește amortizare. Mingea pierde din viteză și nu mai sare din palmă. Ca atunci când prinzi un ou, ca să nu se spargă!', s: { obiecte: cu(PRIND, 'm3', { lumina: true }), creta: ['amortizare = trag mâna spre mine'], cretaY: 330 } },
  { c: 'B', q: { text: 'Ce este amortizarea?', var: ['trag mâna spre mine', 'lovesc mingea tare', 'închid ochii'], corect: 'trag mâna spre mine', bine: 'Bravo! Tragem mâna puțin spre noi, iar mingea rămâne în palmă.', rau: 'Amortizarea înseamnă să tragem mâna puțin spre noi când mingea atinge palma. Așa mingea nu sare.' } },
  { c: 'B', poza: 'arata', t: 'Voleibolarea: lovim mingea de jos în sus, cu degetele ambelor mâini, deasupra frunții. Degetele mari și arătătoarele fac o fereastră, prin care privim mingea.', s: { obiecte: VOLEI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Picioarele stau depărtate, cu genunchii puțin îndoiți. Când mingea atinge degetele, ne îndreptăm genunchii și întindem brațele în sus. Așa mingea pleacă din tot corpul, nu doar din degete.', s: { obiecte: cu(VOLEI, ['v1', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu genunchii când lovim mingea la voleibolare?', var: ['îi îndreptăm', 'îngenunchem', 'stăm pe un picior'], corect: 'îi îndreptăm', bine: 'Corect! Genunchii îndoiți se îndreaptă și împing mingea în sus, împreună cu brațele.', rau: 'Pornim cu genunchii puțin îndoiți și îi îndreptăm când lovim. Așa ajută și picioarele.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, cu un coleg, la câțiva pași distanță. Îi dai o pasă de la piept. Cum ții mingea?', s: { obiecte: [...DOI(), { k: 'min', e: '🏐', m: 60, x: 235, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cu ambele mâini, la piept, cu degetele răsfirate. Fac un pas și întind brațele spre coleg!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Iar colegul tău ține mâinile pregătite, întinse spre minge, cu palmele deschise. Așa prinde mai ușor.', s: { obiecte: [...DOI(), { k: 'min', e: '🏐', m: 60, x: 390, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Acum colegul îți aruncă o minge mică și moale, ușor, de aproape. O prinzi cu mâna stângă. Ce faci când mingea îți atinge palma?', s: { obiecte: [...DOI(), { k: 'min', e: '🎾', m: 50, x: 235, y: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Trag mâna puțin spre mine, ca mingea să nu sară!' },
  { c: 'B', q: { text: 'Ai prins de zece ori cu mâna dreaptă. Ce urmează?', var: ['prind cu stânga', 'tot cu dreapta', 'mă opresc'], corect: 'prind cu stânga', bine: 'Bravo! Exersăm cu ambele mâini, pe rând. Așa amândouă devin îndemânatice.', rau: 'După mâna dreaptă exersăm și cu stânga. Lucrăm cu ambele mâini, pe rând.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, greșelile frecvente. Prima: închidem ochii sau întoarcem capul când vine mingea. A doua: ținem degetele țepene, iar mingea ne lovește în vârful degetelor.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: la voleibolare plesnim mingea cu palmele, în loc s-o împingem cu degetele. A patra: aruncăm prea tare sau spre fața colegului.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: alergăm după mingea scăpată printre colegii care aruncă. Așteptăm semnalul profesorului și o luăm doar când nu mai aruncă nimeni spre noi.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău abia învață să prindă. Cum îi dai pasa?', var: ['ușor, spre piept', 'foarte tare', 'spre față'], corect: 'ușor, spre piept', bine: 'Corect! Asta e fair-play: pasa bună îl ajută pe coleg să prindă.', rau: 'Îi dăm pasa ușor, spre piept. O pasă bună e cea pe care colegul o poate prinde.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un joc pentru acasă: lovești balonul în sus prin voleibolare și numeri de câte ori reușești la rând, fără să cadă. Joci într-o cameră liberă, departe de mobilă și de geamuri.', s: { obiecte: [{ k: 'bal', e: '🎈', m: 100, x: 312, y: 110 }, et('reg', 'Voleibolez balonul și număr loviturile', 312, 270, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Ieri, Ana a reușit de șapte ori la rând. Azi a exersat din nou. Iată loviturile ei de azi. Numără-le pe grupe de câte cinci.', s: { obiecte: [...grupe('lv', '🎈', 12, 170, 34), et('ieri', 'Ieri: 7 lovituri la rând', 312, 300)] } },
  { c: 'B', q: { text: 'Câte lovituri la rând a reușit Ana azi?', var: [12, 10, 7], corect: 12, bine: 'Bravo! Două grupe de câte cinci fac zece, plus încă două: douăsprezece.', rau: 'Numărăm pe grupe: cinci și cu cinci fac zece, plus încă două fac douăsprezece.' } },
  { c: 'B', q: { text: '12 − 7 = ?', rostit: 'Azi douăsprezece lovituri, ieri șapte. Cu câte lovituri mai mult a reușit Ana azi?', var: [5, 19, 4], corect: 5, bine: 'Corect! Douăsprezece minus șapte fac cinci. Ana se compară cu ea însăși: azi mai bine decât ieri. Asta înseamnă progres.', rau: 'Scădem: douăsprezece minus șapte fac cinci. Ana a reușit cu cinci lovituri mai mult decât ieri.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile mingii.', s: { obiecte: [], card: { titlu: '⭐ Mingea, pe larg', randuri: ['Încălzim încheieturile și degetele', 'Pasa de la piept, spre pieptul colegului', 'Prindem cu privirea pe minge și amortizăm', 'Voleibolare: cu degetele, din genunchi', 'Mingea în stradă? Chemăm un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pasa de la piept o dăm cu ambele mâini, spre pieptul colegului. Prindem cu privirea pe minge și tragem mâna spre noi. La voleibolare lovim cu degetele, deasupra frunții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Aruncarea mingii la un coleg se numește...', null, 'pasă', ['ricoșeu', 'gol']),
    b('La pasa de la piept ținem mingea cu...', null, 'ambele mâini', ['o mână', 'picioarele']),
    b('🚗 Mingea a fugit în stradă. Ce faci?', 'Mingea a fugit în stradă. Ce faci?', 'chem un adult', ['alerg după ea', 'plec acasă'], 'Nu intrăm în stradă după minge. Chemăm un adult.'),
    // mediu
    e('Trag mâna spre mine când prind mingea. Asta este...', null, 'amortizarea', ['voleibolarea', 'pasa']),
    e('La pasa cu pământ, mingea atinge podeaua mai aproape de...', null, 'coleg', ['mine', 'perete'], 'Mingea atinge podeaua mai aproape de coleg, apoi sare spre mâinile lui.'),
    e('🏐 La voleibolare, mingea o lovim cu...', 'La voleibolare, cu ce lovim mingea?', 'degetele', ['palmele întinse', 'pumnii']),
    // de gândire
    e('O pasă bună este cea pe care colegul...', null, 'o prinde ușor', ['n-o vede', 'o scapă'], 'Aruncăm cât să poată prinde colegul: ușor și spre piept.'),
    e('🎈 Ieri: 6 lovituri la rând. Azi: 9. Cu câte mai mult?', 'Ieri ai reușit șase lovituri la rând, azi nouă. Cu câte mai mult?', 3, [15, 2], 'Scădem: nouă minus șase.'),
  ];
}
