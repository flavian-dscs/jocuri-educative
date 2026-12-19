// Istorie, clasa a IV-a: Comunitatea locală și națională – tradiții, sărbători, religie, monumente ale eroilor. Comunitatea
// locală și cea națională; tradiția, transmisă din generație în generație (colindul, Plugușorul, Mărțișorul); sărbători
// religioase (Crăciunul, Paștele), naționale (1 Decembrie, Marea Unire de la Alba Iulia) și ale comunității (hramul,
// zilele orașului); religia, prezentată descriptiv: creștini (cei mai mulți ortodocși), catolici, protestanți, musulmani,
// evrei; lăcașurile de cult; libertatea credinței și respectul; eroii, monumentele eroilor, Mausoleul de la Mărășești,
// Ziua Eroilor, cum ne purtăm la un monument. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-traditii-eroi', titlu: 'Comunitatea: tradiții, sărbători, religie, monumente ale eroilor', icon: '🕯️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-traditii-eroi'] };
export const CAPITOLE = ['Pornim', 'Tradiții și sărbători', 'Religia în comunitate', 'Monumentele eroilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#16a34a' });

const START = [ob('s1', '🏘️', 'comunitatea', 160, 150, 110), ob('s2', '🎶', 'tradiții', 330, 150, 80), ob('s3', '🕯️', 'amintirea eroilor', 480, 150, 80)];
const COMUNITATE = [
  ob('c1', '🏡', 'satul sau orașul tău', 170, 140, 100), ob('c2', '🗺️', 'toată România', 450, 140, 100),
  et('c3', 'comunitatea locală', 170, 290, '#bbf7d0', 19), et('c4', 'comunitatea națională', 450, 290, '#bfdbfe', 19),
];
const GENERATII = [
  ob('g1', '👵', 'bunicii', 110, 150, 84), sag('gs1', 210, 150), ob('g2', '👩', 'părinții', 312, 150, 84), sag('gs2', 414, 150), ob('g3', '🧒', 'copiii', 514, 150, 84),
  et('g4', 'TRADIȚIA: obicei transmis din generație în generație', 312, 300, '#fde68a', 18),
];
const OBICEIURI = [
  ob('o1', '🎄', 'colindul', 112, 130, 84), ob('o2', '🔔', 'Plugușorul', 312, 130, 84), ob('o3', '🌼', 'mărțișorul', 512, 130, 84),
  et('o4', 'de Crăciun', 112, 270, '#e5e7eb', 18), et('o5', 'de Anul Nou', 312, 270, '#e5e7eb', 18), et('o6', 'pe 1 martie', 512, 270, '#e5e7eb', 18),
];
const SARBATORI = [
  et('st1', 'sărbători religioase', 170, 60, '#fde68a', 19), et('st2', 'sărbători naționale', 450, 60, '#bfdbfe', 19),
  ob('sr1', '🎄', 'Crăciunul', 120, 170, 70), ob('sr2', '🥚', 'Paștele', 230, 170, 70),
  ob('sn1', '🇷🇴', 'Ziua Națională', 450, 170, 70),
];
const LOCALE = [ob('l1', '⛪', 'hramul bisericii', 120, 150, 84), ob('l2', '🎪', 'zilele orașului', 312, 150, 84), ob('l3', '💃', 'hora din sat', 504, 150, 84)];
const LACASURI = [
  ob('la1', '⛪', 'biserica: creștinii', 112, 140, 90), ob('la2', '🕌', 'moscheea: musulmanii', 312, 140, 90), ob('la3', '🕍', 'sinagoga: evreii', 512, 140, 90),
  et('la4', 'lăcaș de cult: locul unde se roagă credincioșii', 312, 300, '#fde68a', 18),
];
const RESPECT = [ob('r1', '🧒', 'credința lui', 200, 150, 90), ob('r2', '🤝', '', 312, 150, 70), ob('r3', '👧', 'credința ei', 424, 150, 90), et('r4', 'fiecare om are dreptul la credința lui', 312, 300, '#bbf7d0', 19)];
const EROI = [ob('e1', '🎖️', 'curaj', 200, 150, 90), ob('e2', '🪖', 'soldații care și-au apărat țara', 430, 150, 90)];
const MONUMENT = [
  ob('m1', '🏛️', 'monumentul eroilor', 200, 140, 110), et('m2', 'EROILOR NOȘTRI · numele lor, scrise în piatră', 420, 140, '#e5e7eb', 17),
  ob('m3', '💐', 'flori', 160, 300, 60), ob('m4', '🕯️', 'lumânări', 280, 300, 60),
];
const MARASESTI = [ob('ma1', '🏛️', 'Mausoleul de la Mărășești', 312, 110, 110)];
const PURTARE = [
  ob('p1', '💐', 'depunem flori', 120, 150, 80), ob('p2', '🤫', 'stăm în liniște', 312, 150, 80), ob('p3', '🧹', 'păstrăm curat', 504, 150, 80),
  et('p4', 'moment de reculegere = câteva clipe de liniște, cu gândul la eroi', 312, 300, '#fde68a', 17),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi aflăm ce îi leagă pe oamenii unei comunități: tradițiile, sărbătorile, credința și amintirea eroilor.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Comunitatea mea este orașul sau satul în care locuiesc, nu?' },
  { c: 'B', poza: 'arata', t: 'Da! O comunitate este un grup de oameni care trăiesc în același loc și au multe lucruri în comun. Satul sau orașul tău este comunitatea locală. Toți locuitorii României formează împreună comunitatea națională.', s: { obiecte: COMUNITATE } },

  // Tradiții și sărbători
  { cap: 1, c: 'B', poza: 'arata', t: 'O tradiție este un obicei vechi, pe care îl învățăm de la părinți și bunici și îl dăm mai departe copiilor noștri. Așa trece tradiția din generație în generație.', s: { obiecte: GENERATII } },
  { c: 'B', poza: 'arata', t: 'Iarna, copiii merg cu colindul de Crăciun și cu Plugușorul de Anul Nou. Pe întâi martie ne dăruim mărțișoare, ca semn că vine primăvara. Toate acestea sunt tradiții.', s: { obiecte: OBICEIURI } },
  { c: 'B', q: { text: 'Ce este o tradiție?', var: ['un obicei transmis mai departe', 'o modă de o vară', 'o regulă de circulație'], corect: 'un obicei transmis mai departe', bine: 'Corect! Tradiția trece de la bunici la părinți și apoi la copii, de multe generații.', rau: 'Tradiția este un obicei vechi, învățat de la cei mari și transmis mai departe, din generație în generație.' }, s: { obiecte: cu(GENERATII, 'g4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O sărbătoare este o zi deosebită, în care oamenii se adună și celebrează ceva important. Unele sunt sărbători religioase, ca Paștele și Crăciunul. Altele sunt sărbători naționale, ale întregii țări.', s: { obiecte: SARBATORI } },
  { c: 'B', poza: 'arata', t: 'Ziua Națională a României este pe întâi decembrie. Atunci ne amintim de Marea Unire: în anul o mie nouă sute optsprezece, la Alba Iulia, s-a hotărât unirea Transilvaniei cu România.', s: { obiecte: cu(SARBATORI, 'sn1', { lumina: true }), creta: ['1 Decembrie 1918: Marea Unire, la Alba Iulia'], cretaY: 300 } },
  { c: 'B', q: { text: 'Ce fel de sărbătoare este 1 Decembrie?', rostit: 'Ce fel de sărbătoare este Ziua de întâi decembrie?', var: ['națională', 'religioasă', 'de familie'], corect: 'națională', bine: 'Bravo! Întâi decembrie este Ziua Națională a României, sărbătoarea tuturor locuitorilor țării.', rau: 'Întâi decembrie este Ziua Națională. Ne amintim atunci de Marea Unire de la Alba Iulia.' } },
  { c: 'C', poza: 'bucuros', t: 'La noi, o dată pe an, e sărbătoarea satului, cu horă, muzică și târg!', s: { creta: [], obiecte: LOCALE } },
  { c: 'B', poza: 'arata', t: 'Multe comunități au și sărbători doar ale lor: hramul bisericii, zilele orașului sau o nedeie, cu joc și muzică populară. Ele îi adună pe oameni și țin vii tradițiile locului.' },
  { c: 'B', q: { text: 'Care dintre acestea este o sărbătoare religioasă?', var: ['Paștele', 'Ziua Națională', 'zilele orașului'], corect: 'Paștele', bine: 'Corect! Paștele este o sărbătoare a creștinilor, legată de credința lor.', rau: 'Paștele este o sărbătoare religioasă a creștinilor. Ziua Națională și zilele orașului nu țin de religie.' }, s: { obiecte: cu(SARBATORI, 'sr2', { lumina: true }) } },

  // Religia în comunitate
  { cap: 2, c: 'B', poza: 'arata', t: 'Religia înseamnă credința oamenilor în Dumnezeu, împreună cu rugăciunile, sărbătorile și obiceiurile legate de această credință. Cei mai mulți locuitori ai României sunt creștini, iar dintre ei, cei mai mulți sunt ortodocși.', s: { obiecte: [ob('rc', '⛪', 'biserica', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'În țara noastră trăiesc și catolici, protestanți, musulmani, evrei și oameni de alte credințe. Fiecare religie are locul ei de rugăciune, numit lăcaș de cult: biserica, moscheea sau sinagoga.', s: { obiecte: LACASURI } },
  { c: 'B', q: { text: 'Cum se numește lăcașul de cult al musulmanilor?', var: ['moscheea', 'sinagoga', 'mănăstirea'], corect: 'moscheea', bine: 'Bravo! Musulmanii se roagă în moschee. În Dobrogea sunt moschei vechi și frumoase.', rau: 'Musulmanii se roagă în moschee. Sinagoga este a evreilor, iar mănăstirea, a creștinilor.' }, s: { obiecte: cu(LACASURI, 'la2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Legea țării îi dă fiecărui om libertatea să creadă în ce dorește sau să nu urmeze nicio religie. De aceea respectăm credința fiecărui coleg, chiar dacă e diferită de a noastră.', s: { obiecte: RESPECT } },

  // Monumentele eroilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Eroii sunt oamenii care au făcut fapte de mare curaj pentru țara și comunitatea lor. Mulți dintre ei au fost soldați care și-au dat viața ca să-și apere țara.', s: { obiecte: EROI } },
  { c: 'B', poza: 'arata', t: 'Ca să nu-i uităm, oamenii au ridicat monumente ale eroilor. În multe sate și orașe găsești un monument pe care sunt scrise, în piatră, numele eroilor din acel loc.', s: { obiecte: MONUMENT } },
  { c: 'B', poza: 'arata', t: 'Un monument foarte cunoscut este Mausoleul de la Mărășești, în județul Vrancea. Acolo se odihnesc soldați care au luptat în Primul Război Mondial, în vara anului o mie nouă sute șaptesprezece.', s: { obiecte: MARASESTI, creta: ['Mărășești, județul Vrancea', 'Primul Război Mondial: 1914–1918'], cretaY: 260 } },
  { c: 'B', q: { text: 'În ce județ se află Mausoleul de la Mărășești?', var: ['Vrancea', 'Alba', 'Constanța'], corect: 'Vrancea', bine: 'Corect! Mausoleul de la Mărășești este în județul Vrancea și păstrează amintirea eroilor din Primul Război Mondial.', rau: 'Mausoleul de la Mărășești este în județul Vrancea, unde au avut loc luptele din anul o mie nouă sute șaptesprezece.' } },
  { c: 'C', poza: 'gandeste', t: 'Și noi, copiii, ce putem face pentru eroi?', s: { creta: [], obiecte: PURTARE } },
  { c: 'B', poza: 'arata', t: 'De Ziua Eroilor, în ziua Înălțării, oamenii depun flori la monumente și păstrează un moment de reculegere: câteva clipe de liniște, cu gândul la eroi. În orice zi, la monument vorbim încet și îl păstrăm curat.' },
  { c: 'B', q: { text: 'Cum ne purtăm la monumentul eroilor?', var: ['cu liniște și respect', 'ne cățărăm pe el', 'alergăm și strigăm'], corect: 'cu liniște și respect', bine: 'Bravo! Monumentul este un loc al amintirii, așa că stăm acolo cu liniște și respect.', rau: 'Monumentul nu este un loc de joacă. Este un loc al amintirii, unde stăm în liniște, cu respect.' }, s: { obiecte: cu(PURTARE, 'p2', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce îi leagă pe oamenii unei comunități.', s: { obiecte: [], card: { titlu: '⭐ Comunitatea și tradițiile ei', randuri: ['Tradiția: obicei transmis din generație în generație.', 'Sărbători religioase: Crăciunul, Paștele.', 'Ziua Națională: 1 decembrie.', 'Fiecare om are dreptul la credința lui.', 'La monumentul eroilor: flori, liniște, respect.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o tradiție?', null, 'obicei transmis de generații', ['o modă de o vară', 'o lege nouă'], 'Tradiția este un obicei vechi, transmis de la bunici la părinți și apoi la copii.'),
    e('Ce sărbătorim pe 1 Decembrie?', 'Ce sărbătorim pe întâi decembrie?', 'Ziua Națională', ['Crăciunul', 'Ziua Eroilor'], 'Pe întâi decembrie este Ziua Națională a României, în amintirea Marii Uniri.'),
    e('Care este o sărbătoare religioasă?', null, 'Crăciunul', ['Ziua Națională', 'zilele orașului'], 'Crăciunul este o sărbătoare a creștinilor, legată de credința lor.'),
    e('Lăcașul de cult al evreilor este:', null, 'sinagoga', ['moscheea', 'catedrala'], 'Evreii se roagă în sinagogă, musulmanii în moschee, iar creștinii în biserică sau catedrală.'),
    e('Un coleg are altă religie decât tine. Ce faci?', null, 'îi respect credința', ['râd de el', 'nu mă joc cu el'], 'Fiecare om are dreptul la credința lui. Îi respectăm pe toți colegii.'),
    e('Mausoleul de la Mărășești păstrează amintirea eroilor din:', null, 'Primul Război Mondial', ['vremea dacilor', 'Evul Mediu'], 'La Mărășești, în județul Vrancea, se odihnesc eroi din Primul Război Mondial.'),
  ];
}
