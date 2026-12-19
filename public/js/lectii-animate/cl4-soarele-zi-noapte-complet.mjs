// Științe ale naturii, clasa a IV-a (varianta Completă): Soarele – sursă de căldură și lumină și mișcările Pământului, pe larg:
// viteza Pământului pe orbită (cam 30 km pe secundă), corp luminos și corp luminat, ce face Soarele pentru viață (hrana plantelor,
// circuitul apei, vântul), mișcarea de rotație (axa, polii, de la vest spre est, cam 24 de ore), modelul cu lanterna și globul
// (răsărit, amiază, apus, miezul nopții), mișcarea de revoluție (orbita, 365 de zile și un sfert); exersăm: tabelul celor două
// mișcări, anul bisect (366 de zile, 29 februarie); capcanele (mișcarea aparentă a Soarelui, rotație ≠ revoluție, cea mai caldă
// și cea mai rece parte a zilei, ochelarii de soare și eclipsa); aplicăm: ceasul cu umbră, răsăritul la Constanța și la Timișoara,
// ziua și noaptea în alte țări. Anotimpurile: altă lecție. Varianta De bază: cl4-soarele-zi-noapte. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-soarele-zi-noapte-complet', baza: 'cl4-soarele-zi-noapte', titlu: 'Soarele și mișcările Pământului: ziua și noaptea', icon: '🌗', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-soarele-zi-noapte'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

// orbita: puncte pe o elipsă în jurul Soarelui
const orbita = () => Array.from({ length: 16 }, (_, i) => ({ k: `o${i}`, w: '•', m: 16, c: '#94a3b8', x: Math.round(312 + 230 * Math.cos((i * Math.PI) / 8)), y: Math.round(185 + 130 * Math.sin((i * Math.PI) / 8)) }));
const ORBITA = [...orbita(), ob('soare', '☀️', 'Soarele', 312, 185, 100), ob('pm', '🌍', 'Pământul', 542, 185, 50)];

const LUMINOS = [
  et('h1', 'CORPURI LUMINOASE', 160, 50, '#fde68a', 20), et('h2', 'CORPURI LUMINATE', 464, 50, '#e9d5ff', 20),
  ob('l1', '☀️', 'Soarele', 90, 140, 64), ob('l2', '✨', 'stelele', 160, 230, 56), ob('l3', '🔥', 'focul', 230, 140, 56), ob('l4', '💡', 'becul aprins', 160, 320, 50),
  ob('d1', '🌕', 'Luna', 394, 140, 60), ob('d2', '🔴', 'planeta Marte', 534, 140, 44), ob('d3', '📖', 'cartea', 394, 260, 56), ob('d4', '🌳', 'copacul', 534, 260, 56),
];
const VIATA = [
  ob('soare', '☀️', '', 312, 55, 70),
  ob('v1', '🌱', 'hrana plantelor', 90, 190, 64), ob('v2', '💧', 'apa se evaporă: nori, ploaie', 312, 190, 64), ob('v3', '🌬️', 'aerul încălzit: vântul', 534, 190, 64),
  et('vv', 'Lumina și căldura Soarelui pun în mișcare viața de pe Pământ.', 312, 330, '#fde68a', 17),
];
const AXA = [
  { k: 'axa', w: '│', x: 250, y: 185, m: 260, c: '#fca5a5' },
  ob('glob', '🌍', '', 250, 185, 150),
  { k: 'rot', w: '↻', x: 250, y: 185, m: 200, c: '#fef9c3' },
  et('pn', 'Polul Nord', 250, 30, '#bfdbfe', 18), et('ps', 'Polul Sud', 250, 345, '#e0e7ff', 18),
  et('a1', 'axa: linie închipuită', 490, 110, '#fecdd3', 18), et('a2', 'de la vest spre est', 490, 180, '#bbf7d0', 18), et('a3', 'o rotație: cam 24 de ore', 490, 250, '#fde68a', 18),
];
// modelul cu lanterna și globul; `stea` = locul steluței lipite pe România
const MODEL = (stea, alt = []) => [
  ob('lan', '🔦', 'lanterna = Soarele', 80, 140, 90),
  { k: 'raze', w: '〰〰', x: 185, y: 140, m: 36, c: '#fef08a' },
  ob('glob', '🌍', 'globul = Pământul', 360, 140, 150),
  { k: 'stea', e: '⭐', m: 30, ...stea },
  ...alt,
];
const MOMENTE = [
  et('t1', 'intră în lumină: RĂSĂRIT', 160, 300, '#fed7aa', 17), et('t2', 'în fața lanternei: AMIAZĂ', 464, 300, '#fde047', 17),
  et('t3', 'intră în umbră: APUS', 160, 355, '#fecdd3', 17), et('t4', 'în mijlocul umbrei: MIEZUL NOPȚII', 464, 355, '#1e3a8a', 17, '#ffffff'),
];
const REVOLUTIE = [...ORBITA, et('r1', 'orbita: aproape un cerc', 312, 30, '#f8fafc', 18), et('r2', 'un ocol: 365 de zile și un sfert', 312, 370, '#fde68a', 18)];
const MODEL_AN = [...ORBITA, { k: 'rot', w: '↻', x: 542, y: 185, m: 80, c: '#fef9c3' }, et('r1', 'mergem pe cerc și rotim globul', 312, 30, '#f8fafc', 18), et('r2', 'un ocol: cam 365 de rotații', 312, 370, '#fde68a', 18)];
const XT = [85, 225, 385, 545];
const rnd = (i, cel, bg = '#f8fafc', m = 15) => cel.map((w, j) => et(`c${i}${j}`, w, XT[j], 70 + i * 75, bg, m));
const TABEL = (plin) => [
  ...rnd(0, ['mișcarea', 'în jurul a ce?', 'cât durează?', 'ce ne dă?'], '#bfdbfe'),
  ...rnd(1, ['ROTAȚIA', plin ? 'axei' : '?', plin ? 'cam 24 de ore' : '?', plin ? 'ziua și noaptea' : '?'], '#bbf7d0'),
  ...rnd(2, ['REVOLUȚIA', plin ? 'Soarelui' : '?', plin ? '365 de zile și 1/4' : '?', plin ? 'anul' : '?'], '#fde68a'),
];
const CRETA_BISECT = { creta: ['în fiecare an: 365 de zile + un sfert de zi', 'după 4 ani: 4 sferturi = o zi întreagă', 'anul bisect: 366 de zile (29 februarie)'], cretaY: 270 };
const ROATA = [ob('ro', '🎡', 'ROtația: ca o ROată, pe loc', 160, 150, 100), ob('rv', '🔄', 'REVOLUȚIA: drumul în jurul Soarelui', 460, 150, 100), et('rz', 'o zi = o rotație, nu o revoluție', 312, 310, '#fecdd3', 22)];
const TREN = [ob('tr', '🚆', 'tu, în tren', 170, 140, 110), ob('pm', '🌳', 'copacii par că fug', 450, 140, 110), et('tz', 'Soarele doar PARE că se mișcă pe cer.', 312, 300, '#fde68a', 20)];
const CALD = [
  ob('c1', '🌅', 'înainte de răsărit: cel mai rece', 110, 140, 76), ob('c2', '☀️', 'amiază: Soarele cel mai sus', 312, 140, 76), ob('c3', '🌡️', 'după-amiaza: cel mai cald', 514, 140, 76),
  et('cz', 'Solul și aerul se încălzesc treptat, ca o oală pe foc.', 312, 300, '#bbf7d0', 18),
];
const ECLIPSA = [
  ob('e1', '🕶️', 'ochelari de soare', 100, 120, 64, { tai: true }), ob('e2', '🔭', 'binoclu, lupă', 240, 120, 64, { tai: true }),
  ob('e3', '🥽', 'ochelari speciali de eclipsă', 400, 120, 64), ob('e4', '📄', 'proiecția pe o foaie', 540, 120, 64),
  et('ez', 'Doar cu un adult și cu spatele la Soare, la proiecție.', 312, 290, '#fecdd3', 18),
];
const UMBRA = [
  ob('b0', '🌞', '', 312, 40, 50),
  ob('b1', '🪵', 'bățul', 312, 200, 60),
  { k: 'u1', w: '▬▬▬', x: 190, y: 250, m: 22, c: '#475569', l: 'dimineața' }, { k: 'u2', w: '▬', x: 312, y: 250, m: 22, c: '#475569', l: 'amiaza' }, { k: 'u3', w: '▬▬▬', x: 434, y: 250, m: 22, c: '#475569', l: 'seara' },
  et('bz', 'Umbra se mută pentru că Pământul se rotește.', 312, 350, '#bbf7d0', 18),
];
const TARA = [et('h', 'Răsăritul Soarelui în aceeași zi', 312, 40, '#fef9c3', 20), ob('t1', '🌊', 'Constanța, în est: mai devreme', 470, 150, 80), ob('t2', '🏛️', 'Timișoara, în vest: mai târziu', 150, 150, 80), et('td', 'cam o jumătate de oră diferență', 312, 290, '#fde68a', 20)];
const LUME = [ob('w1', '🌃', 'America: încă noapte', 110, 150, 90), ob('w2', '🏫', 'România: dimineața', 312, 150, 90), ob('w3', '🏯', 'Japonia: după-amiază', 514, 150, 90), et('wz', 'în același moment', 312, 300, '#bfdbfe', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg Soarele, care ne dă lumină și căldură, și cele două mișcări ale Pământului. Din ele vin ziua, noaptea și anul, ba chiar și o zi în plus, o dată la patru ani.', s: { obiecte: ORBITA } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit că Pământul aleargă prin spațiu foarte repede. E adevărat?' },
  { c: 'B', poza: 'arata', t: 'Adevărat! Pe drumul lui în jurul Soarelui, Pământul parcurge cam treizeci de kilometri în fiecare secundă. Nu simțim nimic, pentru că mișcarea e lină, iar aerul, casele și noi ne mișcăm odată cu el.', s: { obiecte: ORBITA, creta: ['cam 30 de kilometri în fiecare secundă'], cretaY: 370 } },
  { c: 'B', q: { text: 'De ce nu simțim mișcarea Pământului?', var: ['ne mișcăm odată cu el', 'Pământul stă pe loc', 'mișcarea e foarte înceată'], corect: 'ne mișcăm odată cu el', bine: 'Bravo! Ca într-un tren care merge lin: tot ce e în jurul nostru se mișcă la fel, așa că nu simțim nimic.', rau: 'Pământul se mișcă foarte repede, dar lin. Nu simțim nimic pentru că tot ce e în jurul nostru se mișcă odată cu noi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Soarele este o stea, o sferă uriașă de gaze foarte fierbinți, care produce singură lumină și căldură. Corpurile care produc lumină se numesc corpuri luminoase: Soarele, stelele, focul, becul aprins. Celelalte, ca Luna sau o carte, sunt corpuri luminate: le vedem doar când cade lumină pe ele.', s: { obiecte: LUMINOS, creta: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp luminos?', var: ['Soarele', 'Luna', 'planeta Marte'], corect: 'Soarele', bine: 'Corect! Soarele produce singur lumină. Luna și Marte sunt corpuri luminate: strălucesc doar pentru că îi luminează Soarele.', rau: 'Luna și Marte nu au lumina lor: sunt corpuri luminate. Corpul luminos, care produce singur lumină, este Soarele.' } },
  { c: 'B', poza: 'arata', t: 'Lumina și căldura Soarelui pun totul în mișcare. Plantele își fac hrana în frunze, cu ajutorul luminii, și hrănesc apoi animalele. Căldura evaporă apa, din care se fac norii și ploaia. Aerul încălzit urcă, iar așa se naște vântul.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Prima mișcare a Pământului este mișcarea de rotație. Pământul se rotește în jurul axei sale, o linie închipuită care trece prin cei doi poli. Se rotește mereu de la vest spre est, iar o rotație completă durează cam douăzeci și patru de ore.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Facem modelul cu lanterna și globul, cu un adult, într-o cameră întunecată. Lipim o steluță pe România. Ținem globul cu Polul Nord în sus și îl rotim încet de la vest spre est: partea dinspre noi merge de la stânga spre dreapta.', s: { obiecte: MODEL({ x: 300, y: 140, lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmărim steluța. Când intră în lumină, la noi răsare Soarele. Când stă chiar în fața lanternei, este amiază. Când intră în umbră, Soarele apune, iar în mijlocul umbrei este miezul nopții. De aceea, estul se mai numește răsărit, iar vestul se mai numește apus.', s: { obiecte: MODEL({ x: 300, y: 140 }, MOMENTE) } },
  { c: 'B', q: { text: 'Steluța stă în mijlocul umbrei, în partea opusă lanternei. Ce moment al zilei este acolo?', var: ['miezul nopții', 'amiaza', 'răsăritul'], corect: 'miezul nopții', bine: 'Bravo! Partea opusă Soarelui este în mijlocul nopții, adică la miezul nopții.', rau: 'În fața lanternei este amiază. În partea opusă, în mijlocul umbrei, este miezul nopții.' }, s: { obiecte: MODEL({ x: 420, y: 140 }, MOMENTE) } },
  { c: 'B', poza: 'arata', t: 'A doua mișcare este mișcarea de revoluție. Pământul se învârte în jurul Soarelui pe o orbită, un drum care seamănă mult cu un cerc. Un ocol complet durează trei sute șaizeci și cinci de zile și un sfert: un an.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'În model, purtăm globul încet pe un cerc mare în jurul lanternei și, în tot acest timp, îl rotim. Când ne întoarcem de unde am plecat, a trecut un an, iar globul s-a rotit de cam trei sute șaizeci și cinci de ori. Ce se întâmplă cu anotimpurile pe acest drum aflăm într-o altă lecție.', s: { obiecte: MODEL_AN } },
  { c: 'B', q: { text: 'Ce mișcare a Pământului măsoară un an?', var: ['revoluția', 'rotația'], corect: 'revoluția', bine: 'Corect! Revoluția, ocolul complet în jurul Soarelui, durează un an.', rau: 'Rotația durează o zi. Ocolul în jurul Soarelui, adică revoluția, durează un an.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completăm împreună un tabel cu cele două mișcări. Pentru fiecare, spune: în jurul a ce se face, cât durează și ce ne dă.', s: { obiecte: TABEL(false) } },
  { c: 'C', poza: 'gandeste', t: 'Rotația se face în jurul axei, durează cam douăzeci și patru de ore și ne dă ziua și noaptea. Revoluția se face în jurul Soarelui și durează trei sute șaizeci și cinci de zile și un sfert, adică un an.', s: { obiecte: TABEL(true) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum, sfertul acela de zi. Calendarul are trei sute șaizeci și cinci de zile, așa că sfertul rămâne deoparte în fiecare an. După patru ani, patru sferturi fac o zi întreagă. Atunci adăugăm o zi, douăzeci și nouă februarie, iar anul se numește an bisect.', s: { obiecte: [ob('cal', '📅', 'un an bisect', 312, 80, 90)], ...CRETA_BISECT } },
  { c: 'B', q: { text: 'Câte zile are un an bisect?', var: [366, 365, 364], corect: 366, bine: 'Bravo! Un an bisect are trei sute șaizeci și șase de zile, cu o zi în plus: douăzeci și nouă februarie.', rau: 'Un an obișnuit are trei sute șaizeci și cinci de zile. Anul bisect are o zi în plus: trei sute șaizeci și șase.' } },
  { c: 'B', poza: 'arata', t: 'Anii bisecți vin o dată la patru ani. Anul două mii douăzeci și patru a fost bisect, așa că următorul an bisect este două mii douăzeci și opt.', s: { obiecte: [ob('cal', '📅', '', 312, 80, 90)], creta: ['2024: an bisect', '2025, 2026, 2027: ani obișnuiți', '2028: an bisect'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câte zile are luna februarie într-un an bisect?', var: [29, 28, 30], corect: 29, bine: 'Corect! În anul bisect, februarie are douăzeci și nouă de zile. În ceilalți ani are douăzeci și opt.', rau: 'Ziua în plus se adaugă la februarie. În anul bisect, februarie are douăzeci și nouă de zile.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: spunem că Soarele răsare și apune, dar el nu se plimbă pe cer. Când mergi cu trenul, copacii de afară par să fugă înapoi, deși tu ești cel care se mișcă. La fel, noi ne rotim odată cu Pământul.', s: { obiecte: TREN, creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu încurca rotația cu revoluția. Gândește-te că rotația începe la fel ca roata, care se învârte pe loc. O zi înseamnă o rotație, nu o revoluție.', s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'Ana spune: „Pământul face o revoluție în fiecare zi.” Are dreptate?', rostit: 'Ana spune: Pământul face o revoluție în fiecare zi. Are dreptate?', var: ['nu, face o rotație', 'da, are dreptate'], corect: 'nu, face o rotație', bine: 'Bravo! În fiecare zi, Pământul face o rotație. O revoluție durează un an întreg.', rau: 'Ana a încurcat mișcările. În fiecare zi Pământul face o rotație, iar o revoluție durează un an.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Soarele e cel mai sus la amiază, dar cel mai cald e de obicei puțin mai târziu, după-amiaza. Solul și aerul se încălzesc treptat, ca o oală pusă pe foc. Iar cel mai frig e chiar înainte de răsărit, după o noapte întreagă fără Soare.', s: { obiecte: CALD } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ochelarii de soare obișnuiți nu ne apără ochii dacă privim direct la Soare. Nici binoclul, nici lupa. La o eclipsă de Soare privim doar cu ochelari speciali de eclipsă, cu un adult. Sau facem o gaură mică într-un carton și privim imaginea Soarelui pe o foaie, cu spatele la el.', s: { obiecte: ECLIPSA } },
  { c: 'B', q: { text: 'Vrei să vezi o eclipsă de Soare. Cum o privești?', var: ['cu ochelari speciali de eclipsă', 'cu ochelari de soare', 'prin binoclu'], corect: 'cu ochelari speciali de eclipsă', bine: 'Corect! Doar ochelarii speciali de eclipsă, folosiți cu un adult, ne apără ochii. Sau privim imaginea Soarelui proiectată pe o foaie.', rau: 'Ochelarii de soare nu sunt de ajuns, iar binoclul e și mai periculos. Folosim doar ochelari speciali de eclipsă, cu un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem un ceas cu umbră. Înfigem un băț drept în pământ, într-un loc însorit, și la fiecare oră punem o pietricică la vârful umbrei. Umbra se mută pe rând, pentru că Pământul se rotește. La amiază, umbra este cea mai scurtă.', s: { obiecte: UMBRA } },
  { c: 'B', poza: 'arata', t: 'Pentru că Pământul se rotește de la vest spre est, Soarele răsare mai întâi în locurile din est. În aceeași zi, la Constanța, Soarele răsare cu cam o jumătate de oră mai devreme decât la Timișoara.', s: { obiecte: TARA } },
  { c: 'B', q: { text: 'În care oraș răsare Soarele mai devreme?', var: ['la Constanța', 'la Timișoara'], corect: 'la Constanța', bine: 'Bravo! Constanța e mai la est, iar Pământul se rotește de la vest spre est, așa că locurile din est intră primele în lumină.', rau: 'Pământul se rotește de la vest spre est, deci locurile din est intră primele în lumină. Constanța e în estul țării.' } },
  { c: 'B', poza: 'arata', t: 'Pe tot Pământul se întâmplă la fel. Când noi plecăm dimineața la școală, în America este încă noapte, iar în Japonia este deja după-amiază. Fiecare loc își are ziua și noaptea lui, pe rând.', s: { obiecte: LUME } },
  { c: 'C', poza: 'bucuros', t: 'Mâine fac un ceas cu umbră în curte, cu un adult. Și o să-mi amintesc: o zi înseamnă o rotație, iar un an înseamnă o revoluție!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Soare și mișcările Pământului.', s: { obiecte: [], card: { titlu: '⭐ Soarele și mișcările Pământului', randuri: ['Soarele: corp luminos, sursă de lumină și căldură.', 'Rotația: în jurul axei, cam 24 de ore: ziua și noaptea.', 'Revoluția: în jurul Soarelui, 365 de zile și un sfert: anul.', 'Anul bisect, o dată la 4 ani, are 366 de zile.', 'Nu privim direct la Soare, nici prin ochelari de soare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația: în jurul axei, cam o zi, ziua și noaptea. Revoluția: în jurul Soarelui, un an. Soarele este un corp luminos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care corp ceresc ne dă lumină și căldură?', null, 'Soarele', ['Luna', 'Marte'], 'Soarele este o stea: produce singur lumină și căldură.'),
    b('Cât durează o rotație completă a Pământului?', null, 'cam douăzeci și patru de ore', ['un an', 'o lună'], 'O rotație înseamnă o zi întreagă, cu zi și noapte.'),
    b('În ce sens se rotește Pământul?', null, 'de la vest spre est', ['de la est spre vest'], 'De aceea Soarele ne apare dimineața la est.'),
    // mediu
    e('Ce fel de corp este Luna?', null, 'corp luminat', ['corp luminos'], 'Luna nu are lumina ei: o luminează Soarele.'),
    e('Care dintre acești ani este bisect?', null, 2028, [2026, 2027], 'Anii bisecți vin o dată la patru ani: două mii douăzeci și patru, apoi două mii douăzeci și opt.'),
    e('Când este de obicei cel mai frig, într-o zi senină?', null, 'înainte de răsărit', ['la amiază', 'după-amiaza'], 'După o noapte întreagă fără Soare, solul și aerul sunt cele mai reci.'),
    // de gândire
    e('Câte rotații face Pământul în 4 ani, cu tot cu anul bisect?', 'Câte rotații face Pământul în patru ani, cu tot cu anul bisect?', 1461, [1460, 1465], 'Trei ani au câte trei sute șaizeci și cinci de zile, iar anul bisect are trei sute șaizeci și șase.'),
    e('De ce răsare Soarele la Constanța înaintea Timișoarei?', null, 'Constanța e mai la est', ['Constanța e lângă mare', 'Timișoara e mai mare'], 'Pământul se rotește de la vest spre est, așa că locurile din est intră primele în lumină.'),
  ];
}
