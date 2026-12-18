// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): transparență și opacitate – materiale transparente,
// semitransparente și opace; acuarela (pigment fin și un liant care se dizolvă în apă; deschidem tonul cu apă, nu cu alb;
// ud pe uscat și ud pe ud; suprapunerea sau glasarea; rezervarea albului hârtiei); guașa (opacă, mată, deschidem cu alb,
// pictăm deschis peste închis; prea diluată devine semitransparentă, prea groasă se crapă); tempera (opacă, se usucă repede;
// tempera cu ou); exersăm: un apus pe lac, ud pe ud, apoi ud pe uscat, cu detalii de guașă (ca Albrecht Dürer la iepurele
// lui); capcane: albul în acuarelă, straturile frecate, hârtia subțire; aplicăm: vitraliile catedralelor vechi și icoana
// Sfânta Treime a lui Andrei Rublev, în tempera pe lemn – din domeniul public, doar descrise; proiectul „vitraliul din
// hârtie” (foarfecă cu vârf rotunjit, cutterul doar la adult, lipici netoxic). Varianta De bază: cl3-arte-transparenta.
// Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-transparenta-complet', baza: 'cl3-arte-transparenta', titlu: 'Transparență și opacitate: acuarelă, guașă, tempera', icon: '💧', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-transparenta-opacitate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const eticheta = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const HARTIE = '#fffdf7';

// acuarela diluată: cu cât e mai multă apă, cu atât se vede mai mult albul hârtiei
const DILUARE = svg(`<rect width="500" height="100" rx="8" fill="${HARTIE}"/>` + [1, 0.7, 0.45, 0.25, 0.1].map((o, i) => `<rect x="${12 + i * 97}" y="14" width="84" height="72" rx="14" fill="#2563eb" opacity="${o}"/>`).join(''), 500, 100);
// ud pe uscat (margini clare) și ud pe ud (margini moi)
const PETE = svg(
  `<defs><filter id="m" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="440" height="170" rx="8" fill="${HARTIE}"/>` +
    '<path d="M50 90 C50 40 150 35 170 80 C190 130 90 150 50 90 Z" fill="#e11d48" opacity=".75"/>' +
    '<path d="M270 90 C270 40 370 35 390 80 C410 130 310 150 270 90 Z" fill="#e11d48" opacity=".75" filter="url(#m)"/>',
  440, 170,
);
// glasarea: un strat transparent peste altul uscat; unde se suprapun apare o culoare nouă
const GLASARE = svg(
  `<rect width="460" height="170" rx="8" fill="${HARTIE}"/>` +
    '<rect x="20" y="25" width="120" height="120" rx="10" fill="#facc15"/><rect x="90" y="25" width="120" height="120" rx="10" fill="#ef4444" opacity=".85"/><rect x="90" y="25" width="50" height="120" fill="#f97316"/>' +
    '<rect x="250" y="25" width="120" height="120" rx="10" fill="#ef4444" opacity=".85"/><rect x="320" y="25" width="120" height="120" rx="10" fill="#3b82f6" opacity=".85"/><rect x="320" y="25" width="50" height="120" fill="#7c3aed"/>',
  460, 170,
);
// rezervarea albului: un desen cu creion cerat alb respinge acuarela
const REZERVA = svg(
  '<rect width="300" height="200" rx="8" fill="#1d4ed8" opacity=".85"/>' +
    '<g stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"><path d="M40 140 q30 -25 60 0 t60 0 t60 0 t60 0"/><path d="M60 170 q25 -20 50 0 t50 0 t50 0 t50 0"/><circle cx="220" cy="60" r="26"/></g>',
  300, 200,
);
// guașa: stele deschise pictate peste un cer închis, uscat
const GUASA = svg('<rect width="300" height="200" rx="8" fill="#1e3a8a"/>' + [[60, 50], [150, 80], [240, 40], [100, 140], [220, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fde047"/>`).join('') + '<path d="M0 185 H300" stroke="#e0f2fe" stroke-width="18"/>', 300, 200);
// apusul pe lac, în trei etape: cerul ud pe ud, munții ud pe uscat cu sclipirea albă, apoi detaliile de guașă
const APUS = (etapa) => svg(
  `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset=".6" stop-color="#fb7185"/><stop offset="1" stop-color="#f9a8d4"/></linearGradient><filter id="m"><feGaussianBlur stdDeviation="3"/></filter></defs>` +
    `<rect width="300" height="200" rx="8" fill="${HARTIE}"/><rect x="8" y="8" width="284" height="115" fill="url(#c)" filter="url(#m)" opacity=".9"/>` +
    (etapa >= 2 ? '<path d="M8 123 L60 70 L100 105 L150 55 L210 110 L250 80 L292 123 Z" fill="#7c3aed" opacity=".8"/><rect x="8" y="123" width="284" height="69" fill="#6366f1" opacity=".6"/><rect x="60" y="150" width="140" height="5" fill="' + HARTIE + '"/>' : '') +
    (etapa >= 3 ? '<path d="M215 160 h40 l-8 10 h-24 Z" fill="#ffffff"/><path d="M235 160 v-26 l14 22 Z" fill="#ffffff"/><circle cx="40" cy="30" r="3" fill="#fff"/><circle cx="90" cy="22" r="2.5" fill="#fff"/><circle cx="270" cy="28" r="3" fill="#fff"/>' : ''),
  300, 200,
);
// vitraliul din hârtie: rama neagră, ferestre din foiță colorată; unde două foițe se suprapun, apare o culoare nouă
const VITRALIU = svg(
  '<rect width="240" height="240" rx="10" fill="#111827"/>' +
    [['#facc15', 20, 20], ['#ef4444', 125, 20], ['#3b82f6', 20, 125], ['#22c55e', 125, 125]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="95" height="95" fill="${c}" opacity=".85"/>`).join('') +
    // fâșii unde două foițe se suprapun: galben cu albastru, roșu cu galben, albastru cu roșu
    '<rect x="70" y="20" width="45" height="95" fill="#16a34a" opacity=".9"/><rect x="125" y="20" width="45" height="95" fill="#f97316" opacity=".9"/><rect x="20" y="170" width="95" height="45" fill="#7c3aed" opacity=".9"/>' +
    '<path d="M120 20 V220 M20 120 H220" stroke="#111827" stroke-width="10"/>',
  240, 240,
);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm de ce unele culori lasă lumina să treacă prin ele, iar altele o opresc. Pictăm cu acuarelă, guașă și tempera, ca artiștii, și facem chiar un vitraliu.' },
  { c: 'C', poza: 'gandeste', t: 'Un vitraliu? Ca ferestrele colorate din bisericile vechi?' },
  { c: 'B', poza: 'arata', t: 'Exact! Întâi privim materialele din jur. Prin sticla ferestrei vezi totul clar: sticla e transparentă. Prin hârtia de calc vezi doar umbre neclare: ea e semitransparentă. Prin carton nu vezi nimic: cartonul e opac.', s: { obiecte: [['geam', '🪟', 'transparent'], ['calc', '📃', 'semitransparent'], ['cutie', '📦', 'opac']].map(([k, e, l], i) => ({ k, e, l, m: 100, x: 104 + i * 208, y: 170 })) } },
  { c: 'B', q: { text: 'Prin ce material vezi doar umbre neclare?', rostit: null, var: ['hârtia de calc', 'sticla ferestrei', 'cartonul'], corect: 'hârtia de calc', bine: 'Corect! Hârtia de calc lasă să treacă doar o parte din lumină. E semitransparentă.', rau: 'Prin sticlă vezi clar, prin carton nu vezi nimic. Hârtia de calc e la mijloc: semitransparentă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La fel e și cu culorile. Acuarela e făcută din pulbere colorată foarte fină, numită pigment, și dintr-un lipici care se dizolvă în apă. Întinsă subțire, lasă lumina să treacă, să atingă hârtia albă și să se întoarcă la ochii noștri.', s: { obiecte: rand([['acuarela', '🎨', 'pigment fin'], ['apa', '💧', 'apă'], ['hartie', '📄', 'hârtie albă']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De aceea, la acuarelă deschidem tonul cu apă, nu cu alb. Cu cât punem mai multă apă, cu atât se vede mai mult albul hârtiei. Un albastru foarte diluat devine bleu, ca cerul dimineața.', s: { obiecte: [{ k: 'dil', img: DILUARE, m: 540, h: 108, x: 312, y: 150 }, eticheta('d1', 'puțină apă', 100, 250), eticheta('d2', 'multă apă', 524, 250)] } },
  { c: 'B', q: { text: 'La acuarelă, cum facem un ton mai deschis?', rostit: null, var: ['adăugăm apă', 'adăugăm alb', 'adăugăm negru'], corect: 'adăugăm apă', bine: 'Bravo! Apa subțiază stratul, iar albul hârtiei se vede mai mult prin el.', rau: 'La acuarelă, albul îl dă hârtia. Deschidem tonul adăugând apă, ca să se vadă mai mult hârtia.' } },
  { c: 'B', poza: 'arata', t: 'Acuarela are două tehnici de bază. Ud pe uscat: pictăm pe hârtie uscată, iar pata are margini clare. Ud pe ud: întâi udăm hârtia cu apă curată, apoi punem culoarea, care se lățește în margini moi, ca un nor.', s: { obiecte: [{ k: 'pete', img: PETE, m: 480, h: 185, x: 312, y: 160 }, eticheta('p1', 'ud pe uscat', 170, 290), eticheta('p2', 'ud pe ud', 454, 290)] } },
  { c: 'B', q: { text: 'Vrei un cer cu nori pufoși, fără margini tari. Ce tehnică alegi?', rostit: null, var: ['ud pe ud', 'ud pe uscat'], corect: 'ud pe ud', bine: 'Corect! Pe hârtia udă, culoarea se întinde singură și face margini moi, ca norii.', rau: 'Ud pe uscat dă margini clare. Pentru nori pufoși pictăm ud pe ud: culoarea se topește în margini moi.' } },
  { c: 'B', poza: 'arata', t: 'Suprapunerea, numită și glasare, înseamnă să așezi un strat transparent peste altul deja uscat. Roșul peste galben dă portocaliu, iar albastrul peste roșu dă violet. Prin stratul de sus se vede cel de jos.', s: { obiecte: [{ k: 'glas', img: GLASARE, m: 500, h: 185, x: 312, y: 160 }, eticheta('g1', 'galben și roșu', 160, 290), eticheta('g2', 'roșu și albastru', 464, 290)] } },
  { c: 'B', poza: 'arata', t: 'Albul, la acuarelă, îl păstrăm de la început. Locurile albe le ocolim cu pensula sau le desenăm dinainte cu un creion cerat alb, care respinge apa. Pictorii numesc asta rezervarea albului.', s: { obiecte: [{ k: 'rez', img: REZERVA, m: 300, h: 200, x: 312, y: 160 }, eticheta('lr', 'valuri și lună: creion cerat alb', 312, 310)] } },
  { c: 'B', poza: 'arata', t: 'Guașa e opacă: are pigment mult și o pulbere albă care o face să acopere. O folosim groasă, cât o smântână. Peste un fond închis și uscat putem picta culori deschise, iar tonurile deschise le facem cu alb, nu cu apă.', s: { obiecte: [{ k: 'guasa', img: GUASA, m: 300, h: 200, x: 312, y: 160 }, eticheta('lg', 'guașă deschisă peste fond închis', 312, 310)] } },
  { c: 'B', q: { text: 'Cum deschizi un albastru la guașă?', rostit: null, var: ['adaug alb', 'adaug doar apă', 'adaug negru'], corect: 'adaug alb', bine: 'Bravo! Guașa e opacă, așa că albul hârtiei nu se vede prin ea. Tonul îl deschidem cu alb.', rau: 'Prin guașă nu se vede hârtia, deci apa nu ajută prea mult. La guașă deschidem tonul cu alb.' } },
  { c: 'B', poza: 'arata', t: 'Guașa prea diluată își pierde puterea și devine semitransparentă, ca o acuarelă tulbure. Guașa prea groasă se crapă după uscare. Punem apă puțină, cât să curgă de pe pensulă ca o cremă.' },
  { c: 'B', poza: 'arata', t: 'Tempera e și ea opacă, cremoasă, și se usucă repede. Numele ei vine dintr-un cuvânt vechi care înseamnă a amesteca în măsura potrivită. Tempera de azi stă în tuburi, iar cea veche se făcea din pigment amestecat cu gălbenuș de ou.', s: { obiecte: rand([['tub', '🧴', 'tempera de azi'], ['ou', '🥚', 'tempera cu ou']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Care dintre aceste culori sunt opace?', rostit: null, var: ['guașa și tempera', 'acuarela și guașa', 'doar acuarela'], corect: 'guașa și tempera', bine: 'Corect! Guașa și tempera acoperă ce e dedesubt. Acuarela e transparentă.', rau: 'Acuarela e transparentă. Opace, adică acoperitoare, sunt guașa și tempera.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pictăm împreună un apus pe lac. Primul strat îl facem ud pe ud: udăm cerul și lăsăm să curgă galben, apoi roz. Culorile se topesc singure una în alta.', s: { obiecte: [{ k: 'apus', img: APUS(1), m: 330, h: 220, x: 312, y: 170 }, eticheta('la', 'cerul: ud pe ud', 312, 320)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să pictez imediat munții peste cer, cât e încă ud?' },
  { c: 'B', poza: 'arata', t: 'Dacă pictezi munții acum, culoarea lor fuge în cerul ud și se fac pete. Așteptăm să se usuce. Abia apoi pictăm munții violet, ud pe uscat, cu margini clare. Pe lac lăsăm o dungă de hârtie albă: e sclipirea apei.', s: { obiecte: [{ k: 'apus', img: APUS(2), m: 330, h: 220, x: 312, y: 170 }, eticheta('la', 'munții: ud pe uscat', 312, 320)] } },
  { c: 'B', q: { text: 'Ce așteptăm înainte de a picta munții peste cer?', rostit: null, var: ['să se usuce cerul', 'să se ude din nou', 'să se facă noapte'], corect: 'să se usuce cerul', bine: 'Bravo! Pe cerul uscat, munții primesc margini clare și nu se amestecă cu el.', rau: 'Pe hârtia încă udă, culoarea munților s-ar întinde în cer. Așteptăm să se usuce cerul.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, cu guașă albă, punem o bărcuță pe lac și câteva stele. Guașa opacă acoperă acuarela. Așa a lucrat și Albrecht Dürer la iepurele lui: blana e în acuarelă, iar firele cele mai luminoase și mustățile sunt puse cu guașă albă.', s: { obiecte: [{ k: 'apus', img: APUS(3), m: 330, h: 220, x: 312, y: 170 }, eticheta('la', 'detaliile: guașă albă', 312, 320)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi straturile transparente, de la deschis la închis, iar la urmă detaliile opace.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: albul pus în acuarelă. Culoarea devine lăptoasă și își pierde transparența. La acuarelă, pentru deschis folosim apa, iar pentru alb, hârtia.', s: { obiecte: [{ k: 'x1', w: 'acuarelă + alb', box: true, tai: true, bg: '#fecaca', c: INCHIS, m: 26, x: 312, y: 120 }, { k: 'x2', w: 'acuarelă + apă', box: true, bg: '#bbf7d0', c: INCHIS, m: 26, x: 312, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: stratul frecat. Dacă freci mult cu pensula peste un strat, cel de dedesubt se înmoaie și culorile devin noroioase. Suprapunem cel mult două sau trei straturi, cu mișcări ușoare, și numai pe uscat.', s: { obiecte: [{ k: 'x1', w: 'frecat mult: noroios', box: true, tai: true, bg: '#fecaca', c: INCHIS, m: 26, x: 312, y: 120 }, { k: 'x2', w: 'o trecere ușoară, pe uscat', box: true, bg: '#bbf7d0', c: INCHIS, m: 26, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Culorile acuarelei tale s-au făcut noroioase. Ce s-a întâmplat probabil?', rostit: null, var: ['am frecat stratul ud', 'am folosit hârtie groasă', 'am spălat pensula'], corect: 'am frecat stratul ud', bine: 'Corect! Frecat, stratul de dedesubt se amestecă cu cel nou și culorile se murdăresc.', rau: 'Hârtia groasă și pensula curată ajută. Culorile se fac noroioase când frecăm stratul care nu s-a uscat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: hârtia subțire. Acuarela are nevoie de multă apă, iar hârtia subțire se încrețește și se rupe. Folosim hârtie groasă și îi prindem marginile de masă cu bandă de hârtie.', s: { obiecte: [{ k: 'h1', e: '📄', m: 100, x: 312, y: 130 }, eticheta('h2', 'hârtie groasă, cu marginile prinse', 312, 270, 22)] } },
  { c: 'B', q: { text: 'Pe ce hârtie pictezi cu acuarelă?', rostit: null, var: ['pe hârtie groasă', 'pe hârtie de ziar', 'pe hârtie lucioasă'], corect: 'pe hârtie groasă', bine: 'Bravo! Hârtia groasă ține multă apă fără să se încrețească sau să se rupă.', rau: 'Hârtia de ziar se rupe, iar pe cea lucioasă apa alunecă. Pentru acuarelă alegem hârtie groasă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Transparența e iubită de meșteri de sute de ani. În catedralele vechi, ferestrele uriașe sunt vitralii: bucăți de sticlă colorată prinse în benzi de plumb. Când soarele trece prin ele, pe podea apar pete de lumină colorată.', s: { obiecte: [{ k: 'vit', e: '⛪', m: 110, x: 312, y: 150 }, eticheta('lv', 'vitraliu: sticlă colorată în benzi de plumb', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Tempera cu ou are și ea o istorie lungă. Icoana Sfânta Treime, pictată de Andrei Rublev acum aproape șase sute de ani, e lucrată în tempera pe lemn. Straturile ei subțiri și opace își păstrează culorile până azi.', s: { obiecte: [{ k: 'vit', e: '🖼️', m: 110, x: 312, y: 150 }, eticheta('lv', 'Andrei Rublev, Sfânta Treime: tempera pe lemn', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: un vitraliu din hârtie. Decupezi o ramă din carton negru, apoi lipești în ferestrele ei hârtie colorată subțire, numită foiță, care lasă lumina să treacă. Unde două foițe se suprapun, apar culori noi, ca la glasare.', s: { obiecte: [{ k: 'vitr', img: VITRALIU, m: 240, h: 240, x: 312, y: 180 }] } },
  { c: 'B', poza: 'arata', t: 'Decupăm cu foarfeca cu vârful rotunjit. Ferestrele din mijlocul ramei le taie un adult, cu cutterul, pentru că lama e foarte ascuțită. Lipim cu lipici netoxic, iar vitraliul îl prindem pe geam cu bandă adezivă, cu un adult lângă noi.', s: { obiecte: [['foarf', '✂️', 'vârf rotunjit'], ['lip', '🧴', 'lipici netoxic'], ['ad', '🧑‍🏫', 'cutterul: adultul']].map(([k, e, l], i) => ({ k, e, l, m: 90, x: 104 + i * 208, y: 170 })) } },
  { c: 'C', poza: 'bucuros', t: 'Am suprapus o foiță galbenă cu una albastră și a ieșit verde. La soare, pe perete apar pete colorate!', s: { obiecte: [{ k: 'vitr', img: VITRALIU, m: 240, h: 240, x: 312, y: 180 }] } },
  { c: 'B', q: { text: 'Foița galbenă peste cea albastră dă verde. De ce?', rostit: null, var: ['foița e transparentă', 'foița e opacă', 'foița e lucioasă'], corect: 'foița e transparentă', bine: 'Bravo! Lumina trece prin amândouă foițele și culorile lor se suprapun, ca la glasare.', rau: 'Dacă foița ar fi opacă, s-ar vedea doar cea de sus. Pentru că lasă lumina să treacă, culorile se suprapun și dau verde.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alegem între transparent și opac.', s: { obiecte: [], card: { titlu: '⭐ Transparent și opac', randuri: ['Transparent lasă lumina, opacul acoperă', 'Acuarela: deschidem cu apă', 'Ud pe ud: margini moi, ud pe uscat: clare', 'Guașa și tempera: opace, cu alb', 'Lama și fierbintele: doar cu adultul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Acuarela e transparentă: o deschidem cu apă, iar albul e hârtia. Guașa și tempera sunt opace: le deschidem cu alb.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🪟 Prin sticla ferestrei vezi clar. Sticla este...', 'Prin sticla ferestrei vezi clar. Cum este sticla?', 'transparentă', ['opacă', 'mată']),
    b('Cartonul nu lasă lumina să treacă. El este...', null, 'opac', ['transparent']),
    b('La care culoare albul îl dă chiar hârtia?', null, 'la acuarelă', ['la guașă', 'la tempera']),
    // mediu
    e('Udăm întâi hârtia, apoi punem culoarea. Tehnica este...', null, 'ud pe ud', ['ud pe uscat', 'frotaj']),
    e('Pictezi roșu transparent peste galben uscat. Ce culoare apare?', null, 'portocaliu', ['verde', 'gri'], 'Prin stratul de sus se vede cel de jos.'),
    e('Cu ce deschizi tonul la guașă?', null, 'cu alb', ['cu negru', 'cu multă apă']),
    // de gândire
    e('⛵ Vrei o barcă albă peste un lac de acuarelă deja pictat. Ce folosești?', 'Vrei o barcă albă peste un lac de acuarelă deja pictat. Ce folosești?', 'guașă albă', ['acuarelă albă', 'apă curată'], 'Doar o culoare opacă acoperă ce e dedesubt.'),
    e('Cine taie ferestrele ramei de vitraliu cu cutterul?', null, 'un adult', ['copilul', 'colegul de bancă'], 'Ce e ascuțit folosim doar cu un adult.'),
  ];
}
