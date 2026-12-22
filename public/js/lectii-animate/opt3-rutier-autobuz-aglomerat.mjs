// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Călătorul prevăzător – autobuzul aglomerat
// (pregătirea și planul cu adultul, simularea unei călătorii aglomerate, ce facem când apare o problemă). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-autobuz-aglomerat', titlu: 'Călătorul prevăzător: autobuzul aglomerat', icon: '👥', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-autobuz-aglomerat'] };
export const CAPITOLE = ['Pornim', 'Ne pregătim', 'Simularea', 'Când apare o problemă', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const MULTIME = [{ k: 'bus', e: '🚌', x: 312, y: 80, m: 100 }, { k: 'o1', e: '🧑', x: 130, y: 240, m: 70 }, { k: 'o2', e: '👩', x: 220, y: 240, m: 70 }, { k: 'o3', e: '🧓', x: 310, y: 240, m: 70 }, { k: 'o4', e: '👨', x: 400, y: 240, m: 70 }, { k: 'o5', e: '🧒', x: 490, y: 260, m: 55 }];
const PLAN = [et('pl1', '📍 stația unde coborâm', 312, 90, '#bfdbfe', 26), et('pl2', '🤝 ce facem dacă ne despărțim', 312, 190, '#fde68a', 24), et('pl3', '🧑‍✈️ pot cere ajutorul șoferului', 312, 290, '#bbf7d0', 24)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi facem o simulare: o călătorie cu un autobuz plin de oameni. Ne întrebăm împreună: cum mă comport în autobuz?', s: { obiecte: MULTIME } },
  { c: 'C', poza: 'gandeste', t: 'Mie nu-mi place când e aglomerat. Mă simt mic printre atâția oameni.' },
  { c: 'B', poza: 'arata', t: 'Te înțeleg. Un călător prevăzător se gândește dinainte ce poate face. Așa rămâne calm și în siguranță, oricât de mulți oameni ar fi.', s: { obiecte: [et('prev', '🧠 călătorul prevăzător', 312, 120, '#bbf7d0', 28), et('calm', 'se gândește dinainte', 312, 230, '#ffffff', 24)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de plecare, stabilim cu adultul cu care călătorim la ce stație coborâm. Și stabilim ce facem dacă, din greșeală, ne despărțim.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ghiozdanul mare ocupă mult loc și îi poate lovi pe ceilalți. În autobuzul aglomerat îl ținem în față sau jos, lângă picioare.', s: { obiecte: [{ k: 'ghioz', e: '🎒', x: 200, y: 170, m: 110 }, et('fata', 'în față', 430, 120, '#bbf7d0', 26), et('jos', 'sau jos, lângă picioare', 430, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Unde ții ghiozdanul în autobuzul aglomerat?', var: ['în față sau jos, lângă picioare', 'în spate, ca de obicei', 'pe scaunul de lângă mine'], corect: 'în față sau jos, lângă picioare', bine: 'Bravo! Așa ghiozdanul nu lovește pe nimeni și nu ocupă un loc.', rau: 'În spate, ghiozdanul îi lovește pe ceilalți fără să vezi. Îl ținem în față sau jos.' } },
  { c: 'B', poza: 'arata', t: 'Dacă autobuzul care vine este plin până la uși, nu ne înghesuim să urcăm. Așteptăm următorul autobuz, împreună cu adultul.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 200, y: 170, m: 120 }, et('plin', 'plin până la uși', 200, 290, '#fecdd3'), et('urm', '⏳ aștept următorul', 450, 170, '#bbf7d0', 24)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum începem simularea. Ne imaginăm că am urcat într-un autobuz aglomerat. Autobuzul pornește. Ce facem întâi?', s: { obiecte: MULTIME } },
  { c: 'C', poza: 'bucuros', t: 'Mă țin bine și stau lângă adultul meu!' },
  { c: 'B', poza: 'arata', t: 'Exact! Stăm aproape de adult și ne ținem bine de o bară sau de mânerul unui scaun. Dacă nu ajungem la bară, ne ține adultul de mână.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 230, y: 170, m: 120 }, { k: 'copil', e: '🧒', x: 350, y: 200, m: 90 }, et('bara', '✊ bară sau mâner', 470, 110, '#bbf7d0', 22), et('mana', '🤝 sau mâna adultului', 470, 280, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Autobuzul e plin și frânează des. Ce faci?', var: ['stau lângă adult și mă țin bine', 'mă plimb să caut un loc', 'mă împing spre geam'], corect: 'stau lângă adult și mă țin bine', bine: 'Corect! Așa nu te dezechilibrezi și nu te desparți de adult.', rau: 'Plimbându-te prin aglomerație te poți dezechilibra sau te poți despărți de adult. Stai lângă el și ține-te bine.' } },
  { c: 'B', poza: 'arata', t: 'Nu împingem și nu ne strecurăm printre oameni. Dacă trebuie să trecem, spunem politicos: „Îmi permiteți, vă rog? Cobor la stația următoare.”', s: { obiecte: [et('pol', '💬 Îmi permiteți, vă rog?', 312, 120, '#bfdbfe', 28), et('cob', 'Cobor la stația următoare.', 312, 230, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă împinge cineva pe mine?' },
  { c: 'B', poza: 'arata', t: 'Rămâi calm, ține-te bine și spune-i adultului tău. Nu răspunzi cu îmbrânceli. De multe ori, omul nici nu a vrut, ci s-a dezechilibrat la o frânare.', s: { obiecte: [et('c1', '😌 rămân calm', 312, 90, '#bbf7d0', 26), et('c2', '✊ mă țin bine', 312, 180, '#bbf7d0', 26), et('c3', '🗣️ îi spun adultului', 312, 270, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Trebuie să ajungi la ușă, dar sunt mulți oameni. Ce spui?', var: ['„Îmi permiteți, vă rog?”', '„Dați-vă la o parte!”', 'nimic, doar împing'], corect: '„Îmi permiteți, vă rog?”', bine: 'Perfect! Oamenii îți fac loc mai ușor când le ceri politicos.', rau: 'Îmbrâncelile și vorbele urâte îi supără pe ceilalți. Cerem politicos: „Îmi permiteți, vă rog?”' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori nu reușești să ajungi la ușă până se închide. Nu te speria și nu forța ușile. Cobori la stația următoare, împreună cu adultul tău.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 200, y: 170, m: 110 }, et('calm', 'nu forțez ușile', 430, 120, '#fecdd3', 24), et('urm', 'cobor la următoarea', 430, 230, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă adultul meu a coborât, iar eu am rămas în autobuz?' },
  { c: 'B', poza: 'arata', t: 'Nu te speria. Faci ce ați stabilit dinainte: îi spui șoferului ce s-a întâmplat sau cobori la stația următoare și aștepți acolo, în stație, până vine adultul. Nu pleci cu persoane necunoscute.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Adultul tău a coborât, iar ușile s-au închis cu tine înăuntru. Ce faci?', var: ['fac ce am stabilit, de exemplu îi spun șoferului', 'forțez ușile', 'apăs butonul de urgență'], corect: 'fac ce am stabilit, de exemplu îi spun șoferului', bine: 'Bravo! Un plan stabilit dinainte te ajută să rămâi calm.', rau: 'Ușile și butonul de urgență nu se folosesc așa. Urmezi planul stabilit: anunți șoferul sau cobori la stația următoare și aștepți acolo.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Dacă te simți rău sau îți este prea strâmt, spune-i adultului. Puteți coborî la următoarea stație și puteți aștepta un autobuz mai liber.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 230, y: 170, m: 110 }, { k: 'copil', e: '🧒', x: 380, y: 190, m: 90 }, et('spun', 'îi spun adultului', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce face un călător prevăzător înainte de o călătorie aglomerată?', var: ['stabilește un plan cu adultul', 'nu se gândește la nimic', 'ia cel mai mare ghiozdan'], corect: 'stabilește un plan cu adultul', bine: 'Corect! Planul îl ajută să știe ce să facă.', rau: 'Călătorul prevăzător se gândește dinainte: unde coborâm și ce facem dacă ne despărțim.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: în clasă, faceți simularea. Așezați scaunele pe două rânduri, ca în autobuz. Unii colegi sunt călători, unul este șoferul. Exersați: ne ținem bine, vorbim politicos și coborâm la stația noastră.', s: { obiecte: [{ k: 'scaune', e: '🪑', x: 200, y: 170, m: 100 }, { k: 'copii', e: '👫', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum nu mă mai sperie autobuzul aglomerat. Știu exact ce am de făcut!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se poartă călătorul prevăzător!', s: { obiecte: [], card: { titlu: '⭐ Autobuzul aglomerat', randuri: ['Stabilesc planul cu adultul dinainte', 'Ghiozdanul – în față sau jos', 'Stau lângă adult și mă țin bine', 'Nu împing: „Îmi permiteți, vă rog?”', 'Autobuz plin? Aștept următorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Călătorul prevăzător are un plan cu adultul, stă lângă el, se ține bine și cere politicos să treacă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce stabilim cu adultul înainte de călătorie?', 'stația și ce facem dacă ne despărțim', ['ce mâncăm diseară', 'cine stă la geam']),
    e('Unde stai în autobuzul aglomerat?', 'lângă adultul meu', ['lângă ușă, singur', 'unde găsesc loc, departe']),
    e('De ce te ții, dacă nu ajungi la bară?', 'de mâna adultului', ['de ușă', 'de nimic']),
    e('Autobuzul vine plin până la uși. Ce faceți?', 'așteptăm următorul', ['ne înghesuim', 'împingem ca să urcăm']),
    e('Cum ceri să treci printre oameni?', '„Îmi permiteți, vă rog?”', ['„Mișcă-te!”', 'împing fără să spun nimic']),
    e('Cineva te-a împins din greșeală. Ce faci?', 'rămân calm și mă țin bine', ['împing și eu', 'țip la el']),
    e('Nu ai ajuns la ușă la timp. Ce faci?', 'cobor la stația următoare', ['forțez ușile', 'apăs butonul de urgență']),
    e('Ai rămas în autobuz fără adult. Cui îi spui?', 'șoferului', ['nimănui', 'unui necunoscut care te cheamă să pleci cu el'], 'Urmezi planul stabilit: îi spui șoferului sau cobori la stația următoare și aștepți acolo.'),
    e('Cu cine NU pleci niciodată?', 'cu persoane necunoscute', ['cu adultul tău', 'cu părinții']),
    e('Te simți rău în aglomerație. Ce faci?', 'îi spun adultului', ['nu spun nimic', 'cobor singur în fugă']),
  ];
}
