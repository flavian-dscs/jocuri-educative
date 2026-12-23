// Opțional Minihandbal, clasa a IV-a: fair-play: comportamentul în lecție, în afara ei și în întreceri; responsabilitățile
// în echipă; roluri de conducere și de subordonare (component al echipei, arbitru de linie, scorer); comunicarea
// civilizată; medierea conflictelor; acceptarea deciziilor arbitrilor; încurajarea coechipierilor și felicitarea
// adversarilor. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-fair-play', titlu: 'Fair-play: roluri, comunicare, împăcare', icon: '🤝', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-fair-play'] };
export const CAPITOLE = ['Pornim', 'Roluri în echipă', 'Comunicarea civilizată', 'Când apare un conflict', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['lec', '🏫', 'în lecție'], ['afara', '🚶', 'în afara lecției'], ['intr', '🏆', 'în întreceri']], 170, { m: 90 });
const ROLURI = [
  ob('cap', '🧢', 'căpitanul: conduce și încurajează', 160, 100, 70),
  ob('juc', '🤾', 'componentul echipei: își face treaba', 464, 100, 70),
  ob('lin', '🚩', 'arbitrul de linie: urmărește marginea', 160, 270, 70),
  ob('sc', '📝', 'scorerul: notează golurile', 464, 270, 70),
];
const VORBE = [
  et('d1', '✔ „Bravo, ce pasă!”', 160, 80, '#bbf7d0', 20), et('n1', '✖ vorbe urâte, porecle', 464, 80, '#fecaca', 20),
  et('d2', '✔ „Nu-i nimic, data viitoare!”', 160, 160, '#bbf7d0', 20), et('n2', '✖ certuri cu arbitrul', 464, 160, '#fecaca', 20),
  et('d3', '✔ „Felicitări, ați jucat bine!”', 160, 240, '#bbf7d0', 20), et('n3', '✖ gesturi urâte spre public', 464, 240, '#fecaca', 20),
  et('t', 'vorbim cu respect cu: coechipierii, adversarii, arbitrii, spectatorii', 312, 330, '#bfdbfe', 17),
];
const PASI_MEDIERE = [
  et('p1', '1. ne oprim și respirăm adânc', 312, 70, '#bfdbfe', 20),
  et('p2', '2. fiecare spune pe rând ce s-a întâmplat', 312, 140, '#bfdbfe', 20),
  et('p3', '3. ascultăm fără să întrerupem', 312, 210, '#bfdbfe', 20),
  et('p4', '4. găsim împreună o soluție', 312, 280, '#bfdbfe', 20),
  et('p5', '5. dacă nu reușim, anunțăm profesorul', 312, 350, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fair-play înseamnă joc cinstit: respecți regulile, colegii, adversarii și arbitrii. Ne purtăm frumos în lecție, în afara ei și în întreceri, chiar și când pierdem.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În lecție: ascultăm profesorul, așteptăm semnalul, folosim mingile cu grijă și le strângem la final. În afara lecției, în vestiar și pe hol, suntem la fel de politicoși. În întreceri, câștigăm corect sau pierdem cu demnitate.', s: { obiecte: cu(START, ['lec', 'afara', 'intr'], { lumina: true }) } },

  // Roluri în echipă
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-o echipă fiecare are o responsabilitate. Căpitanul conduce: încurajează, vorbește cu arbitrul politicos. Componentul echipei ascultă de căpitan și de profesor și își face bine treaba în teren. A conduce și a urma sunt la fel de importante.', s: { obiecte: cu(ROLURI, ['cap', 'juc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La ore poți primi și alte roluri. Arbitrul de linie urmărește marginea terenului și arată când mingea a ieșit. Scorerul notează golurile și ține socoteala scorului. Toate rolurile se fac atent și cinstit.', s: { obiecte: cu(ROLURI, ['lin', 'sc'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face scorerul?', var: ['notează golurile și scorul', 'aruncă la poartă', 'fluieră greșelile'], corect: 'notează golurile și scorul', bine: 'Corect! Fără scorer, am uita scorul.', rau: 'Scorerul notează golurile și ține socoteala scorului.' } },
  { c: 'B', q: { text: 'Ce face arbitrul de linie?', var: ['arată când mingea iese din teren', 'joacă în locul portarului', 'împarte apă'], corect: 'arată când mingea iese din teren', bine: 'Bravo! El urmărește marginea terenului.', rau: 'Arbitrul de linie urmărește marginea și arată când mingea a ieșit.' } },

  // Comunicarea civilizată
  { cap: 2, c: 'B', poza: 'arata', t: 'Comunicarea civilizată înseamnă să vorbim cu respect cu toată lumea: cu coechipierii, cu adversarii, cu arbitrii și cu spectatorii. Încurajăm, nu jignim. Nu folosim porecle și nu facem gesturi urâte.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Când un coleg greșește, îi spunem: „Nu-i nimic, data viitoare!”. Când un coleg reușește, îl lăudăm. La final dăm mâna cu adversarii și îi felicităm, oricare ar fi scorul. Iar decizia arbitrului o acceptăm fără ceartă.', s: { obiecte: cu(VORBE, ['d2', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău a ratat o aruncare. Ce îi spui?', var: ['„Nu-i nimic, data viitoare!”', '„Ești cel mai slab!”', 'nimic, mă întorc supărat'], corect: '„Nu-i nimic, data viitoare!”', bine: 'Corect! Încurajarea îl ajută să încerce din nou.', rau: 'Un coechipier bun îl încurajează pe colegul care a greșit.' } },
  { c: 'B', q: { text: 'Meciul s-a terminat și ați pierdut. Ce faci?', var: ['dau mâna cu adversarii și îi felicit', 'plec fără să salut', 'mă cert cu arbitrul'], corect: 'dau mâna cu adversarii și îi felicit', bine: 'Bravo! Asta e fair-play.', rau: 'La final, oricare ar fi scorul, dăm mâna cu adversarii și îi felicităm.' } },

  // Când apare un conflict
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori apare o ceartă: cine a atins mingea ultimul, cine a greșit. Medierea înseamnă să rezolvăm cearta liniștit. Ne oprim și respirăm adânc, fiecare spune pe rând ce s-a întâmplat, ascultăm fără să întrerupem și găsim împreună o soluție.', s: { obiecte: PASI_MEDIERE } },
  { c: 'B', poza: 'arata', t: 'Poți fi și tu mediator: când doi colegi se ceartă, îi ajuți să vorbească pe rând, fără să ții cu unul dintre ei. Dacă nu reușiți să vă împăcați, anunțați profesorul. Nu ne împingem și nu ne strigăm niciodată.', s: { obiecte: cu(PASI_MEDIERE, ['p4', 'p5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci întâi ne calmăm, apoi vorbim pe rând și ne ascultăm!' },
  { c: 'B', q: { text: 'Doi colegi se ceartă. Care e primul pas?', var: ['ne oprim și ne calmăm', 'strigăm mai tare', 'alegem cine are dreptate fără să ascultăm'], corect: 'ne oprim și ne calmăm', bine: 'Corect! Calmul vine primul.', rau: 'Primul pas e să ne oprim și să respirăm adânc, ca să ne calmăm.' } },
  { c: 'B', q: { text: 'Ce faci dacă cearta nu se rezolvă?', var: ['anunț profesorul', 'îl împing pe coleg', 'plec de la oră'], corect: 'anunț profesorul', bine: 'Bravo! Profesorul ne ajută.', rau: 'Dacă nu ne putem împăca singuri, anunțăm profesorul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile fair-play-ului.', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Mă port frumos în lecție, în vestiar și în întreceri', 'Îmi fac treaba în rolul primit: jucător, căpitan, scorer, arbitru de linie', 'Vorbesc cu respect cu toată lumea', 'Accept decizia arbitrului', 'Încurajez colegii și felicit adversarii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fair-play înseamnă joc cinstit: respect pentru reguli, colegi, adversari și arbitri. Scorerul notează golurile, arbitrul de linie urmărește marginea. La o ceartă ne calmăm, vorbim pe rând, ne ascultăm și, dacă e nevoie, anunțăm profesorul.' });
  return [
    e('Jocul cinstit, cu respect pentru toți, se numește...', null, 'fair-play', ['dribling', 'fentă']),
    e('Cel care notează golurile și scorul este...', null, 'scorerul', ['portarul', 'pivotul']),
    e('🚩 Arbitrul de linie urmărește...', 'Ce urmărește arbitrul de linie?', 'marginea terenului', ['tabela de afișaj', 'vestiarul']),
    e('La final, adversarii îi...', null, 'felicităm', ['ignorăm', 'certăm']),
    e('Primul pas când apare o ceartă este să ne...', null, 'calmăm', ['împingem', 'strigăm']),
    e('Decizia arbitrului o...', null, 'acceptăm', ['contestăm țipând', 'ignorăm']),
  ];
}
