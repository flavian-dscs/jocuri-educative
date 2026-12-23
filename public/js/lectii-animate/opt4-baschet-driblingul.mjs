// Opțional „Educație prin minibaschet”, clasa a IV-a: driblingul pe loc și în deplasare (înălțimea și tempoul, viteza
// maximă, mâna îndemânatică și neîndemânatică), schimbarea de direcție cu trecerea mingii prin față și printre picioare;
// proba: dribling printre jaloane pe 20 m. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-driblingul', titlu: 'Driblingul cu schimbare de direcție: prin față și printre picioare', icon: '🏀', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-driblingul-schimbare-directie'] };
export const CAPITOLE = ['Pornim', 'Driblingul', 'Înalt, jos, repede', 'Schimbăm direcția', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = [
  { k: 'cop', e: '⛹️', x: 312, y: 150, m: 110 },
  et('d', 'driblingul = mingea bate podeaua, împinsă de o mână', 312, 300, '#bfdbfe', 20),
];
const TEHNICA = [
  et('t1', '🖐️ împingem mingea cu degetele, nu o lovim cu palma', 312, 60, '#bbf7d0', 20),
  et('t2', '🔁 încheietura se îndoaie ușor, ca un arc', 312, 125, '#fde68a', 20),
  et('t3', '👀 privirea sus: vedem colegii și coșul', 312, 190, '#bfdbfe', 20),
  et('t4', '🛡️ corpul și brațul liber protejează mingea', 312, 255, '#fecaca', 20),
];
const INALTIMI = rand([['inalt', '⬆️', 'înalt, pe la brâu: alergăm repede'], ['jos', '⬇️', 'jos, sub genunchi: protejăm mingea']], 170, { m: 80 });
const PRIN_FATA = [
  { k: 'cop', e: '⛹️', x: 312, y: 150, m: 90 },
  { k: 'sag', w: '🏀 dreapta ➜ stânga, jos, prin fața corpului', c: '#ffffff', m: 20, x: 312, y: 280 },
];
const PRINTRE = [
  { k: 'cop', e: '⛹️', x: 312, y: 150, m: 90 },
  { k: 'sag', w: '🏀 un picior în față, mingea trece printre picioare', c: '#ffffff', m: 20, x: 312, y: 280 },
];
const PROBA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔶', x: 110 + i * 100, y: i % 2 ? 230 : 170, m: 36 })),
  { k: 'start', w: 'START', box: true, bg: '#bbf7d0', m: 18, x: 50, y: 330 },
  { k: 'm20', w: '20 m', box: true, bg: '#fde68a', m: 18, x: 312, y: 330 },
  { k: 'cop', e: '⛹️', x: 50, y: 200, m: 50 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cu mingea în mâini nu avem voie să alergăm. Ca să ne deplasăm cu ea, o driblăm: o împingem de podea cu o mână, iar ea se întoarce în palmă. Azi învățăm și cum schimbăm direcția în dribling.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Cum ne deplasăm cu mingea la baschet?', var: ['o driblăm cu o mână', 'alergăm cu ea în brațe', 'o lovim cu piciorul'], corect: 'o driblăm cu o mână', bine: 'Corect! Cu mingea în mâini nu alergăm, o driblăm.', rau: 'Cu mingea ținută în mâini nu putem alerga. Ne deplasăm driblând-o cu o mână.' } },

  // Driblingul
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu lovim mingea cu palma. O împingem cu degetele răsfirate, iar încheietura se îndoaie ușor, ca un arc. Mingea pleacă în jos și revine în mână.', s: { obiecte: cu(TEHNICA, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privirea stă sus, nu la minge: așa vedem colegii, adversarii și coșul. Genunchii sunt îndoiți, iar brațul liber și corpul stau între minge și adversar, ca un scut.', s: { obiecte: cu(TEHNICA, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce împingem mingea la dribling?', var: ['cu degetele răsfirate', 'cu palma, tare, ca o palmă', 'cu pumnul'], corect: 'cu degetele răsfirate', bine: 'Bravo! Degetele simt mingea și o controlează.', rau: 'Lovitura cu palma face mingea să sară necontrolat. O împingem cu degetele.' } },
  { c: 'B', q: { text: 'Unde ne uităm când driblăm?', var: ['sus, la joc', 'la minge, tot timpul'], corect: 'sus, la joc', bine: 'Corect! Mingea o simțim, jocul îl privim.', rau: 'Dacă privim mingea, nu vedem colegii și coșul. Privim sus, la joc.' } },

  // Înalt, jos, repede
  { cap: 2, c: 'B', poza: 'arata', t: 'Driblingul înalt, pe la brâu, e pentru alergare, când nimeni nu e aproape. Driblingul jos, sub genunchi, protejează mingea când un adversar e lângă noi.', s: { obiecte: INALTIMI } },
  { c: 'B', poza: 'arata', t: 'Schimbăm și tempoul: driblăm când încet, când repede, până la viteză maximă. Exersăm cu mâna îndemânatică, dar și cu cea neîndemânatică, ca să putem merge în ambele părți.' },
  { c: 'B', q: { text: 'Un adversar e chiar lângă tine. Cum driblezi?', var: ['jos, protejând mingea', 'înalt, pe lângă el'], corect: 'jos, protejând mingea', bine: 'Corect! Mingea jos e greu de luat.', rau: 'O minge driblată sus, lângă adversar, e ușor de furat. Driblăm jos și o protejăm.' } },
  { c: 'B', poza: 'arata', t: 'Atenție la o regulă: după ce prindem mingea cu ambele mâini, nu mai avem voie să începem un nou dribling. Și nu driblăm cu ambele mâini deodată. Altfel facem dublu dribling.' },
  { c: 'B', q: { text: 'Ai driblat, ai prins mingea în mâini. Poți dribla din nou?', var: ['nu, ar fi dublu dribling', 'da, de câte ori vreau'], corect: 'nu, ar fi dublu dribling', bine: 'Corect! Acum pasăm sau aruncăm la coș.', rau: 'După ce am prins mingea, nu mai pornim alt dribling. Ar fi dublu dribling.' } },

  // Schimbăm direcția
  { cap: 3, c: 'B', poza: 'arata', t: 'Schimbarea de direcție prin față: driblăm cu dreapta, iar când adversarul vine, trecem mingea jos, prin fața corpului, în mâna stângă. Apoi pășim cu dreptul peste și plecăm spre stânga.', s: { obiecte: PRIN_FATA } },
  { c: 'B', poza: 'arata', t: 'Schimbarea printre picioare: punem un picior în față, iar mingea trece, cu o singură bătaie, printre picioare, în cealaltă mână. Picioarele ne protejează mingea, așa că o folosim când adversarul e aproape.', s: { obiecte: PRINTRE } },
  { c: 'C', poza: 'gandeste', t: 'Prin față e mai repede, printre picioare e mai protejat!' },
  { c: 'B', q: { text: 'Pe unde trece mingea la schimbarea prin față?', var: ['jos, prin fața corpului', 'sus, peste cap', 'pe la spate'], corect: 'jos, prin fața corpului', bine: 'Bravo! Jos și repede, ca adversarul să nu o prindă.', rau: 'La schimbarea prin față, mingea trece jos, prin fața corpului, dintr-o mână în alta.' } },
  { c: 'B', poza: 'arata', t: 'Proba: dribling printre jaloane pe 20 de metri. Ocolim fiecare jalon, schimbăm mâna la fiecare schimbare de direcție și ne uităm înainte. Contează și viteza, și controlul mingii.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'La proba printre jaloane, cu ce mână driblăm când ocolim un jalon pe stânga lui?', var: ['cu mâna dinspre exterior, departe de jalon', 'cu mâna cea mai apropiată de jalon'], corect: 'cu mâna dinspre exterior, departe de jalon', bine: 'Corect! Corpul rămâne între minge și jalon, ca între minge și adversar.', rau: 'Mingea e mai protejată de partea departe de jalon, adică cu mâna din exterior.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum driblăm și cum schimbăm direcția.', s: { obiecte: [], card: { titlu: '⭐ Driblingul', randuri: ['Împingem mingea cu degetele, privim sus', 'Înalt când alergăm, jos când suntem marcați', 'Exersăm cu ambele mâini', 'Prin față: mingea trece jos, dintr-o mână în alta', 'Printre picioare: un picior în față, o singură bătaie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Driblăm împingând mingea cu degetele și privind sus. Driblăm înalt când alergăm și jos când suntem marcați. La schimbarea de direcție mingea trece jos, prin față sau printre picioare, în cealaltă mână.' });
  return [
    e('La dribling, mingea o împingem cu...', null, 'degetele', ['pumnul', 'cotul']),
    e('Când un adversar e aproape, driblăm...', null, 'jos', ['foarte sus', 'cu ochii închiși']),
    e('Driblingul cu ambele mâini deodată este...', null, 'dublu dribling', ['voie oricând', 'pasă']),
    e('La schimbarea printre picioare, mingea face...', null, 'o singură bătaie', ['zece bătăi', 'o săritură peste cap']),
    e('Proba de dribling printre jaloane are...', null, '20 de metri', ['2 metri', '200 de metri']),
    e('🏀 Când driblăm, privirea stă...', 'Unde stă privirea când driblăm?', 'sus, la joc', ['la minge', 'la pantofi']),
  ];
}
