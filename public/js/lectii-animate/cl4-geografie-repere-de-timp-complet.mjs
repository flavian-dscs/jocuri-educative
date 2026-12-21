// Geografie, clasa a IV-a (varianta Completă): Modificări observabile și repere de timp, pe larg. Schimbări care se
// repetă și schimbări care nu se repetă; drumul Soarelui pe cer și umbra (lungă dimineața și seara, scurtă la amiază);
// ora, ziua (rotația Pământului), săptămâna, luna, anul (ocolul Soarelui), anotimpurile; zilele lungi vara și scurte
// iarna (cea mai lungă zi în jurul lui 21 iunie, cea mai scurtă în jurul lui 21 decembrie); calendarul, ordinea lunilor
// și anul bisect; exersăm pe pagina de calendar a unei luni; capcane: ziua de 24 de ore și ziua-lumină, luna din
// calendar și Luna de pe cer, anul școlar și anul calendaristic; aplicăm: jurnalul de observații al unei săptămâni.
// Varianta De bază: cl4-geografie-repere-de-timp. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-repere-de-timp-complet', baza: 'cl4-geografie-repere-de-timp', titlu: 'Repere de timp: ora, ziua, săptămâna, anul, calendarul', icon: '🗓️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-repere-de-timp'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SCHIMBARI = [
  et('r0', 'se repetă', 160, 40, '#bbf7d0', 22), ob('r1', '🌞', 'ziua și noaptea', 90, 140, 56), ob('r2', '🍂', 'anotimpurile', 230, 140, 56), ob('r3', '🌗', 'forma Lunii', 160, 260, 56),
  et('n0', 'nu se repetă', 464, 40, '#fecaca', 22), ob('n1', '🏗️', 'o casă nouă', 394, 140, 56), ob('n2', '🛣️', 'un drum nou', 534, 140, 56), ob('n3', '🌳', 'un copac care crește', 464, 260, 56),
];
const UNITATI = [ob('u1', '⏱️', 'ora', 70, 130, 56), ob('u2', '🌓', 'ziua', 190, 130, 56), ob('u3', '7️⃣', 'săptămâna', 312, 130, 56), ob('u4', '🗓️', 'luna', 434, 130, 56), ob('u5', '🌍', 'anul', 554, 130, 56)];
const ANOTIMPURI = [ob('a1', '🌷', 'primăvara', 90, 140, 64), ob('a2', '☀️', 'vara', 240, 140, 64), ob('a3', '🍁', 'toamna', 390, 140, 64), ob('a4', '❄️', 'iarna', 540, 140, 64)];
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// umbra unui băț: dimineața, la amiază, seara (desen 600 × 230)
const panou = (x0, sx, sy, umbra, titlu) => `<rect x="${x0}" y="10" width="190" height="180" fill="#bae6fd"/><rect x="${x0}" y="150" width="190" height="40" fill="#86efac"/><circle cx="${x0 + sx}" cy="${sy}" r="14" fill="#facc15"/><line x1="${x0 + 95}" y1="150" x2="${x0 + 95}" y2="95" stroke="#78350f" stroke-width="6"/><line x1="${x0 + 95}" y1="152" x2="${x0 + 95 + umbra}" y2="152" stroke="#1f2937" stroke-width="7" opacity="0.7"/>${txt(x0 + 95, 215, titlu, 16, '#fde68a')}`;
const UMBRA = { k: 'umbra', img: svg(panou(5, 22, 125, 85, 'dimineața: umbră lungă') + panou(205, 95, 30, 14, 'la amiază: umbră scurtă') + panou(405, 168, 125, -85, 'seara: umbră lungă'), 600, 230), x: 312, y: 170, m: 600, h: 230 };
// pagina de calendar a unei luni cu 31 de zile, care începe într-o miercuri (desen 420 × 270)
const ZILE = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
const CAL = { k: 'cal', img: svg(`<rect width="420" height="270" rx="10" fill="#fefce8"/>${ZILE.map((z, i) => txt(35 + i * 58, 30, z, 17, i > 4 ? '#dc2626' : '#1f2937')).join('')}${Array.from({ length: 31 }, (_, d) => { const p = d + 2; return txt(35 + (p % 7) * 58, 70 + Math.floor(p / 7) * 42, d + 1, 18, p % 7 > 4 ? '#dc2626' : '#1f2937'); }).join('')}`, 420, 270), x: 225, y: 185, m: 420, h: 270 };
const LUNI = ['ianuarie, februarie, martie', 'aprilie, mai, iunie', 'iulie, august, septembrie', 'octombrie, noiembrie, decembrie'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi și mă învârt mereu, ca planeta Pământ. Azi devenim observatori ai timpului: privim cum se schimbă lumea și învățăm reperele cu care măsurăm timpul.', s: { obiecte: [ob('g', '🌍', '', 220, 160, 120), ob('c', '🗓️', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Oamenii de demult nu aveau ceasuri. Cum știau cât e ceasul?' },
  { c: 'B', poza: 'arata', t: 'Se uitau la cer! La Soare, la umbre, la Lună și la stele. Natura are propriile ei ceasuri. Hai să le descoperim.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În jurul nostru totul se schimbă. Unele schimbări se repetă: ziua și noaptea, anotimpurile, forma Lunii. Altele se petrec o singură dată: se construiește o casă, se deschide un drum, crește un copac.', s: { obiecte: SCHIMBARI } },
  { c: 'B', poza: 'arata', t: 'În timpul zilei, Soarele pare că urcă pe cer, apoi coboară. Dimineața e jos, la răsărit, iar umbrele sunt lungi. La amiază e cel mai sus, iar umbrele sunt cele mai scurte. Seara coboară spre apus și umbrele se lungesc din nou.', s: { obiecte: [UMBRA] } },
  { c: 'B', q: { text: 'Când este umbra unui copac cea mai scurtă?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Corect! La amiază Soarele e cel mai sus pe cer, iar umbra e cea mai scurtă.', rau: 'Dimineața și seara Soarele e jos, iar umbrele sunt lungi. La amiază e sus, iar umbra e scurtă.' } },
  { c: 'B', poza: 'arata', t: 'De fapt, nu Soarele se mișcă, ci Pământul se rotește în jurul axei sale. O rotire întreagă durează o zi, adică douăzeci și patru de ore. O oră are șaizeci de minute.', s: { obiecte: UNITATI, creta: ['1 oră = 60 de minute', '1 zi = 24 de ore'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Șapte zile formează o săptămână. O lună are între douăzeci și opt și treizeci și una de zile. Pământul ocolește Soarele într-un an, adică în douăsprezece luni sau trei sute șaizeci și cinci de zile.', s: { creta: ['1 săptămână = 7 zile', '1 lună = 28–31 de zile', '1 an = 12 luni = 365 de zile'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câte ore au două zile întregi?', var: [48, 24, 60], corect: 48, bine: 'Bravo! Douăzeci și patru plus douăzeci și patru fac patruzeci și opt de ore.', rau: 'O zi are douăzeci și patru de ore. Două zile au de două ori mai mult: patruzeci și opt.' } },
  { c: 'B', poza: 'arata', t: 'În timpul anului se schimbă anotimpurile. Vara, zilele sunt lungi și calde. Iarna, zilele sunt scurte și reci. Cea mai lungă zi e în jurul datei de douăzeci și unu iunie, iar cea mai scurtă, în jurul datei de douăzeci și unu decembrie.', s: { obiecte: ANOTIMPURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lunile anului, în ordine, sunt acestea. Câte trei luni pentru fiecare anotimp: primăvara începe în martie, vara în iunie, toamna în septembrie, iar iarna în decembrie.', s: { obiecte: [], creta: LUNI, cretaY: 110 } },
  { c: 'B', q: { text: 'În ce anotimp sunt zilele cele mai lungi?', var: ['vara', 'iarna', 'toamna'], corect: 'vara', bine: 'Corect! Vara, Soarele răsare devreme și apune târziu.', rau: 'Iarna zilele sunt scurte. Cele mai lungi zile sunt vara, în jurul lui douăzeci și unu iunie.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim împreună o pagină de calendar. Luna aceasta are treizeci și una de zile și începe într-o miercuri. Zilele de sâmbătă și duminică sunt scrise cu roșu.', s: { obiecte: [CAL, et('t1', 'o lună cu 31 de zile', 530, 120, '#fde68a', 17), et('t2', '1 = miercuri', 530, 180, '#bfdbfe', 17)], creta: [] } },
  { c: 'B', q: { text: 'Ziua de 1 este miercuri. În ce zi a săptămânii este 8?', rostit: 'Ziua întâi este miercuri. În ce zi a săptămânii este ziua de opt?', var: ['miercuri', 'joi', 'marți'], corect: 'miercuri', bine: 'Bravo! După șapte zile, ziua săptămânii se repetă: unu și opt sunt amândouă miercuri.', rau: 'O săptămână are șapte zile. Unu plus șapte fac opt, deci ziua de opt e tot miercuri.' } },
  { c: 'B', q: { text: 'Câte duminici are această lună?', var: [4, 5, 3], corect: 4, bine: 'Corect! Duminicile sunt în zilele de cinci, doisprezece, nouăsprezece și douăzeci și șase.', rau: 'Caută coloana D, cu roșu: cinci, doisprezece, nouăsprezece, douăzeci și șase. Sunt patru duminici.' } },
  { c: 'C', poza: 'gandeste', t: 'Dacă luna asta are treizeci și una de zile și se termină vineri, luna următoare începe sâmbătă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Zilele săptămânii merg mereu mai departe, de la o lună la alta, fără să se oprească.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvântul zi are două înțelesuri. Ziua întreagă are douăzeci și patru de ore, cu tot cu noaptea. Dar spunem zi și pentru partea luminoasă, de la răsărit la apus, care e mai lungă vara și mai scurtă iarna.', s: { obiecte: [et('z1', 'ziua întreagă = 24 de ore', 312, 120, '#fde68a', 22), et('z2', 'ziua-lumină: de la răsărit la apus', 312, 210, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'Iarna, ziua-lumină e scurtă. Câte ore are atunci ziua întreagă?', var: [24, 8, 12], corect: 24, bine: 'Bravo! Ziua întreagă are mereu douăzeci și patru de ore. Doar lumina e mai scurtă iarna.', rau: 'Iarna e lumină mai puține ore, dar ziua întreagă, cu tot cu noaptea, are tot douăzeci și patru de ore.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: luna din calendar și Luna de pe cer. Luna din calendar e o perioadă de timp, ca martie sau aprilie. Luna de pe cer e un corp ceresc, care își schimbă forma în cam patru săptămâni. De la ea vine numele perioadei.', s: { obiecte: [ob('l1', '🗓️', 'luna din calendar', 200, 150, 80), ob('l2', '🌙', 'Luna de pe cer', 424, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: anul școlar nu e totuna cu anul calendaristic. Anul calendaristic începe la întâi ianuarie. Anul școlar începe toamna, în septembrie, și se termină vara.', s: { obiecte: [et('y1', 'anul calendaristic: 1 ianuarie – 31 decembrie', 312, 120, '#fde68a', 20), et('y2', 'anul școlar: din septembrie până vara', 312, 210, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Cu ce lună începe anul calendaristic?', var: ['ianuarie', 'septembrie', 'martie'], corect: 'ianuarie', bine: 'Corect! Anul calendaristic începe la întâi ianuarie.', rau: 'În septembrie începe anul școlar, iar în martie, primăvara. Anul calendaristic începe cu ianuarie.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Ține o săptămână un jurnal de observații. În fiecare zi, notează ora la care se întunecă, cum e vremea și ce schimbări vezi în natură.', s: { obiecte: [et('j0', 'Jurnalul meu de observații', 312, 40, '#e0f2fe', 22), et('j1', 'Ziua: luni   Ora apusului: …', 312, 110, '#ffffff', 19), et('j2', 'Vremea: …', 312, 170, '#ffffff', 19), et('j3', 'Ce s-a schimbat în natură: …', 312, 230, '#ffffff', 19)] } },
  { c: 'B', poza: 'arata', t: 'Poți face și un ceas cu umbră. Înfige un băț în pământ, într-un loc însorit, și marchează cu pietricele vârful umbrei, din oră în oră. Vei vedea cum umbra se rotește și se scurtează spre amiază.', s: { obiecte: [UMBRA] } },
  { c: 'C', poza: 'bucuros', t: 'Am notat: luni s-a întunecat la cinci, iar vineri tot pe atunci. Și au căzut ultimele frunze din tei!' },
  { c: 'B', q: { text: 'Toamna, de la o săptămână la alta, se întunecă:', var: ['tot mai devreme', 'tot mai târziu', 'la aceeași oră'], corect: 'tot mai devreme', bine: 'Bravo! Toamna zilele se scurtează, până la cea mai scurtă zi, în decembrie.', rau: 'Toamna, zilele devin tot mai scurte, deci se întunecă tot mai devreme, până în decembrie.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte reperele de timp.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Repere de timp', randuri: ['1 oră = 60 min. 1 zi = 24 de ore (Pământul se rotește).', '1 săptămână = 7 zile. 1 lună = 28–31 de zile.', '1 an = 12 luni = 365 de zile (366 în anul bisect).', 'Umbra: lungă dimineața și seara, scurtă la amiază.', 'Cea mai lungă zi: 21 iunie. Cea mai scurtă: 21 decembrie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Oră: 60 de minute. Zi: 24 de ore. Săptămână: 7 zile. An: 12 luni, 365 de zile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte zile are o săptămână?', null, 7, [5, 12]),
    b('Ce lună vine după aprilie?', null, 'mai', ['martie', 'iunie'], 'Ordinea: martie, aprilie, mai, iunie.'),
    b('Pământul ocolește Soarele într-un:', null, 'an', ['zi', 'oră'], 'Ocolul Soarelui durează un an.'),
    // mediu
    e('Câte minute au două ore?', null, 120, [60, 200], 'O oră are șaizeci de minute.'),
    e('Ziua de 3 e luni. În ce zi a săptămânii e 10?', 'Ziua de trei este luni. În ce zi a săptămânii este ziua de zece?', 'luni', ['marți', 'duminică'], 'După șapte zile, ziua săptămânii se repetă.'),
    e('Când e umbra cea mai lungă?', null, 'dimineața devreme', ['la amiază', 'la ora prânzului'], 'Când Soarele e jos, umbrele sunt lungi.'),
    // de gândire
    e('În ce lună e cea mai scurtă zi-lumină a anului?', null, 'decembrie', ['iunie', 'martie'], 'Cea mai scurtă zi e în jurul lui douăzeci și unu decembrie.'),
    e('Anul școlar începe în:', null, 'septembrie', ['ianuarie', 'iunie'], 'Anul calendaristic începe în ianuarie, anul școlar, toamna.'),
  ];
}
