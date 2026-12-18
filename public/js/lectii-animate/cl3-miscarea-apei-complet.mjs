// Științe ale naturii, clasa a III-a (varianta Completă): Mișcarea apei pe suprafața Pământului – ce se întâmplă cu apa
// de ploaie (evaporare, infiltrare, scurgere); apa curge la vale, în orice direcție; izvor, pârâu, râu, fluviu; ape
// curgătoare și ape stătătoare; părțile râului (izvor, albie, maluri, malul drept și stâng, confluență, afluent, vărsare),
// delta; viteza apei după pantă (cascade, meandre); apa mare primăvara și inundațiile; eroziunea, transportul și depunerea;
// exersăm: râul din tava cu nisip; capcanele (râurile nu curg toate spre sud, valurile au altă cauză decât fluxul,
// curenții oceanici); aplicăm: drumul Dunării și afluenții ei, barajul și hidrocentrala, siguranța lângă ape.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-miscarea-apei-complet', baza: 'cl3-miscarea-apei', titlu: 'Mișcarea apei: de la izvor la mare', icon: '🏞️', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-miscarea-apei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PLOAIE = [ob('pl', '🌧️', 'ploaia', 312, 60, 80), ob('ev', '♨️', 'se evaporă', 130, 210, 70), ob('in', '🟫', 'intră în pământ', 312, 230, 70), ob('sc', '🏞️', 'se scurge la vale', 494, 210, 70)];
// drumul apei, în trepte, de sus (munte) în jos (mare)
const DRUM = [
  ob('mu', '⛰️', '', 80, 70, 80),
  et('d1', 'izvorul', 190, 70), et('d2', 'pârâul', 290, 140), et('d3', 'râul', 380, 210), et('d4', 'fluviul', 470, 280),
  ob('ma', '🌊', 'marea', 565, 345, 66),
  { k: 'sg', w: '↘', x: 140, y: 210, m: 70, c: '#2563eb' },
];
const APE = [et('h1', 'APE CURGĂTOARE', 160, 70, '#bfdbfe', 24), et('h2', 'APE STĂTĂTOARE', 464, 70, '#bbf7d0', 24), et('a1', 'pâraie, râuri, fluvii', 160, 150, '#f8fafc'), et('a2', 'lacuri, iazuri, bălți', 464, 150, '#f8fafc'), ob('ae', '🏞️', '', 160, 260, 90), ob('be', '🦆', '', 464, 260, 90)];
const PARTI = [
  et('r1', 'izvorul: locul de unde pornește', 312, 50),
  et('r2', 'albia: drumul pe care curge', 312, 105),
  et('r3', 'malurile: marginile albiei', 312, 160),
  et('r4', 'malul drept / stâng: privind în sensul apei', 312, 215, '#fde68a', 20),
  et('r5', 'confluența: locul unde se unesc două râuri', 312, 270, '#bbf7d0', 20),
  et('r6', 'afluentul: râul care se varsă în altul', 312, 325, '#bbf7d0', 20),
  et('r7', 'vărsarea: locul unde se termină râul', 312, 380, '#bbf7d0', 20),
];
const MALURI = [ob('pd', '🌉', 'tu, pe pod', 312, 120, 100), { k: 'sens', w: '⬇ sensul apei ⬇', x: 312, y: 230, m: 26, c: '#2563eb' }, et('ms', 'malul stâng', 140, 300, '#fde68a', 24), et('md', 'malul drept', 484, 300, '#fde68a', 24)];
const DELTA = [ob('dl', '🌿', 'Delta Dunării', 200, 140, 100), et('b1', 'Chilia', 450, 90, '#bfdbfe', 24), et('b2', 'Sulina', 450, 160, '#bfdbfe', 24), et('b3', 'Sfântu Gheorghe', 450, 230, '#bfdbfe', 24), et('mn', 'se varsă în Marea Neagră prin trei brațe', 312, 330, '#f8fafc', 20)];
const MUNTE_CAMPIE = [
  ob('m1', '🏔️', '', 170, 90, 90), et('m1a', 'pantă mare: curge repede', 170, 190, '#fecdd3', 20), et('m1b', 'cascade, vâltori', 170, 250, '#fecdd3', 20),
  ob('m2', '🌾', '', 454, 90, 90), et('m2a', 'teren neted: curge încet', 454, 190, '#bbf7d0', 20), et('m2b', 'curbe largi: meandre', 454, 250, '#bbf7d0', 20),
];
const PRIMAVARA = [ob('z', '🏔️', 'zăpada se topește', 140, 140, 80), ob('p', '🌧️', 'ploi mari', 312, 140, 80), ob('i', '🌊', 'râul iese din albie', 484, 140, 80), et('inu', 'inundația', 312, 300, '#fecaca', 26)];
const EROZIUNE = [ob('p1', '🪨', 'piatră colțuroasă', 110, 120, 76), ob('p2', '⚪', 'pietricică rotundă', 260, 120, 76), ob('v', '🏞️', 'valea săpată de râu', 460, 120, 90), et('er', 'EROZIUNEA: apa roade încet rocile', 312, 290, '#fde68a', 24)];
const CARA = [et('c1', 'roade: eroziunea', 312, 90, '#fde68a', 24), et('c2', 'cară: nisip, pietriș, mâl', 312, 180, '#bfdbfe', 24), et('c3', 'lasă jos unde încetinește', 312, 270, '#bbf7d0', 24)];
const TAVA = [ob('tv', '🟨', 'tavă cu nisip ud', 312, 190, 130), ob('cr', '📚', 'carte sub un capăt', 120, 260, 70), ob('cn', '🫗', 'apă din cană', 140, 100, 70)];
const VALURI = [ob('vt', '🌬️', 'vântul: valurile', 150, 140, 90), ob('lu', '🌙', 'Luna: fluxul și refluxul', 470, 140, 90), et('t', 'cauze diferite!', 312, 300, '#fde68a', 26)];
const CURENTI = [ob('oc', '🌊', 'curenții oceanici', 200, 150, 100), ob('eu', '🌍', 'apă caldă spre Europa', 424, 150, 100)];
const DUNAREA = [
  et('d0', 'DUNĂREA: aproape 3000 km, prin 10 țări', 312, 50, '#fde68a', 22),
  et('i', 'izvorăște: munții Pădurea Neagră, Germania', 312, 120, '#f8fafc', 20),
  et('a', 'afluenți la noi: Jiul, Oltul, Argeșul, Siretul, Prutul', 312, 190, '#bbf7d0', 18),
  et('v', 'se varsă: Marea Neagră, prin Delta Dunării', 312, 260, '#bfdbfe', 20),
];
const BARAJ = [ob('bj', '🏞️', 'barajul și lacul Vidraru', 200, 150, 100), ob('hc', '⚡', 'hidrocentrala', 424, 150, 100), et('ag', 'pe râul Argeș', 312, 300, '#f8fafc', 22)];
const SIGURANTA = [ob('s1', '🚫', 'nu pe malurile înalte', 140, 150, 76), ob('s2', '🌊', 'nu lângă râul umflat', 312, 150, 76), ob('s3', '🛟', 'înot doar păzit, cu adult', 484, 150, 76)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că apa face un drum întreg în natură: se evaporă, formează nori și cade ca ploaie. Azi urmărim ce face apa după ce ajunge pe pământ și cum se mișcă în râuri, lacuri și mări.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'gandeste', t: 'Ploaia de ieri a făcut o băltoacă în fața blocului. Apa aceea pleacă undeva?' },
  { c: 'B', poza: 'arata', t: 'Da! O parte se evaporă, o parte intră în pământ, iar o parte se scurge la vale, spre pâraie și râuri. Apa de pe uscat pornește mereu într-o călătorie spre mare.', s: { obiecte: PLOAIE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Apa curge întotdeauna de sus în jos, din locurile înalte spre cele joase, pentru că Pământul o trage în jos. Spunem că apa curge la vale. Un râu poate curge spre est, spre nord sau în orice altă parte, atâta timp cât coboară.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Apa care a intrat în pământ trece încet printre roci și iese la suprafață printr-un izvor. Firul de apă de la izvor devine pârâu. Pâraiele se unesc în râuri, iar râurile mari, care se varsă într-o mare sau într-un ocean, se numesc fluvii.', s: { obiecte: cu(DRUM, ['d1', 'd2', 'd3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este ordinea corectă, de sus în jos?', var: ['izvor, pârâu, râu', 'râu, izvor, pârâu', 'pârâu, râu, izvor'], corect: 'izvor, pârâu, râu', bine: 'Bravo! Apa pornește de la izvor, devine pârâu, apoi râu, iar râul mare se varsă în mare.', rau: 'Totul începe la izvor. Firul de apă devine pârâu, iar pâraiele unite formează un râu.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Pâraiele, râurile și fluviile sunt ape curgătoare. Lacurile, iazurile și bălțile, în care apa stă aproape pe loc, sunt ape stătătoare. Dar și în ele apa se mișcă puțin, împinsă de vânt.', s: { obiecte: APE } },
  { c: 'B', poza: 'arata', t: 'Un râu are părți cu nume. Locul de unde pornește este izvorul, drumul pe care curge este albia, iar marginile albiei sunt malurile. Locul unde se termină râul se numește vărsare.', s: { obiecte: PARTI.filter((o) => ['r1', 'r2', 'r3', 'r7'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Locul unde două râuri se unesc se numește confluență. Râul care se varsă în altul este afluent. Iar malurile au și ele nume: când privești în sensul în care curge apa, malul din dreapta ta este malul drept, iar cel din stânga, malul stâng.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Stai pe pod și privești în sensul în care curge apa. Malul din stânga ta este:', var: ['malul stâng', 'malul drept'], corect: 'malul stâng', bine: 'Corect! Privind în sensul apei, malul stâng e la stânga ta, iar malul drept la dreapta.', rau: 'Malurile se numesc privind în sensul în care curge apa. Atunci malul din stânga ta este malul stâng.' }, s: { obiecte: MALURI } },
  { c: 'B', poza: 'arata', t: 'Unele fluvii se despart la vărsare în mai multe brațe, care formează o deltă. Dunărea se varsă în Marea Neagră prin Delta Dunării, cu trei brațe: Chilia, Sulina și Sfântu Gheorghe.', s: { obiecte: DELTA } },
  { c: 'B', poza: 'arata', t: 'Cât de repede curge apa depinde de pantă. La munte, panta e mare: apa curge repede, face cascade și vâltori. La câmpie, terenul e aproape neted: apa curge încet și face curbe largi, numite meandre.', s: { obiecte: MUNTE_CAMPIE } },
  { c: 'B', poza: 'arata', t: 'Un râu nu are mereu aceeași cantitate de apă. Primăvara, când se topește zăpada, și după ploi mari, apa crește și curge mai repede. Uneori iese din albie și acoperă câmpuri și case: aceasta este o inundație.', s: { obiecte: PRIMAVARA } },
  { c: 'B', q: { text: 'Când au râurile, de obicei, mai multă apă?', var: ['primăvara', 'vara, pe secetă', 'iarna, pe ger'], corect: 'primăvara', bine: 'Bravo! Primăvara se topește zăpada de pe munți și plouă mult, așa că râurile cresc.', rau: 'Pe secetă și pe ger, râurile primesc puțină apă. Primăvara, zăpada topită și ploile umplu râurile.' } },
  { c: 'B', poza: 'arata', t: 'Apa în mișcare are putere. Ea rostogolește pietrele până le tocește colțurile, roade malurile și sapă văi adânci. Această roadere înceată a rocilor se numește eroziune. Cheile Bicazului au fost săpate în stâncă de râul Bicaz, în foarte mulți ani.', s: { obiecte: EROZIUNE } },
  { c: 'B', poza: 'arata', t: 'Apa nu doar roade, ci și cară. Râul duce cu el nisip, pietriș și mâl. Acolo unde încetinește, le lasă jos. Așa se formează plajele de nisip de pe malul râului și, încet, chiar și delta.', s: { obiecte: CARA } },
  { c: 'B', q: { text: 'Cum se numește roaderea rocilor de către apă?', var: ['eroziune', 'evaporare', 'confluență'], corect: 'eroziune', bine: 'Corect! Prin eroziune, apa rotunjește pietrele și sapă văi.', rau: 'Evaporarea e trecerea apei în vapori, iar confluența e locul unde se unesc râurile. Roaderea rocilor este eroziunea.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem un râu în miniatură, afară sau în cadă, cu un adult. Pui nisip ud într-o tavă și ridici un capăt al ei pe o carte. Apoi torni încet apă dintr-o cană, în partea de sus.', s: { obiecte: TAVA } },
  { c: 'C', poza: 'gandeste', t: 'Apa coboară spre capătul de jos și își sapă un șanț în nisip. Și duce nisipul cu ea!' },
  { c: 'B', q: { text: 'Mai pui două cărți sub tavă, ca panta să fie mai mare. Cum va curge apa?', var: ['mai repede', 'mai încet', 'la fel'], corect: 'mai repede', bine: 'Bravo! Cu cât panta e mai mare, cu atât apa curge mai repede și sapă un șanț mai adânc, ca la munte.', rau: 'Panta mai mare face apa să curgă mai repede, exact ca la munte. Și șanțul se adâncește.' }, s: { obiecte: TAVA } },
  { c: 'B', poza: 'bucuros', t: 'Ai văzut în tavă eroziunea și transportul. Jos, unde apa încetinește, nisipul se adună grămadă, ca la vărsarea unui fluviu. La final, speli tava și mâinile.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mulți cred că râurile curg toate spre sud, pentru că pe hartă sudul e jos. Nu e așa! Apa curge doar la vale, spre locurile mai joase. Dunărea, de exemplu, curge mai ales spre est, către Marea Neagră.' },
  { c: 'B', q: { text: 'Ce hotărăște încotro curge un râu?', var: ['panta terenului', 'punctul cardinal', 'vântul'], corect: 'panta terenului', bine: 'Corect! Apa curge mereu la vale, în orice direcție coboară terenul.', rau: 'Apa nu caută un punct cardinal. Ea curge acolo unde terenul coboară: panta hotărăște drumul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: valurile și fluxul au cauze diferite. Valurile sunt ridicate de vânt. Fluxul și refluxul, adică urcarea și retragerea apei la țărmul oceanului, sunt produse mai ales de Lună și se repetă de obicei de două ori pe zi.', s: { obiecte: VALURI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: apa mării se mișcă și acolo unde nu vedem. Curenții oceanici sunt ca niște râuri uriașe în mijlocul oceanului. Curentul Golfului duce apă caldă spre Europa și face iernile mai blânde pe țărmurile din vest.', s: { obiecte: CURENTI } },
  { c: 'B', q: { text: 'Ce produce fluxul și refluxul?', var: ['mai ales Luna', 'vântul', 'peștii'], corect: 'mai ales Luna', bine: 'Bravo! Luna trage ușor apa oceanului spre ea, iar apa urcă și coboară la țărm.', rau: 'Vântul ridică valuri, dar fluxul și refluxul sunt produse mai ales de Lună.' }, s: { obiecte: VALURI } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să urmărim un fluviu adevărat: Dunărea. Izvorăște din munții Pădurea Neagră, din Germania, și curge aproape trei mii de kilometri, prin zece țări. La noi primește afluenți precum Jiul, Oltul, Argeșul, Siretul și Prutul, apoi se varsă în Marea Neagră.', s: { obiecte: DUNAREA } },
  { c: 'B', q: { text: 'Oltul se varsă în Dunăre. Ce este Oltul pentru Dunăre?', var: ['un afluent', 'un izvor', 'o deltă'], corect: 'un afluent', bine: 'Corect! Un râu care se varsă în altul este afluentul lui.', rau: 'Izvorul e începutul unui râu, iar delta e la vărsare. Oltul, care se varsă în Dunăre, este un afluent.' }, s: { obiecte: cu(DUNAREA, 'a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii folosesc puterea apei. Pe râul Argeș, un baraj a oprit apa și a format lacul Vidraru. Apa care coboară de la baraj învârte turbinele unei hidrocentrale, care produce curent electric.', s: { obiecte: BARAJ } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță: apa care curge repede e mai puternică decât pare. Nu ne jucăm pe malurile înalte sau lângă un râu umflat după ploaie. Intrăm în apă doar în locuri păzite și numai cu un adult.', s: { obiecte: SIGURANTA } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Apa coboară de la izvor spre mare, roade și cară pietrele, iar marea se mișcă prin valuri, flux și curenți.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se mișcă apa pe suprafața Pământului.', s: { obiecte: [], card: { titlu: '⭐ Mișcarea apei', randuri: ['Apa curge la vale: izvor, pârâu, râu, fluviu, mare sau ocean.', 'Râul are izvor, albie, maluri și vărsare. Afluentul se varsă în alt râu.', 'La munte apa curge repede, la câmpie încet și face meandre.', 'Prin eroziune, apa roade rocile, apoi cară nisipul și îl lasă unde încetinește.', 'Vântul face valuri, Luna produce fluxul și refluxul, iar în ocean curg curenți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa curge la vale, de la izvor spre mare. La munte curge repede, la câmpie încet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc lacurile și bălțile?', null, 'ape stătătoare', ['ape curgătoare', 'izvoare'], 'Râurile sunt ape curgătoare. Lacurile și bălțile sunt ape stătătoare.'),
    b('Încotro curge apa unui râu?', null, 'la vale', ['la deal', 'în cerc']),
    b('Cum se numesc curbele largi ale unui râu de câmpie?', null, 'meandre', ['cascade', 'delte'], 'La câmpie apa curge încet și face curbe largi, numite meandre.'),
    // mediu
    e('Cum se numește locul unde se unesc două râuri?', null, 'confluență', ['izvor', 'deltă'], 'Confluența este locul unde două râuri se unesc.'),
    e('Prin câte brațe se varsă Dunărea în Marea Neagră?', null, 'trei', ['două', 'cinci'], 'Brațele Dunării sunt Chilia, Sulina și Sfântu Gheorghe.'),
    e('Unde lasă râul nisipul pe care îl cară?', null, 'unde curge încet', ['unde curge repede', 'la izvor'], 'Apa care încetinește nu mai poate căra nisipul și îl lasă jos.'),
    // de gândire
    e('Un pârâu coboară de pe un munte înalt, altul pe o câmpie. Care are apa mai repede?', null, 'cel de munte', ['cel de câmpie', 'sunt la fel'], 'Cu cât panta e mai mare, cu atât apa curge mai repede.'),
    e('Mergi pe mal în sensul în care curge apa, iar râul e la dreapta ta. Pe ce mal ești?', null, 'malul stâng', ['malul drept'], 'Privind în sensul apei, malul stâng e în stânga râului. Dacă râul e la dreapta ta, tu ești pe malul stâng.'),
  ];
}
