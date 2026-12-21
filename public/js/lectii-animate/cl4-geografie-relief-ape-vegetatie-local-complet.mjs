// Geografie, clasa a IV-a (varianta Completă): Orizontul local – relief, ape, vegetație, pe larg. Formele de relief
// (munte, deal, podiș, câmpie, vale, depresiune), cum le recunoaștem; râul văzut de sus: izvorul, albia, malurile,
// lunca, afluentul, gura de vărsare; lacuri naturale și lacuri făcute de om (iaz, lac de baraj); apele subterane;
// vegetația naturală și cea cultivată și legătura ei cu relieful și cu apa; exersăm pe peisajul Văii Florilor (inventat);
// capcane: malul stâng și malul drept se stabilesc privind în sensul curgerii, dealul nu e un munte mic cu stânci,
// podișul e înalt, dar neted; aplicăm: fișa de observare a orizontului meu. Varianta De bază:
// cl4-geografie-relief-ape-vegetatie-local. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relief-ape-vegetatie-local-complet', baza: 'cl4-geografie-relief-ape-vegetatie-local', titlu: 'Orizontul local: relief, ape, vegetație', icon: '⛰️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relief-ape-vegetatie-local'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// peisajul Văii Florilor, văzut din față (desen 600 × 300)
const copaci = [[420, 170], [450, 150], [480, 140], [510, 134], [540, 131], [570, 131], [455, 185], [500, 170], [545, 165]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#15803d"/>`).join('');
const PEISAJ = { k: 'peisaj', img: svg(`<rect width="600" height="300" fill="#bae6fd"/><polygon points="0,190 60,60 120,140 170,40 250,190" fill="#94a3b8"/><polygon points="60,60 73,86 47,86" fill="#ffffff"/><polygon points="170,40 185,68 155,68" fill="#ffffff"/><rect y="188" width="600" height="112" fill="#86efac"/><polygon points="0,195 245,195 265,300 0,300" fill="#facc15"/>${[215, 235, 255, 275].map((y) => `<line x1="0" y1="${y}" x2="${250 + (y - 195) / 5}" y2="${y}" stroke="#ca8a04" stroke-width="2"/>`).join('')}<path d="M330 300 Q 440 90 600 118 L600 300 Z" fill="#4ade80"/>${copaci}<polygon points="262,300 340,300 304,192 298,192" fill="#3b82f6"/>`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const ETIC = [
  et('munte', '⛰️ munți', 120, 50, '#e5e7eb', 18), et('deal', 'deal', 510, 105, '#bbf7d0', 18), et('vale', 'vale cu râu', 300, 205, '#bfdbfe', 18),
  et('campie', 'câmpie cu grâu', 110, 300, '#fef08a', 18), et('padure', 'pădure', 515, 200, '#86efac', 18), et('pajiste', 'pajiște', 395, 320, '#dcfce7', 18),
];
const FORME = [ob('f1', '🏔️', 'munte: înalt, cu vârfuri', 105, 110, 64), ob('f2', '⛰️', 'deal: mai jos, rotunjit', 312, 110, 64), ob('f3', '🌾', 'câmpie: joasă și netedă', 519, 110, 64), ob('f4', '🏞️', 'vale: pe aici curge apa', 200, 250, 64), ob('f5', '🟫', 'podiș: înalt, dar neted', 424, 250, 64)];
const APE = [ob('a1', '💧', 'izvorul', 80, 150, 56), { k: 's1', w: '➜', x: 158, y: 150, m: 28, c: '#bfdbfe' }, ob('a2', '🌊', 'pârâul', 236, 150, 56), { k: 's2', w: '➜', x: 314, y: 150, m: 28, c: '#bfdbfe' }, ob('a3', '🏞️', 'râul', 392, 150, 56), { k: 's3', w: '➜', x: 470, y: 150, m: 28, c: '#bfdbfe' }, ob('a4', '🌀', 'vărsarea', 548, 150, 56)];
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// râul văzut de sus: curge de la stânga (vest) la dreapta (est) și se varsă în râul mare (desen 600 × 280)
const RAU = { k: 'rau', img: svg(`<rect width="600" height="280" fill="#bbf7d0"/><path d="M150 120 C 230 100, 300 160, 380 140 S 500 130, 560 140" fill="none" stroke="#a3e635" stroke-width="70" opacity="0.6"/><rect x="555" y="0" width="45" height="280" fill="#2563eb"/><path d="M40 140 C 120 90, 200 170, 300 140 S 460 120, 560 140" fill="none" stroke="#3b82f6" stroke-width="12"/><path d="M380 10 C 360 60, 400 100, 395 138" fill="none" stroke="#3b82f6" stroke-width="8"/><circle cx="40" cy="140" r="10" fill="#0ea5e9" stroke="#1e3a8a" stroke-width="3"/>${txt(45, 172, 'izvorul')}${txt(320, 26, 'afluentul')}${txt(250, 80, 'mal stâng')}${txt(250, 210, 'mal drept')}${txt(470, 250, 'gura de vărsare →', 15)}${txt(578, 40, 'râul', 13, '#ffffff')}${txt(578, 56, 'mare', 13, '#ffffff')}${txt(160, 250, '→ sensul curgerii', 16, '#1d4ed8')}`, 600, 280), x: 312, y: 180, m: 600, h: 280 };
const LACURI = [ob('l1', '🏞️', 'lac natural', 110, 150, 70), ob('l2', '🐟', 'iaz: făcut de om', 312, 150, 70), ob('l3', '🧱', 'lac de baraj', 514, 150, 70)];
const FISA = [et('t', 'Fișa mea de observare', 312, 40, '#e0f2fe', 22), et('r1', 'Relieful: …', 312, 100, '#ffffff', 20), et('r2', 'Apele: …', 312, 160, '#ffffff', 20), et('r3', 'Vegetația: …', 312, 220, '#ffffff', 20), et('r4', 'Ce am văzut nou: …', 312, 280, '#ffffff', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi devenim cercetători ai naturii din jurul localității. Observăm formele pământului, apele și plantele, și descoperim cum se leagă între ele.', s: { obiecte: [PEISAJ] } },
  { c: 'C', poza: 'gandeste', t: 'Dar la mine e câmpie, iar la verișoara mea sunt munți. Ce învățăm amândoi la fel?' },
  { c: 'B', poza: 'arata', t: 'Învățați aceleași cuvinte și aceleași întrebări de cercetător. Răspunsurile vor fi diferite, pentru că orizontul local e diferit pentru fiecare. Noi exersăm pe Valea Florilor, o localitate inventată.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Relieful înseamnă formele suprafeței pământului. În Valea Florilor vedem munți în depărtare, un deal cu pădure, o vale cu un râu și o câmpie cultivată.', s: { obiecte: [PEISAJ, ...ETIC] } },
  { c: 'B', poza: 'arata', t: 'Munții sunt cei mai înalți, cu vârfuri, stânci și pante abrupte. Dealurile sunt mai joase, cu vârfuri rotunjite. Câmpiile sunt joase și netede. Podișurile sunt mai înalte decât câmpiile, dar au suprafețe netede, tăiate de văi.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Valea este adâncitura prin care curge o apă. Iar un loc mai jos, înconjurat din toate părțile de înălțimi, se numește depresiune. Multe localități sunt așezate în văi și în depresiuni, la adăpost.' },
  { c: 'B', q: { text: 'Cum se numește un loc jos, înconjurat de dealuri sau munți?', var: ['depresiune', 'podiș', 'vârf'], corect: 'depresiune', bine: 'Corect! Depresiunea e un loc jos, înconjurat de înălțimi.', rau: 'Podișul e înalt și neted, iar vârful e cel mai înalt punct. Locul jos, înconjurat de înălțimi, e depresiunea.' } },
  { c: 'B', poza: 'arata', t: 'Acum privim râul de sus. Pornește dintr-un izvor și curge pe un șanț numit albie. Pe drum primește alte ape, numite afluenți. La sfârșit, la gura de vărsare, se varsă într-un râu mai mare.', s: { obiecte: [RAU] } },
  { c: 'B', poza: 'arata', t: 'De o parte și de alta a albiei sunt malurile. Locul neted și jos de lângă râu, care se poate inunda la ape mari, se numește luncă. Aici, lunca e fâșia verde-gălbuie.' },
  { c: 'B', q: { text: 'Cum se numește un râu care se varsă în alt râu?', var: ['afluent', 'izvor', 'luncă'], corect: 'afluent', bine: 'Bravo! Afluentul își aduce apa în râul mai mare.', rau: 'Izvorul e locul de unde pornește râul, iar lunca e terenul de lângă el. Râul care se varsă în altul e un afluent.' } },
  { c: 'B', poza: 'arata', t: 'Lacurile pot fi naturale sau făcute de oameni. Iazurile sunt lacuri mici, făcute pentru pești sau pentru irigat. Lacurile de baraj se formează în spatele unui zid mare, numit baraj, construit pe un râu.', s: { obiecte: LACURI } },
  { c: 'B', poza: 'arata', t: 'Plantele dintr-un loc formează vegetația. Ea poate fi naturală, cum sunt pădurile, pajiștile și stufărișurile, sau cultivată de oameni, cum sunt lanurile, livezile și viile.', s: { obiecte: [ob('v1', '🌳', 'naturală: pădure, pajiște', 200, 150, 80), ob('v2', '🍎', 'cultivată: lanuri, livezi', 424, 150, 80)] } },
  { c: 'B', q: { text: 'Care dintre acestea este vegetație cultivată?', var: ['livada de meri', 'pădurea de fag', 'pajiștea de pe deal'], corect: 'livada de meri', bine: 'Corect! Merii din livadă au fost plantați și sunt îngrijiți de oameni.', rau: 'Pădurea și pajiștea cresc singure, sunt vegetație naturală. Livada a fost plantată de oameni.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum legăm totul. În Valea Florilor, pădurea e pe deal, unde terenul e în pantă. Pe câmpia netedă, oamenii au făcut lanuri. Iar în luncă, lângă râu, cresc sălcii, plopi și iarbă grasă.', s: { obiecte: [PEISAJ, ...ETIC] } },
  { c: 'B', q: { text: 'De ce sunt lanurile pe câmpie, nu pe deal?', var: ['câmpia e netedă și ușor de lucrat', 'pe deal nu plouă', 'pe câmpie nu e soare'], corect: 'câmpia e netedă și ușor de lucrat', bine: 'Bravo! Pe teren neted, utilajele agricole lucrează ușor.', rau: 'Plouă și e soare și pe deal, și pe câmpie. Lanurile sunt pe câmpie pentru că terenul e neted și ușor de lucrat.' }, s: { obiecte: cu([PEISAJ, ...ETIC], 'campie', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe râul văzut de sus, ce se află între izvor și gura de vărsare?', var: ['albia râului', 'vârful muntelui', 'fântâna'], corect: 'albia râului', bine: 'Corect! Între izvor și vărsare, apa curge prin albie.', rau: 'Râul pornește din izvor și curge prin albie până la gura de vărsare.' }, s: { obiecte: [RAU] } },
  { c: 'C', poza: 'gandeste', t: 'Afluentul vine de sus, de pe hartă, adică din nord, și se varsă în râul nostru!' },
  { c: 'B', q: { text: 'În ce direcție curge râul din desen?', var: ['de la vest spre est', 'de la est spre vest', 'de la sud spre nord'], corect: 'de la vest spre est', bine: 'Bravo! Izvorul e în stânga, adică la vest, iar vărsarea în dreapta, la est.', rau: 'Izvorul e în stânga desenului, la vest. Apa curge spre gura de vărsare, în dreapta, la est.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: malurile. Malul stâng și malul drept se stabilesc privind în sensul în care curge apa, nu cum stăm noi. Aici apa curge spre est. Privind spre est, malul de nord e în stânga: el este malul stâng.', s: { obiecte: [RAU] } },
  { c: 'B', q: { text: 'Afluentul se varsă din nord. Pe ce mal al râului intră?', var: ['pe malul stâng', 'pe malul drept'], corect: 'pe malul stâng', bine: 'Corect! Privind în sensul curgerii, spre est, nordul e în stânga.', rau: 'Ne întoarcem cu fața în sensul curgerii, spre est. Nordul e atunci în stânga noastră, deci afluentul intră pe malul stâng.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un deal înalt nu devine munte doar pentru că e mare. Munții au stânci, pante abrupte și, sus, păduri de brad și pajiști. Dealurile sunt rotunjite, cu livezi, vii și păduri de fag sau stejar.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: podișul nu e o câmpie. E tot neted pe deasupra, dar e mai înalt, iar râurile i-au săpat văi adânci. Dacă privești de pe marginea unei văi și vezi departe un teren neted și înalt, ești, probabil, pe un podiș.' },
  { c: 'B', q: { text: 'Un teren neted, mai înalt decât câmpia, tăiat de văi adânci, este:', var: ['un podiș', 'o luncă', 'o depresiune'], corect: 'un podiș', bine: 'Bravo! Podișul e înalt, dar neted, tăiat de văi.', rau: 'Lunca e joasă, lângă râu, iar depresiunea e un loc jos. Terenul neted și înalt, tăiat de văi, e podișul.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești cercetător în orizontul tău, {nume}. Completează o fișă de observare. Ce formă de relief vezi în jurul localității? Ce ape sunt? Ce plante cresc singure și ce cultivă oamenii?', s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'Poți afla numele râului și al dealurilor de la părinți, de la bunici sau de pe o hartă a zonei. Nu te apropia singur de ape adânci: observă de la distanță, cu un adult alături.' },
  { c: 'C', poza: 'bucuros', t: 'Fișa mea: relieful, câmpie. Apele, un râu cu sălcii și un iaz. Vegetația, lanuri de porumb și o pădure mică de salcâmi!' },
  { c: 'B', q: { text: 'Colegul vede din curtea școlii munți înalți, cu stânci. Ce vegetație va găsi probabil sus, pe ei?', var: ['păduri de brad și pajiști', 'lanuri de grâu', 'stufăriș'], corect: 'păduri de brad și pajiști', bine: 'Corect! Pe munții înalți cresc păduri de brad și molid, iar mai sus, pajiști.', rau: 'Grâul se cultivă pe câmpie, iar stuful crește în bălți. Pe munți cresc păduri de brad și, sus de tot, pajiști.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce cercetează un geograf în orizontul local.', s: { obiecte: [], card: { titlu: '⭐ Natura orizontului local', randuri: ['Relieful: munți, dealuri, podișuri, câmpii, văi, depresiuni.', 'Râul: izvor → albie → gura de vărsare; afluenții, lunca.', 'Malurile: privim în sensul curgerii.', 'Lacuri naturale și făcute de om; ape subterane.', 'Vegetația naturală și cultivată depinde de relief și de apă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Râul: izvor, albie, gura de vărsare. Malurile se stabilesc privind în sensul curgerii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce formă de relief este cea mai joasă și netedă?', null, 'câmpia', ['muntele', 'dealul']),
    b('De unde pornește un râu?', null, 'din izvor', ['din vărsare', 'din luncă']),
    b('Pădurea este vegetație:', null, 'naturală', ['cultivată', 'de apă'], 'Pădurea crește singură; lanurile le cultivă oamenii.'),
    // mediu
    e('Terenul neted și jos de lângă râu, care se inundă la ape mari:', null, 'lunca', ['podișul', 'vârful'], 'Lunca este lângă râu.'),
    e('Un lac făcut de om în spatele unui zid pe râu este:', null, 'un lac de baraj', ['un izvor', 'o luncă'], 'Zidul construit pe râu se numește baraj.'),
    e('Locul în care un râu se termină în alt râu:', null, 'gura de vărsare', ['izvorul', 'albia'], 'Râul se varsă în altă apă la gura de vărsare.'),
    // de gândire
    e('Un râu curge spre sud. Malul dinspre est este:', null, 'malul stâng', ['malul drept'], 'Privind spre sud, estul e în stânga ta.'),
    e('Pe un teren în pantă, pe deal, oamenii lasă mai des:', null, 'pădurea sau livada', ['lanuri mari de grâu', 'stufăriș'], 'Lanurile mari sunt pe câmpie, unde terenul e neted.'),
  ];
}
