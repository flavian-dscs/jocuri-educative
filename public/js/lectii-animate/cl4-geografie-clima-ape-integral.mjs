// Geografie, clasa a IV-a (varianta Integrală): Clima și apele României — toată lecția, spusă concis.
// Ce știm deja: anotimpurile, circuitul apei. Vremea și clima (temperatura – termometrul, precipitațiile – pluviometrul,
// vântul – girueta; stațiile meteorologice). Clima României: temperat-continentală; diferențe după altitudine (munte
// rece și umed) și de la vest la est (vest umed, aer dinspre Oceanul Atlantic; est uscat; sud-vest cu ierni blânde;
// țărmul mării; Dobrogea, cea mai secetoasă). Vânturile: Crivățul, Austrul, vânturile de vest. Râurile: izvor, pârâu,
// afluent, vărsare, albie, maluri; râurile pornesc din Carpați în toate direcțiile; Mureșul, Someșul, Crișurile → Tisa
// → Dunăre; Jiul, Oltul, Argeșul, Ialomița, Siretul, Prutul → Dunăre. Dunărea: fluviu, al doilea din Europa după Volga;
// Baziaș, Defileul Dunării, Porțile de Fier, cele trei brațe, Delta; porturi, Canalul Dunăre – Marea Neagră. Lacuri:
// glaciare, vulcanic, de baraj natural, de baraj făcute de oameni, lângă mare (Razim, Techirghiol). Ape subterane,
// izvoare minerale și termale; Marea Neagră; folosul apelor și ocrotirea lor. Exersăm și capcane.
// Varianta De bază: cl4-geografie-clima-ape. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-clima-ape-integral', baza: 'cl4-geografie-clima-ape', titlu: 'Clima și apele României', icon: '🌦️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-clima-ape'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Vremea și clima', 'Clima României', 'Vânturile', 'Râurile', 'Dunărea', 'Lacuri, ape subterane, mare', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const obi = (k, e, l, x, y = 150, m = 70) => ({ ...ob(k, e, l, x, y, m), cls: 'ingust' }); // etichetă lungă, pe două rânduri
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 26, c: '#fde68a' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un oraș: semnul pe hartă și, sub el, numele într-o etichetă
const oras = (k, l, x, y, e = '🔴', m = 14, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// râurile principale (desen)
const RAURI = { mures: 'M243 108 205 123 163 150 133 162 66 145 28 147', olt: 'M255 120 255 162 222 168 192 180 192 210 196 252 201 291', siret: 'M259 39 276 84 306 126 318 156 346 189', jiu: 'M150 192 171 258 180 289', somes: 'M201 84 175 96 163 78 133 45', arges: 'M205 192 217 228 268 246 285 271' };
const PRUT = '<path d="M290 20 314 45 331 72 352 99 356 126 352 156 356 188" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>';
const rauri = (care = Object.keys(RAURI), gros = []) => care.map((r) => `<path d="${RAURI[r]}" fill="none" stroke="#2563eb" stroke-width="${gros.includes(r) ? 6 : 3}" stroke-linejoin="round"/>`).join('') + PRUT;
const pe = (k, w, x, y, bg = '#ffffff', lum = false, m = 12) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m, ...P(x, y), lumina: lum });
const CLIMA = [
  { k: 'cr', e: '🌬️', m: 40, ...P(392, 70) }, pe('crt', 'Crivățul: iarna, rece, din nord-est', 330, 22, '#bfdbfe'),
  { k: 'au', e: '💨', m: 34, ...P(20, 232) }, pe('aut', 'Austrul: în sud-vest, uscat', 60, 268, '#fde68a'),
  pe('vu', 'vestul: mai umed', 60, 105, '#bbf7d0'), pe('eu', 'estul: mai uscat', 362, 160, '#fed7aa'), pe('mu', 'munții: reci, umezi', 230, 95, '#e5e7eb'), pe('do', 'Dobrogea: secetoasă', 362, 250, '#fed7aa'),
];
const ET_RAURI = (lum = []) => [['mures', 'Mureș', 100, 140], ['olt', 'Olt', 176, 215], ['siret', 'Siret', 286, 100], ['jiu', 'Jiu', 155, 262], ['somes', 'Someș', 175, 72], ['arges', 'Argeș', 280, 236], ['prut', 'Prut', 372, 120]].map(([k, w, x, y]) => pe(k, w, x, y, '#bfdbfe', lum.includes(k)));
const BRATE = [pe('ch', 'Chilia', 425, 181, '#99f6e4'), pe('su', 'Sulina', 425, 207, '#99f6e4'), pe('sg', 'Sf. Gheorghe', 418, 234, '#99f6e4')];
const DRUM_DUNARE = [pe('bz', 'Baziaș: intră în țară', 60, 215, '#ffffff'), pe('pf', 'Defileul, Porțile de Fier', 118, 255, '#ffffff'), pe('du', 'Dunărea', 240, 300, '#bfdbfe', false, 13)];
const LACURI = [...oras('bal', 'Bâlea (glaciar)', 206, 172, '💧', 16), ...oras('bcr', 'Bucura (glaciar)', 120, 200, '💧', 16), ...oras('sfa', 'Sf. Ana (vulcanic)', 259, 140, '💧', 16), ...oras('ros', 'Lacul Roșu', 262, 105, '💧', 16), ...oras('vid', 'Vidraru (baraj)', 216, 210, '💧', 16), ...oras('raz', 'Razim', 387, 228, '💧', 16)];
const VREME = [et('v1', 'VREMEA: cum e azi, acum', 312, 100, '#bfdbfe', 22), et('v2', 'CLIMA: cum e vremea de obicei, an de an', 312, 190, '#fde68a', 22), et('v3', 'vremea se schimbă des, clima rămâne', 312, 280, '#ffffff', 18)];
const INSTR = [obi('i1', '🌡️', 'temperatura: termometrul', 112, 130), obi('i2', '🌧️', 'precipitațiile: pluviometrul', 312, 130), obi('i3', '🚩', 'vântul: girueta', 512, 130), et('i4', 'se măsoară zilnic, la stațiile meteorologice', 312, 290, '#fde68a', 18)];
const ANOT = [ob('a1', '🌷', 'primăvara', 90, 150, 70), ob('a2', '☀️', 'vara', 236, 150, 70), ob('a3', '🍂', 'toamna', 388, 150, 70), ob('a4', '❄️', 'iarna', 534, 150, 70), et('a5', 'apa se evaporă → nori → ploaie, zăpadă', 312, 290, '#bfdbfe', 18)];
const TEMPCONT = [et('t0', 'Clima temperat-continentală', 312, 50, '#e0f2fe', 22), et('t1', '4 anotimpuri bine deosebite', 312, 115, '#fffbea', 19), et('t2', 'veri calde, ierni reci', 312, 170, '#fffbea', 19), et('t3', 'fără căldurile deșertului', 312, 225, '#fffbea', 19), et('t4', 'fără gerurile de la poli', 312, 280, '#fffbea', 19)];
const RAU = [ob('r1', '⛰️', 'izvorul', 70, 110, 56), sag('s1', 140, 110), ob('r2', '💧', 'pârâul', 210, 110, 56), sag('s2', 280, 110), ob('r3', '🏞️', 'râul', 350, 110, 56), sag('s3', 420, 110), { ...ob('r4', '🌊', 'fluviul → marea', 525, 110, 56), cls: 'ingust' }, et('r5', 'AFLUENT: râu care se varsă în altul mai mare', 312, 230, '#bfdbfe', 18), et('r6', 'VĂRSARE: locul unde râul intră în alt râu sau în mare', 312, 290, '#fde68a', 16)];
const ALBIE = { k: 'albie', img: svg(`<rect width="600" height="260" fill="#86efac"/><path d="M0 95 Q150 70 300 100 T600 90 L600 170 Q450 185 300 165 T0 175Z" fill="#60a5fa"/><text x="300" y="140" font-size="22" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">albia ➜ sensul apei ➜</text><text x="300" y="50" font-size="20" font-family="Arial" font-weight="700" fill="#14532d" text-anchor="middle">malul stâng</text><text x="300" y="230" font-size="20" font-family="Arial" font-weight="700" fill="#14532d" text-anchor="middle">malul drept</text>`, 600, 260), x: 312, y: 175, m: 600, h: 260 };
const SUBTERAN = [obi('f1', '🪣', 'ape subterane: fântâni', 112, 130), obi('f2', '🫧', 'izvoare minerale: Borsec', 312, 130), obi('f3', '♨️', 'ape termale: Herculane, Felix', 512, 130), et('f4', 'apele subterane stau sub pământ', 312, 290, '#bfdbfe', 19)];
const MARE = [obi('m1', '🏖️', 'plaje și stațiuni', 130, 130), obi('m2', '🚢', 'portul Constanța', 312, 130), obi('m3', '🐬', 'apă sărată, delfini', 494, 130), et('m4', 'Marea Neagră: mai puțin sărată decât oceanul', 312, 290, '#7dd3fc', 18)];
const FOLOS = [ob('u1', '🚰', 'apă de băut', 90, 120, 60), ob('u2', '🌽', 'irigații', 236, 120, 60), ob('u3', '⚡', 'curent', 388, 120, 60), ob('u4', '🐟', 'pește', 534, 120, 60), et('u5', '🚫 nu aruncăm gunoaie în ape', 312, 240, '#bbf7d0', 19), et('u6', '🚿 nu risipim apa', 312, 295, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi aflăm cum este vremea de obicei în România, adică clima, și urmărim drumul apelor: de la izvoare, prin râuri, până la Dunăre și la Marea Neagră.', s: { obiecte: [ob('a', '🌦️', '', 200, 160, 110), ob('b', '🌊', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri a plouat, iar azi e soare. Clima se schimbă în fiecare zi?' },
  { c: 'B', poza: 'bucuros', t: 'Nu, aceea e vremea! Vedem îndată diferența.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm deja că anul are patru anotimpuri: primăvara, vara, toamna și iarna. Și știm că apa circulă în natură: încălzită de Soare, se evaporă, formează nori și cade înapoi ca ploaie sau zăpadă.', s: { obiecte: ANOT } },
  { c: 'B', q: { text: 'Ce se întâmplă cu apa încălzită de Soare?', var: ['se evaporă și formează nori', 'se transformă în nisip', 'dispare pentru totdeauna'], corect: 'se evaporă și formează nori', bine: 'Corect! Apoi apa cade înapoi ca ploaie sau zăpadă.', rau: 'Apa nu dispare: se evaporă, formează nori și cade înapoi ca ploaie sau zăpadă.' }, s: { obiecte: ANOT } },

  // Vremea și clima
  { cap: 2, c: 'B', poza: 'arata', t: 'Vremea este starea aerului într-un loc, într-o anumită zi: dacă e cald sau frig, dacă plouă, ninge sau bate vântul. Vremea se schimbă des. Clima este felul în care e vremea de obicei într-un loc, an după an.', s: { obiecte: VREME } },
  { c: 'B', poza: 'arata', t: 'Ca s-o cunoaștem, oamenii măsoară zilnic, la stațiile meteorologice, mulți ani la rând: temperatura aerului, cu termometrul, precipitațiile, adică ploaia și zăpada, cu pluviometrul, și vântul, cu girueta.', s: { obiecte: INSTR } },
  { c: 'B', q: { text: 'Ce instrument măsoară temperatura aerului?', var: ['termometrul', 'busola', 'rigla'], corect: 'termometrul', bine: 'Corect! Termometrul arată câte grade sunt.', rau: 'Busola arată nordul, iar rigla măsoară lungimi. Temperatura se măsoară cu termometrul.' }, s: { obiecte: INSTR } },
  { c: 'B', q: { text: 'Prognoza spune: mâine va ninge. Despre ce vorbește?', var: ['despre vreme', 'despre climă', 'despre relief'], corect: 'despre vreme', bine: 'Bravo! Ce se întâmplă mâine ține de vreme.', rau: 'Prognoza spune cum va fi mâine, adică vremea. Clima e vremea obișnuită, an după an.' }, s: { obiecte: VREME } },

  // Clima României
  { cap: 3, c: 'B', poza: 'arata', t: 'România are o climă temperat-continentală. Are patru anotimpuri bine deosebite, veri calde și ierni reci. Nu are nici căldurile din deșert, nici gerurile de la poli.', s: { obiecte: TEMPCONT } },
  { c: 'B', poza: 'arata', t: 'Clima se schimbă după relief. Cu cât urcăm mai sus, cu atât e mai frig și cad mai multe precipitații. La munte, iernile sunt lungi, cu multă zăpadă. La câmpie, verile sunt calde și uneori secetoase.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(6, 7)] } },
  { c: 'B', poza: 'arata', t: 'Clima se schimbă și de la vest la est. În vest ajunge aer umed, dinspre Oceanul Atlantic, și plouă mai des. În est, aerul e mai uscat, verile sunt mai fierbinți, iar iernile mai geroase. În sud-vest, iernile sunt mai blânde.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(4, 7)] } },
  { c: 'B', poza: 'arata', t: 'Pe țărmul mării, apa face vara mai răcoroasă și iarna mai blândă. Dobrogea este cea mai secetoasă parte a țării: acolo plouă cel mai puțin.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(4)] } },
  { c: 'B', q: { text: 'Unde cad cele mai multe precipitații?', var: ['la munte', 'la câmpie', 'pe țărmul mării'], corect: 'la munte', bine: 'Corect! La munte e mai rece și cad mai multe ploi și zăpezi.', rau: 'Câmpia și țărmul sunt mai joase și mai uscate. Cele mai multe ploi și zăpezi cad la munte.' }, s: { obiecte: [harta(RELIEF), ...CLIMA.slice(6, 7)] } },
  { c: 'B', q: { text: 'Care parte a țării este cea mai secetoasă?', var: ['Dobrogea', 'munții', 'vestul țării'], corect: 'Dobrogea', bine: 'Bravo! În Dobrogea plouă cel mai puțin.', rau: 'La munte și în vest plouă mai des. Cea mai secetoasă parte a țării este Dobrogea.' }, s: { obiecte: [harta(RELIEF), ...CLIMA.slice(7)] } },

  // Vânturile
  { cap: 4, c: 'B', poza: 'arata', t: 'Vântul este aerul în mișcare. Iarna, dinspre nord-est, bate Crivățul, un vânt rece și puternic, care aduce viscol în Moldova, în Dobrogea și în Câmpia Română.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'În sud-vest bate Austrul, un vânt uscat, care aduce secetă vara. Dinspre vest vin vânturi umede, care aduc ploi. Iar pe vârfurile munților vântul bate foarte tare.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(0, 6)] } },
  { c: 'B', q: { text: 'Cum este Crivățul?', var: ['rece, aduce viscol iarna', 'cald și umed', 'un vânt de vară, cu ploi calde'], corect: 'rece, aduce viscol iarna', bine: 'Corect! Crivățul bate iarna dinspre nord-est.', rau: 'Crivățul e un vânt de iarnă, rece și puternic, care aduce viscol.' }, s: { obiecte: [harta(RELIEF), ...cu(CLIMA.slice(0, 2), 'crt', { lumina: true })] } },
  { c: 'B', q: { text: 'Ce vânt aduce secetă în sud-vestul țării?', var: ['Austrul', 'Crivățul', 'briza mării'], corect: 'Austrul', bine: 'Bravo! Austrul e un vânt uscat.', rau: 'Crivățul e rece și aduce viscol în est. În sud-vest, vântul uscat este Austrul.' }, s: { obiecte: [harta(RELIEF), ...cu(CLIMA.slice(2, 4), 'aut', { lumina: true })] } },

  // Râurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum apele. Un râu pornește de la izvor. Pârâurile mici se unesc și formează un râu. Un râu care se varsă în altul mai mare se numește afluent. Locul unde râul intră în alt râu, într-un lac sau în mare se numește vărsare.', s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'Apa curge printr-un șanț numit albie. Marginile albiei sunt malurile. Dacă privești în direcția în care curge apa, în stânga ai malul stâng, iar în dreapta, malul drept.', s: { obiecte: [ALBIE] } },
  { c: 'B', q: { text: 'Cum se numește un râu care se varsă în alt râu mai mare?', var: ['afluent', 'izvor', 'fluviu'], corect: 'afluent', bine: 'Corect! De exemplu, Oltul este afluent al Dunării.', rau: 'Izvorul e locul de unde pornește râul, iar fluviul se varsă în mare. Râul care se varsă în altul e afluent.' }, s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe râuri ale României pornesc din Munții Carpați și curg în toate direcțiile, ca razele unei roți. Mureșul și Someșul curg spre vest. Jiul, Oltul și Argeșul, spre sud. Siretul, spre sud-est. Prutul curge la granița de est.', s: { obiecte: [harta(RELIEF + rauri()), ...ET_RAURI()] } },
  { c: 'B', poza: 'arata', t: 'Aproape toate râurile ajung, în cele din urmă, în Dunăre. Mureșul, Someșul și Crișurile se varsă întâi în Tisa, în Ungaria, iar Tisa le duce apa în Dunăre. Jiul, Oltul, Argeșul, Ialomița, Siretul și Prutul se varsă direct în Dunăre.', s: { obiecte: [harta(RELIEF + rauri(undefined, ['mures', 'somes'])), ...ET_RAURI(['mures', 'somes'])] } },
  { c: 'B', q: { text: 'În ce râu se varsă Mureșul?', var: ['în Tisa', 'în Olt', 'în Marea Neagră'], corect: 'în Tisa', bine: 'Bravo! Mureșul se varsă în Tisa, iar Tisa în Dunăre.', rau: 'Mureșul curge spre vest, iese din țară și se varsă în Tisa, în Ungaria.' }, s: { obiecte: [harta(RELIEF + rauri(['mures'], ['mures'])), ...ET_RAURI(['mures'])] } },
  { c: 'B', q: { text: 'De unde pornesc cele mai multe râuri ale României?', var: ['din Munții Carpați', 'din Marea Neagră', 'din Delta Dunării'], corect: 'din Munții Carpați', bine: 'Corect! Din munți, apele coboară în toate direcțiile.', rau: 'Marea și Delta sunt locuri unde apele ajung la sfârșit. Râurile pornesc mai ales din Munții Carpați.' }, s: { obiecte: [harta(RELIEF + rauri()), ...ET_RAURI()] } },

  // Dunărea
  { cap: 6, c: 'B', poza: 'arata', t: 'Dunărea este un fluviu, adică o apă curgătoare foarte mare, care se varsă direct în mare. Este al doilea fluviu ca lungime din Europa, după Volga. Izvorăște din munții Pădurea Neagră, din Germania, și trece prin mai multe țări până ajunge la noi.', s: { obiecte: [harta(RELIEF), pe('du', 'Dunărea', 240, 300, '#bfdbfe', true, 14)] } },
  { c: 'B', poza: 'arata', t: 'Dunărea intră în România la Baziaș. Printre munți, și-a săpat drum prin Defileul Dunării, unde sunt Cazanele. Aici s-a construit barajul de la Porțile de Fier. Apoi curge spre est, prin sudul țării, la granița cu Serbia și cu Bulgaria.', s: { obiecte: [harta(RELIEF), ...DRUM_DUNARE] } },
  { c: 'B', poza: 'arata', t: 'Lângă Dobrogea, Dunărea se întoarce spre nord, apoi iar spre est. Se varsă în Marea Neagră prin trei brațe: Chilia, Sulina și Sfântu Gheorghe. Între brațe s-a format Delta Dunării.', s: { obiecte: [harta(RELIEF), ...BRATE] } },
  { c: 'C', poza: 'gandeste', t: 'Pe Dunăre merg și vapoare?' },
  { c: 'B', poza: 'arata', t: 'Da! Dunărea e o cale de transport pe apă, cu porturi ca Galați și Brăila. Canalul Dunăre – Marea Neagră duce vapoarele pe un drum mai scurt până la mare, spre Constanța.', s: { obiecte: [harta(RELIEF), ...oras('gl', 'Galați', 350, 190), ...oras('cta', 'Constanța', 375, 265), pe('can', 'Canalul Dunăre – Marea Neagră', 300, 245, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Prin câte brațe se varsă Dunărea în Marea Neagră?', var: ['trei', 'două', 'cinci'], corect: 'trei', bine: 'Bravo! Chilia, Sulina și Sfântu Gheorghe.', rau: 'Dunărea se desface în trei brațe: Chilia, Sulina și Sfântu Gheorghe.' }, s: { obiecte: [harta(RELIEF), ...BRATE] } },
  { c: 'B', q: { text: 'Care este un braț al Dunării?', var: ['Sulina', 'Mureș', 'Jiu'], corect: 'Sulina', bine: 'Corect! Brațul Sulina e cel din mijloc.', rau: 'Mureșul și Jiul sunt râuri. Brațele Dunării sunt Chilia, Sulina și Sfântu Gheorghe.' }, s: { obiecte: [harta(RELIEF), ...cu(BRATE, 'su', { lumina: true })] } },

  // Lacuri, ape subterane, mare
  { cap: 7, c: 'B', poza: 'arata', t: 'Lacurile sunt ape care stau pe loc, în gropi ale pământului. Sus, în munți, sunt lacuri glaciare, ca Bâlea și Bucura, în gropi săpate demult de ghețari. Lacul Sfânta Ana s-a format în craterul unui vulcan stins. Lacul Roșu s-a format când o bucată de munte a oprit un pârâu.', s: { obiecte: [harta(RELIEF + rauri()), ...LACURI.slice(0, 8)] } },
  { c: 'B', poza: 'arata', t: 'Alte lacuri sunt făcute de oameni, în spatele unui baraj: Vidraru, pe Argeș, și Porțile de Fier, pe Dunăre. Ele dau apă și curent electric, prin hidrocentrale. Lângă mare sunt lacuri ca Razim, iar lacul Techirghiol are apă sărată și nămol folosit la tratamente.', s: { obiecte: [harta(RELIEF + rauri()), ...LACURI.slice(8)] } },
  { c: 'B', q: { text: 'Ce fel de lac este Vidraru?', var: ['lac de baraj, făcut de oameni', 'lac glaciar', 'lac vulcanic'], corect: 'lac de baraj, făcut de oameni', bine: 'Bravo! Vidraru e un lac de baraj, pe râul Argeș.', rau: 'Bâlea e glaciar, iar Sfânta Ana vulcanic. Vidraru e un lac de baraj, făcut de oameni.' }, s: { obiecte: [harta(RELIEF + rauri()), ...LACURI.filter((o) => !/^(bcr|ros)/.test(o.k))] } },
  { c: 'B', poza: 'arata', t: 'Sub pământ se află apele subterane. Din ele scoatem apă prin fântâni. Unele ies singure la suprafață, prin izvoare. Izvoarele minerale, ca la Borsec, au gust deosebit, iar apele calde, numite termale, sunt la Băile Herculane și la Băile Felix.', s: { obiecte: SUBTERAN } },
  { c: 'B', poza: 'arata', t: 'La sud-est se află Marea Neagră. Apa ei e sărată, dar mai puțin sărată decât a oceanului. Pe țărm sunt plaje, stațiuni și portul Constanța, cel mai mare port al țării.', s: { obiecte: MARE } },
  { c: 'B', q: { text: 'De unde scot oamenii apă cu ajutorul fântânilor?', var: ['din apele subterane', 'din Marea Neagră', 'din nori'], corect: 'din apele subterane', bine: 'Corect! Fântâna ajunge până la apa de sub pământ.', rau: 'Apa mării e sărată, iar norii sunt sus. Fântânile scot apă din apele subterane.' }, s: { obiecte: SUBTERAN } },
  { c: 'B', poza: 'arata', t: 'Apele ne sunt de mare folos: apă de băut, irigații pentru câmpuri, curent electric, pește și transport. De aceea le ocrotim: nu aruncăm gunoaie în râuri și nu risipim apa.', s: { obiecte: FOLOS } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Urmărim drumul unui strop de ploaie căzut în Munții Făgăraș. Ajunge într-un pârâu, apoi în Olt. Oltul curge spre sud și se varsă în Dunăre, iar Dunărea îl duce în Marea Neagră.', s: { obiecte: [harta(RELIEF + rauri(undefined, ['olt'])), ...ET_RAURI(['olt']), ...BRATE] } },
  { c: 'B', q: { text: 'Un strop de ploaie cade în râul Someș. Pe ce drum ajunge în Marea Neagră?', var: ['Someș, Tisa, Dunăre, mare', 'Someș, Olt, mare', 'Someș, direct în mare'], corect: 'Someș, Tisa, Dunăre, mare', bine: 'Bravo! Someșul se varsă în Tisa, Tisa în Dunăre, iar Dunărea în mare.', rau: 'Someșul curge spre vest și se varsă în Tisa. Tisa duce apa în Dunăre, iar Dunărea în Marea Neagră.' }, s: { obiecte: [harta(RELIEF + rauri(undefined, ['somes'])), ...ET_RAURI(['somes'])] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: o săptămână ploioasă nu schimbă clima. O zi cu zăpadă în aprilie ține de vreme, nu de climă. Clima se află din măsurători făcute mulți ani la rând.', s: { obiecte: VREME } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: râul și fluviul. Râul se varsă în alt râu, într-un lac sau într-un fluviu. Fluviul, ca Dunărea, se varsă direct în mare. Și nu toate râurile se varsă direct în Dunăre: unele ajung întâi în Tisa.', s: { obiecte: [et('r1', 'râul → alt râu, lac sau fluviu', 312, 120, '#bfdbfe', 22), et('r2', 'fluviul → marea', 312, 200, '#99f6e4', 22)] } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['Dunărea se varsă direct în mare', 'Oltul se varsă în Marea Neagră', 'Mureșul se varsă în Olt'], corect: 'Dunărea se varsă direct în mare', bine: 'Corect! Dunărea e un fluviu.', rau: 'Oltul se varsă în Dunăre, iar Mureșul în Tisa. Direct în mare se varsă fluviul Dunărea.' } },
  { c: 'B', q: { text: 'Ana locuiește în Dobrogea, lângă mare. Cum e clima acolo, față de munte?', var: ['mai caldă și mai uscată', 'mai rece și mai umedă', 'la fel ca la munte'], corect: 'mai caldă și mai uscată', bine: 'Bravo! Dobrogea e joasă și e cea mai uscată parte a țării.', rau: 'Dobrogea e joasă și în estul țării, unde aerul e uscat. E mai caldă și mai uscată decât muntele.' }, s: { obiecte: [harta(RELIEF), ...CLIMA.slice(6)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre clima și apele României.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Vremea: cum e azi. Clima: vremea obișnuită, an după an.', 'Clima României: temperat-continentală, cu 4 anotimpuri.', 'Munte: rece și umed. Vest: umed. Est și Dobrogea: uscat.', 'Vânturi: Crivățul (iarna, rece, din nord-est), Austrul (uscat, în sud-vest).', 'Râurile pornesc din Carpați; Mureșul, Someșul, Crișurile ajung în Tisa, celelalte direct în Dunăre.', 'Dunărea: fluviu; 3 brațe: Chilia, Sulina, Sfântu Gheorghe; Delta.', 'Lacuri: glaciare, vulcanic, de baraj; ape subterane; Marea Neagră.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['climă: vremea obișnuită a unui loc, an după an', 'precipitații: ploaia și zăpada', 'afluent: râu care se varsă în altul mai mare', 'fluviu: apă curgătoare mare, care se varsă în mare', 'albie: șanțul prin care curge apa', 'ape subterane: apele de sub pământ'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Vremea este starea aerului într-o anumită zi. Clima este felul în care e vremea de obicei, an după an.',
    'România are o climă temperat-continentală: 4 anotimpuri, veri calde, ierni reci.',
    'La munte e mai rece și cad mai multe precipitații. Vestul e mai umed, estul mai uscat; Dobrogea e cea mai secetoasă.',
    'Vânturi: Crivățul (rece, iarna, dinspre nord-est, aduce viscol), Austrul (uscat, în sud-vest).',
    'Râurile pornesc din Carpați. Mureșul, Someșul și Crișurile se varsă în Tisa; Jiul, Oltul, Argeșul, Ialomița, Siretul și Prutul, direct în Dunăre.',
    'Dunărea este un fluviu; se varsă în Marea Neagră prin 3 brațe: Chilia, Sulina, Sfântu Gheorghe.',
    'Lacuri: glaciare (Bâlea, Bucura), vulcanic (Sfânta Ana), de baraj (Vidraru, Porțile de Fier). Ape subterane, izvoare minerale, Marea Neagră.',
  ],
  cuvinte: [
    { cuvant: 'climă', sens: 'felul în care e vremea de obicei într-un loc, an după an' },
    { cuvant: 'precipitații', sens: 'apa care cade din nori: ploaia, zăpada, grindina' },
    { cuvant: 'afluent', sens: 'râu care se varsă în alt râu, mai mare' },
    { cuvant: 'fluviu', sens: 'apă curgătoare foarte mare, care se varsă în mare' },
    { cuvant: 'albie', sens: 'șanțul prin care curge apa unui râu' },
    { cuvant: 'ape subterane', sens: 'apele aflate sub pământ' },
  ],
  intrebari: [
    { q: 'Ce climă are România?', r: 'Temperat-continentală, cu patru anotimpuri.' },
    { q: 'Prin ce brațe se varsă Dunărea în Marea Neagră?', r: 'Chilia, Sulina și Sfântu Gheorghe.' },
    { q: 'În ce râu se varsă Mureșul și Someșul?', r: 'În Tisa, care se varsă apoi în Dunăre.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Clima: vremea obișnuită. Râurile pornesc din Carpați și ajung, direct sau prin Tisa, în Dunăre.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce instrument măsoară temperatura aerului?', null, 'termometrul', ['busola', 'rigla']),
    e('Ce climă are România?', null, 'temperat-continentală', ['tropicală', 'polară']),
    e('În ce mare se varsă Dunărea?', null, 'Marea Neagră', ['Marea Mediterană', 'Marea Nordului']),
    e('Vântul rece de iarnă, care aduce viscol, este:', null, 'Crivățul', ['Austrul', 'briza']),
    // mediu
    e('Lacul Sfânta Ana este un lac:', null, 'vulcanic', ['glaciar', 'de baraj'], 'S-a format în craterul unui vulcan stins.'),
    e('Care este un braț al Dunării?', null, 'Sfântu Gheorghe', ['Mureș', 'Jiu'], 'Chilia, Sulina, Sfântu Gheorghe.'),
    e('Un râu care se varsă în alt râu mai mare se numește:', null, 'afluent', ['fluviu', 'izvor']),
    e('Unde cad mai multe precipitații?', null, 'la munte', ['la câmpie', 'în Dobrogea'], 'Cu cât urcăm, cu atât e mai rece și mai umed.'),
    e('Cu ce instrument se măsoară precipitațiile?', null, 'pluviometrul', ['termometrul', 'girueta'], 'Pluviometrul strânge și măsoară apa căzută.'),
    e('Ce fluviu este mai lung decât Dunărea, în Europa?', null, 'Volga', ['Oltul', 'Prutul'], 'Dunărea e al doilea fluviu din Europa, după Volga.'),
    // de gândire
    e('Someșul își duce apa în Dunăre prin:', null, 'Tisa', ['Olt', 'Prut'], 'Someșul se varsă în Tisa, iar Tisa în Dunăre.'),
    e('Azi e furtună. Asta spune ceva despre:', null, 'vreme', ['climă', 'relief'], 'O zi anume ține de vreme; clima e vremea obișnuită, an de an.'),
    e('De ce e mai umed în vestul țării?', null, 'vine aer umed dinspre Oceanul Atlantic', ['bate Crivățul', 'e lângă Marea Neagră'], 'Aerul umed vine de departe, dinspre Oceanul Atlantic.'),
    e('Ce lac s-a format în spatele unui baraj, făcut de oameni?', null, 'Porțile de Fier', ['Bucura', 'Sfânta Ana'], 'Bucura e glaciar, Sfânta Ana vulcanic.'),
  ];
}
