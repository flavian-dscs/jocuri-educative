// Științe ale naturii, clasa a III-a (varianta Completă): Stările de agregare – forma și volumul ca indicii; solidul
// (formă și volum proprii, solide care se deformează când le apăsăm), lichidul (ia forma vasului, păstrează volumul,
// suprafața liberă orizontală), gazul (umple tot vasul, se poate comprima: seringa fără ac; aerul ocupă loc: șervețelul
// uscat din paharul răsturnat); cheia de identificare a detectivului; pulberile (zahărul, făina, nisipul) sunt solide;
// capcanele (lichidele care curg încet, aburul vizibil e făcut din picături, paharul gol e plin cu aer, același material
// în stări diferite); aplicăm: sortarea în bucătărie. Trecerile dintre stări pe larg sunt în cl3-transformari-materie.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-stari-de-agregare-complet', baza: 'cl3-stari-de-agregare', titlu: 'Solid, lichid, gaz: stările de agregare', icon: '🧊', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-stari-de-agregare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const STARI = [et('s1', 'SOLID', 120, 70, '#bfdbfe', 28), et('s2', 'LICHID', 312, 70, '#bbf7d0', 28), et('s3', 'GAZ', 504, 70, '#e9d5ff', 28), ob('s1e', '🧊', '', 120, 190, 80), ob('s2e', '💧', '', 312, 190, 80), ob('s3e', '💨', '', 504, 190, 80)];
const INDICII = [et('f', 'FORMA: cum arată corpul', 312, 120, '#fde68a', 26), et('v', 'VOLUMUL: cât loc ocupă', 312, 220, '#bbf7d0', 26), et('in', 'Își păstrează forma? Își păstrează volumul?', 312, 320, '#f8fafc', 20)];
const SOLIDE = [...rand([['a1', '🔑', 'cheia'], ['a2', '🪨', 'piatra'], ['a3', '📏', 'rigla']], 130, { m: 80 }), et('def', 'SOLID: formă proprie, volum propriu', 312, 300, '#bfdbfe', 24)];
const DEFORMABILE = [ob('d1', '🧽', 'buretele', 200, 130, 90), ob('d2', '🟢', 'plastilina', 424, 130, 80), et('def', 'Le schimbăm forma doar dacă le apăsăm.', 312, 300, '#bfdbfe', 22)];
const LICHIDE = [...rand([['b1', '🥛', 'laptele'], ['b2', '🫗', 'apa'], ['b3', '🫒', 'uleiul']], 130, { m: 80 }), et('def', 'LICHID: ia forma vasului, volum propriu', 312, 300, '#bbf7d0', 24)];
const ORIZONTAL = [ob('o1', '🥛', 'paharul drept', 180, 130, 100), ob('o2', '🥛', 'paharul înclinat', 444, 130, 100), et('def', 'Suprafața liberă a lichidului stă orizontală.', 312, 300, '#bbf7d0', 22), { k: 'linie', w: '━━━━━━━━━━━━━━━━━━', x: 312, y: 240, m: 22, c: '#2563eb' }];
const GAZE = [...rand([['g1', '🎈', 'aerul din balon'], ['g2', '♨️', 'vaporii de apă'], ['g3', '🫧', 'bulele din apa minerală']], 130, { m: 80 }), et('def', 'GAZ: nici formă, nici volum propriu', 312, 300, '#e9d5ff', 24)];
const SERINGI = [
  ob('sa', '💉', '', 170, 100, 80), et('sat', 'cu aer: pistonul intră', 170, 210, '#e9d5ff', 20),
  ob('sb', '💉', '', 454, 100, 80), et('sbt', 'cu apă: aproape nu se mișcă', 454, 210, '#bbf7d0', 20),
  et('sv', 'seringă fără ac, cu vârful astupat', 312, 310, '#f8fafc', 20),
];
const SERVETEL = [ob('p', '🥛', 'paharul răsturnat', 200, 120, 100), ob('sv1', '🧻', 'șervețelul, lipit pe fund', 424, 120, 80), { k: 'apa', w: '〰️〰️〰️ apă 〰️〰️〰️', x: 312, y: 260, m: 30, c: '#2563eb' }];
const CHEIE = [
  et('c1', '1. Își păstrează forma? → SOLID', 312, 90, '#bfdbfe', 22),
  et('c2', '2. Ia forma vasului, dar ocupă doar o parte? → LICHID', 312, 190, '#bbf7d0', 19),
  et('c3', '3. Umple tot vasul închis? → GAZ', 312, 290, '#e9d5ff', 22),
];
const TREI = rand([['t1', '🧃', 'sucul'], ['t2', '🪙', 'moneda'], ['t3', '⚽', 'aerul din minge']], 150, { m: 90 });
const ZAHAR = [ob('z1', '🍚', 'zahărul în bol', 170, 130, 90), ob('z2', '🔍', 'cu lupa: grăunțe solide', 454, 130, 90), et('z3', 'grămada face un vârf, nu e orizontală', 312, 300, '#fde68a', 20)];
const BUCATARIE = [
  et('h1', 'SOLIDE', 120, 50, '#bfdbfe', 24), et('h2', 'LICHIDE', 312, 50, '#bbf7d0', 24), et('h3', 'GAZE', 504, 50, '#e9d5ff', 24),
  et('k1', '🧂 sarea', 120, 130, '#f8fafc'), et('k2', '🧈 untul rece', 120, 200, '#f8fafc'), et('k3', '🍚 orezul', 120, 270, '#f8fafc'),
  et('k4', '🫒 uleiul', 312, 130, '#f8fafc'), et('k5', '🥛 laptele', 312, 200, '#f8fafc'), et('k6', '🍯 mierea', 312, 270, '#f8fafc'),
  et('k7', '🫧 bulele din sifon', 504, 130, '#f8fafc', 20), et('k8', 'vaporii din oală', 504, 200, '#f8fafc', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Tot ce ne înconjoară se află într-una din trei stări: solidă, lichidă sau gazoasă. Acestea se numesc stări de agregare. Azi devenim detectivi și învățăm să recunoaștem starea oricărui material.', s: { obiecte: STARI } },
  { c: 'C', poza: 'gandeste', t: 'Știu deja: gheața e solidă, apa e lichidă, iar aerul e gaz. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Sunt și materiale care ne păcălesc! Zahărul se poate turna, dar e solid. Mierea curge greu, dar e lichidă. Ca să nu greșim, folosim două indicii: forma și volumul.' },
  { c: 'B', poza: 'arata', t: 'Forma înseamnă cum arată un corp, conturul lui. Volumul înseamnă cât loc ocupă. Un detectiv se întreabă mereu: își păstrează forma? Își păstrează volumul?', s: { obiecte: INDICII } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Starea solidă. O cheie, o piatră, o riglă au formă proprie și volum propriu. Le muți dintr-o cutie în alta, iar ele rămân la fel.', s: { obiecte: SOLIDE } },
  { c: 'B', poza: 'arata', t: 'Unele solide își schimbă forma când le apăsăm, ca buretele sau plastilina. Dar nu curg singure și nu se întind pe fundul vasului. Dacă nu le atinge nimeni, își păstrează forma.', s: { obiecte: DEFORMABILE } },
  { c: 'B', poza: 'arata', t: 'Starea lichidă. Apa, laptele și uleiul curg și iau forma vasului în care le turnăm. Volumul însă rămâne același: un pahar de lapte rămâne un pahar de lapte, oricum l-ai turna.', s: { obiecte: LICHIDE } },
  { c: 'B', poza: 'arata', t: 'Încă un semn al lichidelor: suprafața lor de sus stă orizontală, dreaptă ca o masă. Chiar dacă înclini paharul, apa din el rămâne orizontală. Ea se numește suprafața liberă a lichidului.', s: { obiecte: ORIZONTAL } },
  { c: 'B', q: { text: 'Turnăm apa dintr-un pahar înalt într-o farfurie. Ce rămâne la fel?', var: ['volumul', 'forma', 'înălțimea apei'], corect: 'volumul', bine: 'Corect! Apa ia forma farfuriei și stă mai jos, dar cantitatea ei, adică volumul, e aceeași.', rau: 'Forma și înălțimea se schimbă, pentru că apa ia forma farfuriei. Volumul rămâne același.' } },
  { c: 'B', poza: 'arata', t: 'Starea gazoasă. Aerul, vaporii de apă și bulele din apa minerală sunt gaze. Un gaz nu are nici formă proprie, nici volum propriu: se întinde și umple tot vasul în care îl închidem.', s: { obiecte: GAZE } },
  { c: 'B', poza: 'arata', t: 'Gazele se pot strânge într-un loc mai mic: spunem că se pot comprima. Luăm o seringă fără ac și astupăm vârful cu degetul. Plină cu aer, pistonul intră o bucată. Plină cu apă, aproape că nu se mișcă.', s: { obiecte: SERINGI } },
  { c: 'B', q: { text: 'Ce putem strânge ușor într-o seringă astupată?', var: ['aerul', 'apa', 'uleiul'], corect: 'aerul', bine: 'Bravo! Gazele se pot comprima. Lichidele, ca apa și uleiul, aproape deloc.', rau: 'Apa și uleiul sunt lichide și aproape nu se pot strânge. Aerul este un gaz și se comprimă ușor.' }, s: { obiecte: SERINGI } },
  { c: 'B', poza: 'arata', t: 'Aerul nu se vede, dar ocupă loc. Lipește un șervețel pe fundul unui pahar. Întoarce paharul cu gura în jos și apasă-l drept într-un castron cu apă. Când îl scoți, șervețelul e uscat!', s: { obiecte: SERVETEL } },
  { c: 'B', q: { text: 'De ce rămâne uscat șervețelul?', var: ['aerul ocupă paharul', 'apa e prea rece', 'șervețelul e tare'], corect: 'aerul ocupă paharul', bine: 'Bravo! Paharul era plin cu aer. Aerul ocupă loc, așa că apa nu a putut urca până la șervețel.', rau: 'Paharul nu era gol, ci plin cu aer. Aerul ocupă loc și nu a lăsat apa să urce până la șervețel.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, cu întrebările detectivului. Dacă își păstrează forma, e solid. Dacă ia forma vasului, dar ocupă doar o parte din el, e lichid. Dacă umple tot vasul închis, e gaz.', s: { obiecte: CHEIE } },
  { c: 'B', poza: 'arata', t: 'Încearcă pe trei corpuri: sucul, o monedă și aerul din minge.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Moneda își păstrează forma, deci e solidă. Sucul ia forma paharului, deci e lichid. Aerul umple toată mingea, deci e gaz.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum unul mai greu: zahărul. Îl torni din pungă într-un bol și pare că ia forma bolului. Ce zici, în ce stare este?', s: { obiecte: ZAHAR.filter((o) => o.k === 'z1') } },
  { c: 'C', poza: 'gandeste', t: 'Dacă se toarnă și ia forma bolului, atunci zahărul e lichid?' },
  { c: 'B', poza: 'arata', t: 'Aici e trucul! Privește cu lupa: fiecare grăunte de zahăr este un mic solid, cu forma lui. Grămada se poate turna, dar grăunțele nu curg. Și grămada face un vârf, ca un deal, nu o suprafață orizontală.', s: { obiecte: ZAHAR } },
  { c: 'B', q: { text: 'În ce stare este făina?', var: ['solidă', 'lichidă', 'gazoasă'], corect: 'solidă', bine: 'Corect! Făina e făcută din grăunțe foarte mici, solide, ca zahărul și nisipul.', rau: 'Făina se poate turna, dar e făcută din grăunțe mici, solide. Și face grămadă, nu o suprafață orizontală.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lichidele care curg încet. Mierea, siropul și uleiul curg greu, dar tot iau forma vasului. Lasă-le puțin și vei vedea că suprafața lor devine orizontală. Sunt lichide.', s: { obiecte: rand([['l1', '🍯', 'mierea'], ['l2', '🫒', 'uleiul']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: aburul de deasupra ceaiului fierbinte. Vaporii de apă sunt un gaz și nu se văd. Norișorul alb pe care îl vezi e făcut din picături foarte mici de apă, formate când vaporii se răcesc. Nu pune mâna în abur: arde!', s: { obiecte: [ob('ce', '🍵', 'ceaiul fierbinte', 312, 170, 110), et('ab', 'norișorul alb: picături mici', 312, 60, '#f8fafc', 20)] } },
  { c: 'B', q: { text: 'Norișorul alb de deasupra ceaiului fierbinte este format din...', var: ['picături mici de apă', 'vapori invizibili', 'fum'], corect: 'picături mici de apă', bine: 'Corect! Vaporii nu se văd. Ce vedem sunt picăturile mici în care s-au transformat vaporii răciți.', rau: 'Vaporii de apă sunt invizibili. Norișorul alb se vede pentru că e făcut din picături mici de apă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un pahar gol nu e chiar gol, e plin cu aer. La fel, o minge umflată are un înveliș solid, iar înăuntru, un gaz. Un singur obiect poate avea părți în stări diferite.', s: { obiecte: [ob('mi', '⚽', '', 312, 130, 120), et('mi1', 'învelișul: solid', 170, 290, '#bfdbfe'), et('mi2', 'aerul dinăuntru: gaz', 454, 290, '#e9d5ff')] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: același material poate fi în stări diferite. Untul și ciocolata sunt solide în frigider, dar se topesc la căldură. Apa poate fi gheață, apă lichidă sau vapori.', s: { obiecte: rand([['u1', '🧈', 'untul'], ['u2', '🍫', 'ciocolata'], ['u3', '🧊', 'gheața']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ciocolata uitată la soare s-a înmuiat și curge. Ce s-a întâmplat?', var: ['s-a topit', 's-a evaporat', 'a înghețat'], corect: 's-a topit', bine: 'Corect! Căldura a făcut-o să treacă din starea solidă în starea lichidă. Aceasta este topirea.', rau: 'Ciocolata a trecut din starea solidă în starea lichidă, din cauza căldurii. Asta înseamnă că s-a topit.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem pe detectivii în bucătărie. Sortăm sarea, untul rece, orezul, uleiul, laptele, mierea, bulele din sifon și vaporii din oala cu supă. Atenție: la aragaz și la oala fierbinte umblă doar un adult!', s: { obiecte: BUCATARIE.filter((o) => o.k.startsWith('h')) } },
  { c: 'B', poza: 'arata', t: 'Iată tabelul. Sarea și orezul sunt grăunțe solide. Mierea e un lichid care curge încet. Bulele din sifon sunt un gaz, care iese din apă când deschidem sticla.', s: { obiecte: BUCATARIE } },
  { c: 'B', q: { text: 'Untul a stat o oră pe masă și s-a înmuiat. Dar nu curge. În ce coloană rămâne?', var: ['solide', 'lichide', 'gaze'], corect: 'solide', bine: 'Bravo! Untul moale își schimbă forma doar când îl întinzi cu cuțitul. Singur nu curge, deci e tot solid.', rau: 'Untul înmuiat nu curge singur și nu ia forma vasului. Este tot solid, doar mai moale.' }, s: { obiecte: cu(BUCATARIE, 'k2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Nu mă uit doar dacă ceva curge. Mă uit la formă și la volum.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem stările de agregare.', s: { obiecte: [], card: { titlu: '⭐ Stările de agregare', randuri: ['Solid: formă proprie și volum propriu.', 'Lichid: ia forma vasului, păstrează volumul, suprafața liberă e orizontală.', 'Gaz: nici formă, nici volum propriu. Umple tot vasul și se poate comprima.', 'Zahărul, făina și nisipul sunt solide, din grăunțe mici.', 'Același material poate fi în stări diferite: gheață, apă, vapori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Solidul își păstrează forma. Lichidul ia forma vasului și își păstrează volumul. Gazul umple tot vasul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce stare este uleiul?', null, 'lichidă', ['solidă', 'gazoasă']),
    b('Ce are formă proprie?', null, 'o monedă', ['sucul', 'aerul']),
    b('Ce umple tot vasul închis în care îl punem?', null, 'un gaz', ['un lichid', 'un solid']),
    // mediu
    e('Nisipul curge prin clepsidră. În ce stare este?', null, 'solidă', ['lichidă', 'gazoasă'], 'Fiecare grăunte de nisip este un mic solid, cu forma lui.'),
    e('Ce se poate comprima ușor?', null, 'aerul', ['apa', 'o piatră'], 'Gazele se pot strânge într-un loc mai mic. Lichidele și solidele, aproape deloc.'),
    e('Înclinăm un pahar cu apă. Suprafața apei rămâne...', null, 'orizontală', ['înclinată', 'verticală'], 'Suprafața liberă a unui lichid liniștit stă mereu orizontală.'),
    // de gândire
    e('Turnăm 1 l de apă într-o oală de 3 l. Ce volum are apa din oală?', 'Turnăm un litru de apă într-o oală de trei litri. Ce volum are apa din oală?', 'un litru', ['trei litri', 'doi litri'], 'Lichidul ia forma oalei, dar volumul lui rămâne același.'),
    e('Un corp își schimbă forma doar când îl apăsăm, apoi rămâne așa. În ce stare este?', null, 'solidă', ['lichidă', 'gazoasă'], 'Plastilina și buretele sunt solide: nu curg singure și nu iau forma vasului.'),
  ];
}
