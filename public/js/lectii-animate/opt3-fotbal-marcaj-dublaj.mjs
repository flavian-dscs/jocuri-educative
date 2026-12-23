// Ora de fotbal (opțional), clasa a III-a: acțiuni tactice de apărare. Marcajul, acțiune individuală (stăm aproape
// de adversarul pe care îl păzim, între el și poarta noastră, vedem în același timp mingea și adversarul, ne mutăm odată
// cu el, fără să-l ținem sau să-l împingem); dublajul, acțiune colectivă (un coleg stă puțin în spatele celui care atacă
// purtătorul mingii, gata să intervină dacă acesta e depășit; comunicarea: „Te dublez!”); jocuri bilaterale cu temă și
// jocul-școală (profesorul oprește jocul și corectează). Programa: 3-ora-de-fotbal-marcaj-dublaj. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-marcaj-dublaj', titlu: 'Apărarea: marcajul și dublajul', icon: '🧱', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-marcaj-dublaj'] };
export const CAPITOLE = ['Pornim', 'Marcajul', 'Dublajul', 'Exersăm în joc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MARCAJ = [ob('p', '🥅', 'poarta noastră', 560, 200, 100), ob('a', '🔴', 'adversarul', 230, 200, 80), ob('eu', '🔵', 'eu: între el și poartă', 390, 200, 80), ob('m', '⚽', 'mingea', 120, 80, 44)];
const REGULI_M = coloanaCuv([['m1', '📏 aproape de adversar, la un pas-doi'], ['m2', '🥅 între el și poarta noastră'], ['m3', '👀 văd și mingea, și adversarul'], ['m4', '🚫 nu îl țin și nu îl împing']], 80, { m: 21, bg: '#dcfce7' }, 68);
const DUBLAJ = [
  ob('p', '🥅', 'poarta noastră', 570, 200, 100), ob('a', '🔴', 'atacantul, cu mingea', 180, 200, 80), ob('m', '⚽', '', 230, 240, 34),
  ob('c1', '🔵', 'eu: îl atac', 320, 200, 80), ob('c2', '🔵', 'colegul: mă dublează', 440, 260, 80),
  et('n', '„Te dublez!” · dacă e depășit, intervin eu', 312, 360, '#e0f2fe', 19),
];
const SCOALA = coloanaCuv([['s1', '⚽ joc bilateral cu temă: „fiecare își marchează adversarul”'], ['s2', '⭐ temă: „în apărare, mereu cineva dublează”'], ['s3', '✋ joc-școală: profesorul oprește jocul'], ['s4', '🧑‍🏫 ne arată unde trebuia să stăm, apoi continuăm']], 80, { m: 18, bg: '#fef9c3' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când adversarii au mingea, toată echipa apără. Azi învățăm două lucruri importante în apărare: marcajul și dublajul.', s: { obiecte: MARCAJ } },
  { c: 'C', poza: 'gandeste', t: 'Credeam că apără doar portarul!' },
  { c: 'B', poza: 'bucuros', t: 'Portarul e ultimul apărător, dar nu poate opri singur o echipă întreagă. Fiecare jucător ajută în apărare, chiar și atacanții.' },

  // Marcajul
  { cap: 1, c: 'B', poza: 'arata', t: 'Marcajul înseamnă să păzești un adversar. Stai aproape de el, la un pas-doi, ca să nu primească ușor mingea. Și stai între el și poarta noastră, ca să nu poată fugi spre ea.', s: { obiecte: MARCAJ } },
  { c: 'B', poza: 'arata', t: 'Ne așezăm puțin lateral, ca să vedem în același timp mingea și adversarul. Când el se mută, ne mutăm și noi. Nu îl ținem de tricou și nu îl împingem: e fault.', s: { obiecte: REGULI_M } },
  { c: 'B', q: { text: 'Unde stai când îți marchezi adversarul?', var: ['între el și poarta noastră', 'în spatele lui, departe de poartă', 'lângă poarta adversă'], corect: 'între el și poarta noastră', bine: 'Corect! Așa nu poate fugi liber spre poarta noastră.', rau: 'La marcaj stăm între adversar și poarta noastră.' } },
  { c: 'B', q: { text: 'La marcaj, ce trebuie să vezi?', var: ['și mingea, și adversarul', 'doar tribuna', 'doar poarta noastră'], corect: 'și mingea, și adversarul', bine: 'Bravo! De aceea stăm puțin lateral.', rau: 'Stăm puțin lateral, ca să vedem și mingea, și adversarul pe care îl marcăm.' }, s: { obiecte: cu(REGULI_M, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Adversarul pe care îl marchezi fuge. Îl poți ține de tricou?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Alergăm după el, fără să-l ținem.', rau: 'Ținutul de tricou este fault. Ne mutăm odată cu adversarul, fără să-l atingem.' } },

  // Dublajul
  { cap: 2, c: 'B', poza: 'arata', t: 'Dublajul este o acțiune de echipă. Când un coleg atacă jucătorul cu mingea, eu stau puțin în spatele colegului, între el și poartă. Dacă atacantul trece de colegul meu, intervin eu.', s: { obiecte: DUBLAJ } },
  { c: 'B', poza: 'arata', t: 'Ne vorbim: cel care dublează strigă „Te dublez!”. Așa, colegul din față atacă mai liniștit, pentru că știe că are un sprijin în spate.', s: { obiecte: cu(DUBLAJ, 'n', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă atacăm amândoi jucătorul cu mingea, nu e mai sigur?' },
  { c: 'B', poza: 'arata', t: 'Nu: dacă trece printr-o fentă de amândoi, nu mai rămâne nimeni între el și poartă. De aceea unul atacă, iar celălalt dublează.' },
  { c: 'B', q: { text: 'Ce face jucătorul care dublează?', var: ['stă în spatele colegului, gata să intervină', 'atacă și el din față, alături de coleg', 'pleacă în atac'], corect: 'stă în spatele colegului, gata să intervină', bine: 'Corect! E plasa de siguranță a echipei.', rau: 'Cel care dublează stă puțin în spatele colegului și intervine dacă acesta e depășit.' } },
  { c: 'B', q: { text: 'Ce strigă cel care dublează?', var: ['„Te dublez!”', '„Gata, plec!”', 'nimic, tace'], corect: '„Te dublez!”', bine: 'Bravo! Comunicarea face apărarea puternică.', rau: 'Cel care dublează îi spune colegului: „Te dublez!”' } },

  // Exersăm în joc
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm în jocuri bilaterale cu temă. De exemplu: fiecare apărător își marchează un adversar. Sau: în apărare, mereu un coleg îl dublează pe cel care atacă mingea.', s: { obiecte: cu(SCOALA, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai jucăm și jocul-școală: profesorul oprește jocul când ceva nu e bine, ne arată unde trebuia să stăm și apoi reluăm de acolo. Așa învățăm în timp ce jucăm.', s: { obiecte: cu(SCOALA, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face profesorul în jocul-școală?', var: ['oprește jocul și ne arată ce să corectăm', 'pleacă din sală', 'joacă singur'], corect: 'oprește jocul și ne arată ce să corectăm', bine: 'Corect! Apoi reluăm jocul.', rau: 'În jocul-școală profesorul oprește jocul, ne corectează și apoi continuăm.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum apărăm împreună.', s: { obiecte: [], card: { titlu: '⭐ Marcaj și dublaj', randuri: ['Marcaj: aproape de adversar, între el și poartă', 'Văd și mingea, și adversarul', 'Nu țin, nu împing', 'Dublaj: unul atacă, celălalt stă în spate', '„Te dublez!” – ne vorbim în apărare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Marcajul: stăm aproape de adversar, între el și poarta noastră, cu ochii pe minge și pe el. Dublajul: un coleg stă în spatele celui care atacă mingea și intervine dacă acesta e depășit.' });
  return [
    e('Marcajul este o acțiune...', null, 'individuală', ['a portarului doar', 'de atac']),
    e('Dublajul este o acțiune...', null, 'colectivă', ['individuală', 'interzisă']),
    e('La marcaj stăm față de adversar...', null, 'aproape', ['la celălalt capăt al terenului', 'în tribună']),
    e('Cine apără când adversarii au mingea?', null, 'toată echipa', ['doar portarul', 'doar arbitrul']),
    e('Dacă atacantul trece de colegul meu, eu, care dublez...', null, 'intervin', ['plec în atac', 'mă opresc']),
    e('Jocul în care profesorul oprește și corectează se numește...', null, 'joc-școală', ['joc de pauză', 'meci oficial']),
  ];
}
