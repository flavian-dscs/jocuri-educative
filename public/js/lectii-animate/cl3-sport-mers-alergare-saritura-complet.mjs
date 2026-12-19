// Educație fizică, clasa a III-a (varianta Completă): diferența dintre mers și alergare (faza de zbor); mersul
// corect și variantele lui (pe vârfuri, pe călcâie, pe marginea exterioară a tălpii, cu genunchii sus, fandat,
// cu pas adăugat); alergarea cu schimbare de direcție; săritura: cele patru faze, piciorul de bătaie, bătaia pe
// un picior sau pe ambele, săritura în lungime de pe loc cu balansul brațelor, aterizarea și măsurarea de la
// linie până la urma cea mai apropiată; progresul personal (calcul în centimetri); capcane și siguranță
// (fără sărituri de pe mobilă, de pe bancă doar la sală, pe saltea, cu profesorul); aplicăm: șotronul. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-mers-alergare-saritura-complet', baza: 'cl3-sport-mers-alergare-saritura', titlu: 'Mersul, alergarea și săritura: variante corecte', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-mers-alergare-saritura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const MERS_ALERG = [
  { k: 'im', e: '🚶', m: 90, x: 190, y: 120 },
  { k: 'ia', e: '🏃', m: 90, x: 430, y: 120 },
  et('tm', 'mers: mereu un picior pe sol', 312, 255, '#bbf7d0', 20),
  et('ta', 'alergare: are o fază de zbor', 312, 325, '#bfdbfe', 20),
];
const MERS = coloanaCuv([['m1', 'pe vârfuri'], ['m2', 'pe călcâie'], ['m3', 'pe marginea exterioară a tălpii'], ['m4', 'cu genunchii sus'], ['m5', 'fandat'], ['m6', 'cu pas adăugat lateral']], 45, { m: 20, bg: '#bbf7d0' }, 62);
const FAZE = [['z1', 'elanul'], ['z2', 'bătaia'], ['z3', 'zborul'], ['z4', 'aterizarea']].map(([k, w], i) => et(k, w, 85 + i * 152, 110, '#fde68a', 20));
const FAZE_IMG = [['i1', '🏃'], ['i2', '🦶'], ['i3', '🦘'], ['i4', '🧎']].map(([k, e], i) => ({ k, e, m: 56, x: 85 + i * 152, y: 210 }));
const PELOC = coloanaCuv([['l1', 'tălpile depărtate cât umerii, la linie'], ['l2', 'brațele înapoi, genunchii îndoiți'], ['l3', 'brațele aruncate înainte și sus'], ['l4', 'împingere din ambele picioare']], 90, { m: 20, bg: '#e0f2fe' }, 70);
// săritura de pe loc, văzută de sus: linia de bătaie în stânga, urmele în dreapta
const MASURA = [
  { k: 'lin', w: 'linia', box: true, m: 20, bg: '#ffffff', x: 70, y: 200 },
  { k: 'urm1', e: '👣', m: 50, l: 'tălpile', x: 400, y: 200 },
  { k: 'urm2', e: '✋', m: 46, l: 'mâna, în spate', x: 300, y: 300 },
  { k: 'rig', w: 'de la linie până la urma cea mai apropiată', box: true, m: 20, bg: '#fde68a', x: 312, y: 80 },
];
const GRESELI = coloanaCuv([['x1', '❌ aterizăm cu picioarele întinse'], ['x2', '❌ genunchii se strâng spre interior'], ['x3', '❌ sărim de pe pat, scaun sau scări'], ['x4', '❌ mergem cu privirea în pământ']], 80, { m: 20, bg: '#fee2e2' }, 72);
const SOTRON = [['s1', '1', 0], ['s2', '2', 0], ['s3', '3', 0], ['s4', '4 | 5', 1], ['s5', '6', 0], ['s6', '7 | 8', 1], ['s7', '9', 0]].map(([k, w, d], i) => et(k, w, 70 + i * 80, 160, d ? '#bbf7d0' : '#fde68a', 26));
const LEGENDA = [et('g1', 'galben: pe un picior', 170, 290, '#fde68a', 20), et('g2', 'verde: pe ambele picioare', 450, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu și ador să țopăi. Mersul, alergarea și săritura sunt deprinderi de bază: le folosești în aproape orice joc. Azi le învățăm pe larg, cu variantele lor corecte.', s: { obiecte: [{ k: 'iepu', e: '🐇', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Care e diferența dintre mers și alergare? Doar viteza?' },
  { c: 'B', poza: 'arata', t: 'Nu doar viteza! La mers, cel puțin un picior atinge mereu solul. La alergare există o clipă în care niciun picior nu atinge solul: faza de zbor. De aceea și o alergare înceată rămâne alergare.', s: { obiecte: MERS_ALERG } },
  { c: 'B', q: { text: 'Ce are alergarea, dar mersul nu are?', var: ['faza de zbor', 'mișcarea brațelor', 'pași'], corect: 'faza de zbor', bine: 'Corect! La alergare, o clipă, niciun picior nu atinge solul. La mers, un picior e mereu pe sol.', rau: 'Și la mers avem pași și brațe în mișcare. Doar alergarea are faza de zbor, când niciun picior nu atinge solul.' }, s: { obiecte: cu(MERS_ALERG, 'ta', { lumina: true }) } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul corect: corpul drept și privirea înainte, nu în pământ. Talpa se așază de pe călcâi pe vârf, iar brațele se mișcă opus picioarelor. La comandă, pornim cu piciorul stâng.', s: { obiecte: [{ k: 'im', e: '🚶', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Mersul are multe variante. Pe vârfuri, pe călcâie și pe marginea exterioară a tălpii întăresc tălpile și bolta piciorului. Mersul cu genunchii sus pregătește alergarea.', s: { obiecte: cu(MERS, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mersul fandat întărește coapsele: un pas mare înainte, cu genunchiul din față deasupra gleznei, nu mai în față. Mersul cu pas adăugat ne mută lateral fără să încrucișăm picioarele.', s: { obiecte: cu(MERS, ['m5', 'm6'], { lumina: true }) } },
  { c: 'B', q: { text: 'La mersul fandat, unde stă genunchiul din față?', var: ['deasupra gleznei', 'mult în fața vârfului', 'lipit de sol'], corect: 'deasupra gleznei', bine: 'Bravo! Genunchiul deasupra gleznei ține piciorul stabil și nu îl suprasolicită.', rau: 'Genunchiul din față stă deasupra gleznei. Dacă trece mult în fața vârfului, piciorul e suprasolicitat.' } },
  { c: 'B', poza: 'arata', t: 'Alergarea are și ea variante: cu genunchii sus, cu pendularea gambei înapoi, cu pas săltat. La jocuri folosim des alergarea cu schimbare de direcție și cu ocolire de obstacole.', s: { obiecte: coloanaCuv([['a1', 'cu genunchii sus'], ['a2', 'cu pendularea gambei înapoi'], ['a3', 'cu pas săltat'], ['a4', 'cu schimbare de direcție'], ['a5', 'cu ocolire de obstacole']], 70, { m: 20, bg: '#bfdbfe' }, 64) } },
  { c: 'B', poza: 'arata', t: 'Înainte de o schimbare de direcție facem pași mai mărunți și coborâm puțin, cu genunchii îndoiți. Așa nu alunecăm. Și privim mereu încotro mergem, ca să nu ne ciocnim de colegi.', s: { obiecte: [{ k: 'zz', e: '↪️', m: 90, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Vrei să schimbi direcția în fugă. Cum sunt pașii chiar înainte de întoarcere?', var: ['mai mărunți', 'mai lungi', 'pe călcâie'], corect: 'mai mărunți', bine: 'Corect! Pașii mărunți și genunchii îndoiți ne țin echilibrul la întoarcere.', rau: 'Cu pași lungi alunecăm ușor. Înainte de întoarcere facem pași mărunți, cu genunchii îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Săritura are patru faze: elanul, bătaia, zborul și aterizarea. Piciorul de pe care ne desprindem se numește piciorul de bătaie. De obicei e piciorul mai puternic, iar fiecare copil îl descoperă prin încercări.', s: { obiecte: [...FAZE, ...FAZE_IMG] } },
  { c: 'B', poza: 'arata', t: 'Unele sărituri au bătaia pe un picior, ca săritura în lungime cu elan. Altele au bătaia pe ambele picioare, ca săritura în lungime de pe loc. Acolo, elanul e înlocuit de balansul brațelor.', s: { obiecte: [...cu(FAZE, 'z2', { lumina: true, bg: '#bbf7d0' }), ...FAZE_IMG] } },
  { c: 'B', poza: 'arata', t: 'La săritura de pe loc, stăm la linie, cu tălpile depărtate cât umerii. Ducem brațele înapoi și îndoim genunchii. Apoi aruncăm brațele înainte și sus și ne împingem puternic din ambele picioare.', s: { obiecte: PELOC } },
  { c: 'B', q: { text: 'La săritura în lungime de pe loc, ce ne ajută în locul elanului?', var: ['balansul brațelor', 'o alergare scurtă', 'o bancă'], corect: 'balansul brațelor', bine: 'Bravo! Brațele aruncate înainte și sus trag corpul după ele, ca un elan mic.', rau: 'De pe loc nu alergăm înainte. Ne ajută balansul brațelor: înapoi, apoi înainte și sus.' } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe ambele picioare, cu genunchii îndoiți și cu brațele înainte, ca să nu cădem pe spate. Genunchii stau pe direcția vârfurilor și nu se strâng spre interior.', s: { obiecte: [...cu(FAZE, 'z4', { lumina: true, bg: '#bbf7d0' }), ...FAZE_IMG] } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu. Ai sărit de pe loc, iar la aterizare ai pus o mână pe sol, în spatele tălpilor. De unde până unde crezi că se măsoară săritura?', s: { obiecte: MASURA.slice(0, 3) } },
  { c: 'C', poza: 'gandeste', t: 'De la linie până la vârful picioarelor, pentru că acolo am ajuns cel mai departe.' },
  { c: 'B', poza: 'arata', t: 'Ar fi frumos, dar nu! Se măsoară de la linie până la urma cea mai apropiată de linie. Mâna ta e mai aproape decât tălpile, deci măsurăm până la ea. De aceea aterizăm cu brațele înainte.', s: { obiecte: cu(MASURA, 'urm2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai aterizat fără să atingi solul cu mâinile. Până unde se măsoară săritura?', var: ['până la călcâie', 'până la vârfuri', 'până la genunchi'], corect: 'până la călcâie', bine: 'Corect! Călcâiele sunt urma cea mai apropiată de linie, deci măsurăm până la ele.', rau: 'Măsurăm până la urma cea mai apropiată de linie. Când aterizezi pe tălpi, aceea e urma călcâielor.' }, s: { obiecte: MASURA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Iulia a sărit de pe loc un metru și douăzeci de centimetri. După o lună de exersat, a sărit un metru și treizeci și cinci de centimetri. Cu cât a progresat?', s: { obiecte: [{ k: 'iu', e: '🦘', m: 80, x: 312, y: 90 }], creta: ['1 m 20 cm = 120 cm', '1 m 35 cm = 135 cm', '135 cm − 120 cm = ?'], cretaY: 170 } },
  { c: 'C', poza: 'gandeste', t: 'O sută treizeci și cinci minus o sută douăzeci... cincisprezece centimetri!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Iulia își compară săriturile de azi cu ale ei de luna trecută, nu cu ale altora. Fiecare dintre noi progresează în ritmul lui.', s: { obiecte: [{ k: 'iu', e: '🦘', m: 80, x: 312, y: 90 }], creta: ['1 m 20 cm = 120 cm', '1 m 35 cm = 135 cm', '135 cm − 120 cm = 15 cm'], cretaY: 170 } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele acestei lecții. Primele două se întâmplă la aterizare, când suntem grăbiți.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Săriturile de pe o înălțime le facem doar la sală, de pe o bancă joasă, pe saltea, cu profesorul lângă noi. Acasă nu sărim de pe pat, de pe scaun sau de pe scări.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde ai voie să sari de pe o bancă joasă?', var: ['la sală, cu profesorul', 'acasă, pe parchet', 'în curte, pe beton'], corect: 'la sală, cu profesorul', bine: 'Bravo! La sală avem saltea și profesorul e lângă noi. Așa săritura e sigură.', rau: 'De pe bancă sărim doar la sală, pe saltea, cu profesorul lângă noi. Parchetul și betonul sunt tari.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Știi jocul de șotron? E plin de sărituri: pe un picior în căsuțele simple, pe ambele în cele duble. Îl desenăm cu creta pe asfaltul din curte sau din parc, departe de mașini.', s: { obiecte: [...SOTRON, ...LEGENDA] } },
  { c: 'C', poza: 'bucuros', t: 'La căsuțele duble aterizez pe ambele picioare, cu genunchii îndoiți!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și schimbă din când în când piciorul pe care sari, ca să lucreze amândouă la fel. Dacă obosești, faci o pauză și bei apă.', s: { obiecte: cu(SOTRON, ['s4', 's6'], { lumina: true }) } },
  { c: 'B', q: { text: 'În șotron, la o căsuță simplă sari...', rostit: 'În șotron, la o căsuță simplă, cum sari?', var: ['pe un picior', 'pe ambele picioare', 'în genunchi'], corect: 'pe un picior', bine: 'Corect! Căsuța simplă are loc pentru un singur picior. La cele duble aterizăm pe ambele.', rau: 'Căsuța simplă are loc pentru un singur picior. Pe ambele picioare sărim la căsuțele duble.' }, s: { obiecte: cu(SOTRON, ['s1', 's2', 's3', 's5', 's7'], { lumina: true }) } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat despre mers, alergare și săritură.', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, săritură', randuri: ['Mersul: mereu un picior pe sol. Alergarea: are fază de zbor', 'Mers pe vârfuri, pe călcâie, pe marginea tălpii, fandat, lateral', 'Săritura: elan, bătaie, zbor, aterizare', 'De pe loc: balansul brațelor, bătaie pe ambele picioare', 'Aterizăm moale, cu genunchii îndoiți și brațele înainte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La mers un picior e mereu pe sol, la alergare avem faza de zbor. Săritura are patru faze: elan, bătaie, zbor, aterizare. Aterizăm cu genunchii îndoiți și măsurăm până la urma cea mai apropiată de linie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Momentul în care niciun picior nu atinge solul se numește...', null, 'faza de zbor', ['faza de sprijin', 'pasul adăugat'], 'La alergare există o clipă fără sprijin: faza de zbor.'),
    b('Piciorul de pe care ne desprindem la săritură se numește...', null, 'piciorul de bătaie', ['piciorul de elan', 'piciorul de zbor']),
    b('Care este ultima fază a săriturii?', null, 'aterizarea', ['elanul', 'bătaia']),
    // mediu
    e('Mersul pe marginea exterioară a tălpii întărește...', null, 'bolta piciorului', ['brațele', 'gâtul'], 'Mersul pe vârfuri, pe călcâie și pe marginea exterioară a tălpii întărește tălpile și bolta piciorului.'),
    e('Ce variantă de mers ne mută lateral, fără să încrucișăm picioarele?', null, 'pasul adăugat', ['mersul fandat', 'mersul pe călcâie'], 'Cu pasul adăugat ne deplasăm lateral, fără să încrucișăm picioarele.'),
    e('La săritura de pe loc, înainte de desprindere, brațele merg...', null, 'înapoi', ['pe șolduri', 'încrucișate pe piept'], 'Ducem brațele înapoi, îndoim genunchii, apoi aruncăm brațele înainte și sus.'),
    // de gândire
    e('Andrei a sărit 1 m 10 cm, apoi 1 m 28 cm. Cu cât a progresat?', 'Andrei a sărit un metru și zece centimetri, apoi un metru și douăzeci și opt de centimetri. Cu cât a progresat?', '18 cm', ['28 cm', '8 cm'], 'Transformăm în centimetri: o sută douăzeci și opt minus o sută zece egal optsprezece centimetri.'),
    e('Ai aterizat și ai pus mâinile pe sol, în spatele tălpilor. Până unde se măsoară săritura?', null, 'până la urma mâinilor', ['până la vârfuri', 'până la călcâie'], 'Măsurăm de la linie până la urma cea mai apropiată de ea. Aici, urma mâinilor.'),
  ];
}
