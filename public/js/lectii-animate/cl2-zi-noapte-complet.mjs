// Matematică și explorarea mediului, clasa a II-a (varianta Completă): De ce se fac zi și noapte – Soarele, sursă de lumină
// și căldură; rotația Pământului în jurul axei (o rotire = o zi întreagă, cam 24 de ore), de la vest spre est; jumătatea
// luminată și jumătatea din umbră; răsăritul și apusul; exersăm: experimentul cu lanterna și abțibildul de pe minge;
// capcanele (Soarele doar pare că se mișcă, ca pomii văzuți din tren; cuvântul „zi” are două înțelesuri; vara ziua e mai
// lungă, iarna mai scurtă; Luna se vede uneori și ziua, stelele sunt ascunse de lumina Soarelui); aplicăm: umbra lungă
// dimineața și seara, scurtă la amiază, animalele de noapte, orele de somn (24 − 10 = 14), noapte în America.
// Varianta De bază: cl2-zi-noapte. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-zi-noapte-complet', baza: 'cl2-zi-noapte', titlu: 'De ce se fac zi și noapte?', icon: '🌗', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-zi-noapte'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c, m = 22) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });

const AXA = [
  { k: 'axa', w: '│', x: 312, y: 180, m: 260, c: '#fca5a5' },
  { k: 'glob', e: '🌍', x: 312, y: 180, m: 150 },
  { k: 'rot', w: '↻', x: 312, y: 180, m: 200, c: '#fef9c3' },
  et('pn', 'Polul Nord', 470, 50, '#bfdbfe'), et('ps', 'Polul Sud', 470, 320, '#e0e7ff'),
];
const CRETA_ROT = { creta: ['o rotire = o zi întreagă = cam 24 de ore'], cretaY: 375 };
// Soarele luminează doar jumătatea dinspre el
const JUMATATI = [
  ob('soare', '☀️', 'Soarele', 90, 180, 100),
  { k: 'raze', w: '〰〰', x: 200, y: 180, m: 40, c: '#fef08a' },
  et('zi', 'ZI', 320, 180, '#fde047', null, 26), et('no', 'NOAPTE', 450, 180, '#1e3a8a', '#ffffff', 26),
];
// experimentul: lanterna, mingea și abțibildul „casa noastră”
const EXP = (abt) => [
  ob('lan', '🔦', 'lanterna = Soarele', 90, 130, 90),
  { k: 'raze', w: '〰〰', x: 195, y: 130, m: 36, c: '#fef08a' },
  ob('min', '⚽', 'mingea = Pământul', 330, 130, 130),
  { k: 'abt', e: '⭐', m: 34, ...abt },
];
const ETAPE = coloanaCuv([['e1', 'intră în lumină: răsare Soarele'], ['e2', 'stă în fața lanternei: amiază'], ['e3', 'intră în umbră: apune Soarele']], 280, { m: 20, bg: '#fef9c3' }, 44);
// umbrele: lungi dimineața și seara, scurte la amiază
const UMBRE = [
  ob('u1', '🧍', 'dimineața', 110, 140, 80), { k: 'd1', w: '▬▬▬▬', x: 110, y: 215, m: 26, c: '#475569' },
  ob('u2', '🧍', 'la amiază', 312, 140, 80), { k: 'd2', w: '▬', x: 312, y: 215, m: 26, c: '#475569' },
  ob('u3', '🧍', 'seara', 514, 140, 80), { k: 'd3', w: '▬▬▬▬', x: 514, y: 215, m: 26, c: '#475569' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg ziua și noaptea: de ce se fac, de ce ni se pare că Soarele umblă pe cer și ce fac viețuitoarele noaptea.' },
  { c: 'C', poza: 'gandeste', t: 'Seara, Soarele coboară și dispare. Unde se duce?' },
  { c: 'B', poza: 'arata', t: 'Soarele nu pleacă de pe cer și nu se stinge. El ne dă mereu lumină și căldură. Noaptea, doar partea noastră de Pământ nu mai primește lumina lui.', s: { obiecte: [ob('soare', '☀️', 'Soarele: lumină și căldură', 160, 170, 120), ob('glob', '🌍', 'Pământul', 460, 170, 120)] } },
  { c: 'B', q: { text: 'De unde vine lumina zilei?', var: ['de la Soare', 'de la Lună', 'de la stele'], corect: 'de la Soare', bine: 'Bravo! Soarele ne dă lumină și căldură. Fără el, pe Pământ ar fi mereu întuneric și frig.', rau: 'Lumina zilei vine de la Soare. Luna nu are lumina ei: ea doar ne trimite înapoi lumina Soarelui.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul se rotește în jurul axei sale, ca un titirez. Axa este o linie închipuită, care trece prin Polul Nord și prin Polul Sud. Nu o vedem, dar Pământul se învârte în jurul ei.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'O rotire completă durează cam douăzeci și patru de ore. Acesta este timpul unei zile întregi. În el, locul în care trăim trece și prin zi, și prin noapte.', s: { obiecte: AXA, ...CRETA_ROT } },
  { c: 'B', poza: 'arata', t: 'Pământul se rotește mereu în același sens, dinspre vest spre est. De aceea, dimineața, Soarele ni se arată întâi la est.', s: { obiecte: [...AXA, et('sens', 'de la vest spre est', 150, 320, '#fed7aa')], ...CRETA_ROT } },
  { c: 'B', q: { text: 'Cât durează o rotire a Pământului în jurul axei?', var: ['o zi întreagă', 'o oră', 'un an'], corect: 'o zi întreagă', bine: 'Corect! O rotire durează o zi întreagă, adică cam douăzeci și patru de ore.', rau: 'O rotire durează o zi întreagă, cam douăzeci și patru de ore. Un an durează drumul Pământului în jurul Soarelui.' } },
  { c: 'B', poza: 'arata', t: 'Soarele luminează doar jumătatea Pământului care stă spre el. Pe jumătatea luminată este zi. Pe jumătatea din umbră este noapte.', s: { obiecte: JUMATATI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Momentul în care Soarele apare dimineața pe cer se numește răsărit. Momentul în care dispare seara se numește apus. Soarele răsare la est și apune la vest.', s: { obiecte: [ob('r1', '🌅', 'răsăritul: la est', 190, 170, 110), ob('r2', '🌇', 'apusul: la vest', 434, 170, 110)] } },
  { c: 'B', q: { text: 'Ce este pe partea Pământului care nu primește lumina Soarelui?', var: ['noapte', 'zi', 'amiază'], corect: 'noapte', bine: 'Bravo! Pe jumătatea din umbră e noapte, iar pe cea luminată e zi.', rau: 'Partea Pământului care nu primește lumina Soarelui este în umbră. Acolo este noapte.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem experimentul cu lanterna, într-o cameră întunecată, împreună cu un adult. Lanterna este Soarele, iar o minge este Pământul. Lipim pe minge un abțibild mic: acolo este casa noastră.', s: { obiecte: EXP({ x: 395, y: 130, l: 'casa noastră' }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să rotesc eu mingea? O învârt încet și urmăresc abțibildul.' },
  { c: 'B', poza: 'arata', t: 'Bine observat! Când abțibildul intră în lumină, la noi răsare Soarele. Când stă în fața lanternei, e amiază. Când intră în umbră, Soarele apune și vine noaptea.', s: { obiecte: [...EXP({ x: 270, y: 130, lumina: true }), ...ETAPE] } },
  { c: 'B', q: { text: 'Abțibildul trece din umbră în lumină. Ce se întâmplă la noi?', var: ['răsare Soarele', 'apune Soarele', 'e miezul nopții'], corect: 'răsare Soarele', bine: 'Corect! Când locul nostru intră în lumină, la noi e răsăritul.', rau: 'Când locul nostru trece din umbră în lumină, la noi răsare Soarele. Apusul e trecerea din lumină în umbră.' } },
  { c: 'B', poza: 'arata', t: 'Dacă am ține mingea nemișcată, abțibildul ar sta mereu în lumină sau mereu în umbră. Ziua și noaptea se schimbă tocmai pentru că Pământul se rotește.', s: { obiecte: EXP({ x: 270, y: 130, l: 'mereu zi?' }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ni se pare că Soarele se plimbă pe cer. Când mergi cu trenul, pomii de afară par să fugă înapoi, deși tu ești cel care se mișcă. La fel, noi ne rotim odată cu Pământul.', s: { obiecte: [ob('tren', '🚆', 'tu, în tren', 190, 170, 110), ob('pom', '🌳', 'pomii par că fug', 434, 170, 110)] } },
  { c: 'B', q: { text: 'Cine se mișcă de fapt, ca să avem zi și noapte?', var: ['Pământul', 'Soarele', 'Luna'], corect: 'Pământul', bine: 'Bravo! Pământul se rotește. Soarele doar pare că se plimbă pe cer, ca pomii văzuți din tren.', rau: 'Se mișcă Pământul, care se rotește în jurul axei. Soarele doar pare că se plimbă pe cer.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul zi are două înțelesuri. O zi întreagă are douăzeci și patru de ore și cuprinde și ziua, și noaptea. Ziua, partea luminată, este doar o bucată din ea.', s: { obiecte: [et('zt', 'o zi întreagă = cam 24 de ore', 312, 110, '#e9d5ff', null, 24), et('zz', 'ziua: lumină', 190, 220, '#fde047'), et('zn', 'noaptea: întuneric', 434, 220, '#1e3a8a', '#ffffff')] } },
  { c: 'B', poza: 'arata', t: 'Vara, partea luminată ține mai mult, iar noaptea e scurtă. Iarna e invers: se întunecă devreme și noaptea e lungă. Dar o zi întreagă are tot cam douăzeci și patru de ore.', s: { obiecte: [ob('va', '🌞', 'vara', 190, 140, 90), ob('ia', '❄️', 'iarna', 434, 140, 90), et('vz', 'ziua lungă', 190, 260, '#fde047'), et('iz', 'ziua scurtă', 434, 260, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Luna nu apare doar noaptea. Uneori o vedem și ziua, palidă pe cerul albastru. Iar stelele sunt pe cer și ziua, dar lumina Soarelui este atât de puternică, încât nu le vedem.', s: { obiecte: rand([['lu', '🌙', 'Luna: uneori și ziua'], ['st', '✨', 'stelele: ascunse de lumină']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'De ce nu vedem stelele ziua?', var: ['lumina Soarelui le ascunde', 'stelele pleacă', 'stelele se sting'], corect: 'lumina Soarelui le ascunde', bine: 'Corect! Stelele rămân pe cer, dar lumina puternică a Soarelui le acoperă.', rau: 'Stelele nu pleacă și nu se sting. Ziua, lumina puternică a Soarelui le ascunde.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Umbra ne arată și ea cum pare să umble Soarele. Dimineața și seara, Soarele e jos și umbra ta e lungă. La amiază, Soarele e cel mai sus, iar umbra e cea mai scurtă.', s: { obiecte: UMBRE } },
  { c: 'B', q: { text: 'Când este umbra ta cea mai scurtă?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Bravo! La amiază Soarele e cel mai sus pe cer, așa că umbra e cea mai scurtă.', rau: 'Umbra e cea mai scurtă la amiază, când Soarele e cel mai sus. Dimineața și seara, umbra e lungă.' } },
  { c: 'B', poza: 'arata', t: 'Unele animale dorm ziua și ies noaptea după hrană: bufnița, liliacul și ariciul. Ele sunt animale de noapte. Noi, oamenii, învățăm și ne jucăm ziua, iar noaptea ne odihnim.', s: { obiecte: rand([['a1', '🦉', 'bufnița'], ['a2', '🦇', 'liliacul'], ['a3', '🦔', 'ariciul']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Copiii de vârsta ta au nevoie de cam zece ore de somn. Dacă dormi zece ore dintr-o zi întreagă, câte ore îți rămân pentru școală, joacă și masă?', s: { obiecte: [ob('pat', '🛏️', 'somn: 10 ore', 312, 150, 120)], creta: ['24 − 10 = ?'], cretaY: 320 } },
  { c: 'B', q: { text: '24 − 10 = ?', rostit: 'Douăzeci și patru minus zece. Câte ore rămân?', var: [14, 16, 12], corect: 14, bine: 'Corect! Douăzeci și patru minus zece fac paisprezece. Îți rămân paisprezece ore.', rau: 'Din douăzeci și patru de ore scădem zece ore de somn. Rămân paisprezece ore.' } },
  { c: 'B', poza: 'arata', t: 'Când noi ne trezim dimineața, în America este încă noapte. Partea aceea a Pământului se află atunci în umbră, iar copiii de acolo dorm.', s: { obiecte: [ob('ro', '🏫', 'la noi: dimineață', 190, 160, 100), ob('am', '🌃', 'în America: noapte', 434, 160, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Deci Soarele nu pleacă nicăieri. Pământul se învârte și ne duce prin zi și prin noapte!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte de ce se fac zi și noapte.', s: { obiecte: [], card: { titlu: '⭐ Ziua și noaptea', randuri: ['Pământul se rotește în jurul axei sale.', 'O rotire durează o zi întreagă, cam 24 de ore.', 'Partea luminată are zi, cealaltă are noapte.', 'Soarele răsare la est și apune la vest.', 'Doar ni se pare că Soarele umblă pe cer.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pământul se rotește în jurul axei sale într-o zi întreagă. Partea luminată de Soare are zi, cealaltă are noapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('De ce se fac zi și noapte?', null, 'Pământul se rotește', ['Soarele se stinge', 'Luna acoperă Soarele']),
    b('Ce ne dă Soarele?', null, 'lumină și căldură', ['ploaie și vânt', 'zăpadă'], 'Soarele este sursa de lumină și de căldură pentru Pământ.'),
    b('Unde răsare Soarele?', null, 'la est', ['la vest'], 'Soarele răsare la est, dimineața, și apune la vest, seara.'),
    // mediu
    e('Cum se numește linia închipuită în jurul căreia se rotește Pământul?', null, 'axa', ['umbra', 'raza'], 'Axa Pământului trece prin Polul Nord și prin Polul Sud.'),
    e('Când este umbra cea mai lungă?', null, 'dimineața și seara', ['la amiază'], 'Când Soarele e jos pe cer, umbra e lungă. La amiază e cea mai scurtă.'),
    e('Soarele pare că se plimbă pe cer. Cine se mișcă de fapt?', null, 'Pământul', ['Soarele', 'norii'], 'Pământul se rotește, iar noi ne rotim odată cu el.'),
    // de gândire
    e('O zi întreagă are 24 de ore. Dormi 9 ore. Câte ore ești treaz?', 'O zi întreagă are douăzeci și patru de ore. Dormi nouă ore. Câte ore ești treaz?', 15, [13, 33], 'Scade orele de somn din douăzeci și patru de ore.'),
    e('De ce nu vedem stelele ziua?', null, 'lumina Soarelui le ascunde', ['stelele pleacă', 'stelele dorm'], 'Stelele rămân pe cer, dar lumina Soarelui e mult mai puternică.'),
  ];
}
