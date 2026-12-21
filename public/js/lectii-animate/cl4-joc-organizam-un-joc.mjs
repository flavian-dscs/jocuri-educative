// Joc și mișcare, clasa a IV-a: organizăm singuri un joc – pașii organizării și împărțirea responsabilităților;
// delimitarea terenului (jaloane, cretă, departe de ziduri și de stradă) și amplasarea materialelor; terenul de la
// Uliul și porumbeii; echipe egale și amestecate (numărare, bilețele colorate), tragerea la sorți (banul, bețișorul
// scurt, Piatră, foarfecă, hârtie); regulile adaptate și revanșa; Păsărelele intră-n cuib, în varianta clasei, fără
// eliminare (cuiburile se împart); strângerea materialelor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-organizam-un-joc', titlu: 'Organizăm singuri un joc: terenul, materialele, echipele, tragerea la sorți', icon: '📋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-organizam-un-joc'] };
export const CAPITOLE = ['Pornim', 'Terenul și materialele', 'Echipele și sorții', 'Păsărelele intră-n cuib', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['tr', '📐', 'terenul'], ['mat', '⚽', 'materialele'], ['ech', '🧑‍🤝‍🧑', 'echipele'], ['so', '🪙', 'tragerea la sorți']], 170, { m: 80 });
const PASII = coloanaCuv([['p1', '1. Alegem jocul'], ['p2', '2. Pregătim terenul'], ['p3', '3. Așezăm materialele'], ['p4', '4. Formăm echipele'], ['p5', '5. Tragem la sorți, explicăm regulile']], 70, { m: 23, bg: '#bbf7d0' }, 58);
const TEREN = [
  ...[[110, 90], [514, 90], [110, 290], [514, 290], [312, 90], [312, 290]].map(([x, y], i) => ({ k: `j${i}`, e: '🔺', m: 40, x, y })),
  et('t', 'terenul, marcat cu jaloane', 312, 190, '#fde68a', 22),
  ob('zid', '🧱', 'zidul: la distanță', 590, 190, 40),
];
const MATERIALE = [
  ob('cos', '🧺', 'mingile în coș', 110, 300, 60),
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '⭕', m: 50, x: 250 + i * 110, y: 170 })),
  et('t', 'ce nu folosim: la margine', 312, 60, '#bbf7d0', 22),
];
const ULIUL = [
  et('c1', 'CASA', 70, 190, '#bbf7d0', 22), et('c2', 'CASA', 554, 190, '#bbf7d0', 22),
  { k: 'l1', w: '┃', c: '#f59e0b', m: 220, x: 130, y: 190 }, { k: 'l2', w: '┃', c: '#f59e0b', m: 220, x: 494, y: 190 },
  ob('uliu', '🦅', 'uliul', 312, 190, 70),
  ...[0, 1, 2].map((i) => ({ k: `p${i}`, e: '🕊️', m: 36, x: 70, y: 100 + i * 90 })),
];
const SORTI = rand([['ban', '🪙', 'banul'], ['bet', '🥢', 'bețișorul scurt'], ['pfh', '✊', 'Piatră, foarfecă, hârtie']], 170, { m: 80 });
const CUIB = [
  ...[[150, 120], [312, 100], [474, 120], [200, 270], [424, 270]].map(([x, y], i) => ({ k: `c${i}`, e: '⭕', m: 70, x, y })),
  ...[[100, 200], [260, 190], [380, 200], [540, 220], [312, 320]].map(([x, y], i) => ({ k: `p${i}`, e: '🐦', m: 36, x, y })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Până acum, profesorul a pregătit jocurile. Azi învățăm să organizăm singuri un joc: terenul, materialele, echipele și tragerea la sorți.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Un joc bine organizat are cinci pași: alegem jocul, pregătim terenul, așezăm materialele, formăm echipele, apoi tragem la sorți cine începe și explicăm regulile tuturor.', s: { obiecte: PASII } },
  { c: 'C', poza: 'gandeste', t: 'Și cine face toate acestea? E multă treabă!' },
  { c: 'B', poza: 'arata', t: 'O împărțim! Fiecare organizator are o responsabilitate: unul pregătește terenul, altul aduce materialele, altul numără echipele. Organizatorii se schimbă de la o oră la alta.' },

  // Terenul și materialele
  { cap: 1, c: 'B', poza: 'arata', t: 'Delimităm terenul cu jaloane, cu creta pe asfalt sau folosim liniile deja trasate. Terenul trebuie să fie departe de ziduri, bănci, stâlpi și de stradă.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Materialele le așezăm înainte de start: mingile în coș, cercurile pe jos, la locul lor. Ce nu folosim punem la marginea terenului, nu în calea celor care aleargă.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Unde punem materialele pe care nu le folosim?', var: ['la marginea terenului', 'în mijlocul terenului', 'pe linia de start'], corect: 'la marginea terenului', bine: 'Corect! Așa nimeni nu se împiedică de ele.', rau: 'În teren sau pe linia de start, colegii se pot împiedica. Le punem la margine.' } },
  { c: 'B', poza: 'arata', t: 'Un exemplu de teren: la Uliul și porumbeii, avem o casă la fiecare capăt, marcată cu o linie, iar uliul stă la mijloc. Porumbeii trec dintr-o casă în cealaltă, iar uliul încearcă să-i atingă.', s: { obiecte: ULIUL } },
  { c: 'B', q: { text: 'La Uliul și porumbeii, unde stă uliul la început?', var: ['la mijlocul terenului', 'într-o casă', 'în afara terenului'], corect: 'la mijlocul terenului', bine: 'Corect! Casele sunt la capete, uliul la mijloc.', rau: 'Casele porumbeilor sunt la capete. Uliul stă la mijloc, între ele.' } },

  // Echipele și sorții
  { cap: 2, c: 'B', poza: 'arata', t: 'Echipele le formăm egale ca număr și amestecate. Ne putem număra unu, doi, sau putem trage bilețele colorate dintr-un săculeț: cine are albastru e la Albaștri, cine are roșu, la Roșii.', s: { obiecte: [ob('sac', '👝', 'bilețele colorate', 312, 150, 100), et('a', 'albastru', 200, 280, '#bfdbfe', 22), et('r', 'roșu', 424, 280, '#fecaca', 22)] } },
  { c: 'B', poza: 'arata', t: 'Cine începe? Hotărâm prin tragere la sorți: dăm cu banul, tragem bețișorul scurt sau jucăm Piatră, foarfecă, hârtie. Rezultatul îl acceptă toată lumea, fără supărare.', s: { obiecte: SORTI } },
  { c: 'B', q: { text: 'De ce tragem la sorți cine începe?', var: ['ca alegerea să fie cinstită', 'ca să înceapă cel mai mare', 'ca să întârziem jocul'], corect: 'ca alegerea să fie cinstită', bine: 'Corect! Norocul alege, nu cel care strigă mai tare.', rau: 'Tragerea la sorți dă tuturor aceeași șansă. Așa alegerea e cinstită.' } },
  { c: 'B', poza: 'arata', t: 'Dacă suntem puțini sau terenul e mic, adaptăm regulile: un teren mai mic, mai puține mingi, mai puțin timp. Iar echipa care a pierdut poate cere revanșa, adică încă un joc.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce înseamnă revanșa?', var: ['încă un joc, cerut de echipa care a pierdut', 'o pedeapsă pentru cei care au pierdut', 'plecarea din joc'], corect: 'încă un joc, cerut de echipa care a pierdut', bine: 'Corect! Revanșa e o nouă șansă, iar câștigătorii o acordă cu plăcere.', rau: 'Revanșa nu e o pedeapsă. Este încă un joc, cerut de echipa care a pierdut.' } },

  // Păsărelele intră-n cuib
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum organizăm un joc: Păsărelele intră-n cuib, în varianta clasei. Pe jos punem cercuri: acestea sunt cuiburile. Păsărelele zboară printre ele, cu brațele întinse ca niște aripi.', s: { obiecte: CUIB } },
  { c: 'B', poza: 'arata', t: 'La semnalul În cuib!, fiecare păsărică intră într-un cerc. Apoi organizatorul ia un cerc. Nimeni nu iese din joc: păsărelele își împart cuiburile, câte două sau trei într-un cerc.', s: { obiecte: cu(CUIB, ['c0', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La final, toată clasa încape în câteva cuiburi, ca o familie mare de păsări!' },
  { c: 'B', q: { text: 'Cuiburile sunt tot mai puține. Ce facem?', var: ['împărțim cuiburile', 'împingem colegii afară', 'ieșim din joc'], corect: 'împărțim cuiburile', bine: 'Corect! Facem loc unii altora, fără să împingem.', rau: 'În varianta noastră nimeni nu e scos. Ne facem loc și împărțim cuiburile.' } },
  { c: 'B', poza: 'bucuros', t: 'După joc, organizatorii strâng materialele și le duc la locul lor. Un joc bine organizat se termină cu sala în ordine.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum organizăm singuri un joc.', s: { obiecte: [], card: { titlu: '⭐ Organizăm un joc', randuri: ['Terenul: marcat, departe de ziduri și de stradă', 'Materialele: la locul lor; restul, la margine', 'Echipe egale și amestecate', 'Tragem la sorți și acceptăm rezultatul', 'Adaptăm regulile; acordăm revanșa; strângem materialele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Terenul îl marcăm departe de ziduri și de stradă, iar materialele nefolosite le punem la margine. Echipele sunt egale și amestecate. Cine începe hotărâm prin tragere la sorți. Echipa care a pierdut poate cere revanșa.' });
  return [
    e('Terenul de joc îl delimităm cu...', null, 'jaloane sau cretă', ['ghiozdane', 'colegi care stau pe loc']),
    e('Terenul trebuie să fie departe de...', null, 'ziduri și stradă', ['coșul cu mingi', 'colegi']),
    e('🪙 Dăm cu banul ca să hotărâm...', 'Ce hotărâm dând cu banul?', 'cine începe jocul', ['cine e cel mai bun', 'cine pleacă acasă']),
    e('Echipele corecte sunt...', null, 'egale și amestecate', ['doar cu prieteni', 'cu cei rapizi împreună']),
    e('Revanșa este...', null, 'încă un joc', ['o pedeapsă', 'o ceartă']),
    e('După joc, organizatorii...', null, 'strâng materialele', ['pleacă primii', 'lasă totul pe jos']),
  ];
}
