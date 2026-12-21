// Geografie, clasa a IV-a (varianta Completă): Orizontul apropiat, pe larg. Clasa, școala, cartierul sau satul,
// localitatea, ca cercuri tot mai largi; orientarea în clasă (în față, în spate, la stânga, la dreapta), după repere și
// după punctele cardinale; distanțele: pasul (cam jumătate de metru), metrul, kilometrul, timpul de mers; exersăm pe
// planul Văii Florilor (localitate inventată) și măsurăm clasa în pași; capcane: stânga și dreapta se schimbă când ne
// întoarcem, drumul pe străzi e mai lung decât linia dreaptă, timpul depinde de cum mergem; aplicăm: descriem drumul
// nostru spre școală, cu repere și cu grijă la traversare. Varianta De bază: cl4-geografie-orizontul-apropiat.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-orizontul-apropiat-complet', baza: 'cl4-geografie-orizontul-apropiat', titlu: 'Clasa, școala, cartierul, localitatea: orientare și distanțe', icon: '🏫', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-orizontul-apropiat'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#fde68a' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// cercurile orizontului apropiat, unul în altul
const CERCURI = { k: 'cercuri', img: svg(['#fde68a', '#bbf7d0', '#bfdbfe', '#fecaca'].map((c, i) => `<ellipse cx="300" cy="160" rx="${280 - i * 68}" ry="${150 - i * 36}" fill="${c}" stroke="#1f2937" stroke-width="2"/>`).join('') + ['localitatea', 'cartierul sau satul', 'școala', 'clasa'].map((t, i) => `<text x="300" y="${i === 3 ? 167 : 40 + i * 36}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1f2937">${t}</text>`).join(''), 600, 320), x: 312, y: 180, m: 560, h: 300 };
// clasa văzută de copil: tabla în față
const CLASA = [
  ob('tabla', '🟩', 'în față: tabla', 312, 60, 60), ob('eu', '🧒', 'eu', 312, 190, 60), ob('fer', '🪟', 'la stânga: fereastra', 120, 190, 54),
  ob('usa', '🚪', 'la dreapta: ușa', 504, 190, 54), ob('dul', '🗄️', 'în spate: dulapul', 312, 300, 54),
];
// Valea Florilor, în jurul școlii
const VF = [
  ob('sc', '🏫', 'școala', 312, 175, 64), ob('pa', '🌳', 'parcul', 312, 55, 50), ob('pr', '🏛️', 'primăria', 312, 290, 50),
  ob('po', '🌉', 'podul', 500, 175, 50), ob('ma', '🏪', 'magazinul', 124, 175, 50), ob('casa', '🏠', 'casa Anei', 500, 290, 50),
  et('n', 'N ↑', 575, 40, '#bfdbfe', 20),
];
const UNITATI = [ob('u1', '👣', 'pasul', 110, 110, 64), ob('u2', '📏', 'metrul', 312, 110, 64), ob('u3', '🛣️', 'kilometrul', 514, 110, 64)];
// drumul pe străzi și linia dreaptă (desen 600 × 260)
const OCOL = { k: 'ocol', img: svg('<polyline points="60,210 60,60 540,60 540,210" fill="none" stroke="#fde68a" stroke-width="8" stroke-dasharray="14 9" stroke-linejoin="round"/><line x1="60" y1="210" x2="540" y2="210" stroke="#86efac" stroke-width="6"/><rect x="200" y="90" width="200" height="100" rx="10" fill="#94a3b8"/><text x="300" y="148" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1f2937">blocuri, curți</text>', 600, 260), x: 312, y: 170, m: 580, h: 250 };
const MERS = [ob('m1', '🚶', 'pe jos', 110, 120, 64), ob('m2', '🚲', 'cu bicicleta', 312, 120, 64), ob('m3', '🚌', 'cu autobuzul', 514, 120, 64)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi, globul pământesc care iubește călătoriile. Înainte să călătorim prin țară și prin lume, explorăm locurile cele mai apropiate: clasa, școala și localitatea ta.', s: { obiecte: [ob('g', '🌍', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe acestea le știu deja! Ce să mai descopăr acolo?' },
  { c: 'B', poza: 'arata', t: 'Mai multe decât crezi! Azi afli cum să te orientezi, cum să explici cuiva un drum și cum să apreciezi distanțele, ca un adevărat geograf.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tot ce vedem și străbatem zilnic formează orizontul apropiat. Seamănă cu niște cercuri, unul în altul: clasa e în școală, școala e în cartier sau în sat, iar acestea sunt în localitate.', s: { obiecte: [CERCURI] } },
  { c: 'B', poza: 'arata', t: 'Clasa are bănci, o tablă, ferestre și o ușă. Școala are mai multe clase, coridoare, o curte și, adesea, o sală de sport și o bibliotecă.' },
  { c: 'B', poza: 'arata', t: 'Cartierul este o parte a unui oraș, cu străzile, casele sau blocurile, magazinele și parcurile lui. La sat, oamenii spun satul nostru sau ulița noastră. Satul sau orașul este localitatea.' },
  { c: 'B', q: { text: 'Ce se află în interiorul școlii?', var: ['clasa', 'localitatea', 'cartierul'], corect: 'clasa', bine: 'Corect! Clasa este cel mai mic cerc, aflat în interiorul școlii.', rau: 'Școala cuprinde clasele. Cartierul și localitatea sunt cercuri mai mari, care cuprind școala.' } },
  { c: 'B', poza: 'arata', t: 'În clasă ne orientăm față de noi înșine: în față este tabla, în spate dulapul, la stânga fereastra și la dreapta ușa.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'Afară ne orientăm după repere: obiecte ușor de recunoscut, care nu se mută. Și după punctele cardinale. Iată Valea Florilor, o localitate inventată. Parcul e la nord de școală, primăria la sud, podul la est și magazinul la vest.', s: { obiecte: VF } },
  { c: 'B', poza: 'arata', t: 'Distanțele mici le măsurăm în pași sau în metri, iar pe cele mari, în kilometri. Pasul unui copil are cam jumătate de metru. Un kilometru are o mie de metri.', s: { obiecte: UNITATI, creta: ['1 pas de copil ≈ o jumătate de metru', '1 km = 1 000 m'], cretaY: 230 } },
  { c: 'B', q: { text: 'Cu ce măsori cel mai potrivit distanța până în orașul vecin?', var: ['în kilometri', 'în pași', 'în centimetri'], corect: 'în kilometri', bine: 'Bravo! Până în alt oraș sunt mulți kilometri. În pași ai număra la nesfârșit!', rau: 'Pașii și centimetrii sunt potriviți pentru distanțe mici. Între localități folosim kilometrii.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm pe planul Văii Florilor. Ana pleacă de acasă spre școală. Ea spune: ies din casă, merg spre nord până ajung la pod, apoi o iau spre vest și ajung la școală.', s: { obiecte: cu(VF, ['casa', 'po', 'sc'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Ce reper întâlnește Ana pe drumul spre școală?', var: ['podul', 'parcul', 'magazinul'], corect: 'podul', bine: 'Corect! Podul este reperul de pe drumul Anei.', rau: 'Ana merge spre nord până la pod, apoi spre vest până la școală. Reperul ei este podul.' } },
  { c: 'B', q: { text: 'Ana iese de la școală și vrea la magazin. În ce direcție merge?', var: ['spre vest', 'spre est', 'spre nord'], corect: 'spre vest', bine: 'Bravo! Magazinul este în stânga școlii pe plan, adică la vest.', rau: 'Pe plan, nordul e sus, iar vestul e în stânga. Magazinul e în stânga școlii, deci spre vest.' }, s: { obiecte: cu(VF, ['sc', 'ma'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum măsurăm clasa în pași. Un copil a numărat șaisprezece pași de la ușă până la fereastră. Fiecare pas are cam jumătate de metru, deci clasa are cam opt metri.', s: { obiecte: [ob('p', '👣', '16 pași', 312, 120, 70)], creta: ['16 pași × ½ m ≈ 8 m'], cretaY: 230 } },
  { c: 'B', q: { text: 'Coridorul are 40 de pași de copil. Cam câți metri are?', rostit: 'Coridorul are patruzeci de pași de copil. Cam câți metri are?', var: [20, 40, 80], corect: 20, bine: 'Corect! Doi pași fac cam un metru, deci patruzeci de pași fac cam douăzeci de metri.', rau: 'Un pas de copil are cam jumătate de metru. Doi pași fac un metru, deci patruzeci de pași fac cam douăzeci de metri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: stânga și dreapta depind de cum stai. Dacă te întorci cu spatele la tablă, fereastra ajunge în dreapta ta. Punctele cardinale însă nu se schimbă: nordul rămâne nord, oricum te-ai întoarce.', s: { obiecte: CLASA, creta: [] } },
  { c: 'B', q: { text: 'Te întorci cu spatele la tablă. Unde este acum ușa?', var: ['la stânga ta', 'la dreapta ta', 'în fața ta'], corect: 'la stânga ta', bine: 'Bravo! Când te întorci, stânga și dreapta își schimbă locul. De aceea pe hartă folosim punctele cardinale.', rau: 'Când stai cu fața la tablă, ușa e la dreapta. Dacă te întorci, totul se inversează: ușa ajunge la stânga ta.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: drumul pe străzi este, de obicei, mai lung decât linia dreaptă. Pe linia verde nu poți merge, pentru că sunt blocuri și curți în cale. Mergi pe drumul galben, pe străzi.', s: { obiecte: [OCOL, ob('a', '🏠', '', 75, 285, 40), ob('b', '🏫', '', 549, 285, 40)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci pe hartă școala pare aproape, dar pe jos fac un ocol mai mare!' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aceeași distanță se parcurge în timpi diferiți. Pe jos mergi încet, cu bicicleta mai repede, iar cu autobuzul și mai repede, dacă nu e aglomerat. Când spui minute, spune și cum mergi.', s: { obiecte: MERS } },
  { c: 'B', q: { text: 'Doi copii locuiesc la fel de departe de școală. Unul merge pe jos, altul cu bicicleta. Cine ajunge primul?', var: ['cel cu bicicleta', 'cel care merge pe jos', 'ajung deodată'], corect: 'cel cu bicicleta', bine: 'Corect! Distanța e aceeași, dar bicicleta merge mai repede.', rau: 'Drumul are aceeași lungime pentru amândoi, dar bicicleta merge mai repede decât pașii, deci ajunge prima.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Gândește-te la drumul tău spre școală. Alege trei repere de pe el, care nu se mută: o clădire, un pod, un copac mare, o fântână.', s: { obiecte: [ob('r1', '🏠', 'acasă', 80, 170, 56), sag('s1', 160, 170), ob('r2', '❓', 'reperul 1', 240, 170, 50), sag('s2', 312, 170), ob('r3', '❓', 'reperul 2', 384, 170, 50), sag('s3', 460, 170), ob('r4', '🏫', 'școala', 545, 170, 56)] } },
  { c: 'B', poza: 'arata', t: 'Apoi spune cam cât de departe e și cât faci. Un adult parcurge pe jos un kilometru în aproximativ un sfert de oră. Și nu uita: traversăm strada doar pe trecerea de pietoni, după ce ne asigurăm.', s: { creta: ['1 km pe jos ≈ 15 minute'], cretaY: 260 } },
  { c: 'B', q: { text: 'Un kilometru pe jos durează cam 15 minute. Cam cât durează 2 km?', rostit: 'Un kilometru pe jos durează cam cincisprezece minute. Cam cât durează doi kilometri?', var: ['cam 30 de minute', 'cam 15 minute', 'cam 2 ore'], corect: 'cam 30 de minute', bine: 'Bravo! Dublul distanței înseamnă cam dublul timpului: cincisprezece plus cincisprezece fac treizeci de minute.', rau: 'Doi kilometri înseamnă un kilometru și încă unul: cincisprezece minute plus cincisprezece minute, adică cam treizeci.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu trec pe lângă primărie și pe lângă un tei bătrân. Și mă opresc mereu la trecerea de pietoni!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum ai descris un drum ca un geograf: cu repere, cu direcții și cu distanțe.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai descoperit despre orizontul apropiat.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Orizontul apropiat', randuri: ['Clasa → școala → cartierul sau satul → localitatea.', 'Reperele nu se mută. Punctele cardinale nu se schimbă când ne întoarcem.', 'Pasul de copil ≈ ½ m. 1 km = 1 000 m.', 'Drumul pe străzi e mai lung decât linia dreaptă.', 'Timpul depinde de cum mergem: pe jos, cu bicicleta, cu autobuzul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Reperele nu se mută. Pasul unui copil are cam jumătate de metru. Un kilometru are o mie de metri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce cerc este cel mai mic?', null, 'clasa', ['școala', 'localitatea'], 'Clasa e în școală, școala în localitate.'),
    b('Care este un reper bun?', null, 'o fântână veche', ['un autobuz', 'o minge'], 'Reperul bun stă mereu în același loc.'),
    b('Câți metri are un kilometru?', null, '1 000', ['100', '10 000'], 'Un kilometru are o mie de metri.'),
    // mediu
    e('Clasa are 20 de pași de copil. Cam câți metri are?', 'Clasa are douăzeci de pași de copil. Cam câți metri are?', 10, [20, 40], 'Doi pași de copil fac cam un metru.'),
    e('Te întorci cu spatele la ușă. Punctul cardinal nord:', null, 'rămâne același', ['se mută la sud', 'dispare'], 'Punctele cardinale nu se schimbă când ne întoarcem.'),
    e('De ce drumul pe străzi e mai lung decât linia dreaptă?', null, 'ocolim clădirile', ['străzile se mișcă', 'pașii sunt mai mici'], 'Clădirile și curțile ne obligă să ocolim.'),
    // de gândire
    e('Ana face 15 minute pe jos până la bunici, aflați la 1 km. Cu bicicleta face:', 'Ana face cincisprezece minute pe jos până la bunici, aflați la un kilometru. Cu bicicleta face:', 'mai puțin', ['mai mult', 'tot cincisprezece minute'], 'Distanța e aceeași, dar bicicleta merge mai repede.'),
    e('Andrei e la școală. Parcul e la nord de școală, iar primăria la sud. Ce e mai departe de parc?', null, 'primăria', ['școala', 'sunt la fel de departe'], 'Școala e între parc și primărie, deci primăria e mai departe de parc.'),
  ];
}
