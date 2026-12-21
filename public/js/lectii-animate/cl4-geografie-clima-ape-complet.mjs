// Geografie, clasa a IV-a (varianta Completă): Clima și apele României, pe larg. Vremea și clima; temperatura și
// precipitațiile; clima temperat-continentală; diferențe după relief (munte – câmpie) și după poziție (vestul mai umed,
// cu aer venit dinspre Oceanul Atlantic; estul mai uscat); vânturile Crivățul și Austrul; râurile pornesc din Carpați
// în toate direcțiile; Mureșul și Someșul ajung întâi în Tisa, celelalte direct în Dunăre; Dunărea, fluviul, și cele
// trei brațe; lacuri glaciare (Bâlea, Bucura), vulcanic (Sfânta Ana), de baraj (Vidraru, Porțile de Fier), lagune
// (Razim); ape subterane și izvoare minerale; Marea Neagră; capcane: vremea nu e totuna cu clima, nu orice râu se varsă
// direct în Dunăre, fluviul se varsă în mare; aplicăm: clima și apele localității mele. Varianta De bază:
// cl4-geografie-clima-ape. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-clima-ape-complet', baza: 'cl4-geografie-clima-ape', titlu: 'Clima și apele României', icon: '🌦️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-clima-ape'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un oraș: semnul pe hartă și, sub el, numele într-o etichetă
const oras = (k, l, x, y, e = '🔴', m = 14, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
const tara = (k, w, x, y, bg = '#fde68a', m = 16) => ({ k, w, box: true, bg, m, x, y });
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// râurile principale (desen)
const RAURI = { mures: 'M243 108 205 123 163 150 133 162 66 145 28 147', olt: 'M255 120 255 162 222 168 192 180 192 210 196 252 201 291', siret: 'M259 39 276 84 306 126 318 156 346 189', jiu: 'M150 192 171 258 180 289', somes: 'M201 84 175 96 163 78 133 45', arges: 'M205 192 217 228 268 246 285 271' };
const rauri = (care = Object.keys(RAURI), gros = []) => care.map((r) => `<path d="${RAURI[r]}" fill="none" stroke="#2563eb" stroke-width="${gros.includes(r) ? 5 : 3}" stroke-linejoin="round"/>`).join('');
const pe = (k, w, x, y, bg = '#ffffff', lum = false) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m: 12, ...P(x, y), lumina: lum });
const CLIMA = [
  { k: 'cr', e: '🌬️', m: 40, ...P(392, 70) }, pe('crt', 'Crivățul: iarna, rece, din nord-est', 330, 22, '#bfdbfe'),
  { k: 'au', e: '💨', m: 34, ...P(20, 232) }, pe('aut', 'Austrul: în sud-vest, uscat', 60, 268, '#fde68a'),
  pe('vu', 'vestul: mai umed', 60, 105, '#bbf7d0'), pe('eu', 'estul: mai uscat', 362, 160, '#fed7aa'), pe('mu', 'munții: mai răcoros', 200, 100, '#e5e7eb'),
];
const ET_RAURI = (lum = []) => [['mures', 'Mureș', 100, 140], ['olt', 'Olt', 176, 215], ['siret', 'Siret', 286, 100], ['jiu', 'Jiu', 155, 262], ['somes', 'Someș', 175, 72], ['arges', 'Argeș', 280, 236], ['prut', 'Prut', 372, 120]].map(([k, w, x, y]) => pe(k, w, x, y, '#bfdbfe', lum.includes(k)));
const BRATE = [pe('ch', 'Chilia', 425, 185, '#99f6e4'), pe('su', 'Sulina', 425, 207, '#99f6e4'), pe('sg', 'Sf. Gheorghe', 418, 230, '#99f6e4')];
const LACURI = [...oras('bal', 'Bâlea (glaciar)', 206, 172, '💧', 16), ...oras('buc', 'Bucura (glaciar)', 120, 200, '💧', 16), ...oras('sfa', 'Sf. Ana (vulcanic)', 259, 140, '💧', 16), ...oras('vid', 'Vidraru (baraj)', 216, 210, '💧', 16), ...oras('pf', 'Porțile de Fier (baraj)', 110, 236, '💧', 16), ...oras('raz', 'Razim', 387, 228, '💧', 16)];
const VREME = [et('v1', 'vremea: cum e azi, acum', 312, 110, '#bfdbfe', 22), et('v2', 'clima: cum e vremea de obicei, an de an', 312, 200, '#fde68a', 22)];
const INSTR = [ob('i1', '🌡️', 'temperatura: termometrul', 200, 150, 80), ob('i2', '🌧️', 'precipitațiile: ploaie, zăpadă', 424, 150, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi cercetăm vremea de obicei a României, adică clima, și urmărim drumul apelor: de la izvoare, prin râuri, la Dunăre și la mare.', s: { obiecte: [ob('a', '🌦️', '', 200, 160, 110), ob('b', '🌊', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri a plouat, iar azi e soare. Clima se schimbă în fiecare zi?' },
  { c: 'B', poza: 'arata', t: 'Nu, aceea e vremea! Vremea se schimbă de la o zi la alta. Clima e vremea obișnuită a unui loc, an după an. Hai să vedem diferența.', s: { obiecte: VREME } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să cunoaștem clima, oamenii măsoară zilnic, mulți ani la rând, temperatura aerului, cu termometrul, și precipitațiile: cât plouă și câtă zăpadă cade.', s: { obiecte: INSTR } },
  { c: 'B', poza: 'arata', t: 'România are o climă temperat-continentală: patru anotimpuri, veri calde, ierni reci, fără căldură sau ger prea mari. Altitudinea schimbă clima: la munte e mai rece și cad mai multe precipitații decât la câmpie.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(6)] } },
  { c: 'B', poza: 'arata', t: 'Contează și poziția. În vest ajunge aer mai umed, venit de departe, dinspre Oceanul Atlantic. În est, aerul e mai uscat, iar Dobrogea e cea mai secetoasă parte a țării.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(4)] } },
  { c: 'B', poza: 'arata', t: 'Iarna, dinspre nord-est, bate Crivățul, un vânt rece care aduce viscol în Moldova și în Câmpia Română. În sud-vest bate Austrul, un vânt uscat.', s: { obiecte: [harta(RELIEF), ...CLIMA] } },
  { c: 'B', q: { text: 'Unde cad mai multe ploi și zăpezi?', var: ['la munte', 'la câmpie', 'pe țărmul mării'], corect: 'la munte', bine: 'Corect! La munte e mai rece și cad mai multe precipitații.', rau: 'Câmpia și țărmul sunt mai joase și mai uscate. La munte cad cele mai multe ploi și zăpezi.' } },
  { c: 'B', poza: 'arata', t: 'Acum apele. Cele mai multe râuri pornesc din Munții Carpați și curg în toate direcțiile, ca razele unei roți. Mureșul și Someșul curg spre vest, Oltul și Jiul spre sud, Siretul spre sud-est.', s: { obiecte: [harta(RELIEF + rauri()), ...ET_RAURI()] } },
  { c: 'B', poza: 'arata', t: 'Dunărea este marele fluviu al țării. Un fluviu e o apă mare, care se varsă în mare. Dunărea curge prin sud și se varsă în Marea Neagră prin trei brațe: Chilia, Sulina și Sfântu Gheorghe. Între ele s-a format Delta Dunării.', s: { obiecte: [harta(RELIEF + rauri()), ...BRATE] } },
  { c: 'B', poza: 'arata', t: 'Lacurile glaciare, ca Bâlea și Bucura, sunt sus, în munți. Sfânta Ana e un lac vulcanic, în craterul unui vulcan stins. Vidraru și Porțile de Fier sunt lacuri de baraj, făcute de oameni. Lângă mare e lacul Razim.', s: { obiecte: [harta(RELIEF + rauri()), ...LACURI] } },
  { c: 'B', poza: 'arata', t: 'Sub pământ sunt ape subterane, din care beau oamenii prin fântâni. Unele ies la suprafață ca izvoare minerale, cu gust deosebit. La sud-est se află Marea Neagră, cu plaje și cu portul Constanța.', s: { obiecte: [ob('f', '🪣', 'ape subterane: fântâni', 150, 150, 70), ob('m', '🫧', 'izvoare minerale', 312, 150, 70), ob('mn', '🏖️', 'Marea Neagră', 474, 150, 70)] } },
  { c: 'B', q: { text: 'Ce lac este făcut de oameni?', var: ['Vidraru', 'Sfânta Ana', 'Bâlea'], corect: 'Vidraru', bine: 'Bravo! Vidraru e un lac de baraj, pe râul Argeș.', rau: 'Sfânta Ana e vulcanic, iar Bâlea e glaciar, amândouă naturale. Vidraru e un lac de baraj, făcut de oameni.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Urmărim drumul unui strop de ploaie căzut în Munții Făgăraș. Ajunge într-un pârâu, apoi în Olt. Oltul curge spre sud și se varsă în Dunăre. Dunărea îl duce până în Marea Neagră.', s: { obiecte: [harta(RELIEF + rauri(undefined, ['olt'])), ...ET_RAURI(['olt']), ...BRATE] } },
  { c: 'B', q: { text: 'Siretul curge spre sud-est. În ce se varsă?', var: ['în Dunăre', 'în Olt', 'în lacul Bâlea'], corect: 'în Dunăre', bine: 'Corect! Siretul se varsă în Dunăre, aproape de Galați.', rau: 'Urmărește Siretul pe hartă: el ajunge până la Dunăre, aproape de Galați.' }, s: { obiecte: [harta(RELIEF + rauri(undefined, ['siret'])), ...ET_RAURI(['siret'])] } },
  { c: 'B', q: { text: 'În ce parte a țării bate Crivățul?', var: ['în est și în sud-est', 'doar în vest', 'doar în munți'], corect: 'în est și în sud-est', bine: 'Bravo! Crivățul vine din nord-est și bate peste Moldova și Câmpia Română.', rau: 'Crivățul vine dinspre nord-est. El bate mai ales în Moldova, în Dobrogea și în Câmpia Română.' }, s: { obiecte: [harta(RELIEF), ...CLIMA] } },
  { c: 'C', poza: 'gandeste', t: 'Deci în Dobrogea e uscat și mai bate și Crivățul iarna. Acolo e greu pentru plante fără apă!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o săptămână ploioasă nu schimbă clima. Clima se află din măsurători făcute mulți ani la rând. O zi cu ninsoare în aprilie e vreme, nu climă.', s: { obiecte: VREME } },
  { c: 'B', q: { text: 'Mâine va ninge, spune prognoza. Despre ce vorbește?', var: ['despre vreme', 'despre climă', 'despre relief'], corect: 'despre vreme', bine: 'Corect! Ce se întâmplă mâine e vremea. Clima e vremea obișnuită, an după an.', rau: 'Prognoza spune cum va fi vremea mâine. Clima e vremea obișnuită, măsurată mulți ani.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toate râurile se varsă direct în Dunăre. Mureșul și Someșul ies din țară și se varsă în Tisa, în Ungaria. Abia Tisa le duce apa în Dunăre.', s: { obiecte: [harta(RELIEF + rauri(['mures', 'somes'], ['mures', 'somes'])), ...ET_RAURI(['mures', 'somes'])] } },
  { c: 'B', q: { text: 'În ce râu se varsă Mureșul?', var: ['în Tisa', 'în Olt', 'în Marea Neagră'], corect: 'în Tisa', bine: 'Bravo! Mureșul se varsă în Tisa, iar Tisa în Dunăre.', rau: 'Mureșul curge spre vest, iese din țară și se varsă în Tisa, în Ungaria.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: râul și fluviul. Râul se varsă în alt râu, într-un lac sau în fluviu. Fluviul, ca Dunărea, e o apă foarte mare, care se varsă direct în mare.', s: { obiecte: [et('r1', 'râul → alt râu, lac sau fluviu', 312, 120, '#bfdbfe', 22), et('r2', 'fluviul → marea', 312, 200, '#99f6e4', 22)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum cercetează-ți localitatea, {nume}. E la munte, la deal sau la câmpie? Atunci e mai răcoroasă sau mai caldă? Ce râu trece pe acolo și în ce se varsă?', s: { obiecte: [et('a0', 'Clima și apele localității mele', 312, 40, '#e0f2fe', 22), et('a1', 'Relieful: …   Clima: …', 312, 110, '#ffffff', 19), et('a2', 'Vântul care bate iarna: …', 312, 170, '#ffffff', 19), et('a3', 'Râul: …   se varsă în: …', 312, 230, '#ffffff', 19), et('a4', 'Un lac din apropiere: …', 312, 290, '#ffffff', 19)] } },
  { c: 'B', q: { text: 'Ana locuiește în Dobrogea, lângă mare. Cum e clima acolo, față de munte?', var: ['mai caldă și mai uscată', 'mai rece și mai umedă', 'la fel ca la munte'], corect: 'mai caldă și mai uscată', bine: 'Corect! Dobrogea e joasă și e cea mai uscată parte a țării.', rau: 'Dobrogea e joasă și în estul țării, unde aerul e uscat. E mai caldă și mai uscată decât muntele.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu stau la câmpie, lângă Argeș. Argeșul se varsă în Dunăre, iar iarna simt Crivățul!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Și apa e prețioasă: nu aruncăm gunoaie în râuri și închidem robinetul când nu-l folosim.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte clima și apele României.', s: { obiecte: [], card: { titlu: '⭐ Clima și apele României', randuri: ['Vremea: azi. Clima: vremea obișnuită, an de an.', 'Clima temperat-continentală; munte rece și umed, est uscat; Crivățul, Austrul.', 'Râurile pornesc din Carpați; Mureșul și Someșul ajung în Tisa, celelalte în Dunăre.', 'Dunărea: 3 brațe, Chilia, Sulina, Sf. Gheorghe; Delta; Marea Neagră.', 'Lacuri: glaciare, vulcanic, de baraj, lagune; ape subterane, izvoare minerale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Clima: vremea obișnuită. Râurile pornesc din Carpați și ajung, direct sau prin Tisa, în Dunăre.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce instrument măsoară temperatura aerului?', null, 'termometrul', ['busola', 'rigla']),
    b('Ce climă are România?', null, 'temperat-continentală', ['tropicală', 'polară']),
    b('În ce mare se varsă Dunărea?', null, 'Marea Neagră', ['Marea Mediterană', 'Marea Nordului']),
    // mediu
    e('Lacul Sfânta Ana este un lac:', null, 'vulcanic', ['glaciar', 'de baraj'], 'S-a format în craterul unui vulcan stins.'),
    e('Care este un braț al Dunării?', null, 'Sfântu Gheorghe', ['Mureș', 'Jiu'], 'Chilia, Sulina, Sfântu Gheorghe.'),
    e('Vântul uscat din sud-vestul țării se numește:', null, 'Austrul', ['Crivățul', 'viscolul']),
    // de gândire
    e('Someșul își duce apa în Dunăre prin:', null, 'Tisa', ['Olt', 'Prut'], 'Someșul se varsă în Tisa, iar Tisa în Dunăre.'),
    e('Azi e furtună. Asta spune ceva despre:', null, 'vreme', ['climă', 'relief'], 'O zi anume ține de vreme; clima e vremea obișnuită, an de an.'),
  ];
}
