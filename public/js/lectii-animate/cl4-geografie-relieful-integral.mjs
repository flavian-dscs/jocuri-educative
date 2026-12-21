// Geografie, clasa a IV-a (varianta Integrală): Relieful României — toată lecția, spusă concis.
// Ce știm deja: ce este relieful. Formele de relief: muntele (vârfuri, versanți, văi adânci), dealul (vârf rotunjit,
// pante line), podișul (înalt, aproape neted, tăiat de văi), câmpia (joasă, netedă), delta (uscat nou, la vărsarea
// fluviului); valea și depresiunea. Altitudinea (de la nivelul mării, în metri) și culorile hărții fizice.
// Caracteristici: variat, proporționat (cam o treime fiecare treaptă), în trepte ca un amfiteatru, în inele în jurul
// Podișului Transilvaniei. Munții Carpați: Orientali (cei mai lungi, vulcani stinși), Meridionali (cei mai înalți,
// Moldoveanu 2 544 m în Munții Făgăraș), Occidentali (cei mai scunzi, despărțiți de văi). Dealuri și podișuri:
// Subcarpații, Podișul Getic, Dealurile de Vest, Podișul Transilvaniei, al Moldovei, al Dobrogei (Munții Măcinului,
// cei mai vechi). Câmpiile: Câmpia Română (cea mai mare), Câmpia de Vest; luncile; Delta Dunării (cea mai nouă și cea
// mai joasă). Exersăm: de la vest la est; drumul București – Ploiești – Brașov. Capcane: verdele hărții nu e pădure;
// Podișul Transilvaniei nu e munte; Moldoveanu nu e în Moldova. Varianta De bază: cl4-geografie-relieful. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relieful-integral', baza: 'cl4-geografie-relieful', titlu: 'Relieful României: trepte de relief', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relieful'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Formele de relief', 'Altitudinea și harta fizică', 'Cum este relieful României', 'Munții', 'Dealurile și podișurile', 'Câmpiile și Delta', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const obi = (k, e, l, x, y = 150, m = 70) => ({ ...ob(k, e, l, x, y, m), cls: 'ingust' }); // etichetă lungă, pe două rânduri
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
const txt = (x, y, t, m = 17, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// formele de relief, văzute din lateral (desen 600 × 250)
const FORME = { k: 'forme', img: svg(`<polygon points="5,205 70,60 92,85 115,40 185,205" fill="#b45309"/><path d="M175 205 Q245 95 315 205Z" fill="#fde68a"/><polygon points="320,205 338,125 392,125 400,150 408,125 462,125 480,205" fill="#fbbf24"/><rect x="485" y="185" width="115" height="20" fill="#86efac"/><rect y="205" width="600" height="6" fill="#a16207"/>${txt(95, 240, 'munte', 20, '#fef3c7')}${txt(245, 240, 'deal', 20, '#fef3c7')}${txt(400, 240, 'podiș', 20, '#fef3c7')}${txt(542, 240, 'câmpie', 20, '#fef3c7')}`, 600, 250), x: 312, y: 150, m: 600, h: 250 };
const VALE = [ob('v1', '🏞️', 'valea: locul jos pe unde curge un râu', 170, 140, 90), ob('v2', '🏘️', 'depresiunea: loc jos, între munți sau dealuri', 454, 140, 90)].map((o) => ({ ...o, cls: 'ingust' }));
const TREPTE = { k: 'trepte', img: svg(`<polygon points="0,250 0,205 600,205 600,250" fill="#86efac"/><polygon points="110,205 150,140 450,140 490,205" fill="#fde68a"/><polygon points="230,140 285,45 310,25 335,45 390,140" fill="#b45309"/>${txt(55, 235, 'câmpii')}${txt(545, 235, 'câmpii')}${txt(300, 180, 'dealuri și podișuri')}${txt(310, 125, 'munți', 18, '#fef3c7')}`, 600, 260), x: 312, y: 180, m: 600, h: 260 };
// altitudinea: de la nivelul mării în sus (desen 600 × 260)
const ALT = { k: 'alt', img: svg(`<rect y="215" width="600" height="45" fill="#7dd3fc"/>${txt(80, 245, 'nivelul mării: 0 m', 16)}<polygon points="200,215 330,40 460,215" fill="#b45309"/><line x1="330" y1="40" x2="520" y2="40" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6"/><line x1="500" y1="40" x2="500" y2="215" stroke="#fde68a" stroke-width="4"/><polygon points="500,30 492,46 508,46" fill="#fde68a"/>${txt(555, 130, 'altitudinea', 16, '#fde68a')}`, 600, 260), x: 312, y: 180, m: 600, h: 260 };
const LEGENDA = [et('l0', 'Culorile hărții fizice', 312, 45, '#e0f2fe', 22), et('l1', '🟩 verde: câmpii, locuri joase', 312, 105, '#bbf7d0', 19), et('l2', '🟨 galben, portocaliu: dealuri și podișuri', 312, 160, '#fef3c7', 19), et('l3', '🟫 maro: munți (mai închis = mai înalt)', 312, 215, '#fed7aa', 19), et('l4', '🟦 albastru: ape (râuri, lacuri, mări)', 312, 270, '#bfdbfe', 19)];
const PROP = [et('p0', 'Relieful României: variat și proporționat', 312, 50, '#e0f2fe', 21), et('p1', '🟫 munți: cam o treime', 312, 120, '#fed7aa', 20), et('p2', '🟨 dealuri și podișuri: cam o treime', 312, 180, '#fef3c7', 20), et('p3', '🟩 câmpii: cam o treime', 312, 240, '#bbf7d0', 20), et('p4', '+ Delta Dunării', 312, 300, '#99f6e4', 18)];
const pe = (k, w, x, y, bg, lum = false) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m: 12, ...P(x, y), lumina: lum });
const MUNTI = (lum = []) => [pe('co', 'Carpații Orientali', 262, 100, '#fed7aa', lum.includes('co')), pe('cm', 'Carpații Meridionali', 150, 222, '#fed7aa', lum.includes('cm')), pe('cc', 'Carpații Occidentali', 95, 175, '#fed7aa', lum.includes('cc'))];
const DEALURI = (lum = [], care = ['pt', 'pm', 'pd', 'sc', 'pg', 'dv']) => [['pt', 'Podișul Transilvaniei', 182, 128], ['pm', 'Podișul Moldovei', 345, 150], ['pd', 'Podișul Dobrogei', 352, 252], ['sc', 'Subcarpații', 285, 195], ['pg', 'Podișul Getic', 165, 232], ['dv', 'Dealurile de Vest', 70, 98]].filter(([k]) => care.includes(k)).map(([k, w, x, y]) => pe(k, w, x, y, '#fef9c3', lum.includes(k)));
const CAMPII = (lum = []) => [['cr', 'Câmpia Română', 245, 262, '#bbf7d0'], ['cv', 'Câmpia de Vest', 40, 160, '#bbf7d0'], ['dd', 'Delta Dunării', 402, 214, '#99f6e4']].map(([k, w, x, y, bg]) => pe(k, w, x, y, bg, lum.includes(k)));
const MOLDOVEANU = oras('mv', 'Moldoveanu 2 544 m', 211, 180, '🔺', 20);
const DRUM = [...oras('buc', 'București', 268, 250, '⭐', 18), ...oras('plo', 'Ploiești', 264, 220), ...oras('bv', 'Brașov', 247, 177)];
const CARPATI3 = [et('k1', 'Orientali: cei mai lungi, cu vulcani stinși', 312, 80, '#fed7aa', 19), et('k2', 'Meridionali: cei mai înalți, creste ascuțite', 312, 160, '#fed7aa', 19), et('k3', 'Occidentali: cei mai scunzi, despărțiți de văi', 312, 240, '#fed7aa', 19)];
const LUNCA = [obi('u1', '🌊', 'lunca: loc jos și neted, lângă râu', 170, 140, 90), obi('u2', '🌾', 'câmpia: grânarul țării', 454, 140, 90), et('u3', 'apa râului poate inunda lunca', 312, 290, '#bfdbfe', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi citim harta fizică a României ca niște geografi adevărați. Aflăm ce forme de relief are țara noastră, unde se află ele și de ce spunem că relieful e așezat în trepte.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'C', poza: 'gandeste', t: 'Când mergem la bunici, la munte, mașina urcă tot timpul și mi se înfundă urechile!' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că urcați tot mai sus! Azi aflăm și cum se măsoară această înălțime.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Relieful înseamnă toate formele pe care le are suprafața pământului: locuri înalte și locuri joase, netede sau cu pante. În orizontul local ai văzut deja câteva: poate un deal, o vale sau un munte.', s: { obiecte: [ob('a', '⛰️', '', 200, 160, 110), ob('b', '🌾', '', 424, 160, 110)] } },
  { c: 'B', q: { text: 'Ce este relieful?', var: ['formele suprafeței pământului', 'vremea de afară', 'apele unei țări'], corect: 'formele suprafeței pământului', bine: 'Corect! Munții, dealurile și câmpiile sunt forme de relief.', rau: 'Vremea ține de climă, iar apele sunt altă temă. Relieful înseamnă formele suprafeței pământului.' } },

  // Formele de relief
  { cap: 2, c: 'B', poza: 'arata', t: 'Muntele este o formă de relief foarte înaltă, cu vârfuri, cu coaste abrupte, numite versanți, și cu văi adânci. Dealul este mai scund, cu vârful rotunjit și cu pante line.', s: { obiecte: [FORME] } },
  { c: 'B', poza: 'arata', t: 'Podișul este un loc înalt, cu suprafața aproape netedă, tăiat de văi. Câmpia este un loc jos, neted sau ușor vălurit, bun pentru agricultură.', s: { obiecte: [FORME] } },
  { c: 'B', poza: 'arata', t: 'Delta este un uscat nou, format la vărsarea unui fluviu în mare, din nisipul și mâlul aduse de apă. Între formele mai înalte sunt văi și depresiuni. Valea e locul jos pe unde curge un râu, iar depresiunea e un loc mai jos, înconjurat de munți sau de dealuri.', s: { obiecte: VALE } },
  { c: 'B', q: { text: 'Ce formă de relief este înaltă, dar are suprafața aproape netedă?', var: ['podișul', 'muntele', 'valea'], corect: 'podișul', bine: 'Corect! Podișul e înalt și aproape neted, tăiat de văi.', rau: 'Muntele are vârfuri și pante abrupte, iar valea e un loc jos. Podișul e înalt și aproape neted.' }, s: { obiecte: [FORME] } },
  { c: 'B', q: { text: 'Cum este vârful unui deal?', var: ['rotunjit', 'foarte ascuțit', 'acoperit de ghețari'], corect: 'rotunjit', bine: 'Bravo! Dealul are vârful rotunjit și pante line.', rau: 'Vârfurile ascuțite sunt la munte. Dealul are vârful rotunjit și pante line.' }, s: { obiecte: [FORME] } },

  // Altitudinea și harta fizică
  { cap: 3, c: 'B', poza: 'arata', t: 'Înălțimea unui loc față de nivelul mării se numește altitudine. Se măsoară în metri. Țărmul mării are altitudinea zero, iar cu cât urcăm, cu atât altitudinea crește.', s: { obiecte: [ALT] } },
  { c: 'B', poza: 'arata', t: 'Pe harta fizică, altitudinea se arată prin culori. Verdele arată locurile joase, câmpiile. Galbenul și portocaliul arată dealurile și podișurile. Maroul arată munții: cu cât e mai închis, cu atât munții sunt mai înalți. Albastrul arată apele.', s: { obiecte: LEGENDA } },
  { c: 'B', q: { text: 'Ce arată culoarea verde pe harta fizică?', var: ['câmpiile, locurile joase', 'pădurile', 'munții'], corect: 'câmpiile, locurile joase', bine: 'Corect! Verdele arată locurile joase.', rau: 'Pe harta fizică, culorile arată înălțimea, nu plantele. Verdele arată câmpiile, locurile joase.' }, s: { obiecte: cu(LEGENDA, 'l1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește înălțimea unui loc față de nivelul mării?', var: ['altitudine', 'lungime', 'scară'], corect: 'altitudine', bine: 'Bravo! Altitudinea se măsoară în metri, de la nivelul mării.', rau: 'Scara arată cât e micșorată harta. Înălțimea față de nivelul mării se numește altitudine.' }, s: { obiecte: [ALT] } },

  // Cum este relieful României
  { cap: 4, c: 'B', poza: 'arata', t: 'Relieful României are câteva însușiri importante. Este variat, pentru că are munți, dealuri, podișuri, câmpii și o deltă. Este proporționat: munții, dealurile cu podișurile și câmpiile ocupă fiecare cam o treime din țară.', s: { obiecte: PROP } },
  { c: 'B', poza: 'arata', t: 'Este așezat în trepte, ca băncile unui amfiteatru. Treapta cea mai înaltă e a munților, la mijloc e treapta dealurilor și a podișurilor, iar jos, treapta câmpiilor.', s: { obiecte: [TREPTE] } },
  { c: 'B', poza: 'arata', t: 'Și este așezat ca niște inele, unul în jurul altuia. În centru e Podișul Transilvaniei. În jurul lui, arcul Munților Carpați. Apoi dealurile și podișurile, iar spre margini, câmpiile.', s: { obiecte: [harta(RELIEF), ...MUNTI(), pe('pt', 'Podișul Transilvaniei', 182, 128, '#fde68a', true)] } },
  { c: 'C', poza: 'gandeste', t: 'Ca la o țintă: în mijloc podișul, apoi inelul munților, apoi dealurile și, la margine, câmpiile!' },
  { c: 'B', q: { text: 'De ce spunem că relieful României este proporționat?', var: ['fiecare treaptă ocupă cam o treime', 'are numai munți', 'toate formele au aceeași înălțime'], corect: 'fiecare treaptă ocupă cam o treime', bine: 'Corect! Munți, dealuri și podișuri, câmpii: cam câte o treime.', rau: 'România are și munți, și dealuri, și câmpii. Proporționat înseamnă că fiecare treaptă ocupă cam o treime.' }, s: { obiecte: PROP } },
  { c: 'B', q: { text: 'Ce formă de relief se află în centrul țării?', var: ['Podișul Transilvaniei', 'Câmpia Română', 'Delta Dunării'], corect: 'Podișul Transilvaniei', bine: 'Bravo! Podișul Transilvaniei e înconjurat de arcul Carpaților.', rau: 'Câmpia Română e în sud, iar Delta în est. În centru e Podișul Transilvaniei.' }, s: { obiecte: [harta(RELIEF), pe('pt', 'Podișul Transilvaniei', 182, 128, '#fde68a', true)] } },

  // Munții
  { cap: 5, c: 'B', poza: 'arata', t: 'Munții Carpați sunt treapta cea mai înaltă. Ei formează un arc, de aceea spunem arcul carpatic. Au trei grupe: Carpații Orientali, în est, Carpații Meridionali, în sud, și Carpații Occidentali, în vest.', s: { obiecte: [harta(RELIEF), ...MUNTI()] } },
  { c: 'B', poza: 'arata', t: 'Carpații Orientali sunt cei mai lungi și au și munți vulcanici, cu vulcani stinși de foarte multă vreme. Carpații Meridionali sunt cei mai înalți, cu creste ascuțite. Carpații Occidentali sunt cei mai scunzi și sunt despărțiți de văi largi în mai multe grupe.', s: { obiecte: CARPATI3 } },
  { c: 'B', poza: 'arata', t: 'Cel mai înalt vârf din țară este Moldoveanu, de două mii cinci sute patruzeci și patru de metri. El se află în Munții Făgăraș, din Carpații Meridionali.', s: { obiecte: [harta(RELIEF), ...MUNTI().filter((o) => o.k !== 'cm'), pe('cm', 'Carpații Meridionali', 150, 252, '#fed7aa', true), ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Care Carpați sunt cei mai înalți?', var: ['Carpații Meridionali', 'Carpații Orientali', 'Carpații Occidentali'], corect: 'Carpații Meridionali', bine: 'Bravo! În Carpații Meridionali e și vârful Moldoveanu.', rau: 'Orientalii sunt cei mai lungi, Occidentalii cei mai scunzi. Cei mai înalți sunt Carpații Meridionali.' }, s: { obiecte: CARPATI3 } },
  { c: 'B', q: { text: 'În ce munți se află vârful Moldoveanu?', var: ['în Munții Făgăraș', 'în Munții Apuseni', 'în Munții Rodnei'], corect: 'în Munții Făgăraș', bine: 'Corect! În Munții Făgăraș, din Carpații Meridionali.', rau: 'Apusenii sunt în vest, iar Munții Rodnei în nord. Moldoveanu este în Munții Făgăraș.' }, s: { obiecte: [harta(RELIEF), ...MOLDOVEANU] } },

  // Dealurile și podișurile
  { cap: 6, c: 'B', poza: 'arata', t: 'A doua treaptă e a dealurilor și podișurilor. Chiar lângă munți, la est și la sud de Carpați, sunt Subcarpații, dealuri înalte. Sub Carpații Meridionali se întinde Podișul Getic, iar lângă Carpații Occidentali, Dealurile de Vest.', s: { obiecte: [harta(RELIEF), ...DEALURI(['sc', 'pg', 'dv'], ['sc', 'pg', 'dv'])] } },
  { c: 'B', poza: 'arata', t: 'În centrul țării, înconjurat de munți, este Podișul Transilvaniei. În est se află Podișul Moldovei, iar în sud-est, între Dunăre și Marea Neagră, Podișul Dobrogei. În Dobrogea sunt și cei mai vechi munți din țară, Munții Măcinului, foarte tociți de vreme.', s: { obiecte: [harta(RELIEF), ...DEALURI(['pt', 'pm', 'pd'], ['pt', 'pm', 'pd']), pe('mac', 'Munții Măcinului', 345, 222, '#fed7aa')] } },
  { c: 'B', q: { text: 'Ce podiș se află între Dunăre și Marea Neagră?', var: ['Podișul Dobrogei', 'Podișul Getic', 'Podișul Moldovei'], corect: 'Podișul Dobrogei', bine: 'Corect! Podișul Dobrogei e în sud-est, între Dunăre și mare.', rau: 'Podișul Getic e în sud, sub Carpați, iar al Moldovei în est. Între Dunăre și mare e Podișul Dobrogei.' }, s: { obiecte: [harta(RELIEF), ...DEALURI()] } },
  { c: 'B', q: { text: 'Cum se numesc dealurile înalte aflate chiar lângă Carpații Orientali și Meridionali?', var: ['Subcarpații', 'Dealurile de Vest', 'Podișul Dobrogei'], corect: 'Subcarpații', bine: 'Bravo! Sub înseamnă dedesubt: Subcarpații sunt la poalele Carpaților.', rau: 'Dealurile de Vest sunt lângă Carpații Occidentali, iar Podișul Dobrogei în sud-est. Lângă Orientali și Meridionali sunt Subcarpații.' }, s: { obiecte: [harta(RELIEF), ...DEALURI(['sc'])] } },

  // Câmpiile și Delta
  { cap: 7, c: 'B', poza: 'arata', t: 'Treapta cea mai joasă e a câmpiilor. Câmpia Română, în sud, de-a lungul Dunării, este cea mai mare câmpie a țării. În vest se află Câmpia de Vest. Pe câmpii se cultivă mult grâu și porumb, de aceea ele sunt numite grânarul țării.', s: { obiecte: [harta(RELIEF), ...CAMPII(['cr', 'cv'])] } },
  { c: 'B', poza: 'arata', t: 'Pe malurile Dunării și ale râurilor mari sunt lunci: locuri joase și netede, pe care apa le inundă uneori, când râul crește.', s: { obiecte: LUNCA } },
  { c: 'B', poza: 'arata', t: 'La vărsarea Dunării în Marea Neagră se află Delta Dunării. Ea este cea mai nouă și cea mai joasă formă de relief din țară și crește și azi, din nisipul și mâlul aduse de fluviu.', s: { obiecte: [harta(RELIEF), ...CAMPII(['dd'])] } },
  { c: 'B', q: { text: 'Care este cea mai mare câmpie a țării?', var: ['Câmpia Română', 'Câmpia de Vest', 'Delta Dunării'], corect: 'Câmpia Română', bine: 'Corect! Câmpia Română se întinde în sud, de-a lungul Dunării.', rau: 'Câmpia de Vest e mai mică, iar Delta nu e o câmpie. Cea mai mare este Câmpia Română.' }, s: { obiecte: [harta(RELIEF), ...CAMPII()] } },
  { c: 'B', q: { text: 'Care este cea mai nouă formă de relief din România?', var: ['Delta Dunării', 'Munții Carpați', 'Podișul Transilvaniei'], corect: 'Delta Dunării', bine: 'Bravo! Delta crește și azi, din mâlul adus de Dunăre.', rau: 'Munții și podișurile sunt foarte vechi. Delta Dunării e cea mai nouă: se formează și azi.' }, s: { obiecte: [harta(RELIEF), ...CAMPII(['dd'])] } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Exersăm. Mergem de la vest la est, prin mijlocul țării: Câmpia de Vest, Dealurile de Vest, Carpații Occidentali, Podișul Transilvaniei, Carpații Orientali, Subcarpații și Podișul Moldovei.', s: { obiecte: [harta(RELIEF), ...CAMPII(['cv']), ...DEALURI(['dv', 'pt', 'pm'], ['dv', 'pt', 'pm'])] } },
  { c: 'C', poza: 'gandeste', t: 'Am urcat, am coborât în podiș, am urcat iar pe munți și am coborât din nou. Ca într-un amfiteatru!' },
  { c: 'B', poza: 'arata', t: 'Acum un drum de la București la Brașov, prin Ploiești. Bucureștiul e la câmpie. După Ploiești, drumul intră printre dealurile Subcarpaților, apoi urcă în munți, înainte de Brașov.', s: { obiecte: [harta(RELIEF), ...DRUM] } },
  { c: 'B', q: { text: 'În ce ordine trece drumul prin treptele de relief?', var: ['câmpie, dealuri, munți', 'munți, câmpie, dealuri', 'dealuri, câmpie, munți'], corect: 'câmpie, dealuri, munți', bine: 'Corect! Drumul urcă treaptă cu treaptă.', rau: 'Bucureștiul e la câmpie, apoi vin dealurile Subcarpaților și, la sfârșit, munții. Drumul urcă treaptă cu treaptă.' }, s: { obiecte: [harta(RELIEF), ...DRUM] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: pe harta fizică, verdele nu înseamnă pădure, ci loc jos. Câmpia Română e verde pe hartă, deși acolo sunt mai ales lanuri, iar pădurile cele mai mari sunt pe munți.', s: { obiecte: [harta(RELIEF), ...CAMPII(['cr'])] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Podișul Transilvaniei e în mijlocul țării și e înconjurat de munți, dar nu este munte. E o treaptă mai joasă, cu dealuri și văi largi. Și a treia: vârful Moldoveanu nu e în Moldova, ci în Munții Făgăraș.', s: { obiecte: [harta(RELIEF), pe('pt', 'Podișul Transilvaniei', 182, 128, '#fde68a', true), ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Podișul Transilvaniei face parte din treapta:', var: ['dealurilor și podișurilor', 'munților', 'câmpiilor'], corect: 'dealurilor și podișurilor', bine: 'Bravo! Chiar dacă e în centru, e un podiș, nu un munte.', rau: 'Podișul e o treaptă de mijloc. Podișul Transilvaniei face parte din treapta dealurilor și podișurilor.' } },
  { c: 'B', q: { text: 'Un oraș se află pe o pată maro a hărții fizice. Unde este orașul?', var: ['la munte', 'la câmpie', 'pe malul mării'], corect: 'la munte', bine: 'Corect! Maroul arată munții.', rau: 'Verdele arată câmpiile, iar albastrul apele. Maroul arată munții, deci orașul e la munte.' }, s: { obiecte: LEGENDA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre relieful României.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Forme de relief: munte, deal, podiș, câmpie, deltă; între ele, văi și depresiuni.', 'Altitudinea: înălțimea față de nivelul mării; verde jos, galben mijloc, maro sus.', 'Relieful României: variat, proporționat, în trepte și în inele.', 'Carpații: Orientali (lungi), Meridionali (înalți), Occidentali (scunzi).', 'Moldoveanu, 2 544 m, în Munții Făgăraș: cel mai înalt vârf.', 'Dealuri și podișuri: Subcarpați, Getic, de Vest, Transilvaniei, Moldovei, Dobrogei.', 'Câmpii: Română (cea mai mare), de Vest. Delta: cea mai nouă și cea mai joasă.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['relief: formele suprafeței pământului', 'altitudine: înălțimea față de nivelul mării', 'podiș: loc înalt, aproape neted, tăiat de văi', 'deltă: uscat nou, la vărsarea unui fluviu', 'luncă: loc jos și neted, lângă un râu', 'versant: coasta unui munte sau deal'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Formele de relief: munte, deal, podiș, câmpie, deltă. Între ele sunt văi și depresiuni.',
    'Altitudinea este înălțimea unui loc față de nivelul mării. Pe harta fizică: verde – câmpii, galben – dealuri și podișuri, maro – munți, albastru – ape.',
    'Relieful României este variat, proporționat (cam o treime fiecare treaptă), așezat în trepte ca un amfiteatru și în inele în jurul Podișului Transilvaniei.',
    'Carpații: Orientali (cei mai lungi), Meridionali (cei mai înalți), Occidentali (cei mai scunzi).',
    'Cel mai înalt vârf: Moldoveanu (2 544 m), în Munții Făgăraș, în Carpații Meridionali.',
    'Dealuri și podișuri: Subcarpații, Podișul Getic, Dealurile de Vest, Podișul Transilvaniei, al Moldovei, al Dobrogei.',
    'Câmpii: Câmpia Română (cea mai mare) și Câmpia de Vest. Delta Dunării este cea mai nouă și cea mai joasă formă de relief.',
  ],
  cuvinte: [
    { cuvant: 'relief', sens: 'formele suprafeței pământului' },
    { cuvant: 'altitudine', sens: 'înălțimea unui loc față de nivelul mării' },
    { cuvant: 'podiș', sens: 'loc înalt, cu suprafața aproape netedă, tăiat de văi' },
    { cuvant: 'deltă', sens: 'uscat nou, format la vărsarea unui fluviu, din nisip și mâl' },
    { cuvant: 'luncă', sens: 'loc jos și neted, lângă un râu, care poate fi inundat' },
    { cuvant: 'versant', sens: 'coasta unui munte sau a unui deal' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei trepte de relief ale României?', r: 'Munții, dealurile și podișurile, câmpiile.' },
    { q: 'Care este cel mai înalt vârf din România și unde se află?', r: 'Vârful Moldoveanu (2 544 m), în Munții Făgăraș.' },
    { q: 'Care este cea mai nouă formă de relief din țară?', r: 'Delta Dunării.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Munții sus, dealurile și podișurile la mijloc, câmpiile jos. Verde = câmpie, galben = deal, maro = munte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cel mai înalt vârf din România este:', null, 'Moldoveanu', ['Omu', 'Ceahlău']),
    e('Treapta cea mai joasă de relief este a:', null, 'câmpiilor', ['munților', 'dealurilor']),
    e('În ce parte a țării este Câmpia Română?', null, 'în sud', ['în nord', 'în vest']),
    e('Ce culoare au munții pe harta fizică?', null, 'maro', ['verde', 'albastru']),
    // mediu
    e('Înălțimea unui loc față de nivelul mării se numește:', null, 'altitudine', ['distanță', 'scară'], 'Altitudinea se măsoară în metri, de la nivelul mării.'),
    e('Carpații cei mai lungi sunt:', null, 'Carpații Orientali', ['Carpații Meridionali', 'Carpații Occidentali']),
    e('Vârful Moldoveanu are:', null, '2 544 m', ['1 544 m', '3 544 m'], 'Două mii cinci sute patruzeci și patru de metri.'),
    e('Un loc înalt, cu suprafața aproape netedă, tăiat de văi, este:', null, 'un podiș', ['o câmpie', 'o deltă'], 'Podișul e înalt, dar aproape neted.'),
    e('Ce formă de relief înconjoară Podișul Transilvaniei?', null, 'Munții Carpați', ['Câmpia Română', 'Delta Dunării']),
    e('Unde se află Munții Măcinului, cei mai vechi din țară?', null, 'în Dobrogea', ['în Banat', 'în Maramureș'], 'Munții Măcinului sunt în nordul Dobrogei.'),
    // de gândire
    e('Un oraș e pe o pată maro a hărții fizice. Orașul e:', null, 'la munte', ['la câmpie', 'pe malul mării'], 'Maroul arată munții.'),
    e('De ce spunem că relieful e proporționat?', null, 'fiecare treaptă ocupă cam o treime', ['are numai munți', 'are numai câmpii'], 'Munți, dealuri și podișuri, câmpii: cam câte o treime.'),
    e('Pleci din Câmpia de Vest spre centrul țării. Ce întâlnești după Dealurile de Vest?', null, 'Carpații Occidentali', ['Delta Dunării', 'Câmpia Română'], 'Vest → est: Câmpia de Vest, Dealurile de Vest, Carpații Occidentali, Podișul Transilvaniei.'),
    e('De ce e verde Câmpia Română pe harta fizică?', null, 'pentru că e un loc jos', ['pentru că e plină de păduri', 'pentru că e acoperită de apă'], 'Pe harta fizică, culorile arată altitudinea, nu plantele.'),
  ];
}
