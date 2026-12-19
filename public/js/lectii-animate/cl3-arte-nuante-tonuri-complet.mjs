// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): nuanțe, tonuri și griuri – culorile cromatice
// și nonculorile (acromatice); nuanța (culoarea înclinată spre o vecină: roșu portocaliu, roșu violaceu, nuanțele verdelui);
// tonul (mai luminos cu alb, mai întunecat cu negru), scara de tonuri și gradația, tonurile pastelate; griul neutru, griul
// colorat (gri cu puțină culoare sau două complementare cu alb), griuri calde și reci; exersăm: scara de cinci tonuri,
// tonurile foarte deschise pornind de la alb, monocromia; capcane: nuanță sau ton, galbenul cu negru dă verde măsliniu
// (închidem galbenul cu maro sau ocru), cerul pictat doar cu gri neutru; aplicăm: Monet (Parlamentul din Londra în ceață),
// tablourile vechi pictate numai în griuri, Ion Andreescu – din domeniul public, doar descrise; proiectul „Cerul înainte
// de furtună”, cu culori netoxice. Varianta De bază: cl3-arte-nuante-tonuri. Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-nuante-tonuri-complet', baza: 'cl3-arte-nuante-tonuri', titlu: 'Nuanțe, tonuri și griuri', icon: '🎨', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-nuante-tonuri-griuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const pata = (k, w, bg, x, y, c = '#ffffff', m = 22) => ({ k, w, box: true, bg, c, m, x, y });
const eticheta = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
// un șir de pătrate colorate, lipite, ca pe o paletă; `null` = pătrat gol, doar conturat
const sir = (culori, lat = 60) => svg(
  culori.map((c, i) => (c ? `<rect x="${i * lat + 3}" y="3" width="${lat - 6}" height="${lat - 6}" rx="8" fill="${c}" stroke="#fff" stroke-width="2"/>` : `<rect x="${i * lat + 3}" y="3" width="${lat - 6}" height="${lat - 6}" rx="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>`)).join(''),
  culori.length * lat, lat,
);
const SIR = (k, culori, x, y, lat = 90) => ({ k, img: sir(culori), m: culori.length * lat, h: lat, x, y });

const NUANTE_VERDE = ['#a3e635', '#65a30d', '#16a34a', '#0d9488', '#0f766e'];
const SCARA_ALBASTRU = ['#eff6ff', '#bfdbfe', '#60a5fa', '#2563eb', '#1d4ed8', '#1e3a8a', '#172554'];
const SCARA_VERDE = ['#dcfce7', '#86efac', '#16a34a', '#166534', '#052e16'];
const GRI_NEUTRU = ['#f3f4f6', '#d1d5db', '#9ca3af', '#6b7280', '#374151'];
const GRI_COLORAT = ['#b8a9a0', '#a8a29e', '#94a3b8', '#9ca3c0', '#a3b1a0'];
// un peisaj de noapte pictat numai în albastru: monocromie
const MONOCROM = svg(
  '<rect width="300" height="200" rx="10" fill="#172554"/><circle cx="220" cy="50" r="22" fill="#eff6ff"/>' +
    '<path d="M0 120 L60 70 L110 110 L170 60 L240 115 L300 85 V200 H0 Z" fill="#60a5fa"/>' +
    '<path d="M0 150 Q80 120 160 150 T300 145 V200 H0 Z" fill="#1d4ed8"/><path d="M0 180 Q100 160 200 178 T300 176 V200 H0 Z" fill="#1e3a8a"/>',
  300, 200,
);
// o schemă simplă, nu o copie: turnuri întunecate în ceață violetă, cu un soare portocaliu palid
const CEATA = svg(
  '<rect width="300" height="200" rx="10" fill="#a49ab8"/><circle cx="210" cy="60" r="16" fill="#f4a261" opacity=".85"/>' +
    '<path d="M30 200 V110 h14 V80 h10 V110 h30 V95 h8 V70 h10 V95 h40 V120 h20 V60 h12 V120 h40 V105 h30 V200 Z" fill="#6b5b85"/>' +
    '<rect y="165" width="300" height="35" fill="#8c7fa6"/><rect x="190" y="170" width="40" height="4" rx="2" fill="#f4a261" opacity=".7"/>',
  300, 200,
);
// proiectul: nori în griuri colorate, deasupra unui câmp în trei nuanțe de verde
const FURTUNA = svg(
  '<rect width="300" height="200" rx="10" fill="#cbd5e1"/>' +
    '<ellipse cx="80" cy="55" rx="70" ry="32" fill="#7c7f9e"/><ellipse cx="170" cy="45" rx="80" ry="36" fill="#94a3b8"/><ellipse cx="240" cy="70" rx="65" ry="28" fill="#8b7d77"/>' +
    '<path d="M0 130 Q100 115 200 130 T300 128 V200 H0 Z" fill="#0f766e"/><path d="M0 155 Q100 140 200 155 T300 152 V200 H0 Z" fill="#16a34a"/><path d="M0 178 Q100 168 200 178 T300 176 V200 H0 Z" fill="#84cc16"/>',
  300, 200,
);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi devenim bucătari ai culorilor. Amestecăm pe paletă și aflăm cum dintr-un singur albastru ies zeci de albastruri, plus griuri de toate felurile.' },
  { c: 'C', poza: 'gandeste', t: 'Zeci de albastruri? Eu am în cutie doar unul.' },
  { c: 'B', poza: 'arata', t: 'Asta e magia amestecului. Mai întâi, două familii. Culorile de pe roata culorilor, ca roșul, galbenul și albastrul, se numesc culori cromatice. Albul, negrul și griul se numesc nonculori sau culori acromatice, adică fără culoare.', s: { obiecte: [SIR('crom', ['#dc2626', '#f97316', '#facc15', '#16a34a', '#2563eb', '#7c3aed'], 312, 110, 80), eticheta('lcr', 'culori cromatice', 312, 175, 22), SIR('acr', ['#ffffff', '#9ca3af', '#111827'], 312, 265, 80), eticheta('lac', 'nonculori: alb, gri, negru', 312, 330, 22)] } },
  { c: 'B', q: { text: 'Din ce familie face parte griul?', rostit: null, var: ['nonculori', 'culori calde', 'culori primare'], corect: 'nonculori', bine: 'Corect! Griul, albul și negrul sunt nonculori: nu le găsim pe roata culorilor.', rau: 'Griul nu stă pe roata culorilor. El face parte din nonculori, împreună cu albul și negrul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel de amestec dă nuanțe. Nuanța apare când adăugăm la o culoare puțin dintr-o altă culoare, de obicei una apropiată pe roată. Culoarea rămâne aceeași, dar se înclină spre cea adăugată, ca un roșu care trage spre portocaliu.', s: { obiecte: [pata('rp', 'roșu portocaliu', '#ea580c', 130, 170), pata('r', 'roșu', '#dc2626', 312, 170), pata('rv', 'roșu violaceu', '#9f1239', 494, 170), { k: 'nr', w: 'trei nuanțe de roșu', m: 24, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Pe tablă vezi cinci nuanțe de verde, de la verdele gălbui al ierbii tinere la verdele albăstrui al bradului. Toate sunt verzi, dar niciuna nu seamănă cu alta. Așa pictăm o pădure vie, nu una dintr-un singur verde.', s: { obiecte: [SIR('nv', NUANTE_VERDE, 312, 160, 100), eticheta('ng', 'spre galben', 120, 250), eticheta('na', 'spre albastru', 504, 250)] } },
  { c: 'B', q: { text: 'Roșu cu puțin albastru dă...', rostit: null, var: ['un roșu violaceu', 'un portocaliu', 'un roz'], corect: 'un roșu violaceu', bine: 'Bravo! Rămâne roșu, dar se înclină spre violet. E o nuanță de roșu, ca a vișinelor coapte.', rau: 'Puțin albastru înclină roșul spre violet. Obținem un roșu violaceu, adică o nuanță de roșu.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel de amestec dă tonuri. Tonul arată cât de luminoasă sau cât de întunecată e o culoare. Cu alb, culoarea devine mai luminoasă. Cu negru, devine mai întunecată, dar rămâne tot albastru, tot verde sau tot roșu.', s: { obiecte: [SIR('sa', SCARA_ALBASTRU, 312, 160, 80), eticheta('ca', 'cu alb', 100, 240), eticheta('cn', 'cu negru', 524, 240)] } },
  { c: 'B', poza: 'arata', t: 'Tonurile așezate în ordine, de la cel mai deschis la cel mai închis, formează o scară de tonuri. Trecerea lină de la un ton la altul se numește gradație. O vezi pe cer seara: sus e albastru închis, iar spre zare tot mai deschis.', s: { obiecte: [SIR('sa', SCARA_ALBASTRU, 312, 160, 80), eticheta('sc', 'scara de tonuri a albastrului', 312, 250, 22)] } },
  { c: 'B', poza: 'arata', t: 'Tonurile cu foarte mult alb se numesc tonuri pastelate. Rozul, bleul, verdele mentă și liliachiul sunt pastelate: blânde și luminoase, ca florile de primăvară.', s: { obiecte: [pata('roz', 'roz', '#fbcfe8', 110, 170, INCHIS, 26), pata('bleu', 'bleu', '#bfdbfe', 245, 170, INCHIS, 26), pata('menta', 'mentă', '#bbf7d0', 380, 170, INCHIS, 26), pata('lil', 'liliachiu', '#ddd6fe', 520, 170, INCHIS, 26), { k: 'tp', w: 'tonuri pastelate', m: 26, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Liliachiul este un ton deschis de...', rostit: null, var: ['violet', 'galben', 'verde'], corect: 'violet', bine: 'Corect! Violetul cu mult alb dă liliachiul, un ton pastelat, ca florile de liliac.', rau: 'Liliachiul se obține din violet cu mult alb. E un ton deschis, pastelat, de violet.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea amestec dă griuri. Griul neutru iese numai din alb și negru. Griul colorat are în el o umbră de culoare. Îl facem punând în gri puțină culoare sau amestecând două complementare, ca albastrul cu portocaliul, apoi adăugând alb.', s: { obiecte: [SIR('gn', GRI_NEUTRU, 312, 110, 80), eticheta('lgn', 'griuri neutre', 312, 175), SIR('gc', GRI_COLORAT, 312, 265, 80), eticheta('lgc', 'griuri colorate', 312, 330)] } },
  { c: 'B', poza: 'arata', t: 'Și griurile colorate pot fi calde sau reci. Un gri cu puțin roșu sau portocaliu e un gri cald, ca o piatră încălzită de soare. Un gri cu puțin albastru e un gri rece, ca un nor de iarnă.', s: { obiecte: [pata('gcald', 'gri cald', '#b8a9a0', 170, 170, INCHIS, 28), pata('grece', 'gri rece', '#94a3b8', 454, 170, INCHIS, 28), { k: 'e1', e: '🪨', m: 70, x: 170, y: 280 }, { k: 'e2', e: '🌨️', m: 70, x: 454, y: 280 }] } },
  { c: 'B', q: { text: 'Albastru, portocaliu și puțin alb, amestecate, dau...', rostit: null, var: ['un gri colorat', 'un gri neutru', 'un verde aprins'], corect: 'un gri colorat', bine: 'Bravo! Complementarele se sting una pe alta, iar albul le luminează. Iese un gri care păstrează o umbră de culoare.', rau: 'Albastrul și portocaliul sunt complementare și se sting una pe alta. Cu alb, dau un gri colorat, nu unul neutru.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună o scară de cinci tonuri de verde. În mijloc punem verdele curat. Spre stânga, tonuri tot mai deschise, iar spre dreapta, tot mai închise. Cum faci cel mai deschis ton?', s: { obiecte: [SIR('sv', [null, null, SCARA_VERDE[2], null, null], 312, 170, 100), eticheta('vc', 'verdele curat', 312, 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun mult verde și adaug alb, alb, alb... până se face aproape alb.' },
  { c: 'B', poza: 'arata', t: 'Merge, dar îți trebuie un munte de alb! Pictorii fac invers: pentru un ton foarte deschis, pun întâi albul și adaugă verdele câte puțin. Pentru tonurile închise pornesc de la verde și adaugă negru cu vârful pensulei.', s: { obiecte: [SIR('sv', SCARA_VERDE, 312, 170, 100), eticheta('vd', 'alb + puțin verde', 140, 260), eticheta('vi', 'verde + puțin negru', 484, 260)] } },
  { c: 'B', q: { text: 'Vrei un bleu foarte deschis. Cu ce pornești pe paletă?', rostit: null, var: ['cu albul', 'cu albastrul', 'cu negrul'], corect: 'cu albul', bine: 'Corect! Pornești de la alb și adaugi albastru câte puțin, până îți place tonul.', rau: 'Pentru un ton foarte deschis, pornim de la alb și adăugăm culoarea puțin câte puțin. Altfel ne trebuie foarte mult alb.' } },
  { c: 'B', poza: 'arata', t: 'O lucrare pictată cu o singură culoare și cu tonurile ei se numește monocromie. Uite un peisaj de noapte numai în albastru: cerul închis, luna aproape albă, munții în tonuri mijlocii.', s: { obiecte: [{ k: 'mono', img: MONOCROM, m: 330, h: 220, x: 312, y: 170 }, eticheta('lm', 'monocromie în albastru', 312, 320)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac și o monocromie în verde: brazii închiși în față, dealurile deschise în spate!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună idee! Ai folosit chiar și perspectiva: tonurile închise par aproape, iar cele deschise par departe. O monocromie te învață să vezi lumina și umbra, fără să te încurce culorile.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nuanța și tonul se încurcă des. Întreabă-te ce ai adăugat. Dacă ai pus altă culoare, ai o nuanță. Dacă ai pus alb sau negru, ai un ton.', s: { obiecte: [eticheta('c1', 'am adăugat altă culoare: nuanță', 312, 130, 24, '#bbf7d0'), eticheta('c2', 'am adăugat alb sau negru: ton', 312, 240, 24, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Rozul este o nuanță sau un ton de roșu?', rostit: null, var: ['un ton', 'o nuanță'], corect: 'un ton', bine: 'Corect! Rozul e roșu cu alb, deci un ton deschis. O nuanță ar avea în ea altă culoare.', rau: 'Rozul se face din roșu și alb. Am adăugat alb, deci avem un ton, nu o nuanță.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: galbenul cu negru. Dacă vrei un galben închis și pui negru, iese un verde măsliniu! Ca să închizi galbenul, adaugă puțin maro sau ocru, un galben pământiu.', s: { obiecte: [pata('cg', 'galben', '#facc15', 130, 110, INCHIS), pata('cn', 'negru', '#111827', 312, 110), pata('cm', 'verde măsliniu', '#6b6b1f', 494, 110)], creta: ['galben + negru = măsliniu', 'galben + ocru = galben închis'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un cer de ploaie pictat numai cu gri neutru pare plat, ca de carton. În natură, griurile neutre sunt rare. Norii, pietrele și zidurile au mereu o umbră de albastru, de violet sau de maro.', s: { obiecte: [SIR('gn', GRI_NEUTRU, 312, 130, 80), { k: 'x', w: 'pare plat', m: 22, x: 312, y: 190 }, SIR('gc', GRI_COLORAT, 312, 270, 80), { k: 'y', w: 'pare adevărat', m: 22, x: 312, y: 330 }], creta: [] } },
  { c: 'B', q: { text: 'Galbenul amestecat cu negru dă...', rostit: null, var: ['un verde măsliniu', 'un galben închis', 'un portocaliu'], corect: 'un verde măsliniu', bine: 'Bravo! De aceea galbenul îl închidem cu puțin maro sau ocru, nu cu negru.', rau: 'Negrul nu închide frumos galbenul: îl face verde măsliniu. Pentru un galben închis folosim maro sau ocru.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Marii pictori au iubit griurile colorate. Claude Monet a pictat de multe ori Parlamentul din Londra în ceață. Clădirea apare în griuri violete și albăstrui, iar soarele abia se vede printre ele.', s: { obiecte: [{ k: 'ceata', img: CEATA, m: 300, h: 200, x: 312, y: 160 }, eticheta('lce', 'Monet, Parlamentul din Londra, în jur de 1900', 312, 310, 18)] } },
  { c: 'B', poza: 'arata', t: 'Acum câteva sute de ani, unii pictori făceau tablouri întregi numai în griuri, ca să imite statuile de piatră. Iar pictorul român Ion Andreescu a pictat ierni cu griuri reci și albăstrui, care par pline de lumină.', s: { obiecte: [{ k: 'st', e: '🏛️', m: 90, x: 160, y: 160 }, { k: 'ia', e: '🌨️', m: 90, x: 464, y: 160 }, eticheta('lst', 'tablouri numai în griuri', 160, 270), eticheta('lia', 'Ion Andreescu', 464, 270)] } },
  { c: 'B', poza: 'arata', t: 'Acum, proiectul tău: Cerul înainte de furtună. Pe paletă, adică pe o farfurie veche de plastic, pregătești trei griuri colorate: unul albăstrui, unul violaceu și unul cald, cu puțin maro. Cu ele pictezi norii, iar jos un câmp în trei nuanțe de verde.', s: { obiecte: [{ k: 'furt', img: FURTUNA, m: 330, h: 220, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Folosim culori netoxice și purtăm un șorț sau un tricou vechi. Ținem paharul cu apă departe de marginea mesei și nu ducem pensula la gură. La sfârșit spălăm pensulele și mâinile cu apă și săpun.', s: { obiecte: [{ k: 'e1', e: '🎨', m: 80, x: 130, y: 160 }, { k: 'e2', e: '🥛', m: 80, x: 312, y: 160 }, { k: 'e3', e: '🧼', m: 80, x: 494, y: 160 }, eticheta('l1', 'culori netoxice', 130, 260), eticheta('l2', 'apă curată', 312, 260), eticheta('l3', 'mâini spălate', 494, 260)] } },
  { c: 'C', poza: 'bucuros', t: 'Norii mei sunt gri violet și gri albăstrui. Câmpul e verde gălbui în față și verde albăstrui în spate!', s: { obiecte: [{ k: 'furt', img: FURTUNA, m: 330, h: 220, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Verdele gălbui și verdele albăstrui de pe câmpul tău sunt...', rostit: null, var: ['nuanțe de verde', 'tonuri de gri', 'nonculori'], corect: 'nuanțe de verde', bine: 'Bravo! Ai adăugat în verde puțin galben sau puțin albastru, deci ai obținut nuanțe.', rau: 'În verde ai adăugat puțin galben sau puțin albastru, adică altă culoare. Așa obținem nuanțe.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum obții sute de culori din câteva tuburi.', s: { obiecte: [], card: { titlu: '⭐ Nuanțe, tonuri, griuri', randuri: ['Nuanța: plus puțin din altă culoare', 'Tonul: plus alb sau puțin negru', 'Scara de tonuri: de la deschis la închis', 'Griul colorat are o umbră de culoare', 'Monocromie: o culoare și tonurile ei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Nuanța: culoare cu puțin din altă culoare. Tonul: culoare cu alb sau cu negru. Griul colorat are o umbră de culoare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Albul, negrul și griul se numesc...', null, 'nonculori', ['culori calde', 'culori primare'], 'Nonculorile nu stau pe roata culorilor.'),
    b('Ce adaugi unei culori ca s-o faci mai întunecată?', null, 'puțin negru', ['mult alb', 'galben']),
    b('Roșul amestecat cu alb dă...', null, 'roz', ['vișiniu', 'maro']),
    // mediu
    e('Albastrul cu puțin verde este...', null, 'o nuanță de albastru', ['o nonculoare', 'un ton de gri']),
    e('Cum se numește lucrarea pictată cu o singură culoare și tonurile ei?', null, 'monocromie', ['frotaj', 'colaj'], 'Mono înseamnă unul singur.'),
    e('Pentru un ton foarte deschis, pornim pe paletă de la...', null, 'alb', ['negru', 'maro'], 'Adăugăm culoarea în alb, puțin câte puțin.'),
    // de gândire
    e('Vrei să închizi galbenul fără să se înverzească. Ce adaugi?', null, 'puțin maro', ['puțin negru', 'mult alb'], 'Negrul face galbenul verde măsliniu.'),
    e('☁️ Un nor de iarnă e pictat cu gri și puțin albastru. Ce fel de gri este?', 'Un nor de iarnă e pictat cu gri și puțin albastru. Ce fel de gri este?', 'un gri rece', ['un gri cald', 'un gri neutru'], 'Albastrul dă griului o umbră rece.'),
  ];
}
